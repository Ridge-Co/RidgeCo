# Auto-close failure-ledger "Fix:" queue rows (queue #247) — Nov 29 2026 — branch `build/queue-247-fix-autoclose`

## CURRENT
**Status: built and unit-tested, PR open for Brett. GATED (unattended status changes on build-queue rows), so no session merges it.**

Once a day (same pass as the digest, own Config date key `failure_queue_reconcile_date`) the failure rollup compares each ledger row that filed a "Fix:" queue row with that queue row:
- Ledger row `fixed` for 2 daily passes (stamp `green 1/2 <date>` in the ledger Notes) and the queue row is `proposed` or `greenlit`: queue row becomes `Status: done`, `Build_State: auto-closed`, with `Held_Note: Auto-closed <date> ... Was <status>.`
- `prepared` or `building` rows are never closed, they only get a note that the check is already green.
- Failure back (ledger `open` / `acknowledged`) and the queue row is still `auto-closed` with no PR: restored to the saved status, `Build_State: reopened`, note appended. The green count starts over.
- Never touched: rows with a PR number, rows closed by hand or by a merged PR, rows not filed by `failure-ledger`, rows whose Problem points at a different ledger row. At most 10 queue changes per run.
- Errors go into the rollup `errors` (so `sweep_checks` shows not-ok); the date gate is only set after a clean pass, so a failed pass retries next day.
- Staging only touches rows whose Title contains `TEST-`.
- Daily digest text gets "Queue: auto-closed N fix rows, reopened M." when N or M is above zero.
- Admin dry run: `POST /admin/fail-queue-reconcile` (admin secret) returns the plan and writes nothing. It is not on any token allow-list.
- Tests: `test/failure-ledger.test.mjs` (plan table, idempotency, cap, reopen, write error, staging guard, dry run).

**Needs Brett:** run the dry run once after merge to see which of the 13 existing Fix rows would close (the daily pass does it on its own either way). To undo a close: the note holds the previous status; set the row back by hand on the Proposals page.

**NOT verified:** against the live Ops_Build_Queue / Failures tabs, on production or staging; the Proposals page rendering of `Build_State: auto-closed` (no page code changed; status chips are driven by Status, which stays `done`); the Hub Improvements ledger (`hubImpReconcile`) scope assertion from the brief (failure-ledger rows carry no Source_Task_ID, read in code, not asserted by a test).

## FEATURE_LOG
Rule: a "Fix:" build row must close itself when its check stays green for 2 daily passes, and reopen when the failure returns, so the greenlit list shows only real work.

## Pre-build gate
Shapes: `job` `list` `record`. Nobody was available to ask (scheduled run); every item took its default.

Items that are N (known gaps):
- Settings not constants: N. 2 passes and the 10-per-run cap are constants (FAIL_RECON_*).
- Where else will he look: N. No tile; the effect shows in the queue list, ledger Notes and the digest line.
- Staging smoke with TEST- rows: N. Unit-tested against a fake sheet; the TEST- guard is in code and tested, but not run on the staging Sheet.
- Undo: partly. The note holds the previous status and Brett can set it back by hand; no one-click undo button.
- Money / customer text / personal data: not applicable (admin metadata only).

Defaults taken (brief questions): closed rows go to `done` with `Build_State: auto-closed`; quiet-closed event failures count as green but need the 2 extra daily passes; prepared rows get a note only.
Companion actions included: dry-run endpoint, digest line, retry-next-day on error.

## Late requests
(none yet)
