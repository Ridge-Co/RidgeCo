# worker-5 - worker.js lines 17410-20915
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

approveInvoiceReview  L17410-17565  function async  tabs: Invoice_Review, Vendor_Bills  calls: json, fetchTab, vendorBillBillable, bidGroupWriteBlock, scopeCoveringSignatureForWO, nonBillingReceiptIdsAmong, resolveApprovalPad, sameCents, softFail, ensureColumns, updateRow, addRow (+2)  tests: instant-fee-pad-credit-sweep, invoice-no-bill, money-receipts-qb-failure-reports, pending-info (+4)
approveInvoiceReviewBulk  L17583-17697  function async  tabs: Invoice_Review, Receipts, Scope_Signatures, Scopes, Vendor_Bills  calls: json, ensureColumns, sheetsRequest, idColIndex, nextSafeId, isMissingTabError, fetchTab, scopeCoveringSignature, nonBillingReceiptIdsAmong, sameCents, vendorBillBillable, col  tests: invoice-review-bulk, receipt-customer-card-nonbilling
estimateLineItemsCanonical  L17702-17704  function  tests: estimate-translation
retranslateEstimate  L17710-17726  function async  tabs: Estimates  calls: fetchTab, json, parseJsonCell, estimateEnglishFields, ensureColumns, updateRow, logTelemetry  tests: estimate-translation, json-cells-money-failure-reports
listEstimates  L17728-17734  function async  tabs: Estimates  calls: json, fetchTab
getAdminSmsRecipient  L17753-17756  function async  calls: fetchConfig, softFail  tests: fix-check
woLocationText  L17759-17772  function async  tabs: Properties, Units, Work_Orders  calls: propUnitText, fetchTab, findWO, logTelemetry  tests: proposal-netting-instant-fee
sendTemplatedSms  L17773-17791  function async  calls: getMessageTemplate, woLocationText, renderTemplate, getAdminSmsRecipient, smsGatedSend, softFail, logTelemetry  tests: deposit-paid-who-to-pay, estimate-sms, helper-vendors, proposal-netting-instant-fee (+6)
fmtMoney  L17792-17792  arrow  tests: estimate-sms
vendorFirstName  L17793-17793  arrow  tests: deposit-paid-who-to-pay, scope-addons, vendor-assign-email
estimateSmsContext  L17794-17800  function async  tabs: Properties, Vendors, Work_Orders  calls: fetchTab, findWO  tests: deposit-paid-who-to-pay, scope-addons
notifyVendorTemplated  L17801-17806  function async  calls: estimateSmsContext, sendTemplatedSms, vendorFirstName  tests: estimate-skip-vendor-sms, push-approve-first, queue-v2, queue-v3 (+3)
estimatesAwaitingDecision  L17810-17833  function  tests: estimate-sms, scheduler
etDateString  L17834-17834  function  tests: deposit-paid-who-to-pay, estimate-sms, payables-old-unpaid-and-vendor-desc, scheduler (+6)
processEstimateReminders  L17838-17860  function async  tabs: Estimates, Properties, Units, Vendors, Work_Orders  calls: etHour, fetchConfig, softFail, etDateString, fetchTab, estimatesAwaitingDecision, setConfigKey, propUnitText, fmtMoney, sendTemplatedSms  tests: estimate-sms, scheduler, send-failure-reports
firstMilestoneForSignature  L17862-17867  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, who-to-pay-clearing, who-to-pay-duplicate-guard
depositMilestoneForSignature  L17870-17873  function  calls: firstMilestoneForSignature  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, who-to-pay-clearing, who-to-pay-duplicate-guard
resolveScopeDepositInvoice  L17877-17885  function  calls: firstMilestoneForSignature, depositMilestoneForSignature  tests: deposit-paid-who-to-pay
classifyMissingDeposit  L17889-17895  function  tests: deposit-paid-who-to-pay
scopeDepositInvoiceId  L17899-17908  function async  tabs: Payment_Milestones, Scope_Signatures  calls: fetchTab, paymentMilestonesTab, resolveScopeDepositInvoice  tests: deposit-paid-who-to-pay
claimDepositTextMarker  L17917-17923  function async  calls: sheetsRequest, setConfigKey  tests: deposit-paid-who-to-pay
scopeDepositPaidTransition  L17924-17964  function async  tabs: Scopes  calls: fetchTab, scopeDepositInvoiceId, invalidateTabCache, setApprovalStage, claimDepositTextMarker, logAndCollectError, estimateSmsContext, sendTemplatedSms, send, vendorFirstName  tests: approval-stage, deposit-paid-who-to-pay, estimate-sms, qb-sync-sliced
logAndCollectError  L17967-17974  function async  calls: logTelemetry  tests: deposit-paid-who-to-pay, pay-run, payables-old-unpaid-and-vendor-desc, qb-sync-sliced (+4)
depositSweepSurface  L17980-18013  function async  calls: alertDebounceOk, logTelemetry, setConfigKey, sendSMS  tests: deposit-paid-who-to-pay
depositSweepSkipSet  L18025-18028  function  tests: deposit-paid-who-to-pay
processDepositPaidSweep  L18029-18088  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes  calls: fetchConfig, logAndCollectError, depositSweepSkipSet, fetchTab, paymentMilestonesTab, softFail, sheetsQuotaBusyError, logTelemetry, qbAccessToken, depositSweepSurface, scopeDepositInvoiceId, classifyMissingDeposit (+2)  tests: deposit-paid-who-to-pay, estimate-sms, money-proposals-qb-link-failure-reports, qb-sync-sliced (+1)
flagEstimate  L18090-18109  function async  tabs: Estimates, Work_Orders  calls: json, fetchTabs, addonEstimateActionBlock, findWO, ensureColumns, updateRow, setApprovalStage, notifyVendorTemplated  tests: estimate-sms, scope-return-to-wo, vendor-additional-work
estimateNeedsInfo  L18110-18110  arrow  calls: flagEstimate
estimateDecline  L18111-18111  arrow  calls: flagEstimate
setApprovalStage  L18121-18139  function async  tabs: Scopes, Work_Orders  calls: ensureColumns, findWO, fetchTab, updateWOFields, updateRow  tests: approval-stage, deposit-paid-who-to-pay, estimate-skip-vendor-sms, estimate-translation (+5)
backfillApprovalStage  L18146-18189  function async  tabs: Estimates, Scopes, Work_Orders  calls: fetchTab, ensureColumns, updateWOFields, updateRow, json  tests: approval-stage
unapproveEstimate  L18191-18234  function async  tabs: Estimates, Vendors  calls: json, fetchTab, sheetsRequest, col, setApprovalStage, translateForVendorDetailed, sendSMS, logSMS  tests: approval-stage, vendor-translation, withdraw-approval
addonEstimateActionBlock  L18239-18247  function  tests: estimate-skip-vendor-sms, scope-return-to-wo, vendor-additional-work
approveEstimate  L18248-18290  function async  tabs: Estimates, Work_Orders  calls: json, fetchTabs, addonEstimateActionBlock, findWO, sheetsRequest, setApprovalStage, notifyVendorTemplated, logTelemetry  tests: approval-stage, estimate-skip-vendor-sms, estimate-sms, scope-return-to-wo (+4)
depositApprove  L18310-18439  function async  tabs: Estimates, Properties, Units, Vendors, Work_Orders  calls: json, money2, fetchTab, findWO, woDepositEstimateCap, logTelemetry, fetchConfig, instantFeeConfig, instantPayEnabled, vendorBillAdjustments, softFail, qbAccessToken (+7)  tests: json-cells-gate-failure-reports, wo-deposit
depositClear  L18445-18472  function async  tabs: Work_Orders  calls: json, fetchTab, findWO, qbAccessToken, qbDeleteBillSafe, ensureColumns, updateWOFields  tests: wo-deposit
depositLink  L18481-18568  function async  tabs: Estimates, Invoice_Review, Payment_Milestones, Scope_Signatures, Vendor_Bills, Vendors, Work_Orders  calls: json, paymentMilestonesTab, scopeSigTab, fetchTab, findWO, qbAccessToken, qbApi, qbFault, money2, woDepositEstimateCap, ensureColumns, updateWOFields (+2)  tests: milestone-amount-and-deposit-link, vendor-backcharge
backchargeTab  L18599-18604  function async  tabs: Vendor_Backcharges  calls: ensureTab, ensureColumns
backchargeRound  L18606-18606  function
backchargeLineDescription  L18609-18615  function  calls: backchargeRound  tests: vendor-backcharge
planBackchargeLines  L18620-18641  function  calls: backchargeRound, backchargeLineDescription  tests: vendor-backcharge
backchargeCredits  L18645-18648  function  calls: backchargeLineDescription  tests: vendor-backcharge
backchargeRowsFor  L18652-18661  function async  tabs: Vendor_Backcharges  calls: backchargeTab, fetchTab  tests: vendor-backcharge
backchargeStuckWarnings  L18662-18664  function
backchargeBillState  L18668-18675  function  tests: vendor-backcharge
backchargeWriteVerified  L18680-18702  function async  tabs: Vendor_Backcharges  calls: backchargeTab, logAndCollectError, updateRow, fetchTab
backchargeClaim  L18703-18710  function async  calls: backchargeWriteVerified  tests: vendor-backcharge
backchargeRelease  L18711-18715  function async  calls: backchargeWriteVerified
backchargeMarkApplied  L18719-18745  function async  tabs: Vendor_Backcharges  calls: backchargeTab, logAndCollectError, updateRow, fetchTab  tests: vendor-backcharge
backchargeFailureText  L18746-18746  function
backchargeList  L18749-18757  function async  tabs: Vendor_Backcharges  calls: json, backchargeTab, fetchTab  tests: vendor-backcharge
backchargeAdd  L18760-18853  function async  tabs: Invoice_Review, Time_Entries, Vendor_Backcharges, Vendor_Bills, Vendors, Work_Orders  calls: json, backchargeTab, fetchTabs, findWO, backchargeRound, findRecentDuplicate, addRow, fetchTab, updateRow, logAndCollectError, backchargeFailureText, backchargeBillState  tests: vendor-backcharge
backchargeVoid  L18856-18888  function async  tabs: Time_Entries, Vendor_Backcharges  calls: json, backchargeTab, fetchTab, updateRow, logAndCollectError, backchargeFailureText  tests: vendor-backcharge
addEstimateVersion  L18890-18974  function async  tabs: Estimates, Vendors, Work_Orders  calls: json, bidGroupWriteBlock, fetchTab, findRecentDuplicate, estimateLineItemsCanonical, findWO, softFail, vendorWantsSpanish, translateText, estimateEnglishFields, ensureColumns, addRow (+6)  tests: approval-stage, estimate-sms, estimate-translation, milestone-amount-and-deposit-link (+5)
backchargeResolve  L18978-19005  function async  tabs: Vendor_Backcharges  calls: json, backchargeTab, fetchTab, backchargeWriteVerified, backchargeRelease, backchargeFailureText, softFail  tests: vendor-backcharge
backchargeApplyToQb  L19011-19079  function async  tabs: Invoice_Review, Vendor_Backcharges  calls: json, backchargeTab, fetchTabs, backchargeBillState, qbAccessToken, qbApi, qbFault, planBackchargeLines, backchargeRound, backchargeClaim, backchargeRelease, backchargeFailureText (+2)  tests: vendor-backcharge
getPricingConfig  L19092-19096  function async  calls: softFail, fetchConfig  tests: auth-session-pin-failure-reports, scope-variants
calcTieredEstimate  L19105-19116  function  tests: pricing-model, scope-addons, scope-core, scope-price-override (+2)
haversineKm  L19121-19121  function
nearbyRadiusKm  L19122-19122  function
listNearbyWOs  L19124-19147  function async  tabs: Properties, Tenants, Vendors, Work_Orders  calls: json, fetchTabs, fetchConfig, nearbyRadiusKm, haversineKm, isTenantCurrent
geocodeProperty  L19149-19155  function async  calls: json
clusterSuggestions  L19157-19167  function async  tabs: Properties  calls: json, fetchTab, haversineKm  tests: nearby-wos
savePropertyClusters  L19169-19182  function async  calls: json, sheetsRequest
importKeyRegistry  L19186-19219  function async  tabs: Properties, Units  calls: json, getAccessToken, fetchTab, sheetsRequest, set
generateEstimateText  L19223-19248  function async  tabs: Estimates  calls: json, getPricingConfig, calcTieredEstimate, fetchTab, parseJsonCell, softFail, englishOnly, anthropicMessages, aiCreditIsPausedError, aiCreditPausedJson  tests: estimate-translation, json-cells-money-failure-reports
logWOAudit  L19251-19253  function async  calls: logWOAuditMany  tests: after-photo-skip, fix-check, qb-sync-sliced, send-failure-reports (+10)
logWOAuditMany  L19267-19290  function async  tabs: WO_Audit  calls: ensureColumns, sheetsRequest, nextSafeId  tests: scope-return-to-wo, wo-bulk-void, wo-combine, wo-duplicate (+2)
logMessageAudit  L19294-19300  function async  calls: logWOAuditMany  tests: mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms, send-failure-reports (+7)
getWOAudit  L19302-19321  function async  tabs: WO_Audit  calls: json, fetchTab, ownerAuditView, logTelemetry  tests: wo-max-price
translateToEnglish  L19323-19329  function async  calls: anthropicMessages, aiFailOpenNote  tests: wo-duplicate
translatePromptText  L19337-19340  function  tests: selftest-ai-eval, vendor-translation
translateText  L19341-19347  function async  calls: anthropicMessages, translatePromptText, aiFailOpenNote  tests: scope-addons, selftest-ai-eval, send-failure-reports, vendor-translation
vendorWantsSpanish  L19358-19358  function  tests: estimate-translation, fewer-sheets-reads, vendor-description-spanish, vendor-translation (+1)
extractPreservedTokens  L19363-19370  function  tests: vendor-translation
preservedTokensIntact  L19371-19374  function  calls: extractPreservedTokens  tests: vendor-translation
htmlTagSkeleton  L19375-19375  function  tests: vendor-translation
plausiblyNonEnglish  L19378-19386  function  tests: estimate-translation, push-approve-first, scope-return-to-wo, wo-push-to-scope (+1)
englishOnly  L19390-19395  function  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+7)
translateBatchToEnglish  L19398-19417  function async  calls: anthropicMessages, aiCreditIsPausedError  tests: estimate-translation, push-approve-first, scope-return-to-wo, wo-push-to-scope
estimateEnglishFields  L19422-19438  function async  calls: plausiblyNonEnglish, translateBatchToEnglish  tests: estimate-translation
estimateLinesEnglish  L19443-19451  function  calls: englishOnly  tests: estimate-translation, push-approve-first, scope-return-to-wo, wo-push-to-scope
translateForVendorDetailed  L19455-19467  function async  calls: vendorWantsSpanish, translateText, preservedTokensIntact, htmlTagSkeleton  tests: mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms, sms-cost-d16 (+5)
translateForVendor  L19468-19468  function async  calls: translateForVendorDetailed  tests: vendor-translation, wo-share-send
translateVendorEmail  L19473-19478  function async  calls: vendorWantsSpanish, translateForVendorDetailed  tests: vendor-translation
addWONote  L19482-19537  function async  tabs: Owners, Properties, Vendors, Work_Orders  calls: json, fetchTab, findWO, translateToEnglish, updateWOFields, logWOAudit, fetchConfig, sendSMS, softFail, fetchTabs, logSMS  tests: tenant-note-notify
ownerUpdateWO  L19541-19561  function async  tabs: Properties, Work_Orders  calls: json, ensureColumns, fetchTabs, findWO, updateRow, logWOAuditMany  tests: managed-by
adminUpdateWO  L19563-19601  function async  tabs: Owners, Properties, Units, Work_Orders  calls: json, fetchTab, ensureColumns, updateRow, logWOAuditMany, fetchTabs, propUnitText, smsGatedSend, softFail  tests: managed-by
appendDescription  L19603-19613  function async  tabs: Properties, Work_Orders  calls: json, fetchTabs, findWO, updateWOFields, logWOAudit
setTenantVisibility  L19615-19624  function async  tabs: Work_Orders  calls: json, fetchTab, updateRow, logWOAuditMany
dayBefore  L19648-19654  function  tests: turnover
nextTurnoverGroupId  L19656-19663  function  tests: turnover
createTurnoverWOs  L19669-19727  function async  tabs: Units, Work_Orders  calls: json, fetchTabs, nextTurnoverGroupId, dayBefore, createWorkOrder, ensureColumns, updateWOFields, logTelemetry  tests: turnover
startTurnoverManual  L19731-19733  function async  calls: createTurnoverWOs  tests: turnover
scheduleMoveOutWithTurnover  L19740-19762  function async  tabs: Tenants  calls: json, fetchTab, ensureColumns, updateRow, createTurnoverWOs  tests: turnover
releaseTurnoverCleaningIfReady  L19765-19776  function async  tabs: Work_Orders  calls: fetchTab, updateWOFields, logTelemetry  tests: turnover, wo-duplicate
releaseTurnoverByDate  L19780-19789  function async  tabs: Work_Orders  calls: fetchTab, updateWOFields, logTelemetry  tests: scheduler, turnover
bulkAssignMasterKey  L19793-19802  function async  tabs: Properties  calls: json, sheetsRequest, col
fetchMasterKeyHolders  L19814-19817  function async  tabs: Master_Key_Holders  calls: fetchTab, isMissingTabError  tests: fewer-sheets-reads, sheets-quota-stale-serve
setMasterKeyHolder  L19819-19827  function async  tabs: Master_Key_Holders  calls: json, fetchMasterKeyHolders, updateRow, addRow
listWOTemplates  L19829-19833  function async  tabs: WO_Templates  calls: fetchTab, json
listMaterials  L19835-19842  function async  tabs: Materials, Properties, Work_Orders  calls: fetchTab, json
findDriveFolder  L19846-19851  function async  tests: drive-property-folder
createDriveFolder  L19853-19856  function async  tests: drive-property-folder
findOrCreateFolder  L19858-19861  function async  calls: findDriveFolder, createDriveFolder  tests: drive-property-folder
driveStdFileName  L19868-19881  function  tests: drive-std-filename
drivePropertyFolder  L19885-19927  function async  tabs: Properties, Work_Orders  calls: fetchTabs, findWO, logTelemetry, softFail, findOrCreateFolder, findDriveFolder, createDriveFolder, ensureColumns, updateRowVerified  tests: drive-property-folder
uploadFileToDrive  L19929-19937  function async
updateWOField  L19939-19947  function async  tabs: Work_Orders  calls: sheetsRequest, idColIndex  tests: estimate-translation
updateOwnerBilling  L19954-19960  function async  tabs: Owners  calls: json, updateRow
getOwnerBilling  L19962-19966  function async  tabs: Owners  calls: json, fetchTab
adminMigrateTrades  L19998-20033  function async  calls: fetchTab, isMissingTabError, resolveTrade, updateRow, json
adminOwnerToUser  L20055-20159  function async  tabs: Owner_Users, Owners  calls: json, fetchTabs, qbOwnerDisplayName, fetchTab, isMissingTabError, addRow, updateRow
adminDuplicateOwners  L20161-20206  function async  tabs: Owners  calls: fetchTab, qbNormName, qbOwnerDisplayName, json, isMissingTabError
contactDupName  L20224-20224  function  tests: contact-dedup-finder
contactDupPhone  L20225-20225  function  calls: normalizePhone  tests: contact-dedup-finder
contactDupGroups  L20226-20237  function  calls: keyOf, contactDupPhone, contactDupName, nameOf  tests: contact-dedup-finder
adminDuplicateContacts  L20238-20288  function async  calls: json, fetchTabs, reportFailure, demoHide, contactDupName, nameOf, contactDupGroups, contactDupPhone  tests: contact-dedup-finder
adminMergeOwner  L20291-20355  function async  tabs: Owners  calls: json, fetchTab, qbNormName, qbOwnerDisplayName, isMissingTabError, updateRow  tests: property-duplicate-sweep
dupIgnorePairs  L20368-20375  function  calls: dupPairKey  tests: property-duplicate-sweep
dupPairKey  L20376-20376  function  tests: property-duplicate-sweep
propertySweepRedact  L20378-20385  function  tests: property-duplicate-sweep
propertySweepKeeper  L20388-20398  function  tests: property-duplicate-sweep
propertyDuplicateSweep  L20400-20462  function  calls: idColIndex, ppStr, demoIsDemoRow, propertyRefTargets, propertyRefTargetsCell, propertySweepRedact, ppMergeView, propertyMergePlan, qbNormAddress, dupPairKey, propertySweepKeeper  tests: property-duplicate-sweep
adminDuplicateProperties  L20463-20477  function async  tabs: Config, Properties  calls: propertyMergeLoad, propertyDuplicateSweep, dupIgnorePairs, ppFail, json  tests: property-duplicate-sweep
adminDuplicatePropertiesIgnore  L20481-20513  function async  tabs: Properties  calls: json, fetchTab, ppStr, sheetsRequest, dupPairKey, dupIgnorePairs, setConfigKey, ppFail, ppAudit  tests: property-duplicate-sweep
adminMergePropertyRetired  L20519-20525  function async  calls: logTelemetry, ppStr, json  tests: property-duplicate-sweep
adminFixStaleTenants  L20527-20587  function async  tabs: Tenants, Units, Work_Orders  calls: fetchTabs, json, updateRow, fetchTab, isTenantCurrent
PIN_FORMAT_OK  L20599-20599  arrow
adminFixPins  L20601-20619  function async  tabs: Owner_Users, Owners, Tenants, Vendors  calls: sheetsRequest, normalizePhone, PIN_FORMAT_OK, generatePIN, addRow, json
adminReformatSheets  L20621-20639  function async  calls: sheetsRequest, normalizePhone, generatePIN, json
testDriveAccess  L20641-20655  function async  calls: getAccessToken, json
adminDriveFileCheck  L20664-20695  function async  calls: json, getAccessToken  tests: drive-file-check
createUploadSession  L20697-20741  function async  calls: getAccessToken, json, drivePropertyFolder, driveStdFileName, findOrCreateFolder  tests: drive-std-filename, fix-check, shared-link-file-type
logAttachment  L20746-20763  function async  tabs: Attachments  calls: ensureColumns, softFail, addRow, getAccessToken, driveShareAnyone, updateWOField, json  tests: bg-upload-server, drive-std-filename, fix-check, vendor-additional-work
ensureUploadTabs  L20781-20789  function async  tabs: Upload_Intents  calls: sheetsRequest, ensureColumns
uploadClean  L20791-20791  function
uploadSplitIds  L20792-20792  function
uploadFields  L20795-20811  function  calls: uploadClean
uploadDeny  L20813-20816  function async  calls: logTelemetry, json
uploadCallerGuard  L20818-20830  function async  tabs: Work_Orders  calls: uploadDeny, findWO, fetchTab, vendorOwnsWO, vendorWasHelperOn, helperVendorsOn, vendorWriteDeny, helperWriteLockReason
uploadFail  L20831-20835  function async  calls: logTelemetry, uploadClean, json
uploadIntentJson  L20836-20838  function  calls: json
uploadIntentCreate  L20839-20848  function async  tabs: Upload_Intents  calls: addRow
uploadIntentRoute  L20851-20867  function async  tabs: Upload_Intents, Work_Orders  calls: uploadFields, json, uploadCallerGuard, findWO, fetchTab, ensureUploadTabs, uploadDeny, uploadIntentJson, uploadIntentCreate, uploadFail
uploadAppendTrashPhotos  L20871-20900  function async  tabs: Trash_Visits  calls: invalidateTabCache, fetchTab, uploadSplitIds, updateRowVerified, logTelemetry
uploadWriteDraftMarker  L20904-20915  function async  tabs: Upload_Intents  calls: invalidateTabCache, fetchTab, logTelemetry, uploadIntentCreate
