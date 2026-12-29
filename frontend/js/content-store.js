/**
 * One place to read portfolio content. Pages start from the data files that ship with the
 * site, then switch to what the CMS has published if the API answers. If it does not,
 * nothing on the page changes.
 */
(function (global) {
    'use strict';

    const KEY = 'portfolio-content-v1';
    const FRESH_MS = 5 * 60 * 1000;
    const records = global.PORTFOLIO_EXPERIENCE_DATA || {};
    const byOrder = (a, b) => a.displayOrder - b.displayOrder;

    const baseline = {
        ...global.PORTFOLIO_CATALOG,
        experience: [...(records.PROFESSIONAL_EXPERIENCE || [])].sort(byOrder).map(({ id, ...r }) => ({ slug: id, title: `${r.role}, ${r.organization}`, ...r })),
        education: (records.EDUCATION_RECORDS || []).map(({ id, ...r }) => ({ slug: id, title: r.institution, ...r }))
    };
    let current = baseline;

    const valid = (d) => d && typeof d === 'object' && Array.isArray(d.project) && Array.isArray(d.experience);

    /** Compare what a visitor would see, ignoring empty fields and key order. */
    function fingerprint(rows) {
        const tidy = (v) => {
            if (Array.isArray(v)) return v.map(tidy);
            if (v && typeof v === 'object') {
                return Object.keys(v).filter((k) => k !== 'position' && v[k] !== null && v[k] !== '' && v[k] !== false
                    && !(Array.isArray(v[k]) && !v[k].length)).sort().map((k) => [k, tidy(v[k])]);
            }
            return v;
        };
        return JSON.stringify(tidy(rows || []));
    }

    function adopt(data) {
        const changed = Object.keys(data).filter((kind) => Array.isArray(data[kind]) && fingerprint(data[kind]) !== fingerprint(current[kind]));
        if (!changed.length) return;
        current = { ...current, ...Object.fromEntries(changed.map((k) => [k, data[k]])) };
        document.dispatchEvent(new CustomEvent('portfolio:content', { detail: { changed } }));
    }

    async function refresh() {
        const api = (global.PORTFOLIO_CONFIG || {}).API_BASE_URL;
        if (!api) return;
        try {
            const cached = JSON.parse(sessionStorage.getItem(KEY) || 'null');
            if (cached && valid(cached.data)) {
                adopt(cached.data);
                if (Date.now() - cached.at < FRESH_MS) return;
            }
        } catch (e) { /* no usable cache */ }
        try {
            const response = await fetch(`${api}/content`);
            if (!response.ok) return;
            const data = await response.json();
            if (!valid(data)) return;
            adopt(data);
            try { sessionStorage.setItem(KEY, JSON.stringify({ at: Date.now(), data })); } catch (e) { /* storage full or blocked */ }
        } catch (e) { /* offline or the API is asleep: keep the shipped content */ }
    }

    global.PortfolioContent = {
        get: (kind) => current[kind] || [],
        find: (kind, slug) => (current[kind] || []).find((r) => r.slug === slug),
        setting: (slug) => (current.setting || []).find((r) => r.slug === slug) || {},
        refresh
    };
})(window);
