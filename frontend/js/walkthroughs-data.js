/**
 * Private & Commercial Project Walkthroughs Data
 * Never include private repository URLs, credentials, or client-sensitive data here.
 */
(function (global) {
    'use strict';

    const WALKTHROUGHS = [
        {
            slug: 'arungastudio-home-link',
            title: 'HomeLink',
            subtitle: 'Home Network Monitoring Without Opening the Router',
            category: 'Network Platform',
            ctaType: 'PRIVATE_WALKTHROUGH',
            status: 'Tested, not deployed',
            statusNote: 'The web app, API, gateway agent and both phone apps are built and tested. Nothing is deployed, the apps are in no store, and it has not been tried on a physical router or phone.',
            videoUrl: null,
            screenshots: [
                { src: 'assets/images/projects/arungastudio-home-link/network-overview-desktop.jpg', caption: 'Network overview, from a real measurement on the test computer' },
                { src: 'assets/images/projects/arungastudio-home-link/network-history-desktop.jpg', caption: 'Network history' },
                { src: 'assets/images/projects/arungastudio-home-link/diagnostics-desktop.jpg', caption: 'Diagnostics' },
                { src: 'assets/images/projects/arungastudio-home-link/gateways-desktop.jpg', caption: 'Gateways' }
            ],
            introduction: 'HomeLink shows people what their home network is doing. A small agent inside the home measures the connection and reports to the service, so nothing has to be opened towards the internet.',
            architecture: [
                'A gateway agent written in Go runs on Linux or OpenWrt inside the home. It only makes outgoing connections.',
                'An API receives the reports, applies roles and keeps an activity record.',
                'Web, Android and iOS apps read the same API. None of them contacts a router directly.'
            ],
            techStack: ['TypeScript', 'React', 'Express', 'MongoDB', 'Go', 'Kotlin', 'SwiftUI'],
            features: [
                { name: 'Network health, delay and history', state: 'Tested' },
                { name: 'Devices seen on the network', state: 'Tested' },
                { name: 'Diagnostics started from the app', state: 'Tested' },
                { name: 'Households, members and roles', state: 'Tested' },
                { name: 'Use on a physical router', state: 'Not tried yet' }
            ],
            challenges: 'Helping people manage a network from outside the home without exposing their router to the internet.',
            decisions: 'The agent calls out and nothing calls in. That rules out port forwarding and keeps browsers away from private routers.',
            lessons: 'Security limits should shape the product from the first day, and honest status labels protect both users and credibility.',
            relatedSlugs: ['arungastudio-dev-studio-ide', 'dwell-east']
        },
        {
            slug: 'arungastudio-dev-studio-ide',
            title: 'Arunga Dev Studio',
            subtitle: 'Security-First Workspace for Development Teams',
            category: 'Developer Tool',
            ctaType: 'PRIVATE_WALKTHROUGH',
            status: 'In development',
            statusNote: 'Accounts, organisations, roles, projects and the audit log work on a developer’s computer. The code editor, AI agents, code execution and Git integration are planned, not built. Nothing is deployed or for sale.',
            videoUrl: null,
            screenshots: [
                { src: 'assets/images/projects/arungastudio-dev-studio-ide/dashboard-desktop.jpg', caption: 'Dashboard' },
                { src: 'assets/images/projects/arungastudio-dev-studio-ide/project-permissions-desktop.jpg', caption: 'Project and permissions' },
                { src: 'assets/images/projects/arungastudio-dev-studio-ide/members-desktop.jpg', caption: 'Members and invitations' },
                { src: 'assets/images/projects/arungastudio-dev-studio-ide/audit-log-desktop.jpg', caption: 'Audit log' }
            ],
            introduction: 'Arunga Dev Studio is the foundation of a browser workspace for development teams. It starts with the parts that are hardest to add later: isolation between organisations, permissions and records.',
            architecture: [
                'A React web app talks to a versioned Express API.',
                'The same code runs on SQLite for local work or on MongoDB.',
                'Every request passes security headers, limits and a session check before it reaches a feature.'
            ],
            techStack: ['React 19', 'Vite', 'Express 5', 'SQLite', 'MongoDB'],
            features: [
                { name: 'Accounts and sessions', state: 'Tested locally' },
                { name: 'Organisations with five roles', state: 'Tested locally' },
                { name: 'Projects with six roles', state: 'Tested locally' },
                { name: 'Audit log', state: 'Tested locally' },
                { name: 'Code editor, AI agents and code execution', state: 'Planned' }
            ],
            challenges: 'Running code written by users is the most dangerous part of a browser workspace.',
            decisions: 'Code execution stays switched off until it can be properly isolated, and the platform under it came first.',
            lessons: 'Permissions are easier to get right before there is anything to protect.',
            relatedSlugs: ['arungastudio-home-link', 'dwell-east']
        },
        {
            slug: 'dwell-east',
            title: 'Dwell East',
            subtitle: 'Reviewed Property Listings for Nairobi, on Web and Phones',
            category: 'Real Estate (PropTech)',
            ctaType: 'PRIVATE_WALKTHROUGH',
            status: 'In development',
            statusNote: 'Automated tests pass with test accounts and a temporary database. It is not live, no real homes are listed, and payments and AI are switched off.',
            videoUrl: null,
            screenshots: [
                { src: 'assets/images/projects/dwell-east/home-desktop.jpg', caption: 'Home page' },
                { src: 'assets/images/projects/dwell-east/property-search-desktop.jpg', caption: 'Property search, with no listings yet' },
                { src: 'assets/images/projects/dwell-east/agent-workspace-desktop.jpg', caption: 'Agent workspace' },
                { src: 'assets/images/projects/dwell-east/automation-desktop.jpg', caption: 'Automation rules' }
            ],
            introduction: 'Dwell East helps people find a home in Nairobi. Each listing is reviewed before it goes live, and a verified badge needs recorded evidence.',
            architecture: [
                'A Next.js web app and REST API, with Firestore for data.',
                'An Expo app for Android and iOS on the same API.',
                'Database and file rules refuse everything by default, and tests check them.',
                'M-Pesa is designed so that a payment counts only after Safaricom confirms it. It is switched off.'
            ],
            techStack: ['Next.js', 'TypeScript', 'Expo', 'Firebase'],
            features: [
                { name: 'Search, filters and saved searches', state: 'Tested' },
                { name: 'Listing review and verified badge', state: 'Tested' },
                { name: 'Enquiries, leads and viewings', state: 'Tested' },
                { name: 'Automation with 31 rules', state: 'Tested, not scheduled' },
                { name: 'M-Pesa payments', state: 'Switched off' }
            ],
            challenges: 'Mobile money confirms later than it starts, so a screen can easily report success too early.',
            decisions: 'Starting a payment and confirming it are separate states, and only the confirmed state changes a record.',
            lessons: 'An empty page that says it is empty earns more trust than one filled with examples.',
            relatedSlugs: ['arungastudio-home-link', 'community-forum-platform']
        },
        {
            slug: 'community-forum-platform',
            title: 'Community Forum Platform',
            subtitle: 'Structured Discussions, Moderation & Member Collaboration',
            category: 'Community',
            ctaType: 'PRIVATE_WALKTHROUGH',
            status: 'Design walkthrough',
            statusNote: 'This page describes the design. The source is not published, and there is no demo.',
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
