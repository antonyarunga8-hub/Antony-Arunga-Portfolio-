/**
 * Certifications, skills, learning, user guides, SEO text and settings. Projects are in
 * projects-data.js, which loads first. Together they feed every page, Ynot and the CMS seed.
 * After editing, run `node scripts/build_seed.mjs` and `node scripts/build_site.mjs`.
 */
(function (global) {
    'use strict';

    const IMG = 'assets/images/';
    const { PROJECTS } = global.PORTFOLIO_PROJECTS;
    const steps = (rows) => rows.map(([title, text]) => ({ title, text }));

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
        guide('ai4smes-africa', 'Try the public demo, or run the full app on your own computer.', {
            start: ['Open the demo from the project page. It needs no account.', 'Use sample data only: the demo stores records unencrypted in your browser.', 'To run the full app, clone the repository and follow its README.'],
            features: [['Customers', 'Contacts, companies and a deal pipeline.'], ['Finance', 'Quotations, invoices and recorded payments.'], ['Purchasing', 'Suppliers, comparing quotations, approval and orders.'], ['Marketing and website', 'Campaigns, a calendar and a page editor.'], ['Members', 'Eight roles, invitations and an activity log.']],
            nav: ['The demo is smaller than the full app', 'The full app opens on Home, with areas for customers, sales, finance and marketing', 'Settings downloads your data'],
            examples: ['In the demo, create an invoice and mark it paid. The payment is simulated.', 'Add a lead and move it through the stages.'],
            fix: [['The app will not start', 'Check your Node.js version against the README.'], ['My demo records are gone', 'They live in one browser. Clearing site data removes them.']],
            faq: [['Is it a finished product?', 'No. The demo is public and the full app is in development.'], ['Is there AI in it?', 'Not yet. No AI model is connected.']]
        }),
        guide('wild-safari-tours', 'Run the new version of the tour website and staff portal on your own computer.', {
            start: ['Install Node.js 22 or newer, Java 17 or newer, and Google Chrome.', 'Clone the repository and install the packages listed in its README.', 'Run npm run dev, then load the demo records from a second terminal.'],
            features: [['Tour website', 'Browse safari packages and send a booking request.'], ['Quotations', 'Staff prepare a quotation and the customer accepts it.'], ['Staff portal', 'Bookings, suppliers, pages and marketing, by role.'], ['Safe local data', 'Emulators and demo records keep live data untouched.']],
            nav: ['Public website: packages, destinations and booking', 'Customer account: trips and quotations', 'Staff portal: daily work, suppliers and content'],
            examples: ['Send a booking request on the website, then sign in to the staff portal to prepare its quotation.'],
            fix: [['The emulators do not start', 'Check that Java 17 or newer is installed.'], ['There are no tours', 'Load the demo records while the development server is running.'], ['Tests cannot start the emulators', 'Stop npm run dev first.']],
            faq: [['Is the public site the same version?', 'No. The public address still shows an earlier version.'], ['Can I pay online?', 'No. Online payment is not available.']]
        }),
        guide('lmonde-cafe', 'Order as a customer, then follow the order through the till and the kitchen.', {
            start: ['Clone the repository and follow its README. The newest work is on the branch feat/lemonde-hospitality-platform.', 'Development uses an embedded database, so PostgreSQL is not needed to try it.', 'Open the address the development server prints.'],
            features: [['Menu', 'Browse by category and choose options and extras.'], ['Ordering', 'Place an order for collection or delivery. Cash orders work from start to finish.'], ['Till', 'Staff take orders at the counter.'], ['Kitchen display', 'The kitchen moves each order forward.'], ['Stock', 'Ingredients, suppliers and counts.']],
            nav: ['Customer website: menu, offers and reservations', 'Staff area: till, kitchen, stock, marketing and team'],
            examples: ['Order a dish with an extra, open the kitchen display and mark it ready.'],
            fix: [['A dish cannot be ordered', 'It may be marked as sold out in the staff area.'], ['A payment method is missing', 'M-Pesa and cards need provider accounts before they can be switched on.']],
            faq: [['Is there a hosted version?', 'No. It is not deployed yet.'], ['Are the orders in the pictures real?', 'No. They are test orders.']]
        }),
        guide('marketplace', 'Browse the public shop and see what the new version adds.', {
            start: ['Open the shop from the project page.', 'Browse retail, wholesale, services, or import and export.', 'To buy something, use the phone or WhatsApp link on the shop. Online ordering is switched off.'],
            features: [['Retail and wholesale', 'Separate routes for single items and trade prices.'], ['Quotation requests', 'Describe what you need and let sellers respond.'], ['Services and pre-owned', 'Service bookings and used goods.'], ['Import and export', 'Enquiries for goods from and to other countries.']],
            nav: ['Retail', 'Wholesale', 'Request a quote', 'Services and pre-owned', 'Import and export'],
            examples: ['Open Request a quote to see the five steps from request to delivery.'],
            fix: [['A section says it is not open yet', 'The public site is an earlier version without its server. Call or message the shop instead.'], ['Run the new version locally', 'Follow the README in the repository.']],
            faq: [['Will I be charged?', 'No. Online ordering is off.'], ['Are the products real?', 'Most products on the public site are placeholders.']]
        }),
        guide('growai', 'Set up a workspace and plan the first 90 days.', {
            start: ['Clone the repository and follow its README. The newest work is on the branch feat/growai-platform.', 'Add your own database address. AI and social accounts are optional.', 'Create an account, then a workspace.'],
            features: [['90-day plan', 'A plan with themes, posts and dates.'], ['Calendar and approval', 'Nothing goes out without a person’s approval.'], ['AI roles', 'Eleven roles that propose work.'], ['Customers and campaigns', 'Contacts and campaigns in one place.'], ['Analytics', 'Figures you type in or import.']],
            nav: ['Home: what to do next', 'Plan and calendar', 'AI team and approvals', 'Customers, campaigns and content', 'Analytics and reports'],
            examples: ['Create a plan, open one post in the calendar and approve it.'],
            fix: [['AI answers do not appear', 'No AI provider is connected until you add a key.'], ['A post was not published', 'Automatic posting to some networks is not built. Publish by hand.']],
            faq: [['Is there a mobile app?', 'Yes, for Android and iOS, in the growai_app folder. It is in no store yet.'], ['Are keys included?', 'No. Use your own, and never commit them.']]
        }),
        guide('securepay-fintech', 'What the wallet does, and why there is no public demo.', {
            start: ['SecurePay is private and not deployed, so there is nothing to install or open.', 'Read the project page for what is built and what is not.', 'For a guided look, ask through the contact page.'],
            features: [['Wallet', 'Balances and movements in Kenyan shillings.'], ['Ledger', 'Every movement is recorded with double-entry bookkeeping.'], ['Two apps', 'A web app and a mobile app on the same service.']],
            nav: ['Project page: capabilities, evidence and limits', 'Contact page: ask for a walkthrough'],
            examples: ['Evaluating fintech work? Ask how the ledger keeps both sides of a payment in balance.'],
            fix: [['I found a SecurePay sign-in page online', 'It is an old, unavailable page. Do not enter any details there.']],
            faq: [['Can I use it for real money?', 'No. Payments are switched off and no payment licence has been granted.'], ['Why is the code private?', 'To protect its security design.']]
        }),
        guide('mobile-learning-app', 'Install the Flutter app and move through a course.', {
            start: ['Install Flutter 3 or newer and run flutter doctor.', 'Run flutter pub get.', 'Run flutter run on a device or emulator.'],
            features: [['My Courses', 'In-progress, saved and completed courses with progress.'], ['Profile', 'Personal details, statistics and settings.'], ['Badges and certificates', 'Achievements earned while learning.']],
            nav: ['Splash and onboarding', 'Login', 'Dashboard', 'My Courses', 'Profile'],
            examples: ['Sign in with sample details, open My Courses and resume a course.'],
            fix: [['The build fails', 'Run flutter clean, then flutter pub get.'], ['No device is found', 'Start an emulator or connect a phone with debugging enabled.']],
            faq: [['Is the login real?', 'No. It is a mock login used to demonstrate the flow.'], ['Who built it?', 'Excelerate Team 4, including Antony.']]
        }),
        guide('swipe-next-door', 'Run the resident app and the staff console on local emulators.', {
            start: ['Install Flutter, Node.js, Java and the Firebase tools named in the README.', 'Clone the repository and start the Firebase emulators.', 'Load the test residents, then start the app and the console.'],
            features: [['Key card check', 'Staff check a housing key card before anyone can join.'], ['Discovery and chat', 'Residents choose each other, then talk.'], ['Safety', 'Reports and blocks go to staff.'], ['Staff console', 'Residents, reports, support and content.']],
            nav: ['Resident app: discover, matches, chat and profile', 'Staff console: dashboard, key cards, residents and safety reports'],
            examples: ['Sign in as a test resident, send a key card for checking and approve it in the console.'],
            fix: [['Discovery is empty', 'Load the test residents and check that the emulators are running.'], ['Notifications do not arrive', 'They need real Firebase settings and have not been tested with a phone.']],
            faq: [['Can I join today?', 'No. It is not released, and no residence has confirmed a partnership.'], ['Does it cost anything?', 'No. Payments are locked off.']]
        }),
        guide('portfolio-platform', 'Find what you need on this site, and get help from Ynot.', {
            start: ['Start with the featured projects on the home page.', 'Use the category filters on the Projects page, then open a project for its pictures, evidence and limits.', 'Open the chat button to ask Ynot a question in English, Kiswahili, French or Spanish.'],
            features: [['Project collection', 'Search, filters, and a page with a gallery for every project.'], ['Certification library', 'Preview, open or verify each certificate.'], ['Ynot assistant', 'Answers from the published portfolio and says when it does not know.'], ['Contact form', 'Every message is stored and gets a reference number.']],
            nav: ['About: experience, education and skills', 'Certifications: the credential library', 'Projects: collection, walkthroughs and guides', 'Expertise: communications and support', 'Contact: message, email or WhatsApp'],
            examples: ['Hiring for a POS role? Filter projects by Hospitality, then open Cheers Hotel.', 'Ask Ynot “Which projects use Flutter?”'],
            fix: [['The contact form reports a problem', 'Your text stays in the form. Try again, or use WhatsApp or email.'], ['Voice input is missing', 'Your browser does not support speech recognition. Typing works everywhere.']],
            faq: [['Why do some projects say Private Repository?', 'The project is real, but its source is not public. The page shows what may be shared.'], ['Does Ynot store my chat?', 'No. The conversation stays in your browser tab and is cleared when you close it.'], ['Can I switch off motion?', 'Yes. The site follows your device’s reduced motion setting, and the slideshow has a pause button.']]
        })
    ];

    const seo = (slug, pageTitle, description) => ({ slug, title: slug, pageTitle, description });
    const SEO = [
        seo('index', 'Antony Arunga | Full-Stack Software Engineer & AI Software Engineer', 'Antony Arunga is a full-stack and AI software engineer in Nairobi, Kenya, with 3+ years of professional experience and the founder of ArungaStudio.'),
        seo('about', 'About Antony Arunga | Experience, Education & Skills', 'Professional experience, education, continuous learning and technical skills of Antony Arunga, full-stack and AI software engineer.'),
        seo('projects', 'Projects | Antony Arunga', 'Business systems, AI, fintech, security, mobile and operating system projects by Antony Arunga, with real screenshots, evidence and links.'),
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
