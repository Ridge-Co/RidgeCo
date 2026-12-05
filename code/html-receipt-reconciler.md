# html-receipt-reconciler - receipt-reconciler.html lines 259-2354
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

worker  L259-259  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+311)
token  L260-260  function  tests: activity-log, admin-share-attachments-smoke, after-photo-skip, appointment-shift (+105)
document.getElementById('auth-token').addEventListener('change')  L262-262  callback
esc  L264-264  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
money  L265-265  function  tests: admin-share-attachments-smoke, attachments-scope, bg-upload-server, billing-log-not-notes (+53)
get  L267-273  function async  calls: worker, token  tests: activity-log, admin-share-attachments-smoke, asset-registry, attachments-scope (+109)
post  L274-281  function async  calls: worker, token  tests: activity-log, delivery-email-intake, insp-billing, instant-fee-pad-credit-sweep (+18)
renderTabs  L283-286  function  calls: esc
setStatus  L287-287  function  calls: clearBulkSelection, renderTabs, loadQueue  tests: scope-creator-milestone-ui
renderScanErrors  L294-306  function  calls: esc
scanNow  L307-338  function async  calls: post, renderScanErrors, esc, loadQueue
stmtParseCsvLine  L345-361  function  tests: statement-import
stmtParseCsv  L362-365  function  tests: statement-import
stmtDetectColumns  L366-375  function  calls: find  tests: statement-import
stmtRowsFromCsv  L376-392  function  calls: stmtDetectColumns  tests: statement-import
stmtCsvSelected  L396-418  function  calls: stmtParseCsv, stmtRowsFromCsv, esc
stmtVendor  L420-420  function
stmtSubmitCsv  L422-428  function async  calls: stmtVendor, stmtRunImport
stmtPdfSelected  L430-450  function async  calls: stmtVendor, esc, post, stmtRunImport
stmtRunImport  L460-497  function async  calls: post, esc, toast, loadQueue
rebuildWoDatalist  L499-502  function  calls: esc
toggleFilterBar  L510-513  function
_clientNorm  L517-517  function  tests: receipt-norm-curly-apostrophe
filterQueueRows  L518-528  function  calls: _clientNorm
onQueueFilterInput  L529-529  function  calls: renderFiltered
renderFiltered  L530-530  function  calls: render, filterQueueRows
loadQueue  L532-560  function async  calls: toggleFilterBar, loadTruckStock, loadAudit, loadSearchTab, get, rebuildWoDatalist, loadPanels, renderFiltered, filterQueueRows, esc
searchTabHtml  L567-573  function  calls: esc
loadSearchTab  L574-578  function async  calls: searchTabHtml, runReceiptSearch
runReceiptSearch  L579-594  function async  calls: get, esc
searchResultCard  L595-606  function  calls: esc, money, receiptNumChip
loadTruckStock  L611-622  function async  calls: get, esc
loadAudit  L635-643  function async  calls: get, renderAudit, esc
auditSubTabs  L645-649  function  calls: esc
setAuditFilter  L650-650  function  calls: loadQueue
auditRunnerHtml  L652-658  function
renderAudit  L660-666  function  calls: auditRunnerHtml, auditSubTabs, esc
imageAttachedPill  L672-674  function
auditCard  L676-703  function  calls: esc, money, imageAttachedPill
openAttachOnlyPicker  L710-732  function async  calls: get, esc, money
confirmAuditAttachOnly  L734-747  function async  calls: post, esc
markAudit  L749-759  function async  calls: post, esc, loadQueue
runFullAudit  L761-799  function async  calls: post, loadQueue  tests: receipt-recon-bulk-action
entrySourceLabel  L804-809  function
rescanBannerHtml  L815-821  function  calls: esc
flagPill  L823-835  function  calls: esc
categoryPill  L836-845  function
propertyOptions  L849-858  function  calls: esc
unitOptions  L864-871  function  calls: esc
woDatesLabel  L886-893  function  tests: wo-picker-dates
woDateWindowWarning  L898-911  function  tests: wo-picker-dates
recentClosedLabel  L915-915  function  tests: wo-picker-dates
woClosedRefDate  L918-922  function  tests: wo-picker-dates
woClosedInWindow  L924-930  function  calls: woClosedRefDate  tests: wo-picker-dates
receiptNumberOf  L932-932  function
receiptNumChip  L933-936  function  calls: receiptNumberOf, esc
copyReceiptNumber  L937-943  function  calls: toast, esc, fail
woSelectHTML  L945-989  function  calls: woDatesLabel, woDateWindowWarning, esc, woClosedInWindow, recentClosedLabel  tests: wo-picker-dates
refreshUnitSelect  L997-1004  function  calls: unitOptions, refreshWoSelect
refreshWoSelect  L1006-1019  function  calls: woSelectHTML, checkManualWo
updatePostingLine  L1023-1041  function  calls: esc
checkManualWo  L1047-1061  function  calls: updatePostingLine, updateWoDetail, syncCompanyButtons, esc
syncCompanyButtons  L1065-1073  function
updateWoDetail  L1081-1101  function  calls: woDatesLabel, receiptNumChip, esc, woDateWindowWarning
toast  L1110-1118  function  tests: fi-billing-card, fi-duplicate-check, fi-match-originals, fi-move-issue (+10)
finishCard  L1119-1138  function  calls: toast, esc, money
unskipRow  L1139-1149  function async  calls: post, finishCard, esc
render  L1151-1158  function  calls: esc, updateBulkBar, rowCard, refreshWoSelect  tests: access-code-visibility, client-quota-resilience, command-center-aging, delivery-rsvp-ui (+15)
updateBulkBar  L1170-1181  function  calls: kernsProperty
clearBulkSelection  L1186-1190  function  calls: updateBulkBar
bulkAction  L1192-1227  function async  calls: post, esc, toast, clearBulkSelection, loadQueue
bulkExpense  L1234-1245  function  calls: kernsProperty, toast, bulkAction
evidenceHtml  L1247-1267  function  calls: esc
effCardStatus  L1270-1277  function
dupSignalsHtml  L1278-1283  function  calls: esc
cardHintHtml  L1284-1292  function  calls: esc
ruleHintHtml  L1293-1298  function  calls: esc
placeHintHtml  L1299-1303  function  calls: esc
resolveActivePropertyId  L1307-1314  function
rowCard  L1316-1502  function  calls: resolveActivePropertyId, esc, money, receiptNumberOf, receiptNumChip, entrySourceLabel, categoryPill, rescanBannerHtml, dupSignalsHtml, cardHintHtml, ruleHintHtml, placeHintHtml (+6)
purgeDateLabel  L1504-1508  function
splitNum  L1514-1514  function
splitEl  L1515-1515  function
splitTotalCents  L1516-1516  function  calls: splitNum
splitCents  L1517-1524  function
splitRowHtml  L1525-1538  function  calls: propertyOptions, unitOptions, woSelectHTML
toggleSplit  L1539-1559  function  calls: splitRowHtml, splitRecalc
splitMode  L1560-1560  function  calls: splitRecalc
splitAddRow  L1561-1566  function  calls: splitRowHtml, splitRecalc
splitRemoveRow  L1567-1572  function  calls: toast, splitRecalc
splitPropChanged  L1573-1577  function  calls: splitEl, unitOptions, splitWoRefresh
splitWoRefresh  L1578-1583  function  calls: splitEl, woSelectHTML, splitRecalc
splitRead  L1585-1591  function  calls: splitTotalCents, splitNum, splitEl, splitCents
splitRecalc  L1592-1635  function  calls: splitRead, splitEl, esc
splitInvoiceNote  L1636-1642  function  calls: esc
confirmSplit  L1643-1672  function async  calls: splitRecalc, splitRead, splitEl, post, esc, splitInvoiceNote, finishCard
confirmRow  L1674-1715  function async  calls: esc, post, finishCard  tests: receipt-customer-card-nonbilling
attachOnlyRow  L1721-1745  function async  calls: esc, post, finishCard
attachCustomerCardRow  L1749-1749  function async  calls: attachNonBillingRow
attachFixedPriceRow  L1751-1753  function async  calls: attachNonBillingRow
attachNonBillingRow  L1754-1781  function async  calls: esc, post, toast, finishCard
findRefundMatches  L1787-1809  function async  calls: post, esc, money
reverseRefund  L1815-1838  function async  calls: post, esc, money, finishCard
toggleReassign  L1844-1865  function  calls: propertyOptions, unitOptions, esc, money, refreshReassignWo
refreshReassignUnit  L1866-1873  function  calls: unitOptions, refreshReassignWo
refreshReassignWo  L1874-1881  function  calls: woSelectHTML
submitReassign  L1882-1906  function async  calls: esc, post, qbbShowDeleteNeeded, finishCard
markCustomerCard  L1910-1921  function async  calls: post, toast, esc, loadQueue
setCardOwner  L1922-1933  function async  calls: post, toast, esc, loadQueue
armed  L1939-1943  function  tests: bg-upload-server, demo-slots, sms-cost-d16, str-swap-bulk (+1)
panelToggle  L1944-1944  function
loadPanels  L1945-1961  function async  calls: get, renderPanels
renderPanels  L1962-2005  function  calls: esc, money, row, propertyOptions
panelAction  L2006-2010  function async  calls: loadQueue, toast, esc
cardAdd  L2011-2016  function  calls: panelAction, post
cardChange  L2017-2017  function  calls: armed, panelAction, post
ruleSave  L2018-2025  function  calls: panelAction, post, toast, esc
ruleDeactivate  L2026-2026  function  calls: armed, panelAction, post
autoUndo  L2027-2030  function async  calls: armed, panelAction, post, toast, qbbShowDeleteNeeded
markRefundPending  L2035-2044  function async  calls: post, loadQueue, esc
markRefundConfirmed  L2049-2061  function async  calls: post, qbbShowDeleteNeeded, finishCard, esc
undoConfirmation  L2072-2084  function async  calls: post, qbbShowDeleteNeeded, finishCard, esc
kernsProperty  L2089-2091  function
confirmExpense  L2097-2129  function async  calls: kernsProperty, esc, post, finishCard
confirmBusinessExpense  L2133-2152  function async  calls: post, esc, finishCard
skipRow  L2154-2165  function async  calls: post, finishCard, esc
confirmDuplicate  L2170-2181  function async  calls: post, finishCard, esc
checkDuplicatesOne  L2187-2205  function async  calls: post, evidenceHtml, esc
confirmDuplicateFromEvidence  L2212-2225  function async  calls: post, finishCard, esc
qbbClock  L2234-2238  function  calls: esc  tests: qb-batch-and-reverse
qbbHoursText  L2239-2243  function  calls: qbbClock
qbbDeleteBoxHtml  L2244-2251  function  calls: esc, money
qbbShowDeleteNeeded  L2252-2258  function  calls: qbbDeleteBoxHtml, qbbLoad  tests: qb-batch-and-reverse
qbbDeleteDone  L2259-2268  function async  calls: post, toast, esc, qbbLoad
qbbLoad  L2269-2276  function async  calls: get, qbbRender, esc
qbbRender  L2277-2310  function  calls: esc, qbbHoursText, money
qbbAct  L2311-2318  function async  calls: post, qbbLoad, toast, esc
qbbReverse  L2320-2330  function async  calls: armed, post, toast, qbbShowDeleteNeeded, qbbLoad, loadQueue, esc
qbbSendNow  L2332-2354  function async  calls: armed, post, esc, qbbLoad  tests: qb-batch-and-reverse
