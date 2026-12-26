# worker-4 - worker.js lines 13067-17369
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

addonList  L13067-13106  function async  tabs: Attachments, Estimates, Work_Orders  calls: json, fetchTabs, addonIsDraft, findWO, addonLatestEstimate, addonPhotosByItem, parseJsonCell, addonParseItems  tests: json-cells-money-failure-reports, vendor-additional-work-shape, vendor-additional-work
addonBuildOwnerNotice  L13111-13126  function  calls: esc  tests: send-failure-reports, vendor-additional-work
addonEmailGate  L13131-13141  function  calls: smsGateDecision, propertyOwnerEmailOn  tests: property-toggles, send-failure-reports, vendor-additional-work
addonOwnerNotice  L13144-13209  function async  tabs: Attachments, Estimates, Owners, Properties, Units, Work_Orders  calls: json, fetchTabs, findWO, addonIsChild, addonLatestEstimate, softFail, addonPhotosByItem, addonParseItems, englishOnly, propUnitText, addonBuildOwnerNotice, fetchConfig (+5)  tests: send-failure-reports, vendor-additional-work
appendWONotes  L13211-13219  function async  tabs: Work_Orders  calls: fetchTab, findWO, json, updateWOFields
addonLiveChildren  L13237-13245  function  tests: vendor-additional-work, wo-duplicate
addonLiveChildrenMessage  L13246-13248  function  tests: wo-duplicate
woVoid  L13249-13292  function async  tabs: Estimates, Work_Orders  calls: json, ensureColumns, fetchTab, findWO, addonLiveChildren, addonLiveChildrenMessage, updateWOFields, logWOAudit  tests: vendor-additional-work, wo-bulk-void, wo-combine, wo-split (+1)
afterPhotoSkipPlan  L13302-13315  function  tests: after-photo-skip
woAfterPhotoSkip  L13316-13330  function async  tabs: Work_Orders  calls: json, ensureColumns, findWO, fetchTab, afterPhotoSkipPlan, updateWOFields, logWOAudit  tests: after-photo-skip
woUnvoid  L13332-13344  function async  tabs: Work_Orders  calls: json, fetchTab, findWO, updateWOFields, logWOAudit  tests: wo-combine, wo-split, wo-void
woBulkVoidMoneyBlockReason  L13363-13368  function  tests: wo-bulk-void
woBulkVoid  L13378-13418  function async  tabs: Vendor_Bills, Work_Orders  calls: json, ensureColumns, fetchTab, findWO, softFail, woBulkVoidMoneyBlockReason, woVoid, logTelemetry  tests: json-cells-gate-failure-reports, wo-bulk-void
mergeWOTextField  L13468-13474  function  tests: wo-combine
resolveCombineFields  L13484-13499  function  tests: wo-combine
woCombine  L13516-13682  function async  tabs: Owners, Properties, Tenants, Units, Work_Orders  calls: json, ensureColumns, fetchTab, findWO, findLockedVendorBillForWOs, resolveCombineFields, mergeWOTextField, updateWOFields, logWOAuditMany, woVoid, woUnvoid, tenantsForDispatch (+7)  tests: wo-combine, wo-duplicate
timeEntryReassignLock  L13699-13705  function  tests: wo-bulk-void, wo-split
vendorBillReassignLock  L13715-13721  function  tests: wo-bulk-void, wo-combine, wo-split
findLockedVendorBillForWOs  L13730-13742  function async  tabs: Invoice_Review, Vendor_Bills  calls: fetchTab, softFail, vendorBillReassignLock  tests: json-cells-gate-failure-reports, wo-combine, wo-duplicate, wo-split
woSplit  L13757-13936  function async  tabs: Invoice_Review, Owners, Properties, Tenants, Time_Entries, Units, Vendor_Bills, Work_Orders  calls: json, fetchTab, findWO, findLockedVendorBillForWOs, timeEntryReassignLock, vendorBillReassignLock, createWorkOrder, updateWOFields, logWOAuditMany, updateRow, logWOAudit, woVoid (+6)  tests: wo-duplicate, wo-split
getWorkOrdersList  L13943-13951  function async  tabs: Work_Orders  calls: fetchTab, json, demoHide  tests: vendor-additional-work, wo-combine, wo-void
woDupSerialize  L14012-14018  function  tests: wo-duplicate
isCancelledWOStatus  L14020-14020  function
isHiddenBidCopy  L14023-14025  function  tests: attachments-scope, owner-summary, repeat-units, wo-who-gets-messages
isBidGroupWO  L14026-14026  function  tests: wo-duplicate
nextBidGroupId  L14027-14034  function  tests: wo-duplicate
woDupResetChecklist  L14038-14048  function  tests: checklist-merge, wo-duplicate
bidLogTelemetry  L14051-14058  function async  calls: logTelemetry
bidStepFailed  L14060-14064  function async  calls: bidLogTelemetry
bidAppendRows  L14068-14085  function async  calls: invalidateTabCache, sheetsRequest, idColIndex
bidCountRows  L14086-14089  function async  calls: invalidateTabCache, fetchTab
bidFreshWOs  L14090-14090  function async  tabs: Work_Orders  calls: invalidateTabCache, fetchTab
bidWriteWOFields  L14094-14101  function async  calls: updateWOFields, findWO, bidFreshWOs
bidGroupWriteBlock  L14106-14123  function async  tabs: Work_Orders  calls: findWO, fetchTab, isBidGroupWO, isCancelledWOStatus, logTelemetry  tests: estimate-translation, wo-duplicate
woDupAppendCopy  L14128-14199  function async  tabs: Work_Orders  calls: ensureColumns, invalidateTabCache, sheetsRequest, idColIndex, nextBidGroupId, bidWriteWOFields, woDupResetChecklist, col  tests: wo-duplicate
woDuplicate  L14201-14337  function async  tabs: Attachments, Vendors, WO_Audit, WO_Tenants  calls: bidLogTelemetry, json, fail, bidFreshWOs, findWO, fetchTab, isCancelledWOStatus, woDupSerialize, woDupAppendCopy, bidStepFailed, woDupResetChecklist, bidAppendRows (+2)  tests: wo-duplicate
woBidGroupUnlink  L14340-14370  function async  tabs: WO_Audit  calls: bidLogTelemetry, json, fail, woDupSerialize, bidFreshWOs, findWO, bidWriteWOFields, bidStepFailed, bidAppendRows  tests: wo-duplicate
woBidGroupGet  L14373-14392  function async  tabs: Estimates, Vendors, Work_Orders  calls: json, fetchTab, findWO  tests: wo-duplicate
bidCancelClassify  L14395-14420  function  calls: isCancelledWOStatus  tests: wo-duplicate
bidWoAddress  L14425-14429  function  calls: formatUnitLabel
bidCancelVendorMessage  L14430-14435  function  tests: wo-duplicate
vendorSmsDetailFromResult  L14438-14447  function  calls: isStaging  tests: wo-duplicate
vendorAssignEmailPlan  L14456-14465  function  calls: smsToggleOn, smsPropertyGateFlags  tests: vendor-assign-email
vendorAssignEmailBuild  L14467-14483  function  calls: _escHtml, vendorFirstName  tests: vendor-assign-email
sendVendorAssignEmail  L14487-14513  function async  calls: vendorAssignEmailPlan, reportFailure, vendorAssignEmailBuild, vendorPortalLink, gmailSendEmail, logMessageAudit  tests: vendor-assign-email
bidCancelVendorPlan  L14516-14529  function  calls: normalizePhone, bidCancelVendorMessage, bidWoAddress  tests: wo-duplicate
bidCancelNotifyVendor  L14533-14565  function async  tabs: Message_Queue  calls: bidCancelVendorPlan, ensureSmsInfra, invalidateTabCache, fetchTab, smsGatedSend, vendorSmsDetailFromResult, bidLogTelemetry  tests: wo-duplicate
bidWinnerNotifyPlan  L14573-14595  function  tests: wo-duplicate
bidWinnerNotifyDiff  L14596-14602  function  tests: wo-duplicate
woBidGroupCancel  L14605-14767  function async  tabs: Invoice_Review, Properties, Time_Entries, Units, Vendor_Bills, Vendors, WO_Audit, Work_Orders  calls: bidLogTelemetry, json, fail, bidFreshWOs, findWO, isCancelledWOStatus, bidWinnerNotifyPlan, bidWinnerNotifyDiff, fetchTab, bidCancelClassify, isQuietHoursNow, bidCancelVendorPlan (+8)  tests: wo-duplicate
assignVendor  L14769-14893  function async  tabs: Owners, Properties, Tenants, Units, Vendors, Work_Orders  calls: woSkipSet, fetchTabs, findWO, json, tenantsForDispatch, formatUnitLabel, vendorPortalLink, smsGatedSend, vendorSmsDetailFromResult, fetchConfig, reportFailure, sendVendorAssignEmail (+7)  tests: fi-wo-convert, managed-by, recurring-wo, scope-addons (+8)
checklistUnresolvedItems  L14899-14899  function  calls: parseChecklistItems  tests: invoice-work-done, json-cells-gate-failure-reports
checklistGateMessage  L14901-14907  function  tests: invoice-work-done
checklistGateResponse  L14910-14918  function async  tabs: Vendors  calls: checklistUnresolvedItems, fetchTab, softFail, json, checklistGateMessage  tests: invoice-work-done, json-cells-gate-failure-reports, wo-max-price
maxPriceNum  L14926-14929  function  tests: seasonal-pm-pack, vendor-invoice-v2-portal, wo-max-price
estimateSubtotalOf  L14931-14935  function  calls: parseJsonCell  tests: json-cells-money-failure-reports, vendor-invoice-v2-portal, wo-max-price
woMaxCeiling  L14938-14945  function  calls: maxPriceNum, estimateSubtotalOf  tests: json-cells-money-failure-reports, wo-max-price
maxPriceMoney  L14947-14947  function  tests: wo-max-price
maxPriceGateResponse  L14950-14964  function async  tabs: Estimates, Vendors  calls: maxPriceNum, woMaxCeiling, fetchTab, softFail, vendorWantsSpanish, maxPriceMoney, json  tests: json-cells-gate-failure-reports, json-cells-money-failure-reports, wo-max-price
setWoMaxPrice  L14967-14989  function async  tabs: Work_Orders  calls: json, maxPriceNum, findWO, fetchTab, ensureColumns, updateWOFields, invalidateTabCache, logWOAudit, softFail  tests: json-cells-gate-failure-reports, wo-max-price
woStatusNotifyPlan  L14997-15036  function async  tabs: Owners, Properties, Tenants, Units, Work_Orders  calls: findWO, fetchTab, woIsSilent, fetchConfig, fetchTabs, formatUnitLabel, smsGateEvalFor, tenantsForDispatch, isTenantNotifiable, open, woJobLabel, shouldNotifyOwner (+2)  tests: wo-status-popup
woStatusPreview  L15037-15046  function async  calls: woStatusNotifyPlan, json, reportFailure  tests: wo-status-popup
updateStatus  L15048-15170  function async  tabs: Estimates, Owners, Properties, Tenants, Units, Vendors, Work_Orders  calls: json, fetchTab, findWO, addonLiveChildren, addonLiveChildrenMessage, checklistGateResponse, woSkipSet, translateToEnglish, ensureColumns, updateWOFields, logWOAudit, resetVendorNudgeClock (+14)  tests: failure-alert-dead-man-switch, invoice-work-done, owner-notify, owner-scheduled-fix (+5)
checklistReadStrict  L15201-15207  function  calls: parseChecklistItems  tests: checklist-merge
checklistNewId  L15208-15210  function
checklistWithIds  L15212-15222  function  calls: checklistNewId
checklistStripMoney  L15224-15228  function
checklistForNew  L15230-15235  function  calls: checklistReadStrict, checklistStripMoney, checklistWithIds  tests: checklist-merge
mergeChecklist  L15236-15326  function  calls: checklistWithIds, find, checklistStripMoney  tests: checklist-merge
saveChecklist  L15329-15376  function async  tabs: Work_Orders  calls: json, ensureColumns, invalidateTabCache, findWO, fetchTab, softFail, checklistReadStrict, reportFailure, mergeChecklist, updateWOFields, logWOAudit  tests: checklist-merge, helper-vendors, json-cells-gate-failure-reports
retiredLogInvoice  L15384-15388  function async  calls: logTelemetry, json  tests: invoice-single-path
sameCents  L15393-15396  function  tests: invoice-review-bulk, invoice-single-path
vendorWorkorders  L15400-15453  function async  tabs: Config, Keys, Master_Key_Holders, Master_Keys, Properties, Tenants, Units, Vendors, Work_Orders  calls: json, fetchTabs, configFromValues, isMissingTabError, fetchConfig, fetchMasterKeyHolders, parseJsonCell, enrichWO, helperVendorsEnabled, vendorWasHelperOn, vendorWantsSpanish, localizeVendorDescriptions (+3)  tests: fewer-sheets-reads, json-cells-safe-failure-reports, sheets-quota-stale-serve, vendor-additional-work (+1)
descFingerprint  L15461-15461  function  tests: vendor-description-spanish
localizeVendorDescriptions  L15462-15494  function async  tabs: Work_Orders  calls: descFingerprint, ensureColumns, translateForVendorDetailed, updateRowVerified, logTelemetry  tests: fewer-sheets-reads, vendor-description-spanish
tenantWorkorders  L15496-15537  function async  tabs: Keys, Owners, Properties, Tenants, Units, Vendors, Work_Orders  calls: json, fetchTabs, tenantCanSeeWO, enrichWO  tests: attachments-scope, tenant-held-display, wo-duplicate
ownerWorkorders  L15539-15558  function async  tabs: Keys, Properties, Tenants, Units, Vendors, Work_Orders  calls: json, fetchTabs, isHiddenBidCopy, woHiddenFromOwner, enrichWO, ownerPick  tests: vendor-additional-work, wo-duplicate, wo-who-gets-messages
ownerPick  L15587-15592  function  tests: attachments-scope
ownerAuditView  L15596-15617  function  calls: ownerPick, externalSafeNotes, externalSafeText  tests: portal-admin-view
enrichWO  L15619-15737  function  calls: isTenantCurrent, resolveTrade, getWOLockboxes, stripInternalNotes, stripExternalMoney  tests: access-code-visibility, billing-log-not-notes, external-money-strip, fewer-sheets-reads (+9)
stripInternalNotes  L15746-15758  function  tests: vendor-internal-notes-strip
externalSafeText  L15780-15791  function  tests: external-money-strip
externalSafeNotes  L15793-15795  function  tests: external-money-strip, portal-admin-view
stripExternalMoney  L15796-15803  function  calls: externalSafeNotes, externalSafeText  tests: external-money-strip, owner-nte, portal-money-firewall, vendor-internal-notes-strip (+1)
getPropertyFull  L15805-15813  function async  tabs: Keys, Properties, Tenants, Units  calls: json, fetchTabs
getBuildingInfo  L15815-15822  function async  tabs: Properties, Units  calls: json, fetchTabs
saveBuildingInfo  L15824-15829  function async  tabs: Properties, Units  calls: updateRow, json
ownerProperties  L15831-15839  function async  tabs: Properties, Units  calls: json, fetchTabs, ownerPick
saveCacheEntry  L15841-15850  function async  tabs: Troubleshooting_Cache  calls: sheetsRequest, updateRow, nextSafeId, json
flagCacheEntry  L15851-15851  function async  tabs: Troubleshooting_Cache  calls: updateRow
refreshCacheEntry  L15852-15852  function async  tabs: Troubleshooting_Cache  calls: updateRow
generatePIN  L15857-15862  function
regeneratePIN  L15864-15886  function async  calls: json, fetchTab, generatePIN, updateRow, sendPinMessage
sendPinMessage  L15888-15958  function async  tabs: Owner_Users, Owners, Properties, Tenants, Units, Vendors  calls: json, fetchTabs, formatUnitLabel, fetchTab, fetchConfig, getMessageTemplate, withTenantStopNote, renderTemplate, vendorWantsSpanish, translateForVendorDetailed, smsSendVerdict, sendSMS (+2)  tests: delivery-relay, queue-v3, vendor-translation, welcome-send
welcomeSendOwner  L15971-15997  function async  calls: fetchTab, json, fetchConfig, getMessageTemplate, renderTemplate, smsSendVerdict, sendSMS, ensureColumns, updateRowVerified, logTelemetry, logSMS
welcomeSend  L15999-16090  function async  tabs: Owners, Properties, Tenants, Units, Vendors  calls: json, welcomeSendOwner, fetchTabs, formatUnitLabel, fetchConfig, getMessageTemplate, renderTemplate, fetchTab, withTenantStopNote, withWelcomeRatesNote, smsGatedSend, ensureColumns (+2)  tests: delivery-relay, queue-v3, welcome-send
sendPropertyNotice  L16101-16165  function async  tabs: Owners, Properties, Tenants, Units  calls: json, fetchTabs, isTenantCurrent, fetchConfig, formatUnitLabel, getMessageTemplate, renderTemplate, smsGatedSend, reportFailure, gmailSendEmail
parseHolidayMap  L16173-16183  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, send-failure-reports, vendor-invoice-confirmation-email (+2)
nextBusinessDay  L16190-16205  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, vendor-invoice-confirmation-email, who-to-pay-clearing (+1)
vendorPaymentWindow  L16210-16216  function  calls: nextBusinessDay  tests: send-failure-reports, vendor-invoice-confirmation-email
sendVendorInvoiceConfirmationEmail  L16226-16333  function async  tabs: Properties, Vendors, Work_Orders  calls: fetchConfig, fetchTabSoft, ensureColumns, sendFailure, sendSMS, softFail, updateRow, findWO, translateText, parseHolidayMap, vendorPaymentWindow, makeSessionToken (+4)  tests: send-failure-reports, vendor-translation
ensureLoanLedgerTab  L16352-16359  function async  tabs: Vendor_Loan_Ledger  calls: sheetsRequest, ensureColumns
getVendorLoanBalance  L16365-16370  function async  tabs: Vendor_Loan_Ledger  calls: fetchTab, softFail  tests: json-cells-gate-failure-reports
addVendorLoanEntry  L16375-16397  function async  tabs: Vendor_Loan_Ledger  calls: ensureLoanLedgerTab, getVendorLoanBalance, addRow
vendorLoanGet  L16401-16410  function async  tabs: Vendor_Loan_Ledger  calls: json, fetchTab
vendorLoanAdd  L16416-16428  function async  calls: json, addVendorLoanEntry
computeLoanDeduction  L16444-16462  function  tests: vendor-loan-deduction
computeVendorLoanAdjustment  L16471-16482  function async  calls: getVendorLoanBalance, computeLoanDeduction
recordVendorLoanDeduction  L16487-16493  function async  calls: addVendorLoanEntry
invoiceV2Round  L16522-16522  function  tests: receipt-customer-card-nonbilling, vendor-invoice-v2-portal, vendor-invoice-v2
vendorContactSms  L16525-16528  function  tests: vendor-invoice-v2-portal
invoiceV2Listed  L16530-16534  function  tests: fewer-sheets-reads, vendor-invoice-v2
isInvoiceV2  L16536-16536  function async  calls: fetchConfig, invoiceV2Listed
invoiceV2Day  L16538-16544  function  calls: etDateString  tests: time-to-bill, vendor-invoice-v2
vendorBillBillable  L16546-16550  function  tests: invoice-review-bulk, vendor-invoice-v2, vendor-suggest
invoiceV2IsV2Bill  L16552-16552  function  tests: time-to-bill, vendor-invoice-v2
invoiceV2OldBillFor  L16556-16568  function  calls: invoiceV2Day, invoiceV2IsV2Bill  tests: time-to-bill, vendor-invoice-v2
invoiceV2PayMode  L16569-16569  function  tests: vendor-invoice-v2-portal, vendor-invoice-v2
invoiceV2Compute  L16571-16599  function  calls: invoiceV2Round, invoiceV2PayMode  tests: vendor-invoice-v2-portal, vendor-invoice-v2
invoiceV2NewestApproved  L16601-16605  function  tests: vendor-invoice-v2-portal
vendorBillCeilingV2  L16607-16612  function  calls: maxPriceNum, invoiceV2NewestApproved, invoiceV2Round, estimateSubtotalOf  tests: vendor-invoice-v2-portal, wo-max-price
invoiceV2SkipJson  L16614-16617  function  tests: vendor-invoice-v2-portal
invoiceV2LiveBillFor  L16619-16621  function  calls: invoiceV2IsV2Bill
photoSkipsRead  L16628-16641  function  tests: vendor-invoice-v2-portal, vendor-invoice-v2
photoRuleV2  L16646-16656  function  tests: vendor-invoice-v2-portal, vendor-invoice-v2
photoSkipsFromJson  L16658-16663  function  tests: vendor-invoice-v2-hub, vendor-invoice-v2-portal
invoiceV2Check  L16668-16705  function  calls: photoRuleV2  tests: vendor-invoice-v2-portal, vendor-invoice-v2
invoiceV2SharedReceiptWarnings  L16707-16723  function  calls: invoiceV2Round  tests: receipt-customer-card-nonbilling, vendor-invoice-v2
invoiceV2Refuse  L16724-16724  function  calls: json
invoiceV2MissingResponse  L16725-16727  function  calls: invoiceV2Refuse
invoiceV2RecentTwin  L16732-16744  function  calls: invoiceV2IsV2Bill, invoiceV2Round  tests: vendor-invoice-v2
invoiceV2AfterPayable  L16746-16749  function async  calls: autoMatchVendorToQbo, softFail, sendVendorInvoiceConfirmationEmail
invoiceV2Plan  L16750-16832  function async  tabs: Attachments, Estimates, Receipts, Time_Entries, Vendor_Bills, Vendors, Work_Orders  calls: invoiceV2Refuse, fetchTabs, findWO, helperBillContext, parseIdList, invoiceV2OldBillFor, receiptIsNonBilling, json, invoiceV2Compute, invoiceV2Round, invoiceV2RecentTwin, softFail (+12)  tests: vendor-invoice-v2-hub, vendor-invoice-v2-portal
invoiceV2VerifyLinks  L16834-16839  function async  tabs: Time_Entries  calls: invalidateTabCache, fetchTab
invoiceV2Unlink  L16840-16845  function async  tabs: Time_Entries  calls: fetchTab, updateRowVerified
invoiceV2Add  L16847-16896  function async  tabs: Vendor_Bills  calls: isInvoiceV2, invoiceV2Refuse, bidGroupWriteBlock, json, invoiceV2Plan, invoiceV2LiveBillFor, ensureColumns, addRow, softFail, invalidateTabCache, invoiceV2RecentTwin, fetchTab (+7)  tests: shared-bill-scope, vendor-invoice-v2
invoiceV2Replace  L16898-16939  function async  tabs: Invoice_Review, Time_Entries, Vendor_Bills  calls: json, invalidateTabCache, fetchTab, invoiceV2Refuse, isInvoiceV2, invoiceV2IsV2Bill, invoiceV2LockedReason, invoiceV2Plan, ensureColumns, updateRowVerified, linkTimeEntriesToBill, invoiceV2VerifyLinks (+3)  tests: vendor-invoice-english
invoiceV2LockedReason  L16941-16946  function  tests: helper-vendors, vendor-invoice-v2
invoiceV2Withdraw  L16948-16964  function async  tabs: Vendor_Bills  calls: json, invalidateTabCache, fetchTab, invoiceV2Refuse, invoiceV2Unlink, softFail, invoiceV2IsV2Bill, updateRowVerified
invoiceV2Review  L16967-16998  function async  tabs: Vendor_Bills  calls: json, invalidateTabCache, fetchTab, ensureColumns, softFail, updateRowVerified, notifyVendorTemplated, invoiceV2AfterPayable
addVendorBill  L17000-17102  function async  tabs: Vendor_Bills, Work_Orders  calls: invoiceV2Add, bidGroupWriteBlock, json, helperBillContext, findWO, fetchTab, softFail, checklistGateResponse, maxPriceGateResponse, findRecentDuplicate, linkTimeEntriesToBill, ensureColumns (+5)  tests: invoice-work-done, money-bills-failure-reports, pending-info, shared-bill-scope (+5)
addVendorBillStandalone  L17118-17177  function async  tabs: Properties, Vendor_Bills, Vendors  calls: json, fetchTabs, vendorHasBillingPropertyAccess, computeStandaloneBillTotals, ensureColumns, findRecentDuplicate, addRow
vendorRequestPropertyAccess  L17185-17214  function async  tabs: Properties, Vendor_Access_Requests, Vendors  calls: json, fetchTabs, ensureColumns, addRow, getConfig, sendSMS, softFail  tests: auth-session-pin-failure-reports
listVendorAccessRequests  L17219-17228  function async  tabs: Vendor_Access_Requests  calls: fetchTab, json
vendorAccessRequestApprove  L17235-17270  function async  tabs: Vendor_Access_Requests, Vendors  calls: json, fetchTab, updateRow, ensureColumns, softFail  tests: auth-session-pin-failure-reports
editVendorBillReceipts  L17297-17364  function async  tabs: Invoice_Review, Vendor_Bills  calls: json, fetchTab, ensureColumns, updateRow, softFail, logWOAudit  tests: money-receipts-qb-failure-reports
vendorBillsOut  L17369-17369  function  calls: scrubPortalMoney  tests: portal-money-firewall
