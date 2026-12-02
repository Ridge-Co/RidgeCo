# Vendor back-charges, re-cut of #202 — Dec 2 2026 — PR #698 into main, head `recut/vendor-backcharge-dec2` (cut from main tip 8e1594e5), merged: no

## CURRENT
**Status: built, unit-tested and tested end to end over fakes, NOT verified on staging, NOT merged. GATED (money + QuickBooks): no session merges it; Brett decides.**

- PR #698 -> `main` (base verified with get_pull_request after opening). Head `recut/vendor-backcharge-dec2`, cut from main tip 8e1594e5. Supersedes #202 (old branch `feat/vendor-backcharge`, 1,400+ commits behind, left open and untouched).
- No staging twin PR was opened. Staging was not touched. BUILD_VERSION untouched. No cron, no new scheduler job.
- What it does: when a vendor skips part of a job and Brett does it himself, his time comes off THAT vendor's bill as its own visible negative line on the QuickBooks vendor bill ("Back-charge — Work completed by Brett, included in estimate (1.5 hr x $85.00/hr)"). The vendor's own invoice entry, the customer's invoice and the estimate are unchanged. Brett's logged time that is back-charged is taken off the customer's billable time so the customer is not charged for the same hours.
- Routes (all admin-only: in no ROLE_SCOPES list, not in PUBLIC_PATHS, not in HUB_PROD_WRITE_PATHS): `GET /backcharges?wo_id=`, `POST /backcharge/add`, `/backcharge/void`, `/backcharge/apply-to-qb` (preview_only first; only edits a QuickBooks bill with nothing paid on it), `/backcharge/resolve` (settles a row stuck mid-apply: mark applied with a bill id, or release to pending).
- New sheet tab `Vendor_Backcharges` (created on first use with ensureTab + ensureColumns, by header name).
- UI (index.html): a "Charge vendor" panel on the vendor bill card in the work order and on the Review Bills card; pending total shown under the button.

**Changed versus #202 (the re-apply, not a copy):**
1. The old code pushed its own negative lines onto the QuickBooks bill payload. Main now builds ALL extra vendor-bill lines in `vendorBillAdjustments` (proposal credit, deposit credit, instant-pay fee, fee credit). A back-charge is now one more entry in that function's `credits`, via `backchargeCredits(plan)`. So it stacks correctly with those, the instant-pay fee is sized on what is left, the padded-fee rule still applies, and the preview already shows it in the bill's line list.
2. The $0 floor is sized AFTER the loan deduction, proposal credit and deposit credit (single send) / proposal credit and deposit credit (combined send). Whatever does not fit stays on the row as Unapplied_Amount and is shown, never dropped.
3. Back-charges are only looked for on a bill that is still to be created (a retry whose bill already exists never re-deducts).
4. Back-charge reads happen once per bill; on the COMBINED send two bills to the same vendor never take the same back-charge (a plan-time claim filter; found by the new end-to-end test, which showed a double deduction in my first draft). `backchargeApplyToQb` was moved to just after `addEstimateVersion` so the milestone/deposit-link test's QuickBooks-POST scan stays about its own code. The first send creates the `Vendor_Backcharges` tab if missing; if that creation fails, vendor-bill sends return 503 (not silent).
5. Unreadable back-charges now stop a real send with a 503 BEFORE anything is written to QuickBooks (single and combined), the same way main already stops on an unreadable fee-credit ledger. The preview warns instead.
6. Dropped: the BUILD_VERSION bump, the CURRENT.md / FEATURE_LOG.md edits (this note replaces them), the separate back-charge block in `renderQBBillBlock` (main's bill block already lists every adjustment line from `fee.lines`), and the `hubTestWriteAllowed` clauses (those paths are not in HUB_TEST_WRITE_PATHS, so the clause was unreachable; the routes stay out of every token allow-list).
7. UI: the Void confirm is an inline "Yes, void it / Keep it" instead of a browser confirm(), and all text in the new panel is 12px or larger, so `scripts/ui-check.mjs index.html` does not get worse than its baseline.

**Silent-failure check:** every write is read back (add, void, mark-applied); a failed time-entry exclusion or restore is a visible warning in the response and the panel; a failed mark-applied after the bill posted is a loud warning that says "Do NOT apply it again" and logs to Ops_Telemetry; an unreadable back-charge tab stops the real send; the QuickBooks edit refuses a bill that is already paid or whose new total does not read back as expected. No swallowing catch added (silent-failure lint: no new handlers).

**Not verified:** nothing was run against staging or QuickBooks (this session may not touch either). That QuickBooks accepts a negative AccountBasedExpense bill line was proven by earlier use of credit lines on main (proposal / deposit credits use the same line shape), not by a live back-charge. The UI Playwright check (`test/manual-verify-vendor-backcharge-ui.mjs`) could not run here (no Playwright); the panel itself was not looked at on screen. Please check it once on the S23 before merge.

**After merge (Brett):** nothing to configure. The tab creates itself on the first back-charge. Start with one small real back-charge and use "Preview" on the QuickBooks send before confirming.

## Pre-build gate
Shapes: `record` `money` `endpoint` `write` `external` `ui` `list`. (`any` items and the standing parameters C1-C17 always.)
This is a re-cut of an already-designed feature (#202, Oct 11 2026), so every default was taken; nothing was asked of Brett.

N items (explicitly out, so they are Known gaps):
- B2 Correct after sent/signed: N. An APPLIED back-charge is on a QuickBooks bill; the Hub does not reverse it (void returns 409 and points at editing the bill in QuickBooks). Reason: reversing a posted bill line is a QuickBooks money write nobody asked for.
- B4 Reorder: N. Back-charges are applied oldest first; no hand order needed.
- B9 Notify matrix: N/a by design. Nobody is texted or emailed. The vendor is never told; the customer never sees it (Brett's original rule).
- B15 History and reason: partly. Who/when are kept (Created_By, Created_Date, Applied_Date, Voided_Date); a void keeps an optional reason in Private_Note. No separate history tab.
- B16 Bulk: N. One back-charge at a time (a handful per job at most).
- B20 Voice dictation: N. The panel's text boxes are ordinary inputs (phone keyboard dictation works); no special dictation.
- B26 Spanish: N. The line on the vendor's QuickBooks bill is English only (the text Brett types is used as is). Vendor-facing, so this is a known gap; ask Brett if a Spanish vendor needs it.
- B31 Settings, not constants: N for now. The default rate ($85/hr) and default line text are constants in worker.js (DEFAULT_BACKCHARGE_RATE / DEFAULT_BACKCHARGE_DESC); the rate is editable on every back-charge. Moving it to Config is a one-line follow-up.
- C16 Live-data repairs: n/a, no existing data is changed.

Defaults taken: B1 edit after create = void and re-add (no in-place edit of a pending amount); B5 undo = Void (restorable: time goes back to billable) until it is on a QuickBooks bill; B17 duplicates = a same-WO/vendor/amount/description row within 30 seconds returns the first one; B18 warn don't block = a back-charge that does not fit is a warning and stays pending, but an unreadable back-charge read BLOCKS a real send (money: paying the vendor in full by mistake); B19 preview = the QuickBooks send preview and `apply-to-qb` preview_only show the negative line and the net before anything is written; B25 role matrix = admin only, vendor/owner/tenant sessions get 403 (default-deny); B32 empty/loading/error = the panel shows Loading, an empty-time message and a visible error banner; B33 phone first = 12px+ text, same controls as the neighbouring cards.
C-items: C1 no texts (none sent). C2 no cron (none). C3 failures named in the Silent-failure check above. C4 reads back every write; no QuickBooks call after a failed write (mark-applied only after the bill id returns). C5 fail CLOSED on an unreadable back-charge read for a real send, fail OPEN-with-warning for the preview. C6/C7 no owner spend, nothing private on the vendor line (Private_Note never reaches QuickBooks; a test proves it). C8 branch from main, PR into main, Brett merges, BUILD_VERSION untouched, one note. C9 GATED: money and QuickBooks, so never auto-merged. C10 reuses vendorBillAdjustments, the one QuickBooks send paths, qbApi, ensureColumns, findRecentDuplicate. C11 starts harmless: no rows exist until Brett adds one; blank means no deduction. C12 existing data untouched. C13 no manual steps. C14 nothing asked of Brett that a tool could check. C15 no SMS, no AI. C17 columns by header name via ensureColumns.
D-items: D1 one `fetchTab` of Vendor_Backcharges per send (plus WO/vendor reads already made); the combined send reads it once per row needing a bill (small tab). D3 under 40 rows per request. 

Companion actions included: void/undo (B5), duplicate guard (B17), preview before QuickBooks write (B19), time taken off the customer's billable hours and restored on void, summary of pending back-charges where Brett already looks (vendor bill card, Review Bills card, QuickBooks send preview).

## Independent review (Dec 2 2026, Opus, separate from the builder)
Re-ran on the merged head d3d5a29: vendor-backcharge 83, vendor-backcharge-send-e2e 29, wo-deposit-e2e 36, wo-deposit 76, instant-fee-pad-credit-sweep 80, proposal-netting-instant-fee 83, external-money-strip 15, billing-log-not-notes 8, portal-money-firewall 26, pre-build-gate 299, all passing; node --check OK.
Open risk for Brett before merging: back-charges are marked applied only AFTER the QuickBooks bill is written. If that marking write fails, the row stays "pending" and a LATER bill for the same work order and vendor would deduct it again. The failure is returned and logged (not silent), but nothing blocks the second deduction. Suggested follow-up: record the QuickBooks bill ID on the row before the bill write, or refuse a second bill while a failed marking is unresolved.

## Late requests
None yet (first delivery of the re-cut).

## FEATURE_LOG
**[FL-20261202-vendor-backcharge]** Vendor back-charges re-cut onto main (supersedes #202). Rules: (1) a back-charge is a visible NEGATIVE line on the vendor's QuickBooks bill, built by `vendorBillAdjustments` (via `backchargeCredits`), never a silently smaller total; (2) the bill is floored at $0 AFTER loan, proposal and deposit credits, the remainder stays on the row as Unapplied_Amount; (3) an unreadable back-charge read stops a real send (503) before anything is written; (4) mark-applied happens only after QuickBooks returns the bill id and is read back; (5) Private_Note never reaches the vendor-visible line; (6) the three POST routes and the GET are admin-only. Tests: `test/vendor-backcharge.test.mjs` (unit, 83 checks) and `test/vendor-backcharge-send-e2e.test.mjs` (real routes over fake Sheets + QuickBooks, 29 checks).
