# WO status-change pop-up (PR 3 of WO_SILENT_MODE_PHOTO_SKIP) — Nov 30 2026

## CURRENT
- Branch `feat/wo-status-popup-nov30`, cut from main after #662. Gated: Brett merges.
- New admin route `POST /status/preview {wo_id,status,hold_reason?,updated_by?}` returns who would get which text for that status change. Sends and writes nothing. A Silent job or a status that sends nothing returns an empty list, so no pop-up.
- `POST /status` honours `notify_skip` ids: `tenant_completed:<id>`, `admin_complete`, `tenant_accepted:<id>`, `owner_complete`, `owner_on_hold`. Portal sessions cannot send `notify_skip`.
- Hub: `statusWithPopup()` is used by the WO detail status buttons and the quick status change (normal and On Hold). The pop-up reuses the creation pop-up modal. If the preview fails, the pop-up says so and offers GO AHEAD ANYWAY (fails open to today's behaviour, with a P2 failure report).

## Pre-build gate
- Brett's decision 4: pop-up only when at least one message would really be sent; all ticked; Brett unticks.
- Preview mirrors updateStatus (repeat-status rule, tenantsForDispatch, isTenantNotifiable, shouldNotifyOwner, SMS_MSG builders, smsGateEvalFor). Parity pinned by test/wo-status-popup.test.mjs.

## Late requests
- None.

## Known limits
- Bulk status change and other `/status` callers (mark Paid, Cancel) are not covered by the pop-up.
- Phone-width UI check still to do.

## FEATURE_LOG
- WO status change shows a who-gets-what pop-up only when something would be sent; unticked messages are skipped; Silent jobs never show it.
