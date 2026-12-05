# worker-1 - worker.js lines 32-5104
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
tasksWatchStep  L1800-1808  function async  calls: tasksStub, tasksCall, reportFailure  tests: scheduler
getEntitiesFeed  L1833-1848  function async  tabs: Properties  calls: fetchTab, json, buildAddressAliases
buildAddressAliases  L1853-1870  function
checkPinLockout  L1874-1889  function async  tabs: PIN_Lockout  calls: sheetsRequest, softFail  tests: auth-session-pin-failure-reports
recordPinFailure  L1891-1914  function async  tabs: PIN_Lockout  calls: sheetsRequest, col, softFail  tests: auth-session-pin-failure-reports
clearPinLockout  L1916-1931  function async  tabs: PIN_Lockout  calls: sheetsRequest, col, softFail  tests: auth-session-pin-failure-reports
demoTrue  L1955-1955  function  tests: demo-guard, demo-hub-screen, demo-seed, demo-slots (+3)
demoEmailKey  L1956-1956  function  tests: demo-guard
demoEmailList  L1957-1957  function  tests: demo-guard
demoBuildRegistry  L1959-1983  function  tabs: Owners, Tenants  calls: demoTrue, normalizePhone, demoEmailList  tests: demo-guard
demoRefersToDemo  L1985-1992  function  tests: demo-guard
demoGuardDecide  L1995-2010  function  calls: demoRefersToDemo  tests: demo-guard
demoRegistry  L2011-2021  function async  tabs: Owners, Properties, Tenants, Work_Orders  calls: fetchTabs, isMissingTabError, fetchTab, demoBuildRegistry
demoBlockLog  L2022-2025  function async  calls: logTelemetry
demoGuardSend  L2027-2055  function async  calls: demoRegistry, smsIsOwnNumber, fetchConfig, demoBlockLog, demoGuardDecide, invalidateTabCache, fetchTab, updateRowVerified  tests: demo-guard, wo-combine, wo-duplicate, wo-split
demoGuardEmail  L2056-2059  function async  calls: demoEmailList, demoGuardSend  tests: demo-guard, insp-billing
demoFixture  L2073-2088  function  tests: demo-seed, demo-slots
demoParseName  L2090-2095  function  tests: demo-slots
demoIso  L2096-2096  function
demoSlotState  L2098-2105  function  calls: demoTrue  tests: demo-slots
demoSweepReason  L2107-2117  function  calls: demoTrue, demoSlotState  tests: demo-slots
demoTokenClaim  L2118-2118  function  calls: demoTrue  tests: demo-slots, portal-admin-view
demoIsDemoRow  L2122-2127  function  calls: demoTrue  tests: demo-hub-screen, repeat-units, wo-void
demoHide  L2128-2128  function  calls: demoIsDemoRow  tests: demo-hub-screen, digest-soft-failure, repeat-units, wo-void
demoTelemetry  L2129-2132  function async  calls: logTelemetry
demoAppendRows  L2135-2154  function async  calls: sheetsRequest, idColIndex, invalidateTabCache, fetchTab
demoDeleteRows  L2156-2176  function async  calls: sheetsRequest, isMissingTabError, idColIndex, invalidateTabCache, fetchTab  tests: demo-slots
demoReadSlots  L2177-2185  function async  tabs: Owners, Properties, Tenants, Units  calls: fetchTabs, demoTrue
demoEnsureColumns  L2186-2186  function async  calls: ensureColumns
demoEnsureSlot  L2188-2197  function async  tabs: Owners, Properties, Tenants, Units  calls: demoEnsureColumns, demoFixture, demoAppendRows, ensureColumns
demoWipeSlotData  L2199-2208  function async  tabs: Attachments, Work_Orders  calls: fetchTab, demoDeleteRows
demoSeedRows  L2216-2238  function  tests: demo-seed
demoSeedSlot  L2240-2246  function async  tabs: Attachments, Work_Orders  calls: ensureColumns, demoSeedRows, demoAppendRows
demoResetSlot  L2248-2264  function async  tabs: Owners, Tenants  calls: demoFixture, demoReadSlots, updateRowVerified, demoWipeSlotData, demoTelemetry, demoSeedSlot
demoSlotSummary  L2265-2271  function  calls: demoSlotState, demoTrue
demoListSlots  L2272-2272  function async  calls: json, demoReadSlots, demoSlotSummary
demoTestText  L2293-2310  function  calls: woJobLabel, formatUnitLabel, propUnitText
demoTestRow  L2312-2320  function async  calls: json, invalidateTabCache, fetchTab, demoTrue
demoTestStatus  L2321-2331  function async  calls: demoTestRow, json, demoTelemetry
demoTestSend  L2332-2373  function async  tabs: Properties, Units, Work_Orders  calls: demoTelemetry, json, demoTestRow, normalizePhone, fetchTabs, demoTrue, demoTestText, smsGatedSend, invalidateTabCache, fetchTab
demoAddProspect  L2374-2404  function async  tabs: Owners, Tenants  calls: demoParseName, json, normalizePhone, demoEmailKey, demoSweep, demoReadSlots, demoTrue, demoSlotState, demoSlotSummary, demoEnsureSlot, demoWipeSlotData, demoSeedSlot (+6)
demoResetEndpoint  L2405-2409  function async  calls: json, demoResetSlot
demoConvert  L2412-2449  function async  tabs: Owners  calls: json, demoReadSlots, demoTrue, ensureColumns, ooPinHolders, ownerPinPropose, addRow, invalidateTabCache, fetchTab, normalizePhone, updateRowVerified, qbOwnerDisplayName (+4)
demoSweep  L2451-2460  function async  calls: demoReadSlots, demoSweepReason, demoResetSlot  tests: demo-slots, scheduler
demoLoginGate  L2462-2486  function async  calls: demoTrue, json, invalidateTabCache, fetchTab, demoFixture, demoIso, updateRowVerified, demoTelemetry
demoSessionDenied  L2488-2502  function async  calls: json, fetchTab, demoTrue, demoTelemetry
demoTenantWriteDenied  L2504-2522  function async  tabs: Properties, Units, Work_Orders  calls: logTelemetry, json, fetchTabs, demoTrue, findWO
smsSendVerdict  L2527-2535  function  tests: portal-access
portalAccessStatus  L2539-2560  function  calls: ms, T  tests: portal-access
stampPortalLogin  L2563-2574  function async  calls: ensureColumns, updateRowVerified, logTelemetry  tests: portal-access
stampPortalActivity  L2583-2601  function async  calls: fetchTab, ensureColumns, updateRowVerified, logTelemetry  tests: portal-evidence, vendor-admin-view
portalEvidenceFromRecords  L2607-2651  function  tests: portal-evidence
stampPinSend  L2654-2669  function async  calls: ensureColumns, fetchTab, updateRowVerified, logTelemetry
portalAccessList  L2673-2696  function async  tabs: Owner_Users, Owners, Tenants, Vendors  calls: fetchConfig, fetchTabs, demoHide, portalAccessStatus, json
portalBackfillPlan  L2701-2734  function async  tabs: Estimates, Receipts, SMS_Logs, Tenants, Time_Entries, Vendors, WO_Audit, Work_Orders  calls: fetchTab, fetchTabs, portalEvidenceFromRecords
portalBackfillPreview  L2735-2738  function async  calls: portalBackfillPlan, json
portalBackfillApply  L2739-2764  function async  calls: portalBackfillPlan, ensureColumns, sheetsRequest, idColIndex, col, invalidateTabCache, logTelemetry, json
pinLookup  L2766-2781  function async  calls: json, checkPinLockout, recordPinFailure, clearPinLockout, stampPortalLogin
tenantByPin  L2785-2807  function async  tabs: Tenants  calls: json, pinLookup, fetchTab, demoLoginGate, tenantSessionFields, makeSessionToken, demoTokenClaim, demoTrue
tenantSessionFields  L2809-2832  function async  tabs: Owners, Properties, Units  calls: fetchTabs, fetchConfig, resolveTenantWOAccess, intakeOn  tests: intake-guided, portal-admin-view, tenant-insurance
tenantSessionRefresh  L2840-2868  function async  tabs: Owners, Properties, Tenants, Units  calls: json, fetchTabs, fetchConfig, resolveTenantWOAccess, intakeOn
ownerByPin  L2870-2903  function async  tabs: Owner_Users, Owners  calls: json, pinLookup, fetchTabs, makeSessionToken, demoTrue, demoLoginGate, ownerSessionFields, demoTokenClaim
ownerSessionFields  L2905-2911  function  tests: portal-admin-view
adminPortalViewSession  L2917-2956  function async  tabs: Owners, Tenants  calls: json, safeJson, fetchTab, tenantSessionFields, demoTrue, makeSessionToken, demoTokenClaim, ownerSessionFields  tests: portal-admin-view
getOwnerUsers  L2958-2963  function async  tabs: Owner_Users  calls: json, fetchTab
logVendorContactChange  L2969-2978  function async  tabs: Vendor_Contact_History  calls: ensureTab, addRow
vendorUpdateContact  L2986-3027  function async  tabs: Vendors  calls: json, fetchTab, normalizePhone, logVendorContactChange, updateRow
vendorByPin  L3029-3042  function async  tabs: Vendors  calls: json, pinLookup, fetchTab, vendorSessionFields, makeSessionToken
vendorSessionFields  L3045-3060  function  tests: vendor-admin-view
adminVendorViewSession  L3072-3092  function async  tabs: Vendors  calls: json, safeJson, fetchTab, vendorSessionFields, makeSessionToken  tests: vendor-admin-view
keysByProperty  L3095-3100  function async  tabs: Keys  calls: json, fetchTab
keysByUnit  L3102-3113  function async  tabs: Keys  calls: json, fetchTab
getWOLockboxes  L3115-3211  function  tests: access-code-visibility
updateKeyWithHistory  L3213-3234  function async  tabs: Keys, Keys_History  calls: fetchTab, json, sheetsRequest, nextSafeId, ensureColumns, updateRow
tenantCanSeeWO  L3253-3261  function  calls: isBackgroundWO  tests: attachments-scope, wo-duplicate, wo-similar, wo-status-ssot
attachmentScopeAllows  L3263-3281  function  calls: tenantCanSeeWO, isHiddenBidCopy  tests: attachments-scope, session-identity
sessionIdentityMismatch  L3302-3315  function  tests: session-identity, wo-max-price
denySessionIdentity  L3317-3320  function async  calls: logTelemetry, json  tests: session-identity
woKeyedReadDenied  L3323-3330  function async  tabs: Properties, Tenants, Work_Orders  calls: fetchTabs, attachmentScopeAllows, findWO, logTelemetry, json
ownerWriteScopeDenied  L3345-3377  function async  tabs: Properties, Tenants, Units, Work_Orders  calls: logTelemetry, json, fetchTabs, attachmentScopeAllows, findWO  tests: owner-write-scope
vendorOwnsWO  L3401-3404  function  tests: wo-en-route
vendorWriteDeny  L3405-3408  function async  calls: logTelemetry, json  tests: wo-en-route
vendorWriteScopeDenied  L3410-3441  function async  tabs: Work_Orders  calls: vendorWriteDeny, fetchTab, vendorOwnsWO, findWO  tests: vendor-write-scope, wo-en-route
getAttachments  L3443-3466  function async  tabs: Attachments, Properties, Tenants, Work_Orders  calls: json, fetchTab, fetchTabs, attachmentScopeAllows, findWO, logTelemetry, ownerPick, scrubPortalMoney  tests: attachments-scope, owner-write-scope, portal-money-firewall, session-identity
viewInternalFile  L3477-3511  function async  tabs: Attachments, Properties, Tenants, Work_Orders  calls: json, fetchTab, fetchTabs, attachmentScopeAllows, findWO, logTelemetry, getAccessToken, fileViewError
fileViewError  L3516-3520  function async  calls: logTelemetry, json
viewOwnerReceiptFile  L3539-3567  function async  tabs: Attachments, Properties, Work_Orders  calls: json, fetchTab, fetchTabs, findWO, getAccessToken, fileViewError
selfTestVendorFileView  L3580-3603  function async  calls: json, viewInternalFile
listAttachments  L3605-3611  function async  tabs: Attachments  calls: fetchTab, json
handlePhotoUploadClean  L3615-3694  function async  tabs: Attachments  calls: json, getAccessToken, findOrCreateFolder, uploadFileToDrive, driveShareAnyone, logTelemetry, ensureColumns, addRow, updateWOField  tests: photo-markup
isTenantCurrent  L3701-3717  function  tests: access-code-visibility, fix-check, tenant-dispatch-multi-tenant-unit, tenant-dispatch-whole-property (+5)
formatUnitLabel  L3728-3732  function  tests: buildium-notice-intake, estimate-sms, fix-check, intake-guided (+8)
currentTenantForDispatch  L3743-3750  function  calls: isTenantCurrent  tests: tenant-dispatch-multi-tenant-unit, tenant-dispatch-whole-property, tenant-privacy, wo-combine (+2)
tenantsForDispatch  L3771-3783  function  tests: fix-check, tenant-dispatch-multi-tenant-unit, wo-combine, wo-duplicate (+3)
isBackgroundWO  L3793-3806  function  tests: attachments-scope, tenant-roster, wo-combine, wo-duplicate (+2)
isTenantNotifiable  L3808-3815  function  calls: isTenantCurrent, isBackgroundWO  tests: wo-combine, wo-duplicate, wo-en-route, wo-split (+1)
roundUpTo15  L3817-3817  function
parseIdList  L3821-3826  function  tests: time-to-bill
linkTimeEntriesToBill  L3831-3848  function async  tabs: Time_Entries  calls: parseIdList, ensureColumns, fetchTab, updateRow  tests: time-to-bill
listTimeEntries  L3850-3883  function async  tabs: Time_Entries, Vendor_Bills  calls: json, fetchTab, invoiceV2OldBillFor, softFail  tests: time-to-bill, wo-split
listBilledReceipts  L3889-3916  function async  tabs: Invoice_Review, Receipts, Vendor_Bills  calls: json, fetchTab, parseIdList, scopeCoveringSignatureForWO  tests: withdraw-approval
listReceipts  L3918-3934  function async  tabs: Receipts  calls: json, fetchTab, receiptIsNonBilling, invoiceV2SharedReceiptWarnings, softFail  tests: receipt-customer-card-nonbilling, withdraw-approval
receiptIsNonBilling  L3951-3956  function  tests: receipt-customer-card-nonbilling, scope-rc-materials
nonBillingReceiptIdsAmong  L3959-3964  function async  tabs: Receipts  calls: fetchTab, receiptIsNonBilling  tests: receipt-customer-card-nonbilling
addReceipt  L3965-4041  function async  tabs: Attachments, Receipts  calls: json, invoiceV2Refuse, findRecentDuplicate, ensureColumns, addRow, softFail, logTelemetry  tests: money-receipts-qb-failure-reports, qb-batch-and-reverse, receipt-attach-only, receipt-customer-card-nonbilling (+5)
_rcNorm  L4056-4056  function  tests: qb-batch-and-reverse, receipt-accuracy-wiring, receipt-customer-card-nonbilling, receipt-duplicate-checker (+9)
_rcPropActive  L4064-4064  function  tests: receipt-accuracy-wiring
matchReceiptCandidates  L4067-4085  function  calls: _rcPropActive, _rcNorm  tests: receipt-accuracy-wiring, receipt-accuracy
matchReceiptProperty  L4086-4089  function  calls: matchReceiptCandidates  tests: receipt-accuracy-wiring, receipt-accuracy, receipt-refund, receipt-suggest-core (+1)
_rcUnitKey  L4092-4096  function  calls: _rcNorm  tests: receipt-accuracy-wiring
receiptUnitHint  L4100-4122  function  calls: _rcUnitKey, _rcNorm  tests: receipt-accuracy-wiring, receipt-accuracy
_rcWoNum  L4128-4128  function  tests: receipt-accuracy-wiring
_rcWoOpenOn  L4129-4136  function  tests: receipt-accuracy-wiring
receiptWORef  L4137-4161  function  calls: _rcWoNum, _rcPropActive, _rcWoOpenOn  tests: receipt-accuracy-wiring
receiptPropertyHint  L4165-4179  function  calls: receiptWORef, matchReceiptCandidates, _rcPropActive, receiptUnitHint  tests: receipt-accuracy-wiring, receipt-accuracy
rankReceiptWOs  L4191-4211  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-accuracy, receipt-refund, receipt-suggest-core (+1)
receiptCardStatus  L4215-4222  function  tests: receipt-accuracy-wiring, receipt-accuracy
receiptCardLast4Strict  L4224-4224  function  tests: receipt-accuracy-wiring, receipt-accuracy
receiptIsVendorInvoice  L4229-4233  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-accuracy
_rcStoreKey  L4240-4244  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
_rcInvKey  L4245-4245  function  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptDupSignals  L4246-4271  function  calls: _rcStoreKey, _rcInvKey  tests: receipt-accuracy-wiring, receipt-accuracy, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptRuleDecision  L4277-4296  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-accuracy, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptIsDuplicate  L4300-4304  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-refund, receipt-suggest-core, receipt-suggest
receiptRefundFindMatches  L4314-4356  function  calls: _rcNorm  tests: receipt-refund
receiptDuplicatesAtProperty  L4368-4388  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-duplicate-checker, receipt-recon-rescan-guard
qbInvoiceCandidatesByDate  L4394-4402  function  tests: receipt-duplicate-checker
receiptSuggestCore  L4411-4486  function  calls: receiptIsVendorInvoice, receiptPropertyHint, receiptCardStatus, rankReceiptWOs, receiptIsDuplicate  tests: receipt-accuracy-wiring, receipt-accuracy, receipt-recon-rescan-guard, receipt-recon-scan-cap (+2)
receiptCustomerCards  L4491-4494  function async  calls: fetchConfig  tests: receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptCardListFromCfg  L4500-4500  function  tests: receipt-accuracy-wiring
receiptCardLabelsFromCfg  L4501-4501  function  calls: parseJsonCell  tests: json-cells-safe-failure-reports, receipt-accuracy-wiring
receiptAccuracyCtx  L4502-4514  function async  tabs: Units  calls: fetchConfig, schedErrText, receiptCardListFromCfg, receiptCardLabelsFromCfg, fetchTab  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptLoadRules  L4517-4521  function async  tabs: Receipt_Rules  calls: ensureTab, fetchTab, isMissingTabError, schedErrText  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptSuggest  L4525-4539  function async  tabs: Properties, Receipts, Work_Orders  calls: receiptAccuracyCtx, fetchTabs, receiptSuggestCore, json  tests: receipt-accuracy-wiring
receiptReconGmailIdFromDescription  L4569-4572  function  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptReconEntrySource  L4578-4580  function  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptReconFindRescanMatches  L4589-4614  function  calls: receiptDupSignals  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap, statement-import
statementLineMatch  L4636-4708  function  calls: _rcNorm  tests: statement-import, statement-judge-wire
statementJudgeEvidence  L4717-4729  function  tests: statement-judge-wire
statementWindowCount  L4730-4750  function  tests: statement-judge-wire
receiptReconScan  L4754-4906  function async  tabs: Properties, Receipt_Recon_Queue, Receipt_Rules, Receipts, Work_Orders  calls: aiCreditCheck, aiCreditPausedJson, fetchConfig, softFail, getAccessToken, ensureTab, ensureColumns, json, fetchTab, receiptReconIsConfigError, aiCreditErrorTextIsOutage, setConfigKey (+22)  tests: money-receipts-qb-failure-reports, receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap (+3)
receiptReconIsConfigError  L4912-4914  function  tests: receipt-accuracy-wiring, receipt-recon-scan-cap, recon-scan-config-error
receiptReconImportStatement  L4926-5066  function async  tabs: Receipt_Recon_Queue, Receipts  calls: json, getAccessToken, driveDownload, statementExtract, aiCreditPausedJson, ensureTab, ensureColumns, fetchTabs, statementLineMatch, statementJudgeEvidence, statementWindowCount, judge (+2)  tests: statement-import, statement-judge-wire
listReceiptReconQueue  L5069-5104  function async  tabs: Receipt_Recon_Queue, Receipts  calls: fetchTab, json, schedErrText, receiptDupSignals, parseJsonCell  tests: money-proposals-qb-link-failure-reports, receipt-accuracy-wiring, receipt-recon-reassign-refund-search
