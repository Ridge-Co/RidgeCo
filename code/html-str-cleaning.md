# html-str-cleaning - str-cleaning.html lines 278-1264
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

$  L278-278  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+330)
esc  L279-279  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
toast  L280-280  function  calls: $  tests: asset-outlook, fi-billing-card, fi-duplicate-check, fi-match-originals (+14)
lsGet  L281-281  function
lsSet  L282-282  function
fmtET  L284-287  function  tests: message-queue-page
fmtDay  L288-291  function
taskName  L292-292  function  calls: fmtDay
fmtPhone  L293-293  function
daysText  L294-294  function
human  L295-295  function  tests: admin-items-summarize-test, scheduler, tasks-store, tasks-worker (+1)
plural  L296-296  function  tests: scope-update-proposal-text-guard
labelNums  L297-297  function
listHtml  L298-298  function  calls: esc
errText  L299-299  function
stepErrs  L300-300  function  calls: human
mkErr  L303-303  function  tests: insp-booking
api  L304-318  function  calls: mkErr  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+78)
busy  L319-323  function  tests: appointment-shift, bg-upload-queue, client-quota-resilience, delivery-rsvp-ui (+22)
flash  L324-326  function  calls: $, esc  tests: judge-write-gate, push-approve-first
authFailed  L327-327  function  calls: closeSheet, showLogin
showLogin  L330-335  function  calls: $, lsSet
doLogin  L336-347  function  calls: $, showLogin, busy, api, lsSet, enterApp, errText  tests: client-quota-resilience, message-queue-page
enterApp  L348-352  function  calls: $, safeRender, loadState
loadState  L355-366  function  calls: api, $, safeRender, authFailed, esc, errText
safeRender  L367-370  function  calls: render, $, esc, errText  tests: fi-billing-card, fi-match-originals, fi-original-photos-client, fi-photo-uploader-client
render  L371-374  function  calls: renderTop, renderAlerts, renderPending, renderTurnovers, renderCleaners, renderSwitches, renderLog, $  tests: access-code-visibility, asset-outlook, client-quota-resilience, command-center-aging (+20)
uncoveredSoon  L377-379  function
renderTop  L380-389  function  calls: $, uncoveredSoon
renderAlerts  L390-405  function  calls: esc, plural, fmtET, human, $
statusPill  L410-419  function  calls: esc, human  tests: delivery-rsvp-ui, delivery-ui, scope-return-to-wo
offersHtml  L420-428  function  calls: fmtET, esc
backupsHtml  L429-435  function  calls: esc
turnoverCard  L436-456  function  calls: esc, fmtDay, statusPill, daysText, offersHtml, backupsHtml
renderTurnovers  L457-467  function  calls: findTask, $, updateBulkBar
findTask  L468-468  function
cleanerCard  L472-486  function  calls: esc, fmtPhone
renderCleaners  L487-491  function  calls: $, plural
findCleaner  L492-492  function
copyLink  L493-501  function  calls: $, esc, show, toast, errText
cleanerForm  L504-517  function  calls: esc, fmtPhone, tog
openCleanerForm  L518-540  function  calls: findCleaner, flash, openAction, cleanerForm, $, api
renderSwitches  L571-589  function  calls: $, esc
openSwitch  L590-607  function  calls: openAction, api, mkErr
openCalAs  L608-625  function  calls: openAction, esc, $, api, mkErr
renderCalCheck  L626-633  function  calls: esc
openNums  L634-651  function  calls: esc, openAction, $, api, plural
OFFER_RESULT.offered  L655-655  method  calls: fmtET
OFFER_RESULT.would_offer  L656-656  method
OFFER_RESULT.waiting_send_window  L657-657  method
OFFER_RESULT.waiting_cleaner_busy  L658-658  method
OFFER_RESULT.waiting_reply  L659-659  method
OFFER_RESULT.waiting_queued  L660-660  method
OFFER_RESULT.sms_off  L661-661  method
OFFER_RESULT.twilio_off  L662-662  method
OFFER_RESULT.exhausted  L663-663  method
OFFER_RESULT.offer_failed  L664-664  method
OFFER_RESULT.none  L665-665  method
problemsHtml  L667-672  function  calls: stepErrs, listHtml
openAssign  L673-696  function  calls: findTask, openAction, esc, fmtDay, $, findCleaner, api, listHtml
openUnassign  L697-707  function  calls: findTask, openAction, esc, api, listHtml
openMove  L708-730  function  calls: findTask, esc, fmtDay, openAction, api, $, listHtml
openOffer  L731-746  function  calls: findTask, openAction, esc, api, human, problemsHtml
pickedKeys  L750-750  function  calls: findTask
updateBulkBar  L751-759  function  calls: pickedKeys, $, plural
cleanerOptions  L760-763  function  calls: esc
datesChips  L764-764  function  calls: findTask, esc, fmtDay, taskName
sheetShell  L765-767  function  calls: openSheet, esc
chShowErr  L768-768  function  calls: $
openChange  L771-802  function  calls: openAction, cleanerOptions, toast, datesChips, $, esc, findTask, fmtDay, sheetShell, validate, chShowErr, runPreview
runPreview  L805-818  function  calls: $, api, renderPlan, authFailed, chShowErr, esc, errText, openAction
planItemHtml  L820-827  function  calls: human, esc, taskName
timingHtml  L828-833  function  calls: esc
rcptHtml  L834-842  function  calls: esc, timingHtml
updateCount  L843-847  function  calls: $
renderPlan  L849-875  function  calls: esc, listHtml, fmtET, sheetShell, updateCount, $, closeSheet, runPreview
sendChange  L877-891  function  calls: $, chShowErr, esc, runApply
runApply  L895-925  function  calls: $, api, mkErr, renderResult, loadState, authFailed, chShowErr, esc, errText, runPreview
renderResult  L928-948  function  calls: esc, stepErrs, listHtml, human, taskName, openSheet, $, closeSheet
openSheet  L951-951  function  calls: $  tests: fi-match-originals, fi-move-issue
closeSheet  L952-952  function  calls: $  tests: fi-match-originals, fi-move-issue
openAction  L953-977  function  calls: esc, openSheet, $, showErr, loadState, authFailed, labelNums, errText
pendTextNote  L982-988  function  calls: esc
pendCard  L989-1014  function  calls: esc, fmtDay, daysText, backupsHtml, pendTextNote
renderPending  L1015-1022  function  calls: $, plural
findPend  L1023-1023  function
etToday  L1024-1024  function  tests: tenant-roster
addDaysYmd  L1025-1025  function
openPendNew  L1027-1039  function  calls: etToday, sheetShell, esc, addDaysYmd, $, chShowErr, pendPreview
pendPreview  L1040-1050  function  calls: $, api, renderPendPlan, authFailed, chShowErr, esc, errText, openAction
renderPendPlan  L1051-1070  function  calls: esc, listHtml, sheetShell, $, closeSheet
sendPendCreate  L1071-1094  function  calls: $, chShowErr, api, openSheet, esc, listHtml, closeSheet, loadState, authFailed, errText, pendPreview
pendDoneSheet  L1095-1098  function  calls: listHtml
openPendSend  L1100-1107  function  calls: findPend, openAction, esc, api, stepErrs, listHtml
openPendConvert  L1108-1113  function  calls: findPend, openAction, esc, api, pendDoneSheet
openPendCancel  L1114-1148  function  calls: findPend, openSheet, esc, api, openAction, loadState, sheetShell, $, chShowErr, pendDoneSheet, authFailed, errText
toolRun  L1151-1157  function  calls: $, esc, busy, authFailed, errText
actionLine  L1158-1164  function  calls: taskName, human
renderRun  L1165-1183  function  calls: problemsHtml, esc, human, plural, listHtml, taskName, labelNums
previewMsgs  L1184-1190  function  calls: toolRun, api, problemsHtml, esc, human
digestDry  L1191-1199  function  calls: toolRun, api, problemsHtml, esc, listHtml
renderLog  L1202-1208  function  calls: $, esc, human, fmtET, taskName
document.addEventListener('click')  L1211-1261  callback  calls: doLogin, showLogin, loadState, $, renderTurnovers, busy, api, toast, authFailed, flash, errText, openAssign (+22)
$('sheet').addEventListener('click')  L1262-1262  callback  calls: $, closeSheet
document.addEventListener('keydown')  L1263-1263  callback  calls: closeSheet
$('login-input').addEventListener('keydown')  L1264-1264  callback  calls: doLogin
