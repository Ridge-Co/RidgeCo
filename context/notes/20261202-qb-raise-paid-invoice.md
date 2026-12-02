# Raise a sent invoice that is paid or part-paid (Dec 2 2026)

Branch `feat/qb-raise-paid-invoice`. Brett's ask: when a receipt is applied to a work order whose invoice was already sent (and maybe paid), bring the customer's invoice up to match. Decision (Brett, Dec 2): edit the ORIGINAL invoice upward, not a second invoice. This replaces the idea of porting PR #163 (its Re-open refuses any invoice already sent, so it cannot do this).

## CURRENT
- Finding: `appendReceiptToInvoiceReview` already raises `Invoice_Review.Customer_Total` and flags the row (Repair_Flagged), but `qbRepairInvoice` then refused: QuickBooks total != row total (409), and any payment on the invoice (409). So "Repairable Invoices" could never push a raised total.
- `POST /qb/repair-invoice` takes new flags. `raise:true` previews (default) or applies (`apply:true`) a RAISE: it only ever increases the invoice (refuses when nothing to raise), allows a paid or part-paid invoice, refuses a credit/overpayment (balance below 0 or above total).
- Apply rewrites the lines (same rebuild as repair, sparse update), then reads QuickBooks back: total must be the new total and balance must be old balance + the increase (payments untouched). A mismatch is a 502 with `readback_mismatch`, a P1 softFail, the repair flag is KEPT and nothing is emailed.
- The customer is emailed ONLY when `send_email:true` (a separate button per invoice). A failed email is reported (P2 softFail + `email_error`), the raise still stands. Audit line `Invoice_Raised` on the work order.
- Without `raise`, behavior is unchanged except the two 409s now carry `needs_raise` / `has_payment` so the UI can offer the Raise preview.
- UI: `repairInvoice()` in index.html shows "Preview raising it", then the old/new totals, what was already paid, what the customer will owe, and two buttons: raise (no email) / raise and email.
- Not done on purpose: no automatic raise, no automatic email, nothing runs on a schedule. Staging with no sandbox QuickBooks creds stubs the write, so the apply path needs the sandbox creds to be exercised there.

## Pre-build gate
Shapes: ui write endpoint money message. Brett merges (money, customer email). Companion: preview first, explicit yes per invoice for the email.
- B13 will it send: email only on explicit `send_email:true`; QuickBooks sends it. B15 history: `Invoice_Raised` audit row. C9 GATED.

## Late requests
(none yet)

## FEATURE_LOG
- Repair Invoice `raise`: only increases; paid/part-paid allowed; read-back must show payments untouched; email is a separate explicit flag; overpaid/credit refused.

## Silent-failure check
Read-back mismatch, failed email and failed audit row each softFail (P1, P2, P3). No silent catch added.
