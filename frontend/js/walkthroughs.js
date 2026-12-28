/** Renders the walkthrough list and the single walkthrough page from walkthroughs-data.js. */
(function () {
    'use strict';

    const { esc, safeUrl, href, icon, tags, bullets, anchor } = window.PortfolioUI;
    const items = window.PORTFOLIO_WALKTHROUGHS || [];
    const link = (w) => `walkthrough.html?slug=${encodeURIComponent(w.slug)}`;

    const card = (w) => `<article class="card item"><div class="item-top"><span>${esc(w.category)}</span><span class="status">${esc(w.status)}</span></div>
<h2 style="font-size:1.4rem">${esc(w.title)}</h2><p class="role-org">${esc(w.subtitle)}</p><p>${esc(w.introduction)}</p>${tags(w.techStack)}
<div class="actions">${anchor(link(w), 'View walkthrough', { cls: 'btn btn-small btn-primary', iconName: 'fa-book-open', context: w.title })}${anchor(w.productUrl, 'Product page', { iconName: 'fa-cube', context: w.title })}</div></article>`;

    const block = (title, body) => `<section class="card stack"><h2 style="font-size:1.45rem">${title}</h2>${body}</section>`;

    function media(w) {
        const shots = (w.screenshots || []).filter((s) => safeUrl(s.src));
        const video = /^https:\/\/(www\.youtube(-nocookie)?\.com\/embed|player\.vimeo\.com)\//.test(w.videoUrl || '')
            ? `<iframe src="${esc(w.videoUrl)}" title="${esc(w.title)} demonstration" style="width:100%;aspect-ratio:16/9;border:0;border-radius:13px" loading="lazy" allowfullscreen></iframe>` : '';
        const gallery = shots.length ? `<div class="grid cols-2">${shots.map((s) => `<figure><a class="media" href="${href(s.src)}" data-shot="${esc(s.src)}" data-caption="${esc(s.caption)}"><img src="${href(s.src)}" alt="${esc(s.caption)}" loading="lazy" width="800" height="500"></a><figcaption class="small" style="margin-top:.5rem">${esc(s.caption)}</figcaption></figure>`).join('')}</div>
<p class="note">${icon('fa-eye-slash')}<span>Sensitive details are blurred. The source is not published.</span></p>` : '';
        return video || gallery ? video + gallery : `<p>No demonstration video or screenshots are published yet. The source stays private to protect the architecture and the people who use it.</p>`;
    }

    function detail(w) {
        const related = items.filter((i) => (w.relatedSlugs || []).includes(i.slug));
        return `<header class="card stack"><div class="item-top"><span>${esc(w.category)}</span><span class="status">${esc(w.status)}</span></div>
<h1 style="font-size:clamp(1.8rem,1.4rem + 2vw,2.8rem)">${esc(w.title)}</h1><p class="role-org">${esc(w.subtitle)}</p><p>${esc(w.introduction)}</p>
<div class="notice">${icon('fa-circle-info')}<p><strong>Current status:</strong> ${esc(w.statusNote)}</p></div>
${w.productUrl ? `<div class="actions">${anchor(w.productUrl, 'Product page on ArungaStudio', { cls: 'btn btn-primary', iconName: 'fa-cube' })}${anchor(w.checkoutUrl, 'Checkout', { cls: 'btn', iconName: 'fa-cart-shopping' })}</div>` : ''}</header>
${block('Demonstration', media(w))}
${block('Architecture and system design', `${bullets(w.architecture)}<h3>Technology</h3>${tags(w.techStack)}`)}
${block('Features and implementation status', `<dl class="facts">${w.features.map((f) => `<div><dt>${esc(f.name)}</dt><dd>${esc(f.state)}</dd></div>`).join('')}</dl>`)}
<div class="grid cols-2">${[['Engineering challenge', w.challenges], ['Key decision', w.decisions], ['Lessons and outcomes', w.lessons]].map(([t, x]) => block(t, `<p>${esc(x)}</p>`)).join('')}</div>
${related.length ? block('Related walkthroughs', `<ul class="link-list">${related.map((r) => `<li><a href="${link(r)}">${icon('fa-book-open')}<span>${esc(r.title)}<span>${esc(r.category)} · ${esc(r.status)}</span></span></a></li>`).join('')}</ul>`) : ''}`;
    }

    const grid = document.getElementById('walkthroughs-grid');
    if (grid) grid.innerHTML = items.map(card).join('');

    const target = document.getElementById('walkthrough-detail');
    if (target) {
        const path = window.location.pathname.match(/\/walkthroughs\/([^/?#]+)/);
        const slug = new URLSearchParams(window.location.search).get('slug') || (path && decodeURIComponent(path[1]));
        const w = items.find((i) => i.slug === slug);
        if (w) {
            const canonical = document.createElement('link');
            canonical.rel = 'canonical';
            canonical.href = `https://myportfolio-202-6.netlify.app/walkthroughs/${w.slug}`;
            document.head.append(canonical);
            document.title = `${w.title} Walkthrough | Antony Arunga`;
            document.querySelector('meta[name="description"]').content = w.introduction.slice(0, 180);
            target.innerHTML = detail(w);
        } else {
            target.innerHTML = '<div class="card empty stack"><h1 style="font-size:1.8rem">Walkthrough not found</h1><p>This walkthrough does not exist or has moved.</p><p><a class="btn btn-primary" href="walkthroughs.html">Browse walkthroughs</a></p></div>';
        }
    }
})();
