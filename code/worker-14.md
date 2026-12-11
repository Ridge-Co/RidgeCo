# worker-14 - worker.js lines 51511-54359
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

inspApprovalDecide  L51511-51517  function async  calls: inspVerifyApproveToken, json, inspBookingDecide, inspHandleErr
inspAdminBooking  L51518-51522  function  calls: inspFmtEt, inspFmtEtTime  tests: insp-billing
inspConflictsFrom  L51528-51539  function  calls: inspFmtEt, inspFmtEtTime, inspEventsToBusy  tests: appointment-shift, insp-booking
inspFindConflicts  L51540-51542  function async  calls: inspConflictsFrom, inspCalListEvents  tests: insp-booking
inspBookingDecide  L51543-51562  function async  tabs: Insp_Bookings  calls: json, fetchTab, inspAdminBooking, inspFindConflicts, fetchConfig, inspAlert, inspStrBookingConflict, shiftOverlaps, shiftOccupied, shiftRange, inspFinishBooking  tests: insp-booking
inspFinishBooking  L51564-51598  function async  tabs: Insp_Bookings, Insp_Customers  calls: fetchConfig, inspCalStaged, inspCalFetch, inspBookingEventBody, inspAlert, updateRow, inspNotifyPartner, fetchTab, inspReconcileKeyPickup, inspEtDate, inspNotifyBrett, inspFmtEt (+2)
shiftQuarterUp  L51621-51621  function  tests: appointment-shift
shiftNum  L51622-51622  function
shiftDayLabel  L51623-51623  function
shiftRange  L51624-51624  function  calls: inspFmtEtTime
shiftParseWindow  L51627-51632  function  calls: inspParseHHMM  tests: appointment-shift
shiftHhmm  L51633-51633  function  calls: inspEtMinutes  tests: appointment-shift
shiftFmtClock  L51634-51634  function
shiftFormatWindow  L51635-51635  function  calls: shiftFmtClock  tests: appointment-shift
shiftHash  L51636-51636  function
shiftRelayPlan  L51643-51667  function  calls: shiftNum, shiftQuarterUp  tests: appointment-shift
shiftLatePlan  L51669-51683  function  tests: appointment-shift
shiftFinalOverlaps  L51685-51689  function  tests: appointment-shift
shiftOccupied  L51693-51710  function  tests: appointment-shift
shiftOverlaps  L51711-51711  function  tests: appointment-shift
shiftTokenState  L51713-51718  function  tests: appointment-shift
shiftReminderStage  L51720-51727  function  tests: appointment-shift
shiftPlanId  L51729-51731  function  calls: shiftHash  tests: appointment-shift
shiftEmailDraft  L51734-51748  function  calls: shiftDayLabel, shiftRange  tests: appointment-shift
shiftEmailValidate  L51750-51760  function  tests: appointment-shift
shiftEmailRender  L51762-51779  function  calls: esc, btn  tests: appointment-shift
shiftTenantText  L51781-51783  function  calls: shiftDayLabel  tests: appointment-shift
shiftAddrKey  L51785-51790  function  tests: appointment-shift
shiftCfgEmail  L51792-51792  function
shiftCfgName  L51793-51793  function
shiftEmailIntro  L51795-51798  function  calls: shiftDayLabel
shiftInput  L51799-51808  function  calls: inspErr  tests: appointment-shift
shiftReadTab  L51809-51815  function async  calls: fetchTab, isMissingTabError, inspErr
shiftCollect  L51817-51850  function async  tabs: Deliveries, Insp_Bookings, Insp_Customers, Properties, Vendors, Work_Orders  calls: inspEnsureTabsOnce, inspErr, shiftReadTab, inspEtDate, shiftNum, shiftParseWindow, woJobLabel, inspEtWallToMs  tests: appointment-shift
shiftPlan  L51852-51889  function  calls: inspEtWallToMs, inspDurationMin, shiftRelayPlan, shiftLatePlan, shiftHhmm, shiftRange, shiftFormatWindow, inspEtMinutes, inspEtDate  tests: appointment-shift
shiftAnnotate  L51891-51911  function async  calls: shiftFinalOverlaps, shiftOccupied, shiftOverlaps, shiftRange, inspCalListEvents, inspConflictsFrom
shiftTenantTargets  L51913-51926  function async  tabs: Insp_Properties, Insp_Units, Tenants  calls: fetchTab, shiftAddrKey, normalizePhone, tenantForQueuedText  tests: appointment-shift
shiftSummary  L51927-51936  function  calls: shiftCfgNameOf
shiftCfgNameOf  L51937-51937  function
shiftPublicItem  L51938-51938  arrow
shiftPreviewRoute  L51940-51966  function async  calls: shiftInput, fetchConfig, shiftCollect, shiftPlan, shiftAnnotate, shiftCfgEmail, shiftCfgName, shiftEmailDraft, shiftEmailIntro, shiftTenantTargets, shiftTenantText, json (+3)  tests: appointment-shift
shiftRouteErr  L51967-51971  function async  calls: json, reportFailure  tests: appointment-shift
shiftTelemetry  L51974-51977  function async  calls: logTelemetry  tests: appointment-shift
shiftEventBody  L51978-51982  function  calls: inspBookingEventBody
shiftPatchEvent  L51983-51992  function async  calls: inspCalStaged, inspCalFetch
shiftApplyRoute  L51993-51995  function async  calls: shiftApply, shiftRouteErr
shiftApply  L51996-52090  function async  tabs: Insp_Bookings, Work_Orders  calls: shiftInput, fetchConfig, invalidateTabCache, shiftCollect, shiftPlan, shiftPlanId, json, shiftCfgEmail, shiftCfgName, shiftEmailDraft, shiftEmailIntro, shiftEmailValidate (+16)  tests: appointment-shift
shiftAppendLog  L52091-52093  function async  tabs: Insp_Bookings  calls: updateRowVerified
inspChangeUrl  L52095-52095  function
shiftBatchToken  L52096-52096  function async  calls: _hmac  tests: appointment-shift
shiftVerifyBatchToken  L52097-52102  function async  calls: shiftBatchToken  tests: appointment-shift
shiftEsc  L52103-52103  function
shiftNotifyBrett  L52104-52114  function async  calls: gmailSendEmail, shiftEsc, sendSMS, reportFailure
shiftNotifyTenants  L52117-52133  function async  tabs: Owners, Properties  calls: shiftTenantTargets, fetchTab, shiftTenantText, shiftRange, smsGatedSend  tests: appointment-shift
shiftCommit  L52135-52229  function async  tabs: Insp_Bookings, Insp_Customers  calls: fetchConfig, invalidateTabCache, fetchTab, inspAlert, out, shiftTokenState, shiftOverlaps, shiftOccupied, shiftRange, inspCalListEvents, inspConflictsFrom, inspStrBookingConflict (+22)  tests: appointment-shift
shiftCommitFail  L52230-52237  function async  tabs: Insp_Bookings  calls: updateRowVerified, inspAlert, shiftTelemetry, out  tests: appointment-shift
shiftChangesForToken  L52239-52247  function async  tabs: Insp_Bookings  calls: invalidateTabCache, fetchTab, shiftVerifyBatchToken
shiftPublicChange  L52248-52255  function  calls: shiftTokenState, shiftRange, shiftDayLabel, inspEtDate
shiftChangeInfo  L52256-52264  function async  calls: shiftChangesForToken, json, shiftPublicChange, inspBookUrl, reportFailure  tests: appointment-shift
shiftChangeApprove  L52265-52282  function async  tabs: Insp_Bookings  calls: shiftChangesForToken, json, shiftPublicChange, shiftCommit, invalidateTabCache, fetchTab, shiftPublicFailText, reportFailure  tests: appointment-shift
shiftPublicFailText  L52283-52289  function
shiftChangeReschedule  L52290-52309  function async  tabs: Insp_Bookings  calls: shiftChangesForToken, json, fetchConfig, inspBookUrl, updateRowVerified, inspAlert, shiftCfgName, shiftPatchEvent, shiftEventBody, shiftRange, shiftNotifyBrett, shiftTelemetry (+1)  tests: appointment-shift
shiftProposalsList  L52312-52323  function async  tabs: Insp_Bookings, Insp_Customers  calls: inspEnsureTabsOnce, fetchTab, shiftDayLabel, inspEtDate, shiftRange, shiftReminderStage, json, shiftRouteErr  tests: appointment-shift
shiftForceApply  L52324-52330  function async  calls: json, shiftCommit, shiftRouteErr  tests: appointment-shift
shiftProposalCancel  L52331-52345  function async  tabs: Insp_Bookings  calls: json, fetchConfig, invalidateTabCache, fetchTab, updateRowVerified, inspAlert, shiftPatchEvent, shiftEventBody, reportFailure, shiftRouteErr  tests: appointment-shift
shiftRemindersRun  L52348-52391  function async  tabs: Insp_Bookings  calls: fetchConfig, inspEnsureTabsOnce, invalidateTabCache, fetchTab, updateRowVerified, shiftNotifyBrett, shiftReminderStage, shiftCfgName, shiftRange, inspFmtEt, inspAlert  tests: appointment-shift
schedRunInspShiftReminders  L52392-52396  function async  calls: schedStep, shiftRemindersRun
shiftTestSeed  L52399-52428  function async  tabs: Insp_Bookings, Insp_Customers  calls: isStaging, json, inspEnsureTabsOnce, fetchTab, addRow, inspRandToken, invalidateTabCache, inspEtWallToMs, inspEtDate, inspFmtEtTime, shiftRouteErr  tests: appointment-shift
inspOpenBlocksList  L52431-52443  function async  tabs: Insp_Open_Blocks  calls: fetchTab, isMissingTabError, json, inspDefaultBookByHours, fetchConfig, inspStrStatus, inspEtDate, inspBlockExpiryMs, inspFmtEt, inspStrDayInfo
inspOpenBlockAdd  L52444-52482  function async  tabs: Insp_Open_Blocks  calls: json, inspParseHHMM, inspEtDate, inspEtWallToMs, ensureInspTabs, fetchConfig, inspDefaultBookByHours, addRow, inspBlockExpiryMs, inspFmtEt, inspStrStatus, inspStrDayInfo (+1)
inspReopenCloseTime  L52497-52520  function  calls: inspBlockWindowEndMs, inspEtWallToMs, inspAddDays, inspEtDate, inspEtMinutes, inspFmtEt  tests: insp-reopen-block
inspReopenMessage  L52522-52531  function  calls: inspEtWallToMs, inspBlockWindowEndMs, inspFmtEtTime, inspFmtEt, esc  tests: insp-reopen-block
inspReopenRecipients  L52534-52540  function  calls: inspEtDate  tests: insp-reopen-block
inspOpenBlockReopen  L52541-52624  function async  tabs: Insp_Bookings, Insp_Customers, Insp_Open_Blocks  calls: json, fetchTab, fetchConfig, inspDefaultBookByHours, inspBlockExpiryMs, inspStrStatus, isMissingTabError, inspReopenRecipients, inspReopenCloseTime, inspFmtEt, inspReopenMessage, ensureInspTabs (+6)  tests: insp-reopen-block
inspBookingsList  L52625-52630  function async  tabs: Insp_Bookings  calls: fetchTab, isMissingTabError, json
inspBookingAdminDecide  L52631-52633  function async  calls: inspBookingDecide, inspHandleErr
inspBookingAdminCancel  L52634-52642  function async  tabs: Insp_Bookings  calls: fetchTab, json, inspFinishBooking, inspHandleErr
inspCustomerKeyPickup  L52645-52664  function async  tabs: Insp_Customers  calls: json, ensureInspTabs, fetchTab, inspGeocode, updateRow, inspHandleErr  tests: insp-booking
inspBookLinkEnsure  L52665-52673  function async  tabs: Insp_Customers  calls: json, ensureInspTabs, fetchTab, inspRandToken, updateRow, inspBookUrl
inspCalendarTest  L52676-52713  function async  calls: fetchConfig, inspCalendarId, strCalAs, inspCalStaged, getCalendarAccessToken, inspCalListEvents, inspCalFetch, inspGeocode, inspRouteMatrix, json  tests: str-cal-impersonate
fiRoute  L52746-52759  function async  calls: sheetsQuotaBusyError, logTelemetry, fiErr  tests: fi-attach-drive-originals, fi-billing-card, fi-duplicate-check, fi-field-inspection (+6)
fiErr  L52760-52760  function  calls: json  tests: asset-registry, fi-compare, fi-photo-quota, insp-billing
fiStr  L52761-52761  function  tests: asset-registry
fiContractorize  L52772-52798  function  calls: plural  tests: asset-registry, fi-contractor-wording
fiClean  L52799-52799  function  calls: fiContractorize, fiStr  tests: asset-registry
fiScrubDocForReport  L52801-52819  function  calls: fiEquipHasInfo, fiContractorize  tests: fi-multi-unit-building, fi-urgent-send, fi-wo-convert
fiIsAdmin  L52820-52825  function  calls: isStaging  tests: fi-field-inspection
fiSha256  L52826-52829  function async
fiSerialize  L52831-52831  function  tests: fi-field-inspection
fiChunk  L52832-52832  function  tests: fi-field-inspection
fiJoinRow  L52833-52833  function  tests: fi-compare, fi-premier-repair, fi-wo-convert
fiSeverityRank  L52834-52834  function
fiNormalizeIssue  L52837-52857  function  calls: fiClean, fiStr  tests: fi-contractor-wording, fi-field-inspection, fi-round2
fiNormalizeIssues  L52858-52863  function  calls: fiNormalizeIssue  tests: fi-field-inspection
fiExtractJson  L52864-52870  function  tests: asset-registry, fi-field-inspection
fiValidateAccess  L52874-52879  function
fiValidateVisit  L52880-52903  function
fiValidateDoc  L52904-52950  function  calls: fiValidateEquipment, fiValidateAccess, fiValidateVoiceNotes, fiValidateVisit, fiValidateLayout, fiWoValidateGroups  tests: fi-duplicate-check, fi-electrical-panel, fi-field-inspection, fi-multi-unit-building (+4)
fiPhotoIds  L52951-52959  function  tests: fi-compare, fi-round2
fiFingerprint  L52960-52965  function  tests: fi-field-inspection
fiTradeRollup  L52966-52979  function  calls: fiSeverityRank  tests: fi-field-inspection
fiPublishChecks  L52981-53003  function  calls: fiPhotoIds, fiBlankEquipment, fiFingerprint  tests: fi-field-inspection, fi-multi-unit-building, fi-visit-bookings
fiBuildStructurePrompt  L53004-53007  function  calls: fiStr  tests: fi-field-inspection
fiBuildSummaryPrompt  L53021-53028  function  calls: fiStr
fiNormalizeSummary  L53030-53039  function  calls: fiClean
fiHtmlEsc  L53040-53040  function
fiBrandContactLine  L53041-53044  function  tests: fi-round2
fiBuildEmail  L53045-53050  function  calls: fiHtmlEsc, fiBrandContactLine  tests: fi-round2
fiEnsureTabs  L53053-53068  function async  tabs: FI_Brands  calls: sheetsRequest, ensureColumns, fiReadFresh, fiWriteRow  tests: fi-compare, fi-photo-quota
fiReadFresh  L53074-53081  function async  calls: invalidateTabCache, sheetsRequest  tests: fi-compare, fi-full-size-photos, fi-photo-quota
fiWriteRow  L53082-53087  function async  calls: sheetsRequest, col  tests: fi-billed-collapse, fi-compare, fi-photo-quota
fiFindInspection  L53088-53092  function async  calls: fiReadFresh  tests: fi-compare, fi-photo-quota, fi-wo-convert
fiInspCacheDrop  L53099-53099  function  tests: fi-photo-quota
fiFindInspectionForPhoto  L53100-53110  function async  calls: fiFindInspection  tests: fi-photo-quota
fiBrandOut  L53111-53115  function
fiResolveBrand  L53116-53124  function async  tabs: FI_Brands  calls: fiReadFresh, fiBrandOut
fiInspHeaderOut  L53125-53127  function
fiDupKey  L53131-53135  function  tests: fi-billed-collapse, fi-compare
fiBilledInspectionIds  L53137-53145  function  tests: fi-billed-collapse
fiList  L53146-53156  function async  tabs: FI_Brands, Insp_Bookings  calls: fiEnsureTabs, fiReadFresh, fiBilledInspectionIds, fetchTab, fiInspHeaderOut, fiBrandOut, json  tests: fi-field-inspection, fi-round2, fi-urgent-send, fi-wo-convert
fiPhotoSizes  L53158-53169  function async  tabs: FI_Photos  calls: fiErr, fiEnsureTabs, fiReadFresh, json  tests: fi-duplicate-check
fiAreaKey  L53173-53173  function  tests: fi-compare
fiCompareSide  L53174-53184  function  tests: fi-compare
fiCompareDocs  L53185-53205  function  calls: fiAreaKey, fiCompareSide  tests: fi-compare
fiCompare  L53207-53232  function async  tabs: FI_Photos  calls: fiErr, fiEnsureTabs, fiFindInspection, fiJoinRow, fiDupKey, fiReadFresh, fiPhotoIds, fiCompareDocs, json  tests: fi-compare
fiGetInspection  L53233-53242  function async  calls: fiErr, fiEnsureTabs, fiFindInspection, fiJoinRow, json, fiInspHeaderOut  tests: fi-contractor-wording, fi-field-inspection, fi-round3, fi-visit-bookings
fiPublicDocKey  L53244-53247  function
fiOnlyPhoneMarksChanged  L53248-53251  function  calls: fiPublicDocKey  tests: fi-urgent-send
fiSave  L53252-53305  function async  tabs: FI_Brands  calls: fiErr, fiValidateDoc, fiSerialize, fiEnsureTabs, fiFindInspection, fiStr, fiReadFresh, fiSha256, fiOnlyPhoneMarksChanged, fiJoinRow, fiChunk, inspRandToken (+3)  tests: fi-attach-drive-originals, fi-contractor-wording, fi-field-inspection, fi-full-size-photos (+7)
fiTabMissingError  L53310-53310  function
fiPhotoUpload  L53311-53369  function async  tabs: FI_Photos  calls: fiErr, fiPhotoUploadOriginal, fiFindInspectionForPhoto, fiReadFresh, fiTabMissingError, fiEnsureTabs, json, getAccessToken, fiInspectionFolder, sheetsQuotaBusyError, fiDriveSharedRoot, uploadFileToDrive (+6)  tests: fi-attach-drive-originals, fi-field-inspection, fi-full-size-photos, fi-photo-quota (+1)
fiPhotoUploadOriginal  L53375-53419  function async  tabs: FI_Photos  calls: fiFindInspectionForPhoto, fiReadFresh, fiTabMissingError, fiEnsureTabs, fiErr, ensureColumns, json, getAccessToken, fiInspectionFolder, sheetsQuotaBusyError, fiDriveSharedRoot, uploadFileToDrive (+6)  tests: fi-full-size-photos, fi-photo-quota
fiViewPhotoMap  L53427-53431  function
fiViewCacheSet  L53432-53436  function  calls: fiViewPhotoMap
fiViewCacheDropInsp  L53437-53437  function
fiViewLoad  L53438-53450  function async  tabs: FI_Photos  calls: fiReadFresh, fiViewCacheSet
fiViewLookup  L53451-53460  function async  calls: fiViewLoad
fiPhotoView  L53461-53479  function async  calls: fiErr, fiViewLookup, getAccessToken, get  tests: fi-field-inspection, fi-full-size-photos
fiReport  L53480-53514  function async  tabs: FI_Photos, Insp_Bookings  calls: fiErr, fiEnsureTabs, fiReadFresh, fiIsAdmin, fiJoinRow, fiResolveBrand, fetchTab, insbNormWO, insbFail, fiPhotoIds, fiViewCacheSet, fiViewPhotoMap (+5)  tests: fi-attach-drive-originals, fi-billing-card, fi-contractor-wording, fi-field-inspection (+4)
fiStructure  L53515-53529  function async  calls: fiStr, fiErr, routeAI, fiBuildStructurePrompt, aiCreditIsPausedError, fiExtractJson, fiNormalizeIssues, json, fiClean  tests: fi-billing-card, fi-contractor-wording, fi-field-inspection
fiSummarize  L53530-53542  function async  calls: fiValidateDoc, fiErr, fiTradeRollup, json, fiFingerprint, routeAI, fiBuildSummaryPrompt, aiCreditIsPausedError, fiNormalizeSummary, fiExtractJson  tests: fi-contractor-wording, fi-field-inspection
fiPublish  L53543-53569  function async  tabs: FI_Photos  calls: fiErr, fiEnsureTabs, fiFindInspection, fiWriteRow, json, fiJoinRow, fiReadFresh, fiPublishChecks  tests: fi-contractor-wording, fi-field-inspection, fi-round2, fi-round3 (+2)
fiBrandSave  L53570-53612  function async  tabs: FI_Brands  calls: fiStr, fiErr, hex, fiEnsureTabs, fiReadFresh, inspRandToken, fiSafeUrl, fiWriteRow, json, fiBrandOut  tests: fi-field-inspection, fi-round2
fiEmailReport  L53613-53633  function async  calls: fiErr, fiEnsureTabs, fiFindInspection, fiResolveBrand, fiBuildEmail, fiStr, json, gmailSendEmail, fiReadFresh, fiWriteRow, inspRandToken  tests: fi-field-inspection
fiUrgentTextWindow  L53641-53644  function  tests: fi-urgent-send
fiUrgentCollect  L53645-53654  function  tests: fi-urgent-send
fiUrgentFirstName  L53655-53655  function
fiUrgentAddress  L53656-53656  function
fiUrgentPhotoLine  L53658-53661  function
fiBuildUrgentEmail  L53662-53674  function  calls: fiUrgentAddress, fiHtmlEsc, fiUrgentPhotoLine
fiUrgentSmsBody  L53675-53679  function  tests: fi-urgent-send
fiUrgentSend  L53680-53788  function async  tabs: FI_Photos  calls: fiErr, fiStr, fiEnsureTabs, fiFindInspection, fiJoinRow, fiUrgentCollect, emailOk, normalizePhone, fiUrgentFirstName, fiReadFresh, fiBuildUrgentEmail, fiUrgentTextWindow (+8)  tests: fi-urgent-send
fiEquipFields  L53808-53808  function  tests: asset-registry, fi-round2
fiEquipMax  L53809-53809  function  tests: asset-registry
fiNormalizeEquipment  L53811-53827  function  calls: fiEquipFields, fiEquipMax  tests: asset-registry, fi-contractor-wording, fi-electrical-panel, fi-round2
fiEquipHasInfo  L53830-53835  function  calls: fiEquipFields
fiBlankEquipment  L53836-53840  function  calls: fiEquipHasInfo
fiValidateLayout  L53843-53855  function
fiValidateEquipment  L53856-53874  function  calls: fiEquipFields, fiEquipMax  tests: fi-round2
fiValidateVoiceNotes  L53875-53883  function
fiSafeUrl  L53887-53899  function  tests: fi-round2
fiDecodeEntities  L53900-53902  function
fiAttrs  L53903-53907  function  calls: fiDecodeEntities
fiNormHex  L53908-53915  function
fiRgb  L53916-53916  function
fiLuminance  L53917-53917  function  calls: fiRgb
fiIsNeutral  L53918-53918  function  calls: fiRgb
fiColorDist  L53919-53919  function  calls: fiRgb
fiResolveUrl  L53920-53920  function
fiLdNodes  L53921-53926  function
fiParseBrandHtml  L53928-53972  function  calls: fiAttrs, fiLdNodes, fiDecodeEntities, fiStr, fiResolveUrl, fiNormHex  tests: fi-round2
fiColorsFromCss  L53974-53982  function  calls: fiNormHex, fiIsNeutral  tests: fi-round2
fiPickBrandColors  L53984-53989  function  calls: fiLuminance, fiColorDist  tests: fi-round2
fiSniffImage  L53990-53999  function  tests: fi-round2
fiFetchLimited  L54001-54027  function async  calls: fiResolveUrl, fiSafeUrl
fiBrandScrape  L54028-54063  function async  calls: fiSafeUrl, fiErr, fiFetchLimited, fiParseBrandHtml, fiColorsFromCss, fiPickBrandColors, fiSniffImage, bytesToB64, json  tests: fi-round2
fiTypeSlug  L54134-54134  function
fiTypeSeedRecords  L54135-54140  function  calls: fiTypeSlug
fiTypeAreas  L54141-54145  function  calls: fiStr
fiTypeOut  L54146-54148  function  calls: fiTypeAreas, fiContractorize  tests: fi-contractor-wording
fiTypeClean  L54150-54158  function  calls: fiStr, fiTypeAreas
fiTypesLoad  L54159-54169  function async  tabs: FI_Issue_Types  calls: fiEnsureTabs, fiReadFresh, fiTypeSeedRecords, sheetsRequest
fiTypesList  L54170-54174  function async  calls: fiTypesLoad, fiTypeOut, json  tests: fi-contractor-wording, fi-round2
fiTypesSave  L54175-54194  function async  tabs: FI_Issue_Types  calls: fiTypeClean, fiErr, fiTypesLoad, fiTypeOut, fiTypeSlug, inspRandToken, fiWriteRow, fiReadFresh, json  tests: fi-round2
fiTypesTouch  L54196-54230  function async  tabs: FI_Issue_Types  calls: fiErr, fiTypesLoad, fiTypeClean, fiWriteRow, fiTypeSlug, inspRandToken, fiReadFresh, json  tests: fi-round2
fiAudioMime  L54236-54249  function  tests: fi-round2
fiGeminiTranscribe  L54250-54269  function async  calls: bytesToB64
fiTranscribeFinish  L54270-54284  function async  calls: fiErr, fiGeminiTranscribe, logTelemetry, json, fiStr
fiTranscribe  L54286-54290  function async  calls: fiAudioMime, fiTranscribeFinish  tests: fi-round2
fiTranscribeJson  L54292-54313  function async  calls: fiErr, fiTranscribeFinish, fiAudioMime, getAccessToken, fiStr  tests: fi-round2
fiRouteUnits  L54334-54337  function  calls: fiStr  tests: fi-multi-unit-building
fiRouteUnitBlock  L54338-54350  function  calls: fiStr
fiBuildRoutePrompt  L54351-54359  function  calls: fiRouteUnits, fiStr, fiRouteUnitBlock  tests: fi-electrical-panel, fi-multi-unit-building, fi-round2
