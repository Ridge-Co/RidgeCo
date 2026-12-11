# root-js-1 - admin-view.js, failure-reporter.js, intake-flow.js, photo-markup.js, push-client.js, rc-ui.js, rc-upload-queue.js, sw.js, tasks-app.js, tasks-store.js
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>


## admin-view.js
report  L19-19  function  tests: activity-log, append-id-race, ar-report-core, attachments-scope (+78)
window.RCAdminView.bar  L38-55  method  calls: draw  tests: bg-upload-queue, fi-original-photos-client, fi-photo-uploader-client, message-queue-page (+5)
window.RCAdminView.exit  L56-60  method  calls: report  tests: appointment-shift, bg-upload-queue, bg-upload-server, buildium-notice-intake (+51)
window.RCAdminView.end  L62-68  method  calls: report  tests: appointment-shift, delivery-email-intake, fi-match-originals, fi-original-photos-client (+18)

## failure-reporter.js
window.addEventListener('beforeunload')  L40-40  callback
window.addEventListener('pagehide')  L41-41  callback
noteHidden  L45-45  function
recentlyHidden  L47-47  function
consoleErr  L49-49  function
clip  L50-50  function  tests: fi-round2, rc-ui
toast  L53-65  function  calls: consoleErr  tests: fi-billing-card, fi-duplicate-check, fi-match-originals, fi-move-issue (+10)
report  L67-83  function  calls: clip, consoleErr  tests: activity-log, append-id-race, ar-report-core, attachments-scope (+78)
window.addEventListener('error')  L86-100  callback  calls: report, toast, consoleErr
window.addEventListener('unhandledrejection')  L103-110  callback  calls: report, toast, consoleErr
reportAfterHubCheck  L155-173  function  calls: recentlyHidden, report, toast, consoleErr
window.hubReportFailure  L174-180  function-expr  calls: reportAfterHubCheck, report, toast  tests: bg-upload-queue, devlog-tools, failure-badge-customer-pages, fi-match-originals (+7)
paint  L188-207  function  calls: consoleErr  tests: admin-items-summarize-test, ai-bench, estimate-translation, fi-field-inspection (+12)
badge  L209-228  function  calls: paint, consoleErr  tests: after-photo-skip, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+11)

## intake-flow.js
['Carpentry','Painting','Flooring','Roofing','Windows','Locks','Landscaping','Cleaning','PestControl'].forEach#0  L52-52  callback
pick  L73-73  function  tests: bulk-import-csv-parse, cap-036-batch2-ui, delivery-email-intake, delivery-rsvp-ui (+19)
find  L74-74  function  tests: ai-bench, appointment-shift, approval-stage, attachments-scope (+128)
buildSummary  L77-88  function  calls: find  tests: intake-flow-i18n
selfCheckFor  L89-96  function  tests: intake-flow-i18n
esc  L97-97  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
mount  L113-207  function  calls: esc, T, pick, find, selfCheckFor, buildSummary, paint, send  tests: intake-flow-i18n, tenant-submit-request

## photo-markup.js
fitSize  L15-22  function  tests: photo-markup
markedName  L24-27  function  tests: photo-markup
drawShape  L29-55  function  calls: draw
report  L58-62  function  tests: activity-log, append-id-race, ar-report-core, attachments-scope (+78)
open  L64-169  function  calls: report, drawShape, fitSize, say, fail, load  tests: access-code-visibility, ar-report-core, bg-upload-queue, bill-to-note (+140)

## push-client.js
tx  L24-24  function  tests: bg-upload-queue, delivery-email-intake, intake-guided, str-cleaning (+1)
base  L29-29  function  tests: activity-log, after-photo-skip, ai-bench, build-version-stamp (+56)
token  L30-30  function  tests: activity-log, admin-share-attachments-smoke, after-photo-skip, appointment-shift (+105)
detectPlatform  L31-37  function
standalone  L38-38  function  tests: push-a2hs-card, push-approve-first, scope-core, tenant-dispatch-multi-tenant-unit (+5)
supported  L39-39  function
b64uToBytes  L40-40  function
api  L41-44  function  calls: base, token  tests: after-photo-skip, cap-036-batch2-ui, client-quota-resilience, command-center-aging (+66)
el  L45-50  function  tests: bg-upload-queue, demo-hub-screen, devlog-tools, estimate-translation (+11)
currentSub  L54-57  function  calls: supported
refresh  L58-63  function  calls: currentSub, api  tests: bg-upload-queue, build-ages, build-version-stamp, delivery-rsvp-ui (+10)
say  L64-64  function  calls: render  tests: append-id-race, bill-number, bug-class-tripwires, cap-036-batch2-ui (+30)
enableHere  L65-77  function  calls: say, api, b64uToBytes, detectPlatform, refresh
setEnabled  L78-78  function  calls: api, refresh, say
removeDev  L79-82  function  calls: api, currentSub, refresh, say
testDev  L83-83  function  calls: say, api
hereBlock  L85-101  function  calls: detectPlatform, el, supported, standalone, tx
deviceRow  L102-115  function  calls: el, setEnabled, testDev, removeDev
render  L116-128  function  calls: el, hereBlock, deviceRow, testDev  tests: access-code-visibility, client-quota-resilience, command-center-aging, delivery-rsvp-ui (+15)
openPanel  L129-132  function  calls: el, render, refresh
a2hsStore  L134-134  function
a2hsSnoozed  L135-135  function  calls: a2hsStore
inAppBrowser  L136-136  function
a2hsPortalOk  L138-138  function  calls: detectPlatform, token
a2hsShouldShow  L139-139  function  calls: a2hsPortalOk, standalone, a2hsStore, a2hsSnoozed
a2hsNotifShouldShow  L141-141  function  calls: a2hsPortalOk, standalone, supported, a2hsSnoozed
a2hsClose  L143-143  function
a2hsBuild  L146-161  function  calls: tx, el, inAppBrowser, a2hsStore, a2hsClose, openPanel  tests: push-a2hs-card
a2hsMount  L162-169  function  calls: a2hsShouldShow, a2hsBuild, a2hsPortalOk, standalone, supported, currentSub, a2hsNotifShouldShow
showFab  L171-177  function  calls: el, openPanel

## rc-ui.js
DEFAULT_CONFIG.lang  L34-34  method
RC.brand  L38-38  function-expr  tests: rc-ui
RC.logo  L39-39  function-expr  tests: rc-ui
RC.worker  L40-40  function-expr  tests: rc-ui
RC.applyBrand  L42-50  function-expr  tests: rc-ui
RC.report  L53-59  function-expr  tests: bg-upload-queue, rc-ui, sms-intake-ui
RC.lang  L77-77  function-expr  tests: rc-ui
RC.t  L78-82  function-expr  tests: bg-upload-queue, command-center-aging, intake-flow-i18n, rc-ui (+1)
RC.esc  L84-84  function-expr  tests: bg-upload-queue
localDate  L89-89  function
RC.parseDate  L91-100  function-expr  calls: localDate
RC.date  L102-109  function-expr  tests: command-center-aging, rc-ui
RC.dateTime  L111-118  function-expr  tests: rc-ui
RC.contrast  L121-129  function-expr  tests: rc-ui
deepFreeze  L169-169  function
chipInfo  L174-186  function
chipEl  L187-193  function  calls: chipInfo
chipHtml  L194-197  function  calls: chipInfo
prioInfo  L198-203  function
RC.chip.priorityHtml  L208-208  method  calls: prioInfo
h  L212-224  function  tests: ai-bench, appointment-shift, asset-registry, bg-upload-server (+114)
nextId  L226-226  function  tests: dupe-guard, instant-fee-pad-credit-sweep, message-queue-page, owner-summary (+4)
RC.button  L231-242  function-expr  calls: h  tests: intake-flow-i18n, sms-intake-ui
RC.field  L247-266  function-expr  calls: nextId, h  tests: rc-ui
RC.sheet  L272-327  function-expr  calls: nextId, h  tests: command-center-aging, rc-ui
RC._makePrompter  L332-347  function-expr  tests: rc-ui
RC._makeToaster  L350-367  function-expr  tests: rc-ui
RC._checkAnswer  L369-377  function-expr  tests: rc-ui
sheetDriver.open  L381-405  method  calls: h, submit
RC.confirm  L409-412  function-expr  tests: intake-flow-i18n, rc-ui, sms-intake-ui
RC.ask  L414-417  function-expr  tests: rc-ui
RC.toast  L434-434  function-expr  tests: rc-ui, sms-intake-ui
mount  L437-437  function  tests: intake-flow-i18n, tenant-submit-request
RC.empty  L439-444  function-expr  calls: h, mount  tests: bg-upload-queue, command-center-aging, rc-ui, sms-intake-ui
RC.loading  L446-448  function-expr  calls: mount, h  tests: bg-upload-queue, sms-intake-ui
RC.error  L450-455  function-expr  calls: h, mount  tests: bg-upload-queue, command-center-aging, intake-flow-i18n, rc-ui (+1)
RC._assetProblem  L459-463  function-expr  tests: rc-ui
RC.warn  L465-473  function-expr  calls: h  tests: rc-ui
RC.checkAssets  L474-480  function-expr
RC._boot  L481-485  function-expr  calls: go

## rc-upload-queue.js
cfg.worker  L37-37  method  tests: appointment-shift, bg-upload-server, config-redaction, deliver-review-gate (+46)
cfg.token  L38-38  method  tests: appointment-shift, bg-upload-server, config-redaction, delivery-email-intake (+23)
cfg.uploader  L39-39  method  tests: bg-upload-server
cfg.t  L40-40  method  tests: appointment-shift, bg-upload-server, config-redaction, delivery-email-intake (+41)
now  L49-49  function  tests: access-code-visibility, activity-log, appointment-shift, ar-invoices (+166)
T  L50-50  function  tests: activity-log, asset-registry, bg-upload-server, bill-number (+26)
uuid  L52-55  function  calls: now
report  L56-59  function  tests: activity-log, append-id-race, ar-report-core, attachments-scope (+78)
emit  L60-62  function  calls: plain, report  tests: estimate-translation
plain  L63-63  function  tests: ai-bench, ai-house-facts, appointment-shift, bg-upload-queue (+87)
openDb  L66-79  function
idb  L81-92  function  calls: openDb, out  tests: bg-upload-queue
saveRow  L93-100  function  calls: memOnly, emit, idb, report
memOnly  L101-101  function
getBlob  L102-105  function  calls: idb
dropBlob  L106-110  function  calls: idb, report
loadAll  L111-123  function  calls: openDb, idb, now, report  tests: network-drop-quiet-log, scope-return-to-wo
memPending  L127-127  function
onBeforeUnload  L128-130  function  calls: memPending, T
ensureGuard  L131-131  function
toArray  L134-134  function
enqueue  L135-162  function  calls: toArray, ensureGuard, uuid, render, storeNew, pump  tests: bg-upload-queue, fi-urgent-send, vendor-additional-work-ui
storeNew  L164-169  function  calls: openDb, toMemory, idb
toMemory  L170-173  function  calls: report
post  L176-188  function  tests: activity-log, delivery-email-intake, insp-billing, instant-fee-pad-credit-sweep (+18)
classify  L190-199  function  tests: ar-invoices, delivery-rsvp-ui, deposit-paid-who-to-pay, judge-write-gate
folderKey  L200-200  function
postIntent  L202-207  function  calls: post, classify
postSession  L208-218  function  calls: folderKey, post, classify
putDrive  L219-232  function
postAttach  L233-239  function  calls: post, classify
backoff  L242-242  function  tests: fi-photo-quota, fi-photo-uploader-client, mq-save-and-cron-storm, read-layer (+2)
fail  L243-247  function  calls: report, saveRow, emit  tests: access-code-visibility, activity-log, append-id-race, appointment-shift (+230)
handle  L249-266  function  calls: saveRow, fail, now, backoff  tests: bg-upload-server, bug-class-tripwires, delivery-email-intake, delivery-job-po-prep (+22)
claim  L267-283  function  calls: openDb, now  tests: delivery-email-intake, demo-slots, deposit-paid-who-to-pay, email-intake-buildium (+25)
processRow  L284-316  function  calls: claim, emit, render, getBlob, fail, postSession, handle, folderKey, putDrive, saveRow, postAttach, dropBlob (+3)
currentWho  L317-317  function  calls: report
runPass  L318-357  function  calls: saveRow, currentWho, now, postIntent, handle, processRow
pump  L358-364  function  calls: ready, runPass, report, finishPump  tests: bg-upload-queue, fi-multi-unit-building, fi-photo-uploader-client
finishPump  L365-372  function  calls: render, pump, now
ready  L373-373  function  tests: bg-upload-queue, delivery-email-intake, delivery-rsvp-ui, dupe-guard (+15)
status  L376-386  function  tests: activity-log, admin-items-summarize-test, admin-share-attachments-smoke, after-photo-skip (+205)
list  L387-393  function  calls: plain  tests: access-code-visibility, activity-log, admin-items-summarize-test, after-photo-skip (+156)
retry  L394-401  function  calls: saveRow, render, pump  tests: appointment-shift, bg-upload-queue, bg-upload-server, bill-number (+53)
el  L410-410  function  tests: bg-upload-queue, demo-hub-screen, devlog-tools, estimate-translation (+11)
n  L411-411  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+342)
scheduleFlash  L412-412  function  calls: render
barState  L414-437  function  calls: memPending, currentWho, n, retry, pump, now
render  L438-456  function  calls: barState, el, T  tests: access-code-visibility, client-quota-resilience, command-center-aging, delivery-rsvp-ui (+15)
window.addEventListener('online')  L466-466  callback  calls: pump
document.addEventListener('visibilitychange')  L467-467  callback  calls: pump
window.RCUpload.configure  L471-471  method  calls: render  tests: bg-upload-queue
window.RCUpload.onChange  L472-472  method
window.RCUpload.noIdb  L473-473  method

## sw.js
self.addEventListener('install')  L3-3  callback
self.addEventListener('activate')  L4-4  callback
self.addEventListener('push')  L6-15  callback
self.addEventListener('notificationclick')  L17-26  callback

## tasks-app.js
ulid  L7-7  function  tests: tasks-list-sync, tasks-store
etToday  L8-8  function  tests: tenant-roster
addDays  L9-9  function  tests: tenant-roster, vendor-job-order
meterState  L11-17  function
meterHtml  L18-21  function
parseQuick  L23-31  function  calls: etToday, addDays
todayBuckets  L33-44  function
safeColor  L46-46  function  tests: tasks-theme
textOn  L47-51  function  tests: tasks-theme
chipStyle  L52-52  function  calls: safeColor, textOn  tests: tasks-theme
normListName  L54-54  function  tests: tasks-list-sync
TABLES.forEach#0  L66-66  callback
$  L67-67  function-expr  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+298)
esc  L68-68  function-expr  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
report  L69-69  function-expr  tests: activity-log, append-id-race, ar-report-core, attachments-scope (+78)
idbOpen  L73-73  function
kvGet  L74-74  function
kvSet  L75-75  function
persist  L77-77  function  calls: kvSet  tests: fi-premier-repair, fi-round2, fi-visit-bookings, message-queue-page (+2)
persistNow  L78-78  function  calls: kvSet
all  L81-81  function  tests: access-code-visibility, ai-bench, appointment-shift, ar-report-core (+185)
live  L82-82  function  calls: all  tests: admin-items-summarize-test, ai-bench, appointment-shift, approval-stage (+96)
tagIdsOf  L83-83  function
statusMap  L84-84  function  calls: all
statusByName  L85-85  function  calls: all
doneStatus  L86-86  function  calls: all  tests: tasks-store
todoStatus  L87-87  function  calls: all
setting  L88-88  function  tests: delivery-email-intake, instant-fee-pad-credit-sweep, json-cells-safe-failure-reports, nearby-wos (+8)
tagName  L89-89  function  tests: bg-upload-queue
mutate  L92-98  function  calls: ulid, persistNow, schedulePush  tests: fi-move-issue, fi-reorder-apply
toast  L99-99  function  calls: $, esc  tests: fi-billing-card, fi-duplicate-check, fi-match-originals, fi-move-issue (+10)
trash  L100-100  function  calls: mutate, render, toast  tests: bg-upload-server, devlog-tools, fi-attach-drive-originals, property-toggles (+3)
api  L104-108  function  tests: after-photo-skip, cap-036-batch2-ui, client-quota-resilience, command-center-aging (+66)
schedulePush  L109-109  function  calls: banner
editing  L112-112  function  tests: delivery-rsvp-ui, fi-move-issue, fi-premier-repair, pr-touches (+5)
softRender  L113-113  function  calls: editing, render
document.addEventListener('focusout')  L114-114  callback  calls: editing, render
push  L115-129  function  calls: banner, api, persist, showLogin, render, report, persistNow, softRender, schedulePush  tests: activity-log, admin-share-attachments-smoke, ai-bench, ai-house-facts (+197)
pull  L130-141  function  calls: api, persist, showLogin, render, banner, softRender  tests: combined-invoice, demo-guard, hub-improvements-sweep, property-toggles (+7)
pullLoop  L142-146  function  calls: pull
banner  L147-155  function  calls: $  tests: delivery-rsvp-ui, deploy-reload-no-stampede, deposit-paid-who-to-pay, fi-billing-card (+13)
quickBar  L159-161  function
bindQuick  L162-180  function  calls: $, parseQuick, go, toast, freeTag, live, todoStatus, mutate, ulid, render
freeTag  L181-185  function  calls: all, ulid, mutate
tagPills  L186-186  function  calls: tagIdsOf, safeColor, chipStyle, esc, tagName
taskRow  L187-193  function  calls: statusMap, safeColor, chipStyle, esc, tagPills
bindRows  L194-204  function  calls: statusMap, todoStatus, doneStatus, mutate, render, taskMenu, reorder
reorder  L205-205  function  calls: live, mutate, render  tests: fi-areas-no-photo-marker, fi-reorder-apply, pre-build-gate, wo-checklist-entry
openSheet  L207-207  function  calls: $  tests: fi-match-originals, fi-move-issue
closeSheet  L208-208  function  calls: $, render  tests: fi-match-originals, fi-move-issue
sortedStatuses  L209-209  function  calls: all
pickChip  L210-210  function  calls: safeColor, chipStyle, esc
tagToggles  L212-219  function  calls: tagIdsOf, all, esc, pickChip
bindTagToggles  L220-227  function  calls: tagIdsOf, mutate
tagSheet  L228-232  function  calls: openSheet, esc, tagToggles, bindTagToggles, draw
taskMenu  L233-261  function  calls: statusMap, live, esc, sortedStatuses, pickChip, tagToggles, openSheet, mutate, addDays, etToday, setting, draw (+4)
moveTask  L262-267  function  calls: live, mutate
colorBlock  L269-272  function  calls: safeColor
bindColorBlock  L273-278  function  calls: set
statusSheet  L279-304  function  calls: safeColor, openSheet, esc, colorBlock, chipStyle, bindColorBlock, all, mutate, sortedStatuses, ulid, closeSheet, live (+1)
facetSheet  L305-310  function  calls: openSheet, esc, mutate, ulid, closeSheet
tagEditSheet  L311-326  function  calls: safeColor, openSheet, esc, colorBlock, chipStyle, bindColorBlock, all, mutate, ulid, closeSheet, $, render (+1)
esc2  L327-327  function
viewLists  L329-338  function  calls: live, normListName, statusMap, esc
projectStats  L339-345  function  calls: statusMap, live, etToday, setting
viewProjects  L346-352  function  calls: viewProject, live, statusMap, projectStats, meterState, esc, meterHtml, tagPills
viewProject  L353-361  function  calls: projectStats, meterState, live, statusMap, esc, meterHtml, tagPills
viewNotes  L362-365  function  calls: live, esc, tagPills
searchLocal  L366-371  function  calls: statusMap, tagIdsOf, all
viewSearch  L372-380  function  calls: searchLocal, esc
viewToday  L381-394  function  calls: live, tagIdsOf, todayBuckets, statusMap, etToday, all, esc, taskRow, projectStats, meterHtml, meterState
viewSettings  L395-405  function  calls: all, chipStyle, esc, safeColor, live, setting
nigHtml  L407-418  function  calls: statusMap, live, esc
loadSettingsExtras  L419-427  function  calls: api, $, esc, nigHtml, mutate, toast
bindView  L429-473  function  calls: $, render, live, normListName, toast, ulid, mutate, bindRows, todoStatus, trash, tagSheet, api (+13)
render  L482-492  function  calls: $, quickBar, bindView  tests: access-code-visibility, client-quota-resilience, command-center-aging, delivery-rsvp-ui (+15)
showLogin  L494-507  function  calls: $, api, render, persist, kvSet, start
start  L508-512  function  calls: push, pull, all, render, pullLoop  tests: access-code-visibility, activity-log, append-id-race, appointment-shift (+107)
document.addEventListener('visibilitychange')  L513-513  callback  calls: pull, push
window.addEventListener('online')  L514-514  callback  calls: banner, push, pull
window.addEventListener('focus')  L516-516  callback  calls: pull
['click','keydown','touchstart'].forEach#0  L517-517  callback
window.addEventListener('hashchange')  L518-518  callback  calls: render
idbOpen().then(function(){returnPromise.all([kvGet('rows'),kvGet('cursor'),kvGet('outbox'),kvGet('session'),kvGet('device')]);}).then(function(v){if(v[0])TABLES.forEach(function(t){S.rows[t]=v[0][t]||{};});S.cursor=v[1]||0;S.outbox=v[2]||[];S.session=v[3]||'';S.device=v[4]||('D'+ulid().slice(-8));kvSet('device',S.device);if(S.session)start();elseshowLogin();}).catch#0  L521-526  callback  calls: $, esc, report

## tasks-store.js
ulid  L14-20  function  tests: tasks-list-sync, tasks-store
J  L64-64  arrow  tests: appointment-shift, delivery-email-intake, delivery-job-po-prep, fi-visit-bookings (+8)
hex  L66-66  arrow  tests: fi-match-originals, fi-round2, fix-check, queue-sync-github-401 (+2)
sha256Hex  L67-67  function async  calls: hex
randHex  L68-68  function  calls: hex
ctEq  L69-69  function
pbkdf2  L70-74  function async  calls: hex
normListName  L77-77  function  tests: tasks-list-sync
stripMarker  L80-85  function  tests: tasks-store
withMarker  L86-91  function  tests: tasks-store
googleDueToDate  L92-92  function  tests: tasks-store
dateToGoogleDue  L93-93  function
stripWaitingPrefix  L94-94  function
TasksStore.constructor  L97-100  class-method
TasksStore.q  L101-101  class-method  tests: tasks-list-sync, tasks-store, tasks-worker
TasksStore.one  L102-102  class-method  tests: activity-log, tasks-list-sync, tasks-store, tasks-worker
TasksStore.run  L103-103  class-method  tests: activity-log, tasks-list-sync, tasks-store
TasksStore.tx  L104-104  class-method  tests: tasks-list-sync
TasksStore.init  L107-146  class-method  calls: t  tests: tasks-list-sync, tasks-store, tasks-worker
TasksStore.seed  L147-158  class-method  calls: ulid  tests: tasks-store
TasksStore.migrateStatusColours  L161-174  class-method  calls: ulid
TasksStore.nextSeq  L175-175  class-method
TasksStore.setting  L176-176  class-method
TasksStore.settingNum  L177-177  class-method
TasksStore.setServerSetting  L178-178  class-method
TasksStore.ftsText  L181-186  class-method
TasksStore.tagNames  L187-191  class-method  tests: tasks-store
TasksStore.ftsPut  L192-202  class-method
TasksStore.kindOf  L203-203  class-method
TasksStore.afterWrite  L204-208  class-method
