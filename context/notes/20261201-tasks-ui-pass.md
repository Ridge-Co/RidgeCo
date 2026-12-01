# Tasks app UI pass — Dec 1 2026 — PR into main, head `feat/tasks-ui-pass-dec1`, merged: no
## CURRENT
Brett's Dec 1 asks on the Tasks page, all built and tested locally (store tests 116/116, theme/colour tests 19/19, tasks-inline ok, ui-check pass, Playwright run at 390px with a mocked Worker). Not yet seen on his S23 and not run against the live Worker (the Durable Object change deploys only on merge).
- Tags are editable without deleting: Settings > tap a tag to rename, recolour or Remove (Remove hides it, with Undo); tap a facet to rename it; a task's "..." menu and a note/project "Tags" button toggle tags on and off.
- Waiting on someone is orange (#f97316). New red status Blocked (#dc2626), placed before Done. A store seeded before today gets both once (flag `mig_status_colours_1`); a Waiting colour Brett already changed is kept.
- Colours are editable when creating or editing any status or tag (swatches plus any colour). Tags have a new `color` column (ALTER on first start). Only `#rrggbb` is stored.
- Phone: the red "N problems" badge (failure-reporter.js, fixed bottom-right) sat on the Settings tab. It is lifted above the menu on screens under 900px.
- The "..." task menu is a bottom sheet with separate bordered sections instead of a numbered text prompt; the bottom menu and desktop rail items are bordered buttons with icons.
- Stronger lines: a rule above every section heading, darker row/card/chip borders and empty battery segments.
- Dark mode: automatic 7pm to 6am Eastern (`tasks-theme.js`, loaded in the head so it never flashes). Settings > Appearance can force Auto / Light / Dark. Printing is always light.
Not done / open: dark hours are my default (6am end); no restore list for removed tags (Undo toast only); staging twin PR not opened by this note.
## Pre-build gate
Shapes: ui, record. No money, no customer text, no auth change. No new secret, no cron, free tier. Failures: a store ALTER error other than "duplicate column" throws (surfaces as a 500, never swallowed). Task content never appears in the repo (tests use invented data). B1 edit inline Y, B3 move Y, B5 undo on tag removal Y, B33 390px / 44px taps Y.
## FEATURE_LOG
**[FL-20261201-tasks-ui-pass]** tasks-store.js is inlined into worker.js (scripts/inline-tasks-store.mjs); edit the store file, then re-inline. `tags.color` and status colours accept only `#rrggbb` (server coerce + client `safeColor`). `migrateStatusColours` runs once per store. Dark mode is `html.dark` driven by `tasks-theme.js`; every colour in tasks.css is a variable. The failure badge is lifted by a `#hub-fail-badge` rule in tasks.css (under 900px); do not remove it. Service worker cache bumped to `tasks-shell-v2` and now includes tasks-theme.js. Tests: test/tasks-store.test.mjs (migration, colour, rename), test/tasks-theme.test.mjs.
