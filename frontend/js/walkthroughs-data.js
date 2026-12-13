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
            status: 'Architecture & MVP',
            statusNote: 'Implemented architecture design and UI concepts; live private router control requires a dedicated local gateway agent with authenticated tunneling — browsers cannot directly access private LAN routers.',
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
            status: 'Commercial Product',
            statusNote: 'Explore real product availability and checkout directly on ArungaStudio. No fabricated pricing or mock checkout flows are hosted on this portfolio.',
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
            status: 'MVP',
            statusNote: 'Clearly scoped as an MVP for the Kenyan real estate market. Where M-Pesa STK Push is integrated, an initiated push never counts as a completed payment until a verified Daraja callback confirms settlement with idempotency checks.',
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

    global.PORTFOLIO_WALKTHROUGHS = WALKTHROUGHS;
})(window);
