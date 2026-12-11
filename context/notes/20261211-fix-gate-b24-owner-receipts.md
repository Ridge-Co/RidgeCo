# Gate B24: owners see purchase receipts, never vendor bills (D-32) — Dec 11 2026 — PR #729 into main, head `fix/gate-b24-owner-receipts` (cut from main tip a723b87), merged: no

## CURRENT
**Status: docs-only edit, local tests pass, PR #729 -> `main` open, waiting for Brett's merge.**

- PR #729 -> `main` (base checked on the PR itself). Head `fix/gate-b24-owner-receipts`, cut from main tip a723b87. No staging twin (docs only, nothing deploys). BUILD_VERSION untouched. No temp or nudge commits.
- What changed: `context/PRE_BUILD_GATE_v1.0.md` item B24, question text only (Decision Inbox D-32, item IS-20261206-4; Brett's rule of Dec 3 2026). Old: owners see receipts but never vendor bills; receipts never Drive-shared; tenants never get cost docs. New: owners see purchase receipts as documentation of a charge; vendor bills and invoices are never shared with anyone by any path; receipts never appear on the vendor share link; tenants never get cost docs; how owners reach receipts, and whether any link share is allowed, follows `DRIVE_FOLDER_CONVENTION_v1.0.md` and FEATURE_LOG rule 13. The B24 shapes, default and evidence lines are unchanged.
- Collision check: `brett332/data` `ops/claims.json` has no claim on this file or the receipt flow. Open PRs #717, #719, #720, #722, #727 all leave the B24 line as it was on main. #727 (queue #322, receipt reassign voids the old gallery image) is the open receipt-flow PR; the PR body says B24 is already updated here.
- Tests (local, Node 22, main a723b87 + this change + this note): `node --check worker.js` OK; `test/pre-build-gate.test.mjs` 326 passed, 0 failed; full suite `node --test --test-concurrency=4 test/*.test.mjs` (358 files): 549 tests, 549 pass, 0 fail.

## Pre-build gate
Shapes: none (docs-only edit to the gate itself; no feature built). Every B/C/D item: n/a, nothing runs, sends, stores or shows anything.
- B24 itself is the item being changed, per Brett's D-32 answer. C6/C7 (owner money and private data) unaffected: the new wording is stricter on vendor bills and invoices (never shared by any path).
Companion actions included: none needed.

## Late requests
None yet (first delivery).

## FEATURE_LOG
**[FL-20261211-gate-b24-owner-receipts]** PRE_BUILD_GATE B24 wording: owners see purchase receipts as documentation of a charge; vendor bills and invoices are never shared with anyone by any path; receipts never on the vendor share link; tenants never get cost docs; owner access to receipts and any link share follow DRIVE_FOLDER_CONVENTION_v1.0.md and FEATURE_LOG rule 13 (Brett, Dec 3 2026). Regression rule: no build may read B24 as "owners get no receipts", and no build may share a vendor bill or invoice with any role. Test: `test/pre-build-gate.test.mjs` (B24 still parses).
