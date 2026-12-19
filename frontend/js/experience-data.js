/**
 * Centralized Professional Experience, Education & Training Data
 * Single source of truth for index.html, about.html, and chatbot.js.
 */
(function (global) {
    'use strict';

    const PROFESSIONAL_EXPERIENCE = [
        {
            id: 'arungastudio',
            organization: 'arungastudio',
            role: 'Founder & Lead Software Engineer',
            employmentType: 'Studio / Self-Employed',
            location: 'Nairobi, Kenya · Remote',
            startDate: null, // Start date omitted until business registration date is formally verified
            endDate: null,
            current: true,
            duration: 'Active Studio',
            periodLabel: 'Active Studio',
            description: 'Transforming complex problems into clean, digital experiences | Kenya',
            achievements: [
                'Leading end-to-end custom web, mobile, and AI software engineering projects for clients.',
                'Specializing in full-stack architecture, automated AI workflows, CRM integrations, and interactive digital solutions.',
                'Creator and maintainer of the Ynot AI assistant engine and ArungaStudio commercial web products.'
            ],
            technologies: ['Full-Stack Architecture', 'AI Workflows', 'MERN & Python', 'Flutter'],
            verificationStatus: 'verified_active_studio',
            displayOrder: 1,
            featured: true,
            logo: 'assets/images/arungastudio-logo.png',
            websiteUrl: 'https://arunga-studio.web.app/',
            contactEmail: 'arungacreative@gmail.com'
        },
        {
            id: 'freelancer-com',
            organization: 'Freelancer.com',
            role: 'AI Engineer | Full Stack Web App Developer',
            employmentType: 'Freelance',
            location: 'Nairobi County, Kenya · Remote (Global Clients)',
            startDate: 'December 2025',
            endDate: null,
            current: true,
            duration: 'Ongoing',
            periodLabel: 'December 2025 – Present',
            description: 'Delivering end-to-end full-stack web applications, AI quality benchmarking, and specialized dataset collections for international clients with a 100% project acceptance rate.',
            achievements: [
                'Architecting fast, responsive, and secure custom web apps using PHP, Python (Flask/Django), JavaScript, HTML5/CSS3, and SQL/NoSQL databases.',
                'Executing high-quality image & multimodal data collection, prompt adherence evaluations, and AI model quality benchmarks.',
                'Integrating third-party REST APIs, payment gateways, automated workflows, and high-performance SEO architectures.',
                'Awarded platform milestones including Verified Identity and the Nine-to-Fiver badge for successful bidding and timely client delivery.'
            ],
            technologies: ['Full Stack Development', 'Python (Flask / Django)', 'PHP & MySQL', 'AI Quality Assessment', 'SEO & API Integration'],
            badges: ['Verified Identity', 'Nine-to-Fiver Award', '$15.00 USD/hr · 100% Accept Rate'],
            verificationStatus: 'verified_platform_profile',
            displayOrder: 2,
            featured: true
        },
        {
            id: 'open-university-kenya',
            organization: 'The Open University of Kenya (OUK)',
            role: 'Student Recruiter',
            employmentType: 'Contract',
            location: 'Nairobi County, Kenya · Remote',
            startDate: 'April 2026',
            endDate: null,
            current: true,
            duration: 'Ongoing',
            periodLabel: 'April 2026 – Present',
            description: 'Appointed by the Office of the Deputy Vice Chancellor, Academic Affairs to recruit and guide prospective students into OUK programs.',
            achievements: [
                'Officially appointed by the Office of the Deputy Vice Chancellor, Academic Affairs.',
                'Helping Kenyans access quality higher education regardless of location.',
                'Recruiting and guiding prospective students into OUK programs and degree pathways.'
            ],
            technologies: ['Communication', 'Higher Education', 'Student Advisory'],
            verificationStatus: 'verified_appointment',
            displayOrder: 3,
            featured: false
        },
        {
            id: 'flyrank-ai',
            organization: 'FlyRank AI',
            role: 'Machine Learning Engineering Intern',
            employmentType: 'Internship',
            location: 'Nairobi County, Kenya · Remote',
            startDate: 'June 2026',
            endDate: 'August 2026',
            current: false,
            duration: '3 months',
            periodLabel: 'June 2026 – August 2026',
            description: 'Completed a 3-month Machine Learning Engineering Internship at FlyRank AI focused on applied ML, AI chatbot advancement, and AI search optimization.',
            achievements: [
                'Contributed to AI chatbot advancement, conversational response pipelines, and applied machine learning workflows.',
                'Developed and benchmarked applied machine learning models and intelligent ranking algorithms.',
                'Implemented AI-driven search optimization pipelines for improved relevance and indexing speed.'
            ],
            technologies: ['Machine Learning', 'Python', 'Chatbot Advancement', 'AI Search Optimization', 'Applied ML'],
            verificationStatus: 'owner_corrected_dates',
            displayOrder: 4,
            featured: true
        },
        {
            id: 'imerit-scholars',
            organization: 'iMerit Scholars',
            role: 'AI Software Engineer',
            employmentType: 'Freelance',
            location: 'Nairobi County, Kenya · Remote',
            startDate: 'March 2026',
            endDate: 'June 2026',
            current: false,
            duration: '4 months',
            periodLabel: 'March 2026 – June 2026',
            description: 'Served as an AI Image & Video Quality Evaluator, reviewing generative model outputs based on prompt adherence, visual quality, and overall output fidelity.',
            achievements: [
                'Evaluated AI-generated image and video pairs for prompt adherence and visual fidelity.',
                'Conducted prompt engineering, model alignment evaluations, and systematic data analysis.',
                'Performed structured benchmark reviews to assist frontier AI lab training pipelines.'
            ],
            technologies: ['Artificial Intelligence (AI)', 'Prompt Engineering', 'Quality Evaluation'],
            verificationStatus: 'owner_corrected_dates_title_pending_linkedin_cross_check',
            displayOrder: 5,
            featured: false
        },
        {
            id: 'crowdgen',
            organization: 'CrowdGen',
            role: 'Artificial Intelligence Engineer',
            employmentType: 'Freelance',
            location: 'Nairobi County, Kenya · Remote',
            startDate: 'January 2026',
            endDate: 'April 2026',
            current: false,
            duration: '4 months',
            periodLabel: 'January 2026 – April 2026',
            description: 'Contributed to AI dataset preparation, audio transcription, multilingual NLP data validation, and model fine-tuning tasks.',
            achievements: [
                'Performed high-accuracy audio transcription and speech data annotation for speech recognition models.',
                'Validated multilingual NLP datasets and training samples for natural language understanding.',
                'Conducted linguistic analysis and data quality verification for AI localization projects.'
            ],
            technologies: ['Artificial Intelligence (AI)', 'Audio Transcription', 'NLP Data Validation'],
            verificationStatus: 'owner_corrected_dates',
            displayOrder: 6,
            featured: false
        },
        {
            id: 'excelerate-slu',
            organization: 'Excelerate · Saint Louis University',
            role: 'Digital Strategy Associate — Star Performer',
            employmentType: 'Internship',
            location: 'Nairobi County, Kenya · Remote',
            startDate: 'December 2025',
            endDate: 'June 2026',
            current: false,
            duration: '7 months',
            periodLabel: 'December 2025 – June 2026',
            description: 'Completed the Digital Strategy Associate Remote Internship with a 92% score and Star Performer recognition.',
            achievements: [
                'Collaborated across cross-functional teams to plan and execute digital initiatives.',
                'Prepared structured reports, presentations, and data-driven insights (92% overall score).',
                'Built Badges, Certificates & Edit Profile screens for the team Flutter application.',
                'Awarded Star Performer recognition for outstanding achievement.',
                'Delivered live project showcase: excelerate-digital-experience.netlify.app'
            ],
            technologies: ['Digital Strategy', 'Flutter', 'Star Performer', '92% Score'],
            projectUrl: 'https://excelerate-digital-experience.netlify.app/',
            verificationStatus: 'verified_certificate_and_owner_dates',
            displayOrder: 7,
            featured: true
        },
        {
            id: 'nobel-learning-pbc',
            organization: 'Nobel Learning PBC',
            role: 'Web Developer Intern',
            employmentType: 'Internship',
            location: 'Nairobi County, Kenya · Remote',
            startDate: 'December 2025',
            endDate: 'June 2026',
            current: false,
            duration: '7 months',
            periodLabel: 'December 2025 – June 2026',
            description: 'Contributed to frontend and backend web engineering initiatives with cross-device compatibility focus.',
            achievements: [
                'Led frontend development and cross-device compatibility improvements.',
                'Built and maintained frontend components using JavaScript, React, HTML5, and CSS3.',
                'Supported backend development using PHP, Python, and MySQL.'
            ],
            technologies: ['React', 'JavaScript', 'PHP & MySQL', 'Python'],
            verificationStatus: 'owner_corrected_dates_relationship_flagged',
            displayOrder: 8,
            featured: false
        }
    ];

    // ---- Additions (Dec 2026): roles aligned with LinkedIn. Appended only; no existing entry is modified. ----
    // featured:false keeps the homepage "featured" set exactly as it was; displayOrder is fractional/appended so existing order is unchanged.
    PROFESSIONAL_EXPERIENCE.push(
        {
            id: 'mastercard-foundation-associates',
            organization: 'Mastercard Foundation',
            role: 'Software Engineer',
            employmentType: 'Internship',
            location: 'Nairobi County, Kenya · Remote',
            startDate: 'June 2026',
            endDate: null,
            current: true,
            duration: 'Ongoing',
            periodLabel: 'June 2026 – Present',
            description: 'Selected for the competitive 12-month Mastercard Foundation Associates Program, which places high-potential young African professionals in growth-stage organizations.',
            achievements: [
                'Selected through the competitive Mastercard Foundation Associates Program (12 months).',
                'Working remotely as a Software Engineer in a growth-stage organization placement, focused on engineering and web engineering.'
            ],
            technologies: ['Software Engineering', 'Web Engineering'],
            verificationStatus: 'linkedin_matched',
            displayOrder: 2.5,
            featured: false
        },
        {
            id: 'arunga-bar-pos',
            organization: 'Arunga Bar',
            role: 'Software Engineer — POS Systems',
            employmentType: 'Freelance',
            location: 'Nairobi County, Kenya · Remote',
            startDate: 'January 2020',
            endDate: 'January 2026',
            current: false,
            duration: '6 yrs 1 mo',
            periodLabel: 'January 2020 – January 2026',
            description: 'Designed, built, and maintained the cross-platform Arunga Bar POS System remotely, supporting point-of-sale billing, inventory tracking, and order/reservation workflows for hospitality operations.',
            achievements: [
                'Engineered multi-platform client workflows using Flutter and Firebase for real-time sales, stock updates, and state synchronization.',
                'Automated shift closeouts, item cataloging, and receipt/record tracking to reduce manual reconciliation errors.',
                'Iterated on UI reliability, edge-case handling, and operational flows based on on-site staff feedback.'
            ],
            technologies: ['Point of Sale (POS) Systems', 'Flutter', 'Firebase'],
            verificationStatus: 'linkedin_matched',
            displayOrder: 9,
            featured: false
        },
        {
            id: 'cheers-hotel',
            organization: 'Cheers Hotel',
            role: 'Customer Service & Sales / POS Developer',
            employmentType: 'Part-time',
            location: 'Nairobi County, Kenya · On-site',
            startDate: 'January 2020',
            endDate: 'January 2026',
            current: false,
            duration: '6 yrs 1 mo',
            periodLabel: 'January 2020 – January 2026',
            description: 'Delivered high-touch customer service and daily front-line operations (about 200 customers a day), building strong guest relationships and ensuring smooth service delivery.',
            achievements: [
                'Managed guest inquiries, bookings, and issue resolution promptly to maintain high customer satisfaction and repeat visits.',
                'Supported daily sales, order tracking, and accurate record-keeping during peak operating hours.',
                'Collaborated closely with team members across departments to streamline workflows and keep service running reliably.',
                'Designed and built a custom Cheers Hotel Sales & Records POS system (Windows & Android) with LAN receipt printing to modernize daily sales tracking and operations.',
                'Diagnosed and fixed a receipt-printing delay in live operation (stuck print-queue backlog), then documented the symptoms, fix, and a routine check.'
            ],
            technologies: ['Problem Solving', 'Point of Sale (POS) Systems', 'Customer Support', 'Flutter'],
            verificationStatus: 'linkedin_matched',
            displayOrder: 10,
            featured: false
        }
    );

    // ---- Addition (Dec 2026): CloudFactory contract role, text matched to LinkedIn. ----
    PROFESSIONAL_EXPERIENCE.push({
        id: 'cloudfactory-data-specialist',
        organization: 'CloudFactory',
        role: 'Data Specialist',
        employmentType: 'Contract',
        location: 'Nairobi County, Kenya · Remote',
        startDate: 'September 2026',
        endDate: null,
        current: true,
        duration: 'Ongoing',
        periodLabel: 'September 2026 – Present',
        description: "Working as an Independent Contractor Data Specialist on CloudFactory's data annotation and labeling programs, supporting AI/ML training pipelines for global clients.",
        achievements: [
            "Maintain strict speed and accuracy benchmarks against CloudFactory's SLA and Fulfillment/Throughput/Accuracy standards across assigned workstreams",
            'Deliver consistent, high-quality output under reserved shift schedules while accurately tracking time and task activity',
            "Uphold data confidentiality and handling standards for client information as outlined in CloudFactory's Policy Documents",
            'Collaborate with the Talent Operations team and attend project engagement sessions to stay aligned on evolving project requirements',
            'Apply an engineering mindset — pattern recognition, attention to edge cases, and process discipline — to improve annotation accuracy and throughput'
        ],
        technologies: ['Data Annotation', 'Data Labeling', 'Data Quality Assurance', 'Attention to Detail', 'Machine Learning', 'Teamwork'],
        verificationStatus: 'linkedin_matched',
        displayOrder: 2.4,
        featured: false
    });

    const EDUCATION_RECORDS = [
        {
            id: 'uopeople',
            institution: 'University of the People',
            program: 'Computer Science / Software Engineering Studies',
            status: 'Currently Enrolled (In Progress)',
            period: 'Current Student',
            location: 'Online · Global',
            icon: 'fa-university',
            color: 'blue',
            skills: ['Computer Science', 'Software Engineering', 'Algorithms'],
            verificationStatus: 'enrolled_in_progress'
        },
        {
            id: 'moringa-school',
            institution: 'Moringa School',
            program: 'Artificial Intelligence Program (AI Software Engineer)',
            status: 'Completed · Certificate & Certificate of Merit',
            period: 'December 1, 2025 – December 18, 2025',
            location: 'Nairobi, Kenya',
            icon: 'fa-graduation-cap',
            color: 'orange',
            skills: ['Artificial Intelligence', 'Machine Learning', 'Prompt Engineering']
        },
        {
            id: 'ist-kenya',
            institution: 'Institute Of Software Technologies',
            program: 'Computer Software Technology / Technician',
            status: 'Completed / Coursework',
            period: '2025 – 2026',
            location: 'Nairobi, Kenya',
            icon: 'fa-laptop-code',
            color: 'red',
            skills: ['PHP', 'HTML5', 'SQL', 'Web Systems']
        }
    ];

    const TRAINING_RECORDS = [
        {
            id: 'cloudfactory-training',
            organization: 'CloudFactory',
            program: 'Data Annotation & AI Quality Training Program',
            completedDate: 'September 4, 2026',
            classification: 'Completed Training',
            description: 'Completed CloudFactory technical readiness and data annotation quality training covering multimodal dataset accuracy and quality assurance benchmarks.',
            skills: ['Data Annotation', 'Data Labeling', 'Quality Assurance']
        }
    ];

    function validateExperienceData() {
        const errors = [];
        const ids = new Set();

        PROFESSIONAL_EXPERIENCE.forEach((item) => {
            if (!item.id || !item.organization || !item.role) {
                errors.push(`Missing required fields in ${item.id || 'unknown'}`);
            }
            if (ids.has(item.id)) {
                errors.push(`Duplicate experience id: ${item.id}`);
            }
            ids.add(item.id);

            if (!item.current && !item.endDate) {
                errors.push(`Completed role ${item.id} must have an explicit endDate`);
            }
            if (!item.current && typeof item.periodLabel === 'string' && item.periodLabel.includes('Present')) {
                errors.push(`Completed role ${item.id} must not use Present`);
            }
        });

        return { valid: errors.length === 0, errors };
    }

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function renderExperienceTimeline(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const sorted = [...PROFESSIONAL_EXPERIENCE].sort((a, b) => a.displayOrder - b.displayOrder);
        container.innerHTML = sorted.map((exp) => {
            const isStudio = exp.id === 'arungastudio';
            const statusPill = exp.current
                ? `<span class="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold px-3 py-1 rounded-full">${escapeHtml(exp.periodLabel)}</span>`
                : `<span class="bg-blue-500/20 text-blue-300 border border-blue-500/40 text-xs font-bold px-3 py-1 rounded-full">${escapeHtml(exp.periodLabel)} · ${escapeHtml(exp.duration)}</span>`;

            const extraBadges = (exp.badges || []).map((b) =>
                `<span class="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold px-2.5 py-0.5 rounded-full">${escapeHtml(b)}</span>`
            ).join('');

            const techBadges = (exp.technologies || []).map((t) =>
                `<span class="inline-block bg-blue-500/20 text-blue-300 text-xs font-semibold px-3 py-1 rounded-full">${escapeHtml(t)}</span>`
            ).join('');

            const projectLinkHtml = exp.projectUrl
                ? `<p class="mt-3 text-xs"><a href="${escapeHtml(exp.projectUrl)}" target="_blank" rel="noopener noreferrer" class="text-blue-400 hover:underline"><i class="fas fa-external-link-alt mr-1"></i>View Program Project Showcase</a></p>`
                : '';

            const websiteLinkHtml = exp.websiteUrl
                ? `<a href="${escapeHtml(exp.websiteUrl)}" target="_blank" rel="noopener noreferrer" class="text-blue-400 hover:underline"><i class="fas fa-globe mr-1"></i>arunga-studio.web.app</a>`
                : '';

            if (isStudio) {
                return `
                <div class="experience-card cosmic-card p-8 rounded-2xl border-2 border-blue-500/80 shadow-2xl relative overflow-hidden">
                    <div class="flex items-center gap-6 mb-6 flex-wrap md:flex-nowrap">
                        <div class="w-24 h-24 rounded-2xl overflow-hidden shadow-lg border-2 border-blue-400 flex-shrink-0 bg-blue-950 p-1">
                            <img src="${escapeHtml(exp.logo)}" alt="ArungaStudio Logo" class="w-full h-full object-cover rounded-xl" loading="lazy">
                        </div>
                        <div class="flex-grow">
                            <div class="flex items-center gap-3 mb-1 flex-wrap">
                                <h4 class="text-3xl font-extrabold text-white">${escapeHtml(exp.organization)}</h4>
                                <span class="bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                                    <i class="fas fa-check-circle"></i> Verified Studio
                                </span>
                                <span class="bg-purple-600/80 text-purple-200 text-xs font-bold px-3 py-1 rounded-full">Ynot.ai</span>
                            </div>
                            <p class="text-blue-400 font-semibold text-lg">${escapeHtml(exp.role)}</p>
                            <p class="text-slate-400 text-sm flex items-center gap-2 mt-1">
                                <span><i class="fas fa-tag text-blue-400 mr-1"></i> ${escapeHtml(exp.employmentType)} · Software &amp; Web Engineering</span>
                            </p>
                        </div>
                        <div class="text-right flex-shrink-0">
                            <span class="bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 px-4 py-2 rounded-full font-bold text-sm inline-block shadow-md">
                                Open for Projects
                            </span>
                        </div>
                    </div>
                    <div class="border-t border-slate-700/80 pt-4">
                        <p class="text-slate-200 text-base font-medium mb-3">
                            <i class="fas fa-quote-left text-blue-400 mr-2 opacity-60"></i>
                            ${escapeHtml(exp.description)}
                        </p>
                        <ul class="list-disc list-inside text-slate-300 space-y-2 text-sm">
                            ${exp.achievements.map((a) => `<li>${escapeHtml(a)}</li>`).join('')}
                        </ul>
                        <div class="mt-4 flex gap-6 text-xs font-semibold text-blue-400 flex-wrap pt-2">
                            <span><i class="fas fa-envelope mr-1"></i> ${escapeHtml(exp.contactEmail)}</span>
                            ${websiteLinkHtml}
                        </div>
                    </div>
                </div>`;
            }

            return `
            <div class="experience-card cosmic-card p-8 rounded-2xl border border-slate-700/60 shadow-xl">
                <div class="flex justify-between items-start mb-4 flex-wrap gap-2">
                    <div>
                        <div class="flex items-center gap-2 flex-wrap mb-1">
                            <h4 class="text-2xl font-bold text-white">${escapeHtml(exp.role)}</h4>
                            ${extraBadges}
                        </div>
                        <p class="text-blue-400 font-medium">${escapeHtml(exp.organization)} · ${escapeHtml(exp.employmentType)}</p>
                    </div>
                    <div class="text-right">${statusPill}</div>
                </div>
                <p class="text-slate-400 mb-3 text-sm"><i class="fas fa-map-marker-alt mr-1"></i>${escapeHtml(exp.location)}</p>
                <p class="text-slate-300 text-sm mb-3">${escapeHtml(exp.description)}</p>
                <ul class="list-disc list-inside text-slate-300 space-y-2 text-sm">
                    ${exp.achievements.map((a) => `<li>${escapeHtml(a)}</li>`).join('')}
                </ul>
                ${projectLinkHtml}
                <div class="flex flex-wrap gap-2 mt-4">${techBadges}</div>
            </div>`;
        }).join('');
    }

    function renderHomepageExperience(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const featured = PROFESSIONAL_EXPERIENCE
            .filter((e) => e.featured)
            .sort((a, b) => a.displayOrder - b.displayOrder)
            .slice(0, 4);

        container.innerHTML = featured.map((exp) => `
            <div class="cosmic-card p-6 rounded-2xl border border-slate-700/60 shadow-lg flex flex-col justify-between">
                <div>
                    <div class="flex items-center justify-between gap-2 mb-2 flex-wrap">
                        <span class="text-xs font-bold uppercase tracking-wider text-blue-400">${escapeHtml(exp.organization)}</span>
                        <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full ${exp.current ? 'bg-emerald-500/20 text-emerald-300' : 'bg-blue-500/20 text-blue-300'}">${escapeHtml(exp.periodLabel)}</span>
                    </div>
                    <h4 class="text-lg font-bold text-white mb-2">${escapeHtml(exp.role)}</h4>
                    <p class="text-slate-300 text-sm mb-4">${escapeHtml(exp.description)}</p>
                </div>
                <div class="flex flex-wrap gap-1.5">
                    ${(exp.technologies || []).slice(0, 3).map((t) => `<span class="bg-slate-800 text-slate-300 text-xs px-2.5 py-0.5 rounded-full">${escapeHtml(t)}</span>`).join('')}
                </div>
            </div>
        `).join('');
    }

    function renderEducationSection(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = EDUCATION_RECORDS.map((edu) => `
            <div class="experience-card cosmic-card p-6 rounded-2xl border border-slate-700/60 shadow-lg">
                <div class="flex items-start gap-4">
                    <div class="flex-shrink-0">
                        <div class="w-14 h-14 bg-${edu.color}-500/20 border border-${edu.color}-500/40 rounded-xl flex items-center justify-center">
                            <i class="fas ${edu.icon} text-${edu.color}-400 text-2xl"></i>
                        </div>
                    </div>
                    <div class="flex-grow">
                        <div class="flex justify-between items-start flex-wrap gap-2">
                            <h4 class="text-xl font-bold text-white">${escapeHtml(edu.institution)}</h4>
                            <span class="text-xs font-semibold px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">${escapeHtml(edu.period)}</span>
                        </div>
                        <p class="text-blue-400 font-medium text-sm mt-1">${escapeHtml(edu.program)}</p>
                        <p class="text-slate-400 text-xs mt-1">${escapeHtml(edu.status)} · ${escapeHtml(edu.location)}</p>
                        <div class="flex flex-wrap gap-2 mt-3">
                            ${edu.skills.map((s) => `<span class="inline-block bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-xs font-semibold">${escapeHtml(s)}</span>`).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    function renderTrainingSection(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = TRAINING_RECORDS.map((tr) => `
            <div class="cosmic-card p-6 rounded-2xl border border-slate-700/60 shadow-lg">
                <div class="flex justify-between items-start flex-wrap gap-2 mb-2">
                    <div>
                        <h4 class="text-xl font-bold text-white">${escapeHtml(tr.program)}</h4>
                        <p class="text-blue-400 font-medium text-sm">${escapeHtml(tr.organization)}</p>
                    </div>
                    <span class="bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold px-3 py-1 rounded-full">Completed ${escapeHtml(tr.completedDate)}</span>
                </div>
                <p class="text-xs text-slate-400 mb-2"><i class="fas fa-info-circle mr-1 text-amber-400"></i>${escapeHtml(tr.classification)}</p>
                <p class="text-slate-300 text-sm mb-3">${escapeHtml(tr.description)}</p>
                <div class="flex flex-wrap gap-2">
                    ${tr.skills.map((s) => `<span class="inline-block bg-slate-800 text-slate-300 px-3 py-1 rounded-full text-xs font-semibold">${escapeHtml(s)}</span>`).join('')}
                </div>
            </div>
        `).join('');
    }

    const validation = validateExperienceData();
    if (!validation.valid) {
        console.warn('Experience data validation warnings:', validation.errors);
    }

    global.PORTFOLIO_EXPERIENCE_DATA = {
        PROFESSIONAL_EXPERIENCE,
        EDUCATION_RECORDS,
        TRAINING_RECORDS,
        validateExperienceData,
        renderExperienceTimeline,
        renderHomepageExperience,
        renderEducationSection,
        renderTrainingSection
    };
})(window);
