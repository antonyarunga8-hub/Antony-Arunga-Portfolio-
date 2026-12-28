/**
 * Private & Commercial Project Walkthroughs Data
 * Never include private repository URLs, credentials, or client-sensitive data here.
 */
(function (global) {
    'use strict';

    const WALKTHROUGHS = [
        {
            slug: 'arungastudio-home-link',
            title: 'ArungaStudio Home Link',
            subtitle: 'Remote Home Wi-Fi Connectivity & Gateway Management Platform',
            category: 'Network Platform',
            ctaType: 'PRIVATE_WALKTHROUGH',
            status: 'Working prototype',
            statusNote: 'The first slice (v0.1.0) works end to end against a simulated gateway and is not deployed. Live router control needs a gateway agent inside the home network, because browsers cannot reach private routers directly.',
            videoUrl: null, // No verified YouTube URL yet — honest placeholder shown
            screenshots: [],
            introduction: 'ArungaStudio Home Link is a secure remote home Wi-Fi connectivity and management platform designed to help authorized homeowners and technicians monitor network health, view connected devices, and perform safe diagnostics through an authenticated cloud-to-gateway bridge.',
            architecture: [
                'Local Gateway Agent (planned/required) running inside the home network initiates an outbound encrypted tunnel to the cloud control plane.',
                'Role-Based Access Control (RBAC) enforces authorized remote administration with short-lived session tokens and audit logging.',
                'Web Dashboard consumes telemetry strictly through authenticated server APIs — never attempting direct browser-to-private-router access.',
                'Diagnostic telemetry differentiates live readings, simulated test feeds, and planned remote actions.'
            ],
            techStack: ['React', 'TypeScript', 'Node.js / REST API', 'Encrypted Gateway Agent', 'RBAC Auth'],
            features: [
                { name: 'Home network monitoring & connectivity status', state: 'Planned / Simulated UI' },
                { name: 'Connected device visibility & labeling', state: 'Simulated UI' },
                { name: 'Authorized remote administration via gateway', state: 'Architecture Defined' },
                { name: 'Router diagnostics & uptime history', state: 'Planned' }
            ],
            challenges: 'Designing remote router management safely without exposing consumer routers to the public internet or violating browser security boundaries.',
            decisions: 'Adopted an outbound gateway-agent model instead of port forwarding or insecure direct browser calls. All UI previews clearly mark simulated vs. live capabilities.',
            lessons: 'Security boundaries must shape product UX from day one — honest status labels protect users and technical credibility.',
            relatedSlugs: ['arungastudio-dev-studio-ide', 'community-forum-platform']
        },
        {
            slug: 'arungastudio-dev-studio-ide',
            title: 'ArungaStudio Dev Studio IDE',
            subtitle: 'Commercial Developer Productivity Product in the ArungaStudio Ecosystem',
            category: 'Developer Tool',
            ctaType: 'COMMERCIAL_PRODUCT',
            status: 'In development',
            statusNote: 'Accounts, organisations, roles and projects work locally today; the code editor itself is still to be built. Check availability on ArungaStudio before you buy. No fabricated pricing or mock checkout flows are hosted on this portfolio.',
            productUrl: 'https://arunga-studio.web.app/products',
            checkoutUrl: 'https://arunga-studio.web.app/checkout',
            videoUrl: null,
            screenshots: [],
            introduction: 'ArungaStudio Dev Studio IDE is a developer-oriented product inside the ArungaStudio commercial software ecosystem, uniting modern project workflows, tooling, and structured learning pathways under one platform.',
            architecture: [
                'Connected to the official ArungaStudio web platform (arunga-studio.web.app) for product discovery, cart, and checkout.',
                'Supports clean handoff from portfolio discovery -> product details -> ArungaStudio cart -> checkout.',
                'No duplicated payment processing on the personal portfolio site.'
            ],
            techStack: ['React', 'TypeScript', 'Tailwind CSS', 'ArungaStudio Platform API'],
            features: [
                { name: 'Official product discovery on ArungaStudio', state: 'Live Route' },
                { name: 'Integrated cart & checkout handoff', state: 'Live Route (arunga-studio.web.app/checkout)' },
                { name: 'Ecosystem alignment with Global Learning Pathways', state: 'Active' }
            ],
            challenges: 'Connecting personal portfolio discovery cleanly to an independent commercial platform without duplicating payment infrastructure.',
            decisions: 'Pointed all exploration and purchase CTAs directly to verified ArungaStudio routes (/products and /checkout).',
            lessons: 'Keeping commerce logic inside the primary product platform prevents drift, stale pricing, and broken payment callbacks.',
            relatedSlugs: ['arungastudio-home-link', 'dwell-east']
        },
        {
            slug: 'dwell-east',
            title: 'Dwell East — Kenyan Real Estate Platform',
            subtitle: 'Localized Kenyan Property Listings, Enquiries & M-Pesa-Ready MVP',
            category: 'Real Estate (PropTech)',
            ctaType: 'PRIVATE_WALKTHROUGH',
            status: 'Development build',
            statusNote: 'A development build for the Kenyan real estate market: not deployed, with payments switched off. Where M-Pesa STK Push is integrated, an initiated push never counts as a completed payment until a verified Daraja callback confirms settlement with idempotency checks.',
            videoUrl: null,
            screenshots: [],
            introduction: 'Dwell East is a mobile-responsive real estate platform MVP tailored to Kenya, streamlining property discovery, search and filtering, buyer/tenant enquiries, and agent/landlord listing workflows.',
            architecture: [
                'Frontend built around Next.js / React and Tailwind CSS patterns for fast mobile-first browsing across Kenya.',
                'Firebase provides authentication, property listing persistence, and real-time enquiry state.',
                'Safaricom Daraja API (M-Pesa STK Push) integration design requires server-side callback verification, transaction reference tracking, and idempotent status updates.',
                'WhatsApp Business API via Twilio handles structured buyer/agent alerts when configured with live credentials.'
            ],
            techStack: ['Next.js', 'React', 'Tailwind CSS', 'Firebase', 'Safaricom Daraja API', 'Twilio WhatsApp API'],
            features: [
                { name: 'Property listings, search & multi-filter discovery', state: 'MVP' },
                { name: 'Property details & buyer/tenant enquiries', state: 'MVP' },
                { name: 'Agent & landlord listing workflows', state: 'MVP / Planned Enhancements' },
                { name: 'M-Pesa STK Push with callback verification', state: 'Planned / Requires Live Daraja Keys' },
                { name: 'WhatsApp Business notifications via Twilio', state: 'Planned / Requires Twilio Keys' }
            ],
            challenges: 'Handling asynchronous mobile money payments accurately so UI states never report success prematurely before Safaricom confirms the transaction.',
            decisions: 'Separated payment states into INITIATED, PENDING_CALLBACK, CONFIRMED, and FAILED with strict server-side idempotency by CheckoutRequestID.',
            lessons: 'Localized trust in Kenyan PropTech depends equally on accurate payment states, fast mobile performance, and responsive WhatsApp enquiry flows.',
            relatedSlugs: ['arungastudio-dev-studio-ide', 'community-forum-platform']
        },
        {
            slug: 'community-forum-platform',
            title: 'Community Forum Platform',
            subtitle: 'Structured Discussions, Moderation & Member Collaboration',
            category: 'Community',
            ctaType: 'PRIVATE_WALKTHROUGH',
            status: 'Private Walkthrough',
            statusNote: 'Showcased via private architecture walkthrough to protect repository internals and moderation logic.',
            videoUrl: null,
            screenshots: [],
            introduction: 'A standalone community forum platform enabling topic-based discussions, threaded replies, search, member profiles, moderation queues, and administrative governance.',
            architecture: [
                'Relational/document thread hierarchy connecting categories, topics, posts, and nested replies.',
                'Search & filtering layer for discovering active discussions and resolved questions.',
                'Moderation & admin role gates controlling content flags, edits, and account safety.'
            ],
            techStack: ['React', 'JavaScript / TypeScript', 'REST API', 'Auth & RBAC', 'Moderation Workflows'],
            features: [
                { name: 'Discussions, threads & replies', state: 'Core Scope' },
                { name: 'Topic categories & search', state: 'Core Scope' },
                { name: 'Member profiles', state: 'Core Scope' },
                { name: 'Moderation & admin controls', state: 'Core Scope' }
            ],
            challenges: 'Balancing open discussion ergonomics with spam prevention and clear moderation audit trails.',
            decisions: 'Modeled moderation actions separately from raw post records so admins can inspect history without destructive overwrites.',
            lessons: 'Readable typography and disciplined thread nesting dramatically improve long-form technical discussion quality.',
            relatedSlugs: ['arungastudio-home-link', 'dwell-east']
        }
    ];

    // ---- Additions (Dec 2026): private POS systems with blurred screenshots. Appended only. ----
    WALKTHROUGHS.push(
        {
            slug: 'cheers-hotel-pos',
            title: 'Cheers Hotel Sales & Records POS',
            subtitle: 'Windows & Android POS with LAN Receipt Printing for a Live Hotel',
            category: 'POS & Operations',
            ctaType: 'PRIVATE_WALKTHROUGH',
            status: 'In Daily Use · Private Walkthrough',
            statusNote: 'Built for and used in live hotel operations. Staff names, menu prices, sales figures and location details are blurred or withheld in every screenshot to protect the client.',
            videoUrl: null,
            screenshots: [
                { src: 'assets/images/cheers-pos-login.webp', caption: 'Staff and admin sign-in with shift PIN' },
                { src: 'assets/images/cheers-pos-dashboard.webp', caption: 'Dashboard: daily summary, quick actions, live orders stream, system status' },
                { src: 'assets/images/cheers-pos-new-order.webp', caption: 'New order: category filters, favorites, payment status (Paid / Cash / M-Pesa)' },
                { src: 'assets/images/cheers-pos-menu-management.webp', caption: 'Menu management with stock status (admin-gated)' },
                { src: 'assets/images/cheers-pos-analytics.webp', caption: 'Sales analytics: trend, top items, sales by staff, category revenue (admin-gated)' }
            ],
            introduction: 'A custom Sales & Records POS that replaced manual receipt-taking at Cheers Hotel. Orders are recorded at the till or on staff phones, synchronised in real time, and printed to a LAN receipt printer. I built it, and I also supported it in live service: diagnosing faults, fixing them at the source and documenting the fix.',
            architecture: [
                'Flutter client for Windows (till) and Android (staff phones) on a Firebase backend, with an always-visible online-sync indicator.',
                'Staff and admin sign-in with shift PIN; Menu Management and Analytics sit behind an admin gate.',
                'Modules: dashboard, new order, kitchen display, transactions, menu management, analytics, expenses and settings.',
                'Per-order payment status and method (paid / pending; cash or M-Pesa) recorded with each sale.',
                'LAN receipt printing over a raw-socket ESC/POS connection to a network thermal printer.'
            ],
            techStack: ['Flutter', 'Dart', 'Firebase / Firestore', 'ESC/POS (raw socket)', 'LAN Printing', 'Windows & Android'],
            features: [
                { name: 'Till and phone ordering with real-time sync', state: 'In Daily Use' },
                { name: 'Staff / admin PIN sign-in with gated admin areas', state: 'In Daily Use' },
                { name: 'LAN thermal receipt printing (ESC/POS)', state: 'In Daily Use' },
                { name: 'Menu management and stock status', state: 'In Daily Use' },
                { name: 'Sales analytics and expense tracking', state: 'In Daily Use' }
            ],
            challenges: 'Receipts began printing with a delay, causing checkout queues. Support steps: check whether every transaction was affected, test the printer connection and software response, trace the cause to a backlog of stuck jobs in the print queue, clear it, restart the print service, and verify with test sales.',
            decisions: 'Scoped the fault before touching anything (all transactions or some?), fixed the cause rather than the symptom, and wrote up the symptoms, the fix and a routine check so the next person on shift can resolve it without a developer.',
            lessons: 'A fix only counts once it is verified and documented. The written routine check turns a one-off repair into a repeatable support procedure.',
            relatedSlugs: ['arunga-bar-pos', 'dwell-east']
        },
        {
            slug: 'arunga-bar-pos',
            title: 'Arunga Bar POS & Inventory System',
            subtitle: 'Cross-Platform Flutter / Firebase POS for Hospitality Operations',
            category: 'POS & Operations',
            ctaType: 'PRIVATE_WALKTHROUGH',
            status: 'Client System · Private Walkthrough',
            statusNote: 'Built and maintained remotely for a hospitality client. Item names, prices, revenue figures, staff names and location details are blurred or withheld in every screenshot.',
            videoUrl: null,
            screenshots: [
                { src: 'assets/images/arunga-bar-pos-terminal-lock.webp', caption: 'PIN-locked terminal with role shown (owner / admin)' },
                { src: 'assets/images/arunga-bar-pos-register.webp', caption: 'POS register: categories, low-stock flags, dine-in / delivery, cash / M-Pesa / card' },
                { src: 'assets/images/arunga-bar-pos-analytics.webp', caption: 'Monthly analytics with a sealed daily ledger and CSV export' }
            ],
            introduction: 'A cross-platform POS that I designed, built and maintained remotely, covering point-of-sale billing, inventory tracking and order / reservation workflows. It is built to keep physical stock and live records in step and to remove manual reconciliation errors at shift close.',
            architecture: [
                'Flutter and Firebase for real-time sales, stock updates and state synchronisation across devices.',
                'PIN-locked terminal with role-based access: staff and roles management plus an audit trail.',
                'Modules: POS register, inventory, reservations, delivery queue, expenses, monthly analytics and menu editor.',
                'Automated shift closeouts: each day is sealed into an audited end-of-day ledger, with CSV export for accounting.',
                'Low-stock flags on the register, with dine-in and delivery order types and cash / M-Pesa / card payment methods.'
            ],
            techStack: ['Flutter', 'Dart', 'Firebase / Firestore', 'Role-Based Access', 'Audit Trail', 'CSV Export'],
            features: [
                { name: 'Register billing with dine-in and delivery orders', state: 'Delivered' },
                { name: 'Inventory tracking with low-stock flags', state: 'Delivered' },
                { name: 'Reservations and delivery queue', state: 'Delivered' },
                { name: 'Automated shift closeout and sealed daily ledger', state: 'Delivered' },
                { name: 'Staff roles, PIN lock and audit trail', state: 'Delivered' }
            ],
            challenges: 'Reducing manual reconciliation errors at shift close while keeping stock counts and sales records consistent in real time across devices.',
            decisions: 'Automated closeouts, item cataloguing and receipt / record tracking, and sealed each day into an audited ledger so figures cannot drift after the fact.',
            lessons: 'Iterating on UI reliability and edge cases from on-site staff feedback mattered more than adding features. Most support issues were edge cases, not missing functionality.',
            relatedSlugs: ['cheers-hotel-pos', 'dwell-east']
        }
    );

    global.PORTFOLIO_WALKTHROUGHS = WALKTHROUGHS;
})(window);
