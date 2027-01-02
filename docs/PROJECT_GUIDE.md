# Project guide

How to add and maintain projects on this site. Every project fact lives in one file,
[`frontend/js/projects-data.js`](../frontend/js/projects-data.js). Cards, project pages, the
slideshow, Ynot, the sitemap, the [catalogue](PROJECT_CATALOGUE.md) and the CMS seed are made from it.

## After any change

```bash
node scripts/build_seed.mjs     # CMS starting content
node scripts/build_site.mjs     # pages, sitemap and catalogue
node scripts/check_site.mjs     # links, images, privacy and Ynot answers
```

Commit the generated files with the change. Netlify publishes `frontend/` as it is, without a build step.

For a quick text change you can use `/admin/console` instead. Records edited there are kept on
later deploys, and project pages update in the visitor's browser. A new project added only in the
console has a card but no page of its own until it is also in the registry.

## Add a project

Copy a similar `project({ … })` block and change it.

| Field | What to write |
| --- | --- |
| `slug` | Lowercase with hyphens. It becomes `/projects/<slug>`, so do not change it later |
| `title`, `tagline`, `summary` | Plain words. The summary also becomes the page description |
| `brand` | Start of the logo file names, see below |
| `category`, `filters` | One label, and one or more keys from `CATEGORIES` |
| `status` | See below |
| `visibility` | `public`, `private` or `none` |
| `problem`, `solution`, `capabilities` | Only what exists. Planned work goes in `limitations` |
| `technologies`, `architecture`, `platforms`, `security` | Public facts only |
| `verification`, `limitations` | How you know, and what is missing |
| `shots` | `[file name, caption]` for each gallery picture |
| `links` | `code('Repository-name')`, and addresses you have opened yourself |
| `featured`, `pinned` | Featured projects join the slideshow. Pinned ones lead and get wide cards; keep four |
| `walkthrough`, `guide` | Slug of a walkthrough or user guide, if there is one |

Update `CHECKED` when you have checked the facts again.

## Status

Say what a visitor would find today.

| Status | Meaning |
| --- | --- |
| Live, In daily use, Delivered | Real people can use it, or already do |
| Public demo | Anyone can try a limited version |
| Tested, not deployed | Built, with passing tests, and not online |
| In development, Early development | Useful parts work, others are missing |
| Early prototype, Website prototype | Shows an idea |
| Design walkthrough | Described only |

If an address shows an old version, say so in the status and name its button "Earlier version".

## Private projects

Set `visibility: 'private'`. The site then shows **Private Repository** and its explanation, and never a code button.

Never put these in this public repository: a private repository's address, source code, credentials,
client data, internal pictures, security design or unreleased plans. Three checks help, but they do
not replace reading what you write:

- `check_site.mjs` fails if any file names a repository that is not in `PUBLIC_REPOS`.
- The CMS refuses a repository address on a private project.
- The API removes unknown repository addresses from the old `projects` table.

Add a name to `PUBLIC_REPOS` only after opening the repository while signed out. A 404 while signed
out means "not public". It does not mean the project is missing.

Public pictures of a private project need the owner's approval, with names, prices and sales blurred.
Without one, leave `shots` empty and the project gets a cover made from its logo.

## Logos

Files are in [`frontend/assets/images/brand/`](../frontend/assets/images/brand/).

| File | Use |
| --- | --- |
| `<brand>-icon.svg` | Square symbol for cards, lists and page headings |
| `<brand>-logo.svg` | Full logo on light backgrounds |
| `<brand>-logo-dark.svg` | Full logo on dark backgrounds |
| `<brand>-icon-512.png`, `<brand>-logo-1000.png` | Transparent PNG copies of the logos drawn here |

Use the project's official logo, unchanged. Pass `icon`, `logo` or `logoDark` when a file has another
name, or an empty string when a version does not exist. Outline the text in SVG files, because pages
do not load other fonts.

Official logos come from each project: AI4SMEs, ApseShopping, Arunga Dev Studio, ArungaStudio, Dwell East,
GrowAI, HomeLink, Kolman Grains, Lemonde Cafe, Mobile Learning App, Same Set, Search-it, SecurePay,
Swipe Next Door, The Wealth Concierge, Wild Safari Tours, Ynot OS and Ynot Trade AI. The Kolman Grains,
Mobile Learning App and Wealth Concierge symbols sit on a white tile so that they stay visible in both themes.

Seven had no usable logo, so one was drawn for this portfolio: **Antony Arunga, Arunga Bar, Cheers Hotel,
Community Forum, Global Education, StudoCorp and Ubbaga Foundation**. Their records say
`logoSource: 'portfolio'` and the page says so too. If an owner supplies an official logo, replace the
files and remove that line.

## Screenshots and covers

1. Use real screenshots of the product. Blur personal data, and say in the caption when records are examples.
2. Add the project to [`scripts/build_media.mjs`](../scripts/build_media.mjs): source, file names and cover.
3. Run it. It needs `sharp` and `playwright-core` from any `node_modules` folder:

   ```bash
   MEDIA_MODULES=/path/to/node_modules node scripts/build_media.mjs /path/to/public-clones my-project
   ```

It writes JPEG files of at most 1440 pixels, smaller copies, a 1600 × 1000 cover and the
[asset index](ASSET_INDEX.md). Name files after what they show, such as `booking-request-desktop.jpg`.

Do not use stock pictures, generated screens, or figures that look like results. If a page shows numbers
nobody can confirm, choose another picture or use a logo cover.

## Links

Open every address while signed out before adding it. Use "Visit …" for a working product, "Demo" for a
limited one and "Earlier version" for an old one. Add an API documentation button only if that page is public.

## Rights

The code of this site is under the [MIT License](../LICENSE). Logos, names and screenshots belong to
their owners and are not covered by it. Check the licence of any picture inside a screenshot before publishing it.
