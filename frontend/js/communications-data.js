/**
 * Structured Communications & Digital Strategy Portfolio Data
 * Separates verified campaign/account evidence from clearly labelled demonstration materials.
 */
(function (global) {
    'use strict';

    const COMMUNICATIONS_DATA = {
        positioning: {
            headline: 'Communications & Digital Strategy',
            tagline: 'Digital Communications | Content Strategy | Social Media & Audience Insights',
            summary: 'Bridging technical execution, brand storytelling, and audience-informed digital communications across Kenya and global remote teams.',
            brandIntroQuote: 'Some people wait for opportunity. We build it.',
            brandIntroAttribution: 'Arunga Studio — Brand Storytelling Principle'
        },

        campaignEvidence: [
            {
                id: 'arunga-studio-logo-story',
                title: 'Arunga Studio Logo Story',
                dateLabel: '2026 Story Feature',
                metricValue: '1.9K',
                metricLabel: 'Views',
                collaborationLabel: 'Collaboration: Arunga Studio × @vanillaaattack.ke',
                summary: 'Visual brand identity reveal introducing the Arunga Studio mark through short-form story distribution in collaboration with @vanillaaattack.ke.',
                attributionNote: 'Story reach reflects collaborative distribution involving Arunga Studio and @vanillaaattack.ke, not solely Arunga Studio’s own account.',
                mediaSlot: {
                    label: 'Original Story Screenshot — Arunga Studio Logo Story',
                    src: 'assets/images/Arunga Studio Logo Story.png',
                    status: 'Evidence Attached'
                }
            },
            {
                id: 'madaraka-day-story',
                title: 'Madaraka Day Campaign Story',
                dateLabel: '1 June 2026',
                metricValue: '1.6K',
                metricLabel: 'Views',
                collaborationLabel: 'Collaboration: Arunga Studio × @vanillaaattack.ke',
                summary: 'Timely Madaraka Day cultural storytelling piece connecting Kenyan self-reliance and builder spirit with Arunga Studio’s brand narrative.',
                attributionNote: 'Story reach reflects collaborative distribution involving Arunga Studio and @vanillaaattack.ke on 1 June 2026.',
                mediaSlot: {
                    label: 'Original Story Screenshot — Madaraka Day Campaign (1 June 2026)',
                    src: 'assets/images/Madaraka Day Campaign Story.png',
                    status: 'Evidence Attached'
                }
            },
            {
                id: 'arunga-studio-intro-story',
                title: 'Arunga Studio Introduction Story',
                dateLabel: '2026 Brand Launch',
                metricValue: '820',
                metricLabel: 'Views',
                collaborationLabel: 'Collaboration: Arunga Studio × @vanillaaattack.ke',
                summary: 'Foundational brand introduction story anchored by the statement: "Some people wait for opportunity. We build it."',
                attributionNote: 'Story reach reflects collaborative distribution involving Arunga Studio and @vanillaaattack.ke, not solely Arunga Studio’s own account.',
                mediaSlot: {
                    label: 'Original Story Screenshot — Arunga Studio Introduction',
                    src: 'assets/images/Arunga Studio Introduction Story.png',
                    status: 'Evidence Attached'
                }
            }
        ],

        instagramInsights: {
            account: '@vanillaaattack.ke',
            platform: 'Instagram',
            reportingPeriod: '14 November – 13 December',
            scopeNote: 'Metrics below belong strictly to @vanillaaattack.ke for the 14 November – 13 December reporting period and are not combined with other accounts.',
            metrics: [
                { label: 'Followers', value: '14,819', icon: 'fa-users' },
                { label: 'Total Views', value: '9,674', icon: 'fa-eye' },
                { label: 'Unique Viewers', value: '749', icon: 'fa-user-check' },
                { label: 'Interactions', value: '213', icon: 'fa-heart' },
                { label: 'Stories Views', value: '~9.1K', note: 'Approximately 9.1K views', icon: 'fa-bolt' },
                { label: 'Posts Views', value: '542', icon: 'fa-image' },
                { label: 'Profile Visits', value: '231', icon: 'fa-id-badge' }
            ],
            evidenceSlots: [
                {
                    title: 'Instagram Insights Overview (14 Nov – 13 Dec)',
                    description: 'Supplied Instagram Insights overview screenshot for @vanillaaattack.ke.',
                    src: 'assets/images/Instagram Insights Overview (14 Nov \u2013 13 Dec) 2026.png',
                    status: 'Evidence Attached'
                },
                {
                    title: 'Instagram Content Format Breakdown',
                    description: 'Supplied Instagram content format breakdown screenshot (14 Nov – 13 Dec).',
                    src: 'assets/images/Instagram Content Format Breakdown.png',
                    status: 'Evidence Attached'
                }
            ]
        },

        linkedinPage: {
            pageName: 'Arunga Studio',
            platform: 'LinkedIn Company Page',
            industry: 'Software Development',
            location: 'Nairobi',
            followers: '475',
            connectionsFollowing: '229',
            scopeNote: 'Verified page baseline only. Impressions and engagement figures are intentionally omitted until platform analytics screenshots are supplied.',
            evidenceSlot: {
                title: 'Arunga Studio LinkedIn Page Evidence',
                description: 'Screenshot of the Arunga Studio LinkedIn page displaying 475 followers, 229 connections following, Software Development industry, and Nairobi location.',
                src: 'assets/images/Arunga Studio LinkedIn Presence.png',
                status: 'Evidence Attached'
            }
        },

        audienceInsights: {
            title: 'Supplied Audience Insights',
            attributionBanner: 'Account Attribution Pending Verification: The attached audience screenshots display dashboard demographics without an account handle header. Figures are presented as supplied and are not attributed to a specific account until source-identifying evidence is confirmed.',
            metrics: [
                { label: 'Kenya Audience', value: '87%', detail: 'Primary geographic concentration' },
                { label: 'Age 18–24', value: '56.3%', detail: 'Core youth demographic' },
                { label: 'Age 25–34', value: '32.7%', detail: 'Young professional demographic' },
                { label: 'Combined 18–34', value: '89%', detail: 'Primary digital-native segment' },
                { label: 'English Language', value: '97.6%', detail: 'Primary audience language' }
            ],
            evidenceSlots: [
                {
                    title: 'Audience Demographics & Geography (Part 1)',
                    description: 'Age range breakdown (18–24: 56.3%, 25–34: 32.7%) and Top locations (Kenya: 87.0%). No account handle visible in screenshot.',
                    src: 'assets/images/Audience Demographics & Geography Screenshot.png',
                    status: 'Attribution Pending'
                },
                {
                    title: 'Audience Demographics & Geography (Part 2)',
                    description: 'Countries (Kenya: 87.0%) and Top languages (English: 97.6%). No account handle visible in screenshot.',
                    src: 'assets/images/Audience Demographics & Geography Screenshot 2.png',
                    status: 'Attribution Pending'
                }
            ]
        },

        relevantExperienceIds: ['arungastudio', 'open-university-kenya', 'excelerate-slu'],

        supportingCredentials: [
            {
                title: 'Digital Strategy Associate — Star Performer',
                issuer: 'Excelerate · Saint Louis University',
                issued: 'January 5, 2026',
                detail: '92% overall score; cross-functional digital initiatives, structured reports, presentations, and team communications.',
                image: 'assets/images/cert_excelerate.jpg',
                pdf: 'assets/Excelerate_Star_Performer.pdf'
            },
            {
                title: 'Jobberman Soft Skills Training',
                issuer: 'Jobberman · Mastercard Foundation · Propel',
                issued: 'November 27, 2025',
                detail: 'Communication, leadership, workplace collaboration, and professional presentation.',
                image: 'assets/images/cert_jobberman.jpg',
                pdf: 'assets/Jobberman_Soft_Skills.pdf'
            },
            {
                title: 'Soft Skills for Career Success',
                issuer: 'BrighterMonday Kenya',
                issued: 'November 10, 2025',
                detail: 'Certificate No. CERT-000000000595 — professional communication and workplace readiness.',
                image: 'assets/images/cert_brightermonday.jpg',
                pdf: 'assets/Soft_Skills_BrighterMonday.pdf'
            }
        ],

        mediaSubmissionChecklist: [
            {
                category: 'Campaign Graphics & Story Screenshots',
                status: 'Attached',
                items: [
                    { text: 'Arunga Studio Logo Story.png — Arunga Studio × @vanillaaattack.ke (1.9K views)', attached: true },
                    { text: 'Madaraka Day Campaign Story.png — 1 June 2026 collaboration (1.6K views)', attached: true },
                    { text: 'Arunga Studio Introduction Story.png — Brand introduction story', attached: true }
                ]
            },
            {
                category: 'Instagram Analytics Screenshots (@vanillaaattack.ke)',
                status: 'Attached',
                items: [
                    { text: 'Instagram Insights Overview (14 Nov – 13 Dec) 2026.png', attached: true },
                    { text: 'Instagram Content Format Breakdown.png (14 Nov – 13 Dec)', attached: true }
                ]
            },
            {
                category: 'LinkedIn Page & Audience Evidence',
                status: 'Attached (Attribution Pending on Demographics)',
                items: [
                    { text: 'Arunga Studio LinkedIn Presence.png (475 followers, 229 connections following, Nairobi)', attached: true },
                    { text: 'Audience Demographics & Geography Screenshot.png & Screenshot 2.png (account attribution pending)', attached: true }
                ]
            },
            {
                category: 'Certificates & Optional Content Decks',
                status: '3 Verified · Optional Pending',
                items: [
                    { text: 'Verified certificates linked: Excelerate Star Performer, Jobberman Soft Skills, BrighterMonday Soft Skills', attached: true },
                    { text: 'Optional copy decks, caption samples, or OUK outreach collateral (not yet supplied)', attached: false }
                ]
            }
        ],

        demonstrations: [
            {
                id: 'comms-impact-storytelling',
                badge: 'EDITORIAL PERSPECTIVE · IMPACT STORYTELLING',
                category: 'Communications & Impact',
                title: 'Communications & Impact Storytelling',
                subtitle: 'Human-centred communication, energy access, technology, community impact, and responsible storytelling',
                disclaimer: 'Editorial perspective outlining core communications interests and principles across technology, energy access, and community-centred work.',
                summary: 'Connecting human-centred storytelling, clean energy access, practical technology, and community trust without overclaiming.',
                sections: [
                    {
                        heading: 'Human-Centred Communication & Community Impact',
                        body: 'Effective corporate and brand communication starts with real people rather than abstract product claims. Whether communicating higher education access, local commerce, or clean energy adoption across Kenya and East Africa, clear language and lived human context build lasting credibility.'
                    },
                    {
                        heading: 'Energy Access, Technology & Everyday Livelihoods',
                        body: 'Energy access, digital inclusion, and practical technology directly shape study hours, small-business continuity, and community resilience. Communicating impact responsibly means linking technical capability to tangible everyday outcomes while keeping claims grounded and verifiable.'
                    },
                    {
                        heading: 'Responsible Storytelling & Audience-Informed Execution',
                        body: 'Strong storytelling pairs editorial empathy with measurable discipline — combining structured reporting (Excelerate, 92% Star Performer), direct stakeholder outreach (Open University of Kenya), brand narrative work (Arunga Studio), and transparent audience analytics.'
                    }
                ]
            },
            {
                id: 'weekly-media-monitoring',
                badge: 'DEMONSTRATION SAMPLE · NOT REAL MEDIA COVERAGE',
                category: 'Media Intelligence',
                title: 'Weekly Media Monitoring Report (Sample Template)',
                subtitle: 'Illustrative communications briefing format for East Africa technology, clean-energy, and corporate reputation tracking',
                disclaimer: 'DEMONSTRATION ONLY: Illustrative sample structure. Entries below are generic examples and do NOT represent real company media coverage or actual press metrics.',
                summary: 'Structured weekly brief organizing sector news, stakeholder sentiment, policy watch, and recommended PR actions for leadership.',
                tableHeaders: ['Topic / Theme (Illustrative)', 'Channel Tier', 'Sentiment', 'Comms Relevance & Suggested Action'],
                tableRows: [
                    ['Off-grid solar affordability & PAYG access in rural counties', 'National Print & Digital', 'Positive (Sample)', 'Archive quote for impact storytelling; align regional spokespeople notes.'],
                    ['Kenya county renewable energy & clean lighting initiatives', 'Regional Broadcast / Radio', 'Neutral / Informational (Sample)', 'Track county partnership opportunities for community comms calendar.'],
                    ['Consumer electronics warranty & after-sales service discussions', 'Social & Community Forums', 'Watchlist (Sample)', 'Share FAQ and verified service-center locator messaging with customer care.']
                ],
                sections: [
                    {
                        heading: 'Standard Reporting Cadence (Template Workflow)',
                        body: '1. Daily keyword & outlet scan across national press, broadcast summaries, and digital channels. 2. Categorization by theme (Product/PAYG, Policy, Community Impact, Customer Care). 3. Weekly executive summary delivered with key takeaways and flagged follow-ups.'
                    }
                ]
            },
            {
                id: 'internal-newsletter',
                badge: 'DEMONSTRATION SAMPLE · NOT AN OFFICIAL INTERNAL DOCUMENT',
                category: 'Internal Communications',
                title: 'Internal Staff Newsletter / Announcement (Sample)',
                subtitle: 'Illustrative monthly internal update connecting headquarters teams and regional field operations',
                disclaimer: 'DEMONSTRATION ONLY: Fictionalized sample template created to demonstrate internal communications tone, structure, and clarity. Not an official company document.',
                summary: 'Clear, scannable internal announcement format built for distributed Nairobi and field teams.',
                sections: [
                    {
                        heading: 'Sample Subject: Field Spotlight & Q2 Customer Storytelling Guidelines',
                        body: 'Hello Team — Thank you to everyone across Nairobi operations, regional hubs, and customer support for keeping service standards high this month. Below are three quick updates to keep our shared messaging aligned.'
                    },
                    {
                        heading: '1. Spotlight: Community Stories from the Field',
                        body: 'Communications is collecting short customer and agent stories showing how clean lighting supports evening study and small shops. If you meet a customer willing to share their story, please log consent via the standard internal intake form.'
                    },
                    {
                        heading: '2. Key Reminders & Upcoming Dates',
                        body: '• Town Hall Q&A submissions close Wednesday at 3:00 PM EAT.\n• Updated brand visual checklist is pinned in the shared comms folder.\n• Contact the Corporate Communications desk for press or event speaking requests.'
                    }
                ]
            },
            {
                id: 'event-summary',
                badge: 'DEMONSTRATION SAMPLE · ILLUSTRATIVE FORMAT',
                category: 'Event Communications',
                title: 'Post-Event Communications Summary (Sample Brief)',
                subtitle: 'Illustrative wrap-up report for a Nairobi stakeholder & community energy forum',
                disclaimer: 'DEMONSTRATION ONLY: Template demonstrating post-event reporting structure. Does not describe an actual company event.',
                summary: 'Executive one-pager capturing attendance framing, core messages, stakeholder takeaways, and post-event amplification steps.',
                sections: [
                    {
                        heading: 'Event Overview (Illustrative)',
                        body: 'Format: Regional Clean Energy & Community Access Roundtable (Nairobi). Audience: Policy observers, community partners, media contacts, and internal leads.'
                    },
                    {
                        heading: 'Key Narrative Takeaways',
                        body: '• Emphasized practical affordability and after-sales reliability as drivers of long-term solar adoption.\n• Highlighted collaboration between local distribution networks and community education.'
                    },
                    {
                        heading: 'Post-Event Comms Checklist',
                        body: '• Distribute approved photo recap and thank-you note to speakers within 24 hours.\n• Publish short LinkedIn recap post with verified quotes.\n• Log stakeholder follow-up requests for Partnerships and Public Affairs.'
                    }
                ]
            },
            {
                id: 'media-coverage-tracker',
                badge: 'DEMONSTRATION SAMPLE · ILLUSTRATIVE TRACKER',
                category: 'PR Operations',
                title: 'Media Coverage Tracker (Sample Log)',
                subtitle: 'Structured PR tracking matrix for press releases, journalist inquiries, and coverage follow-up',
                disclaimer: 'DEMONSTRATION ONLY: Placeholder rows illustrate tracker columns and workflow; no real outlet placements or reach numbers are claimed.',
                summary: 'Audit-ready spreadsheet/table schema separating pitched, published, and follow-up coverage states.',
                tableHeaders: ['Date (Sample)', 'Outlet Category', 'Story Angle (Illustrative)', 'Status', 'Owner Action'],
                tableRows: [
                    ['Week 1', 'Business Daily / Tier-1 Print (Sample)', 'Clean energy financing access for households', 'Template Logged', 'Attach verified clip link once published'],
                    ['Week 2', 'Tech & Innovation Blog (Sample)', 'Digital tools supporting field service reliability', 'Pitch Drafted', 'Review spokesperson quote before outreach'],
                    ['Week 3', 'Community Radio Network (Sample)', 'Customer safety & authentic product awareness', 'Scheduled', 'Prepare Kiswahili & English talking points']
                ]
            }
        ]
    };

    global.PORTFOLIO_COMMUNICATIONS_DATA = COMMUNICATIONS_DATA;
})(window);
