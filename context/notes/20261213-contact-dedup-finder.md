# Contact dedup finder, phase 1 of 3 (queue #165) — 2026-12-13 — PR into main, head `feat/queue-165-contact-dedup-finder` (cut from main tip 1cc625b), merged: no

## CURRENT
**Status: built and unit-tested; not run on staging; GATED (personal data and login), so Brett merges, no session does.**

1 of 3 phases. Phase 1 is a read-only finder: `GET /admin/duplicate-contacts?type=tenant|vendor` (`adminDuplicateContacts`, worker.js, modelled on `adminDuplicateOwners`) plus two Dev Log buttons "Find Duplicate Tenants" and "Find Duplicate Vendors" beside "Find Duplicate Owners". Phase 2 (merge with backup, undo) and phase 3 (last names) are NOT built. No merge button exists in this phase.

How it groups (active rows only, demo rows left out, a row sits in at most one group, first rule wins): 1) same normalized phone (10+ digits), 2) same email (trimmed, lower case), 3) same normalized name: tenants at the same property (needs 2+ words and a known property), vendors by name alone. Phone groups come first on screen.
Each row shows work orders, bills and links, and whether it has a login PIN. Counts: tenants = Work_Orders (not voided), WO_Tenants (active), Units pointers; vendors = Work_Orders (not voided), Vendor_Bills, Estimates and Time_Entries (the last two as "links"). Receipts were left out of the vendor count on purpose (one more big tab to read; Phase 2 must list every Tenant_ID/Vendor_ID column per the brief).
ONE `fetchTabs` batch per call. A failed read returns HTTP 500 "Could not check contacts. Nothing was changed.", files one P2 Failures row (`duplicate_contacts_read`), and the screen shows the error text with a Retry button, never "no duplicates". The only write on any path is that Failures row, and only when the read failed. Admin only: the route is not in ROLE_SCOPES, so portal sessions cannot reach it.

Tests: `test/contact-dedup-finder.test.mjs` (grouping rules, read-only proof, failed read is an error, PIN flag, counts, demo rows, source has no write helpers). `test/devlog-tools.test.mjs` knows the two new tiles.
Checklist (BRANCH_POLICY): PR AND base main; BUILD_VERSION untouched; staging twin PR not opened by this session (see PR body).

## Pre-build gate
Shapes: `list` `ui` `endpoint`. Nobody to ask (unattended run), so every item took its default or the safer option; defaults are listed in the PR body.

Items that are N (known gaps, mostly because the merge phases come later):
- B1 Edit after create: n/a, nothing is created; phase 1 only looks.
- B3 Move between parents: N, phase 2 (merge re-points references).
- B5 Undo / restore: N here (nothing is written); undo is phase 2.
- B15 History and reason: N here (nothing is changed); the merge log is phase 2.
- B16 Bulk: N, per-group review only; the brief puts one action per group in phase 2.
- B17 Duplicates: Y, this IS the duplicate warning; merging is phase 2.
- B20 Voice dictation: n/a, no text boxes.
- B27 Where else will he look: N, Dev Log only, as the brief says.
- B28 Long lists: partly. Cards in a responsive grid; no search, filter or sort yet (list is short; phase 2 can add).
- B31 Settings, not constants: N. "2+ words for a tenant name match" and the phone length (10 digits) are constants.
- D3 Many rows per request: n/a, reads only; one batch.
- Brief says "no DESIGN.md or scripts/ui-check.mjs in the repo": both exist now, so they were used (see PR for what ran).
- B9, B10, B11, B12, B13, B14, B19, B21-B24, B26, B29, B30: n/a, no message, photo, document, money or vendor-facing text. B25 role matrix: admin only, nothing for any portal.
- B32 loading, empty, error: Y with the brief's exact texts. B33 phone first: Y (44px buttons, cards stack at 412px).
- Standing parameters: C1 no text to Brett (Failures row only); C2 no cron, none added; C3 silent-failure check in PR; C4 n/a (no write); C5 fail-closed on read failure (error, never empty); C6 n/a; C7 phones and emails are shown only to admin, none committed; C8 branch from main, Brett merges; C9 GATED; C10 reuses fetchTabs, demoHide, normalizePhone, reportFailure; C11 n/a no switch; C12 existing rows untouched; C13 Brett steps: merge, then try the two buttons on his phone; C14 none; C15 no SMS, no AI; C16 no data repair; C17 no new columns.

Companion actions included: warning (not block) for shared IDs and for phone-matched tenants that may be two people; read-only proof test; retry on error; double-tap guard (button disabled while checking).

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261213-contact-dedup-finder]** `GET /admin/duplicate-contacts` is read-only. Never add a write to it; merge belongs to `adminMergeContact` (phase 2, not built). A failed read must stay an error (500 + Failures row), never an empty list. Rows are grouped phone, then email, then name; a row is in one group. Tests: `test/contact-dedup-finder.test.mjs`.
