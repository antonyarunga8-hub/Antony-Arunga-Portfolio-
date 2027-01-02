/**
 * The project registry: the one place project facts are written down. Cards, project pages,
 * the slideshow, Ynot, the CMS seed and the sitemap all read it. docs/PROJECT_GUIDE.md
 * explains every field.
 *
 * This file is public. Never write a private repository's address, credentials, client data
 * or private architecture here. `node scripts/check_site.mjs` rejects private addresses.
 */
(function (global) {
    'use strict';

    const GH = 'https://github.com/antonyarunga8-hub/';
    const IMG = 'assets/images/';
    const CHECKED = '2 January 2027';

    // Repositories anyone can open. Add a name only after opening it while signed out.
    const PUBLIC_REPOS = [
        'AI4SMES', 'Antony-Arunga-Portfolio-', 'Arunga-Dev-studio', 'Arunga-Studio-Homelink', 'Dwell-East-', 'global-education-platform',
        'growai-saas', 'kolman-grains', 'Lemonde-cafe-web-app', 'mobile-learning-app', 'react-webapp', 'Safari-tour-company-', 'Same-set-',
        'Search-it-', 'studocorp', 'Swipe-Next-Door', 'twc-signatures', 'Ynot-Os-', 'Ynot-Trade-ai-'
    ];
    const code = (repo) => ({ label: 'View code', url: GH + repo });
    const CATEGORIES = {
        aiml: 'AI and machine learning', fullstack: 'Full-stack engineering', saas: 'SaaS platforms', business: 'Business systems',
        fintech: 'FinTech', security: 'Cybersecurity', ecommerce: 'E-commerce', hospitality: 'Hospitality', devtools: 'Developer tools',
        os: 'Operating systems', education: 'Education', mobile: 'Mobile development', cloud: 'Cloud and DevOps'
    };

    /** Paths follow one pattern, so a record only names its logo and its screenshots. */
    function project({ brand, icon = `${brand}-icon.svg`, logo = `${brand}-logo.svg`, logoDark = `${brand}-logo-dark.svg`, shots = [], ...rest }) {
        const dir = `${IMG}projects/${rest.slug}/`;
        return {
            featured: false, pinned: false, logoSource: 'official', checked: CHECKED, links: [], ...rest,
            image: `${dir}cover.jpg`, mark: `${IMG}brand/${icon}`, logo: logo && `${IMG}brand/${logo}`, logoDark: logoDark && `${IMG}brand/${logoDark}`,
            gallery: shots.map(([name, caption]) => ({ src: `${dir}${name}.jpg`, caption }))
        };
    }

    const PROJECTS = [
        project({
            slug: 'arungastudio-platform', title: 'ArungaStudio', brand: 'arungastudio', icon: 'arungastudio-icon.png', logo: '', logoDark: '', featured: true, pinned: true,
            tagline: 'The public home of the software studio Antony founded.',
            category: 'Company platform', filters: ['fullstack', 'saas', 'business', 'education', 'cloud'], status: 'Live', visibility: 'private',
            summary: 'The website of ArungaStudio: products, services, learning programmes, community access and client enquiries in one platform.',
            problem: 'A new studio needs one trustworthy place where clients can see its work, learners can find programmes and enquiries reach the right person.',
            solution: 'A company platform that puts products, services, a learning directory and contact routes behind one clear navigation, in light and dark themes.',
            capabilities: ['Product pages with galleries for the studio’s own systems', 'Services and project enquiry routes', 'Learning directory of courses, scholarships and fellowships from other providers', 'Community page that issues the current Discord invitation', 'Accounts and sign-in'],
            technologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Firebase Hosting'],
            architecture: ['React web app on Firebase Hosting', 'Express API with a MongoDB database'], platforms: ['Web, desktop and mobile'],
            verification: 'The public site was opened and photographed on 2 January 2027.',
            limitations: ['The source repository is private, so the code is not shown.'],
            shots: [['home-desktop', 'Home page'], ['products-desktop', 'Products and case studies'], ['services-desktop', 'Services'], ['learning-desktop', 'Learning directory'], ['home-mobile', 'Home page on a phone']],
            links: [{ label: 'Visit platform', url: 'https://arunga-studio.web.app/' }]
        }),
        project({
            slug: 'cheers-hotel-pos', title: 'Cheers Hotel Sales & Records POS', brand: 'cheers-hotel', logoSource: 'portfolio', featured: true, pinned: true,
            tagline: 'A point of sale that replaced a hotel’s paper receipt book.',
            category: 'POS & operations', filters: ['hospitality', 'business', 'mobile', 'cloud'], status: 'In daily use', visibility: 'private',
            summary: 'Staff take orders at the Windows till or on Android phones, records sync in real time and receipts print over the local network.',
            problem: 'Orders and payments were written by hand, which was slow at busy times and hard to check at the end of a day.',
            solution: 'One app for the till and for phones. Every order is recorded once, seen on every device and printed to the network receipt printer.',
            capabilities: ['Orders at the till or at the table, in sync across devices', 'Payment status per order: paid or pending, cash or M-Pesa', 'Receipt printing to a network thermal printer', 'Kitchen display and transaction history', 'Menu, stock status, analytics and expenses for administrators'],
            technologies: ['Flutter', 'Dart', 'Firebase', 'ESC/POS printing'],
            architecture: ['One Flutter app for Windows and Android', 'Firebase for shared records', 'Direct network connection to the receipt printer'], platforms: ['Windows', 'Android'],
            security: ['Staff and administrators sign in with a shift PIN', 'Menu and sales analytics open only for administrators'],
            verification: 'Used in the hotel’s daily service and supported by Antony on site.',
            limitations: ['Shown through cleaned screenshots only. There is no public demo.'],
            shots: [['dashboard', 'Dashboard and live orders, with details blurred'], ['new-order', 'New order'], ['menu-management', 'Menu management'], ['analytics', 'Sales analytics, with figures blurred'], ['sign-in', 'Sign-in with a shift PIN']],
            walkthrough: 'cheers-hotel-pos', guide: 'cheers-hotel-pos',
            links: [{ label: 'Product page', url: 'https://arunga-studio.web.app/products/hotel-sales-records-app' }],
            privacy: 'Client system. Names, prices and sales are blurred in every picture.'
        }),
        project({
            slug: 'arunga-bar-pos', title: 'Arunga Bar POS & Inventory', brand: 'arunga-bar', logoSource: 'portfolio', featured: true,
            tagline: 'Register, stock and a sealed daily ledger for a bar.',
            category: 'POS & operations', filters: ['hospitality', 'business', 'mobile', 'cloud'], status: 'Delivered', visibility: 'private',
            summary: 'Point of sale, stock tracking, reservations and shift closeouts for a hospitality client, with CSV export for accounting.',
            problem: 'Stock and sales were reconciled by hand at the end of each shift, and the two did not always agree.',
            solution: 'Stock falls as items sell, and each day is closed into a ledger that cannot be edited afterwards.',
            capabilities: ['Register for dine-in and delivery, with cash, M-Pesa or card', 'Low-stock flags on the register', 'Reservations and a delivery queue', 'Automatic shift closeout with a sealed daily ledger', 'Monthly analytics and CSV export'],
            technologies: ['Flutter', 'Dart', 'Firebase', 'Role-based access'],
            architecture: ['One Flutter app for several platforms', 'Firebase for live sales and stock'], platforms: ['Cross-platform Flutter app'],
            security: ['Terminal locks with a PIN', 'Roles decide which screens open', 'Staff changes are recorded'],
            verification: 'Delivered to the client and maintained remotely.',
            limitations: ['Shown through cleaned screenshots only. There is no public demo.'],
            shots: [['register', 'Register with low-stock flags, with details blurred'], ['analytics', 'Monthly analytics and sealed ledger, with figures blurred'], ['terminal-lock', 'PIN-locked terminal']],
            walkthrough: 'arunga-bar-pos', guide: 'arunga-bar-pos',
            links: [{ label: 'Product page', url: 'https://arunga-studio.web.app/products/arunga-bar' }],
            privacy: 'Client system. Names, prices and sales are blurred in every picture.'
        }),
        project({
            slug: 'ai4smes-africa', title: 'AI4SMEs', brand: 'ai4smes', featured: true, pinned: true,
            tagline: 'A business operating system for small and medium companies.',
            category: 'Business software', filters: ['business', 'saas', 'aiml', 'fullstack', 'cloud'], status: 'Public demo, app in development', visibility: 'public',
            summary: 'Customers, sales, invoices, purchasing, marketing and a website editor in one workspace. Antony is Co-Founder and CTO.',
            problem: 'Small companies often run on notebooks, chat messages and separate apps, so nobody sees the whole business.',
            solution: 'One workspace where a lead becomes a deal, a deal becomes an invoice and the same records feed marketing and reports.',
            capabilities: ['Contacts, leads and a deal pipeline', 'Quotations, invoices and recorded payments', 'Suppliers, purchase approval and orders', 'Marketing campaigns and a content calendar', 'Website pages with a content editor', 'Members with eight roles, and an audit log'],
            technologies: ['React 18', 'Tailwind CSS', 'NestJS', 'TypeScript', 'PostgreSQL', 'Prisma'],
            architecture: ['React web app', 'NestJS server with separate data for each business', 'A smaller demo that runs fully in the browser'], platforms: ['Web, desktop and mobile'],
            security: ['Passwords are stored only as hashes and login attempts are limited', 'Eight roles decide what each member can see and change'],
            verification: 'On 1 January 2027 the repository recorded 150 server tests, 41 demo tests and 84 browser tests passing.',
            limitations: ['Only the browser demo is online. The full app runs on a developer’s computer.', 'No AI model is connected yet.', 'No outside security test or accountant review has been done.'],
            shots: [['app-home-desktop', 'Home of the full app, on a test business'], ['new-invoice-desktop', 'Creating an invoice'], ['marketing-calendar-desktop', 'Marketing calendar'], ['members-and-roles-desktop', 'Members and roles'], ['demo-website-desktop', 'The public demo'], ['app-home-mobile', 'Home on a phone']],
            guide: 'ai4smes-africa', links: [{ label: 'Demo', url: 'https://antonyarunga8-hub.github.io/AI4SMES/' }, code('AI4SMES')]
        }),
        project({
            slug: 'growai', title: 'GrowAI', brand: 'growai', featured: true, pinned: true,
            tagline: 'Marketing planning that says what to post next, and why.',
            category: 'AI & marketing', filters: ['aiml', 'saas', 'mobile', 'fullstack', 'cloud'], status: 'Tested, not deployed', visibility: 'public',
            summary: 'A 90-day marketing plan, content calendar, customer records and analytics, with AI roles that propose work for a person to approve.',
            problem: 'Small teams post when they remember to, and cannot tell which posts brought customers.',
            solution: 'GrowAI plans, drafts and measures in one place. Its AI roles suggest, and nothing goes out without approval.',
            capabilities: ['90-day plan and content calendar', 'Eleven AI marketing roles whose proposals need approval', 'Customer records and campaigns', 'Website content editor', 'Automations', 'Analytics from typed or imported figures'],
            technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Flutter', 'Vitest', 'Playwright', 'Docker'],
            architecture: ['One versioned API for the web app, the phone apps and API keys', 'PostgreSQL for records, job queue and rate limits'], platforms: ['Web', 'Android', 'iOS'],
            security: ['Two-step sign-in, and sessions that can be ended at once', 'Social tokens are encrypted', 'People can export their data and delete their account'],
            verification: 'Run end to end by automated tests against a real database. The phone apps have run on an emulator and a simulator.',
            limitations: ['Nothing is deployed and the phone apps are in no store.', 'AI features have been answered only by a stand-in, not a live provider.'],
            shots: [['landing-desktop', 'Public landing page'], ['ninety-day-plan-desktop', '90-day plan, with example records'], ['proposal-approval-desktop', 'Approving a proposal, with example records'], ['crm-desktop', 'Customer records, with example records'], ['analytics-desktop', 'Analytics, with example figures'], ['android-home', 'Android app'], ['ios-home', 'iOS app']],
            guide: 'growai', links: [code('growai-saas')]
        }),
        project({
            slug: 'ynot-trade-ai', title: 'Ynot Trade AI', brand: 'ynot-trade-ai', featured: true,
            tagline: 'Honest testing for trading ideas, with simulated money only.',
            category: 'AI & fintech', filters: ['aiml', 'fintech', 'fullstack', 'education'], status: 'Early development', visibility: 'public',
            summary: 'Real market prices, paper trading, strategy tests with costs, and a risk engine that checks every order. It cannot place real orders.',
            problem: 'Trading ideas often look good until costs, luck and hindsight are taken out.',
            solution: 'Every idea is tested on real prices, with fees, on periods it has never seen. What survives may run as a bot with simulated money.',
            capabilities: ['Live prices and charts', 'Paper trading with positions and fees', 'Backtests with costs and an out-of-sample part', 'Paper bots with their own limits and activity log', 'Two AI model types with six approval checks', 'Academy with a first course'],
            technologies: ['.NET 10', 'Next.js', 'TypeScript', 'Python', 'scikit-learn', 'PostgreSQL'],
            architecture: ['.NET API and risk engine', 'Python service that trains and scores models', 'Next.js web app'], platforms: ['Web, desktop and mobile'],
            security: ['Eight risk limits and a kill switch checked on every order', 'Row-level security in the database', 'Live trading is blocked on purpose'],
            verification: 'Version 0.7, covered by .NET, Python and browser tests in the repository.',
            limitations: ['Not deployed. All money is simulated.', 'No AI model has passed its checks yet, so none may trade.', 'It is a research tool, not financial advice.'],
            shots: [['markets-desktop', 'Markets, with real prices'], ['paper-trading-desktop', 'Paper trading on a test account'], ['risk-limits-desktop', 'Risk limits and kill switch'], ['model-checks-desktop', 'AI model checks'], ['paper-bots-desktop', 'Paper bots'], ['academy-lesson-desktop', 'Academy lesson'], ['markets-mobile', 'Markets on a phone']],
            links: [code('Ynot-Trade-ai-')]
        }),
        project({
            slug: 'securepay-fintech', title: 'SecurePay', brand: 'secure-pay', featured: true,
            tagline: 'A shilling wallet built around a ledger that always balances.',
            category: 'Fintech', filters: ['fintech', 'security', 'mobile', 'fullstack'], status: 'In development', visibility: 'private',
            summary: 'A digital wallet for Kenyan shillings with a web app, a mobile app and staff tools. It is not open to the public.',
            problem: 'A wallet is only as good as its records. If a payment is counted twice or lost, trust goes with it.',
            solution: 'SecurePay records money with double-entry bookkeeping, and treats a payment as complete only when it has been confirmed.',
            capabilities: ['Wallet in Kenyan shillings', 'Double-entry ledger behind every movement', 'Web app and mobile app on the same service', 'Separate pages for authorised staff'],
            technologies: ['Flutter', 'Node.js', 'Firebase'],
            platforms: ['Web', 'Android'],
            security: ['Security details are not published for this project'],
            verification: 'Automated tests pass on a developer’s computer with emulators. M-Pesa has been tested against a simulator only.',
            limitations: ['Not deployed, and payments are switched off.', 'No licence to offer payment services has been granted.', 'No screenshots are published.'],
            privacy: 'Source, screens and security design stay private.'
        }),
        project({
            slug: 'search-it', title: 'Search-it', brand: 'search-it', featured: true,
            tagline: 'See who is really behind a web address.',
            category: 'Cybersecurity', filters: ['security', 'fullstack', 'saas', 'mobile', 'aiml', 'cloud'], status: 'Tested, not deployed', visibility: 'public',
            summary: 'Checks a link before you pay, sign in or share details, and shows the evidence for its result and what could not be checked.',
            problem: 'Scam links copy the names of real companies, and most people cannot tell which part of an address matters.',
            solution: 'Search-it marks the real domain, checks several independent sources and explains each finding. It never calls a site safe.',
            capabilities: ['Checks of domain records, registration, certificates and threat lists', 'Report with a source for every statement', 'Proof of domain ownership', 'Watch list with alerts', 'Staff tools for reports, customers and content'],
            technologies: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Prisma', 'BullMQ', 'Tauri', 'Expo'],
            architecture: ['Next.js web app and NestJS API', 'Queue workers that run the checks', 'Desktop app in Tauri and mobile app in Expo'], platforms: ['Web', 'Desktop', 'Mobile'],
            security: ['AI may explain a finished report, but cannot set the result', 'Mass email, campaigns and published content need a person’s approval'],
            verification: 'Version 0.1.0 is built and tested with unit, integration, browser and accessibility tests.',
            limitations: ['Not running in public yet.', 'AI, email and payments are built but not connected.', 'New scam sites may not be listed anywhere yet, so a clean report is not a guarantee.'],
            shots: [['address-check-desktop', 'Checking an address'], ['high-risk-report-desktop', 'High-risk result for a public test domain'], ['domain-report-desktop', 'Proof of domain ownership'], ['dashboard-desktop', 'User dashboard'], ['monitoring-desktop', 'Watch list'], ['staff-overview-desktop', 'Staff overview']],
            links: [code('Search-it-')]
        }),
        project({
            slug: 'ynot-os', title: 'Ynot OS', brand: 'ynot-os', featured: true,
            tagline: 'An operating system written from the boot loader up.',
            category: 'Operating system', filters: ['os', 'security', 'devtools'], status: 'Early prototype', visibility: 'public',
            summary: 'A 64-bit operating system in Rust with its own boot loader, kernel, windows and network programs. It runs in an emulator.',
            problem: 'Most systems are trusted because they are old and large. Ynot OS explores a small one, where each protection is tested by attacking it.',
            solution: 'A small kernel keeps programs apart, and services such as files, network and display run as ordinary programs.',
            capabilities: ['Own UEFI boot loader and kernel', 'Desktop with windows and a pointer', 'Console with commands', 'Read-only file service', 'Network address, ping and UDP', 'Boot tests that try to break each protection'],
            technologies: ['Rust', 'UEFI', 'x86-64', 'QEMU', 'Python tooling'],
            architecture: ['Boot loader, small kernel and separate user programs', 'Each program has its own address space'], platforms: ['x86-64, in the QEMU emulator'],
            security: ['Memory is never both writable and executable', 'Programs hold only the access they were given'],
            verification: 'Starts in QEMU, where boot tests start the system repeatedly and attack its protections.',
            limitations: ['Never tested on a physical computer.', 'No writable storage, no TCP and no login yet.', 'Verified boot and encryption are planned, not built.'],
            shots: [['desktop-and-windows', 'Desktop with a console, a fractal and a paint program'], ['console-session', 'Console session'], ['network-and-ping', 'Network address and ping'], ['isolation-test', 'Test that attacks memory isolation'], ['file-service', 'File service'], ['first-boot', 'Boot messages']],
            links: [code('Ynot-Os-')]
        }),
        project({
            slug: 'same-set', title: 'Same Set', brand: 'same-set', featured: true,
            tagline: 'Concert memories and digital autographs you can verify.',
            category: 'Music & community', filters: ['fullstack', 'saas', 'security', 'cloud'], status: 'Tested, not deployed', visibility: 'public',
            summary: 'A music network where fans keep a concert wallet, collect signed digital autographs and meet people who go to the same shows.',
            problem: 'Fans have tickets in old emails and autographs nobody can check, and artists have no simple way to sign for people online.',
            solution: 'A wallet for concerts, and autographs signed so that anyone can verify them. The app always says what kind of signature it is.',
            capabilities: ['Concert wallet with cards for each show', 'Verifiable autographs and limited editions', 'Matching by shared shows and artists', 'Artist studio', 'Customer, content and marketing tools for staff'],
            technologies: ['TypeScript', 'React', 'Firebase', 'Vitest', 'Playwright', 'Ed25519 signatures'],
            architecture: ['Web app and API in one TypeScript workspace', 'Firebase emulators for local data'], platforms: ['Web, installable from the browser'],
            security: ['Autographs use SHA-256 hashes and Ed25519 signatures', 'Nine roles, checked by rules on the server'],
            verification: 'Version 0.1 passes its automated tests, including whole journeys in Chromium.',
            limitations: ['Not deployed, with no members or artists yet.', 'Live AI output has not been tested.', 'It is not a blockchain and does not claim to be.'],
            shots: [['home-desktop', 'Home page, in a test environment'], ['concert-card-desktop', 'Concert card'], ['autograph-studio-desktop', 'Autograph studio'], ['artist-studio-desktop', 'Artist studio'], ['fan-dashboard-desktop', 'Fan dashboard'], ['matching-desktop', 'Matching'], ['artist-studio-mobile', 'Artist studio on a phone']],
            links: [code('Same-set-')]
        }),
        project({
            slug: 'arungastudio-dev-studio-ide', title: 'Arunga Dev Studio', brand: 'arunga-dev-studio', icon: 'arunga-dev-studio-icon.png', logo: '', logoDark: '', featured: true,
            tagline: 'A security-first workspace for development teams.',
            category: 'Developer tool', filters: ['devtools', 'fullstack', 'saas', 'security'], status: 'In development', visibility: 'public',
            summary: 'Organisations, projects, roles and an audit log are working locally. The code editor, AI agents and code execution are planned.',
            problem: 'Developer tools often add permissions and audit last, when they are hardest to get right.',
            solution: 'The platform starts with accounts, isolation between organisations, permissions and records, before any code is allowed to run.',
            capabilities: ['Accounts and secure sessions', 'Organisations with five roles', 'Projects with six roles', 'Invitations and notifications', 'Audit log and operations page'],
            technologies: ['React 19', 'Vite', 'Express 5', 'SQLite', 'MongoDB'],
            architecture: ['React web app and a versioned Express API', 'Runs on SQLite or MongoDB'], platforms: ['Web'],
            security: ['Organisations are isolated from each other, and tests check it', 'Changes are validated, rate-limited and protected against forged requests', 'Running user code stays off until it can be isolated'],
            verification: 'API, permissions and the web client are covered by automated tests on a developer’s computer.',
            limitations: ['Not deployed.', 'The editor, AI agents, code execution and Git integration are not built yet.', 'Email verification, password reset and two-step sign-in are still missing.'],
            shots: [['dashboard-desktop', 'Dashboard'], ['project-permissions-desktop', 'Project and permissions'], ['operations-desktop', 'Operations page'], ['members-desktop', 'Members and invitations'], ['audit-log-desktop', 'Audit log'], ['sign-in-desktop', 'Sign-in']],
            walkthrough: 'arungastudio-dev-studio-ide', links: [code('Arunga-Dev-studio')]
        }),
        project({
            slug: 'arungastudio-home-link', title: 'HomeLink', brand: 'homelink', featured: true,
            tagline: 'See what your home network is doing, without opening it to the internet.',
            category: 'Network platform', filters: ['security', 'mobile', 'fullstack', 'cloud'], status: 'Tested, not deployed', visibility: 'public',
            summary: 'Home network monitoring through a small agent that only makes outgoing connections, with web, Android and iOS apps.',
            problem: 'People cannot tell whether slow internet comes from their provider, their router or one device, and remote access often means opening the router.',
            solution: 'A gateway agent inside the home measures the network and reports out. Nothing has to be opened towards the internet.',
            capabilities: ['Network health, delay and history', 'Devices seen on the network', 'Diagnostics that can be started remotely', 'Households with members and roles', 'Notifications and an activity record'],
            technologies: ['TypeScript', 'React', 'Express', 'MongoDB', 'Go', 'Kotlin', 'SwiftUI'],
            architecture: ['Go agent for OpenWrt and Linux', 'API that receives its reports', 'Web, Android and iOS clients on the same API'], platforms: ['Web', 'Android', 'iOS', 'Linux and OpenWrt agent'],
            security: ['The agent only makes outgoing connections', 'Device addresses are limited by role, and data expires', 'People can export or delete their account'],
            verification: 'Measured with the real agent on a Linux computer. Required checks run on every pull request.',
            limitations: ['Not deployed, and the apps are in no store.', 'Not yet tried on a physical router or phone.'],
            shots: [['network-overview-desktop', 'Network overview, from a real measurement'], ['network-history-desktop', 'Network history'], ['diagnostics-desktop', 'Diagnostics'], ['gateways-desktop', 'Gateways'], ['members-desktop', 'Household members'], ['administration-desktop', 'Administration'], ['android-home', 'Android app'], ['ios-home', 'iOS app']],
            walkthrough: 'arungastudio-home-link', links: [code('Arunga-Studio-Homelink')]
        }),
        project({
            slug: 'dwell-east', title: 'Dwell East', brand: 'dwell-east', featured: true,
            tagline: 'Homes in Nairobi, reviewed before they are listed.',
            category: 'Real estate', filters: ['fullstack', 'mobile', 'business', 'saas', 'cloud'], status: 'In development', visibility: 'public',
            summary: 'Property search, enquiries and viewings, with a workspace for agents and tools for the team that reviews each listing.',
            problem: 'House hunters in Nairobi meet duplicate, outdated and false listings, and lose time and viewing fees.',
            solution: 'Every listing is reviewed before it goes live, and a verified badge needs recorded evidence. An empty page says so instead of showing examples.',
            capabilities: ['Search, filters, area pages and saved searches', 'Listing review with an evidence-based badge', 'Enquiries that become leads, and viewings in free times only', 'Agent workspace with leads, tasks and commission records', 'Content, campaigns and 31 automation rules'],
            technologies: ['Next.js', 'TypeScript', 'Expo', 'Firebase'],
            architecture: ['Next.js web app and REST API', 'Firestore data', 'Expo app for Android and iOS'], platforms: ['Web', 'Android', 'iOS'],
            security: ['Database and file rules refuse everything by default', 'Roles separate the public, agents and administrators'],
            verification: 'Automated tests pass with test accounts and a temporary database. Public app tabs run on an iPhone simulator and an Android emulator.',
            limitations: ['Not live, with no real homes listed.', 'Payments and AI are switched off.', 'Not yet run against a real Firebase project or phone.'],
            shots: [['home-desktop', 'Home page'], ['property-search-desktop', 'Property search, with no listings yet'], ['agent-workspace-desktop', 'Agent workspace'], ['automation-desktop', 'Automation rules'], ['marketing-plan-desktop', 'Marketing plan'], ['ios-discover', 'iOS app'], ['android-search', 'Android app']],
            walkthrough: 'dwell-east', links: [code('Dwell-East-')]
        }),
        project({
            slug: 'wild-safari-tours', title: 'Wild Safari Tours', brand: 'wild-safari-tours', featured: true,
            tagline: 'From the first enquiry to a confirmed safari.',
            category: 'Travel & booking', filters: ['hospitality', 'ecommerce', 'business', 'fullstack', 'cloud'], status: 'Earlier version live, new version tested', visibility: 'public',
            summary: 'A safari company’s website, booking requests, quotations, supplier records and staff portal. The new version is not deployed yet.',
            problem: 'A tailor-made safari involves many messages, suppliers and price changes, and details get lost between them.',
            solution: 'A request becomes a quotation, a booking and a set of supplier tasks in one system, and the customer can follow it.',
            capabilities: ['Safari packages and booking requests', 'Quotations the customer can accept', 'Supplier onboarding with private documents', 'Website content editor', 'Staff dashboard with seven roles', 'Marketing calendar'],
            technologies: ['JavaScript', 'React staff portal', 'Firebase', 'Cloud Functions', 'Playwright'],
            architecture: ['Static website with a React staff portal', 'Cloud Functions and security rules decide access'], platforms: ['Web, desktop and mobile'],
            security: ['Allowed and refused access is tested for every role', 'Supplier documents are private'],
            verification: 'The new version passes unit, emulator, browser and accessibility tests.',
            limitations: ['The public address still shows an earlier version.', 'Online payment is not available.', 'Email and WhatsApp are built but not connected.'],
            shots: [['home-desktop', 'Home page of the new version'], ['safari-page-desktop', 'Safari package'], ['booking-request-desktop', 'Booking request'], ['customer-quote-desktop', 'Quotation, with a demo customer'], ['staff-dashboard-desktop', 'Staff dashboard, with demo records'], ['page-editor-desktop', 'Page editor'], ['supplier-onboarding-desktop', 'Supplier onboarding'], ['booking-summary-mobile', 'Booking summary on a phone']],
            guide: 'wild-safari-tours', links: [{ label: 'Earlier version', url: 'https://safari-tour-701eb.web.app' }, code('Safari-tour-company-')]
        }),
        project({
            slug: 'lmonde-cafe', title: 'Lemonde Cafe', brand: 'lemonde-cafe', icon: 'lemonde-cafe-icon.png', featured: true,
            tagline: 'One system from the menu to the kitchen.',
            category: 'Hospitality & commerce', filters: ['hospitality', 'ecommerce', 'business', 'fullstack'], status: 'In development', visibility: 'public',
            summary: 'Restaurant website, online ordering, till, kitchen display, stock and marketing, sharing one menu and one set of records.',
            problem: 'Restaurants often keep the website menu, the till and the stock sheet apart, so prices and availability disagree.',
            solution: 'The website, the till and the kitchen read the same records, so a dish marked as sold out disappears everywhere.',
            capabilities: ['Menu with options and extras', 'Online orders and table reservations', 'Till and kitchen display', 'Stock and purchasing', 'Team with nine roles and 45 permissions', 'Six-month marketing calendar'],
            technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Drizzle ORM'],
            architecture: ['Next.js app with a declared permission, validation and limit for every endpoint', 'PostgreSQL with 51 tables'], platforms: ['Web, desktop, tablet and mobile'],
            security: ['Permission, validation and rate limit are applied before an endpoint runs', 'Staff actions are recorded'],
            verification: 'Cash orders work from start to finish, covered by unit, integration, browser and accessibility tests.',
            limitations: ['Not deployed, with no live customers.', 'M-Pesa, cards, SMS and email need provider accounts before a real test.'],
            shots: [['menu-desktop', 'Menu'], ['home-desktop', 'Home page'], ['dish-options-desktop', 'Dish with options'], ['till-desktop', 'Till'], ['kitchen-desktop', 'Kitchen display, with one test order'], ['inventory-desktop', 'Inventory'], ['marketing-calendar-desktop', 'Marketing calendar, with test entries'], ['home-mobile', 'Home page on a phone']],
            guide: 'lmonde-cafe', links: [code('Lemonde-cafe-web-app')]
        }),
        project({
            slug: 'kolman-grains', title: 'Kolman Grains', brand: 'kolman-grains', icon: 'kolman-grains-icon.png', featured: true,
            tagline: 'Keeping grain good after the harvest.',
            category: 'Agriculture & engineering', filters: ['business', 'fullstack', 'mobile', 'cloud'], status: 'Website live, platform tested', visibility: 'public',
            summary: 'Website and enquiry form for a grain storage, drying and monitoring company, plus a management platform that is not online yet.',
            problem: 'Farmers and traders lose grain to moisture and pests, and need clear advice before they buy equipment.',
            solution: 'A website that explains the options and takes enquiries, with a platform that carries an enquiry through to quotation and delivery.',
            capabilities: ['Guides and product pages with an enquiry form', 'Enquiries, customers and sales pipeline', 'Quotations with PDF, orders and shipments', 'Suppliers, purchasing and stock', 'Content editor and marketing calendar'],
            technologies: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Kotlin', 'Playwright', 'Netlify'],
            architecture: ['Static website on Netlify', 'Separate API, admin and customer area', 'Android app for guides, customers and staff'], platforms: ['Web', 'Android'],
            security: ['Twelve staff roles and an audit log', 'Purchase orders need approval'],
            verification: 'The website is online. The platform and the Android app pass their automated tests.',
            limitations: ['Only the website and its enquiry form are online.', 'The Android app has not been run on a phone, and the iOS app has not been compiled.'],
            shots: [['home-desktop', 'Website home page'], ['grain-storage-desktop', 'Grain storage page'], ['staff-dashboard-desktop', 'Staff dashboard, tested locally'], ['quotation-desktop', 'Quotation form'], ['page-editor-desktop', 'Page editor'], ['marketing-calendar-desktop', 'Marketing calendar'], ['android-home', 'Android app']],
            links: [{ label: 'Visit website', url: 'https://kolmangrains.netlify.app' }, code('kolman-grains')]
        }),
        project({
            slug: 'swipe-next-door', title: 'Swipe Next Door', brand: 'swipe-next-door', featured: true,
            tagline: 'Meet neighbours who are really your neighbours.',
            category: 'Community app', filters: ['mobile', 'fullstack', 'security'], status: 'In development', visibility: 'public',
            summary: 'A matching app for residents of student housing. A key card check comes before anyone can join, and staff handle safety reports.',
            problem: 'Students in large residences live close together and rarely meet, and open dating apps cannot confirm who lives there.',
            solution: 'Only people whose key card has been checked can join. Reports and blocks go to a staff console.',
            capabilities: ['Key card check before joining', 'Discovery, matches and chat', 'Reports, blocks and support', 'Staff console for residents, safety and content', 'Campaigns and a planning calendar'],
            technologies: ['Flutter', 'Dart', 'TypeScript', 'Firebase', 'Cloud Functions'],
            architecture: ['One Flutter app for phones and a Flutter web console', 'Cloud Functions check every request'], platforms: ['Android', 'iOS', 'Web console'],
            security: ['Apps never write to the database directly', 'Requests are checked, validated and limited, and staff actions are recorded'],
            verification: 'The app and the console work on local emulators, with automated tests.',
            limitations: ['Not deployed and in no app store. Nobody can be charged.', 'Not yet run on a phone, and iOS has not been compiled.', 'No partnership with any residence has been confirmed.'],
            shots: [['discover-mobile', 'Discovery, with a test resident'], ['key-card-mobile', 'Key card check'], ['chat-mobile', 'Chat between test residents'], ['staff-dashboard-desktop', 'Staff dashboard, with test records'], ['safety-reports-desktop', 'Safety reports, with a test report']],
            guide: 'swipe-next-door', links: [code('Swipe-Next-Door')]
        }),
        project({
            slug: 'marketplace', title: 'ApseShopping', brand: 'apseshopping', logo: '', logoDark: '', featured: true,
            tagline: 'Retail, wholesale and services in one local shop.',
            category: 'E-commerce', filters: ['ecommerce', 'fullstack', 'mobile', 'business'], status: 'Earlier version live, new version in development', visibility: 'public',
            summary: 'A marketplace for retail, wholesale, quotations and service bookings. The public site is an earlier version with ordering switched off.',
            problem: 'Local buyers and sellers need more than a cart: trade prices, quotations and services are arranged by phone and get lost.',
            solution: 'One shop with separate routes for retail, wholesale, quotations and services, and an API that keeps the records.',
            capabilities: ['Retail and wholesale catalogue', 'Quotation requests', 'Services and pre-owned goods', 'Import and export enquiries', 'Cart, wishlist and accounts'],
            technologies: ['React 18', 'Node.js 22', 'Express 5', 'PostgreSQL 16', 'Kotlin', 'SwiftUI'],
            architecture: ['React shop', 'Express API with PostgreSQL', 'Android and iOS projects on the same API'], platforms: ['Web', 'Android', 'iOS project'],
            security: ['Sign-in and permissions are checked by the API', 'Test accounts cannot be created on a production database'],
            verification: 'The new version runs end to end on a local machine with browser tests. The public site was opened on 2 January 2027.',
            limitations: ['Online ordering is switched off.', 'Most products on the public site are placeholders.', 'The iOS app has not been compiled.'],
            shots: [['home-desktop', 'Home page of the public site'], ['quotation-request-desktop', 'Quotation request'], ['import-export-desktop', 'Import and export'], ['home-mobile', 'Home page on a phone']],
            guide: 'marketplace', links: [{ label: 'Visit shop', url: 'https://apseshopping-react.vercel.app' }, code('react-webapp')]
        }),
        project({
            slug: 'community-forum-platform', title: 'Community Forum Platform', brand: 'community-forum', logoSource: 'portfolio',
            tagline: 'Structured discussion with moderation built in.',
            category: 'Community', filters: ['fullstack', 'saas'], status: 'Design walkthrough', visibility: 'none',
            summary: 'Design for topic categories, threaded replies, search, member profiles, moderation queues and administration.',
            problem: 'Busy chat groups bury good answers, and moderators have no record of what they did.',
            solution: 'Discussions stay in threads under clear topics, and moderation actions are stored apart from the posts.',
            capabilities: ['Topics and threaded replies', 'Search', 'Member profiles', 'Moderation queue and administration'],
            technologies: ['React', 'REST API', 'Role-based access'],
            verification: 'Described through a walkthrough only.',
            limitations: ['The source is not published, and there is no demo or screenshot to show.'],
            walkthrough: 'community-forum-platform'
        }),
        project({
            slug: 'ubbaga-foundation', title: 'Ubbaga Foundation', brand: 'ubbaga-foundation', logoSource: 'portfolio',
            tagline: 'A website for education, youth empowerment and ethical leadership.',
            category: 'Non-profit', filters: ['business', 'fullstack'], status: 'Completed', visibility: 'private',
            summary: 'Website for a foundation working in community education, youth empowerment and ethical leadership, with M-Pesa donations and an admin portal.',
            problem: 'A foundation needs to explain its work and accept support without depending on a third-party page.',
            solution: 'A website that presents the programmes, accepts donations and lets the team manage the content.',
            capabilities: ['Programme and information pages', 'Donations through M-Pesa', 'Admin portal'],
            technologies: ['PHP 8', 'MySQL', 'M-Pesa API', 'JavaScript'], platforms: ['Web'],
            limitations: ['No approved screenshots are published.']
        }),
        project({
            slug: 'global-education-platform', title: 'Global Education Platform', brand: 'global-education-platform', logoSource: 'portfolio',
            tagline: 'Internships, workshops and masterclasses for students.',
            category: 'Education', filters: ['education', 'fullstack'], status: 'Completed prototype', visibility: 'public',
            summary: 'A website that introduces students, employers and educators to internships, workshops and masterclasses, made for an Excelerate project.',
            problem: 'Students finish courses without work experience, and do not know where to find a first opportunity.',
            solution: 'One page with separate routes for students, employers and educators.',
            capabilities: ['Routes for students, employers and educators', 'Responsive single-page design'],
            technologies: ['HTML5', 'CSS3', 'JavaScript'],
            architecture: ['One static page without a server'], platforms: ['Web'],
            limitations: ['A prototype: numbers shown on the page are sample text, not results.', 'There is no hosted version.'],
            shots: [['home-desktop', 'Home page'], ['about-desktop', 'About section']],
            links: [code('global-education-platform')]
        }),
        project({
            slug: 'mobile-learning-app', title: 'Mobile Learning App', brand: 'mobile-learning-app', icon: 'mobile-learning-app-icon.png', logo: '', logoDark: '',
            tagline: 'Courses, progress and certificates in Flutter.',
            category: 'Education', filters: ['education', 'mobile'], status: 'Completed prototype', visibility: 'public',
            summary: 'Course discovery, progress and achievements. Built with Excelerate Team 4; Antony built the badges, certificates and edit-profile screens.',
            problem: 'Learners lose their place between programmes and have nothing to show for small steps.',
            solution: 'An app that keeps courses, progress and achievements together and lets a learner continue where they stopped.',
            capabilities: ['Course lists by progress', 'Profile and settings', 'Badges and certificates', 'Onboarding and sign-in flow'],
            technologies: ['Flutter', 'Dart', 'Provider'],
            architecture: ['Flutter app with sample data and no server'], platforms: ['Android', 'iOS project'],
            limitations: ['Sign-in and course data are samples.', 'No screenshots are published in the repository.'],
            guide: 'mobile-learning-app', links: [code('mobile-learning-app')]
        }),
        project({
            slug: 'studocorp-transit', title: 'StudoCorp', brand: 'studocorp', logoSource: 'portfolio',
            tagline: 'School travel, followed from the bus to the gate.',
            category: 'Transport', filters: ['education', 'business'], status: 'Website prototype', visibility: 'public',
            summary: 'A concept website for following students on school buses during term breaks, with views for students, schools and parents.',
            problem: 'When schools close for a break, parents often do not know which bus their child is on or when it will arrive.',
            solution: 'A shared view of each journey: who boarded, when, and when they arrived.',
            capabilities: ['Student tracker page', 'Separate explanations for students, schools and parents', 'Plans and contact routes', 'Responsive single-page design'],
            technologies: ['HTML5', 'CSS3', 'JavaScript', 'Netlify configuration'],
            architecture: ['One static page without a server'], platforms: ['Web'],
            limitations: ['The tracker shows example journeys, not live buses.', 'Figures and names on the page are sample text, so no screenshot is shown here.'],
            links: [code('studocorp')]
        }),
        project({
            slug: 'twc-signatures', title: 'TWC Email Signatures', brand: 'the-wealth-concierge', icon: 'the-wealth-concierge-icon.png', logo: '', logoDark: '',
            tagline: 'One consistent email signature for a whole team.',
            category: 'Brand tooling', filters: ['business'], status: 'Completed', visibility: 'public',
            summary: 'Brand colours, icons and instructions for the HTML email signatures of The Wealth Concierge.',
            problem: 'Email signatures drift apart when every person builds their own.',
            solution: 'One set of hosted images and exact brand colours that every signature uses.',
            capabilities: ['Logo and contact icons sized for email', 'Documented brand colours'],
            technologies: ['HTML email', 'CSS'],
            limitations: ['The repository holds the image set and colours, not the finished signatures.'],
            links: [code('twc-signatures')]
        }),
        project({
            slug: 'portfolio-platform', title: 'Portfolio Platform', brand: 'antony-arunga', logoSource: 'portfolio',
            tagline: 'This website, and the system that runs it.',
            category: 'Full-stack web', filters: ['fullstack', 'security', 'cloud'], status: 'Live', visibility: 'public',
            summary: 'A fast static website with a Flask API for content, enquiries, visit statistics and security monitoring, and the Ynot assistant.',
            problem: 'A portfolio goes out of date when every change needs a developer, and it says little if nothing behind it works.',
            solution: 'Pages are plain HTML that load quickly. An API adds editing, enquiries and monitoring, and the site keeps working if the API is asleep.',
            capabilities: ['Project registry with galleries and project pages', 'Content editor with drafts and history', 'Enquiry tracking with follow-up dates', 'Security event log and visit statistics', 'Ynot, a search assistant in four languages'],
            technologies: ['Python', 'Flask', 'PostgreSQL', 'JavaScript', 'Tailwind CSS', 'Netlify', 'Render'],
            architecture: ['Static pages on Netlify', 'Flask API and PostgreSQL on Render'], platforms: ['Web, desktop and mobile'],
            security: ['Administrator sign-in is checked on the server', 'A content policy allows only this site’s own scripts'],
            verification: 'Checked with Python tests, a link and content checker, and browser and accessibility tests.',
            limitations: ['Ynot searches published content. It is not a language model.'],
            shots: [['home-desktop', 'Home page'], ['projects-desktop', 'Project collection'], ['project-page-desktop', 'Project page'], ['light-theme-desktop', 'Light theme'], ['home-mobile', 'Home page on a phone']],
            guide: 'portfolio-platform', links: [code('Antony-Arunga-Portfolio-')]
        })
    ];

    PROJECTS.sort((a, b) => b.pinned - a.pinned); // Pinned first, otherwise the order above.
    global.PORTFOLIO_PROJECTS = { PROJECTS, CATEGORIES, PUBLIC_REPOS };
})(window);
