# html-str-cleaning - str-cleaning.html lines 276-1262
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

$  L276-276  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+297)
esc  L277-277  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
toast  L278-278  function  calls: $  tests: fi-billing-card, fi-duplicate-check, fi-match-originals, fi-move-issue (+10)
lsGet  L279-279  function
lsSet  L280-280  function
fmtET  L282-285  function  tests: message-queue-page
fmtDay  L286-289  function
taskName  L290-290  function  calls: fmtDay
fmtPhone  L291-291  function
daysText  L292-292  function
human  L293-293  function  tests: admin-items-summarize-test, scheduler, tasks-store, tasks-worker (+1)
plural  L294-294  function  tests: scope-update-proposal-text-guard
labelNums  L295-295  function
listHtml  L296-296  function  calls: esc
errText  L297-297  function
stepErrs  L298-298  function  calls: human
mkErr  L301-301  function  tests: insp-booking
api  L302-316  function  calls: mkErr  tests: after-photo-skip, cap-036-batch2-ui, client-quota-resilience, command-center-aging (+66)
busy  L317-321  function  tests: appointment-shift, bg-upload-queue, client-quota-resilience, delivery-rsvp-ui (+18)
flash  L322-324  function  calls: $, esc  tests: judge-write-gate, push-approve-first
authFailed  L325-325  function  calls: closeSheet, showLogin
showLogin  L328-333  function  calls: $, lsSet
doLogin  L334-345  function  calls: $, showLogin, busy, api, lsSet, enterApp, errText  tests: client-quota-resilience, message-queue-page
enterApp  L346-350  function  calls: $, safeRender, loadState
loadState  L353-364  function  calls: api, $, safeRender, authFailed, esc, errText
safeRender  L365-368  function  calls: render, $, esc, errText  tests: fi-billing-card, fi-match-originals, fi-original-photos-client, fi-photo-uploader-client
render  L369-372  function  calls: renderTop, renderAlerts, renderPending, renderTurnovers, renderCleaners, renderSwitches, renderLog, $  tests: access-code-visibility, client-quota-resilience, command-center-aging, delivery-rsvp-ui (+15)
uncoveredSoon  L375-377  function
renderTop  L378-387  function  calls: $, uncoveredSoon
renderAlerts  L388-403  function  calls: esc, plural, fmtET, human, $
statusPill  L408-417  function  calls: esc, human  tests: delivery-rsvp-ui, delivery-ui, scope-return-to-wo
offersHtml  L418-426  function  calls: fmtET, esc
backupsHtml  L427-433  function  calls: esc
turnoverCard  L434-454  function  calls: esc, fmtDay, statusPill, daysText, offersHtml, backupsHtml
renderTurnovers  L455-465  function  calls: findTask, $, updateBulkBar
findTask  L466-466  function
cleanerCard  L470-484  function  calls: esc, fmtPhone
renderCleaners  L485-489  function  calls: $, plural
findCleaner  L490-490  function
copyLink  L491-499  function  calls: $, esc, show, toast, errText
cleanerForm  L502-515  function  calls: esc, fmtPhone, tog
openCleanerForm  L516-538  function  calls: findCleaner, flash, openAction, cleanerForm, $, api
renderSwitches  L569-587  function  calls: $, esc
openSwitch  L588-605  function  calls: openAction, api, mkErr
openCalAs  L606-623  function  calls: openAction, esc, $, api, mkErr
renderCalCheck  L624-631  function  calls: esc
openNums  L632-649  function  calls: esc, openAction, $, api, plural
OFFER_RESULT.offered  L653-653  method  calls: fmtET
OFFER_RESULT.would_offer  L654-654  method
OFFER_RESULT.waiting_send_window  L655-655  method
OFFER_RESULT.waiting_cleaner_busy  L656-656  method
OFFER_RESULT.waiting_reply  L657-657  method
OFFER_RESULT.waiting_queued  L658-658  method
OFFER_RESULT.sms_off  L659-659  method
OFFER_RESULT.twilio_off  L660-660  method
OFFER_RESULT.exhausted  L661-661  method
OFFER_RESULT.offer_failed  L662-662  method
OFFER_RESULT.none  L663-663  method
problemsHtml  L665-670  function  calls: stepErrs, listHtml
openAssign  L671-694  function  calls: findTask, openAction, esc, fmtDay, $, findCleaner, api, listHtml
openUnassign  L695-705  function  calls: findTask, openAction, esc, api, listHtml
openMove  L706-728  function  calls: findTask, esc, fmtDay, openAction, api, $, listHtml
openOffer  L729-744  function  calls: findTask, openAction, esc, api, human, problemsHtml
pickedKeys  L748-748  function  calls: findTask
updateBulkBar  L749-757  function  calls: pickedKeys, $, plural
cleanerOptions  L758-761  function  calls: esc
datesChips  L762-762  function  calls: findTask, esc, fmtDay, taskName
sheetShell  L763-765  function  calls: openSheet, esc
chShowErr  L766-766  function  calls: $
openChange  L769-800  function  calls: openAction, cleanerOptions, toast, datesChips, $, esc, findTask, fmtDay, sheetShell, validate, chShowErr, runPreview
runPreview  L803-816  function  calls: $, api, renderPlan, authFailed, chShowErr, esc, errText, openAction
planItemHtml  L818-825  function  calls: human, esc, taskName
timingHtml  L826-831  function  calls: esc
rcptHtml  L832-840  function  calls: esc, timingHtml
updateCount  L841-845  function  calls: $
renderPlan  L847-873  function  calls: esc, listHtml, fmtET, sheetShell, updateCount, $, closeSheet, runPreview
sendChange  L875-889  function  calls: $, chShowErr, esc, runApply
runApply  L893-923  function  calls: $, api, mkErr, renderResult, loadState, authFailed, chShowErr, esc, errText, runPreview
renderResult  L926-946  function  calls: esc, stepErrs, listHtml, human, taskName, openSheet, $, closeSheet
openSheet  L949-949  function  calls: $  tests: fi-match-originals, fi-move-issue
closeSheet  L950-950  function  calls: $  tests: fi-match-originals, fi-move-issue
openAction  L951-975  function  calls: esc, openSheet, $, showErr, loadState, authFailed, labelNums, errText
pendTextNote  L980-986  function  calls: esc
pendCard  L987-1012  function  calls: esc, fmtDay, daysText, backupsHtml, pendTextNote
renderPending  L1013-1020  function  calls: $, plural
findPend  L1021-1021  function
etToday  L1022-1022  function  tests: tenant-roster
addDaysYmd  L1023-1023  function
openPendNew  L1025-1037  function  calls: etToday, sheetShell, esc, addDaysYmd, $, chShowErr, pendPreview
pendPreview  L1038-1048  function  calls: $, api, renderPendPlan, authFailed, chShowErr, esc, errText, openAction
renderPendPlan  L1049-1068  function  calls: esc, listHtml, sheetShell, $, closeSheet
sendPendCreate  L1069-1092  function  calls: $, chShowErr, api, openSheet, esc, listHtml, closeSheet, loadState, authFailed, errText, pendPreview
pendDoneSheet  L1093-1096  function  calls: listHtml
openPendSend  L1098-1105  function  calls: findPend, openAction, esc, api, stepErrs, listHtml
openPendConvert  L1106-1111  function  calls: findPend, openAction, esc, api, pendDoneSheet
openPendCancel  L1112-1146  function  calls: findPend, openSheet, esc, api, openAction, loadState, sheetShell, $, chShowErr, pendDoneSheet, authFailed, errText
toolRun  L1149-1155  function  calls: $, esc, busy, authFailed, errText
actionLine  L1156-1162  function  calls: taskName, human
renderRun  L1163-1181  function  calls: problemsHtml, esc, human, plural, listHtml, taskName, labelNums
previewMsgs  L1182-1188  function  calls: toolRun, api, problemsHtml, esc, human
digestDry  L1189-1197  function  calls: toolRun, api, problemsHtml, esc, listHtml
renderLog  L1200-1206  function  calls: $, esc, human, fmtET, taskName
document.addEventListener('click')  L1209-1259  callback  calls: doLogin, showLogin, loadState, $, renderTurnovers, busy, api, toast, authFailed, flash, errText, openAssign (+22)
$('sheet').addEventListener('click')  L1260-1260  callback  calls: $, closeSheet
document.addEventListener('keydown')  L1261-1261  callback  calls: closeSheet
$('login-input').addEventListener('keydown')  L1262-1262  callback  calls: doLogin
