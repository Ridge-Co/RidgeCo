# worker-4 - worker.js lines 13133-17291
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

addonSubmit  L13133-13171  function async  tabs: Attachments, Estimates, Work_Orders  calls: json, fetchTab, findWO, addonIsChild, addonActingVendor, addonLatestEstimate, addonParseItems, addonMissingPhotoItems, addEstimateVersion, updateWOFields  tests: vendor-additional-work
addonWithdraw  L13174-13198  function async  tabs: Estimates, Work_Orders  calls: json, fetchTab, findWO, addonIsChild, addonActingVendor, addonLatestEstimate, ensureColumns, updateWOFields, updateRow, logWOAudit  tests: vendor-additional-work
addonPhotosByItem  L13201-13210  function  tests: send-failure-reports, vendor-additional-work-shape, vendor-additional-work
addonList  L13216-13255  function async  tabs: Attachments, Estimates, Work_Orders  calls: json, fetchTabs, addonIsDraft, findWO, addonLatestEstimate, addonPhotosByItem, parseJsonCell, addonParseItems  tests: json-cells-money-failure-reports, vendor-additional-work-shape, vendor-additional-work
addonBuildOwnerNotice  L13260-13275  function  calls: esc  tests: send-failure-reports, vendor-additional-work
addonEmailGate  L13280-13290  function  calls: smsGateDecision, propertyOwnerEmailOn  tests: property-toggles, send-failure-reports, vendor-additional-work
addonOwnerNotice  L13293-13358  function async  tabs: Attachments, Estimates, Owners, Properties, Units, Work_Orders  calls: json, fetchTabs, findWO, addonIsChild, addonLatestEstimate, softFail, addonPhotosByItem, addonParseItems, englishOnly, propUnitText, addonBuildOwnerNotice, fetchConfig (+5)  tests: send-failure-reports, vendor-additional-work
appendWONotes  L13360-13368  function async  tabs: Work_Orders  calls: fetchTab, findWO, json, updateWOFields
addonLiveChildren  L13386-13394  function  tests: vendor-additional-work, wo-duplicate
addonLiveChildrenMessage  L13395-13397  function  tests: wo-duplicate
woVoid  L13398-13441  function async  tabs: Estimates, Work_Orders  calls: json, ensureColumns, fetchTab, findWO, addonLiveChildren, addonLiveChildrenMessage, updateWOFields, logWOAudit  tests: vendor-additional-work, wo-bulk-void, wo-combine, wo-split (+1)
afterPhotoSkipPlan  L13451-13464  function  tests: after-photo-skip
woAfterPhotoSkip  L13465-13479  function async  tabs: Work_Orders  calls: json, ensureColumns, findWO, fetchTab, afterPhotoSkipPlan, updateWOFields, logWOAudit  tests: after-photo-skip
woUnvoid  L13481-13493  function async  tabs: Work_Orders  calls: json, fetchTab, findWO, updateWOFields, logWOAudit  tests: wo-combine, wo-split, wo-void
woBulkVoidMoneyBlockReason  L13512-13517  function  tests: wo-bulk-void
woBulkVoid  L13527-13567  function async  tabs: Vendor_Bills, Work_Orders  calls: json, ensureColumns, fetchTab, findWO, softFail, woBulkVoidMoneyBlockReason, woVoid, logTelemetry  tests: json-cells-gate-failure-reports, wo-bulk-void
mergeWOTextField  L13617-13623  function  tests: wo-combine
resolveCombineFields  L13633-13648  function  tests: wo-combine
woCombine  L13665-13831  function async  tabs: Owners, Properties, Tenants, Units, Work_Orders  calls: json, ensureColumns, fetchTab, findWO, findLockedVendorBillForWOs, resolveCombineFields, mergeWOTextField, updateWOFields, logWOAuditMany, woVoid, woUnvoid, tenantsForDispatch (+7)  tests: wo-combine, wo-duplicate
timeEntryReassignLock  L13848-13854  function  tests: wo-bulk-void, wo-split
vendorBillReassignLock  L13864-13870  function  tests: wo-bulk-void, wo-combine, wo-split
findLockedVendorBillForWOs  L13879-13891  function async  tabs: Invoice_Review, Vendor_Bills  calls: fetchTab, softFail, vendorBillReassignLock  tests: json-cells-gate-failure-reports, wo-combine, wo-duplicate, wo-split
woSplit  L13906-14085  function async  tabs: Invoice_Review, Owners, Properties, Tenants, Time_Entries, Units, Vendor_Bills, Work_Orders  calls: json, fetchTab, findWO, findLockedVendorBillForWOs, timeEntryReassignLock, vendorBillReassignLock, createWorkOrder, updateWOFields, logWOAuditMany, updateRow, logWOAudit, woVoid (+6)  tests: wo-duplicate, wo-split
getWorkOrdersList  L14092-14100  function async  tabs: Work_Orders  calls: fetchTab, json, demoHide  tests: vendor-additional-work, wo-combine, wo-void
woDupSerialize  L14161-14167  function  tests: wo-duplicate
isCancelledWOStatus  L14169-14169  function
isHiddenBidCopy  L14172-14174  function  tests: attachments-scope, owner-summary, repeat-units, wo-who-gets-messages
isBidGroupWO  L14175-14175  function  tests: wo-duplicate
nextBidGroupId  L14176-14183  function  tests: wo-duplicate
woDupResetChecklist  L14187-14197  function  tests: checklist-merge, template-checklists, wo-duplicate
bidLogTelemetry  L14200-14207  function async  calls: logTelemetry
bidStepFailed  L14209-14213  function async  calls: bidLogTelemetry
bidAppendRows  L14217-14234  function async  calls: invalidateTabCache, sheetsRequest, idColIndex
bidCountRows  L14235-14238  function async  calls: invalidateTabCache, fetchTab
bidFreshWOs  L14239-14239  function async  tabs: Work_Orders  calls: invalidateTabCache, fetchTab
bidWriteWOFields  L14243-14250  function async  calls: updateWOFields, findWO, bidFreshWOs
bidGroupWriteBlock  L14255-14272  function async  tabs: Work_Orders  calls: findWO, fetchTab, isBidGroupWO, isCancelledWOStatus, logTelemetry  tests: estimate-translation, vendor-work-needs-bill, wo-duplicate
woDupAppendCopy  L14277-14348  function async  tabs: Work_Orders  calls: ensureColumns, invalidateTabCache, sheetsRequest, idColIndex, nextBidGroupId, bidWriteWOFields, woDupResetChecklist, col  tests: wo-duplicate
woDuplicate  L14350-14486  function async  tabs: Attachments, Vendors, WO_Audit, WO_Tenants  calls: bidLogTelemetry, json, fail, bidFreshWOs, findWO, fetchTab, isCancelledWOStatus, woDupSerialize, woDupAppendCopy, bidStepFailed, woDupResetChecklist, bidAppendRows (+2)  tests: wo-duplicate
woBidGroupUnlink  L14489-14519  function async  tabs: WO_Audit  calls: bidLogTelemetry, json, fail, woDupSerialize, bidFreshWOs, findWO, bidWriteWOFields, bidStepFailed, bidAppendRows  tests: wo-duplicate
woBidGroupGet  L14522-14541  function async  tabs: Estimates, Vendors, Work_Orders  calls: json, fetchTab, findWO  tests: wo-duplicate
bidCancelClassify  L14544-14569  function  calls: isCancelledWOStatus  tests: wo-duplicate
bidWoAddress  L14574-14578  function  calls: formatUnitLabel
bidCancelVendorMessage  L14579-14584  function  tests: wo-duplicate
vendorSmsDetailFromResult  L14587-14596  function  calls: isStaging  tests: wo-duplicate
vendorAssignEmailPlan  L14605-14614  function  calls: smsToggleOn, smsPropertyGateFlags  tests: vendor-assign-email
vendorAssignEmailBuild  L14616-14632  function  calls: _escHtml, vendorFirstName  tests: vendor-assign-email
sendVendorAssignEmail  L14636-14662  function async  calls: vendorAssignEmailPlan, reportFailure, vendorAssignEmailBuild, vendorPortalLink, gmailSendEmail, logMessageAudit  tests: vendor-assign-email
bidCancelVendorPlan  L14665-14678  function  calls: normalizePhone, bidCancelVendorMessage, bidWoAddress  tests: wo-duplicate
bidCancelNotifyVendor  L14682-14714  function async  tabs: Message_Queue  calls: bidCancelVendorPlan, ensureSmsInfra, invalidateTabCache, fetchTab, smsGatedSend, vendorSmsDetailFromResult, bidLogTelemetry  tests: wo-duplicate
bidWinnerNotifyPlan  L14722-14744  function  tests: wo-duplicate
bidWinnerNotifyDiff  L14745-14751  function  tests: wo-duplicate
woBidGroupCancel  L14754-14916  function async  tabs: Invoice_Review, Properties, Time_Entries, Units, Vendor_Bills, Vendors, WO_Audit, Work_Orders  calls: bidLogTelemetry, json, fail, bidFreshWOs, findWO, isCancelledWOStatus, bidWinnerNotifyPlan, bidWinnerNotifyDiff, fetchTab, bidCancelClassify, isQuietHoursNow, bidCancelVendorPlan (+8)  tests: wo-duplicate
assignVendor  L14918-15042  function async  tabs: Owners, Properties, Tenants, Units, Vendors, Work_Orders  calls: woSkipSet, fetchTabs, findWO, json, tenantsForDispatch, formatUnitLabel, vendorPortalLink, smsGatedSend, vendorSmsDetailFromResult, fetchConfig, reportFailure, sendVendorAssignEmail (+7)  tests: fi-wo-convert, managed-by, recurring-wo, scope-addons (+9)
checklistUnresolvedItems  L15048-15048  function  calls: parseChecklistItems  tests: invoice-work-done, json-cells-gate-failure-reports
checklistGateMessage  L15050-15056  function  tests: invoice-work-done
checklistGateResponse  L15059-15067  function async  tabs: Vendors  calls: checklistUnresolvedItems, fetchTab, softFail, json, checklistGateMessage  tests: invoice-work-done, json-cells-gate-failure-reports, wo-max-price
maxPriceNum  L15075-15078  function  tests: seasonal-pm-pack, template-checklists, vendor-invoice-v2-portal, wo-max-price
estimateSubtotalOf  L15080-15084  function  calls: parseJsonCell  tests: json-cells-money-failure-reports, vendor-invoice-v2-portal, wo-max-price
woMaxCeiling  L15087-15094  function  calls: maxPriceNum, estimateSubtotalOf  tests: json-cells-money-failure-reports, wo-max-price
maxPriceMoney  L15096-15096  function  tests: wo-max-price
maxPriceGateResponse  L15099-15113  function async  tabs: Estimates, Vendors  calls: maxPriceNum, woMaxCeiling, fetchTab, softFail, vendorWantsSpanish, maxPriceMoney, json  tests: json-cells-gate-failure-reports, json-cells-money-failure-reports, wo-max-price
setWoMaxPrice  L15116-15138  function async  tabs: Work_Orders  calls: json, maxPriceNum, findWO, fetchTab, ensureColumns, updateWOFields, invalidateTabCache, logWOAudit, softFail  tests: json-cells-gate-failure-reports, wo-max-price
adminCompleteTextWanted  L15148-15151  function  tests: wo-duplicate, wo-status-popup
woAnywaySet  L15153-15153  function  tests: wo-duplicate
woStatusNotifyPlan  L15154-15193  function async  tabs: Owners, Properties, Tenants, Units, Work_Orders  calls: findWO, fetchTab, woIsSilent, fetchConfig, fetchTabs, formatUnitLabel, smsGateEvalFor, tenantsForDispatch, isTenantNotifiable, open, woJobLabel, adminCompleteTextWanted (+3)  tests: wo-status-popup
woStatusPreview  L15194-15203  function async  calls: woStatusNotifyPlan, json, reportFailure  tests: wo-status-popup
updateStatus  L15205-15334  function async  tabs: Estimates, Owners, Properties, Tenants, Units, Vendors, Work_Orders  calls: json, fetchTab, findWO, addonLiveChildren, addonLiveChildrenMessage, checklistGateResponse, woAnywaySet, woIsSilent, woSkipSet, translateToEnglish, ensureColumns, updateWOFields (+18)  tests: failure-alert-dead-man-switch, invoice-work-done, owner-notify, owner-scheduled-fix (+5)
checklistReadStrict  L15365-15371  function  calls: parseChecklistItems  tests: checklist-merge
checklistNewId  L15372-15374  function
checklistWithIds  L15376-15386  function  calls: checklistNewId
checklistStripMoney  L15388-15392  function
checklistForNew  L15394-15399  function  calls: checklistReadStrict, checklistStripMoney, checklistWithIds  tests: checklist-merge
mergeChecklist  L15400-15490  function  calls: checklistWithIds, find, checklistStripMoney  tests: checklist-merge
saveChecklist  L15493-15541  function async  tabs: Work_Orders  calls: json, ensureColumns, invalidateTabCache, findWO, fetchTab, softFail, checklistReadStrict, reportFailure, mergeChecklist, checklistStampDone, updateWOFields, logWOAudit (+1)  tests: checklist-merge, helper-vendors, json-cells-gate-failure-reports
retiredLogInvoice  L15549-15553  function async  calls: logTelemetry, json  tests: invoice-single-path
sameCents  L15558-15561  function  tests: invoice-review-bulk, invoice-single-path, vendor-work-needs-bill
vendorWorkorders  L15565-15619  function async  tabs: Config, Keys, Master_Key_Holders, Master_Keys, Properties, Tenants, Units, Vendors, Work_Orders  calls: json, fetchTabs, configFromValues, isMissingTabError, fetchConfig, fetchMasterKeyHolders, parseJsonCell, enrichWO, helperVendorsEnabled, vendorWasHelperOn, vendorWantsSpanish, localizeVendorDescriptions (+7)  tests: fewer-sheets-reads, json-cells-safe-failure-reports, sheets-quota-stale-serve, vendor-additional-work (+1)
descFingerprint  L15627-15627  function  tests: vendor-description-spanish
localizeVendorDescriptions  L15628-15660  function async  tabs: Work_Orders  calls: descFingerprint, ensureColumns, translateForVendorDetailed, updateRowVerified, logTelemetry  tests: fewer-sheets-reads, vendor-description-spanish
tenantWorkorders  L15662-15703  function async  tabs: Keys, Owners, Properties, Tenants, Units, Vendors, Work_Orders  calls: json, fetchTabs, tenantCanSeeWO, enrichWO  tests: attachments-scope, tenant-held-display, wo-duplicate
ownerWorkorders  L15705-15724  function async  tabs: Keys, Properties, Tenants, Units, Vendors, Work_Orders  calls: json, fetchTabs, isHiddenBidCopy, woHiddenFromOwner, enrichWO, ownerPick  tests: vendor-additional-work, wo-duplicate, wo-who-gets-messages
ownerPick  L15753-15758  function  tests: attachments-scope
ownerAuditView  L15762-15783  function  calls: ownerPick, externalSafeNotes, externalSafeText  tests: portal-admin-view
enrichWO  L15785-15904  function  calls: isTenantCurrent, resolveTrade, getWOLockboxes, stripInternalNotes, stripExternalMoney  tests: access-code-visibility, billing-log-not-notes, external-money-strip, fewer-sheets-reads (+9)
stripInternalNotes  L15913-15925  function  tests: vendor-internal-notes-strip
externalSafeText  L15947-15958  function  tests: external-money-strip
externalSafeNotes  L15960-15962  function  tests: external-money-strip, portal-admin-view
stripExternalMoney  L15963-15970  function  calls: externalSafeNotes, externalSafeText  tests: external-money-strip, owner-nte, portal-money-firewall, vendor-internal-notes-strip (+1)
getPropertyFull  L15972-15980  function async  tabs: Keys, Properties, Tenants, Units  calls: json, fetchTabs
getBuildingInfo  L15982-15989  function async  tabs: Properties, Units  calls: json, fetchTabs
saveBuildingInfo  L15991-15996  function async  tabs: Properties, Units  calls: updateRow, json
ownerProperties  L15998-16006  function async  tabs: Properties, Units  calls: json, fetchTabs, ownerPick
saveCacheEntry  L16008-16017  function async  tabs: Troubleshooting_Cache  calls: sheetsRequest, updateRow, nextSafeId, json
flagCacheEntry  L16018-16018  function async  tabs: Troubleshooting_Cache  calls: updateRow
refreshCacheEntry  L16019-16019  function async  tabs: Troubleshooting_Cache  calls: updateRow
generatePIN  L16024-16029  function
regeneratePIN  L16031-16053  function async  calls: json, fetchTab, generatePIN, updateRow, sendPinMessage
sendPinMessage  L16055-16125  function async  tabs: Owner_Users, Owners, Properties, Tenants, Units, Vendors  calls: json, fetchTabs, formatUnitLabel, fetchTab, fetchConfig, getMessageTemplate, withTenantStopNote, renderTemplate, vendorWantsSpanish, translateForVendorDetailed, smsSendVerdict, sendSMS (+2)  tests: delivery-relay, queue-v3, vendor-translation, welcome-send
welcomeSendOwner  L16138-16164  function async  calls: fetchTab, json, fetchConfig, getMessageTemplate, renderTemplate, smsSendVerdict, sendSMS, ensureColumns, updateRowVerified, logTelemetry, logSMS
welcomeSend  L16166-16257  function async  tabs: Owners, Properties, Tenants, Units, Vendors  calls: json, welcomeSendOwner, fetchTabs, formatUnitLabel, fetchConfig, getMessageTemplate, renderTemplate, fetchTab, withTenantStopNote, withWelcomeRatesNote, smsGatedSend, ensureColumns (+2)  tests: delivery-relay, queue-v3, welcome-send
sendPropertyNotice  L16268-16332  function async  tabs: Owners, Properties, Tenants, Units  calls: json, fetchTabs, isTenantCurrent, fetchConfig, formatUnitLabel, getMessageTemplate, renderTemplate, smsGatedSend, reportFailure, gmailSendEmail
parseHolidayMap  L16340-16350  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, send-failure-reports, vendor-invoice-confirmation-email (+3)
nextBusinessDay  L16357-16372  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, vendor-invoice-confirmation-email, vendor-work-needs-bill (+2)
vendorPaymentWindow  L16377-16383  function  calls: nextBusinessDay  tests: send-failure-reports, vendor-invoice-confirmation-email
sendVendorInvoiceConfirmationEmail  L16393-16500  function async  tabs: Properties, Vendors, Work_Orders  calls: fetchConfig, fetchTabSoft, ensureColumns, sendFailure, sendSMS, softFail, updateRow, findWO, translateText, parseHolidayMap, vendorPaymentWindow, makeSessionToken (+4)  tests: send-failure-reports, vendor-translation
ensureLoanLedgerTab  L16519-16529  function async  tabs: Vendor_Loan_Ledger  calls: sheetsRequest, ensureColumns  tests: config-cache
getVendorLoanBalance  L16535-16540  function async  tabs: Vendor_Loan_Ledger  calls: fetchTab, softFail  tests: json-cells-gate-failure-reports
addVendorLoanEntry  L16545-16567  function async  tabs: Vendor_Loan_Ledger  calls: ensureLoanLedgerTab, getVendorLoanBalance, addRow
vendorLoanGet  L16571-16580  function async  tabs: Vendor_Loan_Ledger  calls: json, fetchTab
vendorLoanAdd  L16586-16598  function async  calls: json, addVendorLoanEntry
computeLoanDeduction  L16614-16632  function  tests: vendor-loan-deduction
computeVendorLoanAdjustment  L16641-16652  function async  calls: getVendorLoanBalance, computeLoanDeduction
recordVendorLoanDeduction  L16657-16663  function async  calls: addVendorLoanEntry
invoiceV2Round  L16692-16692  function  tests: receipt-customer-card-nonbilling, vendor-invoice-v2-portal, vendor-invoice-v2
vendorContactSms  L16695-16698  function  tests: vendor-invoice-v2-portal
invoiceV2Listed  L16700-16704  function  tests: fewer-sheets-reads, vendor-invoice-v2
isInvoiceV2  L16706-16706  function async  calls: fetchConfig, invoiceV2Listed
invoiceV2Day  L16708-16714  function  calls: etDateString  tests: time-to-bill, vendor-invoice-v2
vendorBillBillable  L16716-16720  function  tests: invoice-review-bulk, vendor-invoice-v2, vendor-suggest, vendor-work-needs-bill
invoiceV2IsV2Bill  L16722-16722  function  tests: time-to-bill, vendor-invoice-v2
invoiceV2OldBillFor  L16726-16738  function  calls: invoiceV2Day, invoiceV2IsV2Bill  tests: time-to-bill, vendor-invoice-v2
invoiceV2PayMode  L16739-16739  function  tests: vendor-invoice-v2-portal, vendor-invoice-v2
invoiceV2Compute  L16741-16769  function  calls: invoiceV2Round, invoiceV2PayMode  tests: vendor-invoice-v2-portal, vendor-invoice-v2
invoiceV2NewestApproved  L16771-16775  function  tests: vendor-invoice-v2-portal
vendorBillCeilingV2  L16777-16782  function  calls: maxPriceNum, invoiceV2NewestApproved, invoiceV2Round, estimateSubtotalOf  tests: vendor-invoice-v2-portal, wo-max-price
invoiceV2SkipJson  L16784-16787  function  tests: vendor-invoice-v2-portal
invoiceV2LiveBillFor  L16789-16791  function  calls: invoiceV2IsV2Bill
photoSkipsRead  L16798-16811  function  tests: vendor-invoice-v2-portal, vendor-invoice-v2
photoRuleV2  L16816-16826  function  tests: vendor-invoice-v2-portal, vendor-invoice-v2
photoSkipsFromJson  L16828-16833  function  tests: vendor-invoice-v2-hub, vendor-invoice-v2-portal
invoiceV2Check  L16838-16875  function  calls: photoRuleV2  tests: vendor-invoice-v2-portal, vendor-invoice-v2
invoiceV2SharedReceiptWarnings  L16877-16893  function  calls: invoiceV2Round  tests: receipt-customer-card-nonbilling, vendor-invoice-v2
invoiceV2Refuse  L16894-16894  function  calls: json
invoiceV2MissingResponse  L16895-16897  function  calls: invoiceV2Refuse
invoiceV2RecentTwin  L16902-16914  function  calls: invoiceV2IsV2Bill, invoiceV2Round  tests: vendor-invoice-v2
invoiceV2AfterPayable  L16916-16919  function async  calls: autoMatchVendorToQbo, softFail, sendVendorInvoiceConfirmationEmail
invoiceV2Plan  L16920-17002  function async  tabs: Attachments, Estimates, Receipts, Time_Entries, Vendor_Bills, Vendors, Work_Orders  calls: invoiceV2Refuse, fetchTabs, findWO, helperBillContext, parseIdList, invoiceV2OldBillFor, receiptIsNonBilling, json, invoiceV2Compute, invoiceV2Round, invoiceV2RecentTwin, softFail (+12)  tests: vendor-invoice-v2-hub, vendor-invoice-v2-portal
invoiceV2VerifyLinks  L17004-17009  function async  tabs: Time_Entries  calls: invalidateTabCache, fetchTab
invoiceV2Unlink  L17010-17015  function async  tabs: Time_Entries  calls: fetchTab, updateRowVerified
invoiceV2Add  L17017-17066  function async  tabs: Vendor_Bills  calls: isInvoiceV2, invoiceV2Refuse, bidGroupWriteBlock, json, invoiceV2Plan, invoiceV2LiveBillFor, ensureColumns, addRow, softFail, invalidateTabCache, invoiceV2RecentTwin, fetchTab (+7)  tests: shared-bill-scope, vendor-invoice-v2
invoiceV2Replace  L17068-17109  function async  tabs: Invoice_Review, Time_Entries, Vendor_Bills  calls: json, invalidateTabCache, fetchTab, invoiceV2Refuse, isInvoiceV2, invoiceV2IsV2Bill, invoiceV2LockedReason, invoiceV2Plan, ensureColumns, updateRowVerified, linkTimeEntriesToBill, invoiceV2VerifyLinks (+3)  tests: vendor-invoice-english
invoiceV2LockedReason  L17111-17116  function  tests: helper-vendors, vendor-invoice-v2
invoiceV2Withdraw  L17118-17134  function async  tabs: Vendor_Bills  calls: json, invalidateTabCache, fetchTab, invoiceV2Refuse, invoiceV2Unlink, softFail, invoiceV2IsV2Bill, updateRowVerified
invoiceV2Review  L17137-17168  function async  tabs: Vendor_Bills  calls: json, invalidateTabCache, fetchTab, ensureColumns, softFail, updateRowVerified, notifyVendorTemplated, invoiceV2AfterPayable
addVendorBill  L17170-17272  function async  tabs: Vendor_Bills, Work_Orders  calls: invoiceV2Add, bidGroupWriteBlock, json, helperBillContext, findWO, fetchTab, softFail, checklistGateResponse, maxPriceGateResponse, findRecentDuplicate, linkTimeEntriesToBill, ensureColumns (+5)  tests: invoice-work-done, money-bills-failure-reports, pending-info, shared-bill-scope (+5)
vendorIsInHouse  L17289-17289  function  tests: fewer-sheets-reads
billDraftScope  L17290-17290  function  tests: fewer-sheets-reads
billDraftMarks  L17291-17291  function  tests: fewer-sheets-reads
