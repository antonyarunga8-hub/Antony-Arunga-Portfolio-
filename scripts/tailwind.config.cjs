// Compiles the utility classes used by the communications, support and admin pages.
//   npx tailwindcss@3.4.17 -c scripts/tailwind.config.cjs -i frontend/css/tailwind.src.css -o frontend/css/tailwind.css --minify
// The neutral and accent scales read CSS variables from site.css, so utility classes
// follow the light and dark themes with everything else.
const path = require('node:path');
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;
const neutral = Object.fromEntries([50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map((n) => [n, v(`n${n}`)]));
const accent = (name, solid) => ({ 50: v(`${name}-t`), 100: v(`${name}-t`), 200: v(`${name}-t`), 300: v(`${name}-t`), 400: v(`${name}-t`), ...solid });
const blue = accent('blue', { 500: '#2f6bff', 600: '#1f57f0', 700: '#1846cc', 800: '#1539a3', 900: '#122c78', 950: '#0c1d4f' });
const green = accent('green', { 500: '#10b981', 600: '#047857', 700: '#065f46', 800: '#064e3b', 900: '#063c2f', 950: '#052e25' });
const amber = accent('amber', { 500: '#f59e0b', 600: '#b45309', 700: '#92400e', 800: '#78350f', 900: '#5c2a0c', 950: '#451a03' });
const red = accent('red', { 500: '#ef4444', 600: '#dc2626', 700: '#b91c1c', 800: '#991b1b', 900: '#7f1d1d', 950: '#450a0a' });
module.exports = {
    content: ['*.html', 'js/*.js'].map((g) => path.join(__dirname, '../frontend', g).replace(/\\/g, '/')),
    // admin.html builds these names at run time.
    safelist: ['emerald', 'blue', 'purple', 'red'].flatMap((c) => [`border-${c}-500/60`, `bg-${c}-500/20`, `text-${c}-400`]),
    theme: {
        container: { center: true },
        extend: {
            fontFamily: { sans: ['Manrope', 'system-ui', 'sans-serif'] },
            colors: {
                gray: neutral, slate: neutral, zinc: neutral, blue, indigo: blue, purple: blue, violet: blue,
                sky: blue, cyan: blue, pink: blue, green, emerald: green, teal: green, amber, yellow: amber, orange: amber, red, rose: red
            }
        }
    }
};
