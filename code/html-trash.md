# html-trash - trash.html lines 290-768
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

api  L290-311  function  tests: after-photo-skip, cap-036-batch2-ui, client-quota-resilience, command-center-aging (+66)
esc  L312-312  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
toast  L313-313  function  tests: fi-billing-card, fi-duplicate-check, fi-match-originals, fi-move-issue (+10)
money  L314-314  function  tests: admin-share-attachments-smoke, attachments-scope, bg-upload-server, billing-log-not-notes (+53)
todayStr  L315-315  function
mondayOf  L316-319  function
addDaysStr  L320-320  function
doLogin  L323-327  function  calls: api, enterApp  tests: client-quota-resilience, message-queue-page
document.getElementById('login-input').addEventListener('keydown')  L328-328  callback  calls: doLogin
enterApp  L333-339  function  calls: api, loadProperties, refreshWeek, loadNudge
loadProperties  L342-352  function  calls: api, esc, money, renderManage
renderManage  L353-365  function  calls: esc, money
toggleManage  L366-370  function  calls: ensureQbLists
switchWeekTab  L377-383  function  calls: refreshWeek
refreshWeek  L384-384  function  calls: loadWeek  tests: trash-add-photos
loadWeek  L386-416  function  calls: addDaysStr, mondayOf, todayStr, api, renderBatchBar, esc, money
toggleBatchSelect  L418-421  function  calls: renderBatchBar
renderBatchBar  L422-430  function  calls: money
previewBatch  L436-461  function  calls: api, esc, money
sendBatch  L462-482  function  calls: api, esc, toast, refreshWeek, loadNudge
markSkipped  L485-490  function  calls: api, toast, refreshWeek, loadNudge
unmarkSkipped  L491-496  function  calls: api, toast, refreshWeek, loadNudge
loadNudge  L497-504  function  calls: api, esc
openVisit  L511-529  function  calls: todayStr, updateSaveState  tests: trash-add-photos
closeVisit  L530-535  function  calls: previewInvoice  tests: trash-add-photos
updateSaveState  L538-549  function
setExtra  L551-557  function
setExtraCustom  L558-564  function
pickPhotos  L567-594  function  calls: esc, updateSaveState, api  tests: trash-add-photos
saveVisit  L596-622  function  calls: toast, todayStr, api, closeVisit, refreshWeek, loadNudge  tests: trash-add-photos
previewInvoice  L625-653  function  calls: api, esc, money  tests: trash-add-photos
sendInvoice  L654-669  function  calls: sendBatch, api, money, esc, toast, refreshWeek, loadNudge
closeInv  L670-670  function  tests: trash-add-photos
addPhotosFromPreview  L671-674  function  calls: closeInv, openVisit  tests: trash-add-photos
toggleAdd  L677-681  function  calls: loadQbLists
ensureQbLists  L683-689  function  calls: api
fillSelect  L690-694  function  calls: esc
loadQbLists  L695-700  function  calls: ensureQbLists, fillSelect
openEdit  L703-718  function  calls: ensureQbLists, fillSelect  tests: delivery-ui
closeEdit  L719-719  function
saveEdit  L720-739  function  calls: api, toast, closeEdit, loadProperties, refreshWeek
removeProperty  L740-747  function  calls: api, toast, closeEdit, loadProperties, refreshWeek
addProperty  L748-768  function  calls: toast, api, toggleAdd, loadProperties, refreshWeek
