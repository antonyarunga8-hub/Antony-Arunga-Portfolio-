import json

from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

def format_datetime(val):
    if val is None:
        return datetime.utcnow().isoformat()
    if isinstance(val, str):
        return val
    try:
        return val.isoformat()
    except Exception:
        return str(val)

class Project(db.Model):
    __tablename__ = 'projects'
    
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text, nullable=False)
    technologies = db.Column(db.String(200), nullable=False)  # Comma-separated
    link = db.Column(db.String(200))
    image_url = db.Column(db.String(200))
    status = db.Column(db.String(20), default='completed')  # completed or in_progress
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        tech_list = []
        if self.technologies:
            tech_list = [t.strip() for t in self.technologies.split(',') if t.strip()]
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'technologies': tech_list,
            'link': self.link or '',
            'image_url': self.image_url or '',
            'status': self.status or 'completed',
            'created_at': format_datetime(self.created_at)
        }

class Contact(db.Model):
    __tablename__ = 'contacts'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), nullable=False)
    message = db.Column(db.Text, nullable=False)
    channel = db.Column(db.String(40), default='web_form')
    delivery_status = db.Column(db.String(20), default='PENDING')  # PENDING, ACCEPTED, DELIVERED, FAILED
    provider_reference = db.Column(db.String(160))
    error_reason = db.Column(db.Text)
    retry_count = db.Column(db.Integer, default=0)
    retry_history = db.Column(db.Text, default='[]')
    ip_address = db.Column(db.String(64))
    user_agent = db.Column(db.String(255))
    is_read = db.Column(db.Boolean, default=False)
    category = db.Column(db.String(40), default='general')
    source = db.Column(db.String(120), default='')
    lead_id = db.Column(db.Integer, db.ForeignKey('leads.id'), index=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'email': self.email,
            'message': self.message,
            'channel': self.channel or 'web_form',
            'delivery_status': self.delivery_status or 'PENDING',
            'provider_reference': self.provider_reference or '',
            'error_reason': self.error_reason or '',
            'retry_count': int(self.retry_count or 0),
            'retry_history': self.retry_history or '[]',
            'ip_address': self.ip_address or '',
            'user_agent': self.user_agent or '',
            'is_read': bool(self.is_read),
            'category': self.category or 'general',
            'source': self.source or '',
            'lead_id': self.lead_id,
            'created_at': format_datetime(self.created_at),
            'updated_at': format_datetime(self.updated_at or self.created_at)
        }

class Analytics(db.Model):
    __tablename__ = 'analytics'
    
    id = db.Column(db.Integer, primary_key=True)
    page = db.Column(db.String(100), nullable=False)  # home, about, projects, contact
    ip_address = db.Column(db.String(50))
    user_agent = db.Column(db.String(200))
    referrer = db.Column(db.String(200))
    source = db.Column(db.String(120), default='')
    timestamp = db.Column(db.DateTime, default=datetime.utcnow, index=True)
    
    def to_dict(self):
        return {
            'id': self.id,
            'page': self.page,
            'ip_address': self.ip_address,
            'user_agent': self.user_agent,
            'referrer': self.referrer,
            'source': self.source or '',
            'timestamp': format_datetime(self.timestamp)
        }


def _loads(raw, fallback):
    try:
        value = json.loads(raw) if raw else fallback
    except ValueError:
        return fallback
    return value if isinstance(value, type(fallback)) else fallback


class ContentItem(db.Model):
    """One CMS record of any kind (project, certification, guide, ...).

    `data` holds the kind-specific fields as JSON; content.py validates them.
    """
    __tablename__ = 'content_items'
    __table_args__ = (db.UniqueConstraint('kind', 'slug', name='uq_content_kind_slug'),)

    id = db.Column(db.Integer, primary_key=True)
    kind = db.Column(db.String(30), nullable=False, index=True)
    slug = db.Column(db.String(120), nullable=False)
    title = db.Column(db.String(200), nullable=False)
    status = db.Column(db.String(12), nullable=False, default='draft')  # draft | published
    featured = db.Column(db.Boolean, nullable=False, default=False)
    pinned = db.Column(db.Boolean, nullable=False, default=False)
    position = db.Column(db.Integer, nullable=False, default=0)
    data = db.Column(db.Text, nullable=False, default='{}')
    # True once an administrator edits it, so a seed refresh never overwrites the edit.
    customised = db.Column(db.Boolean, nullable=False, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def public_dict(self):
        return {**_loads(self.data, {}), 'slug': self.slug, 'title': self.title,
                'featured': bool(self.featured), 'pinned': bool(self.pinned),
                'position': self.position}

    def to_dict(self):
        return {'id': self.id, 'kind': self.kind, 'slug': self.slug, 'title': self.title,
                'status': self.status, 'featured': bool(self.featured), 'pinned': bool(self.pinned),
                'position': self.position, 'data': _loads(self.data, {}),
                'customised': bool(self.customised),
                'created_at': format_datetime(self.created_at),
                'updated_at': format_datetime(self.updated_at)}


class Lead(db.Model):
    """A person who has been in touch. Every enquiry from the same address joins one lead."""
    __tablename__ = 'leads'

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), nullable=False, unique=True)
    company = db.Column(db.String(120), default='')
    phone = db.Column(db.String(40), default='')
    stage = db.Column(db.String(20), nullable=False, default='new', index=True)
    category = db.Column(db.String(40), nullable=False, default='general')
    source = db.Column(db.String(120), default='')
    follow_up_at = db.Column(db.DateTime, index=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    enquiries = db.relationship('Contact', backref='lead', lazy='dynamic')
    activities = db.relationship('LeadActivity', backref='lead', lazy='dynamic',
                                 cascade='all, delete-orphan')

    def to_dict(self):
        return {'id': self.id, 'name': self.name, 'email': self.email,
                'company': self.company or '', 'phone': self.phone or '',
                'stage': self.stage, 'category': self.category, 'source': self.source or '',
                'follow_up_at': self.follow_up_at.isoformat() if self.follow_up_at else None,
                'created_at': format_datetime(self.created_at),
                'updated_at': format_datetime(self.updated_at)}


class LeadActivity(db.Model):
    """Notes, stage changes and follow-ups on a lead, in time order."""
    __tablename__ = 'lead_activities'

    id = db.Column(db.Integer, primary_key=True)
    lead_id = db.Column(db.Integer, db.ForeignKey('leads.id'), nullable=False, index=True)
    kind = db.Column(db.String(20), nullable=False)  # note | stage | follow_up | enquiry
    body = db.Column(db.Text, nullable=False, default='')
    due_at = db.Column(db.DateTime)
    done_at = db.Column(db.DateTime)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {'id': self.id, 'lead_id': self.lead_id, 'kind': self.kind, 'body': self.body,
                'due_at': self.due_at.isoformat() if self.due_at else None,
                'done_at': self.done_at.isoformat() if self.done_at else None,
                'created_at': format_datetime(self.created_at)}


class PlanItem(db.Model):
    """A planned marketing post. Nothing here is ever published automatically."""
    __tablename__ = 'plan_items'

    id = db.Column(db.Integer, primary_key=True)
    scheduled_for = db.Column(db.Date, nullable=False, index=True)
    channel = db.Column(db.String(30), nullable=False)
    theme = db.Column(db.String(60), nullable=False)
    project_slug = db.Column(db.String(120), default='')
    title = db.Column(db.String(200), nullable=False)
    body = db.Column(db.Text, nullable=False, default='')
    status = db.Column(db.String(12), nullable=False, default='planned')
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def to_dict(self):
        return {'id': self.id, 'scheduled_for': self.scheduled_for.isoformat(),
                'channel': self.channel, 'theme': self.theme,
                'project_slug': self.project_slug or '', 'title': self.title,
                'body': self.body, 'status': self.status}


class AdminSession(db.Model):
    """A signed-in administrator. Only a keyed hash of the token is stored."""
    __tablename__ = 'admin_sessions'

    id = db.Column(db.Integer, primary_key=True)
    token_hash = db.Column(db.String(64), nullable=False, unique=True)
    username = db.Column(db.String(80), nullable=False)
    ip_address = db.Column(db.String(64))
    user_agent = db.Column(db.String(255))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    expires_at = db.Column(db.DateTime, nullable=False)
    revoked_at = db.Column(db.DateTime)


class SecurityEvent(db.Model):
    """Something the application itself observed. Repeats within a window add to `count`."""
    __tablename__ = 'security_events'

    id = db.Column(db.Integer, primary_key=True)
    kind = db.Column(db.String(40), nullable=False, index=True)
    severity = db.Column(db.String(12), nullable=False, index=True)
    status = db.Column(db.String(16), nullable=False, default='open', index=True)
    summary = db.Column(db.String(255), nullable=False)
    ip_address = db.Column(db.String(64), index=True)
    method = db.Column(db.String(8))
    path = db.Column(db.String(255))
    user_agent = db.Column(db.String(255))
    detail = db.Column(db.Text, default='{}')
    notes = db.Column(db.Text, default='')
    count = db.Column(db.Integer, nullable=False, default=1)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, index=True)
    last_seen_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {'id': self.id, 'kind': self.kind, 'severity': self.severity,
                'status': self.status, 'summary': self.summary,
                'ip_address': self.ip_address or '', 'method': self.method or '',
                'path': self.path or '', 'user_agent': self.user_agent or '',
                'detail': _loads(self.detail, {}), 'notes': self.notes or '',
                'count': self.count, 'created_at': format_datetime(self.created_at),
                'last_seen_at': format_datetime(self.last_seen_at)}


class AdminAudit(db.Model):
    """What an administrator changed, and when."""
    __tablename__ = 'admin_audit'

    id = db.Column(db.Integer, primary_key=True)
    actor = db.Column(db.String(80), nullable=False)
    action = db.Column(db.String(60), nullable=False, index=True)
    entity = db.Column(db.String(160), default='')
    summary = db.Column(db.String(255), default='')
    ip_address = db.Column(db.String(64))
    created_at = db.Column(db.DateTime, default=datetime.utcnow, index=True)

    def to_dict(self):
        return {'id': self.id, 'actor': self.actor, 'action': self.action,
                'entity': self.entity or '', 'summary': self.summary or '',
                'ip_address': self.ip_address or '',
                'created_at': format_datetime(self.created_at)}


class StatCache(db.Model):
    """Last verified value of a statistic fetched from outside."""
    __tablename__ = 'stat_cache'

    key = db.Column(db.String(60), primary_key=True)
    value = db.Column(db.Text, nullable=False)
    updated_at = db.Column(db.DateTime, nullable=False)
