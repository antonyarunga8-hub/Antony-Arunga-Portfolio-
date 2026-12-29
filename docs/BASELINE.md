# Implementation baseline and regression checklist

Recorded 28 December 2026 from `main` at `e36bf91`, before the platform work on
`feat/platform-evolution`.

## Architecture at baseline

| Layer | What it was |
| --- | --- |
| Frontend | Static HTML, CSS and vanilla JS in `frontend/`, published by Netlify (`netlify.toml`) |
| Backend | Flask 3 + SQLAlchemy in `backend/`, on Render (`render.yaml`, `gunicorn app:app`) |
| Database | SQLite locally, PostgreSQL through `DATABASE_URL` in production |
| API base | `http://localhost:5000/api` on localhost, `https://my-portfolio-2026-1.onrender.com/api` elsewhere |
| Tests | None |

## Routes that must keep working

Netlify: `/`, `/about`, `/projects`, `/contact`, `/walkthroughs`, `/walkthroughs/*`,
`/communications`, `/support`, `/admin`, `/admin/audit-logs`.

API: `POST /api/admin/login`, `GET /api/admin/verify`, `GET|POST /api/projects`,
`GET /api/projects/<id>`, `POST /api/contact`, `GET /api/contacts`,
`PATCH|POST /api/contacts/<id>/toggle-read`, `DELETE /api/contacts/<id>`,
`GET /api/contacts/export`, `GET /api/admin/audit-logs`,
`POST /api/admin/audit-logs/<id>/retry`, `GET /api/admin/audit-logs/export`,
`POST /api/analytics/track`, `GET /api/analytics/stats`, `GET /api/analytics/visits`,
`GET /api/analytics/live`, `GET /api/health`, `GET /health`.

Environment variables: `SECRET_KEY`, `DATABASE_URL`, `CORS_ORIGINS`, `ADMIN_USERNAME`,
`ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`,
`SMTP_PASS`, `CONTACT_RECIPIENT_EMAIL`.

## Content that must not be lost

- 12 experience records, 3 education records, 1 training record (`experience-data.js`)
- 6 walkthroughs (`walkthroughs-data.js`)
- 21 project cards (`projects.html`)
- 12 certificates (`about.html`)
- Communications page and data, Software Support & Systems page and case studies
- Admin: live visit stream, sound and desktop alerts, inbox, CSV exports, repository hub,
  delivery audit log with retry
- Dark/light theme, WhatsApp button, resume visibility flag, gallery, project filters, Ynot AI

`backend/tests/test_baseline.py` and `scripts/check_site.mjs` check these automatically.

## Defects found during the audit

| # | Finding | Severity |
| --- | --- | --- |
| 1 | `config.py` and `routes.py` contain a working default admin password and token secret, in a public repository. If the environment variables are not set in production, anyone can sign in or forge a token. | Critical |
| 2 | Contact names and messages are written into the admin page with `innerHTML` unescaped, and the admin token is in `localStorage`. A visitor could submit a script that steals the admin session. | Critical |
| 3 | Admin tokens are accepted in the query string, so they reach server logs and browser history. | High |
| 4 | Login has no rate limit and compares passwords with `==`. | High |
| 5 | CORS defaults to `*` with credentials. | Medium |
| 6 | `/api/analytics/stats` publishes contact counts. | Low |
| 7 | An SMTP server accepting a message is recorded as `DELIVERED`. Acceptance is not proof of delivery. | Medium |
| 8 | Contact audit migration uses `DATETIME`, which PostgreSQL rejects. | High on upgrade |
| 9 | `seed_projects.py` deletes every project before inserting. | High |
| 10 | The CDN build of Tailwind 2.2.19 has no `slate`, `cyan`, `emerald`, `amber`, `teal` or `orange` colours and no `/20` opacity classes, all of which the pages use. Those styles never applied, including the dark backdrop of the admin login. | High (visual) |
| 11 | No mobile menu: seven links stack in a column on phones. | High (visual) |
| 12 | Commit statistic has a hardcoded floor of 150 and is capped at 100 per repository. | Medium |
| 13 | `/health` always reports the database as connected without checking. | Medium |
| 14 | Several project cards list technologies the repositories do not use (see `docs/CONTENT_CORRECTIONS.md`). | Medium |
| 15 | The Ubbaga Foundation "View Code" link returns 404 to visitors (private repository). | Medium |
