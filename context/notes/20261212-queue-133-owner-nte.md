# Per-owner approval limit (NTE), Phase 1 of 3 — Dec 12 2026 — queue #133 — PR into main, head `queue-133-owner-nte`, merged: no (GATED, waiting for Brett)
## CURRENT
Phase 1 of 3 built: an "Approval limit (not-to-exceed) $" field on the owner edit modal (saved through `/owner/update`, with who/when/old/new kept) and a chip on the WO estimate panel (under / OVER / no limit / no amount / unknown). Nothing is blocked and nothing is texted. Phase 2 (gate at Approve with typed override reason, "Over owner limit" list filter) and Phase 3 (information-only owner text behind `NTE_Owner_Notice_Enabled`) are NOT built: 1 of 3 done, 2 of 3 left.
Verified: `node --check`, new `test/owner-nte.test.mjs` (48 checks, real worker functions), full suite. NOT verified: staging smoke and the modal and chip on screen (the ui-check screenshots only show the Hub home page with mocked data; see PR body).
## Pre-build gate
Shapes: `record` `ui` `endpoint` `write` `money`. Nobody was available to ask (scheduled run), so every item took its default or the safer option; the brief's own five questions took their stated defaults.
Items that are N (known gaps):
- Phase 2 and Phase 3 of the brief are not built in this PR; there is no gate at Approve yet, so an over-limit estimate can still be approved with no warning beyond the chip.
- B15 History: partly. Limit changes keep old/new/who/when in Ops_Telemetry (`owner_nte_changed`) and the last change on the owner row; there is no history screen. "Who" is the literal string "Brett (Hub)" because the Hub has one admin identity.
- B20 Voice: N. The phone keyboard microphone works in the field.
- B27 Where else will he look: N. The chip is on the WO estimate panel only, not on Needs Attention or the Command Center.
- Customer-facing amount depends on `PRICING_CFG` loading in the browser; if it is not loaded the chip says "could not price this estimate" (fails open, approval never blocked).
- The list filter "Over owner limit" (brief step 6) is Phase 2.
Defaults taken from the brief: compare the customer-facing (tiered) total; warning not hard stop (Phase 2); one limit per owner; jobs with no estimate are not checked; owner text OFF.
Companion actions included: edit after create (change or clear the limit any time; blank = no limit, nothing deleted); history (telemetry row per change, stamp on the row); duplicates (saving an unchanged limit writes nothing and logs nothing); loading, empty, unknown and error states on the chip; phone first (16px input); C2 no cron; C3 silent-failure line in the PR; C4 the limit write is read back (`updateRowVerified`) and a failed write returns a 500 and a failure-ledger row; C9 GATED; C11 blank cells mean today's behaviour, deploy changes no owner; C12 no backfill; C17 `ensureColumns`, never `ensureTab`. Money wall: the limit is never added to `enrichWO` or any portal response (test pins it) and never mixed with `Max_Price`.
## Late requests
None yet.
## FEATURE_LOG
**[FL-20261212-queue-133-owner-nte]** Per-owner approval limit (queue #133, Phase 1). Owners columns `NTE_Amount`, `NTE_Updated_At`, `NTE_Updated_By` (via `OWNER_NTE_COLS`, ensureColumns on `/owner/update`). Pure `nteParse` / `nteDecision` in worker.js (equal to the limit = under; 0 is a real limit; blank = none). `ownerUpdateWithNte` stamps who/when, verifies the write, logs `owner_nte_changed`. Regression rules: (1) the limit is admin-only and never appears in `enrichWO`, portal responses, texts, invoices, proposals or QuickBooks; (2) it is the customer-side number and never touches `Max_Price`; (3) a blank limit must behave exactly as before; (4) the chip fails open. Tests: `test/owner-nte.test.mjs`.
