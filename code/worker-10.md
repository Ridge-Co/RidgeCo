# worker-10 - worker.js lines 35384-40789
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

getAccessToken  L35384-35397  function async  calls: sa2ReadToken, b64url, importPrivateKey, signRS256  tests: admin-share-attachments-smoke, cron-read-throttle, drive-file-check, hub-improvements-sweep (+27)
sa2Parse  L35411-35435  function  tests: second-sheets-identity
sa2PickSecond  L35437-35440  function  tests: second-sheets-identity
sa2Report  L35441-35448  function async  calls: reportFailure
getAccessToken2  L35449-35463  function async  calls: sa2Parse, b64url, importPrivateKey, signRS256
sa2ReadToken  L35466-35479  function async  calls: sa2Parse, sa2Report, sa2PickSecond, getAccessToken2
sa2ReadRefused  L35481-35485  function async  calls: sa2Report
sheetsIdentitiesReport  L35487-35512  function async  calls: probe, getAccessToken, sa2Parse, getAccessToken2, json  tests: second-sheets-identity
importPrivateKey  L35514-35518  function async  tests: read-layer, second-sheets-identity, str-cal-impersonate
signRS256  L35520-35523  function async  tests: read-layer, second-sheets-identity, str-cal-impersonate
__dropInflightFor  L35559-35562  function  tests: sheets-read-coalescing
__meterFault  L35593-35596  function
__meterBucket  L35597-35607  function
__meterEntry  L35609-35613  function
__meterSrc  L35614-35614  function
__meterReqEnv  L35617-35624  function  calls: __meterFault  tests: read-meter
__meterIdentify  L35626-35632  function  calls: __meterBucket, __meterEntry, __meterFault  tests: read-meter
__meterCronEnv  L35634-35642  function  calls: __meterBucket, __meterEntry, __meterFault  tests: cron-read-throttle, read-meter, scheduler
__meterTab  L35643-35654  function  calls: __tabCacheKey  tests: read-meter
__meterGoogle  L35656-35667  function  calls: __meterBucket, __meterSrc, __meterEntry, __meterTab, __meterMaybeAlarm, __meterFault  tests: read-meter
__meterSaved  L35668-35670  function  calls: __meterBucket, __meterFault  tests: fetchtabs-cross-request, read-meter
__meterWindow  L35671-35676  function
__meterTop  L35677-35682  function  calls: __meterEntry
__meterMaybeAlarm  L35683-35702  function  calls: __meterWindow, __meterTop
__meterFlushAlarm  L35705-35726  function async  calls: __meterRemote, __meterMergeRows, __meterWindow, __meterTop, reportFailure  tests: read-meter
__meterMergeRows  L35729-35738  function  calls: __meterEntry  tests: read-meter-rollup
__meterCompact  L35740-35750  function  tests: read-meter-rollup
__meterPayload  L35751-35755  function  calls: __meterWindow, __meterCompact
__meterRowsFromPayload  L35756-35767  function  tests: read-meter-rollup
__meterPersist  L35770-35787  function async  calls: __meterStub, __meterPayload, __meterReportStoreFault  tests: read-meter-rollup
__meterReportStoreFault  L35788-35797  function async  calls: reportFailure
__digestSrcLabel  L35799-35805  function  tests: quota-digest
__meterDaily  L35806-35832  function async  calls: __meterStub, __digestSrcLabel  tests: digest-soft-failure, quota-digest, repeat-units
__meterStub  L35834-35837  function  calls: __meterFault
__meterRemote  L35839-35870  function async  calls: __meterStub, __meterRowsFromPayload, __meterFault
__meterStoreInfo  L35871-35876  function
__meterSnapshotAll  L35878-35881  function async  calls: __meterSnapshot, __meterRemote  tests: read-meter-rollup
__meterSnapshot  L35883-35903  function  calls: __meterMergeRows, __meterWindow, __meterEntry, __meterStoreInfo, __meterTop  tests: read-meter
__staleTab  L35909-35913  function  tests: fetchtabs-cross-request
__cronLast429At  L35929-35929  function  tests: mq-save-and-cron-storm, scheduler
__cronEnv  L35930-35935  function  tests: cron-read-throttle, mq-save-and-cron-storm, read-meter, scheduler
__cronPace  L35936-35942  function async  tests: sheets-read-coalescing
__cacheFresh  L35943-35947  function  tests: fetchtabs-cross-request
__isCrossRequestPromiseError  L35950-35952  function  tests: fetchtabs-cross-request
__tabCacheKey  L35953-35959  function  tests: read-meter-rollup, read-meter
invalidateTabCache  L35960-35960  function  calls: __dropInflightFor  tests: append-id-race, appointment-shift, asset-registry, demo-slots (+20)
__invalidateFromWrite  L35961-35976  function  calls: __dropInflightFor  tests: sheets-read-coalescing
sheetsRequest  L35987-36072  function async  calls: __tabCacheKey, __cacheFresh, __meterSaved, __isCrossRequestPromiseError, __staleTab, __cronPace, getAccessToken, __meterGoogle, sa2ReadRefused, __invalidateFromWrite  tests: activity-log, ai-bench, append-id-race, buildium-notice-intake (+61)
getSheet  L36074-36077  function async  calls: sheetsRequest, json
fetchTab  L36079-36082  function async  calls: sheetsRequest  tests: admin-share-attachments-smoke, appointment-shift, approval-stage, asset-registry (+88)
fetchTabs  L36096-36150  function async  calls: __cacheFresh, __meterSaved, sheetsRequest, __isCrossRequestPromiseError, __staleTab  tests: ai-house-facts, attachments-scope, build-index, buildium-notice-intake (+43)
hubBootstrap  L36159-36163  function async  tabs: Invoices, Keys, Owners, Properties, Tenants, Units, Vendors, Work_Orders  calls: fetchTabs, json, demoHide  tests: vendor-additional-work
twilioMessageStatus  L36172-36194  function async  calls: json
twilioAccountStatus  L36202-36260  function async  calls: json, get
geminiContext  L36269-36279  function async  calls: fetchConfig
health  L36281-36348  function async  calls: fetchTab, fetchConfig, getPricingConfig, schedHealthSummary, aiCreditHealthSummary, json  tests: build-hindsight-units, digest-soft-failure, door-watchdog, failure-ledger (+7)
getConfig  L36350-36357  function async  tabs: Config  calls: sheetsRequest, json, redactConfigForToken  tests: client-quota-resilience, config-redaction, tenant-insurance
uiTestWindowOpen  L36367-36376  function async  calls: fetchConfig  tests: staging-ui-test-window
uiTestWindowHandler  L36377-36388  function async  calls: isStaging, json, setConfigKey  tests: staging-ui-test-window
configFromValues  L36390-36392  function  tests: failure-ledger, failures-open-cache, fewer-sheets-reads, overnight-heartbeat (+2)
fetchConfig  L36396-36405  function async  tabs: Config  calls: sheetsRequest, softFail  tests: activity-log, ai-house-facts, appointment-shift, client-quota-resilience (+50)
setConfigKey  L36407-36428  function async  calls: json, isConfigRedactionPlaceholder, sheetsRequest  tests: admin-items-summarize-test, config-redaction, deposit-paid-who-to-pay, estimate-sms (+14)
setAlertFlags  L36437-36465  function async  calls: json, sheetsRequest
nextSafeId  L36467-36471  function  tests: invoice-review-bulk, mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms (+9)
appendedRowNumber  L36481-36484  function  tests: append-id-race, failure-ledger, mq-save-and-cron-storm, property-toggles (+17)
mintNextNumericId  L36485-36489  function  tests: append-id-race, push-approve-first, scope-return-to-wo, str-cal-impersonate (+10)
guardAppendedIds  L36491-36512  function async  calls: appendedRowNumber, invalidateTabCache, sheetsRequest, col, logTelemetry  tests: append-id-race, intake-guided, mq-save-and-cron-storm, property-toggles (+17)
findWO  L36526-36529  function  tests: approval-stage, attachments-scope, drive-property-folder, estimate-skip-vendor-sms (+25)
idColIndex  L36531-36534  function  tests: demo-slots, dupe-guard, intake-guided, invoice-review-bulk (+18)
isMissingTabError  L36536-36538  function  tests: appointment-shift, asset-registry, demo-slots, digest-soft-failure (+23)
missingTabResponse  L36539-36541  function  calls: json  tests: push-approve-first, scope-return-to-wo, vendor-backcharge, wo-push-to-scope
woSimilarOpen  L36547-36573  function  calls: queueTokens, queueDice  tests: wo-similar
woSimilarCheck  L36578-36592  function async  tabs: Tenants, Work_Orders  calls: json, fetchConfig, fetchTabs, tenantCanSeeWO, woSimilarOpen, logTelemetry  tests: wo-similar
findRecentDuplicate  L36607-36639  function async  calls: fetchTab, softFail  tests: dupe-guard, estimate-translation, money-proposals-qb-link-failure-reports, receipt-customer-card-nonbilling (+6)
findSimilarProperties  L36650-36658  function async  tabs: Properties  calls: qbNormAddress, fetchTab
qbNormUnitLabel  L36665-36667  function
findSimilarUnits  L36668-36675  function async  tabs: Units  calls: qbNormUnitLabel, fetchTab
propertyAddWithDupeCheck  L36677-36688  function async  tabs: Properties  calls: findSimilarProperties, json, addRow
unitAddWithDupeCheck  L36690-36701  function async  tabs: Units  calls: findSimilarUnits, json, addRow
addRow  L36703-36730  function async  calls: sheetsRequest, isMissingTabError, missingTabResponse, json, idColIndex, normalizePhone, generatePIN, guardAppendedIds  tests: admin-items-summarize-test, appointment-shift, asset-registry, dupe-guard (+43)
isTestWO  L36761-36765  function async  tabs: Properties, Work_Orders  calls: findWO, fetchTab, isTestRecord  tests: appointment-shift, fi-field-inspection, fix-check, invoice-draft-summary (+2)
uiTestSessionHandler  L36773-36799  function async  calls: isStaging, json, fetchTab, makeSessionToken  tests: test-login-coverage
isTestRecord  L36801-36808  function async  calls: fetchTab  tests: appointment-shift, fi-field-inspection, fi-round3, fix-check (+14)
intakeNoticeTestGuard  L36812-36820  function async  tabs: Properties  calls: parseBuildiumNotice, fetchTab, intakeMatchProperty  tests: buildium-notice-intake
hubTestWriteAllowed  L36825-37550  function async  route-branches: 215 (slice --route)  tabs: Attachments, Estimates, FI_Brands, FI_Issue_Types, Insp_Bookings, Insp_Customers, Insp_Open_Blocks, Intake_Queue, Invoice_Review, Ops_Build_Queue, Owner_Invites, Owners, PM_Enrollments, PM_Plans, Payment_Milestones, Properties, Receipt_Recon_Queue, Receipts, STR_Cleaners, STR_Turnovers, Scope_Signatures, Scopes, Tenants, Units, Vendor_Bills, Vendors, WO_Snippets, WO_Templates, Work_Orders  calls: fetchTab, findQueueMatch, isTestRecord, intakeNoticeTestGuard, intakeAnalyze, deliveryParseEmail, fetchTabs, deliveryMatchPlace, recurTargets, pmParseIds, isTestWO, fuReadAll (+1)  tests: deposit-paid-who-to-pay, estimate-translation, fi-field-inspection, json-cells-gate-failure-reports (+13)
ensureMarker  L37575-37586  function async  calls: fetchTab, updateRow
dedupeTestFixtures  L37588-37604  function async  calls: fetchTab, updateRow, ensureMarker
seedTestFixtures  L37606-37666  function async  tabs: Owners, Properties, Tenants, Units, Vendors  calls: isStaging, json, dedupeTestFixtures, fetchTab, updateRow, ensureMarker, addRow
propertyUpdate  L37675-37684  function async  tabs: Properties  calls: ensureColumns, updateRow  tests: tenant-wo-settings-ui
updateRow  L37686-37703  function async  calls: json, normalizePhone, sheetsRequest, isMissingTabError, missingTabResponse, idColIndex, col  tests: admin-items-summarize-test, admin-share-attachments-smoke, appointment-shift, approval-stage (+53)
augmentContact  L37714-37769  function async  calls: json, ensureColumns, sheetsRequest, isMissingTabError, missingTabResponse, idColIndex, col, logAugment
ensureAugmentLog  L37772-37788  function async  calls: sheetsRequest, isMissingTabError
logAugment  L37790-37805  function async  calls: ensureAugmentLog, sheetsRequest, nextSafeId
updateWOFields  L37807-37813  function async  tabs: Work_Orders  calls: sheetsRequest, idColIndex, col  tests: approval-stage, buildium-notice-intake, estimate-translation, intake-guided (+16)
qbBase  L37822-37822  function  calls: isStaging  tests: insp-billing, qb-token-resilience
qbForgetAccessToken  L37840-37840  function  tests: qb-token-resilience
qbConfigRefreshToken  L37841-37846  function async  tabs: Config  calls: invalidateTabCache, sheetsRequest
qbTokenPost  L37847-37862  function async
qbPersistRefreshToken  L37863-37879  function async  calls: setConfigKey, qbConfigRefreshToken, logTelemetry, reportFailure
qbRefreshAccessToken  L37880-37915  function async  calls: qbConfigRefreshToken, qbTokenPost, qbPersistRefreshToken
qbAccessToken  L37916-37933  function async  calls: qbBase, qbRefreshAccessToken  tests: deposit-paid-who-to-pay, insp-billing, qb-token-resilience, receipt-accuracy-wiring (+5)
qbApi  L37935-37959  function async  calls: isStaging, qbAccessToken, qbBase, qbForgetAccessToken  tests: deposit-paid-who-to-pay, insp-billing, instant-fee-pad-credit-sweep, milestone-amount-and-deposit-link (+10)
qbTest  L37961-37967  function async  calls: qbApi, json
gmailTest  L37976-37989  function async  calls: json, gmailSendEmail
qbApprovedReceipts  L38005-38012  function async  tabs: Receipts  calls: fetchTab, softFail  tests: read-fallbacks-failure-reports
qbOriginalItemRef  L38016-38020  function
qbRepairable  L38023-38081  function async  tabs: Invoice_Review, Time_Entries, Vendor_Bills, Work_Orders  calls: qbAccessToken, fetchTabs, qbApi, findWO, resolveTrade, qbOriginalItemRef, invoiceInputsEnglish, buildInvoiceLines, qbApprovedReceipts, json
qbRepairInvoice  L38084-38227  function async  tabs: Invoice_Review, Time_Entries, Vendor_Bills, Work_Orders  calls: json, fetchTabs, qbAccessToken, qbApi, qbFault, findWO, resolveTrade, qbOriginalItemRef, invoiceInputsEnglish, buildInvoiceLines, qbApprovedReceipts, money2 (+6)  tests: money-receipts-qb-failure-reports
scopeRepairNewDescription  L38236-38244  function  tests: invoice-work-done
scopeRepairPlanLines  L38247-38269  function  calls: scopeRepairMatchMilestone, scopeRepairNewDescription  tests: invoice-work-done
scopeRepairMatchMilestone  L38270-38275  function  tests: invoice-work-done
qbScopeRepairPlans  L38277-38322  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes  calls: scopeSigTab, paymentMilestonesTab, fetchTab, live, qbAccessToken, qbApi, qbFault, scopeSigResolveParties, scopeWorkDoneForInvoice, scopeSafeTitle, scopeRepairPlanLines
scopeRepairPublic  L38324-38324  arrow
qbRepairableScope  L38327-38333  function async  calls: qbScopeRepairPlans, json
qbRepairScopeInvoice  L38336-38374  function async  calls: json, qbScopeRepairPlans, scopeRepairPublic, qbAccessToken, qbApi, qbFault  tests: invoice-work-done
qbFindLikelyUnlinkedPayment  L38402-38416  function async  calls: qbEscape, qbApi  tests: deposit-paid-who-to-pay, who-to-pay-clearing, who-to-pay-duplicate-guard
paymentClearDaysMap  L38424-38437  function  tests: deposit-paid-who-to-pay, who-to-pay-clearing, who-to-pay-duplicate-guard
classifyPaymentMethod  L38442-38460  function  tests: deposit-paid-who-to-pay, who-to-pay-clearing, who-to-pay-duplicate-guard
addBusinessDays  L38463-38472  function  calls: nextBusinessDay  tests: deposit-paid-who-to-pay, who-to-pay-clearing, who-to-pay-duplicate-guard
summarizeInvoicePayments  L38477-38495  function  calls: classifyPaymentMethod, addBusinessDays  tests: deposit-paid-who-to-pay, who-to-pay-clearing, who-to-pay-duplicate-guard
qbLoadInvoicePayments  L38501-38558  function async  calls: qbEscape, qbApi, logAndCollectError  tests: deposit-paid-who-to-pay, who-to-pay-clearing, who-to-pay-duplicate-guard
vendorBillPaymentIds  L38562-38565  function  tests: vendor-paid-tab, who-to-pay-clearing, who-to-pay-duplicate-guard
vendorBillPaidDate  L38566-38574  function  calls: vendorBillPaymentIds  tests: vendor-paid-tab, who-to-pay-clearing, who-to-pay-duplicate-guard
qbPayables  L38576-38886  function async  tabs: Invoice_Review, Payment_Milestones, Scope_Signatures, Scopes, Vendors  calls: qbAccessToken, fetchTabs, fetchConfig, parseHolidayMap, etDateString, logAndCollectError, paymentClearDaysMap, summarizeInvoicePayments, qbApi, qbLoadInvoicePayments, vendorBillPaymentIds, vendorBillPaidDate (+10)  tests: deposit-paid-who-to-pay, instant-fee-pad-credit-sweep, pay-run, qb-sync-sliced (+3)
payRunAmount  L38894-38897  function  tests: pay-run
payRunReason  L38898-38912  function  tests: pay-run
payRunBuild  L38913-38930  function  calls: payRunReason, payRunAmount  tests: pay-run
payRunGet  L38933-38944  function async  calls: qbPayables, logAndCollectError, json, payRunBuild  tests: pay-run
qbSyncRowKey  L38960-38960  function  tests: qb-sync-sliced
qbSyncWriteInvoiceReview  L38961-38996  function async  tabs: Invoice_Review  calls: invalidateTabCache, sheetsRequest, idColIndex, col  tests: qb-sync-sliced
qbSyncPayments  L38997-39137  function async  tabs: Invoice_Review, Scope_Signatures, Work_Orders  calls: qbPayables, ensureColumns, logAndCollectError, qbSyncWriteInvoiceReview, fetchTab, qbSyncRowKey, fetchConfig, scopeDepositPaidTransition, findWO, updateWOFields, logWOAudit, updateRowVerified (+2)  tests: approval-stage, deposit-paid-who-to-pay, qb-sync-sliced, scheduler (+1)
qbTradeMap  L39139-39158  function async  calls: qbApi, json
qbListAccounts  L39161-39168  function async  calls: qbApi, json
qbEscape  L39181-39181  function  tests: deposit-paid-who-to-pay, who-to-pay-clearing, who-to-pay-duplicate-guard
qbOwnerDisplayName  L39186-39189  function  tests: bill-to-note, qb-owner-customer-email
qbVendorDisplayName  L39190-39193  function  tests: deposit-paid-who-to-pay, who-to-pay-clearing, who-to-pay-duplicate-guard
qbNormName  L39197-39203  function  tests: qb-match, qbo-vendor-sync
qbListEntities  L39214-39250  function async  calls: qbApi
qbMatchEntity  L39256-39301  function  calls: pick, qbNormName  tests: qb-match, qbo-vendor-sync
qbEntities  L39306-39413  function async  tabs: Owners, Properties, Units, Vendors  calls: qbAccessToken, qbListEntities, fetchTabs, qbOwnerDisplayName, qbMatchEntity, qbVendorDisplayName, qbPropertyDisplayName, qbMatchAddress, qbUnitDisplayName, json
qbMappingClash  L39428-39434  function async  calls: fetchTab  tests: qb-owner-customer-email
qbMapEntity  L39438-39470  function async  calls: json, qbMappingClash, qbOwnerDisplayName, qbVendorDisplayName, qbPropertyDisplayName, qbUnitLabel, ensureColumns, updateRow
ensureColumns  L39503-39528  function async  calls: ensureColumnsInner, sheetsQuotaBusyError, logTelemetry, softFail  tests: activity-log, admin-share-attachments-smoke, after-photo-skip, ai-bench (+89)
ensureColumnsInner  L39530-39579  function async  calls: sheetsRequest, col  tests: ensure-columns-report, ensure-columns, fewer-sheets-reads, push-approve-first (+9)
qbNormAddress  L39600-39608  function  tests: buildium-notice-intake, bulk-import-address, email-intake-buildium, qb-address (+1)
qbPropertyDisplayName  L39614-39616  function  tests: bill-to-note, qb-address
qbUnitLabel  L39617-39621  function  tests: bill-to-note, qb-address
qbUnitDisplayName  L39629-39634  function  calls: qbUnitLabel, qbPropertyDisplayName  tests: bill-to-note, qb-address
qbMatchAddress  L39639-39672  function  calls: qbNormAddress  tests: qb-address
qbResolveBillTo  L39676-39683  function  calls: qbUnitDisplayName, qbPropertyDisplayName, qbOwnerDisplayName  tests: bill-to-note, vendor-additional-work
qbBillToNote  L39690-39721  function  calls: qbPropertyDisplayName, qbUnitLabel  tests: bill-to-note, vendor-additional-work
qbSetVendorInHouse  L39726-39733  function async  tabs: Vendors  calls: json, ensureColumns, updateRow
vendorSetCanBillNoWO  L39737-39744  function async  tabs: Vendors  calls: json, ensureColumns, updateRow
vendorSetInstantPay  L39748-39760  function async  tabs: Vendors  calls: json, ensureColumns, updateRowVerified, logTelemetry
vendorSetCanCreateOwnWO  L39763-39770  function async  tabs: Vendors  calls: json, ensureColumns, updateRow
vendorSetBillingPropertyAccess  L39774-39781  function async  tabs: Vendors  calls: json, ensureColumns, updateRow
qbUnitAudit  L39795-39852  function async  tabs: Owners, Properties, Units  calls: qbAccessToken, qbListEntities, fetchTabs, qbUnitDisplayName, qbOwnerDisplayName, qbPropertyDisplayName, qbUnitLabel, json  tests: unit-nesting
qbReparentUnit  L39854-39911  function async  tabs: Properties, Units  calls: json, fetchTabs, qbPropertyDisplayName, qbAccessToken, qbApi, qbFault, qbUnitDisplayName  tests: unit-nesting
qbResolveEmailBackfill  L39921-39979  function  tests: qb-email-backfill
qbBackfillEmails  L39988-40111  function async  calls: qbAccessToken, qbListEntities, qbResolveEmailBackfill, json, qbApi, qbFault
qbNearestCustomerEmail  L40117-40128  function  tests: qb-email-backfill
qbBackfillInvoiceEmails  L40136-40201  function async  calls: qbAccessToken, qbListEntities, qbApi, qbNearestCustomerEmail, json, qbFault
qbFetchByIds  L40205-40218  function async  calls: qbEscape, qbApi
qbReconcileStatus  L40226-40233  function  tests: vendor-reconcile
qbVendorReconcile  L40241-40416  function async  tabs: Invoice_Review, Properties, Units, Vendor_Bills, Vendors, Work_Orders  calls: fetchTabs, fetchTab, vendorBillBillable, qbVendorDisplayName, json, qbAccessToken, qbFetchByIds, qbReconcileStatus, qbVendorTransactions  tests: reconcile-inhouse
qbVendorTransactions  L40422-40440  function async  calls: qbEscape, qbApi
qbMatchBillsToHub  L40447-40506  function  calls: digits  tests: vendor-reconcile
qbLinkVendorBills  L40513-40603  function async  tabs: Payment_Milestones, Properties, Scopes, Vendor_Bills, Vendors, Work_Orders  calls: json, fetchTabs, vendorBillBillable, qbAccessToken, qbVendorTransactions, fetchTab, isMissingTabError, qbMatchBillsToHub, qbVendorDisplayName, ensureColumns, updateRowVerified
qbCreateSubCustomer  L40605-40679  function async  tabs: Owners, Properties, Units  calls: json, qbAccessToken, fetchTabs, qbOwnerDisplayName, qbPropertyDisplayName, qbUnitDisplayName, qbApi, qbDupId, qbListEntities, ensureColumns, updateRow, qbFault
resolveTrade  L40722-40732  function  tests: access-code-visibility, repeat-units, trade-map, vendor-additional-work
applyStagingQbTradeMap  L40759-40783  function async  calls: isStaging, qbAccessToken, qbApi
qbDupId  L40786-40789  function  tests: insp-billing, qb-owner-customer-email
