# html-cleaner - cleaner.html lines 101-425
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

esc  L101-101  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
$  L102-102  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+344)
arr  L103-103  function  tests: estimate-translation, fi-reorder-apply, json-cells-gate-failure-reports, message-queue-page (+7)
api  L107-118  function  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+85)
failText  L119-124  function
dayLong  L127-127  function
monthName  L128-128  function
etYmd  L129-129  function
replyBy  L130-136  function  calls: etYmd
inDays  L137-137  function
loadPage  L140-163  function  calls: render, api, jumpToTarget  tests: bg-upload-queue
jumpToTarget  L164-169  function
render  L172-192  function  calls: $, esc, offersHtml, pendingAsksHtml, backupTopHtml, pendingListHtml, scheduleHtml, calendarHtml, soonHtml  tests: access-code-visibility, asset-outlook, client-quota-resilience, command-center-aging (+20)
msgs  L193-193  function  calls: arr, esc
warnMsgs  L194-194  function  calls: arr
offersHtml  L196-201  function  calls: arr, offerCard
offerCard  L202-220  function  calls: esc, arr, replyBy, msgs, warnMsgs, backupPair
backupPair  L222-228  function  calls: esc, dayLong
backupTopHtml  L229-234  function  calls: esc, dayLong, backupPair
scheduleHtml  L236-247  function  calls: arr, monthName, esc, taskRow
taskRow  L248-272  function  calls: esc, inDays, msgs
pendAskItems  L275-280  function  calls: arr
pendingAsksHtml  L281-281  function  calls: pendAskItems, pendAskCard
pendAskCard  L282-297  function  calls: esc, msgs, warnMsgs, backupPair
pendingListHtml  L298-304  function  calls: arr
pendRow  L305-325  function  calls: inDays, esc, msgs
calendarHtml  L326-331  function  calls: esc
soonHtml  L332-337  function  calls: arr, esc
setRow  L340-340  function  tests: str-cleaning, vendor-backcharge-send-e2e
doMark  L341-343  function  calls: api
onMark  L344-361  function  calls: arr, setRow, render, doMark, failText, loadPage, warnMsgs
onOffer  L362-375  function  calls: render, arr, api, loadPage, failText
onPendOffer  L376-389  function  calls: render, pendAskItems, api, loadPage, failText
onBackup  L390-398  function  calls: render, doMark, failText, loadPage
onCancel  L399-412  function  calls: render, api, setRow, warnMsgs, loadPage, failText
$('main').addEventListener('click')  L414-425  callback  calls: loadPage, onMark, onOffer, onPendOffer, onBackup, setRow, render, onCancel
