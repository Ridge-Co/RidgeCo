# html-field-inspect-1 - field-inspect.html lines 144-2178
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

TRADES.forEach#0  L144-144  callback
SEVS.forEach#0  L145-145  callback
esc  L162-162  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
$  L163-163  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+344)
toast  L164-164  function  calls: $  tests: asset-outlook, fi-billing-card, fi-duplicate-check, fi-match-originals (+14)
rid  L165-165  function  tests: bg-upload-server, fi-multi-unit-building, insp-billing, qb-batch-and-reverse
newId  L166-166  function  calls: rid  tests: auth-session-pin-failure-reports, money-proposals-qb-link-failure-reports, money-receipts-qb-failure-reports, wo-split
todayStr  L167-167  function
lsGet  L168-168  function
lsDel  L169-169  function
lsSet  L170-170  function
claim  L172-172  function  tests: asset-seed-delivery, delivery-email-intake, demo-slots, deposit-paid-who-to-pay (+29)
release  L173-173  function  tests: bg-upload-queue, delivery-appliance-gate, delivery-email-intake, delivery-job-po-prep (+26)
fpOf  L174-179  function
api  L180-191  function  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+85)
idbOpen  L195-206  function
idbDo  L207-218  function  calls: idbOpen
dbPut  L219-219  function  calls: idbDo  tests: fi-match-originals, fi-original-photos-client, fi-photo-uploader-client
dbGet  L220-220  function  calls: idbDo  tests: fi-match-originals, fi-original-photos-client, fi-photo-uploader-client
dbAll  L221-221  function  calls: idbDo  tests: fi-match-originals, fi-original-photos-client, fi-photo-uploader-client
dbDel  L222-222  function  calls: idbDo  tests: fi-match-originals, fi-original-photos-client
doLogin  L225-229  function  calls: $, api, lsSet, enterApp  tests: client-quota-resilience, message-queue-page
$('login-input').addEventListener('keydown')  L230-230  callback  calls: doLogin
enterApp  L235-243  function  calls: $, applyList, idbOpen, dbAll, render, setSync, pumpPhotos, toast, loadTypes, loadBookings
applyList  L244-244  function
refreshList  L245-245  function  calls: api, applyList  tests: message-queue-page
setSync  L248-261  function  calls: $, pendingPhotoCount, esc, photoStatusHtml  tests: fi-match-originals, fi-original-photos-client, fi-photo-uploader-client
pendingPhotoCount  L262-262  function
window.addEventListener('online')  L263-263  callback  calls: syncNow, pumpPhotos, setSync
window.addEventListener('beforeunload')  L265-265  callback  calls: pendingPhotoCount
mut  L266-272  function  calls: scheduleSync, setSync  tests: fi-move-issue, fi-multi-unit-building, fi-review-fixes, fi-visit-bookings (+3)
mutMeta  L273-273  function  calls: scheduleSync, setSync
persistLocal  L274-277  function  calls: dbPut, setSync
scheduleSync  L278-278  function  calls: syncNow  tests: fi-match-originals, fi-original-photos-client, fi-photo-uploader-client
syncNow  L279-309  function  calls: setSync, persistLocal, api, toast, refreshList, render, pumpPhotos, scheduleSync, safeRender, showConflict
showConflict  L310-316  function  calls: openSheet, esc
conflictLoadServer  L317-323  function  calls: claim, api, metaFrom, persistLocal, release, closeSheet, setSync, render, toast
conflictForce  L324-324  function  calls: closeSheet, syncNow
metaFrom  L325-325  function
photoSrc  L328-332  function
loadPhotoBlobs  L333-340  function  calls: dbAll  tests: fi-original-photos-client
allPhotoStates  L341-347  function  calls: dbAll, setSync
compressImage  L348-362  function  tests: fi-original-photos-client
prepareOriginal  L367-378  function  calls: compressImage  tests: fi-original-photos-client
queueOriginal  L380-391  function  calls: prepareOriginal, dbPut, toast, reportPhoto  tests: fi-match-originals, fi-original-photos-client
pickPhotos  L393-393  function  calls: $  tests: trash-add-photos
$('photo-in').addEventListener('change')  L394-411  callback  calls: compressImage, rid, dbPut, mut, findArea, queueOriginal, toast, render, pumpPhotos, $, renderEquipSheet, renderUrgentNew
omBitsToHex  L421-421  function  tests: fi-match-originals
omGrayToHex  L422-426  function  calls: omBitsToHex  tests: fi-match-originals
omDist  L427-431  function  tests: fi-match-originals
omTwo  L432-436  function
omMatchOnce  L439-455  function  calls: omDist, omTwo
omMatch  L457-472  function  calls: omMatchOnce  tests: fi-match-originals
omHashBlob  L476-501  function  calls: omGrayToHex  tests: fi-match-originals
omPool  L502-507  function  calls: worker
omWait  L508-508  function
omFetchStored  L509-512  function  calls: omWait
omCard  L513-517  function  tests: fi-match-originals
omBox  L518-540  function  calls: esc
omShow  L541-545  function  calls: $, omBox, openSheet
omOpen  L546-564  function  calls: omShow, toast, api, dbAll, reportPhoto  tests: fi-match-originals
omPick  L565-565  function  calls: omOpen, $
omAttachOne  L567-567  function  calls: $  tests: fi-match-originals
$('orig-in').addEventListener('change')  L568-578  callback  calls: toast, queueOriginal, pumpPhotos, omRun
omRun  L579-620  function  calls: omShow, omPool, omFetchStored, omHashBlob, reportPhoto, omMatch, dbAll, pumpPhotos, omWait, queueOriginal, toast  tests: fi-match-originals
isOrigId  L627-627  function
photoBackoff  L631-631  function  tests: fi-photo-uploader-client
reportPhoto  L632-632  function  tests: fi-duplicate-check, fi-match-originals
schedulePump  L633-639  function  calls: pumpPhotos, setSync
sendPhoto  L640-666  function
pumpPhotos  L667-753  function  calls: setSync, dbAll, dbDel, next, dbPut, dbGet, sendPhoto, scheduleSync, reportPhoto, toast, photoBackoff, schedulePump (+1)  tests: fi-match-originals, fi-original-photos-client, fi-photo-uploader-client
retryPhotos  L754-756  function  calls: dbAll, dbPut, pumpPhotos  tests: fi-photo-uploader-client
photoStatusHtml  L758-774  function  calls: esc, isOrigId  tests: fi-original-photos-client, fi-photo-uploader-client
findArea  L777-777  function  tests: fi-move-issue, fi-multi-unit-building, fi-review-fixes
issueCount  L778-778  function  tests: fi-areas-no-photo-marker, fi-move-issue, fi-multi-unit-building
issuesNoPhoto  L780-780  function  tests: fi-areas-no-photo-marker
noPhotoTotal  L781-781  function  calls: issuesNoPhoto  tests: fi-areas-no-photo-marker
inspectedCount  L782-782  function  tests: fi-areas-no-photo-marker
render  L785-804  function  calls: $, viewHome, viewNew, viewInsp, viewArea, viewReview, viewWo, viewCompare, viewBrands, viewVoice, viewRoute, saveRouteDraft (+4)  tests: access-code-visibility, asset-outlook, client-quota-resilience, command-center-aging (+20)
safeRender  L806-806  function  calls: $, render  tests: fi-billing-card, fi-match-originals, fi-original-photos-client, fi-photo-uploader-client
go  L807-807  function  calls: render  tests: appointment-shift, bg-upload-queue, bug-class-tripwires, crew-checklist (+57)
brandById  L808-808  function
defaultBrand  L809-809  function
viewHome  L811-841  function  calls: esc, card
startNew  L844-849  function  calls: defaultBrand, todayStr, lsGet, render, loadProps, loadBookings
loadBookings  L852-859  function  calls: lsGet, api, lsSet, renderBookList, safeRender
bookingRef  L860-860  function
bookingCardHtml  L861-864  function  calls: esc
renderBookList  L865-872  function  calls: $, esc
startFromBooking  L873-884  function  calls: claim, newId, toast, api, release, applyBooking, loadBookings  tests: fi-visit-bookings
applyBooking  L885-902  function  calls: bookingRef, loadProps, hubUnitLabels, newUnit, render, toast
streetLike  L904-904  function  calls: nz
bookingMatchFor  L905-910  function  calls: fiStreet, streetLike
bookingLinkHtml  L911-914  function  calls: bookingMatchFor, esc
linkBooking  L915-929  function  calls: claim, release, api, mut, bookingRef, mutMeta, loadBookings, render, toast  tests: fi-visit-bookings
nz  L931-934  function  tests: fi-review-fixes, intake-flow-i18n, wo-checklist-entry
loadProps  L935-943  function  calls: lsGet, api, lsSet, renderPropList, render  tests: fi-review-fixes
propLabel  L944-944  function
unitText  L945-945  function
unitsOf  L946-946  function
propById  L947-947  function
addBtn  L948-948  function  tests: delivery-ui, vendor-additional-work-ui, wo-share-send
viewNew  L949-994  function  calls: propById, unitsOf, esc, bookingCardHtml, addBtn, propLabel, unitText, logoNudge, brandById, buildingLayoutHtml, tgl
logoNudge  L995-998  function  calls: esc
tgl  L999-999  function
newUnit  L1001-1001  function  calls: rid
setBuilding  L1002-1007  function  calls: newUnit, render  tests: fi-multi-unit-building
hubUnitLabels  L1008-1008  function  calls: unitsOf, unitText
buildingLayoutHtml  L1009-1025  function  calls: esc, tgl
stepUnit  L1026-1026  function  calls: $
stepOpt  L1027-1027  function  calls: $
searchProps  L1029-1042  function  calls: nz, unitsOf, unitText
renderPropList  L1043-1051  function  calls: $, searchProps, esc, propLabel, unitText
pickHit  L1052-1052  function  calls: pickProp
renderUnitList  L1053-1058  function  calls: $, nz, unitsOf, unitText, esc
pickProp  L1059-1070  function  calls: propById, toast, loadProps, unitsOf, render, renderUnitList, propLabel, hubUnitLabels, setBuilding
tokHit  L1073-1073  function  tests: fi-review-fixes
ownerMatches  L1074-1077  function  calls: nz, tokHit  tests: fi-review-fixes
ensureDir  L1080-1090  function  calls: lsGet, api, lsSet  tests: fi-review-fixes
bookingOwnerSuggest  L1092-1095  function  calls: ownerMatches  tests: fi-review-fixes
renderOwnerList  L1096-1104  function  calls: $, ownerMatches, nz, esc
pickNewOwner  L1105-1105  function  calls: render  tests: fi-review-fixes
typedNewOwner  L1106-1106  function  calls: render
newPropSheet  L1110-1125  function  calls: openSheet, esc, npOwnerPaint
npType  L1126-1126  function  calls: $
npOwnerPaint  L1127-1137  function  calls: $, esc, renderOwnerList
npPickOwner  L1138-1138  function  calls: npOwnerPaint
npMsg  L1139-1139  function  calls: $
npSubmit  L1140-1187  function  calls: claim, $, release, toast, npMsg, api, lsSet, closeSheet, mut, render, esc, npOwnerPaint
npUseDup  L1188-1193  function  calls: propById, toast, loadProps, closeSheet, pickProp
npUseOwner  L1194-1194  function  calls: npMsg, npOwnerPaint, toast
buildingCardHtml  L1198-1201  function  calls: layoutUnits, esc
unitsSheet  L1202-1209  function  calls: layoutUnits, esc, openSheet
saveUnits  L1210-1215  function  calls: layoutUnits, $, cleanUnits, toast, mut, unitById, renameUnitInDoc, closeSheet, render
addUnitSheet  L1217-1223  function  calls: openSheet, layoutUnits
stepAddUnit  L1224-1224  function  calls: $
addUnitNow  L1225-1237  function  calls: layoutUnits, cleanUnits, $, toast, mut, isBuilding, unitRooms, closeSheet, render
convertBuildingSheet  L1238-1240  function  calls: openSheet  tests: fi-multi-unit-building
unitAccessSheet  L1242-1247  function  calls: unitById, areaSection, openSheet, esc  tests: fi-multi-unit-building
unitAccessApply  L1248-1261  function  calls: $, toast, mut, areaSection, closeSheet, render
ownerCardHtml  L1262-1266  function  calls: esc, unitText
propOwnerSheet  L1267-1284  function  calls: openSheet, esc, fiStreet, dateFolder, paintOwnerPicker2, ensureDir, api, $
paintOwnerPicker2  L1285-1295  function  calls: $, renderOwnerList, bookingOwnerSuggest, esc  tests: fi-review-fixes
inspSetOwnerId  L1296-1299  function  calls: mut, closeSheet, render, toast
fiStreet  L1300-1300  function
dateFolder  L1301-1301  function
inspSetOwner  L1302-1306  function  calls: mut, propOwnerSheet, closeSheet, render, toast
inspTypedOwner  L1307-1307  function  calls: mut, propOwnerSheet
addToHub  L1308-1311  function  calls: newPropSheet
organizeDrive  L1312-1331  function  calls: claim, $, release, msg, api, esc
createInspection  L1332-1348  function  calls: cleanUnits, toast, buildBuildingAreas, claim, $, lsSet, newId, buildAreas, persistLocal, release, render, syncNow
openInspection  L1351-1361  function  calls: loadRouteDraft, loadPhotoBlobs, allPhotoStates, render, syncNow, pumpPhotos, api, metaFrom, dbPut, toast
typeLabel  L1364-1364  function
condPill  L1365-1365  function  calls: esc
leaveInsp  L1366-1371  function  calls: stopDictation, refreshList, render, syncNow, toast  tests: fi-billed-collapse
addAreaSheet  L1372-1375  function  calls: openSheet, addSecPick
addSecPick  L1376-1376  function  calls: isBuilding, sectionKeys, esc, sectionLabel
placeNewArea  L1378-1383  function  calls: $, isBuilding, unitById, mkArea, nextNameFor, unitAreaName, preEquipKinds, mkEquip
nextNameFor  L1384-1384  function
addAreaPreset  L1385-1385  function  calls: placeNewArea, mut, closeSheet, openArea
addAreaCustom  L1386-1386  function  calls: $, toast, placeNewArea, mut, closeSheet, openArea
curArea  L1389-1389  function  calls: findArea  tests: fi-move-issue
bindArea  L1390-1393  function  calls: $, curArea, mut
areaNotes  L1394-1394  function  calls: curArea, mut
setCond  L1395-1395  function  calls: curArea, mut, $
clearPending  L1396-1396  function  calls: curArea, mut, $, toast
areaMenu  L1397-1402  function  calls: curArea, openSheet, esc, isBuilding, sectionKeys, areaSection, sectionLabel
setAreaSection  L1403-1403  function  calls: curArea, mut, moveAreaToSection, closeSheet, render, toast, sectionLabel
renameArea  L1404-1404  function  calls: $, toast, curArea, mut, closeSheet, render
excludeArea  L1405-1405  function  calls: curArea, mut, closeSheet, backToInsp, toast
deleteAreaStep  L1406-1411  function  calls: curArea, $, mut, closeSheet, backToInsp
toggleDictation  L1415-1415  function  calls: stopDictation, startDictation, render
startDictation  L1416-1435  function  calls: $, curArea, mut, render
stopDictation  L1436-1436  function  tests: fi-billed-collapse
structureNow  L1439-1448  function  calls: curArea, toast, claim, stopDictation, render, api, release
toggleIssuePhoto  L1450-1450  function  calls: renderIssueSheet
deleteIssueStep  L1451-1451  function  calls: $, curArea, mut, closeSheet, render
openSheet  L1453-1453  function  calls: $  tests: fi-match-originals, fi-move-issue
closeSheet  L1454-1454  function  calls: $, render  tests: fi-match-originals, fi-move-issue
$('modal').addEventListener('click')  L1455-1455  callback  calls: $, closeSheet
dupKb  L1462-1462  function  tests: fi-duplicate-check
dupWhereEquip  L1463-1463  function
dupCheck  L1464-1509  function  calls: dupWhereEquip, find  tests: fi-duplicate-check, money-receipts-qb-failure-reports
ensurePhotoSizes  L1511-1518  function  calls: api, reportPhoto, render
dupCard  L1519-1538  function  calls: ensurePhotoSizes, dupCheck, esc, photoSrc, dupKb  tests: fi-duplicate-check
noPhotoWarn  L1539-1543  function
localChecks  L1545-1563  function  calls: pendingPhotoCount, dupCheck, noPhotoWarn, blankEquipWarn, fpOf  tests: fi-duplicate-check
rollup  L1564-1568  function  tests: ar-report-core, bug-class-tripwires, failure-ledger, fi-duplicate-check (+5)
openReview  L1569-1569  function  calls: stopDictation, render
viewReview  L1570-1602  function  calls: localChecks, rollup, brandById, defaultBrand, esc, summaryCard, omCard, dupCard, blockFixHtml, woGroups, previewSeen, publishedCard (+1)
previewSeen  L1604-1604  function  tests: fi-review-fixes
previewReport  L1605-1612  function  calls: toast, reportUrl, render  tests: fi-review-fixes
handleDictation  L1613-1618  function  calls: findArea, hasPending, mut, $, render, toast  tests: fi-review-fixes
blockFixHtml  L1619-1627  function  calls: hasPending, esc, issueCount  tests: fi-review-fixes
setOverall  L1628-1628  function  calls: mut, render
summaryCard  L1629-1639  function  calls: fpOf, esc
genSummary  L1640-1644  function  calls: claim, render, api, mut, toast, release
acceptSummary  L1645-1645  function  calls: mut, fpOf, render
brandSheet  L1646-1648  function  calls: openSheet, esc
setBrand  L1649-1649  function  calls: mutMeta, closeSheet, render, toast
publishNow  L1650-1664  function  calls: previewSeen, toast, render, claim, $, syncNow, api, persistLocal, release, refreshList, openSheet, esc  tests: fi-areas-no-photo-marker, fi-review-fixes
unpublishNow  L1665-1669  function  calls: claim, api, persistLocal, release, refreshList, toast, render
reportUrl  L1670-1670  function  tests: fi-review-fixes
fiMoney  L1673-1673  function
loadBilling  L1674-1682  function  calls: api, safeRender
reloadBilling  L1683-1683  function  calls: render, loadBilling  tests: fi-billing-card
billingCard  L1684-1718  function  calls: loadBilling, esc, fbSheetHtml, fiMoney  tests: fi-billing-card
fbSheetHtml  L1719-1725  function  calls: esc
fbBooking  L1726-1726  function
fbOpen  L1727-1727  function  calls: fbBooking, render, fbPreview  tests: fi-billing-card
fbClose  L1728-1728  function  calls: render
fbKind  L1729-1729  function  calls: render, fbPreview
fbUnits  L1731-1731  function  calls: $
fbPreview  L1732-1748  function  calls: fbBooking, $, api, esc, fiMoney, paint  tests: fi-billing-card
fbConfirm  L1749-1763  function  calls: fbBooking, api, toast, loadBilling, render, esc, fbPreview  tests: fi-billing-card
fbSetWO  L1764-1769  function  calls: $, toast, claim, api, release, reloadBilling  tests: fi-billing-card
fbAskPaid  L1770-1770  function  calls: render  tests: fi-billing-card
fbPaidCall  L1771-1779  function  calls: claim, api, release, loadBilling, render
fbCheckPaid  L1780-1780  function  calls: fbBooking, fbPaidCall, fiMoney  tests: fi-billing-card
fbMarkPaid  L1781-1781  function  calls: fbBooking, fbPaidCall  tests: fi-billing-card
fbUndoPaid  L1782-1782  function  calls: fbBooking, fbPaidCall  tests: fi-billing-card
publishedCard  L1783-1790  function  calls: reportUrl, esc  tests: fi-billing-card
copyLink  L1791-1795  function  calls: reportUrl, toast
emailPreview  L1796-1803  function  calls: $, claim, api, release, openSheet, esc, toast
emailSend  L1804-1809  function  calls: claim, $, api, release, closeSheet, toast
guessTrade  L1826-1826  function
reqName  L1827-1827  function
reqContact  L1828-1828  function
hasReqEmail  L1829-1829  function  calls: reqContact
etHourNow  L1830-1830  function
textWindowOpen  L1831-1831  function  calls: etHourNow
unsentFlagged  L1832-1836  function
sentWhen  L1837-1837  function
urgentCardHtml  L1838-1843  function  calls: unsentFlagged, reqName, esc
urgentToggleFlag  L1844-1844  function
urgentNew  L1845-1851  function  calls: toast, findArea, renderUrgentNew
urgLines  L1852-1852  function
urgentSetArea  L1853-1853  function
urgentPickPhotos  L1854-1854  function  calls: $
urgentLink  L1855-1855  function  calls: renderUrgentNew
urgentDropPhoto  L1856-1856  function  calls: renderUrgentNew
renderUrgentNew  L1857-1868  function  calls: reqName, urgLines, esc, urgPhotosHtml, openSheet
urgPhotosHtml  L1869-1878  function  calls: urgLines, thumbHtml
urgentRefreshPhotos  L1880-1880  function  calls: $, urgPhotosHtml
urgentCancel  L1881-1881  function  calls: closeSheet
urgNorm  L1882-1882  function
urgentCreate  L1883-1905  function  calls: urgLines, renderUrgentNew, claim, mut, findArea, urgNorm, rid, guessTrade, release, render, urgentOpenFlagged
urgentOpenFlagged  L1906-1913  function  calls: unsentFlagged, toast, renderUrgentReview
urgCheckedIds  L1914-1914  function
urgItem  L1915-1915  function
urgPhotoIds  L1916-1916  function  calls: urgItem
urgentToggleItem  L1917-1917  function
renderUrgentReview  L1918-1935  function  calls: reqName, reqContact, esc, urgItem, hasReqEmail, textWindowOpen, openSheet
urgentEnsureSaved  L1936-1956  function  calls: syncNow, pumpPhotos
urgentBody  L1957-1963  function  calls: urgCheckedIds, textWindowOpen, hasReqEmail
urgentPreview  L1964-1973  function  calls: urgCheckedIds, renderUrgentReview, hasReqEmail, claim, urgentEnsureSaved, urgPhotoIds, api, urgentBody, release, rid, renderUrgentPreview
renderUrgentPreview  L1974-1985  function  calls: reqName, esc, openSheet
urgentSend  L1986-1995  function  calls: urgCheckedIds, claim, $, urgentEnsureSaved, urgPhotoIds, api, urgentBody, release, mut, render, renderUrgentResult, renderUrgentReview (+1)
renderUrgentResult  L1996-2007  function  calls: reqName, esc, openSheet
woState  L2010-2010  function
woGroups  L2011-2011  function
woItems  L2012-2020  function
woGroupOf  L2021-2021  function  calls: woGroups
woNewKey  L2022-2022  function  calls: woGroups
woUniqueTitle  L2023-2026  function  calls: woGroups
openWo  L2027-2030  function  calls: stopDictation, woState, render, api, safeRender  tests: wo-picker-dates
woBack  L2031-2031  function  calls: render
viewWo  L2032-2078  function  calls: woState, woItems, woGroups, esc, woGroupOf, woItemRow
woItemRow  L2079-2085  function  calls: woState, esc
woToggleSel  L2086-2086  function  calls: woState, render
woSetTitle  L2087-2087  function  calls: mut, woGroups, woUniqueTitle, render
woSetVendor  L2088-2088  function  calls: mut, woGroups
woDeleteGroup  L2089-2089  function  calls: mut, woGroups, render, toast
woPickTarget  L2090-2099  function  calls: woState, woGroups, esc, woGroupOf, openSheet
woMove  L2100-2111  function  calls: woState, woItems, mut, woGroups, woNewKey, woUniqueTitle, closeSheet, render
woArrange  L2112-2119  function  calls: woGroups, openSheet, woArrangeGo
woArrangeGo  L2120-2133  function  calls: woState, claim, render, urgentEnsureSaved, api, release, mut, woGroups
woPlan  L2134-2139  function  calls: woState, claim, render, urgentEnsureSaved, api, release, rid, renderWoPlan
renderWoPlan  L2140-2153  function  calls: woState, esc, openSheet
woCreate  L2154-2178  function  calls: woState, claim, $, api, urgentEnsureSaved, persistLocal, release, render, renderWoResult, renderWoPlan
