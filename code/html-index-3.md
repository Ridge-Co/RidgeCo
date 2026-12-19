# html-index-3 - index.html lines 10437-16851
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

hubBillSubmit  L10437-10555  function  calls: esc, say, hubBillReadReceipts, hubBillCalc, hubBillState, hubBillNeeds, hubBillShowNeeds, safeArray, api, toast, loadVendorBillForInvoice, invRefreshTimeForWO (+2)  tests: time-to-bill
invBuilderHtml  L10562-10629  function  calls: esc
loadInvoiceBuilder  L10632-10637  function  calls: loadVendorBillForInvoice, loadInvoiceTime, loadInvoiceMaterials
openMoveBillModal  L10648-10666  function  calls: toast, esc, openModal, mbmPreview
mbmPreview  L10668-10706  function  calls: api, esc
mbmConfirm  L10708-10747  function  calls: api, esc, toast, closeModal, loadAll, loadInvoiceReview, openWODetail
loadInvoiceMaterials  L10766-10833  function  calls: api, invRenderMaterials, invAutoPrice, calcInvoiceMarkup, invLoadStatus
invToggleMat  L10835-10848  function  calls: toast, invRenderMaterials, invAutoPrice, calcInvoiceMarkup, invLoadStatus
invMatTotal  L10850-10857  function  calls: safeArray  tests: invoice-no-bill, pricing-model
invMatPickedIds  L10860-10866  function  calls: safeArray  tests: invoice-single-path
invRenderMaterials  L10868-10906  function  calls: safeArray, invMatTotal, esc
invRefreshMaterialsForWO  L10910-10914  function  calls: loadInvoiceMaterials
loadInvoiceTime  L10931-10981  function  calls: api, invTimeAmount, invRenderTime, invAutoPrice, calcInvoiceMarkup, invRefreshMemoDefault, invLoadStatus  tests: time-to-bill
invRefreshTimeForWO  L10986-10990  function  calls: loadInvoiceTime  tests: time-to-bill
invToggleTime  L10992-11000  function  calls: invRenderTime, invAutoPrice, calcInvoiceMarkup, invLoadStatus
invTimeAmount  L11005-11015  function
invTimeTotal  L11017-11022  function  calls: safeArray, invTimeAmount  tests: invoice-no-bill, pricing-model, time-to-bill
invRenderTime  L11024-11070  function  calls: safeArray, invTimeTotal, esc, invTimeAmount
invNoBillHtml  L11076-11093  function  calls: safeArray, invTimeAmount, esc  tests: time-to-bill
invPickBill  L11095-11098  function  calls: loadVendorBillForInvoice
loadVendorBillForInvoice  L11100-11214  function  calls: api, esc, hubTimeRenderNextStep, invNoBillHtml, invLoadStatus, loadInvoiceTime, loadInvoiceMaterials, invRefreshMemoDefault, safeArray, invPadFor, invAutoPrice, calcInvoiceMarkup  tests: vendor-invoice-v2-hub
invPricing  L11219-11325  function  calls: invMatTotal, invTimeTotal, safeArray, invPadFor, calcTieredEstimate  tests: invoice-no-bill, invoice-single-path, pricing-model
invComposeMemo  L11344-11366  function  calls: enOnly, safeArray  tests: estimate-translation, invoice-wo1169-detail, payables-old-unpaid-and-vendor-desc
invRefreshMemoDefault  L11371-11389  function  calls: safeArray, invComposeMemo, enOnly  tests: invoice-wo1169-detail, payables-old-unpaid-and-vendor-desc, vendor-invoice-v2-hub
invAutoPrice  L11394-11411  function  calls: invPricing
invUsePrice  L11413-11421  function  calls: calcInvoiceMarkup
invTogglePass5  L11425-11430  function  calls: invPricing, invUsePrice, calcInvoiceMarkup
calcInvoiceMarkup  L11433-11504  function  calls: invPricing, invRenderSuggestions
invRenderSuggestions  L11507-11560  function  calls: card
invQBRows  L11573-11579  function  calls: api
invLoadStatus  L11581-11635  function  calls: invPricing, invRenderStatus, invQBRows  tests: invoice-no-bill
undoQBSend  L11642-11671  function  calls: toast, api, invLoadStatus, loadVendorBillForInvoice
invRenderStatus  L11673-11713  function  calls: esc  tests: invoice-no-bill
invPriceMismatch  L11727-11733  function  tests: invoice-single-path
invPriceMismatchHtml  L11736-11742  function  calls: esc  tests: invoice-single-path
invBuildApprovalPayload  L11744-11804  function  calls: invPricing, invPriceMismatch, invMatPickedIds  tests: invoice-no-bill, invoice-single-path
invBillThisJob  L11809-11895  function  calls: invBuildApprovalPayload, esc, invPriceMismatchHtml, closeModal, previewQBSend, api, woUpdateLanded, irHideCard, invRefreshMaterialsForWO, sendWOToQuickBooks  tests: invoice-no-bill
woUpdateLanded  L11903-11905  function
saveDraftInvoice  L11908-11928  function  calls: api, woUpdateLanded, esc
sendWOToQuickBooks  L11938-11969  function  calls: api, esc, invPriceMismatch, invPriceMismatchHtml, closeModal, previewQBSend
loadHubEstimateView  L11977-11994  function  calls: renderHubEstimateView, refreshHubEstimateView
nteDecisionJS  L11999-12005  function  tests: owner-nte
nteChipHTML  L12006-12024  function  calls: safeArray, calcTieredEstimate, nteDecisionJS, esc  tests: owner-nte
renderHubEstimateView  L12025-12133  function  calls: esc, renderDepositPanel, safeArray, nteChipHTML, calcTieredEstimate, calcInvoiceMarkup  tests: estimate-translation, scope-return-to-wo
retranslateEstimateUI  L12137-12151  function  calls: toast, api, refreshHubEstimateView  tests: estimate-translation, scope-return-to-wo
refreshHubEstimateView  L12153-12175  function  calls: awOnChildChanged, api, renderHubEstimateView, logError, esc, fuJs  tests: client-quota-resilience, estimate-translation, vendor-additional-work-ui
openHubEstimateEditor  L12178-12209  function  calls: esc, updateHubEstTotal, renderEditor
addHubEstItem  L12211-12211  function
removeHubEstItem  L12212-12212  function
updateHubEstTotal  L12213-12217  function
submitHubEstimate  L12219-12236  function  calls: toast, safeArray, api, refreshHubEstimateView
estimateNeedsInfoUI  L12241-12247  function  calls: api, toast, refreshHubEstimateView, loadAll  tests: scope-return-to-wo, vendor-additional-work-ui
estimateDeclineUI  L12248-12256  function  calls: api, toast, refreshHubEstimateView, loadAll  tests: scope-return-to-wo, vendor-additional-work-ui
rtwClose  L12263-12263  function  calls: closeModal
openReturnToWOUI  L12264-12287  function  calls: toast, api, esc, openModal  tests: scope-return-to-wo
rtwConfirm  L12288-12310  function  calls: api, toast, rtwClose, safeArray, loadAll, openWODetail, refreshHubEstimateView
approveEstimateUI  L12313-12327  function  calls: api, toast, refreshHubEstimateView  tests: estimate-skip-vendor-sms, owner-nte, scope-return-to-wo, vendor-additional-work-ui
renderDepositPanel  L12337-12373  function  calls: safeArray, esc
depositLinkUI  L12375-12397  function  calls: toast, safeArray, api, refreshHubEstimateView  tests: milestone-amount-and-deposit-link
depositApproveUI  L12399-12424  function  calls: toast, safeArray, api, refreshHubEstimateView
depositClearUI  L12426-12436  function  calls: api, toast, refreshHubEstimateView
openPushToScopeUI  L12444-12486  function  calls: toast, api, safeArray, refreshHubEstimateView  tests: push-approve-first, scope-return-to-wo, vendor-additional-work-ui
awAdminRow  L12495-12499  function
awAdminState  L12500-12507  function  tests: vendor-additional-work-shape
loadHubAdditionalWork  L12508-12517  function  calls: reloadHubAdditionalWork  tests: vendor-additional-work-ui
reloadHubAdditionalWork  L12518-12527  function  calls: api, renderHubAdditionalWork  tests: vendor-additional-work-shape
awOnChildChanged  L12530-12533  function  calls: reloadHubAdditionalWork  tests: vendor-additional-work-ui
renderHubAdditionalWork  L12534-12544  function  calls: awAdminState, awAdminCard  tests: vendor-additional-work-shape, vendor-additional-work-ui
awAdminCard  L12545-12583  function  calls: awAdminState, esc  tests: vendor-additional-work-shape, vendor-additional-work-ui
awAdminApprove  L12584-12589  function  calls: awAdminRow, approveEstimateUI  tests: vendor-additional-work-ui
awAdminPush  L12590-12590  function  calls: openPushToScopeUI  tests: vendor-additional-work-ui
awAdminNotifyOwner  L12592-12619  function  calls: api, toast, esc, openModal  tests: vendor-additional-work-ui
awNoticeSend  L12620-12631  function  calls: api, toast, closeModal, awOnChildChanged  tests: vendor-additional-work-ui
awExtraBadgeHTML  L12634-12647  function  calls: safeArray  tests: vendor-additional-work-ui
loadHubReceiptTracking  L12650-12660  function  calls: api, renderHubReceipts
renderHubReceipts  L12662-12717  function  calls: esc
submitHubReceipt  L12719-12748  function  calls: api, toast, renderHubReceipts, invRefreshMaterialsForWO, esc
deleteHubReceipt  L12750-12760  function  calls: api, invRefreshMaterialsForWO, toast, renderHubReceipts
loadHubTimeTracking  L12774-12788  function  calls: api, renderHubTimeSection  tests: time-to-bill
renderHubTimeSection  L12790-12865  function  calls: esc, hubNoteUsable, buildHubTimeForm, hubTimeRenderNextStep
hubTimeRenderNextStep  L12874-12878  function  calls: hubTimeNextStep, safeArray
hubTimeNextStep  L12884-12912  function  calls: safeArray, invTimeAmount, esc  tests: time-to-bill
buildHubTimeForm  L12914-12953  function  calls: esc
updateHubTimeBillable  L12955-12959  function
setHubTimeQuick  L12961-12969  function
submitHubTimeEntry  L12971-13028  function  calls: api, toast, renderHubTimeSection, invRefreshTimeForWO, esc
hubNoteUsable  L13031-13035  function
hubUseNotes  L13039-13064  function  calls: api, toast, renderHubTimeSection, invRefreshTimeForWO
deleteTimeEntry  L13066-13076  function  calls: api, toast, renderHubTimeSection, invRefreshTimeForWO
copyEstDoc  L13078-13082  function  calls: toast
generateEstimateDoc  L13084-13112  function  calls: safeArray, api, esc
warrantyBannerFmtDate  L13121-13125  function  tests: asset-warranty
warrantyBannerHtml  L13126-13142  function  calls: esc, warrantyBannerFmtDate  tests: asset-warranty
loadWarrantyBanner  L13143-13158  function  calls: warrantyBannerHtml, api  tests: asset-warranty
loadHubNearbyWOs  L13160-13194  function  calls: api, esc
renderBundlingOpportunities  L13197-13248  function  calls: safeArray, esc
loadSendTrack  L13261-13277  function  calls: api, esc, renderSendTrack
stChip  L13279-13282  function  calls: esc
stRow  L13284-13326  function  calls: esc, qbInvoiceLink
qbInvoiceLink  L13328-13328  function  tests: who-to-pay-qb-link
qbBillLink  L13335-13335  function  tests: pay-run, who-to-pay-qb-link
payFmtDate  L13337-13341  function  tests: who-to-pay-clearing, who-to-pay-qb-link
payClearChip  L13345-13363  function  calls: esc, payFmtDate  tests: who-to-pay-clearing, who-to-pay-qb-link
fixInvoiceEmail  L13370-13381  function  calls: api, toast, loadSendTrack
renderSendTrack  L13383-13420  function  calls: stChip, stRow, stBuildFilters, stApplyFilters
stBuildFilters  L13436-13493  function  calls: esc
stReadFilters  L13495-13502  function  calls: val
stRowMatches  L13504-13519  function
stSortCompare  L13521-13534  function  calls: T
stApplyFilters  L13536-13565  function  calls: stReadFilters, stRowMatches, stSortCompare, stUpdateBulkBar
stClearFilters  L13567-13572  function  calls: stApplyFilters
stCheckedVisible  L13575-13580  function
stToggleBulkMode  L13588-13597  function  calls: stUpdateBulkBar
stSelectAllVisible  L13599-13605  function  calls: stUpdateBulkBar
stUpdateBulkBar  L13607-13622  function  calls: stCheckedVisible
stBulkSend  L13624-13671  function  calls: stCheckedVisible, api, esc, toast, loadSendTrack
sendInvoiceNow  L13675-13691  function  calls: api, toast, loadSendTrack
loadInvoiceReview  L13695-13761  function  calls: safeArray, api, renderIRCard, bcInit, loadInvoiceBuilder, irBuildFilters, irApplyFilters, esc  tests: vendor-invoice-v2-hub
irBillContext  L13769-13789  function  calls: safeArray  tests: ar-invoices-hub-context
irTypeLabel  L13791-13794  function
irBuildFilters  L13796-13848  function  calls: safeArray, esc, irTypeLabel
irSortCompare  L13859-13873  function  calls: get, T
irApplyFilters  L13875-13913  function  calls: safeArray, irBillContext, irTypeLabel, irSortCompare, irUpdateBulkBar
irClearFilters  L13915-13920  function  calls: irApplyFilters
renderReceiptsJsonBreakdown  L13925-13944  function  calls: esc, internalReceiptUrl
irLoadWOReceipts  L13951-13971  function  calls: api, esc
irToggleTruckStockLog  L13977-14001  function  calls: api, esc
hubHelperIds  L14006-14006  function
hubVendorName  L14007-14007  function
hubHelperBillLabel  L14009-14015  function  calls: hubHelperIds, safeArray, hubVendorName
hubHelperBillStatus  L14016-14019  function
loadWOHelpers  L14020-14035  function  calls: api, esc, woHelpersHtml
woHelpersHtml  L14036-14065  function  calls: safeArray, hubVendorName, hubHelperBillStatus, esc
hubHelperAdd  L14066-14082  function  calls: api, loadWOHelpers
hubHelperRemove  L14083-14092  function  calls: api, loadWOHelpers
hubHelperWarnInto  L14094-14100  function  calls: api, esc
renderIRCard  L14102-14361  function  calls: afterSkipBadgeHTML, safeArray, hubHelperBillLabel, esc, hubHelperWarnInto, irVendorInvoiceDescHtml, renderVendorText, bcHostHtml, renderReceiptsJsonBreakdown, invBuilderHtml  tests: vendor-invoice-v2-hub
irSetJobType  L14366-14378  function  calls: irCalc
irCalc  L14380-14495  function  calls: esc, irChip  tests: vendor-standalone-billing-selfserve
irChip  L14497-14499  function  calls: esc
irPickPrice  L14500-14504  function  calls: irCalc
irResetPrice  L14505-14509  function  calls: irCalc
irApprove  L14511-14552  function  calls: toast, api, esc
irSkip  L14556-14559  function
irFlagPendingInfo  L14564-14575  function  calls: toast, api, loadInvoiceReview  tests: pending-info
irClearPendingInfo  L14576-14584  function  calls: api, toast, loadInvoiceReview  tests: pending-info
irHideCard  L14591-14598  function  calls: irUpdateBulkBar
irToggleBulkMode  L14612-14621  function  calls: irUpdateBulkBar
irSelectAllVisible  L14623-14629  function  calls: irUpdateBulkBar
irCheckedVisible  L14632-14637  function
irUpdateBulkBar  L14639-14655  function  calls: irCheckedVisible
irBulkApprove  L14657-14726  function  calls: irCheckedVisible, invBuildApprovalPayload, irHideCard, esc, api, invRefreshMaterialsForWO, toast, irUpdateBulkBar  tests: invoice-single-path
irClearFromQueue  L14732-14758  function  calls: api, esc
irOpenWO  L14763-14772  function  calls: safeArray, toast, openWODetail
qbBillToLine  L14785-14819  function  calls: esc
qbPreviewEntity  L14825-14871  function  calls: esc, safeArray
qbPreviewLink  L14874-14886  function  calls: toast, api, previewQBSend
renderPayablesAlerts  L14917-14941  function  calls: safeArray, esc
payablesDepositSweep  L14944-14956  function  calls: api, renderPayablesAlerts, safeArray, toast, loadPayables  tests: deposit-paid-who-to-pay
payRunMoney  L14961-14961  function  tests: pay-run
loadPayRun  L14962-14975  function  calls: api, renderPayRun, esc  tests: pay-run
renderPayRun  L14976-14993  function  calls: safeArray, esc, payRunMoney, qbBillLink  tests: pay-run
loadPayables  L14994-15034  function  calls: safeArray, api, renderPayablesAlerts, esc, payablesBuildFilters, renderPayablesList  tests: deposit-paid-who-to-pay, who-to-pay-qb-link
payablesContext  L15038-15050  function  calls: safeArray
payablesBuildFilters  L15052-15087  function  calls: safeArray, esc
payablesApplyFilters  L15089-15089  function  calls: renderPayablesList
payablesClearFilters  L15091-15094  function  calls: renderPayablesList
payTextVendor  L15098-15113  function  calls: toast, api
renderPayablesList  L15115-15275  function  calls: safeArray, payablesContext, esc, qbBillLink, payClearChip, loadPayFromAccounts
loadPayFromAccounts  L15279-15294  function  calls: esc, api
payChecked  L15296-15298  function
updatePaySelection  L15299-15313  function  calls: payChecked
previewPayBills  L15315-15354  function  calls: payChecked, toast, api, esc, safeArray, loadPayables
qbRowById  L15366-15368  function  calls: safeArray, qbMapSlices  tests: qb-mapping-multiselect
qbRowDone  L15372-15379  function  tests: qb-mapping-multiselect
qbLinkCandidate  L15382-15386  function  calls: qbClaimedElsewhere  tests: qb-mapping-multiselect
qbCanCreate  L15388-15390  function  tests: qb-mapping-multiselect
qbSelBox  L15392-15398  function  calls: esc
qbSelToggle  L15400-15403  function  calls: qbRenderBulkBar
qbSelAll  L15406-15414  function  calls: qbRenderBulkBar
qbSelClear  L15416-15420  function  calls: qbRenderBulkBar
qbPruneSelection  L15423-15430  function  calls: qbRowById
qbSelectedRows  L15434-15443  function  calls: qbRowById
qbCreateEligible  L15447-15455  function  calls: qbCanCreate, qbRowById  tests: qb-mapping-multiselect
qbRenderBulkBar  L15457-15473  function  calls: qbSelectedRows, qbLinkCandidate
qbPatchLinked  L15477-15498  function  calls: qbRowById, qbMapSlices, safeArray  tests: qb-mapping-multiselect
qbLinkOne  L15500-15508  function  calls: qbLinkCandidate, api, qbPatchLinked
qbBulkRun  L15514-15533  function  calls: qbSelectedRows, qbLinkCandidate, qbCreateEligible, toast, qbRenderConfirm  tests: qb-mapping-multiselect
qbRenderConfirm  L15537-15550  function  calls: esc
qbBulkGo  L15552-15595  function  calls: qbRowById, qbPruneSelection, esc, toast, renderQBMapping, qbRenderBulkBar, qbLinkOne, qbCanCreate, qbCreateOne  tests: qb-mapping-multiselect
loadQBMapping  L15604-15618  function  calls: api, esc, renderQBMapping  tests: qb-mapping-multiselect
qbSubRow  L15623-15695  function  calls: safeArray, esc, qbClaimedElsewhere, qbSelBox
auditUnits  L15704-15751  function  calls: api, esc, safeArray
reparentUnit  L15753-15774  function  calls: api, toast, loadQBMapping
qbCreateSub  L15779-15790  function  calls: qbCreateOne, toast, renderQBMapping  tests: qb-mapping-multiselect
qbCreateOne  L15793-15800  function  calls: api, qbRowById, qbPatchLinked
toggleVendorInHouse  L15804-15812  function  calls: api, toast, renderVendorsPage, safeArray
openFeeCreditModal  L15816-15824  function  calls: openModal, loadFeeCreditLedger  tests: instant-fee-pad-credit-sweep
loadFeeCreditLedger  L15825-15839  function  calls: api, esc, safeArray
submitFeeCredit  L15840-15850  function  calls: toast, api, loadFeeCreditLedger
toggleVendorInstantPay  L15851-15859  function  calls: api, toast, renderVendorsPage, safeArray
toggleVendorCanBillNoWO  L15860-15868  function  calls: api, toast, renderVendorsPage, safeArray
toggleVendorCanCreateOwnWO  L15869-15877  function  calls: api, toast, renderVendorsPage, safeArray
bulkSetVendorPermission  L15880-15895  function  calls: api, safeArray, toast, clearPinChecks, renderVendorsPage
bulkEnableCanBillNoWO  L15896-15896  function  calls: bulkSetVendorPermission
bulkEnableCanCreateOwnWO  L15897-15897  function  calls: bulkSetVendorPermission
toggleVendorActive  L15905-15917  function  calls: api, toast, safeArray, renderVendorsPage
qbToggleInHouse  L15919-15927  function  calls: api, toast, loadQBMapping, safeArray, renderQBMapping
qbClaimedElsewhere  L15933-15942  function  calls: qbMapSlices, safeArray  tests: qb-mapping-multiselect
qbMapRow  L15944-16016  function  calls: safeArray, esc, qbClaimedElsewhere, qbSelBox
filterQBMapping  L16023-16040  function
goToQBMapping  L16046-16054  function  calls: showPage  tests: devlog-tools
qbRowsHtml  L16058-16075  function  calls: qbRowDone  tests: qb-mapping-multiselect
qbGroupToggle  L16079-16083  function
renderQBMapping  L16085-16132  function  calls: qbPruneSelection, safeArray, qbRowsHtml, qbMapRow, qbSubRow, section, filterQBMapping, qbRenderBulkBar  tests: qb-mapping-multiselect
qbMapSlices  L16138-16144  function  tests: qb-mapping-multiselect
qbSetMap  L16155-16196  function  calls: api, toast, loadQBMapping, qbMapSlices, safeArray, renderQBMapping
qbApplyAllSuggestions  L16200-16226  function  calls: safeArray, toast, loadQBMapping, api
loadQBQueue  L16228-16260  function  calls: api, esc, renderQBCard
withdrawApproval  L16265-16284  function  calls: api, esc, toast, loadQBQueue
withdrawEstimate  L16288-16298  function  calls: api, toast, loadAll
renderQBCard  L16300-16363  function  calls: esc
qbMakeSubFromPreview  L16372-16386  function  calls: api, toast, previewQBSend
qbNetPayload  L16399-16404  function
previewQBSend  L16405-16415  function  calls: openModal, qbLoadPreview  tests: invoice-single-path
qbLoadPreview  L16416-16432  function  calls: api, qbNetPayload, esc, renderQBPreview, qbPreviewBlockReason
qbPreviewBlockReason  L16434-16443  function  calls: safeArray
qbNetChoose  L16444-16444  function  calls: qbLoadPreview
qbNetToggle  L16445-16445  function  calls: renderQBPreview, qbPreviewBlockReason
qbFeeToggle  L16446-16446  function  calls: qbLoadPreview
qbMoney  L16447-16447  function
qbDraftBoxHtml  L16453-16456  function  calls: qbDraftInner
qbDraftInner  L16457-16474  function  calls: esc
qbDraftPaint  L16475-16475  function  calls: qbDraftInner
qbDraftStart  L16476-16489  function  calls: qbDraftPaint, api  tests: invoice-draft-summary
qbDraftDiscard  L16490-16490  function  calls: qbDraftPaint
qbDraftUse  L16491-16501  function  calls: qbDraftPaint, api, qbLoadPreview  tests: invoice-draft-summary
renderQBNettingPanel  L16504-16543  function  calls: esc, qbMoney, safeArray
renderQBFeePanel  L16546-16559  function  calls: esc, qbMoney, safeArray
renderQBBillBlock  L16563-16580  function  calls: esc, safeArray, qbMoney
renderQBPreview  L16582-16636  function  calls: esc, safeArray, renderQBBillBlock, renderQBFeePanel, renderQBNettingPanel, qbPreviewEntity, qbBillToLine, qbDraftBoxHtml
confirmQBSend  L16641-16702  function  calls: qbNetPayload, api, safeArray, qbMoney, esc, qbMarkDone, closeModal, qbLoadPreview  tests: pending-info
cancelQBSend  L16716-16734  function  calls: closeModal, api, toast, loadInvoiceReview, loadQBQueue
qbMarkDone  L16736-16739  function
qbBatchSend  L16742-16754  function  calls: toast, qbSendRows
qbToggleBulkMode  L16763-16772  function  calls: qbUpdateBulkBar
qbSelectAllVisible  L16774-16780  function  calls: qbUpdateBulkBar
qbUpdateBulkBar  L16782-16795  function
qbBulkSendSelected  L16797-16807  function  calls: toast, qbSendRows
qbSendRows  L16813-16851  function  calls: toast, esc, qbUpdateBulkBar, api, qbMarkDone
