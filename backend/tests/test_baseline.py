"""Behaviour that existed before the platform upgrade and must keep working."""
import pytest

PUBLIC = ['/', '/health', '/admin', '/admin.html', '/admin/audit-logs', '/admin-audit-logs.html',
          '/api/health', '/api/projects', '/api/analytics/stats']
PROTECTED = [('get', '/api/contacts'), ('get', '/api/contacts/export'), ('post', '/api/projects'),
             ('patch', '/api/contacts/1/toggle-read'), ('delete', '/api/contacts/1'),
             ('get', '/api/admin/audit-logs'), ('get', '/api/admin/audit-logs/export'),
             ('post', '/api/admin/audit-logs/1/retry'), ('get', '/api/analytics/visits'),
             ('get', '/api/analytics/live')]


@pytest.mark.parametrize('path', PUBLIC)
def test_public_routes(client, path):
    assert client.get(path).status_code == 200


@pytest.mark.parametrize('method,path', PROTECTED)
def test_protected_routes_need_a_session(client, method, path):
    assert getattr(client, method)(path).status_code == 401


def test_login_verify_and_response_shape(client, auth):
    assert client.get('/api/admin/verify', headers=auth).get_json()['valid'] is True
    assert client.get('/api/admin/verify').status_code == 401


def test_legacy_project_crud(client, auth):
    res = client.post('/api/projects', headers=auth, json={
        'title': 'T', 'description': 'D', 'technologies': ['a', 'b']})
    assert res.status_code == 201 and res.get_json()['technologies'] == ['a', 'b']
    assert client.get(f'/api/projects/{res.get_json()["id"]}').status_code == 200
    assert client.get('/api/projects/9999').status_code == 404


def test_contact_inbox(client, auth, enquiry):
    sent = client.post('/api/contact', json=enquiry)
    cid = sent.get_json()['submission_id']
    assert sent.status_code == 202 and sent.get_json()['delivery_status'] == 'PENDING'
    row = client.get('/api/contacts', headers=auth).get_json()[0]
    assert row['email'] == enquiry['email'] and row['is_read'] is False
    assert client.patch(f'/api/contacts/{cid}/toggle-read', headers=auth).get_json()['contact']['is_read']
    assert b'visitor@example.com' in client.get('/api/contacts/export', headers=auth).data
    logs = client.get('/api/admin/audit-logs?status=PENDING&search=visitor', headers=auth).get_json()
    assert logs['pagination']['total'] == 1 and logs['summary']['total_submissions'] == 1
    assert client.delete(f'/api/contacts/{cid}', headers=auth).status_code == 200
    assert client.delete(f'/api/contacts/{cid}', headers=auth).status_code == 404


def test_visit_tracking_and_live_feed(client, auth):
    assert client.post('/api/analytics/track', json={'page': 'home', 'referrer': ''}).status_code == 201
    assert client.post('/api/analytics/track', json={}).status_code == 400
    live = client.get('/api/analytics/live', headers=auth).get_json()
    assert live['new_visits'][0]['page'] == 'home' and live['stats']['total_visits'] == 1
