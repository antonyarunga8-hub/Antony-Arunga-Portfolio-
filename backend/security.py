"""Authentication, rate limiting, security events and the admin audit trail.

Everything recorded here was observed by this application. Nothing is simulated.
"""
import hashlib
import hmac
import json
import re
import secrets
import threading
import time
from collections import defaultdict, deque
from datetime import datetime, timedelta
from functools import wraps
from urllib.parse import unquote_plus

from flask import current_app, g, jsonify, request
from sqlalchemy import func
from werkzeug.security import check_password_hash

from models import AdminAudit, AdminSession, SecurityEvent, db

SEVERITIES = ('info', 'low', 'medium', 'high', 'critical')
EVENT_STATUSES = ('open', 'investigating', 'resolved', 'false_positive')

# kind -> (severity, what to do about it)
EVENT_GUIDANCE = {
    'LOGIN_SUCCESS': ('info', 'Confirm this was you. If not, change ADMIN_PASSWORD and ADMIN_SESSION_SECRET on the host, which signs everyone out.'),
    'LOGIN_FAILED': ('medium', 'One or two is usually a typo. Repeated failures from an unfamiliar address suggest password guessing; check that the password is long and unique.'),
    'LOGIN_BLOCKED': ('high', 'The login limit was reached and further attempts are being refused for 15 minutes. No action is needed unless you are the one locked out.'),
    'LOGIN_DISABLED': ('high', 'Someone tried to sign in but no admin password is configured. Set ADMIN_PASSWORD or ADMIN_PASSWORD_HASH on the host.'),
    'UNAUTHORIZED_ACCESS': ('low', 'A protected endpoint was called without a valid session. Isolated events are normal; many different paths from one address suggest probing.'),
    'RATE_LIMITED': ('low', 'A visitor exceeded a request limit and was refused. Review if it continues for hours.'),
    'SUSPICIOUS_REQUEST': ('medium', 'The URL matched a known attack pattern and was refused. Automated scanners cause most of these. Check for any other activity from the same address.'),
    'CONTACT_ABUSE': ('low', 'A form submission filled the hidden trap field, which people cannot see. It was discarded as automated spam.'),
    'APP_ERROR': ('high', 'An unhandled error reached a visitor. Use the path and error type to find it in the host logs.'),
}

SUSPICIOUS = [
    ('path traversal', re.compile(r'\.\./|\.\.\\|/etc/passwd|boot\.ini', re.I)),
    ('script injection', re.compile(r'<\s*script|javascript:|onerror\s*=', re.I)),
    ('SQL injection', re.compile(r'union\s+(all\s+)?select|;\s*drop\s+table|\bor\s+1\s*=\s*1|sleep\(\d', re.I)),
    ('secret or CMS probe', re.compile(r'/\.(env|git|aws|ssh)\b|wp-(login|admin|config)|phpmyadmin|xmlrpc\.php', re.I)),
]

COALESCE = timedelta(minutes=10)
LOGIN_WINDOW = timedelta(minutes=15)
LOGIN_LIMIT_PER_IP = 5
LOGIN_LIMIT_TOTAL = 30  # holds even if the caller forges X-Forwarded-For


def client_ip():
    forwarded = [p.strip() for p in request.headers.get('X-Forwarded-For', '').split(',') if p.strip()]
    if not forwarded:
        return (request.remote_addr or 'unknown')[:64]
    hops = current_app.config.get('TRUSTED_PROXY_HOPS', 0)
    return (forwarded[-hops] if 0 < hops <= len(forwarded) else forwarded[0])[:64]


class RateLimiter:
    """Sliding window, per process. Bounded so spoofed keys cannot exhaust memory."""

    def __init__(self, limit, window, max_keys=5000):
        self.limit, self.window, self.max_keys = limit, window, max_keys
        self._hits = defaultdict(deque)
        self._lock = threading.Lock()

    def allow(self, key):
        now = time.time()
        with self._lock:
            if len(self._hits) >= self.max_keys and key not in self._hits:
                for stale in [k for k, v in self._hits.items() if not v or now - v[-1] > self.window]:
                    del self._hits[stale]
                if len(self._hits) >= self.max_keys:
                    return False
            hits = self._hits[key]
            while hits and now - hits[0] >= self.window:
                hits.popleft()
            if len(hits) >= self.limit:
                return False
            hits.append(now)
            return True

    def reset(self):
        with self._lock:
            self._hits.clear()


contact_limiter = RateLimiter(limit=5, window=60)
track_limiter = RateLimiter(limit=60, window=60)


def record_event(kind, summary, detail=None, severity=None):
    """Store a security event, adding to a recent identical one rather than repeating it."""
    try:
        now = datetime.utcnow()
        ip = client_ip()
        recent = SecurityEvent.query.filter(
            SecurityEvent.kind == kind, SecurityEvent.ip_address == ip,
            SecurityEvent.summary == summary[:255], SecurityEvent.status == 'open',
            SecurityEvent.created_at >= now - COALESCE).order_by(SecurityEvent.id.desc()).first()
        if recent:
            recent.count += 1
            recent.last_seen_at = now
        else:
            db.session.add(SecurityEvent(
                kind=kind, severity=severity or EVENT_GUIDANCE[kind][0], summary=summary[:255],
                ip_address=ip, method=request.method, path=request.path[:255],
                user_agent=request.headers.get('User-Agent', '')[:255],
                detail=json.dumps(detail or {}), created_at=now, last_seen_at=now))
        db.session.commit()
    except Exception:  # Monitoring must never break the request it is watching.
        db.session.rollback()
        current_app.logger.exception('Could not record security event %s', kind)


def audit(action, entity='', summary=''):
    """Queue an audit row in the caller's transaction, so it is saved with the change."""
    db.session.add(AdminAudit(actor=getattr(g, 'admin_user', 'system'), action=action,
                              entity=str(entity)[:160], summary=str(summary)[:255],
                              ip_address=client_ip()))


# --- Sessions ---

def _token_hash(token):
    secret = current_app.config.get('ADMIN_SESSION_SECRET', '')
    return hmac.new(secret.encode(), token.encode(), hashlib.sha256).hexdigest()


def password_configured():
    return bool(current_app.config.get('ADMIN_PASSWORD_HASH') or current_app.config.get('ADMIN_PASSWORD'))


def check_credentials(username, password):
    config = current_app.config
    user_ok = hmac.compare_digest(username.strip().lower().encode(),
                                  config['ADMIN_USERNAME'].strip().lower().encode())
    if config.get('ADMIN_PASSWORD_HASH'):
        pass_ok = check_password_hash(config['ADMIN_PASSWORD_HASH'], password)
    else:
        pass_ok = hmac.compare_digest(password.encode(), config['ADMIN_PASSWORD'].encode())
    return user_ok and pass_ok


def login_blocked():
    since = datetime.utcnow() - LOGIN_WINDOW
    failures = db.session.query(func.coalesce(func.sum(SecurityEvent.count), 0)).filter(
        SecurityEvent.kind == 'LOGIN_FAILED', SecurityEvent.last_seen_at >= since)
    return (failures.filter(SecurityEvent.ip_address == client_ip()).scalar() >= LOGIN_LIMIT_PER_IP
            or failures.scalar() >= LOGIN_LIMIT_TOTAL)


def start_session():
    now = datetime.utcnow()
    AdminSession.query.filter(AdminSession.expires_at < now - timedelta(days=30)).delete()
    token = secrets.token_urlsafe(32)
    session = AdminSession(token_hash=_token_hash(token), username=current_app.config['ADMIN_USERNAME'],
                           ip_address=client_ip(),
                           user_agent=request.headers.get('User-Agent', '')[:255], created_at=now,
                           expires_at=now + timedelta(hours=current_app.config['ADMIN_SESSION_HOURS']))
    db.session.add(session)
    db.session.commit()
    return token, session


def bearer_token():
    header = request.headers.get('Authorization', '')
    return header[7:].strip() if header.startswith('Bearer ') else ''


def current_session():
    token = bearer_token()
    if not token:
        return None
    return AdminSession.query.filter(
        AdminSession.token_hash == _token_hash(token), AdminSession.revoked_at.is_(None),
        AdminSession.expires_at > datetime.utcnow()).first()


def admin_required(view):
    @wraps(view)
    def wrapper(*args, **kwargs):
        session = current_session()
        if session is None:
            token = bearer_token()
            known = token and AdminSession.query.filter_by(token_hash=_token_hash(token)).first()
            if not known:  # An expired session is routine, not an event.
                record_event('UNAUTHORIZED_ACCESS', f'Unauthorised call to {request.path}'[:255])
            return jsonify({'error': 'Unauthorized: Admin access strictly restricted'}), 401
        g.admin_user = session.username
        g.admin_session = session
        return view(*args, **kwargs)
    return wrapper


# --- Request hooks ---

def _inspect_request():
    target = unquote_plus(unquote_plus(request.full_path))
    for label, pattern in SUSPICIOUS:
        if pattern.search(target):
            record_event('SUSPICIOUS_REQUEST', f'Request matched {label} pattern',
                         {'pattern': label, 'request': target[:300]})
            return jsonify({'error': 'Bad request'}), 400
    return None


def _set_headers(response):
    response.headers.setdefault('X-Content-Type-Options', 'nosniff')
    response.headers.setdefault('X-Frame-Options', 'DENY')
    response.headers.setdefault('Referrer-Policy', 'strict-origin-when-cross-origin')
    response.headers.setdefault('Strict-Transport-Security', 'max-age=31536000')
    if bearer_token() or request.path.startswith('/api/admin'):
        response.headers['Cache-Control'] = 'no-store'
    return response


def _server_error(error):
    db.session.rollback()
    original = getattr(error, 'original_exception', None) or error
    # The type and path are enough to investigate; the message could hold personal data.
    record_event('APP_ERROR', f'{type(original).__name__} on {request.path}'[:255],
                 {'error_type': type(original).__name__})
    return jsonify({'error': 'Something went wrong on our side. Please try again.'}), 500


def init_app(app):
    app.before_request(_inspect_request)
    app.after_request(_set_headers)
    app.register_error_handler(500, _server_error)
