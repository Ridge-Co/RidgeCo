# worker-16 - worker.js lines 57906-60751
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

shiftPreviewRoute  L57906-57932  function async  calls: shiftInput, fetchConfig, shiftCollect, shiftPlan, shiftAnnotate, shiftCfgEmail, shiftCfgName, shiftEmailDraft, shiftEmailIntro, shiftTenantTargets, shiftTenantText, json (+3)  tests: appointment-shift
shiftRouteErr  L57933-57937  function async  calls: json, reportFailure  tests: appointment-shift
shiftTelemetry  L57940-57943  function async  calls: logTelemetry  tests: appointment-shift
shiftEventBody  L57944-57948  function  calls: inspBookingEventBody
shiftPatchEvent  L57949-57958  function async  calls: inspCalStaged, inspCalFetch
shiftApplyRoute  L57959-57961  function async  calls: shiftApply, shiftRouteErr
shiftApply  L57962-58056  function async  tabs: Insp_Bookings, Work_Orders  calls: shiftInput, fetchConfig, invalidateTabCache, shiftCollect, shiftPlan, shiftPlanId, json, shiftCfgEmail, shiftCfgName, shiftEmailDraft, shiftEmailIntro, shiftEmailValidate (+16)  tests: appointment-shift
shiftAppendLog  L58057-58059  function async  tabs: Insp_Bookings  calls: updateRowVerified
inspChangeUrl  L58061-58061  function
shiftBatchToken  L58062-58062  function async  calls: _hmac  tests: appointment-shift
shiftVerifyBatchToken  L58063-58068  function async  calls: shiftBatchToken  tests: appointment-shift
shiftEsc  L58069-58069  function
shiftNotifyBrett  L58070-58080  function async  calls: gmailSendEmail, shiftEsc, sendSMS, reportFailure
shiftNotifyTenants  L58083-58099  function async  tabs: Owners, Properties  calls: shiftTenantTargets, fetchTab, shiftTenantText, shiftRange, smsGatedSend  tests: appointment-shift
shiftCommit  L58101-58195  function async  tabs: Insp_Bookings, Insp_Customers  calls: fetchConfig, invalidateTabCache, fetchTab, inspAlert, out, shiftTokenState, shiftOverlaps, shiftOccupied, shiftRange, inspCalListEvents, inspConflictsFrom, inspStrBookingConflict (+22)  tests: appointment-shift
shiftCommitFail  L58196-58203  function async  tabs: Insp_Bookings  calls: updateRowVerified, inspAlert, shiftTelemetry, out  tests: appointment-shift
shiftChangesForToken  L58205-58213  function async  tabs: Insp_Bookings  calls: invalidateTabCache, fetchTab, shiftVerifyBatchToken
shiftPublicChange  L58214-58221  function  calls: shiftTokenState, shiftRange, shiftDayLabel, inspEtDate
shiftChangeInfo  L58222-58230  function async  calls: shiftChangesForToken, json, shiftPublicChange, inspBookUrl, reportFailure  tests: appointment-shift
shiftChangeApprove  L58231-58248  function async  tabs: Insp_Bookings  calls: shiftChangesForToken, json, shiftPublicChange, shiftCommit, invalidateTabCache, fetchTab, shiftPublicFailText, reportFailure  tests: appointment-shift
shiftPublicFailText  L58249-58255  function
shiftChangeReschedule  L58256-58275  function async  tabs: Insp_Bookings  calls: shiftChangesForToken, json, fetchConfig, inspBookUrl, updateRowVerified, inspAlert, shiftCfgName, shiftPatchEvent, shiftEventBody, shiftRange, shiftNotifyBrett, shiftTelemetry (+1)  tests: appointment-shift
shiftProposalsList  L58278-58289  function async  tabs: Insp_Bookings, Insp_Customers  calls: inspEnsureTabsOnce, fetchTab, shiftDayLabel, inspEtDate, shiftRange, shiftReminderStage, json, shiftRouteErr  tests: appointment-shift
shiftForceApply  L58290-58296  function async  calls: json, shiftCommit, shiftRouteErr  tests: appointment-shift
shiftProposalCancel  L58297-58311  function async  tabs: Insp_Bookings  calls: json, fetchConfig, invalidateTabCache, fetchTab, updateRowVerified, inspAlert, shiftPatchEvent, shiftEventBody, reportFailure, shiftRouteErr  tests: appointment-shift
shiftRemindersRun  L58314-58357  function async  tabs: Insp_Bookings  calls: fetchConfig, inspEnsureTabsOnce, invalidateTabCache, fetchTab, updateRowVerified, shiftNotifyBrett, shiftReminderStage, shiftCfgName, shiftRange, inspFmtEt, inspAlert  tests: appointment-shift
schedRunInspShiftReminders  L58358-58362  function async  calls: schedStep, shiftRemindersRun
shiftTestSeed  L58365-58394  function async  tabs: Insp_Bookings, Insp_Customers  calls: isStaging, json, inspEnsureTabsOnce, fetchTab, addRow, inspRandToken, invalidateTabCache, inspEtWallToMs, inspEtDate, inspFmtEtTime, shiftRouteErr  tests: appointment-shift
inspOpenBlocksList  L58397-58409  function async  tabs: Insp_Open_Blocks  calls: fetchTab, isMissingTabError, json, inspDefaultBookByHours, fetchConfig, inspStrStatus, inspEtDate, inspBlockExpiryMs, inspFmtEt, inspStrDayInfo
inspOpenBlockAdd  L58410-58448  function async  tabs: Insp_Open_Blocks  calls: json, inspParseHHMM, inspEtDate, inspEtWallToMs, ensureInspTabs, fetchConfig, inspDefaultBookByHours, addRow, inspBlockExpiryMs, inspFmtEt, inspStrStatus, inspStrDayInfo (+1)
inspReopenCloseTime  L58463-58486  function  calls: inspBlockWindowEndMs, inspEtWallToMs, inspAddDays, inspEtDate, inspEtMinutes, inspFmtEt  tests: insp-reopen-block
inspReopenMessage  L58488-58497  function  calls: inspEtWallToMs, inspBlockWindowEndMs, inspFmtEtTime, inspFmtEt, esc  tests: insp-reopen-block
inspReopenRecipients  L58500-58506  function  calls: inspEtDate  tests: insp-reopen-block
inspOpenBlockReopen  L58507-58590  function async  tabs: Insp_Bookings, Insp_Customers, Insp_Open_Blocks  calls: json, fetchTab, fetchConfig, inspDefaultBookByHours, inspBlockExpiryMs, inspStrStatus, isMissingTabError, inspReopenRecipients, inspReopenCloseTime, inspFmtEt, inspReopenMessage, ensureInspTabs (+6)  tests: insp-reopen-block
inspBookingsList  L58591-58596  function async  tabs: Insp_Bookings  calls: fetchTab, isMissingTabError, json
inspBookingAdminDecide  L58597-58599  function async  calls: inspBookingDecide, inspHandleErr
inspBookingAdminCancel  L58600-58608  function async  tabs: Insp_Bookings  calls: fetchTab, json, inspFinishBooking, inspHandleErr
inspCustomerKeyPickup  L58611-58630  function async  tabs: Insp_Customers  calls: json, ensureInspTabs, fetchTab, inspGeocode, updateRow, inspHandleErr  tests: insp-booking
inspBookLinkEnsure  L58631-58639  function async  tabs: Insp_Customers  calls: json, ensureInspTabs, fetchTab, inspRandToken, updateRow, inspBookUrl
inspCalendarTest  L58642-58679  function async  calls: fetchConfig, inspCalendarId, strCalAs, inspCalStaged, getCalendarAccessToken, inspCalListEvents, inspCalFetch, inspGeocode, inspRouteMatrix, json  tests: str-cal-impersonate
fiRoute  L58712-58725  function async  calls: sheetsQuotaBusyError, logTelemetry, fiErr  tests: fi-attach-drive-originals, fi-billing-card, fi-duplicate-check, fi-field-inspection (+6)
fiErr  L58726-58726  function  calls: json  tests: asset-outlook, asset-recall, asset-registry, asset-seed-delivery (+5)
fiStr  L58727-58727  function  tests: asset-registry, asset-seed-delivery, asset-warranty, plate-reader (+1)
fiContractorize  L58738-58764  function  calls: plural  tests: asset-registry, asset-seed-delivery, asset-warranty, fi-contractor-wording (+1)
fiClean  L58765-58765  function  calls: fiContractorize, fiStr  tests: asset-registry, asset-seed-delivery, asset-warranty, plate-reader
fiScrubDocForReport  L58767-58785  function  calls: fiEquipHasInfo, fiContractorize  tests: fi-multi-unit-building, fi-urgent-send, fi-wo-convert
fiIsAdmin  L58786-58791  function  calls: isStaging  tests: fi-field-inspection
fiSha256  L58792-58795  function async
fiSerialize  L58797-58797  function  tests: fi-field-inspection
fiChunk  L58798-58798  function  tests: fi-field-inspection
fiJoinRow  L58799-58799  function  tests: fi-compare, fi-premier-repair, fi-wo-convert, plate-reader
fiSeverityRank  L58800-58800  function
fiNormalizeIssue  L58803-58823  function  calls: fiClean, fiStr  tests: fi-contractor-wording, fi-field-inspection, fi-round2
fiNormalizeIssues  L58824-58829  function  calls: fiNormalizeIssue  tests: fi-field-inspection
fiExtractJson  L58830-58836  function  tests: asset-registry, asset-seed-delivery, fi-field-inspection, plate-reader
fiValidateAccess  L58840-58845  function
fiValidateVisit  L58846-58869  function
fiValidateDoc  L58870-58916  function  calls: fiValidateEquipment, fiValidateAccess, fiValidateVoiceNotes, fiValidateVisit, fiValidateLayout, fiWoValidateGroups  tests: fi-duplicate-check, fi-electrical-panel, fi-field-inspection, fi-multi-unit-building (+4)
fiPhotoIds  L58917-58925  function  tests: fi-compare, fi-round2
fiFingerprint  L58926-58931  function  tests: fi-field-inspection
fiTradeRollup  L58932-58945  function  calls: fiSeverityRank  tests: fi-field-inspection
fiPublishChecks  L58947-58969  function  calls: fiPhotoIds, fiBlankEquipment, fiFingerprint  tests: fi-field-inspection, fi-multi-unit-building, fi-visit-bookings
fiBuildStructurePrompt  L58970-58973  function  calls: fiStr  tests: fi-field-inspection
fiBuildSummaryPrompt  L58987-58994  function  calls: fiStr
fiNormalizeSummary  L58996-59005  function  calls: fiClean
fiHtmlEsc  L59006-59006  function
fiBrandContactLine  L59007-59010  function  tests: fi-round2
fiBuildEmail  L59011-59016  function  calls: fiHtmlEsc, fiBrandContactLine  tests: fi-round2
fiEnsureTabs  L59019-59034  function async  tabs: FI_Brands  calls: sheetsRequest, ensureColumns, fiReadFresh, fiWriteRow  tests: fi-compare, fi-photo-quota
fiReadFresh  L59040-59047  function async  calls: invalidateTabCache, sheetsRequest  tests: fi-compare, fi-full-size-photos, fi-photo-quota, plate-reader
fiWriteRow  L59048-59053  function async  calls: sheetsRequest, col  tests: fi-billed-collapse, fi-compare, fi-photo-quota
fiFindInspection  L59054-59058  function async  calls: fiReadFresh  tests: fi-compare, fi-photo-quota, fi-wo-convert, plate-reader
fiInspCacheDrop  L59065-59065  function  tests: fi-photo-quota
fiFindInspectionForPhoto  L59066-59076  function async  calls: fiFindInspection  tests: fi-photo-quota
fiBrandOut  L59077-59081  function
fiResolveBrand  L59082-59090  function async  tabs: FI_Brands  calls: fiReadFresh, fiBrandOut
fiInspHeaderOut  L59091-59093  function  tests: fi-report-public-keys
fiReportHeaderOut  L59097-59099  function  tests: fi-report-public-keys
fiDupKey  L59103-59107  function  tests: fi-billed-collapse, fi-compare
fiBilledInspectionIds  L59109-59117  function  tests: fi-billed-collapse
fiList  L59118-59128  function async  tabs: FI_Brands, Insp_Bookings  calls: fiEnsureTabs, fiReadFresh, fiBilledInspectionIds, fetchTab, fiInspHeaderOut, fiBrandOut, json  tests: fi-field-inspection, fi-report-public-keys, fi-round2, fi-urgent-send (+1)
fiPhotoSizes  L59130-59141  function async  tabs: FI_Photos  calls: fiErr, fiEnsureTabs, fiReadFresh, json  tests: fi-duplicate-check
fiAreaKey  L59145-59145  function  tests: fi-compare
fiCompareSide  L59146-59156  function  tests: fi-compare
fiCompareDocs  L59157-59177  function  calls: fiAreaKey, fiCompareSide  tests: fi-compare
fiCompare  L59179-59204  function async  tabs: FI_Photos  calls: fiErr, fiEnsureTabs, fiFindInspection, fiJoinRow, fiDupKey, fiReadFresh, fiPhotoIds, fiCompareDocs, json  tests: fi-compare
fiGetInspection  L59205-59214  function async  calls: fiErr, fiEnsureTabs, fiFindInspection, fiJoinRow, json, fiInspHeaderOut  tests: fi-contractor-wording, fi-field-inspection, fi-report-public-keys, fi-round3 (+1)
fiPublicDocKey  L59216-59219  function
fiOnlyPhoneMarksChanged  L59220-59223  function  calls: fiPublicDocKey  tests: fi-urgent-send
fiSave  L59224-59277  function async  tabs: FI_Brands  calls: fiErr, fiValidateDoc, fiSerialize, fiEnsureTabs, fiFindInspection, fiStr, fiReadFresh, fiSha256, fiOnlyPhoneMarksChanged, fiJoinRow, fiChunk, inspRandToken (+3)  tests: fi-attach-drive-originals, fi-contractor-wording, fi-field-inspection, fi-full-size-photos (+8)
fiTabMissingError  L59282-59282  function
fiPhotoUpload  L59283-59341  function async  tabs: FI_Photos  calls: fiErr, fiPhotoUploadOriginal, fiFindInspectionForPhoto, fiReadFresh, fiTabMissingError, fiEnsureTabs, json, getAccessToken, fiInspectionFolder, sheetsQuotaBusyError, fiDriveSharedRoot, uploadFileToDrive (+6)  tests: fi-attach-drive-originals, fi-field-inspection, fi-full-size-photos, fi-photo-quota (+1)
fiPhotoUploadOriginal  L59347-59391  function async  tabs: FI_Photos  calls: fiFindInspectionForPhoto, fiReadFresh, fiTabMissingError, fiEnsureTabs, fiErr, ensureColumns, json, getAccessToken, fiInspectionFolder, sheetsQuotaBusyError, fiDriveSharedRoot, uploadFileToDrive (+6)  tests: fi-full-size-photos, fi-photo-quota
fiViewPhotoMap  L59399-59403  function
fiViewCacheSet  L59404-59408  function  calls: fiViewPhotoMap
fiViewCacheDropInsp  L59409-59409  function
fiViewLoad  L59410-59422  function async  tabs: FI_Photos  calls: fiReadFresh, fiViewCacheSet
fiViewLookup  L59423-59432  function async  calls: fiViewLoad
fiPhotoView  L59433-59451  function async  calls: fiErr, fiViewLookup, getAccessToken, get  tests: fi-field-inspection, fi-full-size-photos
fiReport  L59452-59486  function async  tabs: FI_Photos, Insp_Bookings  calls: fiErr, fiEnsureTabs, fiReadFresh, fiIsAdmin, fiJoinRow, fiResolveBrand, fetchTab, insbNormWO, insbFail, fiPhotoIds, fiViewCacheSet, fiViewPhotoMap (+5)  tests: fi-attach-drive-originals, fi-billing-card, fi-contractor-wording, fi-field-inspection (+5)
fiStructure  L59487-59501  function async  calls: fiStr, fiErr, routeAI, fiBuildStructurePrompt, aiCreditIsPausedError, fiExtractJson, fiNormalizeIssues, json, fiClean  tests: fi-billing-card, fi-contractor-wording, fi-field-inspection
fiSummarize  L59502-59514  function async  calls: fiValidateDoc, fiErr, fiTradeRollup, json, fiFingerprint, routeAI, fiBuildSummaryPrompt, aiCreditIsPausedError, fiNormalizeSummary, fiExtractJson  tests: fi-contractor-wording, fi-field-inspection
fiPublish  L59515-59542  function async  tabs: FI_Photos  calls: fiErr, fiEnsureTabs, fiFindInspection, fiWriteRow, json, fiJoinRow, fiReadFresh, fiPublishChecks, plateEnqueueSafe  tests: fi-contractor-wording, fi-field-inspection, fi-report-public-keys, fi-round2 (+4)
fiBrandSave  L59543-59585  function async  tabs: FI_Brands  calls: fiStr, fiErr, hex, fiEnsureTabs, fiReadFresh, inspRandToken, fiSafeUrl, fiWriteRow, json, fiBrandOut  tests: fi-field-inspection, fi-round2
fiEmailReport  L59586-59606  function async  calls: fiErr, fiEnsureTabs, fiFindInspection, fiResolveBrand, fiBuildEmail, fiStr, json, gmailSendEmail, fiReadFresh, fiWriteRow, inspRandToken  tests: fi-field-inspection
fiUrgentTextWindow  L59614-59617  function  tests: fi-urgent-send
fiUrgentCollect  L59618-59627  function  tests: fi-urgent-send
fiUrgentFirstName  L59628-59628  function
fiUrgentAddress  L59629-59629  function
fiUrgentPhotoLine  L59631-59634  function
fiBuildUrgentEmail  L59635-59647  function  calls: fiUrgentAddress, fiHtmlEsc, fiUrgentPhotoLine
fiUrgentSmsBody  L59648-59652  function  tests: fi-urgent-send
fiUrgentSend  L59653-59761  function async  tabs: FI_Photos  calls: fiErr, fiStr, fiEnsureTabs, fiFindInspection, fiJoinRow, fiUrgentCollect, emailOk, normalizePhone, fiUrgentFirstName, fiReadFresh, fiBuildUrgentEmail, fiUrgentTextWindow (+8)  tests: fi-urgent-send
fiEquipFields  L59781-59781  function  tests: asset-registry, asset-seed-delivery, asset-warranty, fi-round2 (+1)
fiEquipMax  L59782-59782  function  tests: asset-registry, asset-seed-delivery, asset-warranty, plate-reader
fiNormalizeEquipment  L59784-59800  function  calls: fiEquipFields, fiEquipMax  tests: asset-registry, asset-seed-delivery, asset-warranty, fi-contractor-wording (+3)
fiEquipHasInfo  L59803-59808  function  calls: fiEquipFields
fiBlankEquipment  L59809-59813  function  calls: fiEquipHasInfo
fiValidateLayout  L59816-59828  function
fiValidateEquipment  L59829-59847  function  calls: fiEquipFields, fiEquipMax  tests: fi-round2
fiValidateVoiceNotes  L59848-59856  function
fiSafeUrl  L59860-59872  function  tests: fi-round2
fiDecodeEntities  L59873-59875  function
fiAttrs  L59876-59880  function  calls: fiDecodeEntities
fiNormHex  L59881-59888  function
fiRgb  L59889-59889  function
fiLuminance  L59890-59890  function  calls: fiRgb
fiIsNeutral  L59891-59891  function  calls: fiRgb
fiColorDist  L59892-59892  function  calls: fiRgb
fiResolveUrl  L59893-59893  function
fiLdNodes  L59894-59899  function
fiParseBrandHtml  L59901-59945  function  calls: fiAttrs, fiLdNodes, fiDecodeEntities, fiStr, fiResolveUrl, fiNormHex  tests: fi-round2
fiColorsFromCss  L59947-59955  function  calls: fiNormHex, fiIsNeutral  tests: fi-round2
fiPickBrandColors  L59957-59962  function  calls: fiLuminance, fiColorDist  tests: fi-round2
fiSniffImage  L59963-59972  function  tests: fi-round2
fiFetchLimited  L59974-60000  function async  calls: fiResolveUrl, fiSafeUrl
fiBrandScrape  L60001-60036  function async  calls: fiSafeUrl, fiErr, fiFetchLimited, fiParseBrandHtml, fiColorsFromCss, fiPickBrandColors, fiSniffImage, bytesToB64, json  tests: fi-round2
fiTypeSlug  L60107-60107  function
fiTypeSeedRecords  L60108-60113  function  calls: fiTypeSlug
fiTypeAreas  L60114-60118  function  calls: fiStr
fiTypeOut  L60119-60121  function  calls: fiTypeAreas, fiContractorize  tests: fi-contractor-wording
fiTypeClean  L60123-60131  function  calls: fiStr, fiTypeAreas
fiTypesLoad  L60132-60142  function async  tabs: FI_Issue_Types  calls: fiEnsureTabs, fiReadFresh, fiTypeSeedRecords, sheetsRequest
fiTypesList  L60143-60147  function async  calls: fiTypesLoad, fiTypeOut, json  tests: fi-contractor-wording, fi-round2
fiTypesSave  L60148-60167  function async  tabs: FI_Issue_Types  calls: fiTypeClean, fiErr, fiTypesLoad, fiTypeOut, fiTypeSlug, inspRandToken, fiWriteRow, fiReadFresh, json  tests: fi-round2
fiTypesTouch  L60169-60203  function async  tabs: FI_Issue_Types  calls: fiErr, fiTypesLoad, fiTypeClean, fiWriteRow, fiTypeSlug, inspRandToken, fiReadFresh, json  tests: fi-round2
fiAudioMime  L60209-60222  function  tests: fi-round2
fiGeminiTranscribe  L60223-60242  function async  calls: bytesToB64
fiTranscribeFinish  L60243-60257  function async  calls: fiErr, fiGeminiTranscribe, logTelemetry, json, fiStr
fiTranscribe  L60259-60263  function async  calls: fiAudioMime, fiTranscribeFinish  tests: fi-round2
fiTranscribeJson  L60265-60286  function async  calls: fiErr, fiTranscribeFinish, fiAudioMime, getAccessToken, fiStr  tests: fi-round2
fiRouteUnits  L60307-60310  function  calls: fiStr  tests: fi-multi-unit-building, selftest-ai-eval
fiRouteUnitBlock  L60311-60323  function  calls: fiStr  tests: selftest-ai-eval
fiBuildRoutePrompt  L60324-60332  function  calls: fiRouteUnits, fiStr, fiRouteUnitBlock  tests: fi-electrical-panel, fi-multi-unit-building, fi-round2, selftest-ai-eval
fiNormalizeRoute  L60334-60365  function  calls: fiStr, fiNormalizeIssue, fiNormalizeEquipment  tests: fi-multi-unit-building, fi-round2
fiRouteNotes  L60366-60381  function async  calls: fiErr, fiTypesLoad, fiTypeOut, routeAI, fiBuildRoutePrompt, aiCreditIsPausedError, fiNormalizeRoute, fiExtractJson, fiRouteUnits, json  tests: fi-round2
fiReadLabel  L60385-60409  function async  tabs: FI_Photos  calls: fiErr, fiEnsureTabs, fiReadFresh, getAccessToken, routeAI, bytesToB64, aiCreditIsPausedError, fiExtractJson, fiNormalizeEquipment, json  tests: asset-registry, fi-electrical-panel, fi-round2
fiOwnerName  L60413-60417  function  tests: fi-round3
fiNormName  L60418-60420  function  tests: fi-round3
fiStreetOf  L60421-60421  function  tests: fi-round3
fiFolderSafe  L60422-60422  function  tests: fi-round3
fiInspFolderName  L60424-60428  function  tests: fi-round3
fiDirectory  L60430-60443  function async  tabs: Owners, Properties, Units  calls: fetchTab, fiOwnerName, json  tests: fi-round3
fiPropertyCreate  L60445-60500  function async  tabs: Owners, Properties, Units  calls: fiStr, fiErr, findSimilarProperties, fetchTab, fiNormName, fiOwnerName, ensureColumns, addOwnerWithQBSync, fiReadFresh, addRow, ownerOnboardInferMarket, unitAddWithDupeCheck (+1)  tests: fi-round3
fiBookingAddrParts  L60506-60509  function
fiBookingLabel  L60510-60510  function
fiBookingOwnerRow  L60512-60519  function  calls: fiNormName, fiOwnerName
fiBookingPropMatches  L60520-60526  function  calls: qbNormAddress  tests: fi-premier-repair
fiBookingOut  L60527-60539  function  calls: fiBookingAddrParts, fiBookingOwnerRow, fiBookingPropMatches, inspFmtEt, inspFmtEtTime, fiBookingLabel, inspSizeText, fiOwnerName
fiBookings  L60540-60554  function async  tabs: Insp_Bookings, Insp_Customers, Owners, Properties  calls: inspEnsureTabsOnce, fiEnsureTabs, fiReadFresh, fetchTab, inspEtDate, fiDupKey, json, fiBookingOut  tests: fi-billed-collapse, fi-premier-repair, fi-visit-bookings
fiBookingStart  L60555-60588  function async  tabs: Insp_Bookings, Insp_Customers, Owners, Properties  calls: fiErr, inspEnsureTabsOnce, fiEnsureTabs, fiReadFresh, fiFindInspection, fetchTab, fiBookingOwnerRow, fiBookingAddrParts, fiBookingPropMatches, fiPropertyCreate, updateRowVerified, fiBookingOut (+1)  tests: fi-visit-bookings
fiPremierRepair  L60594-60681  function async  tabs: Insp_Bookings, Insp_Customers, Owners, Properties  calls: fiErr, inspEnsureTabsOnce, fiEnsureTabs, fiReadFresh, logTelemetry, json, updateRowVerified, normalizePhone, fiFindInspection, fiBookingAddrParts, qbNormAddress, fiStreetOf (+7)  tests: fi-premier-repair
fiRewordPrompt  L60685-60685  function  tests: selftest-ai-eval
fiReword  L60686-60695  function async  calls: fiStr, fiErr, routeAI, fiRewordPrompt, aiCreditIsPausedError, fiExtractJson, fiClean, json  tests: fi-visit-bookings
fiBridgeDrive  L60710-60717  function async
fiBridgeList  L60718-60728  function async  calls: fiBridgeDrive
fiBridgeContext  L60730-60751  function async  tabs: FI_Photos  calls: fiFindInspection, fiErr, getAccessToken, fiDriveSharedRoot, fiBridgeDrive, fiBridgeList, fiReadFresh, ensureColumns
