# html-index-4 - index.html lines 17648-20923
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

loadTenantWOSettings  L17648-17654  function  calls: api  tests: tenant-wo-settings-ui
osPrevMonth  L17658-17658  function
openOwnerSummaries  L17659-17664  function  calls: osPrevMonth, openModal, osLoad
osErr  L17665-17667  function  calls: esc
osLoad  L17668-17683  function  calls: osPrevMonth, api, osErr, safeArray, esc
osBuild  L17684-17698  function  calls: osPrevMonth, api, osErr, safeArray, osLoad
osOpen  L17699-17712  function  calls: esc
osAct  L17713-17746  function  calls: api, esc, toast, osLoad
openEditOwnerModal  L17747-17776  function  calls: safeArray, openModal, loadTenantWOSettings  tests: tenant-wo-settings-ui
submitEditOwner  L17777-17812  function  calls: api, esc, toast, closeModal, loadAll, renderOwnersPage, loadTenantWOSettings  tests: tenant-wo-settings-ui
openAddOwnerModal  L17814-17818  function  calls: openModal
submitAddOwner  L17819-17839  function  calls: api, toast, closeModal, loadAll, renderOwnersPage
spnRuleError  L17845-17852  function
selectOwnersMissingPin  L17853-17858  function  calls: updatePinActionBar, toast
openSetOwnerPinModal  L17859-17869  function  calls: toast, openModal, loadOwnerPinSuggestions
loadOwnerPinSuggestions  L17870-17883  function  calls: api, esc, safeArray, ownerLabel, renderSpnRows
renderSpnRows  L17884-17897  function  calls: esc, spnValidate
spnEdit  L17898-17902  function  calls: spnValidate
spnValidate  L17903-17917  function  calls: spnRuleError
saveOwnerPins  L17918-17935  function  calls: api, esc, spnValidate, safeArray, renderSpnRows, loadAll
spnSendTexts  L17936-17941  function  calls: toast, closeModal, openBulkPinSendQueue
demoSlotCardHtml  L17946-17968  function  calls: esc, when  tests: demo-hub-screen
demoErrBox  L17969-17969  function  calls: esc
openDemoProspectsModal  L17970-17975  function  calls: openModal, loadDemoSlots  tests: demo-hub-screen
loadDemoSlots  L17976-17982  function  calls: api, demoErrBox
addDemoProspect  L17983-18002  function  calls: demoErrBox, api, toast, loadDemoSlots, esc
clearDemoSlot  L18003-18010  function  calls: api, demoErrBox, toast, loadDemoSlots  tests: demo-hub-screen
convertDemoSlot  L18011-18019  function  calls: api, demoErrBox, toast, loadDemoSlots, esc, loadAll  tests: demo-hub-screen
openOwnerInviteModal  L18020-18026  function  calls: openModal, loadOwnerInvites  tests: demo-hub-screen
copyText  L18027-18030  function  calls: toast
createOwnerInvite  L18031-18049  function  calls: api, esc, copyText, loadOwnerInvites
loadOwnerInvites  L18050-18070  function  calls: api, safeArray, esc
revokeOwnerInvite  L18071-18076  function  calls: api, toast, loadOwnerInvites
openLinkPropertyModal  L18079-18093  function  calls: sortPropsNumeric, safeArray, ownerLabel, openModal
submitLinkProperty  L18094-18102  function  calls: api, esc, toast, closeModal, loadAll, renderOwnersPage
openAddKeyModal  L18104-18123  function  calls: sortPropsNumeric, safeArray, onAddKeyPropertyChange, openModal
onAddKeyPropertyChange  L18125-18131  function  calls: safeArray
openEditKeyModal  L18133-18160  function  calls: api, toast, renderKeysView
submitAddKey  L18162-18181  function  calls: api, toast, closeModal, renderKeysView
baKeyTypeToSimple  L18214-18218  function
openBulkAccessModal  L18220-18228  function  calls: ownerOptionsHtml, openModal
loadBulkAccessRows  L18230-18257  function  calls: sortPropsNumeric, safeArray, api, baKeyTypeToSimple, renderBulkAccessRows, esc
baContentsOptions  L18259-18264  function  calls: esc
baTypeOptions  L18265-18267  function
baPossOptions  L18268-18270  function  calls: esc
baMasterKeyOptions  L18271-18275  function  calls: esc
renderBulkAccessRows  L18277-18301  function  calls: esc, baMasterKeyOptions, baTypeOptions, baContentsOptions, baPossOptions
baOnTypeChange  L18303-18307  function
baToggleService  L18308-18313  function
bulkAccessApplyTypeToAll  L18314-18323  function  calls: baOnTypeChange
submitBulkAccess  L18325-18384  function  calls: toast, renderKeysView, closeModal, api
setKeyVisibility  L18390-18397  function  calls: api, toast
openMoveOutModal  L18402-18439  function  calls: safeArray, esc, openModal
submitMoveOut  L18441-18488  function async  calls: apiWithTimeout, api, toast, loadAll, esc
hubHoldDialog  L18494-18535  function  calls: toast, esc  tests: vendor-job-order
hubHoldBadge  L18538-18546  function  calls: esc
quickStatusChange  L18548-18569  function  calls: hubHoldDialog, statusWithPopup, toast, loadAll, openWODetail
adminToggleManagedBy  L18576-18585  function  calls: api, toast, loadAll, openWODetail  tests: tenant-wo-settings-ui
toggleBulkMode  L18590-18600  function  calls: renderWOPage, updateBulkCombineBtn, updateBulkVoidBtn  tests: message-queue-page
getBulkCheckedWOIds  L18602-18604  function
applyBulkStatus  L18606-18633  function  calls: toast, getBulkCheckedWOIds, openBulkCancelConfirm, hubHoldDialog, runBulkWOUpdate, api
applyBulkReassign  L18635-18645  function  calls: toast, getBulkCheckedWOIds, safeArray, runBulkWOUpdate, api
applyBulkPriority  L18647-18655  function  calls: toast, getBulkCheckedWOIds, runBulkWOUpdate, api
applyBulkTenantFlag  L18657-18664  function  calls: getBulkCheckedWOIds, toast, runBulkWOUpdate, api
runBulkWOUpdate  L18670-18680  function  calls: toast, toggleBulkMode, loadAll
bulkCombineEligible  L18713-18720  function  calls: safeArray
updateBulkCombineBtn  L18722-18730  function  calls: getBulkCheckedWOIds, bulkCombineEligible
openBulkCombineModal  L18732-18747  function  calls: getBulkCheckedWOIds, bulkCombineEligible, toast, esc, openModal
bcSelectedSurvivor  L18749-18752  function
bcRenderConflicts  L18759-18818  function  calls: bcSelectedSurvivor, safeArray, esc
submitBulkCombine  L18820-18854  function  calls: bcSelectedSurvivor, toast, api, closeModal, toggleBulkMode, loadAll, bcRenderConflicts
updateBulkVoidBtn  L18865-18869  function  calls: getBulkCheckedWOIds
bvComputeMoneyReason  L18871-18880  function
openBulkVoidModal  L18882-18897  function  calls: getBulkCheckedWOIds, toast, openModal, bvRenderPreview
onBulkVoidReasonChange  L18899-18904  function  calls: bvUpdateConfirmGate
bvUpdateConfirmGate  L18906-18914  function
bvRenderPreview  L18919-18950  function  calls: api, safeArray, bvComputeMoneyReason, esc, bvUpdateConfirmGate  tests: vendor-invoice-v2-hub
submitBulkVoid  L18952-18980  function  calls: toast, api, closeModal, toggleBulkMode, loadAll
openBulkCancelConfirm  L18985-18992  function  calls: openModal
bccUpdateGate  L18994-18998  function
submitBulkCancel  L19000-19007  function  calls: closeModal, runBulkWOUpdate, api
onKeyTypeChange  L19010-19034  function
markBillReviewed  L19037-19041  function  calls: api, toast
voidVendorBill  L19043-19095  function  calls: api, toast, loadAll, openWODetail, esc, irVendorInvoiceDescHtml, renderVendorText  tests: vendor-invoice-v2-hub
bcHostHtml  L19115-19120  function
bcMoney  L19122-19122  function
bcLoad  L19124-19139  function  calls: api
bcPending  L19141-19143  function  calls: safeArray
bcSummary  L19145-19150  function  calls: bcPending, bcMoney
bcInit  L19152-19155  function  calls: bcLoad, bcSummary
bcToggle  L19157-19164  function  calls: bcRender, bcLoad, bcSummary
bcRender  L19166-19223  function  calls: safeArray, esc, bcMoney, bcPickedHours
bcPickedHours  L19225-19228  function  calls: safeArray
bcPick  L19229-19233  function  calls: bcPickedHours
bcSave  L19235-19258  function  calls: api, esc, bcRender, safeArray, toast, bcMoney, bcApplyPreview, bcSummary, bcLoad
bcVoid  L19260-19263  function  calls: bcRender
bcVoidNo  L19264-19264  function  calls: bcRender
bcResolve  L19265-19275  function  calls: bcRender, api, esc, toast, bcLoad, bcSummary
bcVoidYes  L19276-19285  function  calls: api, esc, bcRender, toast, safeArray, bcLoad, bcSummary
bcApplyPreview  L19287-19294  function  calls: bcRender, api, esc
bcCancelConfirm  L19295-19295  function  calls: bcRender
bcApplyConfirm  L19296-19305  function  calls: bcRender, api, esc, toast, bcMoney, bcLoad, bcSummary
openEditReceiptsPanel  L19307-19317  function  calls: toast, renderEditReceiptsPanel
renderEditReceiptsPanel  L19319-19348  function  calls: esc, internalReceiptUrl
editReceiptField  L19350-19354  function
addEditReceiptRow  L19356-19360  function  calls: renderEditReceiptsPanel
removeEditReceiptRow  L19362-19367  function  calls: renderEditReceiptsPanel
cancelEditReceipts  L19369-19373  function
saveEditedReceipts  L19375-19393  function  calls: api, toast, loadAll, openWODetail, esc
enOnly  L19405-19408  function  tests: estimate-translation, payables-old-unpaid-and-vendor-desc
irVendorInvoiceDescHtml  L19412-19417  function  calls: renderVendorText  tests: payables-old-unpaid-and-vendor-desc
renderVendorText  L19419-19423  function  calls: esc  tests: estimate-translation, payables-old-unpaid-and-vendor-desc
renderNoteLines  L19426-19444  function  calls: esc
clientGenPIN  L19449-19455  function
updateVendorPinPreview  L19456-19466  function
regenerateAndShowPIN  L19470-19482  function  calls: api, toast, loadAll
bulkSendPins  L19485-19503  function  calls: toast, api, loadAll
runOpsReview  L19508-19521  function  calls: api, esc, pct  tests: devlog-tools
runAiCacheTest  L19523-19534  function  calls: esc, api, fail  tests: devlog-tools
logTestTelemetry  L19538-19546  function  calls: api, esc, toast  tests: devlog-tools
checkStaleTenants  L19550-19591  function  calls: api, esc, safeArray, toast, loadAll  tests: devlog-tools
findRepairableInvoices  L19603-19660  function  calls: api, esc, safeArray  tests: devlog-tools
repairScopeInvoice  L19663-19686  function  calls: api, esc, toast, safeArray  tests: invoice-work-done
repairInvoice  L19688-19739  function  calls: api, esc, safeArray, toast
shareAttachments  L19744-19762  function  calls: api, esc, toast  tests: devlog-tools
migrateTrades  L19764-19788  function  calls: api, esc, safeArray, toast, loadAll  tests: devlog-tools
ownerToUser  L19796-19829  function  calls: api, esc, toast, loadAll, safeArray
checkDuplicateContacts  L19831-19869  function  calls: api, fail, safeArray, esc, plural  tests: devlog-tools
checkDuplicateOwners  L19871-19920  function  calls: api, esc, safeArray  tests: devlog-tools
mergeOwner  L19922-19951  function  calls: api, esc, toast, loadAll, safeArray
dupSweepRowHtml  L19956-19971  function  calls: safeArray, esc  tests: property-duplicate-sweep
dupSweepPlanHtml  L19972-19981  function  calls: safeArray, esc
checkDuplicateProperties  L19982-20014  function  calls: esc, api, fail, safeArray, dupSweepRowHtml, dupSweepPlanHtml  tests: devlog-tools, property-duplicate-sweep
dupSweepOpenMerge  L20016-20026  function  calls: openPropertyDetail, pdPickerFill, pdMergePreview, pdMsg, esc  tests: property-duplicate-sweep
dupSweepNotDuplicate  L20027-20033  function  calls: api, toast, checkDuplicateProperties, logError  tests: property-duplicate-sweep
runAdminTool  L20035-20054  function  calls: api, toast, loadAll  tests: devlog-tools, property-duplicate-sweep
_uploadOneFile  L20069-20133  function  calls: esc, api, fail  tests: bg-upload-queue, vendor-additional-work-ui
portalUploadFiles  L20136-20159  function  calls: _uploadOneFile  tests: bg-upload-queue, vendor-additional-work-ui
deleteAttachment  L20162-20187  function  calls: api, toast
loadPortalAttachments  L20202-20289  function  calls: api, rcOpenLightbox, internalFileUrl, deleteAttachment  tests: bg-upload-queue, vendor-home
rcOpenLightbox  L20295-20301  function  calls: rcRenderLightbox
rcCloseLightbox  L20302-20307  function
rcLightboxNav  L20308-20312  function  calls: rcRenderLightbox
rcRenderLightbox  L20313-20336  function  calls: esc, internalFileUrl
document.addEventListener('touchstart')  L20338-20342  callback
document.addEventListener('touchend')  L20343-20349  callback  calls: rcLightboxNav
document.addEventListener('keydown')  L20350-20356  callback  calls: rcLightboxNav, rcCloseLightbox
buildPhotoSection  L20359-20404  function  calls: esc
woCk  L20413-20419  function  calls: openWODetail
initWOClicks  L20422-20433  function  calls: openWODetail
initStatClicks  L20436-20463  function  calls: showPage, renderWOPage
goToPropertyWOs  L20466-20489  function  calls: showPage, safeArray, onPropertyFilterChange, renderWOPage
setWOFilter  L20492-20498  function  calls: renderWOPage
openStartTurnoverModal  L20506-20513  function  calls: openModal
submitStartTurnover  L20515-20531  function  calls: api, toast, closeModal, loadAll, esc
openScheduleMoveOutModal  L20536-20546  function  calls: openModal
submitScheduleMoveOut  L20548-20569  function  calls: api, toast, esc, closeModal, loadAll
noteEdit  L20692-20692  function
dSkip  L20699-20703  function
dNote  L20704-20709  function  calls: dSkip
dSave  L20710-20716  function
dApply  L20720-20727  function
dOffer  L20728-20755  function  calls: btn, dApply
dirty  L20758-20765  function  tests: deploy-reload-no-stampede, door-watchdog, fi-billed-collapse, fi-match-originals (+5)
reloadFresh  L20766-20775  function  tests: deploy-reload-no-stampede
autoReload  L20782-20790  function  calls: banner, reloadFresh  tests: deploy-reload-no-stampede
banner  L20791-20799  function  calls: reloadFresh  tests: asset-outlook, asset-warranty, delivery-rsvp-ui, deploy-reload-no-stampede (+16)
check  L20800-20817  function  calls: dirty, banner, reloadFresh, autoReload  tests: admin-items-summarize-test, after-photo-skip, agent-permissions, ai-bench (+149)
document.addEventListener('visibilitychange')  L20820-20820  callback  calls: check
attach  L20836-20889  function  tests: attachments-scope, bg-upload-queue, bg-upload-server, crew-checklist (+17)
scan  L20890-20893  function  calls: attach  tests: agent-permissions, ai-house-facts, fi-attach-drive-originals, house-style-lint (+15)
setCount  L20911-20921  function  calls: api  tests: demo-test-send
window.addEventListener('load')  L20922-20922  callback
document.addEventListener('visibilitychange')  L20923-20923  callback  calls: setCount
