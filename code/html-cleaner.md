# html-cleaner - cleaner.html lines 101-418
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

esc  L101-101  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
$  L102-102  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+298)
arr  L103-103  function  tests: estimate-translation, fi-reorder-apply, json-cells-gate-failure-reports, message-queue-page (+6)
api  L107-118  function  tests: after-photo-skip, cap-036-batch2-ui, client-quota-resilience, command-center-aging (+66)
failText  L119-124  function
dayLong  L127-127  function
monthName  L128-128  function
etYmd  L129-129  function
replyBy  L130-136  function  calls: etYmd
inDays  L137-137  function
loadPage  L140-156  function  calls: render, api, jumpToTarget  tests: bg-upload-queue
jumpToTarget  L157-162  function
render  L165-185  function  calls: $, esc, offersHtml, pendingAsksHtml, backupTopHtml, pendingListHtml, scheduleHtml, calendarHtml, soonHtml  tests: access-code-visibility, client-quota-resilience, command-center-aging, delivery-rsvp-ui (+15)
msgs  L186-186  function  calls: arr, esc
warnMsgs  L187-187  function  calls: arr
offersHtml  L189-194  function  calls: arr, offerCard
offerCard  L195-213  function  calls: esc, arr, replyBy, msgs, warnMsgs, backupPair
backupPair  L215-221  function  calls: esc, dayLong
backupTopHtml  L222-227  function  calls: esc, dayLong, backupPair
scheduleHtml  L229-240  function  calls: arr, monthName, esc, taskRow
taskRow  L241-265  function  calls: esc, inDays, msgs
pendAskItems  L268-273  function  calls: arr
pendingAsksHtml  L274-274  function  calls: pendAskItems, pendAskCard
pendAskCard  L275-290  function  calls: esc, msgs, warnMsgs, backupPair
pendingListHtml  L291-297  function  calls: arr
pendRow  L298-318  function  calls: inDays, esc, msgs
calendarHtml  L319-324  function  calls: esc
soonHtml  L325-330  function  calls: arr, esc
setRow  L333-333  function  tests: str-cleaning, vendor-backcharge-send-e2e
doMark  L334-336  function  calls: api
onMark  L337-354  function  calls: arr, setRow, render, doMark, failText, loadPage, warnMsgs
onOffer  L355-368  function  calls: render, arr, api, loadPage, failText
onPendOffer  L369-382  function  calls: render, pendAskItems, api, loadPage, failText
onBackup  L383-391  function  calls: render, doMark, failText, loadPage
onCancel  L392-405  function  calls: render, api, setRow, warnMsgs, loadPage, failText
$('main').addEventListener('click')  L407-418  callback  calls: loadPage, onMark, onOffer, onPendOffer, onBackup, setRow, render, onCancel
