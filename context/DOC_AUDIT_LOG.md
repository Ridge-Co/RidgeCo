# Documentation Audit Log

Append-only run history for `scripts/doc_audit.py`, run nightly by
`.github/workflows/doc-audit.yml`. Exists so a night the workflow silently doesn't
fire is itself visible — a gap in this file's own run sequence, not just an
invisible missed check. See the workflow file and script for the full mechanism
and its known limitations (it's a keyword-clustering heuristic against
FEATURE_LOG.md, not a certainty check — flagged commits need a real look, never
an auto-filed entry).


## Run: 2026-09-15 16:45 UTC
Since: 2026-09-15 (source: CURRENT.md header (first run — no audit history yet))
Checked commits: 17 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-09-16 17:26 UTC
Since: 2026-09-15 (source: this script's own last recorded run)
Checked commits: 32 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-09-17 17:25 UTC
Since: 2026-09-16 (source: this script's own last recorded run)
Checked commits: 232 (excluding merges/doc-audit itself)
**6 possible gap(s) — needs a human/Claude look, not auto-filed:**
- `1da1d33` (2026-09-17 13:52) OPTIMIZER_ROUND_LOG.md: note the v1.1 addendum in the governing header — best single-entry match: 40%
- `c9bf6db` (2026-09-17 00:54) Fix garbled merge in CURRENT.md from the previous patch (dangling duplicate sentence fragment) — best single-entry match: 44%
- `34a4220` (2026-09-17 00:41) Bump BUILD_VERSION for bulk-welcome template consistency fix — best single-entry match: 40%
- `7690c84` (2026-09-16 21:45) Bump BUILD_VERSION to 2026-09-16.4 (deploy marker for the held-WO owner-contact resolution) — best single-entry match: 43%
- `2f4f36a` (2026-09-16 18:45) docs: v1.5 -- document the add_repo cross-tier wall and the standing rule to avoid it — best single-entry match: 38%
- `08c5698` (2026-09-16 18:42) docs: sync CLAUDE.md's private-context load instructions with CREDENTIALS_MAP.md v1.4 (applies PR #5) — best single-entry match: 44%

## Run: 2026-09-18 16:54 UTC
Since: 2026-09-17 (source: this script's own last recorded run)
Checked commits: 93 (excluding merges/doc-audit itself)
**4 possible gap(s) — needs a human/Claude look, not auto-filed:**
- `7b027ba` (2026-09-17 18:18) WO Templates: add hidden tmpl-id + title/save-button ids for edit-mode reuse — best single-entry match: 25%
- `1da1d33` (2026-09-17 13:52) OPTIMIZER_ROUND_LOG.md: note the v1.1 addendum in the governing header — best single-entry match: 40%
- `c9bf6db` (2026-09-17 00:54) Fix garbled merge in CURRENT.md from the previous patch (dangling duplicate sentence fragment) — best single-entry match: 44%
- `34a4220` (2026-09-17 00:41) Bump BUILD_VERSION for bulk-welcome template consistency fix — best single-entry match: 40%

## Run: 2026-09-19 16:11 UTC
Since: 2026-09-18 (source: this script's own last recorded run)
Checked commits: 99 (excluding merges/doc-audit itself)
**4 possible gap(s) — needs a human/Claude look, not auto-filed:**
- `cfc98f0` (2026-09-19 16:05) One-time cleanup: de-identify the duplicate fixture set the ID-comparison bug created — best single-entry match: 38%
- `9d4fb7a` (2026-09-19 13:48) Add HUB_TEST_TOKEN helpers: isTestRecord, hubTestWriteAllowed, seedTestFixtures — best single-entry match: 20%
- `bcfe74f` (2026-09-19 13:46) Declare _viaHubTestToken (outer-scope flag for the new staging test-token gate) — best single-entry match: 43%
- `e87d218` (2026-09-18 20:25) Fix backlog id B-141 -> B-240 in OPS_QUEUE_STATUSES comment — best single-entry match: 33%

## Run: 2026-09-20 16:40 UTC
Since: 2026-09-19 (source: this script's own last recorded run)
Checked commits: 75 (excluding merges/doc-audit itself)
**7 possible gap(s) — needs a human/Claude look, not auto-filed:**
- `98bd310` (2026-09-19 19:00) Fix CHEAP tier: gemini-2.5-flash-lite retired, swap to gemini-3.5-flash-lite — best single-entry match: 38%
- `6e42d51` (2026-09-19 16:54) seedTestFixtures: verify+retry Unit 40 migration marker write — best single-entry match: 43%
- `33546bd` (2026-09-19 16:53) Add ensureMarker: self-verifying/self-healing marker writes for test fixtures — best single-entry match: 29%
- `3be8195` (2026-09-19 16:13) Replace hardcoded per-ID repair/cleanup hacks in seedTestFixtures with a generic dedupeTestFixtures() helper that de-duplicates any TEST- marker set by keeping the lowest ID, so debugging-induced duplicates (Owners 11/12/13 etc) self-heal on every call instead of needing one-off patches — best single-entry match: 39%
- `cfc98f0` (2026-09-19 16:05) One-time cleanup: de-identify the duplicate fixture set the ID-comparison bug created — best single-entry match: 38%
- `9d4fb7a` (2026-09-19 13:48) Add HUB_TEST_TOKEN helpers: isTestRecord, hubTestWriteAllowed, seedTestFixtures — best single-entry match: 20%
- `bcfe74f` (2026-09-19 13:46) Declare _viaHubTestToken (outer-scope flag for the new staging test-token gate) — best single-entry match: 43%

## Run: 2026-09-21 18:26 UTC
Since: 2026-09-20 (source: this script's own last recorded run)
Checked commits: 65 (excluding merges/doc-audit itself)
**5 possible gap(s) — needs a human/Claude look, not auto-filed:**
- `b5631fd` (2026-09-21 01:20) Fix transcription slip: restore trailing newline at end of file — best single-entry match: 43%
- `7fe1c59` (2026-09-21 01:20) Fix transcription slip: bold-marker placement in the 828 S Charles St Verify line — best single-entry match: 43%
- `ba3b4e4` (2026-09-21 00:22) Merge main (PR #17) into PR #14 branch: restore WO_Audit message-audit columns, logWOAuditMany extended shape, and logMessageAudit wrapper — best single-entry match: 42%
- `e1ca3fe` (2026-09-20 22:56) Add collapsed-card badge slot for invoice-submitted confirmation — best single-entry match: 40%
- `a58f7d3` (2026-09-20 20:26) Stop swallowing exceptions in isTestRecord; surface via debug field — best single-entry match: 43%

## Run: 2026-09-22 17:29 UTC
Since: 2026-09-21 (source: this script's own last recorded run)
Checked commits: 60 (excluding merges/doc-audit itself)
**6 possible gap(s) — needs a human/Claude look, not auto-filed:**
- `60b0d57` (2026-09-21 16:51) Allow tenant-role tokens to call /tenant-session-refresh — best single-entry match: 40%
- `495e37e` (2026-09-21 16:51) Add GET /tenant-session-refresh route (session-flag staleness fix) — best single-entry match: 40%
- `7e47df9` (2026-09-21 16:05) Add openSendMessageModal/openWOMessageModal/confirmSendMessage JS for the new messaging feature — best single-entry match: 40%
- `b5631fd` (2026-09-21 01:20) Fix transcription slip: restore trailing newline at end of file — best single-entry match: 43%
- `7fe1c59` (2026-09-21 01:20) Fix transcription slip: bold-marker placement in the 828 S Charles St Verify line — best single-entry match: 43%
- `ba3b4e4` (2026-09-21 00:22) Merge main (PR #17) into PR #14 branch: restore WO_Audit message-audit columns, logWOAuditMany extended shape, and logMessageAudit wrapper — best single-entry match: 42%

## Run: 2026-09-23 17:39 UTC
Since: 2026-09-22 (source: this script's own last recorded run)
Checked commits: 278 (excluding merges/doc-audit itself)
**22 possible gap(s) — needs a human/Claude look, not auto-filed:**
- `bc8746b` (2026-09-23 16:03) Flag unresolved staging-deploy-lag question found while live-testing the new PAT-033 autonomy — best single-entry match: 44%
- `61f4294` (2026-09-23 13:57) openUnitDetail: avoid double-prefixing Unit_Label, mirroring worker.js formatUnitLabel — best single-entry match: 43%
- `bdfcdb0` (2026-09-23 13:56) Add formatUnitLabel helper (avoid double-prefixing Unit_Label) — best single-entry match: 40%
- `f1e8a72` (2026-09-23 01:46) Part 3: pure-logic + wiring tests for refund detection, matching, and the Rung-3 reversal write — reconstructs the real Aug 24 2026 Home Depot return as a fixture and proves detection fires on it — best single-entry match: 42%
- `9e5523e` (2026-09-23 01:42) Part 3: add receiptReconRefundCandidates (read-only match search) and receiptReconRefundReverse (Rung-3 money write — Brett's-tap-only, admin-gated, reuses addReceipt + appendReceiptToInvoiceReview, same convention as scopeProposalAdjustBill) — best single-entry match: 47%
- `241b17d` (2026-09-23 01:41) Part 3 follow-up: keep the same receipt-id dedupe/tracking for a negative (refund-reversal) delta as for a positive one — no sign-conditional branch needed — best single-entry match: 40%
- `a1127db` (2026-09-23 01:40) Part 3: add receiptRefundFindMatches — pure, unit-testable scorer for candidate original-purchase matches against a refund (store/date-window/amount/item-overlap) — best single-entry match: 43%
- `ff67972` (2026-09-23 01:40) Part 3: refund detection in receiptExtract — code-level guard (receiptApplyRefundDetection) forces refund totals negative regardless of OCR sign, fixes the Aug 24 Home Depot return misread — best single-entry match: 47%
- `277f1f2` (2026-09-23 01:32) Bulk actions: JS dispatch (bulkAction/bulkExpense/updateBulkBar) — Part 4 — best single-entry match: 43%
- `256c709` (2026-09-23 01:19) receipt-recon: bump BUILD_VERSION for Parts 1+2 (image-attached indicator + attach-only) — best single-entry match: 43%
- `81edbc6` (2026-09-23 01:12) Part 5: add woDatesLabel/woDateWindowWarning pure helpers + embed in woSelectHTML — best single-entry match: 43%
- `b6feb56` (2026-09-23 00:56) receipt-reconciler UI: render entry-source + rescan banner in rowCard — best single-entry match: 33%
- `54caac0` (2026-09-23 00:44) Add receipt-duplicate-audit/flags to HUB_PROD_RO_READ_PATHS — best single-entry match: 33%
- `4009c9e` (2026-09-23 00:44) Add receipt-duplicate-audit paths to HUB_TEST allow-lists — best single-entry match: 25%
- `6385a8d` (2026-09-23 00:06) Add urgent Part 0: intake-time cross-check against already-processed receipts — best single-entry match: 43%
- `7df2406` (2026-09-22 20:46) Update acceptance criteria and rollout for the two-path allow-list — best single-entry match: 40%
- `f1a34c7` (2026-09-22 20:46) Update Design section 1 with widened allow-list and same-PR addition convention — best single-entry match: 43%
- `8426a48` (2026-09-22 20:45) Update build brief: widened starting allow-list + durable same-PR addition convention (Brett feedback) — best single-entry match: 40%
- `e30b840` (2026-09-22 20:45) Widen HUB_PROD_WRITE_TOKEN allow-list + establish same-PR addition convention — best single-entry match: 43%
- `acbc1e7` (2026-09-22 20:20) wo-combine: add offline tests for resolveCombineFields() and woCombine() — best single-entry match: 40%
- `5fa56b0` (2026-09-22 20:05) wo-combine: add woCombine() + resolveCombineFields() backend logic — best single-entry match: 40%
- `64f9f4b` (2026-09-22 19:48) Reconciler: rowCard uses evidenceHtml wrapper — best single-entry match: 40%

## Run: 2026-09-24 17:42 UTC
Since: 2026-09-23 (source: this script's own last recorded run)
Checked commits: 373 (excluding merges/doc-audit itself)
**45 possible gap(s) — needs a human/Claude look, not auto-filed:**
- `db4e1f7` (2026-09-24 17:11) TASK_LINKING_BUILD_BRIEF: mark step 2 staged, flag unverified Sheet-sharing open question — best single-entry match: 44%
- `a50f9ea` (2026-09-24 17:06) Fix: statement importer re-processed the same first 100 rows on resume — add offset/next_offset — best single-entry match: 44%
- `5d0126e` (2026-09-24 16:59) Add Task Linking + One-Off→System Surfacing build brief (design capture, doc-only) — best single-entry match: 33%
- `c1ac6cd` (2026-09-24 15:14) Clarify Alex loan deduction floor: no deduction under $100 — best single-entry match: 29%
- `b3c9353` (2026-09-24 15:12) Add Alex loan deduction formula to CAP-036 (final) — best single-entry match: 33%
- `96654d0` (2026-09-24 15:07) Resolve Alex loan starting balance as an approximate placeholder — best single-entry match: 43%
- `4a2b083` (2026-09-24 15:01) Update CAP-036 with Brett's answers: Alex loan source (unconfirmed amount), Pending-Info scope, notification-matrix priority — best single-entry match: 33%
- `1ee700f` (2026-09-23 19:21) Remove temporary vendor-onboarding-diag debug endpoint (investigation complete) — best single-entry match: 43%
- `60e1125` (2026-09-23 19:18) Temporary debug endpoint: diagnose vendor-onboarding 401 (Vendor Onboarding Phase 1 follow-up) — best single-entry match: 44%
- `a0ffdaa` (2026-09-23 18:20) Vendor Onboarding Phase 1: register GET /vendor-onboarding-status and /vendor-onboarding-gaps — best single-entry match: 43%
- `066a79a` (2026-09-23 17:40) reconcile: bulk-void UI from feat/wo-bulk-void (4/6) - per-row checkbox wiring — best single-entry match: 43%
- `bc2f161` (2026-09-23 17:40) reconcile: bulk-void UI from feat/wo-bulk-void (2/6) - toolbar Void button — best single-entry match: 43%
- `fe3721c` (2026-09-23 17:39) reconcile: add unit_id narrowing to property-notice broadcast (4/4) — best single-entry match: 20%
- `dabec94` (2026-09-23 17:39) reconcile: add unit_id narrowing to property-notice broadcast (3/4) — best single-entry match: 20%
- `c4c4469` (2026-09-23 17:39) reconcile: add unit_id narrowing to property-notice broadcast (2/4) — best single-entry match: 20%
- `1ba9390` (2026-09-23 17:39) reconcile: add unit_id narrowing to property-notice broadcast (from feat/wo-bulk-void, unrelated additive) — best single-entry match: 44%
- `8b2fead` (2026-09-23 16:30) Fix duplicate closing brace introduced in merge step 17 (hubTestWriteAllowed) — best single-entry match: 43%
- `fff0a9d` (2026-09-23 16:30) Fix duplicate closing brace introduced in merge step 10 (seedTestReceipt) — best single-entry match: 43%
- `f62d707` (2026-09-23 16:29) Conflict-resolution merge (17/17): bring in hubTestWriteAllowed cases for bulk-void/receipt-recon from staging — best single-entry match: 38%
- `7a02eb2` (2026-09-23 16:29) Conflict-resolution merge (16/17): remove now-duplicate post-fetch cutoff line (moved earlier per staging's latency fix) — best single-entry match: 42%
- `c72bab2` (2026-09-23 16:29) Conflict-resolution merge (15/17): bring in cutoff-before-fetch latency fix comment/code from staging — best single-entry match: 38%
- `22facc3` (2026-09-23 16:28) Conflict-resolution merge (14/17): bring in woBulkVoid/woBulkVoidMoneyBlockReason from staging — best single-entry match: 33%
- `89ad03d` (2026-09-23 16:28) Conflict-resolution merge (13/17): apply the claim/poll dupe-guard logic in createWorkOrder from staging — best single-entry match: 44%
- `e096759` (2026-09-23 16:28) Conflict-resolution merge (12/17): bring in the WO-1213/WO-1214 dupe-race root-cause comment + _woSig setup from staging — best single-entry match: 45%
- `985f3c4` (2026-09-23 16:28) Conflict-resolution merge (11/17): bring in claimWOSignature helper (dupe-guard fix) from staging — best single-entry match: 43%
- `62ecb16` (2026-09-23 16:27) Conflict-resolution merge (10/17): bring in receipt-recon reassign/mark-refund/search + seedTestReceipt functions from staging (fix a placeholder accidentally committed in the previous step) — best single-entry match: 33%
- `ddeec6d` (2026-09-23 16:25) Conflict-resolution merge (8/17): bring in Manual_Refund override rendering from staging — best single-entry match: 43%
- `92100da` (2026-09-23 16:25) Conflict-resolution merge (2/17): bring in staging's HUB_TEST allow-list additions — best single-entry match: 43%
- `bc8746b` (2026-09-23 16:03) Flag unresolved staging-deploy-lag question found while live-testing the new PAT-033 autonomy — best single-entry match: 44%
- `95e890d` (2026-09-23 16:00) Add reassign/mark-refund/mark-refund-confirmed/search + seedTestReceipt functions — best single-entry match: 33%
- `f9ccce0` (2026-09-23 15:58) Add Confirmed_Receipt_ID, Manual_Refund columns to Receipt_Recon_Queue schema — best single-entry match: 40%
- `d93d499` (2026-09-23 14:11) Combine modal: expand BC_FIELDS (drop Description, add the previously-silent-defaulted fields), add BC_MERGE_FIELDS — best single-entry match: 44%
- `61f4294` (2026-09-23 13:57) openUnitDetail: avoid double-prefixing Unit_Label, mirroring worker.js formatUnitLabel — best single-entry match: 43%
- `bdfcdb0` (2026-09-23 13:56) Add formatUnitLabel helper (avoid double-prefixing Unit_Label) — best single-entry match: 40%
- `5152445` (2026-09-23 13:53) Add claimWOSignature: same-isolate synchronous claim to close the WO-create TOCTOU race — best single-entry match: 38%
- `f1e8a72` (2026-09-23 01:46) Part 3: pure-logic + wiring tests for refund detection, matching, and the Rung-3 reversal write — reconstructs the real Aug 24 2026 Home Depot return as a fixture and proves detection fires on it — best single-entry match: 42%
- `9e5523e` (2026-09-23 01:42) Part 3: add receiptReconRefundCandidates (read-only match search) and receiptReconRefundReverse (Rung-3 money write — Brett's-tap-only, admin-gated, reuses addReceipt + appendReceiptToInvoiceReview, same convention as scopeProposalAdjustBill) — best single-entry match: 47%
- `241b17d` (2026-09-23 01:41) Part 3 follow-up: keep the same receipt-id dedupe/tracking for a negative (refund-reversal) delta as for a positive one — no sign-conditional branch needed — best single-entry match: 40%
- `a1127db` (2026-09-23 01:40) Part 3: add receiptRefundFindMatches — pure, unit-testable scorer for candidate original-purchase matches against a refund (store/date-window/amount/item-overlap) — best single-entry match: 43%
- `ff67972` (2026-09-23 01:40) Part 3: refund detection in receiptExtract — code-level guard (receiptApplyRefundDetection) forces refund totals negative regardless of OCR sign, fixes the Aug 24 Home Depot return misread — best single-entry match: 47%
- `277f1f2` (2026-09-23 01:32) Bulk actions: JS dispatch (bulkAction/bulkExpense/updateBulkBar) — Part 4 — best single-entry match: 43%
- `256c709` (2026-09-23 01:19) receipt-recon: bump BUILD_VERSION for Parts 1+2 (image-attached indicator + attach-only) — best single-entry match: 43%
- `81edbc6` (2026-09-23 01:12) Part 5: add woDatesLabel/woDateWindowWarning pure helpers + embed in woSelectHTML — best single-entry match: 43%
- `54caac0` (2026-09-23 00:44) Add receipt-duplicate-audit/flags to HUB_PROD_RO_READ_PATHS — best single-entry match: 33%
- `6385a8d` (2026-09-23 00:06) Add urgent Part 0: intake-time cross-check against already-processed receipts — best single-entry match: 43%

## Run: 2026-09-25 17:44 UTC
Since: 2026-09-24 (source: this script's own last recorded run)
Checked commits: 123 (excluding merges/doc-audit itself)
**7 possible gap(s) — needs a human/Claude look, not auto-filed:**
- `db4e1f7` (2026-09-24 17:11) TASK_LINKING_BUILD_BRIEF: mark step 2 staged, flag unverified Sheet-sharing open question — best single-entry match: 44%
- `a50f9ea` (2026-09-24 17:06) Fix: statement importer re-processed the same first 100 rows on resume — add offset/next_offset — best single-entry match: 44%
- `5d0126e` (2026-09-24 16:59) Add Task Linking + One-Off→System Surfacing build brief (design capture, doc-only) — best single-entry match: 33%
- `c1ac6cd` (2026-09-24 15:14) Clarify Alex loan deduction floor: no deduction under $100 — best single-entry match: 29%
- `b3c9353` (2026-09-24 15:12) Add Alex loan deduction formula to CAP-036 (final) — best single-entry match: 33%
- `96654d0` (2026-09-24 15:07) Resolve Alex loan starting balance as an approximate placeholder — best single-entry match: 43%
- `4a2b083` (2026-09-24 15:01) Update CAP-036 with Brett's answers: Alex loan source (unconfirmed amount), Pending-Info scope, notification-matrix priority — best single-entry match: 33%

## Run: 2026-09-26 16:50 UTC
Since: 2026-09-25 (source: this script's own last recorded run)
Checked commits: 1 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-09-27 17:24 UTC
Since: 2026-09-26 (source: this script's own last recorded run)
Checked commits: 105 (excluding merges/doc-audit itself)
**1 possible gap(s) — needs a human/Claude look, not auto-filed:**
- `d430625` (2026-09-26 19:01) docs: invoice inbox brief - rewrite loan-note handling (9b) — best single-entry match: 43%

## Run: 2026-09-28 19:57 UTC
Since: 2026-09-27 (source: this script's own last recorded run)
Checked commits: 37 (excluding merges/doc-audit itself)
**1 possible gap(s) — needs a human/Claude look, not auto-filed:**
- `f6bcce4` (2026-09-28 16:45) Add reversal helpers (Invoice_Review unlink + Attachments void) ahead of the new Undo endpoint — best single-entry match: 44%

## Run: 2026-12-05 14:01 UTC
Since: 2026-09-28 (source: this script's own last recorded run)
Checked commits: 3462 (excluding merges/doc-audit itself)
**17 possible gap(s) — needs a human/Claude look, not auto-filed:**
- `8600b8c9` (2026-12-04 18:46) shop: Stardos Stencil headings/prices (self-hosted woff2), industrial-chic look (#180) — best single-entry match: 22%
- `b2abf838` (2026-12-01 00:53) Tasks: CORS headers for X-Tasks-Session/Device — best single-entry match: 40%
- `344ed90a` (2026-11-30 21:25) tests: reminder-sweep harness knows woIsSilent — best single-entry match: 40%
- `e2654e91` (2026-11-24 20:22) Fix at source: vendors' /vendor-bills carried Markup, Profit, Customer_Total, Processing_Fee; /attachments carried Invoice_ID (#647) — best single-entry match: 45%
- `9a424c8a` (2026-11-17 18:27) Add custom Explore subagent pinned to Haiku 5.5 (#570) — best single-entry match: 40%
- `9c612e7b` (2026-11-02 15:43) Remove accidentally committed node_modules symlink — best single-entry match: 40%
- `2bc0cd4a` (2026-10-22 19:11) failure-reporter: Hub-check helper for network-only messages — best single-entry match: 40%
- `5ee93486` (2026-10-22 18:26) insp-billing tests: export insbJobType from the fake-world factory — best single-entry match: 33%
- `845fcb22` (2026-10-20 13:59) read-meter: max-remote comment — best single-entry match: 33%
- `0a9b13a0` (2026-10-19 20:51) FI: review-round fixes (stuck-drag recovery, broader contractor wording, suggested-fix scrub) (#347) — best single-entry match: 38%
- `18ceff5b` (2026-10-15 14:36) FI: decode hex entities + backslash title separator in brand scrape; harden transcription prompt against inventing content from tones/noise — best single-entry match: 31%
- `4bbb74d7` (2026-10-13 01:18) scheduler: first-run seeding wired into schedRunNext; dry run returns first_run/would_seed/preflight (read-only) — best single-entry match: 45%
- `a6395b98` (2026-10-09 02:07) insp: comments + pack option in computeSlots — best single-entry match: 40%
- `6fc17060` (2026-10-09 00:51) Tests: Uplisting probe (masking, shape, GET-only, auth encoding, wiring) — best single-entry match: 44%
- `889f349c` (2026-09-30 18:41) staging: setup-trades ignores production-only hardcoded income ids (Windows, General) — best single-entry match: 44%
- `56072832` (2026-09-29 17:58) Fix _clientNorm apostrophe class: literal chars U+2018 U+2019 U+02BC U+0060 U+00B4 (undo doubled-backslash mistake) — best single-entry match: 38%
- `b02810fc` (2026-09-29 17:58) Fix _rcNorm apostrophe class: literal chars U+2018 U+2019 U+02BC U+0060 U+00B4 (undo doubled-backslash mistake) — best single-entry match: 38%

## Run: 2026-12-06 14:02 UTC
Since: 2026-12-05 (source: this script's own last recorded run)
Checked commits: 1 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-12-07 14:02 UTC
Since: 2026-12-06 (source: this script's own last recorded run)
Checked commits: 0 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-12-08 14:03 UTC
Since: 2026-12-07 (source: this script's own last recorded run)
Checked commits: 0 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-12-09 14:02 UTC
Since: 2026-12-08 (source: this script's own last recorded run)
Checked commits: 1 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-12-10 14:03 UTC
Since: 2026-12-09 (source: this script's own last recorded run)
Checked commits: 0 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-12-11 14:02 UTC
Since: 2026-12-10 (source: this script's own last recorded run)
Checked commits: 0 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-12-12 14:02 UTC
Since: 2026-12-11 (source: this script's own last recorded run)
Checked commits: 2 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-12-13 14:03 UTC
Since: 2026-12-12 (source: this script's own last recorded run)
Checked commits: 9 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-12-14 14:03 UTC
Since: 2026-12-13 (source: this script's own last recorded run)
Checked commits: 0 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-12-15 14:03 UTC
Since: 2026-12-14 (source: this script's own last recorded run)
Checked commits: 2 (excluding merges/doc-audit itself)
**1 possible gap(s) — needs a human/Claude look, not auto-filed:**
- `112ecd94` (2026-12-14 19:34) docs(ventures): handyman marketing blocked until MHIC (MHIC -> taxes -> books chain) (#737) — best single-entry match: 45%

## Run: 2026-12-16 14:03 UTC
Since: 2026-12-15 (source: this script's own last recorded run)
Checked commits: 172 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-12-17 14:03 UTC
Since: 2026-12-16 (source: this script's own last recorded run)
Checked commits: 12 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-12-18 14:03 UTC
Since: 2026-12-17 (source: this script's own last recorded run)
Checked commits: 63 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-12-19 14:03 UTC
Since: 2026-12-18 (source: this script's own last recorded run)
Checked commits: 6 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-12-20 14:03 UTC
Since: 2026-12-19 (source: this script's own last recorded run)
Checked commits: 2 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-12-21 14:03 UTC
Since: 2026-12-20 (source: this script's own last recorded run)
Checked commits: 32 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-12-22 14:03 UTC
Since: 2026-12-21 (source: this script's own last recorded run)
Checked commits: 58 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-12-23 14:04 UTC
Since: 2026-12-22 (source: this script's own last recorded run)
Checked commits: 13 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-12-24 14:03 UTC
Since: 2026-12-23 (source: this script's own last recorded run)
Checked commits: 4 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-12-25 14:03 UTC
Since: 2026-12-24 (source: this script's own last recorded run)
Checked commits: 2 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-12-26 14:03 UTC
Since: 2026-12-25 (source: this script's own last recorded run)
Checked commits: 4 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-12-27 14:03 UTC
Since: 2026-12-26 (source: this script's own last recorded run)
Checked commits: 1 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-12-28 14:03 UTC
Since: 2026-12-27 (source: this script's own last recorded run)
Checked commits: 0 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-12-29 14:03 UTC
Since: 2026-12-28 (source: this script's own last recorded run)
Checked commits: 60 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-12-30 14:02 UTC
Since: 2026-12-29 (source: this script's own last recorded run)
Checked commits: 15 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2026-12-31 14:03 UTC
Since: 2026-12-30 (source: this script's own last recorded run)
Checked commits: 9 (excluding merges/doc-audit itself)
No gaps flagged.

## Run: 2027-01-01 14:03 UTC
Since: 2026-12-31 (source: this script's own last recorded run)
Checked commits: 9 (excluding merges/doc-audit itself)
No gaps flagged.
