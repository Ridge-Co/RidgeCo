# worker-3 - worker.js lines 9483-13571
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

rosterNormDate  L9483-9493  function  tests: owner-onboarding, tenant-roster
rosterUnitKey  L9494-9496  function  tests: tenant-roster
rosterNameFields  L9499-9504  function  tests: tenant-roster
rosterNameKey  L9505-9507  function  tests: tenant-roster
rosterSplitName  L9508-9513  function  tests: tenant-roster
rosterFindProperty  L9517-9533  function  calls: qbNormAddress  tests: tenant-roster
rosterPlan  L9539-9710  function  calls: rosterSplitName, normalizePhone, firstPhone, rosterNormDate, rosterFindProperty, rosterUnitKey, rosterNameKey, tenantMovedOut, rosterNameFields  tests: tenant-roster
rosterWriteTenant  L9713-9722  function async  tabs: Tenants  calls: updateRow, respErrText, fetchTab
rosterOwnerId  L9725-9728  function  tests: owner-approvals
ownerApprovalsEnabled  L9740-9740  function
ownerApprovalTotal  L9743-9754  function  calls: parseJsonCell  tests: json-cells-money-failure-reports
ownerApprovalCards  L9758-9785  function  calls: ownerApprovalTotal  tests: json-cells-money-failure-reports
ownerApprovals  L9787-9803  function async  tabs: Properties, Scope_Signatures, Scopes, Units  calls: rosterOwnerId, json, fetchConfig, ownerApprovalsEnabled, scopesTab, scopeSigTab, fetchTabs, ownerApprovalCards, makeSessionToken  tests: json-cells-money-failure-reports
ownerApprovalAlertText  L9805-9811  function
ownerApprovalRespond  L9813-9873  function async  tabs: Properties, Scope_Signatures, Scopes, Units  calls: rosterOwnerId, json, fetchConfig, ownerApprovalsEnabled, scopesTab, scopeSigTab, fetchTabs, logTelemetry, schedErrText, ensureColumns, updateRowVerified, getAdminSmsRecipient (+5)  tests: owner-approvals
ownerRosterList  L9876-9892  function async  tabs: Properties, Tenants, Units  calls: rosterOwnerId, json, fetchTabs, tenantMovedOut  tests: tenant-insurance
rosterLoadPlan  L9894-9904  function async  tabs: Owners, Properties, Tenants, Units  calls: fetchTabs, rosterPlan
ownerRosterPreview  L9907-9913  function async  calls: rosterOwnerId, json, rosterLoadPlan
ownerRosterApply  L9916-10024  function async  tabs: Roster_Imports, Tenants, Units  calls: rosterOwnerId, json, rosterLoadPlan, logTelemetry, ensureColumns, ensureTab, rosterWriteTenant, tenantMarkMovedOut, addRow, fetchTab, normalizePhone, updateRow (+2)
rosterFlipDueMoveOuts  L10029-10050  function async  tabs: Tenants  calls: fetchTab, tenantMarkMovedOut, logTelemetry
tenantDatesError  L10056-10072  function  calls: rosterNormDate  tests: owner-onboarding, tenant-roster
tenantAddGuarded  L10073-10085  function async  tabs: Tenants  calls: tenantDatesError, logTelemetry, json, rosterNormDate, addRow
tenantInsuranceStatus  L10096-10102  function  tests: tenant-insurance
tenantInsurancePlan  L10104-10130  function  tests: tenant-insurance
tenantInsuranceChangeNote  L10132-10138  function  tests: tenant-insurance
tenantInsuranceLog  L10139-10141  function async  calls: logTelemetry, tenantInsuranceChangeNote
tenantUpdateGuarded  L10143-10153  function async  tabs: Tenants  calls: rosterNormDate, json, tenantInsuranceUpdate, updateRow
tenantInsuranceUpdate  L10155-10174  function async  tabs: Tenants  calls: tenantInsurancePlan, json, fetchTab, ensureColumns, invalidateTabCache, updateRowVerified, tenantInsuranceLog, softFail  tests: tenant-insurance
tenantInsuranceCert  L10176-10217  function async  tabs: Tenants  calls: json, fetchTab, ensureColumns, invalidateTabCache, updateRowVerified, tenantInsuranceLog, softFail, getAccessToken, findOrCreateFolder, uploadFileToDrive  tests: tenant-insurance
tenantInsuranceCertView  L10219-10237  function async  tabs: Tenants  calls: json, fetchTab, getAccessToken, logTelemetry  tests: tenant-insurance
resolveTenantWOAccess  L10257-10268  function  tests: portal-admin-view, property-toggles, tenant-submit-request, tenant-wo-toggle
resolveTenantSubmitAccess  L10270-10277  function async  tabs: Owners, Properties  calls: fetchTabs, resolveTenantWOAccess  tests: tenant-submit-request
setOwnerTenantWOToggle  L10279-10285  function async  tabs: Owners  calls: json, ensureColumns, updateRow  tests: tenant-held-display
setPropertyTenantWOToggle  L10287-10293  function async  tabs: Properties  calls: json, ensureColumns, updateRow
setOwnerHeldContactNote  L10302-10306  function async  tabs: Owners  calls: json, ensureColumns, updateRow  tests: tenant-held-display
tenantWOSettingsSummary  L10312-10339  function async  tabs: Owners, Properties, Units  calls: fetchTabs, resolveTenantWOAccess, json
claimWOSignature  L10349-10358  function  tests: vendor-additional-work, wo-duplicate-race
triageByRules  L10421-10445  function  tests: wo-triage
triageParseKeywords  L10448-10460  function  tests: wo-triage
triageCfgGet  L10461-10461  function  tests: json-cells-safe-failure-reports
triageEnabled  L10462-10462  function  calls: triageCfgGet  tests: wo-triage
triageSla  L10463-10467  function  calls: triageCfgGet, parseJsonCell  tests: json-cells-safe-failure-reports, wo-triage
triageWorkOrder  L10469-10494  function async  tabs: Work_Orders  calls: fetchConfig, triageEnabled, triageParseKeywords, triageCfgGet, reportFailure, logTelemetry, schedErrText, triageSla, triageByRules, ensureColumns, updateRowVerified, logWOAudit  tests: json-cells-safe-failure-reports, wo-triage
triageIntakeSafe  L10496-10504  function async  calls: triageWorkOrder, schedErrText, logTelemetry, reportFailure  tests: buildium-notice-intake, wo-triage
woTriageSet  L10506-10523  function async  tabs: Work_Orders  calls: json, findWO, fetchTab, fetchConfig, triageSla, ensureColumns, updateRowVerified, logWOAudit, reportFailure, schedErrText  tests: wo-triage
woTriagePreview  L10525-10529  function async  calls: fetchConfig, triageParseKeywords, triageCfgGet, triageByRules, json, triageSla, triageEnabled  tests: wo-triage
intakeOn  L10541-10541  function  tests: intake-guided, portal-admin-view
intakeEmergencyWords  L10542-10546  function  tests: intake-guided
intakeWordHit  L10547-10551  function  tests: intake-guided
intakeClean  L10553-10559  function  tests: intake-guided
intakeDecide  L10560-10565  function  calls: intakeWordHit  tests: intake-guided
intakeAlertText  L10567-10574  function  tests: intake-guided
intakeTextAdmin  L10575-10585  function async  calls: fetchConfig, smsGatedSend, isStaging  tests: intake-guided
intakeReadRow  L10586-10592  function async  calls: sheetsRequest, idColIndex  tests: intake-guided
intakeAfterCreate  L10594-10626  function async  tabs: Properties, Units  calls: intakeReadRow, updateWOFields, reportFailure, fetchTabs, formatUnitLabel, intakeTextAdmin, intakeAlertText, pushNotify  tests: intake-guided
processIntakeEmergencyRecheck  L10628-10653  function async  calls: fetchConfig, intakeOn, sheetsRequest, intakeTextAdmin, intakeAlertText, updateWOFields, reportFailure  tests: intake-guided
intakeAck  L10655-10664  function async  calls: json, intakeReadRow, updateWOFields  tests: intake-guided
intakeDeflected  L10666-10676  function async  tabs: Tenants  calls: fetchTab, logTelemetry, json, reportFailure  tests: intake-guided
woCreateNotifyPlan  L10684-10745  function async  tabs: Owners, Properties, Tenants, Units, Vendors  calls: fetchTabs, fetchConfig, smsGateEvalFor, formatUnitLabel, tenantsForDispatch, open, shouldNotifyOwner, propUnitText, isTenantNotifiable, vendorAssignEmailPlan, reportFailure, woJobLabel (+1)  tests: wo-silent-mode
woNotifyPreview  L10746-10754  function async  calls: woCreateNotifyPlan, json, reportFailure  tests: wo-silent-mode
woSetNotifyMode  L10756-10769  function async  tabs: Work_Orders  calls: json, findWO, fetchTab, woIsSilent, ensureColumns, updateWOFields, logWOAudit  tests: wo-silent-mode
createWorkOrder  L10771-10959  function async  tabs: Owners, Properties, Tenants, Units, WO_Tenants, Work_Orders  calls: claimWOSignature, findRecentDuplicate, json, ensureColumns, fetchConfig, intakeOn, intakeClean, intakeDecide, intakeEmergencyWords, woIsSilent, findWO, fetchTab (+18)  tests: buildium-notice-intake, dupe-guard, failure-alert-dead-man-switch, intake-guided (+11)
intakeFlatten  L10989-11000  function  tests: buildium-notice-intake, email-intake-buildium
intakeBetween  L11002-11010  function  tests: buildium-notice-intake, email-intake-buildium
intakeParseContacts  L11014-11035  function  calls: start  tests: buildium-notice-intake, email-intake-buildium
parseBuildiumEmail  L11037-11068  function  calls: intakeFlatten, intakeBetween, intakeParseContacts  tests: buildium-notice-intake, email-intake-buildium
parseBuildiumNotice  L11073-11089  function  calls: intakeFlatten  tests: buildium-notice-intake, email-intake-buildium
intakeNear  L11097-11097  function  tests: buildium-notice-intake, email-intake-buildium
intakePairCandidates  L11102-11107  function  calls: intakeNear  tests: buildium-notice-intake, email-intake-buildium
intakeNormLocation  L11111-11116  function  calls: qbNormAddress  tests: buildium-notice-intake, email-intake-buildium
intakeMatchProperty  L11120-11143  function  calls: intakeNormLocation, qbNormAddress  tests: buildium-notice-intake, email-intake-buildium
intakeResolveUnit  L11147-11164  function  calls: qbNormAddress  tests: buildium-notice-intake, email-intake-buildium
intakeMatchTenant  L11168-11176  function  tests: buildium-notice-intake, email-intake-buildium
intakeAnalyze  L11179-11208  function async  tabs: Properties, Tenants, Units  calls: parseBuildiumEmail, fetchTabs, intakeMatchProperty, intakeResolveUnit, intakeMatchTenant  tests: buildium-notice-intake
intakeEnsureTab  L11216-11219  function async  tabs: Intake_Queue  calls: ensureTab, ensureColumns  tests: buildium-notice-intake
intakeAppendRow  L11221-11229  function async  tabs: Intake_Queue  calls: intakeEnsureTab, addRow, fetchTab  tests: buildium-notice-intake
intakeSmsAdmin  L11231-11241  function async  calls: fetchConfig, smsGatedSend, isStaging  tests: buildium-notice-intake
intakeTelemetry  L11243-11246  function async  calls: logTelemetry  tests: buildium-notice-intake
intakeSenderOk  L11250-11252  function  tests: buildium-notice-intake, email-intake-buildium
intakeEmail  L11255-11423  function async  tabs: Intake_Queue, Work_Orders  calls: json, intakeSenderOk, intakeNotice, intakeAnalyze, intakeEnsureTab, fetchTab, intakePairCandidates, intakeAppendRow, intakeSmsAdmin, updateRow, intakeTelemetry, normalizePhone (+6)  tests: buildium-notice-intake
intakeNotice  L11428-11559  function async  tabs: Intake_Queue, Properties, Units, Work_Orders  calls: parseBuildiumNotice, fetchTabs, intakeMatchProperty, intakeResolveUnit, json, intakeEnsureTab, fetchTab, updateRow, intakeAppendRow, intakeSmsAdmin, intakeTelemetry, intakePairCandidates (+5)  tests: buildium-notice-intake
intakeRetry  L11563-11570  function async  tabs: Intake_Queue  calls: intakeEnsureTab, fetchTab, json, intakeEmail
intakeQueueList  L11573-11578  function async  tabs: Intake_Queue  calls: fetchTab, isMissingTabError, json
smsIntakeGuessTrade  L11604-11608  function  tests: sms-intake
smsIntakeKeyword  L11610-11616  function  tests: sms-intake
smsIntakeMedia  L11618-11625  function  tests: sms-intake
smsIntakeBasicAuth  L11627-11627  function  calls: bytesToB64
smsIntakeJson  L11628-11628  function
smsIntakeEmptyReply  L11629-11629  function
smsIntakeOn  L11630-11630  arrow
smsIntakeLast4  L11631-11631  arrow
smsIntakeFirstName  L11632-11632  arrow
smsIntakeAlertText  L11634-11637  function  calls: smsSanitizeText, smsShort
smsIntakeFail  L11639-11643  function async  calls: reportFailure, smsMaskPhones
smsIntakeRoute  L11646-11659  function async  calls: smsIntakeKeyword, smsIntakeEmptyReply, smsIntakeMedia, normalizePhone, smsIntakeGuard, smsIntakeDraft, smsIntakePark
smsIntakeGuard  L11662-11677  function async  tabs: Intake_Queue  calls: smsIntakeFail, smsIntakeLast4, intakeEnsureTab, fetchTab, intakeSmsAdmin, intakeAppendRow, smsIntakeEmptyReply
smsIntakePark  L11680-11704  function async  tabs: Intake_Queue  calls: intakeEnsureTab, fetchTab, smsIntakeEmptyReply, smsIntakeLast4, smsIntakeJson, updateRow, intakeAppendRow, smsShort, smsIntakeGuessTrade, smsIntakeOn, intakeSmsAdmin, smsSanitizeText (+1)
smsIntakeDraft  L11706-11747  function async  tabs: Intake_Queue, Properties, Units  calls: intakeEnsureTab, fetchTab, smsIntakeEmptyReply, smsIntakeJson, updateRow, smsIntakeGuessTrade, fetchTabs, formatUnitLabel, resolveTenantSubmitAccess, intakeAppendRow, smsIntakeFirstName, smsShort (+6)
smsIntakeIsOurs  L11750-11750  arrow
smsIntakeCard  L11751-11763  function  calls: smsIntakeJson, smsIntakeFirstName, smsShort, smsIntakeNotifyReadout
smsIntakeNotifyReadout  L11765-11776  function  calls: smsGatePreview
smsIntakeList  L11778-11788  function async  tabs: Intake_Queue, Owners, Properties, Tenants, Work_Orders  calls: fetchTab, isMissingTabError, fetchConfig, smsIntakeCard, json, smsIntakeOn
smsIntakeRowFor  L11789-11794  function async  tabs: Intake_Queue  calls: intakeEnsureTab, fetchTab, smsIntakeIsOurs
smsIntakeMark  L11795-11801  function async  tabs: Intake_Queue  calls: updateRow, fetchTab
smsIntakeConfirm  L11803-11839  function async  tabs: Intake_Queue, Work_Orders  calls: smsIntakeRowFor, json, smsIntakeMark, createWorkOrder, ensureColumns, updateWOFields, fetchTab, smsIntakeFail, updateRow, smsIntakeCopyPhotos
smsIntakeCopyPhotos  L11841-11888  function async  tabs: Attachments, Intake_Queue, Properties  calls: fetchTab, smsIntakeJson, getAccessToken, findOrCreateFolder, smsIntakeBasicAuth, uploadFileToDrive, driveShareAnyone, addRow, updateWOField, updateRow, smsIntakeFail
smsIntakeRetryPhotos  L11890-11895  function async  calls: smsIntakeRowFor, json, smsIntakeCopyPhotos
smsIntakeAddToWO  L11897-11911  function async  tabs: Tenants, Work_Orders  calls: smsIntakeRowFor, json, fetchTab, smsIntakeFirstName, addWONote, smsIntakeFail, smsIntakeMark, smsIntakeCopyPhotos
smsIntakeDismiss  L11913-11922  function async  calls: json, smsIntakeRowFor, smsIntakeMark
smsIntakeRestore  L11923-11929  function async  calls: smsIntakeRowFor, json, smsIntakeMark
smsIntakeLink  L11931-11942  function async  tabs: Properties, Tenants, Units  calls: smsIntakeRowFor, json, fetchTab, fetchTabs, smsIntakeMark, formatUnitLabel
smsIntakeMediaProxy  L11944-11956  function async  calls: smsIntakeRowFor, json, smsIntakeJson, smsIntakeBasicAuth
workorderSelfServe  L11966-12008  function async  tabs: Properties, Vendors, Work_Orders  calls: json, validateApprovalSource, fetchTabs, ensureColumns, createWorkOrder, assignVendor
addonIsDraft  L12031-12031  function  tests: vendor-additional-work-shape, vendor-additional-work
addonIsChild  L12032-12032  function  tests: send-failure-reports, vendor-additional-work
addonActingVendor  L12036-12038  function  tests: vendor-additional-work
addonValidateStart  L12041-12055  function  tests: vendor-additional-work
addonMissingPhotoItems  L12058-12067  function  tests: vendor-additional-work
addonParseItems  L12069-12069  function  calls: parseJsonCell  tests: json-cells-money-failure-reports, send-failure-reports, vendor-additional-work-shape, vendor-additional-work
addonLatestEstimate  L12070-12073  function  tests: send-failure-reports, vendor-additional-work-shape, vendor-additional-work
addonStart  L12076-12118  function async  tabs: Work_Orders  calls: json, addonValidateStart, fetchTab, findWO, addonActingVendor, ensureColumns, createWorkOrder, addonParseItems, assignVendor, updateWOFields  tests: vendor-additional-work
addonSubmit  L12122-12160  function async  tabs: Attachments, Estimates, Work_Orders  calls: json, fetchTab, findWO, addonIsChild, addonActingVendor, addonLatestEstimate, addonParseItems, addonMissingPhotoItems, addEstimateVersion, updateWOFields  tests: vendor-additional-work
addonWithdraw  L12163-12187  function async  tabs: Estimates, Work_Orders  calls: json, fetchTab, findWO, addonIsChild, addonActingVendor, addonLatestEstimate, ensureColumns, updateWOFields, updateRow, logWOAudit  tests: vendor-additional-work
addonPhotosByItem  L12190-12199  function  tests: send-failure-reports, vendor-additional-work-shape, vendor-additional-work
addonList  L12205-12244  function async  tabs: Attachments, Estimates, Work_Orders  calls: json, fetchTabs, addonIsDraft, findWO, addonLatestEstimate, addonPhotosByItem, parseJsonCell, addonParseItems  tests: json-cells-money-failure-reports, vendor-additional-work-shape, vendor-additional-work
addonBuildOwnerNotice  L12249-12264  function  calls: esc  tests: send-failure-reports, vendor-additional-work
addonEmailGate  L12269-12279  function  calls: smsGateDecision, propertyOwnerEmailOn  tests: property-toggles, send-failure-reports, vendor-additional-work
addonOwnerNotice  L12282-12347  function async  tabs: Attachments, Estimates, Owners, Properties, Units, Work_Orders  calls: json, fetchTabs, findWO, addonIsChild, addonLatestEstimate, softFail, addonPhotosByItem, addonParseItems, englishOnly, propUnitText, addonBuildOwnerNotice, fetchConfig (+5)  tests: send-failure-reports, vendor-additional-work
appendWONotes  L12349-12357  function async  tabs: Work_Orders  calls: fetchTab, findWO, json, updateWOFields
addonLiveChildren  L12375-12383  function  tests: vendor-additional-work, wo-duplicate
addonLiveChildrenMessage  L12384-12386  function  tests: wo-duplicate
woVoid  L12387-12430  function async  tabs: Estimates, Work_Orders  calls: json, ensureColumns, fetchTab, findWO, addonLiveChildren, addonLiveChildrenMessage, updateWOFields, logWOAudit  tests: vendor-additional-work, wo-bulk-void, wo-combine, wo-split (+1)
afterPhotoSkipPlan  L12440-12453  function  tests: after-photo-skip
woAfterPhotoSkip  L12454-12468  function async  tabs: Work_Orders  calls: json, ensureColumns, findWO, fetchTab, afterPhotoSkipPlan, updateWOFields, logWOAudit  tests: after-photo-skip
woUnvoid  L12470-12482  function async  tabs: Work_Orders  calls: json, fetchTab, findWO, updateWOFields, logWOAudit  tests: wo-combine, wo-split, wo-void
woBulkVoidMoneyBlockReason  L12501-12506  function  tests: wo-bulk-void
woBulkVoid  L12516-12556  function async  tabs: Vendor_Bills, Work_Orders  calls: json, ensureColumns, fetchTab, findWO, softFail, woBulkVoidMoneyBlockReason, woVoid, logTelemetry  tests: json-cells-gate-failure-reports, wo-bulk-void
mergeWOTextField  L12606-12612  function  tests: wo-combine
resolveCombineFields  L12622-12637  function  tests: wo-combine
woCombine  L12654-12820  function async  tabs: Owners, Properties, Tenants, Units, Work_Orders  calls: json, ensureColumns, fetchTab, findWO, findLockedVendorBillForWOs, resolveCombineFields, mergeWOTextField, updateWOFields, logWOAuditMany, woVoid, woUnvoid, tenantsForDispatch (+7)  tests: wo-combine, wo-duplicate
timeEntryReassignLock  L12837-12843  function  tests: wo-bulk-void, wo-split
vendorBillReassignLock  L12853-12859  function  tests: wo-bulk-void, wo-combine, wo-split
findLockedVendorBillForWOs  L12868-12880  function async  tabs: Invoice_Review, Vendor_Bills  calls: fetchTab, softFail, vendorBillReassignLock  tests: json-cells-gate-failure-reports, wo-combine, wo-duplicate, wo-split
woSplit  L12895-13074  function async  tabs: Invoice_Review, Owners, Properties, Tenants, Time_Entries, Units, Vendor_Bills, Work_Orders  calls: json, fetchTab, findWO, findLockedVendorBillForWOs, timeEntryReassignLock, vendorBillReassignLock, createWorkOrder, updateWOFields, logWOAuditMany, updateRow, logWOAudit, woVoid (+6)  tests: wo-duplicate, wo-split
getWorkOrdersList  L13081-13089  function async  tabs: Work_Orders  calls: fetchTab, json, demoHide  tests: vendor-additional-work, wo-combine, wo-void
woDupSerialize  L13150-13156  function  tests: wo-duplicate
isCancelledWOStatus  L13158-13158  function
isHiddenBidCopy  L13161-13163  function  tests: attachments-scope, owner-summary, repeat-units
isBidGroupWO  L13164-13164  function  tests: wo-duplicate
nextBidGroupId  L13165-13172  function  tests: wo-duplicate
woDupResetChecklist  L13176-13184  function  tests: wo-duplicate
bidLogTelemetry  L13187-13194  function async  calls: logTelemetry
bidStepFailed  L13196-13200  function async  calls: bidLogTelemetry
bidAppendRows  L13204-13221  function async  calls: invalidateTabCache, sheetsRequest, idColIndex
bidCountRows  L13222-13225  function async  calls: invalidateTabCache, fetchTab
bidFreshWOs  L13226-13226  function async  tabs: Work_Orders  calls: invalidateTabCache, fetchTab
bidWriteWOFields  L13230-13237  function async  calls: updateWOFields, findWO, bidFreshWOs
bidGroupWriteBlock  L13242-13259  function async  tabs: Work_Orders  calls: findWO, fetchTab, isBidGroupWO, isCancelledWOStatus, logTelemetry  tests: estimate-translation, wo-duplicate
woDupAppendCopy  L13264-13335  function async  tabs: Work_Orders  calls: ensureColumns, invalidateTabCache, sheetsRequest, idColIndex, nextBidGroupId, bidWriteWOFields, woDupResetChecklist, col  tests: wo-duplicate
woDuplicate  L13337-13473  function async  tabs: Attachments, Vendors, WO_Audit, WO_Tenants  calls: bidLogTelemetry, json, fail, bidFreshWOs, findWO, fetchTab, isCancelledWOStatus, woDupSerialize, woDupAppendCopy, bidStepFailed, woDupResetChecklist, bidAppendRows (+2)  tests: wo-duplicate
woBidGroupUnlink  L13476-13506  function async  tabs: WO_Audit  calls: bidLogTelemetry, json, fail, woDupSerialize, bidFreshWOs, findWO, bidWriteWOFields, bidStepFailed, bidAppendRows  tests: wo-duplicate
woBidGroupGet  L13509-13528  function async  tabs: Estimates, Vendors, Work_Orders  calls: json, fetchTab, findWO  tests: wo-duplicate
bidCancelClassify  L13531-13556  function  calls: isCancelledWOStatus  tests: wo-duplicate
bidWoAddress  L13561-13565  function  calls: formatUnitLabel
bidCancelVendorMessage  L13566-13571  function  tests: wo-duplicate
