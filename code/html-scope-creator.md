# html-scope-creator - scope-creator.html lines 374-1594
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

scheduleDefault  L374-374  function
scheduleThird  L375-375  function
scheduleQuarter  L376-376  function
applySchedulePreset  L377-386  function  calls: scheduleThird, scheduleQuarter, scheduleDefault, renderSchedule
addScheduleRow  L389-393  function  calls: renderSchedule  tests: scope-creator-milestone-ui
removeScheduleRow  L396-401  function  calls: renderSchedule  tests: scope-creator-milestone-ui
updateScheduleField  L407-423  function  calls: rebalanceSchedule, renderSchedule, renderScheduleTotal  tests: scope-creator-milestone-ui
rebalanceSchedule  L433-463  function  tests: scope-creator-milestone-ui
renderSchedule  L464-492  function  calls: esc, renderScheduleTotal  tests: scope-creator-milestone-ui
renderScheduleTotal  L493-502  function  calls: setStatus  tests: scope-creator-milestone-ui
saveSchedule  L503-513  function async  calls: setStatus, post, renderSchedule
worker  L515-515  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+373)
token  L516-516  function  tests: activity-log, admin-share-attachments-smoke, after-photo-skip, ai-eval-checks (+145)
document.getElementById('auth-token').addEventListener('change')  L518-518  callback
esc  L520-520  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+28)
setStatus  L521-521  function  tests: scope-creator-milestone-ui
get  L523-529  function async  calls: worker, token  tests: activity-log, admin-share-attachments-smoke, asset-outlook, asset-registry (+142)
getRetry  L530-533  function async  calls: get
post  L534-541  function async  calls: worker, token  tests: activity-log, delivery-email-intake, do-rows-read, insp-billing (+26)
show  L543-543  function  tests: client-quota-resilience, delivery-email-intake, delivery-rsvp-ui, delivery-ui (+47)
showList  L544-544  function  calls: show, loadScopes
boot  L546-558  function async  calls: setStatus, getRetry, get, populateOwners, populateVendors, loadScopes, handleDeepLink  tests: message-queue-page, pricing-model, push-a2hs-card
handleDeepLink  L565-577  function async  calls: openScope, setStatus, esc
statusPill  L591-596  function  calls: esc  tests: delivery-rsvp-ui, delivery-ui, scope-return-to-wo
scopeCardHtml  L597-603  function  calls: propLabel, unitLabel, esc, statusPill
stageMatches  L606-606  function
setStageFilter  L607-607  function  calls: loadScopes
renderStageChips  L608-616  function  calls: stageMatches, esc
loadScopes  L617-650  function async  calls: get, esc, renderStageChips, stageMatches
propLabel  L653-653  function
propLabelFull  L654-654  function
unitLabel  L655-655  function  tests: wo-duplicate
populateOwners  L656-656  function  calls: esc
populateVendors  L657-657  function  calls: esc
startNew  L660-660  function  calls: show, setStatus, renderPropOptions
renderPropOptions  L661-668  function  calls: esc, onPropPick
onPropPick  L669-674  function  calls: esc
toggleAddUnit  L675-675  function
addUnit  L676-683  function async  calls: setStatus, post, onPropPick
toggleAddProp  L684-684  function
addProperty  L685-698  function async  calls: setStatus, post, renderPropOptions, onPropPick
createScope  L699-707  function async  calls: setStatus, post, openScope
openScope  L711-718  function async  calls: setStatus, get, show, renderEditor
renderEditor  L719-749  function  calls: statusPill, renderReturnBtn, propLabelFull, unitLabel, renderItems, scheduleDefault, renderSchedule, renderMatMode, renderCustomerPreview, setStatus, gateSections, loadScopePhotos (+4)  tests: scope-return-to-wo
renderReturnBtn  L755-761  function  tests: scope-return-to-wo
closeReturnPanel  L762-762  function
openReturnToWO  L763-785  function async  calls: setStatus, post, esc  tests: scope-return-to-wo
doReturnToWO  L786-809  function async  calls: post, esc, setStatus
editTitle  L813-828  function async  calls: setStatus, post
itemsFullyPriced  L834-840  function
ownerBillingStatus  L841-847  function  tests: scope-proposal-send
qbName  L848-848  function
ownerFormHtml  L849-854  function
renderOwnerGate  L855-881  function  calls: ownerBillingStatus, esc, qbName, ownerFormHtml
saveOwnerGate  L882-907  function async  calls: setStatus, post, populateOwners, renderOwnerGate, gateSections
saveReferral  L908-917  function async  calls: setStatus, post
loadSignatureIfSigned  L918-930  function async  calls: get, esc
gateSections  L931-943  function  calls: itemsFullyPriced, renderOwnerGate, ownerBillingStatus, esc
ingestText  L946-952  function async  calls: setStatus, post
toggleDictate  L953-962  function  calls: setStatus
uploadHandwriting  L963-975  function  calls: setStatus, post
loadDriveFolder  L976-984  function async  calls: get, esc
ingestDrive  L985-989  function async  calls: post, setStatus
generate  L990-994  function async  calls: setStatus, post, renderItems, gateSections  tests: build-hindsight-units, scope-addons
variantsBlock  L999-1024  function  calls: esc, matInputsHtml
matInputsHtml  L1026-1032  function  calls: esc
renderItems  L1033-1054  function  calls: esc, rowsFor, variantsBlock
rowsFor  L1057-1057  function  tests: vendor-backcharge
autoGrow  L1058-1058  function
addVariant  L1059-1072  function  calls: removeVariant, matInputsHtml
removeVariant  L1073-1082  function
collectItems  L1083-1100  function
addItem  L1101-1101  function  calls: collectItems, renderItems
addAddon  L1104-1115  function  calls: collectItems, renderItems, setStatus
toggleOptional  L1118-1127  function  calls: collectItems, setStatus, renderItems
removeItem  L1128-1128  function  calls: collectItems, renderItems  tests: message-queue-page, page-fresh-and-badge, trash-add-photos, vendor-invoice-v2-portal
saveItems  L1129-1134  function async  calls: collectItems, setStatus, post, gateSections
applyCommand  L1135-1147  function async  calls: setStatus, collectItems, post, renderItems, gateSections
splitSelected  L1148-1162  function async  calls: setStatus, post, collectItems, openScope
scopeKey  L1166-1166  function
loadScopePhotos  L1167-1173  function async  calls: get, scopeKey, addPhotoCard
addPhotoCard  L1174-1174  function  calls: esc
uploadScopePhotos  L1176-1233  function async  calls: scopeKey, propLabel, setStatus, post, esc, get
approveScope  L1236-1240  function async  calls: setStatus, post, statusPill
toWO  L1241-1246  function async  calls: setStatus, post, openScope
saveEstimate  L1249-1257  function async  calls: setStatus, post, statusPill, gateSections
currentMatMode  L1260-1265  function
renderMatMode  L1266-1271  function  calls: currentMatMode, onMatModeChange
readMatMode  L1272-1278  function
onMatModeChange  L1279-1283  function  calls: readMatMode, setStatus
isGmailAuthError  L1288-1288  function
showGmailReconnect  L1289-1292  function
reconnectGmail  L1293-1303  function async  calls: setStatus, post
genProposal  L1306-1334  function async  calls: setStatus, collectItems, readMatMode, post, statusPill, renderCustomerPreview
renderCustomerPreview  L1337-1372  function  calls: esc, money, itemHtml
copyProposal  L1373-1373  function  calls: setStatus
saveProposalText  L1377-1386  function async  calls: setStatus, post, statusPill
getProposalLink  L1392-1400  function async  calls: setStatus, post
copyLink  L1401-1401  function  calls: setStatus
revokeAndRelink  L1408-1417  function async  calls: setStatus, post
jobTradeTidy  L1429-1429  function  tests: job-label
jobLabelSuggest  L1430-1438  function  calls: jobTradeTidy  tests: job-label
jobLabelProblem  L1439-1446  function  tests: job-label
jobWoRef  L1447-1447  function
jobLabelItems  L1448-1449  function
renderJobLabel  L1450-1458  function  calls: jobLabelSuggest, jobLabelItems, jobWoRef, jobLabelSentNote
jobLabelSentNote  L1460-1464  function
saveJobLabel  L1465-1473  function async  calls: jobLabelProblem, post
sendEstimateEmail  L1474-1515  function async  calls: jobLabelProblem, setStatus, ownerBillingStatus, proposalSmsPreview, jobWoRef, post, jobLabelSentNote, showGmailReconnect, renderSendStatus, smsOutcomeHtml, isGmailAuthError
propSettingsLink  L1518-1518  function
proposalSmsPreview  L1519-1525  function async  calls: get
smsFixLinks  L1526-1533  function  calls: esc, propSettingsLink
smsPreviewHtml  L1534-1544  function  calls: esc, smsFixLinks
refreshSendSmsPreview  L1545-1552  function async  calls: proposalSmsPreview, smsPreviewHtml
smsOutcomeHtml  L1553-1562  function  calls: esc, propSettingsLink
smsStatusLine  L1563-1567  function  calls: esc
ownerResponseLine  L1569-1574  function  calls: esc
readStatusLines  L1575-1581  function  calls: esc
refreshReadStatus  L1582-1587  function async  calls: get, renderSendStatus, setStatus
renderSendStatus  L1588-1594  function  calls: esc, smsStatusLine, ownerResponseLine, readStatusLines
