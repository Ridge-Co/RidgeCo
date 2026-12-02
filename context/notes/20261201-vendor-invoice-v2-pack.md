# Context Pack: one invoice workflow for vendors (Job Log + 4-step invoice) — Dec 1 2026

Risk: **GATED** (vendor pay, owner invoice wording, one new vendor text). Gate shapes: `ui` `write` `endpoint` `money` `message` `role`. Size: **L**, shipped as 3 PRs. Approach B, chosen by Brett.
Status: plan complete, all of Brett's questions answered Dec 1. Nothing built until Brett approves this pack. Mirror: Continuous Improvement project `claude/vendor-invoice-v2-context-pack-dec1.md`.

## 1. Goal and why
Brett (Dec 1): make creating an invoice in the vendor portal "much easier... one workflow". Today vendors are confused, bill for work they did not finish, and re-type numbers. He wants it "very clear": a red flag until photos and task-list items are done, then a choice of hourly or flat, flat pre-filled from the approved estimate, a prompt to review every estimate item so "10 items, did 8, billed full price" cannot happen. Vendors build the invoice as they go (several visits with dates and what was done, receipts with the photo uploaded right there, truck stock). Same flow in the Hub; Brett's own time stays a separate log. Priority: service delivery and vendor reliability, and stops overpayment.

## 2. Who and where
Vendors on phones (Oscar: Spanish; Eddie: English; Cesar and others later). Brett in the Hub (Chromebook/phone). Owners only see the resulting invoice. Every new vendor-readable string needs Spanish.

## 3. What exists today (live main, commit 80a4c42)
- `vendor.html` has three disconnected money places: card "MY TIME" (`renderVendorTimeSection`, `/time-entry/add`), card "PURCHASE RECEIPTS" (`renderVendorReceipts`, `/receipt/add`, photo to WO attachments only), and the "SUBMIT INVOICE" modal (`_openBillModalReal`: typed hours, flat, truck stock, own receipt rows, `/vendor-bill/add`). The modal pulls nothing from the card.
- Gates already in place (reuse): checklist block (`openBillModal`), complete-first and `missingForBill` (`vendor-job-order.js`), max price (`woCeilingFor`, `billMaxCheck`), `billOverageWarning`, guided review (`startBillReviewFlow`, `showBillFinalReview`).
- Double-charge bug: the vendor portal never sends `time_entry_ids`, so vendor hours never get `Bill_ID` (`linkTimeEntriesToBill` ~3619); the Hub invoice builder (`loadInvoiceTime` ~10595) lists them as billable and one tick adds them on top of the vendor's bill.
- Hub: "Enter a vendor bill" (`hubBillHtml` ~9708, `hubBillSubmit`), `hubBillUseLoggedTime`, Time Tracking, supervision tick; `hubBillNeeds` gates the Hub panel.
- Estimates are `{desc, amount}` lines only. Vendor home 1a gives each card a "Send invoice" button; this build is the planned Phase 1c invoice.
- Spanish guard test passes on main; leftovers are Worker-side.
- Check for overlap: open PRs #672 (receipt split), #202 (back-charges), #9 (Invoice Submitted status).

## 4. Decisions
| # | Decision | Tag |
|---|---|---|
| D1 | Flat: every approved estimate item ticked Done; any not done blocks with a bold red message naming the item; "Message Brett" and "Propose a new estimate" always offered. | STATED |
| D2 | Flat pre-fills from the approved estimate. Lower allowed. Raising (or hourly over the ceiling) needs a reason and saves as Waiting on Brett (not sent, not payable). Brett: Approve / Decline with a note. Vendor sees the decision in the portal and gets one text in their language. "Lower to the max" stays. | STATED |
| D3 | Hourly: estimate total is the ceiling. No estimated-hours field in this build. | STATED |
| D4 | One type per invoice; extra time on a flat job goes through a new estimate. | STATED |
| D5 | Hourly hours = sum of logged visits, no hours box; on submit every included visit and receipt is linked to the bill. | STATED |
| D6 | Visit types (Labor, Travel, Materials Run, Measurement / Quote, Other) bill at the vendor's rate; "what I did" required. | STATED |
| D7 | Receipt entry: photo, store, receipt total, charge to this job (<= total), who paid; photo uploaded in the entry and shown in the WO's internal receipt photos. Same photo charged across jobs above its total -> Hub warning. | STATED |
| D8 | Photos: 1 before and 1 after; one may be skipped with a reason and note; never both; none = blocked. | STATED |
| D9 | Brett's Time Tracking stays separate; Hub "Enter a vendor bill" gets the same steps; his time on delegated jobs ticked on top as today; Hub shows the red list with "Save anyway". | STATED + DEFAULT |
| D10 | Per-vendor switch; Oscar first, then Eddie; others unchanged. | STATED |
| D11 | On switch, unbilled time and receipts on open jobs appear in the Job Log; old vendor time on a WO where that vendor has a live bill shows as billed, never offered. | STATED |
| D12 | Worker enforces the same rules on `/vendor-bill/add` for v2 vendors only; refusals carry `error_es`. | STATED |
| D13 | After ship: re-film Oscar's Spanish video on staging the Nov 16-17 way (demo-video-skill, free TTS, captions, TEST vendor) plus a Job Log + invoice video; then Eddie and an English video. | STATED |
| D14 | Switch = Config key `vendor_invoice_v2` (vendor IDs), returned on `/vendor-workorders`, not the login response. | MY CALL |
| D15 | Truck stock: Job Log entry held on the device until sent ("not sent yet"), stored on `Vendor_Bills.Truck_Desc/Truck_Stock`; never in the Receipts tab. | MY CALL |
| D16 | Over the ceiling: "Lower to the max" or "Ask Brett for more" (reason). "Propose a new estimate" stays. | MY CALL |
| D17 | Old-bill matching: vendor entry without Bill_ID counts as billed if that vendor has a live bill on the WO dated on/after the entry date (date compare); computed with `Billed_Bill_ID` (~3655); no backfill. | MY CALL |
| D18 | v2 ceiling: with no `Max_Price`, the newest approved estimate total is the ceiling, checked against the whole total. Non-v2 unchanged. | STATED |
| D19 | Flat includes materials. Ridge Co card receipts still logged; a "my own money" receipt on a flat job goes to Waiting on Brett. | STATED |
| D20 | Vendor can edit a sent invoice until Brett reviews it; edit replaces the bill and re-links hours/receipts; locked after review. | STATED |
| D21 | Before photo required on v2. Skip reasons: today's list (hidden, tenant said no, phone problem, other). Photo list will not load: "Try again", then "Send anyway" flagged for Brett. | STATED |
| D22 | Approve and Decline only; "Approve and ask the owner" is a follow-up. | STATED |

## Builder notes (fresh-reader check, Dec 1)
- Ceiling = `woMaxCeiling` (worker ~13040): 0 with no Max_Price; else max(Max_Price, newest approved estimate) vs whole Total; `maxPriceGateResponse` (~13063) 409 `over_max` becomes a Waiting-on-Brett save for v2.
- Receipt photo columns exist (`Receipts.Source_File_ID/URL`, Attachments row with `Receipt_ID`, `addReceipt` ~3769-3800).
- Receipts billed via `Invoice_Review.Own_Material_IDs` (`listBilledReceipts` ~3676) and `Vendor_Bills.Receipts_JSON`. MY CALL: bill stores `Receipt_IDs`; Receipts_JSON built from those rows; billing readers skip IDs inside a live bill. About 49 Receipts readers: touch only billing ones.
- Waiting on Brett = new `Vendor_Bills.Status` `waiting_review`. Guard: Review Bills `/vendor-bills?status=submitted` (index ~13240), invoice builder newest-bill pick (~10778), `approveInvoiceReview` (~15158), digest (~24080). Pay run / Who To Pay read Invoice_Review (~35525); QB bills only after approval (~40681, 41188, 41644).
- D12 rules only for v2 vendors (gates ~14401 and ~3223 also serve share links).
- Waiting or declined bills count as live for the hours lock.
- `listTimeEntries` returns `[]` on error (~3668): make it a visible error.
- One helper maps `company_card|vendor_reimburse` to `account|reimburse`.
- Estimate Done ticks on the bill (`Estimate_Items_JSON`), newest approved estimate by Version.
- Existing bug fixed by D20: changed re-submit creates a second bill (pattern `editVendorBillReceipts` ~14680).

## 5. Hard lines
Nothing fails silently; vendors never see customer price/markup (money firewall test); no cron; no pasted credentials; free tiers; `ensureColumns`; verified money writes; GATED, Brett merges each PR. Non-goals: background uploads, estimate hourly type, owner screens, QB bill format, scope-proposal invoices. Anti-goals: second bill per job, hours charged twice, Waiting-on-Brett bill paid or sent to QB.

## 6. Failure looks like
Waiting bill paid or sent to QB; hours/receipts counted twice; vendor stuck with no way forward; Cesar's screen changes; English in Oscar's screens; receipt photo looks attached but is not; decision text sent twice, wrong language, or not sent with no record.

## 7. Approaches
A modal-only (rejected: keeps three places). **B chosen.** C live draft record (later, if ever).

## 8. Build order and checks
PR 1 Worker (GATED): links, receipt total/charge columns and `Receipt_IDs`, server rules, `waiting_review` with reason, review endpoint + one vendor text, D11/D17, `vendor_invoice_v2` flag, money-out guards.
PR 2 Vendor portal (behind switch): Job Log, Create invoice steps 1-4, red blocks, Done ticks, photo skip picker, Spanish.
PR 3 Hub: same steps with "Save anyway", increase review card (WO + Needs Attention), shared-receipt warning.
Then staging, Oscar on, Spanish check, video, Eddie.
Checks: (1) hourly total = sum of visits x rate, no hours box; (2) flat with an unticked item blocked in page and Worker (`error_es`); (3) raised -> `waiting_review`, absent from pay run / Who To Pay / invoice builder / QB; Approve -> submitted; Decline -> back with note; exactly one vendor text per decision in their language; (4) linked visits and receipts not offered again; (5) old vendor time on a billed WO shown as billed; (6) charge > receipt total refused; reimbursed receipt without image blocks; cross-job over-charge warning; (7) no photo blocked, one skipped ok, both refused; (8) non-v2 vendor gets the current modal byte for byte; (9) Spanish, money firewall, silent-failure lint, full suite green; (10) staging end to end on a TEST- WO as Spanish and English vendors at 412 px.

## 9. Words
Job Log, visit, receipt total, charge to this job, truck stock, Create invoice, Waiting on Brett, Approve / Decline.

## 10. Open items and manual steps
Follow-up: owner approval card for bill increases. Check #672 and #202 overlap. Brett: merge PR 1-3 (explained first); say yes to adding Oscar to `vendor_invoice_v2`; one phone check; approve the video.

## CURRENT
Plan approved by Brett Dec 1 2026 19:45 ET. The build brief that supersedes this pack is `context/VENDOR_INVOICE_V2_BUILD_BRIEF_v1.0.md` (goldfish-checked; adds D23-D28 and the task-by-task plan). Build from the brief, not this note. No code changed.
## Pre-build gate
Shapes: ui write endpoint money message role. Questions asked 24, settled by defaults, memory or repo 14. Reader-checked Dec 1.
## Late requests
(none yet)
## FEATURE_LOG
(added with PR 1)
