# html-index-4 - index.html lines 16308-21364
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

qbCreateSub  L16308-16319  function  calls: qbCreateOne, toast, renderQBMapping  tests: qb-mapping-multiselect
qbCreateOne  L16322-16329  function  calls: api, qbRowById, qbPatchLinked
toggleVendorInHouse  L16333-16341  function  calls: api, toast, renderVendorsPage, safeArray
openFeeCreditModal  L16345-16353  function  calls: openModal, loadFeeCreditLedger  tests: instant-fee-pad-credit-sweep
loadFeeCreditLedger  L16354-16368  function  calls: api, esc, safeArray
submitFeeCredit  L16369-16379  function  calls: toast, api, loadFeeCreditLedger
toggleVendorInstantPay  L16380-16388  function  calls: api, toast, renderVendorsPage, safeArray
toggleVendorCanBillNoWO  L16389-16397  function  calls: api, toast, renderVendorsPage, safeArray
toggleVendorCanCreateOwnWO  L16398-16406  function  calls: api, toast, renderVendorsPage, safeArray
bulkSetVendorPermission  L16409-16424  function  calls: api, safeArray, toast, clearPinChecks, renderVendorsPage
bulkEnableCanBillNoWO  L16425-16425  function  calls: bulkSetVendorPermission
bulkEnableCanCreateOwnWO  L16426-16426  function  calls: bulkSetVendorPermission
toggleVendorActive  L16434-16446  function  calls: api, toast, safeArray, renderVendorsPage
qbToggleInHouse  L16448-16456  function  calls: api, toast, loadQBMapping, safeArray, renderQBMapping
qbClaimedElsewhere  L16462-16471  function  calls: qbMapSlices, safeArray  tests: qb-mapping-multiselect
qbMapRow  L16473-16545  function  calls: safeArray, esc, qbClaimedElsewhere, qbSelBox
filterQBMapping  L16552-16569  function
goToQBMapping  L16575-16583  function  calls: showPage  tests: devlog-tools
qbRowsHtml  L16587-16604  function  calls: qbRowDone  tests: qb-mapping-multiselect
qbGroupToggle  L16608-16612  function
renderQBMapping  L16614-16661  function  calls: qbPruneSelection, safeArray, qbRowsHtml, qbMapRow, qbSubRow, section, filterQBMapping, qbRenderBulkBar  tests: qb-mapping-multiselect
qbMapSlices  L16667-16673  function  tests: qb-mapping-multiselect
qbSetMap  L16684-16725  function  calls: api, toast, loadQBMapping, qbMapSlices, safeArray, renderQBMapping
qbApplyAllSuggestions  L16729-16755  function  calls: safeArray, toast, loadQBMapping, api, next
loadQBQueue  L16757-16789  function  calls: api, esc, renderQBCard
withdrawApproval  L16794-16813  function  calls: api, esc, toast, loadQBQueue
withdrawEstimate  L16817-16827  function  calls: api, toast, loadAll
renderQBCard  L16829-16892  function  calls: esc
qbMakeSubFromPreview  L16901-16915  function  calls: api, toast, previewQBSend
qbNetPayload  L16928-16933  function
previewQBSend  L16934-16944  function  calls: openModal, qbLoadPreview  tests: invoice-single-path
qbLoadPreview  L16945-16961  function  calls: api, qbNetPayload, esc, renderQBPreview, qbPreviewBlockReason
qbPreviewBlockReason  L16963-16972  function  calls: safeArray
qbNetChoose  L16973-16973  function  calls: qbLoadPreview
qbNetToggle  L16974-16974  function  calls: renderQBPreview, qbPreviewBlockReason
qbFeeToggle  L16975-16975  function  calls: qbLoadPreview
qbMoney  L16976-16976  function
qbDraftBoxHtml  L16982-16985  function  calls: qbDraftInner
qbDraftInner  L16986-17003  function  calls: esc
qbDraftPaint  L17004-17004  function  calls: qbDraftInner
qbDraftStart  L17005-17018  function  calls: qbDraftPaint, api  tests: invoice-draft-summary
qbDraftDiscard  L17019-17019  function  calls: qbDraftPaint
qbDraftUse  L17020-17030  function  calls: qbDraftPaint, api, qbLoadPreview  tests: invoice-draft-summary
renderQBNettingPanel  L17033-17072  function  calls: esc, qbMoney, safeArray
renderQBFeePanel  L17075-17088  function  calls: esc, qbMoney, safeArray
renderQBBillBlock  L17092-17109  function  calls: esc, safeArray, qbMoney
renderQBPreview  L17111-17165  function  calls: esc, safeArray, renderQBBillBlock, renderQBFeePanel, renderQBNettingPanel, qbPreviewEntity, qbBillToLine, qbDraftBoxHtml
confirmQBSend  L17170-17231  function  calls: qbNetPayload, api, safeArray, qbMoney, esc, qbMarkDone, closeModal, qbLoadPreview  tests: pending-info
cancelQBSend  L17245-17263  function  calls: closeModal, api, toast, loadInvoiceReview, loadQBQueue
qbMarkDone  L17265-17268  function
qbBatchSend  L17271-17283  function  calls: toast, qbSendRows
qbToggleBulkMode  L17292-17301  function  calls: qbUpdateBulkBar
qbSelectAllVisible  L17303-17309  function  calls: qbUpdateBulkBar
qbUpdateBulkBar  L17311-17324  function
qbBulkSendSelected  L17326-17336  function  calls: toast, qbSendRows
qbSendRows  L17342-17380  function  calls: toast, esc, qbUpdateBulkBar, api, qbMarkDone
loadTenantWOSettings  L18189-18195  function  calls: api  tests: tenant-wo-settings-ui
osPrevMonth  L18199-18199  function
openOwnerSummaries  L18200-18205  function  calls: osPrevMonth, openModal, osLoad
osErr  L18206-18208  function  calls: esc
osLoad  L18209-18224  function  calls: osPrevMonth, api, osErr, safeArray, esc
osBuild  L18225-18239  function  calls: osPrevMonth, api, osErr, safeArray, osLoad
osOpen  L18240-18253  function  calls: esc
osAct  L18254-18287  function  calls: api, esc, toast, osLoad
openEditOwnerModal  L18288-18317  function  calls: safeArray, openModal, loadTenantWOSettings  tests: tenant-wo-settings-ui
submitEditOwner  L18318-18353  function  calls: api, esc, toast, closeModal, loadAll, renderOwnersPage, loadTenantWOSettings  tests: tenant-wo-settings-ui
openAddOwnerModal  L18355-18359  function  calls: openModal
submitAddOwner  L18360-18380  function  calls: api, toast, closeModal, loadAll, renderOwnersPage
spnRuleError  L18386-18393  function
selectOwnersMissingPin  L18394-18399  function  calls: updatePinActionBar, toast
openSetOwnerPinModal  L18400-18410  function  calls: toast, openModal, loadOwnerPinSuggestions
loadOwnerPinSuggestions  L18411-18424  function  calls: api, esc, safeArray, ownerLabel, renderSpnRows
renderSpnRows  L18425-18438  function  calls: esc, spnValidate
spnEdit  L18439-18443  function  calls: spnValidate
spnValidate  L18444-18458  function  calls: spnRuleError
saveOwnerPins  L18459-18476  function  calls: api, esc, spnValidate, safeArray, renderSpnRows, loadAll
spnSendTexts  L18477-18482  function  calls: toast, closeModal, openBulkPinSendQueue
demoSlotCardHtml  L18487-18509  function  calls: esc, when  tests: demo-hub-screen
demoErrBox  L18510-18510  function  calls: esc
openDemoProspectsModal  L18511-18516  function  calls: openModal, loadDemoSlots  tests: demo-hub-screen
loadDemoSlots  L18517-18523  function  calls: api, demoErrBox
addDemoProspect  L18524-18543  function  calls: demoErrBox, api, toast, loadDemoSlots, esc
clearDemoSlot  L18544-18551  function  calls: api, demoErrBox, toast, loadDemoSlots  tests: demo-hub-screen
convertDemoSlot  L18552-18560  function  calls: api, demoErrBox, toast, loadDemoSlots, esc, loadAll  tests: demo-hub-screen
openOwnerInviteModal  L18561-18567  function  calls: openModal, loadOwnerInvites  tests: demo-hub-screen
copyText  L18568-18571  function  calls: toast
copyVendorSetupLink  L18572-18579  function  calls: api, toast, copyText  tests: vendor-setup-invite
createOwnerInvite  L18580-18598  function  calls: api, esc, copyText, loadOwnerInvites
loadOwnerInvites  L18599-18619  function  calls: api, safeArray, esc
revokeOwnerInvite  L18620-18625  function  calls: api, toast, loadOwnerInvites
openLinkPropertyModal  L18628-18642  function  calls: sortPropsNumeric, safeArray, ownerLabel, openModal
submitLinkProperty  L18643-18651  function  calls: api, esc, toast, closeModal, loadAll, renderOwnersPage
openAddKeyModal  L18653-18672  function  calls: sortPropsNumeric, safeArray, onAddKeyPropertyChange, openModal
onAddKeyPropertyChange  L18674-18680  function  calls: safeArray
openEditKeyModal  L18682-18709  function  calls: api, toast, renderKeysView
submitAddKey  L18711-18730  function  calls: api, toast, closeModal, renderKeysView
baKeyTypeToSimple  L18763-18767  function
openBulkAccessModal  L18769-18777  function  calls: ownerOptionsHtml, openModal
loadBulkAccessRows  L18779-18806  function  calls: sortPropsNumeric, safeArray, api, baKeyTypeToSimple, renderBulkAccessRows, esc
baContentsOptions  L18808-18813  function  calls: esc
baTypeOptions  L18814-18816  function
baPossOptions  L18817-18819  function  calls: esc
baMasterKeyOptions  L18820-18824  function  calls: esc
renderBulkAccessRows  L18826-18850  function  calls: esc, baMasterKeyOptions, baTypeOptions, baContentsOptions, baPossOptions
baOnTypeChange  L18852-18856  function
baToggleService  L18857-18862  function
bulkAccessApplyTypeToAll  L18863-18872  function  calls: baOnTypeChange
submitBulkAccess  L18874-18933  function  calls: toast, renderKeysView, closeModal, api, next
setKeyVisibility  L18939-18946  function  calls: api, toast
openMoveOutModal  L18951-18988  function  calls: safeArray, esc, openModal
submitMoveOut  L18990-19037  function async  calls: apiWithTimeout, api, toast, loadAll, esc
hubHoldDialog  L19043-19084  function  calls: toast, esc  tests: vendor-job-order
hubHoldBadge  L19087-19095  function  calls: esc
quickStatusChange  L19097-19118  function  calls: hubHoldDialog, statusWithPopup, toast, loadAll, openWODetail
adminToggleManagedBy  L19125-19134  function  calls: api, toast, loadAll, openWODetail  tests: tenant-wo-settings-ui
toggleBulkMode  L19139-19149  function  calls: renderWOPage, updateBulkCombineBtn, updateBulkVoidBtn  tests: message-queue-page
getBulkCheckedWOIds  L19151-19153  function
applyBulkStatus  L19155-19182  function  calls: toast, getBulkCheckedWOIds, openBulkCancelConfirm, hubHoldDialog, runBulkWOUpdate, api
applyBulkReassign  L19184-19194  function  calls: toast, getBulkCheckedWOIds, safeArray, runBulkWOUpdate, api
applyBulkPriority  L19196-19204  function  calls: toast, getBulkCheckedWOIds, runBulkWOUpdate, api
applyBulkTenantFlag  L19206-19213  function  calls: getBulkCheckedWOIds, toast, runBulkWOUpdate, api
runBulkWOUpdate  L19219-19229  function  calls: toast, toggleBulkMode, loadAll
bulkCombineEligible  L19262-19269  function  calls: safeArray
updateBulkCombineBtn  L19271-19279  function  calls: getBulkCheckedWOIds, bulkCombineEligible
openBulkCombineModal  L19281-19296  function  calls: getBulkCheckedWOIds, bulkCombineEligible, toast, esc, openModal
bcSelectedSurvivor  L19298-19301  function
bcRenderConflicts  L19308-19367  function  calls: bcSelectedSurvivor, safeArray, esc
submitBulkCombine  L19369-19403  function  calls: bcSelectedSurvivor, toast, api, closeModal, toggleBulkMode, loadAll, bcRenderConflicts
updateBulkVoidBtn  L19414-19418  function  calls: getBulkCheckedWOIds
bvComputeMoneyReason  L19420-19429  function
openBulkVoidModal  L19431-19446  function  calls: getBulkCheckedWOIds, toast, openModal, bvRenderPreview
onBulkVoidReasonChange  L19448-19453  function  calls: bvUpdateConfirmGate
bvUpdateConfirmGate  L19455-19463  function
bvRenderPreview  L19468-19499  function  calls: api, safeArray, bvComputeMoneyReason, esc, bvUpdateConfirmGate  tests: vendor-invoice-v2-hub
submitBulkVoid  L19501-19529  function  calls: toast, api, closeModal, toggleBulkMode, loadAll
openBulkCancelConfirm  L19534-19541  function  calls: openModal
bccUpdateGate  L19543-19547  function
submitBulkCancel  L19549-19556  function  calls: closeModal, runBulkWOUpdate, api
onKeyTypeChange  L19559-19583  function
markBillReviewed  L19586-19590  function  calls: api, toast
voidVendorBill  L19592-19644  function  calls: api, toast, loadAll, openWODetail, esc, irVendorInvoiceDescHtml, renderVendorText  tests: vendor-invoice-v2-hub
bcHostHtml  L19664-19669  function
bcMoney  L19671-19671  function
bcLoad  L19673-19688  function  calls: api
bcPending  L19690-19692  function  calls: safeArray
bcSummary  L19694-19699  function  calls: bcPending, bcMoney
bcInit  L19701-19704  function  calls: bcLoad, bcSummary
bcToggle  L19706-19713  function  calls: bcRender, bcLoad, bcSummary
bcRender  L19715-19772  function  calls: safeArray, esc, bcMoney, bcPickedHours
bcPickedHours  L19774-19777  function  calls: safeArray
bcPick  L19778-19782  function  calls: bcPickedHours
bcSave  L19784-19807  function  calls: api, esc, bcRender, safeArray, toast, bcMoney, bcApplyPreview, bcSummary, bcLoad
bcVoid  L19809-19812  function  calls: bcRender
bcVoidNo  L19813-19813  function  calls: bcRender
bcResolve  L19814-19824  function  calls: bcRender, api, esc, toast, bcLoad, bcSummary
bcVoidYes  L19825-19834  function  calls: api, esc, bcRender, toast, safeArray, bcLoad, bcSummary
bcApplyPreview  L19836-19843  function  calls: bcRender, api, esc
bcCancelConfirm  L19844-19844  function  calls: bcRender
bcApplyConfirm  L19845-19854  function  calls: bcRender, api, esc, toast, bcMoney, bcLoad, bcSummary
openEditReceiptsPanel  L19856-19866  function  calls: toast, renderEditReceiptsPanel
renderEditReceiptsPanel  L19868-19897  function  calls: esc, internalReceiptUrl
editReceiptField  L19899-19903  function
addEditReceiptRow  L19905-19909  function  calls: renderEditReceiptsPanel
removeEditReceiptRow  L19911-19916  function  calls: renderEditReceiptsPanel
cancelEditReceipts  L19918-19922  function
saveEditedReceipts  L19924-19942  function  calls: api, toast, loadAll, openWODetail, esc
enOnly  L19954-19957  function  tests: estimate-translation, payables-old-unpaid-and-vendor-desc, vendor-invoice-english
irVendorInvoiceDescHtml  L19961-19966  function  calls: renderVendorText  tests: payables-old-unpaid-and-vendor-desc
renderVendorText  L19968-19972  function  calls: esc  tests: estimate-translation, payables-old-unpaid-and-vendor-desc, vendor-invoice-english
renderNoteLines  L19975-19993  function  calls: esc
clientGenPIN  L19998-20004  function
updateVendorPinPreview  L20005-20015  function
regenerateAndShowPIN  L20019-20031  function  calls: api, toast, loadAll
bulkSendPins  L20034-20052  function  calls: toast, api, loadAll
runOpsReview  L20057-20070  function  calls: api, esc, pct  tests: devlog-tools
runAiCacheTest  L20072-20083  function  calls: esc, api, fail  tests: devlog-tools
logTestTelemetry  L20087-20095  function  calls: api, esc, toast  tests: devlog-tools
checkStaleTenants  L20099-20140  function  calls: api, esc, safeArray, toast, loadAll  tests: devlog-tools
findRepairableInvoices  L20152-20209  function  calls: api, esc, safeArray  tests: devlog-tools
repairScopeInvoice  L20212-20235  function  calls: api, esc, toast, safeArray  tests: invoice-work-done
repairInvoice  L20237-20288  function  calls: api, esc, safeArray, toast
shareAttachments  L20293-20311  function  calls: api, esc, toast  tests: devlog-tools
migrateTrades  L20313-20337  function  calls: api, esc, safeArray, toast, loadAll  tests: devlog-tools
ownerToUser  L20345-20378  function  calls: api, esc, toast, loadAll, safeArray
checkDuplicateContacts  L20380-20418  function  calls: api, fail, safeArray, esc, plural  tests: devlog-tools
checkDuplicateOwners  L20420-20469  function  calls: api, esc, safeArray  tests: devlog-tools
mergeOwner  L20471-20500  function  calls: api, esc, toast, loadAll, safeArray
dupSweepRowHtml  L20505-20520  function  calls: safeArray, esc  tests: property-duplicate-sweep
dupSweepPlanHtml  L20521-20530  function  calls: safeArray, esc
checkDuplicateProperties  L20531-20563  function  calls: esc, api, fail, safeArray, dupSweepRowHtml, dupSweepPlanHtml, checkMergedLeftovers  tests: devlog-tools, property-duplicate-sweep
checkMergedLeftovers  L20566-20598  function  calls: esc, api, fail, safeArray
mergedLeftoverOpenWO  L20599-20603  function  calls: safeArray, toast, openWODetail
dupSweepOpenMerge  L20605-20615  function  calls: openPropertyDetail, pdPickerFill, pdMergePreview, pdMsg, esc  tests: property-duplicate-sweep
dupSweepNotDuplicate  L20616-20622  function  calls: api, toast, checkDuplicateProperties, logError  tests: property-duplicate-sweep
runAdminTool  L20624-20643  function  calls: api, toast, loadAll  tests: devlog-tools, property-duplicate-sweep
_uploadOneFile  L20658-20722  function  calls: esc, api, fail  tests: bg-upload-queue, vendor-additional-work-ui
portalUploadFiles  L20725-20748  function  calls: _uploadOneFile  tests: bg-upload-queue, vendor-additional-work-ui
deleteAttachment  L20751-20776  function  calls: api, toast
loadPortalAttachments  L20791-20878  function  calls: api, rcOpenLightbox, internalFileUrl, deleteAttachment  tests: bg-upload-queue, vendor-home
rcOpenLightbox  L20884-20890  function  calls: rcRenderLightbox
rcCloseLightbox  L20891-20896  function
rcLightboxNav  L20897-20901  function  calls: rcRenderLightbox
rcRenderLightbox  L20902-20925  function  calls: esc, internalFileUrl
document.addEventListener('touchstart')  L20927-20931  callback
document.addEventListener('touchend')  L20932-20938  callback  calls: rcLightboxNav
document.addEventListener('keydown')  L20939-20945  callback  calls: rcLightboxNav, rcCloseLightbox
buildPhotoSection  L20948-20993  function  calls: esc
woCk  L21002-21008  function  calls: openWODetail
initWOClicks  L21011-21022  function  calls: openWODetail
initStatClicks  L21025-21052  function  calls: showPage, renderWOPage
goToPropertyWOs  L21055-21078  function  calls: showPage, safeArray, onPropertyFilterChange, renderWOPage
setWOFilter  L21081-21087  function  calls: renderWOPage
openStartTurnoverModal  L21095-21102  function  calls: openModal
submitStartTurnover  L21104-21120  function  calls: api, toast, closeModal, loadAll, esc
openScheduleMoveOutModal  L21125-21135  function  calls: openModal
submitScheduleMoveOut  L21137-21158  function  calls: api, toast, esc, closeModal, loadAll
noteEdit  L21281-21281  function
dirty  L21285-21292  function  tests: deploy-reload-no-stampede, door-watchdog, fi-billed-collapse, fi-match-originals (+6)
reloadFresh  L21293-21302  function  tests: deploy-reload-no-stampede
autoReload  L21309-21317  function  calls: banner, reloadFresh  tests: deploy-reload-no-stampede, page-fresh-and-badge
banner  L21318-21326  function  calls: reloadFresh  tests: asset-outlook, asset-warranty, delivery-rsvp-ui, deploy-reload-no-stampede (+18)
check  L21330-21339  function  calls: autoReload  tests: admin-items-summarize-test, after-photo-skip, agent-permissions, ai-bench (+170)
document.addEventListener('visibilitychange')  L21342-21342  callback  calls: check
setCount  L21352-21362  function  calls: api  tests: demo-test-send
window.addEventListener('load')  L21363-21363  callback
document.addEventListener('visibilitychange')  L21364-21364  callback  calls: setCount
