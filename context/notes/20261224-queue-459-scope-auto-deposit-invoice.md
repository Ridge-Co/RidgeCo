# QUEUE 459 Phase 1 of 4 - a signed scope proposal creates and emails its own deposit invoice - Dec 24 2026 - branch `feat/queue-459-auto-deposit-invoice`

## CURRENT
**Status: built, tested offline, waiting for Brett's merge. GATED (QuickBooks invoices emailed to real customers with no click, new columns on the live `Payment_Milestones` tab, Config lock writes). No session merges it. It ships SWITCHED OFF: nothing changes until Brett sets Config `scope_auto_bill_enabled` to TRUE.**

**What changed for Brett:** when an owner signs a scope proposal, the Hub (once the switch is on) creates the upfront (deposit) invoice in QuickBooks and emails it through QuickBooks, one invoice for all upfront milestones. Signing never fails because billing did. The vendor's share of that deposit is NOT billed at signing; it waits for the deposit to be paid (Brett's Dec 19 rule) and Brett can bill it with a new "Bill vendor share" button on Signed Proposals.

**Built (Phase 1):**
1. `qbSendInvoiceEmail` (same send call as `arRemind`, but it needs HTTP 2xx + an Invoice + `EmailStatus === 'EmailSent'`). `arRemind` itself is untouched.
2. `scopeProposalBillMilestones` new optional flags: `vendor_bill:'defer'`, `send_email`, `vendor_only`, `resend_email`, plus an internal `trace`. With none of them it behaves as before (a test pins that). Customer-facing line text, memo and work-done lines now go through `sanitizeCustomerText` (this also hardens the manual path).
3. `scopeAutoBillUpfront` (new block next to the deposit sweep, NOT inside the pending-info slices): kill switch, `DEPOSIT_SWEEP_SKIP_SCOPES`, demo/test skip (demo rows, Test St / Demoville / Sample Demo Properties, the internal Ridge Co property), Config lock `scope_autobill_<signatureId>` (claimed, read back, then done / retry n / unknown / blocked), P0 `scopeAutoBill:*` failure rows, flag on the milestone (`Auto_Bill_State`, `Auto_Bill_Error`), one `Ops_Telemetry` row per auto-billed deposit, an `AR_Reminders` row per send.
4. `scopeProposalSign` calls it through `scopeAutoBillGuarded` (20 second cap, never throws). The empty `catch` around the milestone rows is now P0 `scopeProposalSign:milestones`. The answer gets `billing: { state }`.
5. Catch-up inside `processDepositPaidSweep` (existing `sweep_work` scheduler job, no new job, no cron): a signing older than 10 minutes with an upfront milestone and no invoice is billed, at most 3 tries in all. The 24h "cannot find the deposit invoice" alarm is unchanged and still the final net.
6. Signed Proposals page: "Emailed <date>", "Invoice created, email NOT sent: <reason>" + Resend, "Auto-billing failed: <reason>, needs billing" (still tickable for Bill selected), "Vendor share waits for the deposit" + Bill vendor share (preview, then confirm), and an "Email the invoice to the customer" tick (on by default) on Bill selected.
7. `context/AUTONOMY_GUARDRAILS_v1.0.md` addendum (the one autonomous QuickBooks action Brett allowed on Dec 19).

**Not built (3 of 4 phases remain):** Phase 2 vendor bill automatically once the deposit is paid (Brett confirms the carve-out first, question 2). Phase 3 pay link after signing. Phase 4 property auto-creates its QuickBooks sub-customer.

**Tests:** new `test/scope-auto-bill.test.mjs` (85 checks, fake Sheets + fake QuickBooks that counts invoice / bill / send calls; mutation-checked six ways: lock ignored, send confirmation removed, failure report removed, unknown treated as retry, sanitize removed, vendor bill not deferred; each made a test fail). Updated in this PR: `test/scope-addons.test.mjs` (one stub), `test/deposit-paid-who-to-pay.test.mjs` (stub + 9 catch-up cases), `test/money-proposals-qb-link-failure-reports.test.mjs` (new P0 names), `test/manual-verify-milestone-billing-ui.mjs` (21 checks, new labels and buttons). No test that bans a read or guards money was loosened.

**Not verified:** a real QuickBooks call (the fake QB proves our code, not Intuit); the staging twin / sandbox run with a TEST- owner (not done in this run, see PR body); the Config lock under two truly parallel Worker isolates (read-back narrows the window, the `QB_Invoice_ID` check is the second guard, but it is not a transaction); email deliverability.

**Needs a human after merge:** (1) look at the PR and merge; (2) run the staging twin check below with a TEST- owner whose billing email is Brett's own; (3) only then set Config `scope_auto_bill_enabled` = TRUE (set FALSE for an instant rollback). Old scopes 4 and 6 and the QB customers #508 / #510 are not touched.

## Pre-build gate
Shapes: `money` `doc` `message` `record` `write` `job` `external` `endpoint` `ui`. Scheduled run, nobody to ask: every item took its default or the safer option, and the brief's own defaults (Q1-Q7).

Items that are N (known gaps):
- B2 Correct after it was sent: N. A wrong auto invoice is voided by hand in QuickBooks (brief section 11); no Hub correction path in Phase 1. Existing "Edit amount" only works before billing.
- B5 Undo: N. No undo of an auto-created invoice (same as Bill selected today, "no undo path yet"). The kill switch stops new ones.
- B14 Edit before send: N. The email is QuickBooks' own standard invoice email; Brett cannot edit it first. Preview exists only for Bill selected.
- B15 History: partly. Per-milestone fields plus `AR_Reminders` and `Ops_Telemetry` rows keep who/when/what; no separate log screen.
- B30 Did they get it and use it: partly. Sent status is recorded; "opened" is not tracked.
- B31 Settings, not constants: partly. The switch is a Config key; the 3-try cap, 10-minute wait and 15-minute stale-claim time are constants.
- C1 No texts for Hub failures: overridden by the brief. Every auto-bill failure is P0 (texts Brett) because a missed deposit invoice is lost money (brief section 6, step 3).
- D9 Staging cannot prove QuickBooks emails: N for this run. The sandbox/TEST- run is still to do before the switch is turned on.
- D13 Public link: n/a. `/scope-proposal/sign` is the existing public route; it gains no new input and returns only `billing.state`.

Defaults taken: one invoice for all upfront milestones (Q1); no email on the owner = invoice created, `no_email`, P0 (Q3); bill at the level `qbResolveBillTo` gives (Q4); owner not resolved = no invoice, failed, P0, never a fallback customer (Q5); a Pending Info flag on the deposit = skip, no retry, P0 (Q6); scopes on `DEPOSIT_SWEEP_SKIP_SCOPES` never auto-billed (Q7); the internal Ridge Co property is matched by an address or name equal to "Ridge Co" (the brief gave no id).

Companion actions included: Resend for an un-emailed invoice; "Bill vendor share" (preview, confirm) so a deferred vendor share is never stranded; visible per-milestone states on Signed Proposals; email tick on Bill selected; kill switch; stale-claim report; skipped-demo flag so the sweep does not retry it every tick; Ops_Telemetry row per autonomous action; guardrails addendum.
C2 no cron (existing `sweep_work` job); C3 every failure branch is P0 and flagged; C4 the lock is read back, `QB_Invoice_ID` is checked, no email before the milestone write; C5 fail closed (cannot check demo status, cannot write the lock, cannot add columns = nothing billed); C6/C7 invoice text sanitized, new fields only on a Hub page; C8 branch, staging twin, Brett merges; C9 GATED; C10 reuses `scopeProposalBillMilestones`, `softFail`, the Config marker pattern; C11 starts OFF, blank cells keep old behaviour; C12 no backfill, old scopes untouched; C17 `ensureColumns` only.
D1 about 6 extra Sheets reads per signing, 2 Config reads per sweep tick only while the switch is on; D7 no double post (lock + invoice id + unknown is never retried); D10 no new job.

## Late requests
None yet.
