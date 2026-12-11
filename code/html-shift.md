# html-shift - shift.html lines 138-332
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

$  L138-138  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+298)
esc  L139-139  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
api  L140-148  function  tests: after-photo-skip, cap-036-batch2-ui, client-quota-resilience, command-center-aging (+66)
showErr  L149-152  function  calls: $
clearErr  L153-153  function  calls: $
doLogin  L156-160  function  calls: $, api, enter  tests: client-quota-resilience, message-queue-page
$('login-input').addEventListener('keydown')  L161-161  callback  calls: doLogin
etToday  L167-167  function  tests: tenant-roster
enter  L168-174  function  calls: $, api, showErr, etToday, resetPlan, refresh, loadProps  tests: no-numbered-recipient-prompt, rc-ui, vendor-spanish, wo-checklist-entry
resetPlan  L175-175  function
setMode  L178-185  function  calls: $, refresh  tests: sms-inbound-signature, tasks-list-sync
late  L186-189  function  calls: showErr, clearErr, refresh  tests: appointment-shift, bg-upload-server, delivery-email-intake, delivery-rsvp-ui (+14)
bodyBase  L192-197  function
refresh  L198-209  function  calls: $, api, bodyBase, esc, showErr, clearErr, render  tests: bg-upload-queue, build-ages, build-version-stamp, delivery-rsvp-ui (+10)
render  L210-231  function  calls: $, esc  tests: access-code-visibility, client-quota-resilience, command-center-aging, delivery-rsvp-ui (+15)
itemHtml  L232-253  function  calls: esc
tog  L254-254  function  calls: refresh
ed  L255-261  function  calls: $, refresh  tests: estimate-translation, fi-contractor-wording, fix-check, qb-token-resilience (+1)
$('email-subject').addEventListener('input')  L262-262  callback
$('email-body').addEventListener('input')  L263-263  callback
doApply  L266-279  function  calls: $, bodyBase, api, showResult, clearErr, resetPlan, showErr, refresh, loadProps
showResult  L280-293  function  calls: $, esc, labelOf
labelOf  L294-294  function
loadProps  L297-314  function  calls: api, $, esc, showErr  tests: fi-review-fixes
force  L315-323  function  calls: api, showResult, showErr, loadProps, refresh  tests: appointment-shift, bg-upload-queue, build-index, deposit-paid-who-to-pay (+19)
withdraw  L324-332  function  calls: api, showResult, showErr, loadProps, refresh  tests: appointment-shift, pending-info, vendor-additional-work-ui, vendor-additional-work (+4)
