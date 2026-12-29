"""Admin API for the CMS, CRM, content plan, security centre and analytics."""
import json
import re
from collections import Counter
from datetime import date, datetime, timedelta
from urllib.parse import urlparse

from flask import Blueprint, current_app, jsonify, request
from sqlalchemy import func

import content
import crm
import security
from models import (AdminAudit, AdminSession, Analytics, Contact, ContentItem, Lead, LeadActivity,
                    PlanItem, SecurityEvent, db)
from security import admin_required, audit

admin_bp = Blueprint('admin_api', __name__)


@admin_bp.errorhandler(content.Invalid)
def _invalid(error):
    db.session.rollback()
    return jsonify({'error': str(error)}), 400


def _body():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        raise content.Invalid('A JSON object is required')
    return data


def _find(model, item_id):
    item = db.session.get(model, item_id)
    if item is None:
        raise LookupError
    return item


@admin_bp.errorhandler(LookupError)
def _missing(_error):
    return jsonify({'error': 'Not found'}), 404


def _date(value, name='date'):
    try:
        return datetime.fromisoformat(str(value).replace('Z', '')).replace(tzinfo=None)
    except ValueError:
        raise content.Invalid(f'{name} must be an ISO date')


def _paginate(query, order):
    page = max(request.args.get('page', 1, type=int), 1)
    per_page = min(max(request.args.get('per_page', 20, type=int), 1), 100)
    total = query.count()
    rows = query.order_by(*order).offset((page - 1) * per_page).limit(per_page).all()
    return rows, {'page': page, 'per_page': per_page, 'total': total,
                  'pages': max((total + per_page - 1) // per_page, 1)}


def _between(query, column):
    if request.args.get('date_from'):
        query = query.filter(column >= _date(request.args['date_from'], 'date_from'))
    if request.args.get('date_to'):
        query = query.filter(column < _date(request.args['date_to'], 'date_to') + timedelta(days=1))
    return query


def _like(*columns):
    term = request.args.get('search', '').strip().lower()
    if not term:
        return None
    term = term.replace('\\', '\\\\').replace('%', '\\%').replace('_', '\\_')
    return db.or_(*[func.lower(func.coalesce(c, '')).like(f'%{term}%', escape='\\') for c in columns])


# --- CMS ---

@admin_bp.route('/content/schema')
@admin_required
def content_schema():
    return jsonify({kind: {**spec, 'choices': {f: list(v) for (k, f), v in content.CHOICES.items() if k == kind}}
                    for kind, spec in content.KINDS.items()})


@admin_bp.route('/content')
@admin_required
def content_list():
    query = ContentItem.query
    if request.args.get('kind'):
        query = query.filter_by(kind=request.args['kind'])
    if request.args.get('status') in ('draft', 'published'):
        query = query.filter_by(status=request.args['status'])
    match = _like(ContentItem.title, ContentItem.slug)
    if match is not None:
        query = query.filter(match)
    rows = query.order_by(ContentItem.kind, ContentItem.position, ContentItem.id).all()
    return jsonify([r.to_dict() for r in rows])


@admin_bp.route('/content', methods=['POST'])
@admin_required
def content_create():
    data = _body()
    if data.get('kind') not in content.KINDS:
        raise content.Invalid('Unknown content type')
    last = db.session.query(func.max(ContentItem.position)).filter_by(kind=data['kind']).scalar()
    item = ContentItem(kind=data['kind'], position=(last if last is not None else -1) + 1, status='draft')
    content.apply(item, data)
    db.session.add(item)
    audit('content.create', f'{item.kind}:{item.slug}', item.title)
    db.session.commit()
    return jsonify(item.to_dict()), 201


@admin_bp.route('/content/<int:item_id>', methods=['PUT', 'PATCH'])
@admin_required
def content_update(item_id):
    item, data = _find(ContentItem, item_id), _body()
    before = item.status
    with db.session.no_autoflush:
        content.apply(item, data)
    action = 'content.update' if before == item.status else (
        'content.publish' if item.status == 'published' else 'content.unpublish')
    audit(action, f'{item.kind}:{item.slug}', 'Changed ' + ', '.join(sorted(data)))
    db.session.commit()
    return jsonify(item.to_dict())


@admin_bp.route('/content/<int:item_id>', methods=['DELETE'])
@admin_required
def content_delete(item_id):
    item = _find(ContentItem, item_id)
    if not item.slug or item.status == 'published':
        return jsonify({'error': 'Unpublish this item before deleting it'}), 409
    if any(r['slug'] == item.slug for r in _seed_rows(item.kind)):
        return jsonify({'error': 'This item ships with the site and would return on the next deploy. Keep it as a draft to hide it.'}), 409
    audit('content.delete', f'{item.kind}:{item.slug}', item.title)
    db.session.delete(item)
    db.session.commit()
    return jsonify({'success': True})


def _seed_rows(kind):
    try:
        with open(content.SEED_PATH, encoding='utf-8') as handle:
            return json.load(handle).get(kind, [])
    except FileNotFoundError:
        return []


@admin_bp.route('/content/<int:item_id>/reset', methods=['POST'])
@admin_required
def content_reset(item_id):
    """Discard edits and return to the version that ships with the site."""
    item = _find(ContentItem, item_id)
    if not any(r['slug'] == item.slug for r in _seed_rows(item.kind)):
        return jsonify({'error': 'This item has no original version'}), 409
    item.customised = False
    audit('content.reset', f'{item.kind}:{item.slug}')
    db.session.commit()
    content.seed()
    return jsonify(item.to_dict())


@admin_bp.route('/content/reorder', methods=['POST'])
@admin_required
def content_reorder():
    data = _body()
    ids = data.get('ids')
    rows = {i.id: i for i in ContentItem.query.filter_by(kind=str(data.get('kind')))}
    if not isinstance(ids, list) or not rows or len(ids) != len(rows) or set(map(str, ids)) != set(map(str, rows)):
        raise content.Invalid('ids must list every item of this type once')
    for position, item_id in enumerate(ids):
        item = rows[int(item_id)]
        if item.position != position:
            item.position, item.customised = position, True
    audit('content.reorder', data['kind'])
    db.session.commit()
    return jsonify({'success': True})


# --- CRM ---

def _open_follow_ups():
    return LeadActivity.query.filter(LeadActivity.kind == 'follow_up', LeadActivity.done_at.is_(None))


def _sync_follow_up(lead):
    db.session.flush()
    lead.follow_up_at = _open_follow_ups().filter_by(lead_id=lead.id).with_entities(
        func.min(LeadActivity.due_at)).scalar()


@admin_bp.route('/leads')
@admin_required
def leads_list():
    query = Lead.query
    if request.args.get('stage') in crm.STAGES:
        query = query.filter_by(stage=request.args['stage'])
    if request.args.get('category') in crm.CATEGORIES:
        query = query.filter_by(category=request.args['category'])
    if request.args.get('due') == '1':
        query = query.filter(Lead.follow_up_at <= datetime.utcnow())
    match = _like(Lead.name, Lead.email, Lead.company)
    if match is not None:
        query = query.filter(match)
    rows, pagination = _paginate(_between(query, Lead.created_at), [Lead.updated_at.desc(), Lead.id.desc()])
    counts = dict(db.session.query(Contact.lead_id, func.count()).filter(
        Contact.lead_id.in_([r.id for r in rows])).group_by(Contact.lead_id).all())
    return jsonify({'leads': [{**r.to_dict(), 'enquiries': counts.get(r.id, 0)} for r in rows],
                    'pagination': pagination, 'stages': crm.STAGE_LABELS, 'categories': crm.CATEGORIES})


def _lead_fields(lead, data):
    for field, limit in (('name', 100), ('company', 120), ('phone', 40), ('source', 120)):
        if field in data:
            value = str(data[field] or '').strip()
            if len(value) > limit or (field == 'name' and not value):
                raise content.Invalid(f'{field} is missing or too long')
            setattr(lead, field, value)
    if 'category' in data:
        if data['category'] not in crm.CATEGORIES:
            raise content.Invalid('Unknown category')
        lead.category = data['category']


@admin_bp.route('/leads', methods=['POST'])
@admin_required
def lead_create():
    from routes import EMAIL
    data = _body()
    email = str(data.get('email') or '').strip().lower()
    if not EMAIL.match(email) or len(email) > 120:
        raise content.Invalid('A valid email address is required')
    if Lead.query.filter_by(email=email).first():
        return jsonify({'error': 'A lead with this email already exists'}), 409
    lead = Lead(email=email, stage='new', category='general')
    _lead_fields(lead, {'name': '', 'source': 'added manually', **data})
    db.session.add(lead)
    db.session.flush()
    audit('lead.create', f'lead:{lead.id}')
    db.session.commit()
    return jsonify(lead.to_dict()), 201


@admin_bp.route('/leads/<int:lead_id>')
@admin_required
def lead_detail(lead_id):
    lead = _find(Lead, lead_id)
    suggestions = crm.suggest_projects(lead)
    return jsonify({**lead.to_dict(),
                    'enquiries': [c.to_dict() for c in lead.enquiries.order_by(Contact.created_at.desc())],
                    'activities': [a.to_dict() for a in lead.activities.order_by(LeadActivity.id.desc())],
                    'suggested_projects': suggestions,
                    'follow_up_draft': crm.follow_up_draft(lead, suggestions)})


@admin_bp.route('/leads/<int:lead_id>', methods=['PATCH'])
@admin_required
def lead_update(lead_id):
    lead, data = _find(Lead, lead_id), _body()
    _lead_fields(lead, data)
    if 'stage' in data and data['stage'] != lead.stage:
        if data['stage'] not in crm.STAGES:
            raise content.Invalid('Unknown stage')
        db.session.add(LeadActivity(lead_id=lead.id, kind='stage',
                                    body=f'{crm.STAGE_LABELS[lead.stage]} to {crm.STAGE_LABELS[data["stage"]]}'))
        lead.stage = data['stage']
    lead.updated_at = datetime.utcnow()
    audit('lead.update', f'lead:{lead.id}', 'Changed ' + ', '.join(sorted(data)))
    db.session.commit()
    return jsonify(lead.to_dict())


@admin_bp.route('/leads/<int:lead_id>/activities', methods=['POST'])
@admin_required
def lead_activity(lead_id):
    lead, data = _find(Lead, lead_id), _body()
    kind, text = data.get('kind'), str(data.get('body') or '').strip()[:4000]
    if kind not in ('note', 'follow_up'):
        raise content.Invalid('kind must be note or follow_up')
    if kind == 'note' and not text:
        raise content.Invalid('Write the note first')
    due = _date(data.get('due_at'), 'due_at') if kind == 'follow_up' else None
    row = LeadActivity(lead_id=lead.id, kind=kind, body=text, due_at=due)
    db.session.add(row)
    _sync_follow_up(lead)
    lead.updated_at = datetime.utcnow()
    audit(f'lead.{kind}', f'lead:{lead.id}')
    db.session.commit()
    return jsonify(row.to_dict()), 201


@admin_bp.route('/activities/<int:activity_id>/done', methods=['POST'])
@admin_required
def activity_done(activity_id):
    row = _find(LeadActivity, activity_id)
    row.done_at = None if row.done_at else datetime.utcnow()
    _sync_follow_up(row.lead)
    db.session.commit()
    return jsonify(row.to_dict())


@admin_bp.route('/crm/summary')
@admin_required
def crm_summary():
    now = datetime.utcnow()
    stages = dict(db.session.query(Lead.stage, func.count()).group_by(Lead.stage).all())
    total = sum(stages.values())
    due = _open_follow_ups().filter(LeadActivity.due_at <= now + timedelta(days=7)).order_by(LeadActivity.due_at).limit(20)
    return jsonify({
        'total': total, 'stages': {s: stages.get(s, 0) for s in crm.STAGES}, 'labels': crm.STAGE_LABELS,
        'conversion_rate': round(100 * stages.get('converted', 0) / total, 1) if total else None,
        'categories': dict(db.session.query(Lead.category, func.count()).group_by(Lead.category).all()),
        'sources': dict(db.session.query(func.coalesce(func.nullif(Lead.source, ''), 'direct'),
                                         func.count()).group_by(Lead.source).all()),
        'new_30_days': Lead.query.filter(Lead.created_at >= now - timedelta(days=30)).count(),
        'follow_ups': [{**a.to_dict(), 'lead_name': a.lead.name, 'overdue': a.due_at < now} for a in due]})


# --- Content plan ---

@admin_bp.route('/plan')
@admin_required
def plan_list():
    query = PlanItem.query
    if request.args.get('from'):
        query = query.filter(PlanItem.scheduled_for >= _date(request.args['from'], 'from').date())
    rows = query.order_by(PlanItem.scheduled_for, PlanItem.id).limit(200)
    return jsonify({'items': [r.to_dict() for r in rows], 'channels': crm.CHANNELS, 'statuses': crm.PLAN_STATUSES})


def _plan_fields(item, data):
    if 'scheduled_for' in data:
        item.scheduled_for = _date(data['scheduled_for'], 'scheduled_for').date()
    for field, allowed in (('channel', crm.CHANNELS), ('status', crm.PLAN_STATUSES)):
        if field in data:
            if data[field] not in allowed:
                raise content.Invalid(f'{field} must be one of: {", ".join(allowed)}')
            setattr(item, field, data[field])
    for field, limit in (('title', 200), ('theme', 60), ('project_slug', 120), ('body', 5000)):
        if field in data:
            setattr(item, field, str(data[field] or '').strip()[:limit])
    if not item.title or not item.scheduled_for:
        raise content.Invalid('A title and date are required')


@admin_bp.route('/plan', methods=['POST'])
@admin_required
def plan_create():
    item = PlanItem(channel='LinkedIn', theme='Custom', status='planned', body='')
    _plan_fields(item, _body())
    db.session.add(item)
    audit('plan.create', item.title)
    db.session.commit()
    return jsonify(item.to_dict()), 201


@admin_bp.route('/plan/generate', methods=['POST'])
@admin_required
def plan_generate():
    data = _body()
    try:
        weeks, per_week = int(data.get('weeks', 4)), int(data.get('per_week', 2))
    except (TypeError, ValueError):
        raise content.Invalid('weeks and per_week must be numbers')
    if not (1 <= weeks <= 12 and 1 <= per_week <= 7):
        raise content.Invalid('Choose 1 to 12 weeks and 1 to 7 posts a week')
    start = _date(data['start'], 'start').date() if data.get('start') else date.today() + timedelta(days=1)
    created = crm.generate_plan(start, weeks, per_week)
    audit('plan.generate', summary=f'{len(created)} drafts')
    db.session.commit()
    return jsonify({'items': [c.to_dict() for c in created]}), 201


@admin_bp.route('/plan/<int:item_id>', methods=['PATCH'])
@admin_required
def plan_update(item_id):
    item = _find(PlanItem, item_id)
    _plan_fields(item, _body())
    audit('plan.update', f'plan:{item.id}')
    db.session.commit()
    return jsonify(item.to_dict())


@admin_bp.route('/plan/<int:item_id>', methods=['DELETE'])
@admin_required
def plan_delete(item_id):
    item = _find(PlanItem, item_id)
    audit('plan.delete', f'plan:{item.id}', item.title)
    db.session.delete(item)
    db.session.commit()
    return jsonify({'success': True})


# --- Security centre ---

@admin_bp.route('/security/events')
@admin_required
def security_events():
    query = SecurityEvent.query
    for field in ('kind', 'severity', 'status'):
        if request.args.get(field):
            query = query.filter(getattr(SecurityEvent, field) == request.args[field])
    match = _like(SecurityEvent.summary, SecurityEvent.ip_address, SecurityEvent.path)
    if match is not None:
        query = query.filter(match)
    rows, pagination = _paginate(_between(query, SecurityEvent.last_seen_at),
                                 [SecurityEvent.last_seen_at.desc(), SecurityEvent.id.desc()])
    return jsonify({'events': [{**r.to_dict(), 'guidance': security.EVENT_GUIDANCE.get(r.kind, ('', ''))[1]} for r in rows],
                    'pagination': pagination, 'kinds': list(security.EVENT_GUIDANCE),
                    'severities': security.SEVERITIES, 'statuses': security.EVENT_STATUSES})


@admin_bp.route('/security/events/<int:event_id>', methods=['PATCH'])
@admin_required
def security_event_update(event_id):
    event, data = _find(SecurityEvent, event_id), _body()
    if 'status' in data:
        if data['status'] not in security.EVENT_STATUSES:
            raise content.Invalid('Unknown status')
        event.status = data['status']
    if 'severity' in data:
        if data['severity'] not in security.SEVERITIES:
            raise content.Invalid('Unknown severity')
        event.severity = data['severity']
    if 'notes' in data:
        event.notes = str(data['notes'] or '')[:4000]
    audit('security.triage', f'event:{event.id}', event.status)
    db.session.commit()
    return jsonify(event.to_dict())


@admin_bp.route('/security/summary')
@admin_required
def security_summary():
    from routes import database_ok
    now = datetime.utcnow()
    since = now - timedelta(days=min(max(request.args.get('days', 7, type=int), 1), 90))
    recent = SecurityEvent.query.filter(SecurityEvent.last_seen_at >= since)
    total = func.coalesce(func.sum(SecurityEvent.count), 0)
    config = current_app.config
    checks = [
        {'name': 'API', 'ok': True, 'detail': 'Responding'},
        {'name': 'Database', 'ok': database_ok(), 'detail': db.engine.dialect.name},
        {'name': 'Admin session secret', 'ok': len(config['ADMIN_SESSION_SECRET']) >= 24,
         'detail': 'Set ADMIN_SESSION_SECRET to at least 24 random characters'},
        {'name': 'Admin password', 'ok': bool(config['ADMIN_PASSWORD_HASH']) or len(config['ADMIN_PASSWORD']) >= 12,
         'detail': 'Use ADMIN_PASSWORD_HASH, or a password of at least 12 characters'},
        {'name': 'Email delivery', 'ok': all(_env(k) for k in ('SMTP_HOST', 'SMTP_USER', 'SMTP_PASS')),
         'detail': 'Set the SMTP_* variables so enquiries are emailed'},
        {'name': 'Durable database', 'ok': db.engine.dialect.name != 'sqlite',
         'detail': 'SQLite on Render is lost on redeploy; set DATABASE_URL to PostgreSQL'},
    ]
    return jsonify({
        'checks': checks, 'since': since.isoformat(),
        'by_severity': dict(recent.with_entities(SecurityEvent.severity, total).group_by(SecurityEvent.severity).all()),
        'by_kind': dict(recent.with_entities(SecurityEvent.kind, total).group_by(SecurityEvent.kind).all()),
        'open': SecurityEvent.query.filter(SecurityEvent.status.in_(('open', 'investigating')),
                                           SecurityEvent.severity != 'info').count(),
        'active_sessions': AdminSession.query.filter(AdminSession.revoked_at.is_(None),
                                                     AdminSession.expires_at > now).count()})


def _env(name):
    import os
    return os.environ.get(name, '').strip()


@admin_bp.route('/activity')
@admin_required
def admin_activity():
    query = AdminAudit.query
    match = _like(AdminAudit.action, AdminAudit.entity, AdminAudit.summary)
    if match is not None:
        query = query.filter(match)
    rows, pagination = _paginate(_between(query, AdminAudit.created_at), [AdminAudit.id.desc()])
    return jsonify({'activity': [r.to_dict() for r in rows], 'pagination': pagination})


# --- Analytics ---

def _device(agent):
    agent = agent or ''
    if re.search(r'bot|crawl|spider|headless|curl|python', agent, re.I):
        return 'Bot'
    if re.search(r'ipad|tablet', agent, re.I):
        return 'Tablet'
    return 'Mobile' if re.search(r'mobi|android|iphone', agent, re.I) else 'Desktop'


@admin_bp.route('/analytics')
@admin_required
def analytics_report():
    days = min(max(request.args.get('days', 30, type=int), 1), 365)
    first = date.today() - timedelta(days=days - 1)
    query = Analytics.query.filter(Analytics.timestamp >= datetime.combine(first, datetime.min.time()))
    by_day, pages, referrers, devices, sources, visitors = (Counter() for _ in range(6))
    for v in query.yield_per(1000):
        by_day[v.timestamp.date().isoformat()] += 1
        pages[v.page] += 1
        devices[_device(v.user_agent)] += 1
        host = urlparse(v.referrer or '').netloc
        referrers[host or 'Direct'] += 1
        if v.source:
            sources[v.source] += 1
        visitors[v.ip_address] += 1

    def top(counter):
        return [{'name': k, 'count': c} for k, c in counter.most_common(12)]
    return jsonify({
        'days': [{'date': (first + timedelta(days=i)).isoformat(),
                  'count': by_day[(first + timedelta(days=i)).isoformat()]} for i in range(days)],
        'total': sum(by_day.values()), 'addresses': len(visitors), 'pages': top(pages),
        'referrers': top(referrers), 'devices': top(devices), 'sources': top(sources)})
