# worker-15 - worker.js lines 54197-57237
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

shiftTestSeed  L54197-54226  function async  tabs: Insp_Bookings, Insp_Customers  calls: isStaging, json, inspEnsureTabsOnce, fetchTab, addRow, inspRandToken, invalidateTabCache, inspEtWallToMs, inspEtDate, inspFmtEtTime, shiftRouteErr  tests: appointment-shift
inspOpenBlocksList  L54229-54241  function async  tabs: Insp_Open_Blocks  calls: fetchTab, isMissingTabError, json, inspDefaultBookByHours, fetchConfig, inspStrStatus, inspEtDate, inspBlockExpiryMs, inspFmtEt, inspStrDayInfo
inspOpenBlockAdd  L54242-54280  function async  tabs: Insp_Open_Blocks  calls: json, inspParseHHMM, inspEtDate, inspEtWallToMs, ensureInspTabs, fetchConfig, inspDefaultBookByHours, addRow, inspBlockExpiryMs, inspFmtEt, inspStrStatus, inspStrDayInfo (+1)
inspReopenCloseTime  L54295-54318  function  calls: inspBlockWindowEndMs, inspEtWallToMs, inspAddDays, inspEtDate, inspEtMinutes, inspFmtEt  tests: insp-reopen-block
inspReopenMessage  L54320-54329  function  calls: inspEtWallToMs, inspBlockWindowEndMs, inspFmtEtTime, inspFmtEt, esc  tests: insp-reopen-block
inspReopenRecipients  L54332-54338  function  calls: inspEtDate  tests: insp-reopen-block
inspOpenBlockReopen  L54339-54422  function async  tabs: Insp_Bookings, Insp_Customers, Insp_Open_Blocks  calls: json, fetchTab, fetchConfig, inspDefaultBookByHours, inspBlockExpiryMs, inspStrStatus, isMissingTabError, inspReopenRecipients, inspReopenCloseTime, inspFmtEt, inspReopenMessage, ensureInspTabs (+6)  tests: insp-reopen-block
inspBookingsList  L54423-54428  function async  tabs: Insp_Bookings  calls: fetchTab, isMissingTabError, json
inspBookingAdminDecide  L54429-54431  function async  calls: inspBookingDecide, inspHandleErr
inspBookingAdminCancel  L54432-54440  function async  tabs: Insp_Bookings  calls: fetchTab, json, inspFinishBooking, inspHandleErr
inspCustomerKeyPickup  L54443-54462  function async  tabs: Insp_Customers  calls: json, ensureInspTabs, fetchTab, inspGeocode, updateRow, inspHandleErr  tests: insp-booking
inspBookLinkEnsure  L54463-54471  function async  tabs: Insp_Customers  calls: json, ensureInspTabs, fetchTab, inspRandToken, updateRow, inspBookUrl
inspCalendarTest  L54474-54511  function async  calls: fetchConfig, inspCalendarId, strCalAs, inspCalStaged, getCalendarAccessToken, inspCalListEvents, inspCalFetch, inspGeocode, inspRouteMatrix, json  tests: str-cal-impersonate
fiRoute  L54544-54557  function async  calls: sheetsQuotaBusyError, logTelemetry, fiErr  tests: fi-attach-drive-originals, fi-billing-card, fi-duplicate-check, fi-field-inspection (+6)
fiErr  L54558-54558  function  calls: json  tests: asset-outlook, asset-recall, asset-registry, asset-seed-delivery (+4)
fiStr  L54559-54559  function  tests: asset-registry, asset-seed-delivery, asset-warranty, selftest-ai-eval
fiContractorize  L54570-54596  function  calls: plural  tests: asset-registry, asset-seed-delivery, asset-warranty, fi-contractor-wording
fiClean  L54597-54597  function  calls: fiContractorize, fiStr  tests: asset-registry, asset-seed-delivery, asset-warranty
fiScrubDocForReport  L54599-54617  function  calls: fiEquipHasInfo, fiContractorize  tests: fi-multi-unit-building, fi-urgent-send, fi-wo-convert
fiIsAdmin  L54618-54623  function  calls: isStaging  tests: fi-field-inspection
fiSha256  L54624-54627  function async
fiSerialize  L54629-54629  function  tests: fi-field-inspection
fiChunk  L54630-54630  function  tests: fi-field-inspection
fiJoinRow  L54631-54631  function  tests: fi-compare, fi-premier-repair, fi-wo-convert
fiSeverityRank  L54632-54632  function
fiNormalizeIssue  L54635-54655  function  calls: fiClean, fiStr  tests: fi-contractor-wording, fi-field-inspection, fi-round2
fiNormalizeIssues  L54656-54661  function  calls: fiNormalizeIssue  tests: fi-field-inspection
fiExtractJson  L54662-54668  function  tests: asset-registry, asset-seed-delivery, fi-field-inspection
fiValidateAccess  L54672-54677  function
fiValidateVisit  L54678-54701  function
fiValidateDoc  L54702-54748  function  calls: fiValidateEquipment, fiValidateAccess, fiValidateVoiceNotes, fiValidateVisit, fiValidateLayout, fiWoValidateGroups  tests: fi-duplicate-check, fi-electrical-panel, fi-field-inspection, fi-multi-unit-building (+4)
fiPhotoIds  L54749-54757  function  tests: fi-compare, fi-round2
fiFingerprint  L54758-54763  function  tests: fi-field-inspection
fiTradeRollup  L54764-54777  function  calls: fiSeverityRank  tests: fi-field-inspection
fiPublishChecks  L54779-54801  function  calls: fiPhotoIds, fiBlankEquipment, fiFingerprint  tests: fi-field-inspection, fi-multi-unit-building, fi-visit-bookings
fiBuildStructurePrompt  L54802-54805  function  calls: fiStr  tests: fi-field-inspection
fiBuildSummaryPrompt  L54819-54826  function  calls: fiStr
fiNormalizeSummary  L54828-54837  function  calls: fiClean
fiHtmlEsc  L54838-54838  function
fiBrandContactLine  L54839-54842  function  tests: fi-round2
fiBuildEmail  L54843-54848  function  calls: fiHtmlEsc, fiBrandContactLine  tests: fi-round2
fiEnsureTabs  L54851-54866  function async  tabs: FI_Brands  calls: sheetsRequest, ensureColumns, fiReadFresh, fiWriteRow  tests: fi-compare, fi-photo-quota
fiReadFresh  L54872-54879  function async  calls: invalidateTabCache, sheetsRequest  tests: fi-compare, fi-full-size-photos, fi-photo-quota
fiWriteRow  L54880-54885  function async  calls: sheetsRequest, col  tests: fi-billed-collapse, fi-compare, fi-photo-quota
fiFindInspection  L54886-54890  function async  calls: fiReadFresh  tests: fi-compare, fi-photo-quota, fi-wo-convert
fiInspCacheDrop  L54897-54897  function  tests: fi-photo-quota
fiFindInspectionForPhoto  L54898-54908  function async  calls: fiFindInspection  tests: fi-photo-quota
fiBrandOut  L54909-54913  function
fiResolveBrand  L54914-54922  function async  tabs: FI_Brands  calls: fiReadFresh, fiBrandOut
fiInspHeaderOut  L54923-54925  function
fiDupKey  L54929-54933  function  tests: fi-billed-collapse, fi-compare
fiBilledInspectionIds  L54935-54943  function  tests: fi-billed-collapse
fiList  L54944-54954  function async  tabs: FI_Brands, Insp_Bookings  calls: fiEnsureTabs, fiReadFresh, fiBilledInspectionIds, fetchTab, fiInspHeaderOut, fiBrandOut, json  tests: fi-field-inspection, fi-round2, fi-urgent-send, fi-wo-convert
fiPhotoSizes  L54956-54967  function async  tabs: FI_Photos  calls: fiErr, fiEnsureTabs, fiReadFresh, json  tests: fi-duplicate-check
fiAreaKey  L54971-54971  function  tests: fi-compare
fiCompareSide  L54972-54982  function  tests: fi-compare
fiCompareDocs  L54983-55003  function  calls: fiAreaKey, fiCompareSide  tests: fi-compare
fiCompare  L55005-55030  function async  tabs: FI_Photos  calls: fiErr, fiEnsureTabs, fiFindInspection, fiJoinRow, fiDupKey, fiReadFresh, fiPhotoIds, fiCompareDocs, json  tests: fi-compare
fiGetInspection  L55031-55040  function async  calls: fiErr, fiEnsureTabs, fiFindInspection, fiJoinRow, json, fiInspHeaderOut  tests: fi-contractor-wording, fi-field-inspection, fi-round3, fi-visit-bookings
fiPublicDocKey  L55042-55045  function
fiOnlyPhoneMarksChanged  L55046-55049  function  calls: fiPublicDocKey  tests: fi-urgent-send
fiSave  L55050-55103  function async  tabs: FI_Brands  calls: fiErr, fiValidateDoc, fiSerialize, fiEnsureTabs, fiFindInspection, fiStr, fiReadFresh, fiSha256, fiOnlyPhoneMarksChanged, fiJoinRow, fiChunk, inspRandToken (+3)  tests: fi-attach-drive-originals, fi-contractor-wording, fi-field-inspection, fi-full-size-photos (+7)
fiTabMissingError  L55108-55108  function
fiPhotoUpload  L55109-55167  function async  tabs: FI_Photos  calls: fiErr, fiPhotoUploadOriginal, fiFindInspectionForPhoto, fiReadFresh, fiTabMissingError, fiEnsureTabs, json, getAccessToken, fiInspectionFolder, sheetsQuotaBusyError, fiDriveSharedRoot, uploadFileToDrive (+6)  tests: fi-attach-drive-originals, fi-field-inspection, fi-full-size-photos, fi-photo-quota (+1)
fiPhotoUploadOriginal  L55173-55217  function async  tabs: FI_Photos  calls: fiFindInspectionForPhoto, fiReadFresh, fiTabMissingError, fiEnsureTabs, fiErr, ensureColumns, json, getAccessToken, fiInspectionFolder, sheetsQuotaBusyError, fiDriveSharedRoot, uploadFileToDrive (+6)  tests: fi-full-size-photos, fi-photo-quota
fiViewPhotoMap  L55225-55229  function
fiViewCacheSet  L55230-55234  function  calls: fiViewPhotoMap
fiViewCacheDropInsp  L55235-55235  function
fiViewLoad  L55236-55248  function async  tabs: FI_Photos  calls: fiReadFresh, fiViewCacheSet
fiViewLookup  L55249-55258  function async  calls: fiViewLoad
fiPhotoView  L55259-55277  function async  calls: fiErr, fiViewLookup, getAccessToken, get  tests: fi-field-inspection, fi-full-size-photos
fiReport  L55278-55312  function async  tabs: FI_Photos, Insp_Bookings  calls: fiErr, fiEnsureTabs, fiReadFresh, fiIsAdmin, fiJoinRow, fiResolveBrand, fetchTab, insbNormWO, insbFail, fiPhotoIds, fiViewCacheSet, fiViewPhotoMap (+5)  tests: fi-attach-drive-originals, fi-billing-card, fi-contractor-wording, fi-field-inspection (+4)
fiStructure  L55313-55327  function async  calls: fiStr, fiErr, routeAI, fiBuildStructurePrompt, aiCreditIsPausedError, fiExtractJson, fiNormalizeIssues, json, fiClean  tests: fi-billing-card, fi-contractor-wording, fi-field-inspection
fiSummarize  L55328-55340  function async  calls: fiValidateDoc, fiErr, fiTradeRollup, json, fiFingerprint, routeAI, fiBuildSummaryPrompt, aiCreditIsPausedError, fiNormalizeSummary, fiExtractJson  tests: fi-contractor-wording, fi-field-inspection
fiPublish  L55341-55367  function async  tabs: FI_Photos  calls: fiErr, fiEnsureTabs, fiFindInspection, fiWriteRow, json, fiJoinRow, fiReadFresh, fiPublishChecks  tests: fi-contractor-wording, fi-field-inspection, fi-round2, fi-round3 (+2)
fiBrandSave  L55368-55410  function async  tabs: FI_Brands  calls: fiStr, fiErr, hex, fiEnsureTabs, fiReadFresh, inspRandToken, fiSafeUrl, fiWriteRow, json, fiBrandOut  tests: fi-field-inspection, fi-round2
fiEmailReport  L55411-55431  function async  calls: fiErr, fiEnsureTabs, fiFindInspection, fiResolveBrand, fiBuildEmail, fiStr, json, gmailSendEmail, fiReadFresh, fiWriteRow, inspRandToken  tests: fi-field-inspection
fiUrgentTextWindow  L55439-55442  function  tests: fi-urgent-send
fiUrgentCollect  L55443-55452  function  tests: fi-urgent-send
fiUrgentFirstName  L55453-55453  function
fiUrgentAddress  L55454-55454  function
fiUrgentPhotoLine  L55456-55459  function
fiBuildUrgentEmail  L55460-55472  function  calls: fiUrgentAddress, fiHtmlEsc, fiUrgentPhotoLine
fiUrgentSmsBody  L55473-55477  function  tests: fi-urgent-send
fiUrgentSend  L55478-55586  function async  tabs: FI_Photos  calls: fiErr, fiStr, fiEnsureTabs, fiFindInspection, fiJoinRow, fiUrgentCollect, emailOk, normalizePhone, fiUrgentFirstName, fiReadFresh, fiBuildUrgentEmail, fiUrgentTextWindow (+8)  tests: fi-urgent-send
fiEquipFields  L55606-55606  function  tests: asset-registry, asset-seed-delivery, asset-warranty, fi-round2
fiEquipMax  L55607-55607  function  tests: asset-registry, asset-seed-delivery, asset-warranty
fiNormalizeEquipment  L55609-55625  function  calls: fiEquipFields, fiEquipMax  tests: asset-registry, asset-seed-delivery, asset-warranty, fi-contractor-wording (+2)
fiEquipHasInfo  L55628-55633  function  calls: fiEquipFields
fiBlankEquipment  L55634-55638  function  calls: fiEquipHasInfo
fiValidateLayout  L55641-55653  function
fiValidateEquipment  L55654-55672  function  calls: fiEquipFields, fiEquipMax  tests: fi-round2
fiValidateVoiceNotes  L55673-55681  function
fiSafeUrl  L55685-55697  function  tests: fi-round2
fiDecodeEntities  L55698-55700  function
fiAttrs  L55701-55705  function  calls: fiDecodeEntities
fiNormHex  L55706-55713  function
fiRgb  L55714-55714  function
fiLuminance  L55715-55715  function  calls: fiRgb
fiIsNeutral  L55716-55716  function  calls: fiRgb
fiColorDist  L55717-55717  function  calls: fiRgb
fiResolveUrl  L55718-55718  function
fiLdNodes  L55719-55724  function
fiParseBrandHtml  L55726-55770  function  calls: fiAttrs, fiLdNodes, fiDecodeEntities, fiStr, fiResolveUrl, fiNormHex  tests: fi-round2
fiColorsFromCss  L55772-55780  function  calls: fiNormHex, fiIsNeutral  tests: fi-round2
fiPickBrandColors  L55782-55787  function  calls: fiLuminance, fiColorDist  tests: fi-round2
fiSniffImage  L55788-55797  function  tests: fi-round2
fiFetchLimited  L55799-55825  function async  calls: fiResolveUrl, fiSafeUrl
fiBrandScrape  L55826-55861  function async  calls: fiSafeUrl, fiErr, fiFetchLimited, fiParseBrandHtml, fiColorsFromCss, fiPickBrandColors, fiSniffImage, bytesToB64, json  tests: fi-round2
fiTypeSlug  L55932-55932  function
fiTypeSeedRecords  L55933-55938  function  calls: fiTypeSlug
fiTypeAreas  L55939-55943  function  calls: fiStr
fiTypeOut  L55944-55946  function  calls: fiTypeAreas, fiContractorize  tests: fi-contractor-wording
fiTypeClean  L55948-55956  function  calls: fiStr, fiTypeAreas
fiTypesLoad  L55957-55967  function async  tabs: FI_Issue_Types  calls: fiEnsureTabs, fiReadFresh, fiTypeSeedRecords, sheetsRequest
fiTypesList  L55968-55972  function async  calls: fiTypesLoad, fiTypeOut, json  tests: fi-contractor-wording, fi-round2
fiTypesSave  L55973-55992  function async  tabs: FI_Issue_Types  calls: fiTypeClean, fiErr, fiTypesLoad, fiTypeOut, fiTypeSlug, inspRandToken, fiWriteRow, fiReadFresh, json  tests: fi-round2
fiTypesTouch  L55994-56028  function async  tabs: FI_Issue_Types  calls: fiErr, fiTypesLoad, fiTypeClean, fiWriteRow, fiTypeSlug, inspRandToken, fiReadFresh, json  tests: fi-round2
fiAudioMime  L56034-56047  function  tests: fi-round2
fiGeminiTranscribe  L56048-56067  function async  calls: bytesToB64
fiTranscribeFinish  L56068-56082  function async  calls: fiErr, fiGeminiTranscribe, logTelemetry, json, fiStr
fiTranscribe  L56084-56088  function async  calls: fiAudioMime, fiTranscribeFinish  tests: fi-round2
fiTranscribeJson  L56090-56111  function async  calls: fiErr, fiTranscribeFinish, fiAudioMime, getAccessToken, fiStr  tests: fi-round2
fiRouteUnits  L56132-56135  function  calls: fiStr  tests: fi-multi-unit-building, selftest-ai-eval
fiRouteUnitBlock  L56136-56148  function  calls: fiStr  tests: selftest-ai-eval
fiBuildRoutePrompt  L56149-56157  function  calls: fiRouteUnits, fiStr, fiRouteUnitBlock  tests: fi-electrical-panel, fi-multi-unit-building, fi-round2, selftest-ai-eval
fiNormalizeRoute  L56159-56190  function  calls: fiStr, fiNormalizeIssue, fiNormalizeEquipment  tests: fi-multi-unit-building, fi-round2
fiRouteNotes  L56191-56206  function async  calls: fiErr, fiTypesLoad, fiTypeOut, routeAI, fiBuildRoutePrompt, aiCreditIsPausedError, fiNormalizeRoute, fiExtractJson, fiRouteUnits, json  tests: fi-round2
fiReadLabel  L56210-56234  function async  tabs: FI_Photos  calls: fiErr, fiEnsureTabs, fiReadFresh, getAccessToken, routeAI, bytesToB64, aiCreditIsPausedError, fiExtractJson, fiNormalizeEquipment, json  tests: asset-registry, fi-electrical-panel, fi-round2
fiOwnerName  L56238-56242  function  tests: fi-round3
fiNormName  L56243-56245  function  tests: fi-round3
fiStreetOf  L56246-56246  function  tests: fi-round3
fiFolderSafe  L56247-56247  function  tests: fi-round3
fiInspFolderName  L56249-56253  function  tests: fi-round3
fiDirectory  L56255-56268  function async  tabs: Owners, Properties, Units  calls: fetchTab, fiOwnerName, json  tests: fi-round3
fiPropertyCreate  L56270-56325  function async  tabs: Owners, Properties, Units  calls: fiStr, fiErr, findSimilarProperties, fetchTab, fiNormName, fiOwnerName, ensureColumns, addOwnerWithQBSync, fiReadFresh, addRow, ownerOnboardInferMarket, unitAddWithDupeCheck (+1)  tests: fi-round3
fiBookingAddrParts  L56331-56334  function
fiBookingLabel  L56335-56335  function
fiBookingOwnerRow  L56337-56344  function  calls: fiNormName, fiOwnerName
fiBookingPropMatches  L56345-56351  function  calls: qbNormAddress  tests: fi-premier-repair
fiBookingOut  L56352-56364  function  calls: fiBookingAddrParts, fiBookingOwnerRow, fiBookingPropMatches, inspFmtEt, inspFmtEtTime, fiBookingLabel, inspSizeText, fiOwnerName
fiBookings  L56365-56379  function async  tabs: Insp_Bookings, Insp_Customers, Owners, Properties  calls: inspEnsureTabsOnce, fiEnsureTabs, fiReadFresh, fetchTab, inspEtDate, fiDupKey, json, fiBookingOut  tests: fi-billed-collapse, fi-premier-repair, fi-visit-bookings
fiBookingStart  L56380-56413  function async  tabs: Insp_Bookings, Insp_Customers, Owners, Properties  calls: fiErr, inspEnsureTabsOnce, fiEnsureTabs, fiReadFresh, fiFindInspection, fetchTab, fiBookingOwnerRow, fiBookingAddrParts, fiBookingPropMatches, fiPropertyCreate, updateRowVerified, fiBookingOut (+1)  tests: fi-visit-bookings
fiPremierRepair  L56419-56506  function async  tabs: Insp_Bookings, Insp_Customers, Owners, Properties  calls: fiErr, inspEnsureTabsOnce, fiEnsureTabs, fiReadFresh, logTelemetry, json, updateRowVerified, normalizePhone, fiFindInspection, fiBookingAddrParts, qbNormAddress, fiStreetOf (+7)  tests: fi-premier-repair
fiRewordPrompt  L56510-56510  function  tests: selftest-ai-eval
fiReword  L56511-56520  function async  calls: fiStr, fiErr, routeAI, fiRewordPrompt, aiCreditIsPausedError, fiExtractJson, fiClean, json  tests: fi-visit-bookings
fiBridgeDrive  L56535-56542  function async
fiBridgeList  L56543-56553  function async  calls: fiBridgeDrive
fiBridgeContext  L56555-56576  function async  tabs: FI_Photos  calls: fiFindInspection, fiErr, getAccessToken, fiDriveSharedRoot, fiBridgeDrive, fiBridgeList, fiReadFresh, ensureColumns
fiOrigBridge  L56577-56666  function async  tabs: FI_Photos  calls: fiErr, fiBridgeContext, json, bytesToB64, fiBridgeList, fiBridgeDrive, fiReadFresh, col, sheetsRequest, fiViewCacheDropInsp, logTelemetry  tests: fi-attach-drive-originals
fiDriveSharedRoot  L56667-56673  function async  tests: fi-attach-drive-originals
fiDriveFindFolders  L56674-56681  function async
fiDriveEnsureFolder  L56683-56691  function async  calls: fiDriveFindFolders
fiDriveChildIds  L56692-56703  function async
fiWriteCells  L56704-56710  function async  calls: sheetsRequest, col
fiInspectionFolder  L56712-56736  function async  calls: fiJoinRow, fiFolderSafe, fiStreetOf, fiDriveSharedRoot, fiDriveEnsureFolder, fiReadFresh, fiInspFolderName, fiDriveFindFolders, fiWriteCells, fiFindInspection
fiFolderOrganize  L56738-56771  function async  tabs: FI_Photos  calls: fiErr, fiEnsureTabs, fiFindInspection, getAccessToken, fiInspectionFolder, fiReadFresh, fiDriveChildIds, fiDriveSharedRoot, json  tests: fi-round3
fiWoValidateGroups  L56780-56794  function
fiWoCollect  L56797-56806  function  tests: fi-wo-convert
fiWoUniqueTitle  L56807-56811  function  calls: fiStr
fiWoAutoGroups  L56814-56828  function  calls: fiWoUniqueTitle  tests: fi-wo-convert
fiWoSevPriority  L56829-56829  function
fiWoBuildPayload  L56831-56856  function  calls: looksLikeAccessDetail, fiStr, fiWoSevPriority  tests: fi-wo-convert
fiWoVendors  L56858-56861  function async  tabs: Vendors  calls: fetchTab, json  tests: fi-wo-convert
fiWoLoad  L56862-56874  function async  calls: fiErr, fiEnsureTabs, fiFindInspection, fiJoinRow
fiWoReadJson  L56875-56875  function async
fiWoPlan  L56876-56905  function async  tabs: FI_Photos, Vendors, Work_Orders  calls: fiWoLoad, fiWoCollect, fiWoAutoGroups, fiErr, json, fetchTab, fiReadFresh, fiWoBuildPayload  tests: fi-wo-convert
fiWoCreate  L56906-56968  function async  tabs: FI_Photos, Vendors, Work_Orders  calls: fiWoLoad, fiWoCollect, fiErr, ensureColumns, fetchTab, fiReadFresh, fiWoBuildPayload, fiWoReadJson, createWorkOrder, updateWOFields, assignVendor, logAttachment (+4)  tests: fi-wo-convert
assetNormSerial  L56985-56985  arrow
assetNormText  L56986-56986  arrow
assetFindDuplicate  L56988-56999  function  calls: assetNormSerial, assetNormText  tests: asset-registry
assetRoute  L57000-57010  function async  calls: sheetsQuotaBusyError, logTelemetry, fiErr  tests: asset-outlook, asset-registry, asset-seed-delivery
assetRows  L57012-57015  function async  tabs: Asset_Registry  calls: fetchTab, isMissingTabError
assetTelemetry  L57016-57019  function async  calls: logTelemetry  tests: asset-outlook
assetReadNameplate  L57020-57048  function async  calls: fiErr, routeAI, aiCreditIsPausedError, assetTelemetry, fiExtractJson, fiNormalizeEquipment, json, assetFindDuplicate, assetRows  tests: asset-registry
assetSave  L57049-57082  function async  tabs: Asset_Registry, Properties, Units  calls: fiNormalizeEquipment, fiErr, assetWarrantyInput, fetchTab, assetEnsureTab, assetFindDuplicate, assetRows, fiStr, addRow, assetTelemetry, invalidateTabCache, json  tests: asset-registry, asset-seed-delivery, asset-warranty
assetList  L57083-57089  function async  calls: assetRows, assetTelemetry, json  tests: asset-registry, asset-seed-delivery
assetEnsureTab  L57099-57102  function async  tabs: Asset_Registry  calls: ensureTab, ensureColumns
assetFromDelivery  L57104-57122  function  calls: fiNormalizeEquipment  tests: asset-seed-delivery
assetSeedFromDelivery  L57124-57158  function async  tabs: Asset_Registry, Properties, Units  calls: fetchConfig, assetFromDelivery, deliveryEtDate, fetchTab, assetRows, assetFindDuplicate, assetEnsureTab, addRow, invalidateTabCache  tests: asset-seed-delivery
assetSeedForDelivery  L57161-57191  function async  tabs: Deliveries  calls: assetTelemetry, reportFailure, invalidateTabCache, fetchTab, assetSeedFromDelivery, fail, updateRowVerified, deliveryNoteAppend  tests: asset-seed-delivery
assetSeedFromDeliveries  L57193-57220  function async  tabs: Deliveries  calls: fetchConfig, fetchTab, assetRows, isStaging, assetSeedFromDelivery, assetSeedForDelivery, assetTelemetry, json  tests: asset-seed-delivery
deliveryUpdateSeeding  L57223-57237  function async  tabs: Deliveries  calls: fetchTab, assetTelemetry, updateRow, assetSeedForDelivery  tests: asset-seed-delivery
