# worker-3 - worker.js lines 8938-13061
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

scopeSigSkipIsInHouse  L8938-8938  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, scope-bill-gap, who-to-pay-clearing
scopeSigBillGap  L8948-8957  function  calls: scopeSigSkipIsInHouse  tests: scope-bill-gap
scopeSigFinalBillGap  L8965-8974  function  calls: scopeSigSkipIsInHouse
scopeProposalSignedList  L8978-9040  function async  tabs: Payment_Milestones, Properties, Receipts, Scope_Signatures, Scopes, Vendors  calls: scopeSigTab, fetchTab, fetchTabSoft, paymentMilestonesTab, softFail, parseJsonCell, scopeSigVendorBillAmount, scopeSigBillGap, scopeSigFinalBillGap, scopeMaterialsBudgetSummary, json  tests: money-proposals-qb-link-failure-reports, pending-info
scopeMaterialsBudgetSummary  L9046-9059  function  calls: receiptIsNonBilling  tests: receipt-customer-card-nonbilling, scope-rc-materials
scopeCoveringSignature  L9069-9076  function  tests: scope-rc-materials
scopeCoveringSignatureForWO  L9077-9084  function async  tabs: Scope_Signatures, Scopes  calls: isMissingTabError, fetchTab, scopeCoveringSignature  tests: qb-batch-and-reverse, receipt-customer-card-nonbilling, receipt-expense-path, receipt-split (+1)
scopeSigTrade  L9090-9100  function  tests: scope-book
scopeSigVendorBillAmount  L9106-9109  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, scope-book, who-to-pay-clearing
validateApprovalSource  L9135-9144  function  tests: vendor-standalone-billing-selfserve
vendorHasBillingPropertyAccess  L9149-9152  function  tests: vendor-standalone-billing-selfserve
computeStandaloneBillTotals  L9160-9174  function  tests: vendor-standalone-billing-selfserve
scopeSigResolveParties  L9176-9195  function async  tabs: Owners, Properties, Units, Vendors  calls: parseJsonCell, scopeParseItems, scopeSigTrade, fetchTabs, qbResolveBillTo, qbOwnerDisplayName, qbUnitLabel, qbPropertyDisplayName  tests: json-cells-money-failure-reports, scope-auto-bill
setMilestonePendingInfo  L9216-9240  function async  tabs: Payment_Milestones  calls: json, paymentMilestonesTab, ensureColumns, fetchTab, updateRow  tests: pending-info
setMilestoneCustomerAmount  L9247-9301  function async  tabs: Payment_Milestones, Scope_Signatures  calls: json, money2, paymentMilestonesTab, fetchTab, ensureColumns, updateRowVerified, logTelemetry  tests: milestone-amount-and-deposit-link
scopeProposalBillMilestones  L9303-9604  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes, Work_Orders  calls: json, scopeSigTab, paymentMilestonesTab, fetchTab, qbAccessToken, qbSendInvoiceEmail, ensureColumns, updateRow, arReminderLog, scopeSigResolveParties, scopeVendorPayableSchedule, scopeInvoiceHead (+16)  tests: milestone-amount-and-deposit-link, pending-info, scope-auto-bill, scope-wo-vendor-sync (+1)
scopeProposalBook  L9606-9741  function async  tabs: Scope_Signatures, Scopes  calls: json, scopeSigTab, fetchTab, scopesTab, scopeSigVendorBillAmount, scopeSigResolveParties, qbBillToNote, scopeInvoiceHead, fetchConfig, instantFeeConfig, vendorBillAdjustments, instantPayEnabled (+8)  tests: pending-info, scope-wo-vendor-sync
scopeProposalUnbook  L9753-9785  function async  tabs: Scope_Signatures, Scopes  calls: json, scopeSigTab, fetchTab, qbAccessToken, qbDeleteInvoiceSafe, qbDeleteBillSafe, updateRow, scopesTab, updateWOFields  tests: scope-unbook
scopeProposalBookFinal  L9804-9963  function async  tabs: Scope_Signatures, Scopes, Work_Orders  calls: json, scopeSigTab, ensureColumns, fetchTab, scopesTab, scopeSigVendorBillAmount, scopeSigResolveParties, qbBillToNote, scopeWorkDoneForInvoice, scopeInvoiceHead, fetchConfig, instantFeeConfig (+11)  tests: scope-book, wo-deposit
scopeProposalAdjustBill  L9983-10030  function async  tabs: Scope_Signatures  calls: json, scopeSigTab, fetchTab, qbAccessToken, qbApi, qbFault  tests: receipt-refund
scopeProposalUnbookFinal  L10039-10064  function async  tabs: Scope_Signatures, Scopes  calls: json, scopeSigTab, fetchTab, qbAccessToken, qbDeleteInvoiceSafe, qbDeleteBillSafe, updateRow, scopesTab
resolveHubHourlyRate  L10073-10085  function async  tabs: Owners, Properties, Work_Orders  calls: fetchTabs, findWO
addTimeEntry  L10087-10137  function async  tabs: Time_Entries, Vendors  calls: json, bidGroupWriteBlock, roundUpTo15, isInvoiceV2, invoiceV2Refuse, fetchTab, resolveHubHourlyRate, findRecentDuplicate, ensureColumns, addRow  tests: vendor-invoice-english, wo-duplicate
useTimeEntryNotes  L10145-10178  function async  tabs: Time_Entries  calls: json, logTelemetry, fetchTab, timeEntriesWithUsableNotes, ensureColumns, updateRowVerified  tests: invoice-wo1169-detail
listWOTenants  L10180-10185  function async  tabs: WO_Tenants  calls: json, fetchTab
addTenantToWO  L10187-10200  function async  tabs: Tenants, WO_Tenants, Work_Orders  calls: json, fetchTab, findWO, isBackgroundWO, addRow
removeTenantFromWO  L10202-10207  function async  tabs: WO_Tenants  calls: json, fetchTab, updateRow
respErrText  L10212-10215  function async
tenantMarkMovedOut  L10216-10268  function async  tabs: Tenants, Units, WO_Tenants, Work_Orders  calls: ensureColumns, updateRow, fail, respErrText, fetchTab, fetchTabs, logTelemetry
processMoveOut  L10270-10284  function async  calls: json, tenantMarkMovedOut
rosterNormDate  L10313-10323  function  tests: contact-role-collision, owner-onboarding, tenant-roster
rosterUnitKey  L10324-10326  function  tests: tenant-roster
rosterNameFields  L10329-10334  function  tests: tenant-roster
rosterNameKey  L10335-10337  function  tests: tenant-roster
rosterSplitName  L10338-10343  function  tests: tenant-roster
rosterFindProperty  L10347-10363  function  calls: qbNormAddress  tests: tenant-roster
rosterPlan  L10369-10540  function  calls: rosterSplitName, normalizePhone, firstPhone, rosterNormDate, rosterFindProperty, rosterUnitKey, rosterNameKey, tenantMovedOut, rosterNameFields  tests: tenant-roster
rosterWriteTenant  L10543-10552  function async  tabs: Tenants  calls: updateRow, respErrText, fetchTab
rosterOwnerId  L10555-10558  function  tests: owner-approvals
ownerApprovalsEnabled  L10570-10570  function
ownerApprovalTotal  L10573-10584  function  calls: parseJsonCell  tests: json-cells-money-failure-reports
ownerApprovalCards  L10588-10615  function  calls: ownerApprovalTotal  tests: json-cells-money-failure-reports
ownerApprovals  L10617-10633  function async  tabs: Properties, Scope_Signatures, Scopes, Units  calls: rosterOwnerId, json, fetchConfig, ownerApprovalsEnabled, scopesTab, scopeSigTab, fetchTabs, ownerApprovalCards, makeSessionToken  tests: json-cells-money-failure-reports
ownerApprovalAlertText  L10635-10641  function  calls: clean
ownerApprovalRespond  L10643-10703  function async  tabs: Properties, Scope_Signatures, Scopes, Units  calls: rosterOwnerId, json, fetchConfig, ownerApprovalsEnabled, scopesTab, scopeSigTab, fetchTabs, logTelemetry, schedErrText, ensureColumns, updateRowVerified, getAdminSmsRecipient (+5)  tests: owner-approvals
ownerRosterList  L10706-10722  function async  tabs: Properties, Tenants, Units  calls: rosterOwnerId, json, fetchTabs, tenantMovedOut  tests: tenant-insurance
rosterLoadPlan  L10724-10734  function async  tabs: Owners, Properties, Tenants, Units  calls: fetchTabs, rosterPlan
ownerRosterPreview  L10737-10743  function async  calls: rosterOwnerId, json, rosterLoadPlan
ownerRosterApply  L10746-10854  function async  tabs: Roster_Imports, Tenants, Units  calls: rosterOwnerId, json, rosterLoadPlan, logTelemetry, ensureColumns, ensureTab, rosterWriteTenant, tenantMarkMovedOut, addRow, fetchTab, normalizePhone, updateRow (+2)
rosterFlipDueMoveOuts  L10859-10880  function async  tabs: Tenants  calls: fetchTab, tenantMarkMovedOut, logTelemetry
tenantDatesError  L10886-10902  function  calls: rosterNormDate  tests: contact-role-collision, owner-onboarding, tenant-roster
tenantAddGuarded  L10903-10915  function async  tabs: Tenants  calls: tenantDatesError, logTelemetry, json, rosterNormDate, addRow
tenantInsuranceStatus  L10926-10932  function  tests: tenant-insurance
tenantInsurancePlan  L10934-10960  function  tests: tenant-insurance
tenantInsuranceChangeNote  L10962-10968  function  tests: tenant-insurance
tenantInsuranceLog  L10969-10971  function async  calls: logTelemetry, tenantInsuranceChangeNote
tenantUpdateGuarded  L10973-10983  function async  tabs: Tenants  calls: rosterNormDate, json, tenantInsuranceUpdate, updateRow
tenantInsuranceUpdate  L10985-11004  function async  tabs: Tenants  calls: tenantInsurancePlan, json, fetchTab, ensureColumns, invalidateTabCache, updateRowVerified, tenantInsuranceLog, softFail  tests: tenant-insurance
tenantInsuranceCert  L11006-11047  function async  tabs: Tenants  calls: json, fetchTab, ensureColumns, invalidateTabCache, updateRowVerified, tenantInsuranceLog, softFail, getAccessToken, findOrCreateFolder, uploadFileToDrive  tests: tenant-insurance
tenantInsuranceCertView  L11049-11067  function async  tabs: Tenants  calls: json, fetchTab, getAccessToken, logTelemetry  tests: tenant-insurance
resolveTenantWOAccess  L11087-11098  function  tests: portal-admin-view, property-toggles, tenant-submit-request, tenant-wo-toggle
resolveTenantSubmitAccess  L11100-11107  function async  tabs: Owners, Properties  calls: fetchTabs, resolveTenantWOAccess  tests: tenant-submit-request
setOwnerTenantWOToggle  L11109-11115  function async  tabs: Owners  calls: json, ensureColumns, updateRow  tests: tenant-held-display
setPropertyTenantWOToggle  L11117-11123  function async  tabs: Properties  calls: json, ensureColumns, updateRow
setOwnerHeldContactNote  L11132-11136  function async  tabs: Owners  calls: json, ensureColumns, updateRow  tests: tenant-held-display
tenantWOSettingsSummary  L11142-11169  function async  tabs: Owners, Properties, Units  calls: fetchTabs, resolveTenantWOAccess, json
claimWOSignature  L11179-11188  function  tests: vendor-additional-work, wo-duplicate-race
triageByRules  L11251-11275  function  tests: wo-triage
triageParseKeywords  L11278-11290  function  tests: wo-triage
triageCfgGet  L11291-11291  function  tests: json-cells-safe-failure-reports
triageEnabled  L11292-11292  function  calls: triageCfgGet  tests: wo-triage
triageSla  L11293-11297  function  calls: triageCfgGet, parseJsonCell  tests: json-cells-safe-failure-reports, wo-triage
triageWorkOrder  L11299-11324  function async  tabs: Work_Orders  calls: fetchConfig, triageEnabled, triageParseKeywords, triageCfgGet, reportFailure, logTelemetry, schedErrText, triageSla, triageByRules, ensureColumns, updateRowVerified, logWOAudit  tests: json-cells-safe-failure-reports, wo-triage
triageIntakeSafe  L11326-11334  function async  calls: triageWorkOrder, schedErrText, logTelemetry, reportFailure  tests: buildium-notice-intake, wo-triage
woTriageSet  L11336-11353  function async  tabs: Work_Orders  calls: json, findWO, fetchTab, fetchConfig, triageSla, ensureColumns, updateRowVerified, logWOAudit, reportFailure, schedErrText  tests: wo-triage
woTriagePreview  L11355-11359  function async  calls: fetchConfig, triageParseKeywords, triageCfgGet, triageByRules, json, triageSla, triageEnabled  tests: wo-triage
intakeOn  L11371-11371  function  tests: intake-guided, portal-admin-view
intakeEmergencyWords  L11372-11376  function  tests: intake-guided
intakeWordHit  L11377-11381  function  tests: intake-guided
intakeClean  L11383-11389  function  tests: intake-guided
intakeDecide  L11390-11395  function  calls: intakeWordHit  tests: intake-guided
intakeAlertText  L11397-11404  function  calls: clean  tests: intake-guided
intakeTextAdmin  L11405-11415  function async  calls: fetchConfig, smsGatedSend, isStaging  tests: intake-guided
intakeReadRow  L11416-11422  function async  calls: sheetsRequest, idColIndex  tests: intake-guided
intakeAfterCreate  L11424-11456  function async  tabs: Properties, Units  calls: intakeReadRow, updateWOFields, reportFailure, fetchTabs, formatUnitLabel, intakeTextAdmin, intakeAlertText, pushNotify  tests: intake-guided
processIntakeEmergencyRecheck  L11458-11483  function async  calls: fetchConfig, intakeOn, sheetsRequest, intakeTextAdmin, intakeAlertText, updateWOFields, reportFailure  tests: intake-guided
intakeAck  L11485-11494  function async  calls: json, intakeReadRow, updateWOFields  tests: intake-guided
intakeDeflected  L11496-11506  function async  tabs: Tenants  calls: fetchTab, logTelemetry, json, reportFailure  tests: intake-guided
woCreateNotifyPlan  L11514-11576  function async  tabs: Owners, Properties, Tenants, Units, Vendors  calls: fetchTabs, fetchConfig, smsGateEvalFor, formatUnitLabel, tenantsForDispatch, open, shouldNotifyOwner, propUnitText, isTenantNotifiable, vendorAssignEmailPlan, reportFailure, woJobLabel (+2)  tests: wo-silent-mode
woNotifyPreview  L11577-11585  function async  calls: woCreateNotifyPlan, json, reportFailure  tests: wo-silent-mode
woSetNotifyMode  L11588-11623  function async  tabs: Work_Orders  calls: json, woMuteList, findWO, fetchTab, woIsSilent, woHiddenFromOwner, ensureColumns, updateWOFields, invalidateTabCache, reportFailure, logWOAudit  tests: wo-silent-mode, wo-who-gets-messages
createWorkOrder  L11625-11821  function async  tabs: Owners, Properties, Tenants, Units, WO_Tenants, Work_Orders  calls: claimWOSignature, findRecentDuplicate, json, ensureColumns, fetchConfig, intakeOn, intakeClean, intakeDecide, intakeEmergencyWords, woMuteList, findWO, fetchTab (+21)  tests: buildium-notice-intake, dupe-guard, failure-alert-dead-man-switch, intake-guided (+12)
intakeFlatten  L11851-11862  function  tests: buildium-notice-intake, email-intake-buildium
intakeBetween  L11864-11872  function  tests: buildium-notice-intake, email-intake-buildium
intakeParseContacts  L11876-11897  function  calls: start  tests: buildium-notice-intake, email-intake-buildium
parseBuildiumEmail  L11899-11930  function  calls: intakeFlatten, intakeBetween, intakeParseContacts  tests: buildium-notice-intake, email-intake-buildium
parseBuildiumNotice  L11935-11951  function  calls: intakeFlatten  tests: buildium-notice-intake, email-intake-buildium
intakeNear  L11959-11959  function  tests: buildium-notice-intake, email-intake-buildium
intakePairCandidates  L11964-11969  function  calls: intakeNear  tests: buildium-notice-intake, email-intake-buildium
intakeNormLocation  L11973-11978  function  calls: qbNormAddress  tests: buildium-notice-intake, email-intake-buildium
intakeMatchProperty  L11982-12005  function  calls: intakeNormLocation, qbNormAddress  tests: buildium-notice-intake, email-intake-buildium
intakeResolveUnit  L12009-12026  function  calls: qbNormAddress  tests: buildium-notice-intake, email-intake-buildium
intakeMatchTenant  L12030-12038  function  tests: buildium-notice-intake, email-intake-buildium
intakeAnalyze  L12041-12070  function async  tabs: Properties, Tenants, Units  calls: parseBuildiumEmail, fetchTabs, intakeMatchProperty, intakeResolveUnit, intakeMatchTenant  tests: buildium-notice-intake
intakeEnsureTab  L12078-12081  function async  tabs: Intake_Queue  calls: ensureTab, ensureColumns  tests: buildium-notice-intake
intakeAppendRow  L12083-12091  function async  tabs: Intake_Queue  calls: intakeEnsureTab, addRow, fetchTab  tests: buildium-notice-intake
intakeSmsAdmin  L12093-12103  function async  calls: fetchConfig, smsGatedSend, isStaging  tests: buildium-notice-intake
intakeTelemetry  L12105-12108  function async  calls: logTelemetry  tests: buildium-notice-intake
intakeSenderOk  L12112-12114  function  tests: buildium-notice-intake, email-intake-buildium
intakeEmail  L12117-12285  function async  tabs: Intake_Queue, Work_Orders  calls: json, intakeSenderOk, intakeNotice, intakeAnalyze, intakeEnsureTab, fetchTab, intakePairCandidates, intakeAppendRow, intakeSmsAdmin, updateRow, intakeTelemetry, normalizePhone (+6)  tests: buildium-notice-intake
intakeNotice  L12290-12421  function async  tabs: Intake_Queue, Properties, Units, Work_Orders  calls: parseBuildiumNotice, fetchTabs, intakeMatchProperty, intakeResolveUnit, json, intakeEnsureTab, fetchTab, updateRow, intakeAppendRow, save, intakeSmsAdmin, intakeTelemetry (+6)  tests: buildium-notice-intake
intakeRetry  L12425-12432  function async  tabs: Intake_Queue  calls: intakeEnsureTab, fetchTab, json, intakeEmail
intakeQueueList  L12435-12440  function async  tabs: Intake_Queue  calls: fetchTab, isMissingTabError, json
smsIntakeGuessTrade  L12466-12470  function  tests: sms-intake
smsIntakeKeyword  L12472-12478  function  tests: sms-intake
smsIntakeMedia  L12480-12487  function  tests: sms-intake
smsIntakeBasicAuth  L12489-12489  function  calls: bytesToB64
smsIntakeJson  L12490-12490  function
smsIntakeEmptyReply  L12491-12491  function
smsIntakeOn  L12492-12492  arrow
smsIntakeLast4  L12493-12493  arrow
smsIntakeFirstName  L12494-12494  arrow
smsIntakeAlertText  L12496-12499  function  calls: smsSanitizeText, smsShort
smsIntakeFail  L12501-12505  function async  calls: reportFailure, smsMaskPhones
smsIntakeRoute  L12508-12521  function async  calls: smsIntakeKeyword, smsIntakeEmptyReply, smsIntakeMedia, normalizePhone, smsIntakeGuard, smsIntakeDraft, smsIntakePark
smsIntakeGuard  L12524-12539  function async  tabs: Intake_Queue  calls: smsIntakeFail, smsIntakeLast4, intakeEnsureTab, fetchTab, intakeSmsAdmin, intakeAppendRow, smsIntakeEmptyReply
smsIntakePark  L12542-12566  function async  tabs: Intake_Queue  calls: intakeEnsureTab, fetchTab, smsIntakeEmptyReply, smsIntakeLast4, smsIntakeJson, updateRow, intakeAppendRow, smsShort, smsIntakeGuessTrade, smsIntakeOn, intakeSmsAdmin, smsSanitizeText (+1)
smsIntakeDraft  L12568-12609  function async  tabs: Intake_Queue, Properties, Units  calls: intakeEnsureTab, fetchTab, smsIntakeEmptyReply, smsIntakeJson, updateRow, smsIntakeGuessTrade, fetchTabs, formatUnitLabel, resolveTenantSubmitAccess, intakeAppendRow, smsIntakeFirstName, smsShort (+6)
smsIntakeIsOurs  L12612-12612  arrow
smsIntakeCard  L12613-12625  function  calls: smsIntakeJson, smsIntakeFirstName, smsShort, smsIntakeNotifyReadout
smsIntakeNotifyReadout  L12627-12638  function  calls: smsGatePreview
smsIntakeList  L12640-12650  function async  tabs: Intake_Queue, Owners, Properties, Tenants, Work_Orders  calls: fetchTab, isMissingTabError, fetchConfig, smsIntakeCard, json, smsIntakeOn
smsIntakeRowFor  L12651-12656  function async  tabs: Intake_Queue  calls: intakeEnsureTab, fetchTab, smsIntakeIsOurs
smsIntakeMark  L12657-12663  function async  tabs: Intake_Queue  calls: updateRow, fetchTab
smsIntakeConfirm  L12665-12701  function async  tabs: Intake_Queue, Work_Orders  calls: smsIntakeRowFor, json, smsIntakeMark, createWorkOrder, ensureColumns, updateWOFields, fetchTab, smsIntakeFail, updateRow, smsIntakeCopyPhotos
smsIntakeCopyPhotos  L12703-12750  function async  tabs: Attachments, Intake_Queue, Properties  calls: fetchTab, smsIntakeJson, getAccessToken, findOrCreateFolder, smsIntakeBasicAuth, uploadFileToDrive, driveShareAnyone, addRow, updateWOField, updateRow, smsIntakeFail
smsIntakeRetryPhotos  L12752-12757  function async  calls: smsIntakeRowFor, json, smsIntakeCopyPhotos
smsIntakeAddToWO  L12759-12773  function async  tabs: Tenants, Work_Orders  calls: smsIntakeRowFor, json, fetchTab, smsIntakeFirstName, addWONote, smsIntakeFail, smsIntakeMark, smsIntakeCopyPhotos
smsIntakeDismiss  L12775-12784  function async  calls: json, smsIntakeRowFor, smsIntakeMark
smsIntakeRestore  L12785-12791  function async  calls: smsIntakeRowFor, json, smsIntakeMark
smsIntakeLink  L12793-12804  function async  tabs: Properties, Tenants, Units  calls: smsIntakeRowFor, json, fetchTab, fetchTabs, smsIntakeMark, formatUnitLabel
smsIntakeMediaProxy  L12806-12818  function async  calls: smsIntakeRowFor, json, smsIntakeJson, smsIntakeBasicAuth
workorderSelfServe  L12828-12870  function async  tabs: Properties, Vendors, Work_Orders  calls: json, validateApprovalSource, fetchTabs, ensureColumns, createWorkOrder, assignVendor
addonIsDraft  L12893-12893  function  tests: vendor-additional-work-shape, vendor-additional-work
addonIsChild  L12894-12894  function  tests: send-failure-reports, vendor-additional-work
addonActingVendor  L12898-12900  function  tests: vendor-additional-work
addonValidateStart  L12903-12917  function  tests: vendor-additional-work
addonMissingPhotoItems  L12920-12929  function  tests: vendor-additional-work
addonParseItems  L12931-12931  function  calls: parseJsonCell  tests: json-cells-money-failure-reports, send-failure-reports, vendor-additional-work-shape, vendor-additional-work
addonLatestEstimate  L12932-12935  function  tests: send-failure-reports, vendor-additional-work-shape, vendor-additional-work
addonStart  L12938-12980  function async  tabs: Work_Orders  calls: json, addonValidateStart, fetchTab, findWO, addonActingVendor, ensureColumns, createWorkOrder, addonParseItems, assignVendor, updateWOFields  tests: vendor-additional-work
addonSubmit  L12984-13022  function async  tabs: Attachments, Estimates, Work_Orders  calls: json, fetchTab, findWO, addonIsChild, addonActingVendor, addonLatestEstimate, addonParseItems, addonMissingPhotoItems, addEstimateVersion, updateWOFields  tests: vendor-additional-work
addonWithdraw  L13025-13049  function async  tabs: Estimates, Work_Orders  calls: json, fetchTab, findWO, addonIsChild, addonActingVendor, addonLatestEstimate, ensureColumns, updateWOFields, updateRow, logWOAudit  tests: vendor-additional-work
addonPhotosByItem  L13052-13061  function  tests: send-failure-reports, vendor-additional-work-shape, vendor-additional-work
