# Build brief: one invoice workflow for vendors (Job Log + 4-step invoice) — Dec 1 2026

Risk: **GATED** (vendor pay, customer invoice wording, one new vendor text). Gate shapes: `ui` `write` `endpoint` `money` `message` `role`. Size: **L**, 3 PRs plus a staging run.
Status: **plan approved by Brett Dec 1 2026, 19:45 ET.** Goldfish-checked Dec 1 by a fresh Sonnet reader; its 7 blockers and failure gaps are fixed below (D26-D28, Done #1/#2/#10/#16, PR 1 tasks 8-9). Written for a Sonnet build session with no chat history. Every decision is settled below; do not reopen them. Plan PR: #679 (docs only). Mirror: Continuous Improvement project `claude/vendor-invoice-v2-context-pack-dec1.md`.

**Before anything else:** load `brett-context` (light), read `CLAUDE.md`, `context/CURRENT.md`, `context/BRANCH_POLICY_v1.0.md`, `context/PRE_BUILD_GATE_v1.0.md`, `context/notes/README.md`, `DESIGN.md`, and these notes: `20261117-vendor-job-order-gate.md`, `20261116-fix-vendor-spanish-complete-nov16.md`, `20261118-vendor-home-1a.md`, `vendor-open-as-and-money-firewall-nov24.md`, `20261130-after-photo-skip.md`. Line numbers drift; always find code by function name.

---

## 1. Goal and why
Brett: vendors must have **one** clear way to build and send an invoice. Today the vendor portal has three disconnected money places (card "MY TIME", card "PURCHASE RECEIPTS", and the "SUBMIT INVOICE" window that pulls in neither), so vendors re-type numbers, forget receipts, and sometimes bill a full flat price for a job they only partly did ("10 items, did 8, billed for 10"). New shape:

- **Job Log** on each job card, filled in as the vendor goes: visits (date, hours, visit type, what I did, private note), receipts (photo, store, receipt total, charge to this job, who paid), truck stock.
- **Create invoice**, 4 steps: (1) "Are you done?" bold red list (task list, before/after photos, job marked complete); (2) Hourly (adds up the visits x the vendor's rate) or Flat (pre-filled from the approved estimate, each estimate item ticked Done); (3) Materials (pulled from the Job Log, more can be added with upload right there); (4) Review and send.
- Price increases wait for Brett ("Waiting on Brett"). The Hub's own "Enter a vendor bill" panel gets the same steps. Brett's own Time Tracking stays a separate log.

It also fixes a live double-charge risk: vendor hours are never linked to the vendor's bill, so the Hub invoice builder offers them again as unbilled.
Priority served: service delivery and vendor reliability (repeat customers), and stops paying for unfinished work. Rollout is per vendor: Oscar (Spanish) first, then Eddie (English). Everyone else sees no change until switched.

## 2. Done looks like (each line is a test)
1. Hourly invoice total = sum over included visits of (hours x that entry's `Time_Entries.Hourly_Rate`, falling back to `Vendors.Hourly_Rate`), plus materials. Hours keep the precision `Time_Entries` already stores. The v2 invoice has no editable hours box. If the rate is missing or 0, Hourly is blocked with "Your hourly rate is not set. Message Brett" (Spanish too) and a P2 failure-ledger row.
2. Flat invoice needs an approved estimate; with none, Flat is not offered and the screen says "Flat price needs an approved estimate. Propose one first" (Hourly still works). Amount pre-fills from the newest approved estimate (by `Version`); every estimate line shows a Done tick; any unticked line blocks Send with a **bold red** message naming the line, plus "Message Brett" and "Propose a new estimate" buttons. `/vendor-bill/add` refuses the same bill for a v2 vendor with `error` and `error_es`.
3. Lowering a flat amount sends normally. Raising it, any invoice total over the ceiling, or a "my own money" receipt on a flat job: the vendor must type a reason; the bill saves with `Status = waiting_review`. That bill does **not** appear in Review Bills (`/vendor-bills?status=submitted`), the invoice builder's bill pick, the daily digest's submitted count, `approveInvoiceReview` / `approveInvoiceReviewBulk`, the pay run, Who To Pay, or any QuickBooks bill create.
4. Brett's review: **Approve** sets `Status = submitted` (it then flows as today); **Decline** sets `Status = declined` with his note, shown to the vendor on the card. Exactly one text to the vendor per decision, in the vendor's language, sent through the existing vendor template path; a failed send is logged, shown in the Hub, never retried silently, never sent twice.
5. Ceiling for v2 vendors = `woMaxCeiling` as today; when the WO has no `Max_Price`, the newest approved estimate total is the ceiling. Checked against the whole invoice total, materials included. Non-v2 vendors: unchanged.
6. On send, every included time entry gets `Bill_ID` (use `linkTimeEntriesToBill`) and every included receipt's ID is stored on the bill (`Vendor_Bills.Receipt_IDs`). The invoice builder and every billing reader of receipts skip IDs inside a live bill. Nothing is offered twice.
7. Old vendor time (no `Bill_ID`) on a WO where the same vendor has a live bill (any status except Active = FALSE, including `waiting_review` and `declined`) created on or after the entry's date (compare dates, not timestamps) reads as billed: shown, unticked, not offerable. Computed where `Billed_Bill_ID` is computed in `listTimeEntries`; no backfill writes.
8. Receipt entry: charge to this job > receipt total is refused (page and Worker). A "my own money" receipt with no photo blocks Send. If the same photo (`Source_File_ID`) is charged across WOs for more than its receipt total, the Hub shows a warning on each WO.
9. Photos: at least 1 before and 1 after. The vendor may skip **one** of them with a reason from today's list (hidden, tenant said no, phone problem, other) plus a note Brett sees; skipping both is refused; no photos at all is blocked. If the photo list cannot be read: "Try again"; if it still fails, "Send anyway" saves the bill with a flag Brett sees in the Hub. Never a silent pass.
10. A vendor can edit a sent invoice while its status is `submitted`, `waiting_review` or `declined`: the edit **replaces** that bill (same row, no second bill), re-links its hours and receipts (unlinks dropped ones) and re-runs the rules (a resend after Decline goes back to `submitted` or `waiting_review`). It is **locked** once `Review_Decision = approve` or the bill is in `Invoice_Review`; the screen then says "Message Brett to change this". A declined bill also offers **Withdraw**, which sets Active = FALSE and releases its hours and receipts.
11. Switching a vendor on shows their unbilled time and receipts on open jobs in the Job Log automatically.
12. A vendor **not** in the switch gets today's invoice window and today's Worker behaviour exactly (snapshot test of the modal HTML and unchanged responses from `/vendor-bill/add`).
13. Every new vendor-readable string has Spanish; `test/vendor-spanish.test.mjs` is green. New Worker refusals carry `error_es`.
14. `test/portal-money-firewall.test.mjs`, `test/external-money-strip.test.mjs`, `test/silent-failure-lint.test.mjs`, `scripts/ui-check.mjs` and the full suite (`node --test test/*.test.mjs`) pass. Vendors never see customer price, markup or margin.
15. Hub "Enter a vendor bill" panel: same 4 steps; the red list shows but Brett gets "Save anyway" (his own entries are never hard-blocked). Increase review card appears on the WO and in Needs Attention.
16. Run by the builder in this session on staging (the staging twins deploy there), before handing over. Staging, end to end, on a `TEST-` work order as a staging test vendor set to Spanish and again as one set to English (find them with `hub_test_get` on the Vendors data; staging holds real-looking names, phones and PINs: never repeat them in notes or chat; turn the switch on with the staging Config key only, never prod), real Chrome at 412 px, screenshot of each step: log 3 visits on 2 dates, add a split receipt with photo, add truck stock, create hourly invoice, edit it, Brett approves; then a flat job with one item unticked (blocked), ticked (sends), raised (waits), declined (vendor sees note).

## 3. Parts that already exist (reuse, do not rebuild)
**Vendor portal `vendor.html`**
- `renderVendorTimeSection` + `/time-entry/add`, `/time-entry/delete` (card MY TIME): becomes the Job Log visits list.
- `renderVendorReceipts` + `/receipt/add`, `/receipt/delete`: becomes Job Log receipts. Today the photo goes through `portalUploadFiles` to WO attachments and is not sent with `/receipt/add`; v2 must send it so `addReceipt` writes `Source_File_ID/URL` and its linked Attachments row (`Receipt_ID`).
- `_openBillModalReal`, `openBillModal` (checklist gate), `startBillReviewFlow`, `showBillFinalReview`, `billMaxCheck`, `woCeilingFor`, `billOverageWarning`, `checklistGate`, `claimSubmit`: keep for non-v2 vendors untouched; reuse pieces for v2.
- `vendor-job-order.js`: `missingForBill`, `billNeedsComplete`, hold picker, after-photo skip reasons. Extend it (before photo, one-of-two skip rule, photo-list-unreadable path) rather than writing a second rule file. Note: today an unreadable photo count fails **open**; v2 changes that per Done #9 for v2 vendors only.
- `vendor-home.js` (Phase 1a home list): its "Send invoice" button must open the v2 flow for v2 vendors.
- `vendor-i18n.js` (`ES_EXTRA`, `ES_RULES`, `esT`) for all Spanish.

**Worker `worker.js`**
- `addVendorBill` (route `/vendor-bill/add`), `editVendorBillReceipts` (`/vendor-bill/edit-receipts`, pattern for the replace path), `addReceipt`, `addTimeEntry`, `listTimeEntries` (computes `Billed_Bill_ID`), `listBilledReceipts` (`/receipts-billed`, reads `Invoice_Review.Own_Material_IDs`), `linkTimeEntriesToBill`, `woMaxCeiling`, `maxPriceGateResponse` (today returns 409 `over_max`), `vendorWorkorders` (`/vendor-workorders`), `approveInvoiceReview`, `approveInvoiceReviewBulk`, `notifyVendorTemplated` (vendor texts by template, in their language), `translateForVendor`.
- Truck stock already lives on `Vendor_Bills.Truck_Desc` / `Truck_Stock` with a review screen `/vendor-bills/truck-stock`.
- `Vendor_Bills.Status` is documented as `submitted | reviewed`; the "Pending Info" state is a flag (`/vendor-bill/set-pending-info`), not a status. You are adding real statuses `waiting_review` and `declined`.
- Pay run and Who To Pay read `Invoice_Review` (via `qbPayables`); QuickBooks vendor bills are created only after approval (`qbSendInvoice` and the combined path). Guarding the bill status at `approveInvoiceReview`, the invoice builder pick and Review Bills therefore covers money-out, but add an explicit refusal anyway at each.
- Dedupe in `addVendorBill` only matches identical same-day `submitted` bills; the modal text "resubmitting updates it" is false today (it makes a second bill). v2 fixes this with a real replace; leave non-v2 behaviour as is.

**Hub `index.html`**
- `hubBillHtml`, `hubBillSubmit`, `hubBillNeeds`, `hubBillUseLoggedTime` ("Turn these hours into a bill", already sends `time_entry_ids`), `loadInvoiceTime` (invoice builder time list; only hub entries auto-tick), Review Bills queue, Needs Attention page.

**Tests to copy patterns from:** `test/vendor-job-order.test.mjs`, `test/vendor-home.test.mjs`, `test/time-to-bill.test.mjs`, `test/vendor-spanish.test.mjs`, `test/portal-money-firewall.test.mjs`, `test/money-bills-failure-reports.test.mjs`, `test/vendor-write-scope.test.mjs`.

**Standing gotchas:** no cron (scheduled work is a Hub scheduler job, none needed here); `ensureColumns` before writing new columns, never `ensureTab`; verified writes (`updateRowVerified`) for money rows; unmerged means undeployed; status lists come from `WOStatus` / `wo-status.js`, never hand-written arrays; a PR adds one `context/notes/YYYYMMDD-slug.md` and does not edit `CURRENT.md` or `FEATURE_LOG.md`; every silent catch needs a same-line `// silent-ok: reason` or the lint fails. Adopt-first: search for an existing free tool before building anything new (unlikely to apply; this is mostly wiring existing parts).

**Related open PRs to check for overlap before PR 1:** #672 (receipt split across jobs in the Reconciler; reuse its split math if merged), #202 (vendor back-charges on bills), #9 (Invoice Submitted status). Do not duplicate them.

## 4. Decisions (all settled; do not reopen) and room to decide
| # | Decision |
|---|---|
| D1 | Flat: every approved estimate item must be ticked Done; any not done blocks with a bold red message naming it; "Message Brett" and "Propose a new estimate" always visible. |
| D2 | Flat pre-fills from the approved estimate. Lower = fine. Raise = reason + Waiting on Brett. Brett: Approve / Decline with note. One vendor text per decision, their language. "Lower to the max" stays as an option. |
| D3 | Hourly: the ceiling (D18) applies. No estimated-hours field on estimates. |
| D4 | One type per invoice. Extra time on a flat job goes through a new estimate. |
| D5 | Hourly hours = sum of visits; no hours box; on send, visits and receipts are linked to the bill. |
| D6 | Visit types: Labor, Travel, Materials Run, Measurement / Quote, Other. All bill at the vendor's rate. "What I did" required (this is the customer-facing description; the private note is internal). |
| D7 | Receipt: photo, store, receipt total, charge to this job (<= total), who paid. Photo uploaded in the entry; shown in the WO's internal receipt photos as today, never customer-shared. Cross-WO over-charge of one photo -> Hub warning. |
| D8 / D21 | Before + after photo required on v2. Skip one with today's reasons (hidden, tenant said no, phone problem, other) + note; never both. Unreadable photo list: Try again, then Send anyway with a Brett flag. |
| D9 | Hub panel gets the same steps with "Save anyway". Brett's Time Tracking unchanged; his time on delegated jobs is ticked on top in the invoice builder as today. |
| D10 / D14 | Per-vendor switch: Config key `vendor_invoice_v2` = comma list of vendor IDs, returned as `invoice_v2: true/false` on `/vendor-workorders`. Do not touch the login response. Oscar first, then Eddie. |
| D11 / D17 | Unbilled time/receipts on open jobs show in the Job Log; old vendor time on a WO with that vendor's live bill reads as billed (Done #7). |
| D12 | Worker enforces the v2 rules on `/vendor-bill/add` only for v2 vendors (the same gates also serve share links; non-v2 callers keep today's path). |
| D15 | Truck stock: a Job Log entry held on the device (localStorage, labelled "not sent yet") until the invoice is sent, then stored on `Vendor_Bills.Truck_Desc/Truck_Stock`. Never written to the `Receipts` tab. If storage is unavailable, the entry is typed in step 3 instead and the page says so. |
| D16 | Over the ceiling: "Lower to the max" or "Ask Brett for more" (reason). "Propose a new estimate" stays for scope changes. |
| D18 | v2 ceiling: no `Max_Price` -> newest approved estimate total; checked against the whole total. No `Max_Price` and no approved estimate -> no ceiling, the bill is `submitted` and Brett reviews it in Review Bills as today (MY CALL, flagged to Brett: unchanged from current behaviour). |
| D19 | Flat includes materials. Ridge Co card receipts are still logged on flat jobs (records, customer billing). A "my own money" receipt on a flat job -> Waiting on Brett. |
| D20 | Edit = replace in place + re-link, allowed while `submitted`, `waiting_review` or `declined`; locked after Approve or once in `Invoice_Review` (Done #10). |
| D22 | Approve and Decline only. "Approve and ask the owner" is a later follow-up (owner approvals Phase 1 covers scope proposals only and sits behind `owner_approvals_enabled`). |
| D23 | Receipts billed by reference: new column `Vendor_Bills.Receipt_IDs` (comma list). For v2 bills `Receipts_JSON` is built from those Receipts rows, never re-typed. One helper maps card pay values `company_card | vendor_reimburse` to bill values `account | reimburse`. |
| D24 | Estimate ticks stored on the bill: new column `Vendor_Bills.Estimate_Items_JSON` (`[{desc, amount, done}]`). New columns too: `Increase_Reason`, `Review_Decision`, `Review_Note`, `Reviewed_At`, `Photo_Skip_JSON`, `Photo_Check_Failed` (TRUE when sent via "Send anyway"). Add with `ensureColumns`. |
| D25 | `listTimeEntries` returns `[]` on any error today; change it to return an error the page shows (no-silent-failure rule). |
| D26 | Write order on send: append the bill row, then link time entries and receipts, then re-read to verify. If linking or verification fails, set the new bill Active = FALSE (rollback), write a P1 failure-ledger row, and return an error so the vendor retries; never leave a live bill whose hours are still offered. Replace and Review both re-read the bill's status right before writing and refuse with 409 if it changed (no race wins silently); a second Review call on a decided bill is a no-op. |
| D27 | Removing a vendor from the switch: their pages go back to today's window; existing `waiting_review` bills stay reviewable in the Hub; links stay. A v2 vendor posting an old-style payload (stale page) gets a 422 whose Spanish/English message says to reload the page. |
| D28 | Time zone for date comparisons: America/New_York. |

**Accepted risks (state them in the PR body):** truck stock held on the device can be lost if the vendor changes phone before sending (label "not sent yet" shows on the entry); Spanish wording is not checked by a native speaker; a failed decision text is shown in the Hub and the ledger but sends no alert to Brett (his standing rule: no texts about Hub failures); a vendor with no phone gets the decision on the portal only, logged.

**If an overlapping PR (#672, #202, #9) is still unmerged:** do not depend on it and avoid editing the same functions; note the overlap in your PR body.

**Builder may decide alone:** exact layout within `DESIGN.md` (44 px targets, 16 px inputs, no raw hex, phone first at 412 px); file split (a new `vendor-invoice.js` beside `vendor-home.js` is recommended, tested directly like `vendor-job-order.js`); Spanish wording (use the existing glossary style; mark it unverified by a native speaker); function and helper names; test file names; the exact text of the decision template for the vendor text (short, plain, in their language, no amounts other than their own invoice total; put the English and Spanish wording in the PR 1 body so Brett reads it before merging); where the templates live (follow wherever `notifyVendorTemplated` reads existing ones).

**Hard lines:** money, QuickBooks, personal data, logins and customer/vendor texts stop at a tested PR for Brett; **never merge these PRs**. Nothing fails silently. Vendors, tenants and owners never see customer price, markup, margin or Brett's cost (Brett's hard rule, enforced by the firewall tests; a build that can leak fails). Free tiers only. Never ask for or use a pasted credential. Do not change behaviour for non-v2 vendors. Do not change QuickBooks bill or invoice formats. Do not touch scope-proposal / milestone invoices.

## 5. Task-by-task plan
Branch policy for every PR: cut a fresh branch from the current `main` tip; the real PR targets `main`; a second staging-twin PR targets `staging` with `staging-test-only: true` in its body; no temp commits on staging. Each PR adds its own `context/notes/YYYYMMDD-slug.md` with `## CURRENT`, `## Pre-build gate`, `## Late requests`, `## FEATURE_LOG`, `## Silent-failure check`. PR 2 and PR 3 depend on PR 1's fields; stack them on PR 1's branch if PR 1 is not merged yet and say so in the PR body.

### PR 1 — Worker (branch `feat/vendor-invoice-v2-worker`)
1. **Switch.** Read Config `vendor_invoice_v2`; pure helper `isInvoiceV2(env, vendorId)`; add `invoice_v2` to the `/vendor-workorders` response. Test: listed vendor true, others false, missing key false.
2. **Columns.** `ensureColumns` on `Vendor_Bills` for D23/D24 columns; on `Receipts` for `Receipt_Total` (charge to this job stays in the existing `Amount` column; who paid stays `Payment_Source`). Test: header list contains them; `ensureTab` not used.
3. **Receipt add.** `addReceipt` accepts `receipt_total`, refuses charge > total (`error_es`), keeps photo linking. Test both.
4. **Rules.** Pure `invoiceV2Check(bill, wo, estimates, photos, checklist, receipts)` returning `{ok, missing:[...], needsReview:bool, reasons:[...]}` covering Done #2, #3, #5, #8, #9. Call it in `addVendorBill` only when `isInvoiceV2`. Missing -> 422 with `missing` and `error_es`; needsReview -> save with `Status = waiting_review` (requires `increase_reason`, else 422). `maxPriceGateResponse` path for v2 becomes this, not 409. Unit tests for every rule including both-skipped, none, unreadable-with-flag.
5. **Linking.** On v2 save (order per D26): `linkTimeEntriesToBill(time_entry_ids)`, store `Receipt_IDs`, build `Receipts_JSON` from those rows. Refuse IDs already inside another live bill. Test: second bill with same IDs refused; link failure rolls the bill back.
6. **Replace path.** New route `/vendor-bill/replace` (vendor role, own bill only, v2 only, only while `Status` is `submitted`, `waiting_review` or `declined`, `Review_Decision` is not `approve`, and the bill is not in `Invoice_Review`; plus `/vendor-bill/withdraw` for a declined bill, which sets Active = FALSE and unlinks): rewrites the row with `updateRowVerified`, unlinks dropped time entries/receipts, links new ones, re-runs the rules. Add both routes to `VENDOR_WO_WRITE_PATHS` and to the vendor role's allowed-path list (the role map that already lists `/vendor-bill/add`), and extend `test/vendor-write-scope.test.mjs`. Test: no second row created; declined bill can be edited and resent; locked after approve; withdraw releases hours and receipts.
7. **Review.** Admin route `/vendor-bill/review` `{bill_id, decision: approve|decline, note}`: approve -> `submitted`; decline -> `declined` + note; writes `Review_*`; then one vendor text via `notifyVendorTemplated` with new template types (e.g. `bill_increase_approved`, `bill_increase_declined`) carrying the vendor's language. Idempotent: a second call on an already-decided bill does nothing and sends nothing. Failed send -> failure ledger + `sms_failed` in the response. Tests with the SMS layer faked.
8. **Every status reader.** Grep every reader of `Vendor_Bills` status/rows (reports, QuickBooks sync, statement reconciliation, unknown-bills / Who To Pay, digest, Review Bills, invoice builder, pay run) and list each in the PR note with how it treats `waiting_review` and `declined` (must be: not payable, not counted as submitted). Then the **money-out guards:** `approveInvoiceReview` and `approveInvoiceReviewBulk` refuse any bill whose status is not `submitted`/`reviewed`; Review Bills query and digest count unchanged (they already filter `submitted`) but add a test proving a `waiting_review` bill is absent from each; invoice builder data path refuses it. Test each.
9. **Old time reads as billed (D17).** In `listTimeEntries`, vendor-role entries with no `Bill_ID` get `Billed_Bill_ID` from that vendor's live bill on the WO dated on/after the entry date. Plus D25 error handling: list every caller of `listTimeEntries` / `/time-entries` and make each show the error instead of an empty list. Tests: both cases, error surfaced.
10. **Shared-receipt warning.** Pure helper over Receipts rows grouping by `Source_File_ID`: sum of charges > `Receipt_Total` -> warning list; exposed on the WO payload the Hub reads (admin only). Test.
11. Run full suite, firewall tests, silent lint; note; PR + staging twin.

### PR 2 — Vendor portal (branch `feat/vendor-invoice-v2-portal`)
1. New `vendor-invoice.js` (loaded by `vendor.html`): Job Log model (visits from `/time-entries`, receipts from `/receipts`, truck stock from localStorage), pure total maths, step state machine. Unit-tested directly.
2. Job card: when `invoice_v2` is true, MY TIME + PURCHASE RECEIPTS render as one **Job Log** section (Add visit, Add receipt, Add truck stock). Receipt form: photo (upload in place, show progress and failure on the entry), store, receipt total, charge to this job, who paid. Otherwise render exactly as today.
3. **Create invoice** (also what the 1a "Send invoice" button opens for v2): step 1 red list (reuse `missingForBill`, extended), step 2 Hourly/Flat with estimate Done ticks and lower/raise handling, step 3 materials from the log (+ add with upload), step 4 review with the total, the customer-facing description built from the visits' "what I did", and Send. Editing a sent invoice re-opens the same steps and calls `/vendor-bill/replace`.
4. Card states: "Waiting on Brett" (no actions but Message Brett), "Declined: [note]" (edit and resend, or Withdraw), locked after approve.
5. Spanish for every new string in `vendor-i18n.js`; run `test/vendor-spanish.test.mjs`. Snapshot test: non-v2 modal unchanged.
6. `scripts/ui-check.mjs` pass; real Chrome at 412 px with the Worker mocked (pattern from 1a); note; PR + staging twin.

### PR 3 — Hub (branch `feat/vendor-invoice-v2-hub`)
1. `hubBillHtml` / `hubBillSubmit`: same 4 steps when the bill's vendor is v2 (or always for Brett entering on a vendor's behalf: builder's call, state it); red list with "Save anyway" for admin.
2. Increase review card on the WO (reason, amounts the vendor typed, Approve / Decline + note) calling `/vendor-bill/review`; same item in Needs Attention; show `sms_failed` loudly.
3. Shared-receipt over-charge warning and `Photo_Check_Failed` flag on the WO.
4. Invoice builder: v2 bills' linked hours/receipts not offered; `waiting_review` / `declined` bills not pickable. Tests; note; PR + staging twin.

### After the PRs
The staging run (Done #16) happens in this session, before handover. Staging twins must carry PR 1's commits so PR 2 and PR 3 never run against an old Worker. After Brett merges all three, and with his yes, add Oscar's vendor ID to `vendor_invoice_v2` (a Config row write, explain it first). Then the video (separate session): re-film Oscar's Spanish tutorial on staging the Nov 16-17 way (demo-video-skill, free open-source TTS, captions, TEST vendor; see project doc `claude/vendor-spanish-complete-and-video1-nov16.md`), plus a short Job Log + invoice video; after Oscar's version is good, add Eddie and make his English video.

## 6. Check your own work
- `node --check worker.js`; inline-script check of `vendor.html` and `index.html` (extract `<script>` blocks, `node --check`); `node --test test/*.test.mjs` all green; `node scripts/ui-check.mjs` pass; `node scripts/silent-failure-lint.mjs` at or below baseline (`scripts/silent-failure-baseline.json`).
- Run `ridgeco-validate` in a **separate fresh subagent** given only this brief and the PR diff (not your reasoning) before calling any PR ready; fix what it finds.
- Re-read Done #1-16 line by line and mark each proven (test name) or not.
- Write a **Not verified** list in each PR body (expected at least: real phone, native Spanish reading, real QuickBooks, real SMS delivery on prod).
- Money check: grep the vendor payloads and pages you changed for customer price, markup, margin fields; the firewall tests must pass.

## 7. Delivery, and if blocked
- Deliver: 3 PRs into `main` (numbers in the notes), each with a staging twin, each body listing what changed, Done lines proven, Not verified, and the plain-English "what clicking Merge does" for Brett. Do not merge. Update the Continuous Improvement project doc and `context/notes/` at the end (both, in sync). Add a Decision Inbox card (`brett332/data` `ops/decision-inbox.json`, follow its `_schema`, class C) asking Brett to merge PR 1, then 2, then 3, and one asking yes/no to switch Oscar on after the staging run.
- If blocked: never stop silently and never guess on money, auth or vendor-facing text. File a Decision Inbox card with the question and your recommended answer, finish everything not blocked, and say in the PR body what is waiting.

**Goal, once more:** one clear, step-by-step way for a vendor to build an invoice as they work and send it only when the job is truly done, priced from what was approved, with nothing billed twice and every increase waiting on Brett.
