# html-index-3 - index.html lines 10460-16704
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

hubSetAfterSkip  L10460-10469  function  calls: api, safeArray, toast
hubAfterSkipToggle  L10471-10473  function  calls: hubSetAfterSkip, openWODetail
hubBillSkipAfter  L10475-10477  function  calls: hubSetAfterSkip, hubBillSubmit  tests: after-photo-skip
hubBillNeeds  L10485-10500  function  calls: safeArray, woAfterSkipped, api  tests: vendor-job-order
hubBillShowNeeds  L10502-10518  function  calls: esc
hubBillMarkComplete  L10520-10527  function  calls: api, toast, loadAll, hubBillSubmit
hubBillSubmit  L10529-10647  function  calls: esc, say, hubBillReadReceipts, hubBillCalc, hubBillState, hubBillNeeds, hubBillShowNeeds, safeArray, api, toast, loadVendorBillForInvoice, invRefreshTimeForWO (+2)  tests: time-to-bill
invBuilderHtml  L10654-10721  function  calls: esc
loadInvoiceBuilder  L10724-10729  function  calls: loadVendorBillForInvoice, loadInvoiceTime, loadInvoiceMaterials
openMoveBillModal  L10740-10758  function  calls: toast, esc, openModal, mbmPreview
mbmPreview  L10760-10798  function  calls: api, esc
mbmConfirm  L10800-10839  function  calls: api, esc, toast, closeModal, loadAll, loadInvoiceReview, openWODetail
loadInvoiceMaterials  L10858-10925  function  calls: api, invRenderMaterials, invAutoPrice, calcInvoiceMarkup, invLoadStatus
invToggleMat  L10927-10940  function  calls: toast, invRenderMaterials, invAutoPrice, calcInvoiceMarkup, invLoadStatus
invMatTotal  L10942-10949  function  calls: safeArray  tests: invoice-no-bill, pricing-model
invMatPickedIds  L10952-10958  function  calls: safeArray  tests: invoice-single-path
invRenderMaterials  L10960-10998  function  calls: safeArray, invMatTotal, esc
invRefreshMaterialsForWO  L11002-11006  function  calls: loadInvoiceMaterials
loadInvoiceTime  L11023-11073  function  calls: api, invTimeAmount, invRenderTime, invAutoPrice, calcInvoiceMarkup, invRefreshMemoDefault, invLoadStatus  tests: time-to-bill
invRefreshTimeForWO  L11078-11082  function  calls: loadInvoiceTime  tests: time-to-bill
invToggleTime  L11084-11092  function  calls: invRenderTime, invAutoPrice, calcInvoiceMarkup, invLoadStatus
invTimeAmount  L11097-11107  function
invTimeTotal  L11109-11114  function  calls: safeArray, invTimeAmount  tests: invoice-no-bill, pricing-model, time-to-bill
invRenderTime  L11116-11162  function  calls: safeArray, invTimeTotal, esc, invTimeAmount
invNoBillHtml  L11168-11185  function  calls: safeArray, invTimeAmount, esc  tests: time-to-bill
invPickBill  L11187-11190  function  calls: loadVendorBillForInvoice
invEnsureEnglish  L11197-11204  function  calls: api, loadVendorBillForInvoice, loadInvoiceTime, toast  tests: vendor-invoice-english
loadVendorBillForInvoice  L11206-11321  function  calls: api, esc, invEnsureEnglish, hubTimeRenderNextStep, invNoBillHtml, invLoadStatus, loadInvoiceTime, loadInvoiceMaterials, invRefreshMemoDefault, safeArray, invPadFor, invAutoPrice (+1)  tests: vendor-invoice-english, vendor-invoice-v2-hub
invPricing  L11326-11432  function  calls: invMatTotal, invTimeTotal, safeArray, invPadFor, calcTieredEstimate  tests: invoice-no-bill, invoice-single-path, pricing-model
invComposeMemo  L11451-11480  function  calls: enOnly, safeArray  tests: estimate-translation, invoice-wo1169-detail, payables-old-unpaid-and-vendor-desc, vendor-invoice-english
invRefreshMemoDefault  L11485-11503  function  calls: safeArray, invComposeMemo, enOnly  tests: invoice-wo1169-detail, payables-old-unpaid-and-vendor-desc, vendor-invoice-v2-hub
invAutoPrice  L11508-11525  function  calls: invPricing
invUsePrice  L11527-11535  function  calls: calcInvoiceMarkup
invTogglePass5  L11539-11544  function  calls: invPricing, invUsePrice, calcInvoiceMarkup
calcInvoiceMarkup  L11547-11618  function  calls: invPricing, invRenderSuggestions
invRenderSuggestions  L11621-11674  function  calls: card
invQBRows  L11687-11693  function  calls: api
invLoadStatus  L11695-11749  function  calls: invPricing, invRenderStatus, invQBRows  tests: invoice-no-bill
undoQBSend  L11756-11785  function  calls: toast, api, invLoadStatus, loadVendorBillForInvoice
invRenderStatus  L11787-11827  function  calls: esc  tests: invoice-no-bill
invPriceMismatch  L11841-11847  function  tests: invoice-single-path
invPriceMismatchHtml  L11850-11856  function  calls: esc  tests: invoice-single-path
invBuildApprovalPayload  L11858-11918  function  calls: invPricing, invPriceMismatch, invMatPickedIds  tests: invoice-no-bill, invoice-single-path
invBillThisJob  L11923-12009  function  calls: invBuildApprovalPayload, esc, invPriceMismatchHtml, closeModal, previewQBSend, api, woUpdateLanded, irHideCard, invRefreshMaterialsForWO, sendWOToQuickBooks  tests: invoice-no-bill
woUpdateLanded  L12017-12019  function
saveDraftInvoice  L12022-12042  function  calls: api, woUpdateLanded, esc
sendWOToQuickBooks  L12052-12083  function  calls: api, esc, invPriceMismatch, invPriceMismatchHtml, closeModal, previewQBSend
loadHubEstimateView  L12091-12108  function  calls: renderHubEstimateView, refreshHubEstimateView
nteDecisionJS  L12113-12119  function  tests: owner-nte
nteChipHTML  L12120-12138  function  calls: safeArray, calcTieredEstimate, nteDecisionJS, esc  tests: owner-nte
renderHubEstimateView  L12139-12247  function  calls: esc, renderDepositPanel, safeArray, nteChipHTML, calcTieredEstimate, calcInvoiceMarkup  tests: estimate-translation, scope-return-to-wo
retranslateEstimateUI  L12251-12265  function  calls: toast, api, refreshHubEstimateView  tests: estimate-translation, scope-return-to-wo
refreshHubEstimateView  L12267-12289  function  calls: awOnChildChanged, api, renderHubEstimateView, logError, esc, fuJs  tests: client-quota-resilience, estimate-translation, vendor-additional-work-ui
openHubEstimateEditor  L12292-12323  function  calls: esc, updateHubEstTotal, renderEditor
addHubEstItem  L12325-12325  function
removeHubEstItem  L12326-12326  function
updateHubEstTotal  L12327-12331  function
submitHubEstimate  L12333-12350  function  calls: toast, safeArray, api, refreshHubEstimateView
estimateNeedsInfoUI  L12355-12361  function  calls: api, toast, refreshHubEstimateView, loadAll  tests: scope-return-to-wo, vendor-additional-work-ui
estimateDeclineUI  L12362-12370  function  calls: api, toast, refreshHubEstimateView, loadAll  tests: scope-return-to-wo, vendor-additional-work-ui
rtwClose  L12377-12377  function  calls: closeModal
openReturnToWOUI  L12378-12401  function  calls: toast, api, esc, openModal  tests: scope-return-to-wo
rtwConfirm  L12402-12424  function  calls: api, toast, rtwClose, safeArray, loadAll, openWODetail, refreshHubEstimateView
approveEstimateUI  L12427-12441  function  calls: api, toast, refreshHubEstimateView  tests: estimate-skip-vendor-sms, owner-nte, scope-return-to-wo, vendor-additional-work-ui
renderDepositPanel  L12451-12487  function  calls: safeArray, esc
depositLinkUI  L12489-12511  function  calls: toast, safeArray, api, refreshHubEstimateView  tests: milestone-amount-and-deposit-link
depositApproveUI  L12513-12538  function  calls: toast, safeArray, api, refreshHubEstimateView
depositClearUI  L12540-12550  function  calls: api, toast, refreshHubEstimateView
openPushToScopeUI  L12558-12600  function  calls: toast, api, safeArray, refreshHubEstimateView  tests: push-approve-first, scope-return-to-wo, vendor-additional-work-ui
awAdminRow  L12609-12613  function
awAdminState  L12614-12621  function  tests: vendor-additional-work-shape
loadHubAdditionalWork  L12622-12631  function  calls: reloadHubAdditionalWork  tests: vendor-additional-work-ui
reloadHubAdditionalWork  L12632-12641  function  calls: api, renderHubAdditionalWork  tests: vendor-additional-work-shape
awOnChildChanged  L12644-12647  function  calls: reloadHubAdditionalWork  tests: vendor-additional-work-ui
renderHubAdditionalWork  L12648-12658  function  calls: awAdminState, awAdminCard  tests: vendor-additional-work-shape, vendor-additional-work-ui
awAdminCard  L12659-12697  function  calls: awAdminState, esc  tests: vendor-additional-work-shape, vendor-additional-work-ui
awAdminApprove  L12698-12703  function  calls: awAdminRow, approveEstimateUI  tests: vendor-additional-work-ui
awAdminPush  L12704-12704  function  calls: openPushToScopeUI  tests: vendor-additional-work-ui
awAdminNotifyOwner  L12706-12733  function  calls: api, toast, esc, openModal  tests: vendor-additional-work-ui
awNoticeSend  L12734-12745  function  calls: api, toast, closeModal, awOnChildChanged  tests: vendor-additional-work-ui
awExtraBadgeHTML  L12748-12761  function  calls: safeArray  tests: vendor-additional-work-ui
loadHubReceiptTracking  L12764-12774  function  calls: api, renderHubReceipts
renderHubReceipts  L12776-12831  function  calls: esc
submitHubReceipt  L12833-12862  function  calls: api, toast, renderHubReceipts, invRefreshMaterialsForWO, esc
deleteHubReceipt  L12864-12874  function  calls: api, invRefreshMaterialsForWO, toast, renderHubReceipts
loadHubTimeTracking  L12888-12902  function  calls: api, renderHubTimeSection  tests: time-to-bill
renderHubTimeSection  L12904-12979  function  calls: esc, renderVendorText, hubNoteUsable, buildHubTimeForm, hubTimeRenderNextStep
hubTimeRenderNextStep  L12988-12992  function  calls: hubTimeNextStep, safeArray
hubTimeNextStep  L12998-13026  function  calls: safeArray, invTimeAmount, esc  tests: time-to-bill
buildHubTimeForm  L13028-13067  function  calls: esc
updateHubTimeBillable  L13069-13073  function
setHubTimeQuick  L13075-13083  function
submitHubTimeEntry  L13085-13142  function  calls: api, toast, renderHubTimeSection, invRefreshTimeForWO, esc
hubNoteUsable  L13145-13149  function
hubUseNotes  L13153-13178  function  calls: api, toast, renderHubTimeSection, invRefreshTimeForWO
deleteTimeEntry  L13180-13190  function  calls: api, toast, renderHubTimeSection, invRefreshTimeForWO
copyEstDoc  L13192-13196  function  calls: toast
generateEstimateDoc  L13198-13226  function  calls: safeArray, api, esc
warrantyBannerFmtDate  L13235-13239  function  tests: asset-warranty
warrantyBannerHtml  L13240-13256  function  calls: esc, warrantyBannerFmtDate  tests: asset-warranty
plateSlotMount  L13258-13265  function  calls: plateSlotLoad  tests: plate-reader
loadWarrantyBanner  L13266-13282  function  calls: plateSlotMount, warrantyBannerHtml, api  tests: asset-warranty, plate-reader
loadHubNearbyWOs  L13284-13318  function  calls: api, esc
renderBundlingOpportunities  L13321-13372  function  calls: safeArray, esc
loadSendTrack  L13385-13401  function  calls: api, esc, renderSendTrack
stChip  L13403-13406  function  calls: esc
stRow  L13408-13450  function  calls: esc, qbInvoiceLink
qbInvoiceLink  L13452-13452  function  tests: who-to-pay-qb-link
qbBillLink  L13459-13459  function  tests: pay-run, who-to-pay-qb-link
payFmtDate  L13461-13465  function  tests: who-to-pay-clearing, who-to-pay-qb-link
payClearChip  L13469-13487  function  calls: esc, payFmtDate  tests: who-to-pay-clearing, who-to-pay-qb-link
fixInvoiceEmail  L13494-13505  function  calls: api, toast, loadSendTrack
renderSendTrack  L13507-13544  function  calls: stChip, stRow, stBuildFilters, stApplyFilters
stBuildFilters  L13560-13617  function  calls: esc
stReadFilters  L13619-13626  function  calls: val
stRowMatches  L13628-13643  function
stSortCompare  L13645-13658  function  calls: T
stApplyFilters  L13660-13689  function  calls: stReadFilters, stRowMatches, stSortCompare, stUpdateBulkBar
stClearFilters  L13691-13696  function  calls: stApplyFilters
stCheckedVisible  L13699-13704  function
stToggleBulkMode  L13712-13721  function  calls: stUpdateBulkBar
stSelectAllVisible  L13723-13729  function  calls: stUpdateBulkBar
stUpdateBulkBar  L13731-13746  function  calls: stCheckedVisible
stBulkSend  L13748-13795  function  calls: stCheckedVisible, api, esc, toast, loadSendTrack
sendInvoiceNow  L13799-13815  function  calls: api, toast, loadSendTrack
loadInvoiceReview  L13819-13885  function  calls: safeArray, api, renderIRCard, bcInit, loadInvoiceBuilder, irBuildFilters, irApplyFilters, esc  tests: vendor-invoice-v2-hub
irBillContext  L13893-13913  function  calls: safeArray  tests: ar-invoices-hub-context
irTypeLabel  L13915-13918  function
irBuildFilters  L13920-13972  function  calls: safeArray, esc, irTypeLabel
irSortCompare  L13983-13997  function  calls: get, T
irApplyFilters  L13999-14037  function  calls: safeArray, irBillContext, irTypeLabel, irSortCompare, irUpdateBulkBar
irClearFilters  L14039-14044  function  calls: irApplyFilters
renderReceiptsJsonBreakdown  L14049-14068  function  calls: esc, internalReceiptUrl
irLoadWOReceipts  L14075-14095  function  calls: api, esc
irToggleTruckStockLog  L14101-14125  function  calls: api, esc
hubHelperIds  L14130-14130  function
hubVendorName  L14131-14131  function
hubHelperBillLabel  L14133-14139  function  calls: hubHelperIds, safeArray, hubVendorName
hubHelperBillStatus  L14140-14143  function
loadWOHelpers  L14144-14159  function  calls: api, esc, woHelpersHtml
woHelpersHtml  L14160-14189  function  calls: safeArray, hubVendorName, hubHelperBillStatus, esc
hubHelperAdd  L14190-14206  function  calls: api, loadWOHelpers
hubHelperRemove  L14207-14216  function  calls: api, loadWOHelpers
hubHelperWarnInto  L14218-14224  function  calls: api, esc
renderIRCard  L14226-14485  function  calls: afterSkipBadgeHTML, safeArray, hubHelperBillLabel, esc, hubHelperWarnInto, irVendorInvoiceDescHtml, renderVendorText, bcHostHtml, renderReceiptsJsonBreakdown, invBuilderHtml  tests: vendor-invoice-v2-hub
irSetJobType  L14490-14502  function  calls: irCalc
irCalc  L14504-14619  function  calls: esc, irChip  tests: vendor-standalone-billing-selfserve
irChip  L14621-14623  function  calls: esc
irPickPrice  L14624-14628  function  calls: irCalc
irResetPrice  L14629-14633  function  calls: irCalc
irApprove  L14635-14676  function  calls: toast, api, esc
irSkip  L14680-14683  function
irFlagPendingInfo  L14688-14699  function  calls: toast, api, loadInvoiceReview  tests: pending-info
irClearPendingInfo  L14700-14708  function  calls: api, toast, loadInvoiceReview  tests: pending-info
irHideCard  L14715-14722  function  calls: irUpdateBulkBar
irToggleBulkMode  L14736-14745  function  calls: irUpdateBulkBar
irSelectAllVisible  L14747-14753  function  calls: irUpdateBulkBar
irCheckedVisible  L14756-14761  function
irUpdateBulkBar  L14763-14779  function  calls: irCheckedVisible
irBulkApprove  L14781-14850  function  calls: irCheckedVisible, invBuildApprovalPayload, irHideCard, esc, api, invRefreshMaterialsForWO, toast, irUpdateBulkBar  tests: invoice-single-path
irClearFromQueue  L14856-14882  function  calls: api, esc
irOpenWO  L14887-14896  function  calls: safeArray, toast, openWODetail
qbBillToLine  L14909-14943  function  calls: esc
qbPreviewEntity  L14949-14995  function  calls: esc, safeArray
qbPreviewLink  L14998-15010  function  calls: toast, api, previewQBSend
renderPayablesAlerts  L15041-15065  function  calls: safeArray, esc
payablesDepositSweep  L15068-15080  function  calls: api, renderPayablesAlerts, safeArray, toast, loadPayables  tests: deposit-paid-who-to-pay
payRunMoney  L15085-15085  function  tests: pay-run
loadPayRun  L15086-15099  function  calls: api, renderPayRun, esc  tests: pay-run
renderPayRun  L15100-15117  function  calls: safeArray, esc, payRunMoney, qbBillLink  tests: pay-run
loadPayables  L15118-15158  function  calls: safeArray, api, renderPayablesAlerts, esc, payablesBuildFilters, renderPayablesList  tests: deposit-paid-who-to-pay, who-to-pay-qb-link
payablesContext  L15162-15174  function  calls: safeArray
payablesBuildFilters  L15176-15211  function  calls: safeArray, esc
payablesApplyFilters  L15213-15213  function  calls: renderPayablesList
payablesClearFilters  L15215-15218  function  calls: renderPayablesList
payTextVendor  L15222-15237  function  calls: toast, api
renderPayablesList  L15239-15399  function  calls: safeArray, payablesContext, esc, qbBillLink, payClearChip, loadPayFromAccounts
loadPayFromAccounts  L15403-15418  function  calls: esc, api
payChecked  L15420-15422  function
updatePaySelection  L15423-15437  function  calls: payChecked
previewPayBills  L15439-15478  function  calls: payChecked, toast, api, esc, safeArray, loadPayables
qbRowById  L15490-15492  function  calls: safeArray, qbMapSlices  tests: qb-mapping-multiselect
qbRowDone  L15496-15503  function  tests: qb-mapping-multiselect
qbLinkCandidate  L15506-15510  function  calls: qbClaimedElsewhere  tests: qb-mapping-multiselect
qbCanCreate  L15512-15514  function  tests: qb-mapping-multiselect
qbSelBox  L15516-15522  function  calls: esc
qbSelToggle  L15524-15527  function  calls: qbRenderBulkBar
qbSelAll  L15530-15538  function  calls: qbRenderBulkBar
qbSelClear  L15540-15544  function  calls: qbRenderBulkBar
qbPruneSelection  L15547-15554  function  calls: qbRowById
qbSelectedRows  L15558-15567  function  calls: qbRowById
qbCreateEligible  L15571-15579  function  calls: qbCanCreate, qbRowById  tests: qb-mapping-multiselect
qbRenderBulkBar  L15581-15597  function  calls: qbSelectedRows, qbLinkCandidate
qbPatchLinked  L15601-15622  function  calls: qbRowById, qbMapSlices, safeArray  tests: qb-mapping-multiselect
qbLinkOne  L15624-15632  function  calls: qbLinkCandidate, api, qbPatchLinked
qbBulkRun  L15638-15657  function  calls: qbSelectedRows, qbLinkCandidate, qbCreateEligible, toast, qbRenderConfirm  tests: qb-mapping-multiselect
qbRenderConfirm  L15661-15674  function  calls: esc
qbBulkGo  L15676-15719  function  calls: qbRowById, qbPruneSelection, esc, toast, renderQBMapping, qbRenderBulkBar, qbLinkOne, qbCanCreate, qbCreateOne, next  tests: qb-mapping-multiselect
loadQBMapping  L15728-15742  function  calls: api, esc, renderQBMapping  tests: qb-mapping-multiselect
qbSubRow  L15747-15819  function  calls: safeArray, esc, qbClaimedElsewhere, qbSelBox
auditUnits  L15828-15875  function  calls: api, esc, safeArray
reparentUnit  L15877-15898  function  calls: api, toast, loadQBMapping
qbCreateSub  L15903-15914  function  calls: qbCreateOne, toast, renderQBMapping  tests: qb-mapping-multiselect
qbCreateOne  L15917-15924  function  calls: api, qbRowById, qbPatchLinked
toggleVendorInHouse  L15928-15936  function  calls: api, toast, renderVendorsPage, safeArray
openFeeCreditModal  L15940-15948  function  calls: openModal, loadFeeCreditLedger  tests: instant-fee-pad-credit-sweep
loadFeeCreditLedger  L15949-15963  function  calls: api, esc, safeArray
submitFeeCredit  L15964-15974  function  calls: toast, api, loadFeeCreditLedger
toggleVendorInstantPay  L15975-15983  function  calls: api, toast, renderVendorsPage, safeArray
toggleVendorCanBillNoWO  L15984-15992  function  calls: api, toast, renderVendorsPage, safeArray
toggleVendorCanCreateOwnWO  L15993-16001  function  calls: api, toast, renderVendorsPage, safeArray
bulkSetVendorPermission  L16004-16019  function  calls: api, safeArray, toast, clearPinChecks, renderVendorsPage
bulkEnableCanBillNoWO  L16020-16020  function  calls: bulkSetVendorPermission
bulkEnableCanCreateOwnWO  L16021-16021  function  calls: bulkSetVendorPermission
toggleVendorActive  L16029-16041  function  calls: api, toast, safeArray, renderVendorsPage
qbToggleInHouse  L16043-16051  function  calls: api, toast, loadQBMapping, safeArray, renderQBMapping
qbClaimedElsewhere  L16057-16066  function  calls: qbMapSlices, safeArray  tests: qb-mapping-multiselect
qbMapRow  L16068-16140  function  calls: safeArray, esc, qbClaimedElsewhere, qbSelBox
filterQBMapping  L16147-16164  function
goToQBMapping  L16170-16178  function  calls: showPage  tests: devlog-tools
qbRowsHtml  L16182-16199  function  calls: qbRowDone  tests: qb-mapping-multiselect
qbGroupToggle  L16203-16207  function
renderQBMapping  L16209-16256  function  calls: qbPruneSelection, safeArray, qbRowsHtml, qbMapRow, qbSubRow, section, filterQBMapping, qbRenderBulkBar  tests: qb-mapping-multiselect
qbMapSlices  L16262-16268  function  tests: qb-mapping-multiselect
qbSetMap  L16279-16320  function  calls: api, toast, loadQBMapping, qbMapSlices, safeArray, renderQBMapping
qbApplyAllSuggestions  L16324-16350  function  calls: safeArray, toast, loadQBMapping, api, next
loadQBQueue  L16352-16384  function  calls: api, esc, renderQBCard
withdrawApproval  L16389-16408  function  calls: api, esc, toast, loadQBQueue
withdrawEstimate  L16412-16422  function  calls: api, toast, loadAll
renderQBCard  L16424-16487  function  calls: esc
qbMakeSubFromPreview  L16496-16510  function  calls: api, toast, previewQBSend
qbNetPayload  L16523-16528  function
previewQBSend  L16529-16539  function  calls: openModal, qbLoadPreview  tests: invoice-single-path
qbLoadPreview  L16540-16556  function  calls: api, qbNetPayload, esc, renderQBPreview, qbPreviewBlockReason
qbPreviewBlockReason  L16558-16567  function  calls: safeArray
qbNetChoose  L16568-16568  function  calls: qbLoadPreview
qbNetToggle  L16569-16569  function  calls: renderQBPreview, qbPreviewBlockReason
qbFeeToggle  L16570-16570  function  calls: qbLoadPreview
qbMoney  L16571-16571  function
qbDraftBoxHtml  L16577-16580  function  calls: qbDraftInner
qbDraftInner  L16581-16598  function  calls: esc
qbDraftPaint  L16599-16599  function  calls: qbDraftInner
qbDraftStart  L16600-16613  function  calls: qbDraftPaint, api  tests: invoice-draft-summary
qbDraftDiscard  L16614-16614  function  calls: qbDraftPaint
qbDraftUse  L16615-16625  function  calls: qbDraftPaint, api, qbLoadPreview  tests: invoice-draft-summary
renderQBNettingPanel  L16628-16667  function  calls: esc, qbMoney, safeArray
renderQBFeePanel  L16670-16683  function  calls: esc, qbMoney, safeArray
renderQBBillBlock  L16687-16704  function  calls: esc, safeArray, qbMoney
