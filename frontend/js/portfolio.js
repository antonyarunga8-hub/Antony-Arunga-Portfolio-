/** Collections, filters, the featured slideshow and the image viewer. */
(function () {
    'use strict';

    const UI = window.PortfolioUI;
    const store = window.PortfolioContent;
    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const FILTERS = window.PORTFOLIO_PROJECTS.CATEGORIES;

    // --- Collections. Each list is already in the HTML; it is only redrawn when it changes.

    const LISTS = {
        projects: ['project', (r) => r.map(UI.projectCard)],
        logos: ['project', (r) => r.map(UI.logoTile)],
        certificates: ['certification', (r) => r.map(UI.certificateCard)],
        'certificate-highlights': ['certification', (r) => r.filter((c) => c.featured).slice(0, 4).map(UI.certificateRow)],
        experience: ['experience', (r) => r.map((e) => UI.experienceCard(e))],
        'experience-preview': ['experience', (r) => r.filter((e) => e.featured).slice(0, 3).map(UI.experiencePreview)],
        education: ['education', (r) => r.map(UI.educationCard)],
        learning: ['learning', (r) => r.map(UI.learningCard)],
        skills: ['skill', (r) => r.map(UI.skillCard)],
        guides: ['guide', (r) => r.map(UI.guideArticle)]
    };

    function drawLists(changed) {
        $$('[data-list]').forEach((el) => {
            const [kind, render] = LISTS[el.dataset.list];
            if (changed.includes(kind)) el.innerHTML = render(store.get(kind)).join('');
        });
        const page = $('[data-project]');
        const project = page && changed.includes('project') && store.find('project', page.dataset.project);
        if (project) page.innerHTML = UI.projectDetail(project, store.get('project'));
        $$('[data-count]').forEach((el) => { el.textContent = store.get(el.dataset.count).length; });
    }

    function applySeo() {
        const seo = store.find('seo', document.body.dataset.page);
        if (!seo || document.body.dataset.page === 'walkthrough') return;
        document.title = seo.pageTitle;
        const description = $('meta[name="description"]');
        if (description) description.content = seo.description;
    }

    // --- Filters

    function filterButtons(root, options, onPick) {
        root.innerHTML = UI.filterButtons(options);
        root.onclick = (event) => {
            const button = event.target.closest('button');
            if (!button) return;
            $$('button', root).forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
            onPick(button.dataset.value);
        };
    }

    const usedFilters = (projects) => UI.projectFilters(projects, FILTERS);

    function catalogue(listName, kind, options, matches) {
        const list = $(`[data-list="${listName}"]`);
        const buttons = $(`[data-filters="${listName}"]`);
        if (!list || !buttons) return;
        const search = $(`[data-search="${listName}"]`);
        const status = $(`[data-status="${listName}"]`);
        let category = 'all';
        const update = () => {
            const words = (search ? search.value : '').toLowerCase().split(/\s+/).filter(Boolean)
                .map((w) => new RegExp(`(^|[^a-z0-9])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`)); // Match the start of a word, so "rust" does not find "trust".
            const rows = store.get(kind);
            let shown = 0;
            rows.forEach((row) => {
                const card = document.getElementById(row.slug);
                if (!card) return;
                const text = JSON.stringify(row).toLowerCase();
                const visible = (category === 'all' || matches(row, category)) && words.every((w) => w.test(text));
                card.hidden = !visible;
                shown += visible;
            });
            list.classList.toggle('filtered', shown !== rows.length);
            if (status) status.textContent = shown === rows.length ? `${shown} shown` : `${shown} of ${rows.length} shown`;
            const empty = $(`[data-empty="${listName}"]`);
            if (empty) empty.hidden = shown > 0;
        };
        const build = () => { category = 'all'; filterButtons(buttons, options(store.get(kind)), (v) => { category = v; update(); }); update(); };
        if (search) search.oninput = update;
        $(`[data-reset="${listName}"]`)?.addEventListener('click', () => { if (search) search.value = ''; build(); });
        build();
        return build;
    }

    // --- Featured slideshow

    /** Repeatable shuffle, so everyone sees the same order on the same day. */
    function shuffled(rows, seed) {
        let state = [...seed].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261);
        const random = () => {
            state = (state + 0x6D2B79F5) | 0;
            let t = Math.imul(state ^ (state >>> 15), 1 | state);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
        const out = [...rows];
        for (let i = out.length - 1; i > 0; i--) {
            const j = Math.floor(random() * (i + 1));
            [out[i], out[j]] = [out[j], out[i]];
        }
        return out;
    }

    function pickSlides(category) {
        const settings = store.setting('slideshow');
        const all = store.get('project').filter((p) => (category === 'all' ? p.featured || p.pinned : (p.filters || []).includes(category)));
        const seed = settings.shuffle === 'visit' ? String(Math.random()) : new Date().toISOString().slice(0, 10);
        const rest = all.filter((p) => !p.pinned);
        return [...all.filter((p) => p.pinned), ...(settings.shuffle === 'off' ? rest : shuffled(rest, seed))].slice(0, settings.maxSlides || 8);
    }

    function slideshow() {
        const root = $('[data-slideshow]');
        if (!root) return null;
        const track = $('.slides', root);
        const dots = $('.slide-dots', root);
        const toggle = $('[data-toggle]', root);
        const live = $('[data-live]', root);
        let index = 0;
        let timer = null;
        let paused = reducedMotion.matches || store.setting('slideshow').autoplay === false;
        let held = false;

        function show(next, announce) {
            const slides = $$('.slide', track);
            if (!slides.length) return;
            index = (next + slides.length) % slides.length;
            slides.forEach((s, i) => { s.classList.toggle('active', i === index); s.inert = i !== index; });
            $$('button', dots).forEach((b, i) => { if (i === index) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
            if (announce) live.textContent = slides[index].getAttribute('aria-label');
        }
        function schedule() {
            clearInterval(timer);
            toggle.innerHTML = UI.icon(paused ? 'fa-play' : 'fa-pause');
            toggle.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
            if (!paused && !held && !document.hidden) timer = setInterval(() => show(index + 1), Math.max(4, store.setting('slideshow').intervalSeconds || 7) * 1000);
        }
        function draw(category) {
            const rows = pickSlides(category);
            track.innerHTML = rows.map((p, i) => UI.slide(p, i, rows.length)).join('');
            dots.innerHTML = rows.map((p, i) => `<button type="button" aria-label="Show ${UI.esc(p.title)}" data-index="${i}"></button>`).join('');
            show(0);
            schedule();
        }
        const go = (next) => { show(next, true); schedule(); };
        $('[data-prev]', root).onclick = () => go(index - 1);
        $('[data-next]', root).onclick = () => go(index + 1);
        toggle.onclick = () => { paused = !paused; schedule(); };
        dots.onclick = (e) => { const b = e.target.closest('button'); if (b) go(Number(b.dataset.index)); };
        root.addEventListener('keydown', (e) => {
            if (e.target.closest('.filters')) return;
            if (e.key === 'ArrowLeft') go(index - 1);
            if (e.key === 'ArrowRight') go(index + 1);
        });
        const hold = (value) => () => { held = value; schedule(); };
        root.addEventListener('mouseenter', hold(true));
        root.addEventListener('mouseleave', hold(false));
        root.addEventListener('focusin', hold(true));
        root.addEventListener('focusout', (e) => { if (!root.contains(e.relatedTarget)) hold(false)(); });
        document.addEventListener('visibilitychange', schedule);
        reducedMotion.addEventListener('change', () => { paused = paused || reducedMotion.matches; schedule(); });

        let start = null;
        track.addEventListener('pointerdown', (e) => { start = e.pointerType === 'mouse' ? null : e; });
        track.addEventListener('pointerup', (e) => {
            if (!start) return;
            const dx = e.clientX - start.clientX;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(e.clientY - start.clientY) * 1.5) go(index + (dx < 0 ? 1 : -1));
            start = null;
        });
        const build = () => { filterButtons($('[data-slide-filters]'), UI.projectFilters(store.get('project'), FILTERS, UI.SLIDE_FILTERS), draw); draw('all'); };
        build();
        return build;
    }

    // --- Viewer for galleries and certificates

    let viewer;
    function openViewer(title, body) {
        if (!viewer) {
            viewer = document.createElement('dialog');
            viewer.className = 'viewer';
            viewer.setAttribute('aria-labelledby', 'viewer-title');
            document.body.append(viewer);
            viewer.addEventListener('click', (e) => { if (e.target === viewer || e.target.closest('[data-close]')) viewer.close(); });
        }
        viewer.onkeydown = null;
        viewer.classList.remove('pictures');
        viewer.innerHTML = `<div class="viewer-head"><h2 id="viewer-title">${UI.esc(title)}</h2><button type="button" class="icon-btn" data-close aria-label="Close">${UI.icon('fa-xmark')}</button></div><div class="viewer-body">${body}</div>`;
        if (!viewer.open) viewer.showModal();
    }

    function openGallery(title, images, first = 0) {
        let at = first;
        openViewer(title, `<img alt=""><p class="viewer-caption" aria-live="polite"></p>${images.length > 1 ? `<div class="viewer-nav"><button type="button" class="icon-btn" data-step="-1" aria-label="Previous image">${UI.icon('fa-chevron-left')}</button><span data-place></span><button type="button" class="icon-btn" data-step="1" aria-label="Next image">${UI.icon('fa-chevron-right')}</button><button type="button" class="icon-btn" data-full aria-label="Full screen">${UI.icon('fa-expand')}</button></div>` : ''}${images.length > 3 ? `<div class="viewer-thumbs">${images.map((g, i) => `<button type="button" data-thumb="${i}" aria-label="Show image ${i + 1}: ${UI.esc(g.caption)}"><img src="${UI.href(UI.small(g.src))}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}`);
        viewer.classList.add('pictures');
        const show = (n) => {
            at = (n + images.length) % images.length;
            const img = $('.viewer-body > img', viewer);
            img.src = encodeURI(decodeURI(UI.safeUrl(images[at].src)));
            img.alt = images[at].caption || title;
            $('.viewer-caption', viewer).textContent = images[at].caption || '';
            const place = $('[data-place]', viewer);
            if (place) place.textContent = `${at + 1} / ${images.length}`;
            $$('[data-thumb]', viewer).forEach((b, i) => {
                if (i === at) { b.setAttribute('aria-current', 'true'); b.parentElement.scrollLeft = b.offsetLeft - b.parentElement.clientWidth / 2; } else b.removeAttribute('aria-current');
            });
        };
        $$('[data-step]', viewer).forEach((b) => { b.onclick = () => show(at + Number(b.dataset.step)); });
        $$('[data-thumb]', viewer).forEach((b) => { b.onclick = () => show(Number(b.dataset.thumb)); });
        const full = $('[data-full]', viewer);
        if (full) {
            const body = $('.viewer-body', viewer); // Browsers do not allow a dialog itself to fill the screen.
            full.hidden = !body.requestFullscreen;
            full.onclick = () => (document.fullscreenElement ? document.exitFullscreen() : body.requestFullscreen().catch(() => {}));
        }
        viewer.onkeydown = (e) => {
            if (e.key === 'ArrowRight') show(at + 1);
            if (e.key === 'ArrowLeft') show(at - 1);
        };
        show(at);
    }

    document.addEventListener('click', (event) => {
        const target = event.target.closest('[data-gallery], [data-certificate], [data-guide-shot], [data-shot]');
        if (!target) return;
        const d = target.dataset;
        if (d.gallery) { const p = store.find('project', d.gallery); if (p) openGallery(p.title, p.gallery, Number(d.index) || 0); }
        if (d.certificate) { const c = store.find('certification', d.certificate); if (c) openViewer(c.title, UI.certificateDetail(c)); }
        if (d.guideShot) { const g = store.find('guide', d.guideShot); if (g) openGallery(g.title, g.screenshots, Number(d.index)); }
        if (d.shot) { event.preventDefault(); openGallery(document.title.split(' | ')[0], $$('[data-shot]').map((a) => ({ src: a.dataset.shot, caption: a.dataset.caption })), $$('[data-shot]').indexOf(target)); }
    });

    // --- Start

    function openHash() {
        const target = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (!target) return;
        if (target.matches('details')) target.open = true;
        if (target.matches('.item, details')) target.scrollIntoView();
    }

    document.addEventListener('DOMContentLoaded', () => {
        const rebuild = [
            ['project', slideshow()],
            ['project', catalogue('projects', 'project', usedFilters, (p, c) => (p.filters || []).includes(c))],
            ['certification', catalogue('certificates', 'certification', (rows) => [...new Set(rows.map((r) => r.category))].map((c) => [c, c]), (r, c) => r.category === c)]
        ];
        document.addEventListener('portfolio:content', ({ detail: { changed } }) => {
            drawLists(changed);
            if (changed.includes('seo')) applySeo();
            rebuild.forEach(([kind, build]) => { if (build && (changed.includes(kind) || (kind === 'project' && changed.includes('setting')))) build(); });
            openHash();
        });
        openHash();
        window.addEventListener('hashchange', openHash);
        store.refresh();
    });

    // Kept for any page or bookmark that calls the original gallery function.
    window.openGallery = (title, files) => openGallery(title, files.map((f) => ({ src: `assets/images/${f}`, caption: title })));
})();
