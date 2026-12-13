from flask import Blueprint, request, jsonify, send_from_directory, current_app, Response
from models import db, Project, Contact, Analytics
from datetime import datetime, timedelta
from sqlalchemy import func
from functools import wraps
import os
import hmac
import hashlib
import time
import csv
import io
import json
import smtplib
import uuid
from email.message import EmailMessage
from collections import defaultdict

api_bp = Blueprint('api', __name__)

# Simple per-IP rate limiting store for contact submissions
_CONTACT_RATE_STORE = defaultdict(list)
_CONTACT_RATE_LIMIT = 5
_CONTACT_RATE_WINDOW_SEC = 60

def _check_contact_rate_limit(ip_address):
    now = time.time()
    recent = [t for t in _CONTACT_RATE_STORE[ip_address] if now - t < _CONTACT_RATE_WINDOW_SEC]
    _CONTACT_RATE_STORE[ip_address] = recent
    if len(recent) >= _CONTACT_RATE_LIMIT:
        return False
    _CONTACT_RATE_STORE[ip_address].append(now)
    return True

def _deliver_contact_via_smtp(contact):
    """Attempt real email delivery via SMTP when configured.
    Never returns DELIVERED unless SMTP accepts delivery with zero refused recipients.
    """
    smtp_host = os.environ.get('SMTP_HOST', '').strip()
    smtp_port = int(os.environ.get('SMTP_PORT', '587'))
    smtp_user = os.environ.get('SMTP_USER', '').strip()
    smtp_pass = os.environ.get('SMTP_PASS', '').strip()
    recipient = os.environ.get('CONTACT_RECIPIENT_EMAIL', '').strip() or smtp_user

    if not (smtp_host and smtp_user and smtp_pass and recipient):
        return 'PENDING', '', 'Email delivery provider is not configured (awaiting SMTP_* environment variables).'

    msg = EmailMessage()
    msg['Subject'] = f'Portfolio Contact #{contact.id}: {contact.name}'
    msg['From'] = smtp_user
    msg['To'] = recipient
    msg['Reply-To'] = contact.email
    msg.set_content(
        f"Submission ID: {contact.id}\n"
        f"From: {contact.name} <{contact.email}>\n"
        f"Channel: {contact.channel}\n"
        f"Timestamp (UTC): {contact.created_at.isoformat()}\n\n"
        f"{contact.message}\n"
    )
    provider_ref = f"smtp-{uuid.uuid4().hex[:12]}"
    try:
        with smtplib.SMTP(smtp_host, smtp_port, timeout=10) as server:
            server.starttls()
            server.login(smtp_user, smtp_pass)
            refused = server.send_message(msg)
            if refused:
                return 'FAILED', provider_ref, f'SMTP refused recipients: {list(refused.keys())}'
        return 'DELIVERED', provider_ref, ''
    except Exception as exc:
        return 'FAILED', provider_ref, str(exc)[:300]

def _append_retry_history(contact, status, provider_ref, error_reason):
    try:
        history = json.loads(contact.retry_history or '[]')
        if not isinstance(history, list):
            history = []
    except Exception:
        history = []
    history.append({
        'timestamp': datetime.utcnow().isoformat(),
        'status': status,
        'provider_reference': provider_ref or '',
        'error_reason': error_reason or ''
    })
    contact.retry_history = json.dumps(history[-20:])

# --- Admin Authentication Helpers ---

def generate_admin_token(username):
    """Generate a tamper-proof signed session token valid for 7 days"""
    expires_at = int(time.time()) + (86400 * 7)
    payload = f"{username}:{expires_at}"
    secret = current_app.config.get('ADMIN_SESSION_SECRET', 'arunga-secure-admin-secret-2026').encode('utf-8')
    sig = hmac.new(secret, payload.encode('utf-8'), hashlib.sha256).hexdigest()
    return f"{payload}:{sig}"

def verify_admin_token(token):
    """Verify if the token is valid, unexpired, and matches admin username"""
    if not token:
        return False
    parts = token.split(':')
    if len(parts) != 3:
        return False
    username, expires_at_str, sig = parts
    try:
        expires_at = int(expires_at_str)
        if time.time() > expires_at:
            return False
        expected_user = current_app.config.get('ADMIN_USERNAME', 'antony')
        if username.strip().lower() != expected_user.strip().lower():
            return False
        payload = f"{username}:{expires_at}"
        secret = current_app.config.get('ADMIN_SESSION_SECRET', 'arunga-secure-admin-secret-2026').encode('utf-8')
        expected_sig = hmac.new(secret, payload.encode('utf-8'), hashlib.sha256).hexdigest()
        return hmac.compare_digest(sig, expected_sig)
    except Exception:
        return False

def admin_required(f):
    """Decorator to strictly require admin authentication"""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        auth_header = request.headers.get('Authorization', '')
        token = ''
        if auth_header.startswith('Bearer '):
            token = auth_header.split(' ', 1)[1].strip()
        elif 'token' in request.args:
            token = request.args.get('token', '').strip()
            
        if not verify_admin_token(token):
            return jsonify({'error': 'Unauthorized: Admin access strictly restricted'}), 401
        return f(*args, **kwargs)
    return decorated_function

# --- Admin Auth Endpoints ---

@api_bp.route('/admin/login', methods=['POST'])
def admin_login():
    """Authenticate admin and provide session token"""
    try:
        data = request.get_json() or {}
        username = data.get('username', '').strip()
        password = data.get('password', '')

        expected_user = current_app.config.get('ADMIN_USERNAME', 'antony').strip()
        expected_pw = current_app.config.get('ADMIN_PASSWORD', 'arunga2026!')

        if username.lower() == expected_user.lower() and password == expected_pw:
            token = generate_admin_token(expected_user)
            return jsonify({
                'success': True,
                'message': 'Admin authenticated successfully',
                'token': token,
                'user': expected_user
            }), 200
        else:
            return jsonify({'error': 'Invalid administrator credentials'}), 401
    except Exception as e:
        return jsonify({'error': 'Authentication request failed'}), 500

@api_bp.route('/admin/verify', methods=['GET'])
def admin_verify():
    """Check if current admin session is valid"""
    auth_header = request.headers.get('Authorization', '')
    token = auth_header.split(' ', 1)[1].strip() if auth_header.startswith('Bearer ') else request.args.get('token', '')
    if verify_admin_token(token):
        return jsonify({'valid': True, 'user': current_app.config.get('ADMIN_USERNAME', 'antony')}), 200
    return jsonify({'valid': False}), 401

# --- Projects Endpoints ---

@api_bp.route('/projects', methods=['GET'])
def get_projects():
    """Get all projects"""
    try:
        projects = Project.query.order_by(Project.created_at.desc()).all()
        return jsonify([project.to_dict() for project in projects]), 200
    except Exception:
        return jsonify({'error': 'Failed to retrieve projects'}), 500

@api_bp.route('/projects/<int:project_id>', methods=['GET'])
def get_project(project_id):
    """Get a specific project by ID"""
    try:
        project = Project.query.get_or_404(project_id)
        return jsonify(project.to_dict()), 200
    except Exception:
        return jsonify({'error': 'Project not found'}), 404

@api_bp.route('/projects', methods=['POST'])
@admin_required
def create_project():
    """Create a new project (Admin Only)"""
    try:
        data = request.get_json() or {}
        if not data.get('title') or not data.get('description'):
            return jsonify({'error': 'Title and description are required'}), 400
        
        technologies = ','.join(data.get('technologies', [])) if isinstance(data.get('technologies'), list) else data.get('technologies', '')
        
        project = Project(
            title=data['title'],
            description=data['description'],
            technologies=technologies,
            link=data.get('link', ''),
            image_url=data.get('image_url', ''),
            status=data.get('status', 'completed')
        )
        
        db.session.add(project)
        db.session.commit()
        return jsonify(project.to_dict()), 201
    except Exception:
        db.session.rollback()
        return jsonify({'error': 'Failed to create project'}), 500

# --- Contact Form Endpoints ---

@api_bp.route('/contact', methods=['POST'])
def submit_contact():
    """Handle contact form submissions with validation, persistence, rate limiting, and verified delivery."""
    try:
        forwarded_for = request.headers.get('X-Forwarded-For')
        ip_address = forwarded_for.split(',')[0].strip() if forwarded_for else (request.remote_addr or 'unknown')

        if not _check_contact_rate_limit(ip_address):
            return jsonify({
                'error': 'Too many contact submissions. Please wait a minute before retrying.',
                'delivery_status': 'FAILED'
            }), 429

        data = request.get_json() or {}
        name = str(data.get('name', '')).strip()
        email = str(data.get('email', '')).strip()
        message = str(data.get('message', '')).strip()
        channel = str(data.get('channel', 'web_form')).strip()[:40] or 'web_form'

        if not name or not email or not message:
            return jsonify({'error': 'Name, email, and message are required'}), 400

        if len(name) < 2 or len(message) < 5 or '@' not in email or '.' not in email.split('@')[-1]:
            return jsonify({'error': 'Please provide a valid name, email address, and message (at least 5 characters).'}), 400

        # Duplicate prevention: block identical email + message within 5 minutes
        five_mins_ago = datetime.utcnow() - timedelta(minutes=5)
        dup = Contact.query.filter(
            Contact.email == email,
            Contact.message == message,
            Contact.created_at >= five_mins_ago
        ).first()
        if dup:
            return jsonify({
                'error': 'Duplicate submission detected. Your message was already recorded.',
                'submission_id': dup.id,
                'delivery_status': dup.delivery_status or 'PENDING'
            }), 409

        contact = Contact(
            name=name[:100],
            email=email[:120],
            message=message[:4000],
            channel=channel,
            delivery_status='ACCEPTED',
            ip_address=ip_address[:64],
            user_agent=request.headers.get('User-Agent', '')[:255],
            is_read=False
        )
        db.session.add(contact)
        db.session.commit()

        # Attempt actual delivery and verify provider confirmation
        status, provider_ref, error_reason = _deliver_contact_via_smtp(contact)
        contact.delivery_status = status
        contact.provider_reference = provider_ref
        contact.error_reason = error_reason
        contact.updated_at = datetime.utcnow()
        _append_retry_history(contact, status, provider_ref, error_reason)
        db.session.commit()

        if status == 'DELIVERED':
            user_msg = 'Message Delivered and confirmed by mail server.'
            http_code = 201
        elif status == 'PENDING':
            user_msg = 'Submission recorded, awaiting email provider configuration (not yet email-delivered).'
            http_code = 202
        else:
            user_msg = 'Submission saved, but email delivery failed. You can retry or contact via WhatsApp/email.'
            http_code = 202

        current_app.logger.info(f"Contact #{contact.id} from {name} <{email}> status={status}")

        return jsonify({
            'message': user_msg,
            'submission_id': contact.id,
            'delivery_status': status,
            'provider_reference': provider_ref,
            'data': contact.to_dict()
        }), http_code
    except Exception as e:
        db.session.rollback()
        current_app.logger.error(f"Contact submit error: {e}")
        return jsonify({
            'error': 'Failed to submit contact message. Please try again or email directly.',
            'delivery_status': 'FAILED'
        }), 500

@api_bp.route('/contacts', methods=['GET'])
@admin_required
def get_contacts():
    """Get all contact submissions (Strictly Admin Only)"""
    try:
        contacts = Contact.query.order_by(Contact.created_at.desc()).all()
        return jsonify([contact.to_dict() for contact in contacts]), 200
    except Exception:
        return jsonify({'error': 'Failed to retrieve contacts'}), 500

@api_bp.route('/contacts/<int:contact_id>/toggle-read', methods=['PATCH', 'POST'])
@admin_required
def toggle_contact_read(contact_id):
    """Mark contact as read / unread (Admin Only)"""
    try:
        contact = Contact.query.get_or_404(contact_id)
        contact.is_read = not bool(contact.is_read)
        db.session.commit()
        return jsonify({'success': True, 'contact': contact.to_dict()}), 200
    except Exception:
        db.session.rollback()
        return jsonify({'error': 'Failed to update contact'}), 500

@api_bp.route('/contacts/<int:contact_id>', methods=['DELETE'])
@admin_required
def delete_contact(contact_id):
    """Delete a contact message (Admin Only)"""
    try:
        contact = Contact.query.get_or_404(contact_id)
        db.session.delete(contact)
        db.session.commit()
        return jsonify({'success': True, 'message': 'Message deleted successfully'}), 200
    except Exception:
        db.session.rollback()
        return jsonify({'error': 'Failed to delete message'}), 500

@api_bp.route('/contacts/export', methods=['GET'])
@admin_required
def export_contacts():
    """Export all contact messages to CSV (Admin Only)"""
    try:
        contacts = Contact.query.order_by(Contact.created_at.desc()).all()
        si = io.StringIO()
        cw = csv.writer(si)
        cw.writerow(['ID', 'Name', 'Email', 'Message', 'Is Read', 'Date (UTC)'])
        for c in contacts:
            cw.writerow([c.id, c.name, c.email, c.message, 'Yes' if c.is_read else 'No', c.created_at.strftime('%Y-%m-%d %H:%M:%S')])
        
        output = si.getvalue()
        return Response(
            output,
            mimetype="text/csv",
            headers={"Content-disposition": "attachment; filename=portfolio_contacts_export.csv"}
        )
    except Exception:
        return jsonify({'error': 'Failed to export CSV'}), 500

# --- Admin Audit Logs Endpoints ---

@api_bp.route('/admin/audit-logs', methods=['GET'])
@admin_required
def get_admin_audit_logs():
    """Protected audit log listing with search, status/date filtering, pagination, and KPIs."""
    try:
        search = request.args.get('search', '').strip().lower()
        status_filter = request.args.get('status', '').strip().upper()
        date_from = request.args.get('date_from', '').strip()
        date_to = request.args.get('date_to', '').strip()
        page = max(request.args.get('page', 1, type=int), 1)
        per_page = min(max(request.args.get('per_page', 15, type=int), 1), 100)

        query = Contact.query
        if status_filter in {'PENDING', 'ACCEPTED', 'DELIVERED', 'FAILED'}:
            query = query.filter(Contact.delivery_status == status_filter)
        if date_from:
            try:
                dt_from = datetime.fromisoformat(date_from)
                query = query.filter(Contact.created_at >= dt_from)
            except ValueError:
                pass
        if date_to:
            try:
                dt_to = datetime.fromisoformat(date_to) + timedelta(days=1)
                query = query.filter(Contact.created_at < dt_to)
            except ValueError:
                pass
        if search:
            like = f"%{search}%"
            query = query.filter(
                db.or_(
                    func.lower(Contact.name).like(like),
                    func.lower(Contact.email).like(like),
                    func.lower(Contact.message).like(like),
                    func.lower(func.coalesce(Contact.provider_reference, '')).like(like)
                )
            )

        total_filtered = query.count()
        rows = query.order_by(Contact.created_at.desc()).offset((page - 1) * per_page).limit(per_page).all()

        # Global KPI summary
        all_count = Contact.query.count()
        delivered_count = Contact.query.filter_by(delivery_status='DELIVERED').count()
        failed_count = Contact.query.filter_by(delivery_status='FAILED').count()
        pending_count = Contact.query.filter(Contact.delivery_status.in_(['PENDING', 'ACCEPTED'])).count()
        total_retries = db.session.query(func.coalesce(func.sum(Contact.retry_count), 0)).scalar() or 0
        success_rate = round((delivered_count / all_count) * 100, 1) if all_count > 0 else 0.0

        return jsonify({
            'summary': {
                'total_submissions': all_count,
                'delivered': delivered_count,
                'failed': failed_count,
                'pending': pending_count,
                'success_rate': success_rate,
                'total_retries': int(total_retries)
            },
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': total_filtered,
                'pages': max((total_filtered + per_page - 1) // per_page, 1)
            },
            'logs': [r.to_dict() for r in rows]
        }), 200
    except Exception as e:
        current_app.logger.error(f"Audit log fetch error: {e}")
        return jsonify({'error': 'Failed to retrieve audit logs'}), 500

@api_bp.route('/admin/audit-logs/<int:contact_id>/retry', methods=['POST'])
@admin_required
def retry_contact_delivery(contact_id):
    """Manually retry delivery of a persisted contact submission (Admin Only)."""
    try:
        contact = Contact.query.get_or_404(contact_id)
        contact.retry_count = int(contact.retry_count or 0) + 1
        status, provider_ref, error_reason = _deliver_contact_via_smtp(contact)
        contact.delivery_status = status
        contact.provider_reference = provider_ref
        contact.error_reason = error_reason
        contact.updated_at = datetime.utcnow()
        _append_retry_history(contact, status, provider_ref, error_reason)
        db.session.commit()
        return jsonify({'success': True, 'log': contact.to_dict()}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': f'Retry failed: {e}'}), 500

@api_bp.route('/admin/audit-logs/export', methods=['GET'])
@admin_required
def export_audit_logs():
    """Authorized CSV export of contact delivery audit logs."""
    try:
        rows = Contact.query.order_by(Contact.created_at.desc()).all()
        si = io.StringIO()
        cw = csv.writer(si)
        cw.writerow(['Submission ID', 'Timestamp (UTC)', 'Channel', 'Name', 'Email', 'Delivery Status', 'Provider Reference', 'Retry Count', 'Error Reason'])
        for c in rows:
            cw.writerow([
                c.id,
                c.created_at.strftime('%Y-%m-%d %H:%M:%S') if c.created_at else '',
                c.channel or 'web_form',
                c.name,
                c.email,
                c.delivery_status or 'PENDING',
                c.provider_reference or '',
                int(c.retry_count or 0),
                c.error_reason or ''
            ])
        return Response(
            si.getvalue(),
            mimetype="text/csv",
            headers={"Content-disposition": "attachment; filename=contact_audit_logs.csv"}
        )
    except Exception:
        return jsonify({'error': 'Failed to export audit logs CSV'}), 500

# --- Analytics Endpoints ---

@api_bp.route('/analytics/track', methods=['POST'])
def track_visit():
    """Track a page visit in real-time"""
    try:
        data = request.get_json() or {}
        page = data.get('page', '').strip()
        if not page:
            return jsonify({'error': 'Page name is required'}), 400
        
        # Get real client IP (handles proxy / CDN headers)
        forwarded_for = request.headers.get('X-Forwarded-For')
        if forwarded_for:
            ip_address = forwarded_for.split(',')[0].strip()
        else:
            ip_address = request.remote_addr or 'unknown'
            
        analytics = Analytics(
            page=page,
            ip_address=ip_address,
            user_agent=request.headers.get('User-Agent', '')[:200],
            referrer=data.get('referrer', '')[:200]
        )
        
        db.session.add(analytics)
        db.session.commit()
        
        return jsonify({'message': 'Visit tracked successfully'}), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Failed to record visit'}), 500

@api_bp.route('/analytics/stats', methods=['GET'])
def get_analytics_stats():
    """Get aggregated analytics summary statistics"""
    try:
        total_visits = Analytics.query.count()
        
        # Visits by page
        visits_by_page = db.session.query(
            Analytics.page,
            func.count(Analytics.id).label('count')
        ).group_by(Analytics.page).all()
        
        # Visits today
        today_start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
        today_visits = Analytics.query.filter(Analytics.timestamp >= today_start).count()

        # Active in last 15 minutes
        fifteen_mins_ago = datetime.utcnow() - timedelta(minutes=15)
        active_recent = Analytics.query.filter(Analytics.timestamp >= fifteen_mins_ago).count()
        
        # Unread contacts count
        unread_contacts = Contact.query.filter_by(is_read=False).count()
        total_contacts = Contact.query.count()

        return jsonify({
            'total_visits': total_visits,
            'today_visits': today_visits,
            'active_recent': active_recent,
            'unread_contacts': unread_contacts,
            'total_contacts': total_contacts,
            'visits_by_page': [{'page': page, 'count': count} for page, count in visits_by_page]
        }), 200
    except Exception:
        return jsonify({'error': 'Failed to calculate statistics'}), 500

@api_bp.route('/analytics/visits', methods=['GET'])
@admin_required
def get_all_visits():
    """Get detailed visit logs (Strictly Admin Only)"""
    try:
        limit = request.args.get('limit', 150, type=int)
        visits = Analytics.query.order_by(Analytics.timestamp.desc()).limit(limit).all()
        return jsonify([visit.to_dict() for visit in visits]), 200
    except Exception:
        return jsonify({'error': 'Failed to retrieve visits'}), 500

@api_bp.route('/analytics/live', methods=['GET'])
@admin_required
def get_live_stream():
    """Real-time data feed for live admin dashboard polling"""
    try:
        since_visit_id = request.args.get('since_visit_id', 0, type=int)
        since_contact_id = request.args.get('since_contact_id', 0, type=int)

        # Get new visits since last check
        new_visits = Analytics.query.filter(Analytics.id > since_visit_id).order_by(Analytics.timestamp.desc()).limit(50).all()
        
        # Get new contacts since last check
        new_contacts = Contact.query.filter(Contact.id > since_contact_id).order_by(Contact.created_at.desc()).limit(20).all()

        # Totals
        total_visits = Analytics.query.count()
        today_start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
        today_visits = Analytics.query.filter(Analytics.timestamp >= today_start).count()
        fifteen_mins_ago = datetime.utcnow() - timedelta(minutes=15)
        active_recent = Analytics.query.filter(Analytics.timestamp >= fifteen_mins_ago).count()
        unread_contacts = Contact.query.filter_by(is_read=False).count()
        total_contacts = Contact.query.count()

        return jsonify({
            'new_visits': [v.to_dict() for v in new_visits],
            'new_contacts': [c.to_dict() for c in new_contacts],
            'stats': {
                'total_visits': total_visits,
                'today_visits': today_visits,
                'active_recent': active_recent,
                'unread_contacts': unread_contacts,
                'total_contacts': total_contacts,
                'timestamp': datetime.utcnow().isoformat()
            }
        }), 200
    except Exception:
        return jsonify({'error': 'Failed to retrieve live stream'}), 500

# --- Health Check ---

@api_bp.route('/health', methods=['GET'])
def health_check():
    """API health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'database': 'connected',
        'timestamp': datetime.utcnow().isoformat()
    }), 200
