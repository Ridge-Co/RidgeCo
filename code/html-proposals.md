# html-proposals - proposals.html lines 239-835
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

report  L239-239  function  tests: activity-log, append-id-race, ar-report-core, attachments-scope (+77)
store  L240-240  function  tests: activity-log, bg-upload-queue, bg-upload-server, delivery-email-intake (+49)
h  L246-246  function  tests: ai-bench, appointment-shift, asset-registry, bg-upload-server (+113)
ms  L247-247  function  tests: appointment-shift, bg-upload-queue, bg-upload-server, client-quota-resilience (+45)
pct  L248-248  function  tests: insp-billing, scope-rc-materials, vendor-loan-deduction
wide  L249-249  function  tests: asset-registry, checklist-checkbox-size, delivery-email-intake, delivery-ui (+8)
call  L252-263  function async  tests: activity-log, admin-items-summarize-test, admin-share-attachments-smoke, after-photo-skip (+139)
getJSON  L264-264  function  calls: call  tests: delivery-ui
postJSON  L265-265  function  calls: call
toast  L269-273  function  calls: h  tests: fi-billing-card, fi-duplicate-check, fi-match-originals, fi-move-issue (+10)
guarded  L276-282  function async  calls: report, toast  tests: append-id-race, bug-class-tripwires, combined-invoice, demo-guard (+10)
fallbackStage  L286-294  function  calls: ms
isSafe  L295-295  function
onBrett  L296-296  function
prep  L297-303  function  calls: fallbackStage, groupOf  tests: delivery-job-po-prep, wo-duplicate
groupOf  L304-325  function  calls: ms, onBrett, recent  tests: vendor-home
when  L326-326  function  calls: ms  tests: access-code-visibility, admin-items-summarize-test, ai-bench, append-id-race (+178)
recent  L327-327  function  calls: when  tests: dupe-guard, failure-ledger, message-queue-page, pay-bills-auth (+6)
effortParts  L328-335  function
load  L339-355  function async  calls: getJSON, report, toast, h, fillTags, render, maybeSync  tests: appointment-shift, bg-upload-queue, client-quota-resilience, devlog-tools (+34)
maybeSync  L358-380  function async  calls: toast, load, report
fillTags  L381-385  function  calls: h
passes  L388-397  function  calls: isSafe, onBrett  tests: ai-bench, appointment-shift, attachments-scope, delivery-email-intake (+49)
filtering  L398-398  function  tests: sms-delivery-check
sortRows  L399-406  function  calls: when
chip  L409-409  function  calls: h  tests: message-queue-page, pending-info, queue-v2, rc-related (+7)
prUrl  L410-410  function
chipsOf  L411-422  function  calls: effortParts, chip, isSafe, h, prUrl
pushButton  L423-434  function
flagsOf  L435-443  function  calls: onBrett, h
detail  L444-484  function  calls: effortParts, h, chipsOf, flagsOf, isSafe, pushButton  tests: access-code-visibility, activity-log, after-photo-skip, buildium-notice-intake (+54)
card  L485-495  function  calls: pushButton, h, chipsOf, flagsOf, detail  tests: after-photo-skip, bg-upload-queue, client-quota-resilience, command-center-aging (+46)
render  L496-566  function  calls: onBrett, recent, filtering, sortRows, h, detail, ms, overlapsQueue, pct, effortParts, chip, bulkBar  tests: access-code-visibility, client-quota-resilience, command-center-aging, delivery-rsvp-ui (+15)
toks  L570-570  function  tests: delivery-email-intake, vendor-translation
dice  L571-571  function  tests: ops-queue-upgrade
overlapsQueue  L572-572  function  calls: toks, dice
setStage  L575-581  function async  calls: postJSON, load, toast
saveNoteIfChanged  L582-588  function async  calls: postJSON
riskWords  L589-589  function
ACT.open  L591-591  method  calls: wide, render
ACT.approve  L592-596  method  calls: guarded, saveNoteIfChanged, setStage, riskWords
ACT.buildnow  L597-597  method  calls: guarded, saveNoteIfChanged, setStage
ACT.retry-build  L598-598  method  calls: guarded, setStage
ACT.openpr  L599-599  method  calls: prUrl, toast
ACT.marklive  L600-600  method  calls: guarded, setStage
ACT.unblock  L601-602  method  calls: guarded, setStage
ACT.toreview  L603-603  method  calls: guarded, setStage
ACT.wake  L604-604  method  calls: guarded, setStage
ACT.snooze  L605-609  method  calls: toast, guarded, saveNoteIfChanged, setStage
ACT.dropask  L610-610  method
ACT.drop  L611-615  method  calls: toast, guarded, setStage
ACT.dropbuilt  L616-616  method  calls: guarded, setStage
ACT.reviewanyway  L617-617  method  calls: store, groupOf, render
ACT.dropallbuilt  L618-623  method  calls: guarded, bulkWrite
ACT.risk  L624-624  method  calls: guarded, setStage, riskWords
ACT.pin  L625-625  method  calls: guarded, setStage  tests: activity-log
ACT.copy  L626-626  method  calls: openModal, brief
ACT.showall  L627-627  method  calls: render
ACT.bsafe  L629-629  method  calls: guarded, bulkWrite
ACT.bgated  L630-630  method  calls: guarded, bulkWrite
ACT.bpin  L631-631  method  calls: guarded, bulkWrite
ACT.bdropask  L632-632  method
ACT.bdrop  L633-637  method  calls: toast, guarded, bulkWrite
ACT.bclear  L638-638  method  calls: render
ACT.pick  L640-640  method  calls: weekCount
ACT.approveweek  L641-649  method  calls: guarded, postJSON, load, toast
ACT.retry  L651-651  method  calls: toast
ACT.dismiss  L652-652  method  calls: toast
ACT.reload  L653-653  method  calls: load
ACT.forget  L654-654  method  calls: store, load
ACT.savetok  L655-655  method  calls: toast, store, load
ACT.closemodal  L656-656  method
ACT.copymodal  L657-657  method  calls: copyText
bulkWrite  L660-671  function async  calls: postJSON, load, toast, guarded
bulkBar  L672-677  function
weekCount  L678-678  function
document.addEventListener('click')  L680-686  callback
document.addEventListener('change')  L687-691  callback  calls: bulkBar, weekCount
document.addEventListener('focusout')  L693-700  callback  calls: postJSON, report, toast
setTog  L702-702  function
document.getElementById('qsearch').addEventListener('input')  L703-703  callback  calls: render
document.getElementById('fStage').addEventListener('change')  L704-704  callback  calls: render
document.getElementById('fRisk').addEventListener('change')  L705-705  callback  calls: render
document.getElementById('fTag').addEventListener('change')  L706-706  callback  calls: render
document.getElementById('fMine').addEventListener('click')  L707-707  callback  calls: setTog, render
document.getElementById('fStuck').addEventListener('click')  L708-708  callback  calls: setTog, render
document.getElementById('fClear').addEventListener('click')  L709-709  callback  calls: setTog, render
document.getElementById('refresh').addEventListener('click')  L710-710  callback  calls: guarded, load
document.addEventListener('keydown')  L711-711  callback
brief  L714-724  function  calls: isSafe  tests: bg-upload-queue, bg-upload-server, hub-improvements-sweep, instant-fee-pad-credit-sweep (+14)
openModal  L725-725  function  calls: copyText  tests: cap-036-batch2-ui, nearby-wos, vendor-additional-work-ui, wo-checklist-entry
copyText  L726-731  function
noteEdit  L741-741  function
dSkip  L748-752  function
dNote  L753-758  function  calls: dSkip
dSave  L759-765  function
dApply  L769-776  function
dOffer  L777-804  function  calls: btn, dApply
dirty  L807-814  function  tests: deploy-reload-no-stampede, door-watchdog, fi-billed-collapse, fi-match-originals (+5)
banner  L815-824  function  tests: delivery-rsvp-ui, deploy-reload-no-stampede, deposit-paid-who-to-pay, fi-billing-card (+13)
check  L825-835  function  calls: dirty, banner, toast  tests: admin-items-summarize-test, after-photo-skip, ai-bench, appointment-shift (+125)
