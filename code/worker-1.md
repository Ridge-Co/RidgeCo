# worker-1 - worker.js lines 32-4854
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

__makeWOStatus  L32-143  function  tests: wo-en-route, wo-status-ssot
buildVersion  L158-165  function  tests: build-version-stamp, deploy-gate, ops-queue-upgrade, queue-v2
buildVersionJson  L166-175  function  calls: buildVersion, reportFailure, json  tests: build-version-stamp
withTenantStopNote  L184-187  function  tests: fix-check, sms-cost-d16, tenant-stop-note
withWelcomeRatesNote  L190-193  function  tests: tenant-stop-note
isStaging  L215-219  function  tests: asset-seed-delivery, cron-read-throttle, door-watchdog, fi-urgent-send (+15)
_hubWorkerCore.fetch  L222-1522  method async  routes: 721 (see routes.md)  tabs: Attachments, Insp_Availability_Rules, Insp_Blackouts, Insp_Open_Blocks, Insp_Properties, Insp_Units, Invoices, Keys, Keys_History, Master_Key_Holders, Master_Keys, Materials, Notification_Queue, Owner_Users, Owners, Properties, Receipts, Returns, SMS_Logs, Tenants, Time_Entries, Trash_Properties, Troubleshooting_Cache, Units, Vendor_Bills, Vendor_Requests, Vendors, WO_Snippets, WO_Templates, Wishlist, Work_Orders  calls: __meterReqEnv, isStaging, crewPublic, tasksRoute, deliveryShortRedirect, applyStagingQbTradeMap, alertPushTokenOk, deliveryVerifyIdToken, json, deliveryAuthAlert, uiTestWindowOpen, schedAuthCheck (+683)  tests: build-index, config-redaction, portal-money-firewall, slice
_hubWorkerCore.scheduled  L1528-1533  method async  calls: isStaging, __cronEnv, schedUnexpectedCloudflareCron  tests: config-redaction
ReadMeterStore.constructor  L1541-1541  class-method  tests: read-meter-rollup
ReadMeterStore.fetch  L1542-1569  class-method async  tests: activity-log, quota-digest, read-meter-rollup, workflow-trial
ReadMeterStore._fold  L1573-1598  class-method async  calls: etDate
ReadMeterStore._prune  L1599-1608  class-method async
workflowTrialStagingOnly  L1616-1619  function  calls: json  tests: workflow-trial
workflowTrialStart  L1620-1634  function async  calls: workflowTrialStagingOnly, logTelemetry, json  tests: workflow-trial
workflowTrialStatus  L1635-1646  function async  calls: workflowTrialStagingOnly, json  tests: workflow-trial
workflowTrialReport  L1647-1663  function async  calls: workflowTrialStagingOnly, json, logTelemetry, schedErrText  tests: workflow-trial
__actEq  L1681-1686  function  tests: activity-log
activityViaFromToken  L1688-1693  function  calls: __actEq  tests: activity-log
activityNormalizePath  L1694-1696  function  tests: activity-log
activityLooksLikeId  L1697-1700  function  tests: activity-log
activityEntityFrom  L1702-1710  function  calls: activityLooksLikeId  tests: activity-log
activityRowFor  L1712-1730  function  calls: activityNormalizePath, activityLooksLikeId  tests: activity-log
__activityFault  L1732-1741  function async  calls: reportFailure  tests: activity-log
__activityStub  L1742-1745  function  tests: activity-log
activityBufferPush  L1746-1754  function async  calls: __activityStub, __activityFault  tests: activity-log
ActivityBuffer.constructor  L1758-1758  class-method
ActivityBuffer.fetch  L1759-1792  class-method async  calls: safeJson  tests: activity-log
schedRunActivityFlush  L1795-1839  function async  tabs: Activity_Log  calls: __activityStub, __activityFault, fetchConfig, ensureTab, ensureColumns, sheetsRequest  tests: activity-log
crewStub  L1848-1848  function
crewCall  L1849-1854  function async  calls: crewStub
crewOut  L1855-1855  function  calls: json
crewFault  L1856-1861  function async  calls: reportFailure
CREW_BAD_LINK  L1862-1862  arrow  calls: json
crewResolve  L1864-1882  function async  calls: crewSha256, crewCall, strHandlerCtx, strFindCleaner
crewViewsFor  L1884-1886  function  calls: strComputeViews
crewScheduledToday  L1887-1891  function  calls: inspEtDate
crewSitePlan  L1894-1904  function async  calls: crewViewsFor, crewVisitPlan, strReadFeed, strErrText
crewPublic  L1905-1964  function async  calls: crewResolve, CREW_BAD_LINK, inspEtDate, crewCall, crewOut, crewSitePlan, crewScheduledToday, json, safeJson, crewDamageAlert, crewPhotoRoute, crewStockAlert (+1)
crewAdmin  L1966-1981  function async  calls: json, crewCall, strHandlerCtx, strErrText, crewOut, crewFault
crewStockAlert  L1984-1994  function async  calls: fetchConfig, strSendBrett, crewFault, crewCall
crewDamageAlert  L1997-2009  function async  calls: fetchConfig, strSendBrett, crewFault, crewCall
crewPhotoNo  L2013-2013  arrow  calls: json
crewPhotoRoute  L2014-2058  function async  calls: safeJson, crewPhotoNo, crewResolve, CREW_BAD_LINK, inspEtDate, crewCall, crewOut, getAccessToken, findOrCreateFolder, json, crewFault
crewPushShopping  L2061-2084  function async  calls: crewCall, tasksStub
crewSwitchOn  L2086-2089  function async  calls: crewCall, crewFault  tests: str-cleaning, str-pending
crewForgetStr  L2090-2093  function async  calls: crewCall, crewFault  tests: str-cleaning, str-pending
schedRunCrewDailySummary  L2096-2129  function async  calls: inspEtDate, crewCall, strHandlerCtx, inspAddDays, strComputeViews, strFirst, strFmtDate, crewPushShopping, crewFault, crewSummary, gmailSendEmail
tasksJson  L2139-2139  function
tasksStub  L2140-2140  function
tasksCall  L2141-2148  function async  calls: tasksStub
tasksRoute  L2149-2188  function async  calls: tasksStub, reportFailure, tasksJson, gmailSendEmail
tasksDailyStep  L2189-2192  function async  calls: tasksStub, tasksCall  tests: scheduler
tasksBridgeSilentMessage  L2194-2203  function  tests: tasks-bridge-alarm-message
tasksWatchStep  L2204-2216  function async  calls: tasksStub, tasksCall, reportFailure, tasksBridgeSilentMessage  tests: scheduler
getEntitiesFeed  L2241-2256  function async  tabs: Properties  calls: fetchTab, json, buildAddressAliases
buildAddressAliases  L2261-2278  function
checkPinLockout  L2282-2297  function async  tabs: PIN_Lockout  calls: sheetsRequest, softFail  tests: auth-session-pin-failure-reports
recordPinFailure  L2299-2322  function async  tabs: PIN_Lockout  calls: sheetsRequest, col, softFail  tests: auth-session-pin-failure-reports
clearPinLockout  L2324-2339  function async  tabs: PIN_Lockout  calls: sheetsRequest, col, softFail  tests: auth-session-pin-failure-reports
demoTrue  L2363-2363  function  tests: contact-dedup-finder, demo-guard, demo-hub-screen, demo-seed (+6)
demoEmailKey  L2364-2364  function  tests: demo-guard
demoEmailList  L2365-2365  function  tests: demo-guard
demoBuildRegistry  L2367-2391  function  tabs: Owners, Tenants  calls: demoTrue, normalizePhone, demoEmailList  tests: demo-guard
demoRefersToDemo  L2393-2400  function  tests: demo-guard, scope-auto-bill
demoGuardDecide  L2403-2418  function  calls: demoRefersToDemo  tests: demo-guard
demoRegistry  L2419-2429  function async  tabs: Owners, Properties, Tenants, Work_Orders  calls: fetchTabs, isMissingTabError, fetchTab, demoBuildRegistry  tests: scope-auto-bill
demoBlockLog  L2430-2433  function async  calls: logTelemetry
demoGuardSend  L2435-2463  function async  calls: demoRegistry, smsIsOwnNumber, fetchConfig, demoBlockLog, demoGuardDecide, invalidateTabCache, fetchTab, updateRowVerified  tests: demo-guard, wo-combine, wo-duplicate, wo-split
demoGuardEmail  L2464-2467  function async  calls: demoEmailList, demoGuardSend  tests: demo-guard, insp-billing
demoFixture  L2481-2496  function  tests: demo-seed, demo-slots
demoParseName  L2498-2503  function  tests: demo-slots
demoIso  L2504-2504  function
demoSlotState  L2506-2513  function  calls: demoTrue  tests: demo-slots
demoSweepReason  L2515-2525  function  calls: demoTrue, demoSlotState  tests: demo-slots
demoTokenClaim  L2526-2526  function  calls: demoTrue  tests: demo-slots, portal-admin-view
demoIsDemoRow  L2530-2535  function  calls: demoTrue  tests: contact-dedup-finder, demo-hub-screen, merged-property-leftovers, property-duplicate-sweep (+3)
demoHide  L2536-2536  function  calls: demoIsDemoRow  tests: contact-dedup-finder, demo-hub-screen, digest-soft-failure, repeat-units (+1)
demoTelemetry  L2537-2540  function async  calls: logTelemetry
demoAppendRows  L2543-2562  function async  calls: sheetsRequest, idColIndex, invalidateTabCache, fetchTab
demoDeleteRows  L2564-2584  function async  calls: sheetsRequest, isMissingTabError, idColIndex, invalidateTabCache, fetchTab  tests: demo-slots
demoReadSlots  L2585-2593  function async  tabs: Owners, Properties, Tenants, Units  calls: fetchTabs, demoTrue
demoEnsureColumns  L2594-2594  function async  calls: ensureColumns
demoEnsureSlot  L2596-2605  function async  tabs: Owners, Properties, Tenants, Units  calls: demoEnsureColumns, demoFixture, demoAppendRows, ensureColumns
demoWipeSlotData  L2607-2616  function async  tabs: Attachments, Work_Orders  calls: fetchTab, demoDeleteRows
demoSeedRows  L2624-2646  function  tests: demo-seed
demoSeedSlot  L2648-2654  function async  tabs: Attachments, Work_Orders  calls: ensureColumns, demoSeedRows, demoAppendRows
demoResetSlot  L2656-2672  function async  tabs: Owners, Tenants  calls: demoFixture, demoReadSlots, updateRowVerified, demoWipeSlotData, demoTelemetry, demoSeedSlot
demoSlotSummary  L2673-2679  function  calls: demoSlotState, demoTrue
demoListSlots  L2680-2680  function async  calls: json, demoReadSlots, demoSlotSummary
demoTestText  L2701-2718  function  calls: woJobLabel, formatUnitLabel, propUnitText
demoTestRow  L2720-2728  function async  calls: json, invalidateTabCache, fetchTab, demoTrue
demoTestStatus  L2729-2739  function async  calls: demoTestRow, json, demoTelemetry
demoTestSend  L2740-2781  function async  tabs: Properties, Units, Work_Orders  calls: demoTelemetry, json, demoTestRow, normalizePhone, fetchTabs, demoTrue, demoTestText, smsGatedSend, invalidateTabCache, fetchTab
demoAddProspect  L2782-2812  function async  tabs: Owners, Tenants  calls: demoParseName, json, normalizePhone, demoEmailKey, demoSweep, demoReadSlots, demoTrue, demoSlotState, demoSlotSummary, demoEnsureSlot, demoWipeSlotData, demoSeedSlot (+6)
demoResetEndpoint  L2813-2817  function async  calls: json, demoResetSlot
demoConvert  L2820-2857  function async  tabs: Owners  calls: json, demoReadSlots, demoTrue, ensureColumns, ooPinHolders, ownerPinPropose, addRow, invalidateTabCache, fetchTab, normalizePhone, updateRowVerified, qbOwnerDisplayName (+4)
demoSweep  L2859-2868  function async  calls: demoReadSlots, demoSweepReason, demoResetSlot  tests: demo-slots, scheduler
demoLoginGate  L2870-2894  function async  calls: demoTrue, json, invalidateTabCache, fetchTab, demoFixture, demoIso, updateRowVerified, demoTelemetry
demoSessionDenied  L2896-2910  function async  calls: json, fetchTab, demoTrue, demoTelemetry
demoTenantWriteDenied  L2912-2930  function async  tabs: Properties, Units, Work_Orders  calls: logTelemetry, json, fetchTabs, demoTrue, findWO
smsSendVerdict  L2935-2943  function  tests: portal-access
portalAccessStatus  L2947-2968  function  calls: ms, T  tests: portal-access
stampPortalLogin  L2971-2982  function async  calls: ensureColumns, updateRowVerified, logTelemetry  tests: portal-access
stampPortalActivity  L2991-3009  function async  calls: fetchTab, ensureColumns, updateRowVerified, logTelemetry  tests: portal-evidence, vendor-admin-view
portalEvidenceFromRecords  L3015-3059  function  tests: portal-evidence
stampPinSend  L3062-3077  function async  calls: ensureColumns, fetchTab, updateRowVerified, logTelemetry
portalAccessList  L3081-3104  function async  tabs: Owner_Users, Owners, Tenants, Vendors  calls: fetchConfig, fetchTabs, demoHide, portalAccessStatus, json
portalBackfillPlan  L3109-3142  function async  tabs: Estimates, Receipts, SMS_Logs, Tenants, Time_Entries, Vendors, WO_Audit, Work_Orders  calls: fetchTab, fetchTabs, portalEvidenceFromRecords
portalBackfillPreview  L3143-3146  function async  calls: portalBackfillPlan, json
portalBackfillApply  L3147-3172  function async  calls: portalBackfillPlan, ensureColumns, sheetsRequest, idColIndex, col, invalidateTabCache, logTelemetry, json
pinLookup  L3174-3189  function async  calls: json, checkPinLockout, recordPinFailure, clearPinLockout, stampPortalLogin
tenantByPin  L3193-3215  function async  tabs: Tenants  calls: json, pinLookup, fetchTab, demoLoginGate, tenantSessionFields, makeSessionToken, demoTokenClaim, demoTrue
tenantSessionFields  L3217-3240  function async  tabs: Owners, Properties, Units  calls: fetchTabs, fetchConfig, resolveTenantWOAccess, intakeOn  tests: intake-guided, portal-admin-view, tenant-insurance
tenantSessionRefresh  L3248-3276  function async  tabs: Owners, Properties, Tenants, Units  calls: json, fetchTabs, fetchConfig, resolveTenantWOAccess, intakeOn
ownerByPin  L3278-3311  function async  tabs: Owner_Users, Owners  calls: json, pinLookup, fetchTabs, makeSessionToken, demoTrue, demoLoginGate, ownerSessionFields, demoTokenClaim
ownerSessionFields  L3313-3319  function  tests: portal-admin-view
adminPortalViewSession  L3325-3364  function async  tabs: Owners, Tenants  calls: json, safeJson, fetchTab, tenantSessionFields, demoTrue, makeSessionToken, demoTokenClaim, ownerSessionFields  tests: portal-admin-view
getOwnerUsers  L3366-3371  function async  tabs: Owner_Users  calls: json, fetchTab
logVendorContactChange  L3377-3386  function async  tabs: Vendor_Contact_History  calls: ensureTab, addRow
vendorUpdateContact  L3394-3435  function async  tabs: Vendors  calls: json, fetchTab, normalizePhone, logVendorContactChange, updateRow
vendorByPin  L3437-3450  function async  tabs: Vendors  calls: json, pinLookup, fetchTab, vendorSessionFields, makeSessionToken
vendorSessionFields  L3453-3468  function  tests: vendor-admin-view
adminVendorViewSession  L3480-3500  function async  tabs: Vendors  calls: json, safeJson, fetchTab, vendorSessionFields, makeSessionToken  tests: vendor-admin-view
keysByProperty  L3503-3508  function async  tabs: Keys  calls: json, fetchTab
keysByUnit  L3510-3521  function async  tabs: Keys  calls: json, fetchTab
getWOLockboxes  L3523-3619  function  tests: access-code-visibility
updateKeyWithHistory  L3621-3642  function async  tabs: Keys, Keys_History  calls: fetchTab, json, sheetsRequest, nextSafeId, ensureColumns, updateRow
tenantCanSeeWO  L3661-3669  function  calls: isBackgroundWO  tests: attachments-scope, wo-duplicate, wo-similar, wo-status-ssot
attachmentScopeAllows  L3671-3691  function  calls: vendorWasHelperOn, tenantCanSeeWO, isHiddenBidCopy, woHiddenFromOwner  tests: attachments-scope, session-identity
sessionIdentityMismatch  L3712-3725  function  tests: session-identity, wo-max-price
denySessionIdentity  L3727-3730  function async  calls: logTelemetry, json  tests: session-identity
woKeyedReadDenied  L3733-3767  function async  tabs: Properties, Tenants, Work_Orders  calls: fetchTabs, findWO, attachmentScopeAllows, vendorWasHelperOn, helperVendorsOn, logTelemetry, json, invalidateTabCache, fetchTab, sheetsQuotaBusyError
ownerWriteScopeDenied  L3782-3814  function async  tabs: Properties, Tenants, Units, Work_Orders  calls: logTelemetry, json, fetchTabs, attachmentScopeAllows, findWO  tests: owner-write-scope
vendorOwnsWO  L3838-3841  function  tests: attachments-scope, helper-vendors, wo-en-route
helperIdList  L3867-3871  function  tests: attachments-scope, fewer-sheets-reads, portal-money-firewall, wo-en-route
helperVendorsEnabled  L3873-3876  function  tests: fewer-sheets-reads
helperVendorsOn  L3877-3880  function async  calls: helperVendorsEnabled, fetchConfig, softFail  tests: attachments-scope
vendorIsHelperOn  L3882-3886  function  calls: helperIdList  tests: portal-money-firewall
vendorWasHelperOn  L3888-3892  function  calls: helperIdList  tests: attachments-scope, fewer-sheets-reads, helper-vendors, portal-money-firewall (+1)
helperJobLockReason  L3895-3901  function  tests: portal-money-firewall
helperWriteLockReason  L3903-3907  function  calls: vendorWasHelperOn, vendorIsHelperOn, helperJobLockReason  tests: portal-money-firewall
helperLockText  L3909-3911  function
helperChecklistMerge  L3914-3932  function  tests: checklist-merge
helperJobView  L3935-3946  function  calls: helperWriteLockReason  tests: external-money-strip, helper-vendors, portal-money-firewall
helperCombinedTotal  L3949-3965  function
helperMaxWarning  L3967-3971  function  calls: maxPriceNum, maxPriceMoney
helperBillContext  L3973-3977  function async  calls: vendorWasHelperOn, helperVendorsOn
woHelpersGet  L3980-4002  function async  tabs: Time_Entries, Vendor_Bills, Vendors, Work_Orders  calls: json, helperVendorsOn, fetchTabs, findWO, helperIdList, helperCombinedTotal, helperJobLockReason, row, maxPriceNum, helperMaxWarning  tests: wo-max-price
helperWriteVerified  L4004-4013  function async  tabs: Work_Orders  calls: updateWOFields, invalidateTabCache, findWO, fetchTab
woHelperAdd  L4016-4050  function async  tabs: Vendors, Work_Orders  calls: json, helperVendorsOn, invalidateTabCache, fetchTabs, findWO, helperJobLockReason, helperLockText, helperIdList, ensureColumns, helperWriteVerified, softFail, logWOAudit (+2)  tests: helper-vendors
woHelperRemove  L4053-4072  function async  tabs: Work_Orders  calls: json, helperVendorsOn, invalidateTabCache, findWO, fetchTab, helperIdList, ensureColumns, helperWriteVerified, softFail, logWOAudit
vendorWriteDeny  L4073-4076  function async  calls: logTelemetry, json  tests: wo-en-route
vendorWriteScopeDenied  L4078-4137  function async  tabs: Work_Orders  calls: vendorWriteDeny, fetchTab, findWO, vendorOwnsWO, vendorWasHelperOn, helperVendorsOn, helperWriteLockReason, helperChecklistMerge  tests: vendor-write-scope, wo-en-route
getAttachments  L4139-4166  function async  tabs: Attachments, Properties, Tenants, Work_Orders  calls: json, fetchTab, fetchTabs, helperVendorsOn, attachmentScopeAllows, findWO, logTelemetry, vendorOwnsWO, ownerPick, scrubPortalMoney  tests: attachments-scope, owner-write-scope, portal-money-firewall, session-identity
viewInternalFile  L4177-4219  function async  tabs: Attachments, Properties, Receipts, Tenants, Vendor_Bills, Work_Orders  calls: json, fetchTab, fetchTabs, findWO, attachmentScopeAllows, helperVendorsOn, vendorOwnsWO, logTelemetry, getAccessToken, fileViewError
fileViewError  L4224-4228  function async  calls: logTelemetry, json
viewOwnerReceiptFile  L4247-4275  function async  tabs: Attachments, Properties, Work_Orders  calls: json, fetchTab, fetchTabs, findWO, getAccessToken, fileViewError
selfTestVendorFileView  L4288-4311  function async  calls: json, viewInternalFile
listAttachments  L4313-4319  function async  tabs: Attachments  calls: fetchTab, json
handlePhotoUploadClean  L4323-4402  function async  tabs: Attachments  calls: json, getAccessToken, findOrCreateFolder, uploadFileToDrive, driveShareAnyone, logTelemetry, ensureColumns, addRow, updateWOField  tests: photo-markup
isTenantCurrent  L4409-4425  function  tests: access-code-visibility, fix-check, tenant-dispatch-multi-tenant-unit, tenant-dispatch-whole-property (+5)
formatUnitLabel  L4436-4440  function  tests: buildium-notice-intake, estimate-sms, fix-check, intake-guided (+8)
currentTenantForDispatch  L4451-4458  function  calls: isTenantCurrent  tests: tenant-dispatch-multi-tenant-unit, tenant-dispatch-whole-property, tenant-privacy, wo-combine (+2)
tenantsForDispatch  L4479-4491  function  tests: fix-check, tenant-dispatch-multi-tenant-unit, wo-combine, wo-duplicate (+3)
isBackgroundWO  L4501-4514  function  tests: attachments-scope, tenant-roster, wo-combine, wo-duplicate (+2)
isTenantNotifiable  L4516-4523  function  calls: isTenantCurrent, isBackgroundWO  tests: wo-combine, wo-duplicate, wo-en-route, wo-split (+1)
roundUpTo15  L4525-4525  function
parseIdList  L4529-4534  function  tests: time-to-bill
linkTimeEntriesToBill  L4539-4556  function async  tabs: Time_Entries  calls: parseIdList, ensureColumns, fetchTab, updateRow  tests: time-to-bill
listTimeEntries  L4558-4594  function async  tabs: Time_Entries, Vendor_Bills  calls: json, fetchTab, invoiceV2OldBillFor, sheetsQuotaBusyError, softFail  tests: time-to-bill, wo-split
listBilledReceipts  L4600-4627  function async  tabs: Invoice_Review, Receipts, Vendor_Bills  calls: json, fetchTab, parseIdList, scopeCoveringSignatureForWO  tests: withdraw-approval
listReceipts  L4629-4645  function async  tabs: Receipts  calls: json, fetchTab, receiptIsNonBilling, invoiceV2SharedReceiptWarnings, softFail  tests: receipt-customer-card-nonbilling, withdraw-approval
receiptIsNonBilling  L4662-4667  function  tests: receipt-customer-card-nonbilling, scope-rc-materials
nonBillingReceiptIdsAmong  L4670-4675  function async  tabs: Receipts  calls: fetchTab, receiptIsNonBilling  tests: receipt-customer-card-nonbilling
addReceipt  L4676-4759  function async  tabs: Attachments, Receipts  calls: json, invoiceV2Refuse, findRecentDuplicate, ensureColumns, addRow, softFail, fetchTab, updateRowVerified, logTelemetry  tests: money-receipts-qb-failure-reports, qb-batch-and-reverse, receipt-attach-only, receipt-customer-card-nonbilling (+7)
_rcNorm  L4774-4774  function  tests: qb-batch-and-reverse, receipt-accuracy-wiring, receipt-customer-card-nonbilling, receipt-duplicate-checker (+9)
_rcPropActive  L4782-4782  function  tests: receipt-accuracy-wiring
matchReceiptCandidates  L4785-4803  function  calls: _rcPropActive, _rcNorm  tests: receipt-accuracy-wiring, receipt-accuracy
matchReceiptProperty  L4804-4807  function  calls: matchReceiptCandidates  tests: receipt-accuracy-wiring, receipt-accuracy, receipt-refund, receipt-suggest-core (+1)
_rcUnitKey  L4810-4814  function  calls: _rcNorm  tests: receipt-accuracy-wiring
receiptUnitHint  L4818-4840  function  calls: _rcUnitKey, _rcNorm  tests: receipt-accuracy-wiring, receipt-accuracy
_rcWoNum  L4846-4846  function  tests: receipt-accuracy-wiring
_rcWoOpenOn  L4847-4854  function  tests: receipt-accuracy-wiring
