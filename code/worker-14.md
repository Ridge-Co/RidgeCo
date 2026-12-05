# worker-14 - worker.js lines 51507-54355
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

inspApprovalDecide  L51507-51513  function async  calls: inspVerifyApproveToken, json, inspBookingDecide, inspHandleErr
inspAdminBooking  L51514-51518  function  calls: inspFmtEt, inspFmtEtTime  tests: insp-billing
inspConflictsFrom  L51524-51535  function  calls: inspFmtEt, inspFmtEtTime, inspEventsToBusy  tests: appointment-shift, insp-booking
inspFindConflicts  L51536-51538  function async  calls: inspConflictsFrom, inspCalListEvents  tests: insp-booking
inspBookingDecide  L51539-51558  function async  tabs: Insp_Bookings  calls: json, fetchTab, inspAdminBooking, inspFindConflicts, fetchConfig, inspAlert, inspStrBookingConflict, shiftOverlaps, shiftOccupied, shiftRange, inspFinishBooking  tests: insp-booking
inspFinishBooking  L51560-51594  function async  tabs: Insp_Bookings, Insp_Customers  calls: fetchConfig, inspCalStaged, inspCalFetch, inspBookingEventBody, inspAlert, updateRow, inspNotifyPartner, fetchTab, inspReconcileKeyPickup, inspEtDate, inspNotifyBrett, inspFmtEt (+2)
shiftQuarterUp  L51617-51617  function  tests: appointment-shift
shiftNum  L51618-51618  function
shiftDayLabel  L51619-51619  function
shiftRange  L51620-51620  function  calls: inspFmtEtTime
shiftParseWindow  L51623-51628  function  calls: inspParseHHMM  tests: appointment-shift
shiftHhmm  L51629-51629  function  calls: inspEtMinutes  tests: appointment-shift
shiftFmtClock  L51630-51630  function
shiftFormatWindow  L51631-51631  function  calls: shiftFmtClock  tests: appointment-shift
shiftHash  L51632-51632  function
shiftRelayPlan  L51639-51663  function  calls: shiftNum, shiftQuarterUp  tests: appointment-shift
shiftLatePlan  L51665-51679  function  tests: appointment-shift
shiftFinalOverlaps  L51681-51685  function  tests: appointment-shift
shiftOccupied  L51689-51706  function  tests: appointment-shift
shiftOverlaps  L51707-51707  function  tests: appointment-shift
shiftTokenState  L51709-51714  function  tests: appointment-shift
shiftReminderStage  L51716-51723  function  tests: appointment-shift
shiftPlanId  L51725-51727  function  calls: shiftHash  tests: appointment-shift
shiftEmailDraft  L51730-51744  function  calls: shiftDayLabel, shiftRange  tests: appointment-shift
shiftEmailValidate  L51746-51756  function  tests: appointment-shift
shiftEmailRender  L51758-51775  function  calls: esc, btn  tests: appointment-shift
shiftTenantText  L51777-51779  function  calls: shiftDayLabel  tests: appointment-shift
shiftAddrKey  L51781-51786  function  tests: appointment-shift
shiftCfgEmail  L51788-51788  function
shiftCfgName  L51789-51789  function
shiftEmailIntro  L51791-51794  function  calls: shiftDayLabel
shiftInput  L51795-51804  function  calls: inspErr  tests: appointment-shift
shiftReadTab  L51805-51811  function async  calls: fetchTab, isMissingTabError, inspErr
shiftCollect  L51813-51846  function async  tabs: Deliveries, Insp_Bookings, Insp_Customers, Properties, Vendors, Work_Orders  calls: inspEnsureTabsOnce, inspErr, shiftReadTab, inspEtDate, shiftNum, shiftParseWindow, woJobLabel, inspEtWallToMs  tests: appointment-shift
shiftPlan  L51848-51885  function  calls: inspEtWallToMs, inspDurationMin, shiftRelayPlan, shiftLatePlan, shiftHhmm, shiftRange, shiftFormatWindow, inspEtMinutes, inspEtDate  tests: appointment-shift
shiftAnnotate  L51887-51907  function async  calls: shiftFinalOverlaps, shiftOccupied, shiftOverlaps, shiftRange, inspCalListEvents, inspConflictsFrom
shiftTenantTargets  L51909-51922  function async  tabs: Insp_Properties, Insp_Units, Tenants  calls: fetchTab, shiftAddrKey, normalizePhone, tenantForQueuedText  tests: appointment-shift
shiftSummary  L51923-51932  function  calls: shiftCfgNameOf
shiftCfgNameOf  L51933-51933  function
shiftPublicItem  L51934-51934  arrow
shiftPreviewRoute  L51936-51962  function async  calls: shiftInput, fetchConfig, shiftCollect, shiftPlan, shiftAnnotate, shiftCfgEmail, shiftCfgName, shiftEmailDraft, shiftEmailIntro, shiftTenantTargets, shiftTenantText, json (+3)  tests: appointment-shift
shiftRouteErr  L51963-51967  function async  calls: json, reportFailure  tests: appointment-shift
shiftTelemetry  L51970-51973  function async  calls: logTelemetry  tests: appointment-shift
shiftEventBody  L51974-51978  function  calls: inspBookingEventBody
shiftPatchEvent  L51979-51988  function async  calls: inspCalStaged, inspCalFetch
shiftApplyRoute  L51989-51991  function async  calls: shiftApply, shiftRouteErr
shiftApply  L51992-52086  function async  tabs: Insp_Bookings, Work_Orders  calls: shiftInput, fetchConfig, invalidateTabCache, shiftCollect, shiftPlan, shiftPlanId, json, shiftCfgEmail, shiftCfgName, shiftEmailDraft, shiftEmailIntro, shiftEmailValidate (+16)  tests: appointment-shift
shiftAppendLog  L52087-52089  function async  tabs: Insp_Bookings  calls: updateRowVerified
inspChangeUrl  L52091-52091  function
shiftBatchToken  L52092-52092  function async  calls: _hmac  tests: appointment-shift
shiftVerifyBatchToken  L52093-52098  function async  calls: shiftBatchToken  tests: appointment-shift
shiftEsc  L52099-52099  function
shiftNotifyBrett  L52100-52110  function async  calls: gmailSendEmail, shiftEsc, sendSMS, reportFailure
shiftNotifyTenants  L52113-52129  function async  tabs: Owners, Properties  calls: shiftTenantTargets, fetchTab, shiftTenantText, shiftRange, smsGatedSend  tests: appointment-shift
shiftCommit  L52131-52225  function async  tabs: Insp_Bookings, Insp_Customers  calls: fetchConfig, invalidateTabCache, fetchTab, inspAlert, out, shiftTokenState, shiftOverlaps, shiftOccupied, shiftRange, inspCalListEvents, inspConflictsFrom, inspStrBookingConflict (+22)  tests: appointment-shift
shiftCommitFail  L52226-52233  function async  tabs: Insp_Bookings  calls: updateRowVerified, inspAlert, shiftTelemetry, out  tests: appointment-shift
shiftChangesForToken  L52235-52243  function async  tabs: Insp_Bookings  calls: invalidateTabCache, fetchTab, shiftVerifyBatchToken
shiftPublicChange  L52244-52251  function  calls: shiftTokenState, shiftRange, shiftDayLabel, inspEtDate
shiftChangeInfo  L52252-52260  function async  calls: shiftChangesForToken, json, shiftPublicChange, inspBookUrl, reportFailure  tests: appointment-shift
shiftChangeApprove  L52261-52278  function async  tabs: Insp_Bookings  calls: shiftChangesForToken, json, shiftPublicChange, shiftCommit, invalidateTabCache, fetchTab, shiftPublicFailText, reportFailure  tests: appointment-shift
shiftPublicFailText  L52279-52285  function
shiftChangeReschedule  L52286-52305  function async  tabs: Insp_Bookings  calls: shiftChangesForToken, json, fetchConfig, inspBookUrl, updateRowVerified, inspAlert, shiftCfgName, shiftPatchEvent, shiftEventBody, shiftRange, shiftNotifyBrett, shiftTelemetry (+1)  tests: appointment-shift
shiftProposalsList  L52308-52319  function async  tabs: Insp_Bookings, Insp_Customers  calls: inspEnsureTabsOnce, fetchTab, shiftDayLabel, inspEtDate, shiftRange, shiftReminderStage, json, shiftRouteErr  tests: appointment-shift
shiftForceApply  L52320-52326  function async  calls: json, shiftCommit, shiftRouteErr  tests: appointment-shift
shiftProposalCancel  L52327-52341  function async  tabs: Insp_Bookings  calls: json, fetchConfig, invalidateTabCache, fetchTab, updateRowVerified, inspAlert, shiftPatchEvent, shiftEventBody, reportFailure, shiftRouteErr  tests: appointment-shift
shiftRemindersRun  L52344-52387  function async  tabs: Insp_Bookings  calls: fetchConfig, inspEnsureTabsOnce, invalidateTabCache, fetchTab, updateRowVerified, shiftNotifyBrett, shiftReminderStage, shiftCfgName, shiftRange, inspFmtEt, inspAlert  tests: appointment-shift
schedRunInspShiftReminders  L52388-52392  function async  calls: schedStep, shiftRemindersRun
shiftTestSeed  L52395-52424  function async  tabs: Insp_Bookings, Insp_Customers  calls: isStaging, json, inspEnsureTabsOnce, fetchTab, addRow, inspRandToken, invalidateTabCache, inspEtWallToMs, inspEtDate, inspFmtEtTime, shiftRouteErr  tests: appointment-shift
inspOpenBlocksList  L52427-52439  function async  tabs: Insp_Open_Blocks  calls: fetchTab, isMissingTabError, json, inspDefaultBookByHours, fetchConfig, inspStrStatus, inspEtDate, inspBlockExpiryMs, inspFmtEt, inspStrDayInfo
inspOpenBlockAdd  L52440-52478  function async  tabs: Insp_Open_Blocks  calls: json, inspParseHHMM, inspEtDate, inspEtWallToMs, ensureInspTabs, fetchConfig, inspDefaultBookByHours, addRow, inspBlockExpiryMs, inspFmtEt, inspStrStatus, inspStrDayInfo (+1)
inspReopenCloseTime  L52493-52516  function  calls: inspBlockWindowEndMs, inspEtWallToMs, inspAddDays, inspEtDate, inspEtMinutes, inspFmtEt  tests: insp-reopen-block
inspReopenMessage  L52518-52527  function  calls: inspEtWallToMs, inspBlockWindowEndMs, inspFmtEtTime, inspFmtEt, esc  tests: insp-reopen-block
inspReopenRecipients  L52530-52536  function  calls: inspEtDate  tests: insp-reopen-block
inspOpenBlockReopen  L52537-52620  function async  tabs: Insp_Bookings, Insp_Customers, Insp_Open_Blocks  calls: json, fetchTab, fetchConfig, inspDefaultBookByHours, inspBlockExpiryMs, inspStrStatus, isMissingTabError, inspReopenRecipients, inspReopenCloseTime, inspFmtEt, inspReopenMessage, ensureInspTabs (+6)  tests: insp-reopen-block
inspBookingsList  L52621-52626  function async  tabs: Insp_Bookings  calls: fetchTab, isMissingTabError, json
inspBookingAdminDecide  L52627-52629  function async  calls: inspBookingDecide, inspHandleErr
inspBookingAdminCancel  L52630-52638  function async  tabs: Insp_Bookings  calls: fetchTab, json, inspFinishBooking, inspHandleErr
inspCustomerKeyPickup  L52641-52660  function async  tabs: Insp_Customers  calls: json, ensureInspTabs, fetchTab, inspGeocode, updateRow, inspHandleErr  tests: insp-booking
inspBookLinkEnsure  L52661-52669  function async  tabs: Insp_Customers  calls: json, ensureInspTabs, fetchTab, inspRandToken, updateRow, inspBookUrl
inspCalendarTest  L52672-52709  function async  calls: fetchConfig, inspCalendarId, strCalAs, inspCalStaged, getCalendarAccessToken, inspCalListEvents, inspCalFetch, inspGeocode, inspRouteMatrix, json  tests: str-cal-impersonate
fiRoute  L52742-52755  function async  calls: sheetsQuotaBusyError, logTelemetry, fiErr  tests: fi-attach-drive-originals, fi-billing-card, fi-duplicate-check, fi-field-inspection (+6)
fiErr  L52756-52756  function  calls: json  tests: asset-registry, fi-compare, fi-photo-quota, insp-billing
fiStr  L52757-52757  function  tests: asset-registry
fiContractorize  L52768-52794  function  calls: plural  tests: asset-registry, fi-contractor-wording
fiClean  L52795-52795  function  calls: fiContractorize, fiStr  tests: asset-registry
fiScrubDocForReport  L52797-52815  function  calls: fiEquipHasInfo, fiContractorize  tests: fi-multi-unit-building, fi-urgent-send, fi-wo-convert
fiIsAdmin  L52816-52821  function  calls: isStaging  tests: fi-field-inspection
fiSha256  L52822-52825  function async
fiSerialize  L52827-52827  function  tests: fi-field-inspection
fiChunk  L52828-52828  function  tests: fi-field-inspection
fiJoinRow  L52829-52829  function  tests: fi-compare, fi-premier-repair, fi-wo-convert
fiSeverityRank  L52830-52830  function
fiNormalizeIssue  L52833-52853  function  calls: fiClean, fiStr  tests: fi-contractor-wording, fi-field-inspection, fi-round2
fiNormalizeIssues  L52854-52859  function  calls: fiNormalizeIssue  tests: fi-field-inspection
fiExtractJson  L52860-52866  function  tests: asset-registry, fi-field-inspection
fiValidateAccess  L52870-52875  function
fiValidateVisit  L52876-52899  function
fiValidateDoc  L52900-52946  function  calls: fiValidateEquipment, fiValidateAccess, fiValidateVoiceNotes, fiValidateVisit, fiValidateLayout, fiWoValidateGroups  tests: fi-duplicate-check, fi-electrical-panel, fi-field-inspection, fi-multi-unit-building (+4)
fiPhotoIds  L52947-52955  function  tests: fi-compare, fi-round2
fiFingerprint  L52956-52961  function  tests: fi-field-inspection
fiTradeRollup  L52962-52975  function  calls: fiSeverityRank  tests: fi-field-inspection
fiPublishChecks  L52977-52999  function  calls: fiPhotoIds, fiBlankEquipment, fiFingerprint  tests: fi-field-inspection, fi-multi-unit-building, fi-visit-bookings
fiBuildStructurePrompt  L53000-53003  function  calls: fiStr  tests: fi-field-inspection
fiBuildSummaryPrompt  L53017-53024  function  calls: fiStr
fiNormalizeSummary  L53026-53035  function  calls: fiClean
fiHtmlEsc  L53036-53036  function
fiBrandContactLine  L53037-53040  function  tests: fi-round2
fiBuildEmail  L53041-53046  function  calls: fiHtmlEsc, fiBrandContactLine  tests: fi-round2
fiEnsureTabs  L53049-53064  function async  tabs: FI_Brands  calls: sheetsRequest, ensureColumns, fiReadFresh, fiWriteRow  tests: fi-compare, fi-photo-quota
fiReadFresh  L53070-53077  function async  calls: invalidateTabCache, sheetsRequest  tests: fi-compare, fi-full-size-photos, fi-photo-quota
fiWriteRow  L53078-53083  function async  calls: sheetsRequest, col  tests: fi-billed-collapse, fi-compare, fi-photo-quota
fiFindInspection  L53084-53088  function async  calls: fiReadFresh  tests: fi-compare, fi-photo-quota, fi-wo-convert
fiInspCacheDrop  L53095-53095  function  tests: fi-photo-quota
fiFindInspectionForPhoto  L53096-53106  function async  calls: fiFindInspection  tests: fi-photo-quota
fiBrandOut  L53107-53111  function
fiResolveBrand  L53112-53120  function async  tabs: FI_Brands  calls: fiReadFresh, fiBrandOut
fiInspHeaderOut  L53121-53123  function
fiDupKey  L53127-53131  function  tests: fi-billed-collapse, fi-compare
fiBilledInspectionIds  L53133-53141  function  tests: fi-billed-collapse
fiList  L53142-53152  function async  tabs: FI_Brands, Insp_Bookings  calls: fiEnsureTabs, fiReadFresh, fiBilledInspectionIds, fetchTab, fiInspHeaderOut, fiBrandOut, json  tests: fi-field-inspection, fi-round2, fi-urgent-send, fi-wo-convert
fiPhotoSizes  L53154-53165  function async  tabs: FI_Photos  calls: fiErr, fiEnsureTabs, fiReadFresh, json  tests: fi-duplicate-check
fiAreaKey  L53169-53169  function  tests: fi-compare
fiCompareSide  L53170-53180  function  tests: fi-compare
fiCompareDocs  L53181-53201  function  calls: fiAreaKey, fiCompareSide  tests: fi-compare
fiCompare  L53203-53228  function async  tabs: FI_Photos  calls: fiErr, fiEnsureTabs, fiFindInspection, fiJoinRow, fiDupKey, fiReadFresh, fiPhotoIds, fiCompareDocs, json  tests: fi-compare
fiGetInspection  L53229-53238  function async  calls: fiErr, fiEnsureTabs, fiFindInspection, fiJoinRow, json, fiInspHeaderOut  tests: fi-contractor-wording, fi-field-inspection, fi-round3, fi-visit-bookings
fiPublicDocKey  L53240-53243  function
fiOnlyPhoneMarksChanged  L53244-53247  function  calls: fiPublicDocKey  tests: fi-urgent-send
fiSave  L53248-53301  function async  tabs: FI_Brands  calls: fiErr, fiValidateDoc, fiSerialize, fiEnsureTabs, fiFindInspection, fiStr, fiReadFresh, fiSha256, fiOnlyPhoneMarksChanged, fiJoinRow, fiChunk, inspRandToken (+3)  tests: fi-attach-drive-originals, fi-contractor-wording, fi-field-inspection, fi-full-size-photos (+7)
fiTabMissingError  L53306-53306  function
fiPhotoUpload  L53307-53365  function async  tabs: FI_Photos  calls: fiErr, fiPhotoUploadOriginal, fiFindInspectionForPhoto, fiReadFresh, fiTabMissingError, fiEnsureTabs, json, getAccessToken, fiInspectionFolder, sheetsQuotaBusyError, fiDriveSharedRoot, uploadFileToDrive (+6)  tests: fi-attach-drive-originals, fi-field-inspection, fi-full-size-photos, fi-photo-quota (+1)
fiPhotoUploadOriginal  L53371-53415  function async  tabs: FI_Photos  calls: fiFindInspectionForPhoto, fiReadFresh, fiTabMissingError, fiEnsureTabs, fiErr, ensureColumns, json, getAccessToken, fiInspectionFolder, sheetsQuotaBusyError, fiDriveSharedRoot, uploadFileToDrive (+6)  tests: fi-full-size-photos, fi-photo-quota
fiViewPhotoMap  L53423-53427  function
fiViewCacheSet  L53428-53432  function  calls: fiViewPhotoMap
fiViewCacheDropInsp  L53433-53433  function
fiViewLoad  L53434-53446  function async  tabs: FI_Photos  calls: fiReadFresh, fiViewCacheSet
fiViewLookup  L53447-53456  function async  calls: fiViewLoad
fiPhotoView  L53457-53475  function async  calls: fiErr, fiViewLookup, getAccessToken, get  tests: fi-field-inspection, fi-full-size-photos
fiReport  L53476-53510  function async  tabs: FI_Photos, Insp_Bookings  calls: fiErr, fiEnsureTabs, fiReadFresh, fiIsAdmin, fiJoinRow, fiResolveBrand, fetchTab, insbNormWO, insbFail, fiPhotoIds, fiViewCacheSet, fiViewPhotoMap (+5)  tests: fi-attach-drive-originals, fi-billing-card, fi-contractor-wording, fi-field-inspection (+4)
fiStructure  L53511-53525  function async  calls: fiStr, fiErr, routeAI, fiBuildStructurePrompt, aiCreditIsPausedError, fiExtractJson, fiNormalizeIssues, json, fiClean  tests: fi-billing-card, fi-contractor-wording, fi-field-inspection
fiSummarize  L53526-53538  function async  calls: fiValidateDoc, fiErr, fiTradeRollup, json, fiFingerprint, routeAI, fiBuildSummaryPrompt, aiCreditIsPausedError, fiNormalizeSummary, fiExtractJson  tests: fi-contractor-wording, fi-field-inspection
fiPublish  L53539-53565  function async  tabs: FI_Photos  calls: fiErr, fiEnsureTabs, fiFindInspection, fiWriteRow, json, fiJoinRow, fiReadFresh, fiPublishChecks  tests: fi-contractor-wording, fi-field-inspection, fi-round2, fi-round3 (+2)
fiBrandSave  L53566-53608  function async  tabs: FI_Brands  calls: fiStr, fiErr, hex, fiEnsureTabs, fiReadFresh, inspRandToken, fiSafeUrl, fiWriteRow, json, fiBrandOut  tests: fi-field-inspection, fi-round2
fiEmailReport  L53609-53629  function async  calls: fiErr, fiEnsureTabs, fiFindInspection, fiResolveBrand, fiBuildEmail, fiStr, json, gmailSendEmail, fiReadFresh, fiWriteRow, inspRandToken  tests: fi-field-inspection
fiUrgentTextWindow  L53637-53640  function  tests: fi-urgent-send
fiUrgentCollect  L53641-53650  function  tests: fi-urgent-send
fiUrgentFirstName  L53651-53651  function
fiUrgentAddress  L53652-53652  function
fiUrgentPhotoLine  L53654-53657  function
fiBuildUrgentEmail  L53658-53670  function  calls: fiUrgentAddress, fiHtmlEsc, fiUrgentPhotoLine
fiUrgentSmsBody  L53671-53675  function  tests: fi-urgent-send
fiUrgentSend  L53676-53784  function async  tabs: FI_Photos  calls: fiErr, fiStr, fiEnsureTabs, fiFindInspection, fiJoinRow, fiUrgentCollect, emailOk, normalizePhone, fiUrgentFirstName, fiReadFresh, fiBuildUrgentEmail, fiUrgentTextWindow (+8)  tests: fi-urgent-send
fiEquipFields  L53804-53804  function  tests: asset-registry, fi-round2
fiEquipMax  L53805-53805  function  tests: asset-registry
fiNormalizeEquipment  L53807-53823  function  calls: fiEquipFields, fiEquipMax  tests: asset-registry, fi-contractor-wording, fi-electrical-panel, fi-round2
fiEquipHasInfo  L53826-53831  function  calls: fiEquipFields
fiBlankEquipment  L53832-53836  function  calls: fiEquipHasInfo
fiValidateLayout  L53839-53851  function
fiValidateEquipment  L53852-53870  function  calls: fiEquipFields, fiEquipMax  tests: fi-round2
fiValidateVoiceNotes  L53871-53879  function
fiSafeUrl  L53883-53895  function  tests: fi-round2
fiDecodeEntities  L53896-53898  function
fiAttrs  L53899-53903  function  calls: fiDecodeEntities
fiNormHex  L53904-53911  function
fiRgb  L53912-53912  function
fiLuminance  L53913-53913  function  calls: fiRgb
fiIsNeutral  L53914-53914  function  calls: fiRgb
fiColorDist  L53915-53915  function  calls: fiRgb
fiResolveUrl  L53916-53916  function
fiLdNodes  L53917-53922  function
fiParseBrandHtml  L53924-53968  function  calls: fiAttrs, fiLdNodes, fiDecodeEntities, fiStr, fiResolveUrl, fiNormHex  tests: fi-round2
fiColorsFromCss  L53970-53978  function  calls: fiNormHex, fiIsNeutral  tests: fi-round2
fiPickBrandColors  L53980-53985  function  calls: fiLuminance, fiColorDist  tests: fi-round2
fiSniffImage  L53986-53995  function  tests: fi-round2
fiFetchLimited  L53997-54023  function async  calls: fiResolveUrl, fiSafeUrl
fiBrandScrape  L54024-54059  function async  calls: fiSafeUrl, fiErr, fiFetchLimited, fiParseBrandHtml, fiColorsFromCss, fiPickBrandColors, fiSniffImage, bytesToB64, json  tests: fi-round2
fiTypeSlug  L54130-54130  function
fiTypeSeedRecords  L54131-54136  function  calls: fiTypeSlug
fiTypeAreas  L54137-54141  function  calls: fiStr
fiTypeOut  L54142-54144  function  calls: fiTypeAreas, fiContractorize  tests: fi-contractor-wording
fiTypeClean  L54146-54154  function  calls: fiStr, fiTypeAreas
fiTypesLoad  L54155-54165  function async  tabs: FI_Issue_Types  calls: fiEnsureTabs, fiReadFresh, fiTypeSeedRecords, sheetsRequest
fiTypesList  L54166-54170  function async  calls: fiTypesLoad, fiTypeOut, json  tests: fi-contractor-wording, fi-round2
fiTypesSave  L54171-54190  function async  tabs: FI_Issue_Types  calls: fiTypeClean, fiErr, fiTypesLoad, fiTypeOut, fiTypeSlug, inspRandToken, fiWriteRow, fiReadFresh, json  tests: fi-round2
fiTypesTouch  L54192-54226  function async  tabs: FI_Issue_Types  calls: fiErr, fiTypesLoad, fiTypeClean, fiWriteRow, fiTypeSlug, inspRandToken, fiReadFresh, json  tests: fi-round2
fiAudioMime  L54232-54245  function  tests: fi-round2
fiGeminiTranscribe  L54246-54265  function async  calls: bytesToB64
fiTranscribeFinish  L54266-54280  function async  calls: fiErr, fiGeminiTranscribe, logTelemetry, json, fiStr
fiTranscribe  L54282-54286  function async  calls: fiAudioMime, fiTranscribeFinish  tests: fi-round2
fiTranscribeJson  L54288-54309  function async  calls: fiErr, fiTranscribeFinish, fiAudioMime, getAccessToken, fiStr  tests: fi-round2
fiRouteUnits  L54330-54333  function  calls: fiStr  tests: fi-multi-unit-building
fiRouteUnitBlock  L54334-54346  function  calls: fiStr
fiBuildRoutePrompt  L54347-54355  function  calls: fiRouteUnits, fiStr, fiRouteUnitBlock  tests: fi-electrical-panel, fi-multi-unit-building, fi-round2
