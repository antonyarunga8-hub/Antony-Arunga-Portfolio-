/**
 * Structured Communications & Digital Strategy Portfolio Data
 * Separates verified campaign/account evidence from clearly labelled demonstration materials.
 */
(function (global) {
    'use strict';

    const COMMUNICATIONS_DATA = {
        positioning: {
            headline: 'Communications & Digital Strategy',
            tagline: 'Corporate Communications | Brand Storytelling | Digital Strategy',
            summary: 'Bridging technical execution, brand storytelling, and audience-informed digital communications across Kenya and global remote teams.',
            professionalPositioning: 'Across my work as Founder & Lead Software Engineer at Arunga Studio, Student Recruiter at the Open University of Kenya (appointed by the Office of the Deputy Vice Chancellor, Academic Affairs), and Digital Strategy Associate (Star Performer, 92%) with Excelerate · Saint Louis University, I pair human-centred storytelling with structured reporting, stakeholder outreach, and digital execution.',
            brandIntroQuote: 'Some people wait for opportunity. We build it.',
            brandIntroAttribution: 'Arunga Studio — Brand Storytelling Principle'
        },

        fieldObservation: {
            badge: 'Firsthand field observation',
            title: 'A Moment at Dusk: A Firsthand Field Observation',
            timeContext: 'Around 7:00 PM · Remote area',
            disclosure: 'Personal field observation — not a formal customer interview, verified customer testimonial, or company case study.',
            account: 'Around 7:00 PM in a remote area—right as evening darkness set in—someone approached with a portable solar light and speaker on a stand, playing audio as the light switched on. That real-world moment reinforced a core belief behind my work: clean energy and practical technology communicate best when people see how they fit into everyday life at dusk—providing dependable light, sound, and easy placement without abstract jargon or overclaiming.',
            reflection: 'Effective clean-energy communication should connect technology to practical everyday experiences and use clear, grounded language that respects how people actually live and work.',
            mediaSlot: {
                title: 'Original Field Observation Photographs (Pending Upload)',
                description: 'Original photographs associated with this observation are not yet attached. Any identifiable imagery will only be published after explicit consent and authorization are confirmed.',
                expectedFile: 'Pending original photograph upload & consent confirmation'
            }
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
                { label: 'Combined 18–34', value: '89%', detail: 'Calculated sum of 18–24 (56.3%) and 25–34 (32.7%)' },
                { label: 'English Language', value: '97.6%', detail: 'Displayed language distribution in supplied screenshot' }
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
                badge: 'ILLUSTRATIVE TEMPLATE · NOT ACTUAL MEDIA COVERAGE',
                category: 'Media Intelligence',
                title: 'Weekly Media Monitoring Report (Sample Template)',
                subtitle: 'Illustrative media monitoring template — not actual media coverage.',
                disclaimer: 'Illustrative media monitoring template — not actual media coverage. Placeholders below demonstrate structure only and do not represent real outlet mentions, sentiment findings, or reach figures.',
                summary: 'Structured weekly brief organizing monitoring date, outlet tier, sentiment, communications relevance, and follow-up actions.',
                tableHeaders: [
                    'Date Monitored',
                    'Topic / Theme',
                    'Source / Outlet',
                    'Channel Tier',
                    'Sentiment',
                    'Communications Relevance',
                    'Suggested Action',
                    'Source URL',
                    'Publication Date'
                ],
                tableRows: [
                    [
                        '[Insert date monitored]',
                        'Off-grid solar access & everyday household utility (Illustrative)',
                        '[Insert verified outlet]',
                        'National Print & Digital (Template)',
                        '[Pending verified review]',
                        'Supports grounded messaging around practical evening lighting and household utility.',
                        'Archive verified clip and note key phrasing for communications team review.',
                        '[Insert source URL]',
                        '[Insert publication date]'
                    ],
                    [
                        '[Insert date monitored]',
                        'County clean-energy & community lighting initiatives (Illustrative)',
                        '[Insert verified outlet]',
                        'Regional Broadcast / Radio (Template)',
                        '[Pending verified review]',
                        'Highlights local stakeholder context and regional outreach opportunities.',
                        'Flag for stakeholder comms calendar if verified by regional team.',
                        '[Insert source URL]',
                        '[Insert publication date]'
                    ],
                    [
                        '[Insert date monitored]',
                        'Product warranty & after-sales service discussions (Illustrative)',
                        '[Insert verified outlet]',
                        'Social & Community Channels (Template)',
                        '[Pending verified review]',
                        'Surfaces customer questions that require clear, accurate support messaging.',
                        'Share verified FAQ & service-center guidance with customer care.',
                        '[Insert source URL]',
                        '[Insert publication date]'
                    ]
                ],
                sections: [
                    {
                        heading: 'Standard Reporting Cadence (Template Workflow)',
                        body: '1. Daily keyword and outlet scan across national press, broadcast summaries, and digital channels.\n2. Categorization by theme, channel tier, and verified sentiment.\n3. Weekly summary delivered with source URLs, publication dates, and suggested communications actions.'
                    }
                ]
            },
            {
                id: 'internal-newsletter',
                badge: 'ILLUSTRATIVE SAMPLE · NOT AN ACTUAL COMPANY ANNOUNCEMENT',
                category: 'Internal Communications',
                title: 'Internal Staff Newsletter / Announcement (Sample)',
                subtitle: 'Illustrative internal communications sample — not an actual company announcement.',
                disclaimer: 'Illustrative internal communications sample — not an actual company announcement. No real staff names, company policies, internal contacts, or live deadlines are represented.',
                summary: 'Clear, scannable internal announcement format built for distributed corporate and regional teams.',
                sections: [
                    {
                        heading: 'Header Metadata (Illustrative)',
                        body: 'Sender: Corporate Communications Team (Illustrative)\nPublication date: Not specified — illustrative sample\nSubject: [Illustrative] Monthly Operations & Storytelling Guidelines Update'
                    },
                    {
                        heading: 'Opening Message',
                        body: 'Hello Team — Thank you to everyone across head-office and regional operations for keeping service quality and clear customer communication consistent. Below are key illustrative updates to keep shared messaging aligned.'
                    },
                    {
                        heading: 'Main Updates',
                        body: '• Everyday Utility Storytelling: Prioritize clear, grounded language showing how products fit into daily life without overclaiming.\n• Visual & Consent Standards: Ensure written consent is logged before submitting or publishing any identifiable field photographs.'
                    },
                    {
                        heading: 'Staff Action / Reminder',
                        body: '• Please submit team updates or story leads by [Insert approved deadline].\n• Route external media or speaking requests through the designated Corporate Communications contact.'
                    },
                    {
                        heading: 'Closing',
                        body: 'Thank you for your continued support and collaboration.\n— Corporate Communications Team (Illustrative)'
                    }
                ]
            },
            {
                id: 'event-summary',
                badge: 'ILLUSTRATIVE TEMPLATE · NOT A REPORT OF AN ACTUAL EVENT',
                category: 'Event Communications',
                title: 'Post-Event Communications Summary (Sample Brief)',
                subtitle: 'Illustrative post-event communications template — not a report of an actual event.',
                disclaimer: 'Illustrative post-event communications template — not a report of an actual event. All items below represent proposed planning structure, not completed work or actual attendance.',
                summary: 'Reusable post-event brief distinguishing proposed deliverables and follow-up actions from completed work.',
                sections: [
                    {
                        heading: 'Event Overview (Clearly Illustrative)',
                        body: 'Event title: [Illustrative] Regional Clean Energy & Community Access Roundtable\nEvent date: Not provided\nEvent purpose: Outline a structured post-event communications wrap-up linking stakeholder engagement with clear public messaging.'
                    },
                    {
                        heading: 'Intended Stakeholder Categories & Key Messages',
                        body: '• Intended stakeholders: Community partners, regional operations leads, policy observers, and local media contacts.\n• Key messages: Grounded everyday utility, dependable service, and transparent community communication.'
                    },
                    {
                        heading: 'Proposed Communication Deliverables (Planned — Not Completed)',
                        body: '• Proposed: Draft internal recap note summarizing approved talking points.\n• Proposed: Prepare short social media summary post pending leadership sign-off and verified media.'
                    },
                    {
                        heading: 'Proposed Follow-Up Actions & Suggested Responsible Role',
                        body: '• Proposed follow-up: Circulate thank-you notes and log stakeholder questions for follow-up.\n• Suggested responsible role: Corporate Communications Intern / Communications Coordinator (supporting Communications Lead).'
                    }
                ]
            },
            {
                id: 'media-coverage-tracker',
                badge: 'ILLUSTRATIVE TRACKER · NO ACTUAL PLACEMENTS REPRESENTED',
                category: 'PR Operations',
                title: 'Media Coverage Tracker (Sample Log)',
                subtitle: 'Illustrative media tracking template — no actual placements represented.',
                disclaimer: 'Illustrative media tracking template — no actual placements represented. Status lifecycle: Draft → Approved → Pitched → Published → Follow-up.',
                summary: 'Audit-ready PR tracking schema using the Draft → Approved → Pitched → Published → Follow-up lifecycle.',
                tableHeaders: [
                    'Date Logged',
                    'Outlet / Source',
                    'Story Angle',
                    'Status',
                    'Publication Date',
                    'Source URL / Published Clip',
                    'Owner Action'
                ],
                tableRows: [
                    [
                        '[Insert date logged]',
                        '[Insert verified outlet]',
                        'Everyday utility of portable clean-energy lighting (Illustrative)',
                        'Draft',
                        '[Add publication date]',
                        '[Add source URL]',
                        '[Record next action]'
                    ],
                    [
                        '[Insert date logged]',
                        '[Insert verified outlet]',
                        'Community access & service reliability messaging (Illustrative)',
                        'Approved',
                        '[Add publication date]',
                        '[Add source URL]',
                        '[Record next action]'
                    ],
                    [
                        '[Insert date logged]',
                        '[Insert verified outlet]',
                        'Regional stakeholder outreach & education brief (Illustrative)',
                        'Pitched',
                        '[Add publication date]',
                        '[Add source URL]',
                        '[Record next action]'
                    ],
                    [
                        '[Insert date logged]',
                        '[Insert verified outlet]',
                        'Verified feature follow-up & clip archiving (Illustrative)',
                        'Published → Follow-up',
                        '[Add publication date]',
                        '[Add source URL]',
                        '[Record next action]'
                    ]
                ]
            }
        ]
    };

    global.PORTFOLIO_COMMUNICATIONS_DATA = COMMUNICATIONS_DATA;
})(window);
