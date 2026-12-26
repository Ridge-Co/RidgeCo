# root-js-1 - admin-view.js, crew-store.js, failure-reporter.js, hub-invoice-v2.js, intake-flow.js, photo-markup.js, plate-reader.js, push-client.js, rc-draft.js, rc-listen.js, rc-ui.js
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>


## admin-view.js
report  L19-19  function  tests: activity-log, append-id-race, ar-paylink-failures, ar-report-core (+88)
window.RCAdminView.bar  L38-55  method  calls: draw  tests: bg-upload-queue, draft-bar, fi-original-photos-client, fi-photo-uploader-client (+6)
window.RCAdminView.exit  L56-60  method  calls: report  tests: appointment-shift, asset-outlook, bg-upload-queue, bg-upload-server (+62)
window.RCAdminView.end  L62-68  method  calls: report  tests: appointment-shift, asset-outlook, delivery-appliance-gate, delivery-email-intake (+24)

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
report  L79-95  function  calls: clip, consoleErr, hubFor  tests: activity-log, append-id-race, ar-paylink-failures, ar-report-core (+88)
window.addEventListener('error')  L98-112  callback  calls: report, toast, consoleErr
window.addEventListener('unhandledrejection')  L115-125  callback  calls: consoleErr, report, toast
reportAfterHubCheck  L170-188  function  calls: recentlyHidden, hubFor, report, toast, consoleErr
window.hubReportFailure  L189-195  function-expr  calls: reportAfterHubCheck, report, toast  tests: asset-outlook, bg-upload-queue, devlog-tools, failure-badge-customer-pages (+9)
paint  L203-222  function  calls: hubFor, consoleErr  tests: admin-items-summarize-test, ai-bench, ai-eval-checks, asset-warranty (+15)
badge  L224-243  function  calls: paint, hubFor, consoleErr  tests: after-photo-skip, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+11)

## hub-invoice-v2.js
HubInvoiceV2.G  L16-16  function
HubInvoiceV2.esc  L17-17  function
HubInvoiceV2.englishHalf  L19-19  function
HubInvoiceV2.api  L20-20  function  tests: vendor-invoice-v2-hub
HubInvoiceV2.toast  L21-21  function  tests: vendor-invoice-v2-hub
HubInvoiceV2.VI  L22-22  function
HubInvoiceV2.r2  L23-23  function
HubInvoiceV2.money  L24-24  function  tests: vendor-invoice-v2-hub
HubInvoiceV2.fresh  L25-25  function
HubInvoiceV2.skipsOf  L30-35  function  tests: vendor-invoice-v2-hub
HubInvoiceV2.isWaiting  L36-36  function
HubInvoiceV2.billPickable  L38-42  function  tests: vendor-invoice-v2-hub
HubInvoiceV2.listed  L43-43  function  tests: vendor-invoice-v2-hub
HubInvoiceV2.waitingReasons  L45-54  function  calls: money  tests: vendor-invoice-v2-hub
HubInvoiceV2.skipLine  L55-55  function
HubInvoiceV2.reviewCardHtml  L56-73  function  calls: esc, money  tests: vendor-invoice-v2-hub
HubInvoiceV2.reviewResultHtml  L75-82  function  calls: esc  tests: vendor-invoice-v2-hub
HubInvoiceV2.mountWO  L85-128  function  calls: api, esc, money  tests: vendor-invoice-v2-hub
HubInvoiceV2.needsV2  L130-133  function
HubInvoiceV2.bindReview  L134-148  function  calls: api, toast
HubInvoiceV2.mountList  L151-164  function  calls: api, esc  tests: vendor-invoice-v2-hub
HubInvoiceV2.v2List  L168-171  function  calls: api
HubInvoiceV2.panelShown  L173-173  function  tests: vendor-invoice-v2-hub
HubInvoiceV2.mountBillPanel  L174-194  function  calls: esc, check  tests: vendor-invoice-v2-hub
HubInvoiceV2.loadPanel  L195-213  function  calls: api, esc
HubInvoiceV2.panelTotals  L214-218  function
HubInvoiceV2.drawPanel  L219-255  function  calls: esc, money, save
HubInvoiceV2.save  L256-273  function  calls: api, esc, money, toast  tests: vendor-invoice-v2-hub

## intake-flow.js
['Carpentry','Painting','Flooring','Roofing','Windows','Locks','Landscaping','Cleaning','PestControl'].forEach#0  L52-52  callback
pick  L73-73  function  tests: bulk-import-csv-parse, cap-036-batch2-ui, crew-checklist, delivery-email-intake (+23)
find  L74-74  function  tests: ai-bench, appointment-shift, approval-stage, asset-outlook (+160)
buildSummary  L77-88  function  calls: find  tests: intake-flow-i18n
selfCheckFor  L89-96  function  tests: intake-flow-i18n
esc  L97-97  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
mount  L113-207  function  calls: esc, T, pick, find, selfCheckFor, buildSummary, paint, send  tests: intake-flow-i18n, tenant-submit-request

## photo-markup.js
fitSize  L15-22  function  tests: photo-markup
markedName  L24-27  function  tests: photo-markup
drawShape  L29-55  function  calls: draw
report  L58-62  function  tests: activity-log, append-id-race, ar-paylink-failures, ar-report-core (+88)
open  L64-169  function  calls: report, drawShape, fitSize, say, redraw, fail, close, load  tests: access-code-visibility, ar-report-core, asset-outlook, asset-recall (+164)

## plate-reader.js
reasonText  L19-22  function
thumb  L23-27  function  calls: esc  tests: plate-reader, wo-photo-delete-size
what  L28-31  function  calls: esc  tests: access-code-visibility, admin-items-summarize-test, ai-eval-checks, appointment-shift (+153)
row  L32-35  function  calls: thumb  tests: access-code-visibility, activity-log, admin-share-attachments-smoke, ai-bench (+237)
group  L36-40  function  calls: esc  tests: ar-report-core, asset-outlook, asset-recall, attachments-scope (+43)
resultHtml  L41-62  function  calls: esc, group, row, what, reasonText
slotRender  L63-78  function  calls: esc, resultHtml, plateRun
slotError  L79-85  function  calls: esc, plateSlotLoad
plateSlotLoad  L86-95  function  calls: api, slotError, slotRender
plateRun  L97-122  function  calls: slotRender, api, toast, slotError
kindOptions  L126-128  function  calls: esc
field  L129-132  function  calls: esc  tests: access-code-visibility, activity-log, admin-items-summarize-test, ai-eval-checks (+97)
heldCard  L133-144  function  calls: esc, thumb, reasonText, kindOptions, field
replCard  L145-151  function  calls: esc, thumb, what
reviewRender  L152-173  function  calls: esc, row, what, reviewAct
reviewAct  L174-199  function  calls: api, toast, plateReviewLoad
plateReviewLoad  L200-211  function  calls: api, reviewRender, esc  tests: plate-reader

## push-client.js
tx  L24-24  function  tests: bg-upload-queue, delivery-email-intake, intake-guided, str-cleaning (+1)
base  L29-29  function  tests: activity-log, after-photo-skip, ai-bench, ai-eval-checks (+73)
token  L30-30  function  tests: activity-log, admin-share-attachments-smoke, after-photo-skip, ai-eval-checks (+137)
detectPlatform  L31-37  function
standalone  L38-38  function  tests: push-a2hs-card, push-approve-first, scope-core, tenant-dispatch-multi-tenant-unit (+6)
supported  L39-39  function
b64uToBytes  L40-40  function
api  L41-44  function  calls: base, token  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+85)
el  L45-50  function  tests: ai-eval-checks, asset-warranty, bg-upload-queue, demo-hub-screen (+19)
currentSub  L54-57  function  calls: supported
refresh  L58-63  function  calls: currentSub, api  tests: bg-upload-queue, build-ages, build-version-stamp, delivery-rsvp-ui (+15)
say  L64-64  function  calls: render  tests: append-id-race, bill-number, bug-class-tripwires, build-queue-links (+40)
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

## rc-draft.js
readStore  L35-38  function
writeStore  L39-44  function
isSensitive  L46-50  function
container  L51-51  function  tests: bg-upload-queue, cap-036-batch2-ui, draft-bar, ui-check (+1)
skip  L52-58  function  calls: isSensitive, container  tests: after-photo-skip, append-id-race, asset-recall, asset-seed-delivery (+46)
clean  L60-60  function  tests: asset-outlook, asset-recall, combined-invoice, contact-role-collision (+56)
short  L62-62  function  calls: clean  tests: ai-bench, ai-eval-checks, asset-recall, config-redaction (+59)
labelOf  L63-81  function  calls: clean, short
groupOf  L82-89  function  calls: container, clean  tests: vendor-home
valueOf  L90-90  function  tests: build-index, draft-bar
shown  L91-98  function  calls: clean  tests: access-code-visibility, asset-outlook, client-quota-resilience, contact-dedup-finder (+61)
note  L100-111  function  calls: skip, container, wasOpen, valueOf, labelOf, groupOf  tests: ai-eval-checks, asset-recall, asset-seed-delivery, bill-to-note (+111)
save  L112-123  function  calls: readStore, writeStore  tests: after-photo-skip, appointment-shift, asset-registry, asset-seed-delivery (+80)
forget  L124-130  function  calls: readStore, writeStore, redraw  tests: crew-store, draft-bar, property-ref-registry
window.rcDraftClear  L132-139  function-expr  calls: writeStore, redraw, forget  tests: draft-bar
window.addEventListener('pagehide')  L143-143  callback  calls: save
document.addEventListener('submit')  L145-145  callback
wasOpen  L148-148  function
openWindows  L149-154  function  calls: wasOpen
document.addEventListener('close')  L182-182  callback
visible  L188-188  function  tests: access-code-visibility, appointment-shift, asset-outlook, bg-upload-queue (+71)
apply  L189-202  function  calls: visible  tests: appointment-shift, approval-stage, asset-seed-delivery, bulk-import-csv-parse (+33)
fillPending  L203-211  function  calls: apply, forget  tests: draft-bar
restore  L212-222  function  calls: apply, forget, fillPending  tests: delivery-rsvp-ui, demo-seed, door-watchdog, draft-bar (+5)
offerable  L226-236  function  calls: isSensitive, valueOf
button  L237-245  function  tests: after-photo-skip, asset-outlook, asset-warranty, build-queue-links (+70)
redraw  L246-288  function  calls: offerable, close, shown, button, restore
close  L289-289  function  tests: dupe-guard, failure-ledger, fix-check, insp-booking (+20)
offer  L290-330  function  calls: readStore, skip, labelOf, groupOf, writeStore, offerable, button, restore, forget, close, redraw  tests: append-id-race, insp-booking, receipt-recon-reassign-refund-search, str-cal-impersonate (+7)
start  L331-331  function  tests: access-code-visibility, activity-log, append-id-race, appointment-shift (+122)

## rc-listen.js
clean  L20-34  function  tests: asset-outlook, asset-recall, combined-invoice, contact-role-collision (+56)
chunks  L36-51  function  calls: clean  tests: listen-button
report  L58-61  function  tests: activity-log, append-id-race, ar-paylink-failures, ar-report-core (+88)
note  L63-63  function  calls: draw  tests: ai-eval-checks, asset-recall, asset-seed-delivery, bill-to-note (+111)
fail  L64-64  function  calls: stopVoice, report, note  tests: access-code-visibility, activity-log, agent-permissions, ai-eval-checks (+274)
stopVoice  L67-67  function
voice  L69-83  function  calls: go  tests: delivery-email-intake, fi-billed-collapse, fi-contractor-wording, fi-electrical-panel (+4)
speakPiece  L84-94  function  calls: note, draw, voice, stopVoice, fail
say  L96-100  function  calls: stopVoice, note, voice, clean, report  tests: append-id-race, bill-number, bug-class-tripwires, build-queue-links (+40)
wake  L103-111  function  calls: report, hint
hint  L113-113  function  calls: draw  tests: fi-electrical-panel, fix-check, plate-reader, receipt-accuracy (+5)
root.document.addEventListener('visibilitychange')  L114-118  callback  calls: wake, stopVoice, speakPiece
root.addEventListener('pagehide')  L119-119  callback  calls: stopVoice
build  L133-149  function  calls: close, disarm, stopVoice, speakPiece, toggle, next, speed, act  tests: admin-items-summarize-test, ai-bench, attachments-scope, bg-upload-server (+99)
place  L150-155  function  tests: bg-upload-queue, crew-checklist, crew-visit-worker, delivery-rsvp-ui (+32)
draw  L156-174  function  calls: wake, place  tests: bg-upload-queue, devlog-tools, message-queue-page, payment-schedule
disarm  L177-177  function
toggle  L178-183  function  calls: disarm, stopVoice, note, speakPiece  tests: after-photo-skip, checklist-checkbox-size, dupe-guard, instant-fee-pad-credit-sweep (+20)
speed  L184-188  function  calls: report, stopVoice, speakPiece, draw  tests: appointment-shift, insp-billing, vendor-suggest
next  L189-194  function  calls: disarm, stopVoice, report, say  tests: activity-log, append-id-race, appointment-shift, asset-outlook (+89)
act  L195-207  function  calls: disarm, draw, say, stopVoice, report  tests: bill-to-note, delivery-email-intake, demo-hub-screen, fi-photo-uploader-client (+5)
leave  L209-209  function  calls: report  tests: bg-upload-queue, delivery-appliance-gate, delivery-email-intake, delivery-job-po-prep (+19)
play  L210-219  function  calls: build, leave, disarm, stopVoice, chunks, report, note, say, speakPiece  tests: cap-036-batch2-ui, fi-duplicate-check
close  L220-224  function  calls: leave, disarm, stopVoice, wake, draw  tests: dupe-guard, failure-ledger, fix-check, insp-booking (+20)
root.RCListen.config  L227-227  method  tests: asset-recall, build-ages, delivery-appliance-gate, delivery-email-intake (+9)
root.RCListen.isOpen  L229-229  method
root.RCListen.current  L229-229  method  tests: build-index, delivery-email-intake, delivery-rsvp-ui, helper-vendors (+4)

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
h  L212-224  function  tests: ai-bench, appointment-shift, asset-outlook, asset-registry (+139)
nextId  L226-226  function  tests: council-drain, dupe-guard, instant-fee-pad-credit-sweep, message-queue-page (+5)
RC.button  L231-242  function-expr  calls: h  tests: intake-flow-i18n, sms-intake-ui
RC.field  L247-266  function-expr  calls: nextId, h  tests: rc-ui
RC.sheet  L272-327  function-expr  calls: nextId, h, close  tests: command-center-aging, rc-ui
RC._makePrompter  L332-347  function-expr  calls: next  tests: rc-ui
RC._makeToaster  L350-367  function-expr  tests: rc-ui
