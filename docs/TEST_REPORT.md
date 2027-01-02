# Test report, 2 January 2027

Run on a local copy that follows the Netlify routes, in Chromium, before publishing. Only Chromium was used.

| Area | What was checked | Result |
| --- | --- | --- |
| Backend | `python -m pytest` | 79 passed |
| Site check | Links, images, private addresses, content policy and 18 Ynot questions on 38 pages | Passed |
| Pages | 36 pages in four set-ups: 1280 px dark and light, 390 px dark, 320 px light | 144 passed |
| Each page | No script errors, missing files, broken or stretched images, or sideways scrolling; one main heading | Passed |
| Accessibility | axe rules for WCAG 2.2 A and AA plus best practice, on all 144 | No violations |
| Gallery | Opens at the chosen picture; arrows, thumbnails, full screen, Escape, and focus returns | Passed |
| Collection | 13 category filters, search, empty result, old `/projects#name` links | Passed |
| Navigation | Direct address, refresh, next project, mobile menu, three of the six short addresses, 404 | Passed |
| Privacy | Five private projects show no repository link; the CMS refuses one | Passed |
| CMS | The page is unchanged when the API answers; a console edit reaches a new visitor | Passed |
| Layout shift | Four main pages, desktop and mobile | 0.000 |
| Outside links | Project links opened while signed out | All 200. LinkedIn blocks automated checks |

Automatic accessibility checks do not replace a test with a screen reader, which has not been done.

## Fixed during testing

- Filter buttons appeared late and moved the Projects page (layout shift 0.348).
- Full screen did not work, because browsers do not allow it on a dialog.
- Searching for "rust" also found "trust".
- The home and about pages scrolled sideways at 320 px.
- Three pages skipped a heading level, and the floating buttons were outside any landmark.
