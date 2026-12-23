# Queue #388: trash photo uploads stop logging a false drive_folder_fallback — 2026-12-22 — branch `fix/queue-388-trash-folder-fallback` (cut from main tip e9b1ec1), PR to main (number in the PR), merged: no
## CURRENT
Every trash.html photo batch sends `wo_id TRASH-<Trash_Properties id>` to `/create-upload-session`. `drivePropertyFolder` looked that id up in Work_Orders, never found it, and wrote a `drive_folder_fallback` Success FALSE row even though the upload worked. Now an id that starts with `TRASH-` resolves through the sheet's `Trash_Properties.Label` (read only), reuses or creates the folder named by that label (same folder as before, with the browser-spelling guard), and writes no telemetry row. An id not on the tab, a blank label or a failed Trash_Properties read still falls back and logs exactly one row with the real reason.
Verified: `node test/drive-property-folder.test.mjs` (32 checks; 11 new, mutation check: removing the trash branch fails 7), drive-std-filename, trash-add-photos, silent-failure-lint, house-style-lint, full suite on the PR head (see PR).
NOT verified: staging with a TEST- trash property and a real Drive upload; the post-merge read-back of `/ops-telemetry?days=7` (needs a week of traffic). Selftest half of #388 is #386; close #388 when both are merged and the read-back passes.
Other failing job types seen in telemetry and left alone on purpose (real findings, hiding them would break no-silent-failures): `scheduler_job` (deposit sweep, scope 17 WO-1310 has no deposit invoice 24 h after signing), `wo_scope_denied`, single `insp_booking`, `proposal_owner_sms`, `sheets_quota_busy`.
## Pre-build gate
Shapes: `external` (Drive), `read`. Nobody was available to ask (scheduled run), so every item took its default.
Items that are N (known gaps):
- Store a Drive folder id on Trash_Properties: N. Needs ensureColumns on a live tab (GATED); the name lookup is what these uploads always did.
- Link trash properties to Properties so photos land in the real property folder: N. Changes where files go; needs Brett's mapping.
- Staging smoke with a TEST- trash property: N in this run (pure branch plus a fake-Drive test); said plainly in the PR.
Defaults taken (brief questions): no folder id column; no link to Properties; per-job health (not the overall rate) is the bar for closing #388; other failing job types left alone.
Standing parameters: C2 no cron; C3 silent-failure line in the PR; C4 no write added; C17 no ensureColumns/ensureTab added; no money, QuickBooks, text, login or portal change; no ui change.
Companion actions included: parity guard so a second folder is not made when the browser spelled the label differently; real fallbacks (unknown trash id, blank label, failed read, every non-trash case) still log exactly one row.
## Late requests
None yet.
## FEATURE_LOG
**[FL-20261222-q388-trash-folder]** `drive_folder_fallback` means a real unresolved property. Trash uploads (`wo_id` starting `TRASH-`) resolve through `Trash_Properties.Label` and never log it. Regression rules: (1) only ids that START with `TRASH-` take the trash branch; (2) the trash branch only reads Trash_Properties, never writes it and never shares a folder; (3) an unresolvable trash id, a blank label or a failed read still logs one fallback row with the reason; (4) WO uploads keep the unchanged property path.
