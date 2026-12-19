# worker-4 - worker.js lines 12968-17408
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

addonOwnerNotice  L12968-13033  function async  tabs: Attachments, Estimates, Owners, Properties, Units, Work_Orders  calls: json, fetchTabs, findWO, addonIsChild, addonLatestEstimate, softFail, addonPhotosByItem, addonParseItems, englishOnly, propUnitText, addonBuildOwnerNotice, fetchConfig (+5)  tests: send-failure-reports, vendor-additional-work
appendWONotes  L13035-13043  function async  tabs: Work_Orders  calls: fetchTab, findWO, json, updateWOFields
addonLiveChildren  L13061-13069  function  tests: vendor-additional-work, wo-duplicate
addonLiveChildrenMessage  L13070-13072  function  tests: wo-duplicate
woVoid  L13073-13116  function async  tabs: Estimates, Work_Orders  calls: json, ensureColumns, fetchTab, findWO, addonLiveChildren, addonLiveChildrenMessage, updateWOFields, logWOAudit  tests: vendor-additional-work, wo-bulk-void, wo-combine, wo-split (+1)
afterPhotoSkipPlan  L13126-13139  function  tests: after-photo-skip
woAfterPhotoSkip  L13140-13154  function async  tabs: Work_Orders  calls: json, ensureColumns, findWO, fetchTab, afterPhotoSkipPlan, updateWOFields, logWOAudit  tests: after-photo-skip
woUnvoid  L13156-13168  function async  tabs: Work_Orders  calls: json, fetchTab, findWO, updateWOFields, logWOAudit  tests: wo-combine, wo-split, wo-void
woBulkVoidMoneyBlockReason  L13187-13192  function  tests: wo-bulk-void
woBulkVoid  L13202-13242  function async  tabs: Vendor_Bills, Work_Orders  calls: json, ensureColumns, fetchTab, findWO, softFail, woBulkVoidMoneyBlockReason, woVoid, logTelemetry  tests: json-cells-gate-failure-reports, wo-bulk-void
mergeWOTextField  L13292-13298  function  tests: wo-combine
resolveCombineFields  L13308-13323  function  tests: wo-combine
woCombine  L13340-13506  function async  tabs: Owners, Properties, Tenants, Units, Work_Orders  calls: json, ensureColumns, fetchTab, findWO, findLockedVendorBillForWOs, resolveCombineFields, mergeWOTextField, updateWOFields, logWOAuditMany, woVoid, woUnvoid, tenantsForDispatch (+7)  tests: wo-combine, wo-duplicate
timeEntryReassignLock  L13523-13529  function  tests: wo-bulk-void, wo-split
vendorBillReassignLock  L13539-13545  function  tests: wo-bulk-void, wo-combine, wo-split
findLockedVendorBillForWOs  L13554-13566  function async  tabs: Invoice_Review, Vendor_Bills  calls: fetchTab, softFail, vendorBillReassignLock  tests: json-cells-gate-failure-reports, wo-combine, wo-duplicate, wo-split
woSplit  L13581-13760  function async  tabs: Invoice_Review, Owners, Properties, Tenants, Time_Entries, Units, Vendor_Bills, Work_Orders  calls: json, fetchTab, findWO, findLockedVendorBillForWOs, timeEntryReassignLock, vendorBillReassignLock, createWorkOrder, updateWOFields, logWOAuditMany, updateRow, logWOAudit, woVoid (+6)  tests: wo-duplicate, wo-split
getWorkOrdersList  L13767-13775  function async  tabs: Work_Orders  calls: fetchTab, json, demoHide  tests: vendor-additional-work, wo-combine, wo-void
woDupSerialize  L13836-13842  function  tests: wo-duplicate
isCancelledWOStatus  L13844-13844  function
isHiddenBidCopy  L13847-13849  function  tests: attachments-scope, owner-summary, repeat-units
isBidGroupWO  L13850-13850  function  tests: wo-duplicate
nextBidGroupId  L13851-13858  function  tests: wo-duplicate
woDupResetChecklist  L13862-13870  function  tests: wo-duplicate
bidLogTelemetry  L13873-13880  function async  calls: logTelemetry
bidStepFailed  L13882-13886  function async  calls: bidLogTelemetry
bidAppendRows  L13890-13907  function async  calls: invalidateTabCache, sheetsRequest, idColIndex
bidCountRows  L13908-13911  function async  calls: invalidateTabCache, fetchTab
bidFreshWOs  L13912-13912  function async  tabs: Work_Orders  calls: invalidateTabCache, fetchTab
bidWriteWOFields  L13916-13923  function async  calls: updateWOFields, findWO, bidFreshWOs
bidGroupWriteBlock  L13928-13945  function async  tabs: Work_Orders  calls: findWO, fetchTab, isBidGroupWO, isCancelledWOStatus, logTelemetry  tests: estimate-translation, wo-duplicate
woDupAppendCopy  L13950-14021  function async  tabs: Work_Orders  calls: ensureColumns, invalidateTabCache, sheetsRequest, idColIndex, nextBidGroupId, bidWriteWOFields, woDupResetChecklist, col  tests: wo-duplicate
woDuplicate  L14023-14159  function async  tabs: Attachments, Vendors, WO_Audit, WO_Tenants  calls: bidLogTelemetry, json, fail, bidFreshWOs, findWO, fetchTab, isCancelledWOStatus, woDupSerialize, woDupAppendCopy, bidStepFailed, woDupResetChecklist, bidAppendRows (+2)  tests: wo-duplicate
woBidGroupUnlink  L14162-14192  function async  tabs: WO_Audit  calls: bidLogTelemetry, json, fail, woDupSerialize, bidFreshWOs, findWO, bidWriteWOFields, bidStepFailed, bidAppendRows  tests: wo-duplicate
woBidGroupGet  L14195-14214  function async  tabs: Estimates, Vendors, Work_Orders  calls: json, fetchTab, findWO  tests: wo-duplicate
bidCancelClassify  L14217-14242  function  calls: isCancelledWOStatus  tests: wo-duplicate
bidWoAddress  L14247-14251  function  calls: formatUnitLabel
bidCancelVendorMessage  L14252-14257  function  tests: wo-duplicate
vendorSmsDetailFromResult  L14260-14267  function  calls: isStaging  tests: wo-duplicate
vendorAssignEmailPlan  L14276-14285  function  calls: smsToggleOn, smsPropertyGateFlags  tests: vendor-assign-email
vendorAssignEmailBuild  L14287-14303  function  calls: _escHtml, vendorFirstName  tests: vendor-assign-email
sendVendorAssignEmail  L14307-14333  function async  calls: vendorAssignEmailPlan, reportFailure, vendorAssignEmailBuild, vendorPortalLink, gmailSendEmail, logMessageAudit  tests: vendor-assign-email
bidCancelVendorPlan  L14336-14349  function  calls: normalizePhone, bidCancelVendorMessage, bidWoAddress  tests: wo-duplicate
bidCancelNotifyVendor  L14353-14385  function async  tabs: Message_Queue  calls: bidCancelVendorPlan, ensureSmsInfra, invalidateTabCache, fetchTab, smsGatedSend, vendorSmsDetailFromResult, bidLogTelemetry  tests: wo-duplicate
bidWinnerNotifyPlan  L14393-14415  function  tests: wo-duplicate
bidWinnerNotifyDiff  L14416-14422  function  tests: wo-duplicate
woBidGroupCancel  L14425-14587  function async  tabs: Invoice_Review, Properties, Time_Entries, Units, Vendor_Bills, Vendors, WO_Audit, Work_Orders  calls: bidLogTelemetry, json, fail, bidFreshWOs, findWO, isCancelledWOStatus, bidWinnerNotifyPlan, bidWinnerNotifyDiff, fetchTab, bidCancelClassify, isQuietHoursNow, bidCancelVendorPlan (+8)  tests: wo-duplicate
assignVendor  L14589-14713  function async  tabs: Owners, Properties, Tenants, Units, Vendors, Work_Orders  calls: woSkipSet, fetchTabs, findWO, json, tenantsForDispatch, formatUnitLabel, vendorPortalLink, smsGatedSend, vendorSmsDetailFromResult, fetchConfig, reportFailure, sendVendorAssignEmail (+7)  tests: fi-wo-convert, managed-by, recurring-wo, scope-addons (+8)
checklistUnresolvedItems  L14719-14719  function  calls: parseChecklistItems  tests: invoice-work-done, json-cells-gate-failure-reports
checklistGateMessage  L14721-14727  function  tests: invoice-work-done
checklistGateResponse  L14730-14738  function async  tabs: Vendors  calls: checklistUnresolvedItems, fetchTab, softFail, json, checklistGateMessage  tests: invoice-work-done, json-cells-gate-failure-reports, wo-max-price
maxPriceNum  L14746-14749  function  tests: seasonal-pm-pack, vendor-invoice-v2-portal, wo-max-price
estimateSubtotalOf  L14751-14755  function  calls: parseJsonCell  tests: json-cells-money-failure-reports, vendor-invoice-v2-portal, wo-max-price
woMaxCeiling  L14758-14765  function  calls: maxPriceNum, estimateSubtotalOf  tests: json-cells-money-failure-reports, wo-max-price
maxPriceMoney  L14767-14767  function  tests: wo-max-price
maxPriceGateResponse  L14770-14784  function async  tabs: Estimates, Vendors  calls: maxPriceNum, woMaxCeiling, fetchTab, softFail, vendorWantsSpanish, maxPriceMoney, json  tests: json-cells-gate-failure-reports, json-cells-money-failure-reports, wo-max-price
setWoMaxPrice  L14787-14809  function async  tabs: Work_Orders  calls: json, maxPriceNum, findWO, fetchTab, ensureColumns, updateWOFields, invalidateTabCache, logWOAudit, softFail  tests: json-cells-gate-failure-reports, wo-max-price
woStatusNotifyPlan  L14817-14856  function async  tabs: Owners, Properties, Tenants, Units, Work_Orders  calls: findWO, fetchTab, woIsSilent, fetchConfig, fetchTabs, formatUnitLabel, smsGateEvalFor, tenantsForDispatch, isTenantNotifiable, open, woJobLabel, shouldNotifyOwner (+1)  tests: wo-status-popup
woStatusPreview  L14857-14866  function async  calls: woStatusNotifyPlan, json, reportFailure  tests: wo-status-popup
updateStatus  L14868-14990  function async  tabs: Estimates, Owners, Properties, Tenants, Units, Vendors, Work_Orders  calls: json, fetchTab, findWO, addonLiveChildren, addonLiveChildrenMessage, checklistGateResponse, woSkipSet, translateToEnglish, ensureColumns, updateWOFields, logWOAudit, resetVendorNudgeClock (+14)  tests: failure-alert-dead-man-switch, invoice-work-done, owner-notify, owner-scheduled-fix (+5)
saveChecklist  L14996-15005  function async  tabs: Work_Orders  calls: json, ensureColumns, updateWOFields, logWOAudit, softFail  tests: helper-vendors, json-cells-gate-failure-reports
retiredLogInvoice  L15013-15017  function async  calls: logTelemetry, json  tests: invoice-single-path
sameCents  L15022-15025  function  tests: invoice-review-bulk, invoice-single-path
vendorWorkorders  L15029-15082  function async  tabs: Config, Keys, Master_Key_Holders, Master_Keys, Properties, Tenants, Units, Vendors, Work_Orders  calls: json, fetchTabs, configFromValues, isMissingTabError, fetchConfig, fetchMasterKeyHolders, parseJsonCell, enrichWO, helperVendorsEnabled, vendorWasHelperOn, vendorWantsSpanish, localizeVendorDescriptions (+3)  tests: fewer-sheets-reads, json-cells-safe-failure-reports, sheets-quota-stale-serve, vendor-additional-work (+1)
descFingerprint  L15090-15090  function  tests: vendor-description-spanish
localizeVendorDescriptions  L15091-15123  function async  tabs: Work_Orders  calls: descFingerprint, ensureColumns, translateForVendorDetailed, updateRowVerified, logTelemetry  tests: fewer-sheets-reads, vendor-description-spanish
tenantWorkorders  L15125-15166  function async  tabs: Keys, Owners, Properties, Tenants, Units, Vendors, Work_Orders  calls: json, fetchTabs, tenantCanSeeWO, enrichWO  tests: attachments-scope, tenant-held-display, wo-duplicate
ownerWorkorders  L15168-15187  function async  tabs: Keys, Properties, Tenants, Units, Vendors, Work_Orders  calls: json, fetchTabs, isHiddenBidCopy, enrichWO, ownerPick  tests: vendor-additional-work, wo-duplicate
ownerPick  L15216-15221  function  tests: attachments-scope
ownerAuditView  L15225-15246  function  calls: ownerPick, externalSafeNotes, externalSafeText  tests: portal-admin-view
enrichWO  L15248-15366  function  calls: isTenantCurrent, resolveTrade, getWOLockboxes, stripInternalNotes, stripExternalMoney  tests: access-code-visibility, billing-log-not-notes, external-money-strip, fewer-sheets-reads (+9)
stripInternalNotes  L15375-15387  function  tests: vendor-internal-notes-strip
externalSafeText  L15409-15420  function  tests: external-money-strip
externalSafeNotes  L15422-15424  function  tests: external-money-strip, portal-admin-view
stripExternalMoney  L15425-15432  function  calls: externalSafeNotes, externalSafeText  tests: external-money-strip, owner-nte, portal-money-firewall, vendor-internal-notes-strip (+1)
getPropertyFull  L15434-15442  function async  tabs: Keys, Properties, Tenants, Units  calls: json, fetchTabs
getBuildingInfo  L15444-15451  function async  tabs: Properties, Units  calls: json, fetchTabs
saveBuildingInfo  L15453-15458  function async  tabs: Properties, Units  calls: updateRow, json
ownerProperties  L15460-15468  function async  tabs: Properties, Units  calls: json, fetchTabs, ownerPick
saveCacheEntry  L15470-15479  function async  tabs: Troubleshooting_Cache  calls: sheetsRequest, updateRow, nextSafeId, json
flagCacheEntry  L15480-15480  function async  tabs: Troubleshooting_Cache  calls: updateRow
refreshCacheEntry  L15481-15481  function async  tabs: Troubleshooting_Cache  calls: updateRow
generatePIN  L15486-15491  function
regeneratePIN  L15493-15515  function async  calls: json, fetchTab, generatePIN, updateRow, sendPinMessage
sendPinMessage  L15517-15587  function async  tabs: Owner_Users, Owners, Properties, Tenants, Units, Vendors  calls: json, fetchTabs, formatUnitLabel, fetchTab, fetchConfig, getMessageTemplate, withTenantStopNote, renderTemplate, vendorWantsSpanish, translateForVendorDetailed, smsSendVerdict, sendSMS (+2)  tests: delivery-relay, queue-v3, vendor-translation, welcome-send
welcomeSendOwner  L15600-15626  function async  calls: fetchTab, json, fetchConfig, getMessageTemplate, renderTemplate, smsSendVerdict, sendSMS, ensureColumns, updateRowVerified, logTelemetry, logSMS
welcomeSend  L15628-15719  function async  tabs: Owners, Properties, Tenants, Units, Vendors  calls: json, welcomeSendOwner, fetchTabs, formatUnitLabel, fetchConfig, getMessageTemplate, renderTemplate, fetchTab, withTenantStopNote, withWelcomeRatesNote, smsGatedSend, ensureColumns (+2)  tests: delivery-relay, queue-v3, welcome-send
sendPropertyNotice  L15730-15794  function async  tabs: Owners, Properties, Tenants, Units  calls: json, fetchTabs, isTenantCurrent, fetchConfig, formatUnitLabel, getMessageTemplate, renderTemplate, smsGatedSend, reportFailure, gmailSendEmail
parseHolidayMap  L15802-15812  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, send-failure-reports, vendor-invoice-confirmation-email (+2)
nextBusinessDay  L15819-15834  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, vendor-invoice-confirmation-email, who-to-pay-clearing (+1)
vendorPaymentWindow  L15839-15845  function  calls: nextBusinessDay  tests: send-failure-reports, vendor-invoice-confirmation-email
sendVendorInvoiceConfirmationEmail  L15855-15962  function async  tabs: Properties, Vendors, Work_Orders  calls: fetchConfig, fetchTabSoft, ensureColumns, sendFailure, sendSMS, softFail, updateRow, findWO, translateText, parseHolidayMap, vendorPaymentWindow, makeSessionToken (+4)  tests: send-failure-reports, vendor-translation
ensureLoanLedgerTab  L15981-15988  function async  tabs: Vendor_Loan_Ledger  calls: sheetsRequest, ensureColumns
getVendorLoanBalance  L15994-15999  function async  tabs: Vendor_Loan_Ledger  calls: fetchTab, softFail  tests: json-cells-gate-failure-reports
addVendorLoanEntry  L16004-16026  function async  tabs: Vendor_Loan_Ledger  calls: ensureLoanLedgerTab, getVendorLoanBalance, addRow
vendorLoanGet  L16030-16039  function async  tabs: Vendor_Loan_Ledger  calls: json, fetchTab
vendorLoanAdd  L16045-16057  function async  calls: json, addVendorLoanEntry
computeLoanDeduction  L16073-16091  function  tests: vendor-loan-deduction
computeVendorLoanAdjustment  L16100-16111  function async  calls: getVendorLoanBalance, computeLoanDeduction
recordVendorLoanDeduction  L16116-16122  function async  calls: addVendorLoanEntry
invoiceV2Round  L16151-16151  function  tests: receipt-customer-card-nonbilling, vendor-invoice-v2-portal, vendor-invoice-v2
vendorContactSms  L16154-16157  function  tests: vendor-invoice-v2-portal
invoiceV2Listed  L16159-16163  function  tests: fewer-sheets-reads, vendor-invoice-v2
isInvoiceV2  L16165-16165  function async  calls: fetchConfig, invoiceV2Listed
invoiceV2Day  L16167-16173  function  calls: etDateString  tests: time-to-bill, vendor-invoice-v2
vendorBillBillable  L16175-16179  function  tests: invoice-review-bulk, vendor-invoice-v2, vendor-suggest
invoiceV2IsV2Bill  L16181-16181  function  tests: time-to-bill, vendor-invoice-v2
invoiceV2OldBillFor  L16185-16197  function  calls: invoiceV2Day, invoiceV2IsV2Bill  tests: time-to-bill, vendor-invoice-v2
invoiceV2PayMode  L16198-16198  function  tests: vendor-invoice-v2-portal, vendor-invoice-v2
invoiceV2Compute  L16200-16228  function  calls: invoiceV2Round, invoiceV2PayMode  tests: vendor-invoice-v2-portal, vendor-invoice-v2
invoiceV2NewestApproved  L16230-16234  function  tests: vendor-invoice-v2-portal
vendorBillCeilingV2  L16236-16241  function  calls: maxPriceNum, invoiceV2NewestApproved, invoiceV2Round, estimateSubtotalOf  tests: vendor-invoice-v2-portal, wo-max-price
invoiceV2SkipJson  L16243-16246  function  tests: vendor-invoice-v2-portal
invoiceV2LiveBillFor  L16248-16250  function  calls: invoiceV2IsV2Bill
photoSkipsRead  L16257-16270  function  tests: vendor-invoice-v2-portal, vendor-invoice-v2
photoRuleV2  L16275-16285  function  tests: vendor-invoice-v2-portal, vendor-invoice-v2
photoSkipsFromJson  L16287-16292  function  tests: vendor-invoice-v2-hub, vendor-invoice-v2-portal
invoiceV2Check  L16297-16334  function  calls: photoRuleV2  tests: vendor-invoice-v2-portal, vendor-invoice-v2
invoiceV2SharedReceiptWarnings  L16336-16352  function  calls: invoiceV2Round  tests: receipt-customer-card-nonbilling, vendor-invoice-v2
invoiceV2Refuse  L16353-16353  function  calls: json
invoiceV2MissingResponse  L16354-16356  function  calls: invoiceV2Refuse
invoiceV2RecentTwin  L16361-16373  function  calls: invoiceV2IsV2Bill, invoiceV2Round  tests: vendor-invoice-v2
invoiceV2AfterPayable  L16375-16378  function async  calls: autoMatchVendorToQbo, softFail, sendVendorInvoiceConfirmationEmail
invoiceV2Plan  L16379-16461  function async  tabs: Attachments, Estimates, Receipts, Time_Entries, Vendor_Bills, Vendors, Work_Orders  calls: invoiceV2Refuse, fetchTabs, findWO, helperBillContext, parseIdList, invoiceV2OldBillFor, receiptIsNonBilling, json, invoiceV2Compute, invoiceV2Round, invoiceV2RecentTwin, softFail (+12)  tests: vendor-invoice-v2-hub, vendor-invoice-v2-portal
invoiceV2VerifyLinks  L16463-16468  function async  tabs: Time_Entries  calls: invalidateTabCache, fetchTab
invoiceV2Unlink  L16469-16474  function async  tabs: Time_Entries  calls: fetchTab, updateRowVerified
invoiceV2Add  L16476-16525  function async  tabs: Vendor_Bills  calls: isInvoiceV2, invoiceV2Refuse, bidGroupWriteBlock, json, invoiceV2Plan, invoiceV2LiveBillFor, ensureColumns, addRow, softFail, invalidateTabCache, invoiceV2RecentTwin, fetchTab (+7)  tests: vendor-invoice-v2
invoiceV2Replace  L16527-16568  function async  tabs: Invoice_Review, Time_Entries, Vendor_Bills  calls: json, invalidateTabCache, fetchTab, invoiceV2Refuse, isInvoiceV2, invoiceV2IsV2Bill, invoiceV2LockedReason, invoiceV2Plan, ensureColumns, updateRowVerified, linkTimeEntriesToBill, invoiceV2VerifyLinks (+3)
invoiceV2LockedReason  L16570-16575  function  tests: helper-vendors, vendor-invoice-v2
invoiceV2Withdraw  L16577-16593  function async  tabs: Vendor_Bills  calls: json, invalidateTabCache, fetchTab, invoiceV2Refuse, invoiceV2Unlink, softFail, invoiceV2IsV2Bill, updateRowVerified
invoiceV2Review  L16596-16627  function async  tabs: Vendor_Bills  calls: json, invalidateTabCache, fetchTab, ensureColumns, softFail, updateRowVerified, notifyVendorTemplated, invoiceV2AfterPayable
addVendorBill  L16629-16731  function async  tabs: Vendor_Bills, Work_Orders  calls: invoiceV2Add, bidGroupWriteBlock, json, helperBillContext, findWO, fetchTab, softFail, checklistGateResponse, maxPriceGateResponse, findRecentDuplicate, linkTimeEntriesToBill, ensureColumns (+5)  tests: invoice-work-done, money-bills-failure-reports, pending-info, time-to-bill (+3)
addVendorBillStandalone  L16747-16806  function async  tabs: Properties, Vendor_Bills, Vendors  calls: json, fetchTabs, vendorHasBillingPropertyAccess, computeStandaloneBillTotals, ensureColumns, findRecentDuplicate, addRow
vendorRequestPropertyAccess  L16814-16843  function async  tabs: Properties, Vendor_Access_Requests, Vendors  calls: json, fetchTabs, ensureColumns, addRow, getConfig, sendSMS, softFail  tests: auth-session-pin-failure-reports
listVendorAccessRequests  L16848-16857  function async  tabs: Vendor_Access_Requests  calls: fetchTab, json
vendorAccessRequestApprove  L16864-16899  function async  tabs: Vendor_Access_Requests, Vendors  calls: json, fetchTab, updateRow, ensureColumns, softFail  tests: auth-session-pin-failure-reports
editVendorBillReceipts  L16926-16993  function async  tabs: Invoice_Review, Vendor_Bills  calls: json, fetchTab, ensureColumns, updateRow, softFail, logWOAudit  tests: money-receipts-qb-failure-reports
vendorBillsOut  L16998-16998  function  calls: scrubPortalMoney  tests: portal-money-firewall
listVendorBills  L16999-17020  function async  tabs: Vendor_Bills  calls: fetchTab, json, vendorBillsOut, sheetsQuotaBusyError, softFail  tests: portal-money-firewall, sheets-quota-stale-serve
vendorBillsTruckStock  L17028-17045  function async  tabs: Properties, Vendor_Bills, Vendors, Work_Orders  calls: fetchTabs, json
moveVendorBillToNewWO  L17060-17182  function async  tabs: Attachments, Vendor_Bills, Work_Orders  calls: json, fetchTab, findWO, createWorkOrder, woIsSilent, updateWOFields, updateRow, softFail, logWOAuditMany, logTelemetry  tests: money-proposals-qb-link-failure-reports
setVendorBillPendingInfo  L17204-17234  function async  tabs: Vendor_Bills  calls: json, ensureColumns, fetchTab, updateRow, logWOAudit  tests: pending-info
unapproveInvoiceReview  L17236-17276  function async  tabs: Invoice_Review, Vendor_Bills  calls: json, fetchTab, updateRow  tests: pending-info, withdraw-approval
qbUndoSend  L17299-17408  function async  tabs: Invoice_Review, Vendor_Bills, Vendor_Loan_Ledger  calls: json, fetchTab, unapproveInvoiceReview, qbAccessToken, qbApi, qbFault, qbTxnSafeToDelete, qbDeleteInvoiceSafe, qbDeleteBillSafe, updateRow, softFail, qbProposalRevert (+3)  tests: money-receipts-qb-failure-reports, proposal-netting-instant-fee
