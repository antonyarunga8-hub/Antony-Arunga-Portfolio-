import os
import sys

os.environ['PORTFOLIO_NO_AUTOSTART'] = '1'
for name in ('SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'CONTACT_RECIPIENT_EMAIL', 'DATABASE_URL'):
    os.environ.pop(name, None)
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

import pytest  # noqa: E402

import security  # noqa: E402
from app import create_app  # noqa: E402
from config import Config  # noqa: E402
from models import db  # noqa: E402

PASSWORD = 'test-only-password'


def config_for(path, **extra):
    return type('TestConfig', (Config,), {
        'TESTING': True, 'PROPAGATE_EXCEPTIONS': False, 'GITHUB_REFRESH': False,
        'SQLALCHEMY_DATABASE_URI': f'sqlite:///{path}', 'ADMIN_USERNAME': 'antony',
        'ADMIN_PASSWORD': PASSWORD, 'ADMIN_PASSWORD_HASH': '',
        'ADMIN_SESSION_SECRET': 'test-only-secret-of-good-length', **extra})


@pytest.fixture
def app(tmp_path):
    security.contact_limiter.reset()
    security.track_limiter.reset()
    app = create_app(config_for((tmp_path / 'test.db').as_posix()))
    yield app
    with app.app_context():
        db.session.remove()
        db.engine.dispose()


@pytest.fixture
def client(app):
    return app.test_client()


@pytest.fixture
def auth(client):
    res = client.post('/api/admin/login', json={'username': 'antony', 'password': PASSWORD})
    return {'Authorization': f'Bearer {res.get_json()["token"]}'}


@pytest.fixture
def enquiry():
    return {'name': 'Test Visitor', 'email': 'visitor@example.com',
            'message': 'We need a point of sale system for a hotel.', 'category': 'project'}
