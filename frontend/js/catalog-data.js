/**
 * Projects, certifications, skills, learning, user guides, SEO text and settings.
 * Single source for every page, for the Ynot assistant and for the CMS seed.
 * After editing, run `node scripts/build_seed.mjs`. Facts were checked against each
 * repository's README on 28 December 2026: see docs/CONTENT_CORRECTIONS.md.
 */
(function (global) {
    'use strict';

    const GH = 'https://github.com/antonyarunga8-hub/';
    const IMG = 'assets/images/';
    const code = (repo) => ({ label: 'View code', url: GH + repo });
    const pics = (rows) => rows.map(([src, caption]) => ({ src: IMG + src, caption }));
    const steps = (rows) => rows.map(([title, text]) => ({ title, text }));

    const PROJECTS = [
        {
            slug: 'arungastudio-platform', title: 'ArungaStudio Web Platform', featured: true, pinned: true,
            category: 'Full-stack web', filters: ['web', 'saas', 'arungastudio'], status: 'Live',
            summary: 'The official home of ArungaStudio: software and web products, case studies, community, and a Global Learning Pathways portal for certifications and courses.',
            technologies: ['MongoDB', 'Express.js', 'React', 'Node.js'],
            image: IMG + 'arungastudio-home-desktop.webp', logo: IMG + 'arungastudio-logo.png', icon: 'fa-cubes',
            gallery: pics([['arungastudio-home-desktop.webp', 'ArungaStudio home page on desktop'], ['arungastudio-home-mobile.webp', 'ArungaStudio home page on mobile']]),
            links: [{ label: 'Visit platform', url: 'https://arunga-studio.web.app/' }]
        },
        {
            slug: 'cheers-hotel-pos', title: 'Cheers Hotel Sales & Records POS', featured: true, pinned: true,
            category: 'POS & operations', filters: ['mobile', 'saas', 'pos'], status: 'In daily use',
            summary: 'Replaced a hotel’s manual receipt book. Staff take orders at the Windows till or on Android phones, records sync in real time and receipts print over the LAN.',
            technologies: ['Flutter', 'Dart', 'Firebase', 'ESC/POS printing'],
            image: IMG + 'cheers-pos-new-order.webp', icon: 'fa-receipt',
            gallery: pics([['cheers-pos-login.webp', 'Sign-in with shift PIN'], ['cheers-pos-dashboard.webp', 'Dashboard and live orders'], ['cheers-pos-new-order.webp', 'New order'], ['cheers-pos-menu-management.webp', 'Menu management'], ['cheers-pos-analytics.webp', 'Sales analytics']]),
            walkthrough: 'cheers-hotel-pos', guide: 'cheers-hotel-pos', links: [],
            privacy: 'Private client system. Sensitive details are blurred.'
        },
        {
            slug: 'arunga-bar-pos', title: 'Arunga Bar POS & Inventory', featured: true, pinned: false,
            category: 'POS & operations', filters: ['mobile', 'saas', 'pos'], status: 'Delivered',
            summary: 'Point of sale, stock tracking, reservations and automated shift closeouts for a hospitality client, with a sealed daily ledger and CSV export.',
            technologies: ['Flutter', 'Dart', 'Firebase', 'Role-based access'],
            image: IMG + 'arunga-bar-pos-register.webp', icon: 'fa-cash-register',
            gallery: pics([['arunga-bar-pos-terminal-lock.webp', 'PIN-locked terminal'], ['arunga-bar-pos-register.webp', 'Register with low-stock flags'], ['arunga-bar-pos-analytics.webp', 'Monthly analytics and sealed ledger']]),
            walkthrough: 'arunga-bar-pos', guide: 'arunga-bar-pos', links: [],
            privacy: 'Private client system. Sensitive details are blurred.'
        },
        {
            slug: 'ai4smes-africa', title: 'AI4SMEs Africa', featured: true, pinned: true,
            category: 'AI & business', filters: ['aiml', 'saas', 'web'], status: 'Early demo',
            summary: 'An early browser demo of an operating system for small businesses: invoices, sales leads, marketing drafts and customer replies in one workspace. No AI model is connected yet. Antony is Co-Founder and CTO.',
            technologies: ['React 18', 'Vite', 'Tailwind CSS', 'Recharts', 'Playwright'],
            image: IMG + 'ai4smes-africa-logo.webp', imageFit: 'contain', imageBg: '#ffffff', icon: 'fa-robot',
            gallery: pics([['ai4smes-africa-logo.webp', 'AI4SMEs Africa']]), guide: 'ai4smes-africa', links: [code('AI4SMES')]
        },
        {
            slug: 'wild-safari-tours', title: 'Wild Safari Tours', featured: true, pinned: false,
            category: 'Travel & booking', filters: ['web'], status: 'Completed',
            summary: 'Safari tour company platform with tour packages and booking, a React staff portal and a serverless Firebase backend, covered by unit, emulator and browser tests.',
            technologies: ['HTML5', 'CSS3', 'JavaScript', 'Firebase', 'React staff portal'],
            image: IMG + 'opt/safari-platform.webp', logo: IMG + 'wild-safari-tours-logo.webp', icon: 'fa-compass',
            gallery: pics([['opt/safari-platform.webp', 'Safari tour company platform home page'], ['wild-safari-tours-logo.webp', 'Wild Safari Tours logo']]),
            guide: 'wild-safari-tours', links: [code('Safari-tour-company-')]
        },
        {
            slug: 'lmonde-cafe', title: 'Lmonde Cafe', featured: true, pinned: false,
            category: 'Hospitality & commerce', filters: ['web', 'pos'], status: 'Completed',
            summary: 'Restaurant website and ordering app with menu customisation, checkout, table reservations and a staff portal that includes a kitchen display.',
            technologies: ['Next.js 14', 'React 18', 'TypeScript', 'Tailwind CSS', 'Firebase'],
            image: IMG + 'opt/lmonde-cafe-1.webp', icon: 'fa-mug-hot',
            gallery: pics([['opt/lmonde-cafe-1.webp', 'Lmonde Cafe home page'], ['opt/lmonde-cafe-2.webp', 'About Lmonde Cafe']]),
            guide: 'lmonde-cafe', links: [code('Lemonde-cafe-web-app')]
        },
        {
            slug: 'arungastudio-dev-studio-ide', title: 'ArungaStudio Dev Studio IDE', featured: true, pinned: false,
            category: 'Developer tool', filters: ['web', 'saas', 'arungastudio'], status: 'In development',
            summary: 'A developer workspace in the ArungaStudio range. Accounts, organisations, roles and projects work locally today; the code editor itself is still to be built.',
            technologies: ['React 19', 'Vite', 'Express 5', 'SQLite'], icon: 'fa-code', gallery: [],
            walkthrough: 'arungastudio-dev-studio-ide',
            links: [{ label: 'Product page', url: 'https://arunga-studio.web.app/products' }, { label: 'Checkout', url: 'https://arunga-studio.web.app/checkout' }]
        },
        {
            slug: 'arungastudio-home-link', title: 'ArungaStudio Home Link', featured: true, pinned: false,
            category: 'Network platform', filters: ['web', 'saas', 'arungastudio'], status: 'Working prototype',
            summary: 'Remote home Wi-Fi monitoring through an outbound gateway agent. The first slice works end to end against a simulated gateway; it is not deployed.',
            technologies: ['React', 'TypeScript', 'Express 5', 'MongoDB', 'Go agent'], icon: 'fa-wifi', gallery: [],
            walkthrough: 'arungastudio-home-link', links: [], privacy: 'Shown as a private walkthrough.'
        },
        {
            slug: 'dwell-east', title: 'Dwell East', featured: true, pinned: false,
            category: 'Real estate', filters: ['web', 'mobile', 'saas'], status: 'Development build',
            summary: 'Property listings, search and enquiries for the Kenyan market, on web and mobile. It is a development build: not deployed, with payments switched off.',
            technologies: ['Next.js 16', 'Expo', 'Firebase', 'M-Pesa Daraja design'], icon: 'fa-house', gallery: [],
            walkthrough: 'dwell-east', links: [], privacy: 'Shown as a private walkthrough.'
        },
        {
            slug: 'ubbaga-foundation', title: 'Ubbaga Foundation', featured: true, pinned: false,
            category: 'Non-profit', filters: ['web'], status: 'Completed',
            summary: 'Website for a foundation working in community education, youth empowerment and ethical leadership, with M-Pesa donations and an admin portal.',
            technologies: ['PHP 8', 'MySQL', 'M-Pesa API', 'JavaScript'], icon: 'fa-hand-holding-heart', gallery: [], links: [],
            privacy: 'The repository is private.'
        },
        {
            slug: 'swipe-next-door', title: 'Swipe Next Door', featured: true, pinned: false,
            category: 'Community app', filters: ['mobile', 'community'], status: 'Public repository',
            summary: 'A residents-only matching app for Qwetu and Qejani student housing. A key card check gates access, and a FastAPI service ranks the feed.',
            technologies: ['Flutter', 'Firebase', 'TypeScript', 'FastAPI', 'Redis'], icon: 'fa-id-card', gallery: [],
            guide: 'swipe-next-door', links: [code('Swipe-Next-Door')]
        },
        {
            slug: 'marketplace', title: 'Marketplace (ApseShopping)', featured: true, pinned: false,
            category: 'E-commerce', filters: ['web', 'saas'], status: 'Live demo',
            summary: 'Multi-vendor shop with retail, wholesale and services pages, cart, wishlist, protected routes and an admin panel.',
            technologies: ['React', 'Vite', 'React Router', 'Context API', 'Web Crypto'], icon: 'fa-store', gallery: [],
            guide: 'marketplace', links: [{ label: 'Live demo', url: 'https://apseshopping-react.vercel.app' }, code('react-webapp')]
        },
        {
            slug: 'community-forum-platform', title: 'Community Forum Platform', featured: true, pinned: false,
            category: 'Community', filters: ['web', 'saas', 'community'], status: 'Private walkthrough',
            summary: 'Topic categories, threaded replies, search, member profiles, moderation queues and admin controls.',
            technologies: ['React', 'REST API', 'Role-based access', 'Moderation'], icon: 'fa-comments', gallery: [],
            walkthrough: 'community-forum-platform', links: [], privacy: 'Shown as a private walkthrough.'
        },
        {
            slug: 'global-education-platform', title: 'Global Education Platform', featured: false, pinned: false,
            category: 'Education', filters: ['web'], status: 'Completed',
            summary: 'Connects students with internships, workshops and masterclasses, with registration, employer partnerships, educator tools and pathway tracking.',
            technologies: ['HTML5', 'JavaScript', 'Tailwind CSS', 'Firebase'],
            image: IMG + 'opt/global-education-1.webp', icon: 'fa-graduation-cap',
            gallery: pics([['opt/global-education-1.webp', 'Global Education Platform home page'], ['opt/global-education-2.webp', 'About the platform']]),
            links: [code('global-education-platform')]
        },
        {
            slug: 'growai', title: 'GrowAI', featured: false, pinned: false,
            category: 'AI & growth', filters: ['aiml', 'saas', 'web', 'mobile'], status: 'Active',
            summary: 'Tools for content creators: captions, ideas, growth plans, scheduling, reply templates, link-in-bio pages and analytics, on web and Flutter mobile.',
            technologies: ['Next.js 14', 'TypeScript', 'Flutter', 'Prisma', 'GPT-4o', 'Stripe'], icon: 'fa-seedling', gallery: [],
            guide: 'growai', links: [code('growai-saas')]
        },
        {
            slug: 'securepay-fintech', title: 'SecurePay Fintech', featured: false, pinned: false,
            category: 'Fintech', filters: ['web', 'mobile', 'saas'], status: 'Completed',
            summary: 'Money management for individuals and small businesses: multi-currency wallet, bill payments, invoicing, payroll and a developer API portal.',
            technologies: ['Flutter', 'Node.js functions', 'Firebase', 'M-Pesa Daraja'], icon: 'fa-shield-alt', gallery: [],
            guide: 'securepay-fintech', links: [{ label: 'Live demo', url: 'https://secure-pay-woad.vercel.app' }, code('securepay-fintech')]
        },
        {
            slug: 'mobile-learning-app', title: 'Mobile Learning App', featured: false, pinned: false,
            category: 'Education', filters: ['mobile'], status: 'Completed',
            summary: 'Course discovery, enrolment, progress tracking and achievements in Flutter. Built with Excelerate Team 4; Antony built the badges, certificates and edit-profile screens.',
            technologies: ['Flutter', 'Dart', 'Provider'], icon: 'fa-mobile-alt', gallery: [],
            guide: 'mobile-learning-app', links: [code('mobile-learning-app')]
        },
        {
            slug: 'studocorp-transit', title: 'StudoCorp Transit', featured: false, pinned: false,
            category: 'Transport', filters: ['web', 'saas'], status: 'Active',
            summary: 'School travel tracking for Kenyan high schools, keeping students, parents and administrators informed during term breaks.',
            technologies: ['HTML5', 'CSS3', 'JavaScript', 'Netlify'], icon: 'fa-bus', gallery: [], links: [code('studocorp')]
        },
        {
            slug: 'kolman-grains', title: 'Kolman Grains', featured: false, pinned: false,
            category: 'Corporate website', filters: ['web'], status: 'Client website',
            summary: 'Corporate website for a grain storage, monitoring and drying company, with a working enquiry form and automated browser tests.',
            technologies: ['HTML5', 'CSS3', 'JavaScript', 'Netlify'], icon: 'fa-seedling', gallery: [], links: [code('kolman-grains')]
        },
        {
            slug: 'twc-signatures', title: 'TWC Email Signatures', featured: false, pinned: false,
            category: 'Brand tooling', filters: ['web'], status: 'Completed',
            summary: 'HTML email signature system with brand colours and image assets for The Wealth Concierge.',
            technologies: ['HTML email', 'CSS'], icon: 'fa-signature', gallery: [], links: [code('twc-signatures')]
        },
        {
            slug: 'portfolio-platform', title: 'Portfolio Platform', featured: false, pinned: false,
            category: 'Full-stack web', filters: ['web', 'aiml'], status: 'Live',
            summary: 'This site: a Flask API with content management, lead tracking and security monitoring behind a fast static frontend and the Ynot assistant.',
            technologies: ['Python', 'Flask', 'PostgreSQL', 'JavaScript', 'Tailwind CSS'],
            image: IMG + 'opt/portfolio-1.webp', icon: 'fa-user-tie',
            gallery: pics([['opt/portfolio-1.webp', 'Earlier version: home'], ['opt/portfolio-2.webp', 'Earlier version: about'], ['opt/portfolio-3.webp', 'Earlier version: projects'], ['opt/portfolio-4.webp', 'Earlier version: contact']]),
            guide: 'portfolio-platform', links: [code('Antony-Arunga-Portfolio-')]
        }
    ];

    const breedj = (slug, title, id, file, thumb, result, skills, description) => ({
        slug: 'breedj-' + slug, title, provider: 'Breedj Academy', category: 'Remote work & careers',
        issued: '2026-09-21', issuedLabel: '21 September 2026', credentialId: id, result, skills, description,
        file: 'assets/' + file, thumbnail: IMG + thumb
    });

    const CERTIFICATIONS = [
        {
            slug: 'uniathena-digital-marketing', title: 'Basics of Digital Marketing', provider: 'UniAthena', featured: true,
            category: 'Digital marketing', issued: '2026-12-27', issuedLabel: '27 December 2026', credentialId: 'Blockchain ID 9438-6723-4696',
            description: 'Developed and delivered by UniAthena in partnership with Cambridge International Qualifications, UK. The certificate carries a QR code for verification.',
            skills: ['Digital marketing'], thumbnail: IMG + 'opt/cert_uniathena.webp', file: 'assets/UniAthena_Basics_of_Digital_Marketing.pdf',
            sourceUrl: 'https://docs.uniathena.com/prod/user_251929699/certificate/251929699_628_1798332428_certificate.pdf'
        },
        {
            slug: 'moringa-ai', title: 'Artificial Intelligence', provider: 'Moringa School', featured: true,
            category: 'AI & engineering', issued: '2025-12-18', issuedLabel: '18 December 2025',
            description: 'Artificial Intelligence part-time course, 1 to 18 December 2025. Signed by Nikki Germany (CEO) and Bernard Musau (Director).',
            skills: ['Artificial intelligence', 'Machine learning', 'Neural networks', 'PyTorch'], thumbnail: IMG + 'opt/cert_moringa.webp', file: IMG + 'work-photo.jpg'
        },
        {
            slug: 'excelerate-star-performer', title: 'Digital Strategy Associate: Star Performer', provider: 'Excelerate · Saint Louis University', featured: true,
            category: 'Digital strategy', issued: '2026-01-05', issuedLabel: '5 January 2026', result: 'Star Performer',
            description: 'Outstanding achievement in the Digital Strategy Associate remote internship, supported by Saint Louis University.',
            skills: ['Digital strategy', 'Flutter', 'Team coordination', 'Leadership'], thumbnail: IMG + 'cert_excelerate.jpg', file: 'assets/Excelerate_Star_Performer.pdf'
        },
        breedj('ai-readiness', 'AI Readiness for the Workforce of Tomorrow', 'C-0005-4271', 'Breedj_AI_Readiness.pdf', 'cert_breedj_ai_readiness.png', '5/5 quizzes', ['AI productivity', 'AI workflows'], 'Practical AI productivity workflows and preparing for AI-assisted work.'),
        breedj('remote-work-ready', 'Remote Work Ready', 'C-0999-4271', 'Breedj_Remote_Work_Ready.pdf', 'cert_breedj_remote_work_ready.png', '7/7 quizzes', ['Asynchronous communication', 'Remote collaboration'], 'Remote workplace readiness, asynchronous communication and distributed teamwork.'),
        breedj('autonomous-talent', 'Autonomous Talent Playbook', 'C-0007-4271', 'Breedj_Autonomous_Talent_Playbook.pdf', 'cert_breedj_autonomous_talent.png', '100% score', ['Self-management', 'Autonomous delivery'], 'Working independently and delivering results for global employers.'),
        breedj('trust-portfolios', 'From Static Resumes to Trust Portfolios', 'C-0002-4271', 'Breedj_Trust_Portfolios.pdf', 'cert_breedj_trust_portfolios.png', '5/5 quizzes', ['Proof of work', 'Portfolio building'], 'Showing skill through verifiable work rather than a static resume.'),
        breedj('job-searching', 'Job-Searching Strategy & Networking for Career Growth in Remote Work', 'C-0006-4271', 'Breedj_Job_Searching_Strategy.pdf', 'cert_breedj_job_searching_strategy.png', '5/5 quizzes', ['Networking', 'Job strategy'], 'Finding remote roles, networking and understanding global pay.'),
        breedj('linkedin', 'LinkedIn Optimization for the 2026 Human-First Algorithm', 'C-0001-4271', 'Breedj_LinkedIn_Optimization.pdf', 'cert_breedj_linkedin_optimization.png', '7/7 quizzes', ['Semantic SEO', 'Content strategy'], 'Profile structure, semantic SEO and content strategy for LinkedIn.'),
        breedj('interview', 'Mastering Interview Techniques for Remote Work', 'C-0004-4271', 'Breedj_Mastering_Interview_Techniques.pdf', 'cert_breedj_mastering_interview.png', '5/5 quizzes', ['Interviewing', 'Digital empathy'], 'Interviewing and communicating clearly in remote hiring.'),
        breedj('motivation-message', 'Writing a Compelling Motivation Message', 'C-0003-4271', 'Breedj_Writing_Motivation_Message.pdf', 'cert_breedj_writing_motivation_message.png', '5/5 quizzes', ['Professional writing', 'Video pitching'], 'Researching and writing direct, specific applications.'),
        {
            slug: 'jobberman-soft-skills', title: 'Jobberman Soft Skills Training', provider: 'Jobberman · Mastercard Foundation',
            category: 'Professional skills', issued: '2025-11-27', issuedLabel: '27 November 2025',
            description: 'Soft skills training delivered by Propel Training Partner in partnership with the Mastercard Foundation.',
            skills: ['Communication', 'Leadership', 'Professionalism'], thumbnail: IMG + 'cert_jobberman.jpg', file: 'assets/Jobberman_Soft_Skills.pdf'
        },
        {
            slug: 'brightermonday-soft-skills', title: 'Soft Skills for Career Success', provider: 'BrighterMonday Kenya',
            category: 'Professional skills', issued: '2025-11-10', issuedLabel: '10 November 2025', credentialId: 'CERT-000000000595',
            description: 'Video course by BrighterMonday Kenya and The African Talent Company.',
            skills: ['Career development', 'Workplace readiness'], thumbnail: IMG + 'cert_brightermonday.jpg', file: 'assets/Soft_Skills_BrighterMonday.pdf',
            verifyUrl: 'https://www.brightermonday.co.ke/certificate/283a10e7-62f5-480e-ac70-6dfb9d60c77c'
        }
    ];

    // Ordered from foundations to advanced work. Levels are Antony's own assessment.
    const skill = (slug, title, icon, level, technologies, summary) => ({ slug, title, icon, level, technologies, summary });
    const SKILLS = [
        skill('frontend', 'Frontend', 'fa-desktop', 'Advanced', ['HTML5 & CSS3', 'JavaScript', 'TypeScript', 'React', 'Vue.js', 'Tailwind CSS'], 'Responsive, accessible interfaces.'),
        skill('backend', 'Backend', 'fa-server', 'Advanced', ['Python', 'Flask', 'FastAPI', 'Django', 'Node.js', 'Express', 'PHP'], 'Services, validation and business logic.'),
        skill('databases', 'Databases', 'fa-database', 'Advanced', ['PostgreSQL', 'MySQL', 'MongoDB', 'Firestore', 'Prisma', 'Drizzle'], 'Relational and document data models.'),
        skill('full-stack', 'Full-stack & mobile', 'fa-layer-group', 'Advanced', ['MERN', 'Next.js', 'Flutter', 'Dart', 'Firebase'], 'Complete products from schema to screen.'),
        skill('api', 'API development', 'fa-plug', 'Advanced', ['REST', 'Zod validation', 'Webhooks', 'M-Pesa Daraja', 'Stripe'], 'Contracts, callbacks and safe retries.'),
        skill('pos', 'POS & enterprise systems', 'fa-cash-register', 'Professional', ['Flutter POS', 'Inventory', 'ESC/POS printing', 'Shift closeouts', 'Reconciliation'], 'Systems used in live hospitality operations.'),
        skill('ai-ml', 'AI & machine learning', 'fa-brain', 'Advanced', ['Prompt engineering', 'Model evaluation', 'PyTorch', 'AI agents', 'Claude Code', 'Data annotation'], 'Applied ML, evaluation and AI-assisted engineering.'),
        skill('automation', 'Automation', 'fa-gears', 'Advanced', ['n8n', 'Openclaw agents', 'GoHighLevel', 'CRM workflows'], 'Removing repeated manual work.'),
        skill('architecture', 'System architecture', 'fa-sitemap', 'Advanced', ['Service design', 'RBAC', 'Audit trails', 'Offline & sync'], 'Boundaries, data flow and trade-offs.'),
        skill('cloud', 'Cloud', 'fa-cloud', 'Intermediate', ['Firebase', 'Netlify', 'Render', 'Vercel'], 'Hosting and managed services.'),
        skill('devops', 'DevOps', 'fa-code-branch', 'Intermediate', ['Git', 'Docker', 'GitHub Actions', 'CI/CD'], 'Repeatable builds, tests and releases.'),
        skill('security', 'Cybersecurity practice', 'fa-shield-alt', 'Intermediate', ['Authentication', 'Input validation', 'Rate limiting', 'Security logging'], 'Defensive controls in the products above.'),
        skill('support', 'Technical support', 'fa-headset', 'Professional', ['Root cause analysis', 'Log reconciliation', 'Device troubleshooting', 'SOPs'], 'Six years alongside live customer operations.'),
        skill('project-management', 'Project management', 'fa-list-check', 'Advanced', ['Planning', 'Documentation', 'Jira', 'Stakeholder reporting'], 'Scoping, tracking and handing over work.'),
        skill('communication', 'Communication & marketing', 'fa-bullhorn', 'Advanced', ['Content strategy', 'SEO / SEM', 'Google Analytics', 'Google Ads', 'Social media', 'Canva & Adobe'], 'Clear writing, storytelling and audience insight.')
    ];

    const LEARNING = [
        {
            slug: 'cloudfactory-training', title: 'Data Annotation & AI Quality Training Program', type: 'Completed training',
            organization: 'CloudFactory', program: 'Data Annotation & AI Quality Training Program', period: '4 September 2026', status: 'Completed',
            description: 'Technical readiness and annotation quality training covering multimodal dataset accuracy and quality benchmarks.',
            skills: ['Data annotation', 'Data labeling', 'Quality assurance']
        },
        {
            slug: 'uopeople-studies', title: 'Computer Science / Software Engineering Studies', type: 'Ongoing learning',
            organization: 'University of the People', program: 'Computer Science / Software Engineering Studies', period: 'Current student', status: 'In progress',
            description: 'Continuing formal study alongside client work.', skills: ['Computer science', 'Software engineering', 'Algorithms']
        },
        {
            slug: 'mastercard-associates', title: 'Mastercard Foundation Associates Program', type: 'Development programme',
            organization: 'Mastercard Foundation', program: 'Associates Program (12 months)', period: 'June 2026 – Present', status: 'In progress',
            description: 'A competitive 12-month programme that places young African professionals in growth-stage organisations.', skills: ['Software engineering', 'Professional development']
        }
    ];

    const guide = (project, summary, g) => ({
        slug: project, project, title: PROJECTS.find((p) => p.slug === project).title, summary, gettingStarted: g.start,
        features: steps(g.features), navigation: g.nav, examples: g.examples,
        troubleshooting: steps(g.fix), faq: steps(g.faq), screenshots: g.shots || PROJECTS.find((p) => p.slug === project).gallery
    });

    const GUIDES = [
        guide('cheers-hotel-pos', 'How staff take orders, record payment and print receipts.', {
            start: ['Open the app on the Windows till or a staff Android phone.', 'Sign in as staff or admin with the shift PIN.', 'Check that the sync indicator shows the device is online before the first order.'],
            features: [['Orders', 'Record an order at the till or at the table; every signed-in device sees it.'], ['Payment status', 'Mark each order paid or pending, by cash or M-Pesa.'], ['Receipts', 'Print to the network receipt printer from the order.'], ['Admin area', 'Menu management and analytics are limited to admins.']],
            nav: ['Dashboard: daily summary, quick actions and live orders', 'New Order: category filters and favourites', 'Kitchen Display: what needs preparing', 'Transactions: past orders and payment status', 'Menu, Analytics, Expenses and Settings: administration'],
            examples: ['Table order: New Order, choose items, set Pending, print the kitchen copy, then mark Paid when the guest settles.', 'Stock change: an admin opens Menu Management and marks a dish out of stock.'],
            fix: [['Receipts print late', 'Look for stuck jobs in the print queue. Clear them, restart the print service and print a test sale.'], ['Orders do not appear on another device', 'Check the sync indicator on both devices and their network connection.'], ['Menu Management will not open', 'It needs an admin sign-in.']],
            faq: [['Can I try it?', 'No. It is a private client system, so it is shown through a walkthrough with sensitive details blurred.'], ['Does it work on phones?', 'Yes, on Android as well as the Windows till.']]
        }),
        guide('arunga-bar-pos', 'How the register, stock and shift closeout work together.', {
            start: ['Unlock the terminal with your PIN. Your role appears on the lock screen.', 'Open the POS register.', 'Check the low-stock flags before service.'],
            features: [['Register', 'Dine-in and delivery orders with cash, M-Pesa or card.'], ['Inventory', 'Stock falls as items sell, and low stock is flagged on the register.'], ['Closeout', 'Each day is sealed into an end-of-day ledger.'], ['Audit trail', 'Staff, roles and changes are recorded.']],
            nav: ['POS Register', 'Inventory', 'Reservations', 'Delivery Queue', 'Expenses', 'Monthly Analytics', 'Menu Editor'],
            examples: ['Delivery: choose Delivery on the register, add items, take payment, then follow it in the Delivery Queue.', 'Month end: open Monthly Analytics and export the CSV for accounting.'],
            fix: [['An item shows low stock', 'Compare the physical count, then update Inventory.'], ['A sealed day needs correcting', 'Sealed days are not edited. Record the correction on the current day.'], ['A menu option is missing', 'Your role may not include it. Ask the owner or an admin.']],
            faq: [['Is the code available?', 'No. It is a private client system shown as a walkthrough.'], ['What does the export contain?', 'The sales ledger, as CSV for accounting.']]
        }),
        guide('ai4smes-africa', 'Run the demo and try each business tool with your own sample data.', {
            start: ['Clone the repository and run npm install.', 'Run npm run dev and open the address it prints.', 'Use sample data only: records are stored unencrypted in the browser.'],
            features: [['Bookkeeping', 'Create, print and track invoices, and export CSV. M-Pesa payment is simulated.'], ['Sales', 'Move leads through four stages and export CSV.'], ['Marketing', 'Draft from templates and keep a campaign list.'], ['Jambo AI', 'Answers a few set questions from saved records, in English. No AI model is connected yet.'], ['WhatsApp simulator', 'Shows example replies. It sends nothing.']],
            nav: ['Each tool has its own page', 'Business Advisor summarises invoices and leads', 'Settings downloads all data as one file'],
            examples: ['Create an invoice, mark it paid with the simulation, then read the Business Advisor summary.', 'Add a lead and move it through the stages.'],
            fix: [['The app will not start', 'Check your Node.js version. The project’s automated checks use Node.js 26.'], ['My records are gone', 'They live in one browser. Clearing site data removes them, so download a copy from Settings.']],
            faq: [['Is it a finished product?', 'No. It is an early demo of what the team is building.'], ['Does it contact my customers?', 'No. The demo has no server and sends no messages.']]
        }),
        guide('wild-safari-tours', 'Run the tour website and staff portal on your own computer.', {
            start: ['Install Node.js 22 or newer and Java 17 or newer.', 'Run npm install, then npm install --prefix functions and npm install --prefix admin.', 'Run npm run dev, then npm run seed in a second terminal.', 'Open http://127.0.0.1:5200.'],
            features: [['Tour website', 'Browse safari packages and send a booking.'], ['Staff portal', 'Manage the platform at /admin/ with a demo account.'], ['Safe local data', 'Emulators and a demo project keep live data untouched.']],
            nav: ['Website: http://127.0.0.1:5200', 'Staff portal: http://127.0.0.1:5200/admin/', 'Emulator console: http://127.0.0.1:4200'],
            examples: ['Send a booking on the website, then sign in to the staff portal to see it.'],
            fix: [['The emulators do not start', 'Check that Java 17 or newer is installed.'], ['There are no tours', 'Run npm run seed while npm run dev is still running.'], ['Tests cannot start the emulators', 'Stop npm run dev first.']],
            faq: [['Where are the demo accounts?', 'In scripts/seed-data.js in the repository.'], ['Does merging deploy the site?', 'No. Deployment is a separate, documented step.']]
        }),
        guide('lmonde-cafe', 'Order as a customer and run the kitchen as staff.', {
            start: ['Install Node.js 18 or newer.', 'Run npm install, then npm run dev.', 'Open http://localhost:3000.'],
            features: [['Menu', 'Browse by category, search, and filter by dietary tag.'], ['Customise', 'Choose options and extras; the price updates in KSh.'], ['Checkout', 'Choose delivery or pickup, a time and a payment method.'], ['Reservations', 'Request a table for a date, time and party size.'], ['Kitchen display', 'Staff move orders from New to Delivered.']],
            nav: ['Customer app: http://localhost:3000', 'Staff portal: http://localhost:3000/admin'],
            examples: ['Add a customised dish, enter the promo code LEMON10 and check out for pickup.', 'In the staff portal, accept an order, start cooking and mark it ready.'],
            fix: [['The app will not start', 'Check that Node.js is version 18 or newer and run npm install again.'], ['A dish cannot be ordered', 'Its availability may be switched off in Menu Management.']],
            faq: [['Are the dashboard figures real?', 'No. The figures in the repository are sample data.'], ['Is there a hosted version?', 'Not linked here. The repository includes everything needed to run it.']]
        }),
        guide('marketplace', 'Shop, save items and explore vendor listings in the live demo.', {
            start: ['Open the live demo.', 'Browse the retail, wholesale or services pages.', 'Create a demo account to reach the protected pages. Do not reuse a real password.'],
            features: [['Listings', 'Products from several vendors.'], ['Cart and wishlist', 'Keep items for now or for later.'], ['Protected routes', 'Some pages, including the admin panel, need sign-in.']],
            nav: ['Retail', 'Wholesale', 'Services', 'Cart', 'Wishlist'],
            examples: ['Add one retail item to the cart and one wholesale item to the wishlist.'],
            fix: [['A page returns me to sign-in', 'That route is protected. Sign in first.'], ['Run it locally', 'Use npm install, then npm run dev.']],
            faq: [['Will I be charged?', 'It is a demonstration shop. Do not enter real payment details.']]
        }),
        guide('growai', 'Set up the creator tools and generate your first caption.', {
            start: ['Run npm install and copy .env.example to .env.', 'Add your own database, Google sign-in, OpenAI and Stripe test keys.', 'Run npx prisma db push, then npm run dev.', 'Open http://localhost:3000 and sign in with Google.'],
            features: [['Captions', 'A hook, caption and hashtags for a niche, tone and platform.'], ['Ideas', 'Ten content ideas at a time.'], ['Growth plan', 'Milestones, content mix and weekly actions.'], ['Scheduler', 'Plan posts for six social platforms.'], ['Bio page', 'A public page at /u/username.']],
            nav: ['Dashboard: all seven tools', 'Pricing: plans and checkout', '/u/username: public bio page'],
            examples: ['Generate ideas, turn one into a caption, then place it in the scheduler.'],
            fix: [['Sign-in fails', 'Check the Google client values and NEXTAUTH_URL.'], ['Generation fails', 'Check that OPENAI_API_KEY is set and has credit.'], ['A daily limit appears', 'The free plan limits generations each day.']],
            faq: [['Is there a mobile app?', 'Yes, a Flutter app in the growai_app folder.'], ['Are keys included?', 'No. Use your own, and never commit them.']]
        }),
        guide('securepay-fintech', 'Explore the wallet, bills and business tools safely.', {
            start: ['Open the live demo and use demonstration details only.', 'For mobile, open the mobile_app folder, then run flutter pub get and flutter run.'],
            features: [['Wallet', 'Balances in KES, USD, EUR and GBP.'], ['Bills', 'Electricity tokens, home fibre, paybill and airtime.'], ['Business suite', 'Invoices, payroll and accounting export.'], ['Developer portal', 'API keys and a request sandbox.']],
            nav: ['Dashboard', 'Send Money', 'Bills', 'Cards', 'AI Advisor', 'Business', 'Security', 'Developer API'],
            examples: ['Create an invoice in Business, then export it for accounting.'],
            fix: [['A payment stays pending', 'An M-Pesa request counts as paid only after Safaricom’s callback confirms it.'], ['The mobile app does not build', 'Run flutter doctor and fix anything it reports.']],
            faq: [['Can I use it for real money?', 'No. Treat it as a demonstration and do not enter real financial details.']]
        }),
        guide('mobile-learning-app', 'Install the Flutter app and move through a course.', {
            start: ['Install Flutter 3 or newer and run flutter doctor.', 'Run flutter pub get.', 'Run flutter run on a device or emulator.'],
            features: [['My Courses', 'In-progress, saved and completed courses with progress.'], ['Profile', 'Personal details, statistics and settings.'], ['Badges and certificates', 'Achievements earned while learning.']],
            nav: ['Splash and onboarding', 'Login', 'Dashboard', 'My Courses', 'Profile'],
            examples: ['Sign in with sample details, open My Courses and resume a course.'],
            fix: [['The build fails', 'Run flutter clean, then flutter pub get.'], ['No device is found', 'Start an emulator or connect a phone with debugging enabled.']],
            faq: [['Is the login real?', 'No. It is a mock login used to demonstrate the flow.'], ['Who built it?', 'Excelerate Team 4, including Antony.']]
        }),
        guide('swipe-next-door', 'Set up the app, backend and ranking service for development.', {
            start: ['Install Flutter 3.22, Node.js 20, Python 3.11, Docker, Firebase CLI and Melos.', 'Run melos bootstrap, then install the functions and ml-service packages.', 'Create your own Firebase project and run flutterfire configure.', 'Start firebase emulators:start, docker-compose up, then flutter run.'],
            features: [['Resident check', 'A housing key card is verified before anyone can join.'], ['Matching', 'Daily swipes, matches and chat.'], ['Reporting', 'Residents can report a user, and admins moderate from a web dashboard.']],
            nav: ['mobile: resident app', 'admin: moderation dashboard', 'functions: backend', 'ml-service: ranking API'],
            examples: ['Run the emulators, sign in with a test phone number and swipe through seeded profiles.'],
            fix: [['The feed is empty', 'Check that docker-compose is running the ranking service.'], ['Sign-in fails', 'Enable Phone authentication in your Firebase project.']],
            faq: [['Can anyone join?', 'No. It is designed only for verified Qwetu and Qejani residents.']]
        }),
        guide('portfolio-platform', 'Find what you need on this site, and get help from Ynot.', {
            start: ['Start with the featured projects on the home page.', 'Use the category filters on the Projects page.', 'Open the chat button to ask Ynot a question in English, Kiswahili, French or Spanish.'],
            features: [['Project catalogue', 'Search, filter, galleries, guides and walkthroughs.'], ['Certification library', 'Preview, open or verify each certificate.'], ['Ynot assistant', 'Answers from the published portfolio and says when it does not know.'], ['Contact form', 'Every message is stored and gets a reference number.']],
            nav: ['About: experience, education and skills', 'Certifications: the credential library', 'Projects: catalogue, walkthroughs and guides', 'Expertise: communications and support', 'Contact: message, email or WhatsApp'],
            examples: ['Hiring for a POS role? Filter projects by POS, then open the Cheers Hotel walkthrough.', 'Ask Ynot “Which projects use Flutter?”'],
            fix: [['The contact form reports a problem', 'Your text stays in the form. Try again, or use WhatsApp or email.'], ['Voice input is missing', 'Your browser does not support speech recognition. Typing works everywhere.']],
            faq: [['Does Ynot store my chat?', 'No. The conversation stays in your browser tab and is cleared when you close it.'], ['Can I switch off motion?', 'Yes. The site follows your device’s reduced motion setting, and the slideshow has a pause button.']]
        })
    ];

    const seo = (slug, pageTitle, description) => ({ slug, title: slug, pageTitle, description });
    const SEO = [
        seo('index', 'Antony Arunga | Full-Stack Software Engineer & AI Software Engineer', 'Antony Arunga is a full-stack and AI software engineer in Nairobi, Kenya, with 3+ years of professional experience and the founder of ArungaStudio.'),
        seo('about', 'About Antony Arunga | Experience, Education & Skills', 'Professional experience, education, continuous learning and technical skills of Antony Arunga, full-stack and AI software engineer.'),
        seo('projects', 'Projects | Antony Arunga', 'Web, mobile, AI, POS and SaaS projects by Antony Arunga, with galleries, user guides, live demos and private walkthroughs.'),
        seo('certifications', 'Certifications | Antony Arunga', 'Certificates earned by Antony Arunga in AI, digital marketing, digital strategy, remote work and professional skills.'),
        seo('guides', 'Project User Guides | Antony Arunga', 'Getting started, features, navigation, examples and troubleshooting for projects built by Antony Arunga.'),
        seo('contact', 'Contact Antony Arunga | Hire a Full-Stack & AI Engineer', 'Contact Antony Arunga about software engineering roles, client projects, collaboration or support.'),
        seo('communications', 'Communications & Digital Strategy | Antony Arunga', 'Brand storytelling, campaign evidence, audience insights and communication samples by Antony Arunga.'),
        seo('support', 'Software Support & Systems | Antony Arunga', 'Technical support, billing, M-Pesa reconciliation and root cause analysis by Antony Arunga.'),
        seo('walkthroughs', 'Project Walkthroughs | Antony Arunga', 'Private and commercial project walkthroughs: POS systems, network tools, real estate and community platforms.'),
        seo('walkthrough', 'Project Walkthrough | Antony Arunga', 'Architecture, features, decisions and lessons from a private or commercial project by Antony Arunga.')
    ];

    const SETTINGS = [
        { slug: 'slideshow', title: 'Featured slideshow', autoplay: true, intervalSeconds: 7, maxSlides: 8, shuffle: 'daily' },
        { slug: 'ynot', title: 'Ynot assistant', avatar: '' }
    ];

    global.PORTFOLIO_CATALOG = {
        project: PROJECTS, certification: CERTIFICATIONS, skill: SKILLS, learning: LEARNING,
        guide: GUIDES, seo: SEO, setting: SETTINGS
    };
})(window);
