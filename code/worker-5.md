# worker-5 - worker.js lines 17370-21129
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

listVendorBills  L17370-17391  function async  tabs: Vendor_Bills  calls: fetchTab, json, vendorBillsOut, sheetsQuotaBusyError, softFail  tests: portal-money-firewall, sheets-quota-stale-serve
vendorBillsTruckStock  L17399-17416  function async  tabs: Properties, Vendor_Bills, Vendors, Work_Orders  calls: fetchTabs, json
moveVendorBillToNewWO  L17431-17553  function async  tabs: Attachments, Vendor_Bills, Work_Orders  calls: json, fetchTab, findWO, createWorkOrder, woIsSilent, woMuteList, woHiddenFromOwner, updateWOFields, updateRow, softFail, logWOAuditMany, logTelemetry  tests: money-proposals-qb-link-failure-reports
setVendorBillPendingInfo  L17575-17605  function async  tabs: Vendor_Bills  calls: json, ensureColumns, fetchTab, updateRow, logWOAudit  tests: pending-info
unapproveInvoiceReview  L17607-17647  function async  tabs: Invoice_Review, Vendor_Bills  calls: json, fetchTab, updateRow  tests: pending-info, withdraw-approval
qbUndoSend  L17670-17779  function async  tabs: Invoice_Review, Vendor_Bills, Vendor_Loan_Ledger  calls: json, fetchTab, unapproveInvoiceReview, qbAccessToken, qbApi, qbFault, qbTxnSafeToDelete, qbDeleteInvoiceSafe, qbDeleteBillSafe, updateRow, softFail, qbProposalRevert (+3)  tests: money-receipts-qb-failure-reports, proposal-netting-instant-fee
approveInvoiceReview  L17781-17936  function async  tabs: Invoice_Review, Vendor_Bills  calls: json, fetchTab, vendorBillBillable, bidGroupWriteBlock, scopeCoveringSignatureForWO, nonBillingReceiptIdsAmong, resolveApprovalPad, sameCents, softFail, ensureColumns, updateRow, addRow (+2)  tests: instant-fee-pad-credit-sweep, invoice-no-bill, money-receipts-qb-failure-reports, pending-info (+4)
approveInvoiceReviewBulk  L17954-18068  function async  tabs: Invoice_Review, Receipts, Scope_Signatures, Scopes, Vendor_Bills  calls: json, ensureColumns, sheetsRequest, idColIndex, nextSafeId, isMissingTabError, fetchTab, scopeCoveringSignature, nonBillingReceiptIdsAmong, sameCents, vendorBillBillable, col  tests: invoice-review-bulk, receipt-customer-card-nonbilling
estimateLineItemsCanonical  L18073-18075  function  tests: estimate-translation
retranslateEstimate  L18081-18097  function async  tabs: Estimates  calls: fetchTab, json, parseJsonCell, estimateEnglishFields, ensureColumns, updateRow, logTelemetry  tests: estimate-translation, json-cells-money-failure-reports
listEstimates  L18099-18105  function async  tabs: Estimates  calls: json, fetchTab
getAdminSmsRecipient  L18124-18127  function async  calls: fetchConfig, softFail  tests: fix-check
woLocationText  L18130-18143  function async  tabs: Properties, Units, Work_Orders  calls: propUnitText, fetchTab, findWO, logTelemetry  tests: proposal-netting-instant-fee
sendTemplatedSms  L18144-18162  function async  calls: getMessageTemplate, woLocationText, renderTemplate, getAdminSmsRecipient, smsGatedSend, softFail, logTelemetry  tests: deposit-paid-who-to-pay, estimate-sms, helper-vendors, job-label (+7)
fmtMoney  L18163-18163  arrow  tests: estimate-sms
vendorFirstName  L18164-18164  arrow  tests: deposit-paid-who-to-pay, scope-addons, vendor-assign-email
estimateSmsContext  L18165-18171  function async  tabs: Properties, Vendors, Work_Orders  calls: fetchTab, findWO  tests: deposit-paid-who-to-pay, scope-addons
notifyVendorTemplated  L18172-18178  function async  calls: estimateSmsContext, sendTemplatedSms, vendorFirstName, scopeTradeTidy  tests: estimate-skip-vendor-sms, push-approve-first, queue-v2, queue-v3 (+3)
estimatesAwaitingDecision  L18182-18205  function  tests: estimate-sms, scheduler
etDateString  L18206-18206  function  tests: deposit-paid-who-to-pay, estimate-sms, gemini-scout-import, payables-old-unpaid-and-vendor-desc (+7)
processEstimateReminders  L18210-18232  function async  tabs: Estimates, Properties, Units, Vendors, Work_Orders  calls: etHour, fetchConfig, softFail, etDateString, fetchTab, estimatesAwaitingDecision, setConfigKey, propUnitText, fmtMoney, sendTemplatedSms  tests: estimate-sms, scheduler, send-failure-reports
firstMilestoneForSignature  L18234-18239  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, who-to-pay-clearing, who-to-pay-duplicate-guard
depositMilestoneForSignature  L18242-18245  function  calls: firstMilestoneForSignature  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, who-to-pay-clearing, who-to-pay-duplicate-guard
resolveScopeDepositInvoice  L18249-18257  function  calls: firstMilestoneForSignature, depositMilestoneForSignature  tests: deposit-paid-who-to-pay
classifyMissingDeposit  L18261-18267  function  tests: deposit-paid-who-to-pay
scopeDepositInvoiceId  L18271-18280  function async  tabs: Payment_Milestones, Scope_Signatures  calls: fetchTab, paymentMilestonesTab, resolveScopeDepositInvoice  tests: deposit-paid-who-to-pay
claimDepositTextMarker  L18289-18295  function async  calls: sheetsRequest, setConfigKey  tests: deposit-paid-who-to-pay
scopeDepositPaidTransition  L18296-18336  function async  tabs: Scopes  calls: fetchTab, scopeDepositInvoiceId, invalidateTabCache, setApprovalStage, claimDepositTextMarker, logAndCollectError, estimateSmsContext, scopeJobToken, sendTemplatedSms, send, vendorFirstName  tests: approval-stage, deposit-paid-who-to-pay, estimate-sms, qb-sync-sliced
logAndCollectError  L18339-18346  function async  calls: logTelemetry  tests: deposit-paid-who-to-pay, pay-run, payables-old-unpaid-and-vendor-desc, qb-sync-sliced (+4)
scopeAutoBillParseMarker  L18358-18362  function  tests: scope-auto-bill
scopeAutoBillMarkerDecision  L18365-18371  function  calls: scopeAutoBillParseMarker  tests: scope-auto-bill
qbSendInvoiceEmail  L18374-18385  function async  calls: qbBase  tests: scope-auto-bill
scopeAutoBillGuarded  L18387-18398  function async  calls: scopeAutoBillUpfront, softFail  tests: scope-addons, scope-auto-bill
scopeAutoBillUpfront  L18402-18518  function async  tabs: Payment_Milestones, Properties  calls: softFail, updateRow, fail, sheetsRequest, setConfigKey, fetchConfig, depositSweepSkipSet, invalidateTabCache, fetchTab, ensureColumns, clean, demoRegistry (+5)  tests: deposit-paid-who-to-pay, scope-auto-bill
depositSweepSurface  L18524-18557  function async  calls: alertDebounceOk, logTelemetry, setConfigKey, sendSMS  tests: deposit-paid-who-to-pay
depositSweepSkipSet  L18569-18572  function  tests: deposit-paid-who-to-pay, scope-auto-bill
processDepositPaidSweep  L18573-18645  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes  calls: fetchConfig, logAndCollectError, depositSweepSkipSet, fetchTab, paymentMilestonesTab, softFail, sheetsQuotaBusyError, logTelemetry, qbAccessToken, depositSweepSurface, scopeDepositInvoiceId, scopeAutoBillUpfront (+3)  tests: deposit-paid-who-to-pay, estimate-sms, money-proposals-qb-link-failure-reports, qb-sync-sliced (+1)
flagEstimate  L18647-18666  function async  tabs: Estimates, Work_Orders  calls: json, fetchTabs, addonEstimateActionBlock, findWO, ensureColumns, updateRow, setApprovalStage, notifyVendorTemplated  tests: estimate-sms, scope-return-to-wo, vendor-additional-work
estimateNeedsInfo  L18667-18667  arrow  calls: flagEstimate
estimateDecline  L18668-18668  arrow  calls: flagEstimate
setApprovalStage  L18678-18696  function async  tabs: Scopes, Work_Orders  calls: ensureColumns, findWO, fetchTab, updateWOFields, updateRow  tests: approval-stage, deposit-paid-who-to-pay, estimate-skip-vendor-sms, estimate-translation (+5)
backfillApprovalStage  L18703-18746  function async  tabs: Estimates, Scopes, Work_Orders  calls: fetchTab, ensureColumns, updateWOFields, updateRow, json  tests: approval-stage
unapproveEstimate  L18748-18791  function async  tabs: Estimates, Vendors  calls: json, fetchTab, sheetsRequest, col, setApprovalStage, translateForVendorDetailed, sendSMS, logSMS  tests: approval-stage, vendor-translation, withdraw-approval
addonEstimateActionBlock  L18796-18804  function  tests: estimate-skip-vendor-sms, scope-return-to-wo, vendor-additional-work
approveEstimate  L18805-18847  function async  tabs: Estimates, Work_Orders  calls: json, fetchTabs, addonEstimateActionBlock, findWO, sheetsRequest, setApprovalStage, notifyVendorTemplated, logTelemetry  tests: approval-stage, estimate-skip-vendor-sms, estimate-sms, scope-return-to-wo (+4)
depositApprove  L18867-18996  function async  tabs: Estimates, Properties, Units, Vendors, Work_Orders  calls: json, money2, fetchTab, findWO, woDepositEstimateCap, logTelemetry, fetchConfig, instantFeeConfig, instantPayEnabled, vendorBillAdjustments, softFail, qbAccessToken (+7)  tests: json-cells-gate-failure-reports, wo-deposit
depositClear  L19002-19029  function async  tabs: Work_Orders  calls: json, fetchTab, findWO, qbAccessToken, qbDeleteBillSafe, ensureColumns, updateWOFields  tests: wo-deposit
depositLink  L19038-19125  function async  tabs: Estimates, Invoice_Review, Payment_Milestones, Scope_Signatures, Vendor_Bills, Vendors, Work_Orders  calls: json, paymentMilestonesTab, scopeSigTab, fetchTab, findWO, qbAccessToken, qbApi, qbFault, money2, woDepositEstimateCap, ensureColumns, updateWOFields (+2)  tests: milestone-amount-and-deposit-link, vendor-backcharge
backchargeTab  L19156-19161  function async  tabs: Vendor_Backcharges  calls: ensureTab, ensureColumns
backchargeRound  L19163-19163  function
backchargeLineDescription  L19166-19172  function  calls: backchargeRound  tests: vendor-backcharge
planBackchargeLines  L19177-19198  function  calls: backchargeRound, backchargeLineDescription  tests: vendor-backcharge
backchargeCredits  L19202-19205  function  calls: backchargeLineDescription  tests: vendor-backcharge
backchargeRowsFor  L19209-19218  function async  tabs: Vendor_Backcharges  calls: backchargeTab, fetchTab  tests: vendor-backcharge
backchargeStuckWarnings  L19219-19221  function
backchargeBillState  L19225-19232  function  tests: vendor-backcharge
backchargeWriteVerified  L19237-19259  function async  tabs: Vendor_Backcharges  calls: backchargeTab, logAndCollectError, updateRow, fetchTab
backchargeClaim  L19260-19267  function async  calls: backchargeWriteVerified  tests: vendor-backcharge
backchargeRelease  L19268-19272  function async  calls: backchargeWriteVerified
backchargeMarkApplied  L19276-19302  function async  tabs: Vendor_Backcharges  calls: backchargeTab, logAndCollectError, updateRow, fetchTab  tests: vendor-backcharge
backchargeFailureText  L19303-19303  function
backchargeList  L19306-19314  function async  tabs: Vendor_Backcharges  calls: json, backchargeTab, fetchTab  tests: vendor-backcharge
backchargeAdd  L19317-19410  function async  tabs: Invoice_Review, Time_Entries, Vendor_Backcharges, Vendor_Bills, Vendors, Work_Orders  calls: json, backchargeTab, fetchTabs, findWO, backchargeRound, findRecentDuplicate, addRow, fetchTab, updateRow, logAndCollectError, backchargeFailureText, backchargeBillState  tests: vendor-backcharge
backchargeVoid  L19413-19445  function async  tabs: Time_Entries, Vendor_Backcharges  calls: json, backchargeTab, fetchTab, updateRow, logAndCollectError, backchargeFailureText  tests: vendor-backcharge
addEstimateVersion  L19447-19531  function async  tabs: Estimates, Vendors, Work_Orders  calls: json, bidGroupWriteBlock, fetchTab, findRecentDuplicate, estimateLineItemsCanonical, findWO, softFail, vendorWantsSpanish, translateText, estimateEnglishFields, ensureColumns, addRow (+6)  tests: approval-stage, estimate-sms, estimate-translation, milestone-amount-and-deposit-link (+5)
backchargeResolve  L19535-19562  function async  tabs: Vendor_Backcharges  calls: json, backchargeTab, fetchTab, backchargeWriteVerified, backchargeRelease, backchargeFailureText, softFail  tests: vendor-backcharge
backchargeApplyToQb  L19568-19636  function async  tabs: Invoice_Review, Vendor_Backcharges  calls: json, backchargeTab, fetchTabs, backchargeBillState, qbAccessToken, qbApi, qbFault, planBackchargeLines, backchargeRound, backchargeClaim, backchargeRelease, backchargeFailureText (+2)  tests: vendor-backcharge
getPricingConfig  L19649-19653  function async  calls: softFail, fetchConfig  tests: auth-session-pin-failure-reports, scope-variants
calcTieredEstimate  L19662-19673  function  tests: pricing-model, scope-addons, scope-core, scope-price-override (+2)
haversineKm  L19678-19678  function
nearbyRadiusKm  L19679-19679  function
listNearbyWOs  L19681-19704  function async  tabs: Properties, Tenants, Vendors, Work_Orders  calls: json, fetchTabs, fetchConfig, nearbyRadiusKm, haversineKm, isTenantCurrent
geocodeProperty  L19706-19712  function async  calls: json
clusterSuggestions  L19714-19724  function async  tabs: Properties  calls: json, fetchTab, haversineKm  tests: nearby-wos
savePropertyClusters  L19726-19739  function async  calls: json, sheetsRequest
importKeyRegistry  L19743-19776  function async  tabs: Properties, Units  calls: json, getAccessToken, fetchTab, sheetsRequest, set
generateEstimateText  L19780-19805  function async  tabs: Estimates  calls: json, getPricingConfig, calcTieredEstimate, fetchTab, parseJsonCell, softFail, englishOnly, anthropicMessages, aiCreditIsPausedError, aiCreditPausedJson  tests: estimate-translation, json-cells-money-failure-reports
logWOAudit  L19808-19810  function async  calls: logWOAuditMany  tests: after-photo-skip, checklist-merge, fix-check, qb-sync-sliced (+12)
logWOAuditMany  L19824-19847  function async  tabs: WO_Audit  calls: ensureColumns, sheetsRequest, nextSafeId  tests: scope-return-to-wo, wo-bulk-void, wo-combine, wo-duplicate (+2)
logMessageAudit  L19851-19857  function async  calls: logWOAuditMany  tests: mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms, push-first (+8)
getWOAudit  L19859-19878  function async  tabs: WO_Audit  calls: json, fetchTab, ownerAuditView, logTelemetry  tests: wo-max-price
translateToEnglish  L19880-19886  function async  calls: anthropicMessages, aiFailOpenNote  tests: wo-duplicate
translatePromptText  L19894-19897  function  tests: selftest-ai-eval, vendor-translation
translateText  L19898-19904  function async  calls: anthropicMessages, translatePromptText, aiFailOpenNote  tests: scope-addons, selftest-ai-eval, send-failure-reports, shared-bill-scope (+1)
vendorWantsSpanish  L19915-19915  function  tests: estimate-translation, fewer-sheets-reads, vendor-description-spanish, vendor-translation (+1)
extractPreservedTokens  L19920-19927  function  tests: vendor-translation
preservedTokensIntact  L19928-19931  function  calls: extractPreservedTokens  tests: vendor-translation
htmlTagSkeleton  L19932-19932  function  tests: vendor-translation
plausiblyNonEnglish  L19935-19944  function  tests: estimate-translation, push-approve-first, scope-return-to-wo, vendor-invoice-english (+2)
englishOnly  L19948-19953  function  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+8)
vendorOriginalText  L19965-19969  function  tests: estimate-translation, vendor-invoice-english
tagSpanishEnglish  L19970-19970  function  tests: estimate-translation, vendor-invoice-english
englishForInvoiceTexts  L19974-19992  function async  calls: translateBatchToEnglish, plausiblyNonEnglish  tests: estimate-translation, vendor-invoice-english
invoiceTextEnglishOnWrite  L19994-20011  function async  calls: vendorOriginalText, plausiblyNonEnglish, englishForInvoiceTexts, tagSpanishEnglish, softFail  tests: vendor-invoice-english
invoiceTextEnglishForWO  L20016-20043  function async  tabs: Invoice_Review, Time_Entries, Vendor_Bills  calls: json, fetchTabs, vendorOriginalText, plausiblyNonEnglish, englishForInvoiceTexts, updateRowVerified, tagSpanishEnglish, softFail  tests: vendor-invoice-english
translateBatchToEnglish  L20046-20065  function async  calls: anthropicMessages, aiCreditIsPausedError  tests: estimate-translation, push-approve-first, scope-return-to-wo, vendor-invoice-english (+1)
estimateEnglishFields  L20070-20086  function async  calls: plausiblyNonEnglish, translateBatchToEnglish  tests: estimate-translation
estimateLinesEnglish  L20091-20099  function  calls: englishOnly  tests: estimate-translation, push-approve-first, scope-return-to-wo, wo-push-to-scope
translateForVendorDetailed  L20103-20115  function async  calls: vendorWantsSpanish, translateText, preservedTokensIntact, htmlTagSkeleton  tests: mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms, push-first (+6)
translateForVendor  L20116-20116  function async  calls: translateForVendorDetailed  tests: vendor-translation, wo-share-send
translateVendorEmail  L20121-20126  function async  calls: vendorWantsSpanish, translateForVendorDetailed  tests: vendor-translation
addWONote  L20130-20185  function async  tabs: Owners, Properties, Vendors, Work_Orders  calls: json, fetchTab, findWO, translateToEnglish, updateWOFields, logWOAudit, fetchConfig, sendSMS, softFail, fetchTabs, logSMS  tests: tenant-note-notify
ownerUpdateWO  L20189-20209  function async  tabs: Properties, Work_Orders  calls: json, ensureColumns, fetchTabs, findWO, updateRow, logWOAuditMany  tests: managed-by
adminUpdateWO  L20211-20250  function async  tabs: Owners, Properties, Units, Work_Orders  calls: json, fetchTab, ensureColumns, updateRow, logWOAuditMany, fetchTabs, propUnitText, smsGatedSend, softFail  tests: checklist-merge, managed-by
appendDescription  L20252-20262  function async  tabs: Properties, Work_Orders  calls: json, fetchTabs, findWO, updateWOFields, logWOAudit
setTenantVisibility  L20264-20273  function async  tabs: Work_Orders  calls: json, fetchTab, updateRow, logWOAuditMany
dayBefore  L20297-20303  function  tests: turnover
nextTurnoverGroupId  L20305-20312  function  tests: turnover
createTurnoverWOs  L20318-20376  function async  tabs: Units, Work_Orders  calls: json, fetchTabs, nextTurnoverGroupId, dayBefore, createWorkOrder, ensureColumns, updateWOFields, logTelemetry  tests: turnover
startTurnoverManual  L20380-20382  function async  calls: createTurnoverWOs  tests: turnover
scheduleMoveOutWithTurnover  L20389-20411  function async  tabs: Tenants  calls: json, fetchTab, ensureColumns, updateRow, createTurnoverWOs  tests: turnover
releaseTurnoverCleaningIfReady  L20414-20425  function async  tabs: Work_Orders  calls: fetchTab, updateWOFields, logTelemetry  tests: turnover, wo-duplicate
releaseTurnoverByDate  L20429-20438  function async  tabs: Work_Orders  calls: fetchTab, updateWOFields, logTelemetry  tests: scheduler, turnover
bulkAssignMasterKey  L20442-20451  function async  tabs: Properties  calls: json, sheetsRequest, col
fetchMasterKeyHolders  L20463-20466  function async  tabs: Master_Key_Holders  calls: fetchTab, isMissingTabError  tests: fewer-sheets-reads, sheets-quota-stale-serve
setMasterKeyHolder  L20468-20476  function async  tabs: Master_Key_Holders  calls: json, fetchMasterKeyHolders, updateRow, addRow
listWOTemplates  L20478-20482  function async  tabs: WO_Templates  calls: fetchTab, json
listMaterials  L20484-20491  function async  tabs: Materials, Properties, Work_Orders  calls: fetchTab, json
findDriveFolder  L20495-20500  function async  tests: drive-property-folder
createDriveFolder  L20502-20505  function async  tests: drive-property-folder
findOrCreateFolder  L20507-20510  function async  calls: findDriveFolder, createDriveFolder  tests: drive-property-folder
driveStdFileName  L20517-20530  function  tests: drive-std-filename
drivePropertyFolder  L20534-20594  function async  tabs: Properties, Trash_Properties, Work_Orders  calls: fetchTabs, findDriveFolder, createDriveFolder, findWO, logTelemetry, softFail, findOrCreateFolder, ensureColumns, updateRowVerified  tests: drive-property-folder
uploadFileToDrive  L20596-20604  function async
updateWOField  L20606-20614  function async  tabs: Work_Orders  calls: sheetsRequest, idColIndex  tests: estimate-translation
updateOwnerBilling  L20621-20627  function async  tabs: Owners  calls: json, updateRow
getOwnerBilling  L20629-20633  function async  tabs: Owners  calls: json, fetchTab
adminMigrateTrades  L20665-20700  function async  calls: fetchTab, isMissingTabError, resolveTrade, updateRow, json
adminOwnerToUser  L20722-20826  function async  tabs: Owner_Users, Owners  calls: json, fetchTabs, qbOwnerDisplayName, fetchTab, isMissingTabError, addRow, updateRow
adminDuplicateOwners  L20828-20873  function async  tabs: Owners  calls: fetchTab, qbNormName, qbOwnerDisplayName, json, isMissingTabError
contactDupName  L20891-20891  function  tests: contact-dedup-finder
contactDupPhone  L20892-20892  function  calls: normalizePhone  tests: contact-dedup-finder
contactDupGroups  L20893-20904  function  calls: keyOf, contactDupPhone, contactDupName, nameOf  tests: contact-dedup-finder
adminDuplicateContacts  L20905-20955  function async  calls: json, fetchTabs, reportFailure, demoHide, contactDupName, nameOf, contactDupGroups, contactDupPhone  tests: contact-dedup-finder
adminMergeOwner  L20958-21022  function async  tabs: Owners  calls: json, fetchTab, qbNormName, qbOwnerDisplayName, isMissingTabError, updateRow  tests: property-duplicate-sweep
dupIgnorePairs  L21035-21042  function  calls: dupPairKey  tests: property-duplicate-sweep
dupPairKey  L21043-21043  function  tests: property-duplicate-sweep
propertySweepRedact  L21045-21052  function  tests: property-duplicate-sweep
propertySweepKeeper  L21055-21065  function  tests: property-duplicate-sweep
propertyDuplicateSweep  L21067-21129  function  calls: idColIndex, ppStr, demoIsDemoRow, propertyRefTargets, propertyRefTargetsCell, propertySweepRedact, ppMergeView, propertyMergePlan, qbNormAddress, dupPairKey, propertySweepKeeper  tests: property-duplicate-sweep
