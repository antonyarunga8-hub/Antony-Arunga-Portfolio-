// Writes the shared head, navigation, footer, scripts and record lists into every public
// page, one page per project in frontend/projects/, and sitemap.xml. The pages stay plain HTML and work without JavaScript.
//   node scripts/build_site.mjs           update the pages
//   node scripts/build_site.mjs --check   fail if a page is out of date
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const front = join(dirname(fileURLToPath(import.meta.url)), '../frontend');
const SITE = 'https://myportfolio-202-6.netlify.app';
const window = { location: { hostname: 'build' } };
const context = vm.createContext({ window, console });
for (const file of ['config', 'experience-data', 'projects-data', 'catalog-data', 'ui', 'walkthroughs-data']) {
    vm.runInContext(readFileSync(join(front, 'js', `${file}.js`), 'utf8'), context);
}
const { PORTFOLIO_CATALOG: data, PortfolioUI: UI, PORTFOLIO_EXPERIENCE_DATA: records, PORTFOLIO_CONFIG: config } = window;
const experience = [...records.PROFESSIONAL_EXPERIENCE].sort((a, b) => a.displayOrder - b.displayOrder).map((r) => ({ slug: r.id, ...r }));
const education = records.EDUCATION_RECORDS.map((r) => ({ slug: r.id, ...r }));

const PAGES = {
    index: '/', about: '/about', certifications: '/certifications', projects: '/projects', guides: '/guides',
    walkthroughs: '/walkthroughs', walkthrough: '/walkthrough', communications: '/communications', support: '/support', contact: '/contact'
};
const LISTS = {
    projects: () => data.project.map(UI.projectCard),
    'project-filters': () => [UI.filterButtons(UI.projectFilters(data.project, window.PORTFOLIO_PROJECTS.CATEGORIES))],
    'slide-filters': () => [UI.filterButtons(UI.projectFilters(data.project, window.PORTFOLIO_PROJECTS.CATEGORIES, UI.SLIDE_FILTERS))],
    'certificate-filters': () => [UI.filterButtons([...new Set(data.certification.map((c) => c.category))].map((c) => [c, c]))],
    logos: () => data.project.map(UI.logoTile),
    certificates: () => data.certification.map(UI.certificateCard),
    'certificate-highlights': () => data.certification.filter((c) => c.featured).slice(0, 4).map(UI.certificateRow),
    experience: () => experience.map((e) => UI.experienceCard(e)),
    'experience-preview': () => experience.filter((e) => e.featured).slice(0, 3).map(UI.experiencePreview),
    education: () => education.map(UI.educationCard),
    learning: () => data.learning.map(UI.learningCard),
    skills: () => data.skill.map(UI.skillCard),
    guides: () => data.guide.map(UI.guideArticle),
    slides: () => { const rows = [...data.project.filter((p) => p.pinned), ...data.project.filter((p) => p.featured && !p.pinned)].slice(0, 8); return rows.map((p, i) => UI.slide(p, i, rows.length)); }
};
const counts = { project: data.project.length, certification: data.certification.length };

const person = {
    '@type': 'Person', '@id': `${SITE}/#antony`, name: 'Antony Arunga', url: `${SITE}/`, image: `${SITE}/assets/images/opt/profile.webp`,
    jobTitle: ['Full-Stack Software Engineer', 'AI Software Engineer'], email: `mailto:${config.EMAIL}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Nairobi', addressCountry: 'KE' },
    sameAs: Object.values(config.SOCIAL), knowsAbout: data.skill.map((s) => s.title),
    founder: undefined, worksFor: { '@type': 'Organization', name: 'ArungaStudio', url: config.ARUNGASTUDIO.HOME }
};
function structured(page) {
    const graph = [{ '@type': page === 'about' ? 'ProfilePage' : page === 'contact' ? 'ContactPage' : 'WebPage', url: SITE + PAGES[page], name: seoFor(page).pageTitle, about: { '@id': person['@id'] } }, person];
    if (page === 'index') graph.push({ '@type': 'WebSite', url: `${SITE}/`, name: 'Antony Arunga', author: { '@id': person['@id'] } });
    if (page === 'projects') graph.push({ '@type': 'ItemList', itemListElement: data.project.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.title, url: `${SITE}/projects/${p.slug}` })) });
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}
const seoFor = (page) => data.seo.find((s) => s.slug === page);

// Only this site's own scripts may run. Inline styles are allowed because pages use style attributes.
const POLICY = [
    "default-src 'self'", "script-src 'self'", "style-src 'self' 'unsafe-inline'", "img-src 'self' https: data:", "font-src 'self'",
    `connect-src 'self' ${new URL(config.API_BASE_URL).origin} http://localhost:5000 http://127.0.0.1:5000`,
    'frame-src https://www.youtube.com https://www.youtube-nocookie.com https://player.vimeo.com', "object-src 'none'", "base-uri 'self'", "form-action 'self'"
].join('; ');

/** `root` pages live at a deeper address, so they resolve every link from the site root. */
function headTags({ title, description, path, image = '/assets/images/opt/og.jpg', size = [1200, 630], type = 'website', canonical = true, root = false, graph }) {
    const e = UI.esc;
    return `    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta http-equiv="Content-Security-Policy" content="${POLICY}">${root ? '\n    <base href="/">' : ''}
    <title>${e(title)}</title>
    <meta name="description" content="${e(description)}">
    <meta name="author" content="Antony Arunga">
    <meta name="theme-color" content="#060c1d">${canonical ? `\n    <link rel="canonical" href="${SITE}${path}">` : ''}
    <meta property="og:type" content="${type}">
    <meta property="og:site_name" content="Antony Arunga">
    <meta property="og:title" content="${e(title)}">
    <meta property="og:description" content="${e(description)}">
    <meta property="og:url" content="${SITE}${path}">
    <meta property="og:image" content="${SITE}${image}">
    <meta property="og:image:width" content="${size[0]}">
    <meta property="og:image:height" content="${size[1]}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${e(title)}">
    <meta name="twitter:description" content="${e(description)}">
    <meta name="twitter:image" content="${SITE}${image}">
    <link rel="icon" href="assets/images/brand/antony-arunga-icon.svg" type="image/svg+xml">
    <link rel="icon" href="assets/images/brand/antony-arunga-icon-96.png" type="image/png" sizes="96x96">
    <link rel="apple-touch-icon" href="assets/images/brand/antony-arunga-icon-192.png">
    <link rel="preload" href="assets/fonts/manrope-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
    <script src="js/theme.js"></script>
    <link rel="stylesheet" href="css/tailwind.css">
    <link rel="stylesheet" href="css/site.css">
    <link rel="stylesheet" href="css/chatbot.css">
    <link rel="stylesheet" href="assets/vendor/fontawesome/css/all.min.css">
    <script type="application/ld+json">${graph}</script>`;
}
function head(page) {
    const { pageTitle, description } = seoFor(page);
    // A walkthrough's address depends on its slug, so the page sets its own canonical link.
    const walkthrough = page === 'walkthrough';
    return headTags({ title: pageTitle, description, path: PAGES[page], type: page === 'about' ? 'profile' : 'website', canonical: !walkthrough, root: walkthrough, graph: structured(page) });
}

const MENU = [
    ['index', 'Home'],
    ['about', 'About', [['about.html#experience', 'Experience'], ['about.html#education', 'Education & learning'], ['about.html#skills', 'Skills'], ['certifications', 'Certifications']]],
    ['projects', 'Projects', [['projects', 'All projects'], ['walkthroughs', 'Walkthroughs'], ['guides', 'User guides']]],
    ['support', 'Expertise', [['support', 'Software support & systems'], ['communications', 'Communications & strategy']]],
    ['contact', 'Contact']
];
function header(page) {
    const link = (target, label) => (target.includes('.') ? `<a href="${target}">${UI.esc(label)}</a>` : `<a href="${target}.html"${target === page ? ' aria-current="page"' : ''}>${UI.esc(label)}</a>`);
    const items = MENU.map(([target, label, sub]) => (sub
        ? `            <li><div class="top">${link(target, label)}<button type="button" aria-expanded="false" aria-controls="menu-${target}" aria-label="${UI.esc(label)} menu"><i class="fas fa-chevron-down" aria-hidden="true"></i></button></div>
                <ul class="sub-menu" id="menu-${target}">${sub.map(([t, l]) => `<li>${link(t, l)}</li>`).join('')}</ul></li>`
        : `            <li>${link(target, label)}</li>`)).join('\n');
    return `    <a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header">
        <nav class="wrap site-nav" aria-label="Main">
            <a class="brand" href="index.html"><img src="assets/images/brand/antony-arunga-icon.svg" alt="" width="38" height="38">Antony Arunga</a>
            <ul class="site-menu" id="site-menu">
${items}
            </ul>
            <button type="button" class="icon-btn" id="theme-toggle" aria-label="Change theme"><i class="fas fa-sun" id="theme-icon" aria-hidden="true"></i></button>
            <button type="button" class="icon-btn" id="nav-toggle" aria-expanded="false" aria-controls="site-menu" aria-label="Open menu"><i class="fas fa-bars" aria-hidden="true"></i></button>
        </nav>
    </header>`;
}

function footer() {
    const s = config.ARUNGASTUDIO;
    const out = (url, label) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${label}<span class="visually-hidden"> (opens in a new tab)</span></a></li>`;
    const social = [[config.SOCIAL.GITHUB, 'GitHub', 'fa-github'], [config.SOCIAL.LINKEDIN, 'LinkedIn', 'fa-linkedin-in'], [config.SOCIAL.TWITTER, 'X (Twitter)', 'fa-twitter']];
    return `    <footer class="site-footer">
        <div class="wrap footer-grid">
            <div><h2>Antony Arunga</h2><p class="small">Full-Stack Software Engineer | AI Software Engineer. Nairobi, Kenya, and remote.</p>
                <div class="social">${social.map(([url, label, icon]) => `<a class="icon-btn" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${label} (opens in a new tab)"><i class="fab ${icon}" aria-hidden="true"></i></a>`).join('')}</div></div>
            <div><h2>Portfolio</h2><ul><li><a href="projects.html">Projects</a></li><li><a href="walkthroughs.html">Walkthroughs</a></li><li><a href="guides.html">User guides</a></li><li><a href="certifications.html">Certifications</a></li></ul></div>
            <div><h2>About</h2><ul><li><a href="about.html">Experience</a></li><li><a href="support.html">Support &amp; systems</a></li><li><a href="communications.html">Communications</a></li><li><a href="contact.html">Contact</a></li></ul></div>
            <div><h2>ArungaStudio</h2><ul>${out(s.HOME, 'Website')}${out(s.PRODUCTS, 'Products')}${out(s.YOUTUBE, 'YouTube')}${out(s.COMMUNITY, 'Community access')}</ul></div>
        </div>
        <div class="wrap footer-end"><p>&copy; 2027 Antony Arunga. All rights reserved.</p></div>
    </footer>`;
}

const SCRIPTS = ['config', 'experience-data', 'projects-data', 'catalog-data', 'ui', 'content-store', 'main', 'portfolio', 'ynot-engine', 'chatbot'];
const scripts = (extra) => [...SCRIPTS, ...extra].map((s) => `    <script src="js/${s}.js" defer></script>`).join('\n');
const EXTRA = { communications: ['communications-data', 'communications'], walkthroughs: ['walkthroughs-data', 'walkthroughs'], walkthrough: ['walkthroughs-data', 'walkthroughs'] };

const check = process.argv.includes('--check');
let stale = 0;
function put(file, text) {
    const path = join(front, file);
    let old = '';
    try { old = readFileSync(path, 'utf8').replace(/\r\n/g, '\n'); } catch { /* new file */ }
    if (old === text) return;
    stale += 1;
    if (check) console.error(`Out of date: frontend/${file}`); else { writeFileSync(path, text); console.log(`Updated ${file}`); }
}

for (const page of Object.keys(PAGES)) {
    let html = readFileSync(join(front, `${page}.html`), 'utf8').replace(/\r\n/g, '\n');
    const fill = (name, text) => {
        const pattern = new RegExp(`(<!-- ${name} -->)[\\s\\S]*?(<!-- /${name} -->)`);
        if (!pattern.test(html)) throw new Error(`${page}.html has no "${name}" markers`);
        html = html.replace(pattern, (_, a, b) => `${a}\n${text}\n${b}`);
    };
    fill('head', head(page));
    fill('header', header(page));
    fill('footer', footer());
    fill('scripts', scripts(EXTRA[page] || []));
    for (const [, name] of html.matchAll(/<!-- list:([\w-]+) -->/g)) fill(`list:${name}`, LISTS[name]().join('\n'));
    html = html.replace(/(data-status="(\w+)"[^>]*>)[^<]*/g, (_, open, list) => `${open}${list === 'projects' ? counts.project : counts.certification} shown`);
    html = html.replace(/(data-count="(\w+)">)[^<]*/g, (_, open, kind) => open + counts[kind]);
    put(`${page}.html`, html);
}

// One page per project, made entirely from its record. They sit one folder down, so links
// resolve from the site root and the skip link names the page it is on.
const folder = join(front, 'projects');
mkdirSync(folder, { recursive: true });
for (const p of data.project) {
    const path = `/projects/${p.slug}`;
    const title = `${p.title} | Project by Antony Arunga`;
    const code = UI.publicLinks(p).find((l) => /github\.com/.test(l.url));
    const graph = JSON.stringify({ '@context': 'https://schema.org', '@graph': [
        { '@type': code ? 'SoftwareSourceCode' : 'CreativeWork', name: p.title, url: SITE + path, description: p.summary, image: `${SITE}/${p.image}`, creator: { '@id': person['@id'] }, keywords: p.technologies.join(', '), codeRepository: code && code.url },
        { '@type': 'BreadcrumbList', itemListElement: [['Projects', `${SITE}/projects`], [p.title, SITE + path]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) }, person
    ] }).replace(/</g, '\\u003c');
    put(`projects/${p.slug}.html`, `<!DOCTYPE html>
<html lang="en">
<head>
${headTags({ title, description: p.summary, path, image: `/${p.image}`, size: [1600, 1000], type: 'article', root: true, graph })}
</head>
<body data-page="project">
${header('').replace('href="#main"', `href="${path}#main"`)}
    <main id="main" tabindex="-1" data-project="${p.slug}">${UI.projectDetail(p, data.project)}</main>
${footer()}
${scripts([])}
</body>
</html>
`);
}
for (const file of readdirSync(folder)) {
    if (data.project.some((p) => `${p.slug}.html` === file)) continue;
    stale += 1;
    if (check) console.error(`No project for frontend/projects/${file}`); else { rmSync(join(folder, file)); console.log(`Removed projects/${file}`); }
}
const cell = (text) => String(text).replace(/\|/g, '/');
const SOURCE = { private: 'Private Repository', none: 'Not published' };
put('../docs/PROJECT_CATALOGUE.md', `# Project catalogue

Written by \`scripts/build_site.mjs\` from [\`projects-data.js\`](../frontend/js/projects-data.js). Facts last checked on ${data.project[0].checked}.

| Project | Category | Status | Source | Public address |
| --- | --- | --- | --- | --- |
${data.project.map((p) => {
    const links = UI.publicLinks(p);
    const code = links.find((l) => /github\.com/.test(l.url));
    const other = links.filter((l) => l !== code).map((l) => `[${l.label}](${l.url})`).join(', ');
    return `| [${cell(p.title)}](${SITE}/projects/${p.slug}) | ${cell(p.category)} | ${cell(p.status)} | ${code ? `[Public](${code.url})` : SOURCE[p.visibility]} | ${other || 'None'} |`;
}).join('\n')}
`);
const urls = [...Object.entries(PAGES).filter(([p]) => p !== 'walkthrough').map(([, path]) => path), ...data.project.map((p) => `/projects/${p.slug}`), ...window.PORTFOLIO_WALKTHROUGHS.map((w) => `/walkthroughs/${w.slug}`)];
put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
if (check && stale) process.exit(1);
if (!stale) console.log('Every page is up to date.');
