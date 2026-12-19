# html-scope-creator - scope-creator.html lines 362-1530
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

scheduleDefault  L362-362  function
scheduleThird  L363-363  function
scheduleQuarter  L364-364  function
applySchedulePreset  L365-374  function  calls: scheduleThird, scheduleQuarter, scheduleDefault, renderSchedule
addScheduleRow  L377-381  function  calls: renderSchedule  tests: scope-creator-milestone-ui
removeScheduleRow  L384-389  function  calls: renderSchedule  tests: scope-creator-milestone-ui
updateScheduleField  L395-411  function  calls: rebalanceSchedule, renderSchedule, renderScheduleTotal  tests: scope-creator-milestone-ui
rebalanceSchedule  L421-451  function  tests: scope-creator-milestone-ui
renderSchedule  L452-480  function  calls: esc, renderScheduleTotal  tests: scope-creator-milestone-ui
renderScheduleTotal  L481-490  function  calls: setStatus  tests: scope-creator-milestone-ui
saveSchedule  L491-501  function async  calls: setStatus, post, renderSchedule
worker  L503-503  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+339)
token  L504-504  function  tests: activity-log, admin-share-attachments-smoke, after-photo-skip, ai-eval-checks (+124)
document.getElementById('auth-token').addEventListener('change')  L506-506  callback
esc  L508-508  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
setStatus  L509-509  function  tests: scope-creator-milestone-ui
get  L511-517  function async  calls: worker, token  tests: activity-log, admin-share-attachments-smoke, asset-outlook, asset-registry (+122)
getRetry  L518-521  function async  calls: get
post  L522-529  function async  calls: worker, token  tests: activity-log, delivery-email-intake, insp-billing, instant-fee-pad-credit-sweep (+22)
show  L531-531  function  tests: client-quota-resilience, delivery-email-intake, delivery-rsvp-ui, delivery-ui (+42)
showList  L532-532  function  calls: show, loadScopes
boot  L534-546  function async  calls: setStatus, getRetry, get, populateOwners, populateVendors, loadScopes, handleDeepLink  tests: message-queue-page, pricing-model, push-a2hs-card
handleDeepLink  L553-565  function async  calls: openScope, setStatus, esc
statusPill  L579-584  function  calls: esc  tests: delivery-rsvp-ui, delivery-ui, scope-return-to-wo
scopeCardHtml  L585-591  function  calls: propLabel, unitLabel, esc, statusPill
stageMatches  L594-594  function
setStageFilter  L595-595  function  calls: loadScopes
renderStageChips  L596-604  function  calls: stageMatches, esc
loadScopes  L605-638  function async  calls: get, esc, renderStageChips, stageMatches
propLabel  L641-641  function
propLabelFull  L642-642  function
unitLabel  L643-643  function  tests: wo-duplicate
populateOwners  L644-644  function  calls: esc
populateVendors  L645-645  function  calls: esc
startNew  L648-648  function  calls: show, setStatus, renderPropOptions
renderPropOptions  L649-656  function  calls: esc, onPropPick
onPropPick  L657-662  function  calls: esc
toggleAddUnit  L663-663  function
addUnit  L664-671  function async  calls: setStatus, post, onPropPick
toggleAddProp  L672-672  function
addProperty  L673-686  function async  calls: setStatus, post, renderPropOptions, onPropPick
createScope  L687-695  function async  calls: setStatus, post, openScope
openScope  L699-706  function async  calls: setStatus, get, show, renderEditor
renderEditor  L707-736  function  calls: statusPill, renderReturnBtn, propLabelFull, unitLabel, renderItems, scheduleDefault, renderSchedule, renderMatMode, renderCustomerPreview, setStatus, gateSections, loadScopePhotos (+3)  tests: scope-return-to-wo
renderReturnBtn  L742-748  function  tests: scope-return-to-wo
closeReturnPanel  L749-749  function
openReturnToWO  L750-772  function async  calls: setStatus, post, esc  tests: scope-return-to-wo
doReturnToWO  L773-796  function async  calls: post, esc, setStatus
editTitle  L800-815  function async  calls: setStatus, post
itemsFullyPriced  L821-827  function
ownerBillingStatus  L828-834  function  tests: scope-proposal-send
qbName  L835-835  function
ownerFormHtml  L836-841  function
renderOwnerGate  L842-868  function  calls: ownerBillingStatus, esc, qbName, ownerFormHtml
saveOwnerGate  L869-894  function async  calls: setStatus, post, populateOwners, renderOwnerGate, gateSections
saveReferral  L895-904  function async  calls: setStatus, post
loadSignatureIfSigned  L905-917  function async  calls: get, esc
gateSections  L918-930  function  calls: itemsFullyPriced, renderOwnerGate, ownerBillingStatus, esc
ingestText  L933-939  function async  calls: setStatus, post
toggleDictate  L940-951  function  calls: setStatus
uploadHandwriting  L952-964  function  calls: setStatus, post
loadDriveFolder  L965-973  function async  calls: get, esc
ingestDrive  L974-978  function async  calls: post, setStatus
generate  L979-983  function async  calls: setStatus, post, renderItems, gateSections  tests: build-hindsight-units, scope-addons
variantsBlock  L988-1013  function  calls: esc, matInputsHtml
matInputsHtml  L1015-1021  function  calls: esc
renderItems  L1022-1043  function  calls: esc, rowsFor, variantsBlock
rowsFor  L1046-1046  function  tests: vendor-backcharge
autoGrow  L1047-1047  function
addVariant  L1048-1061  function  calls: removeVariant, matInputsHtml
removeVariant  L1062-1071  function
collectItems  L1072-1089  function
addItem  L1090-1090  function  calls: collectItems, renderItems
addAddon  L1093-1104  function  calls: collectItems, renderItems, setStatus
toggleOptional  L1107-1116  function  calls: collectItems, setStatus, renderItems
removeItem  L1117-1117  function  calls: collectItems, renderItems  tests: message-queue-page, trash-add-photos, vendor-invoice-v2-portal
saveItems  L1118-1123  function async  calls: collectItems, setStatus, post, gateSections
applyCommand  L1124-1136  function async  calls: setStatus, collectItems, post, renderItems, gateSections
splitSelected  L1137-1151  function async  calls: setStatus, post, collectItems, openScope
scopeKey  L1155-1155  function
loadScopePhotos  L1156-1162  function async  calls: get, scopeKey, addPhotoCard
addPhotoCard  L1163-1163  function  calls: esc
uploadScopePhotos  L1165-1222  function async  calls: scopeKey, propLabel, setStatus, post, esc, get
approveScope  L1225-1229  function async  calls: setStatus, post, statusPill
toWO  L1230-1235  function async  calls: setStatus, post, openScope
saveEstimate  L1238-1246  function async  calls: setStatus, post, statusPill, gateSections
currentMatMode  L1249-1254  function
renderMatMode  L1255-1260  function  calls: currentMatMode, onMatModeChange
readMatMode  L1261-1267  function
onMatModeChange  L1268-1272  function  calls: readMatMode, setStatus
isGmailAuthError  L1277-1277  function
showGmailReconnect  L1278-1281  function
reconnectGmail  L1282-1292  function async  calls: setStatus, post
genProposal  L1295-1323  function async  calls: setStatus, collectItems, readMatMode, post, statusPill, renderCustomerPreview
renderCustomerPreview  L1326-1361  function  calls: esc, money, itemHtml
copyProposal  L1362-1362  function  calls: setStatus
saveProposalText  L1366-1375  function async  calls: setStatus, post, statusPill
getProposalLink  L1381-1389  function async  calls: setStatus, post
copyLink  L1390-1390  function  calls: setStatus
revokeAndRelink  L1397-1406  function async  calls: setStatus, post
sendEstimateEmail  L1415-1451  function async  calls: setStatus, ownerBillingStatus, proposalSmsPreview, post, showGmailReconnect, renderSendStatus, smsOutcomeHtml, isGmailAuthError
propSettingsLink  L1454-1454  function
proposalSmsPreview  L1455-1461  function async  calls: get
smsFixLinks  L1462-1469  function  calls: esc, propSettingsLink
smsPreviewHtml  L1470-1480  function  calls: esc, smsFixLinks
refreshSendSmsPreview  L1481-1488  function async  calls: proposalSmsPreview, smsPreviewHtml
smsOutcomeHtml  L1489-1498  function  calls: esc, propSettingsLink
smsStatusLine  L1499-1503  function  calls: esc
ownerResponseLine  L1505-1510  function  calls: esc
readStatusLines  L1511-1517  function  calls: esc
refreshReadStatus  L1518-1523  function async  calls: get, renderSendStatus, setStatus
renderSendStatus  L1524-1530  function  calls: esc, smsStatusLine, ownerResponseLine, readStatusLines
