# Who To Pay keeps old unpaid bills; vendor invoice description shown — Dec 14 2026 — PR into main, head `fix/who-to-pay-old-unpaid-and-vendor-desc` (cut from main tip 112ecd9), merged: no

## CURRENT
Two bugs found while reconciling Eddie Smith's open bills with Brett:

1. **Who To Pay dropped unpaid vendor bills after 90 days.** `/qb/payables?days=90` filtered Invoice_Review rows by Approved_Date only,
   so WO-1093 (Eddie Smith, bill 7607, $1,775, owner invoice 1665 paid, vendor unpaid; saved Payable_State "PAY THE VENDOR")
   vanished from the page at day 91. Now the window only hides rows whose last saved Payable_State is `vendor paid` or
   `nothing to pay`. Open, unknown and never-checked rows stay in however old. Every shown row still gets its state live from QuickBooks.
2. **The vendor's Invoice_Description was invisible in the Hub.** Vendors type "what I did" into the portal's Invoice Description box.
   The worker already leads the customer invoice line with it (buildLaborDescription), but the Review Bills card and both work order
   bill cards only showed private Notes, and the invoice memo box kept the work order's own text (the "isOurs" guard thought the
   first-drawn work order text was typed by Brett). Now: a labelled block "VENDOR'S DESCRIPTION, GOES ON THE INVOICE LINE" on all
   three cards, and the memo box swaps the first-drawn work order text for the composed vendor text. Text Brett typed is never overwritten.

Tests: new `test/payables-old-unpaid-and-vendor-desc.test.mjs` (15 checks, runs the real qbPayables against fakes; the 2 window checks
fail on main and pass here). Full suite locally: 363 files, 0 failing. `node --check` worker.js and the extracted index.html scripts: clean.
Live read before the build (Dec 14, Brett's Chrome): Review Bills had 8 cards; memo boxes for WO-1147/1195/1265 showed the work order
text while invComposeMemo returned the vendor text, which confirmed the cause.

NOT verified: staging. QuickBooks-reading path, so Brett merges (GATED). After merge: open Who To Pay and confirm WO-1093 appears as
PAY THE VENDOR; open Review Bills and confirm the blue "vendor's description" block on WO-1147.

Left open (not in this PR):
- Editing the memo box does not change the invoice line when the bill has a vendor description (the worker uses the bill's
  Invoice_Description first). Wording fixes therefore go on the bill's Invoice_Description. A proper "edit invoice wording" button is a follow-up.
- No way to split one flat vendor bill into two priced customer invoice lines (Brett wants WO-1007 split 60/40 sink vs dryer).

## Pre-build gate
Shapes: `list` `endpoint` `ui`. GATED (reads QuickBooks for Who To Pay), so Brett merges. Defaults taken: nothing fails silently (unchanged
error paths in qbPayables; empty description renders nothing), no new columns, no backfill, escaped output (renderVendorText). Gap: no edit control
for the invoice wording (listed under Left open). Dec 17: rebased onto main by update-branch; the #738 pins in test/vendor-invoice-v2-hub.test.mjs
re-pinned to this PR's versions of the four functions.

## Late requests
None.

## FEATURE_LOG
**[FL-20261214-who-to-pay-old-unpaid]** qbPayables candidate filter: inside the `days` window as before; outside it, a row is kept unless
its saved Payable_State is `vendor paid` or `nothing to pay` (case-insensitive). Active FALSE and rows without QB_Invoice_ID stay excluded.
Regression rule: a bill the owner paid must never fall off Who To Pay because of its age.
**[FL-20261214-vendor-invoice-desc-visible]** `irVendorInvoiceDescHtml(b)` renders a bill's Invoice_Description (escaped, [ES]/[EN] aware via
renderVendorText) on the Review Bills card and both work order bill cards; empty renders nothing. `invRefreshMemoDefault`: when the bill
has a vendor description, the first-drawn work order text (Invoice_Memo || Description) counts as auto text and is replaced by the composed memo.
