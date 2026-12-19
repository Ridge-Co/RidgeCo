# worker-10 - worker.js lines 35403-38465
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

b64url  L35403-35403  function  tests: google-token-retry, read-layer, second-sheets-identity, str-cal-impersonate
_last4  L35425-35425  function  tests: wo-share-send, wo-share
woShareAuth  L35429-35434  function async  calls: verifySessionToken  tests: vendor-invoice-extract, wo-share
woShareBuild  L35438-35467  function async  tabs: Properties, Units, Vendors, Work_Orders  calls: ensureColumns, fetchTabs, findWO, _last4, makeSessionToken, formatUnitLabel  tests: wo-share-send
woShareLink  L35470-35476  function async  calls: json, woShareBuild  tests: vendor-assign-email, vendor-portal-link, wo-share-send
woShareSend  L35485-35517  function async  calls: json, woShareBuild, plausiblyNonEnglish, translateForVendorDetailed, smsGatedSend, logTelemetry  tests: queue-v3, wo-share-send
woShareRevoke  L35520-35530  function async  tabs: Work_Orders  calls: json, ensureColumns, fetchTab, findWO, updateWOFields
woSharedUnlock  L35533-35563  function async  tabs: Vendors, Work_Orders  calls: json, verifySessionToken, fetchTabs, findWO, _last4, checkPinLockout, recordPinFailure, clearPinLockout, makeSessionToken
woSharedRead  L35566-35630  function async  tabs: Attachments, Keys, Master_Keys, Properties, Tenants, Units, Vendor_Bills, Vendors, Work_Orders  calls: woShareAuth, json, fetchTabs, fetchConfig, fetchMasterKeyHolders, findWO, parseJsonCell, enrichWO, maxPriceNum, fetchTab, translateText  tests: json-cells-safe-failure-reports, wo-max-price
woSharedUploadSession  L35634-35663  function async  tabs: Properties, Work_Orders  calls: woShareAuth, json, fetchTab, findWO, createUploadSession  tests: shared-link-file-type
woSharedLogAttachment  L35666-35680  function async  calls: woShareAuth, json, logAttachment  tests: drive-std-filename, shared-link-file-type
woSharedStatus  L35683-35693  function async  tabs: Vendors  calls: woShareAuth, json, fetchTab, updateStatus
woSharedBillExtract  L35701-35715  function async  calls: woShareAuth, json, invoiceExtract  tests: vendor-invoice-extract
selfTestInvoiceExtract  L35729-35759  function async  calls: json, invoiceExtract  tests: vendor-invoice-extract
AI_EVAL_FLOWS.translate_en_es  L35770-35770  method async  calls: aiEvalClaudeText, translatePromptText  tests: selftest-ai-eval
AI_EVAL_FLOWS.translate_es_en  L35771-35771  method async  calls: aiEvalClaudeText, translatePromptText  tests: selftest-ai-eval
AI_EVAL_FLOWS.fi_reword  L35772-35772  method async  calls: aiEvalRoute, fiRewordPrompt, fiStr  tests: selftest-ai-eval
AI_EVAL_FLOWS.fi_route  L35773-35778  method async  calls: aiEvalRoute, fiBuildRoutePrompt  tests: selftest-ai-eval
AI_EVAL_FLOWS.items_summarize  L35779-35783  method async  calls: aiEvalRoute, itemsSummarizePrompt  tests: selftest-ai-eval
aiEvalRoute  L35785-35788  function async  calls: routeAI  tests: selftest-ai-eval
aiEvalClaudeText  L35789-35794  function async  calls: anthropicMessages  tests: selftest-ai-eval
selfTestAiEval  L35795-35816  function async  calls: json, aiCreditIsPausedError  tests: selftest-ai-eval
woSharedBill  L35820-35847  function async  tabs: Vendors  calls: woShareAuth, json, fetchTab, translateText, addVendorBill
woSharedReceipt  L35850-35861  function async  tabs: Vendors  calls: woShareAuth, json, fetchTab, translateText, addReceipt
mergeVendorChecklist  L35865-35875  function  calls: parseChecklistItems  tests: invoice-work-done, json-cells-gate-failure-reports
woSharedChecklist  L35878-35889  function async  tabs: Vendors, Work_Orders  calls: woShareAuth, json, fetchTab, findWO, mergeVendorChecklist, saveChecklist  tests: invoice-work-done
woSharedNote  L35892-35902  function async  tabs: Vendors  calls: woShareAuth, json, fetchTab, addWONote
_b64urlBytes  L35905-35905  function  tests: fix-check, insp-billing, vendor-invoice-extract, wo-share
_b64urlToBytes  L35906-35906  function  tests: fix-check, vendor-invoice-extract, wo-share
_hmac  L35907-35907  function async  calls: _b64urlBytes  tests: appointment-shift, delivery-email-intake, fix-check, vendor-invoice-extract (+1)
makeSessionToken  L35908-35908  function async  calls: _b64urlBytes, _hmac  tests: fix-check, portal-admin-view, send-failure-reports, session-auth (+4)
verifySessionToken  L35909-35910  function async  calls: _hmac, _b64urlToBytes  tests: fix-check, queue-v2, queue-v3, session-auth (+2)
fuWoLabel  L35913-35913  function  tests: fix-check
fuCap  L35947-35947  arrow
fuS  L35948-35948  arrow
fuClip  L35949-35949  arrow  calls: fuS
fuT  L35950-35950  arrow
fuAddDays  L35951-35951  function
fuDateLabel  L35955-35959  function  calls: fuS  tests: fix-check
fuSegmentScores  L35976-35984  function
fuBestType  L35985-35985  function
fuSplitSegments  L35987-35989  function  calls: fuS
fuFindObject  L35998-36002  function  calls: fuS
fuFindIn  L36006-36006  function  calls: fuS
fuFallbackLabel  L36009-36015  function  calls: fuS
fuLabelFor  L36016-36044  function  calls: fuFindObject, fuFindIn, fuS, fuFallbackLabel  tests: fix-check
classifyIssue  L36048-36074  function  calls: fuS, fuSplitSegments, fuSegmentScores, fuBestType, fuLabelFor  tests: fix-check
fuOpt  L36090-36090  function  calls: fuT
fuSafety  L36091-36091  function  calls: fuT
fuQuestionSpec  L36093-36164  function  calls: fuT, fuS, fuDateLabel, fuSafety, fuCap, fuOpt  tests: fix-check
fuValidateAnswer  L36166-36186  function  calls: fuS, fuClip  tests: fix-check
fuSuggestNext  L36191-36213  function  calls: fuS, fuParseJson, fuWoLabel  tests: fix-check
fuParseJson  L36214-36214  function  calls: fuS
fuResolveTenants  L36219-36241  function  calls: fuS, isTenantCurrent, tenantsForDispatch  tests: fix-check
fuGateVerdict  L36252-36264  function  calls: smsGateDecision, smsToggleOn, tenantMovedOut, smsPropertyGateFlags, normalizePhone, isQuietHoursNow  tests: fix-check, property-toggles
fuFirstName  L36267-36267  arrow  calls: fuS
fuMessage  L36268-36276  function  tests: fix-check
fuOutgoing  L36278-36278  arrow  calls: withTenantStopNote
fuSha256  L36281-36281  function async  tests: fix-check, property-duplicate-sweep, property-toggles
fuConstEq  L36282-36282  function
fuTokenCheck  L36284-36293  function async  calls: _hmac, fuConstEq, _b64urlToBytes  tests: fix-check
fuMintToken  L36294-36297  function async  calls: makeSessionToken  tests: fix-check
fuAddHash  L36299-36299  function  calls: fuS  tests: fix-check
fuHashMatches  L36300-36300  function  calls: fuS, fuConstEq  tests: fix-check
fuLinkFor  L36301-36304  function  calls: fuS, isStaging
fuEnsureTab  L36307-36310  function async  tabs: WO_Followups  calls: ensureTab, ensureColumns
fuReadAll  L36311-36314  function async  tabs: WO_Followups  calls: fetchTab, isMissingTabError
fuTelemetry  L36315-36318  function async  calls: logTelemetry  tests: fix-check
fuWrite  L36320-36329  function async  tabs: WO_Followups  calls: updateRow, fetchTab, fuS
fuCreate  L36330-36335  function async  tabs: WO_Followups  calls: addRow
fuAdminAlert  L36336-36348  function async  calls: getAdminSmsRecipient, smsGatedSend, fuS, fuTelemetry
fuAddress  L36349-36349  arrow  calls: fuS, formatUnitLabel
followupPreview  L36353-36394  function async  tabs: Owners, Properties, Tenants, Units, Vendors, Work_Orders  calls: fuS, json, fetchTabs, findWO, fuResolveTenants, classifyIssue, fuClip, fuLabelFor, fetchConfig, fuGateVerdict, fuQuestionSpec, fuAddress (+4)  tests: fix-check
followupSend  L36399-36456  function async  tabs: Owners, Properties, Tenants, Units, Work_Orders  calls: fuS, json, fuClip, fetchTabs, findWO, fuResolveTenants, fetchConfig, fuGateVerdict, fuEnsureTab, fuReadAll, fuWoLabel, fuCreate (+13)  tests: fix-check
fuSendOutcome  L36458-36465  function  tests: fix-check
followupLink  L36469-36479  function async  calls: fuS, json, fuReadAll, fuAddDays, fuMintToken, fuWrite, fuAddHash, fuSha256, fuLinkFor  tests: fix-check
followupClose  L36481-36489  function async  calls: fuS, json, fuReadAll, fuWrite, fuClip, logWOAudit  tests: fix-check
followupList  L36493-36504  function async  tabs: Work_Orders  calls: fuS, fuReadAll, fetchTab, findWO, fuSuggestNext, fuParseJson, json  tests: fix-check
fuAuth  L36508-36517  function async  calls: fuTokenCheck, fuS, fuReadAll, fuHashMatches, fuSha256
fuRowSpec  L36518-36518  arrow  calls: fuQuestionSpec
fixPage  L36520-36538  function async  tabs: Properties, Tenants, Units  calls: fuAuth, fetchConfig, fuS, fuTelemetry, json, fetchTab, fuFirstName, fuAddress, fuRowSpec, fuParseJson  tests: fix-check
fixAnswer  L36540-36576  function async  tabs: Work_Orders  calls: fuAuth, json, fuRowSpec, fuValidateAnswer, fuParseJson, fuWrite, fuTelemetry, fuAdminAlert, fuWoLabel, fuSuggestNext, fuS, fetchTab (+2)  tests: fix-check
fixUploadSession  L36579-36589  function async  tabs: Properties, Work_Orders  calls: fuAuth, json, fuS, fetchTab, findWO, createUploadSession, fuClip  tests: fix-check
fixLogAttachment  L36590-36602  function async  calls: fuAuth, json, fuClip, fuS, logAttachment, fuWrite  tests: fix-check
fuSweepDue  L36606-36609  function  calls: fuS  tests: fix-check
fuInReminderWindow  L36610-36610  function  calls: etHour  tests: fix-check
followupSweep  L36611-36659  function async  tabs: Owners, Properties, Tenants, Units  calls: fuReadAll, fuSweepDue, fuInReminderWindow, fetchTab, fetchConfig, fuWrite, fuS, fuGateVerdict, fuMintToken, fuLinkFor, fuAddHash, fuSha256 (+9)  tests: fix-check
schedRunFollowupSweep  L36660-36663  function async  calls: followupSweep  tests: fix-check
fuDigestLines  L36665-36683  function async  tabs: Work_Orders  calls: fuReadAll, fetchTab, fuSuggestNext, findWO, fuS, fuWoLabel, fuTelemetry  tests: digest-soft-failure, fix-check, repeat-units
ppStr  L36703-36703  arrow  tests: property-duplicate-sweep, property-toggles
ppIdx  L36705-36705  arrow  tests: property-duplicate-sweep, property-toggles
ppOwnerName  L36706-36706  arrow  calls: ppStr  tests: property-toggles
ppFail  L36707-36707  arrow async  calls: reportFailure  tests: property-duplicate-sweep, property-toggles
ppAudit  L36708-36708  arrow async  calls: logTelemetry  tests: property-duplicate-sweep, property-toggles
ppResolveGateProperty  L36713-36723  function async  tabs: Properties, Work_Orders  calls: ppStr, fetchTabs, findWO  tests: property-toggles, wo-combine, wo-duplicate, wo-split
propertyDetail  L36726-36757  function async  tabs: Owners, Properties, Tenants, Units  calls: ppStr, json, fetchTabs, propToggleStates, resolveTenantWOAccess, ppOwnerName, smsToggleOn  tests: property-toggles
ppWriteCells  L36761-36774  function async  calls: sheetsRequest, col, invalidateTabCache, ppStr  tests: property-duplicate-sweep, property-toggles
propertyToggleSet  L36778-36799  function async  tabs: Properties  calls: ppStr, propToggleDef, json, fetchTab, propToggleRaw, ensureColumns, updateRowVerified, ppFail, ppAudit, propToggleOn  tests: property-toggles
propertyInfoSave  L36802-36822  function async  tabs: Owners, Properties  calls: ppStr, json, fetchTab, updateRowVerified, ppFail, ppAudit  tests: property-toggles
propertyUnitSave  L36825-36841  function async  tabs: Units  calls: ppStr, json, ensureColumns, fetchTab, updateRowVerified, ppFail, ppAudit  tests: property-toggles
ownerToggleApplyHandler  L36845-36882  function async  tabs: Owners, Properties  calls: ppStr, json, invalidateTabCache, fetchTabs, ownerToggleApplyPlan, fuSha256, ppOwnerName, smsToggleOn, ensureColumns, sheetsRequest, idColIndex, ppWriteCells (+2)  tests: property-toggles
propertyMarkDuplicate  L36886-36915  function async  tabs: Properties, Tenants, Units, Work_Orders  calls: ppStr, json, invalidateTabCache, fetchTabs, updateRowVerified, ppFail, ppAudit, ensureColumns, etTodayISO  tests: property-toggles
ppSheetRange  L36918-36918  arrow  tests: property-toggles
propertyMergeLoad  L36921-36933  function async  calls: sheetsRequest, ppSheetRange, propertyRefTargets  tests: property-duplicate-sweep, property-toggles
ppRawObj  L36934-36934  arrow  calls: idColIndex  tests: property-duplicate-sweep, property-toggles
propertyMergePlan  L36937-36987  function  calls: ppRawObj, ppStr, propertyMergeFieldPlan, propertyRefTargets, idColIndex, propertyRefCellHits, propertyRefCellRepoint, ppIdx, propertyMergeTwinWarnings  tests: property-duplicate-sweep, property-toggles
propertyMergeTwinWarnings  L36990-37010  function  tabs: Asset_Registry, PM_Enrollments  calls: ppIdx  tests: property-duplicate-sweep, property-toggles
ppMergeView  L37011-37011  arrow  tests: property-duplicate-sweep, property-toggles
propertyMergeHandler  L37015-37063  function async  tabs: Properties  calls: ppStr, json, propertyMergeLoad, ppFail, propertyMergePlan, fuSha256, ppMergeView, propertyMergeWrites, ensureColumns, ppRawObj, updateRowVerified, ppWriteCells (+3)  tests: property-duplicate-sweep, property-toggles
smsGatePreviewHandler  L37067-37085  function async  calls: ppStr, json, fetchConfig, fetchTabs, smsGatePreview, ppOwnerName, propertyOwnerEmailOn  tests: property-toggles
isPathAllowedForRole  L37105-37105  function  tests: fix-check, intake-guided, property-toggles, receipt-refund (+4)
googleTokenPost  L37124-37146  function async  tests: google-token-retry
getAccessToken  L37148-37161  function async  calls: sa2ReadToken, b64url, importPrivateKey, signRS256, googleTokenPost  tests: admin-share-attachments-smoke, contact-dedup-finder, cron-read-throttle, drive-file-check (+29)
sa2Parse  L37175-37199  function  tests: second-sheets-identity
sa2PickSecond  L37201-37204  function  tests: second-sheets-identity
sa2Report  L37205-37212  function async  calls: reportFailure
getAccessToken2  L37213-37226  function async  calls: sa2Parse, b64url, importPrivateKey, signRS256, googleTokenPost  tests: google-token-retry
sa2ReadToken  L37229-37242  function async  calls: sa2Parse, sa2Report, sa2PickSecond, getAccessToken2
sa2ReadRefused  L37244-37248  function async  calls: sa2Report
sheetsIdentitiesReport  L37250-37275  function async  calls: probe, getAccessToken, sa2Parse, getAccessToken2, json  tests: second-sheets-identity
importPrivateKey  L37277-37282  function async  calls: saKeyPem  tests: google-token-retry, read-layer, sa-key-whole-file, second-sheets-identity (+1)
saKeyPem  L37287-37295  function  tests: sa-key-whole-file
signRS256  L37297-37300  function async  tests: google-token-retry, read-layer, second-sheets-identity, str-cal-impersonate
__dropInflightFor  L37336-37339  function  tests: sheets-read-coalescing
__meterFault  L37370-37373  function
__meterBucket  L37374-37384  function
__meterEntry  L37386-37390  function
__meterSrc  L37391-37391  function
__meterReqEnv  L37394-37401  function  calls: __meterFault  tests: read-meter
__meterIdentify  L37403-37409  function  calls: __meterBucket, __meterEntry, __meterFault  tests: read-meter
__meterCronEnv  L37411-37419  function  calls: __meterBucket, __meterEntry, __meterFault  tests: cron-read-throttle, read-meter, scheduler
__meterTab  L37420-37431  function  calls: __tabCacheKey  tests: read-meter
__meterGoogle  L37433-37444  function  calls: __meterBucket, __meterSrc, __meterEntry, __meterTab, __meterMaybeAlarm, __meterFault  tests: read-meter
__meterSaved  L37445-37447  function  calls: __meterBucket, __meterFault  tests: fetchtabs-cross-request, read-meter
__meterWindow  L37448-37453  function
__meterTop  L37454-37459  function  calls: __meterEntry
__meterMaybeAlarm  L37460-37479  function  calls: __meterWindow, __meterTop
__meterFlushAlarm  L37482-37503  function async  calls: __meterRemote, __meterMergeRows, __meterWindow, __meterTop, reportFailure  tests: read-meter
__meterMergeRows  L37506-37515  function  calls: __meterEntry  tests: read-meter-rollup
__meterCompact  L37517-37527  function  tests: read-meter-rollup
__meterPayload  L37528-37532  function  calls: __meterWindow, __meterCompact
__meterRowsFromPayload  L37533-37544  function  tests: read-meter-rollup
__meterPersist  L37547-37564  function async  calls: __meterStub, __meterPayload, __meterReportStoreFault  tests: read-meter-rollup
__meterReportStoreFault  L37565-37574  function async  calls: reportFailure
__digestSrcLabel  L37576-37582  function  tests: quota-digest
__meterDaily  L37583-37609  function async  calls: etDate, __meterStub, __digestSrcLabel  tests: digest-soft-failure, quota-digest, repeat-units
__meterStub  L37611-37614  function  calls: __meterFault
__meterRemote  L37616-37647  function async  calls: __meterStub, __meterRowsFromPayload, __meterFault
__meterStoreInfo  L37648-37653  function
__meterSnapshotAll  L37655-37658  function async  calls: __meterSnapshot, __meterRemote  tests: read-meter-rollup
__meterSnapshot  L37660-37680  function  calls: __meterMergeRows, __meterWindow, __meterEntry, __meterStoreInfo, __meterTop  tests: read-meter
__staleTab  L37686-37690  function  tests: fetchtabs-cross-request
__cronLast429At  L37706-37706  function  tests: mq-save-and-cron-storm, scheduler
__cronEnv  L37707-37712  function  tests: cron-read-throttle, mq-save-and-cron-storm, read-meter, scheduler
__cronPace  L37713-37719  function async  tests: sheets-read-coalescing
__cacheFresh  L37720-37724  function  tests: fetchtabs-cross-request
__isCrossRequestPromiseError  L37727-37729  function  tests: fetchtabs-cross-request
__tabCacheKey  L37730-37736  function  tests: read-meter-rollup, read-meter
invalidateTabCache  L37737-37737  function  calls: __dropInflightFor  tests: append-id-race, appointment-shift, asset-recall, asset-registry (+24)
__invalidateFromWrite  L37738-37753  function  calls: __dropInflightFor  tests: sheets-read-coalescing
sheetsRequest  L37764-37849  function async  calls: __tabCacheKey, __cacheFresh, __meterSaved, __isCrossRequestPromiseError, __staleTab, __cronPace, getAccessToken, __meterGoogle, sa2ReadRefused, __invalidateFromWrite  tests: activity-log, ai-bench, append-id-race, asset-outlook (+67)
getSheet  L37851-37854  function async  calls: sheetsRequest, json
fetchTab  L37856-37859  function async  calls: sheetsRequest  tests: admin-share-attachments-smoke, appointment-shift, approval-stage, asset-recall (+98)
fetchTabs  L37873-37927  function async  calls: __cacheFresh, __meterSaved, sheetsRequest, __isCrossRequestPromiseError, __staleTab  tests: ai-house-facts, asset-outlook, attachments-scope, build-index (+46)
hubBootstrap  L37936-37940  function async  tabs: Invoices, Keys, Owners, Properties, Tenants, Units, Vendors, Work_Orders  calls: fetchTabs, json, demoHide  tests: vendor-additional-work
twilioMessageStatus  L37949-37971  function async  calls: json
twilioAccountStatus  L37979-38037  function async  calls: json, get
geminiContext  L38046-38056  function async  calls: fetchConfig
health  L38058-38125  function async  calls: fetchTab, fetchConfig, getPricingConfig, schedHealthSummary, aiCreditHealthSummary, json  tests: build-hindsight-units, digest-soft-failure, door-watchdog, failure-ledger (+9)
getConfig  L38127-38134  function async  tabs: Config  calls: sheetsRequest, json, redactConfigForToken  tests: client-quota-resilience, config-redaction, tenant-insurance
uiTestWindowOpen  L38144-38153  function async  calls: fetchConfig  tests: staging-ui-test-window
uiTestWindowHandler  L38154-38165  function async  calls: isStaging, json, setConfigKey  tests: staging-ui-test-window
configFromValues  L38167-38169  function  tests: failure-ledger, failures-open-cache, fewer-sheets-reads, overnight-heartbeat (+2)
fetchConfig  L38173-38182  function async  tabs: Config  calls: sheetsRequest, softFail  tests: activity-log, ai-house-facts, appointment-shift, asset-outlook (+54)
setConfigKey  L38184-38205  function async  calls: json, isConfigRedactionPlaceholder, sheetsRequest  tests: admin-items-summarize-test, asset-outlook, asset-recall, config-redaction (+18)
setAlertFlags  L38214-38242  function async  calls: json, sheetsRequest
nextSafeId  L38244-38248  function  tests: invoice-review-bulk, mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms (+9)
appendedRowNumber  L38258-38261  function  tests: append-id-race, failure-ledger, mq-save-and-cron-storm, property-toggles (+17)
mintNextNumericId  L38262-38266  function  tests: append-id-race, push-approve-first, scope-return-to-wo, str-cal-impersonate (+10)
guardAppendedIds  L38268-38289  function async  calls: appendedRowNumber, invalidateTabCache, sheetsRequest, col, logTelemetry  tests: append-id-race, intake-guided, mq-save-and-cron-storm, property-toggles (+17)
findWO  L38303-38306  function  tests: approval-stage, attachments-scope, drive-property-folder, estimate-skip-vendor-sms (+25)
idColIndex  L38308-38311  function  tests: demo-slots, dupe-guard, intake-guided, invoice-review-bulk (+19)
isMissingTabError  L38313-38315  function  tests: appointment-shift, asset-outlook, asset-recall, asset-registry (+30)
missingTabResponse  L38316-38318  function  calls: json  tests: push-approve-first, scope-return-to-wo, vendor-backcharge, wo-push-to-scope
woSimilarOpen  L38324-38350  function  calls: queueTokens, queueDice  tests: wo-similar
woSimilarCheck  L38355-38369  function async  tabs: Tenants, Work_Orders  calls: json, fetchConfig, fetchTabs, tenantCanSeeWO, woSimilarOpen, logTelemetry  tests: wo-similar
findRecentDuplicate  L38384-38416  function async  calls: fetchTab, softFail  tests: dupe-guard, estimate-translation, money-proposals-qb-link-failure-reports, receipt-customer-card-nonbilling (+7)
findSimilarProperties  L38427-38435  function async  tabs: Properties  calls: qbNormAddress, fetchTab
qbNormUnitLabel  L38442-38444  function
findSimilarUnits  L38445-38452  function async  tabs: Units  calls: qbNormUnitLabel, fetchTab
propertyAddWithDupeCheck  L38454-38465  function async  tabs: Properties  calls: findSimilarProperties, json, addRow
