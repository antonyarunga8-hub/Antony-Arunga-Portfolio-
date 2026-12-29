/** Renders the communications page from communications-data.js. */
        (function () {
            const data = window.PORTFOLIO_COMMUNICATIONS_DATA;
            if (!data) return;

            function esc(str) {
                return String(str || '')
                    .replace(/&/g, '&amp;')
                    .replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;')
                    .replace(/"/g, '&quot;')
                    .replace(/'/g, '&#39;');
            }

            function encodeAssetPath(path) {
                return String(path || '').split('/').map((seg) => encodeURIComponent(seg)).join('/');
            }

            function renderMediaSlot(slot) {
                if (slot && slot.src) {
                    const encodedSrc = encodeAssetPath(slot.src);
                    const captionTitle = slot.label || slot.title || 'Supporting Evidence';
                    const isPendingAttr = slot.status === 'Attribution Pending';
                    const badgeClass = isPendingAttr
                        ? 'bg-amber-500/20 text-amber-300 comms-text-amber border-amber-500/40'
                        : 'bg-emerald-500/20 text-emerald-300 comms-text-emerald border-emerald-500/40';
                    const badgeIcon = isPendingAttr ? 'fa-clock' : 'fa-check-circle';
                    const badgeText = slot.status || 'Evidence Attached';
                    return `
                        <div class="comms-media-frame rounded-xl overflow-hidden p-3 space-y-2.5">
                            <div class="flex items-center justify-between gap-2 flex-wrap">
                                <span class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${badgeClass}">
                                    <i class="fas ${badgeIcon}"></i> ${esc(badgeText)}
                                </span>
                                <button type="button" class="text-[11px] font-semibold text-blue-400 comms-text-accent hover:underline open-lightbox-btn"
                                    data-src="${esc(encodedSrc)}"
                                    data-title="${esc(captionTitle)}"
                                    data-caption="${esc(slot.description || '')}">
                                    <i class="fas fa-expand-alt mr-1"></i>Full Size
                                </button>
                            </div>
                            <button type="button" class="block w-full rounded-lg overflow-hidden bg-slate-950/60 focus:outline-none open-lightbox-btn"
                                data-src="${esc(encodedSrc)}"
                                data-title="${esc(captionTitle)}"
                                data-caption="${esc(slot.description || '')}"
                                aria-label="View full size: ${esc(captionTitle)}">
                                <img src="${esc(encodedSrc)}" alt="${esc(captionTitle)}" class="w-full h-64 md:h-72 object-contain mx-auto cursor-pointer transition-transform duration-300 hover:scale-[1.02]" loading="lazy">
                            </button>
                            <div class="text-left space-y-0.5 px-1">
                                <p class="text-xs font-semibold">${esc(captionTitle)}</p>
                                ${slot.description ? `<p class="text-[11px] opacity-80 leading-relaxed">${esc(slot.description)}</p>` : ''}
                            </div>
                        </div>`;
                }
                return `
                    <div class="comms-placeholder rounded-xl p-4 text-center">
                        <div class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 comms-text-amber border border-amber-500/40 mb-2">
                            <i class="fas fa-upload"></i> Awaiting Original Media
                        </div>
                        <p class="text-xs font-semibold mb-1">${esc((slot && (slot.label || slot.title)) || 'Supporting Media Placeholder')}</p>
                        ${slot && slot.description ? `<p class="text-[11px] opacity-80 mb-1.5">${esc(slot.description)}</p>` : ''}
                        ${slot && slot.expectedFile ? `<p class="text-[11px] font-mono opacity-75 break-all">Slot: ${esc(slot.expectedFile)}</p>` : ''}
                    </div>`;
            }

            // 1. Campaign Evidence Cards
            const campaignGrid = document.getElementById('campaign-cards-grid');
            if (campaignGrid) {
                campaignGrid.innerHTML = data.campaignEvidence.map((item) => `
                    <article class="cosmic-card rounded-2xl p-6 border border-slate-700/60 shadow-xl flex flex-col justify-between gap-4">
                        <div class="space-y-3">
                            <div class="flex items-center justify-between gap-2 flex-wrap">
                                <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 comms-text-accent border border-blue-500/40">${esc(item.dateLabel)}</span>
                                <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 comms-text-emerald border border-emerald-500/40">
                                    ${esc(item.metricValue)} ${esc(item.metricLabel)}
                                </span>
                            </div>
                            <h3 class="text-xl font-bold text-white">${esc(item.title)}</h3>
                            <p class="text-xs font-semibold text-blue-400 comms-text-accent">
                                <i class="fas fa-handshake mr-1"></i>${esc(item.collaborationLabel)}
                            </p>
                            <p class="text-sm text-slate-300 leading-relaxed">${esc(item.summary)}</p>
                            <div class="comms-subpanel rounded-lg p-3 text-xs leading-relaxed">
                                <i class="fas fa-info-circle mr-1 text-blue-400 comms-text-accent"></i>${esc(item.attributionNote)}
                            </div>
                        </div>
                        ${renderMediaSlot(item.mediaSlot)}
                    </article>
                `).join('');
            }

            // 2. Instagram Insights Card
            const igCard = document.getElementById('instagram-insights-card');
            if (igCard) {
                const ig = data.instagramInsights;
                igCard.innerHTML = `
                    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                        <div>
                            <div class="flex items-center gap-2 flex-wrap mb-1">
                                <span class="text-xs font-bold px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/40">
                                    <i class="fab fa-instagram mr-1"></i>${esc(ig.account)}
                                </span>
                                <span class="text-xs font-bold px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 comms-text-accent border border-blue-500/40">
                                    <i class="fas fa-calendar-alt mr-1"></i>Reporting Period: ${esc(ig.reportingPeriod)}
                                </span>
                            </div>
                            <h3 class="text-2xl font-bold text-white mt-2">Instagram Account Insights (${esc(ig.account)})</h3>
                        </div>
                    </div>
                    <div class="comms-subpanel rounded-xl p-3.5 text-xs mb-6 flex items-start gap-2.5">
                        <i class="fas fa-shield-alt text-blue-400 comms-text-accent mt-0.5"></i>
                        <span>${esc(ig.scopeNote)}</span>
                    </div>
                    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 mb-6">
                        ${ig.metrics.map((m) => `
                            <div class="comms-subpanel rounded-xl p-4 text-center">
                                <i class="fas ${esc(m.icon)} text-blue-400 comms-text-accent text-lg mb-2"></i>
                                <p class="text-xl font-extrabold">${esc(m.value)}</p>
                                <p class="text-xs opacity-80 mt-0.5">${esc(m.label)}</p>
                                ${m.note ? `<p class="text-[10px] opacity-70 mt-1">${esc(m.note)}</p>` : ''}
                            </div>
                        `).join('')}
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        ${ig.evidenceSlots.map((slot) => renderMediaSlot(slot)).join('')}
                    </div>
                `;
            }

            // 3. LinkedIn Page Card
            const liCard = document.getElementById('linkedin-insights-card');
            if (liCard) {
                const li = data.linkedinPage;
                liCard.innerHTML = `
                    <div class="space-y-4">
                        <div class="flex items-center justify-between gap-2 flex-wrap">
                            <span class="text-xs font-bold px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 comms-text-accent border border-blue-500/40">
                                <i class="fab fa-linkedin mr-1"></i>${esc(li.platform)}
                            </span>
                            <span class="text-xs font-semibold text-slate-400">${esc(li.location)}</span>
                        </div>
                        <h3 class="text-2xl font-bold text-white">${esc(li.pageName)} — LinkedIn Presence</h3>
                        <div class="grid grid-cols-2 gap-3">
                            <div class="comms-subpanel rounded-xl p-4 text-center">
                                <p class="text-2xl font-extrabold">${esc(li.followers)}</p>
                                <p class="text-xs opacity-80">Followers</p>
                            </div>
                            <div class="comms-subpanel rounded-xl p-4 text-center">
                                <p class="text-2xl font-extrabold">${esc(li.connectionsFollowing)}</p>
                                <p class="text-xs opacity-80">Connections Following</p>
                            </div>
                        </div>
                        <div class="comms-subpanel rounded-xl p-4 text-xs space-y-1.5">
                            <p><strong>Industry:</strong> ${esc(li.industry)}</p>
                            <p><strong>Location:</strong> ${esc(li.location)}</p>
                            <p class="opacity-85 pt-1">${esc(li.scopeNote)}</p>
                        </div>
                    </div>
                    <div class="mt-5">${renderMediaSlot(li.evidenceSlot)}</div>
                `;
            }

            // 4. Supplied Audience Insights Card
            const audCard = document.getElementById('audience-insights-card');
            if (audCard) {
                const aud = data.audienceInsights;
                audCard.innerHTML = `
                    <div class="space-y-4">
                        <div class="flex items-center justify-between gap-2 flex-wrap">
                            <span class="text-xs font-bold px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 comms-text-amber border border-amber-500/40">
                                <i class="fas fa-user-check mr-1"></i>Attribution Pending Screenshot
                            </span>
                        </div>
                        <h3 class="text-2xl font-bold text-white">${esc(aud.title)}</h3>
                        <div class="comms-demo-banner rounded-xl p-3 text-xs leading-relaxed">
                            <i class="fas fa-info-circle mr-1"></i>${esc(aud.attributionBanner)}
                        </div>
                        <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            ${aud.metrics.map((m) => `
                                <div class="comms-subpanel rounded-xl p-3.5 text-center">
                                    <p class="text-xl font-extrabold">${esc(m.value)}</p>
                                    <p class="text-xs font-semibold mt-0.5">${esc(m.label)}</p>
                                    <p class="text-[10px] opacity-75 mt-0.5">${esc(m.detail)}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    <div class="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        ${(aud.evidenceSlots || []).map((slot) => renderMediaSlot(slot)).join('')}
                    </div>
                `;
            }

            // 5. Verified Experience Cards (from experience-data.js)
            const expGrid = document.getElementById('comms-experience-grid');
            if (expGrid && window.PORTFOLIO_EXPERIENCE_DATA) {
                const allExp = window.PORTFOLIO_EXPERIENCE_DATA.PROFESSIONAL_EXPERIENCE || [];
                const selected = data.relevantExperienceIds
                    .map((id) => allExp.find((e) => e.id === id))
                    .filter(Boolean);

                expGrid.innerHTML = selected.map((exp) => `
                    <article class="cosmic-card rounded-2xl p-6 border border-slate-700/60 shadow-xl flex flex-col justify-between gap-4">
                        <div class="space-y-3">
                            <div class="flex items-center justify-between gap-2 flex-wrap">
                                <span class="text-xs font-bold uppercase tracking-wider text-blue-400 comms-text-accent">${esc(exp.organization)}</span>
                                <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full ${exp.current ? 'bg-emerald-500/20 text-emerald-300 comms-text-emerald' : 'bg-blue-500/20 text-blue-300 comms-text-accent'}">${esc(exp.periodLabel)}</span>
                            </div>
                            <h3 class="text-xl font-bold text-white">${esc(exp.role)}</h3>
                            <p class="text-xs text-slate-400"><i class="fas fa-map-marker-alt mr-1"></i>${esc(exp.location)} &middot; ${esc(exp.employmentType)}</p>
                            <p class="text-sm text-slate-300 leading-relaxed">${esc(exp.description)}</p>
                            <ul class="list-disc list-inside text-xs text-slate-300 space-y-1.5">
                                ${(exp.achievements || []).map((a) => `<li>${esc(a)}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="flex flex-wrap gap-1.5 pt-2 border-t border-slate-700/50">
                            ${(exp.technologies || []).map((t) => `<span class="project-badge text-xs">${esc(t)}</span>`).join('')}
                        </div>
                    </article>
                `).join('');
            }

            // 6. Verified Supporting Credentials
            const credGrid = document.getElementById('comms-credentials-grid');
            if (credGrid) {
                credGrid.innerHTML = data.supportingCredentials.map((c) => `
                    <article class="cosmic-card rounded-2xl p-5 border border-slate-700/60 shadow-lg flex flex-col justify-between gap-4">
                        <div>
                            <div class="rounded-xl overflow-hidden border border-slate-700/60 mb-3 bg-slate-900/40">
                                <img src="${esc(c.image)}" alt="${esc(c.title)}" class="w-full h-36 object-contain p-2 cursor-pointer" loading="lazy" data-open-file="${esc(c.pdf)}">
                            </div>
                            <div class="flex items-center justify-between text-xs mb-1">
                                <span class="font-bold text-blue-400 comms-text-accent">${esc(c.issuer)}</span>
                                <span class="text-emerald-400 comms-text-emerald font-semibold"><i class="fas fa-check-circle mr-1"></i>Verified</span>
                            </div>
                            <h4 class="text-base font-bold text-white mb-1">${esc(c.title)}</h4>
                            <p class="text-xs text-slate-400 mb-2">Issued: ${esc(c.issued)}</p>
                            <p class="text-xs text-slate-300 leading-relaxed">${esc(c.detail)}</p>
                        </div>
                        <a href="${esc(c.pdf)}" target="_blank" rel="noopener noreferrer" class="block text-center bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2 px-3 rounded-lg transition">
                            <i class="fas fa-file-pdf mr-1.5"></i>View Certificate PDF
                        </a>
                    </article>
                `).join('');
            }

            // 6b. Firsthand Field Observation Card
            const fieldCard = document.getElementById('field-observation-card');
            if (fieldCard && data.fieldObservation) {
                const fo = data.fieldObservation;
                fieldCard.innerHTML = `
                    <article class="cosmic-card rounded-2xl p-6 md:p-8 border border-emerald-500/40 shadow-xl space-y-4">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <span class="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 comms-text-emerald border border-emerald-500/40 uppercase tracking-wider">
                                <i class="fas fa-eye"></i>${esc(fo.badge)}
                            </span>
                            <span class="text-xs font-semibold text-slate-400">
                                <i class="fas fa-clock mr-1 text-amber-400 comms-text-amber"></i>${esc(fo.timeContext)}
                            </span>
                        </div>
                        <h3 class="text-2xl font-bold text-white">${esc(fo.title)}</h3>
                        <div class="comms-subpanel rounded-xl p-3 text-xs flex items-start gap-2">
                            <i class="fas fa-info-circle text-blue-400 comms-text-accent mt-0.5 flex-shrink-0"></i>
                            <span><strong>Scope &amp; Attribution:</strong> ${esc(fo.disclosure)}</span>
                        </div>
                        <blockquote class="comms-subpanel rounded-xl p-4 border-l-4 border-emerald-500 text-sm md:text-base leading-relaxed italic">
                            &ldquo;${esc(fo.account)}&rdquo;
                        </blockquote>
                        <div class="comms-subpanel rounded-xl p-4 space-y-1">
                            <h4 class="text-xs font-bold uppercase tracking-wider text-blue-400 comms-text-accent">Communications Reflection</h4>
                            <p class="text-xs md:text-sm leading-relaxed">${esc(fo.reflection)}</p>
                        </div>
                        ${renderMediaSlot(fo.mediaSlot)}
                    </article>
                `;
            }

            // 7. Corporate Communications & PR Samples Accordions
            const demoList = document.getElementById('demonstrations-list');
            if (demoList) {
                demoList.innerHTML = data.demonstrations.map((demo, idx) => `
                    <details class="comms-accordion cosmic-card rounded-2xl border border-slate-700/60 shadow-xl overflow-hidden" ${idx === 0 ? 'open' : ''}>
                        <summary class="p-6 flex items-start justify-between gap-4">
                            <div class="space-y-2">
                                <div class="flex flex-wrap items-center gap-2">
                                    <span class="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 comms-text-amber border border-amber-500/40 uppercase tracking-wider leading-snug">
                                        ${esc(demo.badge)}
                                    </span>
                                    <span class="text-xs font-semibold text-blue-400 comms-text-accent">${esc(demo.category)}</span>
                                </div>
                                <h3 class="text-xl font-bold text-white">${esc(demo.title)}</h3>
                                <p class="text-sm text-slate-300">${esc(demo.summary)}</p>
                            </div>
                            <span class="w-9 h-9 rounded-full comms-subpanel flex items-center justify-center flex-shrink-0 mt-1">
                                <i class="fas fa-chevron-down accordion-chevron transition-transform duration-200 text-sm"></i>
                            </span>
                        </summary>
                        <div class="px-6 pb-6 pt-2 border-t border-slate-700/50 space-y-4">
                            <div class="comms-demo-banner rounded-lg p-3 text-xs">
                                <i class="fas fa-info-circle mr-1"></i>${esc(demo.disclaimer)}
                            </div>
                            ${demo.tableHeaders && demo.tableRows ? `
                                <div class="overflow-x-auto rounded-xl border border-slate-700/60">
                                    <table class="comms-table w-full text-left text-xs md:text-sm">
                                        <thead>
                                            <tr>${demo.tableHeaders.map((h) => `<th class="px-4 py-2.5 font-bold uppercase tracking-wider text-xs">${esc(h)}</th>`).join('')}</tr>
                                        </thead>
                                        <tbody>
                                            ${demo.tableRows.map((row) => `
                                                <tr>${row.map((cell) => `<td class="px-4 py-2.5 align-top">${esc(cell)}</td>`).join('')}</tr>
                                            `).join('')}
                                        </tbody>
                                    </table>
                                </div>` : ''}
                            ${(demo.sections || []).map((sec) => `
                                <div class="comms-subpanel rounded-xl p-4 space-y-1.5">
                                    <h4 class="text-sm font-bold">${esc(sec.heading)}</h4>
                                    <p class="text-xs md:text-sm leading-relaxed whitespace-pre-line">${esc(sec.body)}</p>
                                </div>
                            `).join('')}
                        </div>
                    </details>
                `).join('');
            }

            // 8. Media Checklist
            const checklistGrid = document.getElementById('media-checklist-grid');
            if (checklistGrid) {
                checklistGrid.innerHTML = data.mediaSubmissionChecklist.map((group) => {
                    const allAttached = (group.items || []).every((it) => typeof it === 'object' ? it.attached : false);
                    const statusBadgeClass = allAttached
                        ? 'bg-emerald-500/20 text-emerald-300 comms-text-emerald border-emerald-500/40'
                        : 'bg-amber-500/20 text-amber-300 comms-text-amber border-amber-500/40';
                    const statusLabel = group.status || (allAttached ? 'Attached' : 'Pending Upload');
                    return `
                    <div class="cosmic-card rounded-2xl p-6 border border-slate-700/60 shadow-lg space-y-3">
                        <div class="flex items-center justify-between gap-2 flex-wrap">
                            <h3 class="text-lg font-bold text-white">${esc(group.category)}</h3>
                            <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${statusBadgeClass}">${esc(statusLabel)}</span>
                        </div>
                        <ul class="space-y-2 text-sm text-slate-300">
                            ${group.items.map((item) => {
                                const text = typeof item === 'string' ? item : item.text;
                                const attached = typeof item === 'object' && Boolean(item.attached);
                                const iconClass = attached ? 'fas fa-check-square text-emerald-400 comms-text-emerald' : 'fas fa-square text-blue-400 comms-text-accent';
                                return `
                                <li class="comms-subpanel rounded-lg px-3 py-2 text-xs flex items-start gap-2">
                                    <i class="${iconClass} mt-0.5"></i>
                                    <span>${esc(text)}</span>
                                </li>`;
                            }).join('')}
                        </ul>
                    </div>`;
                }).join('');
            }

            // Lightbox event delegation
            document.addEventListener('click', (e) => {
                const trigger = e.target.closest('.open-lightbox-btn');
                if (trigger) {
                    openCommsLightbox(
                        trigger.getAttribute('data-src'),
                        trigger.getAttribute('data-title'),
                        trigger.getAttribute('data-caption')
                    );
                }
            });
        })();

        function openCommsLightbox(src, title, caption) {
            const modal = document.getElementById('comms-lightbox');
            const img = document.getElementById('comms-lightbox-img');
            const titleEl = document.getElementById('comms-lightbox-title');
            const capEl = document.getElementById('comms-lightbox-caption');
            if (!modal || !img) return;
            img.src = src || '';
            img.alt = title || '';
            if (titleEl) titleEl.textContent = title || '';
            if (capEl) capEl.textContent = caption || '';
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden';
        }

        function closeCommsLightbox() {
            const modal = document.getElementById('comms-lightbox');
            if (!modal) return;
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.body.style.overflow = 'auto';
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeCommsLightbox();
        });

        const lightboxEl = document.getElementById('comms-lightbox');
        if (lightboxEl) {
            lightboxEl.addEventListener('click', (e) => {
                if (e.target.id === 'comms-lightbox') closeCommsLightbox();
            });
        }

        function filterCommsSections(group, btn) {
            document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
            if (btn) btn.classList.add('active');
            document.querySelectorAll('.comms-section').forEach((section) => {
                const secGroup = section.getAttribute('data-comms-group');
                section.style.display = (group === 'all' || secGroup === group) ? 'block' : 'none';
            });
        }

        function toggleAllDemos(openState) {
            document.querySelectorAll('details.comms-accordion').forEach((d) => {
                d.open = openState;
            });
        }

document.addEventListener('click', (event) => {
    const el = event.target.closest('[data-comms-filter], [data-demos], [data-lightbox-close], [data-open-file]');
    if (!el) return;
    if (el.dataset.commsFilter) filterCommsSections(el.dataset.commsFilter, el);
    else if (el.dataset.demos) toggleAllDemos(el.dataset.demos === 'true');
    else if (el.dataset.openFile) window.open(el.dataset.openFile, '_blank', 'noopener');
    else closeCommsLightbox();
});
