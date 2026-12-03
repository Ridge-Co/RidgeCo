# Vendor invoice v2, PR 1 of 3: the Worker (Dec 1 2026)

Brief: `context/VENDOR_INVOICE_V2_BUILD_BRIEF_v1.0.md` (plan PR #679). Branch `feat/vendor-invoice-v2-worker`. PR 2 (vendor portal) and PR 3 (Hub) build on this one.

## CURRENT
- New per-vendor switch: Config `vendor_invoice_v2` = comma list of vendor IDs. Blank or missing = nobody; every vendor not listed gets today's `/vendor-bill/add` unchanged. `/vendor-workorders` now returns `invoice_v2` true/false on each job (the login response is untouched).
- For a listed vendor `/vendor-bill/add` runs the v2 rules and recomputes every total on the server: hours x that visit's rate (vendor's rate if the visit has none), own-money receipts, truck stock, or the flat price. A page total that disagrees is refused (422, reload).
- Rules (Done #2, #3, #5, #8, #9): job complete, checklist done, before + after photos (one side may be skipped with a reason and note, never both, never none), what-I-did at least 10 characters, own-money receipt needs its picture, flat needs an approved estimate with every line ticked Done. Raising a flat price, going over the ceiling, or an own-money receipt on a flat job saves as `waiting_review` and needs a typed reason. Ceiling = `Max_Price` raised to the newest approved estimate if higher; no `Max_Price` = the estimate total; neither = no ceiling.
- Hours and receipts are linked on send (`Time_Entries.Bill_ID`, `Vendor_Bills.Receipt_IDs`). The same hour or receipt on two live bills is refused (409). A double tap returns the first bill. If linking or the re-read fails the new bill is voided and a P1 row is written (D26).
- New routes: `/vendor-bill/replace` (edit in place while submitted, waiting_review or declined; locked after Approve or once in Invoice_Review), `/vendor-bill/withdraw` (declined only), `/vendor-bill/review` (admin only: approve = submitted, decline = declined + note; one text to the vendor per decision; a second call changes and sends nothing).
- Old vendor time with no `Bill_ID`, where the same vendor has a live OLD-style bill on the job dated on or after the entry (Eastern days), reads as billed in `listTimeEntries`. `listTimeEntries` now returns an error (500, `error_es`) instead of `[]` on a failed read (D25).
- `addReceipt` takes `receipt_total` (new `Receipts.Receipt_Total` column) and refuses a charge above it. `/receipts-billed` skips receipts inside a live bill. `/receipts` for an admin adds `Shared_Photo_Warning` where one photo is charged across jobs for more than its total.
- Template names (builder's call): `vendor_bill_review_approved`, `vendor_bill_review_declined`. EN: "Hi {FirstName}, Ridge Co approved your invoice for work order {WO} at {Location}." / "Hi {FirstName}, Ridge Co did not approve your invoice for work order {WO} at {Location}. Open your portal to read the note." (Shortened after the independent review: approve must not promise payment, and a Spanish text with accents is sent as UCS-2, 70 characters a piece.) Spanish is translated by the existing sender; not checked by a native speaker.
- Independent review (ridgeco-validate, fresh agent) fixes made: a flat-invoice double tap now returns the first bill (and a concurrent second tap backs itself out before linking anything); an edit links the new hours before releasing dropped ones and puts both back on failure; Review re-reads the bill right before writing; a v2 vendor's pay rate is forced from the Vendors record (a visit rate typed on the page is ignored; no rate set = refused with Spanish); approving a waiting bill, or an edit that lands on submitted, now runs the QuickBooks vendor match and the received email; Created_Date is the Eastern day; a withdraw retry releases leftover hours.
- OPEN, for Brett (not changed): Ridge Co company-card receipts picked on a v2 invoice are stored in Receipt_IDs, so the Hub invoice builder treats them as already billed to a vendor and does not offer them for the customer invoice. Brief Done #6 says "every included receipt". Yes = keep as built (risk: card purchases are not offered to bill the customer). No = only own-money receipts count as billed. Not decided here.
- New Vendor_Bills columns (ensureColumns): Receipt_IDs, Estimate_Items_JSON, Increase_Reason, Review_Decision, Review_Note, Reviewed_At, Photo_Skip_JSON, Photo_Check_Failed (plus Submitted_At, Receipts_Reimburse_Total, Invoice_Description if absent).

### Every reader of Vendor_Bills status (brief PR 1 task 8)
| Reader | Treats waiting_review / declined |
|---|---|
| `approveInvoiceReview`, `approveInvoiceReviewBulk` | refused (409 / per-row error `bill_not_approvable`) unless live and submitted/reviewed/blank |
| `qbSendInvoice`, `qbSendCombinedInvoice` | refused (`bill_not_sendable`); nothing goes to QuickBooks |
| `qbVendorReconcile`, `qbLinkVendorBills` (`vendorBillBillable`) | excluded |
| `vendorPerformance` | excluded |
| `vendorBillsTruckStock`, `vendorBillExistsForWO` | declined excluded (waiting_review still reads as existing, so a second bill is not started) |
| `editVendorBillReceipts`, `moveVendorBillToNewWO` | refused with a clear error; edit goes through replace |
| Review Bills (`/vendor-bills?status=submitted`), digest, invoice builder pick, pay run, Who To Pay | already filter on `submitted` or on Invoice_Review rows; a waiting bill has no Invoice_Review row. Proven by the end-to-end test (declined bill cannot be approved). Hub screens that list bills are PR 3. |
Judgment calls: a blank status is treated as legacy `submitted` in the guards (brief says refuse anything not submitted/reviewed; a blank row is how old bills look). Declining a bill that was never approved needs no Invoice_Review change.

## Pre-build gate
Shapes: ui write endpoint money message role (this PR has no ui; the portal and Hub are PR 2 and PR 3).
- B9 who hears about it: vendor only, one text per decision, never the owner or tenant. Default kept.
- B13 will it send: the decision text goes through `notifyVendorTemplated` (opt-out, quiet hours, test mode); a held or failed text is logged P1 and shown in the response as `sms_failed`; Hub display is PR 3.
- B15 history: who/when/note kept on the bill (Review_Decision, Review_Note, Reviewed_At). Old values are not kept for a replace (N, known gap; the bill row is rewritten in place).
- B27 where else: Hub increase card, Needs Attention and the builder lists are PR 3 (N here).
- C9 GATED (money, vendor text, new routes). Brett merges.
- C12 existing data: nothing is backfilled; old bills have a blank Estimate_Items_JSON so they never read as v2.
Companion actions included: edit in place (replace), withdraw, approve/decline with note, double-tap protection, rollback on a failed link.

## Late requests
(none yet)

## FEATURE_LOG
- Vendor invoice v2 Worker (Dec 1 2026): rules, linking, replace/withdraw/review, old-time-reads-as-billed, money-out guards. Per-vendor switch OFF by default. Tests: `test/vendor-invoice-v2.test.mjs`, `test/vendor-invoice-v2-e2e.test.mjs`.

## Silent-failure check
Every new catch reports: failed Config read (fetchConfig P1) reads as "not listed"; photo list failure P1 and the vendor must retry (or Send anyway from PR 2); rate missing P2; link or verify failure P1 with rollback (P0 if the rollback itself fails); review write failure P1 and no text sent; failed decision text P1 and `sms_failed`; shared-receipt scan P2; listTimeEntries failure P1 and a visible 500. The one `silent-ok` is the confirmation email, which reports its own failure at P0.
