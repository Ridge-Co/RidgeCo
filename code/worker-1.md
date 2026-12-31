# worker-1 - worker.js lines 35-4918
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

__makeWOStatus  L35-146  function  tests: wo-en-route, wo-status-ssot
buildVersion  L161-168  function  tests: build-version-stamp, deploy-gate, ops-queue-upgrade, queue-v2
buildVersionJson  L169-178  function  calls: buildVersion, reportFailure, json  tests: build-version-stamp
withTenantStopNote  L187-190  function  tests: fix-check, sms-cost-d16, tenant-stop-note
withWelcomeRatesNote  L193-196  function  tests: tenant-stop-note
isStaging  L218-222  function  tests: asset-seed-delivery, cron-read-throttle, door-watchdog, fi-urgent-send (+15)
_hubWorkerCore.fetch  L225-1537  method async  routes: 734 (see routes.md)  tabs: Attachments, Insp_Availability_Rules, Insp_Blackouts, Insp_Open_Blocks, Insp_Properties, Insp_Units, Invoices, Keys, Keys_History, Master_Key_Holders, Master_Keys, Materials, Notification_Queue, Owner_Users, Owners, Properties, Receipts, Returns, SMS_Logs, Tenants, Time_Entries, Trash_Properties, Troubleshooting_Cache, Units, Vendor_Bills, Vendor_Requests, Vendors, WO_Snippets, WO_Templates, Wishlist, Work_Orders  calls: __meterReqEnv, isStaging, crewPublic, tasksRoute, deliveryShortRedirect, applyStagingQbTradeMap, alertPushTokenOk, deliveryVerifyIdToken, json, deliveryAuthAlert, uiTestWindowOpen, schedAuthCheck (+696)  tests: build-index, config-redaction, portal-money-firewall, slice
_hubWorkerCore.scheduled  L1543-1548  method async  calls: isStaging, __cronEnv, schedUnexpectedCloudflareCron  tests: config-redaction
ReadMeterStore.constructor  L1556-1556  class-method  tests: read-meter-rollup
ReadMeterStore.fetch  L1557-1607  class-method async  calls: out  tests: activity-log, config-cache, do-rows-read, quota-digest (+3)
ReadMeterStore._fold  L1611-1636  class-method async  calls: etDate
ReadMeterStore._prune  L1637-1653  class-method async
workflowTrialStagingOnly  L1661-1664  function  calls: json  tests: workflow-trial
workflowTrialStart  L1665-1679  function async  calls: workflowTrialStagingOnly, logTelemetry, json  tests: workflow-trial
workflowTrialStatus  L1680-1691  function async  calls: workflowTrialStagingOnly, json  tests: workflow-trial
workflowTrialReport  L1692-1708  function async  calls: workflowTrialStagingOnly, json, logTelemetry, schedErrText  tests: workflow-trial
__actEq  L1726-1731  function  tests: activity-log
activityViaFromToken  L1733-1738  function  calls: __actEq  tests: activity-log
activityNormalizePath  L1739-1741  function  tests: activity-log
activityLooksLikeId  L1742-1745  function  tests: activity-log
activityEntityFrom  L1747-1755  function  calls: activityLooksLikeId  tests: activity-log
activityRowFor  L1757-1775  function  calls: activityNormalizePath, activityLooksLikeId  tests: activity-log
__activityFault  L1777-1786  function async  calls: reportFailure  tests: activity-log
__activityStub  L1787-1790  function  tests: activity-log
activityBufferPush  L1791-1799  function async  calls: __activityStub, __activityFault  tests: activity-log
ActivityBuffer.constructor  L1803-1803  class-method
ActivityBuffer.fetch  L1804-1841  class-method async  calls: safeJson  tests: activity-log, do-rows-read
schedRunActivityFlush  L1844-1888  function async  tabs: Activity_Log  calls: __activityStub, __activityFault, fetchConfig, ensureTab, ensureColumns, sheetsRequest  tests: activity-log
crewStub  L1897-1897  function
crewCall  L1898-1903  function async  calls: crewStub
crewOut  L1904-1904  function  calls: json
crewFault  L1905-1910  function async  calls: reportFailure
CREW_BAD_LINK  L1911-1911  arrow  calls: json
crewResolve  L1913-1931  function async  calls: crewSha256, crewCall, strHandlerCtx, strFindCleaner
crewViewsFor  L1933-1935  function  calls: strComputeViews
crewScheduledToday  L1936-1940  function  calls: inspEtDate
crewSitePlan  L1943-1953  function async  calls: crewViewsFor, crewVisitPlan, strReadFeed, strErrText
crewPublic  L1954-2013  function async  calls: crewResolve, CREW_BAD_LINK, inspEtDate, crewCall, crewOut, crewSitePlan, crewScheduledToday, json, safeJson, crewDamageAlert, crewPhotoRoute, crewStockAlert (+1)
crewAdmin  L2015-2030  function async  calls: json, crewCall, strHandlerCtx, strErrText, crewOut, crewFault
crewStockAlert  L2033-2043  function async  calls: fetchConfig, strSendBrett, crewFault, crewCall
crewDamageAlert  L2046-2058  function async  calls: fetchConfig, strSendBrett, crewFault, crewCall
crewPhotoNo  L2062-2062  arrow  calls: json
crewPhotoRoute  L2063-2107  function async  calls: safeJson, crewPhotoNo, crewResolve, CREW_BAD_LINK, inspEtDate, crewCall, crewOut, getAccessToken, findOrCreateFolder, json, crewFault
crewPushShopping  L2110-2133  function async  calls: crewCall, tasksStub
crewSwitchOn  L2135-2138  function async  calls: crewCall, crewFault  tests: str-cleaning, str-pending
crewForgetStr  L2139-2142  function async  calls: crewCall, crewFault  tests: str-cleaning, str-pending
schedRunCrewDailySummary  L2145-2178  function async  calls: inspEtDate, crewCall, strHandlerCtx, inspAddDays, strComputeViews, strFirst, strFmtDate, crewPushShopping, crewFault, crewSummary, gmailSendEmail
tasksJson  L2188-2188  function
tasksStub  L2189-2189  function
tasksCall  L2190-2197  function async  calls: tasksStub
tasksRoute  L2198-2237  function async  calls: tasksStub, reportFailure, tasksJson, gmailSendEmail
tasksDailyStep  L2238-2241  function async  calls: tasksStub, tasksCall  tests: scheduler
tasksBridgeSilentMessage  L2243-2252  function  tests: tasks-bridge-alarm-message
tasksWatchStep  L2253-2265  function async  calls: tasksStub, tasksCall, reportFailure, tasksBridgeSilentMessage  tests: scheduler
getEntitiesFeed  L2290-2305  function async  tabs: Properties  calls: fetchTab, json, buildAddressAliases
buildAddressAliases  L2310-2327  function
checkPinLockout  L2331-2350  function async  tabs: PIN_Lockout  calls: sheetsRequest, softFail  tests: auth-session-pin-failure-reports, pin-lockout-ip
pinIpCount  L2355-2361  function
recordPinFailure  L2365-2413  function async  tabs: PIN_Lockout  calls: sheetsRequest, col, pinIpCount, softFail  tests: auth-session-pin-failure-reports, pin-lockout-ip
clearPinLockout  L2415-2430  function async  tabs: PIN_Lockout  calls: sheetsRequest, col, softFail  tests: auth-session-pin-failure-reports
demoTrue  L2454-2454  function  tests: contact-dedup-finder, demo-guard, demo-hub-screen, demo-seed (+6)
demoEmailKey  L2455-2455  function  tests: demo-guard
demoEmailList  L2456-2456  function  tests: demo-guard
demoBuildRegistry  L2458-2482  function  tabs: Owners, Tenants  calls: demoTrue, normalizePhone, demoEmailList  tests: demo-guard
demoRefersToDemo  L2484-2491  function  tests: demo-guard, scope-auto-bill
demoGuardDecide  L2494-2509  function  calls: demoRefersToDemo  tests: demo-guard
demoRegistry  L2510-2520  function async  tabs: Owners, Properties, Tenants, Work_Orders  calls: fetchTabs, isMissingTabError, fetchTab, demoBuildRegistry  tests: scope-auto-bill
demoBlockLog  L2521-2524  function async  calls: logTelemetry
demoGuardSend  L2526-2554  function async  calls: demoRegistry, smsIsOwnNumber, fetchConfig, demoBlockLog, demoGuardDecide, invalidateTabCache, fetchTab, updateRowVerified  tests: demo-guard, wo-combine, wo-duplicate, wo-split
demoGuardEmail  L2555-2558  function async  calls: demoEmailList, demoGuardSend  tests: demo-guard, insp-billing
demoFixture  L2572-2587  function  tests: demo-seed, demo-slots
demoParseName  L2589-2594  function  tests: demo-slots
demoIso  L2595-2595  function
demoSlotState  L2597-2604  function  calls: demoTrue  tests: demo-slots
demoSweepReason  L2606-2616  function  calls: demoTrue, demoSlotState  tests: demo-slots
demoTokenClaim  L2617-2617  function  calls: demoTrue  tests: demo-slots, portal-admin-view
demoIsDemoRow  L2621-2626  function  calls: demoTrue  tests: contact-dedup-finder, demo-hub-screen, merged-property-leftovers, property-duplicate-sweep (+3)
demoHide  L2627-2627  function  calls: demoIsDemoRow  tests: contact-dedup-finder, demo-hub-screen, digest-soft-failure, repeat-units (+1)
demoTelemetry  L2628-2631  function async  calls: logTelemetry
demoAppendRows  L2634-2653  function async  calls: sheetsRequest, idColIndex, invalidateTabCache, fetchTab
demoDeleteRows  L2655-2675  function async  calls: sheetsRequest, isMissingTabError, idColIndex, invalidateTabCache, fetchTab  tests: demo-slots
demoReadSlots  L2676-2684  function async  tabs: Owners, Properties, Tenants, Units  calls: fetchTabs, demoTrue
demoEnsureColumns  L2685-2685  function async  calls: ensureColumns
demoEnsureSlot  L2687-2696  function async  tabs: Owners, Properties, Tenants, Units  calls: demoEnsureColumns, demoFixture, demoAppendRows, ensureColumns
demoWipeSlotData  L2698-2707  function async  tabs: Attachments, Work_Orders  calls: fetchTab, demoDeleteRows
demoSeedRows  L2715-2737  function  tests: demo-seed
demoSeedSlot  L2739-2745  function async  tabs: Attachments, Work_Orders  calls: ensureColumns, demoSeedRows, demoAppendRows
demoResetSlot  L2747-2763  function async  tabs: Owners, Tenants  calls: demoFixture, demoReadSlots, updateRowVerified, demoWipeSlotData, demoTelemetry, demoSeedSlot
demoSlotSummary  L2764-2770  function  calls: demoSlotState, demoTrue
demoListSlots  L2771-2771  function async  calls: json, demoReadSlots, demoSlotSummary
demoTestText  L2792-2809  function  calls: woJobLabel, formatUnitLabel, propUnitText
demoTestRow  L2811-2819  function async  calls: json, invalidateTabCache, fetchTab, demoTrue
demoTestStatus  L2820-2830  function async  calls: demoTestRow, json, demoTelemetry
demoTestSend  L2831-2872  function async  tabs: Properties, Units, Work_Orders  calls: demoTelemetry, json, demoTestRow, normalizePhone, fetchTabs, demoTrue, demoTestText, smsGatedSend, invalidateTabCache, fetchTab
demoAddProspect  L2873-2903  function async  tabs: Owners, Tenants  calls: demoParseName, json, normalizePhone, demoEmailKey, demoSweep, demoReadSlots, demoTrue, demoSlotState, demoSlotSummary, demoEnsureSlot, demoWipeSlotData, demoSeedSlot (+6)
demoResetEndpoint  L2904-2908  function async  calls: json, demoResetSlot
demoConvert  L2911-2948  function async  tabs: Owners  calls: json, demoReadSlots, demoTrue, ensureColumns, ooPinHolders, ownerPinPropose, addRow, invalidateTabCache, fetchTab, normalizePhone, updateRowVerified, qbOwnerDisplayName (+4)
demoSweep  L2950-2959  function async  calls: demoReadSlots, demoSweepReason, demoResetSlot  tests: demo-slots, scheduler
demoLoginGate  L2961-2985  function async  calls: demoTrue, json, invalidateTabCache, fetchTab, demoFixture, demoIso, updateRowVerified, demoTelemetry
demoSessionDenied  L2987-3001  function async  calls: json, fetchTab, demoTrue, demoTelemetry
demoTenantWriteDenied  L3003-3021  function async  tabs: Properties, Units, Work_Orders  calls: logTelemetry, json, fetchTabs, demoTrue, findWO
smsSendVerdict  L3026-3034  function  tests: portal-access
portalAccessStatus  L3038-3059  function  calls: ms, T  tests: portal-access
stampPortalLogin  L3062-3073  function async  calls: ensureColumns, updateRowVerified, logTelemetry  tests: portal-access
stampPortalActivity  L3082-3100  function async  calls: fetchTab, ensureColumns, updateRowVerified, logTelemetry  tests: portal-evidence, vendor-admin-view
portalEvidenceFromRecords  L3106-3150  function  calls: norm  tests: portal-evidence
stampPinSend  L3153-3168  function async  calls: ensureColumns, fetchTab, updateRowVerified, logTelemetry
portalAccessList  L3172-3195  function async  tabs: Owner_Users, Owners, Tenants, Vendors  calls: fetchConfig, fetchTabs, demoHide, portalAccessStatus, json, count  tests: config-cache
portalBackfillPlan  L3200-3233  function async  tabs: Estimates, Receipts, SMS_Logs, Tenants, Time_Entries, Vendors, WO_Audit, Work_Orders  calls: fetchTab, fetchTabs, portalEvidenceFromRecords
portalBackfillPreview  L3234-3237  function async  calls: portalBackfillPlan, json
portalBackfillApply  L3238-3263  function async  calls: portalBackfillPlan, ensureColumns, sheetsRequest, idColIndex, col, invalidateTabCache, logTelemetry, json
pinLookup  L3267-3283  function async  calls: json, checkPinLockout, recordPinFailure, clearPinLockout, stampPortalLogin  tests: auth-session-pin-failure-reports
pinNameMatches  L3287-3292  function  tests: pin-lockout-ip
pinCallerIp  L3294-3294  function
tenantByPin  L3298-3320  function async  tabs: Tenants  calls: json, pinLookup, fetchTab, pinNameMatches, demoLoginGate, tenantSessionFields, makeSessionToken, demoTokenClaim, demoTrue
tenantSessionFields  L3322-3345  function async  tabs: Owners, Properties, Units  calls: fetchTabs, fetchConfig, resolveTenantWOAccess, intakeOn  tests: intake-guided, portal-admin-view, tenant-insurance
tenantSessionRefresh  L3353-3381  function async  tabs: Owners, Properties, Tenants, Units  calls: json, fetchTabs, fetchConfig, resolveTenantWOAccess, intakeOn
ownerByPin  L3383-3421  function async  tabs: Owner_Users, Owners  calls: json, pinLookup, fetchTabs, pinNameMatches, makeSessionToken, softFail, demoLoginGate, ownerSessionFields, demoTokenClaim, demoTrue
ownerSessionFields  L3423-3429  function  tests: portal-admin-view
adminPortalViewSession  L3435-3474  function async  tabs: Owners, Tenants  calls: json, safeJson, fetchTab, tenantSessionFields, demoTrue, makeSessionToken, demoTokenClaim, ownerSessionFields  tests: portal-admin-view
getOwnerUsers  L3476-3481  function async  tabs: Owner_Users  calls: json, fetchTab
logVendorContactChange  L3487-3496  function async  tabs: Vendor_Contact_History  calls: ensureTab, addRow
vendorUpdateContact  L3504-3545  function async  tabs: Vendors  calls: json, fetchTab, normalizePhone, logVendorContactChange, updateRow
vendorByPin  L3547-3561  function async  tabs: Vendors  calls: json, pinLookup, fetchTab, pinNameMatches, vendorSessionFields, makeSessionToken
vendorSessionFields  L3564-3579  function  tests: vendor-admin-view
adminVendorViewSession  L3591-3611  function async  tabs: Vendors  calls: json, safeJson, fetchTab, vendorSessionFields, makeSessionToken  tests: vendor-admin-view
keysByProperty  L3614-3619  function async  tabs: Keys  calls: json, fetchTab
keysByUnit  L3621-3632  function async  tabs: Keys  calls: json, fetchTab
getWOLockboxes  L3634-3730  function  tests: access-code-visibility
updateKeyWithHistory  L3732-3753  function async  tabs: Keys, Keys_History  calls: fetchTab, json, sheetsRequest, nextSafeId, ensureColumns, updateRow
tenantCanSeeWO  L3772-3780  function  calls: isBackgroundWO  tests: attachments-scope, wo-duplicate, wo-similar, wo-status-ssot
attachmentScopeAllows  L3782-3802  function  calls: vendorWasHelperOn, tenantCanSeeWO, isHiddenBidCopy, woHiddenFromOwner  tests: attachments-scope, session-identity
sessionIdentityMismatch  L3823-3836  function  tests: session-identity, wo-max-price
denySessionIdentity  L3838-3841  function async  calls: logTelemetry, json  tests: session-identity
woKeyedReadDenied  L3844-3878  function async  tabs: Properties, Tenants, Work_Orders  calls: fetchTabs, findWO, attachmentScopeAllows, vendorWasHelperOn, helperVendorsOn, logTelemetry, json, invalidateTabCache, fetchTab, sheetsQuotaBusyError
ownerWriteScopeDenied  L3893-3925  function async  tabs: Properties, Tenants, Units, Work_Orders  calls: logTelemetry, json, fetchTabs, attachmentScopeAllows, findWO  tests: owner-write-scope
vendorOwnsWO  L3949-3952  function  tests: attachments-scope, helper-vendors, wo-en-route
helperIdList  L3978-3982  function  tests: attachments-scope, fewer-sheets-reads, portal-money-firewall, wo-en-route
helperVendorsEnabled  L3984-3987  function  tests: fewer-sheets-reads
helperVendorsOn  L3988-3991  function async  calls: helperVendorsEnabled, fetchConfig, softFail  tests: attachments-scope
vendorIsHelperOn  L3993-3997  function  calls: helperIdList  tests: portal-money-firewall
vendorWasHelperOn  L3999-4003  function  calls: helperIdList  tests: attachments-scope, fewer-sheets-reads, helper-vendors, portal-money-firewall (+1)
helperJobLockReason  L4006-4012  function  tests: portal-money-firewall
helperWriteLockReason  L4014-4018  function  calls: vendorWasHelperOn, vendorIsHelperOn, helperJobLockReason  tests: portal-money-firewall
helperLockText  L4020-4022  function
helperChecklistMerge  L4025-4043  function  tests: checklist-merge
helperJobView  L4046-4057  function  calls: helperWriteLockReason  tests: external-money-strip, helper-vendors, portal-money-firewall
helperCombinedTotal  L4060-4076  function
helperMaxWarning  L4078-4082  function  calls: maxPriceNum, maxPriceMoney
helperBillContext  L4084-4088  function async  calls: vendorWasHelperOn, helperVendorsOn
woHelpersGet  L4091-4113  function async  tabs: Time_Entries, Vendor_Bills, Vendors, Work_Orders  calls: json, helperVendorsOn, fetchTabs, findWO, helperIdList, helperCombinedTotal, helperJobLockReason, row, maxPriceNum, helperMaxWarning  tests: wo-max-price
helperWriteVerified  L4115-4124  function async  tabs: Work_Orders  calls: updateWOFields, invalidateTabCache, findWO, fetchTab
woHelperAdd  L4127-4161  function async  tabs: Vendors, Work_Orders  calls: json, helperVendorsOn, invalidateTabCache, fetchTabs, findWO, helperJobLockReason, helperLockText, helperIdList, ensureColumns, helperWriteVerified, softFail, logWOAudit (+2)  tests: helper-vendors
woHelperRemove  L4164-4183  function async  tabs: Work_Orders  calls: json, helperVendorsOn, invalidateTabCache, findWO, fetchTab, helperIdList, ensureColumns, helperWriteVerified, softFail, logWOAudit
vendorWriteDeny  L4184-4187  function async  calls: logTelemetry, json  tests: wo-en-route
vendorWriteScopeDenied  L4189-4248  function async  tabs: Work_Orders  calls: vendorWriteDeny, fetchTab, findWO, vendorOwnsWO, vendorWasHelperOn, helperVendorsOn, helperWriteLockReason, helperChecklistMerge  tests: vendor-write-scope, wo-en-route
getAttachments  L4250-4277  function async  tabs: Attachments, Properties, Tenants, Work_Orders  calls: json, fetchTab, fetchTabs, helperVendorsOn, attachmentScopeAllows, findWO, logTelemetry, vendorOwnsWO, ownerPick, scrubPortalMoney  tests: attachments-scope, owner-write-scope, portal-money-firewall, session-identity
viewInternalFile  L4288-4330  function async  tabs: Attachments, Properties, Receipts, Tenants, Vendor_Bills, Work_Orders  calls: json, fetchTab, fetchTabs, findWO, attachmentScopeAllows, helperVendorsOn, vendorOwnsWO, logTelemetry, getAccessToken, fileViewError
fileViewError  L4335-4339  function async  calls: logTelemetry, json
viewOwnerReceiptFile  L4358-4386  function async  tabs: Attachments, Properties, Work_Orders  calls: json, fetchTab, fetchTabs, findWO, getAccessToken, fileViewError
selfTestVendorFileView  L4399-4422  function async  calls: json, viewInternalFile
listAttachments  L4424-4430  function async  tabs: Attachments  calls: fetchTab, json
handlePhotoUploadClean  L4434-4513  function async  tabs: Attachments  calls: json, getAccessToken, findOrCreateFolder, uploadFileToDrive, driveShareAnyone, logTelemetry, ensureColumns, addRow, updateWOField  tests: photo-markup
isTenantCurrent  L4520-4536  function  tests: access-code-visibility, fix-check, tenant-dispatch-multi-tenant-unit, tenant-dispatch-whole-property (+5)
formatUnitLabel  L4547-4551  function  tests: buildium-notice-intake, estimate-sms, fix-check, intake-guided (+8)
currentTenantForDispatch  L4562-4569  function  calls: isTenantCurrent  tests: tenant-dispatch-multi-tenant-unit, tenant-dispatch-whole-property, tenant-privacy, wo-combine (+2)
tenantsForDispatch  L4590-4602  function  tests: fix-check, tenant-dispatch-multi-tenant-unit, wo-combine, wo-duplicate (+3)
isBackgroundWO  L4612-4625  function  tests: attachments-scope, tenant-roster, wo-combine, wo-duplicate (+2)
isTenantNotifiable  L4627-4634  function  calls: isTenantCurrent, isBackgroundWO  tests: wo-combine, wo-duplicate, wo-en-route, wo-split (+1)
roundUpTo15  L4636-4636  function
parseIdList  L4640-4645  function  tests: time-to-bill
linkTimeEntriesToBill  L4650-4667  function async  tabs: Time_Entries  calls: parseIdList, ensureColumns, fetchTab, updateRow  tests: time-to-bill
listTimeEntries  L4669-4705  function async  tabs: Time_Entries, Vendor_Bills  calls: json, fetchTab, invoiceV2OldBillFor, sheetsQuotaBusyError, softFail  tests: time-to-bill, wo-split
listBilledReceipts  L4711-4738  function async  tabs: Invoice_Review, Receipts, Vendor_Bills  calls: json, fetchTab, parseIdList, scopeCoveringSignatureForWO  tests: withdraw-approval
listReceipts  L4740-4756  function async  tabs: Receipts  calls: json, fetchTab, receiptIsNonBilling, invoiceV2SharedReceiptWarnings, softFail  tests: receipt-customer-card-nonbilling, withdraw-approval
receiptIsNonBilling  L4773-4778  function  tests: receipt-customer-card-nonbilling, scope-rc-materials
nonBillingReceiptIdsAmong  L4781-4786  function async  tabs: Receipts  calls: fetchTab, receiptIsNonBilling  tests: receipt-customer-card-nonbilling, vendor-work-needs-bill
addReceipt  L4787-4870  function async  tabs: Attachments, Receipts  calls: json, invoiceV2Refuse, findRecentDuplicate, ensureColumns, addRow, softFail, fetchTab, updateRowVerified, logTelemetry  tests: money-receipts-qb-failure-reports, qb-batch-and-reverse, receipt-attach-only, receipt-customer-card-nonbilling (+7)
_rcNorm  L4885-4885  function  tests: qb-batch-and-reverse, receipt-accuracy-wiring, receipt-customer-card-nonbilling, receipt-duplicate-checker (+9)
_rcPropActive  L4893-4893  function  tests: receipt-accuracy-wiring
matchReceiptCandidates  L4896-4914  function  calls: _rcPropActive, _rcNorm  tests: receipt-accuracy-wiring, receipt-accuracy
matchReceiptProperty  L4915-4918  function  calls: matchReceiptCandidates  tests: receipt-accuracy-wiring, receipt-accuracy, receipt-refund, receipt-suggest-core (+1)
