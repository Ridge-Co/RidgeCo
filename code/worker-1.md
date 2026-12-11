# worker-1 - worker.js lines 32-5108
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

__makeWOStatus  L32-143  function  tests: wo-en-route, wo-status-ssot
buildVersion  L158-165  function  tests: build-version-stamp, ops-queue-upgrade, queue-v2
buildVersionJson  L166-175  function  calls: buildVersion, reportFailure, json  tests: build-version-stamp
withTenantStopNote  L184-187  function  tests: fix-check, sms-cost-d16, tenant-stop-note
withWelcomeRatesNote  L190-193  function  tests: tenant-stop-note
isStaging  L215-219  function  tests: cron-read-throttle, door-watchdog, fi-urgent-send, fix-check (+14)
_hubWorkerCore.fetch  L222-1473  method async  routes: 683 (see routes.md)  tabs: Attachments, Deliveries, Insp_Availability_Rules, Insp_Blackouts, Insp_Open_Blocks, Insp_Properties, Insp_Units, Invoices, Keys, Keys_History, Master_Key_Holders, Master_Keys, Materials, Notification_Queue, Owner_Users, Owners, Properties, Receipts, Returns, SMS_Logs, Tenants, Time_Entries, Trash_Properties, Troubleshooting_Cache, Units, Vendor_Bills, Vendor_Requests, Vendors, WO_Snippets, WO_Templates, Wishlist, Work_Orders  calls: __meterReqEnv, isStaging, tasksRoute, deliveryShortRedirect, applyStagingQbTradeMap, alertPushTokenOk, deliveryVerifyIdToken, json, deliveryAuthAlert, uiTestWindowOpen, schedAuthCheck, verifySessionToken (+639)  tests: build-index, config-redaction, portal-money-firewall, slice
_hubWorkerCore.scheduled  L1479-1484  method async  calls: isStaging, __cronEnv, schedUnexpectedCloudflareCron  tests: config-redaction
ReadMeterStore.constructor  L1492-1492  class-method  tests: read-meter-rollup
ReadMeterStore.fetch  L1493-1520  class-method async  tests: activity-log, quota-digest, read-meter-rollup
ReadMeterStore._fold  L1524-1549  class-method async
ReadMeterStore._prune  L1550-1559  class-method async
__actEq  L1578-1583  function  tests: activity-log
activityViaFromToken  L1585-1590  function  calls: __actEq  tests: activity-log
activityNormalizePath  L1591-1593  function  tests: activity-log
activityLooksLikeId  L1594-1597  function  tests: activity-log
activityEntityFrom  L1599-1607  function  calls: activityLooksLikeId  tests: activity-log
activityRowFor  L1609-1627  function  calls: activityNormalizePath, activityLooksLikeId  tests: activity-log
__activityFault  L1629-1638  function async  calls: reportFailure  tests: activity-log
__activityStub  L1639-1642  function  tests: activity-log
activityBufferPush  L1643-1651  function async  calls: __activityStub, __activityFault  tests: activity-log
ActivityBuffer.constructor  L1655-1655  class-method
ActivityBuffer.fetch  L1656-1689  class-method async  calls: safeJson  tests: activity-log
schedRunActivityFlush  L1692-1736  function async  tabs: Activity_Log  calls: __activityStub, __activityFault, fetchConfig, ensureTab, ensureColumns, sheetsRequest  tests: activity-log
tasksJson  L1746-1746  function
tasksStub  L1747-1747  function
tasksCall  L1748-1755  function async  calls: tasksStub
tasksRoute  L1756-1795  function async  calls: tasksStub, reportFailure, tasksJson, gmailSendEmail
tasksDailyStep  L1796-1799  function async  calls: tasksStub, tasksCall  tests: scheduler
tasksWatchStep  L1800-1812  function async  calls: tasksStub, tasksCall, reportFailure  tests: scheduler
getEntitiesFeed  L1837-1852  function async  tabs: Properties  calls: fetchTab, json, buildAddressAliases
buildAddressAliases  L1857-1874  function
checkPinLockout  L1878-1893  function async  tabs: PIN_Lockout  calls: sheetsRequest, softFail  tests: auth-session-pin-failure-reports
recordPinFailure  L1895-1918  function async  tabs: PIN_Lockout  calls: sheetsRequest, col, softFail  tests: auth-session-pin-failure-reports
clearPinLockout  L1920-1935  function async  tabs: PIN_Lockout  calls: sheetsRequest, col, softFail  tests: auth-session-pin-failure-reports
demoTrue  L1959-1959  function  tests: demo-guard, demo-hub-screen, demo-seed, demo-slots (+3)
demoEmailKey  L1960-1960  function  tests: demo-guard
demoEmailList  L1961-1961  function  tests: demo-guard
demoBuildRegistry  L1963-1987  function  tabs: Owners, Tenants  calls: demoTrue, normalizePhone, demoEmailList  tests: demo-guard
demoRefersToDemo  L1989-1996  function  tests: demo-guard
demoGuardDecide  L1999-2014  function  calls: demoRefersToDemo  tests: demo-guard
demoRegistry  L2015-2025  function async  tabs: Owners, Properties, Tenants, Work_Orders  calls: fetchTabs, isMissingTabError, fetchTab, demoBuildRegistry
demoBlockLog  L2026-2029  function async  calls: logTelemetry
demoGuardSend  L2031-2059  function async  calls: demoRegistry, smsIsOwnNumber, fetchConfig, demoBlockLog, demoGuardDecide, invalidateTabCache, fetchTab, updateRowVerified  tests: demo-guard, wo-combine, wo-duplicate, wo-split
demoGuardEmail  L2060-2063  function async  calls: demoEmailList, demoGuardSend  tests: demo-guard, insp-billing
demoFixture  L2077-2092  function  tests: demo-seed, demo-slots
demoParseName  L2094-2099  function  tests: demo-slots
demoIso  L2100-2100  function
demoSlotState  L2102-2109  function  calls: demoTrue  tests: demo-slots
demoSweepReason  L2111-2121  function  calls: demoTrue, demoSlotState  tests: demo-slots
demoTokenClaim  L2122-2122  function  calls: demoTrue  tests: demo-slots, portal-admin-view
demoIsDemoRow  L2126-2131  function  calls: demoTrue  tests: demo-hub-screen, repeat-units, wo-void
demoHide  L2132-2132  function  calls: demoIsDemoRow  tests: demo-hub-screen, digest-soft-failure, repeat-units, wo-void
demoTelemetry  L2133-2136  function async  calls: logTelemetry
demoAppendRows  L2139-2158  function async  calls: sheetsRequest, idColIndex, invalidateTabCache, fetchTab
demoDeleteRows  L2160-2180  function async  calls: sheetsRequest, isMissingTabError, idColIndex, invalidateTabCache, fetchTab  tests: demo-slots
demoReadSlots  L2181-2189  function async  tabs: Owners, Properties, Tenants, Units  calls: fetchTabs, demoTrue
demoEnsureColumns  L2190-2190  function async  calls: ensureColumns
demoEnsureSlot  L2192-2201  function async  tabs: Owners, Properties, Tenants, Units  calls: demoEnsureColumns, demoFixture, demoAppendRows, ensureColumns
demoWipeSlotData  L2203-2212  function async  tabs: Attachments, Work_Orders  calls: fetchTab, demoDeleteRows
demoSeedRows  L2220-2242  function  tests: demo-seed
demoSeedSlot  L2244-2250  function async  tabs: Attachments, Work_Orders  calls: ensureColumns, demoSeedRows, demoAppendRows
demoResetSlot  L2252-2268  function async  tabs: Owners, Tenants  calls: demoFixture, demoReadSlots, updateRowVerified, demoWipeSlotData, demoTelemetry, demoSeedSlot
demoSlotSummary  L2269-2275  function  calls: demoSlotState, demoTrue
demoListSlots  L2276-2276  function async  calls: json, demoReadSlots, demoSlotSummary
demoTestText  L2297-2314  function  calls: woJobLabel, formatUnitLabel, propUnitText
demoTestRow  L2316-2324  function async  calls: json, invalidateTabCache, fetchTab, demoTrue
demoTestStatus  L2325-2335  function async  calls: demoTestRow, json, demoTelemetry
demoTestSend  L2336-2377  function async  tabs: Properties, Units, Work_Orders  calls: demoTelemetry, json, demoTestRow, normalizePhone, fetchTabs, demoTrue, demoTestText, smsGatedSend, invalidateTabCache, fetchTab
demoAddProspect  L2378-2408  function async  tabs: Owners, Tenants  calls: demoParseName, json, normalizePhone, demoEmailKey, demoSweep, demoReadSlots, demoTrue, demoSlotState, demoSlotSummary, demoEnsureSlot, demoWipeSlotData, demoSeedSlot (+6)
demoResetEndpoint  L2409-2413  function async  calls: json, demoResetSlot
demoConvert  L2416-2453  function async  tabs: Owners  calls: json, demoReadSlots, demoTrue, ensureColumns, ooPinHolders, ownerPinPropose, addRow, invalidateTabCache, fetchTab, normalizePhone, updateRowVerified, qbOwnerDisplayName (+4)
demoSweep  L2455-2464  function async  calls: demoReadSlots, demoSweepReason, demoResetSlot  tests: demo-slots, scheduler
demoLoginGate  L2466-2490  function async  calls: demoTrue, json, invalidateTabCache, fetchTab, demoFixture, demoIso, updateRowVerified, demoTelemetry
demoSessionDenied  L2492-2506  function async  calls: json, fetchTab, demoTrue, demoTelemetry
demoTenantWriteDenied  L2508-2526  function async  tabs: Properties, Units, Work_Orders  calls: logTelemetry, json, fetchTabs, demoTrue, findWO
smsSendVerdict  L2531-2539  function  tests: portal-access
portalAccessStatus  L2543-2564  function  calls: ms, T  tests: portal-access
stampPortalLogin  L2567-2578  function async  calls: ensureColumns, updateRowVerified, logTelemetry  tests: portal-access
stampPortalActivity  L2587-2605  function async  calls: fetchTab, ensureColumns, updateRowVerified, logTelemetry  tests: portal-evidence, vendor-admin-view
portalEvidenceFromRecords  L2611-2655  function  tests: portal-evidence
stampPinSend  L2658-2673  function async  calls: ensureColumns, fetchTab, updateRowVerified, logTelemetry
portalAccessList  L2677-2700  function async  tabs: Owner_Users, Owners, Tenants, Vendors  calls: fetchConfig, fetchTabs, demoHide, portalAccessStatus, json
portalBackfillPlan  L2705-2738  function async  tabs: Estimates, Receipts, SMS_Logs, Tenants, Time_Entries, Vendors, WO_Audit, Work_Orders  calls: fetchTab, fetchTabs, portalEvidenceFromRecords
portalBackfillPreview  L2739-2742  function async  calls: portalBackfillPlan, json
portalBackfillApply  L2743-2768  function async  calls: portalBackfillPlan, ensureColumns, sheetsRequest, idColIndex, col, invalidateTabCache, logTelemetry, json
pinLookup  L2770-2785  function async  calls: json, checkPinLockout, recordPinFailure, clearPinLockout, stampPortalLogin
tenantByPin  L2789-2811  function async  tabs: Tenants  calls: json, pinLookup, fetchTab, demoLoginGate, tenantSessionFields, makeSessionToken, demoTokenClaim, demoTrue
tenantSessionFields  L2813-2836  function async  tabs: Owners, Properties, Units  calls: fetchTabs, fetchConfig, resolveTenantWOAccess, intakeOn  tests: intake-guided, portal-admin-view, tenant-insurance
tenantSessionRefresh  L2844-2872  function async  tabs: Owners, Properties, Tenants, Units  calls: json, fetchTabs, fetchConfig, resolveTenantWOAccess, intakeOn
ownerByPin  L2874-2907  function async  tabs: Owner_Users, Owners  calls: json, pinLookup, fetchTabs, makeSessionToken, demoTrue, demoLoginGate, ownerSessionFields, demoTokenClaim
ownerSessionFields  L2909-2915  function  tests: portal-admin-view
adminPortalViewSession  L2921-2960  function async  tabs: Owners, Tenants  calls: json, safeJson, fetchTab, tenantSessionFields, demoTrue, makeSessionToken, demoTokenClaim, ownerSessionFields  tests: portal-admin-view
getOwnerUsers  L2962-2967  function async  tabs: Owner_Users  calls: json, fetchTab
logVendorContactChange  L2973-2982  function async  tabs: Vendor_Contact_History  calls: ensureTab, addRow
vendorUpdateContact  L2990-3031  function async  tabs: Vendors  calls: json, fetchTab, normalizePhone, logVendorContactChange, updateRow
vendorByPin  L3033-3046  function async  tabs: Vendors  calls: json, pinLookup, fetchTab, vendorSessionFields, makeSessionToken
vendorSessionFields  L3049-3064  function  tests: vendor-admin-view
adminVendorViewSession  L3076-3096  function async  tabs: Vendors  calls: json, safeJson, fetchTab, vendorSessionFields, makeSessionToken  tests: vendor-admin-view
keysByProperty  L3099-3104  function async  tabs: Keys  calls: json, fetchTab
keysByUnit  L3106-3117  function async  tabs: Keys  calls: json, fetchTab
getWOLockboxes  L3119-3215  function  tests: access-code-visibility
updateKeyWithHistory  L3217-3238  function async  tabs: Keys, Keys_History  calls: fetchTab, json, sheetsRequest, nextSafeId, ensureColumns, updateRow
tenantCanSeeWO  L3257-3265  function  calls: isBackgroundWO  tests: attachments-scope, wo-duplicate, wo-similar, wo-status-ssot
attachmentScopeAllows  L3267-3285  function  calls: tenantCanSeeWO, isHiddenBidCopy  tests: attachments-scope, session-identity
sessionIdentityMismatch  L3306-3319  function  tests: session-identity, wo-max-price
denySessionIdentity  L3321-3324  function async  calls: logTelemetry, json  tests: session-identity
woKeyedReadDenied  L3327-3334  function async  tabs: Properties, Tenants, Work_Orders  calls: fetchTabs, attachmentScopeAllows, findWO, logTelemetry, json
ownerWriteScopeDenied  L3349-3381  function async  tabs: Properties, Tenants, Units, Work_Orders  calls: logTelemetry, json, fetchTabs, attachmentScopeAllows, findWO  tests: owner-write-scope
vendorOwnsWO  L3405-3408  function  tests: wo-en-route
vendorWriteDeny  L3409-3412  function async  calls: logTelemetry, json  tests: wo-en-route
vendorWriteScopeDenied  L3414-3445  function async  tabs: Work_Orders  calls: vendorWriteDeny, fetchTab, vendorOwnsWO, findWO  tests: vendor-write-scope, wo-en-route
getAttachments  L3447-3470  function async  tabs: Attachments, Properties, Tenants, Work_Orders  calls: json, fetchTab, fetchTabs, attachmentScopeAllows, findWO, logTelemetry, ownerPick, scrubPortalMoney  tests: attachments-scope, owner-write-scope, portal-money-firewall, session-identity
viewInternalFile  L3481-3515  function async  tabs: Attachments, Properties, Tenants, Work_Orders  calls: json, fetchTab, fetchTabs, attachmentScopeAllows, findWO, logTelemetry, getAccessToken, fileViewError
fileViewError  L3520-3524  function async  calls: logTelemetry, json
viewOwnerReceiptFile  L3543-3571  function async  tabs: Attachments, Properties, Work_Orders  calls: json, fetchTab, fetchTabs, findWO, getAccessToken, fileViewError
selfTestVendorFileView  L3584-3607  function async  calls: json, viewInternalFile
listAttachments  L3609-3615  function async  tabs: Attachments  calls: fetchTab, json
handlePhotoUploadClean  L3619-3698  function async  tabs: Attachments  calls: json, getAccessToken, findOrCreateFolder, uploadFileToDrive, driveShareAnyone, logTelemetry, ensureColumns, addRow, updateWOField  tests: photo-markup
isTenantCurrent  L3705-3721  function  tests: access-code-visibility, fix-check, tenant-dispatch-multi-tenant-unit, tenant-dispatch-whole-property (+5)
formatUnitLabel  L3732-3736  function  tests: buildium-notice-intake, estimate-sms, fix-check, intake-guided (+8)
currentTenantForDispatch  L3747-3754  function  calls: isTenantCurrent  tests: tenant-dispatch-multi-tenant-unit, tenant-dispatch-whole-property, tenant-privacy, wo-combine (+2)
tenantsForDispatch  L3775-3787  function  tests: fix-check, tenant-dispatch-multi-tenant-unit, wo-combine, wo-duplicate (+3)
isBackgroundWO  L3797-3810  function  tests: attachments-scope, tenant-roster, wo-combine, wo-duplicate (+2)
isTenantNotifiable  L3812-3819  function  calls: isTenantCurrent, isBackgroundWO  tests: wo-combine, wo-duplicate, wo-en-route, wo-split (+1)
roundUpTo15  L3821-3821  function
parseIdList  L3825-3830  function  tests: time-to-bill
linkTimeEntriesToBill  L3835-3852  function async  tabs: Time_Entries  calls: parseIdList, ensureColumns, fetchTab, updateRow  tests: time-to-bill
listTimeEntries  L3854-3887  function async  tabs: Time_Entries, Vendor_Bills  calls: json, fetchTab, invoiceV2OldBillFor, softFail  tests: time-to-bill, wo-split
listBilledReceipts  L3893-3920  function async  tabs: Invoice_Review, Receipts, Vendor_Bills  calls: json, fetchTab, parseIdList, scopeCoveringSignatureForWO  tests: withdraw-approval
listReceipts  L3922-3938  function async  tabs: Receipts  calls: json, fetchTab, receiptIsNonBilling, invoiceV2SharedReceiptWarnings, softFail  tests: receipt-customer-card-nonbilling, withdraw-approval
receiptIsNonBilling  L3955-3960  function  tests: receipt-customer-card-nonbilling, scope-rc-materials
nonBillingReceiptIdsAmong  L3963-3968  function async  tabs: Receipts  calls: fetchTab, receiptIsNonBilling  tests: receipt-customer-card-nonbilling
addReceipt  L3969-4045  function async  tabs: Attachments, Receipts  calls: json, invoiceV2Refuse, findRecentDuplicate, ensureColumns, addRow, softFail, logTelemetry  tests: money-receipts-qb-failure-reports, qb-batch-and-reverse, receipt-attach-only, receipt-customer-card-nonbilling (+5)
_rcNorm  L4060-4060  function  tests: qb-batch-and-reverse, receipt-accuracy-wiring, receipt-customer-card-nonbilling, receipt-duplicate-checker (+9)
_rcPropActive  L4068-4068  function  tests: receipt-accuracy-wiring
matchReceiptCandidates  L4071-4089  function  calls: _rcPropActive, _rcNorm  tests: receipt-accuracy-wiring, receipt-accuracy
matchReceiptProperty  L4090-4093  function  calls: matchReceiptCandidates  tests: receipt-accuracy-wiring, receipt-accuracy, receipt-refund, receipt-suggest-core (+1)
_rcUnitKey  L4096-4100  function  calls: _rcNorm  tests: receipt-accuracy-wiring
receiptUnitHint  L4104-4126  function  calls: _rcUnitKey, _rcNorm  tests: receipt-accuracy-wiring, receipt-accuracy
_rcWoNum  L4132-4132  function  tests: receipt-accuracy-wiring
_rcWoOpenOn  L4133-4140  function  tests: receipt-accuracy-wiring
receiptWORef  L4141-4165  function  calls: _rcWoNum, _rcPropActive, _rcWoOpenOn  tests: receipt-accuracy-wiring
receiptPropertyHint  L4169-4183  function  calls: receiptWORef, matchReceiptCandidates, _rcPropActive, receiptUnitHint  tests: receipt-accuracy-wiring, receipt-accuracy
rankReceiptWOs  L4195-4215  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-accuracy, receipt-refund, receipt-suggest-core (+1)
receiptCardStatus  L4219-4226  function  tests: receipt-accuracy-wiring, receipt-accuracy
receiptCardLast4Strict  L4228-4228  function  tests: receipt-accuracy-wiring, receipt-accuracy
receiptIsVendorInvoice  L4233-4237  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-accuracy
_rcStoreKey  L4244-4248  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
_rcInvKey  L4249-4249  function  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptDupSignals  L4250-4275  function  calls: _rcStoreKey, _rcInvKey  tests: receipt-accuracy-wiring, receipt-accuracy, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptRuleDecision  L4281-4300  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-accuracy, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptIsDuplicate  L4304-4308  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-refund, receipt-suggest-core, receipt-suggest
receiptRefundFindMatches  L4318-4360  function  calls: _rcNorm  tests: receipt-refund
receiptDuplicatesAtProperty  L4372-4392  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-duplicate-checker, receipt-recon-rescan-guard
qbInvoiceCandidatesByDate  L4398-4406  function  tests: receipt-duplicate-checker
receiptSuggestCore  L4415-4490  function  calls: receiptIsVendorInvoice, receiptPropertyHint, receiptCardStatus, rankReceiptWOs, receiptIsDuplicate  tests: receipt-accuracy-wiring, receipt-accuracy, receipt-recon-rescan-guard, receipt-recon-scan-cap (+2)
receiptCustomerCards  L4495-4498  function async  calls: fetchConfig  tests: receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptCardListFromCfg  L4504-4504  function  tests: receipt-accuracy-wiring
receiptCardLabelsFromCfg  L4505-4505  function  calls: parseJsonCell  tests: json-cells-safe-failure-reports, receipt-accuracy-wiring
receiptAccuracyCtx  L4506-4518  function async  tabs: Units  calls: fetchConfig, schedErrText, receiptCardListFromCfg, receiptCardLabelsFromCfg, fetchTab  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptLoadRules  L4521-4525  function async  tabs: Receipt_Rules  calls: ensureTab, fetchTab, isMissingTabError, schedErrText  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptSuggest  L4529-4543  function async  tabs: Properties, Receipts, Work_Orders  calls: receiptAccuracyCtx, fetchTabs, receiptSuggestCore, json  tests: receipt-accuracy-wiring
receiptReconGmailIdFromDescription  L4573-4576  function  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptReconEntrySource  L4582-4584  function  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptReconFindRescanMatches  L4593-4618  function  calls: receiptDupSignals  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap, statement-import
statementLineMatch  L4640-4712  function  calls: _rcNorm  tests: statement-import, statement-judge-wire
statementJudgeEvidence  L4721-4733  function  tests: statement-judge-wire
statementWindowCount  L4734-4754  function  tests: statement-judge-wire
receiptReconScan  L4758-4910  function async  tabs: Properties, Receipt_Recon_Queue, Receipt_Rules, Receipts, Work_Orders  calls: aiCreditCheck, aiCreditPausedJson, fetchConfig, softFail, getAccessToken, ensureTab, ensureColumns, json, fetchTab, receiptReconIsConfigError, aiCreditErrorTextIsOutage, setConfigKey (+22)  tests: money-receipts-qb-failure-reports, receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap (+3)
receiptReconIsConfigError  L4916-4918  function  tests: receipt-accuracy-wiring, receipt-recon-scan-cap, recon-scan-config-error
receiptReconImportStatement  L4930-5070  function async  tabs: Receipt_Recon_Queue, Receipts  calls: json, getAccessToken, driveDownload, statementExtract, aiCreditPausedJson, ensureTab, ensureColumns, fetchTabs, statementLineMatch, statementJudgeEvidence, statementWindowCount, judge (+2)  tests: statement-import, statement-judge-wire
listReceiptReconQueue  L5073-5108  function async  tabs: Receipt_Recon_Queue, Receipts  calls: fetchTab, json, schedErrText, receiptDupSignals, parseJsonCell  tests: money-proposals-qb-link-failure-reports, receipt-accuracy-wiring, receipt-recon-reassign-refund-search
