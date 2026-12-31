# html-str-cleaning - str-cleaning.html lines 288-1345
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

$  L288-288  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+356)
esc  L289-289  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+28)
toast  L290-290  function  calls: $  tests: asset-outlook, fi-billing-card, fi-duplicate-check, fi-match-originals (+15)
lsGet  L291-291  function
lsSet  L292-292  function
fmtET  L294-297  function  tests: message-queue-page
fmtDay  L298-301  function
taskName  L302-302  function  calls: fmtDay
fmtPhone  L303-303  function
daysText  L304-304  function
human  L305-305  function  tests: admin-items-summarize-test, scheduler, scope-auto-bill, tasks-store (+2)
plural  L306-306  function  tests: scope-update-proposal-text-guard
labelNums  L307-307  function
listHtml  L308-308  function  calls: esc
errText  L309-309  function
stepErrs  L310-310  function  calls: human
mkErr  L313-313  function  tests: insp-booking
api  L314-328  function  calls: mkErr  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+89)
busy  L329-333  function  tests: appointment-shift, auth-session-pin-failure-reports, bg-upload-queue, client-quota-resilience (+25)
flash  L334-336  function  calls: $, esc  tests: judge-write-gate, push-approve-first
authFailed  L337-337  function  calls: closeSheet, showLogin
showLogin  L340-345  function  calls: $, lsSet
doLogin  L346-357  function  calls: $, showLogin, busy, api, lsSet, enterApp, errText  tests: client-quota-resilience, message-queue-page
enterApp  L358-362  function  calls: $, safeRender, loadState
loadState  L365-376  function  calls: api, $, safeRender, authFailed, esc, errText
safeRender  L377-380  function  calls: render, $, esc, errText  tests: fi-billing-card, fi-match-originals, fi-original-photos-client, fi-photo-uploader-client
render  L381-384  function  calls: renderTop, renderAlerts, renderPending, renderTurnovers, renderCleaners, renderSwitches, renderLog, $  tests: access-code-visibility, asset-outlook, client-quota-resilience, command-center-aging (+21)
uncoveredSoon  L387-389  function
renderTop  L390-399  function  calls: $, uncoveredSoon
alertLines  L400-400  function
alertCard  L401-412  function  calls: plural, fmtET, esc, human, alertLines
renderAlerts  L413-426  function  calls: esc, bucket, $, alertLines, human, fmtET
statusPill  L431-440  function  calls: esc, human  tests: delivery-rsvp-ui, delivery-ui, scope-return-to-wo
offersHtml  L441-449  function  calls: fmtET, esc
backupsHtml  L450-456  function  calls: esc
turnoverCard  L457-480  function  calls: esc, fmtDay, statusPill, daysText, offersHtml, backupsHtml
renderCancelled  L481-485  function  calls: $, esc
renderTurnovers  L486-497  function  calls: renderCancelled, findTask, $, updateBulkBar
findTask  L498-498  function
cleanerCard  L502-516  function  calls: esc, fmtPhone
renderCleaners  L517-521  function  calls: $, plural
findCleaner  L522-522  function
copyLink  L523-531  function  calls: $, esc, show, toast, errText
cleanerForm  L534-547  function  calls: esc, fmtPhone, tog
openCleanerForm  L548-570  function  calls: findCleaner, flash, openAction, cleanerForm, $, api
renderSwitches  L601-619  function  calls: $, esc
openSwitch  L620-637  function  calls: openAction, api, mkErr
openCalAs  L638-655  function  calls: openAction, esc, $, api, mkErr
renderCalCheck  L656-663  function  calls: esc
openNums  L664-681  function  calls: esc, openAction, $, api, plural
OFFER_RESULT.offered  L685-685  method  calls: fmtET
OFFER_RESULT.would_offer  L686-686  method
OFFER_RESULT.waiting_send_window  L687-687  method
OFFER_RESULT.waiting_cleaner_busy  L688-688  method
OFFER_RESULT.waiting_reply  L689-689  method
OFFER_RESULT.waiting_queued  L690-690  method
OFFER_RESULT.sms_off  L691-691  method
OFFER_RESULT.twilio_off  L692-692  method
OFFER_RESULT.exhausted  L693-693  method
OFFER_RESULT.offer_failed  L694-694  method
OFFER_RESULT.none  L695-695  method
problemsHtml  L697-702  function  calls: stepErrs, listHtml
openAssign  L703-726  function  calls: findTask, openAction, esc, fmtDay, $, findCleaner, api, listHtml
openUnassign  L727-737  function  calls: findTask, openAction, esc, api, listHtml
openCancelClean  L739-773  function  calls: findTask, flash, openSheet, esc, $, closeSheet, api, openAction, loadState, sheetShell, chShowErr, problemsHtml (+2)
openKeepClean  L774-778  function  calls: findTask, flash, openAction, api, problemsHtml
openRestoreClean  L779-783  function  calls: openAction, api, problemsHtml
openMove  L784-806  function  calls: findTask, esc, fmtDay, openAction, api, $, listHtml
openOffer  L807-822  function  calls: findTask, openAction, esc, api, human, problemsHtml
pickedKeys  L826-826  function  calls: findTask
updateBulkBar  L827-835  function  calls: pickedKeys, $, plural
cleanerOptions  L836-839  function  calls: esc
datesChips  L840-840  function  calls: findTask, esc, fmtDay, taskName
sheetShell  L841-843  function  calls: openSheet, esc
chShowErr  L844-844  function  calls: $
openChange  L847-878  function  calls: openAction, cleanerOptions, toast, datesChips, $, esc, findTask, fmtDay, sheetShell, validate, chShowErr, runPreview
runPreview  L881-894  function  calls: $, api, renderPlan, authFailed, chShowErr, esc, errText, openAction
planItemHtml  L896-903  function  calls: human, esc, taskName
timingHtml  L904-909  function  calls: esc
rcptHtml  L910-918  function  calls: esc, timingHtml
updateCount  L919-923  function  calls: $
renderPlan  L925-951  function  calls: esc, listHtml, fmtET, sheetShell, updateCount, $, closeSheet, runPreview
sendChange  L953-967  function  calls: $, chShowErr, esc, runApply
runApply  L971-1001  function  calls: $, api, mkErr, renderResult, loadState, authFailed, chShowErr, esc, errText, runPreview
renderResult  L1004-1024  function  calls: esc, stepErrs, listHtml, human, taskName, openSheet, $, closeSheet
openSheet  L1027-1027  function  calls: $  tests: fi-match-originals, fi-move-issue
closeSheet  L1028-1028  function  calls: $  tests: fi-match-originals, fi-move-issue
openAction  L1029-1053  function  calls: esc, openSheet, $, showErr, loadState, authFailed, labelNums, errText
pendTextNote  L1058-1064  function  calls: esc
pendCard  L1065-1090  function  calls: esc, fmtDay, daysText, backupsHtml, pendTextNote
renderPending  L1092-1100  function  calls: $, plural
findPend  L1101-1101  function
etToday  L1102-1102  function  tests: tenant-roster
addDaysYmd  L1103-1103  function
openPendNew  L1105-1117  function  calls: etToday, sheetShell, esc, addDaysYmd, $, chShowErr, pendPreview
pendPreview  L1118-1128  function  calls: $, api, renderPendPlan, authFailed, chShowErr, esc, errText, openAction
renderPendPlan  L1129-1148  function  calls: esc, listHtml, sheetShell, $, closeSheet
sendPendCreate  L1149-1172  function  calls: $, chShowErr, api, openSheet, esc, listHtml, closeSheet, loadState, authFailed, errText, pendPreview
pendDoneSheet  L1173-1176  function  calls: listHtml
openPendSend  L1178-1185  function  calls: findPend, openAction, esc, api, stepErrs, listHtml
openPendConvert  L1186-1191  function  calls: findPend, openAction, esc, api, pendDoneSheet
openPendCancel  L1192-1226  function  calls: findPend, openSheet, esc, api, openAction, loadState, sheetShell, $, chShowErr, pendDoneSheet, authFailed, errText
toolRun  L1229-1235  function  calls: $, esc, busy, authFailed, errText
actionLine  L1236-1242  function  calls: taskName, human
renderRun  L1243-1261  function  calls: problemsHtml, esc, human, plural, listHtml, taskName, labelNums
previewMsgs  L1262-1268  function  calls: toolRun, api, problemsHtml, esc, human
digestDry  L1269-1277  function  calls: toolRun, api, problemsHtml, esc, listHtml
renderLog  L1280-1286  function  calls: $, esc, human, fmtET, taskName
document.addEventListener('click')  L1289-1342  callback  calls: doLogin, showLogin, loadState, $, renderTurnovers, busy, api, toast, authFailed, flash, errText, openAssign (+25)
$('sheet').addEventListener('click')  L1343-1343  callback  calls: $, closeSheet
document.addEventListener('keydown')  L1344-1344  callback  calls: closeSheet
$('login-input').addEventListener('keydown')  L1345-1345  callback  calls: doLogin
