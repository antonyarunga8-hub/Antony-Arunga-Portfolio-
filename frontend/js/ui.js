/**
 * HTML templates for portfolio records. Pure functions with no DOM access: the browser
 * uses them, and scripts/build_site.mjs uses them to write the same markup into the pages.
 */
(function (global) {
    'use strict';

    const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => (
        { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

    /** Relative paths, http(s) and mailto only; anything else becomes an empty string. */
    function safeUrl(url) {
        const text = String(url ?? '').trim();
        const scheme = text.replace(/[\u0000-\u0020]/g, '').match(/^([a-z][a-z0-9+.-]*):/i);
        if ((scheme && !/^(https?|mailto)$/i.test(scheme[1])) || text.startsWith('//')) return '';
        return text;
    }
    const href = (url) => esc(encodeURI(decodeURI(safeUrl(url).replace(/%(?![0-9a-f]{2})/gi, '%25'))));
    const icon = (name, set = 'fas') => `<i class="${set} ${/^fa-[a-z0-9-]+$/.test(name || '') ? name : 'fa-cube'}" aria-hidden="true"></i>`;
    const tags = (list) => (list && list.length ? `<ul class="tags">${list.map((t) => `<li class="tag">${esc(t)}</li>`).join('')}</ul>` : '');
    const bullets = (list) => `<ul class="bullets">${(list || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;

    function anchor(url, label, { cls = 'btn btn-small', iconName = '', set = 'fas', context = '' } = {}) {
        if (!safeUrl(url)) return '';
        const external = /^https?:/i.test(safeUrl(url));
        return `<a class="${cls}" href="${href(url)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>`
            + `${iconName ? icon(iconName, set) : ''}${esc(label)}`
            + `${context ? `<span class="visually-hidden">: ${esc(context)}</span>` : ''}`
            + `${external ? '<span class="visually-hidden"> (opens in a new tab)</span>' : ''}</a>`;
    }

    const initials = (name) => String(name || '?').replace(/^the /i, '').split(/[\s·]+/).filter((w) => /^[a-z]/i.test(w) && !/^(of|and)$/i.test(w)).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
    const mark = (name, logo) => `<span class="monogram" aria-hidden="true">${safeUrl(logo) ? `<img src="${href(logo)}" alt="" loading="lazy">` : esc(initials(name))}</span>`;

    function statusClass(status) {
        if (/^(live|website live|in daily|completed$|deliver|active)/i.test(status)) return 'good';
        return /demo|prototype|development|tested|earlier/i.test(status) ? 'warn' : '';
    }

    // --- Projects

    const VISIBILITY = {
        public: ['Public repository', 'fa-github', 'fab'],
        private: ['Private Repository', 'fa-lock', 'fas'],
        none: ['Source not published', 'fa-eye-slash', 'fas']
    };
    const projectUrl = (slug) => `projects/${encodeURIComponent(slug)}.html`;
    /** Prepared project images have a smaller copy; anything added in the CMS may not. */
    const small = (src) => (/^assets\/images\/projects\/[\w-]+\/[\w-]+\.jpg$/.test(src) ? src.replace(/\.jpg$/, '-sm.jpg') : src);
    const isCode = (url) => /^https?:\/\/(www\.)?github\.com\//i.test(url);
    /** A private project never shows a repository address, whatever the record contains. */
    const publicLinks = (p) => (p.links || []).filter((l) => safeUrl(l.url) && !(p.visibility === 'private' && isCode(l.url)));

    function picture(src, alt, { eager = false, sizes = '(min-width: 980px) 560px, 100vw' } = {}) {
        const set = small(src) === src ? '' : ` srcset="${href(small(src))} 800w, ${href(src)} 1600w" sizes="${sizes}"`;
        return `<img src="${href(src)}"${set} alt="${esc(alt)}" width="1600" height="1000"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
    }
    function cover(p, options = {}) {
        if (safeUrl(p.image)) return picture(p.image, options.alt || '', options);
        return `<span class="placeholder">${safeUrl(p.mark) ? `<img src="${href(p.mark)}" alt="">` : icon(p.icon)}<span>${esc(p.title)}</span></span>`;
    }
    const badge = (p) => {
        const [label, name, set] = VISIBILITY[p.visibility] || VISIBILITY.none;
        return `<span class="source ${esc(p.visibility || 'none')}">${icon(name, set)}${label}</span>`;
    };
    const statusLabel = (p) => `<span class="status ${statusClass(p.status)}">${esc(p.status)}</span>`;
    const linkButtons = (p, cls = 'btn btn-small') => publicLinks(p).map((l) => anchor(l.url, l.label, {
        cls, iconName: isCode(l.url) ? 'fa-github' : 'fa-arrow-up-right-from-square', set: isCode(l.url) ? 'fab' : 'fas', context: p.title })).join('');
    const markImage = (p, size) => (safeUrl(p.mark) ? `<img class="mark" src="${href(p.mark)}" alt="" width="${size}" height="${size}" loading="lazy">` : '');

    function projectCard(p) {
        return `<article class="card item project${p.pinned ? ' wide' : ''}" id="${esc(p.slug)}">
<div class="media">${cover(p)}</div>
<div class="item-title">${markImage(p, 44)}<div><h3><a href="${projectUrl(p.slug)}">${esc(p.title)}</a></h3><p class="small">${esc(p.category)}</p></div></div>
<p>${esc(p.summary)}</p>
<div class="item-top">${statusLabel(p)}${badge(p)}</div>${tags((p.technologies || []).slice(0, 4))}
<div class="actions"><span class="btn btn-small" aria-hidden="true">View project${icon('fa-arrow-right')}</span>${linkButtons(p)}</div></article>`;
    }

    function slide(p, i, total) {
        return `<div class="slide${i === 0 ? ' active' : ''}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${total}: ${esc(p.title)}">
<div class="media">${cover(p, { eager: i === 0, sizes: '(min-width: 860px) 640px, 100vw' })}</div>
<div class="slide-body"><div class="item-title">${markImage(p, 52)}<div><h3>${esc(p.title)}</h3><p class="small">${esc(p.category)}</p></div></div>
<p>${esc(p.summary)}</p><div class="item-top">${statusLabel(p)}${badge(p)}</div>${tags((p.technologies || []).slice(0, 4))}
<div class="actions">${anchor(projectUrl(p.slug), 'View project', { iconName: 'fa-arrow-right', cls: 'btn btn-small btn-primary', context: p.title })}${linkButtons(p)}</div></div></div>`;
    }

    const logoTile = (p) => `<li><a class="logo-tile" href="${projectUrl(p.slug)}">${markImage(p, 48)}<span>${esc(p.title)}<span>${esc(p.category)}</span></span></a></li>`;

    /** Filter buttons. They are in the page from the start, so nothing moves when scripts load. */
    const filterButtons = (options) => [['all', 'All'], ...options].map(([value, label], i) => `<button type="button" class="filter" data-value="${esc(value)}" aria-pressed="${i === 0}">${esc(label)}</button>`).join('');
    const projectFilters = (projects, categories, only) => Object.entries(categories).filter(([key]) => (!only || only.includes(key)) && projects.some((p) => (p.filters || []).includes(key)));
    const SLIDE_FILTERS = ['aiml', 'business', 'fintech', 'security', 'hospitality', 'mobile'];

    /** The full logo in the version suited to the theme. */
    function brandImage(p) {
        if (!safeUrl(p.logo)) return '';
        const image = (src, cls) => `<img class="brand-logo ${cls}" src="${href(src)}" alt="${esc(p.title)} logo" height="72">`;
        return safeUrl(p.logoDark) ? image(p.logo, 'on-light') + image(p.logoDark, 'on-dark') : image(p.logo, '');
    }

    /** The main content of one project's page. `all` gives the previous and next projects. */
    function projectDetail(p, all = []) {
        const section = (title, body, cls = '') => (body ? `<section class="stack${cls}"><h2>${title}</h2>${body}</section>` : '');
        const text = (value) => (value ? `<p>${esc(value)}</p>` : '');
        const list = (items) => ((items || []).length ? bullets(items) : '');
        const shots = (p.gallery || []).filter((g) => safeUrl(g.src));
        const at = all.findIndex((x) => x.slug === p.slug);
        const near = at < 0 || all.length < 2 ? [] : [[all[(at - 1 + all.length) % all.length], 'Previous project', 'fa-arrow-left'], [all[(at + 1) % all.length], 'Next project', 'fa-arrow-right']];
        const more = [p.walkthrough && [`walkthrough.html?slug=${encodeURIComponent(p.walkthrough)}`, 'Read the walkthrough', 'fa-book-open'], p.guide && [`guides.html#${p.guide}`, 'User guide', 'fa-circle-info']].filter(Boolean);
        const facts = [['Status', p.status], ['Category', p.category], ['Source', (VISIBILITY[p.visibility] || VISIBILITY.none)[0]], ['Runs on', (p.platforms || []).join(', ')], ['Last checked', p.checked]].filter(([, v]) => v);
        return `<article class="wrap project-page">
<nav class="crumbs" aria-label="Breadcrumb"><a href="projects.html">${icon('fa-arrow-left')}All projects</a></nav>
<header class="project-head"><div class="stack"><div class="project-name">${markImage(p, 84)}<h1>${esc(p.title)}</h1></div><p class="lead">${esc(p.tagline || p.summary)}</p>
<div class="item-top">${statusLabel(p)}${badge(p)}</div></div>
<div class="actions">${linkButtons(p, 'btn')}${more.map(([url, label, name]) => anchor(url, label, { cls: 'btn', iconName: name, context: p.title })).join('')}</div></header>
<div class="media project-cover${shots.length ? '' : ' short'}">${cover(p, { eager: true, alt: `${p.title} cover`, sizes: '(min-width: 1220px) 1180px, 100vw' })}</div>
<div class="project-body"><div class="stack project-main">
${section('Overview', text(p.summary))}
${p.problem || p.solution ? `<div class="split even">${section('The problem', text(p.problem))}${section('The solution', text(p.solution))}</div>` : ''}
${section('What it does', list(p.capabilities), ' two-up')}
${section('How it is built', list(p.architecture) + tags(p.technologies))}
${section('Security', list(p.security))}
</div><aside class="card stack" aria-label="Project facts">${brandImage(p)}<h2>At a glance</h2><dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
${p.visibility === 'private' ? `<p class="note">${icon('fa-lock')}<span>Source repository is private. Project overview and approved demonstrations are available for review.</span></p>` : ''}${p.privacy ? `<p class="small">${esc(p.privacy)}</p>` : ''}${p.logoSource === 'portfolio' ? '<p class="small">Logo drawn for this portfolio.</p>' : ''}</aside></div>
${shots.length ? section('Gallery', `<p>Real screenshots of the software. Select one to enlarge it.</p><div class="gallery">${shots.map((g, i) => `<figure><button type="button" class="media${/-(mobile|home)\.jpg$|\/(ios|android)-/.test(g.src) && !/desktop/.test(g.src) ? ' phone' : ''}" data-gallery="${esc(p.slug)}" data-index="${i}"><img src="${href(small(g.src))}" alt="${esc(g.caption)}" width="560" height="350" loading="lazy" decoding="async"><span class="count">${icon('fa-expand')}Enlarge</span></button><figcaption class="small">${esc(g.caption)}</figcaption></figure>`).join('')}</div>`, ' project-gallery') : ''}
${p.verification || (p.limitations || []).length ? `<div class="split even evidence">${section('How it was checked', text(p.verification))}${section('Known limits', list(p.limitations))}</div>` : ''}
${near.length ? `<nav class="project-nav" aria-label="More projects">${near.map(([x, label, name], i) => `<a class="card ${i ? 'next' : ''}" href="${projectUrl(x.slug)}">${markImage(x, 48)}<span><span class="small">${label}</span><strong>${esc(x.title)}</strong></span>${icon(name)}</a>`).join('')}</nav>` : ''}
</article>`;
    }

    function experienceCard(e, level = 'h3') {
        const period = e.current || !e.duration ? e.periodLabel : `${e.periodLabel} · ${e.duration}`;
        const title = `<${level}>${esc(e.role)}</${level}><p class="role-org">${esc(e.organization)}</p>`;
        return `<article class="card stack" id="role-${esc(e.slug)}"><div class="role-head">
<div class="role-with-logo">${safeUrl(e.logo) ? `<img src="${href(e.logo)}" alt="" width="58" height="58" loading="lazy">` : ''}<div>${title}</div></div>
<span class="status ${e.current ? 'good' : ''}">${esc(period)}</span></div>
<p class="small">${esc([e.employmentType, e.location].filter(Boolean).join(' · '))}</p>
<p>${esc(e.description)}</p>${bullets(e.achievements)}${tags(e.technologies)}
${(e.badges || []).length ? `<p class="small">${icon('fa-award')} ${esc(e.badges.join(' · '))}</p>` : ''}
${safeUrl(e.websiteUrl) || safeUrl(e.projectUrl) || e.contactEmail ? `<div class="actions">${anchor(e.websiteUrl, 'Visit website', { iconName: 'fa-globe', context: e.organization })}${anchor(e.projectUrl, 'Project showcase', { iconName: 'fa-arrow-up-right-from-square', context: e.organization })}${e.contactEmail ? anchor(`mailto:${e.contactEmail}`, e.contactEmail, { iconName: 'fa-envelope' }) : ''}</div>` : ''}</article>`;
    }

    const experiencePreview = (e) => `<article class="card item">
<div><h3>${esc(e.role)}</h3><p class="role-org">${esc(e.organization)}</p></div><span class="status ${e.current ? 'good' : ''}">${esc(e.periodLabel)}</span>
<p>${esc(e.description)}</p>${tags((e.technologies || []).slice(0, 4))}</article>`;

    const educationCard = (e) => `<article class="card stack"><div class="with-mark">${mark(e.institution, e.logo)}<div><h3>${esc(e.institution)}</h3><p>${esc(e.program)}</p></div></div>
<dl class="facts"><div><dt>Status</dt><dd>${esc(e.status)}</dd></div><div><dt>Dates</dt><dd>${esc(e.period)}</dd></div><div><dt>Location</dt><dd>${esc(e.location)}</dd></div></dl>
${tags(e.skills)}${anchor(e.link, 'Institution website', { iconName: 'fa-globe', context: e.institution })}</article>`;

    const learningCard = (l) => `<article class="card stack"><p class="status ${/complete/i.test(l.status) ? 'good' : ''}">${esc(l.type)}</p>
<h3>${esc(l.title)}</h3><p class="role-org">${esc(l.organization)}</p><p class="small">${esc(l.period)}</p><p>${esc(l.description)}</p>${tags(l.skills)}${anchor(l.link, 'More information', { context: l.title })}</article>`;

    const skillCard = (s) => `<article class="card stack"><div class="with-mark"><span class="monogram">${icon(s.icon)}</span><div><h3>${esc(s.title)}</h3><p class="small">${esc(s.level)}</p></div></div>
<p>${esc(s.summary)}</p>${tags(s.technologies)}</article>`;

    const certificateCard = (c) => `<article class="card item" id="${esc(c.slug)}">
${safeUrl(c.thumbnail) ? `<button type="button" class="media contain" style="background:#eef2fb" data-certificate="${esc(c.slug)}"><img src="${href(c.thumbnail)}" alt="Certificate: ${esc(c.title)}, ${esc(c.provider)}" width="800" height="500" loading="lazy" decoding="async"><span class="count">${icon('fa-expand')} Preview</span></button>` : ''}
<div class="with-mark">${mark(c.provider, c.logo)}<div><h3>${esc(c.title)}</h3><p class="role-org">${esc(c.provider)}</p></div></div>
<dl class="facts"><div><dt>Issued</dt><dd>${esc(c.issuedLabel || 'Not stated')}</dd></div>${c.credentialId ? `<div><dt>Credential</dt><dd>${esc(c.credentialId)}</dd></div>` : ''}</dl>
<div class="actions">${certificateActions(c)}</div></article>`;

    function certificateActions(c) {
        const download = safeUrl(c.file) ? `<a class="btn btn-small" href="${href(c.file)}" download>${icon('fa-download')}Download<span class="visually-hidden">: ${esc(c.title)}</span></a>` : '';
        const view = safeUrl(c.file) ? `<a class="btn btn-small" href="${href(c.file)}" target="_blank" rel="noopener noreferrer">${icon('fa-file-lines')}Open<span class="visually-hidden">: ${esc(c.title)} (opens in a new tab)</span></a>` : '';
        return view + download + anchor(c.verifyUrl, 'Verify', { iconName: 'fa-circle-check', context: c.title });
    }

    const certificateDetail = (c) => `<img src="${href(c.thumbnail)}" alt="Certificate: ${esc(c.title)}, ${esc(c.provider)}">
<p>${esc(c.description)}</p><dl class="facts"><div><dt>Provider</dt><dd>${esc(c.provider)}</dd></div><div><dt>Issued</dt><dd>${esc(c.issuedLabel || 'Not stated')}</dd></div>
${c.credentialId ? `<div><dt>Credential</dt><dd>${esc(c.credentialId)}</dd></div>` : ''}${c.result ? `<div><dt>Result</dt><dd>${esc(c.result)}</dd></div>` : ''}</dl>
${tags(c.skills)}<div class="actions">${certificateActions(c)}${anchor(c.sourceUrl, 'Original file', { iconName: 'fa-arrow-up-right-from-square', context: c.title })}</div>`;

    const certificateRow = (c) => `<li><a href="certifications.html#${esc(c.slug)}">${icon('fa-award')}<span>${esc(c.title)}<span>${esc(c.provider)} · ${esc(c.issuedLabel)}</span></span></a></li>`;

    function guideArticle(g) {
        const pairs = (rows) => `<dl class="pairs">${(rows || []).map((r) => `<div><dt>${esc(r.title)}</dt><dd>${esc(r.text)}</dd></div>`).join('')}</dl>`;
        const block = (title, body) => `<div><h4>${title}</h4>${body}</div>`;
        const shots = (g.screenshots || []).filter((s) => safeUrl(s.src));
        return `<details class="card guide" id="${esc(g.slug)}" style="padding:0"><summary><div><h3>${esc(g.title)}</h3><p>${esc(g.summary)}</p></div><i class="fas fa-chevron-down" aria-hidden="true"></i></summary>
<div class="guide-body">${block('Getting started', `<ol class="numbered">${(g.gettingStarted || []).map((s) => `<li><span>${esc(s)}</span></li>`).join('')}</ol>`)}
<div class="split" style="align-items:start">${block('What it does', pairs(g.features))}${block('Finding your way around', bullets(g.navigation))}</div>
${block('Try it', bullets(g.examples))}
${shots.length ? block('Screenshots', `<div class="shots">${shots.map((s, i) => `<button type="button" class="media" data-guide-shot="${esc(g.slug)}" data-index="${i}"><img src="${href(s.src)}" alt="${esc(s.caption)}" width="400" height="250" loading="lazy"></button>`).join('')}</div>`) : ''}
<div class="split" style="align-items:start">${block('Troubleshooting', pairs(g.troubleshooting))}${block('Questions', pairs(g.faq))}</div>
<div class="actions">${anchor(projectUrl(g.project), 'View project', { iconName: 'fa-arrow-right', context: g.title })}</div></div></details>`;
    }

    global.PortfolioUI = {
        esc, safeUrl, href, icon, tags, bullets, anchor, projectCard, projectDetail, projectUrl, publicLinks, small, filterButtons, projectFilters, SLIDE_FILTERS, logoTile, slide, experienceCard, experiencePreview, educationCard,
        learningCard, skillCard, certificateCard, certificateDetail, certificateRow, guideArticle
    };
})(window);
