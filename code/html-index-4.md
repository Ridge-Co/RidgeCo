# html-index-4 - index.html lines 17862-20166
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

quickStatusChange  L17862-17883  function  calls: hubHoldDialog, statusWithPopup, toast, loadAll, openWODetail
adminToggleManagedBy  L17890-17899  function  calls: api, toast, loadAll, openWODetail  tests: tenant-wo-settings-ui
toggleBulkMode  L17904-17914  function  calls: renderWOPage, updateBulkCombineBtn, updateBulkVoidBtn  tests: message-queue-page
getBulkCheckedWOIds  L17916-17918  function
applyBulkStatus  L17920-17947  function  calls: toast, getBulkCheckedWOIds, openBulkCancelConfirm, hubHoldDialog, runBulkWOUpdate, api
applyBulkReassign  L17949-17959  function  calls: toast, getBulkCheckedWOIds, safeArray, runBulkWOUpdate, api
applyBulkPriority  L17961-17969  function  calls: toast, getBulkCheckedWOIds, runBulkWOUpdate, api
applyBulkTenantFlag  L17971-17978  function  calls: getBulkCheckedWOIds, toast, runBulkWOUpdate, api
runBulkWOUpdate  L17984-17994  function  calls: toast, toggleBulkMode, loadAll
bulkCombineEligible  L18027-18034  function  calls: safeArray
updateBulkCombineBtn  L18036-18044  function  calls: getBulkCheckedWOIds, bulkCombineEligible
openBulkCombineModal  L18046-18061  function  calls: getBulkCheckedWOIds, bulkCombineEligible, toast, esc, openModal
bcSelectedSurvivor  L18063-18066  function
bcRenderConflicts  L18073-18132  function  calls: bcSelectedSurvivor, safeArray, esc
submitBulkCombine  L18134-18168  function  calls: bcSelectedSurvivor, toast, api, closeModal, toggleBulkMode, loadAll, bcRenderConflicts
updateBulkVoidBtn  L18179-18183  function  calls: getBulkCheckedWOIds
bvComputeMoneyReason  L18185-18194  function
openBulkVoidModal  L18196-18211  function  calls: getBulkCheckedWOIds, toast, openModal, bvRenderPreview
onBulkVoidReasonChange  L18213-18218  function  calls: bvUpdateConfirmGate
bvUpdateConfirmGate  L18220-18228  function
bvRenderPreview  L18233-18263  function  calls: api, safeArray, bvComputeMoneyReason, esc, bvUpdateConfirmGate
submitBulkVoid  L18265-18293  function  calls: toast, api, closeModal, toggleBulkMode, loadAll
openBulkCancelConfirm  L18298-18305  function  calls: openModal
bccUpdateGate  L18307-18311  function
submitBulkCancel  L18313-18320  function  calls: closeModal, runBulkWOUpdate, api
onKeyTypeChange  L18323-18347  function
markBillReviewed  L18350-18354  function  calls: api, toast
voidVendorBill  L18356-18407  function  calls: api, toast, loadAll, openWODetail, esc, renderVendorText
bcHostHtml  L18427-18432  function
bcMoney  L18434-18434  function
bcLoad  L18436-18451  function  calls: api
bcPending  L18453-18455  function  calls: safeArray
bcSummary  L18457-18462  function  calls: bcPending, bcMoney
bcInit  L18464-18467  function  calls: bcLoad, bcSummary
bcToggle  L18469-18476  function  calls: bcRender, bcLoad, bcSummary
bcRender  L18478-18535  function  calls: safeArray, esc, bcMoney, bcPickedHours
bcPickedHours  L18537-18540  function  calls: safeArray
bcPick  L18541-18545  function  calls: bcPickedHours
bcSave  L18547-18570  function  calls: api, esc, bcRender, safeArray, toast, bcMoney, bcApplyPreview, bcSummary, bcLoad
bcVoid  L18572-18575  function  calls: bcRender
bcVoidNo  L18576-18576  function  calls: bcRender
bcResolve  L18577-18587  function  calls: bcRender, api, esc, toast, bcLoad, bcSummary
bcVoidYes  L18588-18597  function  calls: api, esc, bcRender, toast, safeArray, bcLoad, bcSummary
bcApplyPreview  L18599-18606  function  calls: bcRender, api, esc
bcCancelConfirm  L18607-18607  function  calls: bcRender
bcApplyConfirm  L18608-18617  function  calls: bcRender, api, esc, toast, bcMoney, bcLoad, bcSummary
openEditReceiptsPanel  L18619-18629  function  calls: toast, renderEditReceiptsPanel
renderEditReceiptsPanel  L18631-18660  function  calls: esc, internalReceiptUrl
editReceiptField  L18662-18666  function
addEditReceiptRow  L18668-18672  function  calls: renderEditReceiptsPanel
removeEditReceiptRow  L18674-18679  function  calls: renderEditReceiptsPanel
cancelEditReceipts  L18681-18685  function
saveEditedReceipts  L18687-18705  function  calls: api, toast, loadAll, openWODetail, esc
enOnly  L18717-18720  function  tests: estimate-translation
renderVendorText  L18721-18725  function  calls: esc  tests: estimate-translation
renderNoteLines  L18728-18746  function  calls: esc
clientGenPIN  L18751-18757  function
updateVendorPinPreview  L18758-18768  function
regenerateAndShowPIN  L18772-18784  function  calls: api, toast, loadAll
bulkSendPins  L18787-18805  function  calls: toast, api, loadAll
runOpsReview  L18810-18823  function  calls: api, esc, pct  tests: devlog-tools
runAiCacheTest  L18825-18836  function  calls: esc, api, fail  tests: devlog-tools
logTestTelemetry  L18840-18848  function  calls: api, esc, toast  tests: devlog-tools
checkStaleTenants  L18852-18893  function  calls: api, esc, safeArray, toast, loadAll  tests: devlog-tools
findRepairableInvoices  L18905-18962  function  calls: api, esc, safeArray  tests: devlog-tools
repairScopeInvoice  L18965-18988  function  calls: api, esc, toast, safeArray  tests: invoice-work-done
repairInvoice  L18990-19041  function  calls: api, esc, safeArray, toast
shareAttachments  L19046-19064  function  calls: api, esc, toast  tests: devlog-tools
migrateTrades  L19066-19090  function  calls: api, esc, safeArray, toast, loadAll  tests: devlog-tools
ownerToUser  L19098-19131  function  calls: api, esc, toast, loadAll, safeArray
checkDuplicateOwners  L19133-19182  function  calls: api, esc, safeArray  tests: devlog-tools
mergeOwner  L19184-19213  function  calls: api, esc, toast, loadAll, safeArray
checkDuplicateProperties  L19215-19249  function  calls: api, esc, safeArray  tests: devlog-tools
mergeProperty  L19251-19276  function  calls: api, esc, toast, loadAll, safeArray
runAdminTool  L19278-19297  function  calls: api, toast, loadAll  tests: devlog-tools
_uploadOneFile  L19312-19376  function  calls: esc, api, fail  tests: bg-upload-queue, vendor-additional-work-ui
portalUploadFiles  L19379-19402  function  calls: _uploadOneFile  tests: bg-upload-queue, vendor-additional-work-ui
deleteAttachment  L19405-19430  function  calls: api, toast
loadPortalAttachments  L19445-19532  function  calls: api, rcOpenLightbox, internalFileUrl, deleteAttachment  tests: bg-upload-queue, vendor-home
rcOpenLightbox  L19538-19544  function  calls: rcRenderLightbox
rcCloseLightbox  L19545-19550  function
rcLightboxNav  L19551-19555  function  calls: rcRenderLightbox
rcRenderLightbox  L19556-19579  function  calls: esc, internalFileUrl
document.addEventListener('touchstart')  L19581-19585  callback
document.addEventListener('touchend')  L19586-19592  callback  calls: rcLightboxNav
document.addEventListener('keydown')  L19593-19599  callback  calls: rcLightboxNav, rcCloseLightbox
buildPhotoSection  L19602-19647  function  calls: esc
woCk  L19656-19662  function  calls: openWODetail
initWOClicks  L19665-19676  function  calls: openWODetail
initStatClicks  L19679-19706  function  calls: showPage, renderWOPage
goToPropertyWOs  L19709-19732  function  calls: showPage, safeArray, onPropertyFilterChange, renderWOPage
setWOFilter  L19735-19741  function  calls: renderWOPage
openStartTurnoverModal  L19749-19756  function  calls: openModal
submitStartTurnover  L19758-19774  function  calls: api, toast, closeModal, loadAll, esc
openScheduleMoveOutModal  L19779-19789  function  calls: openModal
submitScheduleMoveOut  L19791-19812  function  calls: api, toast, esc, closeModal, loadAll
noteEdit  L19935-19935  function
dSkip  L19942-19946  function
dNote  L19947-19952  function  calls: dSkip
dSave  L19953-19959  function
dApply  L19963-19970  function
dOffer  L19971-19998  function  calls: btn, dApply
dirty  L20001-20008  function  tests: deploy-reload-no-stampede, door-watchdog, fi-billed-collapse, fi-match-originals (+5)
reloadFresh  L20009-20018  function  tests: deploy-reload-no-stampede
autoReload  L20025-20033  function  calls: banner, reloadFresh  tests: deploy-reload-no-stampede
banner  L20034-20042  function  calls: reloadFresh  tests: delivery-rsvp-ui, deploy-reload-no-stampede, deposit-paid-who-to-pay, fi-billing-card (+13)
check  L20043-20060  function  calls: dirty, banner, reloadFresh, autoReload  tests: admin-items-summarize-test, after-photo-skip, ai-bench, appointment-shift (+125)
document.addEventListener('visibilitychange')  L20063-20063  callback  calls: check
attach  L20079-20132  function  tests: attachments-scope, bg-upload-queue, bg-upload-server, fi-attach-drive-originals (+13)
scan  L20133-20136  function  calls: attach  tests: ai-house-facts, fi-attach-drive-originals, house-style-lint, property-toggles (+10)
setCount  L20154-20164  function  calls: api  tests: demo-test-send
window.addEventListener('load')  L20165-20165  callback
document.addEventListener('visibilitychange')  L20166-20166  callback  calls: setCount
