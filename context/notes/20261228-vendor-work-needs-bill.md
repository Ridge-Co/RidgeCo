# Vendor work can never be invoiced as Brett's own time — 2026-12-28 — PR into main, head `fix/vendor-work-needs-bill-dec28` (rebased on main tip 0b62759), merged: no

## CURRENT
GATED (invoice approval, Who To Pay, one vendor text). Brett merges. Claim W-13.

What happened (WO-1224): an outside vendor logged hours over the job's max price, sent an estimate instead of an invoice, and the job was invoiced from
those hours as Brett's own wage. No QuickBooks vendor bill was made and Who To Pay said "nothing to pay". The live record was repaired by hand on Dec 28.

What changed
- `vendorWorkWithoutBill` (pure) + `vendorWorkData` + `vendorUnbilledBlock`: approving an invoice with no vendor bill is refused (409 `vendor_unbilled`) when an
  outside vendor has unbilled hours, an approved estimate, or a bill waiting on review. Single and bulk. A failed read refuses (503). Brett can say why no
  bill is owed; it is stored in `Invoice_Review.No_Vendor_Bill_Reason`. A job already approved just gets its existing row back.
- Invoice screen: an outside vendor's hours cannot be ticked as Brett's time and never count in the total. The false "in vendor bill" label is gone. Buttons
  create each person's bill from their own hours with the right vendor picked.
- `qbPayables`: such jobs, Hub bills that never reached QuickBooks, and Hub bills added after the owner was invoiced read `vendor bill missing` with a
  `missing_reason`. A failed check is a page warning.
- `approveEstimate`: on a finished job the vendor gets the new `vendor_estimate_approved_done` text, which asks for the invoice.
- `qbSendInvoice`: finishing a partly-sent row keeps the invoice number it already had.
- Review Bills: the search also lists already handled bills with their saved payment status (`/qb/ready` returns five more read-only fields).

Tests: `test/vendor-work-needs-bill.test.mjs` (50 checks, real functions over fakes); `time-to-bill` pin updated because the button moved into a helper; two approve-estimate harnesses now get `WOStatus`.
Rendered at phone width in a real browser with fake data. An independent review found the late-added-bill, declined-bill, already-approved and
own-hours-under-vendor gaps; all four are fixed and tested.
Not verified: staging, a real QuickBooks push, a real text.

Known gaps
- A job that has the main vendor's bill does not flag a SECOND vendor's or helper's unbilled hours at approval.
- A vendor with one bill who logs more hours later on the same job is not flagged.
- An add-on child job whose estimate sits on the child while the bill sits on the parent may ask for a reason.
- Attaching a late vendor bill to an invoice already sent still has no Hub button; approving it normally makes a second owner invoice (Who To Pay says so).

## Pre-build gate
Shapes: `money list message ui write`.
- B2 correct after sent: N (see last known gap). B5 undo: Y, existing withdraw / undo-send. B9 who hears: the vendor only, same text slot as before.
- B11 words: one plain text, no amounts. B13 / B14: unchanged gated sender, editable in Message_Templates. B15 reason: Y. B18 warn or block: block, it protects money, with a stated-reason way out.
Companion actions included: create-the-vendor's-bill buttons, handled-bill search.

## Silent-failure check
Every failed read refuses or warns on the page and is logged (`vendorUnbilledBlock`, `approveInvoiceReview:priorNoBill`, `qb_payables_vendor_work_read`). The handled-bill search shows an error with Retry.

## Late requests
- WO-1276: Review Bills found nothing for an approved bill. Added the handled-bill search.

## FEATURE_LOG
**[FL-20261228-vendor-work-needs-bill]** Regression rules: (1) an outside vendor's hours never count as Brett's time; (2) no bill-less approval while an outside vendor has unbilled work, unless a reason is stored;
(3) a read failure is never "no vendor owed"; (4) Who To Pay says "nothing to pay" only when no outside vendor is owed; voided duplicates, in-house and signed-proposal jobs stay unflagged; (5) resuming a partial send never blanks the invoice number.
Tests: `test/vendor-work-needs-bill.test.mjs`.
