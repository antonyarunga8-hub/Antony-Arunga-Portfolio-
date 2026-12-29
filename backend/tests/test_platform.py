import sqlite3
from datetime import datetime, timedelta

import pytest

import content
import crm
import github_stats
import migrations
import routes
from app import create_app
from conftest import PASSWORD, config_for
from models import AdminSession, Contact, ContentItem, Lead, Project, SecurityEvent, StatCache, db


# --- Contact ---

@pytest.mark.parametrize('change', [
    {'email': 'nope'}, {'email': 'a@b'}, {'email': 'a b@c.com'}, {'name': ''}, {'message': 'hi'},
    {'message': 'x' * 4001}, {'email': 'a@b.com\nBcc: x@y.com'}])
def test_contact_validation(client, enquiry, change):
    assert client.post('/api/contact', json={**enquiry, **change}).status_code == 400


def test_contact_rejects_non_object(client):
    assert client.post('/api/contact', json=['x']).status_code == 400
    assert client.post('/api/contact', data='junk').status_code == 400


def test_contact_duplicate_honeypot_and_limit(client, enquiry, auth):
    assert client.post('/api/contact', json=enquiry).status_code == 202
    assert client.post('/api/contact', json=enquiry).status_code == 409
    assert client.post('/api/contact', json={**enquiry, 'website': 'spam'}).status_code == 400
    codes = [client.post('/api/contact', json={**enquiry, 'message': f'message {i}'}).status_code for i in range(3)]
    assert codes == [202, 202, 429]
    kinds = {e['kind'] for e in client.get('/api/admin/security/events', headers=auth).get_json()['events']}
    assert {'CONTACT_ABUSE', 'RATE_LIMITED'} <= kinds


def test_contact_response_does_not_echo_request_metadata(client, enquiry):
    assert 'data' not in client.post('/api/contact', json=enquiry).get_json()


class FakeSMTP:
    refused, sent = {}, []

    def __init__(self, *a, **k): pass
    def __enter__(self): return self
    def __exit__(self, *a): pass
    def starttls(self): pass
    def login(self, *a): pass

    def send_message(self, msg):
        self.sent.append(msg)
        return self.refused


def test_delivery_is_only_claimed_after_confirmation(client, enquiry, auth, monkeypatch):
    for key in ('SMTP_HOST', 'SMTP_USER', 'SMTP_PASS'):
        monkeypatch.setenv(key, 'test')
    monkeypatch.setattr(routes.smtplib, 'SMTP', FakeSMTP)
    res = client.post('/api/contact', json={**enquiry, 'name': 'Eve\r\nBcc: other@example.com'})
    body = res.get_json()
    assert res.status_code == 201 and body['delivery_status'] == 'ACCEPTED'
    assert FakeSMTP.sent[-1]['Bcc'] is None
    url = f'/api/admin/audit-logs/{body["submission_id"]}/confirm'
    assert client.post(url).status_code == 401
    assert client.post(url, headers=auth).get_json()['log']['delivery_status'] == 'DELIVERED'
    assert client.post(url, headers=auth).status_code == 409


def test_failed_delivery_keeps_message_and_can_retry(client, enquiry, auth, monkeypatch):
    for key in ('SMTP_HOST', 'SMTP_USER', 'SMTP_PASS'):
        monkeypatch.setenv(key, 'test')
    monkeypatch.setattr(routes.smtplib, 'SMTP', lambda *a, **k: (_ for _ in ()).throw(OSError('down')))
    body = client.post('/api/contact', json=enquiry).get_json()
    assert body['delivery_status'] == 'FAILED'
    monkeypatch.setattr(routes.smtplib, 'SMTP', FakeSMTP)
    log = client.post(f'/api/admin/audit-logs/{body["submission_id"]}/retry', headers=auth).get_json()['log']
    assert log['delivery_status'] == 'ACCEPTED' and log['retry_count'] == 1


def test_csv_export_neutralises_formulas(client, enquiry, auth):
    client.post('/api/contact', json={**enquiry, 'name': '=cmd()'})
    assert b"'=cmd()" in client.get('/api/contacts/export', headers=auth).data


# --- Authentication ---

def test_login_limit(client):
    for _ in range(5):
        assert client.post('/api/admin/login', json={'username': 'antony', 'password': 'x'}).status_code == 401
    assert client.post('/api/admin/login', json={'username': 'antony', 'password': PASSWORD}).status_code == 429


def test_login_limit_holds_when_the_address_is_forged(client):
    codes = [client.post('/api/admin/login', json={'username': 'a', 'password': 'x'},
                         headers={'X-Forwarded-For': f'10.0.0.{i}'}).status_code for i in range(32)]
    assert codes[29] == 401 and codes[30] == 429


def test_login_disabled_without_credentials(tmp_path):
    app = create_app(config_for((tmp_path / 'x.db').as_posix(), ADMIN_PASSWORD=''))
    for password in ('', 'arunga2026!'):
        assert app.test_client().post('/api/admin/login', json={
            'username': 'antony', 'password': password}).status_code == 503


def test_sessions_expire_revoke_and_are_not_accepted_in_urls(app, client, auth):
    token = auth['Authorization'][7:]
    assert client.get(f'/api/contacts?token={token}').status_code == 401
    with app.app_context():
        session = AdminSession.query.one()
        assert token not in session.token_hash
        session.expires_at = datetime.utcnow() - timedelta(seconds=1)
        db.session.commit()
    assert client.get('/api/contacts', headers=auth).status_code == 401


def test_logout(client, auth):
    assert client.post('/api/admin/logout', headers=auth, json={}).status_code == 200
    assert client.get('/api/contacts', headers=auth).status_code == 401


def test_every_admin_route_is_protected(app, client):
    open_routes = {'/api/admin/login', '/api/admin/verify'}
    for rule in app.url_map.iter_rules():
        if not rule.rule.startswith('/api/admin') or rule.rule in open_routes:
            continue
        path = rule.rule
        for name in rule.arguments:
            path = path.replace(f'<int:{name}>', '1')
        for method in rule.methods - {'HEAD', 'OPTIONS'}:
            assert client.open(path, method=method, json={}).status_code == 401, (method, path)


# --- Security events ---

@pytest.mark.parametrize('path', ['/.env', '/api/projects?q=<script>x', '/wp-login.php',
                                  '/api/content?x=1%20union%20select%201', '/x?f=..%2f..%2fetc/passwd'])
def test_suspicious_requests_are_refused_and_recorded(app, client, path):
    assert client.get(path).status_code == 400
    with app.app_context():
        assert SecurityEvent.query.filter_by(kind='SUSPICIOUS_REQUEST').count() == 1


def test_repeats_are_counted_and_events_can_be_triaged(client, auth):
    for _ in range(4):
        client.get('/.env')
    events = client.get('/api/admin/security/events?kind=SUSPICIOUS_REQUEST', headers=auth).get_json()['events']
    assert len(events) == 1 and events[0]['count'] == 4 and events[0]['guidance']
    url = f'/api/admin/security/events/{events[0]["id"]}'
    assert client.patch(url, headers=auth, json={'status': 'resolved', 'notes': 'scanner'}).status_code == 200
    assert client.patch(url, headers=auth, json={'status': 'x'}).status_code == 400
    summary = client.get('/api/admin/security/summary', headers=auth).get_json()
    assert summary['by_kind']['SUSPICIOUS_REQUEST'] == 4 and summary['active_sessions'] == 1


def test_no_events_are_invented(client, auth):
    events = client.get('/api/admin/security/events', headers=auth).get_json()['events']
    assert [e['kind'] for e in events] == ['LOGIN_SUCCESS']


def test_unhandled_errors_are_recorded_without_leaking(app, client, monkeypatch):
    monkeypatch.setattr(content, 'published', lambda: 1 / 0)
    res = client.get('/api/content')
    assert res.status_code == 500 and 'Zero' not in res.get_data(as_text=True)
    with app.app_context():
        assert SecurityEvent.query.filter_by(kind='APP_ERROR').one().severity == 'high'


def test_headers_and_cors(client, auth):
    res = client.get('/api/contacts', headers={**auth, 'Origin': 'https://evil.example'})
    assert res.headers['X-Content-Type-Options'] == 'nosniff' and res.headers['Cache-Control'] == 'no-store'
    assert 'Access-Control-Allow-Origin' not in res.headers
    ok = client.get('/api/content', headers={'Origin': 'https://myportfolio-202-6.netlify.app'})
    assert ok.headers['Access-Control-Allow-Origin'] == 'https://myportfolio-202-6.netlify.app'


def test_health_reports_a_database_failure(client, monkeypatch):
    monkeypatch.setattr(db.session, 'execute', lambda *a, **k: (_ for _ in ()).throw(RuntimeError()))
    assert client.get('/api/health').status_code == 503


def test_public_stats_hide_enquiry_counts(client, auth):
    assert 'total_contacts' not in client.get('/api/analytics/stats').get_json()
    assert client.get('/api/analytics/stats', headers=auth).get_json()['total_contacts'] == 0


# --- CMS ---

def make(client, auth, **over):
    return client.post('/api/admin/content', headers=auth, json={
        'kind': 'project', 'title': 'New Thing', 'data': {'summary': 'A summary'}, **over})


def test_draft_publish_flow(client, auth):
    item = make(client, auth).get_json()
    slugs = lambda: [p['slug'] for p in client.get('/api/content').get_json()['project']]
    assert item['slug'] == 'new-thing' and 'new-thing' not in slugs()
    url = f'/api/admin/content/{item["id"]}'
    assert client.patch(url, headers=auth, json={'status': 'published', 'pinned': True}).status_code == 200
    assert 'new-thing' in slugs()
    assert client.delete(url, headers=auth).status_code == 409
    client.patch(url, headers=auth, json={'status': 'draft'})
    assert 'new-thing' not in slugs() and client.delete(url, headers=auth).status_code == 200
    actions = [a['action'] for a in client.get('/api/admin/activity', headers=auth).get_json()['activity']]
    assert actions[:5] == ['content.delete', 'content.unpublish', 'content.publish', 'content.create'][:5]


@pytest.mark.parametrize('over', [
    {'kind': 'nope'}, {'title': ''}, {'slug': 'Bad Slug'}, {'data': {}}, {'data': {'summary': 'x', 'evil': 1}},
    {'data': {'summary': 'x', 'image': 'javascript:alert(1)'}},
    {'data': {'summary': 'x', 'links': [{'label': 'a', 'url': 'java\nscript:alert(1)'}]}},
    {'data': {'summary': 'x', 'image': '//evil.example/a.png'}}, {'status': 'live'}])
def test_content_validation(client, auth, over):
    assert make(client, auth, **over).status_code == 400


def test_duplicate_slug_and_reorder(client, auth):
    make(client, auth)
    assert make(client, auth).status_code == 400
    ids = [i['id'] for i in client.get('/api/admin/content?kind=project', headers=auth).get_json()][::-1]
    assert client.post('/api/admin/content/reorder', headers=auth, json={'kind': 'project', 'ids': ids}).status_code == 200
    assert [i['id'] for i in client.get('/api/admin/content?kind=project', headers=auth).get_json()] == ids
    assert client.post('/api/admin/content/reorder', headers=auth, json={'kind': 'project', 'ids': ids[1:]}).status_code == 400


def test_seed_refreshes_untouched_items_but_keeps_edits(app, client, auth):
    items = client.get('/api/admin/content?kind=project', headers=auth).get_json()
    assert len(items) >= 21
    url = f'/api/admin/content/{items[0]["id"]}'
    client.patch(url, headers=auth, json={'title': 'Edited'})
    with app.app_context():
        ContentItem.query.filter_by(id=items[1]['id']).update({'title': 'stale'})
        db.session.commit()
        content.seed()
        assert db.session.get(ContentItem, items[0]['id']).title == 'Edited'
        assert db.session.get(ContentItem, items[1]['id']).title == items[1]['title']
    assert client.post(url + '/reset', headers=auth).get_json()['title'] == items[0]['title']


def test_seed_matches_the_catalogue(client):
    published = client.get('/api/content').get_json()
    assert len(published['experience']) == 12 and len(published['certification']) == 13
    assert len(published['project']) == 21 and len(published['education']) == 3


# --- CRM ---

def test_enquiries_become_one_lead(client, auth, enquiry):
    client.post('/api/contact', json=enquiry)
    client.post('/api/contact', json={**enquiry, 'email': 'VISITOR@example.com', 'message': 'A second message'})
    leads = client.get('/api/admin/leads', headers=auth).get_json()['leads']
    assert len(leads) == 1 and leads[0]['enquiries'] == 2 and leads[0]['category'] == 'project'
    detail = client.get(f'/api/admin/leads/{leads[0]["id"]}', headers=auth).get_json()
    assert 'pos' in ' '.join(s['slug'] for s in detail['suggested_projects'])
    assert detail['follow_up_draft'].startswith('Hi Test')


def test_lead_pipeline(client, auth):
    lead = client.post('/api/admin/leads', headers=auth, json={'name': 'A', 'email': 'a@example.com'}).get_json()
    url = f'/api/admin/leads/{lead["id"]}'
    for stage in crm.STAGES[1:]:
        assert client.patch(url, headers=auth, json={'stage': stage}).get_json()['stage'] == stage
    assert client.patch(url, headers=auth, json={'stage': 'won'}).status_code == 400
    assert client.post(url + '/activities', headers=auth, json={'kind': 'note', 'body': 'Called'}).status_code == 201
    due = client.post(url + '/activities', headers=auth, json={'kind': 'follow_up', 'due_at': '2020-01-01'}).get_json()
    assert client.get('/api/admin/leads?due=1', headers=auth).get_json()['pagination']['total'] == 1
    assert client.get('/api/admin/crm/summary', headers=auth).get_json()['follow_ups'][0]['overdue']
    client.post(f'/api/admin/activities/{due["id"]}/done', headers=auth)
    assert client.get(url, headers=auth).get_json()['follow_up_at'] is None
    assert len(client.get(url, headers=auth).get_json()['activities']) == 7
    assert client.get('/api/admin/leads?search=%25', headers=auth).get_json()['pagination']['total'] == 0
    assert client.get('/api/admin/leads/99', headers=auth).status_code == 404


def test_plan_rotates_projects_and_does_not_double_book(client, auth):
    body = {'weeks': 4, 'per_week': 3, 'start': '2030-01-01'}
    items = client.post('/api/admin/plan/generate', headers=auth, json=body).get_json()['items']
    assert len(items) == 12 and len({i['project_slug'] for i in items}) == 12
    assert all(i['status'] == 'planned' for i in items)
    assert client.post('/api/admin/plan/generate', headers=auth, json=body).get_json()['items'] == []
    url = f'/api/admin/plan/{items[0]["id"]}'
    assert client.patch(url, headers=auth, json={'status': 'published'}).status_code == 200
    assert client.patch(url, headers=auth, json={'channel': 'Fax'}).status_code == 400
    assert client.delete(url, headers=auth).status_code == 200


def test_analytics_report(client, auth):
    client.post('/api/analytics/track', json={'page': 'home', 'source': 'linkedin', 'referrer': 'https://www.google.com/x'},
                headers={'User-Agent': 'Mozilla iPhone Mobile'})
    report = client.get('/api/admin/analytics?days=7', headers=auth).get_json()
    assert len(report['days']) == 7 and report['total'] == 1
    assert report['devices'][0]['name'] == 'Mobile' and report['referrers'][0]['name'] == 'www.google.com'


# --- GitHub statistic ---

def test_github_count_falls_back_then_uses_the_cache(app, client):
    assert client.get('/api/stats/github').get_json()['commits'] == github_stats.VERIFIED['commits']
    with app.app_context():
        db.session.add(StatCache(key=github_stats.KEY, value='{"commits": 301}', updated_at=datetime.utcnow()))
        db.session.commit()
    assert client.get('/api/stats/github').get_json()['commits'] == 301


def test_github_count_reads_the_last_page(monkeypatch):
    pages = {'users': ([{'full_name': 'u/a', 'fork': False, 'private': False, 'size': 1},
                        {'full_name': 'u/b', 'fork': False, 'private': False, 'size': 1},
                        {'full_name': 'u/c', 'fork': True, 'private': False, 'size': 1}], ''),
             'u/a': ([{}], '<https://api.github.com/x?per_page=1&page=42>; rel="last"'), 'u/b': ([{}], '')}
    monkeypatch.setattr(github_stats, '_get', lambda url, token: next(v for k, v in pages.items() if k in url))
    assert github_stats.fetch('u')['commits'] == 43


# --- Migrations ---

def test_migrating_the_original_database_keeps_every_row(tmp_path):
    path = tmp_path / 'old.db'
    old = sqlite3.connect(path)
    old.executescript('''
      CREATE TABLE projects (id INTEGER PRIMARY KEY, title VARCHAR(100) NOT NULL, description TEXT NOT NULL,
        technologies VARCHAR(200) NOT NULL, link VARCHAR(200), image_url VARCHAR(200), status VARCHAR(20), created_at DATETIME);
      CREATE TABLE contacts (id INTEGER PRIMARY KEY, name VARCHAR(100) NOT NULL, email VARCHAR(120) NOT NULL,
        message TEXT NOT NULL, is_read BOOLEAN, created_at DATETIME);
      CREATE TABLE analytics (id INTEGER PRIMARY KEY, page VARCHAR(100) NOT NULL, ip_address VARCHAR(50),
        user_agent VARCHAR(200), referrer VARCHAR(200), timestamp DATETIME);
      INSERT INTO projects VALUES (1,'Old Private Project','d','x,y','javascript:x','', 'completed','2026-01-01 00:00:00');
      INSERT INTO contacts VALUES (1,'A','a@example.com','one',0,'2026-01-01 00:00:00.000000'),
        (2,'A','A@example.com','two',0,'2026-01-02 00:00:00.000000'),(3,'B','b@example.com','three',1,'2026-01-03 00:00:00.000000');
      INSERT INTO analytics VALUES (1,'home','1.1.1.1','','','2026-01-01 00:00:00.000000');''')
    old.commit()
    old.close()
    app = create_app(config_for(path.as_posix()))
    with app.app_context():
        assert Contact.query.count() == 3 and Lead.query.count() == 2 and Project.query.count() == 1
        legacy = ContentItem.query.filter_by(slug='legacy-old-private-project').one()
        assert legacy.status == 'draft'
        assert migrations.upgrade() == []
        content.import_legacy_projects()
        assert ContentItem.query.filter(ContentItem.slug.like('legacy-%')).count() == 1
        while migrations.downgrade():
            pass
        db.session.remove()
        db.engine.dispose()
    raw = sqlite3.connect(path)
    assert [raw.execute(f'SELECT count(*) FROM {t}').fetchone()[0] for t in ('projects', 'contacts', 'analytics')] == [1, 3, 1]
    tables = {r[0] for r in raw.execute("SELECT name FROM sqlite_master WHERE type='table'")}
    raw.close()
    assert tables == {'projects', 'contacts', 'analytics', 'schema_migrations'}
    app = create_app(config_for(path.as_posix()))
    with app.app_context():
        assert Lead.query.count() == 2
        db.session.remove()
        db.engine.dispose()
