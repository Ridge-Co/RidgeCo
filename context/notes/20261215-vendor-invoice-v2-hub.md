# Vendor invoice v2, PR 3 of 3: the Hub (review card, Needs Attention, invoice builder, v2 bill entry) — Dec 15 2026 — PR #744 into main, head `feat/vendor-invoice-v2-hub` (stacked on `feat/vendor-invoice-v2-portal`, PR #742, which was cut from main tip 3f8ac6e4), merged: no

Brief: `context/VENDOR_INVOICE_V2_BUILD_BRIEF_v1.0.md` (PR 3 section) plus Brett's Dec 15 update on Ops_Build_Queue row 382. **Stacked on PR #742 (unmerged):** merge #742 first; this PR then shows only its own changes.

## CURRENT
- New `hub-invoice-v2.js` (loaded by index.html and failures.html after `vendor-invoice.js`, whose pure helpers it reuses so the Hub and the portal add up an invoice the same way).
- **Work order:** above "Enter a vendor bill", a "Waiting on Brett" card for every v2 invoice that waits: why (flat price above the estimate, total above the most the job may cost, own-money receipts on a flat job, **Both photos skipped** with both reasons), the vendor's reason, what they did, and Approve / Decline with a note (calls `/vendor-bill/review`, PR 1). The result says whether the vendor was texted; a text that did not go out is shown in red and is not retried. Also on the work order: a declined invoice and your note, "Photos were not checked" (the vendor used Send anyway), and one receipt photo charged on several jobs for more than its total.
- **Needs Attention (failures.html):** "Vendor invoices waiting on you (n)" at the top, same card, same buttons.
- **Invoice builder:** a bill that is Waiting on Brett or Declined is never priced (`loadVendorBillForInvoice` skips it and says why). Hours and receipts linked to a v2 bill were already not offered (PR 1: `Billed_Bill_ID`, `/receipts-billed`).
- **Enter a vendor bill:** when the vendor picked is in Config `vendor_invoice_v2`, the old fields are hidden and a four-section panel built from that vendor's Job Log takes their place (1 are they done, 2 hourly from their visits or flat with estimate Done ticks, 3 their receipts + truck stock, 4 review). Save posts a v2 hub bill (`Entered_By: hub`, `invoice_v2: true`); a refusal shows the red list and a **Save anyway** button (`save_anyway`, PR 1). Brett's own entries never wait on himself (PR 1). Builder's call: only for v2 vendors; everyone else keeps today's form. Nothing is read until the panel is opened.
- UI check fix carried here: main already scored all-caps-body 8 against the baseline 7 since #732 (6d54c498, the owner edit modal's approval-limit hint is inside an uppercase label). The hint span now sets `text-transform:none`, back to 7. Found by running the pinned detector (impeccable 4.9.2) on main's index.html.
- Not touched (open PR #738 edits them): `openWODetail`, `renderIRCard`, `voidVendorBill`, `invRefreshMemoDefault` (test pins them to main).
- Staging twin: test-only PR (see PR #744), not the path to main; not merged by this session. Not verified: staging run (twin not merged by this session), the Hub screens in the real index.html in a browser (the review card and Needs Attention list were rendered in Chromium at 412 and 1366 from a mock page with the real scripts), real SMS on a decision.

## Pre-build gate
Shapes: ui write money message role.
- A1-A4: Hub page (12px allowed for dense cells); review card buttons 44px, note box 16px. `ui-check.mjs index.html failures.html` PASS.
- B9 / B13: one vendor text per decision is PR 1's `/vendor-bill/review`; this PR only shows the result, loudly when it failed.
- B27 where else: work order, Needs Attention, invoice builder: all three in this PR.
- C9 GATED. Brett merges.
Companion actions included: decline needs a note (the vendor reads it), Save anyway, failed-text warning, Retry on every failed load.

## Late requests
### Late requests: validator fixes (Dec 15 2026)
This branch carries PR 2's validator fixes (same commits re-applied, still stacked on #742) plus the Hub side:
- 1 (Hub callers of `/vendor-bills`, which now answers a failed read with a 500 error instead of `[]`): Split's reassign list, the invoice builder's vendor-bill box ("No bill on this job yet." only on a real empty list, else a red line with Retry), Review Bills (the existing "Error loading bills" line, never "No vendor bills pending review"), and Bulk void (a WO whose bills could not be read is skipped with that reason, never voided as bill-free). Left alone on purpose: `openWODetail` and `voidVendorBill` (open PR #738 edits them; the test pins them to main). In `openWODetail` a failed read still shows no bill box; `voidVendorBill` re-reads and the Worker re-checks. Follow-up after #738 lands.
- 5: `HubInvoiceV2.mountWO` reads only the bills (the work order screen's own cached read) and the cached `/config`. `/estimates` and `/receipts` are read only when the WO's vendor is on `vendor_invoice_v2` or a live v2 invoice is already on the job. A failed `/config` read falls back to the bills check and shows a red line. Test: no `/estimates` or `/receipts` call for a non-v2 vendor with no v2 bills; extras for a v2 vendor or an existing v2 invoice; red line on a failed config read.

## FEATURE_LOG
**[FL-20261215-vendor-invoice-v2-hub]** Hub side of vendor invoice v2: review card (Approve / Decline with note, both photo-skip reasons shown, failed vendor text shown) on the work order and in Needs Attention; waiting / declined bills never priced by the invoice builder; v2 bill entry with Save anyway. Regression rules: `HubInvoiceV2.billPickable` gates `loadVendorBillForInvoice`; the functions open PR #738 edits stay untouched. Tests: `test/vendor-invoice-v2-hub.test.mjs`.

## Silent-failure check
Every load shows what failed with Retry (never an empty box that reads as "nothing waiting"); a decision that did not save says "Not saved ... Nothing was sent"; a decision whose text failed says so in red; the one `silent-ok` is an unreadable Photo_Skip_JSON cell, which is shown to Brett as its raw text. `node scripts/silent-failure-lint.mjs`: pass, none new.
