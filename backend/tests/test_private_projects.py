"""Private projects are listed, but their repository addresses never leave the server."""
import json

import pytest

import content
from models import Project, db

ACCOUNT = 'https://github.com/antonyarunga8-hub/'


def seed_projects():
    with open(content.SEED_PATH, encoding='utf-8') as handle:
        return json.load(handle)['project']


def test_seed_lists_private_projects_without_a_repository():
    private = [p for p in seed_projects() if p['data']['visibility'] == 'private']
    assert {'securepay-fintech', 'cheers-hotel-pos', 'arunga-bar-pos', 'arungastudio-platform'} <= {
        p['slug'] for p in private}
    assert 'github.com' not in json.dumps(private)


@pytest.mark.parametrize('data', [
    {'links': [{'label': 'Code', 'url': ACCOUNT + 'hidden'}]},
    {'links': [{'label': 'Code', 'url': 'https://GitHub.com/someone/hidden'}]},
    {'summary': f'See {ACCOUNT}hidden'},
])
def test_private_record_refuses_a_repository_address(data):
    with pytest.raises(content.Invalid, match='private'):
        content.clean_data('project', {'summary': 'x', 'visibility': 'private', **data})


def test_changing_a_project_to_private_is_checked_against_its_stored_links():
    stored = {'summary': 'x', 'visibility': 'public', 'links': [{'label': 'Code', 'url': ACCOUNT + 'x'}]}
    with pytest.raises(content.Invalid):
        content.clean_data('project', {'visibility': 'private'}, stored)


def test_old_projects_table_does_not_publish_private_addresses(app, client):
    with app.app_context():
        for title, link in (('Hidden', ACCOUNT + 'hidden-repo'), ('Open', ACCOUNT + 'AI4SMES'),
                            ('Site', 'https://example.com/work')):
            db.session.add(Project(title=title, description='d', technologies='t', link=link))
        db.session.commit()
    rows = {r['title']: r for r in client.get('/api/projects').get_json()}
    assert rows['Hidden']['link'] == ''
    assert rows['Open']['link'] == ACCOUNT + 'AI4SMES'
    assert rows['Site']['link'] == 'https://example.com/work'
    assert client.get(f"/api/projects/{rows['Hidden']['id']}").get_json()['link'] == ''
    assert 'hidden-repo' not in client.get('/api/content').get_data(as_text=True)
