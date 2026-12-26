# html-index-4 - index.html lines 16706-21025
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

renderQBPreview  L16706-16760  function  calls: esc, safeArray, renderQBBillBlock, renderQBFeePanel, renderQBNettingPanel, qbPreviewEntity, qbBillToLine, qbDraftBoxHtml
confirmQBSend  L16765-16826  function  calls: qbNetPayload, api, safeArray, qbMoney, esc, qbMarkDone, closeModal, qbLoadPreview  tests: pending-info
cancelQBSend  L16840-16858  function  calls: closeModal, api, toast, loadInvoiceReview, loadQBQueue
qbMarkDone  L16860-16863  function
qbBatchSend  L16866-16878  function  calls: toast, qbSendRows
qbToggleBulkMode  L16887-16896  function  calls: qbUpdateBulkBar
qbSelectAllVisible  L16898-16904  function  calls: qbUpdateBulkBar
qbUpdateBulkBar  L16906-16919  function
qbBulkSendSelected  L16921-16931  function  calls: toast, qbSendRows
qbSendRows  L16937-16975  function  calls: toast, esc, qbUpdateBulkBar, api, qbMarkDone
loadTenantWOSettings  L17772-17778  function  calls: api  tests: tenant-wo-settings-ui
osPrevMonth  L17782-17782  function
openOwnerSummaries  L17783-17788  function  calls: osPrevMonth, openModal, osLoad
osErr  L17789-17791  function  calls: esc
osLoad  L17792-17807  function  calls: osPrevMonth, api, osErr, safeArray, esc
osBuild  L17808-17822  function  calls: osPrevMonth, api, osErr, safeArray, osLoad
osOpen  L17823-17836  function  calls: esc
osAct  L17837-17870  function  calls: api, esc, toast, osLoad
openEditOwnerModal  L17871-17900  function  calls: safeArray, openModal, loadTenantWOSettings  tests: tenant-wo-settings-ui
submitEditOwner  L17901-17936  function  calls: api, esc, toast, closeModal, loadAll, renderOwnersPage, loadTenantWOSettings  tests: tenant-wo-settings-ui
openAddOwnerModal  L17938-17942  function  calls: openModal
submitAddOwner  L17943-17963  function  calls: api, toast, closeModal, loadAll, renderOwnersPage
spnRuleError  L17969-17976  function
selectOwnersMissingPin  L17977-17982  function  calls: updatePinActionBar, toast
openSetOwnerPinModal  L17983-17993  function  calls: toast, openModal, loadOwnerPinSuggestions
loadOwnerPinSuggestions  L17994-18007  function  calls: api, esc, safeArray, ownerLabel, renderSpnRows
renderSpnRows  L18008-18021  function  calls: esc, spnValidate
spnEdit  L18022-18026  function  calls: spnValidate
spnValidate  L18027-18041  function  calls: spnRuleError
saveOwnerPins  L18042-18059  function  calls: api, esc, spnValidate, safeArray, renderSpnRows, loadAll
spnSendTexts  L18060-18065  function  calls: toast, closeModal, openBulkPinSendQueue
demoSlotCardHtml  L18070-18092  function  calls: esc, when  tests: demo-hub-screen
demoErrBox  L18093-18093  function  calls: esc
openDemoProspectsModal  L18094-18099  function  calls: openModal, loadDemoSlots  tests: demo-hub-screen
loadDemoSlots  L18100-18106  function  calls: api, demoErrBox
addDemoProspect  L18107-18126  function  calls: demoErrBox, api, toast, loadDemoSlots, esc
clearDemoSlot  L18127-18134  function  calls: api, demoErrBox, toast, loadDemoSlots  tests: demo-hub-screen
convertDemoSlot  L18135-18143  function  calls: api, demoErrBox, toast, loadDemoSlots, esc, loadAll  tests: demo-hub-screen
openOwnerInviteModal  L18144-18150  function  calls: openModal, loadOwnerInvites  tests: demo-hub-screen
copyText  L18151-18154  function  calls: toast
createOwnerInvite  L18155-18173  function  calls: api, esc, copyText, loadOwnerInvites
loadOwnerInvites  L18174-18194  function  calls: api, safeArray, esc
revokeOwnerInvite  L18195-18200  function  calls: api, toast, loadOwnerInvites
openLinkPropertyModal  L18203-18217  function  calls: sortPropsNumeric, safeArray, ownerLabel, openModal
submitLinkProperty  L18218-18226  function  calls: api, esc, toast, closeModal, loadAll, renderOwnersPage
openAddKeyModal  L18228-18247  function  calls: sortPropsNumeric, safeArray, onAddKeyPropertyChange, openModal
onAddKeyPropertyChange  L18249-18255  function  calls: safeArray
openEditKeyModal  L18257-18284  function  calls: api, toast, renderKeysView
submitAddKey  L18286-18305  function  calls: api, toast, closeModal, renderKeysView
baKeyTypeToSimple  L18338-18342  function
openBulkAccessModal  L18344-18352  function  calls: ownerOptionsHtml, openModal
loadBulkAccessRows  L18354-18381  function  calls: sortPropsNumeric, safeArray, api, baKeyTypeToSimple, renderBulkAccessRows, esc
baContentsOptions  L18383-18388  function  calls: esc
baTypeOptions  L18389-18391  function
baPossOptions  L18392-18394  function  calls: esc
baMasterKeyOptions  L18395-18399  function  calls: esc
renderBulkAccessRows  L18401-18425  function  calls: esc, baMasterKeyOptions, baTypeOptions, baContentsOptions, baPossOptions
baOnTypeChange  L18427-18431  function
baToggleService  L18432-18437  function
bulkAccessApplyTypeToAll  L18438-18447  function  calls: baOnTypeChange
submitBulkAccess  L18449-18508  function  calls: toast, renderKeysView, closeModal, api, next
setKeyVisibility  L18514-18521  function  calls: api, toast
openMoveOutModal  L18526-18563  function  calls: safeArray, esc, openModal
submitMoveOut  L18565-18612  function async  calls: apiWithTimeout, api, toast, loadAll, esc
hubHoldDialog  L18618-18659  function  calls: toast, esc  tests: vendor-job-order
hubHoldBadge  L18662-18670  function  calls: esc
quickStatusChange  L18672-18693  function  calls: hubHoldDialog, statusWithPopup, toast, loadAll, openWODetail
adminToggleManagedBy  L18700-18709  function  calls: api, toast, loadAll, openWODetail  tests: tenant-wo-settings-ui
toggleBulkMode  L18714-18724  function  calls: renderWOPage, updateBulkCombineBtn, updateBulkVoidBtn  tests: message-queue-page
getBulkCheckedWOIds  L18726-18728  function
applyBulkStatus  L18730-18757  function  calls: toast, getBulkCheckedWOIds, openBulkCancelConfirm, hubHoldDialog, runBulkWOUpdate, api
applyBulkReassign  L18759-18769  function  calls: toast, getBulkCheckedWOIds, safeArray, runBulkWOUpdate, api
applyBulkPriority  L18771-18779  function  calls: toast, getBulkCheckedWOIds, runBulkWOUpdate, api
applyBulkTenantFlag  L18781-18788  function  calls: getBulkCheckedWOIds, toast, runBulkWOUpdate, api
runBulkWOUpdate  L18794-18804  function  calls: toast, toggleBulkMode, loadAll
bulkCombineEligible  L18837-18844  function  calls: safeArray
updateBulkCombineBtn  L18846-18854  function  calls: getBulkCheckedWOIds, bulkCombineEligible
openBulkCombineModal  L18856-18871  function  calls: getBulkCheckedWOIds, bulkCombineEligible, toast, esc, openModal
bcSelectedSurvivor  L18873-18876  function
bcRenderConflicts  L18883-18942  function  calls: bcSelectedSurvivor, safeArray, esc
submitBulkCombine  L18944-18978  function  calls: bcSelectedSurvivor, toast, api, closeModal, toggleBulkMode, loadAll, bcRenderConflicts
updateBulkVoidBtn  L18989-18993  function  calls: getBulkCheckedWOIds
bvComputeMoneyReason  L18995-19004  function
openBulkVoidModal  L19006-19021  function  calls: getBulkCheckedWOIds, toast, openModal, bvRenderPreview
onBulkVoidReasonChange  L19023-19028  function  calls: bvUpdateConfirmGate
bvUpdateConfirmGate  L19030-19038  function
bvRenderPreview  L19043-19074  function  calls: api, safeArray, bvComputeMoneyReason, esc, bvUpdateConfirmGate  tests: vendor-invoice-v2-hub
submitBulkVoid  L19076-19104  function  calls: toast, api, closeModal, toggleBulkMode, loadAll
openBulkCancelConfirm  L19109-19116  function  calls: openModal
bccUpdateGate  L19118-19122  function
submitBulkCancel  L19124-19131  function  calls: closeModal, runBulkWOUpdate, api
onKeyTypeChange  L19134-19158  function
markBillReviewed  L19161-19165  function  calls: api, toast
voidVendorBill  L19167-19219  function  calls: api, toast, loadAll, openWODetail, esc, irVendorInvoiceDescHtml, renderVendorText  tests: vendor-invoice-v2-hub
bcHostHtml  L19239-19244  function
bcMoney  L19246-19246  function
bcLoad  L19248-19263  function  calls: api
bcPending  L19265-19267  function  calls: safeArray
bcSummary  L19269-19274  function  calls: bcPending, bcMoney
bcInit  L19276-19279  function  calls: bcLoad, bcSummary
bcToggle  L19281-19288  function  calls: bcRender, bcLoad, bcSummary
bcRender  L19290-19347  function  calls: safeArray, esc, bcMoney, bcPickedHours
bcPickedHours  L19349-19352  function  calls: safeArray
bcPick  L19353-19357  function  calls: bcPickedHours
bcSave  L19359-19382  function  calls: api, esc, bcRender, safeArray, toast, bcMoney, bcApplyPreview, bcSummary, bcLoad
bcVoid  L19384-19387  function  calls: bcRender
bcVoidNo  L19388-19388  function  calls: bcRender
bcResolve  L19389-19399  function  calls: bcRender, api, esc, toast, bcLoad, bcSummary
bcVoidYes  L19400-19409  function  calls: api, esc, bcRender, toast, safeArray, bcLoad, bcSummary
bcApplyPreview  L19411-19418  function  calls: bcRender, api, esc
bcCancelConfirm  L19419-19419  function  calls: bcRender
bcApplyConfirm  L19420-19429  function  calls: bcRender, api, esc, toast, bcMoney, bcLoad, bcSummary
openEditReceiptsPanel  L19431-19441  function  calls: toast, renderEditReceiptsPanel
renderEditReceiptsPanel  L19443-19472  function  calls: esc, internalReceiptUrl
editReceiptField  L19474-19478  function
addEditReceiptRow  L19480-19484  function  calls: renderEditReceiptsPanel
removeEditReceiptRow  L19486-19491  function  calls: renderEditReceiptsPanel
cancelEditReceipts  L19493-19497  function
saveEditedReceipts  L19499-19517  function  calls: api, toast, loadAll, openWODetail, esc
enOnly  L19529-19532  function  tests: estimate-translation, payables-old-unpaid-and-vendor-desc, vendor-invoice-english
irVendorInvoiceDescHtml  L19536-19541  function  calls: renderVendorText  tests: payables-old-unpaid-and-vendor-desc
renderVendorText  L19543-19547  function  calls: esc  tests: estimate-translation, payables-old-unpaid-and-vendor-desc, vendor-invoice-english
renderNoteLines  L19550-19568  function  calls: esc
clientGenPIN  L19573-19579  function
updateVendorPinPreview  L19580-19590  function
regenerateAndShowPIN  L19594-19606  function  calls: api, toast, loadAll
bulkSendPins  L19609-19627  function  calls: toast, api, loadAll
runOpsReview  L19632-19645  function  calls: api, esc, pct  tests: devlog-tools
runAiCacheTest  L19647-19658  function  calls: esc, api, fail  tests: devlog-tools
logTestTelemetry  L19662-19670  function  calls: api, esc, toast  tests: devlog-tools
checkStaleTenants  L19674-19715  function  calls: api, esc, safeArray, toast, loadAll  tests: devlog-tools
findRepairableInvoices  L19727-19784  function  calls: api, esc, safeArray  tests: devlog-tools
repairScopeInvoice  L19787-19810  function  calls: api, esc, toast, safeArray  tests: invoice-work-done
repairInvoice  L19812-19863  function  calls: api, esc, safeArray, toast
shareAttachments  L19868-19886  function  calls: api, esc, toast  tests: devlog-tools
migrateTrades  L19888-19912  function  calls: api, esc, safeArray, toast, loadAll  tests: devlog-tools
ownerToUser  L19920-19953  function  calls: api, esc, toast, loadAll, safeArray
checkDuplicateContacts  L19955-19993  function  calls: api, fail, safeArray, esc, plural  tests: devlog-tools
checkDuplicateOwners  L19995-20044  function  calls: api, esc, safeArray  tests: devlog-tools
mergeOwner  L20046-20075  function  calls: api, esc, toast, loadAll, safeArray
dupSweepRowHtml  L20080-20095  function  calls: safeArray, esc  tests: property-duplicate-sweep
dupSweepPlanHtml  L20096-20105  function  calls: safeArray, esc
checkDuplicateProperties  L20106-20138  function  calls: esc, api, fail, safeArray, dupSweepRowHtml, dupSweepPlanHtml, checkMergedLeftovers  tests: devlog-tools, property-duplicate-sweep
checkMergedLeftovers  L20141-20173  function  calls: esc, api, fail, safeArray
mergedLeftoverOpenWO  L20174-20178  function  calls: safeArray, toast, openWODetail
dupSweepOpenMerge  L20180-20190  function  calls: openPropertyDetail, pdPickerFill, pdMergePreview, pdMsg, esc  tests: property-duplicate-sweep
dupSweepNotDuplicate  L20191-20197  function  calls: api, toast, checkDuplicateProperties, logError  tests: property-duplicate-sweep
runAdminTool  L20199-20218  function  calls: api, toast, loadAll  tests: devlog-tools, property-duplicate-sweep
_uploadOneFile  L20233-20297  function  calls: esc, api, fail  tests: bg-upload-queue, vendor-additional-work-ui
portalUploadFiles  L20300-20323  function  calls: _uploadOneFile  tests: bg-upload-queue, vendor-additional-work-ui
deleteAttachment  L20326-20351  function  calls: api, toast
loadPortalAttachments  L20366-20453  function  calls: api, rcOpenLightbox, internalFileUrl, deleteAttachment  tests: bg-upload-queue, vendor-home
rcOpenLightbox  L20459-20465  function  calls: rcRenderLightbox
rcCloseLightbox  L20466-20471  function
rcLightboxNav  L20472-20476  function  calls: rcRenderLightbox
rcRenderLightbox  L20477-20500  function  calls: esc, internalFileUrl
document.addEventListener('touchstart')  L20502-20506  callback
document.addEventListener('touchend')  L20507-20513  callback  calls: rcLightboxNav
document.addEventListener('keydown')  L20514-20520  callback  calls: rcLightboxNav, rcCloseLightbox
buildPhotoSection  L20523-20568  function  calls: esc
woCk  L20577-20583  function  calls: openWODetail
initWOClicks  L20586-20597  function  calls: openWODetail
initStatClicks  L20600-20627  function  calls: showPage, renderWOPage
goToPropertyWOs  L20630-20653  function  calls: showPage, safeArray, onPropertyFilterChange, renderWOPage
setWOFilter  L20656-20662  function  calls: renderWOPage
openStartTurnoverModal  L20670-20677  function  calls: openModal
submitStartTurnover  L20679-20695  function  calls: api, toast, closeModal, loadAll, esc
openScheduleMoveOutModal  L20700-20710  function  calls: openModal
submitScheduleMoveOut  L20712-20733  function  calls: api, toast, esc, closeModal, loadAll
noteEdit  L20856-20856  function
dirty  L20860-20867  function  tests: deploy-reload-no-stampede, door-watchdog, fi-billed-collapse, fi-match-originals (+5)
reloadFresh  L20868-20877  function  tests: deploy-reload-no-stampede
autoReload  L20884-20892  function  calls: banner, reloadFresh  tests: deploy-reload-no-stampede
banner  L20893-20901  function  calls: reloadFresh  tests: asset-outlook, asset-warranty, delivery-rsvp-ui, deploy-reload-no-stampede (+17)
check  L20902-20919  function  calls: dirty, banner, reloadFresh, autoReload  tests: admin-items-summarize-test, after-photo-skip, agent-permissions, ai-bench (+161)
document.addEventListener('visibilitychange')  L20922-20922  callback  calls: check
attach  L20938-20991  function  tests: attachments-scope, bg-upload-queue, bg-upload-server, crew-checklist (+18)
scan  L20992-20995  function  calls: attach  tests: agent-permissions, ai-house-facts, fi-attach-drive-originals, house-style-lint (+15)
setCount  L21013-21023  function  calls: api  tests: demo-test-send
window.addEventListener('load')  L21024-21024  callback
document.addEventListener('visibilitychange')  L21025-21025  callback  calls: setCount
