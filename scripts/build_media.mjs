// Prepares project screenshots and covers, and writes docs/ASSET_INDEX.md.
// Only needed when you add or replace images; the site itself has no build dependency on it.
//
//   node scripts/build_media.mjs <sources> [project ...]
//
// <sources> is a folder holding clones of the PUBLIC repositories named below, plus a
// `captures` folder for pictures taken from public websites. MEDIA_MODULES must point to a
// node_modules folder with `sharp` and `playwright-core`.
//
// Never add a private repository as a source. Private projects use pictures that were
// already cleaned and approved, or a cover made from their logo only.
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const images = join(root, 'frontend/assets/images');
const out = join(images, 'projects');

// project: { from, dir, shots: [[source, name]], cover: { bg, glow, ink, line, screen, phone, logo } }
// `screen` and `phone` are names from `shots`. A cover without them shows the logo alone.
export const MEDIA = {
    'arungastudio-platform': {
        from: 'captures', dir: '', note: 'Captured from the public website, 2 January 2027',
        shots: [['arungastudio-home-desktop.png', 'home-desktop'], ['arungastudio-products-desktop.png', 'products-desktop'], ['arungastudio-services-desktop.png', 'services-desktop'], ['arungastudio-learning-desktop.png', 'learning-desktop'], ['arungastudio-home-mobile.png', 'home-mobile']],
        cover: { bg: '#071126', glow: '#1557c0', ink: '#fff', line: 'Ideas in. Digital products out.', screen: 'home-desktop', phone: 'home-mobile', logo: 'arungastudio-icon.png', name: 'ArungaStudio' }
    },
    'securepay-fintech': { cover: { bg: '#0b1324', glow: '#0c8f66', ink: '#fff', line: 'A wallet that accounts for every cent', logo: 'secure-pay-logo-dark.svg' } },
    'cheers-hotel-pos': {
        from: 'site', dir: '', note: 'Private project. Cleaned pictures already approved for this portfolio',
        shots: [['cheers-pos-dashboard.webp', 'dashboard'], ['cheers-pos-new-order.webp', 'new-order'], ['cheers-pos-menu-management.webp', 'menu-management'], ['cheers-pos-analytics.webp', 'analytics'], ['cheers-pos-login.webp', 'sign-in']],
        cover: { bg: '#5c1019', glow: '#b3303f', ink: '#fff', line: 'Orders, receipts and records for a working hotel', screen: 'sign-in', logo: 'cheers-hotel-logo-dark.svg' }
    },
    'arunga-bar-pos': {
        from: 'site', dir: '', note: 'Private project. Cleaned pictures already approved for this portfolio',
        shots: [['arunga-bar-pos-register.webp', 'register'], ['arunga-bar-pos-analytics.webp', 'analytics'], ['arunga-bar-pos-terminal-lock.webp', 'terminal-lock']],
        cover: { bg: '#0c1512', glow: '#4a3318', ink: '#f3e3cd', line: 'Register, stock and a sealed daily ledger', screen: 'terminal-lock', logo: 'arunga-bar-logo-dark.svg' }
    },
    'ai4smes-africa': {
        from: 'AI4SMES', dir: 'documentation-assets/system-snapshots/',
        shots: [['web/landing-dark-desktop.jpg', 'demo-website-desktop'], ['dashboard/home-desktop.jpg', 'app-home-desktop'], ['finance/new-invoice-desktop.jpg', 'new-invoice-desktop'], ['marketing/calendar-desktop.jpg', 'marketing-calendar-desktop'], ['administration/members-desktop.jpg', 'members-and-roles-desktop'], ['dashboard/home-mobile.jpg', 'app-home-mobile']],
        cover: { bg: '#081a17', glow: '#0c7a5c', ink: '#fff', line: 'A business operating system for small companies', screen: 'demo-website-desktop', phone: 'app-home-mobile', logo: 'ai4smes-logo-dark.svg' }
    },
    'arungastudio-dev-studio-ide': {
        from: 'Arunga-Dev-studio', dir: 'assets/screenshots/',
        shots: [['system/system-dashboard.jpg', 'dashboard-desktop'], ['projects/project-overview-and-permissions.jpg', 'project-permissions-desktop'], ['administration/administration-operations.jpg', 'operations-desktop'], ['organisation/organisation-members-and-invitations.jpg', 'members-desktop'], ['organisation/organisation-audit-log.jpg', 'audit-log-desktop'], ['authentication/authentication-sign-in.jpg', 'sign-in-desktop']],
        cover: { bg: '#061021', glow: '#1553b8', ink: '#fff', line: 'A security-first developer platform', screen: 'dashboard-desktop', logo: 'arunga-dev-studio-icon.png', name: 'Arunga Dev Studio' }
    },
    'arungastudio-home-link': {
        from: 'Arunga-Studio-Homelink', dir: 'assets/screenshots/',
        shots: [['web/web-household-dashboard.jpg', 'network-overview-desktop'], ['web/web-network-history.jpg', 'network-history-desktop'], ['web/web-diagnostics.jpg', 'diagnostics-desktop'], ['web/web-gateway-management.jpg', 'gateways-desktop'], ['web/web-household-members.jpg', 'members-desktop'], ['web/web-administration.jpg', 'administration-desktop'], ['android/android-home.jpg', 'android-home'], ['ios/ios-home.jpg', 'ios-home']],
        cover: { bg: '#071630', glow: '#1a5fd6', ink: '#fff', line: 'See what your home network is doing', screen: 'network-overview-desktop', phone: 'android-home', logo: 'homelink-logo-dark.svg' }
    },
    'dwell-east': {
        from: 'Dwell-East-', dir: 'assets/screenshots/',
        shots: [['public/homepage-desktop.jpg', 'home-desktop'], ['public/property-discovery-desktop.jpg', 'property-search-desktop'], ['agent/agent-dashboard-desktop.jpg', 'agent-workspace-desktop'], ['admin/automation-desktop.jpg', 'automation-desktop'], ['admin/marketing-plan-desktop.jpg', 'marketing-plan-desktop'], ['mobile/app-discover-ios.jpg', 'ios-discover'], ['mobile/app-search-android.jpg', 'android-search']],
        cover: { bg: '#0f3d37', glow: '#2f7d68', ink: '#fbf6ec', line: 'Homes in Nairobi, without the guesswork', screen: 'home-desktop', phone: 'ios-discover', logo: 'dwell-east-logo-dark.svg' }
    },
    'wild-safari-tours': {
        from: 'Safari-tour-company-', dir: 'assets/screenshots/',
        shots: [['public/homepage-top-desktop.jpg', 'home-desktop'], ['public/package-detail-top-desktop.jpg', 'safari-page-desktop'], ['booking/request-2-travellers-desktop.jpg', 'booking-request-desktop'], ['booking/customer-quote-top-desktop.jpg', 'customer-quote-desktop'], ['administration/dashboard-desktop.jpg', 'staff-dashboard-desktop'], ['cms/page-editor-desktop.jpg', 'page-editor-desktop'], ['suppliers/supplier-onboarding-desktop.jpg', 'supplier-onboarding-desktop'], ['booking/request-3-summary-mobile.jpg', 'booking-summary-mobile']],
        cover: { bg: '#23190f', glow: '#9a5a14', ink: '#fff', line: 'From first enquiry to confirmed safari', screen: 'home-desktop', phone: 'booking-summary-mobile', logo: 'wild-safari-tours-logo-dark.svg' }
    },
    'lmonde-cafe': {
        from: 'Lemonde-cafe-web-app', dir: 'assets/system-snapshots/',
        shots: [['customer-experience/homepage.jpg', 'home-desktop'], ['restaurant-commerce/menu.jpg', 'menu-desktop'], ['restaurant-commerce/product-customisation.jpg', 'dish-options-desktop'], ['pos-operations/till.jpg', 'till-desktop'], ['pos-operations/kitchen-display.jpg', 'kitchen-desktop'], ['pos-operations/inventory.jpg', 'inventory-desktop'], ['marketing/six-month-calendar.jpg', 'marketing-calendar-desktop'], ['customer-experience/homepage-phone.jpg', 'home-mobile']],
        cover: { bg: '#12362f', glow: '#8a6a12', ink: '#fdf8ea', line: 'One system from the menu to the kitchen', screen: 'menu-desktop', phone: 'home-mobile', logo: 'lemonde-cafe-logo-dark.svg' }
    },
    'swipe-next-door': {
        from: 'Swipe-Next-Door', dir: 'assets/screenshots/',
        shots: [['matching/discover.jpg', 'discover-mobile'], ['verification/key-card-verification.jpg', 'key-card-mobile'], ['messaging/chat.jpg', 'chat-mobile'], ['admin/dashboard.jpg', 'staff-dashboard-desktop'], ['moderation/safety-reports.jpg', 'safety-reports-desktop']],
        cover: { bg: '#1d1926', glow: '#a8322c', ink: '#fbf3e6', line: 'Meet neighbours who are really neighbours', screen: 'staff-dashboard-desktop', phone: 'discover-mobile', logo: 'swipe-next-door-logo-dark.svg' }
    },
    marketplace: {
        from: 'captures', dir: '', note: 'Captured from the public website, 2 January 2027',
        shots: [['apse-home-desktop.png', 'home-desktop'], ['apse-quote-desktop.png', 'quotation-request-desktop'], ['apse-trade-desktop.png', 'import-export-desktop'], ['apse-home-mobile.png', 'home-mobile']],
        cover: { bg: '#0f2f6b', glow: '#2f73e0', ink: '#fff', line: 'Retail, wholesale and services in one shop', screen: 'home-desktop', phone: 'home-mobile', logo: 'apseshopping-icon.svg', name: 'ApseShopping' }
    },
    'global-education-platform': {
        from: 'site', dir: '', note: 'Screenshots already published in this repository',
        shots: [['Global Education Platform 1 Home.jpg', 'home-desktop'], ['Global Education Platform 2 About us.jpg', 'about-desktop']],
        cover: { bg: '#0f2747', glow: '#d9602b', ink: '#fff', line: 'Internships, workshops and masterclasses', screen: 'home-desktop', logo: 'global-education-platform-logo-dark.svg' }
    },
    growai: {
        from: 'growai-saas', dir: 'docs/system-snapshots/',
        shots: [['01-platform-overview/landing-desktop.jpg', 'landing-desktop'], ['04-content-calendar/plan-month-desktop.jpg', 'ninety-day-plan-desktop'], ['03-marketing-team/approval-desktop.jpg', 'proposal-approval-desktop'], ['06-crm/overview-desktop.jpg', 'crm-desktop'], ['09-analytics/overview-desktop.jpg', 'analytics-desktop'], ['10-mobile/android-dashboard.jpg', 'android-home'], ['10-mobile/ios-dashboard-dark.jpg', 'ios-home']],
        cover: { bg: '#120b22', glow: '#6d28d9', ink: '#fff', line: 'Know what to post next, and why', screen: 'landing-desktop', phone: 'ios-home', logo: 'growai-logo-dark.svg' }
    },
    'kolman-grains': {
        from: 'kolman-grains', dir: 'assets/system-snapshots/',
        shots: [['website/desktop/homepage-desktop.jpg', 'home-desktop'], ['website/desktop/product-grain-storage-desktop.jpg', 'grain-storage-desktop'], ['admin/admin-dashboard-desktop.jpg', 'staff-dashboard-desktop'], ['cms/cms-page-editor-desktop.jpg', 'page-editor-desktop'], ['quotations/quotation-form-desktop.jpg', 'quotation-desktop'], ['marketing/marketing-calendar-january-desktop.jpg', 'marketing-calendar-desktop'], ['android/android-home.jpg', 'android-home']],
        cover: { bg: '#0e2013', glow: '#b8591a', ink: '#fff', line: 'Keeping grain good after harvest', screen: 'home-desktop', phone: 'android-home', logo: 'kolman-grains-logo-dark.svg' }
    },
    'same-set': {
        from: 'Same-set-', dir: 'assets/screenshots/',
        shots: [['featured/01-homepage.jpg', 'home-desktop'], ['featured/02-fan-dashboard.jpg', 'fan-dashboard-desktop'], ['featured/04-concert-card.jpg', 'concert-card-desktop'], ['featured/05-autograph-studio.jpg', 'autograph-studio-desktop'], ['featured/06-artist-dashboard.jpg', 'artist-studio-desktop'], ['featured/07-ai-matching.jpg', 'matching-desktop'], ['artist-dashboard/artist-dashboard-mobile.jpg', 'artist-studio-mobile']],
        cover: { bg: '#070a1c', glow: '#5b3fd6', ink: '#fff', line: 'Your music. Your people. Your history.', screen: 'home-desktop', phone: 'artist-studio-mobile', logo: 'same-set-logo-dark.svg' }
    },
    'search-it': {
        from: 'Search-it-', dir: 'docs/screenshots/featured/',
        shots: [['02-search.jpg', 'address-check-desktop'], ['04-intelligence-report.jpg', 'high-risk-report-desktop'], ['03-domain-verification.jpg', 'domain-report-desktop'], ['05-user-dashboard.jpg', 'dashboard-desktop'], ['06-security-monitoring.jpg', 'monitoring-desktop'], ['07-admin-dashboard.jpg', 'staff-overview-desktop']],
        cover: { bg: '#0e2a50', glow: '#a87410', ink: '#fff', line: 'See who is really behind a web address', screen: 'address-check-desktop', logo: 'search-it-logo-dark.svg' }
    },
    'ynot-os': {
        from: 'Ynot-Os-', dir: 'assets/system-snapshots/',
        shots: [['graphics/ynot-os-desktop.jpg', 'desktop-and-windows'], ['console/ynot-os-console-session.jpg', 'console-session'], ['networking/ynot-os-network-and-ping.jpg', 'network-and-ping'], ['security/ynot-os-isolation-test.jpg', 'isolation-test'], ['filesystem/ynot-os-file-service.jpg', 'file-service'], ['boot/ynot-os-first-boot-x86_64.jpg', 'first-boot']],
        cover: { bg: '#090d18', glow: '#1f5fc4', ink: '#fff', line: 'Its own boot loader. Its own kernel.', screen: 'desktop-and-windows', logo: 'ynot-os-logo-dark.svg' }
    },
    'ynot-trade-ai': {
        from: 'Ynot-Trade-ai-', dir: 'assets/screenshots/',
        shots: [['market-research/markets.jpg', 'markets-desktop'], ['trading/paper-trading.jpg', 'paper-trading-desktop'], ['risk-management/risk-limits.jpg', 'risk-limits-desktop'], ['ai-research/ai-models.jpg', 'model-checks-desktop'], ['trading/bots.jpg', 'paper-bots-desktop'], ['academy/lesson.jpg', 'academy-lesson-desktop'], ['mobile/markets.jpg', 'markets-mobile']],
        cover: { bg: '#081a33', glow: '#1f6fe0', ink: '#fff', line: 'Real prices. Simulated money. Honest tests.', screen: 'markets-desktop', phone: 'markets-mobile', logo: 'ynot-trade-ai-logo-dark.svg' }
    },
    'portfolio-platform': {
        from: 'captures', dir: '', note: 'Captured from this website',
        shots: [['portfolio-home-desktop.png', 'home-desktop'], ['portfolio-projects-desktop.png', 'projects-desktop'], ['portfolio-project-desktop.png', 'project-page-desktop'], ['portfolio-light-desktop.png', 'light-theme-desktop'], ['portfolio-home-mobile.png', 'home-mobile']],
        cover: { bg: '#071029', glow: '#1f57f0', ink: '#fff', line: 'Portfolio, content system and lead tracking', screen: 'home-desktop', phone: 'home-mobile', logo: 'antony-arunga-logo-dark.svg' }
    },
    'community-forum-platform': { cover: { bg: '#1e1b4b', glow: '#4f46e5', ink: '#fff', line: 'Threads, member profiles and moderation', logo: 'community-forum-logo-dark.svg' } },
    'ubbaga-foundation': { cover: { bg: '#0d3a20', glow: '#9a7410', ink: '#fff', line: 'Education, youth empowerment and ethical leadership', logo: 'ubbaga-foundation-logo-dark.svg' } },
    'studocorp-transit': { cover: { bg: '#10180a', glow: '#3d6b0e', ink: '#fff', line: 'School travel, followed from bus to gate', logo: 'studocorp-logo-dark.svg' } },
    'mobile-learning-app': { cover: { bg: '#3b5192', glow: '#6f8fe0', ink: '#fff', line: 'Courses, progress and certificates in Flutter', logo: 'mobile-learning-app-icon.png', name: 'Mobile Learning App' } },
    'twc-signatures': { cover: { bg: '#062e3d', glow: '#0b5c6d', ink: '#fff', line: 'Branded HTML email signatures', logo: 'the-wealth-concierge-logo.png', plate: true } }
};

const mime = (file) => ({ svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp' })[file.split('.').pop()];
const data = (file) => `data:${mime(file)};base64,${readFileSync(file).toString('base64')}`;

function coverHtml(slug, c) {
    const logo = data(join(images, 'brand', c.logo));
    const shot = (name) => data(join(out, slug, `${name}.jpg`));
    const brand = `<div class="brand${c.name ? ' named' : ''}${c.plate ? ' plate' : ''}"><img src="${logo}">${c.name ? `<b>${c.name}</b>` : ''}</div><p>${c.line}</p>`;
    const body = c.screen
        ? `<header>${brand}</header><div class="screen"><i></i><img src="${shot(c.screen)}"></div>${c.phone ? `<div class="phone"><img src="${shot(c.phone)}"></div>` : ''}`
        : `<div class="solo">${brand}</div>`;
    return `<!doctype html><style>
@font-face{font-family:M;src:url(${data(join(root, 'frontend/assets/fonts/manrope-latin-wght-normal.woff2')).replace('undefined', 'font/woff2')});font-weight:200 800}
*{box-sizing:border-box;margin:0}body{width:1600px;height:1000px;overflow:hidden;position:relative;font-family:M;color:${c.ink};
background:radial-gradient(900px 700px at 88% 4%,${c.glow},transparent 72%),radial-gradient(800px 620px at 4% 108%,${c.glow}88,transparent 70%),${c.bg}}
body::before{content:'';position:absolute;right:-260px;top:-360px;width:1100px;height:1100px;border-radius:50%;border:2px solid #ffffff1c;box-shadow:0 0 0 120px #ffffff07,0 0 0 122px #ffffff12}
header{position:absolute;left:96px;right:96px;top:70px;display:flex;align-items:center;justify-content:space-between;gap:60px;height:110px}
.brand{display:flex;align-items:center;gap:26px;flex:none}.brand img{height:92px;max-width:560px;object-fit:contain;display:block}.named img{width:92px;border-radius:20px}.brand b{font-size:52px;font-weight:800;letter-spacing:-.02em}
p{font-size:31px;font-weight:600;line-height:1.3;letter-spacing:-.01em;max-width:610px;text-align:right;text-wrap:balance;opacity:.94}
.screen{position:absolute;left:96px;top:226px;width:1408px;border-radius:20px 20px 0 0;overflow:hidden;box-shadow:0 40px 110px #000a,0 0 0 1.500px #ffffff30;background:#0c1222}
.screen i{display:block;height:36px;background:radial-gradient(circle at 26px 18px,#ffffff66 6px,transparent 7px),radial-gradient(circle at 50px 18px,#ffffff44 6px,transparent 7px),radial-gradient(circle at 74px 18px,#ffffff2c 6px,transparent 7px),#1a2236}
.screen img{width:100%;display:block}
.phone{position:absolute;right:58px;bottom:-96px;width:318px;height:668px;border-radius:46px;padding:10px;background:#05070d;box-shadow:0 34px 90px #000c,0 0 0 2px #ffffff3a}
.phone img{width:100%;height:100%;object-fit:cover;object-position:top;border-radius:37px;display:block}
.solo{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:52px}.solo .brand img{height:190px;max-width:1120px}.solo .named img{width:190px;border-radius:40px}.solo b{font-size:88px}.solo p{text-align:center;font-size:38px;max-width:900px}
.plate{background:#fff;border-radius:34px;padding:44px 64px}
</style>${body}`;
}

async function main() {
    const [sources, ...only] = process.argv.slice(2);
    if (!sources || !process.env.MEDIA_MODULES) throw new Error('Usage: MEDIA_MODULES=<node_modules> node scripts/build_media.mjs <sources> [project ...]');
    const require = createRequire(join(process.env.MEDIA_MODULES, 'x.js'));
    const sharp = require('sharp');
    const { chromium } = require('playwright-core');
    const browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
    const jpeg = (input, width, quality) => sharp(input).flatten({ background: '#fff' }).resize({ width, height: 1600, fit: 'inside', withoutEnlargement: true }).jpeg({ quality, mozjpeg: true, chromaSubsampling: '4:4:4' });
    for (const [slug, m] of Object.entries(MEDIA)) {
        if (only.length && !only.includes(slug)) continue;
        const dir = join(out, slug);
        rmSync(dir, { recursive: true, force: true });
        mkdirSync(dir, { recursive: true });
        for (const [source, name] of m.shots || []) {
            const file = join(m.from === 'site' ? images : join(sources, m.from), m.dir, source);
            if (!existsSync(file)) throw new Error(`${slug}: ${file} is missing`);
            await jpeg(file, 1440, 78).toFile(join(dir, `${name}.jpg`));
            await jpeg(file, 560, 74).toFile(join(dir, `${name}-sm.jpg`));
        }
        await page.setContent(coverHtml(slug, m.cover), { waitUntil: 'load' });
        await page.evaluate(() => document.fonts.ready);
        const cover = await page.screenshot({ type: 'png' });
        await jpeg(cover, 1600, 82).toFile(join(dir, 'cover.jpg'));
        await jpeg(cover, 800, 78).toFile(join(dir, 'cover-sm.jpg'));
        console.log(slug, `${readdirSync(dir).length} files, ${Math.round(readdirSync(dir).reduce((n, f) => n + statSync(join(dir, f)).size, 0) / 1024)} KB`);
    }
    await browser.close();
    index();
}

function index() {
    const rows = Object.entries(MEDIA).map(([slug, m]) => {
        const where = m.from === 'site' ? 'this repository' : m.from === 'captures' ? 'public website' : m.from ? `[${m.from}](https://github.com/antonyarunga8-hub/${m.from}), \`${m.dir}\`` : 'logo only';
        const shots = (m.shots || []).map(([, name]) => `[${name}](../frontend/assets/images/projects/${slug}/${name}.jpg)`).join(', ') || 'None';
        return `| ${slug} | [cover](../frontend/assets/images/projects/${slug}/cover.jpg) | ${shots} | ${where}${m.note ? `. ${m.note}` : ''} |`;
    });
    writeFileSync(join(root, 'docs/ASSET_INDEX.md'), `# Asset index

Written by \`scripts/build_media.mjs\`. Every picture of an application is a real screenshot. Covers are layouts made from the project's logo and its own screenshots; a cover without a screenshot shows the logo alone.

Each file has a smaller copy ending in \`-sm.jpg\` for lists and phones. Logos are in [\`frontend/assets/images/brand/\`](../frontend/assets/images/brand/), and [PROJECT_GUIDE.md](PROJECT_GUIDE.md) says which of them are official.

| Project | Cover | Screenshots | Source |
| --- | --- | --- | --- |
${rows.join('\n')}
`);
}

await main();
