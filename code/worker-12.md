# worker-12 - worker.js lines 43554-47854
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

ensureColumns  L43554-43579  function async  calls: ensureColumnsInner, sheetsQuotaBusyError, logTelemetry, softFail  tests: activity-log, admin-share-attachments-smoke, after-photo-skip, ai-bench (+114)
ensureColumnsInner  L43581-43630  function async  calls: sheetsRequest, col  tests: ensure-columns-report, ensure-columns, fewer-sheets-reads, push-approve-first (+9)
qbNormAddress  L43651-43659  function  tests: buildium-notice-intake, bulk-import-address, email-intake-buildium, property-duplicate-sweep (+2)
qbPropertyDisplayName  L43665-43667  function  tests: bill-to-note, job-label, qb-address
qbUnitLabel  L43668-43672  function  tests: bill-to-note, qb-address
qbUnitDisplayName  L43680-43685  function  calls: qbUnitLabel, qbPropertyDisplayName  tests: bill-to-note, qb-address
qbMatchAddress  L43690-43723  function  calls: qbNormAddress  tests: qb-address
qbResolveBillTo  L43727-43734  function  calls: qbUnitDisplayName, qbPropertyDisplayName, qbOwnerDisplayName  tests: bill-to-note, vendor-additional-work
qbBillToNote  L43741-43772  function  calls: qbPropertyDisplayName, qbUnitLabel  tests: bill-to-note, scope-auto-bill, vendor-additional-work
qbSetVendorInHouse  L43777-43784  function async  tabs: Vendors  calls: json, ensureColumns, updateRow
vendorSetCanBillNoWO  L43788-43795  function async  tabs: Vendors  calls: json, ensureColumns, updateRow
vendorSetInstantPay  L43799-43811  function async  tabs: Vendors  calls: json, ensureColumns, updateRowVerified, logTelemetry
vendorSetCanCreateOwnWO  L43814-43821  function async  tabs: Vendors  calls: json, ensureColumns, updateRow
vendorSetBillingPropertyAccess  L43825-43832  function async  tabs: Vendors  calls: json, ensureColumns, updateRow
qbUnitAudit  L43846-43903  function async  tabs: Owners, Properties, Units  calls: qbAccessToken, qbListEntities, fetchTabs, qbUnitDisplayName, qbOwnerDisplayName, qbPropertyDisplayName, qbUnitLabel, json  tests: unit-nesting
qbReparentUnit  L43905-43962  function async  tabs: Properties, Units  calls: json, fetchTabs, qbPropertyDisplayName, qbAccessToken, qbApi, qbFault, qbUnitDisplayName  tests: unit-nesting
qbResolveEmailBackfill  L43972-44030  function  tests: qb-email-backfill
qbBackfillEmails  L44039-44162  function async  calls: qbAccessToken, qbListEntities, qbResolveEmailBackfill, json, qbApi, qbFault
qbNearestCustomerEmail  L44168-44179  function  tests: qb-email-backfill
qbBackfillInvoiceEmails  L44187-44252  function async  calls: qbAccessToken, qbListEntities, qbApi, qbNearestCustomerEmail, json, qbFault
qbFetchByIds  L44256-44269  function async  calls: qbEscape, qbApi
qbReconcileStatus  L44277-44284  function  tests: vendor-reconcile
qbVendorReconcile  L44292-44467  function async  tabs: Invoice_Review, Properties, Units, Vendor_Bills, Vendors, Work_Orders  calls: fetchTabs, fetchTab, vendorBillBillable, qbVendorDisplayName, json, qbAccessToken, qbFetchByIds, qbReconcileStatus, qbVendorTransactions  tests: reconcile-inhouse
qbVendorTransactions  L44473-44491  function async  calls: qbEscape, qbApi
qbMatchBillsToHub  L44498-44557  function  calls: digits  tests: vendor-reconcile
qbLinkVendorBills  L44564-44654  function async  tabs: Payment_Milestones, Properties, Scopes, Vendor_Bills, Vendors, Work_Orders  calls: json, fetchTabs, vendorBillBillable, qbAccessToken, qbVendorTransactions, fetchTab, isMissingTabError, qbMatchBillsToHub, qbVendorDisplayName, ensureColumns, updateRowVerified
qbCreateSubCustomer  L44656-44730  function async  tabs: Owners, Properties, Units  calls: json, qbAccessToken, fetchTabs, qbOwnerDisplayName, qbPropertyDisplayName, qbUnitDisplayName, qbApi, qbDupId, qbListEntities, ensureColumns, updateRow, qbFault
resolveTrade  L44773-44783  function  tests: access-code-visibility, repeat-units, trade-map, vendor-additional-work
applyStagingQbTradeMap  L44810-44834  function async  calls: isStaging, qbAccessToken, qbApi
qbDupId  L44837-44840  function  tests: insp-billing, qb-owner-customer-email
qbFault  L44843-44847  function  tests: insp-billing, qb-owner-customer-email, scope-auto-bill, vendor-backcharge (+1)
qbSetupTrades  L44851-44888  function async  calls: qbAccessToken, qbApi, qbDupId, json
qbLookupExisting  L44897-44918  function async  calls: qbListEntities, qbMatchEntity, qbEscape, qbApi, softFail  tests: insp-billing, money-proposals-qb-link-failure-reports, qb-owner-customer-email
qbFindOrCreateCustomer  L44921-44963  function async  tabs: Owners  calls: qbLookupExisting, qbMappingClash, qbOwnerDisplayName, updateRow, softFail, qbApi, qbDupId, qbFault  tests: insp-billing, money-proposals-qb-link-failure-reports, qb-owner-customer-email, scope-auto-bill
addOwnerWithQBSync  L44983-44998  function async  tabs: Owners  calls: addRow, qbOwnerDisplayName, qbAccessToken, qbFindOrCreateCustomer  tests: contact-role-collision, owner-onboarding
qbFindOrCreateVendor  L45001-45035  function async  tabs: Vendors  calls: qbLookupExisting, qbMappingClash, qbVendorDisplayName, updateRow, softFail, qbSyncVendorOnboardingFields, vendorQBOnboardingFields, qbApi, qbDupId, qbFault  tests: money-proposals-qb-link-failure-reports, scope-auto-bill, vendor-onboarding, wo-deposit
qbIsDocNumberFault  L45041-45047  function  tests: bill-number
vendorTermDays  L45064-45071  function  tests: bill-number
vendorTermLabel  L45073-45076  function  calls: vendorTermDays  tests: bill-number, deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, who-to-pay-clearing (+1)
qbTermForDays  L45083-45099  function async  calls: qbApi  tests: bill-number
qbDueOnReceiptTerm  L45101-45118  function async  calls: qbApi
qbRecordPaidBill  L45139-45212  function async  calls: json, qbAccessToken, qbEscape, qbApi, qbFault
payAuthOk  L45226-45230  function  tests: pay-bills-auth
payRecentBadCount  L45233-45242  function  tests: pay-bills-auth
payAlreadyPaid  L45248-45255  function  tests: pay-bills-auth
payAuthLog  L45262-45269  function async  tabs: Pay_Auth_Log  calls: ensureTab, ensureColumns, addRow, softFail  tests: auth-session-pin-failure-reports
qbPayBills  L45274-45405  function async  tabs: Pay_Auth_Log, Vendors  calls: json, qbAccessToken, qbApi, ensureTab, fetchTab, payAlreadyPaid, payRecentBadCount, payAuthLog, payAuthOk, qbFault, vendorPaidText, logTelemetry  tests: pay-run, queue-v3
vendorPaidJobs  L45411-45431  function async  tabs: Invoice_Review, Payment_Milestones, Properties, Scopes, Units, Vendor_Bills, Work_Orders  calls: fetchTabSoft, fetchTab, findWO, propUnitText  tests: money-bills-failure-reports
vendorPaidMessage  L45432-45442  function async  calls: vendorPaidJobs, getMessageTemplate, softFail, renderTemplate, vendorFirstName, fmtMoney
vendorPaidText  L45443-45447  function async  calls: vendorPaidMessage, smsGatedSend  tests: proposal-netting-instant-fee
qbNotifyVendorPaid  L45450-45469  function async  tabs: Vendors  calls: money2, json, fetchTab, vendorPaidMessage, smsGatedSend, logTelemetry  tests: proposal-netting-instant-fee
qbClearIrBill  L45476-45490  function async  tabs: Invoice_Review  calls: json, fetchTab, updateRow
qbSetIrBill  L45501-45544  function async  tabs: Invoice_Review, Vendors  calls: json, fetchTabs, qbAccessToken, qbApi, qbFault, updateRow
qbPickWorkLine  L45549-45560  function  calls: money2  tests: instant-fee-pad-credit-sweep
qbRepriceInvoice  L45568-45616  function async  tabs: Invoice_Review  calls: json, fetchTab, qbAccessToken, qbApi, qbFault, qbPickWorkLine, updateRow  tests: instant-fee-pad-credit-sweep
qbRelabelInvoice  L45622-45649  function async  tabs: Invoice_Review  calls: json, fetchTab, qbAccessToken, qbApi, qbFault, qbPickWorkLine  tests: instant-fee-pad-credit-sweep
qbSetBillDocNumber  L45654-45670  function async  calls: json, qbAccessToken, qbApi, qbFault
qbAttachToBill  L45675-45699  function async  calls: json, getAccessToken, qbAccessToken, qbBase
qbFindBills  L45706-45720  function async  calls: json, qbAccessToken, qbEscape, qbApi
qbDuplicateBillsNear  L45729-45739  function async  calls: qbApi
qbDuplicateExpensesNear  L45743-45753  function async  calls: qbApi
qbAllInvoicesRaw  L45759-45764  function async  calls: qbApi
qbInvoiceLineDuplicates  L45773-45789  function async  calls: qbApi, softFail  tests: money-proposals-qb-link-failure-reports, receipt-duplicate-checker
receiptCheckDuplicatesOne  L45796-45846  function async  tabs: Receipt_Recon_Queue, Receipts, Work_Orders  calls: softFail, fetchTabs, receiptDuplicatesAtProperty, fetchTab, receiptDupSignals, qbAccessToken, qbDuplicateBillsNear, qbDuplicateExpensesNear, qbAllInvoicesRaw, qbInvoiceCandidatesByDate, qbInvoiceLineDuplicates  tests: money-proposals-qb-link-failure-reports, receipt-accuracy-wiring, receipt-duplicate-audit, receipt-duplicate-checker
receiptReconCheckDuplicates  L45851-45863  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, receiptCheckDuplicatesOne, ensureColumns, updateRow
receiptReconCheckDuplicatesBulk  L45871-45893  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, ensureColumns, qbAccessToken, qbAllInvoicesRaw, softFail, receiptCheckDuplicatesOne, updateRow
ensureReceiptDuplicateAuditTabs  L45943-45954  function async  tabs: QB_Invoice_Line_Cache, Receipt_Duplicate_Audit  calls: sheetsRequest, ensureColumns
qbInvoiceLineCacheRows  L45959-45981  function  tests: receipt-duplicate-audit
resolveWOCustomerId  L45987-45999  function  tests: receipt-duplicate-audit
receiptDuplicateAuditMatches  L46007-46021  function  tests: receipt-duplicate-audit
receiptDuplicateAuditDecision  L46027-46034  function  tests: receipt-duplicate-audit
receiptDuplicateAuditBuildIndex  L46046-46089  function async  calls: ensureReceiptDuplicateAuditTabs, qbAccessToken, qbAllInvoicesRaw, sheetsRequest, softFail, qbApi, qbInvoiceLineCacheRows, json  tests: money-proposals-qb-link-failure-reports
receiptDuplicateAuditScan  L46100-46144  function async  tabs: Owners, Properties, QB_Invoice_Line_Cache, Receipt_Duplicate_Audit, Receipts, Units, Work_Orders  calls: ensureReceiptDuplicateAuditTabs, fetchTabs, resolveWOCustomerId, receiptDuplicateAuditMatches, receiptDuplicateAuditDecision, updateRow, addRow, json
receiptImageAttachedInfo  L46152-46156  function  tests: receipt-attach-only
receiptDuplicateAuditFlags  L46158-46181  function async  tabs: Receipt_Duplicate_Audit, Receipts  calls: ensureReceiptDuplicateAuditTabs, fetchTab, fetchTabSoft, json, receiptImageAttachedInfo, parseJsonCell  tests: money-proposals-qb-link-failure-reports
receiptDuplicateAuditMark  L46187-46196  function async  tabs: Receipt_Duplicate_Audit  calls: json, ensureReceiptDuplicateAuditTabs, updateRow
qbTxnSafeToDelete  L46203-46209  function  tests: scope-unbook
qbDeleteBillSafe  L46215-46226  function async  calls: qbApi, qbFault, qbTxnSafeToDelete  tests: scope-unbook, wo-deposit
qbDeleteInvoiceSafe  L46230-46241  function async  calls: qbApi, qbFault, qbTxnSafeToDelete  tests: scope-unbook
qbDeleteBill  L46246-46255  function async  calls: json, qbAccessToken, qbDeleteBillSafe  tests: scope-unbook
qbBillDocNumber  L46257-46273  function  tests: bill-number
addonRollsIntoParent  L46296-46304  function  tests: vendor-additional-work
addonStandaloneBlock  L46309-46322  function  calls: addonRollsIntoParent  tests: vendor-additional-work
qbGroupOpenRows  L46323-46340  function  calls: addonRollsIntoParent  tests: combined-invoice, vendor-additional-work
isTrueish  L46355-46355  function  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+5)
laborEntryText  L46357-46365  function  calls: englishOnly  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+4)
timeEntriesWithUsableNotes  L46370-46375  function  calls: isTrueish  tests: invoice-wo1169-detail
clPastTense  L46385-46404  function  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+4)
looksLikeAccessDetail  L46407-46414  function  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+9)
sanitizeCustomerText  L46417-46419  function  calls: looksLikeAccessDetail  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+8)
parseChecklistItems  L46421-46433  function  calls: parseJsonCell  tests: checklist-merge, combined-invoice, estimate-translation, invoice-draft-summary (+8)
checklistItemPastTense  L46437-46450  function  calls: clPastTense  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+5)
workDoneFromChecklist  L46454-46463  function  calls: parseChecklistItems, looksLikeAccessDetail, checklistItemPastTense  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+5)
workDoneBlock  L46466-46469  function  calls: workDoneFromChecklist  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+5)
workDoneWarnings  L46472-46479  function  calls: workDoneFromChecklist  tests: invoice-work-done, workdone-config-failure-reports
scopeSafeTitle  L46483-46487  function  calls: looksLikeAccessDetail  tests: invoice-work-done
scopeTradeTidy  L46496-46504  function  tests: job-label
scopeJobLabelJoin  L46506-46512  function
scopeJobLabel  L46515-46529  function  calls: scopeTradeTidy, scopeJobLabelJoin  tests: job-label
scopeJobLabelProblem  L46532-46542  function  calls: looksLikeAccessDetail  tests: job-label
scopeJobLabelWithWo  L46544-46549  function  tests: job-label
scopeJobLabelPart  L46553-46560  function  calls: scopeJobLabelProblem, scopeJobLabel
scopeJobLabelFull  L46562-46562  function  calls: scopeJobLabelWithWo, scopeJobLabelPart  tests: job-label
scopeJobToken  L46564-46568  function  calls: scopeJobLabelPart  tests: job-label
scopeInvoiceHead  L46573-46579  function  calls: scopeJobLabelProblem, scopeJobLabelWithWo, scopeSafeTitle  tests: job-label, scope-auto-bill
scopeWorkDoneForInvoice  L46583-46596  function async  tabs: Work_Orders  calls: findWO, fetchTab, workDoneBlock, workDoneWarnings  tests: invoice-work-done, scope-auto-bill
buildLaborDescription  L46598-46620  function  calls: englishOnly, laborEntryText, workDoneBlock, sanitizeCustomerText  tests: combined-invoice, estimate-translation, invoice-hours, invoice-wo1169-detail (+4)
laborDescriptionIsGeneric  L46625-46631  function  calls: englishOnly, isTrueish, laborEntryText  tests: invoice-wo1169-detail
invoiceSummaryNeeded  L46636-46645  function  calls: englishOnly, laborEntryText, workDoneBlock  tests: invoice-draft-summary
invoiceSummaryInputs  L46649-46658  function  calls: sanitizeCustomerText, englishOnly  tests: invoice-draft-summary
invoiceSummaryClean  L46662-46674  function  calls: looksLikeAccessDetail  tests: invoice-draft-summary
invoiceDraftSummary  L46678-46704  function async  tabs: Invoice_Review, Time_Entries, Vendor_Bills, Work_Orders  calls: json, fetchTabs, findWO, invoiceSummaryNeeded, invoiceSummaryInputs, routeAI, aiCreditIsPausedError, logTelemetry, invoiceSummaryClean  tests: invoice-draft-summary
invoiceDraftSummaryUse  L46708-46730  function async  tabs: Invoice_Review, Vendor_Bills  calls: json, looksLikeAccessDetail, fetchTab, englishOnly, ensureColumns, updateRowVerified, logTelemetry  tests: invoice-draft-summary
invoiceInputsEnglish  L46742-46786  function async  tabs: Vendor_Bills  calls: englishOnly, plausiblyNonEnglish, vendorOriginalText, englishForInvoiceTexts, updateRowVerified, tagSpanishEnglish, softFail  tests: estimate-translation, vendor-invoice-english
invoiceEnglishWarnings  L46790-46794  function  tests: vendor-invoice-english
hubVisitLaborLines  L46802-46829  function  calls: isTrueish, laborEntryText  tests: combined-invoice, estimate-translation, invoice-hours, invoice-wo1169-detail
buildInvoiceLines  L46831-46930  function  calls: parseJsonCell, englishOnly, hubVisitLaborLines, buildLaborDescription  tests: combined-invoice, estimate-translation, invoice-hours, invoice-wo1169-detail (+2)
driveShareAnyone  L46939-46942  function async  calls: driveShareAnyoneVerbose  tests: drive-file-check, drive-property-folder, share-attachments-limit, tenant-insurance
driveShareAnyoneVerbose  L46952-46976  function async  tests: admin-share-attachments-smoke, share-attachments-limit
driveIsSharedAnyone  L46981-46993  function async  tests: admin-share-attachments-smoke, share-attachments-limit
driveDownload  L46996-47004  function async  tests: qb-batch-and-reverse, receipt-accuracy-wiring, receipt-expense-path, receipt-recon-rescan-guard (+3)
driveIdFromUrl  L47007-47011  function  tests: send-failure-reports
qbUploadAttachable  L47014-47028  function async  calls: qbBase, qbFault
qbAttachReceipts  L47033-47059  function async  calls: parseJsonCell, getAccessToken, driveIdFromUrl, driveDownload, qbUploadAttachable  tests: json-cells-money-failure-reports
qbReadyQueue  L47066-47138  function async  tabs: Estimates, Invoice_Review, Work_Orders  calls: fetchTabs, addonRollsIntoParent, findWO, addonStandaloneBlock, json, sheetsQuotaBusyError  tests: combined-invoice, vendor-additional-work
qbSendStandaloneInvoice  L47153-47281  function async  tabs: Invoice_Review, Owners, Properties, Vendors  calls: fetchTabs, qbResolveBillTo, resolveTrade, softFail, englishOnly, propUnitText, fetchConfig, instantFeeConfig, vendorBillAdjustments, instantPayEnabled, vendorTermDays, json (+10)  tests: money-receipts-qb-failure-reports, vendor-additional-work, vendor-invoice-english
money2  L47314-47318  function  tests: instant-fee-pad-credit-sweep, owner-nte, payables-old-unpaid-and-vendor-desc, proposal-netting-instant-fee (+5)
instantFeeConfig  L47322-47341  function  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, scope-auto-bill, wo-deposit
clampFee  L47342-47342  arrow  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, wo-deposit
instantFeePad  L47344-47349  function  calls: money2, clampFee  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, wo-deposit
instantFeeLegacyDeduction  L47352-47358  function  calls: money2, clampFee  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, wo-deposit
instantPayEnabled  L47361-47370  function  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, scope-auto-bill, wo-deposit
ensureFeeCreditTab  L47378-47383  function async  tabs: Instant_Fee_Credit  calls: sheetsRequest, ensureColumns  tests: instant-fee-pad-credit-sweep
feeCreditRows  L47385-47388  function async  tabs: Instant_Fee_Credit  calls: fetchTab, isMissingTabError  tests: instant-fee-pad-credit-sweep
feeCreditBalanceOf  L47389-47392  function  calls: money2  tests: instant-fee-pad-credit-sweep
feeCreditBalance  L47393-47393  function async  calls: feeCreditBalanceOf, feeCreditRows
feeCreditApplyOnce  L47395-47409  function async  tabs: Instant_Fee_Credit  calls: ensureFeeCreditTab, feeCreditRows, feeCreditBalanceOf, money2, addRow, invalidateTabCache  tests: instant-fee-pad-credit-sweep
vendorFeeCreditAdd  L47411-47431  function async  tabs: Instant_Fee_Credit, Vendors  calls: money2, json, fetchTab, ensureFeeCreditTab, feeCreditBalance, addRow, invalidateTabCache
vendorFeeCreditGet  L47433-47439  function async  calls: json, feeCreditRows, feeCreditBalanceOf
instantPadFor  L47443-47448  function  calls: instantPayEnabled, instantFeePad  tests: instant-fee-pad-credit-sweep
resolveApprovalPad  L47450-47463  function async  tabs: Vendors  calls: fetchConfig, instantFeeConfig, fetchTab, instantPadFor  tests: instant-fee-pad-credit-sweep
propUnitText  L47466-47470  function  calls: formatUnitLabel  tests: demo-test-send, estimate-sms, money-bills-failure-reports, proposal-netting-instant-fee (+3)
proposalBillingState  L47476-47502  function  calls: money2, scopeVendorPayableSchedule  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee
proposalCandidatesForBill  L47509-47531  function  calls: proposalBillingState  tests: proposal-netting-instant-fee
proposalNettingPlan  L47536-47567  function  calls: money2  tests: proposal-netting-instant-fee
woDepositCredit  L47576-47592  function  calls: money2  tests: scope-auto-bill, wo-deposit
woDepositEstimateCap  L47594-47603  function  calls: money2  tests: wo-deposit
woDepositMarkApplied  L47606-47621  function async  tabs: Work_Orders  calls: ensureColumns, updateWOFields, invalidateTabCache, findWO, fetchTab, logTelemetry  tests: scope-auto-bill, wo-deposit
vendorBillAdjustments  L47626-47673  function  calls: money2, instantFeeLegacyDeduction  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, scope-auto-bill, vendor-backcharge (+1)
proposalBillingSweepRows  L47680-47711  function  calls: proposalBillingState, money2  tests: instant-fee-pad-credit-sweep
proposalBillingSweep  L47713-47719  function async  tabs: Invoice_Review, Payment_Milestones, Scope_Signatures, Scopes  calls: fetchTab, isMissingTabError, proposalBillingSweepRows, json  tests: instant-fee-pad-credit-sweep
updateRowVerified  L47725-47735  function async  calls: updateRow, invalidateTabCache, fetchTab  tests: appointment-shift, asset-recall, asset-seed-delivery, bg-upload-server (+21)
nettingCandidateSummary  L47742-47751  function  calls: money2
qbResolveProposalNetting  L47760-47834  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes  calls: money2, isMissingTabError, fetchTab, logTelemetry, proposalCandidatesForBill, proposalNettingPlan, nettingCandidateSummary  tests: proposal-netting-instant-fee
qbPersistNettingDecision  L47838-47854  function async  tabs: Invoice_Review  calls: ensureColumns, updateRowVerified  tests: proposal-netting-instant-fee
