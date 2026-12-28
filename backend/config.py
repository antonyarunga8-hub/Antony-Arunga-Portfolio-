import os


def _database_url():
    url = os.environ.get('DATABASE_URL', 'sqlite:///portfolio.db')
    # Some hosts still hand out the legacy scheme, which SQLAlchemy 2 rejects.
    if url.startswith('postgres://'):
        url = 'postgresql://' + url[len('postgres://'):]
    return url


DEFAULT_CORS_ORIGINS = [
    'https://myportfolio-202-6.netlify.app',
    r'https://[a-z0-9-]+--myportfolio-202-6\.netlify\.app',  # Netlify deploy previews
    r'http://localhost(:\d+)?',
    r'http://127\.0\.0\.1(:\d+)?',
]


def _cors_origins():
    raw = os.environ.get('CORS_ORIGINS', '').strip()
    return [o.strip() for o in raw.split(',') if o.strip()] if raw else DEFAULT_CORS_ORIGINS


class Config:
    # Nothing is signed with SECRET_KEY today; a per-process value is safe when unset.
    SECRET_KEY = os.environ.get('SECRET_KEY') or os.urandom(32).hex()
    SQLALCHEMY_DATABASE_URI = _database_url()
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SQLALCHEMY_ENGINE_OPTIONS = {'pool_pre_ping': True}
    CORS_ORIGINS = _cors_origins()
    MAX_CONTENT_LENGTH = 1024 * 1024

    # Admin credentials have no fallback: sign-in stays disabled until they are set.
    ADMIN_USERNAME = os.environ.get('ADMIN_USERNAME', 'antony')
    ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', '')
    ADMIN_PASSWORD_HASH = os.environ.get('ADMIN_PASSWORD_HASH', '')
    # Keys the hash of stored session tokens. Changing it signs everyone out.
    ADMIN_SESSION_SECRET = os.environ.get('ADMIN_SESSION_SECRET', '')
    ADMIN_SESSION_HOURS = int(os.environ.get('ADMIN_SESSION_HOURS', '12'))

    # Number of reverse proxies that append to X-Forwarded-For (0 = use the first entry).
    TRUSTED_PROXY_HOPS = int(os.environ.get('TRUSTED_PROXY_HOPS', '0'))

    # The API authenticates with bearer tokens, not cookies. These protect any cookie
    # Flask might set in future.
    SESSION_COOKIE_SECURE = True
    SESSION_COOKIE_HTTPONLY = True
    SESSION_COOKIE_SAMESITE = 'Lax'

    GITHUB_USERNAME = os.environ.get('GITHUB_USERNAME', 'antonyarunga8-hub')
    GITHUB_TOKEN = os.environ.get('GITHUB_TOKEN', '')
