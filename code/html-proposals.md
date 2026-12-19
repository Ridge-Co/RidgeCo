# html-proposals - proposals.html lines 259-948
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

report  L259-259  function  tests: activity-log, append-id-race, ar-report-core, asset-seed-delivery (+84)
store  L260-260  function  tests: activity-log, asset-seed-delivery, bg-upload-queue, bg-upload-server (+61)
h  L266-266  function  tests: ai-bench, appointment-shift, asset-outlook, asset-registry (+129)
ms  L267-267  function  tests: appointment-shift, bg-upload-queue, bg-upload-server, client-quota-resilience (+52)
pct  L268-268  function  tests: insp-billing, scope-rc-materials, vendor-loan-deduction
wide  L269-269  function  tests: asset-registry, checklist-checkbox-size, delivery-email-intake, delivery-ui (+8)
call  L272-283  function async  tests: activity-log, admin-items-summarize-test, admin-share-attachments-smoke, after-photo-skip (+163)
getJSON  L284-284  function  calls: call  tests: delivery-ui
postJSON  L285-285  function  calls: call
toast  L289-293  function  calls: h  tests: asset-outlook, fi-billing-card, fi-duplicate-check, fi-match-originals (+14)
guarded  L296-302  function async  calls: report, toast  tests: append-id-race, bug-class-tripwires, combined-invoice, demo-guard (+11)
fallbackStage  L306-314  function  calls: ms
isSafe  L315-315  function
onBrett  L316-316  function
prep  L317-324  function  calls: fallbackStage, kindOf, groupOf  tests: delivery-job-po-prep, ops-queue-prepare, vendor-invoice-v2-hub, wo-duplicate
kindOf  L326-330  function
groupOf  L333-348  function  calls: ms  tests: vendor-home
needsGroup  L350-360  function  calls: staleMerge, onBrett
inTab  L362-369  function  calls: needsGroup, onBrett
when  L370-370  function  calls: ms  tests: access-code-visibility, admin-items-summarize-test, ai-bench, ai-eval-checks (+197)
recent  L371-371  function  calls: when  tests: dupe-guard, failure-ledger, idea-mint, message-queue-page (+8)
effortParts  L372-379  function
load  L383-399  function async  calls: getJSON, report, toast, h, fillTags, render, maybeSync  tests: appointment-shift, asset-outlook, bg-upload-queue, client-quota-resilience (+42)
maybeSync  L402-424  function async  calls: toast, load, report
fillTags  L425-429  function  calls: h
passes  L432-441  function  calls: isSafe, needsGroup  tests: ai-bench, ai-eval-checks, appointment-shift, attachments-scope (+56)
filtering  L442-442  function  tests: asset-warranty, sms-delivery-check
sortRows  L443-450  function  calls: when
chip  L453-453  function  calls: h  tests: idea-mint, message-queue-page, owner-nte, pending-info (+9)
prUrl  L454-454  function
hasPr  L455-455  function
plainImpact  L456-456  function
ageDays  L457-457  function  calls: ms, when
riskReason  L458-458  function
unchecked  L460-460  function  tests: appointment-shift, asset-recall, fi-multi-unit-building, portal-money-firewall (+3)
staleMerge  L461-461  function  calls: ms
mergeRequested  L462-462  function
verdictOf  L464-468  function  calls: report
chipsOf  L469-483  function  calls: effortParts, ageDays, chip, unchecked, isSafe, hasPr, h, prUrl
pushButton  L484-500  function  calls: hasPr, mergeRequested
gatedLine  L501-506  function  calls: unchecked, isSafe, riskReason, h
flagsOf  L507-519  function  calls: h, mergeRequested, staleMerge, onBrett
mergeBlock  L520-531  function  calls: hasPr, verdictOf, h, mergeRequested, prUrl
detail  L532-585  function  calls: effortParts, h, plainImpact, chipsOf, flagsOf, gatedLine, mergeBlock, pushButton, isSafe, unchecked, riskReason  tests: access-code-visibility, activity-log, after-photo-skip, asset-recall (+56)
item  L586-598  function  calls: pushButton, plainImpact, h, chipsOf, flagsOf, gatedLine, detail  tests: admin-items-summarize-test, after-photo-skip, appointment-shift, asset-seed-delivery (+67)
group  L599-603  function  calls: h  tests: ar-report-core, asset-outlook, asset-recall, attachments-scope (+40)
weekPanel  L604-624  function  calls: report, overlapsQueue, h, pct, effortParts, chip
render  L625-681  function  calls: needsGroup, recent, inTab, h, filtering, sortRows, group, weekPanel, ms, plainImpact, detail, bulkBar  tests: access-code-visibility, asset-outlook, client-quota-resilience, command-center-aging (+20)
toks  L685-685  function  tests: delivery-email-intake, vendor-translation
dice  L686-686  function  tests: ops-queue-upgrade
overlapsQueue  L687-687  function  calls: toks, dice
setStage  L690-696  function async  calls: postJSON, load, toast
saveNoteIfChanged  L697-703  function async  calls: postJSON
riskWords  L704-704  function
ACT.open  L706-706  method  calls: wide, render
ACT.approve  L707-711  method  calls: guarded, saveNoteIfChanged, setStage, riskWords
ACT.buildnow  L712-712  method  calls: guarded, saveNoteIfChanged, setStage
ACT.retry-build  L713-713  method  calls: guarded, setStage
ACT.merge  L714-714  method  calls: guarded, setStage
ACT.cancelmerge  L715-715  method  calls: guarded, setStage
ACT.turnondone  L716-716  method  calls: guarded, setStage
ACT.showbrief  L717-717  method  calls: openModal
ACT.tab  L718-718  method  calls: store, render  tests: activity-log
ACT.gotab  L719-719  method  calls: store, render
ACT.showalldone  L720-720  method  calls: render
ACT.marklive  L721-721  method  calls: guarded, setStage
ACT.unblock  L722-723  method  calls: guarded, setStage
ACT.toreview  L724-724  method  calls: guarded, saveNoteIfChanged, setStage
ACT.wake  L725-725  method  calls: guarded, setStage
ACT.snooze  L726-730  method  calls: toast, guarded, saveNoteIfChanged, setStage
ACT.dropask  L731-731  method
ACT.drop  L732-736  method  calls: toast, guarded, setStage
ACT.risk  L737-737  method  calls: guarded, setStage, riskWords
ACT.pin  L738-738  method  calls: guarded, setStage  tests: activity-log
ACT.copy  L739-739  method  calls: openModal, brief
ACT.showall  L740-740  method  calls: render
ACT.bsafe  L742-742  method  calls: guarded, bulkWrite
ACT.bgated  L743-743  method  calls: guarded, bulkWrite
ACT.bpin  L744-744  method  calls: guarded, bulkWrite
ACT.bdropask  L745-745  method
ACT.bdrop  L746-750  method  calls: toast, guarded, bulkWrite
ACT.bclear  L751-751  method  calls: render
ACT.pick  L753-753  method  calls: weekCount
ACT.approveweek  L754-762  method  calls: guarded, postJSON, load, toast
ACT.retry  L764-764  method  calls: toast
ACT.dismiss  L765-765  method  calls: toast
ACT.reload  L766-766  method  calls: load
ACT.forget  L767-767  method  calls: store, load
ACT.savetok  L768-768  method  calls: toast, store, load
ACT.closemodal  L769-769  method
ACT.copymodal  L770-770  method  calls: copyText
bulkWrite  L773-784  function async  calls: postJSON, load, toast, guarded
bulkBar  L785-790  function
weekCount  L791-791  function
document.addEventListener('click')  L793-799  callback
document.addEventListener('change')  L800-804  callback  calls: bulkBar, weekCount
document.addEventListener('focusout')  L806-813  callback  calls: postJSON, report, toast
setTog  L815-815  function
document.getElementById('qsearch').addEventListener('input')  L816-816  callback  calls: render
document.getElementById('fStage').addEventListener('change')  L817-817  callback  calls: render
document.getElementById('fRisk').addEventListener('change')  L818-818  callback  calls: render
document.getElementById('fTag').addEventListener('change')  L819-819  callback  calls: render
document.getElementById('fMine').addEventListener('click')  L820-820  callback  calls: setTog, render
document.getElementById('fStuck').addEventListener('click')  L821-821  callback  calls: setTog, render
document.getElementById('fClear').addEventListener('click')  L822-822  callback  calls: setTog, render
document.getElementById('refresh').addEventListener('click')  L823-823  callback  calls: guarded, load
document.addEventListener('keydown')  L824-824  callback
brief  L827-837  function  calls: isSafe  tests: bg-upload-queue, bg-upload-server, helper-vendors, hub-improvements-sweep (+20)
openModal  L838-838  function  calls: copyText  tests: cap-036-batch2-ui, nearby-wos, vendor-additional-work-ui, wo-checklist-entry
copyText  L839-844  function
noteEdit  L854-854  function
dSkip  L861-865  function
dNote  L866-871  function  calls: dSkip
dSave  L872-878  function
dApply  L882-889  function
dOffer  L890-917  function  calls: btn, dApply
dirty  L920-927  function  tests: deploy-reload-no-stampede, door-watchdog, fi-billed-collapse, fi-match-originals (+5)
banner  L928-937  function  tests: asset-outlook, asset-warranty, delivery-rsvp-ui, deploy-reload-no-stampede (+16)
check  L938-948  function  calls: dirty, banner, toast  tests: admin-items-summarize-test, after-photo-skip, agent-permissions, ai-bench (+149)
