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
        if (/live|daily|complete|deliver|active/i.test(status)) return 'good';
        return /demo|prototype|development/i.test(status) ? 'warn' : '';
    }

    function media(p, eager) {
        const gallery = p.gallery || [];
        if (!safeUrl(p.image)) {
            return `<div class="media"><span class="placeholder">${icon(p.icon)}<span>${esc(p.title)}</span></span></div>`;
        }
        const bg = /^#[0-9a-f]{3,8}$/i.test(p.imageBg || '') ? ` style="background:${p.imageBg}"` : '';
        const cls = `media${p.imageFit === 'contain' ? ' contain' : ''}`;
        const img = `<img src="${href(p.image)}" alt="${esc((gallery.find((g) => g.src === p.image) || {}).caption || p.title)}" width="800" height="500"${eager ? '' : ' loading="lazy"'} decoding="async">`;
        if (!gallery.length) return `<div class="${cls}"${bg}>${img}</div>`;
        const count = gallery.length === 1 ? 'Enlarge' : `${gallery.length} images`;
        return `<button type="button" class="${cls}"${bg} data-gallery="${esc(p.slug)}">${img}<span class="count">${icon('fa-expand')} ${count}<span class="visually-hidden"> of ${esc(p.title)}</span></span></button>`;
    }

    function projectActions(p, primaryFirst) {
        const items = [];
        if (p.walkthrough) items.push([`walkthrough.html?slug=${encodeURIComponent(p.walkthrough)}`, 'Walkthrough', 'fa-book-open']);
        (p.links || []).forEach((l) => items.push([l.url, l.label, /github\.com/.test(l.url) ? 'fa-github' : 'fa-arrow-up-right-from-square']));
        if (p.guide) items.push([`guides.html#${p.guide}`, 'User guide', 'fa-circle-info']);
        return items.map(([url, label, name], i) => anchor(url, label, {
            cls: `btn btn-small${primaryFirst && i === 0 ? ' btn-primary' : ''}`, iconName: name, set: name === 'fa-github' ? 'fab' : 'fas', context: p.title
        })).join('');
    }

    const projectHead = (p) => `<div class="item-top"><span>${esc(p.category)}</span><span class="status ${statusClass(p.status)}">${esc(p.status)}</span></div>`;
    const privacy = (p) => (p.privacy ? `<p class="note">${icon('fa-lock')}<span>${esc(p.privacy)}</span></p>` : '');

    function projectCard(p) {
        return `<article class="card item" id="${esc(p.slug)}">${media(p)}${projectHead(p)}
<h3 class="item-title">${safeUrl(p.logo) ? `<img src="${href(p.logo)}" alt="" width="38" height="38" loading="lazy">` : ''}<span>${esc(p.title)}</span></h3>
<p>${esc(p.summary)}</p>${tags(p.technologies)}${privacy(p)}<div class="actions">${projectActions(p)}</div></article>`;
    }

    function slide(p, i, total) {
        const actions = projectActions(p, true);
        return `<div class="slide${i === 0 ? ' active' : ''}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${total}: ${esc(p.title)}">
${media(p, i === 0)}<div class="slide-body">${projectHead(p)}<h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p>${tags((p.technologies || []).slice(0, 5))}${privacy(p)}
<div class="actions">${actions}${anchor(`projects.html#${p.slug}`, 'View project', { iconName: 'fa-arrow-right', cls: `btn btn-small${actions ? '' : ' btn-primary'}`, context: p.title })}</div></div></div>`;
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
<div class="actions">${anchor(`projects.html#${g.project}`, 'View project', { iconName: 'fa-arrow-right', context: g.title })}</div></div></details>`;
    }

    global.PortfolioUI = {
        esc, safeUrl, href, icon, tags, bullets, anchor, projectCard, slide, experienceCard, experiencePreview, educationCard,
        learningCard, skillCard, certificateCard, certificateDetail, certificateRow, guideArticle
    };
})(window);
