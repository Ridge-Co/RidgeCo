# root-js-2 - tasks-app.js, tasks-store.js, tasks-sw.js, tasks-theme.js, tenant-i18n.js, tenant-roster.js, test-login.js, vendor-home.js, vendor-i18n.js, vendor-invoice.js
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>


## tasks-app.js
all  L81-81  function  tests: access-code-visibility, ai-bench, ai-eval-checks, appointment-shift (+201)
live  L82-82  function  calls: all  tests: admin-items-summarize-test, ai-bench, ai-eval-checks, appointment-shift (+105)
tagIdsOf  L83-83  function
statusMap  L84-84  function  calls: all
statusByName  L85-85  function  calls: all
doneStatus  L86-86  function  calls: all  tests: tasks-store
todoStatus  L87-87  function  calls: all
setting  L88-88  function  tests: asset-outlook, delivery-email-intake, instant-fee-pad-credit-sweep, json-cells-safe-failure-reports (+10)
tagName  L89-89  function  tests: bg-upload-queue
mutate  L92-98  function  calls: ulid, persistNow, schedulePush  tests: fi-move-issue, fi-reorder-apply, property-ref-registry
toast  L99-99  function  calls: $, esc  tests: asset-outlook, fi-billing-card, fi-duplicate-check, fi-match-originals (+14)
trash  L100-100  function  calls: mutate, render, toast  tests: bg-upload-queue, bg-upload-server, devlog-tools, fi-attach-drive-originals (+4)
api  L104-108  function  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+78)
schedulePush  L109-109  function  calls: banner
editing  L112-112  function  tests: delivery-rsvp-ui, fi-move-issue, fi-premier-repair, pr-touches (+6)
softRender  L113-113  function  calls: editing, render
document.addEventListener('focusout')  L114-114  callback  calls: editing, render
push  L115-129  function  calls: banner, api, persist, showLogin, render, report, persistNow, softRender, schedulePush  tests: activity-log, admin-share-attachments-smoke, agent-permissions, ai-bench (+226)
pull  L130-141  function  calls: api, persist, showLogin, render, banner, softRender  tests: combined-invoice, demo-guard, hub-improvements-sweep, property-toggles (+7)
pullLoop  L142-146  function  calls: pull
banner  L147-155  function  calls: $  tests: asset-outlook, asset-warranty, delivery-rsvp-ui, deploy-reload-no-stampede (+16)
quickBar  L159-161  function
bindQuick  L162-180  function  calls: $, parseQuick, go, toast, freeTag, live, todoStatus, mutate, ulid, render
freeTag  L181-185  function  calls: all, ulid, mutate
tagPills  L186-186  function  calls: tagIdsOf, safeColor, chipStyle, esc, tagName
taskRow  L187-193  function  calls: statusMap, safeColor, chipStyle, esc, tagPills
bindRows  L194-204  function  calls: statusMap, todoStatus, doneStatus, mutate, render, taskMenu, reorder
reorder  L205-205  function  calls: live, mutate, render  tests: crew-stock, fi-areas-no-photo-marker, fi-reorder-apply, pre-build-gate (+1)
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
render  L482-492  function  calls: $, quickBar, bindView  tests: access-code-visibility, asset-outlook, client-quota-resilience, command-center-aging (+20)
showLogin  L494-507  function  calls: $, api, render, persist, kvSet, start
start  L508-512  function  calls: push, pull, all, render, pullLoop  tests: access-code-visibility, activity-log, append-id-race, appointment-shift (+117)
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
TasksStore.setMode  L435-435  class-method  tests: tasks-list-sync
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
TasksStore.watch  L708-725  class-method  tests: tasks-list-sync, tasks-store
TasksStore.mirror  L726-730  class-method  tests: tasks-store, tasks-worker
TasksStore.health  L732-736  class-method  tests: tasks-list-sync, tasks-store, tasks-worker
TasksStore.fetch  L739-873  class-method async  calls: J, ulid, ctEq, sha256Hex, randHex, pbkdf2  tests: activity-log, tasks-list-sync, tasks-store, tasks-worker
TasksStore.tagByName  L874-874  class-method
TasksStore.internal  L877-882  class-method async  tests: activity-log, tasks-store, tasks-worker

## tasks-sw.js
self.addEventListener('install')  L5-5  callback
self.addEventListener('activate')  L6-6  callback
self.addEventListener('fetch')  L7-14  callback

## tasks-theme.js
etHour  L6-6  function  tests: delivery-email-intake, delivery-job-po-prep, estimate-sms, fix-check (+14)
isNight  L7-7  function  tests: tasks-theme
wantDark  L8-8  function  calls: isNight  tests: tasks-theme
getPref  L11-11  function
apply  L12-16  function  calls: wantDark, getPref, etHour  tests: appointment-shift, approval-stage, asset-seed-delivery, bulk-import-csv-parse (+30)
setPref  L17-17  function  calls: apply

## tenant-i18n.js
_tDict  L79-84  function
tenantT  L85-103  function  calls: _tDict  tests: tenant-i18n
tenantTranslateTree  L104-118  function  calls: tenantT
tenantStartObserver  L120-134  function  calls: tenantT, tenantTranslateTree
tenantSetLang  L136-146  function  calls: tenantTranslateTree, tenantStartObserver, tenantDrawToggles  tests: tenant-i18n
tenantDrawToggles  L147-157  function
document.addEventListener('DOMContentLoaded')  L158-161  callback  calls: tenantDrawToggles, tenantTranslateTree, tenantStartObserver
window.alert  L164-164  function-expr  calls: tenantT  tests: appointment-shift, buildium-notice-intake, delivery-email-intake, delivery-rsvp-ui (+25)
window.confirm  L165-165  function-expr  calls: tenantT  tests: delivery-email-intake, delivery-rsvp-ui, dupe-guard, intake-flow-i18n (+18)
window.prompt  L166-166  function-expr  calls: tenantT  tests: delivery-rsvp-ui, fi-visit-bookings, intake-flow-i18n, property-toggles (+9)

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
window.confirm  L137-137  function-expr  tests: delivery-email-intake, delivery-rsvp-ui, dupe-guard, intake-flow-i18n (+18)
window.prompt  L138-138  function-expr  tests: delivery-rsvp-ui, fi-visit-bookings, intake-flow-i18n, property-toggles (+9)
window.alert  L139-139  function-expr  tests: appointment-shift, buildium-notice-intake, delivery-email-intake, delivery-rsvp-ui (+25)
setVal  L142-148  function
fillAdminInputs  L149-163  function  calls: setVal
tryLogin  L164-170  function
banner  L171-178  function  tests: asset-outlook, asset-warranty, delivery-rsvp-ui, deploy-reload-no-stampede (+16)
ready  L179-187  function  calls: banner, fillAdminInputs, tryLogin  tests: bg-upload-queue, delivery-email-intake, delivery-rsvp-ui, dupe-guard (+18)

## vendor-home.js
VendorHome.lc  L32-32  function
VendorHome.isTrue  L33-33  function
VendorHome.enabled  L36-47  function  tests: vendor-home
VendorHome.billsByWO  L49-53  function
VendorHome.groupOf  L56-71  function  tests: vendor-home
VendorHome.tabOf  L72-77  function  tests: vendor-home
VendorHome.nextAction  L79-90  function  tests: vendor-home
VendorHome.safeToTap  L91-91  function  tests: vendor-home
VendorHome.priRank  L93-93  function
VendorHome.sortTodo  L95-100  function  calls: groupOf  tests: vendor-home
VendorHome.sortWaiting  L102-106  function  calls: groupOf
VendorHome.headingFor  L107-107  function  tests: vendor-home
VendorHome.split  L110-119  function  calls: groupOf  tests: vendor-home
VendorHome.counts  L120-120  function  calls: groupOf  tests: vendor-home
VendorHome.pruneFailed  L123-127  function  tests: vendor-home
VendorHome.on  L133-133  function  tests: vendor-home
VendorHome.init  L134-140  function  tests: vendor-home
VendorHome.moveNoWoButtons  L143-155  function  calls: t
VendorHome.readFailed  L157-160  function
VendorHome.writeFailed  L161-164  function
VendorHome.setFailed  L165-165  function
VendorHome.clearFailed  L166-166  function
VendorHome.fetchAll  L169-180  function  calls: apiList, comparePaidDate, renderTabs
VendorHome.listFor  L181-183  function  tests: vendor-home
VendorHome.regroup  L184-184  function  tests: vendor-home
VendorHome.groupForWO  L185-185  function  calls: groupOf
VendorHome.buildTabs  L187-203  function  calls: esc, t, switchTab
VendorHome.renderTabs  L204-213  function  calls: counts
VendorHome.syncTabs  L214-222  function
VendorHome.addFiltersButton  L224-233  function  calls: t
VendorHome.emptyMessage  L235-239  function
VendorHome.headingHtml  L241-241  function  calls: esc, t
VendorHome.actionHtml  L244-261  function  calls: esc, t, paidDateOf, fmtPaidDate  tests: vendor-home
VendorHome.idxOf  L263-267  function
VendorHome.note  L268-268  function  calls: esc
VendorHome.openCard  L271-276  function  calls: toggleCard  tests: vendor-home
VendorHome.holdThenSend  L279-298  function  calls: esc, t
VendorHome.checklistBlocks  L304-309  function  calls: checklistGate, note  tests: vendor-home
VendorHome.runStatus  L310-317  function  calls: note, t, submitStatus  tests: vendor-home
VendorHome.runAccept  L318-322  function  calls: note, t, acceptWO  tests: vendor-home
VendorHome.afterResult  L324-330  function  calls: note, t, loadWorkOrders
VendorHome.tap  L333-351  function  calls: openSchedModal, openBillModal, claimSubmit, t, release, note  tests: vendor-home
VendorHome.decline  L353-353  function  calls: declineWO  tests: vendor-home
VendorHome.ensureLoaded  L357-362  function  calls: loadPortalAttachments, loadEstimateWidget, loadVendorNearbyWOs, loadVendorTimeTracking, loadVendorReceipts, loadVendorBillSummary  tests: vendor-home
VendorHome.resetLoaded  L363-363  function  tests: vendor-home

## vendor-i18n.js
_esDict  L687-692  function
_esCase  L693-697  function
esT  L698-720  function  calls: _esDict, _esCase  tests: bg-upload-queue, vendor-i18n, vendor-invoice-v2-portal, vendor-spanish
esTranslateTree  L721-737  function  calls: esT
esStartObserver  L739-754  function  calls: esT, esTranslateTree
window.alert  L757-757  function-expr  calls: esT  tests: appointment-shift, buildium-notice-intake, delivery-email-intake, delivery-rsvp-ui (+25)
window.confirm  L758-758  function-expr  calls: esT  tests: delivery-email-intake, delivery-rsvp-ui, dupe-guard, intake-flow-i18n (+18)
window.prompt  L759-759  function-expr  calls: esT  tests: delivery-rsvp-ui, fi-visit-bookings, intake-flow-i18n, property-toggles (+9)

## vendor-invoice.js
VendorInvoice.G  L22-22  function
VendorInvoice.E  L23-23  function
VendorInvoice.configure  L24-24  function  tests: vendor-invoice-v2-portal
VendorInvoice.T  L25-25  function  tests: vendor-invoice-v2-portal
VendorInvoice.tf  L27-27  function  calls: T  tests: vendor-invoice-v2-portal
VendorInvoice.typeLabel  L29-29  function  calls: T
VendorInvoice.esc  L30-30  function
VendorInvoice.lang  L31-31  function  tests: vendor-invoice-v2-portal
VendorInvoice.sess  L32-32  function  tests: vendor-invoice-v2-portal
VendorInvoice.vendorId  L33-33  function  tests: vendor-invoice-v2-portal
VendorInvoice.call  L34-38  function  tests: vendor-invoice-v2-portal
VendorInvoice.say  L39-39  function
VendorInvoice.report  L40-40  function
VendorInvoice.serverMsg  L42-46  function  calls: T
VendorInvoice.r2  L52-52  function
VendorInvoice.money  L53-53  function  tests: vendor-invoice-v2-hub, vendor-invoice-v2-portal
VendorInvoice.isOff  L54-54  function
VendorInvoice.idList  L55-55  function
VendorInvoice.fmtMinutes  L56-56  function
VendorInvoice.dayOf  L57-57  function
VendorInvoice.fmtDay  L58-63  function
VendorInvoice.today  L64-64  function  tests: vendor-invoice-v2-portal
VendorInvoice.visitRows  L67-73  function
VendorInvoice.freeVisits  L75-77  function  tests: vendor-invoice-v2-portal
VendorInvoice.takenReceipts  L79-88  function  tests: vendor-invoice-v2-portal
VendorInvoice.receiptPay  L89-89  function
VendorInvoice.receiptHasPhoto  L90-90  function
VendorInvoice.computeTotals  L93-108  function  tests: vendor-invoice-v2-portal
VendorInvoice.newestApproved  L109-116  function
VendorInvoice.estimateLines  L117-121  function
VendorInvoice.estimateTotal  L122-126  function
VendorInvoice.ceilingFor  L128-133  function  tests: vendor-invoice-v2-portal
VendorInvoice.checkReceiptForm  L135-141  function  tests: vendor-invoice-v2-portal
VendorInvoice.reviewReasons  L143-152  function  tests: vendor-invoice-v2-portal
VendorInvoice.descriptionFrom  L154-159  function
VendorInvoice.photoSidesToFix  L163-170  function  tests: vendor-invoice-v2-portal
VendorInvoice.billPhase  L172-180  function  tests: vendor-invoice-v2-portal
VendorInvoice.truckKey  L182-182  function  tests: vendor-invoice-v2-portal
VendorInvoice.storageOf  L183-183  function
VendorInvoice.truckLoad  L184-188  function  calls: report
VendorInvoice.truckSave  L189-193  function  calls: report  tests: vendor-invoice-v2-portal
VendorInvoice.truckSum  L194-194  function
VendorInvoice.truckDesc  L195-195  function  calls: money
VendorInvoice.buildPayload  L197-210  function  tests: vendor-invoice-v2-hub, vendor-invoice-v2-portal
VendorInvoice.onChange  L214-214  function  tests: vendor-invoice-v2-portal
VendorInvoice.changed  L215-218  function  calls: report  tests: vendor-invoice-v2-hub, vendor-invoice-v2-portal
VendorInvoice.ensureCss  L240-244  function
VendorInvoice.btn  L245-245  function  calls: esc
VendorInvoice.loadingHtml  L246-246  function  calls: esc, T  tests: vendor-invoice-v2-portal
VendorInvoice.errorHtml  L247-247  function  calls: esc, btn, T
