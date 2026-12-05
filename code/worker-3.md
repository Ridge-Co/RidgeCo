# worker-3 - worker.js lines 9479-13567
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

rosterNormDate  L9479-9489  function  tests: owner-onboarding, tenant-roster
rosterUnitKey  L9490-9492  function  tests: tenant-roster
rosterNameFields  L9495-9500  function  tests: tenant-roster
rosterNameKey  L9501-9503  function  tests: tenant-roster
rosterSplitName  L9504-9509  function  tests: tenant-roster
rosterFindProperty  L9513-9529  function  calls: qbNormAddress  tests: tenant-roster
rosterPlan  L9535-9706  function  calls: rosterSplitName, normalizePhone, firstPhone, rosterNormDate, rosterFindProperty, rosterUnitKey, rosterNameKey, tenantMovedOut, rosterNameFields  tests: tenant-roster
rosterWriteTenant  L9709-9718  function async  tabs: Tenants  calls: updateRow, respErrText, fetchTab
rosterOwnerId  L9721-9724  function  tests: owner-approvals
ownerApprovalsEnabled  L9736-9736  function
ownerApprovalTotal  L9739-9750  function  calls: parseJsonCell  tests: json-cells-money-failure-reports
ownerApprovalCards  L9754-9781  function  calls: ownerApprovalTotal  tests: json-cells-money-failure-reports
ownerApprovals  L9783-9799  function async  tabs: Properties, Scope_Signatures, Scopes, Units  calls: rosterOwnerId, json, fetchConfig, ownerApprovalsEnabled, scopesTab, scopeSigTab, fetchTabs, ownerApprovalCards, makeSessionToken  tests: json-cells-money-failure-reports
ownerApprovalAlertText  L9801-9807  function
ownerApprovalRespond  L9809-9869  function async  tabs: Properties, Scope_Signatures, Scopes, Units  calls: rosterOwnerId, json, fetchConfig, ownerApprovalsEnabled, scopesTab, scopeSigTab, fetchTabs, logTelemetry, schedErrText, ensureColumns, updateRowVerified, getAdminSmsRecipient (+5)  tests: owner-approvals
ownerRosterList  L9872-9888  function async  tabs: Properties, Tenants, Units  calls: rosterOwnerId, json, fetchTabs, tenantMovedOut  tests: tenant-insurance
rosterLoadPlan  L9890-9900  function async  tabs: Owners, Properties, Tenants, Units  calls: fetchTabs, rosterPlan
ownerRosterPreview  L9903-9909  function async  calls: rosterOwnerId, json, rosterLoadPlan
ownerRosterApply  L9912-10020  function async  tabs: Roster_Imports, Tenants, Units  calls: rosterOwnerId, json, rosterLoadPlan, logTelemetry, ensureColumns, ensureTab, rosterWriteTenant, tenantMarkMovedOut, addRow, fetchTab, normalizePhone, updateRow (+2)
rosterFlipDueMoveOuts  L10025-10046  function async  tabs: Tenants  calls: fetchTab, tenantMarkMovedOut, logTelemetry
tenantDatesError  L10052-10068  function  calls: rosterNormDate  tests: owner-onboarding, tenant-roster
tenantAddGuarded  L10069-10081  function async  tabs: Tenants  calls: tenantDatesError, logTelemetry, json, rosterNormDate, addRow
tenantInsuranceStatus  L10092-10098  function  tests: tenant-insurance
tenantInsurancePlan  L10100-10126  function  tests: tenant-insurance
tenantInsuranceChangeNote  L10128-10134  function  tests: tenant-insurance
tenantInsuranceLog  L10135-10137  function async  calls: logTelemetry, tenantInsuranceChangeNote
tenantUpdateGuarded  L10139-10149  function async  tabs: Tenants  calls: rosterNormDate, json, tenantInsuranceUpdate, updateRow
tenantInsuranceUpdate  L10151-10170  function async  tabs: Tenants  calls: tenantInsurancePlan, json, fetchTab, ensureColumns, invalidateTabCache, updateRowVerified, tenantInsuranceLog, softFail  tests: tenant-insurance
tenantInsuranceCert  L10172-10213  function async  tabs: Tenants  calls: json, fetchTab, ensureColumns, invalidateTabCache, updateRowVerified, tenantInsuranceLog, softFail, getAccessToken, findOrCreateFolder, uploadFileToDrive  tests: tenant-insurance
tenantInsuranceCertView  L10215-10233  function async  tabs: Tenants  calls: json, fetchTab, getAccessToken, logTelemetry  tests: tenant-insurance
resolveTenantWOAccess  L10253-10264  function  tests: portal-admin-view, property-toggles, tenant-submit-request, tenant-wo-toggle
resolveTenantSubmitAccess  L10266-10273  function async  tabs: Owners, Properties  calls: fetchTabs, resolveTenantWOAccess  tests: tenant-submit-request
setOwnerTenantWOToggle  L10275-10281  function async  tabs: Owners  calls: json, ensureColumns, updateRow  tests: tenant-held-display
setPropertyTenantWOToggle  L10283-10289  function async  tabs: Properties  calls: json, ensureColumns, updateRow
setOwnerHeldContactNote  L10298-10302  function async  tabs: Owners  calls: json, ensureColumns, updateRow  tests: tenant-held-display
tenantWOSettingsSummary  L10308-10335  function async  tabs: Owners, Properties, Units  calls: fetchTabs, resolveTenantWOAccess, json
claimWOSignature  L10345-10354  function  tests: vendor-additional-work, wo-duplicate-race
triageByRules  L10417-10441  function  tests: wo-triage
triageParseKeywords  L10444-10456  function  tests: wo-triage
triageCfgGet  L10457-10457  function  tests: json-cells-safe-failure-reports
triageEnabled  L10458-10458  function  calls: triageCfgGet  tests: wo-triage
triageSla  L10459-10463  function  calls: triageCfgGet, parseJsonCell  tests: json-cells-safe-failure-reports, wo-triage
triageWorkOrder  L10465-10490  function async  tabs: Work_Orders  calls: fetchConfig, triageEnabled, triageParseKeywords, triageCfgGet, reportFailure, logTelemetry, schedErrText, triageSla, triageByRules, ensureColumns, updateRowVerified, logWOAudit  tests: json-cells-safe-failure-reports, wo-triage
triageIntakeSafe  L10492-10500  function async  calls: triageWorkOrder, schedErrText, logTelemetry, reportFailure  tests: buildium-notice-intake, wo-triage
woTriageSet  L10502-10519  function async  tabs: Work_Orders  calls: json, findWO, fetchTab, fetchConfig, triageSla, ensureColumns, updateRowVerified, logWOAudit, reportFailure, schedErrText  tests: wo-triage
woTriagePreview  L10521-10525  function async  calls: fetchConfig, triageParseKeywords, triageCfgGet, triageByRules, json, triageSla, triageEnabled  tests: wo-triage
intakeOn  L10537-10537  function  tests: intake-guided, portal-admin-view
intakeEmergencyWords  L10538-10542  function  tests: intake-guided
intakeWordHit  L10543-10547  function  tests: intake-guided
intakeClean  L10549-10555  function  tests: intake-guided
intakeDecide  L10556-10561  function  calls: intakeWordHit  tests: intake-guided
intakeAlertText  L10563-10570  function  tests: intake-guided
intakeTextAdmin  L10571-10581  function async  calls: fetchConfig, smsGatedSend, isStaging  tests: intake-guided
intakeReadRow  L10582-10588  function async  calls: sheetsRequest, idColIndex  tests: intake-guided
intakeAfterCreate  L10590-10622  function async  tabs: Properties, Units  calls: intakeReadRow, updateWOFields, reportFailure, fetchTabs, formatUnitLabel, intakeTextAdmin, intakeAlertText, pushNotify  tests: intake-guided
processIntakeEmergencyRecheck  L10624-10649  function async  calls: fetchConfig, intakeOn, sheetsRequest, intakeTextAdmin, intakeAlertText, updateWOFields, reportFailure  tests: intake-guided
intakeAck  L10651-10660  function async  calls: json, intakeReadRow, updateWOFields  tests: intake-guided
intakeDeflected  L10662-10672  function async  tabs: Tenants  calls: fetchTab, logTelemetry, json, reportFailure  tests: intake-guided
woCreateNotifyPlan  L10680-10741  function async  tabs: Owners, Properties, Tenants, Units, Vendors  calls: fetchTabs, fetchConfig, smsGateEvalFor, formatUnitLabel, tenantsForDispatch, open, shouldNotifyOwner, propUnitText, isTenantNotifiable, vendorAssignEmailPlan, reportFailure, woJobLabel (+1)  tests: wo-silent-mode
woNotifyPreview  L10742-10750  function async  calls: woCreateNotifyPlan, json, reportFailure  tests: wo-silent-mode
woSetNotifyMode  L10752-10765  function async  tabs: Work_Orders  calls: json, findWO, fetchTab, woIsSilent, ensureColumns, updateWOFields, logWOAudit  tests: wo-silent-mode
createWorkOrder  L10767-10955  function async  tabs: Owners, Properties, Tenants, Units, WO_Tenants, Work_Orders  calls: claimWOSignature, findRecentDuplicate, json, ensureColumns, fetchConfig, intakeOn, intakeClean, intakeDecide, intakeEmergencyWords, woIsSilent, findWO, fetchTab (+18)  tests: buildium-notice-intake, dupe-guard, failure-alert-dead-man-switch, intake-guided (+11)
intakeFlatten  L10985-10996  function  tests: buildium-notice-intake, email-intake-buildium
intakeBetween  L10998-11006  function  tests: buildium-notice-intake, email-intake-buildium
intakeParseContacts  L11010-11031  function  calls: start  tests: buildium-notice-intake, email-intake-buildium
parseBuildiumEmail  L11033-11064  function  calls: intakeFlatten, intakeBetween, intakeParseContacts  tests: buildium-notice-intake, email-intake-buildium
parseBuildiumNotice  L11069-11085  function  calls: intakeFlatten  tests: buildium-notice-intake, email-intake-buildium
intakeNear  L11093-11093  function  tests: buildium-notice-intake, email-intake-buildium
intakePairCandidates  L11098-11103  function  calls: intakeNear  tests: buildium-notice-intake, email-intake-buildium
intakeNormLocation  L11107-11112  function  calls: qbNormAddress  tests: buildium-notice-intake, email-intake-buildium
intakeMatchProperty  L11116-11139  function  calls: intakeNormLocation, qbNormAddress  tests: buildium-notice-intake, email-intake-buildium
intakeResolveUnit  L11143-11160  function  calls: qbNormAddress  tests: buildium-notice-intake, email-intake-buildium
intakeMatchTenant  L11164-11172  function  tests: buildium-notice-intake, email-intake-buildium
intakeAnalyze  L11175-11204  function async  tabs: Properties, Tenants, Units  calls: parseBuildiumEmail, fetchTabs, intakeMatchProperty, intakeResolveUnit, intakeMatchTenant  tests: buildium-notice-intake
intakeEnsureTab  L11212-11215  function async  tabs: Intake_Queue  calls: ensureTab, ensureColumns  tests: buildium-notice-intake
intakeAppendRow  L11217-11225  function async  tabs: Intake_Queue  calls: intakeEnsureTab, addRow, fetchTab  tests: buildium-notice-intake
intakeSmsAdmin  L11227-11237  function async  calls: fetchConfig, smsGatedSend, isStaging  tests: buildium-notice-intake
intakeTelemetry  L11239-11242  function async  calls: logTelemetry  tests: buildium-notice-intake
intakeSenderOk  L11246-11248  function  tests: buildium-notice-intake, email-intake-buildium
intakeEmail  L11251-11419  function async  tabs: Intake_Queue, Work_Orders  calls: json, intakeSenderOk, intakeNotice, intakeAnalyze, intakeEnsureTab, fetchTab, intakePairCandidates, intakeAppendRow, intakeSmsAdmin, updateRow, intakeTelemetry, normalizePhone (+6)  tests: buildium-notice-intake
intakeNotice  L11424-11555  function async  tabs: Intake_Queue, Properties, Units, Work_Orders  calls: parseBuildiumNotice, fetchTabs, intakeMatchProperty, intakeResolveUnit, json, intakeEnsureTab, fetchTab, updateRow, intakeAppendRow, intakeSmsAdmin, intakeTelemetry, intakePairCandidates (+5)  tests: buildium-notice-intake
intakeRetry  L11559-11566  function async  tabs: Intake_Queue  calls: intakeEnsureTab, fetchTab, json, intakeEmail
intakeQueueList  L11569-11574  function async  tabs: Intake_Queue  calls: fetchTab, isMissingTabError, json
smsIntakeGuessTrade  L11600-11604  function  tests: sms-intake
smsIntakeKeyword  L11606-11612  function  tests: sms-intake
smsIntakeMedia  L11614-11621  function  tests: sms-intake
smsIntakeBasicAuth  L11623-11623  function  calls: bytesToB64
smsIntakeJson  L11624-11624  function
smsIntakeEmptyReply  L11625-11625  function
smsIntakeOn  L11626-11626  arrow
smsIntakeLast4  L11627-11627  arrow
smsIntakeFirstName  L11628-11628  arrow
smsIntakeAlertText  L11630-11633  function  calls: smsSanitizeText, smsShort
smsIntakeFail  L11635-11639  function async  calls: reportFailure, smsMaskPhones
smsIntakeRoute  L11642-11655  function async  calls: smsIntakeKeyword, smsIntakeEmptyReply, smsIntakeMedia, normalizePhone, smsIntakeGuard, smsIntakeDraft, smsIntakePark
smsIntakeGuard  L11658-11673  function async  tabs: Intake_Queue  calls: smsIntakeFail, smsIntakeLast4, intakeEnsureTab, fetchTab, intakeSmsAdmin, intakeAppendRow, smsIntakeEmptyReply
smsIntakePark  L11676-11700  function async  tabs: Intake_Queue  calls: intakeEnsureTab, fetchTab, smsIntakeEmptyReply, smsIntakeLast4, smsIntakeJson, updateRow, intakeAppendRow, smsShort, smsIntakeGuessTrade, smsIntakeOn, intakeSmsAdmin, smsSanitizeText (+1)
smsIntakeDraft  L11702-11743  function async  tabs: Intake_Queue, Properties, Units  calls: intakeEnsureTab, fetchTab, smsIntakeEmptyReply, smsIntakeJson, updateRow, smsIntakeGuessTrade, fetchTabs, formatUnitLabel, resolveTenantSubmitAccess, intakeAppendRow, smsIntakeFirstName, smsShort (+6)
smsIntakeIsOurs  L11746-11746  arrow
smsIntakeCard  L11747-11759  function  calls: smsIntakeJson, smsIntakeFirstName, smsShort, smsIntakeNotifyReadout
smsIntakeNotifyReadout  L11761-11772  function  calls: smsGatePreview
smsIntakeList  L11774-11784  function async  tabs: Intake_Queue, Owners, Properties, Tenants, Work_Orders  calls: fetchTab, isMissingTabError, fetchConfig, smsIntakeCard, json, smsIntakeOn
smsIntakeRowFor  L11785-11790  function async  tabs: Intake_Queue  calls: intakeEnsureTab, fetchTab, smsIntakeIsOurs
smsIntakeMark  L11791-11797  function async  tabs: Intake_Queue  calls: updateRow, fetchTab
smsIntakeConfirm  L11799-11835  function async  tabs: Intake_Queue, Work_Orders  calls: smsIntakeRowFor, json, smsIntakeMark, createWorkOrder, ensureColumns, updateWOFields, fetchTab, smsIntakeFail, updateRow, smsIntakeCopyPhotos
smsIntakeCopyPhotos  L11837-11884  function async  tabs: Attachments, Intake_Queue, Properties  calls: fetchTab, smsIntakeJson, getAccessToken, findOrCreateFolder, smsIntakeBasicAuth, uploadFileToDrive, driveShareAnyone, addRow, updateWOField, updateRow, smsIntakeFail
smsIntakeRetryPhotos  L11886-11891  function async  calls: smsIntakeRowFor, json, smsIntakeCopyPhotos
smsIntakeAddToWO  L11893-11907  function async  tabs: Tenants, Work_Orders  calls: smsIntakeRowFor, json, fetchTab, smsIntakeFirstName, addWONote, smsIntakeFail, smsIntakeMark, smsIntakeCopyPhotos
smsIntakeDismiss  L11909-11918  function async  calls: json, smsIntakeRowFor, smsIntakeMark
smsIntakeRestore  L11919-11925  function async  calls: smsIntakeRowFor, json, smsIntakeMark
smsIntakeLink  L11927-11938  function async  tabs: Properties, Tenants, Units  calls: smsIntakeRowFor, json, fetchTab, fetchTabs, smsIntakeMark, formatUnitLabel
smsIntakeMediaProxy  L11940-11952  function async  calls: smsIntakeRowFor, json, smsIntakeJson, smsIntakeBasicAuth
workorderSelfServe  L11962-12004  function async  tabs: Properties, Vendors, Work_Orders  calls: json, validateApprovalSource, fetchTabs, ensureColumns, createWorkOrder, assignVendor
addonIsDraft  L12027-12027  function  tests: vendor-additional-work-shape, vendor-additional-work
addonIsChild  L12028-12028  function  tests: send-failure-reports, vendor-additional-work
addonActingVendor  L12032-12034  function  tests: vendor-additional-work
addonValidateStart  L12037-12051  function  tests: vendor-additional-work
addonMissingPhotoItems  L12054-12063  function  tests: vendor-additional-work
addonParseItems  L12065-12065  function  calls: parseJsonCell  tests: json-cells-money-failure-reports, send-failure-reports, vendor-additional-work-shape, vendor-additional-work
addonLatestEstimate  L12066-12069  function  tests: send-failure-reports, vendor-additional-work-shape, vendor-additional-work
addonStart  L12072-12114  function async  tabs: Work_Orders  calls: json, addonValidateStart, fetchTab, findWO, addonActingVendor, ensureColumns, createWorkOrder, addonParseItems, assignVendor, updateWOFields  tests: vendor-additional-work
addonSubmit  L12118-12156  function async  tabs: Attachments, Estimates, Work_Orders  calls: json, fetchTab, findWO, addonIsChild, addonActingVendor, addonLatestEstimate, addonParseItems, addonMissingPhotoItems, addEstimateVersion, updateWOFields  tests: vendor-additional-work
addonWithdraw  L12159-12183  function async  tabs: Estimates, Work_Orders  calls: json, fetchTab, findWO, addonIsChild, addonActingVendor, addonLatestEstimate, ensureColumns, updateWOFields, updateRow, logWOAudit  tests: vendor-additional-work
addonPhotosByItem  L12186-12195  function  tests: send-failure-reports, vendor-additional-work-shape, vendor-additional-work
addonList  L12201-12240  function async  tabs: Attachments, Estimates, Work_Orders  calls: json, fetchTabs, addonIsDraft, findWO, addonLatestEstimate, addonPhotosByItem, parseJsonCell, addonParseItems  tests: json-cells-money-failure-reports, vendor-additional-work-shape, vendor-additional-work
addonBuildOwnerNotice  L12245-12260  function  calls: esc  tests: send-failure-reports, vendor-additional-work
addonEmailGate  L12265-12275  function  calls: smsGateDecision, propertyOwnerEmailOn  tests: property-toggles, send-failure-reports, vendor-additional-work
addonOwnerNotice  L12278-12343  function async  tabs: Attachments, Estimates, Owners, Properties, Units, Work_Orders  calls: json, fetchTabs, findWO, addonIsChild, addonLatestEstimate, softFail, addonPhotosByItem, addonParseItems, englishOnly, propUnitText, addonBuildOwnerNotice, fetchConfig (+5)  tests: send-failure-reports, vendor-additional-work
appendWONotes  L12345-12353  function async  tabs: Work_Orders  calls: fetchTab, findWO, json, updateWOFields
addonLiveChildren  L12371-12379  function  tests: vendor-additional-work, wo-duplicate
addonLiveChildrenMessage  L12380-12382  function  tests: wo-duplicate
woVoid  L12383-12426  function async  tabs: Estimates, Work_Orders  calls: json, ensureColumns, fetchTab, findWO, addonLiveChildren, addonLiveChildrenMessage, updateWOFields, logWOAudit  tests: vendor-additional-work, wo-bulk-void, wo-combine, wo-split (+1)
afterPhotoSkipPlan  L12436-12449  function  tests: after-photo-skip
woAfterPhotoSkip  L12450-12464  function async  tabs: Work_Orders  calls: json, ensureColumns, findWO, fetchTab, afterPhotoSkipPlan, updateWOFields, logWOAudit  tests: after-photo-skip
woUnvoid  L12466-12478  function async  tabs: Work_Orders  calls: json, fetchTab, findWO, updateWOFields, logWOAudit  tests: wo-combine, wo-split, wo-void
woBulkVoidMoneyBlockReason  L12497-12502  function  tests: wo-bulk-void
woBulkVoid  L12512-12552  function async  tabs: Vendor_Bills, Work_Orders  calls: json, ensureColumns, fetchTab, findWO, softFail, woBulkVoidMoneyBlockReason, woVoid, logTelemetry  tests: json-cells-gate-failure-reports, wo-bulk-void
mergeWOTextField  L12602-12608  function  tests: wo-combine
resolveCombineFields  L12618-12633  function  tests: wo-combine
woCombine  L12650-12816  function async  tabs: Owners, Properties, Tenants, Units, Work_Orders  calls: json, ensureColumns, fetchTab, findWO, findLockedVendorBillForWOs, resolveCombineFields, mergeWOTextField, updateWOFields, logWOAuditMany, woVoid, woUnvoid, tenantsForDispatch (+7)  tests: wo-combine, wo-duplicate
timeEntryReassignLock  L12833-12839  function  tests: wo-bulk-void, wo-split
vendorBillReassignLock  L12849-12855  function  tests: wo-bulk-void, wo-combine, wo-split
findLockedVendorBillForWOs  L12864-12876  function async  tabs: Invoice_Review, Vendor_Bills  calls: fetchTab, softFail, vendorBillReassignLock  tests: json-cells-gate-failure-reports, wo-combine, wo-duplicate, wo-split
woSplit  L12891-13070  function async  tabs: Invoice_Review, Owners, Properties, Tenants, Time_Entries, Units, Vendor_Bills, Work_Orders  calls: json, fetchTab, findWO, findLockedVendorBillForWOs, timeEntryReassignLock, vendorBillReassignLock, createWorkOrder, updateWOFields, logWOAuditMany, updateRow, logWOAudit, woVoid (+6)  tests: wo-duplicate, wo-split
getWorkOrdersList  L13077-13085  function async  tabs: Work_Orders  calls: fetchTab, json, demoHide  tests: vendor-additional-work, wo-combine, wo-void
woDupSerialize  L13146-13152  function  tests: wo-duplicate
isCancelledWOStatus  L13154-13154  function
isHiddenBidCopy  L13157-13159  function  tests: attachments-scope, owner-summary, repeat-units
isBidGroupWO  L13160-13160  function  tests: wo-duplicate
nextBidGroupId  L13161-13168  function  tests: wo-duplicate
woDupResetChecklist  L13172-13180  function  tests: wo-duplicate
bidLogTelemetry  L13183-13190  function async  calls: logTelemetry
bidStepFailed  L13192-13196  function async  calls: bidLogTelemetry
bidAppendRows  L13200-13217  function async  calls: invalidateTabCache, sheetsRequest, idColIndex
bidCountRows  L13218-13221  function async  calls: invalidateTabCache, fetchTab
bidFreshWOs  L13222-13222  function async  tabs: Work_Orders  calls: invalidateTabCache, fetchTab
bidWriteWOFields  L13226-13233  function async  calls: updateWOFields, findWO, bidFreshWOs
bidGroupWriteBlock  L13238-13255  function async  tabs: Work_Orders  calls: findWO, fetchTab, isBidGroupWO, isCancelledWOStatus, logTelemetry  tests: estimate-translation, wo-duplicate
woDupAppendCopy  L13260-13331  function async  tabs: Work_Orders  calls: ensureColumns, invalidateTabCache, sheetsRequest, idColIndex, nextBidGroupId, bidWriteWOFields, woDupResetChecklist, col  tests: wo-duplicate
woDuplicate  L13333-13469  function async  tabs: Attachments, Vendors, WO_Audit, WO_Tenants  calls: bidLogTelemetry, json, fail, bidFreshWOs, findWO, fetchTab, isCancelledWOStatus, woDupSerialize, woDupAppendCopy, bidStepFailed, woDupResetChecklist, bidAppendRows (+2)  tests: wo-duplicate
woBidGroupUnlink  L13472-13502  function async  tabs: WO_Audit  calls: bidLogTelemetry, json, fail, woDupSerialize, bidFreshWOs, findWO, bidWriteWOFields, bidStepFailed, bidAppendRows  tests: wo-duplicate
woBidGroupGet  L13505-13524  function async  tabs: Estimates, Vendors, Work_Orders  calls: json, fetchTab, findWO  tests: wo-duplicate
bidCancelClassify  L13527-13552  function  calls: isCancelledWOStatus  tests: wo-duplicate
bidWoAddress  L13557-13561  function  calls: formatUnitLabel
bidCancelVendorMessage  L13562-13567  function  tests: wo-duplicate
