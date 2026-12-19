# worker-3 - worker.js lines 8895-12965
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

scopeSigFinalBillGap  L8895-8904  function  calls: scopeSigSkipIsInHouse
scopeProposalSignedList  L8908-8967  function async  tabs: Payment_Milestones, Properties, Receipts, Scope_Signatures, Scopes, Vendors  calls: scopeSigTab, fetchTab, fetchTabSoft, paymentMilestonesTab, softFail, parseJsonCell, scopeSigVendorBillAmount, scopeSigBillGap, scopeSigFinalBillGap, scopeMaterialsBudgetSummary, json  tests: money-proposals-qb-link-failure-reports, pending-info
scopeMaterialsBudgetSummary  L8973-8986  function  calls: receiptIsNonBilling  tests: receipt-customer-card-nonbilling, scope-rc-materials
scopeCoveringSignature  L8996-9003  function  tests: scope-rc-materials
scopeCoveringSignatureForWO  L9004-9011  function async  tabs: Scope_Signatures, Scopes  calls: isMissingTabError, fetchTab, scopeCoveringSignature  tests: qb-batch-and-reverse, receipt-customer-card-nonbilling, receipt-expense-path, receipt-split (+1)
scopeSigTrade  L9017-9027  function  tests: scope-book
scopeSigVendorBillAmount  L9033-9036  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, scope-book, who-to-pay-clearing
validateApprovalSource  L9062-9071  function  tests: vendor-standalone-billing-selfserve
vendorHasBillingPropertyAccess  L9076-9079  function  tests: vendor-standalone-billing-selfserve
computeStandaloneBillTotals  L9087-9101  function  tests: vendor-standalone-billing-selfserve
scopeSigResolveParties  L9103-9122  function async  tabs: Owners, Properties, Units, Vendors  calls: parseJsonCell, scopeParseItems, scopeSigTrade, fetchTabs, qbResolveBillTo, qbOwnerDisplayName, qbUnitLabel, qbPropertyDisplayName  tests: json-cells-money-failure-reports
setMilestonePendingInfo  L9143-9167  function async  tabs: Payment_Milestones  calls: json, paymentMilestonesTab, ensureColumns, fetchTab, updateRow  tests: pending-info
setMilestoneCustomerAmount  L9174-9228  function async  tabs: Payment_Milestones, Scope_Signatures  calls: json, money2, paymentMilestonesTab, fetchTab, ensureColumns, updateRowVerified, logTelemetry  tests: milestone-amount-and-deposit-link
scopeProposalBillMilestones  L9230-9460  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes, Work_Orders  calls: json, scopeSigTab, paymentMilestonesTab, fetchTab, scopeSigResolveParties, scopeVendorPayableSchedule, scopeSafeTitle, scopeWorkDoneForInvoice, qbBillToNote, fetchConfig, instantFeeConfig, instantPayEnabled (+12)  tests: milestone-amount-and-deposit-link, pending-info, scope-wo-vendor-sync, wo-deposit
scopeProposalBook  L9462-9597  function async  tabs: Scope_Signatures, Scopes  calls: json, scopeSigTab, fetchTab, scopesTab, scopeSigVendorBillAmount, scopeSigResolveParties, qbBillToNote, scopeSafeTitle, fetchConfig, instantFeeConfig, vendorBillAdjustments, instantPayEnabled (+8)  tests: pending-info, scope-wo-vendor-sync
scopeProposalUnbook  L9609-9641  function async  tabs: Scope_Signatures, Scopes  calls: json, scopeSigTab, fetchTab, qbAccessToken, qbDeleteInvoiceSafe, qbDeleteBillSafe, updateRow, scopesTab, updateWOFields  tests: scope-unbook
scopeProposalBookFinal  L9660-9819  function async  tabs: Scope_Signatures, Scopes, Work_Orders  calls: json, scopeSigTab, ensureColumns, fetchTab, scopesTab, scopeSigVendorBillAmount, scopeSigResolveParties, qbBillToNote, scopeWorkDoneForInvoice, scopeSafeTitle, fetchConfig, instantFeeConfig (+11)  tests: scope-book, wo-deposit
scopeProposalAdjustBill  L9839-9886  function async  tabs: Scope_Signatures  calls: json, scopeSigTab, fetchTab, qbAccessToken, qbApi, qbFault  tests: receipt-refund
scopeProposalUnbookFinal  L9895-9920  function async  tabs: Scope_Signatures, Scopes  calls: json, scopeSigTab, fetchTab, qbAccessToken, qbDeleteInvoiceSafe, qbDeleteBillSafe, updateRow, scopesTab
resolveHubHourlyRate  L9929-9941  function async  tabs: Owners, Properties, Work_Orders  calls: fetchTabs, findWO
addTimeEntry  L9943-9993  function async  tabs: Time_Entries, Vendors  calls: json, bidGroupWriteBlock, roundUpTo15, isInvoiceV2, invoiceV2Refuse, fetchTab, resolveHubHourlyRate, findRecentDuplicate, ensureColumns, addRow  tests: wo-duplicate
useTimeEntryNotes  L10001-10034  function async  tabs: Time_Entries  calls: json, logTelemetry, fetchTab, timeEntriesWithUsableNotes, ensureColumns, updateRowVerified  tests: invoice-wo1169-detail
listWOTenants  L10036-10041  function async  tabs: WO_Tenants  calls: json, fetchTab
addTenantToWO  L10043-10056  function async  tabs: Tenants, WO_Tenants, Work_Orders  calls: json, fetchTab, findWO, isBackgroundWO, addRow
removeTenantFromWO  L10058-10063  function async  tabs: WO_Tenants  calls: json, fetchTab, updateRow
respErrText  L10068-10071  function async
tenantMarkMovedOut  L10072-10124  function async  tabs: Tenants, Units, WO_Tenants, Work_Orders  calls: ensureColumns, updateRow, fail, respErrText, fetchTab, fetchTabs, logTelemetry
processMoveOut  L10126-10140  function async  calls: json, tenantMarkMovedOut
rosterNormDate  L10169-10179  function  tests: owner-onboarding, tenant-roster
rosterUnitKey  L10180-10182  function  tests: tenant-roster
rosterNameFields  L10185-10190  function  tests: tenant-roster
rosterNameKey  L10191-10193  function  tests: tenant-roster
rosterSplitName  L10194-10199  function  tests: tenant-roster
rosterFindProperty  L10203-10219  function  calls: qbNormAddress  tests: tenant-roster
rosterPlan  L10225-10396  function  calls: rosterSplitName, normalizePhone, firstPhone, rosterNormDate, rosterFindProperty, rosterUnitKey, rosterNameKey, tenantMovedOut, rosterNameFields  tests: tenant-roster
rosterWriteTenant  L10399-10408  function async  tabs: Tenants  calls: updateRow, respErrText, fetchTab
rosterOwnerId  L10411-10414  function  tests: owner-approvals
ownerApprovalsEnabled  L10426-10426  function
ownerApprovalTotal  L10429-10440  function  calls: parseJsonCell  tests: json-cells-money-failure-reports
ownerApprovalCards  L10444-10471  function  calls: ownerApprovalTotal  tests: json-cells-money-failure-reports
ownerApprovals  L10473-10489  function async  tabs: Properties, Scope_Signatures, Scopes, Units  calls: rosterOwnerId, json, fetchConfig, ownerApprovalsEnabled, scopesTab, scopeSigTab, fetchTabs, ownerApprovalCards, makeSessionToken  tests: json-cells-money-failure-reports
ownerApprovalAlertText  L10491-10497  function
ownerApprovalRespond  L10499-10559  function async  tabs: Properties, Scope_Signatures, Scopes, Units  calls: rosterOwnerId, json, fetchConfig, ownerApprovalsEnabled, scopesTab, scopeSigTab, fetchTabs, logTelemetry, schedErrText, ensureColumns, updateRowVerified, getAdminSmsRecipient (+5)  tests: owner-approvals
ownerRosterList  L10562-10578  function async  tabs: Properties, Tenants, Units  calls: rosterOwnerId, json, fetchTabs, tenantMovedOut  tests: tenant-insurance
rosterLoadPlan  L10580-10590  function async  tabs: Owners, Properties, Tenants, Units  calls: fetchTabs, rosterPlan
ownerRosterPreview  L10593-10599  function async  calls: rosterOwnerId, json, rosterLoadPlan
ownerRosterApply  L10602-10710  function async  tabs: Roster_Imports, Tenants, Units  calls: rosterOwnerId, json, rosterLoadPlan, logTelemetry, ensureColumns, ensureTab, rosterWriteTenant, tenantMarkMovedOut, addRow, fetchTab, normalizePhone, updateRow (+2)
rosterFlipDueMoveOuts  L10715-10736  function async  tabs: Tenants  calls: fetchTab, tenantMarkMovedOut, logTelemetry
tenantDatesError  L10742-10758  function  calls: rosterNormDate  tests: owner-onboarding, tenant-roster
tenantAddGuarded  L10759-10771  function async  tabs: Tenants  calls: tenantDatesError, logTelemetry, json, rosterNormDate, addRow
tenantInsuranceStatus  L10782-10788  function  tests: tenant-insurance
tenantInsurancePlan  L10790-10816  function  tests: tenant-insurance
tenantInsuranceChangeNote  L10818-10824  function  tests: tenant-insurance
tenantInsuranceLog  L10825-10827  function async  calls: logTelemetry, tenantInsuranceChangeNote
tenantUpdateGuarded  L10829-10839  function async  tabs: Tenants  calls: rosterNormDate, json, tenantInsuranceUpdate, updateRow
tenantInsuranceUpdate  L10841-10860  function async  tabs: Tenants  calls: tenantInsurancePlan, json, fetchTab, ensureColumns, invalidateTabCache, updateRowVerified, tenantInsuranceLog, softFail  tests: tenant-insurance
tenantInsuranceCert  L10862-10903  function async  tabs: Tenants  calls: json, fetchTab, ensureColumns, invalidateTabCache, updateRowVerified, tenantInsuranceLog, softFail, getAccessToken, findOrCreateFolder, uploadFileToDrive  tests: tenant-insurance
tenantInsuranceCertView  L10905-10923  function async  tabs: Tenants  calls: json, fetchTab, getAccessToken, logTelemetry  tests: tenant-insurance
resolveTenantWOAccess  L10943-10954  function  tests: portal-admin-view, property-toggles, tenant-submit-request, tenant-wo-toggle
resolveTenantSubmitAccess  L10956-10963  function async  tabs: Owners, Properties  calls: fetchTabs, resolveTenantWOAccess  tests: tenant-submit-request
setOwnerTenantWOToggle  L10965-10971  function async  tabs: Owners  calls: json, ensureColumns, updateRow  tests: tenant-held-display
setPropertyTenantWOToggle  L10973-10979  function async  tabs: Properties  calls: json, ensureColumns, updateRow
setOwnerHeldContactNote  L10988-10992  function async  tabs: Owners  calls: json, ensureColumns, updateRow  tests: tenant-held-display
tenantWOSettingsSummary  L10998-11025  function async  tabs: Owners, Properties, Units  calls: fetchTabs, resolveTenantWOAccess, json
claimWOSignature  L11035-11044  function  tests: vendor-additional-work, wo-duplicate-race
triageByRules  L11107-11131  function  tests: wo-triage
triageParseKeywords  L11134-11146  function  tests: wo-triage
triageCfgGet  L11147-11147  function  tests: json-cells-safe-failure-reports
triageEnabled  L11148-11148  function  calls: triageCfgGet  tests: wo-triage
triageSla  L11149-11153  function  calls: triageCfgGet, parseJsonCell  tests: json-cells-safe-failure-reports, wo-triage
triageWorkOrder  L11155-11180  function async  tabs: Work_Orders  calls: fetchConfig, triageEnabled, triageParseKeywords, triageCfgGet, reportFailure, logTelemetry, schedErrText, triageSla, triageByRules, ensureColumns, updateRowVerified, logWOAudit  tests: json-cells-safe-failure-reports, wo-triage
triageIntakeSafe  L11182-11190  function async  calls: triageWorkOrder, schedErrText, logTelemetry, reportFailure  tests: buildium-notice-intake, wo-triage
woTriageSet  L11192-11209  function async  tabs: Work_Orders  calls: json, findWO, fetchTab, fetchConfig, triageSla, ensureColumns, updateRowVerified, logWOAudit, reportFailure, schedErrText  tests: wo-triage
woTriagePreview  L11211-11215  function async  calls: fetchConfig, triageParseKeywords, triageCfgGet, triageByRules, json, triageSla, triageEnabled  tests: wo-triage
intakeOn  L11227-11227  function  tests: intake-guided, portal-admin-view
intakeEmergencyWords  L11228-11232  function  tests: intake-guided
intakeWordHit  L11233-11237  function  tests: intake-guided
intakeClean  L11239-11245  function  tests: intake-guided
intakeDecide  L11246-11251  function  calls: intakeWordHit  tests: intake-guided
intakeAlertText  L11253-11260  function  tests: intake-guided
intakeTextAdmin  L11261-11271  function async  calls: fetchConfig, smsGatedSend, isStaging  tests: intake-guided
intakeReadRow  L11272-11278  function async  calls: sheetsRequest, idColIndex  tests: intake-guided
intakeAfterCreate  L11280-11312  function async  tabs: Properties, Units  calls: intakeReadRow, updateWOFields, reportFailure, fetchTabs, formatUnitLabel, intakeTextAdmin, intakeAlertText, pushNotify  tests: intake-guided
processIntakeEmergencyRecheck  L11314-11339  function async  calls: fetchConfig, intakeOn, sheetsRequest, intakeTextAdmin, intakeAlertText, updateWOFields, reportFailure  tests: intake-guided
intakeAck  L11341-11350  function async  calls: json, intakeReadRow, updateWOFields  tests: intake-guided
intakeDeflected  L11352-11362  function async  tabs: Tenants  calls: fetchTab, logTelemetry, json, reportFailure  tests: intake-guided
woCreateNotifyPlan  L11370-11431  function async  tabs: Owners, Properties, Tenants, Units, Vendors  calls: fetchTabs, fetchConfig, smsGateEvalFor, formatUnitLabel, tenantsForDispatch, open, shouldNotifyOwner, propUnitText, isTenantNotifiable, vendorAssignEmailPlan, reportFailure, woJobLabel (+1)  tests: wo-silent-mode
woNotifyPreview  L11432-11440  function async  calls: woCreateNotifyPlan, json, reportFailure  tests: wo-silent-mode
woSetNotifyMode  L11442-11455  function async  tabs: Work_Orders  calls: json, findWO, fetchTab, woIsSilent, ensureColumns, updateWOFields, logWOAudit  tests: wo-silent-mode
createWorkOrder  L11457-11645  function async  tabs: Owners, Properties, Tenants, Units, WO_Tenants, Work_Orders  calls: claimWOSignature, findRecentDuplicate, json, ensureColumns, fetchConfig, intakeOn, intakeClean, intakeDecide, intakeEmergencyWords, woIsSilent, findWO, fetchTab (+18)  tests: buildium-notice-intake, dupe-guard, failure-alert-dead-man-switch, intake-guided (+11)
intakeFlatten  L11675-11686  function  tests: buildium-notice-intake, email-intake-buildium
intakeBetween  L11688-11696  function  tests: buildium-notice-intake, email-intake-buildium
intakeParseContacts  L11700-11721  function  calls: start  tests: buildium-notice-intake, email-intake-buildium
parseBuildiumEmail  L11723-11754  function  calls: intakeFlatten, intakeBetween, intakeParseContacts  tests: buildium-notice-intake, email-intake-buildium
parseBuildiumNotice  L11759-11775  function  calls: intakeFlatten  tests: buildium-notice-intake, email-intake-buildium
intakeNear  L11783-11783  function  tests: buildium-notice-intake, email-intake-buildium
intakePairCandidates  L11788-11793  function  calls: intakeNear  tests: buildium-notice-intake, email-intake-buildium
intakeNormLocation  L11797-11802  function  calls: qbNormAddress  tests: buildium-notice-intake, email-intake-buildium
intakeMatchProperty  L11806-11829  function  calls: intakeNormLocation, qbNormAddress  tests: buildium-notice-intake, email-intake-buildium
intakeResolveUnit  L11833-11850  function  calls: qbNormAddress  tests: buildium-notice-intake, email-intake-buildium
intakeMatchTenant  L11854-11862  function  tests: buildium-notice-intake, email-intake-buildium
intakeAnalyze  L11865-11894  function async  tabs: Properties, Tenants, Units  calls: parseBuildiumEmail, fetchTabs, intakeMatchProperty, intakeResolveUnit, intakeMatchTenant  tests: buildium-notice-intake
intakeEnsureTab  L11902-11905  function async  tabs: Intake_Queue  calls: ensureTab, ensureColumns  tests: buildium-notice-intake
intakeAppendRow  L11907-11915  function async  tabs: Intake_Queue  calls: intakeEnsureTab, addRow, fetchTab  tests: buildium-notice-intake
intakeSmsAdmin  L11917-11927  function async  calls: fetchConfig, smsGatedSend, isStaging  tests: buildium-notice-intake
intakeTelemetry  L11929-11932  function async  calls: logTelemetry  tests: buildium-notice-intake
intakeSenderOk  L11936-11938  function  tests: buildium-notice-intake, email-intake-buildium
intakeEmail  L11941-12109  function async  tabs: Intake_Queue, Work_Orders  calls: json, intakeSenderOk, intakeNotice, intakeAnalyze, intakeEnsureTab, fetchTab, intakePairCandidates, intakeAppendRow, intakeSmsAdmin, updateRow, intakeTelemetry, normalizePhone (+6)  tests: buildium-notice-intake
intakeNotice  L12114-12245  function async  tabs: Intake_Queue, Properties, Units, Work_Orders  calls: parseBuildiumNotice, fetchTabs, intakeMatchProperty, intakeResolveUnit, json, intakeEnsureTab, fetchTab, updateRow, intakeAppendRow, intakeSmsAdmin, intakeTelemetry, intakePairCandidates (+5)  tests: buildium-notice-intake
intakeRetry  L12249-12256  function async  tabs: Intake_Queue  calls: intakeEnsureTab, fetchTab, json, intakeEmail
intakeQueueList  L12259-12264  function async  tabs: Intake_Queue  calls: fetchTab, isMissingTabError, json
smsIntakeGuessTrade  L12290-12294  function  tests: sms-intake
smsIntakeKeyword  L12296-12302  function  tests: sms-intake
smsIntakeMedia  L12304-12311  function  tests: sms-intake
smsIntakeBasicAuth  L12313-12313  function  calls: bytesToB64
smsIntakeJson  L12314-12314  function
smsIntakeEmptyReply  L12315-12315  function
smsIntakeOn  L12316-12316  arrow
smsIntakeLast4  L12317-12317  arrow
smsIntakeFirstName  L12318-12318  arrow
smsIntakeAlertText  L12320-12323  function  calls: smsSanitizeText, smsShort
smsIntakeFail  L12325-12329  function async  calls: reportFailure, smsMaskPhones
smsIntakeRoute  L12332-12345  function async  calls: smsIntakeKeyword, smsIntakeEmptyReply, smsIntakeMedia, normalizePhone, smsIntakeGuard, smsIntakeDraft, smsIntakePark
smsIntakeGuard  L12348-12363  function async  tabs: Intake_Queue  calls: smsIntakeFail, smsIntakeLast4, intakeEnsureTab, fetchTab, intakeSmsAdmin, intakeAppendRow, smsIntakeEmptyReply
smsIntakePark  L12366-12390  function async  tabs: Intake_Queue  calls: intakeEnsureTab, fetchTab, smsIntakeEmptyReply, smsIntakeLast4, smsIntakeJson, updateRow, intakeAppendRow, smsShort, smsIntakeGuessTrade, smsIntakeOn, intakeSmsAdmin, smsSanitizeText (+1)
smsIntakeDraft  L12392-12433  function async  tabs: Intake_Queue, Properties, Units  calls: intakeEnsureTab, fetchTab, smsIntakeEmptyReply, smsIntakeJson, updateRow, smsIntakeGuessTrade, fetchTabs, formatUnitLabel, resolveTenantSubmitAccess, intakeAppendRow, smsIntakeFirstName, smsShort (+6)
smsIntakeIsOurs  L12436-12436  arrow
smsIntakeCard  L12437-12449  function  calls: smsIntakeJson, smsIntakeFirstName, smsShort, smsIntakeNotifyReadout
smsIntakeNotifyReadout  L12451-12462  function  calls: smsGatePreview
smsIntakeList  L12464-12474  function async  tabs: Intake_Queue, Owners, Properties, Tenants, Work_Orders  calls: fetchTab, isMissingTabError, fetchConfig, smsIntakeCard, json, smsIntakeOn
smsIntakeRowFor  L12475-12480  function async  tabs: Intake_Queue  calls: intakeEnsureTab, fetchTab, smsIntakeIsOurs
smsIntakeMark  L12481-12487  function async  tabs: Intake_Queue  calls: updateRow, fetchTab
smsIntakeConfirm  L12489-12525  function async  tabs: Intake_Queue, Work_Orders  calls: smsIntakeRowFor, json, smsIntakeMark, createWorkOrder, ensureColumns, updateWOFields, fetchTab, smsIntakeFail, updateRow, smsIntakeCopyPhotos
smsIntakeCopyPhotos  L12527-12574  function async  tabs: Attachments, Intake_Queue, Properties  calls: fetchTab, smsIntakeJson, getAccessToken, findOrCreateFolder, smsIntakeBasicAuth, uploadFileToDrive, driveShareAnyone, addRow, updateWOField, updateRow, smsIntakeFail
smsIntakeRetryPhotos  L12576-12581  function async  calls: smsIntakeRowFor, json, smsIntakeCopyPhotos
smsIntakeAddToWO  L12583-12597  function async  tabs: Tenants, Work_Orders  calls: smsIntakeRowFor, json, fetchTab, smsIntakeFirstName, addWONote, smsIntakeFail, smsIntakeMark, smsIntakeCopyPhotos
smsIntakeDismiss  L12599-12608  function async  calls: json, smsIntakeRowFor, smsIntakeMark
smsIntakeRestore  L12609-12615  function async  calls: smsIntakeRowFor, json, smsIntakeMark
smsIntakeLink  L12617-12628  function async  tabs: Properties, Tenants, Units  calls: smsIntakeRowFor, json, fetchTab, fetchTabs, smsIntakeMark, formatUnitLabel
smsIntakeMediaProxy  L12630-12642  function async  calls: smsIntakeRowFor, json, smsIntakeJson, smsIntakeBasicAuth
workorderSelfServe  L12652-12694  function async  tabs: Properties, Vendors, Work_Orders  calls: json, validateApprovalSource, fetchTabs, ensureColumns, createWorkOrder, assignVendor
addonIsDraft  L12717-12717  function  tests: vendor-additional-work-shape, vendor-additional-work
addonIsChild  L12718-12718  function  tests: send-failure-reports, vendor-additional-work
addonActingVendor  L12722-12724  function  tests: vendor-additional-work
addonValidateStart  L12727-12741  function  tests: vendor-additional-work
addonMissingPhotoItems  L12744-12753  function  tests: vendor-additional-work
addonParseItems  L12755-12755  function  calls: parseJsonCell  tests: json-cells-money-failure-reports, send-failure-reports, vendor-additional-work-shape, vendor-additional-work
addonLatestEstimate  L12756-12759  function  tests: send-failure-reports, vendor-additional-work-shape, vendor-additional-work
addonStart  L12762-12804  function async  tabs: Work_Orders  calls: json, addonValidateStart, fetchTab, findWO, addonActingVendor, ensureColumns, createWorkOrder, addonParseItems, assignVendor, updateWOFields  tests: vendor-additional-work
addonSubmit  L12808-12846  function async  tabs: Attachments, Estimates, Work_Orders  calls: json, fetchTab, findWO, addonIsChild, addonActingVendor, addonLatestEstimate, addonParseItems, addonMissingPhotoItems, addEstimateVersion, updateWOFields  tests: vendor-additional-work
addonWithdraw  L12849-12873  function async  tabs: Estimates, Work_Orders  calls: json, fetchTab, findWO, addonIsChild, addonActingVendor, addonLatestEstimate, ensureColumns, updateWOFields, updateRow, logWOAudit  tests: vendor-additional-work
addonPhotosByItem  L12876-12885  function  tests: send-failure-reports, vendor-additional-work-shape, vendor-additional-work
addonList  L12891-12930  function async  tabs: Attachments, Estimates, Work_Orders  calls: json, fetchTabs, addonIsDraft, findWO, addonLatestEstimate, addonPhotosByItem, parseJsonCell, addonParseItems  tests: json-cells-money-failure-reports, vendor-additional-work-shape, vendor-additional-work
addonBuildOwnerNotice  L12935-12950  function  calls: esc  tests: send-failure-reports, vendor-additional-work
addonEmailGate  L12955-12965  function  calls: smsGateDecision, propertyOwnerEmailOn  tests: property-toggles, send-failure-reports, vendor-additional-work
