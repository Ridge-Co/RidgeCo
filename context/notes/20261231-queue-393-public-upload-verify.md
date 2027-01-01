# Queue #393: public upload-log doors verify the Drive file and ignore caller links (Dec 31 2026), head `queue-393-public-upload-verify`, merged: no

## CURRENT
The two PUBLIC upload-log doors (`/wo/shared/log-attachment`, `/fix/log-attachment`) no longer take the file link, the file's folder or the work order's folder link from the caller. New `publicUploadVerifyFile` asks Drive: the file must be under 24 hours old, not trashed, not a folder, carry a name this link's upload session creates for THIS work order (`<date>_WO-<id>_<type>_<time>-<4>.<ext>`, or `FixCheck-<row>-...` and an image for the fix door), and sit in the work order's own folder (or Before Photos / After + Receipts inside it), never under `_Internal — Vendor Bills`. The file link, name and folder link logged come from Drive. The work order's `Drive_Folder_URL` is set only when it is empty. A refusal is a 403 with an English and Spanish message and one `public_upload_refused` Ops_Telemetry row. `woSharedUploadSession` no longer passes the client's `folder_id` / `folder_url`. `wo.html` now shows a refused photo as a warning (it used to ignore the answer). `logAttachment` is unchanged.
Tests: new test/public-upload-verify.test.mjs (35 checks, fake Drive); test/fix-check.test.mjs +6 checks (243 total); test/drive-std-filename.test.mjs one wiring pin updated (verified name); shared-link-file-type unchanged and passing. Mutation checks: posted folder link passed through again = 3 failures; name rule removed = 5 failures.
Read-only check (Dec 31, production /workorders, 292 rows): 150 work orders have a folder link and none starts with anything other than https://drive.google.com/, so no planted link was found. Nothing was edited.
Not verified: a real Drive call (fake Drive only), staging, a real phone upload through wo.html or fix-check.html. First check after merge: add a photo through a TEST work order's share link; the row and the folder link should appear, and Ops_Telemetry should show no `public_upload_refused`.
Phase 2 (not built, file as a row): the signed-in `/log-attachment` and `/upload/attach` still take the folder link and file id from the browser.

## Pre-build gate
Shapes: `public-route` `auth` `drive-share` (two public write doors tightened; one vendor-facing page line changed; no new tab, column, text, money or job).
Items that are N or partly (known gaps):
- B26 Spanish: the refusal text is bilingual in one string (server) and shown by wo.html and fix-check.html as is; no other vendor-facing text added.
- B31 Settings, not constants: N. The 24-hour limit is a constant (`PUBLIC_UPLOAD_MAX_AGE_MS`).
- B27 other places to look: the signed-in door is Phase 2 (above).
- D10 scheduled job, D11 secret: n/a.
Defaults taken (brief QUESTIONS): Q1 never overwrite an existing folder link from a public door; Q2 signed-in doors left for Phase 2; Q3 refusal wording as in the brief, English / Spanish; Q4 24 hours; Q5 no live edits, read-only list in CURRENT above (none found).
Companion actions included: undo (revert the PR; no schema or data change); C2 no cron; C3 silent failure (every refusal writes telemetry and the page shows it; a failed telemetry write goes to softFail / fuTelemetry warnings); C9 GATED (public routes, sharing, invoice link); C12 no backfill; C17 no new column, no ensureTab.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261231-public-upload-log-verify]** Public upload-log doors never take a folder link, file link or unverified file id from the caller. A file is logged and shared only after Drive confirms its name, age, type and folder; the work order folder link is set only when empty and only from a verified file. Tests: test/public-upload-verify.test.mjs, test/fix-check.test.mjs.
