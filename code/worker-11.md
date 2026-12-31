# worker-11 - worker.js lines 39021-42713
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

selfTestAiEval  L39021-39042  function async  calls: json, aiCreditIsPausedError  tests: selftest-ai-eval
woSharedBill  L39048-39084  function async  tabs: Vendors  calls: woShareAuth, json, fetchTab, softFail, translateText, addVendorBill  tests: shared-bill-scope
woSharedReceipt  L39087-39098  function async  tabs: Vendors  calls: woShareAuth, json, fetchTab, translateText, addReceipt
mergeVendorChecklist  L39101-39103  function  calls: mergeChecklist, parseChecklistItems  tests: checklist-merge, invoice-work-done
woSharedChecklist  L39106-39115  function async  tabs: Vendors, Work_Orders  calls: woShareAuth, json, fetchTab, findWO, saveChecklist  tests: invoice-work-done
woSharedNote  L39118-39128  function async  tabs: Vendors  calls: woShareAuth, json, fetchTab, addWONote
_b64urlBytes  L39131-39131  function  tests: fix-check, insp-billing, vendor-invoice-extract, wo-share
_b64urlToBytes  L39132-39132  function  tests: fix-check, vendor-invoice-extract, wo-share
_hmac  L39133-39133  function async  calls: _b64urlBytes  tests: appointment-shift, delivery-email-intake, fix-check, vendor-invoice-extract (+1)
makeSessionToken  L39134-39134  function async  calls: _b64urlBytes, _hmac  tests: fix-check, portal-admin-view, send-failure-reports, session-auth (+4)
verifySessionToken  L39135-39136  function async  calls: _hmac, _b64urlToBytes  tests: fix-check, queue-v2, queue-v3, session-auth (+2)
fuWoLabel  L39139-39139  function  tests: fix-check
fuCap  L39173-39173  arrow
fuS  L39174-39174  arrow
fuClip  L39175-39175  arrow  calls: fuS
fuT  L39176-39176  arrow
fuAddDays  L39177-39177  function
fuDateLabel  L39181-39185  function  calls: fuS  tests: fix-check
fuSegmentScores  L39202-39210  function
fuBestType  L39211-39211  function
fuSplitSegments  L39213-39215  function  calls: fuS
fuFindObject  L39224-39228  function  calls: fuS
fuFindIn  L39232-39232  function  calls: fuS
fuFallbackLabel  L39235-39241  function  calls: fuS
fuLabelFor  L39242-39270  function  calls: fuFindObject, fuFindIn, fuS, fuFallbackLabel  tests: fix-check
classifyIssue  L39274-39300  function  calls: fuS, fuSplitSegments, fuSegmentScores, fuBestType, fuLabelFor  tests: fix-check
fuOpt  L39316-39316  function  calls: fuT
fuSafety  L39317-39317  function  calls: fuT
fuQuestionSpec  L39319-39390  function  calls: fuT, fuS, fuDateLabel, fuSafety, fuCap, fuOpt  tests: fix-check
fuValidateAnswer  L39392-39412  function  calls: fuS, fuClip  tests: fix-check
fuSuggestNext  L39417-39439  function  calls: fuS, fuParseJson, fuWoLabel  tests: fix-check
fuParseJson  L39440-39440  function  calls: fuS
fuResolveTenants  L39445-39467  function  calls: fuS, isTenantCurrent, tenantsForDispatch  tests: fix-check
fuGateVerdict  L39478-39490  function  calls: smsGateDecision, smsToggleOn, tenantMovedOut, smsPropertyGateFlags, normalizePhone, isQuietHoursNow  tests: fix-check, property-toggles
fuFirstName  L39493-39493  arrow  calls: fuS
fuMessage  L39494-39502  function  tests: fix-check
fuOutgoing  L39504-39504  arrow  calls: withTenantStopNote
fuSha256  L39507-39507  function async  tests: fix-check, property-duplicate-sweep, property-toggles
fuConstEq  L39508-39508  function
fuTokenCheck  L39510-39519  function async  calls: _hmac, fuConstEq, _b64urlToBytes  tests: fix-check
fuMintToken  L39520-39523  function async  calls: makeSessionToken  tests: fix-check
fuAddHash  L39525-39525  function  calls: fuS  tests: fix-check
fuHashMatches  L39526-39526  function  calls: fuS, fuConstEq  tests: fix-check
fuLinkFor  L39527-39530  function  calls: fuS, isStaging
fuEnsureTab  L39533-39536  function async  tabs: WO_Followups  calls: ensureTab, ensureColumns
fuReadAll  L39537-39540  function async  tabs: WO_Followups  calls: fetchTab, isMissingTabError
fuTelemetry  L39541-39544  function async  calls: logTelemetry  tests: fix-check
fuWrite  L39546-39555  function async  tabs: WO_Followups  calls: updateRow, fetchTab, fuS
fuCreate  L39556-39561  function async  tabs: WO_Followups  calls: addRow
fuAdminAlert  L39562-39574  function async  calls: getAdminSmsRecipient, smsGatedSend, fuS, fuTelemetry
fuAddress  L39575-39575  arrow  calls: fuS, formatUnitLabel
followupPreview  L39579-39620  function async  tabs: Owners, Properties, Tenants, Units, Vendors, Work_Orders  calls: fuS, json, fetchTabs, findWO, fuResolveTenants, classifyIssue, fuClip, fuLabelFor, fetchConfig, fuGateVerdict, fuQuestionSpec, fuAddress (+4)  tests: fix-check
followupSend  L39625-39682  function async  tabs: Owners, Properties, Tenants, Units, Work_Orders  calls: fuS, json, fuClip, fetchTabs, findWO, fuResolveTenants, fetchConfig, fuGateVerdict, fuEnsureTab, fuReadAll, fuWoLabel, fuCreate (+13)  tests: fix-check
fuSendOutcome  L39684-39691  function  tests: fix-check
followupLink  L39695-39705  function async  calls: fuS, json, fuReadAll, fuAddDays, fuMintToken, fuWrite, fuAddHash, fuSha256, fuLinkFor  tests: fix-check
followupClose  L39707-39715  function async  calls: fuS, json, fuReadAll, fuWrite, fuClip, logWOAudit  tests: fix-check
followupList  L39719-39730  function async  tabs: Work_Orders  calls: fuS, fuReadAll, fetchTab, findWO, fuSuggestNext, fuParseJson, json  tests: fix-check
fuAuth  L39734-39743  function async  calls: fuTokenCheck, fuS, fuReadAll, fuHashMatches, fuSha256
fuRowSpec  L39744-39744  arrow  calls: fuQuestionSpec
fixPage  L39746-39764  function async  tabs: Properties, Tenants, Units  calls: fuAuth, fetchConfig, fuS, fuTelemetry, json, fetchTab, fuFirstName, fuAddress, fuRowSpec, fuParseJson  tests: fix-check
fixAnswer  L39766-39802  function async  tabs: Work_Orders  calls: fuAuth, json, fuRowSpec, fuValidateAnswer, fuParseJson, fuWrite, fuTelemetry, fuAdminAlert, fuWoLabel, fuSuggestNext, fuS, fetchTab (+2)  tests: fix-check
fixUploadSession  L39805-39815  function async  tabs: Properties, Work_Orders  calls: fuAuth, json, fuS, fetchTab, findWO, createUploadSession, fuClip  tests: fix-check
fixLogAttachment  L39816-39828  function async  calls: fuAuth, json, fuClip, fuS, logAttachment, fuWrite  tests: fix-check
fuSweepDue  L39832-39835  function  calls: fuS  tests: fix-check
fuInReminderWindow  L39836-39836  function  calls: etHour  tests: fix-check
followupSweep  L39837-39885  function async  tabs: Owners, Properties, Tenants, Units  calls: fuReadAll, fuSweepDue, fuInReminderWindow, fetchTab, fetchConfig, fuWrite, fuS, fuGateVerdict, fuMintToken, fuLinkFor, fuAddHash, fuSha256 (+9)  tests: fix-check
schedRunFollowupSweep  L39886-39889  function async  calls: followupSweep  tests: fix-check
fuDigestLines  L39891-39909  function async  tabs: Work_Orders  calls: fuReadAll, fetchTab, fuSuggestNext, findWO, fuS, fuWoLabel, fuTelemetry  tests: digest-soft-failure, fix-check, repeat-units
ppStr  L39929-39929  arrow  tests: merged-property-leftovers, property-duplicate-sweep, property-toggles
ppIdx  L39931-39931  arrow  tests: property-duplicate-sweep, property-toggles
ppOwnerName  L39932-39932  arrow  calls: ppStr  tests: property-toggles
ppFail  L39933-39933  arrow async  calls: reportFailure  tests: merged-property-leftovers, property-duplicate-sweep, property-toggles
ppAudit  L39934-39934  arrow async  calls: logTelemetry  tests: property-duplicate-sweep, property-toggles
ppResolveGateProperty  L39939-39949  function async  tabs: Properties, Work_Orders  calls: ppStr, fetchTabs, findWO  tests: property-toggles, wo-combine, wo-duplicate, wo-split
propertyDetail  L39952-39983  function async  tabs: Owners, Properties, Tenants, Units  calls: ppStr, json, fetchTabs, propToggleStates, resolveTenantWOAccess, ppOwnerName, smsToggleOn  tests: property-toggles
ppWriteCells  L39987-40000  function async  calls: sheetsRequest, col, invalidateTabCache, ppStr  tests: merged-property-leftovers, property-duplicate-sweep, property-toggles
propertyToggleSet  L40004-40025  function async  tabs: Properties  calls: ppStr, propToggleDef, json, fetchTab, propToggleRaw, ensureColumns, updateRowVerified, ppFail, ppAudit, propToggleOn  tests: property-toggles
propertyInfoSave  L40028-40048  function async  tabs: Owners, Properties  calls: ppStr, json, fetchTab, updateRowVerified, ppFail, ppAudit  tests: property-toggles
propertyUnitSave  L40051-40067  function async  tabs: Units  calls: ppStr, json, ensureColumns, fetchTab, updateRowVerified, ppFail, ppAudit  tests: property-toggles
ownerToggleApplyHandler  L40071-40108  function async  tabs: Owners, Properties  calls: ppStr, json, invalidateTabCache, fetchTabs, ownerToggleApplyPlan, fuSha256, ppOwnerName, smsToggleOn, ensureColumns, sheetsRequest, idColIndex, ppWriteCells (+2)  tests: property-toggles
propertyMarkDuplicate  L40112-40141  function async  tabs: Properties, Tenants, Units, Work_Orders  calls: ppStr, json, invalidateTabCache, fetchTabs, updateRowVerified, ppFail, ppAudit, ensureColumns, etTodayISO  tests: property-toggles
ppSheetRange  L40144-40144  arrow  tests: property-toggles
propertyMergeLoad  L40147-40159  function async  calls: sheetsRequest, ppSheetRange, propertyRefTargets  tests: merged-property-leftovers, property-duplicate-sweep, property-toggles
ppRawObj  L40160-40160  arrow  calls: idColIndex  tests: property-duplicate-sweep, property-toggles
propertyMergePlan  L40163-40213  function  calls: ppRawObj, ppStr, propertyMergeFieldPlan, propertyRefTargets, idColIndex, propertyRefCellHits, propertyRefCellRepoint, ppIdx, propertyMergeTwinWarnings  tests: property-duplicate-sweep, property-toggles
propertyMergeTwinWarnings  L40216-40236  function  tabs: Asset_Registry, PM_Enrollments  calls: ppIdx, key  tests: property-duplicate-sweep, property-toggles
ppMergeView  L40237-40237  arrow  tests: property-duplicate-sweep, property-toggles
propertyMergeHandler  L40241-40289  function async  tabs: Properties  calls: ppStr, json, propertyMergeLoad, ppFail, propertyMergePlan, fuSha256, ppMergeView, propertyMergeWrites, ensureColumns, ppRawObj, updateRowVerified, ppWriteCells (+3)  tests: property-duplicate-sweep, property-toggles
smsGatePreviewHandler  L40293-40311  function async  calls: ppStr, json, fetchConfig, fetchTabs, smsGatePreview, ppOwnerName, propertyOwnerEmailOn  tests: property-toggles
isPathAllowedForRole  L40331-40331  function  tests: fix-check, intake-guided, property-toggles, receipt-refund (+4)
googleTokenPost  L40350-40372  function async  tests: google-token-retry
getAccessToken  L40374-40387  function async  calls: sa2ReadToken, b64url, importPrivateKey, signRS256, googleTokenPost  tests: admin-share-attachments-smoke, contact-dedup-finder, cron-read-throttle, drive-file-check (+31)
sa2Parse  L40402-40426  function  tests: page-fresh-and-badge, second-sheets-identity
sa2PickSecond  L40428-40431  function  tests: page-fresh-and-badge, second-sheets-identity
sa2Report  L40432-40439  function async  calls: reportFailure  tests: page-fresh-and-badge
getAccessToken2  L40440-40453  function async  calls: sa2Parse, b64url, importPrivateKey, signRS256, googleTokenPost  tests: google-token-retry, page-fresh-and-badge
sa2ReadToken  L40456-40470  function async  calls: sa2Parse, sa2Report, sa2PickSecond, getAccessToken2  tests: page-fresh-and-badge
sa2ReadRefused  L40472-40476  function async  calls: sa2Report
sheetsIdentitiesReport  L40478-40503  function async  calls: probe, getAccessToken, sa2Parse, getAccessToken2, json  tests: second-sheets-identity
importPrivateKey  L40505-40510  function async  calls: saKeyPem  tests: google-token-retry, read-layer, sa-key-whole-file, second-sheets-identity (+1)
saKeyPem  L40515-40523  function  tests: sa-key-whole-file
signRS256  L40525-40528  function async  tests: google-token-retry, read-layer, second-sheets-identity, str-cal-impersonate
__dropInflightFor  L40564-40567  function  tests: sheets-read-coalescing
__meterFault  L40599-40602  function
__meterBucket  L40603-40613  function
__meterEntry  L40615-40619  function
__meterSrc  L40620-40620  function
__meterReqEnv  L40623-40630  function  calls: __meterFault  tests: read-meter
__meterIdentify  L40632-40638  function  calls: __meterBucket, __meterEntry, __meterFault  tests: read-meter
__meterCronEnv  L40640-40648  function  calls: __meterBucket, __meterEntry, __meterFault  tests: cron-read-throttle, read-meter, scheduler-store, scheduler
__meterTab  L40649-40660  function  calls: __tabCacheKey  tests: read-meter
__meterGoogle  L40662-40673  function  calls: __meterBucket, __meterSrc, __meterEntry, __meterTab, __meterMaybeAlarm, __meterFault  tests: read-meter
__meterSaved  L40674-40676  function  calls: __meterBucket, __meterFault  tests: fetchtabs-cross-request, read-meter
__meterWindow  L40677-40682  function
__meterTop  L40683-40688  function  calls: __meterEntry
__meterMaybeAlarm  L40689-40708  function  calls: __meterWindow, __meterTop
__meterFlushAlarm  L40711-40732  function async  calls: __meterRemote, __meterMergeRows, __meterWindow, __meterTop, reportFailure  tests: read-meter
__meterMergeRows  L40735-40744  function  calls: __meterEntry  tests: read-meter-rollup
__meterCompact  L40746-40756  function  tests: read-meter-rollup
__meterPayload  L40757-40761  function  calls: __meterWindow, __meterCompact
__meterRowsFromPayload  L40762-40773  function  tests: read-meter-rollup
__meterPersist  L40776-40793  function async  calls: __meterStub, __meterPayload, __meterReportStoreFault  tests: read-meter-rollup
__meterReportStoreFault  L40794-40803  function async  calls: reportFailure
__digestSrcLabel  L40805-40811  function  tests: quota-digest
__meterDaily  L40812-40838  function async  calls: etDate, __meterStub, __digestSrcLabel, fold  tests: digest-soft-failure, quota-digest, repeat-units
__meterStub  L40840-40843  function  calls: __meterFault
__meterRemote  L40845-40876  function async  calls: __meterStub, __meterRowsFromPayload, __meterFault
__meterStoreInfo  L40877-40882  function
__meterSnapshotAll  L40884-40887  function async  calls: __meterSnapshot, __meterRemote  tests: read-meter-rollup
__meterSnapshot  L40889-40909  function  calls: __meterMergeRows, __meterWindow, __meterEntry, __meterStoreInfo, __meterTop  tests: read-meter
__staleTab  L40915-40919  function  tests: fetchtabs-cross-request
__cronLast429At  L40935-40935  function  tests: mq-save-and-cron-storm, scheduler-store, scheduler
__cronEnv  L40936-40941  function  tests: cron-read-throttle, deploy-gate, mq-save-and-cron-storm, read-meter (+3)
__cronPace  L40942-40948  function async  tests: sheets-read-coalescing
__cacheFresh  L40949-40953  function  tests: fetchtabs-cross-request
__isCrossRequestPromiseError  L40956-40958  function  tests: fetchtabs-cross-request
__tabCacheKey  L40959-40965  function  tests: read-meter-rollup, read-meter
invalidateTabCache  L40966-40966  function  calls: __dropInflightFor  tests: append-id-race, appointment-shift, asset-recall, asset-registry (+32)
__invalidateFromWrite  L40967-40982  function  calls: __dropInflightFor  tests: sheets-read-coalescing
sheetsRequest  L40993-41078  function async  calls: __tabCacheKey, __cacheFresh, __meterSaved, __isCrossRequestPromiseError, __staleTab, __cronPace, getAccessToken, __meterGoogle, sa2ReadRefused, __invalidateFromWrite  tests: activity-log, ai-bench, append-id-race, asset-outlook (+79)
getSheet  L41080-41083  function async  calls: sheetsRequest, json
fetchTab  L41085-41088  function async  calls: sheetsRequest  tests: admin-share-attachments-smoke, appointment-shift, approval-stage, asset-recall (+110)
fetchTabs  L41102-41168  function async  calls: __cacheFresh, __meterSaved, sheetsRequest, __isCrossRequestPromiseError, __staleTab  tests: ai-house-facts, asset-outlook, attachments-scope, build-index (+52)
hubBootstrap  L41177-41187  function async  tabs: Invoice_Review, Invoices, Keys, Owners, Payment_Milestones, Properties, Scope_Signatures, Scopes, Tenants, Units, Vendors, Work_Orders  calls: fetchTabs, proposalBillingSummaryRows, softFail, json, demoHide  tests: vendor-additional-work
twilioMessageStatus  L41196-41218  function async  calls: json
twilioAccountStatus  L41226-41284  function async  calls: json, get
geminiContext  L41293-41303  function async  calls: fetchConfig  tests: config-cache
health  L41305-41372  function async  calls: fetchTab, fetchConfig, getPricingConfig, schedHealthSummary, aiCreditHealthSummary, json  tests: build-hindsight-units, config-cache, council-drain, digest-soft-failure (+12)
getConfig  L41374-41381  function async  tabs: Config  calls: sheetsRequest, json, redactConfigForToken  tests: client-quota-resilience, config-redaction, tenant-insurance
uiTestWindowOpen  L41391-41400  function async  calls: fetchConfig  tests: staging-ui-test-window
uiTestWindowHandler  L41401-41412  function async  calls: isStaging, json, setConfigKey  tests: staging-ui-test-window
configFromValues  L41414-41416  function  tests: failure-ledger, failures-open-cache, fewer-sheets-reads, overnight-heartbeat (+2)
__cfgDrop  L41437-41437  function  tabs: Config  calls: invalidateTabCache
configEpochCall  L41439-41455  function async
configEpochFault  L41456-41461  function async  calls: softFail
configChanged  L41463-41468  function async  calls: __cfgDrop, configEpochCall, configEpochFault
configFlush  L41470-41474  function async  calls: configChanged, json
configCachedRows  L41476-41499  function async  tabs: Config  calls: configEpochCall, __cfgDrop, configEpochFault, __meterSaved, invalidateTabCache, sheetsRequest, __isCrossRequestPromiseError
fetchConfig  L41500-41510  function async  tabs: Config  calls: configFromValues, configCachedRows, sheetsRequest, softFail  tests: activity-log, ai-house-facts, appointment-shift, asset-outlook (+61)
setConfigKey  L41512-41534  function async  calls: json, isConfigRedactionPlaceholder, sheetsRequest, configChanged  tests: admin-items-summarize-test, asset-outlook, asset-recall, config-cache (+21)
setAlertFlags  L41543-41572  function async  calls: json, sheetsRequest, configChanged
nextSafeId  L41574-41578  function  tests: invoice-review-bulk, mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms (+10)
appendedRowNumber  L41588-41591  function  tests: append-id-race, failure-ledger, mq-save-and-cron-storm, property-toggles (+18)
mintNextNumericId  L41592-41596  function  tests: append-id-race, push-approve-first, scope-return-to-wo, str-cal-impersonate (+10)
guardAppendedIds  L41598-41619  function async  calls: appendedRowNumber, invalidateTabCache, sheetsRequest, count, col, logTelemetry  tests: append-id-race, intake-guided, mq-save-and-cron-storm, property-toggles (+18)
findWO  L41633-41636  function  tests: approval-stage, attachments-scope, checklist-merge, drive-property-folder (+32)
idColIndex  L41638-41641  function  tests: demo-slots, dupe-guard, intake-guided, invoice-review-bulk (+23)
isMissingTabError  L41643-41645  function  tests: appointment-shift, asset-outlook, asset-recall, asset-registry (+35)
missingTabResponse  L41646-41648  function  calls: json  tests: push-approve-first, scope-return-to-wo, vendor-backcharge, wo-push-to-scope
woSimilarOpen  L41654-41680  function  calls: queueTokens, queueDice  tests: wo-similar
woSimilarCheck  L41685-41699  function async  tabs: Tenants, Work_Orders  calls: json, fetchConfig, fetchTabs, tenantCanSeeWO, woSimilarOpen, logTelemetry  tests: wo-similar
findRecentDuplicate  L41714-41748  function async  calls: fetchTab, softFail  tests: dupe-guard, estimate-translation, money-proposals-qb-link-failure-reports, receipt-customer-card-nonbilling (+8)
findSimilarProperties  L41759-41767  function async  tabs: Properties  calls: qbNormAddress, fetchTab  tests: contact-role-collision
qbNormUnitLabel  L41774-41776  function
findSimilarUnits  L41777-41784  function async  tabs: Units  calls: qbNormUnitLabel, fetchTab
propertyAddWithDupeCheck  L41786-41797  function async  tabs: Properties  calls: findSimilarProperties, json, addRow
unitAddWithDupeCheck  L41799-41810  function async  tabs: Units  calls: findSimilarUnits, json, addRow
addRow  L41812-41839  function async  calls: sheetsRequest, isMissingTabError, missingTabResponse, json, idColIndex, normalizePhone, generatePIN, guardAppendedIds  tests: admin-items-summarize-test, appointment-shift, ar-paylink-failures, asset-outlook (+62)
isTestWO  L41870-41874  function async  tabs: Properties, Work_Orders  calls: findWO, fetchTab, isTestRecord  tests: appointment-shift, fi-field-inspection, fix-check, invoice-draft-summary (+4)
uiTestSessionHandler  L41882-41908  function async  calls: isStaging, json, fetchTab, makeSessionToken  tests: test-login-coverage
isTestRecord  L41910-41917  function async  calls: fetchTab  tests: appointment-shift, fi-field-inspection, fi-round3, fix-check (+14)
intakeNoticeTestGuard  L41921-41929  function async  tabs: Properties  calls: parseBuildiumNotice, fetchTab, intakeMatchProperty  tests: buildium-notice-intake
hubTestWriteAllowed  L41934-42677  function async  route-branches: 229 (slice --route)  tabs: Attachments, Estimates, FI_Brands, FI_Issue_Types, Insp_Bookings, Insp_Customers, Insp_Open_Blocks, Intake_Queue, Invoice_Review, Ops_Build_Queue, Owner_Invites, Owners, PM_Enrollments, PM_Plans, Payment_Milestones, Properties, Receipt_Recon_Queue, Receipts, STR_Cleaners, STR_Turnovers, Scope_Signatures, Scopes, Tenants, Units, Vendor_Bills, Vendors, WO_Snippets, WO_Templates, Work_Orders  calls: isTestWO, fetchTab, findQueueMatch, isTestRecord, intakeNoticeTestGuard, intakeAnalyze, deliveryParseEmail, fetchTabs, deliveryMatchPlace, recurTargets, pmParseIds, fuReadAll (+1)  tests: deposit-paid-who-to-pay, estimate-translation, fi-field-inspection, json-cells-gate-failure-reports (+14)
ensureMarker  L42702-42713  function async  calls: fetchTab, updateRow
