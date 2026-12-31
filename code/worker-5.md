# worker-5 - worker.js lines 17292-20860
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

billDraftAt  L17292-17292  function  calls: billDraftMarks  tests: fewer-sheets-reads
billDraftMarkSet  L17293-17293  function  calls: billDraftMarks
billDraftClean  L17295-17303  function
billDraftCtx  L17304-17311  function async  tabs: Vendors, Work_Orders  calls: json, fetchTabs, findWO, billDraftScope, vendorIsInHouse
billDraftRow  L17312-17317  function async  tabs: Bill_Drafts  calls: invalidateTabCache, fetchTab, isMissingTabError
billDraftLive  L17318-17318  function
billDraftMark  L17319-17329  function async  tabs: Bill_Drafts, Work_Orders  calls: ensureColumns, invalidateTabCache, findWO, fetchTab, billDraftMarkSet, updateWOFields, billDraftAt
billDraftGet  L17331-17343  function async  calls: billDraftCtx, billDraftRow, billDraftLive, json, sheetsQuotaBusyError, softFail
billDraftSave  L17344-17369  function async  tabs: Bill_Drafts  calls: billDraftClean, json, billDraftCtx, ensureTab, billDraftRow, billDraftLive, updateRowVerified, addRow, billDraftMark, sheetsQuotaBusyError, softFail  tests: invoice-drafts
billDraftClear  L17370-17376  function async  tabs: Bill_Drafts  calls: billDraftCtx, billDraftRow, billDraftLive, updateRowVerified, billDraftAt, billDraftMark
billDraftDelete  L17377-17385  function async  calls: billDraftClear, json, sheetsQuotaBusyError, softFail
billDraftDone  L17387-17398  function async  tabs: Work_Orders  calls: findWO, fetchTab, billDraftMarks, billDraftClear, softFail  tests: invoice-drafts
addVendorBillStandalone  L17414-17473  function async  tabs: Properties, Vendor_Bills, Vendors  calls: json, fetchTabs, vendorHasBillingPropertyAccess, computeStandaloneBillTotals, ensureColumns, findRecentDuplicate, addRow
vendorRequestPropertyAccess  L17481-17510  function async  tabs: Properties, Vendor_Access_Requests, Vendors  calls: json, fetchTabs, ensureColumns, addRow, getConfig, sendSMS, softFail  tests: auth-session-pin-failure-reports
listVendorAccessRequests  L17515-17524  function async  tabs: Vendor_Access_Requests  calls: fetchTab, json
vendorAccessRequestApprove  L17531-17566  function async  tabs: Vendor_Access_Requests, Vendors  calls: json, fetchTab, updateRow, ensureColumns, softFail  tests: auth-session-pin-failure-reports
editVendorBillReceipts  L17593-17660  function async  tabs: Invoice_Review, Vendor_Bills  calls: json, fetchTab, ensureColumns, updateRow, softFail, logWOAudit  tests: money-receipts-qb-failure-reports
vendorBillsOut  L17665-17665  function  calls: scrubPortalMoney  tests: portal-money-firewall
listVendorBills  L17666-17687  function async  tabs: Vendor_Bills  calls: fetchTab, json, vendorBillsOut, sheetsQuotaBusyError, softFail  tests: portal-money-firewall, sheets-quota-stale-serve
vendorBillsTruckStock  L17695-17712  function async  tabs: Properties, Vendor_Bills, Vendors, Work_Orders  calls: fetchTabs, json
moveVendorBillToNewWO  L17727-17849  function async  tabs: Attachments, Vendor_Bills, Work_Orders  calls: json, fetchTab, findWO, createWorkOrder, woIsSilent, woMuteList, woHiddenFromOwner, updateWOFields, updateRow, softFail, logWOAuditMany, logTelemetry  tests: money-proposals-qb-link-failure-reports
setVendorBillPendingInfo  L17871-17901  function async  tabs: Vendor_Bills  calls: json, ensureColumns, fetchTab, updateRow, logWOAudit  tests: pending-info
unapproveInvoiceReview  L17903-17943  function async  tabs: Invoice_Review, Vendor_Bills  calls: json, fetchTab, updateRow  tests: pending-info, withdraw-approval
qbUndoSend  L17966-18075  function async  tabs: Invoice_Review, Vendor_Bills, Vendor_Loan_Ledger  calls: json, fetchTab, unapproveInvoiceReview, qbAccessToken, qbApi, qbFault, qbTxnSafeToDelete, qbDeleteInvoiceSafe, qbDeleteBillSafe, updateRow, softFail, qbProposalRevert (+3)  tests: money-receipts-qb-failure-reports, proposal-netting-instant-fee
vendorWorkWithoutBill  L18085-18131  function  calls: live  tests: vendor-work-needs-bill
vendorWorkData  L18133-18138  function async  tabs: Estimates, Scope_Signatures, Scopes, Time_Entries, Vendor_Bills, Vendors  calls: fetchTabs, isMissingTabError, fetchTab  tests: vendor-work-needs-bill
vendorUnbilledMessage  L18139-18142  function  tests: vendor-work-needs-bill
vendorUnbilledBlock  L18144-18154  function async  calls: vendorWorkData, softFail, vendorWorkWithoutBill, vendorUnbilledMessage  tests: vendor-work-needs-bill
approveInvoiceReview  L18156-18331  function async  tabs: Invoice_Review, Vendor_Bills  calls: json, fetchTab, vendorBillBillable, bidGroupWriteBlock, softFail, vendorUnbilledBlock, ensureColumns, updateRow, scopeCoveringSignatureForWO, nonBillingReceiptIdsAmong, resolveApprovalPad, sameCents (+3)  tests: instant-fee-pad-credit-sweep, invoice-no-bill, money-receipts-qb-failure-reports, pending-info (+5)
approveInvoiceReviewBulk  L18349-18467  function async  tabs: Invoice_Review, Receipts, Scope_Signatures, Scopes, Vendor_Bills  calls: json, ensureColumns, sheetsRequest, idColIndex, nextSafeId, isMissingTabError, fetchTab, scopeCoveringSignature, nonBillingReceiptIdsAmong, sameCents, vendorUnbilledBlock, vendorBillBillable (+1)  tests: invoice-review-bulk, receipt-customer-card-nonbilling, vendor-work-needs-bill
estimateLineItemsCanonical  L18472-18474  function  tests: estimate-translation
retranslateEstimate  L18480-18496  function async  tabs: Estimates  calls: fetchTab, json, parseJsonCell, estimateEnglishFields, ensureColumns, updateRow, logTelemetry  tests: estimate-translation, json-cells-money-failure-reports
listEstimates  L18498-18504  function async  tabs: Estimates  calls: json, fetchTab
getAdminSmsRecipient  L18523-18526  function async  calls: fetchConfig, softFail  tests: fix-check
woLocationText  L18529-18542  function async  tabs: Properties, Units, Work_Orders  calls: propUnitText, fetchTab, findWO, logTelemetry  tests: proposal-netting-instant-fee
sendTemplatedSms  L18543-18561  function async  calls: getMessageTemplate, woLocationText, renderTemplate, getAdminSmsRecipient, smsGatedSend, softFail, logTelemetry  tests: deposit-paid-who-to-pay, estimate-sms, helper-vendors, job-label (+7)
fmtMoney  L18562-18562  arrow  tests: estimate-sms
vendorFirstName  L18563-18563  arrow  tests: deposit-paid-who-to-pay, scope-addons, vendor-assign-email
estimateSmsContext  L18564-18570  function async  tabs: Properties, Vendors, Work_Orders  calls: fetchTab, findWO  tests: deposit-paid-who-to-pay, scope-addons
notifyVendorTemplated  L18571-18577  function async  calls: estimateSmsContext, sendTemplatedSms, vendorFirstName, scopeTradeTidy  tests: estimate-skip-vendor-sms, push-approve-first, queue-v2, queue-v3 (+4)
estimatesAwaitingDecision  L18581-18604  function  tests: estimate-sms, scheduler
etDateString  L18605-18605  function  tests: deposit-paid-who-to-pay, estimate-sms, gemini-scout-import, payables-old-unpaid-and-vendor-desc (+8)
processEstimateReminders  L18609-18631  function async  tabs: Estimates, Properties, Units, Vendors, Work_Orders  calls: etHour, fetchConfig, softFail, etDateString, fetchTab, estimatesAwaitingDecision, setConfigKey, propUnitText, fmtMoney, sendTemplatedSms  tests: estimate-sms, scheduler, send-failure-reports
firstMilestoneForSignature  L18633-18638  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, who-to-pay-clearing, who-to-pay-duplicate-guard
depositMilestoneForSignature  L18641-18644  function  calls: firstMilestoneForSignature  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, vendor-work-needs-bill, who-to-pay-clearing (+1)
resolveScopeDepositInvoice  L18648-18656  function  calls: firstMilestoneForSignature, depositMilestoneForSignature  tests: deposit-paid-who-to-pay
classifyMissingDeposit  L18660-18666  function  tests: deposit-paid-who-to-pay
scopeDepositInvoiceId  L18670-18679  function async  tabs: Payment_Milestones, Scope_Signatures  calls: fetchTab, paymentMilestonesTab, resolveScopeDepositInvoice  tests: deposit-paid-who-to-pay
claimDepositTextMarker  L18688-18694  function async  calls: sheetsRequest, setConfigKey  tests: deposit-paid-who-to-pay
scopeDepositPaidTransition  L18695-18735  function async  tabs: Scopes  calls: fetchTab, scopeDepositInvoiceId, invalidateTabCache, setApprovalStage, claimDepositTextMarker, logAndCollectError, estimateSmsContext, scopeJobToken, sendTemplatedSms, why, send, vendorFirstName  tests: approval-stage, deposit-paid-who-to-pay, estimate-sms, qb-sync-sliced
logAndCollectError  L18738-18745  function async  calls: logTelemetry  tests: deposit-paid-who-to-pay, pay-run, payables-old-unpaid-and-vendor-desc, qb-sync-sliced (+5)
scopeAutoBillParseMarker  L18757-18761  function  tests: scope-auto-bill
scopeAutoBillMarkerDecision  L18764-18770  function  calls: scopeAutoBillParseMarker  tests: scope-auto-bill
qbSendInvoiceEmail  L18773-18784  function async  calls: qbBase  tests: scope-auto-bill
scopeAutoBillGuarded  L18786-18797  function async  calls: scopeAutoBillUpfront, softFail  tests: scope-addons, scope-auto-bill
scopeAutoBillUpfront  L18801-18917  function async  tabs: Payment_Milestones, Properties  calls: softFail, updateRow, fail, sheetsRequest, setConfigKey, fetchConfig, depositSweepSkipSet, invalidateTabCache, fetchTab, ensureColumns, clean, demoRegistry (+5)  tests: deposit-paid-who-to-pay, scope-auto-bill
depositSweepSurface  L18923-18956  function async  calls: alertDebounceOk, logTelemetry, setConfigKey, sendSMS  tests: deposit-paid-who-to-pay
depositSweepSkipSet  L18968-18971  function  tests: deposit-paid-who-to-pay, scope-auto-bill
processDepositPaidSweep  L18972-19044  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes  calls: fetchConfig, logAndCollectError, depositSweepSkipSet, fetchTab, paymentMilestonesTab, softFail, sheetsQuotaBusyError, logTelemetry, qbAccessToken, depositSweepSurface, scopeDepositInvoiceId, scopeAutoBillUpfront (+3)  tests: deposit-paid-who-to-pay, estimate-sms, money-proposals-qb-link-failure-reports, qb-sync-sliced (+1)
flagEstimate  L19046-19065  function async  tabs: Estimates, Work_Orders  calls: json, fetchTabs, addonEstimateActionBlock, findWO, ensureColumns, updateRow, setApprovalStage, notifyVendorTemplated  tests: estimate-sms, scope-return-to-wo, vendor-additional-work
estimateNeedsInfo  L19066-19066  arrow  calls: flagEstimate
estimateDecline  L19067-19067  arrow  calls: flagEstimate
setApprovalStage  L19077-19095  function async  tabs: Scopes, Work_Orders  calls: ensureColumns, findWO, fetchTab, updateWOFields, updateRow  tests: approval-stage, deposit-paid-who-to-pay, estimate-skip-vendor-sms, estimate-translation (+6)
backfillApprovalStage  L19102-19145  function async  tabs: Estimates, Scopes, Work_Orders  calls: fetchTab, ensureColumns, updateWOFields, updateRow, json  tests: approval-stage
unapproveEstimate  L19147-19190  function async  tabs: Estimates, Vendors  calls: json, fetchTab, sheetsRequest, col, setApprovalStage, translateForVendorDetailed, sendSMS, logSMS  tests: approval-stage, vendor-translation, withdraw-approval
addonEstimateActionBlock  L19195-19203  function  tests: estimate-skip-vendor-sms, scope-return-to-wo, vendor-additional-work, vendor-work-needs-bill
approveEstimate  L19204-19252  function async  tabs: Estimates, Work_Orders  calls: json, fetchTabs, addonEstimateActionBlock, findWO, sheetsRequest, setApprovalStage, notifyVendorTemplated, vendorPortalLink, logTelemetry  tests: approval-stage, estimate-skip-vendor-sms, estimate-sms, scope-return-to-wo (+5)
depositApprove  L19272-19401  function async  tabs: Estimates, Properties, Units, Vendors, Work_Orders  calls: json, money2, fetchTab, findWO, woDepositEstimateCap, logTelemetry, fetchConfig, instantFeeConfig, instantPayEnabled, vendorBillAdjustments, softFail, qbAccessToken (+7)  tests: json-cells-gate-failure-reports, wo-deposit
depositClear  L19407-19434  function async  tabs: Work_Orders  calls: json, fetchTab, findWO, qbAccessToken, qbDeleteBillSafe, ensureColumns, updateWOFields  tests: wo-deposit
depositLink  L19443-19530  function async  tabs: Estimates, Invoice_Review, Payment_Milestones, Scope_Signatures, Vendor_Bills, Vendors, Work_Orders  calls: json, paymentMilestonesTab, scopeSigTab, fetchTab, findWO, qbAccessToken, qbApi, qbFault, money2, woDepositEstimateCap, ensureColumns, updateWOFields (+2)  tests: milestone-amount-and-deposit-link, vendor-backcharge
backchargeTab  L19561-19566  function async  tabs: Vendor_Backcharges  calls: ensureTab, ensureColumns
backchargeRound  L19568-19568  function
backchargeLineDescription  L19571-19577  function  calls: backchargeRound  tests: vendor-backcharge
planBackchargeLines  L19582-19603  function  calls: backchargeRound, backchargeLineDescription  tests: vendor-backcharge
backchargeCredits  L19607-19610  function  calls: backchargeLineDescription  tests: vendor-backcharge
backchargeRowsFor  L19614-19623  function async  tabs: Vendor_Backcharges  calls: backchargeTab, fetchTab  tests: vendor-backcharge
backchargeStuckWarnings  L19624-19626  function
backchargeBillState  L19630-19637  function  tests: vendor-backcharge
backchargeWriteVerified  L19642-19664  function async  tabs: Vendor_Backcharges  calls: backchargeTab, logAndCollectError, updateRow, fetchTab
backchargeClaim  L19665-19672  function async  calls: backchargeWriteVerified  tests: vendor-backcharge
backchargeRelease  L19673-19677  function async  calls: backchargeWriteVerified
backchargeMarkApplied  L19681-19707  function async  tabs: Vendor_Backcharges  calls: backchargeTab, logAndCollectError, updateRow, fetchTab  tests: vendor-backcharge
backchargeFailureText  L19708-19708  function
backchargeList  L19711-19719  function async  tabs: Vendor_Backcharges  calls: json, backchargeTab, fetchTab  tests: vendor-backcharge
backchargeAdd  L19722-19815  function async  tabs: Invoice_Review, Time_Entries, Vendor_Backcharges, Vendor_Bills, Vendors, Work_Orders  calls: json, backchargeTab, fetchTabs, findWO, backchargeRound, findRecentDuplicate, addRow, fetchTab, updateRow, logAndCollectError, backchargeFailureText, backchargeBillState  tests: vendor-backcharge
backchargeVoid  L19818-19850  function async  tabs: Time_Entries, Vendor_Backcharges  calls: json, backchargeTab, fetchTab, updateRow, logAndCollectError, backchargeFailureText  tests: vendor-backcharge
addEstimateVersion  L19852-19936  function async  tabs: Estimates, Vendors, Work_Orders  calls: json, bidGroupWriteBlock, fetchTab, findRecentDuplicate, estimateLineItemsCanonical, findWO, softFail, vendorWantsSpanish, translateText, estimateEnglishFields, ensureColumns, addRow (+6)  tests: approval-stage, estimate-sms, estimate-translation, milestone-amount-and-deposit-link (+5)
backchargeResolve  L19940-19967  function async  tabs: Vendor_Backcharges  calls: json, backchargeTab, fetchTab, backchargeWriteVerified, backchargeRelease, backchargeFailureText, softFail  tests: vendor-backcharge
backchargeApplyToQb  L19973-20041  function async  tabs: Invoice_Review, Vendor_Backcharges  calls: json, backchargeTab, fetchTabs, backchargeBillState, qbAccessToken, qbApi, qbFault, planBackchargeLines, backchargeRound, backchargeClaim, backchargeRelease, backchargeFailureText (+2)  tests: vendor-backcharge
getPricingConfig  L20054-20058  function async  calls: softFail, fetchConfig  tests: auth-session-pin-failure-reports, scope-variants
calcTieredEstimate  L20067-20078  function  tests: pricing-model, scope-addons, scope-core, scope-price-override (+2)
haversineKm  L20083-20083  function
nearbyRadiusKm  L20084-20084  function
vendorJobAll  L20092-20115  function async  tabs: Attachments, Estimates, Properties, Receipts, Tenants, Time_Entries, Vendor_Bills, Vendors, Work_Orders  calls: json, fetchTabs, woKeyedReadDenied, vendorOwnsWO, findWO, fetchTab, getAttachments, listTimeEntries, listReceipts, listVendorBills, listEstimates, listNearbyWOs
listNearbyWOs  L20116-20139  function async  tabs: Properties, Tenants, Vendors, Work_Orders  calls: json, fetchTabs, fetchConfig, nearbyRadiusKm, haversineKm, isTenantCurrent  tests: config-cache
geocodeProperty  L20141-20147  function async  calls: json
clusterSuggestions  L20149-20159  function async  tabs: Properties  calls: json, fetchTab, haversineKm  tests: nearby-wos
savePropertyClusters  L20161-20174  function async  calls: json, sheetsRequest
importKeyRegistry  L20178-20211  function async  tabs: Properties, Units  calls: json, getAccessToken, fetchTab, sheetsRequest, set
generateEstimateText  L20215-20240  function async  tabs: Estimates  calls: json, getPricingConfig, calcTieredEstimate, fetchTab, parseJsonCell, softFail, englishOnly, anthropicMessages, aiCreditIsPausedError, aiCreditPausedJson  tests: estimate-translation, json-cells-money-failure-reports
logWOAudit  L20243-20245  function async  calls: logWOAuditMany  tests: after-photo-skip, checklist-merge, fix-check, qb-sync-sliced (+12)
logWOAuditMany  L20259-20282  function async  tabs: WO_Audit  calls: ensureColumns, sheetsRequest, nextSafeId  tests: scope-return-to-wo, wo-bulk-void, wo-combine, wo-duplicate (+2)
logMessageAudit  L20286-20292  function async  calls: logWOAuditMany  tests: mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms, push-first (+8)
getWOAudit  L20294-20313  function async  tabs: WO_Audit  calls: json, fetchTab, ownerAuditView, logTelemetry  tests: wo-max-price
translateToEnglish  L20315-20321  function async  calls: anthropicMessages, aiFailOpenNote  tests: wo-duplicate
translatePromptText  L20329-20332  function  tests: selftest-ai-eval, vendor-translation
translateText  L20333-20339  function async  calls: anthropicMessages, translatePromptText, aiFailOpenNote  tests: scope-addons, selftest-ai-eval, send-failure-reports, shared-bill-scope (+1)
vendorWantsSpanish  L20350-20350  function  tests: estimate-translation, fewer-sheets-reads, vendor-description-spanish, vendor-translation (+1)
extractPreservedTokens  L20355-20362  function  tests: vendor-translation
preservedTokensIntact  L20363-20366  function  calls: extractPreservedTokens  tests: vendor-translation
htmlTagSkeleton  L20367-20367  function  tests: vendor-translation
plausiblyNonEnglish  L20370-20379  function  tests: estimate-translation, push-approve-first, scope-return-to-wo, vendor-invoice-english (+2)
englishOnly  L20383-20388  function  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+8)
vendorOriginalText  L20400-20404  function  tests: estimate-translation, vendor-invoice-english
tagSpanishEnglish  L20405-20405  function  tests: estimate-translation, vendor-invoice-english
englishForInvoiceTexts  L20409-20427  function async  calls: translateBatchToEnglish, plausiblyNonEnglish  tests: estimate-translation, vendor-invoice-english
invoiceTextEnglishOnWrite  L20429-20446  function async  calls: vendorOriginalText, plausiblyNonEnglish, englishForInvoiceTexts, tagSpanishEnglish, softFail  tests: vendor-invoice-english
invoiceTextEnglishForWO  L20451-20478  function async  tabs: Invoice_Review, Time_Entries, Vendor_Bills  calls: json, fetchTabs, vendorOriginalText, plausiblyNonEnglish, englishForInvoiceTexts, updateRowVerified, tagSpanishEnglish, softFail  tests: vendor-invoice-english
translateBatchToEnglish  L20481-20500  function async  calls: anthropicMessages, aiCreditIsPausedError  tests: estimate-translation, push-approve-first, scope-return-to-wo, vendor-invoice-english (+1)
estimateEnglishFields  L20505-20521  function async  calls: plausiblyNonEnglish, translateBatchToEnglish, norm  tests: estimate-translation
estimateLinesEnglish  L20526-20534  function  calls: englishOnly  tests: estimate-translation, push-approve-first, scope-return-to-wo, wo-push-to-scope
translateForVendorDetailed  L20538-20550  function async  calls: vendorWantsSpanish, translateText, preservedTokensIntact, htmlTagSkeleton  tests: mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms, push-first (+6)
translateForVendor  L20551-20551  function async  calls: translateForVendorDetailed  tests: vendor-translation, wo-share-send
translateVendorEmail  L20556-20561  function async  calls: vendorWantsSpanish, translateForVendorDetailed  tests: vendor-translation
addWONote  L20565-20620  function async  tabs: Owners, Properties, Vendors, Work_Orders  calls: json, fetchTab, findWO, translateToEnglish, updateWOFields, logWOAudit, fetchConfig, sendSMS, softFail, fetchTabs, logSMS  tests: tenant-note-notify
ownerUpdateWO  L20624-20644  function async  tabs: Properties, Work_Orders  calls: json, ensureColumns, fetchTabs, findWO, updateRow, logWOAuditMany  tests: managed-by
adminUpdateWO  L20646-20685  function async  tabs: Owners, Properties, Units, Work_Orders  calls: json, fetchTab, ensureColumns, updateRow, logWOAuditMany, fetchTabs, propUnitText, smsGatedSend, softFail  tests: checklist-merge, managed-by
appendDescription  L20687-20697  function async  tabs: Properties, Work_Orders  calls: json, fetchTabs, findWO, updateWOFields, logWOAudit
setTenantVisibility  L20699-20708  function async  tabs: Work_Orders  calls: json, fetchTab, updateRow, logWOAuditMany
dayBefore  L20732-20738  function  tests: turnover
nextTurnoverGroupId  L20740-20747  function  tests: turnover
createTurnoverWOs  L20753-20811  function async  tabs: Units, Work_Orders  calls: json, fetchTabs, nextTurnoverGroupId, dayBefore, createWorkOrder, ensureColumns, updateWOFields, logTelemetry  tests: turnover
startTurnoverManual  L20815-20817  function async  calls: createTurnoverWOs  tests: turnover
scheduleMoveOutWithTurnover  L20824-20846  function async  tabs: Tenants  calls: json, fetchTab, ensureColumns, updateRow, createTurnoverWOs  tests: turnover
releaseTurnoverCleaningIfReady  L20849-20860  function async  tabs: Work_Orders  calls: fetchTab, updateWOFields, logTelemetry  tests: turnover, wo-duplicate
