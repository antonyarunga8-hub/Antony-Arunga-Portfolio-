// Writes backend/seed/content.json from the frontend data files, so the CMS starts with
// exactly what the static site shows. `--check` fails if the file is out of date.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const window = {};
const context = vm.createContext({ window, document: {}, console });
for (const file of ['experience-data.js', 'projects-data.js', 'catalog-data.js']) {
    vm.runInContext(readFileSync(join(root, 'frontend/js', file), 'utf8'), context);
}
const records = window.PORTFOLIO_EXPERIENCE_DATA;
const all = {
    ...window.PORTFOLIO_CATALOG,
    experience: [...(records.PROFESSIONAL_EXPERIENCE || records.experience)].sort((a, b) => a.displayOrder - b.displayOrder)
        .map(({ id, ...row }) => ({ slug: id, title: `${row.role}, ${row.organization}`, ...row })),
    education: (records.EDUCATION_RECORDS || records.education).map(({ id, ...row }) => ({ slug: id, title: row.institution, ...row }))
};
const seed = Object.fromEntries(Object.entries(all).map(([kind, rows]) => [kind,
    rows.map(({ slug, title, featured = false, pinned = false, ...data }) => ({ slug, title, featured, pinned, data }))]));
const target = join(root, 'backend/seed/content.json');
const text = JSON.stringify(seed, null, 1) + '\n';
if (process.argv.includes('--check')) {
    if (!existsSync(target) || readFileSync(target, 'utf8').replace(/\r\n/g, '\n') !== text) {
        console.error('backend/seed/content.json is out of date. Run: node scripts/build_seed.mjs');
        process.exit(1);
    }
    console.log('Seed is up to date.');
} else {
    writeFileSync(target, text);
    console.log(Object.entries(seed).map(([k, v]) => `${k} ${v.length}`).join(', '));
}
