# html-proposals - proposals.html lines 329-1400
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

report  L329-329  function  tests: activity-log, append-id-race, ar-paylink-failures, ar-report-core (+88)
store  L330-330  function  tests: activity-log, asset-seed-delivery, bg-upload-queue, bg-upload-server (+64)
h  L338-338  function  tests: ai-bench, appointment-shift, asset-outlook, asset-registry (+139)
ms  L339-339  function  tests: appointment-shift, bg-upload-queue, bg-upload-server, client-quota-resilience (+55)
pct  L340-340  function  tests: insp-billing, scope-rc-materials, vendor-loan-deduction
wide  L341-341  function  tests: asset-registry, checklist-checkbox-size, delivery-email-intake, delivery-ui (+8)
call  L344-355  function async  tests: activity-log, admin-items-summarize-test, admin-share-attachments-smoke, after-photo-skip (+174)
getJSON  L356-356  function  calls: call  tests: delivery-ui
postJSON  L357-357  function  calls: call
toast  L361-365  function  calls: h  tests: asset-outlook, fi-billing-card, fi-duplicate-check, fi-match-originals (+14)
guarded  L368-374  function async  calls: report, toast  tests: append-id-race, bug-class-tripwires, combined-invoice, demo-guard (+13)
fallbackStage  L378-386  function  calls: ms
isSafe  L387-387  function
onBrett  L388-388  function
prep  L389-396  function  calls: fallbackStage, kindOf, groupOf  tests: delivery-job-po-prep, ops-queue-prepare, vendor-invoice-v2-hub, wo-duplicate
kindOf  L398-402  function
groupOf  L405-420  function  calls: ms  tests: vendor-home
heldBy  L422-422  function  tests: queue-v5
isNew  L423-423  function  tests: fi-move-issue
needsGroup  L424-435  function  calls: heldBy, staleMerge, onBrett
inTab  L437-446  function  calls: needsGroup, heldBy, onBrett
when  L447-447  function  calls: ms  tests: access-code-visibility, admin-items-summarize-test, ai-bench, ai-eval-checks (+207)
recent  L448-448  function  calls: when  tests: dupe-guard, failure-ledger, idea-mint, message-queue-page (+10)
effortParts  L449-456  function
load  L460-490  function async  calls: getJSON, report, toast, h, needsGroup, fillTags, render, maybeSync  tests: appointment-shift, asset-outlook, bg-upload-queue, client-quota-resilience (+43)
slimPr  L493-493  function
maybeSync  L494-517  function async  calls: slimPr, toast, load, report
fillTags  L518-522  function  calls: h
passes  L525-535  function  calls: isSafe, needsGroup, bizOf  tests: ai-bench, ai-eval-checks, appointment-shift, attachments-scope (+60)
passesCard  L537-543  function  calls: bizOf
filtering  L544-544  function  tests: asset-warranty, sms-delivery-check
sortRows  L545-552  function  calls: when
chip  L555-555  function  calls: h  tests: idea-mint, message-queue-page, owner-nte, pending-info (+9)
prUrl  L556-556  function
hasPr  L557-557  function
plainImpact  L558-558  function
ageDays  L559-559  function  calls: ms, when
riskReason  L560-560  function
unchecked  L562-562  function  tests: appointment-shift, asset-recall, fi-multi-unit-building, portal-money-firewall (+4)
staleMerge  L563-563  function  calls: ms
mergeRequested  L564-564  function
verdictOf  L566-570  function  calls: report
chipsOf  L571-585  function  calls: effortParts, ageDays, chip, unchecked, isSafe, hasPr, h, prUrl
pushButton  L586-605  function  calls: heldBy, stepsOf, allDone, onBrett, hasPr, mergeRequested, chainOf, h
gatedLine  L606-611  function  calls: unchecked, isSafe, riskReason, h
flagsOf  L612-628  function  calls: h, mergeRequested, staleMerge, heldBy, onBrett, chainOf
mergeBlock  L629-640  function  calls: hasPr, verdictOf, h, mergeRequested, prUrl
detail  L641-703  function  calls: effortParts, h, plainImpact, howText, chipsOf, flagsOf, gatedLine, plainBlock, mergeBlock, stepsHtml, allDone, stepsOf (+8)  tests: access-code-visibility, activity-log, after-photo-skip, asset-recall (+61)
plainBlock  L705-716  function  calls: h, howText
blockerBlock  L717-722  function  calls: h
blockersPanel  L723-731  function  calls: h
howText  L733-733  function
howLine  L734-739  function  calls: howText, h  tests: queue-how-line
bizOf  L741-741  function
impOf  L742-742  function
stepsOf  L743-743  function
allDone  L744-744  function  calls: stepsOf
prepCard  L746-750  function
stepsHtml  L751-760  function  calls: stepsOf, h
stepsDoneLine  L761-761  function  calls: allDone
pendLine  L762-765  function  calls: h
cardItem  L766-788  function  calls: h, chip, stepsHtml, stepsDoneLine, bizOf, impOf, listenBtn
foldOpen  L791-791  function
isStuck  L792-792  function
fold  L793-797  function  calls: h, foldOpen, chip  tests: bg-upload-queue, bulk-import-address, email-intake-buildium, quota-digest (+1)
one  L798-798  function  calls: cardItem, item  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+283)
grouped  L799-810  function  calls: bizOf, impOf, fold  tests: contact-dedup-finder, crew-store, devlog-tools, fi-wo-convert (+7)
cardsNeed  L811-811  function
chainOf  L813-813  function
moneyPr  L814-814  function  calls: isSafe, unchecked, riskReason
moveGroup  L815-818  function  calls: h
item  L819-831  function  calls: pushButton, plainImpact, h, howLine, chipsOf, flagsOf, gatedLine, clearExtras, listenBtn, detail  tests: admin-items-summarize-test, after-photo-skip, appointment-shift, asset-seed-delivery (+79)
clearExtras  L833-837  function  calls: needsGroup, h, stepsHtml, stepsDoneLine
group  L838-842  function  calls: h, grouped  tests: ar-report-core, asset-outlook, asset-recall, attachments-scope (+43)
weekPanel  L843-863  function  calls: report, overlapsQueue, h, pct, effortParts, chip, howLine
render  L864-947  function  calls: needsGroup, cardsNeed, recent, inTab, isNew, h, filtering, sortRows, group, pendLine, weekPanel, blockersPanel (+7)  tests: access-code-visibility, asset-outlook, client-quota-resilience, command-center-aging (+20)
listenBtn  L951-951  function  calls: h
markListening  L952-956  function
sayable  L957-957  function
listenSteps  L958-958  function  calls: stepsOf
listenParts  L960-981  function  calls: sayable, listenSteps, plainImpact, effortParts, chainOf, hasPr, howText, heldBy, unchecked, isSafe, riskReason
listenSave  L983-983  function async
listenActions  L984-1011  function  calls: listenSave, setStage, postJSON, load, send, heldBy, wide, saveNoteIfChanged, riskWords, hasPr, mergeRequested, chainOf
listenVisible  L1012-1012  function
listenTo  L1013-1028  function  calls: listenVisible, listenParts, listenActions, isNew, postJSON, report, toast
toks  L1032-1032  function  tests: delivery-email-intake, vendor-translation
dice  L1033-1033  function  tests: ops-queue-upgrade
overlapsQueue  L1034-1034  function  calls: toks, dice
setStage  L1037-1043  function async  calls: postJSON, load, toast
saveNoteIfChanged  L1044-1050  function async  calls: postJSON
riskWords  L1051-1051  function
whyOf  L1052-1052  function
blockerSave  L1053-1056  function  calls: guarded, postJSON, load, toast, msg
ACT.listen  L1058-1061  method  calls: report, toast, listenTo
ACT.open  L1062-1062  method  calls: wide, render
ACT.approve  L1063-1067  method  calls: guarded, saveNoteIfChanged, setStage, riskWords
ACT.buildnow  L1068-1068  method  calls: guarded, saveNoteIfChanged, setStage
ACT.retry-build  L1069-1069  method  calls: guarded, setStage
ACT.merge  L1070-1070  method  calls: guarded, setStage
ACT.cancelmerge  L1071-1071  method  calls: guarded, setStage
ACT.turnondone  L1072-1072  method  calls: guarded, setStage
ACT.stepsdone  L1074-1074  method  calls: guarded, setStage
ACT.movegroup  L1075-1078  method  calls: guarded, setStage
ACT.filters  L1080-1080  method
ACT.bblock  L1081-1089  method  calls: toast, selected, guarded, postJSON, load
ACT.jump  L1090-1090  method  calls: store, render
ACT.clarifyask  L1091-1091  method
ACT.clarify  L1092-1092  method  calls: guarded, setStage
ACT.saveblockers  L1093-1096  method  calls: whyOf, guarded, setStage
ACT.blkoff  L1097-1097  method  calls: blockerSave
ACT.blkon  L1098-1098  method  calls: blockerSave
ACT.blkstill  L1099-1099  method  calls: blockerSave
ACT.blkadd  L1100-1100  method  calls: toast, guarded, postJSON, load
ACT.showseen  L1101-1101  method  calls: render
ACT.seenall  L1102-1102  method  calls: guarded, bulkWrite, inTab, isNew, passes
ACT.bseen  L1103-1103  method  calls: guarded, bulkWrite
ACT.cyes  L1105-1105  method  calls: answerCard
ACT.cno  L1106-1106  method  calls: answerCard
ACT.cconfirm  L1107-1107  method  calls: answerCard
ACT.cconfirmno  L1108-1108  method  calls: answerCard
ACT.cmore  L1109-1109  method
ACT.cmoresend  L1110-1110  method  calls: answerCard
ACT.cdone  L1111-1111  method  calls: guarded, postJSON, load, toast
ACT.showbrief  L1112-1112  method  calls: openModal
ACT.tab  L1113-1113  method  calls: store, render  tests: activity-log
ACT.gotab  L1114-1114  method  calls: store, render
ACT.showalldone  L1115-1115  method  calls: render
ACT.marklive  L1116-1116  method  calls: guarded, setStage
ACT.unblock  L1117-1118  method  calls: guarded, setStage
ACT.toreview  L1119-1119  method  calls: guarded, saveNoteIfChanged, whyOf, setStage
ACT.wake  L1120-1120  method  calls: guarded, setStage
ACT.snooze  L1121-1126  method  calls: toast, whyOf, guarded, saveNoteIfChanged, setStage
ACT.drop  L1127-1131  method  calls: whyOf, toast, guarded, setStage
ACT.risk  L1132-1132  method  calls: guarded, setStage, riskWords
ACT.pin  L1133-1133  method  calls: guarded, setStage  tests: activity-log
ACT.copy  L1134-1134  method  calls: openModal, brief
ACT.showall  L1135-1135  method  calls: render
ACT.bsafe  L1137-1137  method  calls: guarded, bulkWrite
ACT.bgated  L1138-1138  method  calls: guarded, bulkWrite
ACT.bpin  L1139-1139  method  calls: guarded, bulkWrite
ACT.bdropask  L1140-1140  method
ACT.bdrop  L1141-1145  method  calls: toast, guarded, bulkWrite
ACT.bclear  L1146-1146  method  calls: render
ACT.bdone  L1147-1147  method  calls: guarded
ACT.byes  L1148-1148  method  calls: guarded
ACT.bmerge  L1149-1149  method  calls: openMergeConfirm
ACT.closemerge  L1150-1150  method
ACT.domerge  L1151-1151  method  calls: guarded
ACT.pick  L1153-1153  method  calls: weekCount
ACT.approveweek  L1154-1162  method  calls: guarded, postJSON, load, toast
ACT.retry  L1164-1164  method  calls: toast
ACT.dismiss  L1165-1165  method  calls: toast
ACT.reload  L1166-1166  method  calls: load
ACT.forget  L1167-1167  method  calls: store, load
ACT.savetok  L1168-1168  method  calls: toast, store, load
ACT.closemodal  L1169-1169  method
ACT.copymodal  L1170-1170  method  calls: copyText
answerCard  L1172-1179  function async  calls: guarded, postJSON, load, toast
selected  L1180-1184  function  tests: insp-reopen-block, message-queue-page, queue-v2, queue-v4 (+9)
bulkDone  L1186-1203  function async  calls: selected, stepsOf, toast, postJSON, load, guarded
bulkYes  L1205-1221  function async  calls: selected, toast, postJSON, load, guarded
openMergeConfirm  L1224-1247  function  calls: selected, hasPr, toast, chainOf, h, plainImpact, moneyPr, chip, unchecked, riskReason
doMerge  L1248-1253  function async  calls: bulkWrite
bulkWrite  L1256-1270  function async  calls: toast, postJSON, load, guarded
bulkBar  L1271-1284  function  calls: selected, stepsOf, h
weekCount  L1285-1285  function
document.addEventListener('click')  L1287-1294  callback
document.addEventListener('change')  L1295-1311  callback  calls: bulkBar, guarded, postJSON, load, toast, weekCount
document.addEventListener('toggle')  L1314-1314  callback  calls: foldOpen, store
document.addEventListener('focusout')  L1316-1323  callback  calls: postJSON, save, report, toast
setTog  L1325-1325  function
document.getElementById('qsearch').addEventListener('input')  L1326-1326  callback  calls: render
document.getElementById('fStage').addEventListener('change')  L1327-1327  callback  calls: render
document.getElementById('fRisk').addEventListener('change')  L1328-1328  callback  calls: render
document.getElementById('fTag').addEventListener('change')  L1329-1329  callback  calls: render
document.getElementById('fBiz').addEventListener('change')  L1330-1330  callback  calls: render
document.getElementById('fMine').addEventListener('click')  L1331-1331  callback  calls: setTog, render
document.getElementById('fStuck').addEventListener('click')  L1332-1332  callback  calls: setTog, render
document.getElementById('fClear').addEventListener('click')  L1333-1333  callback  calls: setTog, render
document.getElementById('refresh').addEventListener('click')  L1334-1334  callback  calls: guarded, load
document.addEventListener('keydown')  L1335-1335  callback
brief  L1338-1348  function  calls: isSafe  tests: bg-upload-queue, bg-upload-server, checklist-merge, helper-vendors (+23)
openModal  L1349-1349  function  calls: copyText  tests: cap-036-batch2-ui, nearby-wos, vendor-additional-work-ui, wo-checklist-entry
copyText  L1350-1355  function
noteEdit  L1366-1366  function
dirty  L1370-1378  function  tests: deploy-reload-no-stampede, door-watchdog, fi-billed-collapse, fi-match-originals (+5)
banner  L1379-1388  function  tests: asset-outlook, asset-warranty, delivery-rsvp-ui, deploy-reload-no-stampede (+17)
check  L1389-1400  function  calls: dirty, banner, toast  tests: admin-items-summarize-test, after-photo-skip, agent-permissions, ai-bench (+161)
