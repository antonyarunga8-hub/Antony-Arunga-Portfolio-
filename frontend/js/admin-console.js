/** Admin console: CMS, leads, content plan, analytics and security, over the /api/admin API. */
(function () {
    'use strict';

    const API = window.PORTFOLIO_CONFIG.API_BASE_URL;
    const TOKEN = 'arunga_admin_token';
    const $ = (s, root = document) => root.querySelector(s);
    const $$ = (s, root = document) => [...root.querySelectorAll(s)];
    const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const view = $('#view'), dialog = $('#dialog');
    localStorage.removeItem(TOKEN); // Older versions kept the session here.

    // --- Plumbing ---

    let toastTimer;
    function toast(text) {
        $('#toast').textContent = text;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { $('#toast').textContent = ''; }, 5000);
    }

    async function api(path, options = {}) {
        const { body, ...rest } = options;
        let response;
        try {
            response = await fetch(`${API}/admin/${path}`, {
                ...rest, headers: { Authorization: `Bearer ${sessionStorage.getItem(TOKEN) || ''}`, ...(body ? { 'Content-Type': 'application/json' } : {}) },
                body: body ? JSON.stringify(body) : undefined
            });
        } catch (e) { throw new Error('The server could not be reached. It may be waking up; try again in a minute.'); }
        const data = await response.json().catch(() => ({}));
        if (response.status === 401 && path !== 'login') { signedOut('Your session has ended. Sign in again.'); throw new Error('Signed out'); }
        if (!response.ok) throw new Error(data.error || `The server answered with ${response.status}`);
        return data;
    }
    const guard = (fn) => async (...args) => { try { return await fn(...args); } catch (e) { toast(e.message); return undefined; } };

    const when = (value, time = true) => {
        if (!value) return '';
        const date = new Date(/Z|[+-]\d\d:\d\d$/.test(value) || value.length === 10 ? value : `${value}Z`);
        return date.toLocaleString([], time ? { dateStyle: 'medium', timeStyle: 'short' } : { dateStyle: 'medium' });
    };
    const words = (s) => { const t = String(s).replace(/[_-]/g, ' ').toLowerCase(); return t[0].toUpperCase() + t.slice(1); };
    const options = (list, selected, any) => `${any ? `<option value="">${any}</option>` : ''}${list.map((o) => { const [v, l] = Array.isArray(o) ? o : [o, words(o)]; return `<option value="${esc(v)}"${v === selected ? ' selected' : ''}>${esc(l)}</option>`; }).join('')}`;
    const table = (heads, rows, empty) => (rows.length
        ? `<div class="card table" tabindex="0" role="region" aria-label="Results"><table><thead><tr>${heads.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`
        : `<div class="card empty"><p>${empty}</p></div>`);
    const pager = (p) => (p.pages > 1 ? `<div class="pager"><button type="button" class="mini" data-page="${p.page - 1}"${p.page <= 1 ? ' disabled' : ''}>Previous</button><span>Page ${p.page} of ${p.pages}</span><button type="button" class="mini" data-page="${p.page + 1}"${p.page >= p.pages ? ' disabled' : ''}>Next</button></div>` : '');
    const ranks = (rows) => {
        const max = Math.max(...rows.map((r) => r.count), 1);
        return rows.length ? `<ul class="ranks">${rows.map((r) => `<li><span title="${esc(r.name)}">${esc(r.name)}</span><b>${r.count}</b><i style="width:${Math.max(1, 100 * r.count / max)}%"></i></li>`).join('')}</ul>` : '<p>Nothing recorded yet.</p>';
    };
    const asRanks = (object) => Object.entries(object).map(([name, count]) => ({ name: words(name), count })).sort((a, b) => b.count - a.count);
    const severity = (s) => `<span class="sev sev-${esc(s)}"><i class="fas ${s === 'info' || s === 'low' ? 'fa-circle-info' : 'fa-triangle-exclamation'}" aria-hidden="true"></i> ${words(s)}</span>`;
    const query = (state) => new URLSearchParams(Object.entries(state).filter(([, v]) => v !== '' && v != null)).toString();

    function openSheet(html) {
        dialog.innerHTML = html;
        if (!dialog.open) dialog.showModal();
        dialog.scrollTop = 0;
    }
    const sheetHead = (title) => `<header><h2>${esc(title)}</h2><button type="button" class="mini" data-close aria-label="Close"><i class="fas fa-xmark" aria-hidden="true"></i></button></header>`;
    dialog.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) dialog.close(); });

    /** Bind the filter bar: any change reruns the tab from page one. */
    function filters(state, rerun) {
        $$('[data-filter]', view).forEach((el) => {
            const change = () => { state[el.dataset.filter] = el.value; state.page = 1; rerun(); };
            if (el.type === 'search') { let wait; el.oninput = () => { clearTimeout(wait); wait = setTimeout(change, 350); }; } else el.onchange = change;
        });
        $$('[data-page]', view).forEach((b) => { b.onclick = () => { state.page = +b.dataset.page; rerun(); }; });
    }
    /** Redraw while keeping the caret in the search box. */
    function draw(html) {
        const active = document.activeElement?.dataset?.filter;
        const caret = document.activeElement?.selectionStart;
        view.innerHTML = html;
        if (!active) return;
        const el = $(`[data-filter="${active}"]`, view);
        if (el) { el.focus(); if (el.type === 'search') el.setSelectionRange(caret, caret); }
    }
    const search = (state, label) => `<input class="input" type="search" data-filter="search" aria-label="${label}" placeholder="${label}" value="${esc(state.search)}">`;
    const dates = (state) => `<label>From <input class="input" type="date" data-filter="date_from" value="${esc(state.date_from)}"></label><label>To <input class="input" type="date" data-filter="date_to" value="${esc(state.date_to)}"></label>`;

    // --- Overview ---

    async function overview() {
        const [crm, security, traffic, activity] = await Promise.all([api('crm/summary'), api('security/summary?days=7'), api('analytics?days=7'), api('activity?per_page=8')]);
        const figure = (value, label) => `<div class="card"><strong>${value}</strong>${label}</div>`;
        const failing = security.checks.filter((c) => !c.ok);
        draw(`<div class="bar"><h1>Overview</h1><a class="btn btn-small" href="index.html" target="_blank" rel="noopener">View site</a></div>
<div class="figures">${figure(crm.stages.new, 'New leads')}${figure(crm.follow_ups.length, 'Follow-ups due within 7 days')}${figure(traffic.total, 'Page views, last 7 days')}${figure(security.open, 'Security events to review')}</div>
<div class="panels"><section class="card"><h2>Follow-ups</h2>${followUps(crm.follow_ups)}</section>
<section class="card"><h2>System health</h2>${health(failing.length ? failing : security.checks)}</section>
<section class="card"><h2>Recent changes</h2>${changes(activity.activity)}</section></div>`);
        bindLeads();
    }
    const followUps = (rows) => (rows.length ? `<ul class="log">${rows.map((f) => `<li><button type="button" class="row-link" data-lead="${f.lead_id}">${esc(f.lead_name)}</button><time>${when(f.due_at)}${f.overdue ? ' (overdue)' : ''}</time>${esc(f.body)}</li>`).join('')}</ul>` : '<p>Nothing due in the next 7 days.</p>');
    const health = (checks) => `<ul class="log">${checks.map((c) => `<li><span class="status ${c.ok ? 'good' : 'warn'}">${esc(c.name)}: ${c.ok ? 'OK' : 'needs attention'}</span>${c.ok && !['Database'].includes(c.name) ? '' : `<time>${esc(c.detail)}</time>`}</li>`).join('')}</ul>`;
    const changes = (rows) => (rows.length ? `<ul class="log">${rows.map((a) => `<li>${esc(a.action)} ${esc(a.entity)}<time>${when(a.created_at)}${a.summary ? ` · ${esc(a.summary)}` : ''}</time></li>`).join('')}</ul>` : '<p>No changes recorded yet.</p>');

    // --- Content ---

    let schema;
    const cms = { kind: 'project', status: '', search: '' };
    async function contentTab() {
        schema = schema || await api('content/schema');
        const rows = await api(`content?${query(cms)}`);
        const movable = !cms.status && !cms.search;
        const flags = cms.kind === 'project' || cms.kind === 'certification';
        draw(`<div class="bar"><h1>Content</h1><select class="input" data-filter="kind" aria-label="Content type">${options(Object.entries(schema).map(([k, s]) => [k, s.label]), cms.kind)}</select>
<select class="input" data-filter="status" aria-label="Status">${options(['published', 'draft'], cms.status, 'Any status')}</select>${search(cms, 'Search titles')}<button type="button" class="btn btn-primary btn-small" id="new-item">New item</button></div>
${table(['Order', 'Title', 'Status', flags ? 'Promotion' : '', 'Updated', 'Actions'], rows.map((r, i) => `<tr data-id="${r.id}"><td class="tight">${movable ? `<button type="button" class="mini" data-move="-1" aria-label="Move ${esc(r.title)} up"${i ? '' : ' disabled'}><i class="fas fa-arrow-up" aria-hidden="true"></i></button> <button type="button" class="mini" data-move="1" aria-label="Move ${esc(r.title)} down"${i < rows.length - 1 ? '' : ' disabled'}><i class="fas fa-arrow-down" aria-hidden="true"></i></button>` : i + 1}</td>
<td><button type="button" class="row-link" data-edit>${esc(r.title)}</button><div class="hint">${esc(r.slug)}</div></td><td class="tight"><span class="status ${r.status === 'published' ? 'good' : ''}">${words(r.status)}</span></td>
<td class="tight">${flags ? `<button type="button" class="mini" data-flag="featured" aria-pressed="${r.featured}">Featured</button> ${cms.kind === 'project' ? `<button type="button" class="mini" data-flag="pinned" aria-pressed="${r.pinned}">Pinned</button>` : ''}` : ''}</td>
<td class="tight">${when(r.updated_at, false)}</td><td><div class="row-actions"><button type="button" class="mini" data-publish>${r.status === 'published' ? 'Unpublish' : 'Publish'}</button>${r.status === 'draft' ? '<button type="button" class="mini" data-delete>Delete</button>' : ''}</div></td></tr>`), 'No items match.')}
${cms.kind === 'project' ? '<p class="small" style="margin-top:.8rem">Pinned projects always lead the homepage slideshow. Featured projects fill the remaining slides and are shuffled daily; change that under Site settings.</p>' : ''}`);
        filters(cms, contentTab);
        $('#new-item').onclick = () => editor({ kind: cms.kind, data: {}, status: 'draft' });
        $$('tr[data-id]', view).forEach((tr, i) => {
            const row = rows[i];
            const patch = guard(async (change, message) => { await api(`content/${row.id}`, { method: 'PATCH', body: change }); toast(message); await contentTab(); });
            $('[data-edit]', tr).onclick = () => editor(row);
            $('[data-publish]', tr).onclick = () => patch({ status: row.status === 'published' ? 'draft' : 'published' }, row.status === 'published' ? 'Hidden from the site' : 'Published');
            $$('[data-flag]', tr).forEach((b) => { b.onclick = () => patch({ [b.dataset.flag]: !row[b.dataset.flag] }, 'Saved'); });
            $$('[data-move]', tr).forEach((b) => { b.onclick = guard(async () => {
                const ids = rows.map((r) => r.id);
                const to = i + +b.dataset.move;
                [ids[i], ids[to]] = [ids[to], ids[i]];
                await api('content/reorder', { method: 'POST', body: { kind: cms.kind, ids } });
                await contentTab();
            }); });
            const del = $('[data-delete]', tr);
            if (del) del.onclick = guard(async () => {
                if (!window.confirm(`Delete "${row.title}"? This cannot be undone.`)) return;
                await api(`content/${row.id}`, { method: 'DELETE' });
                toast('Deleted');
                await contentTab();
            });
        });
    }

    // Structured lists are edited as one entry per line, with a bar between the two parts.
    const PAIRS = { links: ['label', 'url'], images: ['src', 'caption'], steps: ['title', 'text'] };
    const PAIR_HINT = { links: 'One per line: Label | https://address', images: 'One per line: image path | caption', steps: 'One per line: Title | explanation' };
    const label = (name) => words(name.replace(/([A-Z])/g, ' $1'));
    function editor(item) {
        const spec = schema[item.kind];
        const field = ([name, type]) => {
            const value = item.data[name];
            const id = `f-${name}`, required = spec.required.includes(name);
            const text = `<label for="${id}">${label(name)}${required ? ' (required)' : ''}</label>`;
            if (type === 'bool') return `<div class="checks full"><label><input type="checkbox" id="${id}"${value ? ' checked' : ''}>${label(name)}</label></div>`;
            if (spec.choices[name]) return `<div class="field">${text}<select class="input" id="${id}">${options(spec.choices[name].map((c) => [c, c]), value, 'Not set')}</select></div>`;
            if (type === 'long') return `<div class="field full">${text}<textarea class="input" id="${id}">${esc(value)}</textarea></div>`;
            if (type === 'list') return `<div class="field full">${text}<textarea class="input" id="${id}">${esc((value || []).join('\n'))}</textarea><span class="hint">One per line</span></div>`;
            if (PAIRS[type]) return `<div class="field full">${text}<textarea class="input" id="${id}">${esc((value || []).map((v) => PAIRS[type].map((k) => v[k]).join(' | ')).join('\n'))}</textarea><span class="hint">${PAIR_HINT[type]}</span></div>`;
            return `<div class="field">${text}<input class="input" id="${id}" value="${esc(value)}"${type === 'int' || type === 'number' ? ' type="number" step="any"' : ''}></div>`;
        };
        openSheet(`<form>${sheetHead(item.id ? `Edit ${item.title}` : `New item: ${spec.label}`)}
<div class="fields"><div class="field"><label for="f_title">Title (required)</label><input class="input" id="f_title" maxlength="200" required value="${esc(item.title)}"></div>
<div class="field"><label for="f_slug">Address name</label><input class="input" id="f_slug" value="${esc(item.slug)}" placeholder="Made from the title"></div>${Object.entries(spec.fields).map(field).join('')}</div>
<div class="checks"><label><input type="checkbox" id="f_featured"${item.featured ? ' checked' : ''}>Featured</label><label><input type="checkbox" id="f_pinned"${item.pinned ? ' checked' : ''}>Pinned</label></div>
<p class="field-error" role="alert"></p>
<div class="actions"><button class="btn btn-primary" type="submit" value="published">Save and publish</button><button class="btn" type="submit" value="draft">Save as draft</button>${item.id && item.customised ? '<button class="btn" type="button" id="reset-item">Restore original</button>' : ''}</div></form>`);
        $('form', dialog).onsubmit = async (e) => {
            e.preventDefault();
            const data = {};
            Object.entries(spec.fields).forEach(([name, type]) => {
                const el = $(`#f-${name}`);
                const lines = () => el.value.split('\n').map((l) => l.trim()).filter(Boolean);
                if (type === 'bool') data[name] = el.checked;
                else if (type === 'list') data[name] = lines();
                else if (PAIRS[type]) data[name] = lines().map((l) => { const at = l.indexOf('|'); const [a, b] = PAIRS[type]; return at < 0 ? { [a]: l, [b]: '' } : { [a]: l.slice(0, at).trim(), [b]: l.slice(at + 1).trim() }; });
                else if (type === 'int' || type === 'number') { if (el.value !== '') data[name] = Number(el.value); } else data[name] = el.value;
            });
            const body = { title: $('#f_title').value, featured: $('#f_featured').checked, pinned: $('#f_pinned').checked, status: e.submitter?.value || item.status, data };
            if ($('#f_slug').value.trim()) body.slug = $('#f_slug').value.trim();
            try {
                await api(item.id ? `content/${item.id}` : 'content', { method: item.id ? 'PATCH' : 'POST', body: item.id ? body : { kind: item.kind, ...body } });
                dialog.close();
                toast(body.status === 'published' ? 'Published. Visitors see it within a few minutes.' : 'Saved as a draft');
                await contentTab();
            } catch (error) { $('.field-error', dialog).textContent = error.message; }
        };
        const reset = $('#reset-item');
        if (reset) reset.onclick = guard(async () => {
            if (!window.confirm('Discard your edits and restore the version that ships with the site?')) return;
            await api(`content/${item.id}/reset`, { method: 'POST' });
            dialog.close();
            toast('Original restored');
            await contentTab();
        });
    }

    // --- Leads ---

    const crmState = { stage: '', category: '', due: '', search: '', date_from: '', date_to: '', page: 1 };
    let labels = {}, categories = [];
    async function leads() {
        const [summary, list] = await Promise.all([api('crm/summary'), api(`leads?${query(crmState)}`)]);
        labels = list.stages;
        categories = list.categories;
        draw(`<div class="bar"><h1>Leads</h1><button type="button" class="btn btn-primary btn-small" id="new-lead">Add lead</button></div>
<div class="board" role="group" aria-label="Filter by stage">${Object.entries(summary.stages).map(([s, n]) => `<button type="button" data-stage="${s}" aria-pressed="${crmState.stage === s}"><strong>${n}</strong>${esc(labels[s])}</button>`).join('')}</div>
<div class="bar">${search(crmState, 'Search name, email or company')}<select class="input" data-filter="category" aria-label="Category">${options(categories, crmState.category, 'Any category')}</select>
<select class="input" data-filter="due" aria-label="Follow-up">${options([['1', 'Follow-up due']], crmState.due, 'Any follow-up')}</select>${dates(crmState)}</div>
${table(['Name', 'Category', 'Stage', 'Enquiries', 'Follow-up', 'Last activity'], list.leads.map((l) => `<tr><td><button type="button" class="row-link" data-lead="${l.id}">${esc(l.name)}</button><div class="hint">${esc(l.email)}${l.company ? ` · ${esc(l.company)}` : ''}</div></td><td>${words(l.category)}</td><td>${esc(labels[l.stage])}</td><td>${l.enquiries}</td><td>${when(l.follow_up_at)}</td><td>${when(l.updated_at)}</td></tr>`), 'No leads match. Every contact form message creates one automatically.')}${pager(list.pagination)}
<div class="panels" style="margin-top:1rem"><section class="card"><h2>Where leads come from</h2>${ranks(asRanks(summary.sources))}</section><section class="card"><h2>What they ask about</h2>${ranks(asRanks(summary.categories))}</section>
<section class="card"><h2>Pipeline</h2><p>${summary.total} leads in total, ${summary.new_30_days} in the last 30 days.</p><p>${summary.conversion_rate === null ? 'No conversion rate yet.' : `${summary.conversion_rate}% converted.`}</p></section></div>`);
        filters(crmState, leads);
        $$('[data-stage]', view).forEach((b) => { b.onclick = guard(async () => { crmState.stage = crmState.stage === b.dataset.stage ? '' : b.dataset.stage; crmState.page = 1; await leads(); }); });
        $('#new-lead').onclick = newLead;
        bindLeads();
    }
    const bindLeads = () => $$('[data-lead]', view).forEach((b) => { b.onclick = guard(() => leadSheet(b.dataset.lead)); });
    dialog.addEventListener('close', () => { if (dialog.dataset.changed) { delete dialog.dataset.changed; show(); } });

    function newLead() {
        openSheet(`<form>${sheetHead('Add lead')}<div class="fields">${[['name', 'Name'], ['email', 'Email'], ['company', 'Company'], ['phone', 'Phone'], ['source', 'Source']].map(([n, l]) => `<div class="field"><label for="l-${n}">${l}</label><input class="input" id="l-${n}"${n === 'name' || n === 'email' ? ' required' : ''}></div>`).join('')}
<div class="field"><label for="l-category">Category</label><select class="input" id="l-category">${options(categories, 'general')}</select></div></div><p class="field-error" role="alert"></p><button class="btn btn-primary" type="submit">Add lead</button></form>`);
        $('form', dialog).onsubmit = async (e) => {
            e.preventDefault();
            const body = Object.fromEntries(['name', 'email', 'company', 'phone', 'source', 'category'].map((n) => [n, $(`#l-${n}`).value]).filter(([, v]) => v));
            try { const lead = await api('leads', { method: 'POST', body }); dialog.dataset.changed = '1'; await leadSheet(lead.id); } catch (error) { $('.field-error', dialog).textContent = error.message; }
        };
    }

    async function leadSheet(id) {
        if (!categories.length) { const list = await api('leads?per_page=1'); labels = list.stages; categories = list.categories; }
        const l = await api(`leads/${id}`);
        const kinds = { note: 'Note', stage: 'Stage', follow_up: 'Follow-up', enquiry: 'Enquiry' };
        openSheet(`${sheetHead(l.name)}<p><a href="mailto:${esc(l.email)}">${esc(l.email)}</a>${l.source ? ` · from ${esc(l.source)}` : ''} · since ${when(l.created_at, false)}</p>
<div class="fields" style="margin-top:1rem"><div class="field"><label for="d-stage">Stage</label><select class="input" id="d-stage">${options(Object.entries(labels), l.stage)}</select></div><div class="field"><label for="d-category">Category</label><select class="input" id="d-category">${options(categories, l.category)}</select></div>
<div class="field"><label for="d-company">Company</label><input class="input" id="d-company" value="${esc(l.company)}"></div><div class="field"><label for="d-phone">Phone</label><input class="input" id="d-phone" value="${esc(l.phone)}"></div></div>
<div class="columns"><form class="card" id="note-form"><h3>Add a note</h3><textarea class="input" id="d-note" aria-label="Note" required></textarea><button class="btn btn-small" type="submit" style="margin-top:.6rem">Save note</button></form>
<form class="card" id="follow-form"><h3>Schedule a follow-up</h3><input class="input" type="datetime-local" id="d-due" aria-label="When" required><input class="input" id="d-what" aria-label="What to do" placeholder="What to do" style="margin-top:.5rem"><button class="btn btn-small" type="submit" style="margin-top:.6rem">Schedule</button></form>
<section class="card"><h3>Enquiries</h3>${l.enquiries.length ? `<ul class="log">${l.enquiries.map((c) => `<li><time>${when(c.created_at)} · email ${esc(c.delivery_status.toLowerCase())}</time>${esc(c.message)}</li>`).join('')}</ul>` : '<p>Added by hand; no enquiries yet.</p>'}</section>
<section class="card"><h3>History</h3>${l.activities.length ? `<ul class="log">${l.activities.map((a) => `<li><time>${kinds[a.kind] || esc(a.kind)} · ${when(a.created_at)}</time>${esc(a.body)}${a.kind === 'follow_up' ? `<div class="row-actions" style="margin-top:.3rem"><span>Due ${when(a.due_at)}</span><button type="button" class="mini" data-done="${a.id}">${a.done_at ? 'Reopen' : 'Mark done'}</button></div>` : ''}</li>`).join('')}</ul>` : '<p>No history yet.</p>'}</section>
<section class="card wide"><h3>Suggested reply</h3><p class="hint">Drafted from their message${l.suggested_projects.length ? ` and these matching projects: ${l.suggested_projects.map((p) => esc(p.title)).join(', ')}` : ''}. Nothing is sent until you send it.</p><textarea class="input" id="d-draft" aria-label="Suggested reply" style="min-height:190px;margin-top:.6rem">${esc(l.follow_up_draft)}</textarea>
<div class="actions" style="margin-top:.6rem"><button type="button" class="btn btn-small" id="copy-draft">Copy</button><button type="button" class="btn btn-small" id="mail-draft">Open in email</button></div></section></div>`);
        const save = guard(async (path, options_, message) => { await api(path, options_); dialog.dataset.changed = '1'; toast(message); await leadSheet(id); });
        ['stage', 'category', 'company', 'phone'].forEach((n) => { $(`#d-${n}`).onchange = (e) => save(`leads/${id}`, { method: 'PATCH', body: { [n]: e.target.value } }, 'Saved'); });
        $('#note-form').onsubmit = (e) => { e.preventDefault(); save(`leads/${id}/activities`, { method: 'POST', body: { kind: 'note', body: $('#d-note').value } }, 'Note saved'); };
        $('#follow-form').onsubmit = (e) => { e.preventDefault(); save(`leads/${id}/activities`, { method: 'POST', body: { kind: 'follow_up', body: $('#d-what').value, due_at: new Date($('#d-due').value).toISOString().slice(0, 19) } }, 'Follow-up scheduled'); };
        $$('[data-done]', dialog).forEach((b) => { b.onclick = () => save(`activities/${b.dataset.done}/done`, { method: 'POST' }, 'Updated'); });
        $('#copy-draft').onclick = guard(async () => { await navigator.clipboard.writeText($('#d-draft').value); toast('Copied'); });
        $('#mail-draft').onclick = () => { window.location.href = `mailto:${encodeURIComponent(l.email)}?subject=${encodeURIComponent('Your message to Antony Arunga')}&body=${encodeURIComponent($('#d-draft').value)}`; };
    }

    // --- Content plan ---

    async function plan() {
        const { items, channels, statuses } = await api('plan');
        draw(`<div class="bar"><h1>Content plan</h1><button type="button" class="btn btn-small" id="new-post">New post</button></div>
<form class="card bar" id="generate"><label>Weeks <input class="input" type="number" id="g-weeks" min="1" max="12" value="4" style="min-width:80px;width:80px"></label><label>Posts a week <input class="input" type="number" id="g-per" min="1" max="7" value="2" style="min-width:80px;width:80px"></label><label>Start <input class="input" type="date" id="g-start"></label><button class="btn btn-primary btn-small" type="submit">Draft posts from my projects</button><span class="hint">Drafts only. Nothing is posted for you.</span></form>
${table(['Date', 'Post', 'Channel', 'Status', 'Actions'], items.map((p) => `<tr data-id="${p.id}"><td class="tight">${when(p.scheduled_for, false)}</td><td><button type="button" class="row-link" data-open>${esc(p.title)}</button><div class="hint">${esc(p.theme)}</div></td><td>${esc(p.channel)}</td><td><select class="input" aria-label="Status of ${esc(p.title)}">${options(statuses, p.status)}</select></td><td><button type="button" class="mini" data-delete>Delete</button></td></tr>`), 'No posts planned yet. Generate drafts above, then edit them in your own words.')}`);
        const edit = (p = {}) => {
            openSheet(`<form>${sheetHead(p.id ? 'Edit post' : 'New post')}<div class="fields"><div class="field full"><label for="p-title">Title</label><input class="input" id="p-title" maxlength="200" required value="${esc(p.title)}"></div><div class="field"><label for="p-date">Date</label><input class="input" type="date" id="p-date" required value="${esc(p.scheduled_for)}"></div><div class="field"><label for="p-channel">Channel</label><select class="input" id="p-channel">${options(channels.map((c) => [c, c]), p.channel)}</select></div><div class="field full"><label for="p-body">Post</label><textarea class="input" id="p-body" style="min-height:220px">${esc(p.body)}</textarea></div></div><p class="field-error" role="alert"></p><button class="btn btn-primary" type="submit">Save</button></form>`);
            $('form', dialog).onsubmit = async (e) => {
                e.preventDefault();
                const body = { title: $('#p-title').value, scheduled_for: $('#p-date').value, channel: $('#p-channel').value, body: $('#p-body').value };
                try { await api(p.id ? `plan/${p.id}` : 'plan', { method: p.id ? 'PATCH' : 'POST', body }); dialog.close(); toast('Saved'); await plan(); } catch (error) { $('.field-error', dialog).textContent = error.message; }
            };
        };
        $('#new-post').onclick = () => edit();
        $('#generate').onsubmit = guard(async (e) => {
            e.preventDefault();
            const { items: made } = await api('plan/generate', { method: 'POST', body: { weeks: +$('#g-weeks').value, per_week: +$('#g-per').value, start: $('#g-start').value || undefined } });
            toast(`${made.length} drafts added`);
            await plan();
        });
        $$('tr[data-id]', view).forEach((tr, i) => {
            $('[data-open]', tr).onclick = () => edit(items[i]);
            $('select', tr).onchange = guard(async (e) => { await api(`plan/${items[i].id}`, { method: 'PATCH', body: { status: e.target.value } }); toast('Saved'); });
            $('[data-delete]', tr).onclick = guard(async () => { if (!window.confirm(`Delete "${items[i].title}"?`)) return; await api(`plan/${items[i].id}`, { method: 'DELETE' }); await plan(); });
        });
    }

    // --- Analytics ---

    const traffic = { days: '30' };
    async function analytics() {
        const a = await api(`analytics?days=${traffic.days}`);
        const max = Math.max(...a.days.map((d) => d.count), 1);
        const text = (d) => `${when(d.date, false)}: ${d.count} ${d.count === 1 ? 'view' : 'views'}`;
        draw(`<div class="bar"><h1>Page visits</h1><select class="input" data-filter="days" aria-label="Period">${options([['7', 'Last 7 days'], ['30', 'Last 30 days'], ['90', 'Last 90 days'], ['365', 'Last year']], traffic.days)}</select></div>
<div class="figures"><div class="card"><strong>${a.total}</strong>Page views</div><div class="card"><strong>${a.addresses}</strong>Different network addresses</div></div>
<section class="card" style="margin-bottom:1rem"><h2 style="font-size:1.05rem">Views per day</h2><p id="readout" class="small" aria-live="polite">Busiest day: ${max === 1 && !a.total ? 'no views yet' : text(a.days.find((d) => d.count === max))}</p>
<div class="chart">${a.days.map((d) => `<button type="button" tabindex="-1" aria-hidden="true" data-tip="${esc(text(d))}"><i style="height:${100 * d.count / max}%"></i></button>`).join('')}</div><div class="chart-foot"><span>${when(a.days[0].date, false)}</span><span>${when(a.days[a.days.length - 1].date, false)}</span></div>
<details style="margin-top:.8rem"><summary>Show as a table</summary>${table(['Day', 'Views'], a.days.filter((d) => d.count).map((d) => `<tr><td>${when(d.date, false)}</td><td>${d.count}</td></tr>`), 'No views in this period.')}</details></section>
<div class="panels"><section class="card"><h2>Pages</h2>${ranks(a.pages)}</section><section class="card"><h2>Referring sites</h2>${ranks(a.referrers)}</section><section class="card"><h2>Devices</h2>${ranks(a.devices)}</section><section class="card"><h2>Campaign links</h2>${a.sources.length ? ranks(a.sources) : '<p>Add ?utm_source=name to links you share to see them here.</p>'}</section></div>`);
        filters(traffic, analytics);
        $$('.chart button', view).forEach((b) => { b.onmouseenter = () => { $('#readout').textContent = b.dataset.tip; }; });
    }

    // --- Security ---

    const sec = { severity: '', status: '', kind: '', search: '', date_from: '', date_to: '', page: 1 };
    async function security() {
        const [s, list, log] = await Promise.all([api('security/summary?days=30'), api(`security/events?${query(sec)}`), api('activity?per_page=15')]);
        draw(`<div class="bar"><h1>Security</h1><span class="small">${s.active_sessions} active admin ${s.active_sessions === 1 ? 'session' : 'sessions'}</span></div>
<div class="panels"><section class="card"><h2>System health</h2>${health(s.checks)}</section><section class="card"><h2>Events in the last 30 days</h2>${ranks(asRanks(s.by_kind))}</section></div>
<div class="bar">${search(sec, 'Search summary, address or path')}<select class="input" data-filter="severity" aria-label="Severity">${options(list.severities, sec.severity, 'Any severity')}</select><select class="input" data-filter="status" aria-label="Investigation status">${options(list.statuses, sec.status, 'Any status')}</select><select class="input" data-filter="kind" aria-label="Event type">${options(list.kinds, sec.kind, 'Any type')}</select>${dates(sec)}</div>
${table(['Last seen', 'Event', 'Severity', 'Status', 'Address', 'Times'], list.events.map((e, i) => `<tr><td class="tight">${when(e.last_seen_at)}</td><td><button type="button" class="row-link" data-event="${i}">${words(e.kind)}</button><div class="hint">${esc(e.summary)}</div></td><td>${severity(e.severity)}</td><td>${words(e.status)}</td><td>${esc(e.ip_address)}</td><td>${e.count}</td></tr>`), 'No security events match. Events appear here only when the server records them.')}${pager(list.pagination)}
<section class="card" style="margin-top:1rem"><h2 style="font-size:1.05rem">Administrator activity</h2>${changes(log.activity)}</section>`);
        filters(sec, security);
        $$('[data-event]', view).forEach((b) => { b.onclick = () => event(list.events[+b.dataset.event], list); });
    }
    function event(e, list) {
        openSheet(`<form>${sheetHead(words(e.kind))}<p>${esc(e.summary)}</p><div class="notice" style="margin:1rem 0"><i class="fas fa-circle-info" aria-hidden="true"></i><p>${esc(e.guidance)}</p></div>
<dl class="facts">${[['First seen', when(e.created_at)], ['Last seen', when(e.last_seen_at)], ['Times', e.count], ['Address', e.ip_address], ['Request', `${e.method} ${e.path}`], ['Browser', e.user_agent], ...Object.entries(e.detail).map(([k, v]) => [words(k), typeof v === 'object' ? JSON.stringify(v) : v])].map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
<div class="fields" style="margin-top:1rem"><div class="field"><label for="e-status">Status</label><select class="input" id="e-status">${options(list.statuses, e.status)}</select></div><div class="field"><label for="e-severity">Severity</label><select class="input" id="e-severity">${options(list.severities, e.severity)}</select></div><div class="field full"><label for="e-notes">Notes</label><textarea class="input" id="e-notes">${esc(e.notes)}</textarea></div></div><button class="btn btn-primary" type="submit">Save</button></form>`);
        $('form', dialog).onsubmit = guard(async (x) => {
            x.preventDefault();
            await api(`security/events/${e.id}`, { method: 'PATCH', body: { status: $('#e-status').value, severity: $('#e-severity').value, notes: $('#e-notes').value } });
            dialog.close();
            toast('Saved');
            await security();
        });
    }

    // --- Shell ---

    const TABS = { overview: ['Overview', 'fa-gauge', overview], content: ['Content', 'fa-pen-to-square', contentTab], leads: ['Leads', 'fa-address-book', leads], plan: ['Content plan', 'fa-calendar-days', plan], analytics: ['Page visits', 'fa-chart-column', analytics], security: ['Security', 'fa-shield-alt', security] };
    async function show() {
        const name = TABS[window.location.hash.slice(1)] ? window.location.hash.slice(1) : 'overview';
        $('#tabs').innerHTML = Object.entries(TABS).map(([k, [text, icon]]) => `<a href="admin-console.html#${k}"${k === name ? ' aria-current="page"' : ''}><i class="fas ${icon}" aria-hidden="true"></i>${text}</a>`).join('');
        document.title = `${TABS[name][0]} | Admin console`;
        view.setAttribute('aria-busy', 'true');
        try { await TABS[name][2](); } catch (e) {
            if (!$('#app').hidden) view.innerHTML = `<div class="card stack"><h1>${TABS[name][0]}</h1><p>${esc(e.message)}</p><button type="button" class="btn" id="again">Try again</button></div>`;
            const again = $('#again');
            if (again) again.onclick = show;
        }
        view.removeAttribute('aria-busy');
    }
    // <base> makes hash links absolute, so switch tabs here instead of loading the page again.
    $('#tabs').addEventListener('click', (e) => { const a = e.target.closest('a'); if (a) { e.preventDefault(); view.innerHTML = '<p>Loading…</p>'; window.location.hash = a.hash; } });
    window.addEventListener('hashchange', () => { if (!$('#app').hidden) { show(); view.focus(); } });

    function signedOut(message = '') {
        sessionStorage.removeItem(TOKEN);
        if (dialog.open) dialog.close();
        view.innerHTML = '';
        $('#app').hidden = true;
        $('#signin').hidden = false;
        $('#signin-error').textContent = message;
        $('#user').focus();
    }
    function signedIn() { $('#signin').hidden = true; $('#app').hidden = false; show(); }

    $('#signin-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const button = $('button', e.target);
        button.disabled = true;
        $('#signin-error').textContent = '';
        try {
            const { token } = await api('login', { method: 'POST', body: { username: $('#user').value.trim(), password: $('#pass').value } });
            sessionStorage.setItem(TOKEN, token);
            $('#pass').value = '';
            signedIn();
        } catch (error) { $('#signin-error').textContent = error.message; } finally { button.disabled = false; }
    });
    const leave = (all) => guard(async () => { await api('logout', { method: 'POST', body: { all } }); signedOut('You are signed out.'); });
    $('#signout').onclick = leave(false);
    $('#signout-all').onclick = leave(true);

    if (sessionStorage.getItem(TOKEN)) api('verify').then(signedIn).catch((e) => { if (e.message !== 'Signed out') signedOut(e.message); }); else signedOut();
})();
