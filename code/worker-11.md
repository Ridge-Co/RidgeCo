# worker-11 - worker.js lines 40796-45642
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

qbFault  L40796-40800  function  tests: insp-billing, qb-owner-customer-email, vendor-backcharge, wo-deposit
qbSetupTrades  L40804-40841  function async  calls: qbAccessToken, qbApi, qbDupId, json
qbLookupExisting  L40850-40871  function async  calls: qbListEntities, qbMatchEntity, qbEscape, qbApi, softFail  tests: insp-billing, money-proposals-qb-link-failure-reports, qb-owner-customer-email
qbFindOrCreateCustomer  L40874-40916  function async  tabs: Owners  calls: qbLookupExisting, qbMappingClash, qbOwnerDisplayName, updateRow, softFail, qbApi, qbDupId, qbFault  tests: insp-billing, money-proposals-qb-link-failure-reports, qb-owner-customer-email
addOwnerWithQBSync  L40936-40951  function async  tabs: Owners  calls: addRow, qbOwnerDisplayName, qbAccessToken, qbFindOrCreateCustomer  tests: owner-onboarding
qbFindOrCreateVendor  L40954-40988  function async  tabs: Vendors  calls: qbLookupExisting, qbMappingClash, qbVendorDisplayName, updateRow, softFail, qbSyncVendorOnboardingFields, vendorQBOnboardingFields, qbApi, qbDupId, qbFault  tests: money-proposals-qb-link-failure-reports, vendor-onboarding, wo-deposit
qbIsDocNumberFault  L40994-41000  function  tests: bill-number
vendorTermDays  L41017-41024  function  tests: bill-number
vendorTermLabel  L41026-41029  function  calls: vendorTermDays  tests: bill-number, deposit-paid-who-to-pay, who-to-pay-clearing, who-to-pay-duplicate-guard
qbTermForDays  L41036-41052  function async  calls: qbApi  tests: bill-number
qbDueOnReceiptTerm  L41054-41071  function async  calls: qbApi
qbRecordPaidBill  L41092-41165  function async  calls: json, qbAccessToken, qbEscape, qbApi, qbFault
payAuthOk  L41179-41183  function  tests: pay-bills-auth
payRecentBadCount  L41186-41195  function  tests: pay-bills-auth
payAlreadyPaid  L41201-41208  function  tests: pay-bills-auth
payAuthLog  L41215-41222  function async  tabs: Pay_Auth_Log  calls: ensureTab, ensureColumns, addRow, softFail  tests: auth-session-pin-failure-reports
qbPayBills  L41227-41358  function async  tabs: Pay_Auth_Log, Vendors  calls: json, qbAccessToken, qbApi, ensureTab, fetchTab, payAlreadyPaid, payRecentBadCount, payAuthLog, payAuthOk, qbFault, vendorPaidText, logTelemetry  tests: pay-run
vendorPaidJobs  L41364-41384  function async  tabs: Invoice_Review, Payment_Milestones, Properties, Scopes, Units, Vendor_Bills, Work_Orders  calls: fetchTabSoft, fetchTab, findWO, propUnitText  tests: money-bills-failure-reports
vendorPaidMessage  L41385-41395  function async  calls: vendorPaidJobs, getMessageTemplate, softFail, renderTemplate, vendorFirstName, fmtMoney
vendorPaidText  L41396-41400  function async  calls: vendorPaidMessage, smsGatedSend  tests: proposal-netting-instant-fee
qbNotifyVendorPaid  L41403-41422  function async  tabs: Vendors  calls: money2, json, fetchTab, vendorPaidMessage, smsGatedSend, logTelemetry  tests: proposal-netting-instant-fee
qbClearIrBill  L41429-41443  function async  tabs: Invoice_Review  calls: json, fetchTab, updateRow
qbSetIrBill  L41454-41497  function async  tabs: Invoice_Review, Vendors  calls: json, fetchTabs, qbAccessToken, qbApi, qbFault, updateRow
qbPickWorkLine  L41502-41513  function  calls: money2  tests: instant-fee-pad-credit-sweep
qbRepriceInvoice  L41521-41569  function async  tabs: Invoice_Review  calls: json, fetchTab, qbAccessToken, qbApi, qbFault, qbPickWorkLine, updateRow  tests: instant-fee-pad-credit-sweep
qbRelabelInvoice  L41575-41602  function async  tabs: Invoice_Review  calls: json, fetchTab, qbAccessToken, qbApi, qbFault, qbPickWorkLine  tests: instant-fee-pad-credit-sweep
qbSetBillDocNumber  L41607-41623  function async  calls: json, qbAccessToken, qbApi, qbFault
qbAttachToBill  L41628-41652  function async  calls: json, getAccessToken, qbAccessToken, qbBase
qbFindBills  L41659-41673  function async  calls: json, qbAccessToken, qbEscape, qbApi
qbDuplicateBillsNear  L41682-41692  function async  calls: qbApi
qbDuplicateExpensesNear  L41696-41706  function async  calls: qbApi
qbAllInvoicesRaw  L41712-41717  function async  calls: qbApi
qbInvoiceLineDuplicates  L41726-41742  function async  calls: qbApi, softFail  tests: money-proposals-qb-link-failure-reports, receipt-duplicate-checker
receiptCheckDuplicatesOne  L41749-41799  function async  tabs: Receipt_Recon_Queue, Receipts, Work_Orders  calls: softFail, fetchTabs, receiptDuplicatesAtProperty, fetchTab, receiptDupSignals, qbAccessToken, qbDuplicateBillsNear, qbDuplicateExpensesNear, qbAllInvoicesRaw, qbInvoiceCandidatesByDate, qbInvoiceLineDuplicates  tests: money-proposals-qb-link-failure-reports, receipt-accuracy-wiring, receipt-duplicate-audit, receipt-duplicate-checker
receiptReconCheckDuplicates  L41804-41816  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, receiptCheckDuplicatesOne, ensureColumns, updateRow
receiptReconCheckDuplicatesBulk  L41824-41846  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, ensureColumns, qbAccessToken, qbAllInvoicesRaw, softFail, receiptCheckDuplicatesOne, updateRow
ensureReceiptDuplicateAuditTabs  L41896-41907  function async  tabs: QB_Invoice_Line_Cache, Receipt_Duplicate_Audit  calls: sheetsRequest, ensureColumns
qbInvoiceLineCacheRows  L41912-41934  function  tests: receipt-duplicate-audit
resolveWOCustomerId  L41940-41952  function  tests: receipt-duplicate-audit
receiptDuplicateAuditMatches  L41960-41974  function  tests: receipt-duplicate-audit
receiptDuplicateAuditDecision  L41980-41987  function  tests: receipt-duplicate-audit
receiptDuplicateAuditBuildIndex  L41999-42042  function async  calls: ensureReceiptDuplicateAuditTabs, qbAccessToken, qbAllInvoicesRaw, sheetsRequest, softFail, qbApi, qbInvoiceLineCacheRows, json  tests: money-proposals-qb-link-failure-reports
receiptDuplicateAuditScan  L42053-42097  function async  tabs: Owners, Properties, QB_Invoice_Line_Cache, Receipt_Duplicate_Audit, Receipts, Units, Work_Orders  calls: ensureReceiptDuplicateAuditTabs, fetchTabs, resolveWOCustomerId, receiptDuplicateAuditMatches, receiptDuplicateAuditDecision, updateRow, addRow, json
receiptImageAttachedInfo  L42105-42109  function  tests: receipt-attach-only
receiptDuplicateAuditFlags  L42111-42134  function async  tabs: Receipt_Duplicate_Audit, Receipts  calls: ensureReceiptDuplicateAuditTabs, fetchTab, fetchTabSoft, json, receiptImageAttachedInfo, parseJsonCell  tests: money-proposals-qb-link-failure-reports
receiptDuplicateAuditMark  L42140-42149  function async  tabs: Receipt_Duplicate_Audit  calls: json, ensureReceiptDuplicateAuditTabs, updateRow
qbTxnSafeToDelete  L42156-42162  function  tests: scope-unbook
qbDeleteBillSafe  L42168-42179  function async  calls: qbApi, qbFault, qbTxnSafeToDelete  tests: scope-unbook, wo-deposit
qbDeleteInvoiceSafe  L42183-42194  function async  calls: qbApi, qbFault, qbTxnSafeToDelete  tests: scope-unbook
qbDeleteBill  L42199-42208  function async  calls: json, qbAccessToken, qbDeleteBillSafe  tests: scope-unbook
qbBillDocNumber  L42210-42226  function  tests: bill-number
addonRollsIntoParent  L42249-42257  function  tests: vendor-additional-work
addonStandaloneBlock  L42262-42275  function  calls: addonRollsIntoParent  tests: vendor-additional-work
qbGroupOpenRows  L42276-42293  function  calls: addonRollsIntoParent  tests: combined-invoice, vendor-additional-work
isTrueish  L42308-42308  function  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+3)
laborEntryText  L42310-42318  function  calls: englishOnly  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+3)
timeEntriesWithUsableNotes  L42323-42328  function  calls: isTrueish  tests: invoice-wo1169-detail
clPastTense  L42338-42357  function  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+3)
looksLikeAccessDetail  L42360-42367  function  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+7)
sanitizeCustomerText  L42370-42372  function  calls: looksLikeAccessDetail  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+6)
parseChecklistItems  L42374-42385  function  calls: parseJsonCell  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+5)
checklistItemPastTense  L42389-42402  function  calls: clPastTense  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+4)
workDoneFromChecklist  L42406-42415  function  calls: parseChecklistItems, looksLikeAccessDetail, checklistItemPastTense  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+4)
workDoneBlock  L42418-42421  function  calls: workDoneFromChecklist  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+4)
workDoneWarnings  L42424-42431  function  calls: workDoneFromChecklist  tests: invoice-work-done, workdone-config-failure-reports
scopeSafeTitle  L42435-42439  function  calls: looksLikeAccessDetail  tests: invoice-work-done
scopeWorkDoneForInvoice  L42443-42456  function async  tabs: Work_Orders  calls: findWO, fetchTab, workDoneBlock, workDoneWarnings  tests: invoice-work-done
buildLaborDescription  L42458-42473  function  calls: englishOnly, laborEntryText, workDoneBlock, sanitizeCustomerText  tests: combined-invoice, estimate-translation, invoice-hours, invoice-wo1169-detail (+3)
laborDescriptionIsGeneric  L42478-42484  function  calls: englishOnly, isTrueish, laborEntryText  tests: invoice-wo1169-detail
invoiceSummaryNeeded  L42489-42498  function  calls: englishOnly, laborEntryText, workDoneBlock  tests: invoice-draft-summary
invoiceSummaryInputs  L42502-42511  function  calls: sanitizeCustomerText, englishOnly  tests: invoice-draft-summary
invoiceSummaryClean  L42515-42527  function  calls: looksLikeAccessDetail  tests: invoice-draft-summary
invoiceDraftSummary  L42531-42557  function async  tabs: Invoice_Review, Time_Entries, Vendor_Bills, Work_Orders  calls: json, fetchTabs, findWO, invoiceSummaryNeeded, invoiceSummaryInputs, routeAI, aiCreditIsPausedError, logTelemetry, invoiceSummaryClean  tests: invoice-draft-summary
invoiceDraftSummaryUse  L42561-42583  function async  tabs: Invoice_Review, Vendor_Bills  calls: json, looksLikeAccessDetail, fetchTab, englishOnly, ensureColumns, updateRowVerified, logTelemetry  tests: invoice-draft-summary
invoiceInputsEnglish  L42590-42604  function async  calls: englishOnly, plausiblyNonEnglish, translateBatchToEnglish  tests: estimate-translation
hubVisitLaborLines  L42612-42639  function  calls: isTrueish, laborEntryText  tests: combined-invoice, estimate-translation, invoice-hours, invoice-wo1169-detail
buildInvoiceLines  L42641-42740  function  calls: parseJsonCell, englishOnly, hubVisitLaborLines, buildLaborDescription  tests: combined-invoice, estimate-translation, invoice-hours, invoice-wo1169-detail (+2)
driveShareAnyone  L42749-42752  function async  calls: driveShareAnyoneVerbose  tests: drive-file-check, drive-property-folder, share-attachments-limit, tenant-insurance
driveShareAnyoneVerbose  L42762-42786  function async  tests: admin-share-attachments-smoke, share-attachments-limit
driveIsSharedAnyone  L42791-42803  function async  tests: admin-share-attachments-smoke, share-attachments-limit
driveDownload  L42806-42814  function async  tests: qb-batch-and-reverse, receipt-accuracy-wiring, receipt-expense-path, receipt-recon-rescan-guard (+3)
driveIdFromUrl  L42817-42821  function  tests: send-failure-reports
qbUploadAttachable  L42824-42838  function async  calls: qbBase, qbFault
qbAttachReceipts  L42843-42869  function async  calls: parseJsonCell, getAccessToken, driveIdFromUrl, driveDownload, qbUploadAttachable  tests: json-cells-money-failure-reports
qbReadyQueue  L42876-42948  function async  tabs: Estimates, Invoice_Review, Work_Orders  calls: fetchTabs, addonRollsIntoParent, findWO, addonStandaloneBlock, json, sheetsQuotaBusyError  tests: combined-invoice, vendor-additional-work
qbSendStandaloneInvoice  L42963-43091  function async  tabs: Invoice_Review, Owners, Properties, Vendors  calls: fetchTabs, qbResolveBillTo, resolveTrade, softFail, propUnitText, fetchConfig, instantFeeConfig, vendorBillAdjustments, instantPayEnabled, vendorTermDays, json, qbPropertyDisplayName (+9)  tests: money-receipts-qb-failure-reports, vendor-additional-work
money2  L43124-43128  function  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, queue-v2, who-to-pay-clearing (+2)
instantFeeConfig  L43132-43151  function  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, wo-deposit
clampFee  L43152-43152  arrow  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, wo-deposit
instantFeePad  L43154-43159  function  calls: money2, clampFee  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, wo-deposit
instantFeeLegacyDeduction  L43162-43168  function  calls: money2, clampFee  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, wo-deposit
instantPayEnabled  L43171-43180  function  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, wo-deposit
ensureFeeCreditTab  L43188-43193  function async  tabs: Instant_Fee_Credit  calls: sheetsRequest, ensureColumns  tests: instant-fee-pad-credit-sweep
feeCreditRows  L43195-43198  function async  tabs: Instant_Fee_Credit  calls: fetchTab, isMissingTabError  tests: instant-fee-pad-credit-sweep
feeCreditBalanceOf  L43199-43202  function  calls: money2  tests: instant-fee-pad-credit-sweep
feeCreditBalance  L43203-43203  function async  calls: feeCreditBalanceOf, feeCreditRows
feeCreditApplyOnce  L43205-43219  function async  tabs: Instant_Fee_Credit  calls: ensureFeeCreditTab, feeCreditRows, feeCreditBalanceOf, money2, addRow, invalidateTabCache  tests: instant-fee-pad-credit-sweep
vendorFeeCreditAdd  L43221-43241  function async  tabs: Instant_Fee_Credit, Vendors  calls: money2, json, fetchTab, ensureFeeCreditTab, feeCreditBalance, addRow, invalidateTabCache
vendorFeeCreditGet  L43243-43249  function async  calls: json, feeCreditRows, feeCreditBalanceOf
instantPadFor  L43253-43258  function  calls: instantPayEnabled, instantFeePad  tests: instant-fee-pad-credit-sweep
resolveApprovalPad  L43260-43273  function async  tabs: Vendors  calls: fetchConfig, instantFeeConfig, fetchTab, instantPadFor  tests: instant-fee-pad-credit-sweep
propUnitText  L43276-43280  function  calls: formatUnitLabel  tests: demo-test-send, estimate-sms, money-bills-failure-reports, proposal-netting-instant-fee (+3)
proposalBillingState  L43286-43312  function  calls: money2, scopeVendorPayableSchedule  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee
proposalCandidatesForBill  L43319-43341  function  calls: proposalBillingState  tests: proposal-netting-instant-fee
proposalNettingPlan  L43346-43377  function  calls: money2  tests: proposal-netting-instant-fee
woDepositCredit  L43386-43402  function  calls: money2  tests: wo-deposit
woDepositEstimateCap  L43404-43413  function  calls: money2  tests: wo-deposit
woDepositMarkApplied  L43416-43431  function async  tabs: Work_Orders  calls: ensureColumns, updateWOFields, invalidateTabCache, findWO, fetchTab, logTelemetry  tests: wo-deposit
vendorBillAdjustments  L43436-43483  function  calls: money2, instantFeeLegacyDeduction  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, vendor-backcharge, wo-deposit
proposalBillingSweepRows  L43490-43521  function  calls: proposalBillingState, money2  tests: instant-fee-pad-credit-sweep
proposalBillingSweep  L43523-43529  function async  tabs: Invoice_Review, Payment_Milestones, Scope_Signatures, Scopes  calls: fetchTab, isMissingTabError, proposalBillingSweepRows, json  tests: instant-fee-pad-credit-sweep
updateRowVerified  L43535-43545  function async  calls: updateRow, invalidateTabCache, fetchTab  tests: appointment-shift, bg-upload-server, drive-property-folder, fi-premier-repair (+13)
nettingCandidateSummary  L43552-43561  function  calls: money2
qbResolveProposalNetting  L43570-43644  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes  calls: money2, isMissingTabError, fetchTab, logTelemetry, proposalCandidatesForBill, proposalNettingPlan, nettingCandidateSummary  tests: proposal-netting-instant-fee
qbPersistNettingDecision  L43648-43664  function async  tabs: Invoice_Review  calls: ensureColumns, updateRowVerified  tests: proposal-netting-instant-fee
qbProposalCloseOut  L43670-43711  function async  tabs: Invoice_Review, Payment_Milestones, Scope_Signatures, Scopes, Work_Orders  calls: ensureColumns, updateRowVerified, money2, fetchTab, findWO, updateWOFields, logTelemetry  tests: proposal-netting-instant-fee
qbProposalRevert  L43714-43739  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes  calls: updateRowVerified, fetchTab, updateWOFields, money2  tests: proposal-netting-instant-fee
qbSendInvoice  L43741-44393  function async  tabs: Estimates, Invoice_Review, Owners, Properties, Receipts, Time_Entries, Units, Vendor_Bills, Vendors, Work_Orders  calls: fetchTab, json, fetchTabs, qbSendStandaloneInvoice, findWO, qbResolveBillTo, resolveTrade, qbBillToNote, addonStandaloneBlock, qbGroupOpenRows, scopeCoveringSignatureForWO, qbSendCombinedInvoice (+54)  tests: combined-invoice, instant-fee-pad-credit-sweep, money-receipts-qb-failure-reports, pending-info (+5)
qbSendCombinedInvoice  L44404-44881  function async  tabs: Invoice_Review, Receipts  calls: fetchTab, invoiceInputsEnglish, findWO, buildInvoiceLines, qbBillDocNumber, vendorTermDays, fetchConfig, instantFeeConfig, propUnitText, money2, qbResolveProposalNetting, json (+39)  tests: combined-invoice, instant-fee-pad-credit-sweep, money-receipts-qb-failure-reports, pending-info (+4)
ensureDeliveryTab  L44920-44927  function async  tabs: Deliveries  calls: sheetsRequest, ensureColumns  tests: reads-soft-failure
deliveriesList  L44931-44958  function async  tabs: Deliveries, Properties, Tenants, Units  calls: ensureDeliveryTab, fetchTabSoft, json  tests: reads-soft-failure
deliveryAdd  L44962-44988  function async  tabs: Deliveries  calls: ensureDeliveryTab, createWorkOrder, addRow, json
deliveryRelay  L44996-45027  function async  tabs: Deliveries, Tenants  calls: json, ensureDeliveryTab, fetchTabs, sendSMS, gmailSendEmail, logSMS  tests: delivery-relay
deliveryEmailText  L45147-45156  function  tests: delivery-email-intake
deliverySenderDomain  L45160-45168  function  tests: delivery-email-intake
deliveryParseOrderNumber  L45170-45179  function  tests: delivery-email-intake
deliveryDetectKind  L45181-45188  function
deliveryParseJobRef  L45193-45215  function  tests: delivery-job-po-prep
deliveryParseItem  L45217-45224  function
deliveryParseMakeModel  L45226-45255  function  tests: delivery-job-po-prep
deliveryParseAddress  L45257-45284  function  calls: build  tests: delivery-email-intake
deliveryIsoDate  L45287-45287  function
deliveryDayNum  L45288-45288  function
deliveryAddDays  L45289-45289  function  calls: deliveryDayNum, deliveryIsoDate
deliveryValidDate  L45290-45290  function
deliveryEtDate  L45292-45295  function
deliveryInferYear  L45297-45306  function  calls: deliveryEtDate, deliveryDayNum, deliveryValidDate, deliveryIsoDate
deliveryDateCandidates  L45307-45328  function  calls: deliveryValidDate, deliveryIsoDate, deliveryInferYear
deliveryParseDate  L45330-45346  function  calls: deliveryDateCandidates, deliveryEtDate, deliveryAddDays  tests: delivery-email-intake
deliveryParseWindow  L45349-45367  function  tests: delivery-email-intake
deliveryWindowTimes  L45369-45374  function
deliveryParseStops  L45375-45380  function
deliveryParseEmail  L45385-45440  function  calls: deliveryEmailText, deliveryParseOrderNumber, deliveryDetectKind, deliveryParseItem, deliveryParseMakeModel, deliveryParseAddress, deliveryParseJobRef, deliveryParseDate, deliveryParseWindow, deliveryParseStops  tests: delivery-email-intake, delivery-job-po-prep
deliveryNextStatus  L45444-45464  function  tests: delivery-email-intake, delivery-job-po-prep
deliveryPlainSms  L45467-45470  function  tests: delivery-email-intake
deliveryShortDate  L45471-45475  function
deliveryBrettText  L45477-45484  function  calls: deliveryShortDate, deliveryPlainSms  tests: delivery-email-intake
deliveryEtWallToUtc  L45489-45495  function  calls: nyOffsetMinutes  tests: delivery-email-intake
deliveryNoticeHoldUntil  L45496-45504  function  calls: etHour, deliveryEtWallToUtc, deliveryAddDays  tests: delivery-email-intake
deliveryCalendarObject  L45508-45529  function  calls: deliveryWindowTimes, deliveryAddDays, deliveryEtWallToUtc, nyOffsetMinutes  tests: delivery-email-intake
deliveryWindowHuman  L45533-45537  function  tests: delivery-email-intake
deliveryStreet  L45539-45539  function  tests: delivery-email-intake
deliveryLongDate  L45541-45545  function  tests: delivery-email-intake
deliverySmsSegments  L45547-45547  function  tests: delivery-email-intake
deliveryDateYY  L45549-45549  function  tests: delivery-email-intake
deliveryTenantText  L45552-45561  function  calls: deliveryWindowHuman, deliveryDateYY, deliveryPlainSms  tests: delivery-email-intake, delivery-job-po-prep
deliveryNormOrder  L45574-45574  arrow
deliveryRowNum  L45575-45575  arrow
deliveryKeyList  L45577-45577  function
deliverySawMessage  L45578-45583  function  calls: deliveryKeyList
deliverySeenAppend  L45584-45590  function  calls: deliveryKeyList
deliveryNoteAppend  L45591-45595  function  calls: deliveryEtDate
deliveryEventSig  L45596-45596  function
deliveryMatchPlace  L45600-45611  function  calls: intakeMatchProperty, intakeResolveUnit, tenantsForDispatch
deliveryApplyWoRef  L45616-45642  function  calls: tenantsForDispatch
