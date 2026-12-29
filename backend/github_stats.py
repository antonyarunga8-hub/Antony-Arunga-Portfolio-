"""Commit total for the public repositories, checked against GitHub and cached.

Visitors never wait for GitHub: a stale value is returned while a background thread
refreshes it, and the last verified value stays if GitHub cannot be reached.
"""
import json
import threading
import urllib.request
from datetime import datetime, timedelta

from flask import current_app

from models import StatCache, db

KEY = 'github_commits'
MAX_AGE = timedelta(hours=12)
RETRY_AFTER = timedelta(minutes=30)
# Counted from the GitHub API across 17 public repositories.
VERIFIED = {'commits': 278, 'repositories': 17, 'verified_at': '2026-12-28T00:00:00'}

_lock = threading.Lock()
_last_attempt = None


def _get(url, token):
    headers = {'Accept': 'application/vnd.github+json', 'User-Agent': 'portfolio-stats'}
    if token:
        headers['Authorization'] = f'Bearer {token}'
    with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=15) as res:
        return json.load(res), res.headers.get('Link', '')


def _count_commits(full_name, token):
    """One commit per page makes the last page number the commit count."""
    rows, link = _get(f'https://api.github.com/repos/{full_name}/commits?per_page=1', token)
    for part in link.split(','):
        if 'rel="last"' in part:
            return int(part.split('&page=')[1].split('>')[0].split('&')[0])
    return len(rows)


def fetch(username, token=''):
    repos, _ = _get(f'https://api.github.com/users/{username}/repos?per_page=100&type=owner', token)
    names = [r['full_name'] for r in repos if not r['fork'] and not r['private'] and r['size'] > 0]
    return {'commits': sum(_count_commits(n, token) for n in names), 'repositories': len(names),
            'verified_at': datetime.utcnow().isoformat()}


def _refresh(app):
    try:
        with app.app_context():
            value = fetch(app.config['GITHUB_USERNAME'], app.config['GITHUB_TOKEN'])
            row = db.session.get(StatCache, KEY) or StatCache(key=KEY)
            row.value, row.updated_at = json.dumps(value), datetime.utcnow()
            db.session.add(row)
            db.session.commit()
    except Exception as exc:  # Offline or rate limited: keep the last verified value.
        app.logger.warning('GitHub stats refresh failed: %s', type(exc).__name__)
    finally:
        _lock.release()


def current():
    global _last_attempt
    row = db.session.get(StatCache, KEY)
    now = datetime.utcnow()
    stale = row is None or now - row.updated_at > MAX_AGE
    due = _last_attempt is None or now - _last_attempt > RETRY_AFTER
    if stale and due and current_app.config.get('GITHUB_REFRESH', True) and _lock.acquire(blocking=False):
        _last_attempt = now
        threading.Thread(target=_refresh, args=(current_app._get_current_object(),), daemon=True).start()
    return json.loads(row.value) if row else dict(VERIFIED)
