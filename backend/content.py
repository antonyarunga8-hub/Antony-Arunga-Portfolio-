"""CMS: validation, seeding and storage of portfolio content."""
import json
import os
import re

from models import ContentItem, Project, db

SEED_PATH = os.path.join(os.path.dirname(__file__), 'seed', 'content.json')
SLUG = re.compile(r'^[a-z0-9]+(?:-[a-z0-9]+)*$')

# Field types: text, long, url, bool, int, list (of text), links, steps, images
KINDS = {
    'project': {'label': 'Projects', 'fields': {
        'summary': 'long', 'category': 'text', 'filters': 'list', 'technologies': 'list',
        'status': 'text', 'image': 'url', 'imageFit': 'text', 'imageBg': 'text', 'logo': 'url',
        'icon': 'text', 'gallery': 'images', 'links': 'links', 'walkthrough': 'text',
        'guide': 'text', 'privacy': 'text', 'visibility': 'text', 'tagline': 'text',
        'problem': 'long', 'solution': 'long', 'capabilities': 'list', 'architecture': 'list',
        'platforms': 'list', 'security': 'list', 'verification': 'long', 'limitations': 'list',
        'mark': 'url', 'logoDark': 'url', 'logoSource': 'text',
        'checked': 'text'}, 'required': ['summary']},
    'experience': {'label': 'Experience', 'fields': {
        'organization': 'text', 'role': 'text', 'employmentType': 'text', 'location': 'text',
        'startDate': 'text', 'endDate': 'text', 'current': 'bool', 'duration': 'text',
        'periodLabel': 'text', 'description': 'long', 'achievements': 'list',
        'technologies': 'list', 'badges': 'list', 'logo': 'url', 'websiteUrl': 'url',
        'projectUrl': 'url', 'contactEmail': 'text', 'verificationStatus': 'text',
        'displayOrder': 'number'},
        'required': ['organization', 'role', 'periodLabel']},
    'education': {'label': 'Education', 'fields': {
        'institution': 'text', 'program': 'text', 'status': 'text', 'period': 'text',
        'location': 'text', 'icon': 'text', 'color': 'text', 'skills': 'list', 'logo': 'url',
        'link': 'url', 'verificationStatus': 'text'}, 'required': ['institution', 'program']},
    'learning': {'label': 'Continuous learning', 'fields': {
        'type': 'text', 'organization': 'text', 'program': 'text', 'period': 'text',
        'status': 'text', 'description': 'long', 'skills': 'list', 'link': 'url'},
        'required': ['type', 'organization', 'program']},
    'certification': {'label': 'Certifications', 'fields': {
        'provider': 'text', 'category': 'text', 'issued': 'text', 'issuedLabel': 'text',
        'credentialId': 'text', 'description': 'long', 'skills': 'list', 'thumbnail': 'url',
        'file': 'url', 'sourceUrl': 'url', 'verifyUrl': 'url', 'logo': 'url', 'result': 'text'},
        'required': ['provider', 'category', 'file']},
    'skill': {'label': 'Skills', 'fields': {
        'icon': 'text', 'level': 'text', 'summary': 'long', 'technologies': 'list'},
        'required': ['level', 'technologies']},
    'guide': {'label': 'User guides', 'fields': {
        'project': 'text', 'summary': 'long', 'gettingStarted': 'list', 'features': 'steps',
        'navigation': 'list', 'examples': 'list', 'troubleshooting': 'steps', 'faq': 'steps',
        'screenshots': 'images'}, 'required': ['summary']},
    'seo': {'label': 'SEO metadata', 'fields': {
        'pageTitle': 'text', 'description': 'long'}, 'required': ['pageTitle', 'description']},
    'setting': {'label': 'Site settings', 'fields': {
        'autoplay': 'bool', 'intervalSeconds': 'int', 'maxSlides': 'int', 'shuffle': 'text',
        'avatar': 'url', 'text': 'long'}, 'required': []},
}
CHOICES = {
    ('project', 'visibility'): ('public', 'private', 'none'),
    ('project', 'logoSource'): ('official', 'portfolio'),
    ('skill', 'level'): ('Foundational', 'Intermediate', 'Advanced', 'Professional'),
    ('learning', 'type'): ('Completed training', 'Ongoing learning', 'Development programme'),
    ('setting', 'shuffle'): ('daily', 'visit', 'off'),
}


class Invalid(ValueError):
    pass


def safe_url(value):
    """Relative paths, http(s) and mailto only: javascript: and data: never reach a page."""
    value = str(value or '').strip()
    if not value:
        return ''
    scheme = re.match(r'^([a-z][a-z0-9+.-]*):', re.sub(r'[\x00-\x20]', '', value), re.I)
    if (scheme and scheme.group(1).lower() not in ('http', 'https', 'mailto')) or value.startswith('//'):
        raise Invalid(f'Not an allowed link: {value[:60]}')
    return value[:500]


# Matches the address of a repository, however it is written.
REPOSITORY = re.compile(r'(github|gitlab|bitbucket)\.(com|org)/', re.I)


def _clean(kind, name, type_, value):
    if type_ == 'bool':
        return bool(value)
    if type_ in ('int', 'number'):
        try:
            return int(value) if type_ == 'int' else float(value)
        except (TypeError, ValueError):
            raise Invalid(f'{name} must be a number')
    if type_ in ('text', 'long'):
        text = str(value or '').strip()
        limit = 300 if type_ == 'text' else 5000
        if len(text) > limit:
            raise Invalid(f'{name} is longer than {limit} characters')
        allowed = CHOICES.get((kind, name))
        if allowed and text and text not in allowed:
            raise Invalid(f'{name} must be one of: {", ".join(allowed)}')
        return text
    if type_ == 'url':
        return safe_url(value)
    if not isinstance(value, list) or len(value) > 60:
        raise Invalid(f'{name} must be a list of at most 60 items')
    if type_ == 'list':
        return [str(v).strip()[:1000] for v in value if str(v).strip()]
    keys = {'links': ('label', 'url'), 'images': ('src', 'caption'), 'steps': ('title', 'text')}[type_]
    out = []
    for item in value:
        if not isinstance(item, dict):
            raise Invalid(f'Each entry in {name} needs {" and ".join(keys)}')
        row = {}
        for key in keys:
            row[key] = safe_url(item.get(key)) if key in ('url', 'src') else str(item.get(key) or '').strip()[:1000]
        if type_ != 'steps' and not row[keys[1 if type_ == 'links' else 0]]:
            raise Invalid(f'Each entry in {name} needs a link')
        out.append(row)
    return out


def clean_data(kind, data, partial_of=None):
    spec = KINDS[kind]
    if not isinstance(data, dict):
        raise Invalid('data must be an object')
    unknown = set(data) - set(spec['fields'])
    if unknown:
        raise Invalid(f'Unknown field: {", ".join(sorted(unknown))}')
    result = dict(partial_of or {})
    for name, value in data.items():
        if value is None:
            result[name] = None if spec['fields'][name] in ('text',) else result.get(name)
            continue
        result[name] = _clean(kind, name, spec['fields'][name], value)
    missing = [f for f in spec['required'] if not result.get(f)]
    if missing:
        raise Invalid(f'Required: {", ".join(missing)}')
    if kind == 'project' and result.get('visibility') == 'private' and REPOSITORY.search(
            json.dumps(result, ensure_ascii=False)):
        raise Invalid('This project is private, so its record cannot contain a repository address')
    return result


def apply(item, payload):
    """Validate a create or update payload onto an item."""
    if 'title' in payload or not item.title:
        title = str(payload.get('title') or '').strip()
        if not title or len(title) > 200:
            raise Invalid('A title of up to 200 characters is required')
        item.title = title
    if 'slug' in payload or not item.slug:
        slug = str(payload.get('slug') or '').strip().lower() or re.sub(
            r'[^a-z0-9]+', '-', item.title.lower()).strip('-')[:120]
        if not SLUG.match(slug) or len(slug) > 120:
            raise Invalid('Slug may use lowercase letters, numbers and single hyphens')
        clash = ContentItem.query.filter(ContentItem.kind == item.kind, ContentItem.slug == slug,
                                         ContentItem.id != (item.id or 0)).first()
        if clash:
            raise Invalid(f'Slug "{slug}" is already used')
        item.slug = slug
    if 'status' in payload:
        if payload['status'] not in ('draft', 'published'):
            raise Invalid('status must be draft or published')
        item.status = payload['status']
    for flag in ('featured', 'pinned'):
        if flag in payload:
            setattr(item, flag, bool(payload[flag]))
    if 'position' in payload:
        item.position = _clean(item.kind, 'position', 'int', payload['position'])
    if 'data' in payload or not item.data:
        existing = json.loads(item.data) if item.data else {}
        item.data = json.dumps(clean_data(item.kind, payload.get('data') or {}, existing),
                               ensure_ascii=False)
    item.customised = True


def seed():
    """Load content.json. Records an administrator has edited are left alone."""
    if not os.path.exists(SEED_PATH):
        return 0
    with open(SEED_PATH, encoding='utf-8') as handle:
        source = json.load(handle)
    existing = {(i.kind, i.slug): i for i in ContentItem.query.all()}
    changed = 0
    for kind, rows in source.items():
        for position, row in enumerate(rows):
            data = clean_data(kind, row['data'])
            encoded = json.dumps(data, ensure_ascii=False)
            values = dict(title=row['title'], data=encoded, featured=bool(row.get('featured')),
                          pinned=bool(row.get('pinned')), position=position)
            item = existing.get((kind, row['slug']))
            if item is None:
                db.session.add(ContentItem(kind=kind, slug=row['slug'], status='published', **values))
                changed += 1
            elif not item.customised and any(getattr(item, k) != v for k, v in values.items()):
                for key, value in values.items():
                    setattr(item, key, value)
                changed += 1
    db.session.commit()
    return changed


def public_link(url):
    """The link, or nothing when it names a repository outside the public projects.

    Rows in the old `projects` table may still hold addresses of private repositories.
    """
    url = str(url or '')
    if not REPOSITORY.search(url):
        return url
    with open(SEED_PATH, encoding='utf-8') as handle:
        projects = json.load(handle)['project']
    known = {link['url'].lower() for p in projects if p['data'].get('visibility') == 'public'
             for link in p['data'].get('links', [])}
    return url if url.lower().rstrip('/').removesuffix('.git') in known else ''


def import_legacy_projects():
    """Copy rows of the old `projects` table the catalogue lacks into the CMS, as drafts."""
    titles = {i.title.lower() for i in ContentItem.query.filter_by(kind='project')}
    slugs = {i.slug for i in ContentItem.query.filter_by(kind='project')}
    added = 0
    for row in Project.query.all():
        slug = 'legacy-' + (re.sub(r'[^a-z0-9]+', '-', row.title.lower()).strip('-')[:100] or str(row.id))
        if row.title.lower() in titles or slug in slugs:
            continue
        links = []
        try:
            if public_link(row.link):
                links = [{'label': 'View project', 'url': safe_url(row.link)}]
            image = safe_url(row.image_url)
        except Invalid:
            links, image = [], ''
        db.session.add(ContentItem(
            kind='project', slug=slug, title=row.title, status='draft', customised=True,
            position=1000 + row.id, data=json.dumps({
                'summary': row.description, 'technologies': row.to_dict()['technologies'],
                'status': row.status or '', 'image': image, 'links': links}, ensure_ascii=False)))
        slugs.add(slug)
        added += 1
    db.session.commit()
    return added


def published():
    result = {kind: [] for kind in KINDS}
    query = ContentItem.query.filter_by(status='published').order_by(
        ContentItem.kind, ContentItem.position, ContentItem.id)
    for item in query:
        if item.kind in result:
            result[item.kind].append(item.public_dict())
    return result
