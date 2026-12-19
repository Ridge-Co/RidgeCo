# root-js-1 - admin-view.js, crew-store.js, failure-reporter.js, hub-invoice-v2.js, intake-flow.js, photo-markup.js, push-client.js, rc-ui.js, rc-upload-queue.js, sw.js, tasks-app.js
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>


## admin-view.js
report  L19-19  function  tests: activity-log, append-id-race, ar-report-core, asset-seed-delivery (+84)
window.RCAdminView.bar  L38-55  method  calls: draw  tests: bg-upload-queue, fi-original-photos-client, fi-photo-uploader-client, message-queue-page (+5)
window.RCAdminView.exit  L56-60  method  calls: report  tests: appointment-shift, asset-outlook, bg-upload-queue, bg-upload-server (+59)
window.RCAdminView.end  L62-68  method  calls: report  tests: appointment-shift, asset-outlook, delivery-email-intake, fi-match-originals (+23)

## crew-store.js
J  L19-19  arrow  tests: appointment-shift, delivery-email-intake, delivery-job-po-prep, fi-visit-bookings (+8)
hex  L21-21  arrow  tests: fi-match-originals, fi-round2, fix-check, helper-vendors (+5)
crewSha256  L22-22  function async  calls: hex  tests: crew-store
randHex  L23-23  function  calls: hex
newId  L24-24  function  calls: randHex  tests: auth-session-pin-failure-reports, money-proposals-qb-link-failure-reports, money-receipts-qb-failure-reports, wo-split
ctEq  L25-25  function
pinHash  L26-30  function async  calls: hex
clip  L31-31  arrow  tests: fi-round2, rc-ui
crewNewToken  L32-32  function  calls: randHex
firstName  L33-33  function
codeAllowed  L37-41  function  tests: crew-store
validPin  L42-42  function
crewVisitPlan  L47-54  function  tests: crew-store
crewSummary  L57-81  function  calls: esc  tests: crew-checklist, crew-stock, crew-store
stockState  L90-103  function  tests: crew-stock
stockOneMoreUse  L105-105  function  calls: stockState  tests: crew-stock
parseStores  L106-109  function  calls: clip
etDate  L116-116  function  tests: crew-checklist, fi-premier-repair, fi-visit-bookings, overnight-heartbeat
validDate  L117-117  function
dayNum  L118-118  function
addDays  L119-119  function  calls: dayNum  tests: crew-checklist, tenant-roster, vendor-job-order
etDayDiff  L121-121  function  calls: dayNum, etDate  tests: crew-checklist
dateToMs  L122-122  function  tests: crew-checklist
isRecurring  L123-123  arrow
taskDue  L125-129  function  calls: isRecurring, etDayDiff  tests: crew-checklist
taskNextDue  L130-133  function  calls: isRecurring, addDays, etDate  tests: crew-checklist
taskForPerson  L135-142  function  tests: crew-checklist
validWho  L143-143  function
pickDeepArea  L146-155  function  calls: etDayDiff  tests: crew-checklist
restockLines  L158-161  function  calls: isRecurring  tests: crew-checklist
parseArr  L162-162  arrow
CrewStore.constructor  L165-165  class-method
CrewStore.q  L166-166  class-method  tests: crew-visit-worker
CrewStore.one  L167-167  class-method  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.run  L168-168  class-method  tests: crew-stock, crew-store, crew-visit-worker, crew-worker
CrewStore.tx  L169-169  class-method
CrewStore.init  L171-201  class-method  tests: crew-visit-worker, crew-worker
CrewStore.event  L202-202  class-method  calls: clip  tests: crew-checklist, crew-stock
CrewStore.person  L203-203  class-method  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.site  L204-204  class-method  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.fetch  L206-220  class-method async  calls: J, out  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.fail  L221-221  class-method  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.internal  L224-276  class-method async  calls: clip, parseStores  tests: crew-checklist, crew-stock, crew-store
CrewStore.page  L278-292  class-method  calls: validDate, etDate, firstName  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.vid  L295-295  class-method  tests: crew-checklist, crew-visit-worker
CrewStore.visitRow  L296-296  class-method
CrewStore.visitPublic  L297-301  class-method  calls: parseArr
CrewStore.ensureVisit  L303-308  class-method
CrewStore.assigned  L310-315  class-method  tests: crew-checklist, crew-store, crew-visit-worker, crew-worker
CrewStore.siteInfo  L316-316  class-method
CrewStore.deepEligible  L317-317  class-method  calls: parseArr
CrewStore.siteSlice  L319-338  class-method  calls: taskForPerson, taskDue, pickDeepArea, restockLines
CrewStore.slices  L339-345  class-method  calls: validDate, etDate  tests: crew-checklist
CrewStore.cleanPlan  L346-349  class-method  calls: validDate, clip
CrewStore.visit  L350-415  class-method  calls: validDate, etDate, firstName, clip, parseArr, taskForPerson, isRecurring  tests: crew-checklist, crew-store, crew-visit-worker, crew-worker
CrewStore.cleanRowId  L417-417  class-method
CrewStore.photoGuard  L421-426  class-method  calls: validDate, dayNum
CrewStore.photoIntent  L427-438  class-method  calls: validDate, etDate, clip
CrewStore.photoName  L440-446  class-method  calls: validDate, etDate, firstName
CrewStore.photoAttach  L447-461  class-method  calls: parseArr
CrewStore.setPin  L463-471  class-method async  calls: validPin, randHex, pinHash
CrewStore.codes  L473-501  class-method async  calls: codeAllowed, validPin, ctEq, pinHash  tests: crew-stock, crew-store, crew-worker
CrewStore.admin  L504-659  class-method async  calls: clip, newId, crewNewToken, crewSha256, validDate, etDate, dateToMs  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.saveArea  L660-671  class-method  calls: clip, newId
CrewStore.taskFields  L673-683  class-method  calls: clip, validWho
CrewStore.saveTask  L684-694  class-method  calls: newId, clip
CrewStore.checklistBulk  L697-722  class-method  calls: clip, newId
CrewStore.saveAreaBulk  L723-726  class-method  calls: newId
CrewStore.amountText  L727-731  class-method
CrewStore.locName  L732-732  class-method
CrewStore.itemPublic  L734-741  class-method  calls: stockState, firstName, stockOneMoreUse
CrewStore.setCount  L743-756  class-method  calls: stockState
CrewStore.stockTap  L757-773  class-method  calls: firstName
CrewStore.cleanCount  L774-779  class-method
CrewStore.itemFields  L780-789  class-method  calls: clip, parseStores
CrewStore.saveItem  L790-801  class-method  calls: newId, stockState
CrewStore.adminState  L802-818  class-method  calls: parseArr, parseStores, taskNextDue, taskDue, etDate

## failure-reporter.js
hubFor  L28-33  function
window.addEventListener('beforeunload')  L52-52  callback
window.addEventListener('pagehide')  L53-53  callback
noteHidden  L57-57  function
recentlyHidden  L59-59  function
consoleErr  L61-61  function
clip  L62-62  function  tests: fi-round2, rc-ui
toast  L65-77  function  calls: consoleErr  tests: asset-outlook, fi-billing-card, fi-duplicate-check, fi-match-originals (+14)
report  L79-95  function  calls: clip, consoleErr, hubFor  tests: activity-log, append-id-race, ar-report-core, asset-seed-delivery (+84)
window.addEventListener('error')  L98-112  callback  calls: report, toast, consoleErr
window.addEventListener('unhandledrejection')  L115-125  callback  calls: consoleErr, report, toast
reportAfterHubCheck  L170-188  function  calls: recentlyHidden, hubFor, report, toast, consoleErr
window.hubReportFailure  L189-195  function-expr  calls: reportAfterHubCheck, report, toast  tests: asset-outlook, bg-upload-queue, devlog-tools, failure-badge-customer-pages (+9)
paint  L203-222  function  calls: hubFor, consoleErr  tests: admin-items-summarize-test, ai-bench, ai-eval-checks, asset-warranty (+15)
badge  L224-243  function  calls: paint, hubFor, consoleErr  tests: after-photo-skip, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+11)

## hub-invoice-v2.js
HubInvoiceV2.G  L16-16  function
HubInvoiceV2.esc  L17-17  function
HubInvoiceV2.api  L18-18  function  tests: vendor-invoice-v2-hub
HubInvoiceV2.toast  L19-19  function  tests: vendor-invoice-v2-hub
HubInvoiceV2.VI  L20-20  function
HubInvoiceV2.r2  L21-21  function
HubInvoiceV2.money  L22-22  function  tests: vendor-invoice-v2-hub
HubInvoiceV2.fresh  L23-23  function
HubInvoiceV2.skipsOf  L28-33  function  tests: vendor-invoice-v2-hub
HubInvoiceV2.isWaiting  L34-34  function
HubInvoiceV2.billPickable  L36-40  function  tests: vendor-invoice-v2-hub
HubInvoiceV2.listed  L41-41  function  tests: vendor-invoice-v2-hub
HubInvoiceV2.waitingReasons  L43-52  function  calls: money  tests: vendor-invoice-v2-hub
HubInvoiceV2.skipLine  L53-53  function
HubInvoiceV2.reviewCardHtml  L54-71  function  calls: esc, money  tests: vendor-invoice-v2-hub
HubInvoiceV2.reviewResultHtml  L73-80  function  calls: esc  tests: vendor-invoice-v2-hub
HubInvoiceV2.mountWO  L83-126  function  calls: api, esc, money  tests: vendor-invoice-v2-hub
HubInvoiceV2.needsV2  L128-131  function
HubInvoiceV2.bindReview  L132-146  function  calls: api, toast
HubInvoiceV2.mountList  L149-162  function  calls: api, esc  tests: vendor-invoice-v2-hub
HubInvoiceV2.v2List  L166-169  function  calls: api
HubInvoiceV2.panelShown  L171-171  function  tests: vendor-invoice-v2-hub
HubInvoiceV2.mountBillPanel  L172-192  function  calls: esc, check  tests: vendor-invoice-v2-hub
HubInvoiceV2.loadPanel  L193-211  function  calls: api, esc
HubInvoiceV2.panelTotals  L212-216  function
HubInvoiceV2.drawPanel  L217-253  function  calls: esc, money
HubInvoiceV2.save  L254-271  function  calls: api, esc, money, toast  tests: vendor-invoice-v2-hub

## intake-flow.js
['Carpentry','Painting','Flooring','Roofing','Windows','Locks','Landscaping','Cleaning','PestControl'].forEach#0  L52-52  callback
pick  L73-73  function  tests: bulk-import-csv-parse, cap-036-batch2-ui, crew-checklist, delivery-email-intake (+21)
find  L74-74  function  tests: ai-bench, appointment-shift, approval-stage, asset-outlook (+146)
buildSummary  L77-88  function  calls: find  tests: intake-flow-i18n
selfCheckFor  L89-96  function  tests: intake-flow-i18n
esc  L97-97  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
mount  L113-207  function  calls: esc, T, pick, find, selfCheckFor, buildSummary, paint, send  tests: intake-flow-i18n, tenant-submit-request

## photo-markup.js
fitSize  L15-22  function  tests: photo-markup
markedName  L24-27  function  tests: photo-markup
drawShape  L29-55  function  calls: draw
report  L58-62  function  tests: activity-log, append-id-race, ar-report-core, asset-seed-delivery (+84)
open  L64-169  function  calls: report, drawShape, fitSize, say, fail, load  tests: access-code-visibility, ar-report-core, asset-outlook, asset-recall (+156)

## push-client.js
tx  L24-24  function  tests: bg-upload-queue, delivery-email-intake, intake-guided, str-cleaning (+1)
base  L29-29  function  tests: activity-log, after-photo-skip, ai-bench, ai-eval-checks (+64)
token  L30-30  function  tests: activity-log, admin-share-attachments-smoke, after-photo-skip, ai-eval-checks (+124)
detectPlatform  L31-37  function
standalone  L38-38  function  tests: push-a2hs-card, push-approve-first, scope-core, tenant-dispatch-multi-tenant-unit (+5)
supported  L39-39  function
b64uToBytes  L40-40  function
api  L41-44  function  calls: base, token  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+78)
el  L45-50  function  tests: ai-eval-checks, asset-warranty, bg-upload-queue, demo-hub-screen (+17)
currentSub  L54-57  function  calls: supported
refresh  L58-63  function  calls: currentSub, api  tests: bg-upload-queue, build-ages, build-version-stamp, delivery-rsvp-ui (+14)
say  L64-64  function  calls: render  tests: append-id-race, bill-number, bug-class-tripwires, build-queue-links (+36)
enableHere  L65-77  function  calls: say, api, b64uToBytes, detectPlatform, refresh
setEnabled  L78-78  function  calls: api, refresh, say
removeDev  L79-82  function  calls: api, currentSub, refresh, say
testDev  L83-83  function  calls: say, api
hereBlock  L85-101  function  calls: detectPlatform, el, supported, standalone, tx
deviceRow  L102-115  function  calls: el, setEnabled, testDev, removeDev
render  L116-128  function  calls: el, hereBlock, deviceRow, testDev  tests: access-code-visibility, asset-outlook, client-quota-resilience, command-center-aging (+20)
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
h  L212-224  function  tests: ai-bench, appointment-shift, asset-outlook, asset-registry (+129)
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
cfg.worker  L40-40  method  tests: appointment-shift, asset-outlook, asset-seed-delivery, bg-upload-server (+55)
cfg.token  L41-41  method  tests: appointment-shift, bg-upload-server, config-redaction, delivery-email-intake (+29)
cfg.uploader  L42-42  method  tests: bg-upload-server
cfg.t  L43-43  method  tests: appointment-shift, asset-outlook, asset-seed-delivery, bg-upload-server (+49)
cfg.extra  L46-46  method  tests: appointment-shift, asset-seed-delivery, bg-upload-server, delivery-email-intake (+33)
now  L57-57  function  tests: access-code-visibility, activity-log, appointment-shift, ar-invoices (+181)
T  L58-58  function  tests: activity-log, asset-outlook, asset-registry, asset-seed-delivery (+32)
uuid  L60-63  function  calls: now
report  L64-67  function  tests: activity-log, append-id-race, ar-report-core, asset-seed-delivery (+84)
emit  L68-70  function  calls: plain, report  tests: asset-seed-delivery, estimate-translation
plain  L71-71  function  tests: ai-bench, ai-eval-checks, ai-house-facts, appointment-shift (+104)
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
enqueue  L143-170  function  calls: toArray, ensureGuard, uuid, render, storeNew, pump  tests: bg-upload-queue, fi-urgent-send, vendor-additional-work-ui
storeNew  L172-177  function  calls: openDb, toMemory, idb
toMemory  L178-181  function  calls: report
extraBody  L184-184  function  calls: report
post  L185-199  function  calls: extraBody  tests: activity-log, delivery-email-intake, insp-billing, instant-fee-pad-credit-sweep (+22)
classify  L201-210  function  tests: ar-invoices, delivery-rsvp-ui, deposit-paid-who-to-pay, judge-write-gate
folderKey  L211-211  function
postIntent  L213-218  function  calls: post, classify
postSession  L219-229  function  calls: folderKey, post, classify
putDrive  L230-243  function
postAttach  L244-250  function  calls: post, classify
backoff  L253-253  function  tests: fi-photo-quota, fi-photo-uploader-client, mq-save-and-cron-storm, read-layer (+3)
fail  L254-258  function  calls: report, saveRow, emit  tests: access-code-visibility, activity-log, agent-permissions, ai-eval-checks (+261)
handle  L260-277  function  calls: saveRow, fail, now, backoff  tests: bg-upload-server, bug-class-tripwires, delivery-email-intake, delivery-job-po-prep (+27)
claim  L278-294  function  calls: openDb, now  tests: asset-seed-delivery, delivery-email-intake, demo-slots, deposit-paid-who-to-pay (+27)
processRow  L295-327  function  calls: claim, emit, render, getBlob, fail, postSession, handle, folderKey, putDrive, saveRow, postAttach, dropBlob (+3)
currentWho  L328-328  function  calls: report
runPass  L329-369  function  calls: saveRow, currentWho, now, postIntent, handle, processRow
pump  L370-376  function  calls: ready, runPass, report, finishPump  tests: bg-upload-queue, fi-multi-unit-building, fi-photo-uploader-client
finishPump  L377-384  function  calls: render, pump, now
ready  L385-385  function  tests: bg-upload-queue, delivery-email-intake, delivery-rsvp-ui, dupe-guard (+18)
status  L388-398  function  tests: activity-log, admin-items-summarize-test, admin-share-attachments-smoke, after-photo-skip (+233)
list  L399-405  function  calls: plain  tests: access-code-visibility, activity-log, admin-items-summarize-test, after-photo-skip (+179)
retry  L406-413  function  calls: saveRow, render, pump  tests: ai-eval-checks, appointment-shift, asset-outlook, asset-recall (+66)
el  L422-422  function  tests: ai-eval-checks, asset-warranty, bg-upload-queue, demo-hub-screen (+17)
n  L423-423  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+379)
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
$  L67-67  function-expr  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+330)
esc  L68-68  function-expr  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
report  L69-69  function-expr  tests: activity-log, append-id-race, ar-report-core, asset-seed-delivery (+84)
idbOpen  L73-73  function
kvGet  L74-74  function
kvSet  L75-75  function
persist  L77-77  function  calls: kvSet  tests: fi-premier-repair, fi-round2, fi-visit-bookings, message-queue-page (+2)
persistNow  L78-78  function  calls: kvSet
