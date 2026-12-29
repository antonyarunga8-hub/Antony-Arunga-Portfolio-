"""Small, ordered, reversible schema migrations.

    python migrations.py status
    python migrations.py upgrade
    python migrations.py downgrade     # undo the most recent migration

The app runs `upgrade` at startup. A migration only adds tables, columns or indexes and
fills them from existing rows; `downgrade` removes what that migration added.
"""
import sys
from datetime import datetime

from sqlalchemy import inspect, text

from models import (AdminAudit, AdminSession, ContentItem, Lead, LeadActivity, PlanItem,
                    SecurityEvent, StatCache, db)


def _columns(table):
    inspector = inspect(db.engine)
    if table not in inspector.get_table_names():
        return set()
    return {c['name'] for c in inspector.get_columns(table)}


def _timestamp():
    return 'TIMESTAMP' if db.engine.dialect.name == 'postgresql' else 'DATETIME'


def _add_columns(table, columns):
    existing = _columns(table)
    for name, ddl in columns:
        if name not in existing:
            db.session.execute(text(f'ALTER TABLE {table} ADD COLUMN {name} {ddl}'))


def _drop_columns(table, names):
    existing = _columns(table)
    for name in names:
        if name in existing:
            db.session.execute(text(f'ALTER TABLE {table} DROP COLUMN {name}'))


def _create(*models):
    db.session.commit()
    for model in models:
        model.__table__.create(db.engine, checkfirst=True)


def _drop(*models):
    db.session.commit()
    for model in models:
        model.__table__.drop(db.engine, checkfirst=True)


# 001: the delivery audit columns that app.py used to add at startup.
def _audit_columns():
    return [
        ('channel', "VARCHAR(40) DEFAULT 'web_form'"),
        ('delivery_status', "VARCHAR(20) DEFAULT 'PENDING'"),
        ('provider_reference', 'VARCHAR(160)'),
        ('error_reason', 'TEXT'),
        ('retry_count', 'INTEGER DEFAULT 0'),
        ('retry_history', "TEXT DEFAULT '[]'"),
        ('ip_address', 'VARCHAR(64)'),
        ('user_agent', 'VARCHAR(255)'),
        ('updated_at', _timestamp()),
    ]


def up_001():
    _add_columns('contacts', _audit_columns())


def down_001():
    # These columns predate this file and hold delivery history, so they are kept.
    pass


def up_002():
    _create(ContentItem, StatCache)


def down_002():
    _drop(ContentItem, StatCache)


def up_003():
    _create(Lead, LeadActivity, PlanItem)
    _add_columns('contacts', [
        ('category', "VARCHAR(40) DEFAULT 'general'"),
        ('source', "VARCHAR(120) DEFAULT ''"),
        ('lead_id', 'INTEGER'),
    ])
    db.session.commit()
    # Existing enquiries become leads so no earlier contact is missing from the CRM.
    rows = db.session.execute(text(
        'SELECT id, name, email, created_at FROM contacts WHERE lead_id IS NULL ORDER BY id')).all()
    for contact_id, name, email, created_at in rows:
        address = (email or '').strip().lower()[:120]
        if not address:
            continue
        lead = Lead.query.filter_by(email=address).first()
        if lead is None:
            when = created_at if not isinstance(created_at, str) else datetime.fromisoformat(created_at)
            lead = Lead(name=(name or address)[:100], email=address, created_at=when, updated_at=when)
            db.session.add(lead)
            db.session.flush()
        db.session.execute(text('UPDATE contacts SET lead_id = :l WHERE id = :c'),
                           {'l': lead.id, 'c': contact_id})


def down_003():
    _drop_columns('contacts', ['category', 'source', 'lead_id'])
    _drop(LeadActivity, PlanItem, Lead)


def up_004():
    _create(AdminSession, SecurityEvent, AdminAudit)
    _add_columns('analytics', [('source', "VARCHAR(120) DEFAULT ''")])


def down_004():
    _drop_columns('analytics', ['source'])
    _drop(AdminSession, SecurityEvent, AdminAudit)


MIGRATIONS = [
    ('001_contact_delivery_audit', up_001, down_001),
    ('002_content_management', up_002, down_002),
    ('003_crm_and_planning', up_003, down_003),
    ('004_security_and_analytics', up_004, down_004),
]


def _ensure_table():
    db.session.execute(text(
        'CREATE TABLE IF NOT EXISTS schema_migrations '
        '(name VARCHAR(80) PRIMARY KEY, applied_at VARCHAR(40) NOT NULL)'))
    db.session.commit()


def applied():
    _ensure_table()
    return {row[0] for row in db.session.execute(text('SELECT name FROM schema_migrations'))}


def upgrade():
    """Bring any database, new or existing, to the current schema."""
    done = applied()
    # Baseline tables only; the numbered migrations create the rest.
    for name in ('projects', 'analytics'):
        db.metadata.tables[name].create(db.engine, checkfirst=True)
    if not _columns('contacts'):
        db.session.execute(text(
            'CREATE TABLE contacts (id %s, name VARCHAR(100) NOT NULL, email VARCHAR(120) NOT NULL, '
            'message TEXT NOT NULL, is_read BOOLEAN, created_at %s)' % (
                'SERIAL PRIMARY KEY' if db.engine.dialect.name == 'postgresql'
                else 'INTEGER PRIMARY KEY', _timestamp())))
        db.session.commit()
    ran = []
    for name, up, _ in MIGRATIONS:
        if name in done:
            continue
        up()
        db.session.execute(text('INSERT INTO schema_migrations (name, applied_at) VALUES (:n, :a)'),
                           {'n': name, 'a': datetime.utcnow().isoformat()})
        db.session.commit()
        ran.append(name)
    return ran


def downgrade():
    done = applied()
    for name, _, down in reversed(MIGRATIONS):
        if name in done:
            db.session.rollback()
            down()
            db.session.execute(text('DELETE FROM schema_migrations WHERE name = :n'), {'n': name})
            db.session.commit()
            return name
    return None


if __name__ == '__main__':
    import os
    os.environ['PORTFOLIO_NO_AUTOSTART'] = '1'
    from app import create_app
    command = sys.argv[1] if len(sys.argv) > 1 else 'status'
    app = create_app(run_migrations=False)
    with app.app_context():
        if command == 'upgrade':
            print('applied:', ', '.join(upgrade()) or 'nothing to do')
        elif command == 'downgrade':
            print('reverted:', downgrade() or 'nothing to undo')
        else:
            done = applied()
            for migration, _, _ in MIGRATIONS:
                print('[x]' if migration in done else '[ ]', migration)
