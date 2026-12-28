"""Leads, follow-ups, project suggestions and the content plan.

Suggestions and plans are drafts for the administrator. Nothing here emails anyone or
posts anywhere.
"""
import re
from datetime import date, datetime, timedelta

from models import ContentItem, Lead, LeadActivity, PlanItem, db

STAGES = ('new', 'contacted', 'in_discussion', 'qualified', 'converted', 'closed')
STAGE_LABELS = {'new': 'New', 'contacted': 'Contacted', 'in_discussion': 'In discussion',
                'qualified': 'Qualified', 'converted': 'Converted', 'closed': 'Closed'}
CATEGORIES = ('general', 'hiring', 'project', 'collaboration', 'support', 'community')
CHANNELS = ('LinkedIn', 'YouTube', 'Discord', 'Instagram', 'TikTok', 'Email')
PLAN_STATUSES = ('planned', 'drafted', 'published', 'skipped')

STOP = set('about above after again also been before being could does doing down each from have having '
           'here into itself just like looking more most need only other over please same should some '
           'such than that their them then there these they this those through very want were what when '
           'where which while will with would your yours project projects website hello antony'.split())


def attach_lead(contact):
    """Join an enquiry to the lead with the same address, creating it if needed."""
    email = contact.email.strip().lower()
    lead = Lead.query.filter_by(email=email).first()
    if lead is None:
        lead = Lead(name=contact.name, email=email, category=contact.category or 'general',
                    source=contact.source or '')
        db.session.add(lead)
        db.session.flush()
    elif lead.category == 'general' and contact.category:
        lead.category = contact.category
    contact.lead_id = lead.id
    lead.updated_at = datetime.utcnow()
    db.session.add(LeadActivity(lead_id=lead.id, kind='enquiry', body=f'Sent enquiry #{contact.id}'))
    return lead


def _words(text):
    return {w for w in re.findall(r'[a-z][a-z0-9+#.]{2,}', text.lower()) if w not in STOP and len(w) > 2}


def suggest_projects(lead, limit=3):
    """Published projects sharing the most words with what this person wrote."""
    wanted = _words(' '.join(c.message for c in lead.enquiries))
    scored = []
    for item in ContentItem.query.filter_by(kind='project', status='published'):
        data = item.public_dict()
        text = ' '.join([item.title, data.get('summary', ''), data.get('category', ''),
                         *data.get('technologies', []), *data.get('filters', [])])
        shared = sorted(wanted & _words(text))
        if shared:
            scored.append((-len(shared), item.position, item, shared))
    scored.sort(key=lambda row: row[:2])
    return [{'slug': i.slug, 'title': i.title, 'matched': shared[:8]} for _, _, i, shared in scored[:limit]]


def follow_up_draft(lead, suggestions):
    first = lead.name.split()[0] if lead.name.split() else 'there'
    lines = [f'Hi {first},', '', 'Thank you for getting in touch through my portfolio.']
    if suggestions:
        lines += ['', 'These projects look closest to what you described:']
        lines += [f'- {s["title"]}: https://myportfolio-202-6.netlify.app/projects#{s["slug"]}' for s in suggestions]
    lines += ['', 'Would you have 20 minutes this week to talk through what you need?', '', 'Antony Arunga']
    return '\n'.join(lines)


THEMES = [
    ('Project spotlight', 'LinkedIn', 'What {title} does and who it is for',
     'Open with the problem.\n{summary}\nClose with a link to the project page.'),
    ('How it was built', 'YouTube', 'Building {title}: the main technical decisions',
     'Walk through the stack ({tech}) and one trade-off you made.'),
    ('Lesson learned', 'LinkedIn', 'One lesson from building {title}',
     'Write one specific thing that went wrong or changed, and what you do differently now.'),
    ('Community question', 'Discord', 'Ask the community about {title}',
     'Share one screen from {title} and ask one concrete question about it.'),
]


def generate_plan(start, weeks, per_week):
    """Add draft posts, choosing pinned then featured then least recently planned projects."""
    projects = [(i, i.public_dict()) for i in
                ContentItem.query.filter_by(kind='project', status='published')]
    if not projects:
        return []
    last_used, used = {}, 0
    for row in PlanItem.query.order_by(PlanItem.scheduled_for, PlanItem.id):
        used += 1
        last_used[row.project_slug] = row.scheduled_for
    taken = {row.scheduled_for for row in PlanItem.query.filter(PlanItem.scheduled_for >= start)}
    created = []
    for week in range(weeks):
        for n in range(per_week):
            day = start + timedelta(days=week * 7 + (n * 7) // per_week)
            if day in taken:
                continue
            item, data = min(projects, key=lambda p: (
                last_used.get(p[0].slug, date.min), not p[0].pinned, not p[0].featured, p[0].position))
            theme, channel, title, body = THEMES[(used + len(created)) % len(THEMES)]
            values = {'title': item.title, 'summary': data.get('summary', ''),
                      'tech': ', '.join(data.get('technologies', [])) or 'list the stack here'}
            plan = PlanItem(scheduled_for=day, channel=channel, theme=theme, project_slug=item.slug,
                            title=title.format(**values)[:200], body=body.format(**values))
            db.session.add(plan)
            last_used[item.slug] = day
            created.append(plan)
    db.session.flush()
    return created
