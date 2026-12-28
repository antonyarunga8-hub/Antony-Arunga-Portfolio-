/** Ynot's chat window. Answers come from ynot-engine.js; this file handles the interface. */
(function () {
    'use strict';

    const { createYnot, LANGS } = window.YnotEngine;
    const store = window.PortfolioContent;
    const { esc, safeUrl, href, icon } = window.PortfolioUI;
    const KEY = 'ynot-chat-v1';
    const MAX_LENGTH = 500;
    const LIMIT = { count: 12, windowMs: 60000 };
    const SPEECH = { en: 'en-GB', sw: 'sw-KE', fr: 'fr-FR', es: 'es-ES' };
    const UI = {
        en: { open: 'Ask Ynot', role: 'Portfolio assistant', placeholder: 'Ask about Antony’s work', send: 'Send', clear: 'End and clear chat', min: 'Minimise chat', lang: 'Language', auto: 'Auto', mic: 'Speak your question', listening: 'Listening…', speak: 'Read answers aloud', typing: 'Ynot is typing', slow: 'That’s a lot of questions at once. Please wait a moment.', failed: 'Something went wrong while finding an answer. Please try again.', micFailed: 'I couldn’t hear that. Check the microphone permission, or type instead.', privacy: 'Stays in this tab. Microphone audio may go to your browser’s speech service.' },
        sw: { open: 'Muulize Ynot', role: 'Msaidizi wa tovuti', placeholder: 'Uliza kuhusu kazi ya Antony', send: 'Tuma', clear: 'Maliza na ufute', min: 'Punguza', lang: 'Lugha', auto: 'Kiotomatiki', mic: 'Sema swali lako', listening: 'Nasikiliza…', speak: 'Soma majibu kwa sauti', typing: 'Ynot anaandika', slow: 'Maswali ni mengi kwa wakati mmoja. Tafadhali subiri kidogo.', failed: 'Kumetokea hitilafu. Tafadhali jaribu tena.', micFailed: 'Sikuweza kusikia. Angalia ruhusa ya maikrofoni, au andika.', privacy: 'Hubaki kwenye kichupo hiki. Sauti inaweza kutumwa kwa huduma ya kivinjari.' },
        fr: { open: 'Demander à Ynot', role: 'Assistant du portfolio', placeholder: 'Votre question sur Antony', send: 'Envoyer', clear: 'Terminer et effacer', min: 'Réduire', lang: 'Langue', auto: 'Auto', mic: 'Dicter la question', listening: 'J’écoute…', speak: 'Lire les réponses', typing: 'Ynot écrit', slow: 'Cela fait beaucoup de questions. Patientez un instant.', failed: 'Une erreur est survenue. Réessayez.', micFailed: 'Je n’ai pas entendu. Vérifiez l’accès au micro ou écrivez.', privacy: 'Reste dans cet onglet. L’audio peut passer par le service vocal du navigateur.' },
        es: { open: 'Pregunta a Ynot', role: 'Asistente del portafolio', placeholder: 'Pregunta sobre Antony', send: 'Enviar', clear: 'Terminar y borrar', min: 'Minimizar', lang: 'Idioma', auto: 'Auto', mic: 'Dicta tu pregunta', listening: 'Escuchando…', speak: 'Leer respuestas', typing: 'Ynot escribe', slow: 'Son muchas preguntas seguidas. Espera un momento.', failed: 'Algo salió mal. Inténtalo de nuevo.', micFailed: 'No te oí. Revisa el permiso del micrófono o escribe.', privacy: 'Se queda en esta pestaña. El audio puede pasar por el servicio de voz del navegador.' }
    };

    const engine = createYnot({ get: store.get, config: window.PORTFOLIO_CONFIG });
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const sent = [];
    let state = { open: false, choice: 'auto', speak: false, context: { lang: 'en' }, log: [] };
    try { state = { ...state, ...JSON.parse(sessionStorage.getItem(KEY) || '{}') }; } catch (e) { /* start fresh */ }
    const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify({ ...state, log: state.log.slice(-40) })); } catch (e) { /* storage blocked */ } };
    const lang = () => (state.choice === 'auto' ? state.context.lang || 'en' : state.choice);
    const t = () => UI[lang()];

    let root, panel, launcher, log, input, busy = false, listening = null;
    const $ = (selector) => root.querySelector(selector);

    /** The Bitmoji-style avatar is set in the CMS (Site settings, Ynot assistant). */
    const avatar = () => {
        const url = safeUrl(store.setting('ynot').avatar);
        return `<span class="ynot-avatar" aria-hidden="true">${url ? `<img src="${href(url)}" alt="">` : icon('fa-robot')}</span>`;
    };

    function build() {
        root = document.createElement('div');
        root.className = 'ynot';
        root.innerHTML = `
<button type="button" class="ynot-launch" aria-expanded="false" aria-controls="ynot-panel">${avatar()}<span data-t="open"></span></button>
<section id="ynot-panel" class="ynot-panel" role="dialog" aria-labelledby="ynot-title" hidden>
  <header>${avatar()}<div><h2 id="ynot-title">Ynot</h2><p data-t="role"></p></div>
    <button type="button" class="ynot-icon" data-act="min">${icon('fa-minus')}</button>
    <button type="button" class="ynot-icon" data-act="clear">${icon('fa-xmark')}</button></header>
  <div class="ynot-options"><label><span data-t="lang"></span> <select><option value="auto"></option>${Object.entries(LANGS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label>
    ${'speechSynthesis' in window ? `<button type="button" class="ynot-icon" data-act="speak" aria-pressed="false">${icon('fa-volume-high')}</button>` : ''}</div>
  <div class="ynot-log" role="log" aria-live="polite" tabindex="0" aria-label="Ynot"></div>
  <div class="ynot-chips"></div>
  <form><label class="visually-hidden" for="ynot-input" data-t="placeholder"></label>
    <input id="ynot-input" type="text" maxlength="${MAX_LENGTH}" autocomplete="off" enterkeyhint="send">
    ${Recognition ? `<button type="button" class="ynot-icon" data-act="mic" aria-pressed="false">${icon('fa-microphone')}</button>` : ''}
    <button type="submit" class="ynot-icon ynot-send">${icon('fa-paper-plane')}</button></form>
  <p class="ynot-privacy" data-t="privacy"></p>
</section>`;
        document.body.append(root);
        [panel, launcher, log, input] = ['.ynot-panel', '.ynot-launch', '.ynot-log', '#ynot-input'].map($);
        $('select').value = state.choice;
        launcher.onclick = () => toggle(true);
        $('form').onsubmit = (e) => { e.preventDefault(); ask(input.value); };
        $('select').onchange = (e) => { state.choice = e.target.value; state.context = { ...state.context, lang: lang(), auto: state.choice === 'auto' }; labels(); chips(engine.chips(lang())); save(); };
        root.addEventListener('click', (e) => {
            const act = e.target.closest('[data-act]')?.dataset.act;
            if (act === 'min') toggle(false);
            if (act === 'clear') clear();
            if (act === 'speak') { state.speak = !state.speak; if (!state.speak) speechSynthesis.cancel(); labels(); save(); }
            if (act === 'mic') listen();
            const chip = e.target.closest('.ynot-chips button');
            if (chip) ask(chip.textContent);
        });
        root.addEventListener('keydown', (e) => { if (e.key === 'Escape' && state.open) { e.stopPropagation(); toggle(false); } });
        labels();
        state.log.forEach(draw);
        if (state.open) toggle(true, false);
    }

    function labels() {
        const text = t();
        root.lang = lang();
        root.querySelectorAll('[data-t]').forEach((el) => { el.textContent = text[el.dataset.t]; });
        $('option[value="auto"]').textContent = text.auto;
        input.placeholder = text.placeholder;
        const name = (selector, label) => { const el = $(selector); if (el) { el.setAttribute('aria-label', label); el.title = label; } };
        name('[data-act="min"]', text.min);
        name('[data-act="clear"]', text.clear);
        name('[data-act="mic"]', text.mic);
        name('[data-act="speak"]', text.speak);
        name('.ynot-send', text.send);
        const speak = $('[data-act="speak"]');
        if (speak) speak.setAttribute('aria-pressed', String(state.speak));
    }

    function toggle(open, focus = true) {
        state.open = open;
        panel.hidden = !open;
        launcher.hidden = open;
        launcher.setAttribute('aria-expanded', String(open));
        if (open && !state.log.length) { add({ from: 'ynot', text: engine.welcome(lang()) }); chips(engine.chips(lang())); }
        if (open && !$('.ynot-chips').children.length) chips(engine.chips(lang()));
        if (open) log.scrollTop = log.scrollHeight;
        if (focus) (open ? input : launcher).focus();
        if (!open) { if (listening) listening.abort(); if ('speechSynthesis' in window) speechSynthesis.cancel(); }
        save();
    }

    function clear() {
        state = { ...state, log: [], context: { lang: lang(), auto: state.choice === 'auto' } };
        log.innerHTML = '';
        $('.ynot-chips').innerHTML = '';
        toggle(false);
    }

    function draw(m) {
        const el = document.createElement('div');
        el.className = `ynot-msg ${m.from === 'you' ? 'you' : ''}`;
        const link = (l) => {
            if (!safeUrl(l.url)) return '';
            const external = /^https?:/i.test(l.url);
            return `<a href="${href(l.url)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(l.label || l.title)}</a>`;
        };
        el.innerHTML = `<p>${esc(m.text).replace(/\n/g, '<br>')}</p>${(m.items || []).length ? `<ul>${m.items.map((i) => `<li>${link(i)}<span>${esc(i.text)}</span></li>`).join('')}</ul>` : ''}${(m.links || []).length ? `<div class="ynot-links">${m.links.map(link).join('')}</div>` : ''}`;
        log.append(el);
        // Start a long answer at its first line rather than its last.
        log.scrollTop = m.from === 'you' ? log.scrollHeight : el.offsetTop - log.offsetTop - 12;
        return el;
    }
    const add = (m) => { state.log.push(m); draw(m); save(); };
    const chips = (list) => { $('.ynot-chips').innerHTML = list.map((c) => `<button type="button">${esc(c)}</button>`).join(''); };

    function ask(raw) {
        const question = String(raw).replace(/\s+/g, ' ').trim().slice(0, MAX_LENGTH);
        if (!question || busy) return;
        const now = Date.now();
        while (sent.length && now - sent[0] > LIMIT.windowMs) sent.shift();
        if (sent.length >= LIMIT.count) { draw({ from: 'ynot', text: t().slow }); return; }
        sent.push(now);
        busy = true;
        input.value = '';
        add({ from: 'you', text: question });
        const typing = document.createElement('div');
        typing.className = 'ynot-msg ynot-typing';
        typing.innerHTML = `<span class="visually-hidden">${esc(t().typing)}</span><i></i><i></i><i></i>`;
        log.append(typing);
        log.scrollTop = log.scrollHeight;
        setTimeout(() => {
            typing.remove();
            busy = false;
            try {
                const answer = engine.ask(question, { ...state.context, lang: lang(), auto: state.choice === 'auto' });
                state.context = answer.context;
                labels();
                add({ from: 'ynot', text: answer.text, items: answer.items, links: answer.links });
                chips(answer.chips.slice(0, 4));
                if (state.speak) say(`${answer.text}. ${answer.items.map((i) => i.title).join('. ')}`);
            } catch (e) {
                console.error('Ynot could not answer', e);
                draw({ from: 'ynot', text: t().failed });
            }
        }, 350);
    }

    function say(text) {
        speechSynthesis.cancel();
        const speech = new SpeechSynthesisUtterance(text);
        speech.lang = SPEECH[lang()];
        const voice = speechSynthesis.getVoices().find((v) => v.lang.replace('_', '-').startsWith(lang()));
        if (voice) speech.voice = voice;
        speechSynthesis.speak(speech);
    }

    function listen() {
        if (listening) { listening.stop(); return; }
        const mic = $('[data-act="mic"]');
        listening = new Recognition();
        listening.lang = SPEECH[lang()];
        listening.interimResults = true;
        mic.setAttribute('aria-pressed', 'true');
        input.placeholder = t().listening;
        let heard = '';
        listening.onresult = (e) => { heard = [...e.results].map((r) => r[0].transcript).join(''); input.value = heard; };
        listening.onerror = (e) => { if (e.error !== 'aborted') draw({ from: 'ynot', text: t().micFailed }); };
        listening.onend = () => { listening = null; mic.setAttribute('aria-pressed', 'false'); input.placeholder = t().placeholder; if (heard && state.open) ask(heard); };
        try { listening.start(); } catch (e) { listening.onerror({ error: 'failed' }); listening.onend(); }
    }

    document.addEventListener('DOMContentLoaded', () => {
        build();
        document.querySelectorAll('[data-open-ynot]').forEach((b) => b.addEventListener('click', () => { toggle(true); if (b.dataset.openYnot) ask(b.dataset.openYnot); }));
        document.addEventListener('portfolio:content', ({ detail }) => {
            if (detail.changed.includes('setting')) root.querySelectorAll('.ynot-avatar').forEach((el) => { el.outerHTML = avatar(); });
        });
    });
})();
