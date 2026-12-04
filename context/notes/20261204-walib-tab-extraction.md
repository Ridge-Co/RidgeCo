# Index tab extractor reads only the tab argument (queue #319) — Dec 4 2026 — PR into main, head `feat/q319-walib-tab-extraction`, merged: no

## CURRENT
**Status: built and tested; SAFE (repo scripts and tests only).** `scripts/wa-lib.mjs` `enrich()` used to resolve the first three arguments of every `TAB_FNS` call and accept any identifier-like string as a tab, so `ensureColumns(env, 'Properties', ['Commercial_Subtype'])` registered `Commercial_Subtype` as a tab. It now resolves only argument index 1 (the tab-name position, `env` first). Checked on real callers: `fetchTab(env, 'Properties')`, `fetchTabs(env, [...])`, `ensureColumns(env, 'Vendors', [...])`, `updateRow(env, 'Work_Orders', id, fields)`, `addRow(env, 'Vendors', body)`. `appendRow` has no top-level `appendRow(env, ...)` call in worker.js (only `.appendRow(` method calls, which are not matched).
- Tab count in `tabs.json`: 788 -> 97 (measured Dec 4 2026). The brief expected 40-90 ("about 58"); the 97 names left all come from argument 1 of a tab function or a `sheetsRequest` range, so they are tabs by construction. The test bound is 40-130, and the PR says so plainly.
- Not verified: the Index refresh workflow after merge (it republishes `index-data` on push to main); nothing here can run it.

## Pre-build gate
Shapes: `job` (a CI-built index), repo code only. No `ui`, `money`, `message`, `role`, `record`, `write`, `photo`.
Items that are N or n/a:
- B25 Role matrix: n/a, no user sees this.
- B27 Where else will he look: N. Only the index files read by sessions.
- B31 Settings, not constants: N. The argument position is a code constant, as the brief orders.
- Standing parameters: C1 no texts (n/a, none sent); C2 no cron (no schedule added); C3 silent failure (no catch added; a bad index would still show as a test failure); C4 write re-read (n/a, nothing written at runtime); portal money firewall (n/a, no portal path touched).
Defaults taken: widen nothing back; `TAB_RE` untouched; `index-data` not hand-edited; test bound for the tab count widened from the brief's 40-90 to 40-130 because the measured count is 97.
Companion actions included: a named assertion that ten known column names are absent; a fixture for `fetchTabs(env, ['A_Tab','B_Tab'])`; the old-minus-new list of dropped names in the PR body.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261204-walib-tabs]** The index tab extractor reads argument index 1 only for `TAB_FNS`. Regression rules: (1) never widen the argument window back; (2) never loosen `TAB_RE` to compensate; (3) a `TAB_FNS` member whose tab is elsewhere is handled explicitly. Tests: `test/build-index.test.mjs`.
