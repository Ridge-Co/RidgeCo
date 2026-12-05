# worker-11 - worker.js lines 40792-45638
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

qbFault  L40792-40796  function  tests: insp-billing, qb-owner-customer-email, vendor-backcharge, wo-deposit
qbSetupTrades  L40800-40837  function async  calls: qbAccessToken, qbApi, qbDupId, json
qbLookupExisting  L40846-40867  function async  calls: qbListEntities, qbMatchEntity, qbEscape, qbApi, softFail  tests: insp-billing, money-proposals-qb-link-failure-reports, qb-owner-customer-email
qbFindOrCreateCustomer  L40870-40912  function async  tabs: Owners  calls: qbLookupExisting, qbMappingClash, qbOwnerDisplayName, updateRow, softFail, qbApi, qbDupId, qbFault  tests: insp-billing, money-proposals-qb-link-failure-reports, qb-owner-customer-email
addOwnerWithQBSync  L40932-40947  function async  tabs: Owners  calls: addRow, qbOwnerDisplayName, qbAccessToken, qbFindOrCreateCustomer  tests: owner-onboarding
qbFindOrCreateVendor  L40950-40984  function async  tabs: Vendors  calls: qbLookupExisting, qbMappingClash, qbVendorDisplayName, updateRow, softFail, qbSyncVendorOnboardingFields, vendorQBOnboardingFields, qbApi, qbDupId, qbFault  tests: money-proposals-qb-link-failure-reports, vendor-onboarding, wo-deposit
qbIsDocNumberFault  L40990-40996  function  tests: bill-number
vendorTermDays  L41013-41020  function  tests: bill-number
vendorTermLabel  L41022-41025  function  calls: vendorTermDays  tests: bill-number, deposit-paid-who-to-pay, who-to-pay-clearing, who-to-pay-duplicate-guard
qbTermForDays  L41032-41048  function async  calls: qbApi  tests: bill-number
qbDueOnReceiptTerm  L41050-41067  function async  calls: qbApi
qbRecordPaidBill  L41088-41161  function async  calls: json, qbAccessToken, qbEscape, qbApi, qbFault
payAuthOk  L41175-41179  function  tests: pay-bills-auth
payRecentBadCount  L41182-41191  function  tests: pay-bills-auth
payAlreadyPaid  L41197-41204  function  tests: pay-bills-auth
payAuthLog  L41211-41218  function async  tabs: Pay_Auth_Log  calls: ensureTab, ensureColumns, addRow, softFail  tests: auth-session-pin-failure-reports
qbPayBills  L41223-41354  function async  tabs: Pay_Auth_Log, Vendors  calls: json, qbAccessToken, qbApi, ensureTab, fetchTab, payAlreadyPaid, payRecentBadCount, payAuthLog, payAuthOk, qbFault, vendorPaidText, logTelemetry  tests: pay-run
vendorPaidJobs  L41360-41380  function async  tabs: Invoice_Review, Payment_Milestones, Properties, Scopes, Units, Vendor_Bills, Work_Orders  calls: fetchTabSoft, fetchTab, findWO, propUnitText  tests: money-bills-failure-reports
vendorPaidMessage  L41381-41391  function async  calls: vendorPaidJobs, getMessageTemplate, softFail, renderTemplate, vendorFirstName, fmtMoney
vendorPaidText  L41392-41396  function async  calls: vendorPaidMessage, smsGatedSend  tests: proposal-netting-instant-fee
qbNotifyVendorPaid  L41399-41418  function async  tabs: Vendors  calls: money2, json, fetchTab, vendorPaidMessage, smsGatedSend, logTelemetry  tests: proposal-netting-instant-fee
qbClearIrBill  L41425-41439  function async  tabs: Invoice_Review  calls: json, fetchTab, updateRow
qbSetIrBill  L41450-41493  function async  tabs: Invoice_Review, Vendors  calls: json, fetchTabs, qbAccessToken, qbApi, qbFault, updateRow
qbPickWorkLine  L41498-41509  function  calls: money2  tests: instant-fee-pad-credit-sweep
qbRepriceInvoice  L41517-41565  function async  tabs: Invoice_Review  calls: json, fetchTab, qbAccessToken, qbApi, qbFault, qbPickWorkLine, updateRow  tests: instant-fee-pad-credit-sweep
qbRelabelInvoice  L41571-41598  function async  tabs: Invoice_Review  calls: json, fetchTab, qbAccessToken, qbApi, qbFault, qbPickWorkLine  tests: instant-fee-pad-credit-sweep
qbSetBillDocNumber  L41603-41619  function async  calls: json, qbAccessToken, qbApi, qbFault
qbAttachToBill  L41624-41648  function async  calls: json, getAccessToken, qbAccessToken, qbBase
qbFindBills  L41655-41669  function async  calls: json, qbAccessToken, qbEscape, qbApi
qbDuplicateBillsNear  L41678-41688  function async  calls: qbApi
qbDuplicateExpensesNear  L41692-41702  function async  calls: qbApi
qbAllInvoicesRaw  L41708-41713  function async  calls: qbApi
qbInvoiceLineDuplicates  L41722-41738  function async  calls: qbApi, softFail  tests: money-proposals-qb-link-failure-reports, receipt-duplicate-checker
receiptCheckDuplicatesOne  L41745-41795  function async  tabs: Receipt_Recon_Queue, Receipts, Work_Orders  calls: softFail, fetchTabs, receiptDuplicatesAtProperty, fetchTab, receiptDupSignals, qbAccessToken, qbDuplicateBillsNear, qbDuplicateExpensesNear, qbAllInvoicesRaw, qbInvoiceCandidatesByDate, qbInvoiceLineDuplicates  tests: money-proposals-qb-link-failure-reports, receipt-accuracy-wiring, receipt-duplicate-audit, receipt-duplicate-checker
receiptReconCheckDuplicates  L41800-41812  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, receiptCheckDuplicatesOne, ensureColumns, updateRow
receiptReconCheckDuplicatesBulk  L41820-41842  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, ensureColumns, qbAccessToken, qbAllInvoicesRaw, softFail, receiptCheckDuplicatesOne, updateRow
ensureReceiptDuplicateAuditTabs  L41892-41903  function async  tabs: QB_Invoice_Line_Cache, Receipt_Duplicate_Audit  calls: sheetsRequest, ensureColumns
qbInvoiceLineCacheRows  L41908-41930  function  tests: receipt-duplicate-audit
resolveWOCustomerId  L41936-41948  function  tests: receipt-duplicate-audit
receiptDuplicateAuditMatches  L41956-41970  function  tests: receipt-duplicate-audit
receiptDuplicateAuditDecision  L41976-41983  function  tests: receipt-duplicate-audit
receiptDuplicateAuditBuildIndex  L41995-42038  function async  calls: ensureReceiptDuplicateAuditTabs, qbAccessToken, qbAllInvoicesRaw, sheetsRequest, softFail, qbApi, qbInvoiceLineCacheRows, json  tests: money-proposals-qb-link-failure-reports
receiptDuplicateAuditScan  L42049-42093  function async  tabs: Owners, Properties, QB_Invoice_Line_Cache, Receipt_Duplicate_Audit, Receipts, Units, Work_Orders  calls: ensureReceiptDuplicateAuditTabs, fetchTabs, resolveWOCustomerId, receiptDuplicateAuditMatches, receiptDuplicateAuditDecision, updateRow, addRow, json
receiptImageAttachedInfo  L42101-42105  function  tests: receipt-attach-only
receiptDuplicateAuditFlags  L42107-42130  function async  tabs: Receipt_Duplicate_Audit, Receipts  calls: ensureReceiptDuplicateAuditTabs, fetchTab, fetchTabSoft, json, receiptImageAttachedInfo, parseJsonCell  tests: money-proposals-qb-link-failure-reports
receiptDuplicateAuditMark  L42136-42145  function async  tabs: Receipt_Duplicate_Audit  calls: json, ensureReceiptDuplicateAuditTabs, updateRow
qbTxnSafeToDelete  L42152-42158  function  tests: scope-unbook
qbDeleteBillSafe  L42164-42175  function async  calls: qbApi, qbFault, qbTxnSafeToDelete  tests: scope-unbook, wo-deposit
qbDeleteInvoiceSafe  L42179-42190  function async  calls: qbApi, qbFault, qbTxnSafeToDelete  tests: scope-unbook
qbDeleteBill  L42195-42204  function async  calls: json, qbAccessToken, qbDeleteBillSafe  tests: scope-unbook
qbBillDocNumber  L42206-42222  function  tests: bill-number
addonRollsIntoParent  L42245-42253  function  tests: vendor-additional-work
addonStandaloneBlock  L42258-42271  function  calls: addonRollsIntoParent  tests: vendor-additional-work
qbGroupOpenRows  L42272-42289  function  calls: addonRollsIntoParent  tests: combined-invoice, vendor-additional-work
isTrueish  L42304-42304  function  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+3)
laborEntryText  L42306-42314  function  calls: englishOnly  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+3)
timeEntriesWithUsableNotes  L42319-42324  function  calls: isTrueish  tests: invoice-wo1169-detail
clPastTense  L42334-42353  function  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+3)
looksLikeAccessDetail  L42356-42363  function  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+7)
sanitizeCustomerText  L42366-42368  function  calls: looksLikeAccessDetail  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+6)
parseChecklistItems  L42370-42381  function  calls: parseJsonCell  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+5)
checklistItemPastTense  L42385-42398  function  calls: clPastTense  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+4)
workDoneFromChecklist  L42402-42411  function  calls: parseChecklistItems, looksLikeAccessDetail, checklistItemPastTense  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+4)
workDoneBlock  L42414-42417  function  calls: workDoneFromChecklist  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+4)
workDoneWarnings  L42420-42427  function  calls: workDoneFromChecklist  tests: invoice-work-done, workdone-config-failure-reports
scopeSafeTitle  L42431-42435  function  calls: looksLikeAccessDetail  tests: invoice-work-done
scopeWorkDoneForInvoice  L42439-42452  function async  tabs: Work_Orders  calls: findWO, fetchTab, workDoneBlock, workDoneWarnings  tests: invoice-work-done
buildLaborDescription  L42454-42469  function  calls: englishOnly, laborEntryText, workDoneBlock, sanitizeCustomerText  tests: combined-invoice, estimate-translation, invoice-hours, invoice-wo1169-detail (+3)
laborDescriptionIsGeneric  L42474-42480  function  calls: englishOnly, isTrueish, laborEntryText  tests: invoice-wo1169-detail
invoiceSummaryNeeded  L42485-42494  function  calls: englishOnly, laborEntryText, workDoneBlock  tests: invoice-draft-summary
invoiceSummaryInputs  L42498-42507  function  calls: sanitizeCustomerText, englishOnly  tests: invoice-draft-summary
invoiceSummaryClean  L42511-42523  function  calls: looksLikeAccessDetail  tests: invoice-draft-summary
invoiceDraftSummary  L42527-42553  function async  tabs: Invoice_Review, Time_Entries, Vendor_Bills, Work_Orders  calls: json, fetchTabs, findWO, invoiceSummaryNeeded, invoiceSummaryInputs, routeAI, aiCreditIsPausedError, logTelemetry, invoiceSummaryClean  tests: invoice-draft-summary
invoiceDraftSummaryUse  L42557-42579  function async  tabs: Invoice_Review, Vendor_Bills  calls: json, looksLikeAccessDetail, fetchTab, englishOnly, ensureColumns, updateRowVerified, logTelemetry  tests: invoice-draft-summary
invoiceInputsEnglish  L42586-42600  function async  calls: englishOnly, plausiblyNonEnglish, translateBatchToEnglish  tests: estimate-translation
hubVisitLaborLines  L42608-42635  function  calls: isTrueish, laborEntryText  tests: combined-invoice, estimate-translation, invoice-hours, invoice-wo1169-detail
buildInvoiceLines  L42637-42736  function  calls: parseJsonCell, englishOnly, hubVisitLaborLines, buildLaborDescription  tests: combined-invoice, estimate-translation, invoice-hours, invoice-wo1169-detail (+2)
driveShareAnyone  L42745-42748  function async  calls: driveShareAnyoneVerbose  tests: drive-file-check, drive-property-folder, share-attachments-limit, tenant-insurance
driveShareAnyoneVerbose  L42758-42782  function async  tests: admin-share-attachments-smoke, share-attachments-limit
driveIsSharedAnyone  L42787-42799  function async  tests: admin-share-attachments-smoke, share-attachments-limit
driveDownload  L42802-42810  function async  tests: qb-batch-and-reverse, receipt-accuracy-wiring, receipt-expense-path, receipt-recon-rescan-guard (+3)
driveIdFromUrl  L42813-42817  function  tests: send-failure-reports
qbUploadAttachable  L42820-42834  function async  calls: qbBase, qbFault
qbAttachReceipts  L42839-42865  function async  calls: parseJsonCell, getAccessToken, driveIdFromUrl, driveDownload, qbUploadAttachable  tests: json-cells-money-failure-reports
qbReadyQueue  L42872-42944  function async  tabs: Estimates, Invoice_Review, Work_Orders  calls: fetchTabs, addonRollsIntoParent, findWO, addonStandaloneBlock, json, sheetsQuotaBusyError  tests: combined-invoice, vendor-additional-work
qbSendStandaloneInvoice  L42959-43087  function async  tabs: Invoice_Review, Owners, Properties, Vendors  calls: fetchTabs, qbResolveBillTo, resolveTrade, softFail, propUnitText, fetchConfig, instantFeeConfig, vendorBillAdjustments, instantPayEnabled, vendorTermDays, json, qbPropertyDisplayName (+9)  tests: money-receipts-qb-failure-reports, vendor-additional-work
money2  L43120-43124  function  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, queue-v2, who-to-pay-clearing (+2)
instantFeeConfig  L43128-43147  function  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, wo-deposit
clampFee  L43148-43148  arrow  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, wo-deposit
instantFeePad  L43150-43155  function  calls: money2, clampFee  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, wo-deposit
instantFeeLegacyDeduction  L43158-43164  function  calls: money2, clampFee  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, wo-deposit
instantPayEnabled  L43167-43176  function  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, wo-deposit
ensureFeeCreditTab  L43184-43189  function async  tabs: Instant_Fee_Credit  calls: sheetsRequest, ensureColumns  tests: instant-fee-pad-credit-sweep
feeCreditRows  L43191-43194  function async  tabs: Instant_Fee_Credit  calls: fetchTab, isMissingTabError  tests: instant-fee-pad-credit-sweep
feeCreditBalanceOf  L43195-43198  function  calls: money2  tests: instant-fee-pad-credit-sweep
feeCreditBalance  L43199-43199  function async  calls: feeCreditBalanceOf, feeCreditRows
feeCreditApplyOnce  L43201-43215  function async  tabs: Instant_Fee_Credit  calls: ensureFeeCreditTab, feeCreditRows, feeCreditBalanceOf, money2, addRow, invalidateTabCache  tests: instant-fee-pad-credit-sweep
vendorFeeCreditAdd  L43217-43237  function async  tabs: Instant_Fee_Credit, Vendors  calls: money2, json, fetchTab, ensureFeeCreditTab, feeCreditBalance, addRow, invalidateTabCache
vendorFeeCreditGet  L43239-43245  function async  calls: json, feeCreditRows, feeCreditBalanceOf
instantPadFor  L43249-43254  function  calls: instantPayEnabled, instantFeePad  tests: instant-fee-pad-credit-sweep
resolveApprovalPad  L43256-43269  function async  tabs: Vendors  calls: fetchConfig, instantFeeConfig, fetchTab, instantPadFor  tests: instant-fee-pad-credit-sweep
propUnitText  L43272-43276  function  calls: formatUnitLabel  tests: demo-test-send, estimate-sms, money-bills-failure-reports, proposal-netting-instant-fee (+3)
proposalBillingState  L43282-43308  function  calls: money2, scopeVendorPayableSchedule  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee
proposalCandidatesForBill  L43315-43337  function  calls: proposalBillingState  tests: proposal-netting-instant-fee
proposalNettingPlan  L43342-43373  function  calls: money2  tests: proposal-netting-instant-fee
woDepositCredit  L43382-43398  function  calls: money2  tests: wo-deposit
woDepositEstimateCap  L43400-43409  function  calls: money2  tests: wo-deposit
woDepositMarkApplied  L43412-43427  function async  tabs: Work_Orders  calls: ensureColumns, updateWOFields, invalidateTabCache, findWO, fetchTab, logTelemetry  tests: wo-deposit
vendorBillAdjustments  L43432-43479  function  calls: money2, instantFeeLegacyDeduction  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, vendor-backcharge, wo-deposit
proposalBillingSweepRows  L43486-43517  function  calls: proposalBillingState, money2  tests: instant-fee-pad-credit-sweep
proposalBillingSweep  L43519-43525  function async  tabs: Invoice_Review, Payment_Milestones, Scope_Signatures, Scopes  calls: fetchTab, isMissingTabError, proposalBillingSweepRows, json  tests: instant-fee-pad-credit-sweep
updateRowVerified  L43531-43541  function async  calls: updateRow, invalidateTabCache, fetchTab  tests: appointment-shift, bg-upload-server, drive-property-folder, fi-premier-repair (+13)
nettingCandidateSummary  L43548-43557  function  calls: money2
qbResolveProposalNetting  L43566-43640  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes  calls: money2, isMissingTabError, fetchTab, logTelemetry, proposalCandidatesForBill, proposalNettingPlan, nettingCandidateSummary  tests: proposal-netting-instant-fee
qbPersistNettingDecision  L43644-43660  function async  tabs: Invoice_Review  calls: ensureColumns, updateRowVerified  tests: proposal-netting-instant-fee
qbProposalCloseOut  L43666-43707  function async  tabs: Invoice_Review, Payment_Milestones, Scope_Signatures, Scopes, Work_Orders  calls: ensureColumns, updateRowVerified, money2, fetchTab, findWO, updateWOFields, logTelemetry  tests: proposal-netting-instant-fee
qbProposalRevert  L43710-43735  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes  calls: updateRowVerified, fetchTab, updateWOFields, money2  tests: proposal-netting-instant-fee
qbSendInvoice  L43737-44389  function async  tabs: Estimates, Invoice_Review, Owners, Properties, Receipts, Time_Entries, Units, Vendor_Bills, Vendors, Work_Orders  calls: fetchTab, json, fetchTabs, qbSendStandaloneInvoice, findWO, qbResolveBillTo, resolveTrade, qbBillToNote, addonStandaloneBlock, qbGroupOpenRows, scopeCoveringSignatureForWO, qbSendCombinedInvoice (+54)  tests: combined-invoice, instant-fee-pad-credit-sweep, money-receipts-qb-failure-reports, pending-info (+5)
qbSendCombinedInvoice  L44400-44877  function async  tabs: Invoice_Review, Receipts  calls: fetchTab, invoiceInputsEnglish, findWO, buildInvoiceLines, qbBillDocNumber, vendorTermDays, fetchConfig, instantFeeConfig, propUnitText, money2, qbResolveProposalNetting, json (+39)  tests: combined-invoice, instant-fee-pad-credit-sweep, money-receipts-qb-failure-reports, pending-info (+4)
ensureDeliveryTab  L44916-44923  function async  tabs: Deliveries  calls: sheetsRequest, ensureColumns  tests: reads-soft-failure
deliveriesList  L44927-44954  function async  tabs: Deliveries, Properties, Tenants, Units  calls: ensureDeliveryTab, fetchTabSoft, json  tests: reads-soft-failure
deliveryAdd  L44958-44984  function async  tabs: Deliveries  calls: ensureDeliveryTab, createWorkOrder, addRow, json
deliveryRelay  L44992-45023  function async  tabs: Deliveries, Tenants  calls: json, ensureDeliveryTab, fetchTabs, sendSMS, gmailSendEmail, logSMS  tests: delivery-relay
deliveryEmailText  L45143-45152  function  tests: delivery-email-intake
deliverySenderDomain  L45156-45164  function  tests: delivery-email-intake
deliveryParseOrderNumber  L45166-45175  function  tests: delivery-email-intake
deliveryDetectKind  L45177-45184  function
deliveryParseJobRef  L45189-45211  function  tests: delivery-job-po-prep
deliveryParseItem  L45213-45220  function
deliveryParseMakeModel  L45222-45251  function  tests: delivery-job-po-prep
deliveryParseAddress  L45253-45280  function  calls: build  tests: delivery-email-intake
deliveryIsoDate  L45283-45283  function
deliveryDayNum  L45284-45284  function
deliveryAddDays  L45285-45285  function  calls: deliveryDayNum, deliveryIsoDate
deliveryValidDate  L45286-45286  function
deliveryEtDate  L45288-45291  function
deliveryInferYear  L45293-45302  function  calls: deliveryEtDate, deliveryDayNum, deliveryValidDate, deliveryIsoDate
deliveryDateCandidates  L45303-45324  function  calls: deliveryValidDate, deliveryIsoDate, deliveryInferYear
deliveryParseDate  L45326-45342  function  calls: deliveryDateCandidates, deliveryEtDate, deliveryAddDays  tests: delivery-email-intake
deliveryParseWindow  L45345-45363  function  tests: delivery-email-intake
deliveryWindowTimes  L45365-45370  function
deliveryParseStops  L45371-45376  function
deliveryParseEmail  L45381-45436  function  calls: deliveryEmailText, deliveryParseOrderNumber, deliveryDetectKind, deliveryParseItem, deliveryParseMakeModel, deliveryParseAddress, deliveryParseJobRef, deliveryParseDate, deliveryParseWindow, deliveryParseStops  tests: delivery-email-intake, delivery-job-po-prep
deliveryNextStatus  L45440-45460  function  tests: delivery-email-intake, delivery-job-po-prep
deliveryPlainSms  L45463-45466  function  tests: delivery-email-intake
deliveryShortDate  L45467-45471  function
deliveryBrettText  L45473-45480  function  calls: deliveryShortDate, deliveryPlainSms  tests: delivery-email-intake
deliveryEtWallToUtc  L45485-45491  function  calls: nyOffsetMinutes  tests: delivery-email-intake
deliveryNoticeHoldUntil  L45492-45500  function  calls: etHour, deliveryEtWallToUtc, deliveryAddDays  tests: delivery-email-intake
deliveryCalendarObject  L45504-45525  function  calls: deliveryWindowTimes, deliveryAddDays, deliveryEtWallToUtc, nyOffsetMinutes  tests: delivery-email-intake
deliveryWindowHuman  L45529-45533  function  tests: delivery-email-intake
deliveryStreet  L45535-45535  function  tests: delivery-email-intake
deliveryLongDate  L45537-45541  function  tests: delivery-email-intake
deliverySmsSegments  L45543-45543  function  tests: delivery-email-intake
deliveryDateYY  L45545-45545  function  tests: delivery-email-intake
deliveryTenantText  L45548-45557  function  calls: deliveryWindowHuman, deliveryDateYY, deliveryPlainSms  tests: delivery-email-intake, delivery-job-po-prep
deliveryNormOrder  L45570-45570  arrow
deliveryRowNum  L45571-45571  arrow
deliveryKeyList  L45573-45573  function
deliverySawMessage  L45574-45579  function  calls: deliveryKeyList
deliverySeenAppend  L45580-45586  function  calls: deliveryKeyList
deliveryNoteAppend  L45587-45591  function  calls: deliveryEtDate
deliveryEventSig  L45592-45592  function
deliveryMatchPlace  L45596-45607  function  calls: intakeMatchProperty, intakeResolveUnit, tenantsForDispatch
deliveryApplyWoRef  L45612-45638  function  calls: tenantsForDispatch
