# worker-16 - worker.js lines 57713-60866
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

fiFindInspectionForPhoto  L57713-57723  function async  calls: fiFindInspection  tests: fi-photo-quota
fiBrandOut  L57724-57728  function
fiResolveBrand  L57729-57737  function async  tabs: FI_Brands  calls: fiReadFresh, fiBrandOut
fiInspHeaderOut  L57738-57740  function  tests: fi-report-public-keys
fiReportHeaderOut  L57744-57746  function  tests: fi-report-public-keys
fiDupKey  L57750-57754  function  tests: fi-billed-collapse, fi-compare
fiBilledInspectionIds  L57756-57764  function  tests: fi-billed-collapse
fiList  L57765-57775  function async  tabs: FI_Brands, Insp_Bookings  calls: fiEnsureTabs, fiReadFresh, fiBilledInspectionIds, fetchTab, fiInspHeaderOut, fiBrandOut, json  tests: fi-field-inspection, fi-report-public-keys, fi-round2, fi-urgent-send (+1)
fiPhotoSizes  L57777-57788  function async  tabs: FI_Photos  calls: fiErr, fiEnsureTabs, fiReadFresh, json  tests: fi-duplicate-check
fiAreaKey  L57792-57792  function  tests: fi-compare
fiCompareSide  L57793-57803  function  tests: fi-compare
fiCompareDocs  L57804-57824  function  calls: fiAreaKey, fiCompareSide  tests: fi-compare
fiCompare  L57826-57851  function async  tabs: FI_Photos  calls: fiErr, fiEnsureTabs, fiFindInspection, fiJoinRow, fiDupKey, fiReadFresh, fiPhotoIds, fiCompareDocs, json  tests: fi-compare
fiGetInspection  L57852-57861  function async  calls: fiErr, fiEnsureTabs, fiFindInspection, fiJoinRow, json, fiInspHeaderOut  tests: fi-contractor-wording, fi-field-inspection, fi-report-public-keys, fi-round3 (+1)
fiPublicDocKey  L57863-57866  function
fiOnlyPhoneMarksChanged  L57867-57870  function  calls: fiPublicDocKey  tests: fi-urgent-send
fiSave  L57871-57924  function async  tabs: FI_Brands  calls: fiErr, fiValidateDoc, fiSerialize, fiEnsureTabs, fiFindInspection, fiStr, fiReadFresh, fiSha256, fiOnlyPhoneMarksChanged, fiJoinRow, fiChunk, inspRandToken (+3)  tests: fi-attach-drive-originals, fi-contractor-wording, fi-field-inspection, fi-full-size-photos (+8)
fiTabMissingError  L57929-57929  function
fiPhotoUpload  L57930-57988  function async  tabs: FI_Photos  calls: fiErr, fiPhotoUploadOriginal, fiFindInspectionForPhoto, fiReadFresh, fiTabMissingError, fiEnsureTabs, json, getAccessToken, fiInspectionFolder, sheetsQuotaBusyError, fiDriveSharedRoot, uploadFileToDrive (+6)  tests: fi-attach-drive-originals, fi-field-inspection, fi-full-size-photos, fi-photo-quota (+1)
fiPhotoUploadOriginal  L57994-58038  function async  tabs: FI_Photos  calls: fiFindInspectionForPhoto, fiReadFresh, fiTabMissingError, fiEnsureTabs, fiErr, ensureColumns, json, getAccessToken, fiInspectionFolder, sheetsQuotaBusyError, fiDriveSharedRoot, uploadFileToDrive (+6)  tests: fi-full-size-photos, fi-photo-quota
fiViewPhotoMap  L58046-58050  function
fiViewCacheSet  L58051-58055  function  calls: fiViewPhotoMap
fiViewCacheDropInsp  L58056-58056  function
fiViewLoad  L58057-58069  function async  tabs: FI_Photos  calls: fiReadFresh, fiViewCacheSet
fiViewLookup  L58070-58079  function async  calls: fiViewLoad
fiPhotoView  L58080-58098  function async  calls: fiErr, fiViewLookup, getAccessToken, get  tests: fi-field-inspection, fi-full-size-photos
fiReport  L58099-58133  function async  tabs: FI_Photos, Insp_Bookings  calls: fiErr, fiEnsureTabs, fiReadFresh, fiIsAdmin, fiJoinRow, fiResolveBrand, fetchTab, insbNormWO, insbFail, fiPhotoIds, fiViewCacheSet, fiViewPhotoMap (+5)  tests: fi-attach-drive-originals, fi-billing-card, fi-contractor-wording, fi-field-inspection (+5)
fiStructure  L58134-58148  function async  calls: fiStr, fiErr, routeAI, fiBuildStructurePrompt, aiCreditIsPausedError, fiExtractJson, fiNormalizeIssues, json, fiClean  tests: fi-billing-card, fi-contractor-wording, fi-field-inspection
fiSummarize  L58149-58161  function async  calls: fiValidateDoc, fiErr, fiTradeRollup, json, fiFingerprint, routeAI, fiBuildSummaryPrompt, aiCreditIsPausedError, fiNormalizeSummary, fiExtractJson  tests: fi-contractor-wording, fi-field-inspection
fiPublish  L58162-58189  function async  tabs: FI_Photos  calls: fiErr, fiEnsureTabs, fiFindInspection, fiWriteRow, json, fiJoinRow, fiReadFresh, fiPublishChecks, plateEnqueueSafe  tests: fi-contractor-wording, fi-field-inspection, fi-report-public-keys, fi-round2 (+4)
fiBrandSave  L58190-58232  function async  tabs: FI_Brands  calls: fiStr, fiErr, hex, fiEnsureTabs, fiReadFresh, inspRandToken, fiSafeUrl, fiWriteRow, json, fiBrandOut  tests: fi-field-inspection, fi-round2
fiEmailReport  L58233-58253  function async  calls: fiErr, fiEnsureTabs, fiFindInspection, fiResolveBrand, fiBuildEmail, fiStr, json, gmailSendEmail, fiReadFresh, fiWriteRow, inspRandToken  tests: fi-field-inspection
fiUrgentTextWindow  L58261-58264  function  tests: fi-urgent-send
fiUrgentCollect  L58265-58274  function  tests: fi-urgent-send
fiUrgentFirstName  L58275-58275  function
fiUrgentAddress  L58276-58276  function
fiUrgentPhotoLine  L58278-58281  function
fiBuildUrgentEmail  L58282-58294  function  calls: fiUrgentAddress, fiHtmlEsc, fiUrgentPhotoLine
fiUrgentSmsBody  L58295-58299  function  tests: fi-urgent-send
fiUrgentSend  L58300-58408  function async  tabs: FI_Photos  calls: fiErr, fiStr, fiEnsureTabs, fiFindInspection, fiJoinRow, fiUrgentCollect, emailOk, normalizePhone, fiUrgentFirstName, fiReadFresh, fiBuildUrgentEmail, fiUrgentTextWindow (+8)  tests: fi-urgent-send
fiEquipFields  L58428-58428  function  tests: asset-registry, asset-seed-delivery, asset-warranty, fi-round2 (+1)
fiEquipMax  L58429-58429  function  tests: asset-registry, asset-seed-delivery, asset-warranty, plate-reader
fiNormalizeEquipment  L58431-58447  function  calls: fiEquipFields, fiEquipMax  tests: asset-registry, asset-seed-delivery, asset-warranty, fi-contractor-wording (+3)
fiEquipHasInfo  L58450-58455  function  calls: fiEquipFields
fiBlankEquipment  L58456-58460  function  calls: fiEquipHasInfo
fiValidateLayout  L58463-58475  function
fiValidateEquipment  L58476-58494  function  calls: fiEquipFields, fiEquipMax  tests: fi-round2
fiValidateVoiceNotes  L58495-58503  function
fiSafeUrl  L58507-58519  function  tests: fi-round2
fiDecodeEntities  L58520-58522  function
fiAttrs  L58523-58527  function  calls: fiDecodeEntities
fiNormHex  L58528-58535  function
fiRgb  L58536-58536  function
fiLuminance  L58537-58537  function  calls: fiRgb
fiIsNeutral  L58538-58538  function  calls: fiRgb
fiColorDist  L58539-58539  function  calls: fiRgb
fiResolveUrl  L58540-58540  function
fiLdNodes  L58541-58546  function
fiParseBrandHtml  L58548-58592  function  calls: fiAttrs, fiLdNodes, fiDecodeEntities, fiStr, fiResolveUrl, fiNormHex  tests: fi-round2
fiColorsFromCss  L58594-58602  function  calls: fiNormHex, fiIsNeutral  tests: fi-round2
fiPickBrandColors  L58604-58609  function  calls: fiLuminance, fiColorDist  tests: fi-round2
fiSniffImage  L58610-58619  function  tests: fi-round2
fiFetchLimited  L58621-58647  function async  calls: fiResolveUrl, fiSafeUrl
fiBrandScrape  L58648-58683  function async  calls: fiSafeUrl, fiErr, fiFetchLimited, fiParseBrandHtml, fiColorsFromCss, fiPickBrandColors, fiSniffImage, bytesToB64, json  tests: fi-round2
fiTypeSlug  L58754-58754  function
fiTypeSeedRecords  L58755-58760  function  calls: fiTypeSlug
fiTypeAreas  L58761-58765  function  calls: fiStr
fiTypeOut  L58766-58768  function  calls: fiTypeAreas, fiContractorize  tests: fi-contractor-wording
fiTypeClean  L58770-58778  function  calls: fiStr, fiTypeAreas
fiTypesLoad  L58779-58789  function async  tabs: FI_Issue_Types  calls: fiEnsureTabs, fiReadFresh, fiTypeSeedRecords, sheetsRequest
fiTypesList  L58790-58794  function async  calls: fiTypesLoad, fiTypeOut, json  tests: fi-contractor-wording, fi-round2
fiTypesSave  L58795-58814  function async  tabs: FI_Issue_Types  calls: fiTypeClean, fiErr, fiTypesLoad, fiTypeOut, fiTypeSlug, inspRandToken, fiWriteRow, fiReadFresh, json  tests: fi-round2
fiTypesTouch  L58816-58850  function async  tabs: FI_Issue_Types  calls: fiErr, fiTypesLoad, fiTypeClean, fiWriteRow, fiTypeSlug, inspRandToken, fiReadFresh, json  tests: fi-round2
fiAudioMime  L58856-58869  function  tests: fi-round2
fiGeminiTranscribe  L58870-58889  function async  calls: bytesToB64
fiTranscribeFinish  L58890-58904  function async  calls: fiErr, fiGeminiTranscribe, logTelemetry, json, fiStr
fiTranscribe  L58906-58910  function async  calls: fiAudioMime, fiTranscribeFinish  tests: fi-round2
fiTranscribeJson  L58912-58933  function async  calls: fiErr, fiTranscribeFinish, fiAudioMime, getAccessToken, fiStr  tests: fi-round2
fiRouteUnits  L58954-58957  function  calls: fiStr  tests: fi-multi-unit-building, selftest-ai-eval
fiRouteUnitBlock  L58958-58970  function  calls: fiStr  tests: selftest-ai-eval
fiBuildRoutePrompt  L58971-58979  function  calls: fiRouteUnits, fiStr, fiRouteUnitBlock  tests: fi-electrical-panel, fi-multi-unit-building, fi-round2, selftest-ai-eval
fiNormalizeRoute  L58981-59012  function  calls: fiStr, fiNormalizeIssue, fiNormalizeEquipment  tests: fi-multi-unit-building, fi-round2
fiRouteNotes  L59013-59028  function async  calls: fiErr, fiTypesLoad, fiTypeOut, routeAI, fiBuildRoutePrompt, aiCreditIsPausedError, fiNormalizeRoute, fiExtractJson, fiRouteUnits, json  tests: fi-round2
fiReadLabel  L59032-59056  function async  tabs: FI_Photos  calls: fiErr, fiEnsureTabs, fiReadFresh, getAccessToken, routeAI, bytesToB64, aiCreditIsPausedError, fiExtractJson, fiNormalizeEquipment, json  tests: asset-registry, fi-electrical-panel, fi-round2
fiOwnerName  L59060-59064  function  tests: fi-round3
fiNormName  L59065-59067  function  tests: fi-round3
fiStreetOf  L59068-59068  function  tests: fi-round3
fiFolderSafe  L59069-59069  function  tests: fi-round3
fiInspFolderName  L59071-59075  function  tests: fi-round3
fiDirectory  L59077-59090  function async  tabs: Owners, Properties, Units  calls: fetchTab, fiOwnerName, json  tests: fi-round3
fiPropertyCreate  L59092-59147  function async  tabs: Owners, Properties, Units  calls: fiStr, fiErr, findSimilarProperties, fetchTab, fiNormName, fiOwnerName, ensureColumns, addOwnerWithQBSync, fiReadFresh, addRow, ownerOnboardInferMarket, unitAddWithDupeCheck (+1)  tests: fi-round3
fiBookingAddrParts  L59153-59156  function
fiBookingLabel  L59157-59157  function
fiBookingOwnerRow  L59159-59166  function  calls: fiNormName, fiOwnerName
fiBookingPropMatches  L59167-59173  function  calls: qbNormAddress  tests: fi-premier-repair
fiBookingOut  L59174-59186  function  calls: fiBookingAddrParts, fiBookingOwnerRow, fiBookingPropMatches, inspFmtEt, inspFmtEtTime, fiBookingLabel, inspSizeText, fiOwnerName
fiBookings  L59187-59201  function async  tabs: Insp_Bookings, Insp_Customers, Owners, Properties  calls: inspEnsureTabsOnce, fiEnsureTabs, fiReadFresh, fetchTab, inspEtDate, fiDupKey, json, fiBookingOut  tests: fi-billed-collapse, fi-premier-repair, fi-visit-bookings
fiBookingStart  L59202-59235  function async  tabs: Insp_Bookings, Insp_Customers, Owners, Properties  calls: fiErr, inspEnsureTabsOnce, fiEnsureTabs, fiReadFresh, fiFindInspection, fetchTab, fiBookingOwnerRow, fiBookingAddrParts, fiBookingPropMatches, fiPropertyCreate, updateRowVerified, fiBookingOut (+1)  tests: fi-visit-bookings
fiPremierRepair  L59241-59328  function async  tabs: Insp_Bookings, Insp_Customers, Owners, Properties  calls: fiErr, inspEnsureTabsOnce, fiEnsureTabs, fiReadFresh, logTelemetry, json, updateRowVerified, normalizePhone, fiFindInspection, fiBookingAddrParts, qbNormAddress, fiStreetOf (+7)  tests: fi-premier-repair
fiRewordPrompt  L59332-59332  function  tests: selftest-ai-eval
fiReword  L59333-59342  function async  calls: fiStr, fiErr, routeAI, fiRewordPrompt, aiCreditIsPausedError, fiExtractJson, fiClean, json  tests: fi-visit-bookings
fiBridgeDrive  L59357-59364  function async
fiBridgeList  L59365-59375  function async  calls: fiBridgeDrive
fiBridgeContext  L59377-59398  function async  tabs: FI_Photos  calls: fiFindInspection, fiErr, getAccessToken, fiDriveSharedRoot, fiBridgeDrive, fiBridgeList, fiReadFresh, ensureColumns
fiOrigBridge  L59399-59488  function async  tabs: FI_Photos  calls: fiErr, fiBridgeContext, json, bytesToB64, fiBridgeList, fiBridgeDrive, fiReadFresh, col, sheetsRequest, fiViewCacheDropInsp, logTelemetry  tests: fi-attach-drive-originals
fiDriveSharedRoot  L59489-59495  function async  tests: fi-attach-drive-originals
fiDriveFindFolders  L59496-59503  function async
fiDriveEnsureFolder  L59505-59513  function async  calls: fiDriveFindFolders
fiDriveChildIds  L59514-59525  function async
fiWriteCells  L59526-59532  function async  calls: sheetsRequest, col
fiInspectionFolder  L59534-59558  function async  calls: fiJoinRow, fiFolderSafe, fiStreetOf, fiDriveSharedRoot, fiDriveEnsureFolder, fiReadFresh, fiInspFolderName, fiDriveFindFolders, fiWriteCells, fiFindInspection
fiFolderOrganize  L59560-59593  function async  tabs: FI_Photos  calls: fiErr, fiEnsureTabs, fiFindInspection, getAccessToken, fiInspectionFolder, fiReadFresh, fiDriveChildIds, fiDriveSharedRoot, json  tests: fi-round3
fiWoValidateGroups  L59602-59616  function
fiWoCollect  L59619-59628  function  tests: fi-wo-convert
fiWoUniqueTitle  L59629-59633  function  calls: fiStr
fiWoAutoGroups  L59636-59650  function  calls: fiWoUniqueTitle  tests: fi-wo-convert
fiWoSevPriority  L59651-59651  function
fiWoBuildPayload  L59653-59678  function  calls: looksLikeAccessDetail, fiStr, fiWoSevPriority  tests: fi-wo-convert
fiWoVendors  L59680-59683  function async  tabs: Vendors  calls: fetchTab, json  tests: fi-wo-convert
fiWoLoad  L59684-59696  function async  calls: fiErr, fiEnsureTabs, fiFindInspection, fiJoinRow
fiWoReadJson  L59697-59697  function async  tests: plate-reader
fiWoPlan  L59698-59727  function async  tabs: FI_Photos, Vendors, Work_Orders  calls: fiWoLoad, fiWoCollect, fiWoAutoGroups, fiErr, json, fetchTab, fiReadFresh, fiWoBuildPayload  tests: fi-wo-convert
fiWoCreate  L59728-59790  function async  tabs: FI_Photos, Vendors, Work_Orders  calls: fiWoLoad, fiWoCollect, fiErr, ensureColumns, fetchTab, fiReadFresh, fiWoBuildPayload, fiWoReadJson, createWorkOrder, updateWOFields, assignVendor, logAttachment (+4)  tests: fi-wo-convert
assetNormSerial  L59810-59810  arrow
assetNormText  L59811-59811  arrow
assetFindDuplicate  L59813-59824  function  calls: assetNormSerial, assetNormText  tests: asset-registry
assetRoute  L59825-59835  function async  calls: sheetsQuotaBusyError, logTelemetry, fiErr  tests: asset-outlook, asset-registry, asset-seed-delivery
assetRows  L59837-59840  function async  tabs: Asset_Registry  calls: fetchTab, isMissingTabError
assetTelemetry  L59841-59844  function async  calls: logTelemetry  tests: asset-outlook
assetReadNameplate  L59845-59876  function async  calls: fiErr, routeAI, aiCreditIsPausedError, assetTelemetry, fiExtractJson, fiNormalizeEquipment, fiStr, json, assetFindDuplicate, assetRows  tests: asset-registry, plate-reader
assetSave  L59881-59916  function async  tabs: Asset_Registry, Properties, Units  calls: fiNormalizeEquipment, fiErr, assetWarrantyInput, fetchTab, assetEnsureTab, assetFindDuplicate, assetRows, fiStr, addRow, assetTelemetry, invalidateTabCache, json  tests: asset-registry, asset-seed-delivery, asset-warranty, plate-reader
assetList  L59917-59923  function async  calls: assetRows, assetTelemetry, json  tests: asset-registry, asset-seed-delivery
assetEnsureTab  L59933-59936  function async  tabs: Asset_Registry  calls: ensureTab, ensureColumns
assetFromDelivery  L59938-59956  function  calls: fiNormalizeEquipment  tests: asset-seed-delivery
assetSeedFromDelivery  L59958-59992  function async  tabs: Asset_Registry, Properties, Units  calls: fetchConfig, assetFromDelivery, deliveryEtDate, fetchTab, assetRows, assetFindDuplicate, assetEnsureTab, addRow, invalidateTabCache  tests: asset-seed-delivery
assetSeedForDelivery  L59995-60025  function async  tabs: Deliveries  calls: assetTelemetry, reportFailure, invalidateTabCache, fetchTab, assetSeedFromDelivery, fail, updateRowVerified, deliveryNoteAppend  tests: asset-seed-delivery
assetSeedFromDeliveries  L60027-60054  function async  tabs: Deliveries  calls: fetchConfig, fetchTab, assetRows, isStaging, assetSeedFromDelivery, assetSeedForDelivery, assetTelemetry, json  tests: asset-seed-delivery
deliveryUpdateSeeding  L60057-60071  function async  tabs: Deliveries  calls: fetchTab, assetTelemetry, updateRow, assetSeedForDelivery  tests: asset-seed-delivery
assetIsoDate  L60079-60089  function  tests: asset-outlook, asset-warranty
assetAddMonths  L60091-60096  function  tests: asset-warranty
assetWarrantyStatus  L60099-60109  function  calls: assetIsoDate, assetAddMonths  tests: asset-warranty
assetKindsForText  L60126-60131  function  tests: asset-warranty
assetWarrantyInput  L60133-60143  function  calls: assetIsoDate  tests: asset-warranty
assetEasternToday  L60144-60144  arrow  tests: asset-outlook, asset-warranty
assetWarrantyCheck  L60148-60172  function async  tabs: Work_Orders  calls: fetchTab, fiErr, assetEasternToday, assetRows, assetWarrantyStatus, assetKindsForText, assetNormSerial, assetIsoDate, json  tests: asset-warranty
assetLifeTable  L60188-60199  function  tests: asset-outlook
assetInstallYear  L60201-60208  function  calls: assetIsoDate  tests: asset-outlook
assetBand  L60209-60218  function  tests: asset-outlook
assetOutlook  L60221-60270  function async  tabs: Asset_Registry, Properties, Units  calls: assetEasternToday, fetchTabs, isMissingTabError, fetchConfig, assetLifeTable, assetTelemetry, assetInstallYear, assetBand, json  tests: asset-outlook
plateBudget  L60304-60310  function
PLATE_PRE_KINDS  L60317-60317  arrow
platePrePrompt  L60319-60321  function  calls: PLATE_PRE_KINDS
plateNowIso  L60322-60322  arrow
plateId  L60323-60323  arrow
plateJsonCell  L60324-60324  function
plateKindLabel  L60325-60325  function
plateNormKind  L60327-60333  function  calls: fiNormalizeEquipment
plateLooksImage  L60335-60342  function
plateExpectedFromChecklist  L60346-60359  function  calls: assetKindsForText, plateKindLabel  tests: plate-reader
plateJudge  L60362-60376  function  calls: plateNormKind  tests: plate-reader
plateDecide  L60380-60407  function  calls: plateKindLabel  tests: plate-reader
plateResolveUnit  L60409-60415  function  tests: plate-reader
plateRows  L60417-60417  function async  calls: fetchTab, isMissingTabError
plateEnsure  L60418-60425  function async  calls: ensureTab, assetEnsureTab
plateAppend  L60427-60436  function async  calls: sheetsRequest, invalidateTabCache, plateRows
plateUpdate  L60438-60454  function async  calls: sheetsRequest, idColIndex, col, invalidateTabCache, plateRows
plateTelemetry  L60455-60458  function async  calls: logTelemetry
plateCfg  L60459-60463  function
plateEnqueueSafe  L60466-60481  function async  calls: plateCfg, fetchConfig, plateEnsure, plateRows, plateAppend, plateId, plateNowIso, softFail  tests: plate-reader
plateFetchImage  L60484-60513  function async  calls: bytesToB64
platePrefilter  L60515-60520  function async  calls: routeAI, platePrePrompt, fiExtractJson, plateNormKind
plateContext  L60522-60545  function async  tabs: Attachments, FI_Photos, Insp_Bookings, Work_Orders  calls: fiFindInspection, fiJoinRow, plateRows, fiReadFresh, findWO, fetchTab, plateLooksImage, plateExpectedFromChecklist, parseChecklistItems
platePaidToday  L60546-60546  function
plateRunRef  L60550-60627  function async  calls: plateBudget, plateContext, assetEasternToday, plateRows, plateId, plateNowIso, getAccessToken, plateFetchImage, plateTelemetry, platePrefilter, assetReadNameplate, fiWoReadJson (+5)
plateDecideRef  L60629-60665  function async  tabs: Units  calls: plateDecide, fetchTab, plateBudget, plateResolveUnit, set, plateJsonCell, plateApplyFilter, plateSaveAsset, plateTelemetry, plateUpdate, plateMissingSync
plateSaveAsset  L60667-60682  function async  tabs: Asset_Registry  calls: assetRows, assetSave, fiWoReadJson, updateRowVerified, plateNowIso
plateApplyFilter  L60684-60696  function async  tabs: Asset_Registry  calls: fiStr, assetRows, plateNowIso, updateRowVerified, plateKindLabel
plateMissingSync  L60698-60713  function async  calls: plateRows, plateNowIso, plateResolveUnit, plateId, plateAppend, plateUpdate
plateTakeLease  L60715-60723  function async  calls: plateRows, plateId, plateAppend, plateNowIso, plateUpdate
plateCloseRun  L60725-60738  function async  calls: plateNowIso, plateSummaryLine, plateUpdate
plateSummaryLine  L60739-60747  function
plateSpend  L60748-60751  function async  calls: plateCfg, assetEasternToday, platePaidToday, plateRows
plateReadRoute  L60753-60771  function async  calls: fiErr, plateBudget, isTestWO, plateEnsure, fetchConfig, plateSpend, plateTakeLease, json, plateResult, plateRunRef, plateCloseRun, plateTelemetry (+1)  tests: plate-reader
plateResult  L60773-60787  function async  calls: plateRows, plateJsonCell, plateKindLabel, one
plateWoRoute  L60788-60793  function async  calls: fiErr, fetchConfig, plateSpend, json, plateResult  tests: plate-reader
plateDrain  L60795-60825  function async  calls: plateBudget, fetchConfig, plateCfg, json, plateEnsure, plateSweepCompleted, plateSpend, plateRows, isTestWO, plateTakeLease, plateRunRef, sheetsQuotaBusyError (+3)  tests: plate-reader
plateSweepCompleted  L60832-60841  function async  tabs: Work_Orders  calls: fetchTab, plateRows, plateAppend, plateId  tests: plate-reader
schedRunPlateDrain  L60842-60846  function async  calls: schedStep, plateDrain  tests: plate-reader
plateReview  L60848-60865  function async  tabs: Properties, Units  calls: plateEnsure, plateRows, fetchTab, assetRows, plateJsonCell, place, unitsOf, plateKindLabel, card, json  tests: plate-reader
plateReviewRow  L60866-60866  function
