# worker-4 - worker.js lines 13570-17468
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

vendorSmsDetailFromResult  L13570-13577  function  calls: isStaging  tests: wo-duplicate
vendorAssignEmailPlan  L13586-13595  function  calls: smsToggleOn, smsPropertyGateFlags  tests: vendor-assign-email
vendorAssignEmailBuild  L13597-13613  function  calls: _escHtml, vendorFirstName  tests: vendor-assign-email
sendVendorAssignEmail  L13617-13643  function async  calls: vendorAssignEmailPlan, reportFailure, vendorAssignEmailBuild, vendorPortalLink, gmailSendEmail, logMessageAudit  tests: vendor-assign-email
bidCancelVendorPlan  L13646-13659  function  calls: normalizePhone, bidCancelVendorMessage, bidWoAddress  tests: wo-duplicate
bidCancelNotifyVendor  L13663-13695  function async  tabs: Message_Queue  calls: bidCancelVendorPlan, ensureSmsInfra, invalidateTabCache, fetchTab, smsGatedSend, vendorSmsDetailFromResult, bidLogTelemetry  tests: wo-duplicate
bidWinnerNotifyPlan  L13703-13725  function  tests: wo-duplicate
bidWinnerNotifyDiff  L13726-13732  function  tests: wo-duplicate
woBidGroupCancel  L13735-13897  function async  tabs: Invoice_Review, Properties, Time_Entries, Units, Vendor_Bills, Vendors, WO_Audit, Work_Orders  calls: bidLogTelemetry, json, fail, bidFreshWOs, findWO, isCancelledWOStatus, bidWinnerNotifyPlan, bidWinnerNotifyDiff, fetchTab, bidCancelClassify, isQuietHoursNow, bidCancelVendorPlan (+8)  tests: wo-duplicate
assignVendor  L13899-14023  function async  tabs: Owners, Properties, Tenants, Units, Vendors, Work_Orders  calls: woSkipSet, fetchTabs, findWO, json, tenantsForDispatch, formatUnitLabel, vendorPortalLink, smsGatedSend, vendorSmsDetailFromResult, fetchConfig, reportFailure, sendVendorAssignEmail (+7)  tests: fi-wo-convert, managed-by, recurring-wo, scope-addons (+8)
checklistUnresolvedItems  L14029-14029  function  calls: parseChecklistItems  tests: invoice-work-done, json-cells-gate-failure-reports
checklistGateMessage  L14031-14037  function  tests: invoice-work-done
checklistGateResponse  L14040-14048  function async  tabs: Vendors  calls: checklistUnresolvedItems, fetchTab, softFail, json, checklistGateMessage  tests: invoice-work-done, json-cells-gate-failure-reports, wo-max-price
maxPriceNum  L14056-14059  function  tests: seasonal-pm-pack, wo-max-price
estimateSubtotalOf  L14061-14065  function  calls: parseJsonCell  tests: json-cells-money-failure-reports, wo-max-price
woMaxCeiling  L14068-14075  function  calls: maxPriceNum, estimateSubtotalOf  tests: json-cells-money-failure-reports, wo-max-price
maxPriceMoney  L14077-14077  function  tests: wo-max-price
maxPriceGateResponse  L14080-14094  function async  tabs: Estimates, Vendors  calls: maxPriceNum, woMaxCeiling, fetchTab, softFail, vendorWantsSpanish, maxPriceMoney, json  tests: json-cells-gate-failure-reports, json-cells-money-failure-reports, wo-max-price
setWoMaxPrice  L14097-14119  function async  tabs: Work_Orders  calls: json, maxPriceNum, findWO, fetchTab, ensureColumns, updateWOFields, invalidateTabCache, logWOAudit, softFail  tests: json-cells-gate-failure-reports, wo-max-price
woStatusNotifyPlan  L14127-14166  function async  tabs: Owners, Properties, Tenants, Units, Work_Orders  calls: findWO, fetchTab, woIsSilent, fetchConfig, fetchTabs, formatUnitLabel, smsGateEvalFor, tenantsForDispatch, isTenantNotifiable, open, woJobLabel, shouldNotifyOwner (+1)  tests: wo-status-popup
woStatusPreview  L14167-14176  function async  calls: woStatusNotifyPlan, json, reportFailure  tests: wo-status-popup
updateStatus  L14178-14300  function async  tabs: Estimates, Owners, Properties, Tenants, Units, Vendors, Work_Orders  calls: json, fetchTab, findWO, addonLiveChildren, addonLiveChildrenMessage, checklistGateResponse, woSkipSet, translateToEnglish, ensureColumns, updateWOFields, logWOAudit, resetVendorNudgeClock (+14)  tests: failure-alert-dead-man-switch, invoice-work-done, owner-notify, owner-scheduled-fix (+5)
saveChecklist  L14306-14315  function async  tabs: Work_Orders  calls: json, ensureColumns, updateWOFields, logWOAudit, softFail  tests: json-cells-gate-failure-reports
retiredLogInvoice  L14323-14327  function async  calls: logTelemetry, json  tests: invoice-single-path
sameCents  L14332-14335  function  tests: invoice-review-bulk, invoice-single-path
vendorWorkorders  L14339-14380  function async  tabs: Config, Keys, Master_Key_Holders, Master_Keys, Properties, Tenants, Units, Vendors, Work_Orders  calls: json, fetchTabs, configFromValues, isMissingTabError, fetchConfig, fetchMasterKeyHolders, parseJsonCell, enrichWO, vendorWantsSpanish, localizeVendorDescriptions, invoiceV2Listed  tests: fewer-sheets-reads, json-cells-safe-failure-reports, sheets-quota-stale-serve, vendor-additional-work (+1)
descFingerprint  L14388-14388  function  tests: vendor-description-spanish
localizeVendorDescriptions  L14389-14421  function async  tabs: Work_Orders  calls: descFingerprint, ensureColumns, translateForVendorDetailed, updateRowVerified, logTelemetry  tests: fewer-sheets-reads, vendor-description-spanish
tenantWorkorders  L14423-14464  function async  tabs: Keys, Owners, Properties, Tenants, Units, Vendors, Work_Orders  calls: json, fetchTabs, tenantCanSeeWO, enrichWO  tests: attachments-scope, tenant-held-display, wo-duplicate
ownerWorkorders  L14466-14485  function async  tabs: Keys, Properties, Tenants, Units, Vendors, Work_Orders  calls: json, fetchTabs, isHiddenBidCopy, enrichWO, ownerPick  tests: vendor-additional-work, wo-duplicate
ownerPick  L14514-14519  function  tests: attachments-scope
ownerAuditView  L14523-14544  function  calls: ownerPick, externalSafeNotes, externalSafeText  tests: portal-admin-view
enrichWO  L14546-14663  function  calls: isTenantCurrent, resolveTrade, getWOLockboxes, stripInternalNotes, stripExternalMoney  tests: access-code-visibility, billing-log-not-notes, external-money-strip, fewer-sheets-reads (+7)
stripInternalNotes  L14672-14684  function  tests: vendor-internal-notes-strip
externalSafeText  L14706-14717  function  tests: external-money-strip
externalSafeNotes  L14719-14721  function  tests: external-money-strip, portal-admin-view
stripExternalMoney  L14722-14729  function  calls: externalSafeNotes, externalSafeText  tests: external-money-strip, portal-money-firewall, vendor-internal-notes-strip, wo-max-price
getPropertyFull  L14731-14739  function async  tabs: Keys, Properties, Tenants, Units  calls: json, fetchTabs
getBuildingInfo  L14741-14748  function async  tabs: Properties, Units  calls: json, fetchTabs
saveBuildingInfo  L14750-14755  function async  tabs: Properties, Units  calls: updateRow, json
ownerProperties  L14757-14765  function async  tabs: Properties, Units  calls: json, fetchTabs, ownerPick
saveCacheEntry  L14767-14776  function async  tabs: Troubleshooting_Cache  calls: sheetsRequest, updateRow, nextSafeId, json
flagCacheEntry  L14777-14777  function async  tabs: Troubleshooting_Cache  calls: updateRow
refreshCacheEntry  L14778-14778  function async  tabs: Troubleshooting_Cache  calls: updateRow
generatePIN  L14783-14788  function
regeneratePIN  L14790-14812  function async  calls: json, fetchTab, generatePIN, updateRow, sendPinMessage
sendPinMessage  L14814-14884  function async  tabs: Owner_Users, Owners, Properties, Tenants, Units, Vendors  calls: json, fetchTabs, formatUnitLabel, fetchTab, fetchConfig, getMessageTemplate, withTenantStopNote, renderTemplate, vendorWantsSpanish, translateForVendorDetailed, smsSendVerdict, sendSMS (+2)  tests: delivery-relay, vendor-translation, welcome-send
welcomeSendOwner  L14897-14923  function async  calls: fetchTab, json, fetchConfig, getMessageTemplate, renderTemplate, smsSendVerdict, sendSMS, ensureColumns, updateRowVerified, logTelemetry, logSMS
welcomeSend  L14925-15016  function async  tabs: Owners, Properties, Tenants, Units, Vendors  calls: json, welcomeSendOwner, fetchTabs, formatUnitLabel, fetchConfig, getMessageTemplate, renderTemplate, fetchTab, withTenantStopNote, withWelcomeRatesNote, smsGatedSend, ensureColumns (+2)  tests: delivery-relay, welcome-send
sendPropertyNotice  L15027-15091  function async  tabs: Owners, Properties, Tenants, Units  calls: json, fetchTabs, isTenantCurrent, fetchConfig, formatUnitLabel, getMessageTemplate, renderTemplate, smsGatedSend, reportFailure, gmailSendEmail
parseHolidayMap  L15099-15109  function  tests: deposit-paid-who-to-pay, send-failure-reports, vendor-invoice-confirmation-email, who-to-pay-clearing (+1)
nextBusinessDay  L15116-15131  function  tests: deposit-paid-who-to-pay, vendor-invoice-confirmation-email, who-to-pay-clearing, who-to-pay-duplicate-guard
vendorPaymentWindow  L15136-15142  function  calls: nextBusinessDay  tests: send-failure-reports, vendor-invoice-confirmation-email
sendVendorInvoiceConfirmationEmail  L15152-15259  function async  tabs: Properties, Vendors, Work_Orders  calls: fetchConfig, fetchTabSoft, ensureColumns, sendFailure, sendSMS, softFail, updateRow, findWO, translateText, parseHolidayMap, vendorPaymentWindow, makeSessionToken (+4)  tests: send-failure-reports, vendor-translation
ensureLoanLedgerTab  L15278-15285  function async  tabs: Vendor_Loan_Ledger  calls: sheetsRequest, ensureColumns
getVendorLoanBalance  L15291-15296  function async  tabs: Vendor_Loan_Ledger  calls: fetchTab, softFail  tests: json-cells-gate-failure-reports
addVendorLoanEntry  L15301-15323  function async  tabs: Vendor_Loan_Ledger  calls: ensureLoanLedgerTab, getVendorLoanBalance, addRow
vendorLoanGet  L15327-15336  function async  tabs: Vendor_Loan_Ledger  calls: json, fetchTab
vendorLoanAdd  L15342-15354  function async  calls: json, addVendorLoanEntry
computeLoanDeduction  L15370-15388  function  tests: vendor-loan-deduction
computeVendorLoanAdjustment  L15397-15408  function async  calls: getVendorLoanBalance, computeLoanDeduction
recordVendorLoanDeduction  L15413-15419  function async  calls: addVendorLoanEntry
invoiceV2Round  L15448-15448  function  tests: receipt-customer-card-nonbilling, vendor-invoice-v2
invoiceV2Listed  L15450-15454  function  tests: fewer-sheets-reads, vendor-invoice-v2
isInvoiceV2  L15456-15456  function async  calls: fetchConfig, invoiceV2Listed
invoiceV2Day  L15458-15464  function  calls: etDateString  tests: time-to-bill, vendor-invoice-v2
vendorBillBillable  L15466-15470  function  tests: invoice-review-bulk, vendor-invoice-v2, vendor-suggest
invoiceV2IsV2Bill  L15472-15472  function  tests: time-to-bill, vendor-invoice-v2
invoiceV2OldBillFor  L15476-15488  function  calls: invoiceV2Day, invoiceV2IsV2Bill  tests: time-to-bill, vendor-invoice-v2
invoiceV2PayMode  L15489-15489  function  tests: vendor-invoice-v2
invoiceV2Compute  L15491-15519  function  calls: invoiceV2Round, invoiceV2PayMode  tests: vendor-invoice-v2
invoiceV2NewestApproved  L15521-15525  function
vendorBillCeilingV2  L15527-15532  function  calls: maxPriceNum, invoiceV2NewestApproved, invoiceV2Round, estimateSubtotalOf  tests: wo-max-price
invoiceV2Check  L15536-15571  function  tests: vendor-invoice-v2
invoiceV2SharedReceiptWarnings  L15573-15589  function  calls: invoiceV2Round  tests: receipt-customer-card-nonbilling, vendor-invoice-v2
invoiceV2Refuse  L15590-15590  function  calls: json
invoiceV2MissingResponse  L15591-15593  function  calls: invoiceV2Refuse
invoiceV2RecentTwin  L15598-15610  function  calls: invoiceV2IsV2Bill, invoiceV2Round  tests: vendor-invoice-v2
invoiceV2AfterPayable  L15612-15615  function async  calls: autoMatchVendorToQbo, softFail, sendVendorInvoiceConfirmationEmail
invoiceV2Plan  L15616-15694  function async  tabs: Attachments, Estimates, Receipts, Time_Entries, Vendor_Bills, Vendors, Work_Orders  calls: invoiceV2Refuse, fetchTabs, findWO, json, parseIdList, invoiceV2OldBillFor, receiptIsNonBilling, invoiceV2Compute, invoiceV2Round, invoiceV2RecentTwin, softFail, invoiceV2NewestApproved (+9)
invoiceV2VerifyLinks  L15696-15701  function async  tabs: Time_Entries  calls: invalidateTabCache, fetchTab
invoiceV2Unlink  L15702-15707  function async  tabs: Time_Entries  calls: fetchTab, updateRowVerified
invoiceV2Add  L15709-15754  function async  tabs: Vendor_Bills  calls: isInvoiceV2, invoiceV2Refuse, bidGroupWriteBlock, json, invoiceV2Plan, ensureColumns, addRow, softFail, invalidateTabCache, invoiceV2RecentTwin, fetchTab, updateRowVerified (+6)  tests: vendor-invoice-v2
invoiceV2Replace  L15756-15797  function async  tabs: Invoice_Review, Time_Entries, Vendor_Bills  calls: json, invalidateTabCache, fetchTab, invoiceV2Refuse, isInvoiceV2, invoiceV2IsV2Bill, invoiceV2LockedReason, invoiceV2Plan, ensureColumns, updateRowVerified, linkTimeEntriesToBill, invoiceV2VerifyLinks (+3)
invoiceV2LockedReason  L15799-15804  function  tests: vendor-invoice-v2
invoiceV2Withdraw  L15806-15822  function async  tabs: Vendor_Bills  calls: json, invalidateTabCache, fetchTab, invoiceV2Refuse, invoiceV2Unlink, softFail, invoiceV2IsV2Bill, updateRowVerified
invoiceV2Review  L15825-15856  function async  tabs: Vendor_Bills  calls: json, invalidateTabCache, fetchTab, ensureColumns, softFail, updateRowVerified, notifyVendorTemplated, invoiceV2AfterPayable
addVendorBill  L15858-15956  function async  tabs: Vendor_Bills, Work_Orders  calls: invoiceV2Add, bidGroupWriteBlock, json, findWO, fetchTab, checklistGateResponse, maxPriceGateResponse, findRecentDuplicate, linkTimeEntriesToBill, softFail, ensureColumns, parseIdList (+4)  tests: invoice-work-done, money-bills-failure-reports, pending-info, time-to-bill (+3)
addVendorBillStandalone  L15972-16031  function async  tabs: Properties, Vendor_Bills, Vendors  calls: json, fetchTabs, vendorHasBillingPropertyAccess, computeStandaloneBillTotals, ensureColumns, findRecentDuplicate, addRow
vendorRequestPropertyAccess  L16039-16068  function async  tabs: Properties, Vendor_Access_Requests, Vendors  calls: json, fetchTabs, ensureColumns, addRow, getConfig, sendSMS, softFail  tests: auth-session-pin-failure-reports
listVendorAccessRequests  L16073-16082  function async  tabs: Vendor_Access_Requests  calls: fetchTab, json
vendorAccessRequestApprove  L16089-16124  function async  tabs: Vendor_Access_Requests, Vendors  calls: json, fetchTab, updateRow, ensureColumns, softFail  tests: auth-session-pin-failure-reports
editVendorBillReceipts  L16151-16218  function async  tabs: Invoice_Review, Vendor_Bills  calls: json, fetchTab, ensureColumns, updateRow, softFail, logWOAudit  tests: money-receipts-qb-failure-reports
vendorBillsOut  L16223-16223  function  calls: scrubPortalMoney  tests: portal-money-firewall
listVendorBills  L16224-16241  function async  tabs: Vendor_Bills  calls: fetchTab, json, vendorBillsOut  tests: portal-money-firewall, sheets-quota-stale-serve
vendorBillsTruckStock  L16249-16266  function async  tabs: Properties, Vendor_Bills, Vendors, Work_Orders  calls: fetchTabs, json
moveVendorBillToNewWO  L16281-16403  function async  tabs: Attachments, Vendor_Bills, Work_Orders  calls: json, fetchTab, findWO, createWorkOrder, woIsSilent, updateWOFields, updateRow, softFail, logWOAuditMany, logTelemetry  tests: money-proposals-qb-link-failure-reports
setVendorBillPendingInfo  L16425-16455  function async  tabs: Vendor_Bills  calls: json, ensureColumns, fetchTab, updateRow, logWOAudit  tests: pending-info
unapproveInvoiceReview  L16457-16497  function async  tabs: Invoice_Review, Vendor_Bills  calls: json, fetchTab, updateRow  tests: pending-info, withdraw-approval
qbUndoSend  L16520-16629  function async  tabs: Invoice_Review, Vendor_Bills, Vendor_Loan_Ledger  calls: json, fetchTab, unapproveInvoiceReview, qbAccessToken, qbApi, qbFault, qbTxnSafeToDelete, qbDeleteInvoiceSafe, qbDeleteBillSafe, updateRow, softFail, qbProposalRevert (+3)  tests: money-receipts-qb-failure-reports, proposal-netting-instant-fee
approveInvoiceReview  L16631-16786  function async  tabs: Invoice_Review, Vendor_Bills  calls: json, fetchTab, vendorBillBillable, bidGroupWriteBlock, scopeCoveringSignatureForWO, nonBillingReceiptIdsAmong, resolveApprovalPad, sameCents, softFail, ensureColumns, updateRow, addRow (+2)  tests: instant-fee-pad-credit-sweep, invoice-no-bill, money-receipts-qb-failure-reports, pending-info (+4)
approveInvoiceReviewBulk  L16804-16918  function async  tabs: Invoice_Review, Receipts, Scope_Signatures, Scopes, Vendor_Bills  calls: json, ensureColumns, sheetsRequest, idColIndex, nextSafeId, isMissingTabError, fetchTab, scopeCoveringSignature, nonBillingReceiptIdsAmong, sameCents, vendorBillBillable, col  tests: invoice-review-bulk, receipt-customer-card-nonbilling
estimateLineItemsCanonical  L16923-16925  function  tests: estimate-translation
retranslateEstimate  L16931-16947  function async  tabs: Estimates  calls: fetchTab, json, parseJsonCell, estimateEnglishFields, ensureColumns, updateRow, logTelemetry  tests: estimate-translation, json-cells-money-failure-reports
listEstimates  L16949-16955  function async  tabs: Estimates  calls: json, fetchTab
getAdminSmsRecipient  L16974-16977  function async  calls: fetchConfig, softFail  tests: fix-check
woLocationText  L16980-16993  function async  tabs: Properties, Units, Work_Orders  calls: propUnitText, fetchTab, findWO, logTelemetry  tests: proposal-netting-instant-fee
sendTemplatedSms  L16994-17012  function async  calls: getMessageTemplate, woLocationText, renderTemplate, getAdminSmsRecipient, smsGatedSend, softFail, logTelemetry  tests: deposit-paid-who-to-pay, estimate-sms, proposal-netting-instant-fee, proposal-read-status-owner-sms (+4)
fmtMoney  L17013-17013  arrow  tests: estimate-sms
vendorFirstName  L17014-17014  arrow  tests: deposit-paid-who-to-pay, scope-addons, vendor-assign-email
estimateSmsContext  L17015-17021  function async  tabs: Properties, Vendors, Work_Orders  calls: fetchTab, findWO  tests: deposit-paid-who-to-pay, scope-addons
notifyVendorTemplated  L17022-17027  function async  calls: estimateSmsContext, sendTemplatedSms, vendorFirstName  tests: estimate-skip-vendor-sms, push-approve-first, scope-return-to-wo, vendor-additional-work (+1)
estimatesAwaitingDecision  L17031-17054  function  tests: estimate-sms, scheduler
etDateString  L17055-17055  function  tests: deposit-paid-who-to-pay, estimate-sms, scheduler, send-failure-reports (+5)
processEstimateReminders  L17059-17081  function async  tabs: Estimates, Properties, Units, Vendors, Work_Orders  calls: etHour, fetchConfig, softFail, etDateString, fetchTab, estimatesAwaitingDecision, setConfigKey, propUnitText, fmtMoney, sendTemplatedSms  tests: estimate-sms, scheduler, send-failure-reports
firstMilestoneForSignature  L17083-17088  function  tests: deposit-paid-who-to-pay, who-to-pay-clearing, who-to-pay-duplicate-guard
depositMilestoneForSignature  L17091-17094  function  calls: firstMilestoneForSignature  tests: deposit-paid-who-to-pay, who-to-pay-clearing, who-to-pay-duplicate-guard
resolveScopeDepositInvoice  L17098-17106  function  calls: firstMilestoneForSignature, depositMilestoneForSignature  tests: deposit-paid-who-to-pay
classifyMissingDeposit  L17110-17116  function  tests: deposit-paid-who-to-pay
scopeDepositInvoiceId  L17120-17129  function async  tabs: Payment_Milestones, Scope_Signatures  calls: fetchTab, paymentMilestonesTab, resolveScopeDepositInvoice  tests: deposit-paid-who-to-pay
claimDepositTextMarker  L17138-17144  function async  calls: sheetsRequest, setConfigKey  tests: deposit-paid-who-to-pay
scopeDepositPaidTransition  L17145-17185  function async  tabs: Scopes  calls: fetchTab, scopeDepositInvoiceId, invalidateTabCache, setApprovalStage, claimDepositTextMarker, logAndCollectError, estimateSmsContext, sendTemplatedSms, send, vendorFirstName  tests: approval-stage, deposit-paid-who-to-pay, estimate-sms, qb-sync-sliced
logAndCollectError  L17188-17195  function async  calls: logTelemetry  tests: deposit-paid-who-to-pay, pay-run, qb-sync-sliced, quota-calm (+3)
depositSweepSurface  L17201-17234  function async  calls: alertDebounceOk, logTelemetry, setConfigKey, sendSMS  tests: deposit-paid-who-to-pay
depositSweepSkipSet  L17246-17249  function  tests: deposit-paid-who-to-pay
processDepositPaidSweep  L17250-17309  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes  calls: fetchConfig, logAndCollectError, depositSweepSkipSet, fetchTab, paymentMilestonesTab, softFail, sheetsQuotaBusyError, logTelemetry, qbAccessToken, depositSweepSurface, scopeDepositInvoiceId, classifyMissingDeposit (+2)  tests: deposit-paid-who-to-pay, estimate-sms, money-proposals-qb-link-failure-reports, qb-sync-sliced (+1)
flagEstimate  L17311-17330  function async  tabs: Estimates, Work_Orders  calls: json, fetchTabs, addonEstimateActionBlock, findWO, ensureColumns, updateRow, setApprovalStage, notifyVendorTemplated  tests: estimate-sms, scope-return-to-wo, vendor-additional-work
estimateNeedsInfo  L17331-17331  arrow  calls: flagEstimate
estimateDecline  L17332-17332  arrow  calls: flagEstimate
setApprovalStage  L17342-17360  function async  tabs: Scopes, Work_Orders  calls: ensureColumns, findWO, fetchTab, updateWOFields, updateRow  tests: approval-stage, deposit-paid-who-to-pay, estimate-skip-vendor-sms, estimate-translation (+5)
backfillApprovalStage  L17367-17410  function async  tabs: Estimates, Scopes, Work_Orders  calls: fetchTab, ensureColumns, updateWOFields, updateRow, json  tests: approval-stage
unapproveEstimate  L17412-17455  function async  tabs: Estimates, Vendors  calls: json, fetchTab, sheetsRequest, col, setApprovalStage, translateForVendorDetailed, sendSMS, logSMS  tests: approval-stage, vendor-translation, withdraw-approval
addonEstimateActionBlock  L17460-17468  function  tests: estimate-skip-vendor-sms, scope-return-to-wo, vendor-additional-work
