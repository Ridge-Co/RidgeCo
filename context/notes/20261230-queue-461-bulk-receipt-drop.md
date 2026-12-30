# Queue #461: bulk receipt drop on the Receipt Reconciler page (Dec 30 2026), Phase 1 of 1

## CURRENT
**Status: built on branch `feat/queue-461-bulk-receipt-drop` (cut from main tip 7542f8b). PR into `main` once opened; see the PR for its number and whether the Hub's risk check called it SAFE or GATED.**

- What it adds: a "Drop many receipts" button on `receipt-reconciler.html`. Pick any number of photos or PDFs (up to 20 MB each); the page uploads them one at a time into the same "Receipts and Invoices" Drive inbox the daily scan reads, names any file that fails with the reason and a Retry button, then runs the existing Scan now loop once.
- New admin-only route `POST /receipt-recon/inbox-upload-session` (`receiptReconInboxUploadSession`, helper `receiptReconInboxFolder`, checker `receiptInboxUploadCheck`). It only opens a Drive resumable upload; it writes nothing to any Sheet.
- Not touched: `receiptReconScan` (cap of 10, rescan guard, duplicate checks), the statement importer, confirm and skip flows, `createUploadSession`.
- Test: `test/receipt-inbox-upload.test.mjs`.

## Pre-build gate
Shapes: `endpoint` `ui` `external` `write` `photo` `list`. Scheduled run, nobody to ask, so every item took its default; defaults taken are in the PR body.

Items that are N or partly N (known gaps):
- B20 Voice dictation: N. The page has no free-text box; a file picker only.
- B22 Photos: what is missing or doubled: partly. A file already scanned before is caught by the existing rescan guard; a file that fails to upload is named on screen; there is no "expected N receipts" count.
- B26 Spanish: N on purpose. Admin page, Brett only (brief default).
- B27 Where else will he look: N. The upload result shows on the Reconciler page only; the scan result and pending queue show where they always did.
- B31 Settings, not constants: partly. The 20 MB limit is a constant on both sides (page and Worker); the inbox folder is already a setting (`receipt_recon_folder_id`) and this route reads the same one.
- D9 Staging cannot prove it: the staging Hub may point at the live inbox; no real-looking file was uploaded from this run (see PR "Not verified").

Defaults taken: Q1 straight into the inbox folder (no dated subfolder; `receiptReconScan` lists that one folder, a subfolder would be skipped); Q2 scan right after the drop through the existing `scanNow` loop; Q3 no cap on file count, 20 MB each, sequential uploads.

Companion actions included: B24/B25 admin-only (not in PUBLIC_PATHS, ROLE_SCOPES, HUB_PROD_WRITE_PATHS or HUB_TEST_WRITE_PATHS; a test pins it); B32 loading ("Uploading N of M"), empty (nothing happens on a cancelled picker) and retry-able error states, a failed upload is never shown as success; B33 44px touch target, no `capture` attribute so the phone gallery allows multi-select; B21 originals kept with their own file names; D4 the 20 MB limit is checked in the page and again in the Worker, and the message says 20 MB; C3 every failure is shown on screen, reported through `hubReportFailure` (page) or `softFail` (Worker); C4 n/a for Sheets (nothing written); a Drive upload is confirmed by the file id Drive returns, not by the PUT alone; C5 fail-closed: if settings cannot be read the upload is not started, so a file can never land in a folder the scan does not read; C9 expected SAFE (admin-only, additive, no QuickBooks, texts or personal data, no schema change); C11 additive, nothing changes until Brett taps the new button; C12 no existing data touched; C17 no new columns.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261230-queue-461]** Bulk receipt drop. `POST /receipt-recon/inbox-upload-session` (admin only) opens a Drive upload into the receipt inbox folder; `receipt-reconciler.html` gets "Drop many receipts". Regression rules:
1. **The upload folder must stay the scan's folder.** `receiptReconInboxFolder` keeps the same order as `receiptReconScan`: Config `receipt_recon_folder_id`, env `RECEIPT_RECON_FOLDER_ID`, `RECEIPT_RECON_FOLDER_ID_DEFAULT`. Change one, change both (the test compares them).
2. **Fail closed on settings.** If settings cannot be read the route refuses (500) rather than guessing a folder.
3. **Never reuse `createUploadSession` for this**; it only targets property and work order folders.
4. **The route stays out of PUBLIC_PATHS, ROLE_SCOPES and the Hub write lists.**
Tests: `test/receipt-inbox-upload.test.mjs`.
