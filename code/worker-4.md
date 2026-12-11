# worker-4 - worker.js lines 13574-17472
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

vendorSmsDetailFromResult  L13574-13581  function  calls: isStaging  tests: wo-duplicate
vendorAssignEmailPlan  L13590-13599  function  calls: smsToggleOn, smsPropertyGateFlags  tests: vendor-assign-email
vendorAssignEmailBuild  L13601-13617  function  calls: _escHtml, vendorFirstName  tests: vendor-assign-email
sendVendorAssignEmail  L13621-13647  function async  calls: vendorAssignEmailPlan, reportFailure, vendorAssignEmailBuild, vendorPortalLink, gmailSendEmail, logMessageAudit  tests: vendor-assign-email
bidCancelVendorPlan  L13650-13663  function  calls: normalizePhone, bidCancelVendorMessage, bidWoAddress  tests: wo-duplicate
bidCancelNotifyVendor  L13667-13699  function async  tabs: Message_Queue  calls: bidCancelVendorPlan, ensureSmsInfra, invalidateTabCache, fetchTab, smsGatedSend, vendorSmsDetailFromResult, bidLogTelemetry  tests: wo-duplicate
bidWinnerNotifyPlan  L13707-13729  function  tests: wo-duplicate
bidWinnerNotifyDiff  L13730-13736  function  tests: wo-duplicate
woBidGroupCancel  L13739-13901  function async  tabs: Invoice_Review, Properties, Time_Entries, Units, Vendor_Bills, Vendors, WO_Audit, Work_Orders  calls: bidLogTelemetry, json, fail, bidFreshWOs, findWO, isCancelledWOStatus, bidWinnerNotifyPlan, bidWinnerNotifyDiff, fetchTab, bidCancelClassify, isQuietHoursNow, bidCancelVendorPlan (+8)  tests: wo-duplicate
assignVendor  L13903-14027  function async  tabs: Owners, Properties, Tenants, Units, Vendors, Work_Orders  calls: woSkipSet, fetchTabs, findWO, json, tenantsForDispatch, formatUnitLabel, vendorPortalLink, smsGatedSend, vendorSmsDetailFromResult, fetchConfig, reportFailure, sendVendorAssignEmail (+7)  tests: fi-wo-convert, managed-by, recurring-wo, scope-addons (+8)
checklistUnresolvedItems  L14033-14033  function  calls: parseChecklistItems  tests: invoice-work-done, json-cells-gate-failure-reports
checklistGateMessage  L14035-14041  function  tests: invoice-work-done
checklistGateResponse  L14044-14052  function async  tabs: Vendors  calls: checklistUnresolvedItems, fetchTab, softFail, json, checklistGateMessage  tests: invoice-work-done, json-cells-gate-failure-reports, wo-max-price
maxPriceNum  L14060-14063  function  tests: seasonal-pm-pack, wo-max-price
estimateSubtotalOf  L14065-14069  function  calls: parseJsonCell  tests: json-cells-money-failure-reports, wo-max-price
woMaxCeiling  L14072-14079  function  calls: maxPriceNum, estimateSubtotalOf  tests: json-cells-money-failure-reports, wo-max-price
maxPriceMoney  L14081-14081  function  tests: wo-max-price
maxPriceGateResponse  L14084-14098  function async  tabs: Estimates, Vendors  calls: maxPriceNum, woMaxCeiling, fetchTab, softFail, vendorWantsSpanish, maxPriceMoney, json  tests: json-cells-gate-failure-reports, json-cells-money-failure-reports, wo-max-price
setWoMaxPrice  L14101-14123  function async  tabs: Work_Orders  calls: json, maxPriceNum, findWO, fetchTab, ensureColumns, updateWOFields, invalidateTabCache, logWOAudit, softFail  tests: json-cells-gate-failure-reports, wo-max-price
woStatusNotifyPlan  L14131-14170  function async  tabs: Owners, Properties, Tenants, Units, Work_Orders  calls: findWO, fetchTab, woIsSilent, fetchConfig, fetchTabs, formatUnitLabel, smsGateEvalFor, tenantsForDispatch, isTenantNotifiable, open, woJobLabel, shouldNotifyOwner (+1)  tests: wo-status-popup
woStatusPreview  L14171-14180  function async  calls: woStatusNotifyPlan, json, reportFailure  tests: wo-status-popup
updateStatus  L14182-14304  function async  tabs: Estimates, Owners, Properties, Tenants, Units, Vendors, Work_Orders  calls: json, fetchTab, findWO, addonLiveChildren, addonLiveChildrenMessage, checklistGateResponse, woSkipSet, translateToEnglish, ensureColumns, updateWOFields, logWOAudit, resetVendorNudgeClock (+14)  tests: failure-alert-dead-man-switch, invoice-work-done, owner-notify, owner-scheduled-fix (+5)
saveChecklist  L14310-14319  function async  tabs: Work_Orders  calls: json, ensureColumns, updateWOFields, logWOAudit, softFail  tests: json-cells-gate-failure-reports
retiredLogInvoice  L14327-14331  function async  calls: logTelemetry, json  tests: invoice-single-path
sameCents  L14336-14339  function  tests: invoice-review-bulk, invoice-single-path
vendorWorkorders  L14343-14384  function async  tabs: Config, Keys, Master_Key_Holders, Master_Keys, Properties, Tenants, Units, Vendors, Work_Orders  calls: json, fetchTabs, configFromValues, isMissingTabError, fetchConfig, fetchMasterKeyHolders, parseJsonCell, enrichWO, vendorWantsSpanish, localizeVendorDescriptions, invoiceV2Listed  tests: fewer-sheets-reads, json-cells-safe-failure-reports, sheets-quota-stale-serve, vendor-additional-work (+1)
descFingerprint  L14392-14392  function  tests: vendor-description-spanish
localizeVendorDescriptions  L14393-14425  function async  tabs: Work_Orders  calls: descFingerprint, ensureColumns, translateForVendorDetailed, updateRowVerified, logTelemetry  tests: fewer-sheets-reads, vendor-description-spanish
tenantWorkorders  L14427-14468  function async  tabs: Keys, Owners, Properties, Tenants, Units, Vendors, Work_Orders  calls: json, fetchTabs, tenantCanSeeWO, enrichWO  tests: attachments-scope, tenant-held-display, wo-duplicate
ownerWorkorders  L14470-14489  function async  tabs: Keys, Properties, Tenants, Units, Vendors, Work_Orders  calls: json, fetchTabs, isHiddenBidCopy, enrichWO, ownerPick  tests: vendor-additional-work, wo-duplicate
ownerPick  L14518-14523  function  tests: attachments-scope
ownerAuditView  L14527-14548  function  calls: ownerPick, externalSafeNotes, externalSafeText  tests: portal-admin-view
enrichWO  L14550-14667  function  calls: isTenantCurrent, resolveTrade, getWOLockboxes, stripInternalNotes, stripExternalMoney  tests: access-code-visibility, billing-log-not-notes, external-money-strip, fewer-sheets-reads (+7)
stripInternalNotes  L14676-14688  function  tests: vendor-internal-notes-strip
externalSafeText  L14710-14721  function  tests: external-money-strip
externalSafeNotes  L14723-14725  function  tests: external-money-strip, portal-admin-view
stripExternalMoney  L14726-14733  function  calls: externalSafeNotes, externalSafeText  tests: external-money-strip, portal-money-firewall, vendor-internal-notes-strip, wo-max-price
getPropertyFull  L14735-14743  function async  tabs: Keys, Properties, Tenants, Units  calls: json, fetchTabs
getBuildingInfo  L14745-14752  function async  tabs: Properties, Units  calls: json, fetchTabs
saveBuildingInfo  L14754-14759  function async  tabs: Properties, Units  calls: updateRow, json
ownerProperties  L14761-14769  function async  tabs: Properties, Units  calls: json, fetchTabs, ownerPick
saveCacheEntry  L14771-14780  function async  tabs: Troubleshooting_Cache  calls: sheetsRequest, updateRow, nextSafeId, json
flagCacheEntry  L14781-14781  function async  tabs: Troubleshooting_Cache  calls: updateRow
refreshCacheEntry  L14782-14782  function async  tabs: Troubleshooting_Cache  calls: updateRow
generatePIN  L14787-14792  function
regeneratePIN  L14794-14816  function async  calls: json, fetchTab, generatePIN, updateRow, sendPinMessage
sendPinMessage  L14818-14888  function async  tabs: Owner_Users, Owners, Properties, Tenants, Units, Vendors  calls: json, fetchTabs, formatUnitLabel, fetchTab, fetchConfig, getMessageTemplate, withTenantStopNote, renderTemplate, vendorWantsSpanish, translateForVendorDetailed, smsSendVerdict, sendSMS (+2)  tests: delivery-relay, vendor-translation, welcome-send
welcomeSendOwner  L14901-14927  function async  calls: fetchTab, json, fetchConfig, getMessageTemplate, renderTemplate, smsSendVerdict, sendSMS, ensureColumns, updateRowVerified, logTelemetry, logSMS
welcomeSend  L14929-15020  function async  tabs: Owners, Properties, Tenants, Units, Vendors  calls: json, welcomeSendOwner, fetchTabs, formatUnitLabel, fetchConfig, getMessageTemplate, renderTemplate, fetchTab, withTenantStopNote, withWelcomeRatesNote, smsGatedSend, ensureColumns (+2)  tests: delivery-relay, welcome-send
sendPropertyNotice  L15031-15095  function async  tabs: Owners, Properties, Tenants, Units  calls: json, fetchTabs, isTenantCurrent, fetchConfig, formatUnitLabel, getMessageTemplate, renderTemplate, smsGatedSend, reportFailure, gmailSendEmail
parseHolidayMap  L15103-15113  function  tests: deposit-paid-who-to-pay, send-failure-reports, vendor-invoice-confirmation-email, who-to-pay-clearing (+1)
nextBusinessDay  L15120-15135  function  tests: deposit-paid-who-to-pay, vendor-invoice-confirmation-email, who-to-pay-clearing, who-to-pay-duplicate-guard
vendorPaymentWindow  L15140-15146  function  calls: nextBusinessDay  tests: send-failure-reports, vendor-invoice-confirmation-email
sendVendorInvoiceConfirmationEmail  L15156-15263  function async  tabs: Properties, Vendors, Work_Orders  calls: fetchConfig, fetchTabSoft, ensureColumns, sendFailure, sendSMS, softFail, updateRow, findWO, translateText, parseHolidayMap, vendorPaymentWindow, makeSessionToken (+4)  tests: send-failure-reports, vendor-translation
ensureLoanLedgerTab  L15282-15289  function async  tabs: Vendor_Loan_Ledger  calls: sheetsRequest, ensureColumns
getVendorLoanBalance  L15295-15300  function async  tabs: Vendor_Loan_Ledger  calls: fetchTab, softFail  tests: json-cells-gate-failure-reports
addVendorLoanEntry  L15305-15327  function async  tabs: Vendor_Loan_Ledger  calls: ensureLoanLedgerTab, getVendorLoanBalance, addRow
vendorLoanGet  L15331-15340  function async  tabs: Vendor_Loan_Ledger  calls: json, fetchTab
vendorLoanAdd  L15346-15358  function async  calls: json, addVendorLoanEntry
computeLoanDeduction  L15374-15392  function  tests: vendor-loan-deduction
computeVendorLoanAdjustment  L15401-15412  function async  calls: getVendorLoanBalance, computeLoanDeduction
recordVendorLoanDeduction  L15417-15423  function async  calls: addVendorLoanEntry
invoiceV2Round  L15452-15452  function  tests: receipt-customer-card-nonbilling, vendor-invoice-v2
invoiceV2Listed  L15454-15458  function  tests: fewer-sheets-reads, vendor-invoice-v2
isInvoiceV2  L15460-15460  function async  calls: fetchConfig, invoiceV2Listed
invoiceV2Day  L15462-15468  function  calls: etDateString  tests: time-to-bill, vendor-invoice-v2
vendorBillBillable  L15470-15474  function  tests: invoice-review-bulk, vendor-invoice-v2, vendor-suggest
invoiceV2IsV2Bill  L15476-15476  function  tests: time-to-bill, vendor-invoice-v2
invoiceV2OldBillFor  L15480-15492  function  calls: invoiceV2Day, invoiceV2IsV2Bill  tests: time-to-bill, vendor-invoice-v2
invoiceV2PayMode  L15493-15493  function  tests: vendor-invoice-v2
invoiceV2Compute  L15495-15523  function  calls: invoiceV2Round, invoiceV2PayMode  tests: vendor-invoice-v2
invoiceV2NewestApproved  L15525-15529  function
vendorBillCeilingV2  L15531-15536  function  calls: maxPriceNum, invoiceV2NewestApproved, invoiceV2Round, estimateSubtotalOf  tests: wo-max-price
invoiceV2Check  L15540-15575  function  tests: vendor-invoice-v2
invoiceV2SharedReceiptWarnings  L15577-15593  function  calls: invoiceV2Round  tests: receipt-customer-card-nonbilling, vendor-invoice-v2
invoiceV2Refuse  L15594-15594  function  calls: json
invoiceV2MissingResponse  L15595-15597  function  calls: invoiceV2Refuse
invoiceV2RecentTwin  L15602-15614  function  calls: invoiceV2IsV2Bill, invoiceV2Round  tests: vendor-invoice-v2
invoiceV2AfterPayable  L15616-15619  function async  calls: autoMatchVendorToQbo, softFail, sendVendorInvoiceConfirmationEmail
invoiceV2Plan  L15620-15698  function async  tabs: Attachments, Estimates, Receipts, Time_Entries, Vendor_Bills, Vendors, Work_Orders  calls: invoiceV2Refuse, fetchTabs, findWO, json, parseIdList, invoiceV2OldBillFor, receiptIsNonBilling, invoiceV2Compute, invoiceV2Round, invoiceV2RecentTwin, softFail, invoiceV2NewestApproved (+9)
invoiceV2VerifyLinks  L15700-15705  function async  tabs: Time_Entries  calls: invalidateTabCache, fetchTab
invoiceV2Unlink  L15706-15711  function async  tabs: Time_Entries  calls: fetchTab, updateRowVerified
invoiceV2Add  L15713-15758  function async  tabs: Vendor_Bills  calls: isInvoiceV2, invoiceV2Refuse, bidGroupWriteBlock, json, invoiceV2Plan, ensureColumns, addRow, softFail, invalidateTabCache, invoiceV2RecentTwin, fetchTab, updateRowVerified (+6)  tests: vendor-invoice-v2
invoiceV2Replace  L15760-15801  function async  tabs: Invoice_Review, Time_Entries, Vendor_Bills  calls: json, invalidateTabCache, fetchTab, invoiceV2Refuse, isInvoiceV2, invoiceV2IsV2Bill, invoiceV2LockedReason, invoiceV2Plan, ensureColumns, updateRowVerified, linkTimeEntriesToBill, invoiceV2VerifyLinks (+3)
invoiceV2LockedReason  L15803-15808  function  tests: vendor-invoice-v2
invoiceV2Withdraw  L15810-15826  function async  tabs: Vendor_Bills  calls: json, invalidateTabCache, fetchTab, invoiceV2Refuse, invoiceV2Unlink, softFail, invoiceV2IsV2Bill, updateRowVerified
invoiceV2Review  L15829-15860  function async  tabs: Vendor_Bills  calls: json, invalidateTabCache, fetchTab, ensureColumns, softFail, updateRowVerified, notifyVendorTemplated, invoiceV2AfterPayable
addVendorBill  L15862-15960  function async  tabs: Vendor_Bills, Work_Orders  calls: invoiceV2Add, bidGroupWriteBlock, json, findWO, fetchTab, checklistGateResponse, maxPriceGateResponse, findRecentDuplicate, linkTimeEntriesToBill, softFail, ensureColumns, parseIdList (+4)  tests: invoice-work-done, money-bills-failure-reports, pending-info, time-to-bill (+3)
addVendorBillStandalone  L15976-16035  function async  tabs: Properties, Vendor_Bills, Vendors  calls: json, fetchTabs, vendorHasBillingPropertyAccess, computeStandaloneBillTotals, ensureColumns, findRecentDuplicate, addRow
vendorRequestPropertyAccess  L16043-16072  function async  tabs: Properties, Vendor_Access_Requests, Vendors  calls: json, fetchTabs, ensureColumns, addRow, getConfig, sendSMS, softFail  tests: auth-session-pin-failure-reports
listVendorAccessRequests  L16077-16086  function async  tabs: Vendor_Access_Requests  calls: fetchTab, json
vendorAccessRequestApprove  L16093-16128  function async  tabs: Vendor_Access_Requests, Vendors  calls: json, fetchTab, updateRow, ensureColumns, softFail  tests: auth-session-pin-failure-reports
editVendorBillReceipts  L16155-16222  function async  tabs: Invoice_Review, Vendor_Bills  calls: json, fetchTab, ensureColumns, updateRow, softFail, logWOAudit  tests: money-receipts-qb-failure-reports
vendorBillsOut  L16227-16227  function  calls: scrubPortalMoney  tests: portal-money-firewall
listVendorBills  L16228-16245  function async  tabs: Vendor_Bills  calls: fetchTab, json, vendorBillsOut  tests: portal-money-firewall, sheets-quota-stale-serve
vendorBillsTruckStock  L16253-16270  function async  tabs: Properties, Vendor_Bills, Vendors, Work_Orders  calls: fetchTabs, json
moveVendorBillToNewWO  L16285-16407  function async  tabs: Attachments, Vendor_Bills, Work_Orders  calls: json, fetchTab, findWO, createWorkOrder, woIsSilent, updateWOFields, updateRow, softFail, logWOAuditMany, logTelemetry  tests: money-proposals-qb-link-failure-reports
setVendorBillPendingInfo  L16429-16459  function async  tabs: Vendor_Bills  calls: json, ensureColumns, fetchTab, updateRow, logWOAudit  tests: pending-info
unapproveInvoiceReview  L16461-16501  function async  tabs: Invoice_Review, Vendor_Bills  calls: json, fetchTab, updateRow  tests: pending-info, withdraw-approval
qbUndoSend  L16524-16633  function async  tabs: Invoice_Review, Vendor_Bills, Vendor_Loan_Ledger  calls: json, fetchTab, unapproveInvoiceReview, qbAccessToken, qbApi, qbFault, qbTxnSafeToDelete, qbDeleteInvoiceSafe, qbDeleteBillSafe, updateRow, softFail, qbProposalRevert (+3)  tests: money-receipts-qb-failure-reports, proposal-netting-instant-fee
approveInvoiceReview  L16635-16790  function async  tabs: Invoice_Review, Vendor_Bills  calls: json, fetchTab, vendorBillBillable, bidGroupWriteBlock, scopeCoveringSignatureForWO, nonBillingReceiptIdsAmong, resolveApprovalPad, sameCents, softFail, ensureColumns, updateRow, addRow (+2)  tests: instant-fee-pad-credit-sweep, invoice-no-bill, money-receipts-qb-failure-reports, pending-info (+4)
approveInvoiceReviewBulk  L16808-16922  function async  tabs: Invoice_Review, Receipts, Scope_Signatures, Scopes, Vendor_Bills  calls: json, ensureColumns, sheetsRequest, idColIndex, nextSafeId, isMissingTabError, fetchTab, scopeCoveringSignature, nonBillingReceiptIdsAmong, sameCents, vendorBillBillable, col  tests: invoice-review-bulk, receipt-customer-card-nonbilling
estimateLineItemsCanonical  L16927-16929  function  tests: estimate-translation
retranslateEstimate  L16935-16951  function async  tabs: Estimates  calls: fetchTab, json, parseJsonCell, estimateEnglishFields, ensureColumns, updateRow, logTelemetry  tests: estimate-translation, json-cells-money-failure-reports
listEstimates  L16953-16959  function async  tabs: Estimates  calls: json, fetchTab
getAdminSmsRecipient  L16978-16981  function async  calls: fetchConfig, softFail  tests: fix-check
woLocationText  L16984-16997  function async  tabs: Properties, Units, Work_Orders  calls: propUnitText, fetchTab, findWO, logTelemetry  tests: proposal-netting-instant-fee
sendTemplatedSms  L16998-17016  function async  calls: getMessageTemplate, woLocationText, renderTemplate, getAdminSmsRecipient, smsGatedSend, softFail, logTelemetry  tests: deposit-paid-who-to-pay, estimate-sms, proposal-netting-instant-fee, proposal-read-status-owner-sms (+4)
fmtMoney  L17017-17017  arrow  tests: estimate-sms
vendorFirstName  L17018-17018  arrow  tests: deposit-paid-who-to-pay, scope-addons, vendor-assign-email
estimateSmsContext  L17019-17025  function async  tabs: Properties, Vendors, Work_Orders  calls: fetchTab, findWO  tests: deposit-paid-who-to-pay, scope-addons
notifyVendorTemplated  L17026-17031  function async  calls: estimateSmsContext, sendTemplatedSms, vendorFirstName  tests: estimate-skip-vendor-sms, push-approve-first, scope-return-to-wo, vendor-additional-work (+1)
estimatesAwaitingDecision  L17035-17058  function  tests: estimate-sms, scheduler
etDateString  L17059-17059  function  tests: deposit-paid-who-to-pay, estimate-sms, scheduler, send-failure-reports (+5)
processEstimateReminders  L17063-17085  function async  tabs: Estimates, Properties, Units, Vendors, Work_Orders  calls: etHour, fetchConfig, softFail, etDateString, fetchTab, estimatesAwaitingDecision, setConfigKey, propUnitText, fmtMoney, sendTemplatedSms  tests: estimate-sms, scheduler, send-failure-reports
firstMilestoneForSignature  L17087-17092  function  tests: deposit-paid-who-to-pay, who-to-pay-clearing, who-to-pay-duplicate-guard
depositMilestoneForSignature  L17095-17098  function  calls: firstMilestoneForSignature  tests: deposit-paid-who-to-pay, who-to-pay-clearing, who-to-pay-duplicate-guard
resolveScopeDepositInvoice  L17102-17110  function  calls: firstMilestoneForSignature, depositMilestoneForSignature  tests: deposit-paid-who-to-pay
classifyMissingDeposit  L17114-17120  function  tests: deposit-paid-who-to-pay
scopeDepositInvoiceId  L17124-17133  function async  tabs: Payment_Milestones, Scope_Signatures  calls: fetchTab, paymentMilestonesTab, resolveScopeDepositInvoice  tests: deposit-paid-who-to-pay
claimDepositTextMarker  L17142-17148  function async  calls: sheetsRequest, setConfigKey  tests: deposit-paid-who-to-pay
scopeDepositPaidTransition  L17149-17189  function async  tabs: Scopes  calls: fetchTab, scopeDepositInvoiceId, invalidateTabCache, setApprovalStage, claimDepositTextMarker, logAndCollectError, estimateSmsContext, sendTemplatedSms, send, vendorFirstName  tests: approval-stage, deposit-paid-who-to-pay, estimate-sms, qb-sync-sliced
logAndCollectError  L17192-17199  function async  calls: logTelemetry  tests: deposit-paid-who-to-pay, pay-run, qb-sync-sliced, quota-calm (+3)
depositSweepSurface  L17205-17238  function async  calls: alertDebounceOk, logTelemetry, setConfigKey, sendSMS  tests: deposit-paid-who-to-pay
depositSweepSkipSet  L17250-17253  function  tests: deposit-paid-who-to-pay
processDepositPaidSweep  L17254-17313  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes  calls: fetchConfig, logAndCollectError, depositSweepSkipSet, fetchTab, paymentMilestonesTab, softFail, sheetsQuotaBusyError, logTelemetry, qbAccessToken, depositSweepSurface, scopeDepositInvoiceId, classifyMissingDeposit (+2)  tests: deposit-paid-who-to-pay, estimate-sms, money-proposals-qb-link-failure-reports, qb-sync-sliced (+1)
flagEstimate  L17315-17334  function async  tabs: Estimates, Work_Orders  calls: json, fetchTabs, addonEstimateActionBlock, findWO, ensureColumns, updateRow, setApprovalStage, notifyVendorTemplated  tests: estimate-sms, scope-return-to-wo, vendor-additional-work
estimateNeedsInfo  L17335-17335  arrow  calls: flagEstimate
estimateDecline  L17336-17336  arrow  calls: flagEstimate
setApprovalStage  L17346-17364  function async  tabs: Scopes, Work_Orders  calls: ensureColumns, findWO, fetchTab, updateWOFields, updateRow  tests: approval-stage, deposit-paid-who-to-pay, estimate-skip-vendor-sms, estimate-translation (+5)
backfillApprovalStage  L17371-17414  function async  tabs: Estimates, Scopes, Work_Orders  calls: fetchTab, ensureColumns, updateWOFields, updateRow, json  tests: approval-stage
unapproveEstimate  L17416-17459  function async  tabs: Estimates, Vendors  calls: json, fetchTab, sheetsRequest, col, setApprovalStage, translateForVendorDetailed, sendSMS, logSMS  tests: approval-stage, vendor-translation, withdraw-approval
addonEstimateActionBlock  L17464-17472  function  tests: estimate-skip-vendor-sms, scope-return-to-wo, vendor-additional-work
