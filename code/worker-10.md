# worker-10 - worker.js lines 35388-40793
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

getAccessToken  L35388-35401  function async  calls: sa2ReadToken, b64url, importPrivateKey, signRS256  tests: admin-share-attachments-smoke, cron-read-throttle, drive-file-check, hub-improvements-sweep (+27)
sa2Parse  L35415-35439  function  tests: second-sheets-identity
sa2PickSecond  L35441-35444  function  tests: second-sheets-identity
sa2Report  L35445-35452  function async  calls: reportFailure
getAccessToken2  L35453-35467  function async  calls: sa2Parse, b64url, importPrivateKey, signRS256
sa2ReadToken  L35470-35483  function async  calls: sa2Parse, sa2Report, sa2PickSecond, getAccessToken2
sa2ReadRefused  L35485-35489  function async  calls: sa2Report
sheetsIdentitiesReport  L35491-35516  function async  calls: probe, getAccessToken, sa2Parse, getAccessToken2, json  tests: second-sheets-identity
importPrivateKey  L35518-35522  function async  tests: read-layer, second-sheets-identity, str-cal-impersonate
signRS256  L35524-35527  function async  tests: read-layer, second-sheets-identity, str-cal-impersonate
__dropInflightFor  L35563-35566  function  tests: sheets-read-coalescing
__meterFault  L35597-35600  function
__meterBucket  L35601-35611  function
__meterEntry  L35613-35617  function
__meterSrc  L35618-35618  function
__meterReqEnv  L35621-35628  function  calls: __meterFault  tests: read-meter
__meterIdentify  L35630-35636  function  calls: __meterBucket, __meterEntry, __meterFault  tests: read-meter
__meterCronEnv  L35638-35646  function  calls: __meterBucket, __meterEntry, __meterFault  tests: cron-read-throttle, read-meter, scheduler
__meterTab  L35647-35658  function  calls: __tabCacheKey  tests: read-meter
__meterGoogle  L35660-35671  function  calls: __meterBucket, __meterSrc, __meterEntry, __meterTab, __meterMaybeAlarm, __meterFault  tests: read-meter
__meterSaved  L35672-35674  function  calls: __meterBucket, __meterFault  tests: fetchtabs-cross-request, read-meter
__meterWindow  L35675-35680  function
__meterTop  L35681-35686  function  calls: __meterEntry
__meterMaybeAlarm  L35687-35706  function  calls: __meterWindow, __meterTop
__meterFlushAlarm  L35709-35730  function async  calls: __meterRemote, __meterMergeRows, __meterWindow, __meterTop, reportFailure  tests: read-meter
__meterMergeRows  L35733-35742  function  calls: __meterEntry  tests: read-meter-rollup
__meterCompact  L35744-35754  function  tests: read-meter-rollup
__meterPayload  L35755-35759  function  calls: __meterWindow, __meterCompact
__meterRowsFromPayload  L35760-35771  function  tests: read-meter-rollup
__meterPersist  L35774-35791  function async  calls: __meterStub, __meterPayload, __meterReportStoreFault  tests: read-meter-rollup
__meterReportStoreFault  L35792-35801  function async  calls: reportFailure
__digestSrcLabel  L35803-35809  function  tests: quota-digest
__meterDaily  L35810-35836  function async  calls: __meterStub, __digestSrcLabel  tests: digest-soft-failure, quota-digest, repeat-units
__meterStub  L35838-35841  function  calls: __meterFault
__meterRemote  L35843-35874  function async  calls: __meterStub, __meterRowsFromPayload, __meterFault
__meterStoreInfo  L35875-35880  function
__meterSnapshotAll  L35882-35885  function async  calls: __meterSnapshot, __meterRemote  tests: read-meter-rollup
__meterSnapshot  L35887-35907  function  calls: __meterMergeRows, __meterWindow, __meterEntry, __meterStoreInfo, __meterTop  tests: read-meter
__staleTab  L35913-35917  function  tests: fetchtabs-cross-request
__cronLast429At  L35933-35933  function  tests: mq-save-and-cron-storm, scheduler
__cronEnv  L35934-35939  function  tests: cron-read-throttle, mq-save-and-cron-storm, read-meter, scheduler
__cronPace  L35940-35946  function async  tests: sheets-read-coalescing
__cacheFresh  L35947-35951  function  tests: fetchtabs-cross-request
__isCrossRequestPromiseError  L35954-35956  function  tests: fetchtabs-cross-request
__tabCacheKey  L35957-35963  function  tests: read-meter-rollup, read-meter
invalidateTabCache  L35964-35964  function  calls: __dropInflightFor  tests: append-id-race, appointment-shift, asset-registry, demo-slots (+20)
__invalidateFromWrite  L35965-35980  function  calls: __dropInflightFor  tests: sheets-read-coalescing
sheetsRequest  L35991-36076  function async  calls: __tabCacheKey, __cacheFresh, __meterSaved, __isCrossRequestPromiseError, __staleTab, __cronPace, getAccessToken, __meterGoogle, sa2ReadRefused, __invalidateFromWrite  tests: activity-log, ai-bench, append-id-race, buildium-notice-intake (+61)
getSheet  L36078-36081  function async  calls: sheetsRequest, json
fetchTab  L36083-36086  function async  calls: sheetsRequest  tests: admin-share-attachments-smoke, appointment-shift, approval-stage, asset-registry (+88)
fetchTabs  L36100-36154  function async  calls: __cacheFresh, __meterSaved, sheetsRequest, __isCrossRequestPromiseError, __staleTab  tests: ai-house-facts, attachments-scope, build-index, buildium-notice-intake (+43)
hubBootstrap  L36163-36167  function async  tabs: Invoices, Keys, Owners, Properties, Tenants, Units, Vendors, Work_Orders  calls: fetchTabs, json, demoHide  tests: vendor-additional-work
twilioMessageStatus  L36176-36198  function async  calls: json
twilioAccountStatus  L36206-36264  function async  calls: json, get
geminiContext  L36273-36283  function async  calls: fetchConfig
health  L36285-36352  function async  calls: fetchTab, fetchConfig, getPricingConfig, schedHealthSummary, aiCreditHealthSummary, json  tests: build-hindsight-units, digest-soft-failure, door-watchdog, failure-ledger (+8)
getConfig  L36354-36361  function async  tabs: Config  calls: sheetsRequest, json, redactConfigForToken  tests: client-quota-resilience, config-redaction, tenant-insurance
uiTestWindowOpen  L36371-36380  function async  calls: fetchConfig  tests: staging-ui-test-window
uiTestWindowHandler  L36381-36392  function async  calls: isStaging, json, setConfigKey  tests: staging-ui-test-window
configFromValues  L36394-36396  function  tests: failure-ledger, failures-open-cache, fewer-sheets-reads, overnight-heartbeat (+2)
fetchConfig  L36400-36409  function async  tabs: Config  calls: sheetsRequest, softFail  tests: activity-log, ai-house-facts, appointment-shift, client-quota-resilience (+50)
setConfigKey  L36411-36432  function async  calls: json, isConfigRedactionPlaceholder, sheetsRequest  tests: admin-items-summarize-test, config-redaction, deposit-paid-who-to-pay, estimate-sms (+14)
setAlertFlags  L36441-36469  function async  calls: json, sheetsRequest
nextSafeId  L36471-36475  function  tests: invoice-review-bulk, mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms (+9)
appendedRowNumber  L36485-36488  function  tests: append-id-race, failure-ledger, mq-save-and-cron-storm, property-toggles (+17)
mintNextNumericId  L36489-36493  function  tests: append-id-race, push-approve-first, scope-return-to-wo, str-cal-impersonate (+10)
guardAppendedIds  L36495-36516  function async  calls: appendedRowNumber, invalidateTabCache, sheetsRequest, col, logTelemetry  tests: append-id-race, intake-guided, mq-save-and-cron-storm, property-toggles (+17)
findWO  L36530-36533  function  tests: approval-stage, attachments-scope, drive-property-folder, estimate-skip-vendor-sms (+25)
idColIndex  L36535-36538  function  tests: demo-slots, dupe-guard, intake-guided, invoice-review-bulk (+18)
isMissingTabError  L36540-36542  function  tests: appointment-shift, asset-registry, demo-slots, digest-soft-failure (+23)
missingTabResponse  L36543-36545  function  calls: json  tests: push-approve-first, scope-return-to-wo, vendor-backcharge, wo-push-to-scope
woSimilarOpen  L36551-36577  function  calls: queueTokens, queueDice  tests: wo-similar
woSimilarCheck  L36582-36596  function async  tabs: Tenants, Work_Orders  calls: json, fetchConfig, fetchTabs, tenantCanSeeWO, woSimilarOpen, logTelemetry  tests: wo-similar
findRecentDuplicate  L36611-36643  function async  calls: fetchTab, softFail  tests: dupe-guard, estimate-translation, money-proposals-qb-link-failure-reports, receipt-customer-card-nonbilling (+6)
findSimilarProperties  L36654-36662  function async  tabs: Properties  calls: qbNormAddress, fetchTab
qbNormUnitLabel  L36669-36671  function
findSimilarUnits  L36672-36679  function async  tabs: Units  calls: qbNormUnitLabel, fetchTab
propertyAddWithDupeCheck  L36681-36692  function async  tabs: Properties  calls: findSimilarProperties, json, addRow
unitAddWithDupeCheck  L36694-36705  function async  tabs: Units  calls: findSimilarUnits, json, addRow
addRow  L36707-36734  function async  calls: sheetsRequest, isMissingTabError, missingTabResponse, json, idColIndex, normalizePhone, generatePIN, guardAppendedIds  tests: admin-items-summarize-test, appointment-shift, asset-registry, dupe-guard (+43)
isTestWO  L36765-36769  function async  tabs: Properties, Work_Orders  calls: findWO, fetchTab, isTestRecord  tests: appointment-shift, fi-field-inspection, fix-check, invoice-draft-summary (+2)
uiTestSessionHandler  L36777-36803  function async  calls: isStaging, json, fetchTab, makeSessionToken  tests: test-login-coverage
isTestRecord  L36805-36812  function async  calls: fetchTab  tests: appointment-shift, fi-field-inspection, fi-round3, fix-check (+14)
intakeNoticeTestGuard  L36816-36824  function async  tabs: Properties  calls: parseBuildiumNotice, fetchTab, intakeMatchProperty  tests: buildium-notice-intake
hubTestWriteAllowed  L36829-37554  function async  route-branches: 215 (slice --route)  tabs: Attachments, Estimates, FI_Brands, FI_Issue_Types, Insp_Bookings, Insp_Customers, Insp_Open_Blocks, Intake_Queue, Invoice_Review, Ops_Build_Queue, Owner_Invites, Owners, PM_Enrollments, PM_Plans, Payment_Milestones, Properties, Receipt_Recon_Queue, Receipts, STR_Cleaners, STR_Turnovers, Scope_Signatures, Scopes, Tenants, Units, Vendor_Bills, Vendors, WO_Snippets, WO_Templates, Work_Orders  calls: fetchTab, findQueueMatch, isTestRecord, intakeNoticeTestGuard, intakeAnalyze, deliveryParseEmail, fetchTabs, deliveryMatchPlace, recurTargets, pmParseIds, isTestWO, fuReadAll (+1)  tests: deposit-paid-who-to-pay, estimate-translation, fi-field-inspection, json-cells-gate-failure-reports (+13)
ensureMarker  L37579-37590  function async  calls: fetchTab, updateRow
dedupeTestFixtures  L37592-37608  function async  calls: fetchTab, updateRow, ensureMarker
seedTestFixtures  L37610-37670  function async  tabs: Owners, Properties, Tenants, Units, Vendors  calls: isStaging, json, dedupeTestFixtures, fetchTab, updateRow, ensureMarker, addRow
propertyUpdate  L37679-37688  function async  tabs: Properties  calls: ensureColumns, updateRow  tests: tenant-wo-settings-ui
updateRow  L37690-37707  function async  calls: json, normalizePhone, sheetsRequest, isMissingTabError, missingTabResponse, idColIndex, col  tests: admin-items-summarize-test, admin-share-attachments-smoke, appointment-shift, approval-stage (+53)
augmentContact  L37718-37773  function async  calls: json, ensureColumns, sheetsRequest, isMissingTabError, missingTabResponse, idColIndex, col, logAugment
ensureAugmentLog  L37776-37792  function async  calls: sheetsRequest, isMissingTabError
logAugment  L37794-37809  function async  calls: ensureAugmentLog, sheetsRequest, nextSafeId
updateWOFields  L37811-37817  function async  tabs: Work_Orders  calls: sheetsRequest, idColIndex, col  tests: approval-stage, buildium-notice-intake, estimate-translation, intake-guided (+16)
qbBase  L37826-37826  function  calls: isStaging  tests: insp-billing, qb-token-resilience
qbForgetAccessToken  L37844-37844  function  tests: qb-token-resilience
qbConfigRefreshToken  L37845-37850  function async  tabs: Config  calls: invalidateTabCache, sheetsRequest
qbTokenPost  L37851-37866  function async
qbPersistRefreshToken  L37867-37883  function async  calls: setConfigKey, qbConfigRefreshToken, logTelemetry, reportFailure
qbRefreshAccessToken  L37884-37919  function async  calls: qbConfigRefreshToken, qbTokenPost, qbPersistRefreshToken
qbAccessToken  L37920-37937  function async  calls: qbBase, qbRefreshAccessToken  tests: deposit-paid-who-to-pay, insp-billing, qb-token-resilience, receipt-accuracy-wiring (+5)
qbApi  L37939-37963  function async  calls: isStaging, qbAccessToken, qbBase, qbForgetAccessToken  tests: deposit-paid-who-to-pay, insp-billing, instant-fee-pad-credit-sweep, milestone-amount-and-deposit-link (+10)
qbTest  L37965-37971  function async  calls: qbApi, json
gmailTest  L37980-37993  function async  calls: json, gmailSendEmail
qbApprovedReceipts  L38009-38016  function async  tabs: Receipts  calls: fetchTab, softFail  tests: read-fallbacks-failure-reports
qbOriginalItemRef  L38020-38024  function
qbRepairable  L38027-38085  function async  tabs: Invoice_Review, Time_Entries, Vendor_Bills, Work_Orders  calls: qbAccessToken, fetchTabs, qbApi, findWO, resolveTrade, qbOriginalItemRef, invoiceInputsEnglish, buildInvoiceLines, qbApprovedReceipts, json
qbRepairInvoice  L38088-38231  function async  tabs: Invoice_Review, Time_Entries, Vendor_Bills, Work_Orders  calls: json, fetchTabs, qbAccessToken, qbApi, qbFault, findWO, resolveTrade, qbOriginalItemRef, invoiceInputsEnglish, buildInvoiceLines, qbApprovedReceipts, money2 (+6)  tests: money-receipts-qb-failure-reports
scopeRepairNewDescription  L38240-38248  function  tests: invoice-work-done
scopeRepairPlanLines  L38251-38273  function  calls: scopeRepairMatchMilestone, scopeRepairNewDescription  tests: invoice-work-done
scopeRepairMatchMilestone  L38274-38279  function  tests: invoice-work-done
qbScopeRepairPlans  L38281-38326  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes  calls: scopeSigTab, paymentMilestonesTab, fetchTab, live, qbAccessToken, qbApi, qbFault, scopeSigResolveParties, scopeWorkDoneForInvoice, scopeSafeTitle, scopeRepairPlanLines
scopeRepairPublic  L38328-38328  arrow
qbRepairableScope  L38331-38337  function async  calls: qbScopeRepairPlans, json
qbRepairScopeInvoice  L38340-38378  function async  calls: json, qbScopeRepairPlans, scopeRepairPublic, qbAccessToken, qbApi, qbFault  tests: invoice-work-done
qbFindLikelyUnlinkedPayment  L38406-38420  function async  calls: qbEscape, qbApi  tests: deposit-paid-who-to-pay, who-to-pay-clearing, who-to-pay-duplicate-guard
paymentClearDaysMap  L38428-38441  function  tests: deposit-paid-who-to-pay, who-to-pay-clearing, who-to-pay-duplicate-guard
classifyPaymentMethod  L38446-38464  function  tests: deposit-paid-who-to-pay, who-to-pay-clearing, who-to-pay-duplicate-guard
addBusinessDays  L38467-38476  function  calls: nextBusinessDay  tests: deposit-paid-who-to-pay, who-to-pay-clearing, who-to-pay-duplicate-guard
summarizeInvoicePayments  L38481-38499  function  calls: classifyPaymentMethod, addBusinessDays  tests: deposit-paid-who-to-pay, who-to-pay-clearing, who-to-pay-duplicate-guard
qbLoadInvoicePayments  L38505-38562  function async  calls: qbEscape, qbApi, logAndCollectError  tests: deposit-paid-who-to-pay, who-to-pay-clearing, who-to-pay-duplicate-guard
vendorBillPaymentIds  L38566-38569  function  tests: vendor-paid-tab, who-to-pay-clearing, who-to-pay-duplicate-guard
vendorBillPaidDate  L38570-38578  function  calls: vendorBillPaymentIds  tests: vendor-paid-tab, who-to-pay-clearing, who-to-pay-duplicate-guard
qbPayables  L38580-38890  function async  tabs: Invoice_Review, Payment_Milestones, Scope_Signatures, Scopes, Vendors  calls: qbAccessToken, fetchTabs, fetchConfig, parseHolidayMap, etDateString, logAndCollectError, paymentClearDaysMap, summarizeInvoicePayments, qbApi, qbLoadInvoicePayments, vendorBillPaymentIds, vendorBillPaidDate (+10)  tests: deposit-paid-who-to-pay, instant-fee-pad-credit-sweep, pay-run, qb-sync-sliced (+3)
payRunAmount  L38898-38901  function  tests: pay-run
payRunReason  L38902-38916  function  tests: pay-run
payRunBuild  L38917-38934  function  calls: payRunReason, payRunAmount  tests: pay-run
payRunGet  L38937-38948  function async  calls: qbPayables, logAndCollectError, json, payRunBuild  tests: pay-run
qbSyncRowKey  L38964-38964  function  tests: qb-sync-sliced
qbSyncWriteInvoiceReview  L38965-39000  function async  tabs: Invoice_Review  calls: invalidateTabCache, sheetsRequest, idColIndex, col  tests: qb-sync-sliced
qbSyncPayments  L39001-39141  function async  tabs: Invoice_Review, Scope_Signatures, Work_Orders  calls: qbPayables, ensureColumns, logAndCollectError, qbSyncWriteInvoiceReview, fetchTab, qbSyncRowKey, fetchConfig, scopeDepositPaidTransition, findWO, updateWOFields, logWOAudit, updateRowVerified (+2)  tests: approval-stage, deposit-paid-who-to-pay, qb-sync-sliced, scheduler (+1)
qbTradeMap  L39143-39162  function async  calls: qbApi, json
qbListAccounts  L39165-39172  function async  calls: qbApi, json
qbEscape  L39185-39185  function  tests: deposit-paid-who-to-pay, who-to-pay-clearing, who-to-pay-duplicate-guard
qbOwnerDisplayName  L39190-39193  function  tests: bill-to-note, qb-owner-customer-email
qbVendorDisplayName  L39194-39197  function  tests: deposit-paid-who-to-pay, who-to-pay-clearing, who-to-pay-duplicate-guard
qbNormName  L39201-39207  function  tests: qb-match, qbo-vendor-sync
qbListEntities  L39218-39254  function async  calls: qbApi
qbMatchEntity  L39260-39305  function  calls: pick, qbNormName  tests: qb-match, qbo-vendor-sync
qbEntities  L39310-39417  function async  tabs: Owners, Properties, Units, Vendors  calls: qbAccessToken, qbListEntities, fetchTabs, qbOwnerDisplayName, qbMatchEntity, qbVendorDisplayName, qbPropertyDisplayName, qbMatchAddress, qbUnitDisplayName, json
qbMappingClash  L39432-39438  function async  calls: fetchTab  tests: qb-owner-customer-email
qbMapEntity  L39442-39474  function async  calls: json, qbMappingClash, qbOwnerDisplayName, qbVendorDisplayName, qbPropertyDisplayName, qbUnitLabel, ensureColumns, updateRow
ensureColumns  L39507-39532  function async  calls: ensureColumnsInner, sheetsQuotaBusyError, logTelemetry, softFail  tests: activity-log, admin-share-attachments-smoke, after-photo-skip, ai-bench (+89)
ensureColumnsInner  L39534-39583  function async  calls: sheetsRequest, col  tests: ensure-columns-report, ensure-columns, fewer-sheets-reads, push-approve-first (+9)
qbNormAddress  L39604-39612  function  tests: buildium-notice-intake, bulk-import-address, email-intake-buildium, qb-address (+1)
qbPropertyDisplayName  L39618-39620  function  tests: bill-to-note, qb-address
qbUnitLabel  L39621-39625  function  tests: bill-to-note, qb-address
qbUnitDisplayName  L39633-39638  function  calls: qbUnitLabel, qbPropertyDisplayName  tests: bill-to-note, qb-address
qbMatchAddress  L39643-39676  function  calls: qbNormAddress  tests: qb-address
qbResolveBillTo  L39680-39687  function  calls: qbUnitDisplayName, qbPropertyDisplayName, qbOwnerDisplayName  tests: bill-to-note, vendor-additional-work
qbBillToNote  L39694-39725  function  calls: qbPropertyDisplayName, qbUnitLabel  tests: bill-to-note, vendor-additional-work
qbSetVendorInHouse  L39730-39737  function async  tabs: Vendors  calls: json, ensureColumns, updateRow
vendorSetCanBillNoWO  L39741-39748  function async  tabs: Vendors  calls: json, ensureColumns, updateRow
vendorSetInstantPay  L39752-39764  function async  tabs: Vendors  calls: json, ensureColumns, updateRowVerified, logTelemetry
vendorSetCanCreateOwnWO  L39767-39774  function async  tabs: Vendors  calls: json, ensureColumns, updateRow
vendorSetBillingPropertyAccess  L39778-39785  function async  tabs: Vendors  calls: json, ensureColumns, updateRow
qbUnitAudit  L39799-39856  function async  tabs: Owners, Properties, Units  calls: qbAccessToken, qbListEntities, fetchTabs, qbUnitDisplayName, qbOwnerDisplayName, qbPropertyDisplayName, qbUnitLabel, json  tests: unit-nesting
qbReparentUnit  L39858-39915  function async  tabs: Properties, Units  calls: json, fetchTabs, qbPropertyDisplayName, qbAccessToken, qbApi, qbFault, qbUnitDisplayName  tests: unit-nesting
qbResolveEmailBackfill  L39925-39983  function  tests: qb-email-backfill
qbBackfillEmails  L39992-40115  function async  calls: qbAccessToken, qbListEntities, qbResolveEmailBackfill, json, qbApi, qbFault
qbNearestCustomerEmail  L40121-40132  function  tests: qb-email-backfill
qbBackfillInvoiceEmails  L40140-40205  function async  calls: qbAccessToken, qbListEntities, qbApi, qbNearestCustomerEmail, json, qbFault
qbFetchByIds  L40209-40222  function async  calls: qbEscape, qbApi
qbReconcileStatus  L40230-40237  function  tests: vendor-reconcile
qbVendorReconcile  L40245-40420  function async  tabs: Invoice_Review, Properties, Units, Vendor_Bills, Vendors, Work_Orders  calls: fetchTabs, fetchTab, vendorBillBillable, qbVendorDisplayName, json, qbAccessToken, qbFetchByIds, qbReconcileStatus, qbVendorTransactions  tests: reconcile-inhouse
qbVendorTransactions  L40426-40444  function async  calls: qbEscape, qbApi
qbMatchBillsToHub  L40451-40510  function  calls: digits  tests: vendor-reconcile
qbLinkVendorBills  L40517-40607  function async  tabs: Payment_Milestones, Properties, Scopes, Vendor_Bills, Vendors, Work_Orders  calls: json, fetchTabs, vendorBillBillable, qbAccessToken, qbVendorTransactions, fetchTab, isMissingTabError, qbMatchBillsToHub, qbVendorDisplayName, ensureColumns, updateRowVerified
qbCreateSubCustomer  L40609-40683  function async  tabs: Owners, Properties, Units  calls: json, qbAccessToken, fetchTabs, qbOwnerDisplayName, qbPropertyDisplayName, qbUnitDisplayName, qbApi, qbDupId, qbListEntities, ensureColumns, updateRow, qbFault
resolveTrade  L40726-40736  function  tests: access-code-visibility, repeat-units, trade-map, vendor-additional-work
applyStagingQbTradeMap  L40763-40787  function async  calls: isStaging, qbAccessToken, qbApi
qbDupId  L40790-40793  function  tests: insp-billing, qb-owner-customer-email
