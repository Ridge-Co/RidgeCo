# root-js-2 - rc-ui.js, rc-upload-queue.js, sw.js, tasks-app.js, tasks-store.js, tasks-sw.js, tasks-theme.js, tenant-i18n.js, tenant-roster.js, test-login.js
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>


## rc-ui.js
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
cfg.worker  L40-40  method  tests: appointment-shift, ar-paylink-failures, asset-outlook, asset-seed-delivery (+59)
cfg.token  L41-41  method  tests: appointment-shift, bg-upload-server, config-redaction, delivery-email-intake (+31)
cfg.uploader  L42-42  method  tests: bg-upload-server
cfg.t  L43-43  method  tests: appointment-shift, ar-paylink-failures, asset-outlook, asset-seed-delivery (+53)
cfg.extra  L46-46  method  tests: appointment-shift, ar-paylink-failures, asset-seed-delivery, bg-upload-server (+36)
now  L57-57  function  tests: access-code-visibility, activity-log, appointment-shift, ar-invoices (+191)
T  L58-58  function  tests: activity-log, asset-outlook, asset-registry, asset-seed-delivery (+40)
uuid  L60-63  function  calls: now
report  L64-67  function  tests: activity-log, append-id-race, ar-paylink-failures, ar-report-core (+88)
emit  L68-70  function  calls: plain, report  tests: asset-seed-delivery, estimate-translation
plain  L71-71  function  tests: ai-bench, ai-eval-checks, ai-house-facts, appointment-shift (+115)
openDb  L74-87  function
idb  L89-100  function  calls: openDb, out  tests: bg-upload-queue
saveRow  L101-108  function  calls: memOnly, emit, idb, report
memOnly  L109-109  function
getBlob  L110-113  function  calls: idb
dropBlob  L114-118  function  calls: idb, report
loadAll  L119-131  function  calls: openDb, idb, now, report  tests: network-drop-quiet-log, scope-return-to-wo
memPending  L135-135  function
onBeforeUnload  L136-138  function  calls: memPending, T
ensureGuard  L139-139  function
toArray  L142-142  function
enqueue  L143-170  function  calls: toArray, ensureGuard, uuid, render, storeNew, pump  tests: bg-upload-queue, fi-urgent-send, plate-reader, vendor-additional-work-ui
storeNew  L172-177  function  calls: openDb, toMemory, idb
toMemory  L178-181  function  calls: report
extraBody  L184-184  function  calls: report
post  L185-199  function  calls: extraBody  tests: activity-log, delivery-email-intake, insp-billing, instant-fee-pad-credit-sweep (+24)
classify  L201-210  function  tests: ar-invoices, delivery-rsvp-ui, deposit-paid-who-to-pay, judge-write-gate
folderKey  L211-211  function
postIntent  L213-218  function  calls: post, classify
postSession  L219-229  function  calls: folderKey, post, classify
putDrive  L230-243  function
postAttach  L244-250  function  calls: post, classify
backoff  L253-253  function  tests: fi-photo-quota, fi-photo-uploader-client, mq-save-and-cron-storm, read-layer (+3)
fail  L254-258  function  calls: report, saveRow, emit  tests: access-code-visibility, activity-log, agent-permissions, ai-eval-checks (+274)
handle  L260-277  function  calls: saveRow, fail, now, backoff  tests: bg-upload-server, bug-class-tripwires, delivery-appliance-gate, delivery-email-intake (+29)
claim  L278-294  function  calls: openDb, now  tests: asset-seed-delivery, delivery-email-intake, demo-slots, deposit-paid-who-to-pay (+29)
processRow  L295-327  function  calls: claim, emit, render, getBlob, fail, postSession, handle, folderKey, putDrive, saveRow, postAttach, dropBlob (+3)
currentWho  L328-328  function  calls: report
runPass  L329-369  function  calls: saveRow, currentWho, now, postIntent, handle, processRow
pump  L370-376  function  calls: ready, runPass, report, finishPump  tests: bg-upload-queue, fi-multi-unit-building, fi-photo-uploader-client
finishPump  L377-384  function  calls: render, pump, now
ready  L385-385  function  tests: bg-upload-queue, delivery-email-intake, delivery-rsvp-ui, dupe-guard (+20)
status  L388-398  function  tests: activity-log, admin-items-summarize-test, admin-share-attachments-smoke, after-photo-skip (+253)
list  L399-405  function  calls: plain  tests: access-code-visibility, activity-log, admin-items-summarize-test, after-photo-skip (+198)
retry  L406-413  function  calls: saveRow, render, pump  tests: ai-eval-checks, appointment-shift, asset-outlook, asset-recall (+67)
el  L422-422  function  tests: ai-eval-checks, asset-warranty, bg-upload-queue, demo-hub-screen (+19)
n  L423-423  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+402)
scheduleFlash  L424-424  function  calls: render
barState  L426-449  function  calls: memPending, currentWho, n, retry, pump, now
render  L450-468  function  calls: barState, el, T  tests: access-code-visibility, asset-outlook, client-quota-resilience, command-center-aging (+20)
window.addEventListener('online')  L478-478  callback  calls: pump
document.addEventListener('visibilitychange')  L479-479  callback  calls: pump
window.RCUpload.configure  L483-489  method  calls: render  tests: bg-upload-queue, vendor-invoice-v2-portal
window.RCUpload.onChange  L490-490  method  tests: vendor-invoice-v2-portal
window.RCUpload.noIdb  L491-491  method

## sw.js
self.addEventListener('install')  L3-3  callback
self.addEventListener('activate')  L4-4  callback
self.addEventListener('push')  L6-15  callback
self.addEventListener('notificationclick')  L17-26  callback

## tasks-app.js
ulid  L7-7  function  tests: tasks-list-sync, tasks-store
etToday  L8-8  function  tests: tenant-roster
addDays  L9-9  function  tests: crew-checklist, tenant-roster, vendor-job-order
meterState  L11-17  function
meterHtml  L18-21  function
parseQuick  L23-31  function  calls: etToday, addDays
todayBuckets  L33-44  function
safeColor  L46-46  function  tests: tasks-theme
textOn  L47-51  function  tests: tasks-theme
chipStyle  L52-52  function  calls: safeColor, textOn  tests: tasks-theme
normListName  L54-54  function  tests: tasks-list-sync
TABLES.forEach#0  L66-66  callback
$  L67-67  function-expr  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+344)
esc  L68-68  function-expr  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
report  L69-69  function-expr  tests: activity-log, append-id-race, ar-paylink-failures, ar-report-core (+88)
idbOpen  L73-73  function
kvGet  L74-74  function
kvSet  L75-75  function
persist  L77-77  function  calls: kvSet  tests: fi-premier-repair, fi-round2, fi-visit-bookings, message-queue-page (+3)
persistNow  L78-78  function  calls: kvSet
all  L81-81  function  tests: access-code-visibility, ai-bench, ai-eval-checks, appointment-shift (+215)
live  L82-82  function  calls: all  tests: admin-items-summarize-test, ai-bench, ai-eval-checks, appointment-shift (+110)
tagIdsOf  L83-83  function
statusMap  L84-84  function  calls: all
statusByName  L85-85  function  calls: all
doneStatus  L86-86  function  calls: all  tests: tasks-store
todoStatus  L87-87  function  calls: all
setting  L88-88  function  tests: asset-outlook, delivery-email-intake, instant-fee-pad-credit-sweep, json-cells-safe-failure-reports (+10)
tagName  L89-89  function  tests: bg-upload-queue
mutate  L92-98  function  calls: ulid, persistNow, schedulePush  tests: fi-move-issue, fi-reorder-apply, property-ref-registry
toast  L99-99  function  calls: $, esc  tests: asset-outlook, fi-billing-card, fi-duplicate-check, fi-match-originals (+14)
trash  L100-100  function  calls: mutate, render, toast  tests: bg-upload-queue, bg-upload-server, devlog-tools, drive-property-folder (+5)
api  L104-108  function  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+85)
schedulePush  L109-109  function  calls: banner
editing  L112-112  function  tests: checklist-merge, delivery-rsvp-ui, fi-move-issue, fi-premier-repair (+8)
softRender  L113-113  function  calls: editing, render
document.addEventListener('focusout')  L114-114  callback  calls: editing, render
push  L115-129  function  calls: banner, api, persist, showLogin, render, report, persistNow, softRender, schedulePush  tests: activity-log, admin-share-attachments-smoke, agent-permissions, ai-bench (+245)
pull  L130-141  function  calls: api, persist, showLogin, render, banner, softRender  tests: combined-invoice, demo-guard, hub-improvements-sweep, listen-button (+9)
pullLoop  L142-146  function  calls: pull
banner  L147-155  function  calls: $  tests: asset-outlook, asset-warranty, delivery-rsvp-ui, deploy-reload-no-stampede (+17)
quickBar  L159-161  function
bindQuick  L162-180  function  calls: $, parseQuick, go, toast, freeTag, live, todoStatus, mutate, ulid, render
freeTag  L181-185  function  calls: all, ulid, mutate
tagPills  L186-186  function  calls: tagIdsOf, safeColor, chipStyle, esc, tagName
taskRow  L187-193  function  calls: statusMap, safeColor, chipStyle, esc, tagPills
bindRows  L194-204  function  calls: statusMap, todoStatus, doneStatus, mutate, render, taskMenu, reorder
reorder  L205-205  function  calls: live, mutate, render  tests: checklist-merge, crew-stock, fi-areas-no-photo-marker, fi-reorder-apply (+2)
openSheet  L207-207  function  calls: $  tests: fi-match-originals, fi-move-issue
closeSheet  L208-208  function  calls: $, render  tests: fi-match-originals, fi-move-issue
sortedStatuses  L209-209  function  calls: all
pickChip  L210-210  function  calls: safeColor, chipStyle, esc
tagToggles  L212-219  function  calls: tagIdsOf, all, esc, pickChip
bindTagToggles  L220-227  function  calls: tagIdsOf, mutate, redraw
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
render  L482-492  function  calls: $, quickBar, bindView  tests: access-code-visibility, asset-outlook, client-quota-resilience, command-center-aging (+20)
showLogin  L494-507  function  calls: $, api, render, persist, kvSet, start
start  L508-512  function  calls: push, pull, all, render, pullLoop  tests: access-code-visibility, activity-log, append-id-race, appointment-shift (+122)
document.addEventListener('visibilitychange')  L513-513  callback  calls: pull, push
window.addEventListener('online')  L514-514  callback  calls: banner, push, pull
window.addEventListener('focus')  L516-516  callback  calls: pull
['click','keydown','touchstart'].forEach#0  L517-517  callback
window.addEventListener('hashchange')  L518-518  callback  calls: render
idbOpen().then(function(){returnPromise.all([kvGet('rows'),kvGet('cursor'),kvGet('outbox'),kvGet('session'),kvGet('device')]);}).then(function(v){if(v[0])TABLES.forEach(function(t){S.rows[t]=v[0][t]||{};});S.cursor=v[1]||0;S.outbox=v[2]||[];S.session=v[3]||'';S.device=v[4]||('D'+ulid().slice(-8));kvSet('device',S.device);if(S.session)start();elseshowLogin();}).catch#0  L521-526  callback  calls: $, esc, report

## tasks-store.js
ulid  L14-20  function  tests: tasks-list-sync, tasks-store
J  L64-64  arrow  tests: appointment-shift, delivery-email-intake, delivery-job-po-prep, fi-visit-bookings (+8)
hex  L66-66  arrow  tests: fi-match-originals, fi-round2, fix-check, helper-vendors (+5)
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
TasksStore.insertRaw  L211-220  class-method  tests: tasks-store
TasksStore.upsertFields  L222-243  class-method
TasksStore.coerce  L244-252  class-method
TasksStore.touchTask  L253-253  class-method
TasksStore.logConflict  L254-256  class-method
TasksStore.setTrash  L257-262  class-method
TasksStore.purge  L263-267  class-method
TasksStore.clampEdited  L270-270  class-method
TasksStore.applyMutation  L271-296  class-method  calls: ulid  tests: tasks-list-sync
TasksStore.reindexTag  L298-306  class-method
TasksStore.checkSingleFacet  L307-317  class-method
TasksStore.statusSideEffects  L318-323  class-method
TasksStore.push  L324-338  class-method async  tests: activity-log, tasks-list-sync, tasks-store, tasks-worker
TasksStore.maxSeq  L339-339  class-method  tests: tasks-list-sync
TasksStore.publicRow  L340-340  class-method
TasksStore.pull  L343-358  class-method  tests: tasks-store, tasks-worker
TasksStore.search  L361-381  class-method  tests: tasks-store, tasks-worker
TasksStore.now  L384-384  class-method  tests: activity-log, tasks-list-sync, tasks-store, tasks-worker
TasksStore.hasPassword  L385-385  class-method
TasksStore.lockState  L386-386  class-method
TasksStore.bump  L387-394  class-method
TasksStore.clearBumps  L395-395  class-method
TasksStore.mintCode  L396-403  class-method async  calls: randHex, sha256Hex  tests: tasks-worker
TasksStore.checkCode  L404-411  class-method async  calls: ctEq, sha256Hex
TasksStore.setPassword  L412-414  class-method async  calls: randHex, pbkdf2
TasksStore.newSession  L415-419  class-method async  calls: randHex, ulid, sha256Hex
TasksStore.sessionFrom  L420-425  class-method async  calls: sha256Hex
TasksStore.bridgeOk  L426-429  class-method async  calls: ctEq, sha256Hex
TasksStore.bget  L432-432  class-method  tests: tasks-list-sync
TasksStore.bset  L433-433  class-method  tests: tasks-list-sync, tasks-store
TasksStore.mode  L434-434  class-method  tests: tasks-store
TasksStore.setMode  L435-435  class-method  tests: tasks-list-sync, tasks-store
TasksStore.logSync  L436-436  class-method
TasksStore.defaultStatus  L437-437  class-method  tests: tasks-list-sync, tasks-store
TasksStore.doneStatus  L438-438  class-method  tests: tasks-store
TasksStore.waitingStatusId  L439-439  class-method  tests: tasks-store
TasksStore.listForGoogle  L440-453  class-method  calls: normListName, ulid
TasksStore.requeueListTasks  L455-461  class-method
TasksStore.dupListGroups  L463-467  class-method  calls: normListName
TasksStore.mergeDuplicateLists  L469-495  class-method
TasksStore.notInGoogleWhere  L497-497  class-method
TasksStore.notInGoogleCount  L498-498  class-method
TasksStore.selfHeal  L500-505  class-method
TasksStore.applyGoogleTask  L507-529  class-method  calls: stripWaitingPrefix, stripMarker, googleDueToDate, ulid
TasksStore.ensureProjectFor  L531-538  class-method  calls: ulid
TasksStore.ingestGoogle  L539-563  class-method async  tests: tasks-list-sync
TasksStore.trackFullListing  L564-571  class-method
TasksStore.importCounts  L572-580  class-method
TasksStore.applyImport  L581-598  class-method
TasksStore.nextStepFor  L599-602  class-method
TasksStore.googleOps  L603-632  class-method  calls: dateToGoogleDue, withMarker  tests: tasks-list-sync
TasksStore.applyReport  L633-650  class-method  tests: tasks-list-sync
TasksStore.ensureListGid  L651-657  class-method  calls: normListName, ulid
TasksStore.importKeep  L660-678  class-method  calls: ulid
TasksStore.freeTagId  L679-686  class-method  calls: ulid
TasksStore.daily  L689-706  class-method  tests: tasks-store, tasks-worker
TasksStore.watch  L708-733  class-method  tests: tasks-list-sync, tasks-store
TasksStore.mirror  L734-738  class-method  tests: tasks-store, tasks-worker
TasksStore.health  L740-744  class-method  tests: tasks-list-sync, tasks-store, tasks-worker
TasksStore.fetch  L747-881  class-method async  calls: J, ulid, ctEq, sha256Hex, randHex, pbkdf2  tests: activity-log, tasks-list-sync, tasks-store, tasks-worker
TasksStore.tagByName  L882-882  class-method
TasksStore.internal  L885-890  class-method async  tests: activity-log, tasks-store, tasks-worker

## tasks-sw.js
self.addEventListener('install')  L5-5  callback
self.addEventListener('activate')  L6-6  callback
self.addEventListener('fetch')  L7-14  callback

## tasks-theme.js
etHour  L6-6  function  tests: delivery-appliance-gate, delivery-email-intake, delivery-job-po-prep, estimate-sms (+16)
isNight  L7-7  function  tests: tasks-theme
wantDark  L8-8  function  calls: isNight  tests: tasks-theme
getPref  L11-11  function
apply  L12-16  function  calls: wantDark, getPref, etHour  tests: appointment-shift, approval-stage, asset-seed-delivery, bulk-import-csv-parse (+33)
setPref  L17-17  function  calls: apply

## tenant-i18n.js
_tDict  L79-84  function
tenantT  L85-103  function  calls: _tDict  tests: tenant-i18n
tenantTranslateTree  L104-118  function  calls: tenantT
tenantStartObserver  L120-134  function  calls: tenantT, tenantTranslateTree
tenantSetLang  L136-146  function  calls: tenantTranslateTree, tenantStartObserver, tenantDrawToggles  tests: tenant-i18n
tenantDrawToggles  L147-157  function
document.addEventListener('DOMContentLoaded')  L158-161  callback  calls: tenantDrawToggles, tenantTranslateTree, tenantStartObserver
window.alert  L164-164  function-expr  calls: tenantT  tests: appointment-shift, buildium-notice-intake, delivery-email-intake, delivery-rsvp-ui (+26)
window.confirm  L165-165  function-expr  calls: tenantT  tests: delivery-email-intake, delivery-rsvp-ui, dupe-guard, intake-flow-i18n (+20)
window.prompt  L166-166  function-expr  calls: tenantT  tests: delivery-rsvp-ui, fi-visit-bookings, intake-flow-i18n, plate-reader (+11)

## tenant-roster.js
esc  L34-34  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
parseCsv  L37-50  function
csvToRows  L57-76  function  calls: parseCsv
templateCsv  L77-81  function
mount  L83-294  function  calls: render, esc, check, apply, templateCsv, csvToRows, load  tests: intake-flow-i18n, tenant-submit-request

## test-login.js
rw  L46-49  function  tests: helper-vendors, str-cal-impersonate, vendor-paid-tab
mintSync  L54-66  function
isLS  L96-96  function
SP.getItem  L97-104  function-expr  calls: isLS
SP.setItem  L105-111  function-expr  calls: isLS
SP.removeItem  L112-118  function-expr  calls: isLS
window.confirm  L137-137  function-expr  tests: delivery-email-intake, delivery-rsvp-ui, dupe-guard, intake-flow-i18n (+20)
window.prompt  L138-138  function-expr  tests: delivery-rsvp-ui, fi-visit-bookings, intake-flow-i18n, plate-reader (+11)
