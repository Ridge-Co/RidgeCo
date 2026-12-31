# worker-12 - worker.js lines 42715-47733
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

dedupeTestFixtures  L42715-42731  function async  calls: fetchTab, updateRow, ensureMarker
seedTestFixtures  L42733-42793  function async  tabs: Owners, Properties, Tenants, Units, Vendors  calls: isStaging, json, dedupeTestFixtures, fetchTab, updateRow, ensureMarker, addRow
propertyUpdate  L42802-42811  function async  tabs: Properties  calls: ensureColumns, updateRow  tests: tenant-wo-settings-ui
updateRow  L42813-42830  function async  calls: json, normalizePhone, sheetsRequest, isMissingTabError, missingTabResponse, idColIndex, col  tests: admin-items-summarize-test, admin-share-attachments-smoke, appointment-shift, approval-stage (+67)
augmentContact  L42841-42896  function async  calls: json, ensureColumns, sheetsRequest, isMissingTabError, missingTabResponse, idColIndex, col, logAugment
ensureAugmentLog  L42899-42915  function async  calls: sheetsRequest, isMissingTabError
logAugment  L42917-42932  function async  calls: ensureAugmentLog, sheetsRequest, nextSafeId
updateWOFields  L42934-42940  function async  tabs: Work_Orders  calls: sheetsRequest, idColIndex, col  tests: approval-stage, buildium-notice-intake, checklist-merge, estimate-translation (+20)
qbBase  L42949-42949  function  calls: isStaging  tests: ar-paylink-failures, insp-billing, qb-token-resilience, scope-auto-bill
qbForgetAccessToken  L42967-42967  function  tests: qb-token-resilience
qbConfigRefreshToken  L42968-42973  function async  tabs: Config  calls: invalidateTabCache, sheetsRequest
qbTokenPost  L42974-42989  function async
qbPersistRefreshToken  L42990-43006  function async  calls: setConfigKey, qbConfigRefreshToken, logTelemetry, reportFailure
qbRefreshAccessToken  L43007-43042  function async  calls: qbConfigRefreshToken, qbTokenPost, qbPersistRefreshToken
qbAccessToken  L43043-43060  function async  calls: qbBase, qbRefreshAccessToken  tests: ar-paylink-failures, deposit-paid-who-to-pay, insp-billing, payables-old-unpaid-and-vendor-desc (+9)
qbApi  L43062-43086  function async  calls: isStaging, qbAccessToken, qbBase, qbForgetAccessToken  tests: ar-paylink-failures, deposit-paid-who-to-pay, insp-billing, instant-fee-pad-credit-sweep (+16)
qbTest  L43088-43094  function async  calls: qbApi, json
gmailTest  L43103-43116  function async  calls: json, gmailSendEmail
qbApprovedReceipts  L43132-43139  function async  tabs: Receipts  calls: fetchTab, softFail  tests: read-fallbacks-failure-reports
qbOriginalItemRef  L43143-43147  function
qbRepairable  L43150-43208  function async  tabs: Invoice_Review, Time_Entries, Vendor_Bills, Work_Orders  calls: qbAccessToken, fetchTabs, qbApi, findWO, resolveTrade, qbOriginalItemRef, invoiceInputsEnglish, buildInvoiceLines, qbApprovedReceipts, json
qbRepairInvoice  L43211-43354  function async  tabs: Invoice_Review, Time_Entries, Vendor_Bills, Work_Orders  calls: json, fetchTabs, qbAccessToken, qbApi, qbFault, findWO, resolveTrade, qbOriginalItemRef, invoiceInputsEnglish, buildInvoiceLines, qbApprovedReceipts, money2 (+6)  tests: money-receipts-qb-failure-reports, vendor-invoice-english
scopeRepairNewDescription  L43363-43371  function  tests: invoice-work-done
scopeRepairPlanLines  L43374-43396  function  calls: scopeRepairMatchMilestone, scopeRepairNewDescription  tests: invoice-work-done
scopeRepairMatchMilestone  L43397-43402  function  tests: invoice-work-done
qbScopeRepairPlans  L43404-43449  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes  calls: scopeSigTab, paymentMilestonesTab, fetchTab, live, qbAccessToken, qbApi, qbFault, scopeSigResolveParties, scopeWorkDoneForInvoice, scopeSafeTitle, scopeInvoiceHead, scopeRepairPlanLines
scopeRepairPublic  L43451-43451  arrow
qbRepairableScope  L43454-43460  function async  calls: qbScopeRepairPlans, json
qbRepairScopeInvoice  L43463-43501  function async  calls: json, qbScopeRepairPlans, scopeRepairPublic, qbAccessToken, qbApi, qbFault  tests: invoice-work-done
qbFindLikelyUnlinkedPayment  L43529-43543  function async  calls: qbEscape, qbApi  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, vendor-work-needs-bill, who-to-pay-clearing (+1)
paymentClearDaysMap  L43551-43564  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, vendor-work-needs-bill, who-to-pay-clearing (+1)
classifyPaymentMethod  L43569-43587  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, vendor-work-needs-bill, who-to-pay-clearing (+1)
addBusinessDays  L43590-43599  function  calls: nextBusinessDay  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, vendor-work-needs-bill, who-to-pay-clearing (+1)
summarizeInvoicePayments  L43604-43622  function  calls: classifyPaymentMethod, addBusinessDays  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, vendor-work-needs-bill, who-to-pay-clearing (+1)
qbLoadInvoicePayments  L43628-43685  function async  calls: qbEscape, qbApi, logAndCollectError  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, vendor-work-needs-bill, who-to-pay-clearing (+1)
vendorBillPaymentIds  L43689-43692  function  tests: payables-old-unpaid-and-vendor-desc, vendor-paid-tab, vendor-work-needs-bill, who-to-pay-clearing (+1)
vendorBillPaidDate  L43693-43701  function  calls: vendorBillPaymentIds  tests: payables-old-unpaid-and-vendor-desc, vendor-paid-tab, vendor-work-needs-bill, who-to-pay-clearing (+1)
qbPayables  L43703-44082  function async  tabs: Invoice_Review, Payment_Milestones, Scope_Signatures, Scopes, Vendors  calls: qbAccessToken, fetchTabs, fetchConfig, parseHolidayMap, etDateString, logAndCollectError, paymentClearDaysMap, summarizeInvoicePayments, qbApi, qbFault, qbLoadInvoicePayments, vendorBillPaymentIds (+18)  tests: config-cache, deposit-paid-who-to-pay, instant-fee-pad-credit-sweep, pay-run (+6)
payRunAmount  L44090-44093  function  tests: pay-run
payRunReason  L44094-44108  function  tests: pay-run
payRunBuild  L44109-44126  function  calls: payRunReason, payRunAmount  tests: pay-run
payRunGet  L44129-44140  function async  calls: qbPayables, logAndCollectError, json, payRunBuild  tests: pay-run
qbSyncRowKey  L44156-44156  function  tests: qb-sync-sliced
qbSyncWriteInvoiceReview  L44157-44192  function async  tabs: Invoice_Review  calls: invalidateTabCache, sheetsRequest, idColIndex, col  tests: qb-sync-sliced
qbSyncPayments  L44193-44356  function async  tabs: Invoice_Review, Scope_Signatures, Work_Orders  calls: qbPayables, ensureColumns, logAndCollectError, qbSyncWriteInvoiceReview, fetchTab, qbSyncRowKey, fetchConfig, scopeDepositPaidTransition, findWO, vendorWasHelperOn, updateWOFields, logWOAudit (+4)  tests: approval-stage, deposit-paid-who-to-pay, qb-sync-sliced, scheduler (+1)
qbTradeMap  L44358-44377  function async  calls: qbApi, json
qbListAccounts  L44380-44387  function async  calls: qbApi, json
qbEscape  L44400-44400  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, who-to-pay-clearing, who-to-pay-duplicate-guard
qbOwnerDisplayName  L44405-44408  function  tests: bill-to-note, job-label, qb-owner-customer-email
qbVendorDisplayName  L44409-44412  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, vendor-work-needs-bill, who-to-pay-clearing (+1)
qbNormName  L44416-44422  function  tests: qb-match, qbo-vendor-sync
qbListEntities  L44433-44469  function async  calls: qbApi  tests: ar-paylink-failures
qbMatchEntity  L44475-44520  function  calls: pick, qbNormName  tests: qb-match, qbo-vendor-sync
qbEntities  L44525-44632  function async  tabs: Owners, Properties, Units, Vendors  calls: qbAccessToken, qbListEntities, fetchTabs, qbOwnerDisplayName, qbMatchEntity, qbVendorDisplayName, qbPropertyDisplayName, qbMatchAddress, qbUnitDisplayName, json
qbMappingClash  L44647-44653  function async  calls: fetchTab  tests: qb-owner-customer-email
qbMapEntity  L44657-44689  function async  calls: json, qbMappingClash, qbOwnerDisplayName, qbVendorDisplayName, qbPropertyDisplayName, qbUnitLabel, ensureColumns, updateRow
ensureColumns  L44722-44747  function async  calls: ensureColumnsInner, sheetsQuotaBusyError, logTelemetry, softFail  tests: activity-log, admin-share-attachments-smoke, after-photo-skip, ai-bench (+117)
ensureColumnsInner  L44749-44798  function async  calls: sheetsRequest, col  tests: ensure-columns-report, ensure-columns, fewer-sheets-reads, push-approve-first (+9)
qbNormAddress  L44819-44827  function  tests: buildium-notice-intake, bulk-import-address, email-intake-buildium, property-duplicate-sweep (+2)
qbPropertyDisplayName  L44833-44835  function  tests: bill-to-note, job-label, qb-address, vendor-additional-work
qbUnitLabel  L44836-44840  function  tests: bill-to-note, qb-address
qbUnitDisplayName  L44848-44853  function  calls: qbUnitLabel, qbPropertyDisplayName  tests: bill-to-note, qb-address
qbMatchAddress  L44858-44891  function  calls: qbNormAddress  tests: qb-address
qbResolveBillTo  L44895-44902  function  calls: qbUnitDisplayName, qbPropertyDisplayName, qbOwnerDisplayName  tests: bill-to-note, vendor-additional-work
qbBillToNote  L44909-44940  function  calls: qbPropertyDisplayName, qbUnitLabel  tests: bill-to-note, scope-auto-bill, vendor-additional-work
qbSetVendorInHouse  L44945-44952  function async  tabs: Vendors  calls: json, ensureColumns, updateRow
vendorSetCanBillNoWO  L44956-44963  function async  tabs: Vendors  calls: json, ensureColumns, updateRow
vendorSetInstantPay  L44967-44979  function async  tabs: Vendors  calls: json, ensureColumns, updateRowVerified, logTelemetry
vendorSetCanCreateOwnWO  L44982-44989  function async  tabs: Vendors  calls: json, ensureColumns, updateRow
vendorSetBillingPropertyAccess  L44993-45000  function async  tabs: Vendors  calls: json, ensureColumns, updateRow
qbUnitAudit  L45014-45071  function async  tabs: Owners, Properties, Units  calls: qbAccessToken, qbListEntities, fetchTabs, qbUnitDisplayName, qbOwnerDisplayName, qbPropertyDisplayName, qbUnitLabel, json  tests: unit-nesting
qbReparentUnit  L45073-45130  function async  tabs: Properties, Units  calls: json, fetchTabs, qbPropertyDisplayName, qbAccessToken, qbApi, qbFault, qbUnitDisplayName  tests: unit-nesting
qbResolveEmailBackfill  L45140-45198  function  calls: norm  tests: qb-email-backfill
qbBackfillEmails  L45207-45330  function async  calls: qbAccessToken, qbListEntities, qbResolveEmailBackfill, json, qbApi, qbFault
qbNearestCustomerEmail  L45336-45347  function  calls: norm  tests: qb-email-backfill
qbBackfillInvoiceEmails  L45355-45420  function async  calls: qbAccessToken, qbListEntities, qbApi, qbNearestCustomerEmail, json, qbFault
qbFetchByIds  L45424-45437  function async  calls: qbEscape, qbApi
qbReconcileStatus  L45445-45452  function  tests: vendor-reconcile
qbVendorReconcile  L45460-45635  function async  tabs: Invoice_Review, Properties, Units, Vendor_Bills, Vendors, Work_Orders  calls: fetchTabs, fetchTab, vendorBillBillable, qbVendorDisplayName, json, qbAccessToken, qbFetchByIds, qbReconcileStatus, qbVendorTransactions  tests: reconcile-inhouse
qbVendorTransactions  L45641-45659  function async  calls: qbEscape, qbApi
qbMatchBillsToHub  L45666-45725  function  calls: digits  tests: vendor-reconcile
qbLinkVendorBills  L45732-45822  function async  tabs: Payment_Milestones, Properties, Scopes, Vendor_Bills, Vendors, Work_Orders  calls: json, fetchTabs, vendorBillBillable, qbAccessToken, qbVendorTransactions, fetchTab, isMissingTabError, qbMatchBillsToHub, qbVendorDisplayName, ensureColumns, updateRowVerified
qbCreateSubCustomer  L45824-45898  function async  tabs: Owners, Properties, Units  calls: json, qbAccessToken, fetchTabs, qbOwnerDisplayName, qbPropertyDisplayName, qbUnitDisplayName, qbApi, qbDupId, qbListEntities, ensureColumns, updateRow, qbFault
resolveTrade  L45941-45951  function  tests: access-code-visibility, repeat-units, tab-read-survives-save, trade-map (+1)
applyStagingQbTradeMap  L45978-46002  function async  calls: isStaging, qbAccessToken, qbApi
qbDupId  L46005-46008  function  tests: insp-billing, qb-owner-customer-email
qbFault  L46011-46015  function  tests: insp-billing, qb-owner-customer-email, scope-auto-bill, vendor-backcharge (+1)
qbSetupTrades  L46019-46056  function async  calls: qbAccessToken, qbApi, qbDupId, json
qbLookupExisting  L46065-46086  function async  calls: qbListEntities, qbMatchEntity, qbEscape, qbApi, softFail  tests: insp-billing, money-proposals-qb-link-failure-reports, qb-owner-customer-email
qbFindOrCreateCustomer  L46089-46131  function async  tabs: Owners  calls: qbLookupExisting, qbMappingClash, qbOwnerDisplayName, updateRow, softFail, qbApi, qbDupId, qbFault  tests: insp-billing, money-proposals-qb-link-failure-reports, qb-owner-customer-email, scope-auto-bill
addOwnerWithQBSync  L46151-46166  function async  tabs: Owners  calls: addRow, qbOwnerDisplayName, qbAccessToken, qbFindOrCreateCustomer  tests: contact-role-collision, owner-onboarding
qbFindOrCreateVendor  L46169-46203  function async  tabs: Vendors  calls: qbLookupExisting, qbMappingClash, qbVendorDisplayName, updateRow, softFail, qbSyncVendorOnboardingFields, vendorQBOnboardingFields, qbApi, qbDupId, qbFault  tests: money-proposals-qb-link-failure-reports, scope-auto-bill, vendor-onboarding, wo-deposit
qbIsDocNumberFault  L46209-46215  function  tests: bill-number
vendorTermDays  L46232-46239  function  tests: bill-number
vendorTermLabel  L46241-46244  function  calls: vendorTermDays  tests: bill-number, deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, vendor-work-needs-bill (+2)
qbTermForDays  L46251-46267  function async  calls: qbApi  tests: bill-number
qbDueOnReceiptTerm  L46269-46286  function async  calls: qbApi
qbRecordPaidBill  L46307-46380  function async  calls: json, qbAccessToken, qbEscape, qbApi, qbFault
payAuthOk  L46394-46398  function  tests: pay-bills-auth
payRecentBadCount  L46401-46410  function  tests: pay-bills-auth
payAlreadyPaid  L46416-46423  function  tests: pay-bills-auth
payAuthLog  L46430-46437  function async  tabs: Pay_Auth_Log  calls: ensureTab, ensureColumns, addRow, softFail  tests: auth-session-pin-failure-reports
qbPayBills  L46442-46573  function async  tabs: Pay_Auth_Log, Vendors  calls: json, qbAccessToken, qbApi, ensureTab, fetchTab, payAlreadyPaid, payRecentBadCount, payAuthLog, payAuthOk, qbFault, vendorPaidText, logTelemetry  tests: pay-run, queue-v3
vendorPaidJobs  L46579-46599  function async  tabs: Invoice_Review, Payment_Milestones, Properties, Scopes, Units, Vendor_Bills, Work_Orders  calls: fetchTabSoft, fetchTab, findWO, propUnitText  tests: money-bills-failure-reports
vendorPaidMessage  L46600-46610  function async  calls: vendorPaidJobs, getMessageTemplate, softFail, renderTemplate, vendorFirstName, fmtMoney
vendorPaidText  L46611-46615  function async  calls: vendorPaidMessage, smsGatedSend  tests: proposal-netting-instant-fee
qbNotifyVendorPaid  L46618-46637  function async  tabs: Vendors  calls: money2, json, fetchTab, vendorPaidMessage, smsGatedSend, logTelemetry  tests: proposal-netting-instant-fee
qbClearIrBill  L46644-46658  function async  tabs: Invoice_Review  calls: json, fetchTab, updateRow
qbSetIrBill  L46669-46712  function async  tabs: Invoice_Review, Vendors  calls: json, fetchTabs, qbAccessToken, qbApi, qbFault, updateRow
qbPickWorkLine  L46717-46728  function  calls: money2  tests: instant-fee-pad-credit-sweep
qbRepriceInvoice  L46736-46784  function async  tabs: Invoice_Review  calls: json, fetchTab, qbAccessToken, qbApi, qbFault, qbPickWorkLine, updateRow  tests: instant-fee-pad-credit-sweep
qbRelabelInvoice  L46790-46817  function async  tabs: Invoice_Review  calls: json, fetchTab, qbAccessToken, qbApi, qbFault, qbPickWorkLine  tests: instant-fee-pad-credit-sweep
qbSetBillDocNumber  L46822-46838  function async  calls: json, qbAccessToken, qbApi, qbFault
qbAttachToBill  L46843-46867  function async  calls: json, getAccessToken, qbAccessToken, qbBase
qbFindBills  L46874-46888  function async  calls: json, qbAccessToken, qbEscape, qbApi
qbDuplicateBillsNear  L46897-46907  function async  calls: qbApi
qbDuplicateExpensesNear  L46911-46921  function async  calls: qbApi
qbAllInvoicesRaw  L46927-46932  function async  calls: qbApi
qbInvoiceLineDuplicates  L46941-46957  function async  calls: qbApi, softFail  tests: money-proposals-qb-link-failure-reports, receipt-duplicate-checker
receiptCheckDuplicatesOne  L46964-47014  function async  tabs: Receipt_Recon_Queue, Receipts, Work_Orders  calls: softFail, fetchTabs, receiptDuplicatesAtProperty, fetchTab, receiptDupSignals, qbAccessToken, qbDuplicateBillsNear, qbDuplicateExpensesNear, qbAllInvoicesRaw, qbInvoiceCandidatesByDate, qbInvoiceLineDuplicates  tests: money-proposals-qb-link-failure-reports, receipt-accuracy-wiring, receipt-duplicate-audit, receipt-duplicate-checker
receiptReconCheckDuplicates  L47019-47031  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, receiptCheckDuplicatesOne, ensureColumns, updateRow
receiptReconCheckDuplicatesBulk  L47039-47061  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, ensureColumns, qbAccessToken, qbAllInvoicesRaw, softFail, receiptCheckDuplicatesOne, updateRow
ensureReceiptDuplicateAuditTabs  L47111-47125  function async  tabs: QB_Invoice_Line_Cache, Receipt_Duplicate_Audit  calls: sheetsRequest, ensureColumns  tests: config-cache
qbInvoiceLineCacheRows  L47130-47152  function  tests: receipt-duplicate-audit
resolveWOCustomerId  L47158-47170  function  tests: receipt-duplicate-audit
receiptDuplicateAuditMatches  L47178-47192  function  tests: receipt-duplicate-audit
receiptDuplicateAuditDecision  L47198-47205  function  tests: receipt-duplicate-audit
receiptDuplicateAuditBuildIndex  L47217-47260  function async  calls: ensureReceiptDuplicateAuditTabs, qbAccessToken, qbAllInvoicesRaw, sheetsRequest, softFail, qbApi, qbInvoiceLineCacheRows, json  tests: money-proposals-qb-link-failure-reports
receiptDuplicateAuditScan  L47271-47315  function async  tabs: Owners, Properties, QB_Invoice_Line_Cache, Receipt_Duplicate_Audit, Receipts, Units, Work_Orders  calls: ensureReceiptDuplicateAuditTabs, fetchTabs, resolveWOCustomerId, receiptDuplicateAuditMatches, receiptDuplicateAuditDecision, updateRow, addRow, json
receiptImageAttachedInfo  L47323-47327  function  tests: receipt-attach-only
receiptDuplicateAuditFlags  L47329-47352  function async  tabs: Receipt_Duplicate_Audit, Receipts  calls: ensureReceiptDuplicateAuditTabs, fetchTab, fetchTabSoft, json, receiptImageAttachedInfo, parseJsonCell  tests: money-proposals-qb-link-failure-reports
receiptDuplicateAuditMark  L47358-47367  function async  tabs: Receipt_Duplicate_Audit  calls: json, ensureReceiptDuplicateAuditTabs, updateRow
qbTxnSafeToDelete  L47374-47380  function  tests: scope-unbook
qbDeleteBillSafe  L47386-47397  function async  calls: qbApi, qbFault, qbTxnSafeToDelete  tests: scope-unbook, wo-deposit
qbDeleteInvoiceSafe  L47401-47412  function async  calls: qbApi, qbFault, qbTxnSafeToDelete  tests: scope-unbook
qbDeleteBill  L47417-47426  function async  calls: json, qbAccessToken, qbDeleteBillSafe  tests: scope-unbook
qbBillDocNumber  L47428-47444  function  tests: bill-number
addonRollsIntoParent  L47467-47475  function  tests: vendor-additional-work
addonStandaloneBlock  L47480-47493  function  calls: addonRollsIntoParent  tests: vendor-additional-work
qbGroupOpenRows  L47494-47511  function  calls: addonRollsIntoParent  tests: combined-invoice, vendor-additional-work
isTrueish  L47526-47526  function  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+6)
laborEntryText  L47528-47536  function  calls: englishOnly  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+4)
timeEntriesWithUsableNotes  L47541-47546  function  calls: isTrueish  tests: invoice-wo1169-detail
clPastTense  L47556-47575  function  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+4)
looksLikeAccessDetail  L47578-47585  function  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+9)
sanitizeCustomerText  L47588-47590  function  calls: looksLikeAccessDetail  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+8)
parseChecklistItems  L47592-47604  function  calls: parseJsonCell  tests: checklist-merge, combined-invoice, estimate-translation, invoice-draft-summary (+8)
checklistItemPastTense  L47608-47621  function  calls: clPastTense  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+5)
workDoneFromChecklist  L47625-47634  function  calls: parseChecklistItems, looksLikeAccessDetail, checklistItemPastTense  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+5)
workDoneBlock  L47637-47640  function  calls: workDoneFromChecklist  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+5)
workDoneWarnings  L47643-47650  function  calls: workDoneFromChecklist  tests: invoice-work-done, workdone-config-failure-reports
scopeSafeTitle  L47654-47658  function  calls: looksLikeAccessDetail  tests: invoice-work-done
scopeTradeTidy  L47667-47675  function  tests: job-label
scopeJobLabelJoin  L47677-47683  function
scopeJobLabel  L47686-47700  function  calls: scopeTradeTidy, scopeJobLabelJoin  tests: job-label
scopeJobLabelProblem  L47703-47713  function  calls: looksLikeAccessDetail  tests: job-label
scopeJobLabelWithWo  L47715-47720  function  tests: job-label
scopeJobLabelPart  L47724-47731  function  calls: scopeJobLabelProblem, scopeJobLabel
scopeJobLabelFull  L47733-47733  function  calls: scopeJobLabelWithWo, scopeJobLabelPart  tests: job-label
