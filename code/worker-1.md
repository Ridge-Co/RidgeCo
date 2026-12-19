# worker-1 - worker.js lines 32-4843
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

__makeWOStatus  L32-143  function  tests: wo-en-route, wo-status-ssot
buildVersion  L158-165  function  tests: build-version-stamp, deploy-gate, ops-queue-upgrade, queue-v2
buildVersionJson  L166-175  function  calls: buildVersion, reportFailure, json  tests: build-version-stamp
withTenantStopNote  L184-187  function  tests: fix-check, sms-cost-d16, tenant-stop-note
withWelcomeRatesNote  L190-193  function  tests: tenant-stop-note
isStaging  L215-219  function  tests: asset-seed-delivery, cron-read-throttle, door-watchdog, fi-urgent-send (+15)
_hubWorkerCore.fetch  L222-1498  method async  routes: 698 (see routes.md)  tabs: Attachments, Insp_Availability_Rules, Insp_Blackouts, Insp_Open_Blocks, Insp_Properties, Insp_Units, Invoices, Keys, Keys_History, Master_Key_Holders, Master_Keys, Materials, Notification_Queue, Owner_Users, Owners, Properties, Receipts, Returns, SMS_Logs, Tenants, Time_Entries, Trash_Properties, Troubleshooting_Cache, Units, Vendor_Bills, Vendor_Requests, Vendors, WO_Snippets, WO_Templates, Wishlist, Work_Orders  calls: __meterReqEnv, isStaging, crewPublic, tasksRoute, deliveryShortRedirect, applyStagingQbTradeMap, alertPushTokenOk, deliveryVerifyIdToken, json, deliveryAuthAlert, uiTestWindowOpen, schedAuthCheck (+658)  tests: build-index, config-redaction, portal-money-firewall, slice
_hubWorkerCore.scheduled  L1504-1509  method async  calls: isStaging, __cronEnv, schedUnexpectedCloudflareCron  tests: config-redaction
ReadMeterStore.constructor  L1517-1517  class-method  tests: read-meter-rollup
ReadMeterStore.fetch  L1518-1545  class-method async  tests: activity-log, quota-digest, read-meter-rollup, workflow-trial
ReadMeterStore._fold  L1549-1574  class-method async  calls: etDate
ReadMeterStore._prune  L1575-1584  class-method async
workflowTrialStagingOnly  L1592-1595  function  calls: json  tests: workflow-trial
workflowTrialStart  L1596-1610  function async  calls: workflowTrialStagingOnly, logTelemetry, json  tests: workflow-trial
workflowTrialStatus  L1611-1622  function async  calls: workflowTrialStagingOnly, json  tests: workflow-trial
workflowTrialReport  L1623-1639  function async  calls: workflowTrialStagingOnly, json, logTelemetry, schedErrText  tests: workflow-trial
__actEq  L1657-1662  function  tests: activity-log
activityViaFromToken  L1664-1669  function  calls: __actEq  tests: activity-log
activityNormalizePath  L1670-1672  function  tests: activity-log
activityLooksLikeId  L1673-1676  function  tests: activity-log
activityEntityFrom  L1678-1686  function  calls: activityLooksLikeId  tests: activity-log
activityRowFor  L1688-1706  function  calls: activityNormalizePath, activityLooksLikeId  tests: activity-log
__activityFault  L1708-1717  function async  calls: reportFailure  tests: activity-log
__activityStub  L1718-1721  function  tests: activity-log
activityBufferPush  L1722-1730  function async  calls: __activityStub, __activityFault  tests: activity-log
ActivityBuffer.constructor  L1734-1734  class-method
ActivityBuffer.fetch  L1735-1768  class-method async  calls: safeJson  tests: activity-log
schedRunActivityFlush  L1771-1815  function async  tabs: Activity_Log  calls: __activityStub, __activityFault, fetchConfig, ensureTab, ensureColumns, sheetsRequest  tests: activity-log
crewStub  L1824-1824  function
crewCall  L1825-1830  function async  calls: crewStub
crewOut  L1831-1831  function  calls: json
crewFault  L1832-1837  function async  calls: reportFailure
CREW_BAD_LINK  L1838-1838  arrow  calls: json
crewResolve  L1840-1858  function async  calls: crewSha256, crewCall, strHandlerCtx, strFindCleaner
crewViewsFor  L1860-1862  function  calls: strComputeViews
crewScheduledToday  L1863-1867  function  calls: inspEtDate
crewSitePlan  L1870-1880  function async  calls: crewViewsFor, crewVisitPlan, strReadFeed, strErrText
crewPublic  L1881-1940  function async  calls: crewResolve, CREW_BAD_LINK, inspEtDate, crewCall, crewOut, crewSitePlan, crewScheduledToday, json, safeJson, crewDamageAlert, crewPhotoRoute, crewStockAlert (+1)
crewAdmin  L1942-1957  function async  calls: json, crewCall, strHandlerCtx, strErrText, crewOut, crewFault
crewStockAlert  L1960-1970  function async  calls: fetchConfig, strSendBrett, crewFault, crewCall
crewDamageAlert  L1973-1985  function async  calls: fetchConfig, strSendBrett, crewFault, crewCall
crewPhotoNo  L1989-1989  arrow  calls: json
crewPhotoRoute  L1990-2034  function async  calls: safeJson, crewPhotoNo, crewResolve, CREW_BAD_LINK, inspEtDate, crewCall, crewOut, getAccessToken, findOrCreateFolder, json, crewFault
crewPushShopping  L2037-2060  function async  calls: crewCall, tasksStub
crewSwitchOn  L2062-2065  function async  calls: crewCall, crewFault  tests: str-cleaning, str-pending
crewForgetStr  L2066-2069  function async  calls: crewCall, crewFault  tests: str-cleaning, str-pending
schedRunCrewDailySummary  L2072-2105  function async  calls: inspEtDate, crewCall, strHandlerCtx, inspAddDays, strComputeViews, strFirst, strFmtDate, crewPushShopping, crewFault, crewSummary, gmailSendEmail
tasksJson  L2115-2115  function
tasksStub  L2116-2116  function
tasksCall  L2117-2124  function async  calls: tasksStub
tasksRoute  L2125-2164  function async  calls: tasksStub, reportFailure, tasksJson, gmailSendEmail
tasksDailyStep  L2165-2168  function async  calls: tasksStub, tasksCall  tests: scheduler
tasksWatchStep  L2169-2181  function async  calls: tasksStub, tasksCall, reportFailure  tests: scheduler
getEntitiesFeed  L2206-2221  function async  tabs: Properties  calls: fetchTab, json, buildAddressAliases
buildAddressAliases  L2226-2243  function
checkPinLockout  L2247-2262  function async  tabs: PIN_Lockout  calls: sheetsRequest, softFail  tests: auth-session-pin-failure-reports
recordPinFailure  L2264-2287  function async  tabs: PIN_Lockout  calls: sheetsRequest, col, softFail  tests: auth-session-pin-failure-reports
clearPinLockout  L2289-2304  function async  tabs: PIN_Lockout  calls: sheetsRequest, col, softFail  tests: auth-session-pin-failure-reports
demoTrue  L2328-2328  function  tests: contact-dedup-finder, demo-guard, demo-hub-screen, demo-seed (+5)
demoEmailKey  L2329-2329  function  tests: demo-guard
demoEmailList  L2330-2330  function  tests: demo-guard
demoBuildRegistry  L2332-2356  function  tabs: Owners, Tenants  calls: demoTrue, normalizePhone, demoEmailList  tests: demo-guard
demoRefersToDemo  L2358-2365  function  tests: demo-guard
demoGuardDecide  L2368-2383  function  calls: demoRefersToDemo  tests: demo-guard
demoRegistry  L2384-2394  function async  tabs: Owners, Properties, Tenants, Work_Orders  calls: fetchTabs, isMissingTabError, fetchTab, demoBuildRegistry
demoBlockLog  L2395-2398  function async  calls: logTelemetry
demoGuardSend  L2400-2428  function async  calls: demoRegistry, smsIsOwnNumber, fetchConfig, demoBlockLog, demoGuardDecide, invalidateTabCache, fetchTab, updateRowVerified  tests: demo-guard, wo-combine, wo-duplicate, wo-split
demoGuardEmail  L2429-2432  function async  calls: demoEmailList, demoGuardSend  tests: demo-guard, insp-billing
demoFixture  L2446-2461  function  tests: demo-seed, demo-slots
demoParseName  L2463-2468  function  tests: demo-slots
demoIso  L2469-2469  function
demoSlotState  L2471-2478  function  calls: demoTrue  tests: demo-slots
demoSweepReason  L2480-2490  function  calls: demoTrue, demoSlotState  tests: demo-slots
demoTokenClaim  L2491-2491  function  calls: demoTrue  tests: demo-slots, portal-admin-view
demoIsDemoRow  L2495-2500  function  calls: demoTrue  tests: contact-dedup-finder, demo-hub-screen, property-duplicate-sweep, repeat-units (+1)
demoHide  L2501-2501  function  calls: demoIsDemoRow  tests: contact-dedup-finder, demo-hub-screen, digest-soft-failure, repeat-units (+1)
demoTelemetry  L2502-2505  function async  calls: logTelemetry
demoAppendRows  L2508-2527  function async  calls: sheetsRequest, idColIndex, invalidateTabCache, fetchTab
demoDeleteRows  L2529-2549  function async  calls: sheetsRequest, isMissingTabError, idColIndex, invalidateTabCache, fetchTab  tests: demo-slots
demoReadSlots  L2550-2558  function async  tabs: Owners, Properties, Tenants, Units  calls: fetchTabs, demoTrue
demoEnsureColumns  L2559-2559  function async  calls: ensureColumns
demoEnsureSlot  L2561-2570  function async  tabs: Owners, Properties, Tenants, Units  calls: demoEnsureColumns, demoFixture, demoAppendRows, ensureColumns
demoWipeSlotData  L2572-2581  function async  tabs: Attachments, Work_Orders  calls: fetchTab, demoDeleteRows
demoSeedRows  L2589-2611  function  tests: demo-seed
demoSeedSlot  L2613-2619  function async  tabs: Attachments, Work_Orders  calls: ensureColumns, demoSeedRows, demoAppendRows
demoResetSlot  L2621-2637  function async  tabs: Owners, Tenants  calls: demoFixture, demoReadSlots, updateRowVerified, demoWipeSlotData, demoTelemetry, demoSeedSlot
demoSlotSummary  L2638-2644  function  calls: demoSlotState, demoTrue
demoListSlots  L2645-2645  function async  calls: json, demoReadSlots, demoSlotSummary
demoTestText  L2666-2683  function  calls: woJobLabel, formatUnitLabel, propUnitText
demoTestRow  L2685-2693  function async  calls: json, invalidateTabCache, fetchTab, demoTrue
demoTestStatus  L2694-2704  function async  calls: demoTestRow, json, demoTelemetry
demoTestSend  L2705-2746  function async  tabs: Properties, Units, Work_Orders  calls: demoTelemetry, json, demoTestRow, normalizePhone, fetchTabs, demoTrue, demoTestText, smsGatedSend, invalidateTabCache, fetchTab
demoAddProspect  L2747-2777  function async  tabs: Owners, Tenants  calls: demoParseName, json, normalizePhone, demoEmailKey, demoSweep, demoReadSlots, demoTrue, demoSlotState, demoSlotSummary, demoEnsureSlot, demoWipeSlotData, demoSeedSlot (+6)
demoResetEndpoint  L2778-2782  function async  calls: json, demoResetSlot
demoConvert  L2785-2822  function async  tabs: Owners  calls: json, demoReadSlots, demoTrue, ensureColumns, ooPinHolders, ownerPinPropose, addRow, invalidateTabCache, fetchTab, normalizePhone, updateRowVerified, qbOwnerDisplayName (+4)
demoSweep  L2824-2833  function async  calls: demoReadSlots, demoSweepReason, demoResetSlot  tests: demo-slots, scheduler
demoLoginGate  L2835-2859  function async  calls: demoTrue, json, invalidateTabCache, fetchTab, demoFixture, demoIso, updateRowVerified, demoTelemetry
demoSessionDenied  L2861-2875  function async  calls: json, fetchTab, demoTrue, demoTelemetry
demoTenantWriteDenied  L2877-2895  function async  tabs: Properties, Units, Work_Orders  calls: logTelemetry, json, fetchTabs, demoTrue, findWO
smsSendVerdict  L2900-2908  function  tests: portal-access
portalAccessStatus  L2912-2933  function  calls: ms, T  tests: portal-access
stampPortalLogin  L2936-2947  function async  calls: ensureColumns, updateRowVerified, logTelemetry  tests: portal-access
stampPortalActivity  L2956-2974  function async  calls: fetchTab, ensureColumns, updateRowVerified, logTelemetry  tests: portal-evidence, vendor-admin-view
portalEvidenceFromRecords  L2980-3024  function  tests: portal-evidence
stampPinSend  L3027-3042  function async  calls: ensureColumns, fetchTab, updateRowVerified, logTelemetry
portalAccessList  L3046-3069  function async  tabs: Owner_Users, Owners, Tenants, Vendors  calls: fetchConfig, fetchTabs, demoHide, portalAccessStatus, json
portalBackfillPlan  L3074-3107  function async  tabs: Estimates, Receipts, SMS_Logs, Tenants, Time_Entries, Vendors, WO_Audit, Work_Orders  calls: fetchTab, fetchTabs, portalEvidenceFromRecords
portalBackfillPreview  L3108-3111  function async  calls: portalBackfillPlan, json
portalBackfillApply  L3112-3137  function async  calls: portalBackfillPlan, ensureColumns, sheetsRequest, idColIndex, col, invalidateTabCache, logTelemetry, json
pinLookup  L3139-3154  function async  calls: json, checkPinLockout, recordPinFailure, clearPinLockout, stampPortalLogin
tenantByPin  L3158-3180  function async  tabs: Tenants  calls: json, pinLookup, fetchTab, demoLoginGate, tenantSessionFields, makeSessionToken, demoTokenClaim, demoTrue
tenantSessionFields  L3182-3205  function async  tabs: Owners, Properties, Units  calls: fetchTabs, fetchConfig, resolveTenantWOAccess, intakeOn  tests: intake-guided, portal-admin-view, tenant-insurance
tenantSessionRefresh  L3213-3241  function async  tabs: Owners, Properties, Tenants, Units  calls: json, fetchTabs, fetchConfig, resolveTenantWOAccess, intakeOn
ownerByPin  L3243-3276  function async  tabs: Owner_Users, Owners  calls: json, pinLookup, fetchTabs, makeSessionToken, demoTrue, demoLoginGate, ownerSessionFields, demoTokenClaim
ownerSessionFields  L3278-3284  function  tests: portal-admin-view
adminPortalViewSession  L3290-3329  function async  tabs: Owners, Tenants  calls: json, safeJson, fetchTab, tenantSessionFields, demoTrue, makeSessionToken, demoTokenClaim, ownerSessionFields  tests: portal-admin-view
getOwnerUsers  L3331-3336  function async  tabs: Owner_Users  calls: json, fetchTab
logVendorContactChange  L3342-3351  function async  tabs: Vendor_Contact_History  calls: ensureTab, addRow
vendorUpdateContact  L3359-3400  function async  tabs: Vendors  calls: json, fetchTab, normalizePhone, logVendorContactChange, updateRow
vendorByPin  L3402-3415  function async  tabs: Vendors  calls: json, pinLookup, fetchTab, vendorSessionFields, makeSessionToken
vendorSessionFields  L3418-3433  function  tests: vendor-admin-view
adminVendorViewSession  L3445-3465  function async  tabs: Vendors  calls: json, safeJson, fetchTab, vendorSessionFields, makeSessionToken  tests: vendor-admin-view
keysByProperty  L3468-3473  function async  tabs: Keys  calls: json, fetchTab
keysByUnit  L3475-3486  function async  tabs: Keys  calls: json, fetchTab
getWOLockboxes  L3488-3584  function  tests: access-code-visibility
updateKeyWithHistory  L3586-3607  function async  tabs: Keys, Keys_History  calls: fetchTab, json, sheetsRequest, nextSafeId, ensureColumns, updateRow
tenantCanSeeWO  L3626-3634  function  calls: isBackgroundWO  tests: attachments-scope, wo-duplicate, wo-similar, wo-status-ssot
attachmentScopeAllows  L3636-3656  function  calls: vendorWasHelperOn, tenantCanSeeWO, isHiddenBidCopy  tests: attachments-scope, session-identity
sessionIdentityMismatch  L3677-3690  function  tests: session-identity, wo-max-price
denySessionIdentity  L3692-3695  function async  calls: logTelemetry, json  tests: session-identity
woKeyedReadDenied  L3698-3732  function async  tabs: Properties, Tenants, Work_Orders  calls: fetchTabs, findWO, attachmentScopeAllows, vendorWasHelperOn, helperVendorsOn, logTelemetry, json, invalidateTabCache, fetchTab, sheetsQuotaBusyError
ownerWriteScopeDenied  L3747-3779  function async  tabs: Properties, Tenants, Units, Work_Orders  calls: logTelemetry, json, fetchTabs, attachmentScopeAllows, findWO  tests: owner-write-scope
vendorOwnsWO  L3803-3806  function  tests: attachments-scope, helper-vendors, wo-en-route
helperIdList  L3832-3836  function  tests: attachments-scope, fewer-sheets-reads, portal-money-firewall, wo-en-route
helperVendorsEnabled  L3838-3841  function  tests: fewer-sheets-reads
helperVendorsOn  L3842-3845  function async  calls: helperVendorsEnabled, fetchConfig, softFail  tests: attachments-scope
vendorIsHelperOn  L3847-3851  function  calls: helperIdList  tests: portal-money-firewall
vendorWasHelperOn  L3853-3857  function  calls: helperIdList  tests: attachments-scope, fewer-sheets-reads, helper-vendors, portal-money-firewall (+1)
helperJobLockReason  L3860-3866  function  tests: portal-money-firewall
helperWriteLockReason  L3868-3872  function  calls: vendorWasHelperOn, vendorIsHelperOn, helperJobLockReason  tests: portal-money-firewall
helperLockText  L3874-3876  function
helperChecklistMerge  L3879-3897  function
helperJobView  L3900-3911  function  calls: helperWriteLockReason  tests: external-money-strip, helper-vendors, portal-money-firewall
helperCombinedTotal  L3914-3930  function
helperMaxWarning  L3932-3936  function  calls: maxPriceNum, maxPriceMoney
helperBillContext  L3938-3942  function async  calls: vendorWasHelperOn, helperVendorsOn
woHelpersGet  L3945-3967  function async  tabs: Time_Entries, Vendor_Bills, Vendors, Work_Orders  calls: json, helperVendorsOn, fetchTabs, findWO, helperIdList, helperCombinedTotal, helperJobLockReason, row, maxPriceNum, helperMaxWarning  tests: wo-max-price
helperWriteVerified  L3969-3978  function async  tabs: Work_Orders  calls: updateWOFields, invalidateTabCache, findWO, fetchTab
woHelperAdd  L3981-4015  function async  tabs: Vendors, Work_Orders  calls: json, helperVendorsOn, invalidateTabCache, fetchTabs, findWO, helperJobLockReason, helperLockText, helperIdList, ensureColumns, helperWriteVerified, softFail, logWOAudit (+2)  tests: helper-vendors
woHelperRemove  L4018-4037  function async  tabs: Work_Orders  calls: json, helperVendorsOn, invalidateTabCache, findWO, fetchTab, helperIdList, ensureColumns, helperWriteVerified, softFail, logWOAudit
vendorWriteDeny  L4038-4041  function async  calls: logTelemetry, json  tests: wo-en-route
vendorWriteScopeDenied  L4043-4101  function async  tabs: Work_Orders  calls: vendorWriteDeny, fetchTab, findWO, vendorOwnsWO, vendorWasHelperOn, helperVendorsOn, helperWriteLockReason, helperChecklistMerge  tests: vendor-write-scope, wo-en-route
getAttachments  L4103-4130  function async  tabs: Attachments, Properties, Tenants, Work_Orders  calls: json, fetchTab, fetchTabs, helperVendorsOn, attachmentScopeAllows, findWO, logTelemetry, vendorOwnsWO, ownerPick, scrubPortalMoney  tests: attachments-scope, owner-write-scope, portal-money-firewall, session-identity
viewInternalFile  L4141-4183  function async  tabs: Attachments, Properties, Receipts, Tenants, Vendor_Bills, Work_Orders  calls: json, fetchTab, fetchTabs, findWO, attachmentScopeAllows, helperVendorsOn, vendorOwnsWO, logTelemetry, getAccessToken, fileViewError
fileViewError  L4188-4192  function async  calls: logTelemetry, json
viewOwnerReceiptFile  L4211-4239  function async  tabs: Attachments, Properties, Work_Orders  calls: json, fetchTab, fetchTabs, findWO, getAccessToken, fileViewError
selfTestVendorFileView  L4252-4275  function async  calls: json, viewInternalFile
listAttachments  L4277-4283  function async  tabs: Attachments  calls: fetchTab, json
handlePhotoUploadClean  L4287-4366  function async  tabs: Attachments  calls: json, getAccessToken, findOrCreateFolder, uploadFileToDrive, driveShareAnyone, logTelemetry, ensureColumns, addRow, updateWOField  tests: photo-markup
isTenantCurrent  L4373-4389  function  tests: access-code-visibility, fix-check, tenant-dispatch-multi-tenant-unit, tenant-dispatch-whole-property (+5)
formatUnitLabel  L4400-4404  function  tests: buildium-notice-intake, estimate-sms, fix-check, intake-guided (+8)
currentTenantForDispatch  L4415-4422  function  calls: isTenantCurrent  tests: tenant-dispatch-multi-tenant-unit, tenant-dispatch-whole-property, tenant-privacy, wo-combine (+2)
tenantsForDispatch  L4443-4455  function  tests: fix-check, tenant-dispatch-multi-tenant-unit, wo-combine, wo-duplicate (+3)
isBackgroundWO  L4465-4478  function  tests: attachments-scope, tenant-roster, wo-combine, wo-duplicate (+2)
isTenantNotifiable  L4480-4487  function  calls: isTenantCurrent, isBackgroundWO  tests: wo-combine, wo-duplicate, wo-en-route, wo-split (+1)
roundUpTo15  L4489-4489  function
parseIdList  L4493-4498  function  tests: time-to-bill
linkTimeEntriesToBill  L4503-4520  function async  tabs: Time_Entries  calls: parseIdList, ensureColumns, fetchTab, updateRow  tests: time-to-bill
listTimeEntries  L4522-4558  function async  tabs: Time_Entries, Vendor_Bills  calls: json, fetchTab, invoiceV2OldBillFor, sheetsQuotaBusyError, softFail  tests: time-to-bill, wo-split
listBilledReceipts  L4564-4591  function async  tabs: Invoice_Review, Receipts, Vendor_Bills  calls: json, fetchTab, parseIdList, scopeCoveringSignatureForWO  tests: withdraw-approval
listReceipts  L4593-4609  function async  tabs: Receipts  calls: json, fetchTab, receiptIsNonBilling, invoiceV2SharedReceiptWarnings, softFail  tests: receipt-customer-card-nonbilling, withdraw-approval
receiptIsNonBilling  L4626-4631  function  tests: receipt-customer-card-nonbilling, scope-rc-materials
nonBillingReceiptIdsAmong  L4634-4639  function async  tabs: Receipts  calls: fetchTab, receiptIsNonBilling  tests: receipt-customer-card-nonbilling
addReceipt  L4640-4723  function async  tabs: Attachments, Receipts  calls: json, invoiceV2Refuse, findRecentDuplicate, ensureColumns, addRow, softFail, fetchTab, updateRowVerified, logTelemetry  tests: money-receipts-qb-failure-reports, qb-batch-and-reverse, receipt-attach-only, receipt-customer-card-nonbilling (+7)
_rcNorm  L4738-4738  function  tests: qb-batch-and-reverse, receipt-accuracy-wiring, receipt-customer-card-nonbilling, receipt-duplicate-checker (+9)
_rcPropActive  L4746-4746  function  tests: receipt-accuracy-wiring
matchReceiptCandidates  L4749-4767  function  calls: _rcPropActive, _rcNorm  tests: receipt-accuracy-wiring, receipt-accuracy
matchReceiptProperty  L4768-4771  function  calls: matchReceiptCandidates  tests: receipt-accuracy-wiring, receipt-accuracy, receipt-refund, receipt-suggest-core (+1)
_rcUnitKey  L4774-4778  function  calls: _rcNorm  tests: receipt-accuracy-wiring
receiptUnitHint  L4782-4804  function  calls: _rcUnitKey, _rcNorm  tests: receipt-accuracy-wiring, receipt-accuracy
_rcWoNum  L4810-4810  function  tests: receipt-accuracy-wiring
_rcWoOpenOn  L4811-4818  function  tests: receipt-accuracy-wiring
receiptWORef  L4819-4843  function  calls: _rcWoNum, _rcPropActive, _rcWoOpenOn  tests: receipt-accuracy-wiring
