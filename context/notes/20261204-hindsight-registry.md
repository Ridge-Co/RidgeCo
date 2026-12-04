# Hindsight unit registry: 661 routes mapped to review units (queue #321) — Dec 4 2026 — PR into main, head `feat/q321-hindsight-registry`, merged: no

## CURRENT
**Status: built and tested; SAFE (repo script, test, two data files).** `scripts/build-hindsight-units.mjs --routes <routes.json> --code <index dir> --out context/hindsight/registry.json` maps every distinct route string to exactly one unit; `context/hindsight/risk-overrides.json` holds hand-set risk tiers. Generated Dec 4 2026 from main tip fad67c3: **661 distinct route strings (683 rows) -> 43 units** (41 ordinary, 1 shared-core, 1 misc-internal, 51 routes). No ordinary unit is over the 180,000-byte ceiling (largest `qb-send-invoice` at 173,143), so none is marked oversize.
- Order is risk tier first, then misc-internal, then shared-core and dispatchers, then grouping by route path (never by Sheet tab). Ids are stable: merged units hash their members, but a regeneration keeps the OLD id when at least half the routes still match one old unit, records `membership_changed_at`, and moves vanished units to `retired_units` instead of dropping their history.
- Review state (`last_reviewed`, `review_count`, `lenses_run`, `per_lens_result`, `open_findings`, `bytes_last_read`) and `runs[]` are merged by unit id on regeneration and tested.
- Dispatchers (excluded from every unit's `slice_bytes`): addRow, callWithFailureAlert, contactCardExtractFromBody, fiRoute, getSheet, pushRoute, updateRow. `fi-*` units therefore show `slice_bytes: 0`; their code is the dispatcher in shared-core.
- `shipped` dates come from `ages.json` built by queue #320's script on the same history (not yet on `index-data`); 24 of 41 units are `at-or-before`.
- **Honest grouping quality:** 36 of 41 ordinary units are MERGED alphabetical neighbours (the brief's rule for small segments), so names like `admin + ar + ar-report + backcharge + backcharges` are mechanical bundles, not features a person would name. Clean single-feature units: owner, vendor, str, receipt-recon, scope, workorder. `wo-deposit-approve` and `wo-split` are sub-splits of the 45-route `/wo` segment and mix several features. A feature-aware regrouping (by the page that calls the route) is the obvious Phase 2; this build keeps the brief's path-only rule.
- Not verified: units other than the six hand-checked listed in the PR; the shared-core count under same-named-function conflation; the review that will consume this.

## Pre-build gate
Shapes: `job`, repo data file. No `ui`, `money`, `message`, `role`, `record`, `photo`.
N / n-a items: B25 Role matrix n/a; B27 Where else will he look N (file only); B31 Settings, not constants N (risk patterns live in one table at the top of the script plus the override file, which is the editable part).
Standing parameters: C1 n/a; C2 no cron (nothing scheduled); C3 silent failure (every unassigned or double-assigned route, unknown handler, corrupt existing registry or ceiling breach exits non-zero and names itself); C4 write re-read n/a (generated file, validated by a test); portal money firewall n/a (no portal path; the registry holds route strings already public in this repo).
Defaults taken: registry in this repo (not the private data repo) as the brief says; ceiling 180,000 bytes; 15-25 routes per unit; shared threshold 3 closures; dispatcher = serves more than one first segment, more than 25 routes, or is one of the five known generic helpers; closures follow calls within the same file only.
Companion actions included: override file with seeded corrections (`/wo/set-qbo-info`, `/backcharge/`, `/ar/`, `/estimate/`, `/insp-book/`, `/str/c/` and others found by scanning the money and internal lists); staleness note inside the registry; summary printed on every run.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261204-hindsight-registry]** `context/hindsight/registry.json`: route -> unit map for the Hindsight Review. Regression rules: (1) the partition is total and by string, a run that loses or duplicates a route exits non-zero; (2) risk tier is computed before misc-internal; (3) never group by Sheet tab; (4) unit ids never change for an existing unit, review state is merged never clobbered; (5) regenerate rather than hand-edit, fix a wrong tier in `risk-overrides.json`. Tests: `test/build-hindsight-units.test.mjs`.
