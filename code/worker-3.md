# worker-3 - worker.js lines 8893-13129
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

scopeProposalSign  L8893-9035  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes  calls: scopeProposalLinkAuth, json, scopeSigTab, fetchTab, softFail, scopeParseItems, scopeValidatePaymentSchedule, scopeParsePaymentSchedule, scopeMaxUpfrontPct, scopeScheduleAddonProblem, scopeDefaultPaymentSchedule, logTelemetry (+11)  tests: approval-stage, estimate-sms, money-proposals-qb-link-failure-reports, scope-addons (+2)
scopeSigSkipIsInHouse  L9049-9049  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, scope-bill-gap, vendor-work-needs-bill (+1)
scopeSigBillGap  L9059-9068  function  calls: scopeSigSkipIsInHouse  tests: scope-bill-gap
scopeSigFinalBillGap  L9076-9085  function  calls: scopeSigSkipIsInHouse
scopeProposalSignedList  L9089-9156  function async  tabs: Invoice_Review, Payment_Milestones, Properties, Receipts, Scope_Signatures, Scopes, Vendors  calls: scopeSigTab, fetchTab, fetchTabSoft, paymentMilestonesTab, softFail, parseJsonCell, scopeSigVendorBillAmount, scopeSigBillGap, scopeSigFinalBillGap, proposalReviewBillId, proposalBillingState, scopeMaterialsBudgetSummary (+1)  tests: money-proposals-qb-link-failure-reports, pending-info
scopeMaterialsBudgetSummary  L9162-9175  function  calls: receiptIsNonBilling  tests: receipt-customer-card-nonbilling, scope-rc-materials
scopeCoveringSignature  L9185-9192  function  tests: scope-rc-materials
scopeCoveringSignatureForWO  L9193-9200  function async  tabs: Scope_Signatures, Scopes  calls: isMissingTabError, fetchTab, scopeCoveringSignature  tests: qb-batch-and-reverse, receipt-customer-card-nonbilling, receipt-expense-path, receipt-split (+2)
scopeSigTrade  L9206-9216  function  tests: scope-book
scopeSigVendorBillAmount  L9222-9225  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, scope-book, vendor-work-needs-bill (+1)
validateApprovalSource  L9251-9260  function  tests: vendor-standalone-billing-selfserve
vendorHasBillingPropertyAccess  L9265-9268  function  tests: vendor-standalone-billing-selfserve
computeStandaloneBillTotals  L9276-9290  function  tests: vendor-standalone-billing-selfserve
scopeSigResolveParties  L9292-9311  function async  tabs: Owners, Properties, Units, Vendors  calls: parseJsonCell, scopeParseItems, scopeSigTrade, fetchTabs, qbResolveBillTo, qbOwnerDisplayName, qbUnitLabel, qbPropertyDisplayName  tests: json-cells-money-failure-reports, scope-auto-bill
setMilestonePendingInfo  L9332-9356  function async  tabs: Payment_Milestones  calls: json, paymentMilestonesTab, ensureColumns, fetchTab, updateRow  tests: pending-info
setMilestoneCustomerAmount  L9363-9417  function async  tabs: Payment_Milestones, Scope_Signatures  calls: json, money2, paymentMilestonesTab, fetchTab, ensureColumns, updateRowVerified, logTelemetry  tests: milestone-amount-and-deposit-link
scopeProposalBillMilestones  L9419-9730  function async  tabs: Invoice_Review, Payment_Milestones, Scope_Signatures, Scopes, Work_Orders  calls: json, scopeSigTab, paymentMilestonesTab, fetchTab, qbAccessToken, qbSendInvoiceEmail, ensureColumns, updateRow, arReminderLog, proposalReviewBillId, scopeSigResolveParties, scopeVendorPayableSchedule (+18)  tests: milestone-amount-and-deposit-link, pending-info, scope-auto-bill, scope-wo-vendor-sync (+1)
scopeProposalBook  L9732-9867  function async  tabs: Scope_Signatures, Scopes  calls: json, scopeSigTab, fetchTab, scopesTab, scopeSigVendorBillAmount, scopeSigResolveParties, qbBillToNote, scopeInvoiceHead, fetchConfig, instantFeeConfig, vendorBillAdjustments, instantPayEnabled (+7)  tests: pending-info, scope-wo-vendor-sync
scopeProposalUnbook  L9879-9915  function async  tabs: Scope_Signatures, Scopes, Work_Orders  calls: json, scopeSigTab, fetchTab, qbAccessToken, qbDeleteInvoiceSafe, qbDeleteBillSafe, updateRow, scopesTab, findWO, updateWOFields  tests: scope-unbook
scopeProposalBookFinal  L9934-10097  function async  tabs: Scope_Signatures, Scopes, Work_Orders  calls: json, scopeSigTab, ensureColumns, fetchTab, scopesTab, scopeSigVendorBillAmount, scopeSigResolveParties, qbBillToNote, scopeWorkDoneForInvoice, scopeInvoiceHead, fetchConfig, instantFeeConfig (+13)  tests: scope-book, wo-deposit
scopeProposalAdjustBill  L10117-10164  function async  tabs: Scope_Signatures  calls: json, scopeSigTab, fetchTab, qbAccessToken, qbApi, qbFault  tests: receipt-refund
scopeProposalUnbookFinal  L10173-10213  function async  tabs: Scope_Signatures, Scopes, Vendor_Bills, WO_Audit, Work_Orders  calls: json, scopeSigTab, fetchTab, qbAccessToken, qbDeleteInvoiceSafe, qbDeleteBillSafe, updateRow, scopesTab, findWO, updateWOFields, logWOAudit, updateRowVerified (+1)
resolveHubHourlyRate  L10222-10234  function async  tabs: Owners, Properties, Work_Orders  calls: fetchTabs, findWO
addTimeEntry  L10236-10286  function async  tabs: Time_Entries, Vendors  calls: json, bidGroupWriteBlock, roundUpTo15, isInvoiceV2, invoiceV2Refuse, fetchTab, resolveHubHourlyRate, findRecentDuplicate, ensureColumns, addRow  tests: vendor-invoice-english, wo-duplicate
useTimeEntryNotes  L10294-10327  function async  tabs: Time_Entries  calls: json, logTelemetry, fetchTab, timeEntriesWithUsableNotes, ensureColumns, updateRowVerified  tests: invoice-wo1169-detail
listWOTenants  L10329-10334  function async  tabs: WO_Tenants  calls: json, fetchTab
addTenantToWO  L10336-10349  function async  tabs: Tenants, WO_Tenants, Work_Orders  calls: json, fetchTab, findWO, isBackgroundWO, addRow
removeTenantFromWO  L10351-10356  function async  tabs: WO_Tenants  calls: json, fetchTab, updateRow
respErrText  L10361-10364  function async
tenantMarkMovedOut  L10365-10417  function async  tabs: Tenants, Units, WO_Tenants, Work_Orders  calls: ensureColumns, updateRow, fail, respErrText, fetchTab, fetchTabs, logTelemetry
processMoveOut  L10419-10433  function async  calls: json, tenantMarkMovedOut
rosterNormDate  L10462-10472  function  tests: contact-role-collision, owner-onboarding, tenant-roster
rosterUnitKey  L10473-10475  function  tests: tenant-roster
rosterNameFields  L10478-10483  function  tests: tenant-roster
rosterNameKey  L10484-10486  function  tests: tenant-roster
rosterSplitName  L10487-10492  function  tests: tenant-roster
rosterFindProperty  L10496-10512  function  calls: qbNormAddress  tests: tenant-roster
rosterPlan  L10518-10689  function  calls: rosterSplitName, normalizePhone, firstPhone, rosterNormDate, rosterFindProperty, rosterUnitKey, rosterNameKey, tenantMovedOut, rosterNameFields  tests: tenant-roster
rosterWriteTenant  L10692-10701  function async  tabs: Tenants  calls: updateRow, respErrText, fetchTab
rosterOwnerId  L10704-10707  function  tests: owner-approvals
ownerApprovalsEnabled  L10719-10719  function
ownerApprovalTotal  L10722-10733  function  calls: parseJsonCell  tests: json-cells-money-failure-reports
ownerApprovalCards  L10737-10764  function  calls: ownerApprovalTotal  tests: json-cells-money-failure-reports
ownerApprovals  L10766-10782  function async  tabs: Properties, Scope_Signatures, Scopes, Units  calls: rosterOwnerId, json, fetchConfig, ownerApprovalsEnabled, scopesTab, scopeSigTab, fetchTabs, ownerApprovalCards, makeSessionToken  tests: json-cells-money-failure-reports
ownerApprovalAlertText  L10784-10790  function  calls: clean
ownerApprovalRespond  L10792-10852  function async  tabs: Properties, Scope_Signatures, Scopes, Units  calls: rosterOwnerId, json, fetchConfig, ownerApprovalsEnabled, scopesTab, scopeSigTab, fetchTabs, logTelemetry, schedErrText, ensureColumns, updateRowVerified, getAdminSmsRecipient (+5)  tests: owner-approvals
ownerRosterList  L10855-10871  function async  tabs: Properties, Tenants, Units  calls: rosterOwnerId, json, fetchTabs, tenantMovedOut  tests: tenant-insurance
rosterLoadPlan  L10873-10883  function async  tabs: Owners, Properties, Tenants, Units  calls: fetchTabs, rosterPlan
ownerRosterPreview  L10886-10892  function async  calls: rosterOwnerId, json, rosterLoadPlan
ownerRosterApply  L10895-11003  function async  tabs: Roster_Imports, Tenants, Units  calls: rosterOwnerId, json, rosterLoadPlan, logTelemetry, ensureColumns, ensureTab, rosterWriteTenant, tenantMarkMovedOut, addRow, fetchTab, normalizePhone, updateRow (+2)
rosterFlipDueMoveOuts  L11008-11029  function async  tabs: Tenants  calls: fetchTab, tenantMarkMovedOut, logTelemetry
tenantDatesError  L11035-11051  function  calls: rosterNormDate  tests: contact-role-collision, owner-onboarding, tenant-roster
tenantAddGuarded  L11052-11064  function async  tabs: Tenants  calls: tenantDatesError, logTelemetry, json, rosterNormDate, addRow
tenantInsuranceStatus  L11075-11081  function  tests: tenant-insurance
tenantInsurancePlan  L11083-11109  function  tests: tenant-insurance
tenantInsuranceChangeNote  L11111-11117  function  tests: tenant-insurance
tenantInsuranceLog  L11118-11120  function async  calls: logTelemetry, tenantInsuranceChangeNote
tenantUpdateGuarded  L11122-11132  function async  tabs: Tenants  calls: rosterNormDate, json, tenantInsuranceUpdate, updateRow
tenantInsuranceUpdate  L11134-11153  function async  tabs: Tenants  calls: tenantInsurancePlan, json, fetchTab, ensureColumns, invalidateTabCache, updateRowVerified, tenantInsuranceLog, softFail  tests: tenant-insurance
tenantInsuranceCert  L11155-11196  function async  tabs: Tenants  calls: json, fetchTab, ensureColumns, invalidateTabCache, updateRowVerified, tenantInsuranceLog, softFail, getAccessToken, findOrCreateFolder, uploadFileToDrive  tests: tenant-insurance
tenantInsuranceCertView  L11198-11216  function async  tabs: Tenants  calls: json, fetchTab, getAccessToken, logTelemetry  tests: tenant-insurance
resolveTenantWOAccess  L11236-11247  function  tests: portal-admin-view, property-toggles, tenant-submit-request, tenant-wo-toggle
resolveTenantSubmitAccess  L11249-11256  function async  tabs: Owners, Properties  calls: fetchTabs, resolveTenantWOAccess  tests: tenant-submit-request
setOwnerTenantWOToggle  L11258-11264  function async  tabs: Owners  calls: json, ensureColumns, updateRow  tests: tenant-held-display
setPropertyTenantWOToggle  L11266-11272  function async  tabs: Properties  calls: json, ensureColumns, updateRow
setOwnerHeldContactNote  L11281-11285  function async  tabs: Owners  calls: json, ensureColumns, updateRow  tests: tenant-held-display
tenantWOSettingsSummary  L11291-11318  function async  tabs: Owners, Properties, Units  calls: fetchTabs, resolveTenantWOAccess, json
claimWOSignature  L11328-11337  function  tests: vendor-additional-work, wo-duplicate-race
triageByRules  L11400-11424  function  tests: wo-triage
triageParseKeywords  L11427-11439  function  tests: wo-triage
triageCfgGet  L11440-11440  function  tests: json-cells-safe-failure-reports
triageEnabled  L11441-11441  function  calls: triageCfgGet  tests: wo-triage
triageSla  L11442-11446  function  calls: triageCfgGet, parseJsonCell  tests: json-cells-safe-failure-reports, wo-triage
triageWorkOrder  L11448-11473  function async  tabs: Work_Orders  calls: fetchConfig, triageEnabled, triageParseKeywords, triageCfgGet, reportFailure, logTelemetry, schedErrText, triageSla, triageByRules, ensureColumns, updateRowVerified, logWOAudit  tests: json-cells-safe-failure-reports, wo-triage
triageIntakeSafe  L11475-11483  function async  calls: triageWorkOrder, schedErrText, logTelemetry, reportFailure  tests: buildium-notice-intake, wo-triage
woTriageSet  L11485-11502  function async  tabs: Work_Orders  calls: json, findWO, fetchTab, fetchConfig, triageSla, ensureColumns, updateRowVerified, logWOAudit, reportFailure, schedErrText  tests: wo-triage
woTriagePreview  L11504-11508  function async  calls: fetchConfig, triageParseKeywords, triageCfgGet, triageByRules, json, triageSla, triageEnabled  tests: config-cache, wo-triage
intakeOn  L11520-11520  function  tests: intake-guided, portal-admin-view
intakeEmergencyWords  L11521-11525  function  tests: intake-guided
intakeWordHit  L11526-11530  function  tests: intake-guided
intakeClean  L11532-11538  function  tests: intake-guided
intakeDecide  L11539-11544  function  calls: intakeWordHit  tests: intake-guided
intakeAlertText  L11546-11553  function  calls: clean  tests: intake-guided
intakeTextAdmin  L11554-11564  function async  calls: fetchConfig, smsGatedSend, isStaging  tests: intake-guided
intakeReadRow  L11565-11571  function async  calls: sheetsRequest, idColIndex  tests: intake-guided
intakeAfterCreate  L11573-11605  function async  tabs: Properties, Units  calls: intakeReadRow, updateWOFields, reportFailure, fetchTabs, formatUnitLabel, intakeTextAdmin, intakeAlertText, pushNotify  tests: intake-guided
processIntakeEmergencyRecheck  L11607-11632  function async  calls: fetchConfig, intakeOn, sheetsRequest, intakeTextAdmin, intakeAlertText, updateWOFields, reportFailure  tests: intake-guided
intakeAck  L11634-11643  function async  calls: json, intakeReadRow, updateWOFields  tests: intake-guided
intakeDeflected  L11645-11655  function async  tabs: Tenants  calls: fetchTab, logTelemetry, json, reportFailure  tests: intake-guided
woCreateNotifyPlan  L11663-11725  function async  tabs: Owners, Properties, Tenants, Units, Vendors  calls: fetchTabs, fetchConfig, smsGateEvalFor, formatUnitLabel, tenantsForDispatch, open, shouldNotifyOwner, propUnitText, isTenantNotifiable, vendorAssignEmailPlan, reportFailure, woJobLabel (+2)  tests: wo-silent-mode
woNotifyPreview  L11726-11734  function async  calls: woCreateNotifyPlan, json, reportFailure  tests: wo-silent-mode
woSetNotifyMode  L11737-11772  function async  tabs: Work_Orders  calls: json, woMuteList, findWO, fetchTab, woIsSilent, woHiddenFromOwner, ensureColumns, updateWOFields, invalidateTabCache, reportFailure, logWOAudit  tests: wo-silent-mode, wo-who-gets-messages
createWorkOrder  L11774-11970  function async  tabs: Owners, Properties, Tenants, Units, WO_Tenants, Work_Orders  calls: claimWOSignature, findRecentDuplicate, json, ensureColumns, fetchConfig, intakeOn, intakeClean, intakeDecide, intakeEmergencyWords, woMuteList, findWO, fetchTab (+21)  tests: buildium-notice-intake, dupe-guard, failure-alert-dead-man-switch, intake-guided (+13)
intakeFlatten  L12000-12011  function  tests: buildium-notice-intake, email-intake-buildium
intakeBetween  L12013-12021  function  tests: buildium-notice-intake, email-intake-buildium
intakeParseContacts  L12025-12046  function  calls: start  tests: buildium-notice-intake, email-intake-buildium
parseBuildiumEmail  L12048-12079  function  calls: intakeFlatten, intakeBetween, intakeParseContacts  tests: buildium-notice-intake, email-intake-buildium
parseBuildiumNotice  L12084-12100  function  calls: intakeFlatten  tests: buildium-notice-intake, email-intake-buildium
intakeNear  L12108-12108  function  tests: buildium-notice-intake, email-intake-buildium
intakePairCandidates  L12113-12118  function  calls: intakeNear  tests: buildium-notice-intake, email-intake-buildium
intakeNormLocation  L12122-12127  function  calls: qbNormAddress  tests: buildium-notice-intake, email-intake-buildium
intakeMatchProperty  L12131-12154  function  calls: intakeNormLocation, qbNormAddress  tests: buildium-notice-intake, email-intake-buildium
intakeResolveUnit  L12158-12175  function  calls: qbNormAddress  tests: buildium-notice-intake, email-intake-buildium
intakeMatchTenant  L12179-12187  function  tests: buildium-notice-intake, email-intake-buildium
intakeAnalyze  L12190-12219  function async  tabs: Properties, Tenants, Units  calls: parseBuildiumEmail, fetchTabs, intakeMatchProperty, intakeResolveUnit, intakeMatchTenant  tests: buildium-notice-intake
intakeEnsureTab  L12227-12230  function async  tabs: Intake_Queue  calls: ensureTab, ensureColumns  tests: buildium-notice-intake
intakeAppendRow  L12232-12240  function async  tabs: Intake_Queue  calls: intakeEnsureTab, addRow, fetchTab  tests: buildium-notice-intake
intakeSmsAdmin  L12242-12252  function async  calls: fetchConfig, smsGatedSend, isStaging  tests: buildium-notice-intake
intakeTelemetry  L12254-12257  function async  calls: logTelemetry  tests: buildium-notice-intake
intakeSenderOk  L12261-12263  function  tests: buildium-notice-intake, email-intake-buildium
intakeEmail  L12266-12434  function async  tabs: Intake_Queue, Work_Orders  calls: json, intakeSenderOk, intakeNotice, intakeAnalyze, intakeEnsureTab, fetchTab, intakePairCandidates, intakeAppendRow, intakeSmsAdmin, updateRow, intakeTelemetry, normalizePhone (+6)  tests: buildium-notice-intake
intakeNotice  L12439-12570  function async  tabs: Intake_Queue, Properties, Units, Work_Orders  calls: parseBuildiumNotice, fetchTabs, intakeMatchProperty, intakeResolveUnit, json, intakeEnsureTab, fetchTab, updateRow, intakeAppendRow, save, intakeSmsAdmin, intakeTelemetry (+6)  tests: buildium-notice-intake
intakeRetry  L12574-12581  function async  tabs: Intake_Queue  calls: intakeEnsureTab, fetchTab, json, intakeEmail
intakeQueueList  L12584-12589  function async  tabs: Intake_Queue  calls: fetchTab, isMissingTabError, json
smsIntakeGuessTrade  L12615-12619  function  tests: sms-intake
smsIntakeKeyword  L12621-12627  function  tests: sms-intake
smsIntakeMedia  L12629-12636  function  tests: sms-intake
smsIntakeBasicAuth  L12638-12638  function  calls: bytesToB64
smsIntakeJson  L12639-12639  function
smsIntakeEmptyReply  L12640-12640  function
smsIntakeOn  L12641-12641  arrow
smsIntakeLast4  L12642-12642  arrow
smsIntakeFirstName  L12643-12643  arrow
smsIntakeAlertText  L12645-12648  function  calls: smsSanitizeText, smsShort
smsIntakeFail  L12650-12654  function async  calls: reportFailure, smsMaskPhones
smsIntakeRoute  L12657-12670  function async  calls: smsIntakeKeyword, smsIntakeEmptyReply, smsIntakeMedia, normalizePhone, smsIntakeGuard, smsIntakeDraft, smsIntakePark
smsIntakeGuard  L12673-12688  function async  tabs: Intake_Queue  calls: smsIntakeFail, smsIntakeLast4, intakeEnsureTab, fetchTab, intakeSmsAdmin, intakeAppendRow, smsIntakeEmptyReply
smsIntakePark  L12691-12715  function async  tabs: Intake_Queue  calls: intakeEnsureTab, fetchTab, smsIntakeEmptyReply, smsIntakeLast4, smsIntakeJson, updateRow, intakeAppendRow, smsShort, smsIntakeGuessTrade, smsIntakeOn, intakeSmsAdmin, smsSanitizeText (+1)
smsIntakeDraft  L12717-12758  function async  tabs: Intake_Queue, Properties, Units  calls: intakeEnsureTab, fetchTab, smsIntakeEmptyReply, smsIntakeJson, updateRow, smsIntakeGuessTrade, fetchTabs, formatUnitLabel, resolveTenantSubmitAccess, intakeAppendRow, smsIntakeFirstName, smsShort (+6)
smsIntakeIsOurs  L12761-12761  arrow
smsIntakeCard  L12762-12774  function  calls: smsIntakeJson, smsIntakeFirstName, smsShort, smsIntakeNotifyReadout
smsIntakeNotifyReadout  L12776-12787  function  calls: smsGatePreview
smsIntakeList  L12789-12799  function async  tabs: Intake_Queue, Owners, Properties, Tenants, Work_Orders  calls: fetchTab, isMissingTabError, fetchConfig, smsIntakeCard, json, smsIntakeOn
smsIntakeRowFor  L12800-12805  function async  tabs: Intake_Queue  calls: intakeEnsureTab, fetchTab, smsIntakeIsOurs
smsIntakeMark  L12806-12812  function async  tabs: Intake_Queue  calls: updateRow, fetchTab
smsIntakeConfirm  L12814-12850  function async  tabs: Intake_Queue, Work_Orders  calls: smsIntakeRowFor, json, smsIntakeMark, createWorkOrder, ensureColumns, updateWOFields, fetchTab, smsIntakeFail, updateRow, smsIntakeCopyPhotos
smsIntakeCopyPhotos  L12852-12899  function async  tabs: Attachments, Intake_Queue, Properties  calls: fetchTab, smsIntakeJson, getAccessToken, findOrCreateFolder, smsIntakeBasicAuth, uploadFileToDrive, driveShareAnyone, addRow, updateWOField, updateRow, smsIntakeFail
smsIntakeRetryPhotos  L12901-12906  function async  calls: smsIntakeRowFor, json, smsIntakeCopyPhotos
smsIntakeAddToWO  L12908-12922  function async  tabs: Tenants, Work_Orders  calls: smsIntakeRowFor, json, fetchTab, smsIntakeFirstName, addWONote, smsIntakeFail, smsIntakeMark, smsIntakeCopyPhotos
smsIntakeDismiss  L12924-12933  function async  calls: json, smsIntakeRowFor, smsIntakeMark
smsIntakeRestore  L12934-12940  function async  calls: smsIntakeRowFor, json, smsIntakeMark
smsIntakeLink  L12942-12953  function async  tabs: Properties, Tenants, Units  calls: smsIntakeRowFor, json, fetchTab, fetchTabs, smsIntakeMark, formatUnitLabel
smsIntakeMediaProxy  L12955-12967  function async  calls: smsIntakeRowFor, json, smsIntakeJson, smsIntakeBasicAuth
workorderSelfServe  L12977-13019  function async  tabs: Properties, Vendors, Work_Orders  calls: json, validateApprovalSource, fetchTabs, ensureColumns, createWorkOrder, assignVendor
addonIsDraft  L13042-13042  function  tests: vendor-additional-work-shape, vendor-additional-work
addonIsChild  L13043-13043  function  tests: send-failure-reports, vendor-additional-work
addonActingVendor  L13047-13049  function  tests: vendor-additional-work
addonValidateStart  L13052-13066  function  tests: vendor-additional-work
addonMissingPhotoItems  L13069-13078  function  tests: vendor-additional-work
addonParseItems  L13080-13080  function  calls: parseJsonCell  tests: json-cells-money-failure-reports, send-failure-reports, vendor-additional-work-shape, vendor-additional-work
addonLatestEstimate  L13081-13084  function  tests: send-failure-reports, vendor-additional-work-shape, vendor-additional-work
addonStart  L13087-13129  function async  tabs: Work_Orders  calls: json, addonValidateStart, fetchTab, findWO, addonActingVendor, ensureColumns, createWorkOrder, addonParseItems, assignVendor, updateWOFields  tests: vendor-additional-work
