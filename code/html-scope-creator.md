# html-scope-creator - scope-creator.html lines 373-1595
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

scheduleDefault  L373-373  function
scheduleThird  L374-374  function
scheduleQuarter  L375-375  function
applySchedulePreset  L376-385  function  calls: scheduleThird, scheduleQuarter, scheduleDefault, renderSchedule
addScheduleRow  L388-392  function  calls: renderSchedule  tests: scope-creator-milestone-ui
removeScheduleRow  L395-400  function  calls: renderSchedule  tests: scope-creator-milestone-ui
updateScheduleField  L406-422  function  calls: rebalanceSchedule, renderSchedule, renderScheduleTotal  tests: scope-creator-milestone-ui
rebalanceSchedule  L432-462  function  tests: scope-creator-milestone-ui
renderSchedule  L463-491  function  calls: esc, renderScheduleTotal  tests: scope-creator-milestone-ui
renderScheduleTotal  L492-501  function  calls: setStatus  tests: scope-creator-milestone-ui
saveSchedule  L502-512  function async  calls: setStatus, post, renderSchedule
worker  L514-514  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+361)
token  L515-515  function  tests: activity-log, admin-share-attachments-smoke, after-photo-skip, ai-eval-checks (+137)
document.getElementById('auth-token').addEventListener('change')  L517-517  callback
esc  L519-519  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
setStatus  L520-520  function  tests: scope-creator-milestone-ui
get  L522-528  function async  calls: worker, token  tests: activity-log, admin-share-attachments-smoke, asset-outlook, asset-registry (+131)
getRetry  L529-532  function async  calls: get
post  L533-540  function async  calls: worker, token  tests: activity-log, delivery-email-intake, insp-billing, instant-fee-pad-credit-sweep (+24)
show  L542-542  function  tests: client-quota-resilience, delivery-email-intake, delivery-rsvp-ui, delivery-ui (+46)
showList  L543-543  function  calls: show, loadScopes
boot  L545-557  function async  calls: setStatus, getRetry, get, populateOwners, populateVendors, loadScopes, handleDeepLink  tests: message-queue-page, pricing-model, push-a2hs-card
handleDeepLink  L564-576  function async  calls: openScope, setStatus, esc
statusPill  L590-595  function  calls: esc  tests: delivery-rsvp-ui, delivery-ui, scope-return-to-wo
scopeCardHtml  L596-602  function  calls: propLabel, unitLabel, esc, statusPill
stageMatches  L605-605  function
setStageFilter  L606-606  function  calls: loadScopes
renderStageChips  L607-615  function  calls: stageMatches, esc
loadScopes  L616-649  function async  calls: get, esc, renderStageChips, stageMatches
propLabel  L652-652  function
propLabelFull  L653-653  function
unitLabel  L654-654  function  tests: wo-duplicate
populateOwners  L655-655  function  calls: esc
populateVendors  L656-656  function  calls: esc
startNew  L659-659  function  calls: show, setStatus, renderPropOptions
renderPropOptions  L660-667  function  calls: esc, onPropPick
onPropPick  L668-673  function  calls: esc
toggleAddUnit  L674-674  function
addUnit  L675-682  function async  calls: setStatus, post, onPropPick
toggleAddProp  L683-683  function
addProperty  L684-697  function async  calls: setStatus, post, renderPropOptions, onPropPick
createScope  L698-706  function async  calls: setStatus, post, openScope
openScope  L710-717  function async  calls: setStatus, get, show, renderEditor
renderEditor  L718-748  function  calls: statusPill, renderReturnBtn, propLabelFull, unitLabel, renderItems, scheduleDefault, renderSchedule, renderMatMode, renderCustomerPreview, setStatus, gateSections, loadScopePhotos (+4)  tests: scope-return-to-wo
renderReturnBtn  L754-760  function  tests: scope-return-to-wo
closeReturnPanel  L761-761  function
openReturnToWO  L762-784  function async  calls: setStatus, post, esc  tests: scope-return-to-wo
doReturnToWO  L785-808  function async  calls: post, esc, setStatus
editTitle  L812-827  function async  calls: setStatus, post
itemsFullyPriced  L833-839  function
ownerBillingStatus  L840-846  function  tests: scope-proposal-send
qbName  L847-847  function
ownerFormHtml  L848-853  function
renderOwnerGate  L854-880  function  calls: ownerBillingStatus, esc, qbName, ownerFormHtml
saveOwnerGate  L881-906  function async  calls: setStatus, post, populateOwners, renderOwnerGate, gateSections
saveReferral  L907-916  function async  calls: setStatus, post
loadSignatureIfSigned  L917-929  function async  calls: get, esc
gateSections  L930-942  function  calls: itemsFullyPriced, renderOwnerGate, ownerBillingStatus, esc
ingestText  L945-951  function async  calls: setStatus, post
toggleDictate  L952-963  function  calls: setStatus
uploadHandwriting  L964-976  function  calls: setStatus, post
loadDriveFolder  L977-985  function async  calls: get, esc
ingestDrive  L986-990  function async  calls: post, setStatus
generate  L991-995  function async  calls: setStatus, post, renderItems, gateSections  tests: build-hindsight-units, scope-addons
variantsBlock  L1000-1025  function  calls: esc, matInputsHtml
matInputsHtml  L1027-1033  function  calls: esc
renderItems  L1034-1055  function  calls: esc, rowsFor, variantsBlock
rowsFor  L1058-1058  function  tests: vendor-backcharge
autoGrow  L1059-1059  function
addVariant  L1060-1073  function  calls: removeVariant, matInputsHtml
removeVariant  L1074-1083  function
collectItems  L1084-1101  function
addItem  L1102-1102  function  calls: collectItems, renderItems
addAddon  L1105-1116  function  calls: collectItems, renderItems, setStatus
toggleOptional  L1119-1128  function  calls: collectItems, setStatus, renderItems
removeItem  L1129-1129  function  calls: collectItems, renderItems  tests: message-queue-page, trash-add-photos, vendor-invoice-v2-portal
saveItems  L1130-1135  function async  calls: collectItems, setStatus, post, gateSections
applyCommand  L1136-1148  function async  calls: setStatus, collectItems, post, renderItems, gateSections
splitSelected  L1149-1163  function async  calls: setStatus, post, collectItems, openScope
scopeKey  L1167-1167  function
loadScopePhotos  L1168-1174  function async  calls: get, scopeKey, addPhotoCard
addPhotoCard  L1175-1175  function  calls: esc
uploadScopePhotos  L1177-1234  function async  calls: scopeKey, propLabel, setStatus, post, esc, get
approveScope  L1237-1241  function async  calls: setStatus, post, statusPill
toWO  L1242-1247  function async  calls: setStatus, post, openScope
saveEstimate  L1250-1258  function async  calls: setStatus, post, statusPill, gateSections
currentMatMode  L1261-1266  function
renderMatMode  L1267-1272  function  calls: currentMatMode, onMatModeChange
readMatMode  L1273-1279  function
onMatModeChange  L1280-1284  function  calls: readMatMode, setStatus
isGmailAuthError  L1289-1289  function
showGmailReconnect  L1290-1293  function
reconnectGmail  L1294-1304  function async  calls: setStatus, post
genProposal  L1307-1335  function async  calls: setStatus, collectItems, readMatMode, post, statusPill, renderCustomerPreview
renderCustomerPreview  L1338-1373  function  calls: esc, money, itemHtml
copyProposal  L1374-1374  function  calls: setStatus
saveProposalText  L1378-1387  function async  calls: setStatus, post, statusPill
getProposalLink  L1393-1401  function async  calls: setStatus, post
copyLink  L1402-1402  function  calls: setStatus
revokeAndRelink  L1409-1418  function async  calls: setStatus, post
jobTradeTidy  L1430-1430  function  tests: job-label
jobLabelSuggest  L1431-1439  function  calls: jobTradeTidy  tests: job-label
jobLabelProblem  L1440-1447  function  tests: job-label
jobWoRef  L1448-1448  function
jobLabelItems  L1449-1450  function
renderJobLabel  L1451-1459  function  calls: jobLabelSuggest, jobLabelItems, jobWoRef, jobLabelSentNote
jobLabelSentNote  L1461-1465  function
saveJobLabel  L1466-1474  function async  calls: jobLabelProblem, post
sendEstimateEmail  L1475-1516  function async  calls: jobLabelProblem, setStatus, ownerBillingStatus, proposalSmsPreview, jobWoRef, post, jobLabelSentNote, showGmailReconnect, renderSendStatus, smsOutcomeHtml, isGmailAuthError
propSettingsLink  L1519-1519  function
proposalSmsPreview  L1520-1526  function async  calls: get
smsFixLinks  L1527-1534  function  calls: esc, propSettingsLink
smsPreviewHtml  L1535-1545  function  calls: esc, smsFixLinks
refreshSendSmsPreview  L1546-1553  function async  calls: proposalSmsPreview, smsPreviewHtml
smsOutcomeHtml  L1554-1563  function  calls: esc, propSettingsLink
smsStatusLine  L1564-1568  function  calls: esc
ownerResponseLine  L1570-1575  function  calls: esc
readStatusLines  L1576-1582  function  calls: esc
refreshReadStatus  L1583-1588  function async  calls: get, renderSendStatus, setStatus
renderSendStatus  L1589-1595  function  calls: esc, smsStatusLine, ownerResponseLine, readStatusLines
