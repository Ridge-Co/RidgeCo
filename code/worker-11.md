# worker-11 - worker.js lines 38467-44154
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

unitAddWithDupeCheck  L38467-38478  function async  tabs: Units  calls: findSimilarUnits, json, addRow
addRow  L38480-38507  function async  calls: sheetsRequest, isMissingTabError, missingTabResponse, json, idColIndex, normalizePhone, generatePIN, guardAppendedIds  tests: admin-items-summarize-test, appointment-shift, asset-outlook, asset-recall (+52)
isTestWO  L38538-38542  function async  tabs: Properties, Work_Orders  calls: findWO, fetchTab, isTestRecord  tests: appointment-shift, fi-field-inspection, fix-check, invoice-draft-summary (+2)
uiTestSessionHandler  L38550-38576  function async  calls: isStaging, json, fetchTab, makeSessionToken  tests: test-login-coverage
isTestRecord  L38578-38585  function async  calls: fetchTab  tests: appointment-shift, fi-field-inspection, fi-round3, fix-check (+14)
intakeNoticeTestGuard  L38589-38597  function async  tabs: Properties  calls: parseBuildiumNotice, fetchTab, intakeMatchProperty  tests: buildium-notice-intake
hubTestWriteAllowed  L38602-39333  function async  route-branches: 217 (slice --route)  tabs: Attachments, Estimates, FI_Brands, FI_Issue_Types, Insp_Bookings, Insp_Customers, Insp_Open_Blocks, Intake_Queue, Invoice_Review, Ops_Build_Queue, Owner_Invites, Owners, PM_Enrollments, PM_Plans, Payment_Milestones, Properties, Receipt_Recon_Queue, Receipts, STR_Cleaners, STR_Turnovers, Scope_Signatures, Scopes, Tenants, Units, Vendor_Bills, Vendors, WO_Snippets, WO_Templates, Work_Orders  calls: fetchTab, findQueueMatch, isTestRecord, intakeNoticeTestGuard, intakeAnalyze, deliveryParseEmail, fetchTabs, deliveryMatchPlace, recurTargets, pmParseIds, isTestWO, fuReadAll (+1)  tests: deposit-paid-who-to-pay, estimate-translation, fi-field-inspection, json-cells-gate-failure-reports (+14)
ensureMarker  L39358-39369  function async  calls: fetchTab, updateRow
dedupeTestFixtures  L39371-39387  function async  calls: fetchTab, updateRow, ensureMarker
seedTestFixtures  L39389-39449  function async  tabs: Owners, Properties, Tenants, Units, Vendors  calls: isStaging, json, dedupeTestFixtures, fetchTab, updateRow, ensureMarker, addRow
propertyUpdate  L39458-39467  function async  tabs: Properties  calls: ensureColumns, updateRow  tests: tenant-wo-settings-ui
updateRow  L39469-39486  function async  calls: json, normalizePhone, sheetsRequest, isMissingTabError, missingTabResponse, idColIndex, col  tests: admin-items-summarize-test, admin-share-attachments-smoke, appointment-shift, approval-stage (+60)
augmentContact  L39497-39552  function async  calls: json, ensureColumns, sheetsRequest, isMissingTabError, missingTabResponse, idColIndex, col, logAugment
ensureAugmentLog  L39555-39571  function async  calls: sheetsRequest, isMissingTabError
logAugment  L39573-39588  function async  calls: ensureAugmentLog, sheetsRequest, nextSafeId
updateWOFields  L39590-39596  function async  tabs: Work_Orders  calls: sheetsRequest, idColIndex, col  tests: approval-stage, buildium-notice-intake, estimate-translation, intake-guided (+16)
qbBase  L39605-39605  function  calls: isStaging  tests: insp-billing, qb-token-resilience
qbForgetAccessToken  L39623-39623  function  tests: qb-token-resilience
qbConfigRefreshToken  L39624-39629  function async  tabs: Config  calls: invalidateTabCache, sheetsRequest
qbTokenPost  L39630-39645  function async
qbPersistRefreshToken  L39646-39662  function async  calls: setConfigKey, qbConfigRefreshToken, logTelemetry, reportFailure
qbRefreshAccessToken  L39663-39698  function async  calls: qbConfigRefreshToken, qbTokenPost, qbPersistRefreshToken
qbAccessToken  L39699-39716  function async  calls: qbBase, qbRefreshAccessToken  tests: deposit-paid-who-to-pay, insp-billing, payables-old-unpaid-and-vendor-desc, qb-token-resilience (+6)
qbApi  L39718-39742  function async  calls: isStaging, qbAccessToken, qbBase, qbForgetAccessToken  tests: deposit-paid-who-to-pay, insp-billing, instant-fee-pad-credit-sweep, milestone-amount-and-deposit-link (+11)
qbTest  L39744-39750  function async  calls: qbApi, json
gmailTest  L39759-39772  function async  calls: json, gmailSendEmail
qbApprovedReceipts  L39788-39795  function async  tabs: Receipts  calls: fetchTab, softFail  tests: read-fallbacks-failure-reports
qbOriginalItemRef  L39799-39803  function
qbRepairable  L39806-39864  function async  tabs: Invoice_Review, Time_Entries, Vendor_Bills, Work_Orders  calls: qbAccessToken, fetchTabs, qbApi, findWO, resolveTrade, qbOriginalItemRef, invoiceInputsEnglish, buildInvoiceLines, qbApprovedReceipts, json
qbRepairInvoice  L39867-40010  function async  tabs: Invoice_Review, Time_Entries, Vendor_Bills, Work_Orders  calls: json, fetchTabs, qbAccessToken, qbApi, qbFault, findWO, resolveTrade, qbOriginalItemRef, invoiceInputsEnglish, buildInvoiceLines, qbApprovedReceipts, money2 (+6)  tests: money-receipts-qb-failure-reports
scopeRepairNewDescription  L40019-40027  function  tests: invoice-work-done
scopeRepairPlanLines  L40030-40052  function  calls: scopeRepairMatchMilestone, scopeRepairNewDescription  tests: invoice-work-done
scopeRepairMatchMilestone  L40053-40058  function  tests: invoice-work-done
qbScopeRepairPlans  L40060-40105  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes  calls: scopeSigTab, paymentMilestonesTab, fetchTab, live, qbAccessToken, qbApi, qbFault, scopeSigResolveParties, scopeWorkDoneForInvoice, scopeSafeTitle, scopeRepairPlanLines
scopeRepairPublic  L40107-40107  arrow
qbRepairableScope  L40110-40116  function async  calls: qbScopeRepairPlans, json
qbRepairScopeInvoice  L40119-40157  function async  calls: json, qbScopeRepairPlans, scopeRepairPublic, qbAccessToken, qbApi, qbFault  tests: invoice-work-done
qbFindLikelyUnlinkedPayment  L40185-40199  function async  calls: qbEscape, qbApi  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, who-to-pay-clearing, who-to-pay-duplicate-guard
paymentClearDaysMap  L40207-40220  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, who-to-pay-clearing, who-to-pay-duplicate-guard
classifyPaymentMethod  L40225-40243  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, who-to-pay-clearing, who-to-pay-duplicate-guard
addBusinessDays  L40246-40255  function  calls: nextBusinessDay  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, who-to-pay-clearing, who-to-pay-duplicate-guard
summarizeInvoicePayments  L40260-40278  function  calls: classifyPaymentMethod, addBusinessDays  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, who-to-pay-clearing, who-to-pay-duplicate-guard
qbLoadInvoicePayments  L40284-40341  function async  calls: qbEscape, qbApi, logAndCollectError  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, who-to-pay-clearing, who-to-pay-duplicate-guard
vendorBillPaymentIds  L40345-40348  function  tests: payables-old-unpaid-and-vendor-desc, vendor-paid-tab, who-to-pay-clearing, who-to-pay-duplicate-guard
vendorBillPaidDate  L40349-40357  function  calls: vendorBillPaymentIds  tests: payables-old-unpaid-and-vendor-desc, vendor-paid-tab, who-to-pay-clearing, who-to-pay-duplicate-guard
qbPayables  L40359-40676  function async  tabs: Invoice_Review, Payment_Milestones, Scope_Signatures, Scopes, Vendors  calls: qbAccessToken, fetchTabs, fetchConfig, parseHolidayMap, etDateString, logAndCollectError, paymentClearDaysMap, summarizeInvoicePayments, qbApi, qbLoadInvoicePayments, vendorBillPaymentIds, vendorBillPaidDate (+10)  tests: deposit-paid-who-to-pay, instant-fee-pad-credit-sweep, pay-run, payables-old-unpaid-and-vendor-desc (+4)
payRunAmount  L40684-40687  function  tests: pay-run
payRunReason  L40688-40702  function  tests: pay-run
payRunBuild  L40703-40720  function  calls: payRunReason, payRunAmount  tests: pay-run
payRunGet  L40723-40734  function async  calls: qbPayables, logAndCollectError, json, payRunBuild  tests: pay-run
qbSyncRowKey  L40750-40750  function  tests: qb-sync-sliced
qbSyncWriteInvoiceReview  L40751-40786  function async  tabs: Invoice_Review  calls: invalidateTabCache, sheetsRequest, idColIndex, col  tests: qb-sync-sliced
qbSyncPayments  L40787-40928  function async  tabs: Invoice_Review, Scope_Signatures, Work_Orders  calls: qbPayables, ensureColumns, logAndCollectError, qbSyncWriteInvoiceReview, fetchTab, qbSyncRowKey, fetchConfig, scopeDepositPaidTransition, findWO, vendorWasHelperOn, updateWOFields, logWOAudit (+3)  tests: approval-stage, deposit-paid-who-to-pay, qb-sync-sliced, scheduler (+1)
qbTradeMap  L40930-40949  function async  calls: qbApi, json
qbListAccounts  L40952-40959  function async  calls: qbApi, json
qbEscape  L40972-40972  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, who-to-pay-clearing, who-to-pay-duplicate-guard
qbOwnerDisplayName  L40977-40980  function  tests: bill-to-note, qb-owner-customer-email
qbVendorDisplayName  L40981-40984  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, who-to-pay-clearing, who-to-pay-duplicate-guard
qbNormName  L40988-40994  function  tests: qb-match, qbo-vendor-sync
qbListEntities  L41005-41041  function async  calls: qbApi
qbMatchEntity  L41047-41092  function  calls: pick, qbNormName  tests: qb-match, qbo-vendor-sync
qbEntities  L41097-41204  function async  tabs: Owners, Properties, Units, Vendors  calls: qbAccessToken, qbListEntities, fetchTabs, qbOwnerDisplayName, qbMatchEntity, qbVendorDisplayName, qbPropertyDisplayName, qbMatchAddress, qbUnitDisplayName, json
qbMappingClash  L41219-41225  function async  calls: fetchTab  tests: qb-owner-customer-email
qbMapEntity  L41229-41261  function async  calls: json, qbMappingClash, qbOwnerDisplayName, qbVendorDisplayName, qbPropertyDisplayName, qbUnitLabel, ensureColumns, updateRow
ensureColumns  L41294-41319  function async  calls: ensureColumnsInner, sheetsQuotaBusyError, logTelemetry, softFail  tests: activity-log, admin-share-attachments-smoke, after-photo-skip, ai-bench (+101)
ensureColumnsInner  L41321-41370  function async  calls: sheetsRequest, col  tests: ensure-columns-report, ensure-columns, fewer-sheets-reads, push-approve-first (+9)
qbNormAddress  L41391-41399  function  tests: buildium-notice-intake, bulk-import-address, email-intake-buildium, property-duplicate-sweep (+2)
qbPropertyDisplayName  L41405-41407  function  tests: bill-to-note, qb-address
qbUnitLabel  L41408-41412  function  tests: bill-to-note, qb-address
qbUnitDisplayName  L41420-41425  function  calls: qbUnitLabel, qbPropertyDisplayName  tests: bill-to-note, qb-address
qbMatchAddress  L41430-41463  function  calls: qbNormAddress  tests: qb-address
qbResolveBillTo  L41467-41474  function  calls: qbUnitDisplayName, qbPropertyDisplayName, qbOwnerDisplayName  tests: bill-to-note, vendor-additional-work
qbBillToNote  L41481-41512  function  calls: qbPropertyDisplayName, qbUnitLabel  tests: bill-to-note, vendor-additional-work
qbSetVendorInHouse  L41517-41524  function async  tabs: Vendors  calls: json, ensureColumns, updateRow
vendorSetCanBillNoWO  L41528-41535  function async  tabs: Vendors  calls: json, ensureColumns, updateRow
vendorSetInstantPay  L41539-41551  function async  tabs: Vendors  calls: json, ensureColumns, updateRowVerified, logTelemetry
vendorSetCanCreateOwnWO  L41554-41561  function async  tabs: Vendors  calls: json, ensureColumns, updateRow
vendorSetBillingPropertyAccess  L41565-41572  function async  tabs: Vendors  calls: json, ensureColumns, updateRow
qbUnitAudit  L41586-41643  function async  tabs: Owners, Properties, Units  calls: qbAccessToken, qbListEntities, fetchTabs, qbUnitDisplayName, qbOwnerDisplayName, qbPropertyDisplayName, qbUnitLabel, json  tests: unit-nesting
qbReparentUnit  L41645-41702  function async  tabs: Properties, Units  calls: json, fetchTabs, qbPropertyDisplayName, qbAccessToken, qbApi, qbFault, qbUnitDisplayName  tests: unit-nesting
qbResolveEmailBackfill  L41712-41770  function  tests: qb-email-backfill
qbBackfillEmails  L41779-41902  function async  calls: qbAccessToken, qbListEntities, qbResolveEmailBackfill, json, qbApi, qbFault
qbNearestCustomerEmail  L41908-41919  function  tests: qb-email-backfill
qbBackfillInvoiceEmails  L41927-41992  function async  calls: qbAccessToken, qbListEntities, qbApi, qbNearestCustomerEmail, json, qbFault
qbFetchByIds  L41996-42009  function async  calls: qbEscape, qbApi
qbReconcileStatus  L42017-42024  function  tests: vendor-reconcile
qbVendorReconcile  L42032-42207  function async  tabs: Invoice_Review, Properties, Units, Vendor_Bills, Vendors, Work_Orders  calls: fetchTabs, fetchTab, vendorBillBillable, qbVendorDisplayName, json, qbAccessToken, qbFetchByIds, qbReconcileStatus, qbVendorTransactions  tests: reconcile-inhouse
qbVendorTransactions  L42213-42231  function async  calls: qbEscape, qbApi
qbMatchBillsToHub  L42238-42297  function  calls: digits  tests: vendor-reconcile
qbLinkVendorBills  L42304-42394  function async  tabs: Payment_Milestones, Properties, Scopes, Vendor_Bills, Vendors, Work_Orders  calls: json, fetchTabs, vendorBillBillable, qbAccessToken, qbVendorTransactions, fetchTab, isMissingTabError, qbMatchBillsToHub, qbVendorDisplayName, ensureColumns, updateRowVerified
qbCreateSubCustomer  L42396-42470  function async  tabs: Owners, Properties, Units  calls: json, qbAccessToken, fetchTabs, qbOwnerDisplayName, qbPropertyDisplayName, qbUnitDisplayName, qbApi, qbDupId, qbListEntities, ensureColumns, updateRow, qbFault
resolveTrade  L42513-42523  function  tests: access-code-visibility, repeat-units, trade-map, vendor-additional-work
applyStagingQbTradeMap  L42550-42574  function async  calls: isStaging, qbAccessToken, qbApi
qbDupId  L42577-42580  function  tests: insp-billing, qb-owner-customer-email
qbFault  L42583-42587  function  tests: insp-billing, qb-owner-customer-email, vendor-backcharge, wo-deposit
qbSetupTrades  L42591-42628  function async  calls: qbAccessToken, qbApi, qbDupId, json
qbLookupExisting  L42637-42658  function async  calls: qbListEntities, qbMatchEntity, qbEscape, qbApi, softFail  tests: insp-billing, money-proposals-qb-link-failure-reports, qb-owner-customer-email
qbFindOrCreateCustomer  L42661-42703  function async  tabs: Owners  calls: qbLookupExisting, qbMappingClash, qbOwnerDisplayName, updateRow, softFail, qbApi, qbDupId, qbFault  tests: insp-billing, money-proposals-qb-link-failure-reports, qb-owner-customer-email
addOwnerWithQBSync  L42723-42738  function async  tabs: Owners  calls: addRow, qbOwnerDisplayName, qbAccessToken, qbFindOrCreateCustomer  tests: owner-onboarding
qbFindOrCreateVendor  L42741-42775  function async  tabs: Vendors  calls: qbLookupExisting, qbMappingClash, qbVendorDisplayName, updateRow, softFail, qbSyncVendorOnboardingFields, vendorQBOnboardingFields, qbApi, qbDupId, qbFault  tests: money-proposals-qb-link-failure-reports, vendor-onboarding, wo-deposit
qbIsDocNumberFault  L42781-42787  function  tests: bill-number
vendorTermDays  L42804-42811  function  tests: bill-number
vendorTermLabel  L42813-42816  function  calls: vendorTermDays  tests: bill-number, deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, who-to-pay-clearing (+1)
qbTermForDays  L42823-42839  function async  calls: qbApi  tests: bill-number
qbDueOnReceiptTerm  L42841-42858  function async  calls: qbApi
qbRecordPaidBill  L42879-42952  function async  calls: json, qbAccessToken, qbEscape, qbApi, qbFault
payAuthOk  L42966-42970  function  tests: pay-bills-auth
payRecentBadCount  L42973-42982  function  tests: pay-bills-auth
payAlreadyPaid  L42988-42995  function  tests: pay-bills-auth
payAuthLog  L43002-43009  function async  tabs: Pay_Auth_Log  calls: ensureTab, ensureColumns, addRow, softFail  tests: auth-session-pin-failure-reports
qbPayBills  L43014-43145  function async  tabs: Pay_Auth_Log, Vendors  calls: json, qbAccessToken, qbApi, ensureTab, fetchTab, payAlreadyPaid, payRecentBadCount, payAuthLog, payAuthOk, qbFault, vendorPaidText, logTelemetry  tests: pay-run, queue-v3
vendorPaidJobs  L43151-43171  function async  tabs: Invoice_Review, Payment_Milestones, Properties, Scopes, Units, Vendor_Bills, Work_Orders  calls: fetchTabSoft, fetchTab, findWO, propUnitText  tests: money-bills-failure-reports
vendorPaidMessage  L43172-43182  function async  calls: vendorPaidJobs, getMessageTemplate, softFail, renderTemplate, vendorFirstName, fmtMoney
vendorPaidText  L43183-43187  function async  calls: vendorPaidMessage, smsGatedSend  tests: proposal-netting-instant-fee
qbNotifyVendorPaid  L43190-43209  function async  tabs: Vendors  calls: money2, json, fetchTab, vendorPaidMessage, smsGatedSend, logTelemetry  tests: proposal-netting-instant-fee
qbClearIrBill  L43216-43230  function async  tabs: Invoice_Review  calls: json, fetchTab, updateRow
qbSetIrBill  L43241-43284  function async  tabs: Invoice_Review, Vendors  calls: json, fetchTabs, qbAccessToken, qbApi, qbFault, updateRow
qbPickWorkLine  L43289-43300  function  calls: money2  tests: instant-fee-pad-credit-sweep
qbRepriceInvoice  L43308-43356  function async  tabs: Invoice_Review  calls: json, fetchTab, qbAccessToken, qbApi, qbFault, qbPickWorkLine, updateRow  tests: instant-fee-pad-credit-sweep
qbRelabelInvoice  L43362-43389  function async  tabs: Invoice_Review  calls: json, fetchTab, qbAccessToken, qbApi, qbFault, qbPickWorkLine  tests: instant-fee-pad-credit-sweep
qbSetBillDocNumber  L43394-43410  function async  calls: json, qbAccessToken, qbApi, qbFault
qbAttachToBill  L43415-43439  function async  calls: json, getAccessToken, qbAccessToken, qbBase
qbFindBills  L43446-43460  function async  calls: json, qbAccessToken, qbEscape, qbApi
qbDuplicateBillsNear  L43469-43479  function async  calls: qbApi
qbDuplicateExpensesNear  L43483-43493  function async  calls: qbApi
qbAllInvoicesRaw  L43499-43504  function async  calls: qbApi
qbInvoiceLineDuplicates  L43513-43529  function async  calls: qbApi, softFail  tests: money-proposals-qb-link-failure-reports, receipt-duplicate-checker
receiptCheckDuplicatesOne  L43536-43586  function async  tabs: Receipt_Recon_Queue, Receipts, Work_Orders  calls: softFail, fetchTabs, receiptDuplicatesAtProperty, fetchTab, receiptDupSignals, qbAccessToken, qbDuplicateBillsNear, qbDuplicateExpensesNear, qbAllInvoicesRaw, qbInvoiceCandidatesByDate, qbInvoiceLineDuplicates  tests: money-proposals-qb-link-failure-reports, receipt-accuracy-wiring, receipt-duplicate-audit, receipt-duplicate-checker
receiptReconCheckDuplicates  L43591-43603  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, receiptCheckDuplicatesOne, ensureColumns, updateRow
receiptReconCheckDuplicatesBulk  L43611-43633  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, ensureColumns, qbAccessToken, qbAllInvoicesRaw, softFail, receiptCheckDuplicatesOne, updateRow
ensureReceiptDuplicateAuditTabs  L43683-43694  function async  tabs: QB_Invoice_Line_Cache, Receipt_Duplicate_Audit  calls: sheetsRequest, ensureColumns
qbInvoiceLineCacheRows  L43699-43721  function  tests: receipt-duplicate-audit
resolveWOCustomerId  L43727-43739  function  tests: receipt-duplicate-audit
receiptDuplicateAuditMatches  L43747-43761  function  tests: receipt-duplicate-audit
receiptDuplicateAuditDecision  L43767-43774  function  tests: receipt-duplicate-audit
receiptDuplicateAuditBuildIndex  L43786-43829  function async  calls: ensureReceiptDuplicateAuditTabs, qbAccessToken, qbAllInvoicesRaw, sheetsRequest, softFail, qbApi, qbInvoiceLineCacheRows, json  tests: money-proposals-qb-link-failure-reports
receiptDuplicateAuditScan  L43840-43884  function async  tabs: Owners, Properties, QB_Invoice_Line_Cache, Receipt_Duplicate_Audit, Receipts, Units, Work_Orders  calls: ensureReceiptDuplicateAuditTabs, fetchTabs, resolveWOCustomerId, receiptDuplicateAuditMatches, receiptDuplicateAuditDecision, updateRow, addRow, json
receiptImageAttachedInfo  L43892-43896  function  tests: receipt-attach-only
receiptDuplicateAuditFlags  L43898-43921  function async  tabs: Receipt_Duplicate_Audit, Receipts  calls: ensureReceiptDuplicateAuditTabs, fetchTab, fetchTabSoft, json, receiptImageAttachedInfo, parseJsonCell  tests: money-proposals-qb-link-failure-reports
receiptDuplicateAuditMark  L43927-43936  function async  tabs: Receipt_Duplicate_Audit  calls: json, ensureReceiptDuplicateAuditTabs, updateRow
qbTxnSafeToDelete  L43943-43949  function  tests: scope-unbook
qbDeleteBillSafe  L43955-43966  function async  calls: qbApi, qbFault, qbTxnSafeToDelete  tests: scope-unbook, wo-deposit
qbDeleteInvoiceSafe  L43970-43981  function async  calls: qbApi, qbFault, qbTxnSafeToDelete  tests: scope-unbook
qbDeleteBill  L43986-43995  function async  calls: json, qbAccessToken, qbDeleteBillSafe  tests: scope-unbook
qbBillDocNumber  L43997-44013  function  tests: bill-number
addonRollsIntoParent  L44036-44044  function  tests: vendor-additional-work
addonStandaloneBlock  L44049-44062  function  calls: addonRollsIntoParent  tests: vendor-additional-work
qbGroupOpenRows  L44063-44080  function  calls: addonRollsIntoParent  tests: combined-invoice, vendor-additional-work
isTrueish  L44095-44095  function  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+4)
laborEntryText  L44097-44105  function  calls: englishOnly  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+3)
timeEntriesWithUsableNotes  L44110-44115  function  calls: isTrueish  tests: invoice-wo1169-detail
clPastTense  L44125-44144  function  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+3)
looksLikeAccessDetail  L44147-44154  function  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+7)
