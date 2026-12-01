# After-photo skip (PR 1 of 3, WO Silent mode build) — Nov 30 2026

Brief: `context/WO_SILENT_MODE_PHOTO_SKIP_BUILD_BRIEF_v1.0.md` (PR 657). Class GATED: Brett decides the merge.

## CURRENT
- New Work_Orders columns (ensureColumns): `After_Photo_Skip` ('' | 'admin' | 'vendor'), `After_Photo_Skip_Reason`, `After_Photo_Skip_At`.
- `vendor-job-order.js` `missingForBill` takes `afterSkipped`; a skipped after photo never blocks a bill. Nothing else is relaxed.
- `POST /wo/after-photo-skip {wo_id, skip, reason}`. Admin: any WO, no reason needed, can undo any skip. Vendor: only a WO assigned to them
  (vendor write scope), reason required (3+ characters), cannot clear or overwrite a skip Brett set. WO_Audit row on every change.
- Hub: Skip button on the after-photo line of the red list, "No after photo needed" toggle in WO detail, red badge on the WO card and a
  flag on the Review Bills card for a VENDOR skip ("After photo skipped by vendor: <reason>"). On screen only, no text (standing rule R-1).
- Vendor portal: "I can't take an after photo" under the after-photo line, reason picker (4 reasons), Spanish in `vendor-i18n.js`.
- Tenant, owner and shared-link views never carry the skip fields (enrichWO).
- Not changed: the invoice still attaches photos best-effort; the manual "ask vendor for photos" button still works; the Worker still does not enforce the after-photo rule (client-side, as before).

## Pre-build gate
Shapes: `record photo ui endpoint role write`. B5 undo: the skip is a switch that can be turned back off. B9/B10 do not apply to this PR (no messages). Brett's overrides: none (all four answers were the defaults offered).

## Late requests
None.

## FEATURE_LOG
- RULE: a skipped after photo (After_Photo_Skip set) removes only the `after` item from `missingForBill`. A vendor can set it only with a reason on a WO assigned to them and can never clear Brett's skip.
- RULE: the skip reason is never shown to tenants or owners.
