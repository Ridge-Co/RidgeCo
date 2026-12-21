# Queue #396: public inspection report header is a named allow-list — 2026-12-20 — PR into main (number on the PR), head `feat/queue-396-fi-report-allowlist` (cut from main tip 891c14f), merged: no
## CURRENT
`GET /fi/report?r=<token>` (the public inspection report answer) now builds its `inspection` header from a new `fiReportHeaderOut(o)` that lists only: `address, type, status, client_name, inspector, date, issue_count, photo_count, published_at, owner_name`. `client_email`, `report_token`, `brand_id`, `property_id`, `id`, `rev`, `published_rev` and `updated_at` are no longer in the public answer, and a future FI_Inspections column is not public until someone lists it. The admin list and single read still use `fiInspHeaderOut` (full header, includes `client_email`); a test asserts that so nobody "fixes" the wrong function later.
Verified: new `test/fi-report-public-keys.test.mjs` (exact key set of header and top level, planted partner email appears nowhere in the answer, admin reads keep the email, doc tripwire); mutation check (put the old header back) makes it fail; full suite on the branch head. `inspection-report.html` and `inspection-photos.html` read only `client_name, inspector, date, owner_name` (grep, no markup change, so no ui-check).
NOT verified: a staging smoke test against a TEST- published report (see the PR body for whether it was run). The doc part of the answer still uses its delete-list, not an allow-list (Phase 1 of 1 by the brief; follow-up only if Brett wants it).
Branch policy checklist: PR base `main`; head cut from main tip 891c14f; no staging-only twin opened; no temp or nudge commits; BUILD_VERSION not edited.
## Pre-build gate
Shapes: `endpoint` (public read), `ui` (two public pages read the answer, no markup change). Nobody was available to ask (scheduled run), so every item took its default.
Items that are N (known gaps):
- Doc allow-list: N. The report `doc` keeps its delete-list (`fiScrubDocForReport` plus the deletes in `fiReport`); Phase 1 fixes the header only and adds a doc tripwire test. Brief Question 3 default.
- Staging smoke with a TEST- inspection: see PR body (tool path may not be available to a nightly run).
Defaults taken (brief questions): keep `client_name` (page prints it), keep `inspector`, doc not converted to an allow-list.
Standing parameters: C2 no cron (none added); C3 silent-failure check line in the PR (no catch added, error paths unchanged); C17 ensureColumns/ensureTab untouched (no schema change); no money, no QuickBooks, no send, no auth change; no cost or profit on any portal.
Companion actions included: leak test lists exact keys; admin header unchanged and asserted; preview (admin) path returns the same header.
## Late requests
None yet.
## FEATURE_LOG
**[FL-20261220-q396-fi-report-allowlist]** The public `/fi/report` answer's `inspection` header comes from `fiReportHeaderOut` (named allow-list). Regression rules: (1) never build the public header from `fiInspHeaderOut`; (2) a new field on the public report is added to `fiReportHeaderOut` and to `test/fi-report-public-keys.test.mjs` on purpose; (3) the admin reads keep the full header. Test: `test/fi-report-public-keys.test.mjs`.
