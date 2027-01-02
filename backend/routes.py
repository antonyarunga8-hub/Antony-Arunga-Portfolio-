from flask import Blueprint, request, jsonify, current_app, Response, g
from models import db, Project, Contact, Analytics
from datetime import datetime, timedelta
from sqlalchemy import func, text
import csv
import io
import json
import os
import re
import smtplib
import uuid
from email.message import EmailMessage

import content
import crm
import github_stats
import security
from security import admin_required, audit, client_ip, record_event

api_bp = Blueprint('api', __name__)

EMAIL = re.compile(r"^[^@\s<>\"',;]+@[^@\s<>\"',;]+\.[^@\s<>\"',;.]{2,}$")


def _json_object():
    data = request.get_json(silent=True)
    return data if isinstance(data, dict) else {}


def _csv_cell(value):
    """Stop spreadsheet programs from running visitor text as a formula."""
    value = '' if value is None else str(value)
    return "'" + value if value[:1] in ('=', '+', '-', '@', '\t', '\r') else value

def _deliver_contact_via_smtp(contact):
    """Attempt real email delivery via SMTP when configured.
    SMTP can only confirm that the mail server took the message, so success is ACCEPTED.
    DELIVERED is set by an administrator who has seen the message arrive.
    """
    smtp_host = os.environ.get('SMTP_HOST', '').strip()
    smtp_port = int(os.environ.get('SMTP_PORT', '587'))
    smtp_user = os.environ.get('SMTP_USER', '').strip()
    smtp_pass = os.environ.get('SMTP_PASS', '').strip()
    recipient = os.environ.get('CONTACT_RECIPIENT_EMAIL', '').strip() or smtp_user

    if not (smtp_host and smtp_user and smtp_pass and recipient):
        return 'PENDING', '', 'Email delivery provider is not configured (awaiting SMTP_* environment variables).'

    msg = EmailMessage()
    # A line break in a header would let a visitor add headers of their own.
    sender = re.sub(r'[\r\n]+', ' ', contact.name)
    msg['Subject'] = f'Portfolio Contact #{contact.id}: {sender}'
    msg['From'] = smtp_user
    msg['To'] = recipient
    msg['Reply-To'] = contact.email
    msg.set_content(
        f"Submission ID: {contact.id}\n"
        f"From: {contact.name} <{contact.email}>\n"
        f"Channel: {contact.channel}\n"
        f"Enquiry type: {contact.category or 'general'}\n"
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
        return 'ACCEPTED', provider_ref, ''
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

# --- Admin Auth Endpoints ---

@api_bp.route('/admin/login', methods=['POST'])
def admin_login():
    """Authenticate the administrator and start a revocable session."""
    if not security.password_configured():
        record_event('LOGIN_DISABLED', 'Sign-in attempted with no admin password configured')
        return jsonify({'error': 'Admin sign-in is not configured on this server.'}), 503
    if security.login_blocked():
        record_event('LOGIN_BLOCKED', 'Sign-in refused: too many failed attempts')
        return jsonify({'error': 'Too many failed attempts. Try again in 15 minutes.'}), 429
    data = _json_object()
    username, password = str(data.get('username') or '')[:200], str(data.get('password') or '')[:500]
    if not security.check_credentials(username, password):
        record_event('LOGIN_FAILED', 'Failed admin sign-in')
        return jsonify({'error': 'Invalid administrator credentials'}), 401
    token, session = security.start_session()
    record_event('LOGIN_SUCCESS', 'Admin signed in')
    return jsonify({
        'success': True,
        'message': 'Admin authenticated successfully',
        'token': token,
        'user': session.username,
        'expires_at': session.expires_at.isoformat()
    }), 200

@api_bp.route('/admin/verify', methods=['GET'])
def admin_verify():
    """Check if current admin session is valid"""
    session = security.current_session()
    if session:
        return jsonify({'valid': True, 'user': session.username,
                        'expires_at': session.expires_at.isoformat()}), 200
    return jsonify({'valid': False}), 401

@api_bp.route('/admin/logout', methods=['POST'])
@admin_required
def admin_logout():
    """End this session, or every session with {"all": true}."""
    now = datetime.utcnow()
    if _json_object().get('all'):
        security.AdminSession.query.filter_by(revoked_at=None).update({'revoked_at': now})
        audit('session.revoke_all', summary='Signed out everywhere')
    else:
        g.admin_session.revoked_at = now
        audit('session.logout')
    db.session.commit()
    return jsonify({'success': True}), 200

# --- Public content ---

@api_bp.route('/content', methods=['GET'])
def get_content():
    """Everything published through the CMS, grouped by kind."""
    response = jsonify(content.published())
    response.headers['Cache-Control'] = 'public, max-age=60, stale-while-revalidate=600'
    response.add_etag()
    return response.make_conditional(request)

@api_bp.route('/stats/github', methods=['GET'])
def get_github_stats():
    """Verified commit total for the public repositories."""
    response = jsonify(github_stats.current())
    response.headers['Cache-Control'] = 'public, max-age=3600'
    return response

# --- Projects Endpoints ---

def public_project(project):
    return {**project.to_dict(), 'link': content.public_link(project.link)}


@api_bp.route('/projects', methods=['GET'])
def get_projects():
    """Get all projects"""
    try:
        projects = Project.query.order_by(Project.created_at.desc()).all()
        return jsonify([public_project(project) for project in projects]), 200
    except Exception:
        return jsonify({'error': 'Failed to retrieve projects'}), 500

@api_bp.route('/projects/<int:project_id>', methods=['GET'])
def get_project(project_id):
    """Get a specific project by ID"""
    try:
        project = db.session.get(Project, project_id)
        if project is None:
            return jsonify({'error': 'Project not found'}), 404
        return jsonify(public_project(project)), 200
    except Exception:
        return jsonify({'error': 'Failed to retrieve project'}), 500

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
        audit('project.create', project.title)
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
        ip_address = client_ip()

        if not security.contact_limiter.allow(ip_address):
            record_event('RATE_LIMITED', 'Contact form limit reached')
            return jsonify({
                'error': 'Too many contact submissions. Please wait a minute before retrying.',
                'delivery_status': 'FAILED'
            }), 429

        data = _json_object()
        # People never see this field, so only an automated form filler completes it.
        if str(data.get('website') or '').strip():
            record_event('CONTACT_ABUSE', 'Hidden trap field was filled in')
            return jsonify({'error': 'This submission could not be accepted.'}), 400

        name = str(data.get('name', '')).strip()
        email = str(data.get('email', '')).strip()
        message = str(data.get('message', '')).strip()
        channel = str(data.get('channel', 'web_form')).strip()[:40] or 'web_form'
        category = str(data.get('category', '')).strip().lower()
        if category not in crm.CATEGORIES:
            category = 'general'
        source = str(data.get('source', '')).strip()[:120]

        if not name or not email or not message:
            return jsonify({'error': 'Name, email, and message are required'}), 400

        if len(name) < 2 or len(message) < 5 or not EMAIL.match(email):
            return jsonify({'error': 'Please provide a valid name, email address, and message (at least 5 characters).'}), 400

        if len(name) > 100 or len(email) > 120 or len(message) > 4000:
            return jsonify({'error': 'Please keep the name under 100 characters and the message under 4,000.'}), 400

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
            delivery_status='PENDING',
            category=category,
            source=source,
            ip_address=ip_address[:64],
            user_agent=request.headers.get('User-Agent', '')[:255],
            is_read=False
        )
        db.session.add(contact)
        db.session.flush()
        crm.attach_lead(contact)
        db.session.commit()

        # Attempt actual delivery and verify provider confirmation
        status, provider_ref, error_reason = _deliver_contact_via_smtp(contact)
        contact.delivery_status = status
        contact.provider_reference = provider_ref
        contact.error_reason = error_reason
        contact.updated_at = datetime.utcnow()
        _append_retry_history(contact, status, provider_ref, error_reason)
        db.session.commit()

        if status == 'ACCEPTED':
            user_msg = 'Your message was saved and the mail server accepted it for delivery.'
            http_code = 201
        elif status == 'PENDING':
            user_msg = 'Your message was saved. Email notification is not active yet, so Antony will see it in the dashboard.'
            http_code = 202
        else:
            user_msg = 'Your message was saved, but the email notification failed. For anything urgent, use WhatsApp or email.'
            http_code = 202

        current_app.logger.info(f"Contact #{contact.id} status={status}")

        return jsonify({
            'message': user_msg,
            'submission_id': contact.id,
            'delivery_status': status,
            'provider_reference': provider_ref
        }), http_code
    except Exception as e:
        db.session.rollback()
        current_app.logger.exception('Contact submit error')
        record_event('APP_ERROR', f'{type(e).__name__} on /api/contact')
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
        contact = db.session.get(Contact, contact_id)
        if contact is None:
            return jsonify({'error': 'Message not found'}), 404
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
        contact = db.session.get(Contact, contact_id)
        if contact is None:
            return jsonify({'error': 'Message not found'}), 404
        db.session.delete(contact)
        audit('contact.delete', f'contact:{contact_id}')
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
            cw.writerow([c.id, _csv_cell(c.name), _csv_cell(c.email), _csv_cell(c.message), 'Yes' if c.is_read else 'No', c.created_at.strftime('%Y-%m-%d %H:%M:%S')])
        
        output = si.getvalue()
        audit('contact.export', summary=f'{len(contacts)} messages')
        db.session.commit()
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
        contact = db.session.get(Contact, contact_id)
        if contact is None:
            return jsonify({'error': 'Message not found'}), 404
        contact.retry_count = int(contact.retry_count or 0) + 1
        status, provider_ref, error_reason = _deliver_contact_via_smtp(contact)
        contact.delivery_status = status
        contact.provider_reference = provider_ref
        contact.error_reason = error_reason
        contact.updated_at = datetime.utcnow()
        _append_retry_history(contact, status, provider_ref, error_reason)
        audit('contact.retry', f'contact:{contact_id}', status)
        db.session.commit()
        return jsonify({'success': True, 'log': contact.to_dict()}), 200
    except Exception:
        db.session.rollback()
        current_app.logger.exception('Delivery retry failed')
        return jsonify({'error': 'Retry failed'}), 500

@api_bp.route('/admin/audit-logs/<int:contact_id>/confirm', methods=['POST'])
@admin_required
def confirm_contact_delivery(contact_id):
    """Record that the administrator has seen this email arrive."""
    contact = db.session.get(Contact, contact_id)
    if contact is None:
        return jsonify({'error': 'Message not found'}), 404
    if contact.delivery_status != 'ACCEPTED':
        return jsonify({'error': 'Only a message the mail server accepted can be confirmed'}), 409
    contact.delivery_status = 'DELIVERED'
    contact.updated_at = datetime.utcnow()
    _append_retry_history(contact, 'DELIVERED', contact.provider_reference, '')
    audit('contact.confirm_delivery', f'contact:{contact_id}')
    db.session.commit()
    return jsonify({'success': True, 'log': contact.to_dict()}), 200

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
                _csv_cell(c.channel or 'web_form'),
                _csv_cell(c.name),
                _csv_cell(c.email),
                c.delivery_status or 'PENDING',
                c.provider_reference or '',
                int(c.retry_count or 0),
                c.error_reason or ''
            ])
        audit('audit_log.export', summary=f'{len(rows)} rows')
        db.session.commit()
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
        ip_address = client_ip()
        if not security.track_limiter.allow(ip_address):
            return jsonify({'error': 'Too many requests'}), 429
        data = _json_object()
        page = str(data.get('page') or '').strip()[:100]
        if not page:
            return jsonify({'error': 'Page name is required'}), 400

        analytics = Analytics(
            page=page,
            ip_address=ip_address[:50],
            user_agent=request.headers.get('User-Agent', '')[:200],
            referrer=str(data.get('referrer') or '')[:200],
            source=str(data.get('source') or '')[:120]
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
        
        stats = {
            'total_visits': total_visits,
            'today_visits': today_visits,
            'active_recent': active_recent,
            'visits_by_page': [{'page': page, 'count': count} for page, count in visits_by_page]
        }
        # How many people have written in is for the administrator only.
        if security.current_session():
            stats['unread_contacts'] = Contact.query.filter_by(is_read=False).count()
            stats['total_contacts'] = Contact.query.count()
        return jsonify(stats), 200
    except Exception:
        return jsonify({'error': 'Failed to calculate statistics'}), 500

@api_bp.route('/analytics/visits', methods=['GET'])
@admin_required
def get_all_visits():
    """Get detailed visit logs (Strictly Admin Only)"""
    try:
        limit = min(max(request.args.get('limit', 150, type=int), 1), 1000)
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
    ok = database_ok()
    return jsonify({
        'status': 'healthy' if ok else 'degraded',
        'database': 'connected' if ok else 'unavailable',
        'timestamp': datetime.utcnow().isoformat()
    }), 200 if ok else 503


def database_ok():
    try:
        db.session.execute(text('SELECT 1'))
        return True
    except Exception:
        db.session.rollback()
        return False
