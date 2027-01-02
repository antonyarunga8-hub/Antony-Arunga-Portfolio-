/**
 * Ynot's answering engine. It finds an intent and the portfolio records a question is
 * about, then builds the answer only from those records. When nothing matches it says so.
 * It runs in the browser, has no DOM access and sends nothing anywhere.
 */
(function (global) {
    'use strict';

    const LANGS = { en: 'English', sw: 'Kiswahili', fr: 'Français', es: 'Español' };

    const TEXT = {
        en: {
            welcome: 'Hi, I’m Ynot. Ask me about Antony’s projects, experience, skills, certificates or how to work together. I answer only from this portfolio.',
            identity: 'Antony Arunga is a Full-Stack Software Engineer and AI Software Engineer in Nairobi, Kenya, with 3+ years of professional experience. He is the founder of ArungaStudio.',
            experience: 'Antony’s current roles:', pastRoles: 'Earlier roles:', role: (e) => `${e.role} at ${e.organization} (${e.periodLabel}).`,
            projects: (n) => `The portfolio lists ${n} projects. These are a good place to start:`, matching: (what) => `Projects that match ${what}:`,
            more: 'Here are more:', noMore: 'That is everything I have on this. Would you like to ask about something else?',
            skills: 'Antony’s skills are grouped by area, with his own assessment of each level:', skillUsed: (t) => `Yes, ${t} is listed in Antony’s skills.`, notListed: (t) => `I don’t see ${t} in Antony’s listed skills. He can tell you directly if he has worked with it.`,
            education: 'Formal education:', learning: 'Continuous learning:', certs: (n) => `There are ${n} certificates in the library:`, certsMatch: 'Matching certificates:',
            status: 'Status', built: 'Built with', guide: (t) => `How to get started with ${t}:`, noGuide: (t) => `There is no user guide for ${t} yet. This is what I know:`,
            contact: 'You can reach Antony by email at antonyarunga8@gmail.com, on WhatsApp, or with the contact form. He is available Monday to Saturday, 8:00 to 17:30 Nairobi time.',
            hire: 'Antony is open to software engineering and AI/ML roles, client projects and collaboration. The quickest start is a short message with your goal, timeline and any links.',
            price: 'I don’t have pricing or rates for a new project. Antony can give you a figure once he knows the scope.',
            resume: 'The résumé isn’t published here at the moment. Ask Antony for a current copy through the contact page.',
            studio: 'ArungaStudio is the software studio Antony founded. It is a separate brand from this personal portfolio, with its own products, learning pathways, YouTube channel and community.',
            community: 'The ArungaStudio community page handles access to the Discord. Request access there and you’ll get the current invitation.',
            youtube: 'ArungaStudio’s engineering videos are on its official YouTube channel.',
            privateCode: 'Client and commercial projects are private. You can see how they work in the walkthroughs, where sensitive details are blurred, but the source isn’t shared.',
            about: 'I’m a retrieval assistant: I look up answers in this portfolio’s published records. I’m not a large language model, and I tell you when I don’t know.',
            privacy: 'This chat stays in your browser tab and is cleared when you close it. Nothing you type is sent to a server. If you use the microphone, your browser may send the audio to its own speech service.',
            support: 'Antony has supported live systems for six years: root cause analysis, M-Pesa reconciliation, receipt printers and written procedures.',
            comms: 'Antony also works in communications: brand storytelling for Arunga Studio, student outreach for the Open University of Kenya, and digital strategy with Excelerate.',
            thanks: 'You’re welcome. Is there anything else you’d like to know?', bye: 'Goodbye, and thanks for visiting.', hello: 'Hello! What would you like to know about Antony’s work?',
            unknown: 'I couldn’t find that in the portfolio, so I won’t guess. You can rephrase, pick a topic below, or ask Antony directly.',
            which: 'Which project do you mean?', note: '', view: 'View', open: 'Open',
            chips: ['Show me featured projects', 'What are his main skills?', 'Current experience', 'How do I contact Antony?'],
            follow: { project: ['What was it built with?', 'How do I use it?', 'Show similar projects'], list: ['Show me more'], hire: ['How do I contact Antony?'] }
        },
        sw: {
            welcome: 'Habari, mimi ni Ynot. Niulize kuhusu miradi, uzoefu, ujuzi au vyeti vya Antony, au jinsi ya kufanya kazi naye. Najibu kutoka kwenye tovuti hii pekee.',
            identity: 'Antony Arunga ni Mhandisi wa Programu (Full-Stack na AI) aliye Nairobi, Kenya, mwenye uzoefu wa kitaaluma wa zaidi ya miaka 3. Yeye ndiye mwanzilishi wa ArungaStudio.',
            experience: 'Kazi za sasa za Antony:', pastRoles: 'Kazi za awali:', role: (e) => `${e.role}, ${e.organization} (${e.periodLabel}).`,
            projects: (n) => `Kuna miradi ${n} kwenye tovuti hii. Anza na hii:`, matching: (w) => `Miradi inayohusiana na ${w}:`,
            more: 'Mingine ni hii:', noMore: 'Hayo ndiyo yote niliyonayo kuhusu hili. Ungependa kuuliza jambo lingine?',
            skills: 'Ujuzi wa Antony umepangwa kwa maeneo, na viwango ni tathmini yake mwenyewe:', skillUsed: (t) => `Ndiyo, ${t} ipo kwenye orodha ya ujuzi wa Antony.`, notListed: (t) => `Sioni ${t} kwenye orodha ya ujuzi wa Antony. Unaweza kumuuliza moja kwa moja.`,
            education: 'Elimu rasmi:', learning: 'Mafunzo endelevu:', certs: (n) => `Kuna vyeti ${n}:`, certsMatch: 'Vyeti vinavyohusiana:',
            status: 'Hali', built: 'Teknolojia', guide: (t) => `Jinsi ya kuanza kutumia ${t}:`, noGuide: (t) => `Bado hakuna mwongozo wa ${t}. Ninachojua ni hiki:`,
            contact: 'Wasiliana na Antony kwa barua pepe antonyarunga8@gmail.com, WhatsApp, au fomu ya mawasiliano. Anapatikana Jumatatu hadi Jumamosi, saa 2:00 asubuhi hadi 11:30 jioni, saa za Nairobi.',
            hire: 'Antony yuko tayari kwa kazi za uhandisi wa programu na AI, miradi ya wateja na ushirikiano. Tuma ujumbe mfupi wenye lengo lako na muda unaohitaji.',
            price: 'Sina bei ya mradi mpya. Antony atakupa makadirio baada ya kuelewa ukubwa wa kazi.',
            resume: 'Wasifu (CV) haujachapishwa hapa kwa sasa. Omba nakala kupitia ukurasa wa mawasiliano.',
            studio: 'ArungaStudio ni studio ya programu iliyoanzishwa na Antony. Ni chapa tofauti na tovuti hii binafsi, na ina bidhaa, mafunzo, YouTube na jumuiya yake.',
            community: 'Ukurasa wa jumuiya wa ArungaStudio ndio unaotoa ruhusa ya kuingia Discord. Omba ruhusa huko upate mwaliko wa sasa.',
            youtube: 'Video za uhandisi za ArungaStudio ziko kwenye chaneli yake rasmi ya YouTube.',
            privateCode: 'Miradi ya wateja ni ya faragha. Unaweza kuona jinsi inavyofanya kazi kwenye maelezo ya miradi, lakini msimbo hautolewi.',
            about: 'Mimi ni msaidizi wa kutafuta majibu kwenye taarifa zilizochapishwa hapa. Mimi si modeli kubwa ya lugha, na nitakuambia nisipojua.',
            privacy: 'Mazungumzo haya hubaki kwenye kivinjari chako na hufutwa ukikifunga. Hakuna unachoandika kinachotumwa kwa seva. Ukitumia maikrofoni, kivinjari chako kinaweza kutuma sauti kwa huduma yake.',
            support: 'Antony amesaidia mifumo inayotumika kwa miaka sita: kutafuta chanzo cha matatizo, kulinganisha malipo ya M-Pesa, printa za risiti na taratibu zilizoandikwa.',
            comms: 'Antony pia hufanya kazi ya mawasiliano: hadithi za chapa ya Arunga Studio, uhamasishaji wa wanafunzi wa Open University of Kenya, na mkakati wa kidijitali na Excelerate.',
            thanks: 'Karibu. Kuna jambo lingine ungependa kujua?', bye: 'Kwaheri, asante kwa kutembelea.', hello: 'Habari! Ungependa kujua nini kuhusu kazi ya Antony?',
            unknown: 'Sijapata hilo kwenye tovuti hii, kwa hivyo sitabahatisha. Uliza kwa njia nyingine, chagua mada hapa chini, au muulize Antony moja kwa moja.',
            which: 'Unamaanisha mradi upi?', note: 'Maelezo ya miradi yameandikwa kwa Kiingereza.', view: 'Tazama', open: 'Fungua',
            chips: ['Nionyeshe miradi', 'Ana ujuzi gani?', 'Uzoefu wa kazi', 'Nitawasilianaje na Antony?'],
            follow: { project: ['Imejengwa kwa teknolojia gani?', 'Naitumiaje?', 'Miradi inayofanana'], list: ['Onyesha zaidi'], hire: ['Nitawasilianaje na Antony?'] }
        },
        fr: {
            welcome: 'Bonjour, je suis Ynot. Posez-moi vos questions sur les projets, l’expérience, les compétences ou les certificats d’Antony. Je réponds uniquement à partir de ce portfolio.',
            identity: 'Antony Arunga est ingénieur logiciel full-stack et IA à Nairobi, au Kenya, avec plus de 3 ans d’expérience professionnelle. Il est le fondateur d’ArungaStudio.',
            experience: 'Postes actuels d’Antony :', pastRoles: 'Postes précédents :', role: (e) => `${e.role}, ${e.organization} (${e.periodLabel}).`,
            projects: (n) => `Le portfolio présente ${n} projets. Voici par où commencer :`, matching: (w) => `Projets liés à ${w} :`,
            more: 'En voici d’autres :', noMore: 'C’est tout ce que j’ai à ce sujet. Souhaitez-vous poser une autre question ?',
            skills: 'Les compétences d’Antony par domaine, avec son auto-évaluation :', skillUsed: (t) => `Oui, ${t} figure parmi les compétences d’Antony.`, notListed: (t) => `Je ne vois pas ${t} dans les compétences d’Antony. Vous pouvez lui demander directement.`,
            education: 'Formation :', learning: 'Formation continue :', certs: (n) => `La bibliothèque contient ${n} certificats :`, certsMatch: 'Certificats correspondants :',
            status: 'Statut', built: 'Technologies', guide: (t) => `Pour commencer avec ${t} :`, noGuide: (t) => `Il n’y a pas encore de guide pour ${t}. Voici ce que je sais :`,
            contact: 'Vous pouvez joindre Antony par e-mail à antonyarunga8@gmail.com, sur WhatsApp ou avec le formulaire de contact. Il est disponible du lundi au samedi, de 8 h à 17 h 30, heure de Nairobi.',
            hire: 'Antony est ouvert aux postes en génie logiciel et IA, aux projets clients et aux collaborations. Envoyez un court message avec votre objectif et vos délais.',
            price: 'Je n’ai pas de tarif pour un nouveau projet. Antony pourra vous répondre une fois le périmètre connu.',
            resume: 'Le CV n’est pas publié ici pour le moment. Demandez-en une copie depuis la page de contact.',
            studio: 'ArungaStudio est le studio logiciel fondé par Antony. C’est une marque distincte de ce portfolio personnel, avec ses produits, ses parcours, sa chaîne YouTube et sa communauté.',
            community: 'La page communauté d’ArungaStudio gère l’accès au Discord. Faites-y votre demande pour recevoir l’invitation en cours.',
            youtube: 'Les vidéos d’ingénierie d’ArungaStudio sont sur sa chaîne YouTube officielle.',
            privateCode: 'Les projets clients et commerciaux sont privés. Les présentations montrent leur fonctionnement, avec les détails sensibles floutés, mais le code n’est pas partagé.',
            about: 'Je suis un assistant de recherche : je trouve les réponses dans les données publiées ici. Je ne suis pas un grand modèle de langage, et je le dis quand je ne sais pas.',
            privacy: 'Cette conversation reste dans votre onglet et disparaît quand vous le fermez. Rien de ce que vous écrivez n’est envoyé à un serveur. Avec le micro, votre navigateur peut envoyer l’audio à son propre service vocal.',
            support: 'Antony assure depuis six ans le support de systèmes en production : analyse des causes, rapprochement M-Pesa, imprimantes de reçus et procédures écrites.',
            comms: 'Antony travaille aussi dans la communication : récit de marque pour Arunga Studio, recrutement d’étudiants pour l’Open University of Kenya et stratégie numérique avec Excelerate.',
            thanks: 'Avec plaisir. Souhaitez-vous savoir autre chose ?', bye: 'Au revoir et merci de votre visite.', hello: 'Bonjour ! Que souhaitez-vous savoir sur le travail d’Antony ?',
            unknown: 'Je n’ai pas trouvé cela dans le portfolio et je préfère ne pas deviner. Reformulez, choisissez un sujet ci-dessous ou demandez à Antony.',
            which: 'De quel projet parlez-vous ?', note: 'Les descriptions des projets sont en anglais.', view: 'Voir', open: 'Ouvrir',
            chips: ['Montrez-moi les projets', 'Quelles sont ses compétences ?', 'Expérience actuelle', 'Comment contacter Antony ?'],
            follow: { project: ['Avec quelles technologies ?', 'Comment l’utiliser ?', 'Projets similaires'], list: ['Montrez-en plus'], hire: ['Comment contacter Antony ?'] }
        },
        es: {
            welcome: 'Hola, soy Ynot. Pregúntame por los proyectos, la experiencia, las habilidades o los certificados de Antony. Respondo solo con la información de este portafolio.',
            identity: 'Antony Arunga es ingeniero de software full-stack y de IA en Nairobi, Kenia, con más de 3 años de experiencia profesional. Es el fundador de ArungaStudio.',
            experience: 'Puestos actuales de Antony:', pastRoles: 'Puestos anteriores:', role: (e) => `${e.role}, ${e.organization} (${e.periodLabel}).`,
            projects: (n) => `El portafolio incluye ${n} proyectos. Puedes empezar por estos:`, matching: (w) => `Proyectos relacionados con ${w}:`,
            more: 'Aquí tienes más:', noMore: 'Eso es todo lo que tengo sobre esto. ¿Quieres preguntar otra cosa?',
            skills: 'Las habilidades de Antony por área, con su propia valoración:', skillUsed: (t) => `Sí, ${t} aparece entre las habilidades de Antony.`, notListed: (t) => `No veo ${t} entre las habilidades de Antony. Puedes preguntárselo directamente.`,
            education: 'Educación formal:', learning: 'Aprendizaje continuo:', certs: (n) => `Hay ${n} certificados en la biblioteca:`, certsMatch: 'Certificados relacionados:',
            status: 'Estado', built: 'Tecnologías', guide: (t) => `Cómo empezar con ${t}:`, noGuide: (t) => `Todavía no hay guía para ${t}. Esto es lo que sé:`,
            contact: 'Puedes escribir a Antony a antonyarunga8@gmail.com, por WhatsApp o con el formulario de contacto. Está disponible de lunes a sábado, de 8:00 a 17:30, hora de Nairobi.',
            hire: 'Antony está abierto a puestos de ingeniería de software e IA, proyectos de clientes y colaboraciones. Envía un mensaje breve con tu objetivo y tus plazos.',
            price: 'No tengo precios para un proyecto nuevo. Antony puede darte una cifra cuando conozca el alcance.',
            resume: 'El currículum no está publicado aquí por ahora. Pide una copia desde la página de contacto.',
            studio: 'ArungaStudio es el estudio de software que fundó Antony. Es una marca distinta de este portafolio personal, con sus productos, rutas de aprendizaje, canal de YouTube y comunidad.',
            community: 'La página de comunidad de ArungaStudio gestiona el acceso a Discord. Solicita acceso allí para recibir la invitación vigente.',
            youtube: 'Los videos de ingeniería de ArungaStudio están en su canal oficial de YouTube.',
            privateCode: 'Los proyectos comerciales y de clientes son privados. Las presentaciones muestran cómo funcionan, con los datos sensibles difuminados, pero el código no se comparte.',
            about: 'Soy un asistente de búsqueda: encuentro respuestas en la información publicada aquí. No soy un gran modelo de lenguaje y te aviso cuando no sé algo.',
            privacy: 'Esta conversación se queda en tu pestaña y se borra al cerrarla. Nada de lo que escribes se envía a un servidor. Si usas el micrófono, tu navegador puede enviar el audio a su propio servicio de voz.',
            support: 'Antony lleva seis años dando soporte a sistemas en producción: análisis de causas, conciliación de M-Pesa, impresoras de recibos y procedimientos escritos.',
            comms: 'Antony también trabaja en comunicación: narrativa de marca para Arunga Studio, captación de estudiantes para la Open University of Kenya y estrategia digital con Excelerate.',
            thanks: 'De nada. ¿Quieres saber algo más?', bye: 'Adiós y gracias por tu visita.', hello: '¡Hola! ¿Qué te gustaría saber sobre el trabajo de Antony?',
            unknown: 'No encontré eso en el portafolio y prefiero no adivinar. Reformula la pregunta, elige un tema o pregúntale directamente a Antony.',
            which: '¿A qué proyecto te refieres?', note: 'Las descripciones de los proyectos están en inglés.', view: 'Ver', open: 'Abrir',
            chips: ['Muéstrame los proyectos', '¿Qué habilidades tiene?', 'Experiencia actual', '¿Cómo contacto a Antony?'],
            follow: { project: ['¿Con qué tecnologías?', '¿Cómo se usa?', 'Proyectos similares'], list: ['Muéstrame más'], hire: ['¿Cómo contacto a Antony?'] }
        }
    };

    // Phrases are matched on text without accents. Order matters: specific before general.
    const INTENTS = [
        ['privacy', /\b(privacy|do you (store|save|record)|my data|faragha|confidentialite|vie privee|privacidad)\b/],
        ['about', /\b(are you (an? )?(ai|bot|robot|human|real|chatgpt|gpt)|who are you|what are you|what can you do|wewe ni nani|qui es tu|qui etes vous|quien eres|que puedes hacer)\b/],
        ['similar', /\b(similar|like (it|this|that)|related projects?|inayofanana|zinazofanana|similaires?|similares|parecidos?)\b/],
        ['more', /^(more|show( me)? more|next|others?|another( one)?|anything else|zaidi|onyesha zaidi|mingine|encore|plus|montrez( en|-en)? plus|autres?|mas|muestrame mas|otros?)\b/],
        ['price', /\b(price|pricing|cost|rates?|charge|quote|budget|how much|bei|gharama|prix|tarifs?|cout|combien|precios?|cuanto|tarifas?|coste)\b/],
        ['resume', /\b(resume|cv|curriculum|wasifu)\b/],
        ['community', /\b(discord|community access|join (the |your )?community|jumuiya|communaute|comunidad)\b/],
        ['youtube', /\b(youtube|videos?|channel|chaneli|chaine|canal)\b/],
        ['privateCode', /\b(source code|private (code|repo\w*)|get the code|msimbo|code source|codigo fuente)\b/],
        ['hire', /\b(hire|hiring|recruit\w*|job offer|available|availability|open to|work (with|together)|collaborat\w*|freelance|ajiri|kuajiri|fanya kazi na\w*|embaucher|recruter|disponible|collaborer|contratar|colaborar)\b/],
        ['contact', /\b(contact\w*|reach|e-?mail|phone|whatsapp|call him|message him|talk to|wasilian\w*|nitawasilianaje|mawasiliano|barua pepe|contacter|joindre|contacto|escribir|telefono)\b/],
        ['guide', /\b(how (do|can|to|does)\b.*\b(use|start|run|install|set ?up|try|work|order|play)|user guides?|guides?|tutorial|troubleshoot\w*|mwongozo|naitumiaje|natumiaje|kutumia|comment (l'?)?(utiliser|installer|demarrer)|mode d'emploi|como (se )?(usa|uso|instal\w*|empez\w*)|guia)\b/],
        ['tech', /\b(built with|made with|tech(nology|nologies)?( stack)?|stack|what language|teknolojia|imejengwa|technologies?|tecnologias?)\b/],
        ['certs', /\b(certificat\w*|certified|credentials?|vyeti|cheti|certificados?|certificaciones)\b/],
        ['education', /\b(educat\w*|stud(y|ied|ies|ying)|degree|university|school|learning|training|courses?|elimu|shule|chuo|masomo|mafunzo|formation|etudes|universite|diplome|educacion|estudi\w*|universidad|formacion)\b/],
        ['support', /\b(technical support|support experience|root cause|troubleshooting experience|reconcil\w*|msaada wa kiufundi|soporte)\b/],
        ['comms', /\b(communications?|storytelling|marketing|digital strategy|mawasiliano ya umma|comunicacion|strategie numerique)\b/],
        ['studio', /\b(arunga ?studio|studio|your company|his company|founder|founded)\b/],
        ['experience', /\b(experience|jobs?|roles?|employ\w*|career|worked|works? (at|for)|internships?|uzoefu|kazi za|ajira|carriere|postes?|emplois?|experiencia|trabajo|trabaja|puestos?|empleos?)\b/],
        ['skills', /\b(skills?|good at|strengths?|expertise|does he (know|use)|can he|know\w*|ujuzi|anajua|competences?|sait il|habilidades?|sabe)\b/],
        ['projects', /\b(projects?|portfolio|apps?|websites?|products?|built|build|made|work samples?|miradi|mradi|projets?|proyectos?|aplicaciones)\b/],
        ['thanks', /\b(thanks?|thank you|thx|asante|shukrani|merci|gracias)\b/],
        ['bye', /\b(bye|goodbye|see you|kwaheri|au revoir|adios|hasta luego)\b/],
        ['identity', /\b(who is|about antony|about him|tell me about (antony|him)|introduce|antony ni nani|ni nani|qui est|quien es)\b/],
        ['hello', /^(hi|hey|hello|good (morning|afternoon|evening)|habari|jambo|mambo|hujambo|sasa|bonjour|salut|hola|buen[ao]s)\b/]
    ];

    const LANG_HINTS = {
        sw: /\b(habari|jambo|mambo|miradi|mradi|ujuzi|uzoefu|nionyeshe|nitawasilianaje|asante|wewe|nani|vyeti|elimu|kwaheri|naitumiaje|gani|kuhusu|onyesha)\b/,
        fr: /\b(bonjour|salut|merci|projets?|competences|quelles?|montrez|comment|qui est|avec|parlez|experience actuelle|vous|est ce)\b/,
        es: /\b(hola|gracias|proyectos?|habilidades|muestrame|como|quien|cuales|experiencia|puedes|tiene|donde|que)\b/
    };

    const STOP = new Set(('a an and are about any at be can did do does for from give has have he him his how i in is it its me my of on or please show tell '
        + 'that the their them there these they this to us was we what when where which who will with would you your antony arunga use uses used using '
        + 'project projects app apps built build made know skill skills experience experienced work works worked working something anything some all more website websites site system systems platform platforms '
        + 'na ya wa kwa ni za la cha le les des de du un une et en avec que el los las una con para por y sobre').split(' '));

    const plain = (text) => String(text ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’`]/g, "'");
    const tokens = (text) => (plain(text).match(/[a-z0-9]+(?:[.+#][a-z0-9+#]*)*/g) || []).map((t) => t.replace(/\.$/, '')).filter((t) => t.length > 1 && !STOP.has(t));
    const stem = (t) => (t.length > 4 ? t.replace(/(ies)$/, 'y').replace(/([^s])s$/, '$1') : t);

    function detectLanguage(text, fallback) {
        const t = plain(text);
        const score = Object.entries(LANG_HINTS).map(([lang, re]) => [lang, (t.match(new RegExp(re.source, 'g')) || []).length]).sort((a, b) => b[1] - a[1]);
        if (score[0][1] >= 2 || (score[0][1] === 1 && t.split(/\s+/).length <= 4 && score[1][1] === 0)) return score[0][0];
        return /\b(what|who|how|which|show|tell|does|do|the|you|is|are|he|his|can|for|with|my|any)\b/.test(t) ? 'en' : fallback;
    }

    // Words people use for each project category, beyond its key in the registry.
    const FILTER_WORDS = {
        aiml: 'ai ml machine learning', fullstack: 'full stack web', business: 'business', security: 'security cybersecurity cyber', ecommerce: 'ecommerce shop commerce',
        hospitality: 'hospitality restaurant hotel bar', devtools: 'developer tools', os: 'operating os', cloud: 'cloud devops'
    };

    function createYnot({ get, config = {} }) {
        const studio = config.ARUNGASTUDIO || {};

        /** Everything searchable, with a weight per field. Rebuilt so CMS edits count. */
        function index() {
            const docs = [];
            const add = (kind, row, fields) => {
                const terms = new Map();
                fields.forEach(([text, weight]) => tokens(Array.isArray(text) ? text.join(' ') : text).map(stem).forEach((t) => terms.set(t, Math.max(terms.get(t) || 0, weight))));
                docs.push({ kind, row, terms });
            };
            get('project').forEach((r) => add('project', r, [[r.title, 6], [r.slug.replace(/-/g, ' '), 5], [r.technologies, 3], [r.category, 3], [(r.filters || []).map((f) => FILTER_WORDS[f] || f), 2], [r.summary, 1]]));
            get('experience').forEach((r) => add('experience', r, [[r.organization, 6], [r.role, 3], [r.technologies, 2], [r.description, 1], [r.achievements, 1]]));
            get('certification').forEach((r) => add('certification', r, [[r.provider, 5], [r.title, 5], [r.category, 3], [r.skills, 2]]));
            get('education').forEach((r) => add('education', r, [[r.institution, 6], [r.program, 3], [r.skills, 2]]));
            get('learning').forEach((r) => add('learning', r, [[r.organization, 5], [r.program, 4], [r.skills, 2]]));
            get('skill').forEach((r) => add('skill', r, [[r.title, 5], [r.technologies, 5], [r.summary, 1]]));
            return docs;
        }

        function search(query, kinds) {
            const docs = index().filter((d) => !kinds || kinds.includes(d.kind));
            const words = [...new Set(tokens(query).map(stem))];
            const idf = Object.fromEntries(words.map((w) => [w, Math.log(1 + docs.length / (1 + docs.filter((d) => d.terms.has(w)).length))]));
            return docs.map((d) => ({ ...d, score: words.reduce((s, w) => s + (d.terms.get(w) || 0) * idf[w], 0), hits: words.filter((w) => d.terms.has(w)) }))
                .filter((d) => d.score > 0).sort((a, b) => b.score - a.score);
        }

        /** A project the question names outright, for example "Cheers Hotel". */
        function named(kind, query, field) {
            const words = new Set(tokens(query).map(stem));
            let best = null;
            get(kind).forEach((row) => {
                const generic = /^(platform|app|web|website|system|and|record|sale|hotel|school|university|foundation|development|professional|soft|ai|digital|mobile|community|learning|tour|portfolio|pos|inventory|management|studio)$/;
                const name = [...new Set(tokens(row[field]).map(stem))];
                const strong = name.filter((n) => !generic.test(n) && words.has(n)).reduce((sum, n) => sum + (/^(home|link|next|door|east|open|bar|cafe)$/.test(n) ? .5 : 1), 0);
                const weak = name.filter((n) => words.has(n)).length;
                const score = strong * 3 + weak + (weak === name.length ? 2 : 0);
                if ((strong >= 1 || (weak >= 2 && weak === name.length)) && (!best || score > best.score)) best = { row, score };
            });
            return best && best.row;
        }

        const projectLinks = (p, t) => [
            { label: `${t.view}: ${p.title}`, url: `projects/${p.slug}.html` },
            ...(p.walkthrough ? [{ label: 'Walkthrough', url: `walkthrough.html?slug=${p.walkthrough}` }] : []),
            ...(p.guide ? [{ label: 'User guide', url: `guides.html#${p.guide}` }] : []),
            ...(p.links || []).filter((l) => p.visibility !== 'private' || !/github\.com/i.test(l.url)).map((l) => ({ label: l.label, url: l.url }))];

        const LINKS = {
            contact: () => [{ label: 'Contact form', url: 'contact.html' }, { label: 'WhatsApp', url: `https://wa.me/${config.WHATSAPP_PHONE}` }, { label: 'Email', url: `mailto:${config.EMAIL}` }],
            hire: () => [{ label: 'Contact form', url: 'contact.html?topic=hiring' }, { label: 'LinkedIn', url: (config.SOCIAL || {}).LINKEDIN }],
            price: () => [{ label: 'Contact form', url: 'contact.html?topic=project' }],
            resume: () => [{ label: 'Contact form', url: 'contact.html?topic=hiring' }],
            studio: () => [{ label: 'ArungaStudio', url: studio.HOME }, { label: 'YouTube', url: studio.YOUTUBE }, { label: 'Community', url: studio.COMMUNITY }],
            community: () => [{ label: 'Request community access', url: studio.COMMUNITY }],
            youtube: () => [{ label: 'YouTube', url: studio.YOUTUBE }],
            privateCode: () => [{ label: 'Walkthroughs', url: 'walkthroughs.html' }],
            support: () => [{ label: 'Support & systems', url: 'support.html' }],
            comms: () => [{ label: 'Communications', url: 'communications.html' }],
            identity: () => [{ label: 'About Antony', url: 'about.html' }],
            about: () => [], privacy: () => [], thanks: () => [], bye: () => [], hello: () => []
        };

        /**
         * @param {string} question
         * @param {{lang?: string, auto?: boolean, project?: string, list?: string[], shown?: number}} context
         * @returns {{text: string, items: Array, links: Array, chips: string[], context: object, intent: string}}
         */
        function ask(question, context = {}) {
            const lang = context.auto === false ? context.lang || 'en' : detectLanguage(question, context.lang || 'en');
            const t = TEXT[lang];
            const q = plain(question);
            const intent = (INTENTS.find(([, re]) => re.test(q)) || ['none'])[0];
            const last = context.project && get('project').find((p) => p.slug === context.project);
            const reply = (text, extra = {}) => ({
                text, items: [], links: [], chips: t.chips, intent, ...extra,
                context: { lang, auto: context.auto, project: context.project, ...(extra.context || {}) }
            });
            const list = (heading, rows, extra = {}) => {
                const slice = rows.slice(0, 4);
                return reply(heading, {
                    items: slice.map((p) => ({ title: p.title, text: p.summary, url: `projects/${p.slug}.html` })),
                    chips: [...(rows.length > 4 ? t.follow.list : []), ...t.chips.slice(1)], ...extra,
                    context: { list: rows.map((r) => r.slug), shown: slice.length, project: slice.length === 1 ? slice[0].slug : undefined }
                });
            };
            const describe = (p, heading = '') => reply([heading, `${p.title}: ${p.summary}`, `${t.status}: ${p.status}. ${t.built}: ${(p.technologies || []).join(', ')}.`, t.note].filter(Boolean).join('\n'),
                { links: projectLinks(p, t), chips: t.follow.project, context: { project: p.slug } });

            const project = named('project', question, 'title');
            const pronoun = /\b(it|that|this|one|its|hii|huo|hiyo|le|la|lo|l'|ce|cela|eso|ese|esto|usa)\b/.test(q) || tokens(question).length <= 2;
            const subject = project || (pronoun ? last : null);

            if (intent === 'more') {
                const rows = (context.list || []).map((s) => get('project').find((p) => p.slug === s)).filter(Boolean).slice(context.shown || 0);
                if (!rows.length) return reply(t.noMore);
                const next = list(t.more, rows);
                next.context.list = context.list;
                next.context.shown = (context.shown || 0) + Math.min(4, rows.length);
                if (next.context.shown >= context.list.length) next.chips = t.chips;
                return next;
            }
            if (intent === 'similar' && subject) {
                const rows = search([subject.category, ...(subject.technologies || []), ...(subject.filters || [])].join(' '), ['project']).map((d) => d.row).filter((r) => r.slug !== subject.slug).slice(0, 4);
                return list(t.matching(subject.title), rows);
            }
            if (['privacy', 'about', 'price', 'resume', 'community', 'youtube', 'privateCode', 'thanks', 'bye'].includes(intent) && !(intent === 'community' && project)) {
                return reply(t[intent], { links: LINKS[intent]() });
            }
            if (intent === 'guide') {
                if (!subject) return reply(t.which, { chips: get('guide').slice(0, 4).map((g) => g.title) , context: { project: undefined } });
                const guide = get('guide').find((g) => g.project === subject.slug);
                if (!guide) return describe(subject, t.noGuide(subject.title));
                return reply([t.guide(subject.title), ...guide.gettingStarted.map((s, i) => `${i + 1}. ${s}`), t.note].filter(Boolean).join('\n'),
                    { links: [{ label: 'User guide', url: `guides.html#${guide.slug}` }], chips: t.follow.project, context: { project: subject.slug } });
            }
            if (intent === 'tech' && subject) return describe(subject);
            if (intent === 'tech' && !tokens(question).filter((w) => !/^(tech|stack|teknolojia|technolog|tecnolog|imejengwa|gani|cual|quel)/.test(w)).length) return reply(t.which);
            if (project && !['experience', 'certs', 'education'].includes(intent)) return describe(project);

            const organisation = named('experience', question, 'organization');
            if (organisation && !['certs', 'education'].includes(intent) && !(intent === 'studio')) {
                return reply([t.role(organisation), organisation.description].join('\n'), { links: [{ label: `${t.view}: ${organisation.organization}`, url: `about.html#role-${organisation.slug}` }], context: { project: undefined } });
            }
            if (intent === 'certs') {
                const found = search(question.replace(/certificat\w*|credentials?/gi, ''), ['certification'])
                    .filter((d, i, all) => d.score > 2 && d.score >= all[0].score * .45).map((d) => d.row);
                const rows = (found.length ? found : get('certification')).slice(0, 5);
                return reply(found.length ? t.certsMatch : t.certs(get('certification').length), {
                    items: rows.map((c) => ({ title: c.title, text: `${c.provider}, ${c.issuedLabel}`, url: `certifications.html#${c.slug}` })), links: [{ label: 'Certifications', url: 'certifications.html' }]
                });
            }
            if (intent === 'education') {
                return reply(t.education, {
                    items: [...get('education').map((e) => ({ title: e.institution, text: `${e.program}. ${e.status}. ${e.period}`, url: 'about.html#education' })),
                        ...get('learning').map((l) => ({ title: `${l.organization}: ${l.program}`, text: `${l.type}. ${l.period}`, url: 'about.html#learning' }))]
                });
            }
            if (['contact', 'hire', 'support', 'comms', 'studio'].includes(intent)) return reply(t[intent], { links: LINKS[intent](), chips: intent === 'hire' ? [...t.follow.hire, ...t.chips.slice(0, 2)] : t.chips });

            const matches = search(question);
            const strong = matches.filter((d) => d.kind === 'project' && d.score >= matches[0].score * .35 && d.score > 2);
            const technology = get('skill').flatMap((s) => s.technologies.map((name) => ({ name, skill: s }))).find(({ name }) => {
                const words = tokens(name).map(stem);
                const asked = new Set(tokens(question).map(stem));
                return words.length && words.some((w) => w.length > 2 && asked.has(w));
            });
            const asked = tokens(question).filter((w) => !/^(know|ujuzi|gani|competence|quelle|sont|ses|habilidad|main|key|best|good|strength|expertise|anajua|sait|sabe|tiene|cual)/.test(w));
            if (intent === 'skills' && !technology && asked.length && !matches.length) return reply(t.notListed(asked.join(' ')), { links: [{ label: 'All skills', url: 'about.html#skills' }] });
            const covered = strong[0] && strong[0].hits.length > new Set(tokens(question).map(stem)).size / 2;
            const topic = technology ? technology.name : (strong[0] && strong[0].hits.map((h) => (h.length < 4 ? h.toUpperCase() : h)).join(' '));

            if (intent === 'skills' && technology) {
                return { ...list([t.skillUsed(technology.name), strong.length ? t.matching(technology.name) : ''].filter(Boolean).join(' '), strong.map((d) => d.row)), intent };
            }
            if (intent === 'experience' && !(strong.length && technology)) {
                const roles = get('experience');
                const now = roles.filter((r) => r.current);
                const past = /\b(past|previous|earlier|before|former|awali|precedent\w*|anterior\w*)\b/.test(q);
                return reply(past ? t.pastRoles : t.experience, {
                    items: (past ? roles.filter((r) => !r.current) : now).map((r) => ({ title: `${r.role}, ${r.organization}`, text: r.periodLabel, url: `about.html#role-${r.slug}` })), links: [{ label: 'About Antony', url: 'about.html#experience' }]
                });
            }
            if (strong.length && (technology || covered)) {
                if (strong.length === 1) return describe(strong[0].row);
                return list(t.matching(topic), strong.map((d) => d.row));
            }
            if (intent === 'skills' || (technology && intent === 'none')) {
                return reply(technology ? t.skillUsed(technology.name) : t.skills, {
                    items: technology ? [{ title: technology.skill.title, text: technology.skill.technologies.join(', '), url: 'about.html#skills' }]
                        : get('skill').slice(0, 8).map((s) => ({ title: `${s.title} (${s.level})`, text: s.technologies.join(', '), url: 'about.html#skills' })),
                    links: [{ label: 'All skills', url: 'about.html#skills' }]
                });
            }
            if (intent === 'projects' && tokens(question).filter((w) => !/^(featured|best|top|main|recent|latest|miradi|nionyeshe|montrez|moi|projet|muestrame|proyecto)s?$/.test(w) && !/^(projet|proyecto)/.test(w)).length === 0) {
                const rows = get('project');
                return { ...list(t.projects(rows.length), [...rows.filter((p) => p.pinned), ...rows.filter((p) => p.featured && !p.pinned), ...rows.filter((p) => !p.featured && !p.pinned)]), intent };
            }
            if (['identity', 'hello'].includes(intent)) return reply(t[intent], { links: LINKS[intent]() });
            return reply(t.unknown, { intent: 'unknown', links: [{ label: 'Contact form', url: 'contact.html' }] });
        }

        return { ask, welcome: (lang) => TEXT[lang].welcome, chips: (lang) => TEXT[lang].chips };
    }

    global.YnotEngine = { createYnot, detectLanguage, LANGS };
})(window);
