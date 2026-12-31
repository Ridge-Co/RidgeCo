# html-index-3 - index.html lines 10366-16303
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

hubBillOpen  L10366-10373  function  calls: hubBillToggle  tests: time-to-bill, vendor-invoice-v2-hub
hubBillUseLoggedTime  L10384-10446  function  calls: hubBillOpen, toast, invHoursByOwner, safeArray, invTimeAmount, hubBillState, hubBillType, esc, hubBillCalc  tests: time-to-bill, vendor-work-needs-bill
hubBillVendorChanged  L10450-10470  function  calls: hubBillCalc
hubBillType  L10472-10482  function  calls: hubBillState, hubBillCalc  tests: time-to-bill
hubBillAddReceipt  L10484-10488  function  calls: hubBillReadReceipts, hubBillState, hubBillRenderReceipts
hubBillRemoveReceipt  L10490-10496  function  calls: hubBillState, hubBillReadReceipts, hubBillRenderReceipts
hubBillReadReceipts  L10499-10507  function  calls: hubBillState
hubBillSetPay  L10509-10513  function  calls: hubBillReadReceipts, hubBillState, hubBillRenderReceipts
hubBillRenderReceipts  L10515-10531  function  calls: hubBillState, esc, hubBillCalc
hubBillCalc  L10535-10570  function  calls: hubBillState, esc
refreshWOStatusBadge  L10578-10585  function  calls: api, toast
woAfterSkipped  L10590-10590  function  tests: after-photo-skip
afterSkipBadgeHTML  L10592-10600  function  calls: woAfterSkipped, esc  tests: after-photo-skip
hubSetAfterSkip  L10602-10611  function  calls: api, safeArray, toast
hubAfterSkipToggle  L10613-10615  function  calls: hubSetAfterSkip, openWODetail
hubBillSkipAfter  L10617-10619  function  calls: hubSetAfterSkip, hubBillSubmit  tests: after-photo-skip
hubBillNeeds  L10627-10642  function  calls: safeArray, woAfterSkipped, api, count  tests: vendor-job-order
hubBillShowNeeds  L10644-10660  function  calls: esc
hubDraftSide  L10665-10668  function  calls: safeArray
hubDraftMarks  L10669-10671  function
hubDraftWo  L10672-10672  function  calls: safeArray
hubDraftFor  L10673-10673  function  calls: hubDraftMarks, hubDraftWo, hubDraftSide
hubDraftVendorName  L10674-10674  function  calls: safeArray
hubDraftNoticeHtml  L10675-10683  function  calls: hubDraftMarks, esc, hubDraftVendorName
hubDraftMark  L10685-10690  function  calls: hubDraftWo, hubDraftSide, hubDraftMarks, hubDraftNoticeHtml
hubDraftCollect  L10691-10698  function  calls: hubBillReadReceipts, hubBillState, val, safeArray
hubDraftFill  L10699-10708  function  calls: hubBillState, set, safeArray, hubBillRenderReceipts, hubBillType
hubDraftSay  L10709-10709  function
hubDraftSave  L10711-10726  function  calls: hubDraftSay, hubDraftCollect, hubDraftMark, esc
hubDraftOpen  L10727-10735  function  calls: toast, hubBillState, hubDraftAutoLoad, hubBillOpen
hubDraftAutoLoad  L10737-10761  function  calls: hubDraftWo, hubDraftFor, hubBillState, hubDraftCollect, hubDraftSay, hubDraftMark, hubDraftFill, esc, api
hubDraftDiscard  L10762-10767  function  calls: hubDraftMark, toast
hubBillMarkComplete  L10769-10776  function  calls: statusWithPopup, toast, loadAll, hubBillSubmit
hubBillSubmit  L10778-10897  function  calls: esc, say, hubBillReadReceipts, hubBillCalc, hubDraftSave, hubBillState, hubBillNeeds, hubBillShowNeeds, safeArray, api, toast, hubDraftMark (+4)  tests: time-to-bill
invBuilderHtml  L10904-10971  function  calls: esc
loadInvoiceBuilder  L10974-10979  function  calls: loadVendorBillForInvoice, loadInvoiceTime, loadInvoiceMaterials
openMoveBillModal  L10990-11008  function  calls: toast, esc, openModal, mbmPreview
mbmPreview  L11010-11048  function  calls: api, esc
mbmConfirm  L11050-11089  function  calls: api, esc, toast, closeModal, loadAll, loadInvoiceReview, openWODetail
loadInvoiceMaterials  L11108-11175  function  calls: api, invRenderMaterials, invAutoPrice, calcInvoiceMarkup, invLoadStatus
invToggleMat  L11177-11190  function  calls: toast, invRenderMaterials, invAutoPrice, calcInvoiceMarkup, invLoadStatus
invMatTotal  L11192-11199  function  calls: safeArray  tests: invoice-no-bill, pricing-model
invMatPickedIds  L11202-11208  function  calls: safeArray  tests: invoice-single-path
invRenderMaterials  L11210-11248  function  calls: safeArray, invMatTotal, esc
invRefreshMaterialsForWO  L11252-11256  function  calls: loadInvoiceMaterials
loadInvoiceTime  L11273-11323  function  calls: api, invTimeAmount, invRenderTime, invAutoPrice, calcInvoiceMarkup, invRefreshMemoDefault, invLoadStatus  tests: time-to-bill
invRefreshTimeForWO  L11328-11332  function  calls: loadInvoiceTime  tests: time-to-bill
invVendorHoursLocked  L11336-11340  function  calls: safeArray  tests: vendor-work-needs-bill
invHoursByOwner  L11342-11350  function  calls: safeArray, invVendorHoursLocked, invTimeAmount  tests: vendor-work-needs-bill
invHoursBillBtn  L11351-11355  function  calls: esc  tests: time-to-bill, vendor-work-needs-bill
invToggleTime  L11357-11367  function  calls: safeArray, invVendorHoursLocked, toast, invRenderTime, invAutoPrice, calcInvoiceMarkup, invLoadStatus  tests: vendor-work-needs-bill
invTimeAmount  L11372-11382  function  tests: vendor-work-needs-bill
invTimeTotal  L11384-11389  function  calls: safeArray, invVendorHoursLocked, invTimeAmount  tests: invoice-no-bill, pricing-model, time-to-bill, vendor-work-needs-bill
invRenderTime  L11391-11442  function  calls: safeArray, invTimeTotal, esc, invTimeAmount, invVendorHoursLocked, invHoursByOwner, invHoursBillBtn  tests: vendor-work-needs-bill
invNoBillHtml  L11448-11460  function  calls: invHoursByOwner, esc, invHoursBillBtn  tests: time-to-bill, vendor-work-needs-bill
invPickBill  L11462-11465  function  calls: loadVendorBillForInvoice
invEnsureEnglish  L11472-11479  function  calls: api, loadVendorBillForInvoice, loadInvoiceTime, toast  tests: vendor-invoice-english
loadVendorBillForInvoice  L11481-11596  function  calls: api, esc, invEnsureEnglish, hubTimeRenderNextStep, invNoBillHtml, invLoadStatus, loadInvoiceTime, loadInvoiceMaterials, invRefreshMemoDefault, safeArray, invPadFor, invAutoPrice (+1)  tests: vendor-invoice-english, vendor-invoice-v2-hub
invPricing  L11601-11707  function  calls: invMatTotal, invTimeTotal, safeArray, invPadFor, calcTieredEstimate  tests: invoice-no-bill, invoice-single-path, pricing-model
invComposeMemo  L11726-11755  function  calls: enOnly, safeArray  tests: estimate-translation, invoice-wo1169-detail, payables-old-unpaid-and-vendor-desc, vendor-invoice-english
invRefreshMemoDefault  L11760-11778  function  calls: safeArray, invComposeMemo, enOnly  tests: invoice-wo1169-detail, payables-old-unpaid-and-vendor-desc, vendor-invoice-v2-hub
invAutoPrice  L11783-11800  function  calls: invPricing  tests: vendor-work-needs-bill
invUsePrice  L11802-11810  function  calls: calcInvoiceMarkup
invTogglePass5  L11814-11819  function  calls: invPricing, invUsePrice, calcInvoiceMarkup
calcInvoiceMarkup  L11822-11893  function  calls: invPricing, invRenderSuggestions  tests: vendor-work-needs-bill
invRenderSuggestions  L11896-11949  function  calls: card
invQBRows  L11962-11968  function  calls: api
invLoadStatus  L11970-12024  function  calls: invPricing, invRenderStatus, invQBRows  tests: invoice-no-bill, vendor-work-needs-bill
undoQBSend  L12031-12060  function  calls: toast, api, invLoadStatus, loadVendorBillForInvoice
invRenderStatus  L12062-12102  function  calls: esc  tests: invoice-no-bill
invPriceMismatch  L12116-12122  function  tests: invoice-single-path
invPriceMismatchHtml  L12125-12131  function  calls: esc  tests: invoice-single-path
invBuildApprovalPayload  L12133-12193  function  calls: invPricing, invPriceMismatch, invMatPickedIds  tests: invoice-no-bill, invoice-single-path
invVendorUnbilledHtml  L12199-12213  function  calls: invHoursByOwner, esc, safeArray, invHoursBillBtn
invBillNoVendor  L12214-12218  function  calls: toast, invBillThisJob
invBillThisJob  L12220-12308  function  calls: invBuildApprovalPayload, esc, invPriceMismatchHtml, closeModal, previewQBSend, api, invVendorUnbilledHtml, woUpdateLanded, irHideCard, invRefreshMaterialsForWO, sendWOToQuickBooks  tests: invoice-no-bill
woUpdateLanded  L12316-12318  function
saveDraftInvoice  L12321-12341  function  calls: api, woUpdateLanded, esc
sendWOToQuickBooks  L12351-12382  function  calls: api, esc, invPriceMismatch, invPriceMismatchHtml, closeModal, previewQBSend
loadHubEstimateView  L12390-12407  function  calls: renderHubEstimateView, refreshHubEstimateView
nteDecisionJS  L12412-12418  function  tests: owner-nte
nteChipHTML  L12419-12437  function  calls: safeArray, calcTieredEstimate, nteDecisionJS, esc  tests: owner-nte
renderHubEstimateView  L12438-12546  function  calls: esc, renderDepositPanel, safeArray, nteChipHTML, calcTieredEstimate, calcInvoiceMarkup  tests: estimate-translation, scope-return-to-wo
retranslateEstimateUI  L12550-12564  function  calls: toast, api, refreshHubEstimateView  tests: estimate-translation, scope-return-to-wo
refreshHubEstimateView  L12566-12588  function  calls: awOnChildChanged, api, renderHubEstimateView, logError, esc, fuJs  tests: client-quota-resilience, estimate-translation, vendor-additional-work-ui
openHubEstimateEditor  L12591-12622  function  calls: esc, updateHubEstTotal, renderEditor
addHubEstItem  L12624-12624  function
removeHubEstItem  L12625-12625  function
updateHubEstTotal  L12626-12630  function
submitHubEstimate  L12632-12649  function  calls: toast, safeArray, api, refreshHubEstimateView
estimateNeedsInfoUI  L12654-12660  function  calls: api, toast, refreshHubEstimateView, loadAll  tests: scope-return-to-wo, vendor-additional-work-ui
estimateDeclineUI  L12661-12669  function  calls: api, toast, refreshHubEstimateView, loadAll  tests: scope-return-to-wo, vendor-additional-work-ui
rtwClose  L12676-12676  function  calls: closeModal
openReturnToWOUI  L12677-12700  function  calls: toast, api, esc, openModal  tests: scope-return-to-wo
rtwConfirm  L12701-12723  function  calls: api, toast, rtwClose, safeArray, loadAll, openWODetail, refreshHubEstimateView
approveEstimateUI  L12726-12740  function  calls: api, toast, refreshHubEstimateView  tests: estimate-skip-vendor-sms, owner-nte, scope-return-to-wo, vendor-additional-work-ui
renderDepositPanel  L12750-12786  function  calls: safeArray, esc
depositLinkUI  L12788-12810  function  calls: toast, safeArray, api, refreshHubEstimateView  tests: milestone-amount-and-deposit-link
depositApproveUI  L12812-12837  function  calls: toast, safeArray, api, refreshHubEstimateView
depositClearUI  L12839-12849  function  calls: api, toast, refreshHubEstimateView
openPushToScopeUI  L12857-12899  function  calls: toast, api, safeArray, refreshHubEstimateView  tests: push-approve-first, scope-return-to-wo, vendor-additional-work-ui
awAdminRow  L12908-12912  function
awAdminState  L12913-12920  function  tests: vendor-additional-work-shape
loadHubAdditionalWork  L12921-12930  function  calls: reloadHubAdditionalWork  tests: vendor-additional-work-ui
reloadHubAdditionalWork  L12931-12940  function  calls: api, renderHubAdditionalWork  tests: vendor-additional-work-shape
awOnChildChanged  L12943-12946  function  calls: reloadHubAdditionalWork  tests: vendor-additional-work-ui
renderHubAdditionalWork  L12947-12957  function  calls: awAdminState, awAdminCard  tests: vendor-additional-work-shape, vendor-additional-work-ui
awAdminCard  L12958-12996  function  calls: awAdminState, esc  tests: vendor-additional-work-shape, vendor-additional-work-ui
awAdminApprove  L12997-13002  function  calls: awAdminRow, approveEstimateUI  tests: vendor-additional-work-ui
awAdminPush  L13003-13003  function  calls: openPushToScopeUI  tests: vendor-additional-work-ui
awAdminNotifyOwner  L13005-13032  function  calls: api, toast, esc, openModal  tests: vendor-additional-work-ui
awNoticeSend  L13033-13044  function  calls: api, toast, closeModal, awOnChildChanged  tests: vendor-additional-work-ui
awExtraBadgeHTML  L13047-13060  function  calls: safeArray  tests: vendor-additional-work-ui
loadHubReceiptTracking  L13063-13073  function  calls: api, renderHubReceipts
renderHubReceipts  L13075-13130  function  calls: esc
submitHubReceipt  L13132-13161  function  calls: api, toast, renderHubReceipts, invRefreshMaterialsForWO, esc
deleteHubReceipt  L13163-13173  function  calls: api, invRefreshMaterialsForWO, toast, renderHubReceipts
loadHubTimeTracking  L13187-13201  function  calls: api, renderHubTimeSection  tests: time-to-bill
renderHubTimeSection  L13203-13278  function  calls: esc, renderVendorText, hubNoteUsable, buildHubTimeForm, hubTimeRenderNextStep
hubTimeRenderNextStep  L13287-13291  function  calls: hubTimeNextStep, safeArray
hubTimeNextStep  L13297-13328  function  calls: safeArray, invTimeAmount, invHoursByOwner, invHoursBillBtn  tests: time-to-bill, vendor-work-needs-bill
buildHubTimeForm  L13330-13369  function  calls: esc
updateHubTimeBillable  L13371-13375  function
setHubTimeQuick  L13377-13385  function
submitHubTimeEntry  L13387-13444  function  calls: api, toast, renderHubTimeSection, invRefreshTimeForWO, esc
hubNoteUsable  L13447-13451  function
hubUseNotes  L13455-13480  function  calls: api, toast, renderHubTimeSection, invRefreshTimeForWO
deleteTimeEntry  L13482-13492  function  calls: api, toast, renderHubTimeSection, invRefreshTimeForWO
copyEstDoc  L13494-13498  function  calls: toast
generateEstimateDoc  L13500-13528  function  calls: safeArray, api, esc
warrantyBannerFmtDate  L13537-13541  function  tests: asset-warranty
warrantyBannerHtml  L13542-13558  function  calls: esc, warrantyBannerFmtDate  tests: asset-warranty
plateSlotMount  L13560-13567  function  calls: plateSlotLoad  tests: plate-reader
loadWarrantyBanner  L13568-13584  function  calls: plateSlotMount, warrantyBannerHtml, api  tests: asset-warranty, plate-reader
loadHubNearbyWOs  L13586-13620  function  calls: api, esc
renderBundlingOpportunities  L13623-13674  function  calls: safeArray, esc
loadSendTrack  L13687-13703  function  calls: api, esc, renderSendTrack
stChip  L13705-13708  function  calls: esc
stRow  L13710-13752  function  calls: esc, qbInvoiceLink
qbInvoiceLink  L13754-13754  function  tests: who-to-pay-qb-link
qbBillLink  L13761-13761  function  tests: pay-run, who-to-pay-qb-link
payFmtDate  L13763-13767  function  tests: who-to-pay-clearing, who-to-pay-qb-link
payClearChip  L13771-13789  function  calls: esc, payFmtDate  tests: who-to-pay-clearing, who-to-pay-qb-link
fixInvoiceEmail  L13796-13807  function  calls: api, toast, loadSendTrack
renderSendTrack  L13809-13846  function  calls: stChip, stRow, stBuildFilters, stApplyFilters
stBuildFilters  L13862-13919  function  calls: esc
stReadFilters  L13921-13928  function  calls: val
stRowMatches  L13930-13945  function
stSortCompare  L13947-13960  function  calls: T
stApplyFilters  L13962-13991  function  calls: stReadFilters, stRowMatches, stSortCompare, stUpdateBulkBar
stClearFilters  L13993-13998  function  calls: stApplyFilters
stCheckedVisible  L14001-14006  function
stToggleBulkMode  L14014-14023  function  calls: stUpdateBulkBar
stSelectAllVisible  L14025-14031  function  calls: stUpdateBulkBar
stUpdateBulkBar  L14033-14048  function  calls: stCheckedVisible
stBulkSend  L14050-14097  function  calls: stCheckedVisible, api, esc, toast, loadSendTrack
sendInvoiceNow  L14101-14117  function  calls: api, toast, loadSendTrack
loadInvoiceReview  L14121-14191  function  calls: safeArray, api, loadProposalBilling, irFindHandled, renderIRCard, bcInit, loadInvoiceBuilder, irBuildFilters, irApplyFilters, esc  tests: vendor-invoice-v2-hub
irBillContext  L14199-14219  function  calls: safeArray  tests: ar-invoices-hub-context
irTypeLabel  L14221-14224  function
irBuildFilters  L14226-14278  function  calls: safeArray, esc, irTypeLabel
irSortCompare  L14289-14303  function  calls: get, T
irHandledState  L14308-14317  function  tests: vendor-work-needs-bill
irFindHandled  L14318-14346  function  calls: invQBRows, irBillContext, irHandledState, esc
irApplyFilters  L14348-14387  function  calls: irFindHandled, safeArray, irBillContext, irTypeLabel, irSortCompare, irUpdateBulkBar
irClearFilters  L14389-14394  function  calls: irApplyFilters
renderReceiptsJsonBreakdown  L14399-14418  function  calls: esc, internalReceiptUrl
irLoadWOReceipts  L14425-14445  function  calls: api, esc
irToggleTruckStockLog  L14451-14475  function  calls: api, esc
hubHelperIds  L14480-14480  function
hubVendorName  L14481-14481  function
hubHelperBillLabel  L14483-14489  function  calls: hubHelperIds, safeArray, hubVendorName
hubHelperBillStatus  L14490-14493  function
loadWOHelpers  L14494-14509  function  calls: api, esc, woHelpersHtml
woHelpersHtml  L14510-14539  function  calls: safeArray, hubVendorName, hubHelperBillStatus, esc
hubHelperAdd  L14540-14556  function  calls: api, loadWOHelpers
hubHelperRemove  L14557-14566  function  calls: api, loadWOHelpers
hubHelperWarnInto  L14568-14574  function  calls: api, esc
renderIRCard  L14576-14845  function  calls: afterSkipBadgeHTML, safeArray, hubHelperBillLabel, esc, hubHelperWarnInto, irVendorInvoiceDescHtml, propBillRows, irProposalHtml, renderVendorText, bcHostHtml, renderReceiptsJsonBreakdown, invBuilderHtml  tests: vendor-invoice-v2-hub
irSetJobType  L14850-14862  function  calls: irCalc
irCalc  L14864-14979  function  calls: esc, irChip  tests: vendor-standalone-billing-selfserve
irChip  L14981-14983  function  calls: esc
irPickPrice  L14984-14988  function  calls: irCalc
irResetPrice  L14989-14993  function  calls: irCalc
irApprove  L14995-15036  function  calls: toast, api, esc
irSkip  L15040-15043  function
irFlagPendingInfo  L15048-15059  function  calls: toast, api, loadInvoiceReview  tests: pending-info
irClearPendingInfo  L15060-15068  function  calls: api, toast, loadInvoiceReview  tests: pending-info
irHideCard  L15075-15082  function  calls: irUpdateBulkBar
irToggleBulkMode  L15096-15105  function  calls: irUpdateBulkBar
irSelectAllVisible  L15107-15113  function  calls: irUpdateBulkBar
irCheckedVisible  L15116-15121  function
irUpdateBulkBar  L15123-15139  function  calls: irCheckedVisible
irBulkApprove  L15141-15210  function  calls: irCheckedVisible, invBuildApprovalPayload, irHideCard, esc, api, invRefreshMaterialsForWO, toast, irUpdateBulkBar  tests: invoice-single-path
irProposalHtml  L15213-15240  function  calls: safeArray, esc, propMoney, propBillText, propBillUrl, propBillAction
irClearFromQueue  L15246-15272  function  calls: api, esc
irOpenWO  L15277-15286  function  calls: safeArray, toast, openWODetail
qbBillToLine  L15299-15333  function  calls: esc
qbPreviewEntity  L15339-15385  function  calls: esc, safeArray
qbPreviewLink  L15388-15400  function  calls: toast, api, previewQBSend
renderPayablesAlerts  L15431-15455  function  calls: safeArray, esc
payablesDepositSweep  L15458-15470  function  calls: api, renderPayablesAlerts, safeArray, toast, loadPayables  tests: deposit-paid-who-to-pay
payRunMoney  L15475-15475  function  tests: pay-run
loadPayRun  L15476-15489  function  calls: api, renderPayRun, esc  tests: pay-run
renderPayRun  L15490-15507  function  calls: safeArray, esc, payRunMoney, qbBillLink  tests: pay-run
loadPayables  L15508-15548  function  calls: safeArray, api, renderPayablesAlerts, esc, payablesBuildFilters, renderPayablesList  tests: deposit-paid-who-to-pay, who-to-pay-qb-link
payablesContext  L15552-15564  function  calls: safeArray
payablesBuildFilters  L15566-15601  function  calls: safeArray, esc
payablesApplyFilters  L15603-15603  function  calls: renderPayablesList
payablesClearFilters  L15605-15608  function  calls: renderPayablesList
payTextVendor  L15612-15627  function  calls: toast, api
payablesSearchMatch  L15631-15641  function  calls: norm  tests: who-to-pay-search
renderPayablesList  L15643-15804  function  calls: safeArray, payablesContext, payablesSearchMatch, esc, qbBillLink, payClearChip, loadPayFromAccounts
loadPayFromAccounts  L15808-15823  function  calls: esc, api
payChecked  L15825-15827  function
updatePaySelection  L15828-15842  function  calls: payChecked
previewPayBills  L15844-15883  function  calls: payChecked, toast, api, esc, safeArray, loadPayables
qbRowById  L15895-15897  function  calls: safeArray, qbMapSlices  tests: qb-mapping-multiselect
qbRowDone  L15901-15908  function  tests: qb-mapping-multiselect
qbLinkCandidate  L15911-15915  function  calls: qbClaimedElsewhere  tests: qb-mapping-multiselect
qbCanCreate  L15917-15919  function  tests: qb-mapping-multiselect
qbSelBox  L15921-15927  function  calls: esc
qbSelToggle  L15929-15932  function  calls: qbRenderBulkBar
qbSelAll  L15935-15943  function  calls: qbRenderBulkBar
qbSelClear  L15945-15949  function  calls: qbRenderBulkBar
qbPruneSelection  L15952-15959  function  calls: qbRowById
qbSelectedRows  L15963-15972  function  calls: qbRowById
qbCreateEligible  L15976-15984  function  calls: qbCanCreate, qbRowById  tests: qb-mapping-multiselect
qbRenderBulkBar  L15986-16002  function  calls: qbSelectedRows, qbLinkCandidate
qbPatchLinked  L16006-16027  function  calls: qbRowById, qbMapSlices, safeArray  tests: qb-mapping-multiselect
qbLinkOne  L16029-16037  function  calls: qbLinkCandidate, api, qbPatchLinked
qbBulkRun  L16043-16062  function  calls: qbSelectedRows, qbLinkCandidate, qbCreateEligible, toast, qbRenderConfirm  tests: qb-mapping-multiselect
qbRenderConfirm  L16066-16079  function  calls: esc
qbBulkGo  L16081-16124  function  calls: qbRowById, qbPruneSelection, esc, toast, renderQBMapping, qbRenderBulkBar, qbLinkOne, qbCanCreate, qbCreateOne, next  tests: qb-mapping-multiselect
loadQBMapping  L16133-16147  function  calls: api, esc, renderQBMapping  tests: qb-mapping-multiselect
qbSubRow  L16152-16224  function  calls: safeArray, esc, qbClaimedElsewhere, qbSelBox
auditUnits  L16233-16280  function  calls: api, esc, safeArray
reparentUnit  L16282-16303  function  calls: api, toast, loadQBMapping
