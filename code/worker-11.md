# worker-11 - worker.js lines 38960-43521
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

ppResolveGateProperty  L38960-38970  function async  tabs: Properties, Work_Orders  calls: ppStr, fetchTabs, findWO  tests: property-toggles, wo-combine, wo-duplicate, wo-split
propertyDetail  L38973-39004  function async  tabs: Owners, Properties, Tenants, Units  calls: ppStr, json, fetchTabs, propToggleStates, resolveTenantWOAccess, ppOwnerName, smsToggleOn  tests: property-toggles
ppWriteCells  L39008-39021  function async  calls: sheetsRequest, col, invalidateTabCache, ppStr  tests: merged-property-leftovers, property-duplicate-sweep, property-toggles
propertyToggleSet  L39025-39046  function async  tabs: Properties  calls: ppStr, propToggleDef, json, fetchTab, propToggleRaw, ensureColumns, updateRowVerified, ppFail, ppAudit, propToggleOn  tests: property-toggles
propertyInfoSave  L39049-39069  function async  tabs: Owners, Properties  calls: ppStr, json, fetchTab, updateRowVerified, ppFail, ppAudit  tests: property-toggles
propertyUnitSave  L39072-39088  function async  tabs: Units  calls: ppStr, json, ensureColumns, fetchTab, updateRowVerified, ppFail, ppAudit  tests: property-toggles
ownerToggleApplyHandler  L39092-39129  function async  tabs: Owners, Properties  calls: ppStr, json, invalidateTabCache, fetchTabs, ownerToggleApplyPlan, fuSha256, ppOwnerName, smsToggleOn, ensureColumns, sheetsRequest, idColIndex, ppWriteCells (+2)  tests: property-toggles
propertyMarkDuplicate  L39133-39162  function async  tabs: Properties, Tenants, Units, Work_Orders  calls: ppStr, json, invalidateTabCache, fetchTabs, updateRowVerified, ppFail, ppAudit, ensureColumns, etTodayISO  tests: property-toggles
ppSheetRange  L39165-39165  arrow  tests: property-toggles
propertyMergeLoad  L39168-39180  function async  calls: sheetsRequest, ppSheetRange, propertyRefTargets  tests: merged-property-leftovers, property-duplicate-sweep, property-toggles
ppRawObj  L39181-39181  arrow  calls: idColIndex  tests: property-duplicate-sweep, property-toggles
propertyMergePlan  L39184-39234  function  calls: ppRawObj, ppStr, propertyMergeFieldPlan, propertyRefTargets, idColIndex, propertyRefCellHits, propertyRefCellRepoint, ppIdx, propertyMergeTwinWarnings  tests: property-duplicate-sweep, property-toggles
propertyMergeTwinWarnings  L39237-39257  function  tabs: Asset_Registry, PM_Enrollments  calls: ppIdx  tests: property-duplicate-sweep, property-toggles
ppMergeView  L39258-39258  arrow  tests: property-duplicate-sweep, property-toggles
propertyMergeHandler  L39262-39310  function async  tabs: Properties  calls: ppStr, json, propertyMergeLoad, ppFail, propertyMergePlan, fuSha256, ppMergeView, propertyMergeWrites, ensureColumns, ppRawObj, updateRowVerified, ppWriteCells (+3)  tests: property-duplicate-sweep, property-toggles
smsGatePreviewHandler  L39314-39332  function async  calls: ppStr, json, fetchConfig, fetchTabs, smsGatePreview, ppOwnerName, propertyOwnerEmailOn  tests: property-toggles
isPathAllowedForRole  L39352-39352  function  tests: fix-check, intake-guided, property-toggles, receipt-refund (+4)
googleTokenPost  L39371-39393  function async  tests: google-token-retry
getAccessToken  L39395-39408  function async  calls: sa2ReadToken, b64url, importPrivateKey, signRS256, googleTokenPost  tests: admin-share-attachments-smoke, contact-dedup-finder, cron-read-throttle, drive-file-check (+30)
sa2Parse  L39422-39446  function  tests: second-sheets-identity
sa2PickSecond  L39448-39451  function  tests: second-sheets-identity
sa2Report  L39452-39459  function async  calls: reportFailure
getAccessToken2  L39460-39473  function async  calls: sa2Parse, b64url, importPrivateKey, signRS256, googleTokenPost  tests: google-token-retry
sa2ReadToken  L39476-39489  function async  calls: sa2Parse, sa2Report, sa2PickSecond, getAccessToken2
sa2ReadRefused  L39491-39495  function async  calls: sa2Report
sheetsIdentitiesReport  L39497-39522  function async  calls: probe, getAccessToken, sa2Parse, getAccessToken2, json  tests: second-sheets-identity
importPrivateKey  L39524-39529  function async  calls: saKeyPem  tests: google-token-retry, read-layer, sa-key-whole-file, second-sheets-identity (+1)
saKeyPem  L39534-39542  function  tests: sa-key-whole-file
signRS256  L39544-39547  function async  tests: google-token-retry, read-layer, second-sheets-identity, str-cal-impersonate
__dropInflightFor  L39583-39586  function  tests: sheets-read-coalescing
__meterFault  L39617-39620  function
__meterBucket  L39621-39631  function
__meterEntry  L39633-39637  function
__meterSrc  L39638-39638  function
__meterReqEnv  L39641-39648  function  calls: __meterFault  tests: read-meter
__meterIdentify  L39650-39656  function  calls: __meterBucket, __meterEntry, __meterFault  tests: read-meter
__meterCronEnv  L39658-39666  function  calls: __meterBucket, __meterEntry, __meterFault  tests: cron-read-throttle, read-meter, scheduler
__meterTab  L39667-39678  function  calls: __tabCacheKey  tests: read-meter
__meterGoogle  L39680-39691  function  calls: __meterBucket, __meterSrc, __meterEntry, __meterTab, __meterMaybeAlarm, __meterFault  tests: read-meter
__meterSaved  L39692-39694  function  calls: __meterBucket, __meterFault  tests: fetchtabs-cross-request, read-meter
__meterWindow  L39695-39700  function
__meterTop  L39701-39706  function  calls: __meterEntry
__meterMaybeAlarm  L39707-39726  function  calls: __meterWindow, __meterTop
__meterFlushAlarm  L39729-39750  function async  calls: __meterRemote, __meterMergeRows, __meterWindow, __meterTop, reportFailure  tests: read-meter
__meterMergeRows  L39753-39762  function  calls: __meterEntry  tests: read-meter-rollup
__meterCompact  L39764-39774  function  tests: read-meter-rollup
__meterPayload  L39775-39779  function  calls: __meterWindow, __meterCompact
__meterRowsFromPayload  L39780-39791  function  tests: read-meter-rollup
__meterPersist  L39794-39811  function async  calls: __meterStub, __meterPayload, __meterReportStoreFault  tests: read-meter-rollup
__meterReportStoreFault  L39812-39821  function async  calls: reportFailure
__digestSrcLabel  L39823-39829  function  tests: quota-digest
__meterDaily  L39830-39856  function async  calls: etDate, __meterStub, __digestSrcLabel, fold  tests: digest-soft-failure, quota-digest, repeat-units
__meterStub  L39858-39861  function  calls: __meterFault
__meterRemote  L39863-39894  function async  calls: __meterStub, __meterRowsFromPayload, __meterFault
__meterStoreInfo  L39895-39900  function
__meterSnapshotAll  L39902-39905  function async  calls: __meterSnapshot, __meterRemote  tests: read-meter-rollup
__meterSnapshot  L39907-39927  function  calls: __meterMergeRows, __meterWindow, __meterEntry, __meterStoreInfo, __meterTop  tests: read-meter
__staleTab  L39933-39937  function  tests: fetchtabs-cross-request
__cronLast429At  L39953-39953  function  tests: mq-save-and-cron-storm, scheduler
__cronEnv  L39954-39959  function  tests: cron-read-throttle, mq-save-and-cron-storm, read-meter, scheduler
__cronPace  L39960-39966  function async  tests: sheets-read-coalescing
__cacheFresh  L39967-39971  function  tests: fetchtabs-cross-request
__isCrossRequestPromiseError  L39974-39976  function  tests: fetchtabs-cross-request
__tabCacheKey  L39977-39983  function  tests: read-meter-rollup, read-meter
invalidateTabCache  L39984-39984  function  calls: __dropInflightFor  tests: append-id-race, appointment-shift, asset-recall, asset-registry (+30)
__invalidateFromWrite  L39985-40000  function  calls: __dropInflightFor  tests: sheets-read-coalescing
sheetsRequest  L40011-40096  function async  calls: __tabCacheKey, __cacheFresh, __meterSaved, __isCrossRequestPromiseError, __staleTab, __cronPace, getAccessToken, __meterGoogle, sa2ReadRefused, __invalidateFromWrite  tests: activity-log, ai-bench, append-id-race, asset-outlook (+75)
getSheet  L40098-40101  function async  calls: sheetsRequest, json
fetchTab  L40103-40106  function async  calls: sheetsRequest  tests: admin-share-attachments-smoke, appointment-shift, approval-stage, asset-recall (+106)
fetchTabs  L40120-40174  function async  calls: __cacheFresh, __meterSaved, sheetsRequest, __isCrossRequestPromiseError, __staleTab  tests: ai-house-facts, asset-outlook, attachments-scope, build-index (+50)
hubBootstrap  L40183-40187  function async  tabs: Invoices, Keys, Owners, Properties, Tenants, Units, Vendors, Work_Orders  calls: fetchTabs, json, demoHide  tests: vendor-additional-work
twilioMessageStatus  L40196-40218  function async  calls: json
twilioAccountStatus  L40226-40284  function async  calls: json, get
geminiContext  L40293-40303  function async  calls: fetchConfig
health  L40305-40372  function async  calls: fetchTab, fetchConfig, getPricingConfig, schedHealthSummary, aiCreditHealthSummary, json  tests: build-hindsight-units, council-drain, digest-soft-failure, door-watchdog (+11)
getConfig  L40374-40381  function async  tabs: Config  calls: sheetsRequest, json, redactConfigForToken  tests: client-quota-resilience, config-redaction, tenant-insurance
uiTestWindowOpen  L40391-40400  function async  calls: fetchConfig  tests: staging-ui-test-window
uiTestWindowHandler  L40401-40412  function async  calls: isStaging, json, setConfigKey  tests: staging-ui-test-window
configFromValues  L40414-40416  function  tests: failure-ledger, failures-open-cache, fewer-sheets-reads, overnight-heartbeat (+2)
fetchConfig  L40420-40429  function async  tabs: Config  calls: sheetsRequest, softFail  tests: activity-log, ai-house-facts, appointment-shift, asset-outlook (+59)
setConfigKey  L40431-40452  function async  calls: json, isConfigRedactionPlaceholder, sheetsRequest  tests: admin-items-summarize-test, asset-outlook, asset-recall, config-redaction (+20)
setAlertFlags  L40461-40489  function async  calls: json, sheetsRequest
nextSafeId  L40491-40495  function  tests: invoice-review-bulk, mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms (+10)
appendedRowNumber  L40505-40508  function  tests: append-id-race, failure-ledger, mq-save-and-cron-storm, property-toggles (+18)
mintNextNumericId  L40509-40513  function  tests: append-id-race, push-approve-first, scope-return-to-wo, str-cal-impersonate (+10)
guardAppendedIds  L40515-40536  function async  calls: appendedRowNumber, invalidateTabCache, sheetsRequest, col, logTelemetry  tests: append-id-race, intake-guided, mq-save-and-cron-storm, property-toggles (+18)
findWO  L40550-40553  function  tests: approval-stage, attachments-scope, checklist-merge, drive-property-folder (+30)
idColIndex  L40555-40558  function  tests: demo-slots, dupe-guard, intake-guided, invoice-review-bulk (+23)
isMissingTabError  L40560-40562  function  tests: appointment-shift, asset-outlook, asset-recall, asset-registry (+34)
missingTabResponse  L40563-40565  function  calls: json  tests: push-approve-first, scope-return-to-wo, vendor-backcharge, wo-push-to-scope
woSimilarOpen  L40571-40597  function  calls: queueTokens, queueDice  tests: wo-similar
woSimilarCheck  L40602-40616  function async  tabs: Tenants, Work_Orders  calls: json, fetchConfig, fetchTabs, tenantCanSeeWO, woSimilarOpen, logTelemetry  tests: wo-similar
findRecentDuplicate  L40631-40665  function async  calls: fetchTab, softFail  tests: dupe-guard, estimate-translation, money-proposals-qb-link-failure-reports, receipt-customer-card-nonbilling (+8)
findSimilarProperties  L40676-40684  function async  tabs: Properties  calls: qbNormAddress, fetchTab  tests: contact-role-collision
qbNormUnitLabel  L40691-40693  function
findSimilarUnits  L40694-40701  function async  tabs: Units  calls: qbNormUnitLabel, fetchTab
propertyAddWithDupeCheck  L40703-40714  function async  tabs: Properties  calls: findSimilarProperties, json, addRow
unitAddWithDupeCheck  L40716-40727  function async  tabs: Units  calls: findSimilarUnits, json, addRow
addRow  L40729-40756  function async  calls: sheetsRequest, isMissingTabError, missingTabResponse, json, idColIndex, normalizePhone, generatePIN, guardAppendedIds  tests: admin-items-summarize-test, appointment-shift, ar-paylink-failures, asset-outlook (+59)
isTestWO  L40787-40791  function async  tabs: Properties, Work_Orders  calls: findWO, fetchTab, isTestRecord  tests: appointment-shift, fi-field-inspection, fix-check, invoice-draft-summary (+4)
uiTestSessionHandler  L40799-40825  function async  calls: isStaging, json, fetchTab, makeSessionToken  tests: test-login-coverage
isTestRecord  L40827-40834  function async  calls: fetchTab  tests: appointment-shift, fi-field-inspection, fi-round3, fix-check (+14)
intakeNoticeTestGuard  L40838-40846  function async  tabs: Properties  calls: parseBuildiumNotice, fetchTab, intakeMatchProperty  tests: buildium-notice-intake
hubTestWriteAllowed  L40851-41593  function async  route-branches: 226 (slice --route)  tabs: Attachments, Estimates, FI_Brands, FI_Issue_Types, Insp_Bookings, Insp_Customers, Insp_Open_Blocks, Intake_Queue, Invoice_Review, Ops_Build_Queue, Owner_Invites, Owners, PM_Enrollments, PM_Plans, Payment_Milestones, Properties, Receipt_Recon_Queue, Receipts, STR_Cleaners, STR_Turnovers, Scope_Signatures, Scopes, Tenants, Units, Vendor_Bills, Vendors, WO_Snippets, WO_Templates, Work_Orders  calls: isTestWO, fetchTab, findQueueMatch, isTestRecord, intakeNoticeTestGuard, intakeAnalyze, deliveryParseEmail, fetchTabs, deliveryMatchPlace, recurTargets, pmParseIds, fuReadAll (+1)  tests: deposit-paid-who-to-pay, estimate-translation, fi-field-inspection, json-cells-gate-failure-reports (+14)
ensureMarker  L41618-41629  function async  calls: fetchTab, updateRow
dedupeTestFixtures  L41631-41647  function async  calls: fetchTab, updateRow, ensureMarker
seedTestFixtures  L41649-41709  function async  tabs: Owners, Properties, Tenants, Units, Vendors  calls: isStaging, json, dedupeTestFixtures, fetchTab, updateRow, ensureMarker, addRow
propertyUpdate  L41718-41727  function async  tabs: Properties  calls: ensureColumns, updateRow  tests: tenant-wo-settings-ui
updateRow  L41729-41746  function async  calls: json, normalizePhone, sheetsRequest, isMissingTabError, missingTabResponse, idColIndex, col  tests: admin-items-summarize-test, admin-share-attachments-smoke, appointment-shift, approval-stage (+66)
augmentContact  L41757-41812  function async  calls: json, ensureColumns, sheetsRequest, isMissingTabError, missingTabResponse, idColIndex, col, logAugment
ensureAugmentLog  L41815-41831  function async  calls: sheetsRequest, isMissingTabError
logAugment  L41833-41848  function async  calls: ensureAugmentLog, sheetsRequest, nextSafeId
updateWOFields  L41850-41856  function async  tabs: Work_Orders  calls: sheetsRequest, idColIndex, col  tests: approval-stage, buildium-notice-intake, checklist-merge, estimate-translation (+20)
qbBase  L41865-41865  function  calls: isStaging  tests: ar-paylink-failures, insp-billing, qb-token-resilience, scope-auto-bill
qbForgetAccessToken  L41883-41883  function  tests: qb-token-resilience
qbConfigRefreshToken  L41884-41889  function async  tabs: Config  calls: invalidateTabCache, sheetsRequest
qbTokenPost  L41890-41905  function async
qbPersistRefreshToken  L41906-41922  function async  calls: setConfigKey, qbConfigRefreshToken, logTelemetry, reportFailure
qbRefreshAccessToken  L41923-41958  function async  calls: qbConfigRefreshToken, qbTokenPost, qbPersistRefreshToken
qbAccessToken  L41959-41976  function async  calls: qbBase, qbRefreshAccessToken  tests: ar-paylink-failures, deposit-paid-who-to-pay, insp-billing, payables-old-unpaid-and-vendor-desc (+8)
qbApi  L41978-42002  function async  calls: isStaging, qbAccessToken, qbBase, qbForgetAccessToken  tests: ar-paylink-failures, deposit-paid-who-to-pay, insp-billing, instant-fee-pad-credit-sweep (+15)
qbTest  L42004-42010  function async  calls: qbApi, json
gmailTest  L42019-42032  function async  calls: json, gmailSendEmail
qbApprovedReceipts  L42048-42055  function async  tabs: Receipts  calls: fetchTab, softFail  tests: read-fallbacks-failure-reports
qbOriginalItemRef  L42059-42063  function
qbRepairable  L42066-42124  function async  tabs: Invoice_Review, Time_Entries, Vendor_Bills, Work_Orders  calls: qbAccessToken, fetchTabs, qbApi, findWO, resolveTrade, qbOriginalItemRef, invoiceInputsEnglish, buildInvoiceLines, qbApprovedReceipts, json
qbRepairInvoice  L42127-42270  function async  tabs: Invoice_Review, Time_Entries, Vendor_Bills, Work_Orders  calls: json, fetchTabs, qbAccessToken, qbApi, qbFault, findWO, resolveTrade, qbOriginalItemRef, invoiceInputsEnglish, buildInvoiceLines, qbApprovedReceipts, money2 (+6)  tests: money-receipts-qb-failure-reports, vendor-invoice-english
scopeRepairNewDescription  L42279-42287  function  tests: invoice-work-done
scopeRepairPlanLines  L42290-42312  function  calls: scopeRepairMatchMilestone, scopeRepairNewDescription  tests: invoice-work-done
scopeRepairMatchMilestone  L42313-42318  function  tests: invoice-work-done
qbScopeRepairPlans  L42320-42365  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes  calls: scopeSigTab, paymentMilestonesTab, fetchTab, live, qbAccessToken, qbApi, qbFault, scopeSigResolveParties, scopeWorkDoneForInvoice, scopeSafeTitle, scopeInvoiceHead, scopeRepairPlanLines
scopeRepairPublic  L42367-42367  arrow
qbRepairableScope  L42370-42376  function async  calls: qbScopeRepairPlans, json
qbRepairScopeInvoice  L42379-42417  function async  calls: json, qbScopeRepairPlans, scopeRepairPublic, qbAccessToken, qbApi, qbFault  tests: invoice-work-done
qbFindLikelyUnlinkedPayment  L42445-42459  function async  calls: qbEscape, qbApi  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, who-to-pay-clearing, who-to-pay-duplicate-guard
paymentClearDaysMap  L42467-42480  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, who-to-pay-clearing, who-to-pay-duplicate-guard
classifyPaymentMethod  L42485-42503  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, who-to-pay-clearing, who-to-pay-duplicate-guard
addBusinessDays  L42506-42515  function  calls: nextBusinessDay  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, who-to-pay-clearing, who-to-pay-duplicate-guard
summarizeInvoicePayments  L42520-42538  function  calls: classifyPaymentMethod, addBusinessDays  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, who-to-pay-clearing, who-to-pay-duplicate-guard
qbLoadInvoicePayments  L42544-42601  function async  calls: qbEscape, qbApi, logAndCollectError  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, who-to-pay-clearing, who-to-pay-duplicate-guard
vendorBillPaymentIds  L42605-42608  function  tests: payables-old-unpaid-and-vendor-desc, vendor-paid-tab, who-to-pay-clearing, who-to-pay-duplicate-guard
vendorBillPaidDate  L42609-42617  function  calls: vendorBillPaymentIds  tests: payables-old-unpaid-and-vendor-desc, vendor-paid-tab, who-to-pay-clearing, who-to-pay-duplicate-guard
qbPayables  L42619-42936  function async  tabs: Invoice_Review, Payment_Milestones, Scope_Signatures, Scopes, Vendors  calls: qbAccessToken, fetchTabs, fetchConfig, parseHolidayMap, etDateString, logAndCollectError, paymentClearDaysMap, summarizeInvoicePayments, qbApi, qbLoadInvoicePayments, vendorBillPaymentIds, vendorBillPaidDate (+10)  tests: deposit-paid-who-to-pay, instant-fee-pad-credit-sweep, pay-run, payables-old-unpaid-and-vendor-desc (+4)
payRunAmount  L42944-42947  function  tests: pay-run
payRunReason  L42948-42962  function  tests: pay-run
payRunBuild  L42963-42980  function  calls: payRunReason, payRunAmount  tests: pay-run
payRunGet  L42983-42994  function async  calls: qbPayables, logAndCollectError, json, payRunBuild  tests: pay-run
qbSyncRowKey  L43010-43010  function  tests: qb-sync-sliced
qbSyncWriteInvoiceReview  L43011-43046  function async  tabs: Invoice_Review  calls: invalidateTabCache, sheetsRequest, idColIndex, col  tests: qb-sync-sliced
qbSyncPayments  L43047-43188  function async  tabs: Invoice_Review, Scope_Signatures, Work_Orders  calls: qbPayables, ensureColumns, logAndCollectError, qbSyncWriteInvoiceReview, fetchTab, qbSyncRowKey, fetchConfig, scopeDepositPaidTransition, findWO, vendorWasHelperOn, updateWOFields, logWOAudit (+3)  tests: approval-stage, deposit-paid-who-to-pay, qb-sync-sliced, scheduler (+1)
qbTradeMap  L43190-43209  function async  calls: qbApi, json
qbListAccounts  L43212-43219  function async  calls: qbApi, json
qbEscape  L43232-43232  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, who-to-pay-clearing, who-to-pay-duplicate-guard
qbOwnerDisplayName  L43237-43240  function  tests: bill-to-note, job-label, qb-owner-customer-email
qbVendorDisplayName  L43241-43244  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, who-to-pay-clearing, who-to-pay-duplicate-guard
qbNormName  L43248-43254  function  tests: qb-match, qbo-vendor-sync
qbListEntities  L43265-43301  function async  calls: qbApi  tests: ar-paylink-failures
qbMatchEntity  L43307-43352  function  calls: pick, qbNormName  tests: qb-match, qbo-vendor-sync
qbEntities  L43357-43464  function async  tabs: Owners, Properties, Units, Vendors  calls: qbAccessToken, qbListEntities, fetchTabs, qbOwnerDisplayName, qbMatchEntity, qbVendorDisplayName, qbPropertyDisplayName, qbMatchAddress, qbUnitDisplayName, json
qbMappingClash  L43479-43485  function async  calls: fetchTab  tests: qb-owner-customer-email
qbMapEntity  L43489-43521  function async  calls: json, qbMappingClash, qbOwnerDisplayName, qbVendorDisplayName, qbPropertyDisplayName, qbUnitLabel, ensureColumns, updateRow
