# A deposit is not "Invoiced", and proposal finals reach Who To Pay: 2026-12-30, branch `fix/proposal-billing-stage-dec30`, PR to main (GATED, Brett merges), merged: no
## CURRENT
Brett (Dec 30, WO-1310): "the initial work order is marked as invoiced. But then the job is not invoiced until I go to the proposals page ... There's supposed to be a step in between where the deposit is invoiced".
**Causes found in live code and data**
1. `scopeProposalBillMilestones` (and the older `scopeProposalBook`) set the work order to Invoiced when the DEPOSIT was billed. The job looked finished on every screen while the vendor was working, his Complete was lost, and Review Bills offered "Already handled, clear" before the final was billed.
2. Billing the final changed nothing on the work order. It looked right only because of cause 1. A single-payment proposal (WO-1253) stayed on Complete for good.
3. Billing the final on the proposals page left the vendor's own invoice on Review Bills.
4. `qbPayables` read only the FIRST milestone, so no milestone final ever reached Who To Pay or the pay run, and those jobs never moved to Paid (WO-1246, WO-1253). WO-1227's final vendor bill has been open in QuickBooks since Oct 28.
**Brett's decisions (Dec 30)**: a billing label next to the status (not a new status); one proposal button on Review Bills; a proposal job is Paid only when the owner AND the vendor are fully paid; correct WO-1246, WO-1253 and WO-1227.
**What changed**
- The deposit never touches the status. A label says "Deposit invoiced, $X left to bill": blue while the work runs, red once it is done. Two new status filters and a "Final to bill (n)" button on Work Orders; a Proposal row with the bill button on the work order. Data: `proposalBillingSummaryRows` in `/hub-bootstrap` and `GET /scope-proposal/billing-summary`.
- When the last payment is billed: status Invoiced (read back, audited) and the vendor's waiting invoice leaves Review Bills, only if it is one invoice, same vendor, same amount, and every part of his share has a QuickBooks bill. Otherwise it stays and the result says why.
- Review Bills: a proposal job shows what is billed, what is left and "Bill the final $X", which opens that proposal with the final ticked (it never bills by itself). Normal billing is folded under "extra work". No bulk approve on those cards. A signed proposal left on a cancelled work order at the same address and vendor is named (WO-1154 / WO-1180).
- Who To Pay and the pay run list every billed proposal payment. One QuickBooks bill is never listed twice.
- The daily payment sync moves proposal jobs to Paid (both sides paid, work done) or Invoiced (all billed, work done). If the proposals or QuickBooks cannot be read it closes none of them, and the next run catches up.
- A vendor bill QuickBooks refused can now be finished from the proposals page ("Bill vendor share"); there was no way before. Undoing a final puts the status and the vendor's invoice back. Regular jobs are unchanged.
- "Final billing via Review Bills" lines with dollar amounts now go to Billing_Log, not Notes, which vendors, tenants and owners can read.
- The "add your schedule" text to a vendor waits while a signed job's deposit is unpaid (the wrong Invoiced status used to silence it by accident).
**After merge**: the next daily sync (or opening Who To Pay and saving) moves WO-1253 and WO-1246 to Paid if QuickBooks shows both sides paid; WO-1227 appears under Pay the vendor. No data was edited by hand.
## Known gaps
- Vendor texts: once a deposit is paid, a proposal job gets the same status and invoice reminders as any other job (before, the wrong status stopped them). The invoice reminder stops once his invoice is in.
- A job billed the normal way for LESS than the signed price (a discount) still shows "$X to bill" until it is marked Paid: the Hub cannot tell a discount from a small extra-work invoice.
- An invoice deleted by hand in QuickBooks leaves a review row that can hide the label on a proposal nothing was billed on; it still shows on Signed Proposals.
- The older roofing proposals (`/proposal/book`) still mark a job Invoiced at the first payment; that system has no final step.
- The label and Review Bills read the Hub's own record of what was billed, not QuickBooks.
- Overlaps PR #842 and claim W-12 in `qbPayables` and the Review Bills card.
- WO-1246 keeps an old review row pointing at a deleted invoice and bill (7969 / 7970); it shows as "unknown" on Who To Pay but no longer holds the job back.
## Independent review (Dec 30)
First pass FAILED: 1 critical and 5 important, all fixed with a test each. One invoice with two vendor bills listed only the first (the other could stay unpaid while the job closed); an unbilled proposal or a second proposal did not hold the job open; a job paid 100% up front closed while running; the vendor's invoice left Review Bills when only the final's share had a bill; Review Bills told Brett to clear a bill whose QuickBooks bill had failed; undoing a final left the new status behind. Also fixed: voided $0 bills counted as paid, a QuickBooks outage read as "nothing unpaid", clear and bulk buttons shown when the proposal check failed.
Second pass: 3 more, fixed with a test each. A QuickBooks error comes back as a normal answer with an error inside, so an outage still read as "nothing unpaid"; a proposal whose whole price was already invoiced the normal way never closed and invited a second invoice; "Bill vendor share" could make a second bill when the first was recorded only on the review record.
Third pass: PASS WITH NOTES (the two notes are the first two known gaps about discounts and deleted invoices).
## Pre-build gate
Shapes: `money list write endpoint ui job message`. B2: billed amounts are corrected as before (Edit amount before billing, QuickBooks after). B5 undo: the status can be set by hand; the retired vendor invoice stays on the work order. B9 / B12: nobody new is told anything; one vendor text is held longer. B14, B19: the preview on the proposals page is unchanged. B18: the vendor invoice stays when anything looks different. B26: no vendor-facing words added. B27: Work Orders, work order, Review Bills, Who To Pay, pay run. B31: no new numbers. C3: every failed read or write is on screen and in the failure ledger. C4: status and vendor invoice writes are read back. C5: fails closed (unreadable proposals close no job). C6 / C7: Hub only. C12: no backfill. D1: one extra batched Sheets read per Hub load and per Review Bills load; no extra QuickBooks calls except the two ids per final.
Companion actions included: failed-check message with Retry, filter, count button, link back to the proposal.
Silent-failure check: forced a Payment_Milestones outage (sync closes nothing and reports; the summary returns an error, not an empty list; the Hub loads and says it could not check) and a refused QuickBooks vendor bill (the vendor's invoice stays, the result says so, Who To Pay flags it).
## Late requests
Brett (Dec 30, during the build): why WO-1154 looks payable but not billed. Added the note on Review Bills for a proposal left on a cancelled work order.
## FEATURE_LOG
- A deposit or interim payment must NEVER change Work_Orders.Status. What is left to bill is a label (`proposalBillingSummaryRows`).
- Who To Pay must list every invoice a proposal created (`proposalInvoiceGroups`), and never the same QuickBooks bill twice.
- A job on a signed proposal closes only through `proposalPaidVerdict`. Unknown is never paid.
- Amounts never go in Work_Orders.Notes.
