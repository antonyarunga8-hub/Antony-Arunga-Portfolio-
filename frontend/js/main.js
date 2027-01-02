/** Behaviour shared by every public page: navigation, theme, statistics, contact and tracking. */
(function () {
    'use strict';

    const config = window.PORTFOLIO_CONFIG;
    const API = config.API_BASE_URL;
    const $ = (selector, root = document) => root.querySelector(selector);
    const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

    // --- Where a visitor came from (utm_source first, then the referring site)

    function source() {
        try {
            const tagged = new URLSearchParams(location.search).get('utm_source');
            if (tagged) sessionStorage.setItem('source', tagged.slice(0, 120));
            return sessionStorage.getItem('source') || '';
        } catch (e) { return ''; }
    }

    function trackPageVisit() {
        const page = location.pathname.split('/').pop().replace('.html', '') || 'index';
        // Only the origin of the referring site is sent, never its full address.
        let referrer = 'direct';
        try { if (document.referrer) referrer = new URL(document.referrer).origin; } catch (e) { /* keep direct */ }
        fetch(`${API}/analytics/track`, {
            method: 'POST', headers: { 'Content-Type': 'application/json' }, keepalive: true,
            body: JSON.stringify({ page, referrer, source: source() })
        }).catch(() => {});
    }

    // --- Navigation

    function initNavigation() {
        const toggle = $('#nav-toggle');
        const menu = $('#site-menu');
        if (!toggle || !menu) return;
        const groups = [...menu.querySelectorAll('.top button')];
        const setGroup = (button, open) => {
            button.setAttribute('aria-expanded', String(open));
            document.getElementById(button.getAttribute('aria-controls')).classList.toggle('open', open);
        };
        const closeGroups = (except) => groups.forEach((b) => { if (b !== except) setGroup(b, false); });
        const setMenu = (open) => {
            toggle.setAttribute('aria-expanded', String(open));
            toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
            toggle.firstElementChild.className = `fas ${open ? 'fa-xmark' : 'fa-bars'}`;
            menu.classList.toggle('open', open);
            if (!open) closeGroups();
        };
        toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
        groups.forEach((button) => button.addEventListener('click', () => {
            closeGroups(button);
            setGroup(button, button.getAttribute('aria-expanded') !== 'true');
        }));
        menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
        document.addEventListener('click', (e) => { if (!e.target.closest('.site-nav')) setMenu(false); });
        document.addEventListener('keydown', (e) => {
            if (e.key !== 'Escape') return;
            const open = groups.find((b) => b.getAttribute('aria-expanded') === 'true');
            if (open) { closeGroups(); open.focus(); } else if (menu.classList.contains('open')) { setMenu(false); toggle.focus(); }
        });
        $('.site-nav').addEventListener('focusout', (e) => {
            if (e.relatedTarget && !e.relatedTarget.closest('.site-nav')) setMenu(false);
        });
        window.matchMedia('(min-width: 980px)').addEventListener('change', () => setMenu(false));
    }

    function initTheme() {
        const toggle = $('#theme-toggle');
        const icon = $('#theme-icon');
        if (!toggle || !icon) return;
        const paint = () => {
            const dark = document.documentElement.classList.contains('dark-mode');
            document.body.classList.toggle('dark-mode', dark);
            icon.className = `fas ${dark ? 'fa-sun' : 'fa-moon'}`;
            toggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
            return dark;
        };
        paint();
        toggle.addEventListener('click', () => {
            document.documentElement.classList.toggle('dark-mode');
            const dark = paint();
            try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) { /* storage blocked */ }
        });
    }

    // --- Verified GitHub commit total. The number in the page is the last verified count.

    async function initCommitCount() {
        const el = $('#github-commits');
        if (!el) return;
        try {
            const response = await fetch(`${API}/stats/github`);
            const stats = await response.json();
            if (response.ok && Number.isInteger(stats.commits) && stats.commits > 0) {
                el.textContent = stats.commits.toLocaleString('en');
                const checked = new Date(stats.verified_at);
                if (!Number.isNaN(checked.getTime())) el.title = `Across ${stats.repositories} public repositories, checked ${checked.toLocaleDateString('en-GB', { dateStyle: 'long' })}`;
            }
        } catch (e) { /* keep the last verified count */ }
    }

    // --- Contact form

    const RULES = {
        name: (v) => (v.length < 2 ? 'Enter your name.' : ''),
        email: (v) => (/^[^@\s<>"',;]+@[^@\s<>"',;]+\.[^@\s<>"',;.]{2,}$/.test(v) ? '' : 'Enter an email address like name@example.com.'),
        message: (v) => (v.length < 5 ? 'Write a message of at least 5 characters.' : '')
    };

    function initContactForm() {
        const form = $('#contact-form');
        if (!form) return;
        const output = $('#form-message');
        const button = $('button[type="submit"]', form);
        const label = button.innerHTML;

        const validate = (id) => {
            const input = document.getElementById(id);
            const message = RULES[id](input.value.trim());
            input.setAttribute('aria-invalid', String(Boolean(message)));
            document.getElementById(`${id}-error`).textContent = message;
            return !message;
        };
        Object.keys(RULES).forEach((id) => {
            const input = document.getElementById(id);
            input.addEventListener('blur', () => { if (input.value) validate(id); });
            input.addEventListener('input', () => { if (input.getAttribute('aria-invalid') === 'true') validate(id); });
        });
        const count = () => { $('#message-count').textContent = `${$('#message').value.length} / 4000`; };
        $('#message').addEventListener('input', count);
        const wanted = new URLSearchParams(location.search).get('topic');
        if ([...$('#category').options].some((o) => o.value === wanted)) $('#category').value = wanted;

        const notice = (kind, icon, title, text) => {
            const chat = `https://wa.me/${config.WHATSAPP_PHONE}?text=${encodeURIComponent('Hello Antony, I am contacting you from your portfolio.')}`;
            output.innerHTML = `<div class="notice ${kind}"><i class="fas ${icon}" aria-hidden="true"></i><div><strong>${esc(title)}</strong><p>${esc(text)}</p>
<p class="small">Prefer another way? <a href="${chat}" target="_blank" rel="noopener noreferrer">WhatsApp</a> or <a href="mailto:${esc(config.EMAIL)}">${esc(config.EMAIL)}</a></p></div></div>`;
        };

        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            const failed = Object.keys(RULES).filter((id) => !validate(id));
            if (failed.length) { document.getElementById(failed[0]).focus(); return; }
            button.disabled = true;
            button.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i>Sending…';
            output.innerHTML = '';
            const slow = setTimeout(() => notice('', 'fa-clock', 'Still sending', 'The server is waking up. This can take up to a minute.'), 6000);
            const abort = new AbortController();
            const limit = setTimeout(() => abort.abort(), 90000);
            try {
                const response = await fetch(`${API}/contact`, {
                    method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: abort.signal,
                    body: JSON.stringify({
                        name: $('#name').value, email: $('#email').value, message: $('#message').value,
                        category: $('#category').value, website: $('#website').value, source: source()
                    })
                });
                const result = await response.json().catch(() => ({}));
                const ref = result.submission_id ? ` Your reference is #${result.submission_id}.` : '';
                if (response.ok) {
                    const mailed = result.delivery_status === 'ACCEPTED' || result.delivery_status === 'DELIVERED';
                    notice(result.delivery_status === 'FAILED' ? 'warn' : 'good', mailed ? 'fa-circle-check' : 'fa-inbox', mailed ? 'Message sent' : 'Message saved', `${result.message || ''}${ref}`);
                    form.reset();
                    count();
                } else if (response.status === 409) {
                    notice('', 'fa-inbox', 'Already received', `This message was recorded a moment ago.${ref}`);
                } else {
                    notice('bad', 'fa-triangle-exclamation', 'Message not sent', result.error || 'The server could not save your message. Your text is still in the form, so you can try again.');
                }
            } catch (e) {
                notice('bad', 'fa-triangle-exclamation', 'Message not sent', 'The server could not be reached. Your text is still in the form, so you can try again.');
            } finally {
                clearTimeout(slow);
                clearTimeout(limit);
                button.disabled = false;
                button.innerHTML = label;
            }
        });
    }

    // --- Resume visibility and floating actions

    function applyResumeGate() {
        document.querySelectorAll('.resume-gated, [data-resume-gate="true"]').forEach((el) => {
            el.classList.toggle('hidden', config.SHOW_RESUME_SECTION !== true);
        });
    }

    /** Moves to the main content without a reload, whichever form of the address was opened. */
    function initSkipLink() {
        const main = document.getElementById('main');
        document.querySelector('.skip-link')?.addEventListener('click', (event) => {
            if (!main) return;
            event.preventDefault();
            main.focus({ preventScroll: true });
            main.scrollIntoView();
        });
    }

    function initFloatingActions() {
        const chat = document.createElement('a');
        chat.id = 'floating-whatsapp-btn';
        chat.className = 'float';
        chat.href = `https://wa.me/${config.WHATSAPP_PHONE}?text=${encodeURIComponent('Hello Antony, I visited your portfolio and would like to connect.')}`;
        chat.target = '_blank';
        chat.rel = 'noopener noreferrer';
        chat.setAttribute('aria-label', 'Chat on WhatsApp (opens in a new tab)');
        chat.innerHTML = '<i class="fab fa-whatsapp" aria-hidden="true"></i>';

        const up = document.createElement('button');
        up.type = 'button';
        up.className = 'float back-to-top';
        up.setAttribute('aria-label', 'Back to top');
        up.innerHTML = '<i class="fas fa-arrow-up" aria-hidden="true"></i>';
        up.addEventListener('click', () => window.scrollTo({ top: 0 }));
        const quick = document.createElement('aside');
        quick.setAttribute('aria-label', 'Quick actions');
        quick.append(chat, up);
        document.body.append(quick);
        const update = () => up.classList.toggle('show', window.scrollY > 500);
        window.addEventListener('scroll', update, { passive: true });
        update();
    }

    /** walkthrough.html sets <base>, so in-page links there need the current address. */
    function initInPageLinks() {
        document.addEventListener('click', (event) => {
            const link = event.target.closest('a[href^="#"]');
            const target = link && link.hash.length > 1 && document.getElementById(decodeURIComponent(link.hash.slice(1)));
            if (!target) return;
            event.preventDefault();
            history.replaceState(null, '', location.pathname + location.search + link.hash);
            target.scrollIntoView();
            if (!target.matches('a, button, input')) target.setAttribute('tabindex', '-1');
            target.focus({ preventScroll: true });
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        initNavigation();
        initTheme();
        applyResumeGate();
        initInPageLinks();
        initContactForm();
        initSkipLink();
        initFloatingActions();
        initCommitCount();
        trackPageVisit();
    });
})();
