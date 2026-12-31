# root-js-3 - tasks-store.js, tasks-sw.js, tasks-theme.js, tenant-i18n.js, tenant-roster.js, test-login.js, vendor-home.js, vendor-i18n.js, vendor-invoice.js, vendor-job-order.js, wo-status.js
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>


## tasks-store.js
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
_tDict  L84-89  function
tenantT  L90-108  function  calls: _tDict  tests: tenant-i18n
tenantTranslateTree  L109-123  function  calls: tenantT
tenantStartObserver  L125-139  function  calls: tenantT, tenantTranslateTree
tenantSetLang  L141-151  function  calls: tenantTranslateTree, tenantStartObserver, tenantDrawToggles  tests: tenant-i18n
tenantDrawToggles  L152-162  function
document.addEventListener('DOMContentLoaded')  L163-166  callback  calls: tenantDrawToggles, tenantTranslateTree, tenantStartObserver
window.alert  L169-169  function-expr  calls: tenantT  tests: appointment-shift, buildium-notice-intake, delivery-email-intake, delivery-rsvp-ui (+26)
window.confirm  L170-170  function-expr  calls: tenantT  tests: delivery-email-intake, delivery-rsvp-ui, dupe-guard, intake-flow-i18n (+20)
window.prompt  L171-171  function-expr  calls: tenantT  tests: delivery-rsvp-ui, fi-visit-bookings, intake-flow-i18n, plate-reader (+11)

## tenant-roster.js
esc  L34-34  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+28)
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
window.alert  L139-139  function-expr  tests: appointment-shift, buildium-notice-intake, delivery-email-intake, delivery-rsvp-ui (+26)
setVal  L142-148  function
fillAdminInputs  L149-163  function  calls: setVal
tryLogin  L164-170  function
banner  L171-178  function  tests: asset-outlook, asset-warranty, delivery-rsvp-ui, deploy-reload-no-stampede (+18)
ready  L179-187  function  calls: banner, fillAdminInputs, tryLogin  tests: bg-upload-queue, delivery-email-intake, delivery-rsvp-ui, dupe-guard (+20)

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
VendorHome.ensureLoaded  L357-363  function  calls: jobAll, loadPortalAttachments, loadEstimateWidget, loadVendorNearbyWOs, loadVendorTimeTracking, loadVendorReceipts, loadVendorBillSummary  tests: vendor-home
VendorHome.resetLoaded  L364-364  function  tests: vendor-home

## vendor-i18n.js
_esDict  L716-721  function
_esCase  L722-726  function
esT  L727-749  function  calls: _esDict, _esCase  tests: bg-upload-queue, vendor-i18n, vendor-invoice-v2-portal, vendor-spanish
esTranslateTree  L750-766  function  calls: esT
esStartObserver  L768-783  function  calls: esT, esTranslateTree
window.alert  L786-786  function-expr  calls: esT  tests: appointment-shift, buildium-notice-intake, delivery-email-intake, delivery-rsvp-ui (+26)
window.confirm  L787-787  function-expr  calls: esT  tests: delivery-email-intake, delivery-rsvp-ui, dupe-guard, intake-flow-i18n (+20)
window.prompt  L788-788  function-expr  calls: esT  tests: delivery-rsvp-ui, fi-visit-bookings, intake-flow-i18n, plate-reader (+11)

## vendor-invoice.js
VendorInvoice.G  L22-22  function
VendorInvoice.E  L23-23  function
VendorInvoice.configure  L24-24  function  tests: vendor-invoice-v2-portal
VendorInvoice.T  L25-25  function  tests: vendor-invoice-v2-portal
VendorInvoice.tf  L27-27  function  calls: T  tests: vendor-invoice-v2-portal
VendorInvoice.typeLabel  L29-29  function  calls: T
VendorInvoice.esc  L30-30  function
VendorInvoice.ownText  L32-32  function
VendorInvoice.lang  L33-33  function  tests: vendor-invoice-v2-portal
VendorInvoice.sess  L34-34  function  tests: vendor-invoice-v2-portal
VendorInvoice.vendorId  L35-35  function  tests: vendor-invoice-v2-portal
VendorInvoice.call  L36-40  function  tests: vendor-invoice-v2-portal
VendorInvoice.say  L41-41  function
VendorInvoice.report  L42-42  function
VendorInvoice.serverMsg  L44-48  function  calls: T
VendorInvoice.r2  L54-54  function
VendorInvoice.money  L55-55  function  tests: vendor-invoice-v2-hub, vendor-invoice-v2-portal
VendorInvoice.isOff  L56-56  function
VendorInvoice.idList  L57-57  function
VendorInvoice.fmtMinutes  L58-58  function
VendorInvoice.dayOf  L59-59  function
VendorInvoice.fmtDay  L60-65  function
VendorInvoice.today  L66-66  function  tests: vendor-invoice-v2-portal
VendorInvoice.visitRows  L69-75  function
VendorInvoice.freeVisits  L77-79  function  tests: vendor-invoice-v2-portal
VendorInvoice.takenReceipts  L81-90  function  tests: vendor-invoice-v2-portal
VendorInvoice.receiptPay  L91-91  function
VendorInvoice.receiptHasPhoto  L92-92  function
VendorInvoice.computeTotals  L95-110  function  tests: vendor-invoice-v2-portal
VendorInvoice.newestApproved  L111-118  function
VendorInvoice.estimateLines  L119-123  function
VendorInvoice.estimateTotal  L124-128  function
VendorInvoice.ceilingFor  L130-135  function  tests: vendor-invoice-v2-portal
VendorInvoice.checkReceiptForm  L137-143  function  tests: vendor-invoice-v2-portal
VendorInvoice.reviewReasons  L145-154  function  tests: vendor-invoice-v2-portal
VendorInvoice.descriptionFrom  L156-161  function
VendorInvoice.photoSidesToFix  L165-172  function  tests: vendor-invoice-v2-portal
VendorInvoice.billPhase  L174-182  function  tests: vendor-invoice-v2-portal
VendorInvoice.truckKey  L184-184  function  tests: vendor-invoice-v2-portal
VendorInvoice.storageOf  L185-185  function
VendorInvoice.truckLoad  L186-190  function  calls: report
VendorInvoice.truckSave  L191-195  function  calls: report  tests: vendor-invoice-v2-portal
VendorInvoice.truckSum  L196-196  function
VendorInvoice.truckDesc  L197-197  function  calls: money
VendorInvoice.buildPayload  L199-212  function  tests: vendor-invoice-v2-hub, vendor-invoice-v2-portal
VendorInvoice.onChange  L216-216  function  tests: vendor-invoice-v2-portal
VendorInvoice.changed  L217-220  function  calls: report  tests: vendor-invoice-v2-hub, vendor-invoice-v2-portal
VendorInvoice.ensureCss  L242-246  function
VendorInvoice.btn  L247-247  function  calls: esc
VendorInvoice.loadingHtml  L248-248  function  calls: esc, T  tests: vendor-invoice-v2-portal
VendorInvoice.errorHtml  L249-249  function  calls: esc, btn, T
VendorInvoice.q  L250-250  function
VendorInvoice.val  L251-251  function
VendorInvoice.bind  L252-258  function  calls: h
VendorInvoice.contactNumber  L262-265  function
VendorInvoice.messageBrettHtml  L266-270  function  calls: esc, T
VendorInvoice.renderVisits  L273-358  function  calls: call, draw, T, esc, fmtDay, typeLabel, btn, saveVisit, val, redraw, fail, say (+2)  tests: vendor-invoice-v2-portal
VendorInvoice.pendingAll  L363-367  function  calls: report
VendorInvoice.pendingPut  L368-373  function  calls: report
VendorInvoice.redrawReceipts  L375-375  function
VendorInvoice.postReceipt  L376-381  function  calls: call  tests: vendor-invoice-v2-portal
VendorInvoice.finishPending  L383-394  function  calls: report, T
VendorInvoice.savePending  L395-395  function
VendorInvoice.resume  L397-412  function
VendorInvoice.renderReceipts  L413-530  function  calls: call, draw, T, esc, money, btn, val, redraw, fail, say, report, ask (+1)  tests: vendor-invoice-v2-portal
VendorInvoice.renderTruckStock  L533-572  function  calls: draw, esc, T, money, btn, val  tests: vendor-invoice-v2-portal
VendorInvoice.renderBillState  L575-617  function  calls: esc, T, btn, money, call, say, ask, go  tests: vendor-invoice-v2-portal
VendorInvoice.openCreate  L620-985  function  tabs: Materials  calls: T, report, say, load, draw, call, esc, btn, val, redraw, fmtDay, typeLabel (+4)  tests: vendor-invoice-v2-portal

## vendor-job-order.js
JobOrder.pad  L28-28  function
JobOrder.iso  L29-29  function
JobOrder.addDays  L30-33  function  tests: vendor-job-order
JobOrder.validDate  L34-38  function
JobOrder.reasonLabel  L39-42  function
JobOrder.checkHold  L44-51  function  calls: validDate  tests: vendor-job-order
JobOrder.holdText  L53-58  function  tests: vendor-job-order
JobOrder.missingForBill  L63-72  function  tests: after-photo-skip, vendor-job-order
JobOrder.woById  L77-81  function
JobOrder.isSkipped  L83-83  function  tests: after-photo-skip
JobOrder.isDone  L85-88  function  tests: vendor-job-order
JobOrder.hasBill  L89-89  function
JobOrder.billNeedsComplete  L90-93  function  tests: vendor-job-order
JobOrder.loadAfter  L95-103  function  calls: api
JobOrder.setAfter  L105-105  function  tests: vendor-job-order
JobOrder.needText  L107-114  function  calls: t
JobOrder.needsHtml  L116-128  function  calls: esc, t
JobOrder.billState  L130-145  function
JobOrder.billMissing  L146-146  function  calls: billState  tests: vendor-job-order
JobOrder.refreshBillPanel  L149-157  function  calls: esc, t  tests: vendor-job-order
JobOrder.cardNeeds  L160-170  function  calls: esc, t  tests: vendor-job-order
JobOrder.closeOverlay  L173-173  function
JobOrder.overlay  L174-182  function  tests: vendor-invoice-v2-portal
JobOrder.askComplete  L186-199  function  calls: esc, t, _openBillModalReal  tests: vendor-job-order
JobOrder.doComplete  L200-220  function  calls: t, api, loadWorkOrders, _openBillModalGated, esc
JobOrder.nudgeInvoice  L223-235  function  calls: loadWorkOrders, esc, t, openBillModal  tests: vendor-job-order
JobOrder.openHold  L238-264  function  calls: esc, t, chip, addDays  tests: vendor-job-order
JobOrder.saveHold  L265-291  function  calls: esc, say, t, api, showActionMsg, loadWorkOrders
JobOrder.skipReasonLabel  L301-304  function
JobOrder.checkSkipReason  L306-310  function  tests: after-photo-skip
JobOrder.skipReasonText  L312-315  function  tests: after-photo-skip
JobOrder.openSkipAfter  L316-333  function  calls: esc, t  tests: after-photo-skip
JobOrder.saveSkipAfter  L334-356  function  calls: esc, say, t, api
JobOrder.readPhotoSkips  L363-376  function  tests: vendor-invoice-v2-portal
JobOrder.photoRule  L379-386  function  tests: vendor-invoice-v2-portal

## wo-status.js
__makeWOStatus  L14-125  function  tests: wo-en-route, wo-status-ssot
