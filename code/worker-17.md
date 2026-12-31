# worker-17 - worker.js lines 60752-63802
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

fiOrigBridge  L60752-60841  function async  tabs: FI_Photos  calls: fiErr, fiBridgeContext, json, bytesToB64, fiBridgeList, fiBridgeDrive, fiReadFresh, col, sheetsRequest, fiViewCacheDropInsp, logTelemetry  tests: fi-attach-drive-originals
fiDriveSharedRoot  L60842-60848  function async  tests: fi-attach-drive-originals
fiDriveFindFolders  L60849-60856  function async
fiDriveEnsureFolder  L60858-60866  function async  calls: fiDriveFindFolders
fiDriveChildIds  L60867-60878  function async
fiWriteCells  L60879-60885  function async  calls: sheetsRequest, col
fiInspectionFolder  L60887-60911  function async  calls: fiJoinRow, fiFolderSafe, fiStreetOf, fiDriveSharedRoot, fiDriveEnsureFolder, fiReadFresh, fiInspFolderName, fiDriveFindFolders, fiWriteCells, fiFindInspection
fiFolderOrganize  L60913-60946  function async  tabs: FI_Photos  calls: fiErr, fiEnsureTabs, fiFindInspection, getAccessToken, fiInspectionFolder, fiReadFresh, fiDriveChildIds, fiDriveSharedRoot, json  tests: fi-round3
fiWoValidateGroups  L60955-60969  function
fiWoCollect  L60972-60981  function  tests: fi-wo-convert
fiWoUniqueTitle  L60982-60986  function  calls: fiStr
fiWoAutoGroups  L60989-61003  function  calls: fiWoUniqueTitle  tests: fi-wo-convert
fiWoSevPriority  L61004-61004  function
fiWoBuildPayload  L61006-61031  function  calls: looksLikeAccessDetail, fiStr, fiWoSevPriority  tests: fi-wo-convert
fiWoVendors  L61033-61036  function async  tabs: Vendors  calls: fetchTab, json  tests: fi-wo-convert
fiWoLoad  L61037-61049  function async  calls: fiErr, fiEnsureTabs, fiFindInspection, fiJoinRow
fiWoReadJson  L61050-61050  function async  tests: plate-reader
fiWoPlan  L61051-61080  function async  tabs: FI_Photos, Vendors, Work_Orders  calls: fiWoLoad, fiWoCollect, fiWoAutoGroups, fiErr, json, fetchTab, fiReadFresh, fiWoBuildPayload  tests: fi-wo-convert
fiWoCreate  L61081-61143  function async  tabs: FI_Photos, Vendors, Work_Orders  calls: fiWoLoad, fiWoCollect, fiErr, ensureColumns, fetchTab, fiReadFresh, fiWoBuildPayload, fiWoReadJson, createWorkOrder, updateWOFields, assignVendor, logAttachment (+4)  tests: fi-wo-convert
assetNormSerial  L61163-61163  arrow
assetNormText  L61164-61164  arrow
assetFindDuplicate  L61166-61177  function  calls: assetNormSerial, assetNormText  tests: asset-registry
assetRoute  L61178-61188  function async  calls: sheetsQuotaBusyError, logTelemetry, fiErr  tests: asset-outlook, asset-registry, asset-seed-delivery
assetRows  L61190-61193  function async  tabs: Asset_Registry  calls: fetchTab, isMissingTabError
assetTelemetry  L61194-61197  function async  calls: logTelemetry  tests: asset-outlook
assetReadNameplate  L61198-61229  function async  calls: fiErr, routeAI, aiCreditIsPausedError, assetTelemetry, fiExtractJson, fiNormalizeEquipment, fiStr, json, assetFindDuplicate, assetRows  tests: asset-registry, plate-reader
assetSave  L61234-61269  function async  tabs: Asset_Registry, Properties, Units  calls: fiNormalizeEquipment, fiErr, assetWarrantyInput, fetchTab, assetEnsureTab, assetFindDuplicate, assetRows, fiStr, addRow, assetTelemetry, invalidateTabCache, json  tests: asset-registry, asset-seed-delivery, asset-warranty, plate-reader
assetList  L61270-61276  function async  calls: assetRows, assetTelemetry, json  tests: asset-registry, asset-seed-delivery
assetEnsureTab  L61286-61289  function async  tabs: Asset_Registry  calls: ensureTab, ensureColumns
assetFromDelivery  L61291-61309  function  calls: fiNormalizeEquipment  tests: asset-seed-delivery
assetSeedFromDelivery  L61311-61345  function async  tabs: Asset_Registry, Properties, Units  calls: fetchConfig, assetFromDelivery, deliveryEtDate, fetchTab, assetRows, assetFindDuplicate, assetEnsureTab, addRow, invalidateTabCache  tests: asset-seed-delivery
assetSeedForDelivery  L61348-61378  function async  tabs: Deliveries  calls: assetTelemetry, reportFailure, invalidateTabCache, fetchTab, assetSeedFromDelivery, fail, updateRowVerified, deliveryNoteAppend  tests: asset-seed-delivery
assetSeedFromDeliveries  L61380-61407  function async  tabs: Deliveries  calls: fetchConfig, fetchTab, assetRows, isStaging, assetSeedFromDelivery, assetSeedForDelivery, assetTelemetry, json  tests: asset-seed-delivery
deliveryUpdateSeeding  L61410-61424  function async  tabs: Deliveries  calls: fetchTab, assetTelemetry, updateRow, assetSeedForDelivery  tests: asset-seed-delivery
assetIsoDate  L61432-61442  function  tests: asset-outlook, asset-warranty
assetAddMonths  L61444-61449  function  tests: asset-warranty
assetWarrantyStatus  L61452-61462  function  calls: assetIsoDate, assetAddMonths  tests: asset-warranty
assetKindsForText  L61479-61484  function  tests: asset-warranty
assetWarrantyInput  L61486-61496  function  calls: assetIsoDate  tests: asset-warranty
assetEasternToday  L61497-61497  arrow  tests: asset-outlook, asset-warranty
assetWarrantyCheck  L61501-61525  function async  tabs: Work_Orders  calls: fetchTab, fiErr, assetEasternToday, assetRows, assetWarrantyStatus, assetKindsForText, assetNormSerial, assetIsoDate, json  tests: asset-warranty
assetLifeTable  L61541-61552  function  tests: asset-outlook
assetInstallYear  L61554-61561  function  calls: assetIsoDate  tests: asset-outlook
assetBand  L61562-61571  function  tests: asset-outlook
assetOutlook  L61574-61623  function async  tabs: Asset_Registry, Properties, Units  calls: assetEasternToday, fetchTabs, isMissingTabError, fetchConfig, assetLifeTable, assetTelemetry, assetInstallYear, assetBand, json  tests: asset-outlook, config-cache
plateBudget  L61657-61663  function
PLATE_PRE_KINDS  L61670-61670  arrow
platePrePrompt  L61672-61674  function  calls: PLATE_PRE_KINDS
plateNowIso  L61675-61675  arrow
plateId  L61676-61676  arrow
plateJsonCell  L61677-61677  function
plateKindLabel  L61678-61678  function
plateNormKind  L61680-61686  function  calls: fiNormalizeEquipment
plateLooksImage  L61688-61695  function
plateExpectedFromChecklist  L61699-61712  function  calls: assetKindsForText, plateKindLabel  tests: plate-reader
plateJudge  L61715-61729  function  calls: plateNormKind  tests: plate-reader
plateDecide  L61733-61760  function  calls: plateKindLabel  tests: plate-reader
plateResolveUnit  L61762-61768  function  tests: plate-reader
plateRows  L61770-61770  function async  calls: fetchTab, isMissingTabError
plateEnsure  L61771-61778  function async  calls: ensureTab, assetEnsureTab
plateAppend  L61780-61789  function async  calls: sheetsRequest, invalidateTabCache, plateRows
plateUpdate  L61791-61807  function async  calls: sheetsRequest, idColIndex, col, invalidateTabCache, plateRows
plateTelemetry  L61808-61811  function async  calls: logTelemetry
plateCfg  L61812-61816  function
plateEnqueueSafe  L61819-61834  function async  calls: plateCfg, fetchConfig, plateEnsure, plateRows, plateAppend, plateId, plateNowIso, softFail  tests: plate-reader
plateFetchImage  L61837-61866  function async  calls: count, bytesToB64
platePrefilter  L61868-61873  function async  calls: routeAI, platePrePrompt, fiExtractJson, plateNormKind
plateContext  L61875-61898  function async  tabs: Attachments, FI_Photos, Insp_Bookings, Work_Orders  calls: fiFindInspection, fiJoinRow, plateRows, fiReadFresh, findWO, fetchTab, plateLooksImage, plateExpectedFromChecklist, parseChecklistItems
platePaidToday  L61899-61899  function
plateRunRef  L61903-61980  function async  calls: plateBudget, plateContext, assetEasternToday, plateRows, plateId, plateNowIso, getAccessToken, plateFetchImage, plateTelemetry, platePrefilter, assetReadNameplate, fiWoReadJson (+5)
plateDecideRef  L61982-62018  function async  tabs: Units  calls: plateDecide, fetchTab, plateBudget, plateResolveUnit, set, plateJsonCell, plateApplyFilter, plateSaveAsset, plateTelemetry, plateUpdate, plateMissingSync
plateSaveAsset  L62020-62035  function async  tabs: Asset_Registry  calls: assetRows, assetSave, fiWoReadJson, updateRowVerified, plateNowIso
plateApplyFilter  L62037-62049  function async  tabs: Asset_Registry  calls: fiStr, assetRows, norm, plateNowIso, updateRowVerified, plateKindLabel
plateMissingSync  L62051-62066  function async  calls: plateRows, plateNowIso, plateResolveUnit, plateId, plateAppend, plateUpdate
plateTakeLease  L62068-62076  function async  calls: plateRows, plateId, plateAppend, plateNowIso, plateUpdate
plateCloseRun  L62078-62091  function async  calls: plateNowIso, plateSummaryLine, plateUpdate
plateSummaryLine  L62092-62100  function
plateSpend  L62101-62104  function async  calls: plateCfg, assetEasternToday, platePaidToday, plateRows
plateReadRoute  L62106-62124  function async  calls: fiErr, plateBudget, isTestWO, plateEnsure, fetchConfig, plateSpend, plateTakeLease, json, plateResult, plateRunRef, plateCloseRun, plateTelemetry (+1)  tests: plate-reader
plateResult  L62126-62140  function async  calls: plateRows, plateJsonCell, plateKindLabel, one
plateWoRoute  L62141-62146  function async  calls: fiErr, fetchConfig, plateSpend, json, plateResult  tests: plate-reader
plateDrain  L62148-62178  function async  calls: plateBudget, fetchConfig, plateCfg, json, plateEnsure, plateSweepCompleted, plateSpend, plateRows, isTestWO, plateTakeLease, plateRunRef, sheetsQuotaBusyError (+3)  tests: plate-reader
plateSweepCompleted  L62185-62194  function async  tabs: Work_Orders  calls: fetchTab, plateRows, plateAppend, plateId  tests: plate-reader
schedRunPlateDrain  L62195-62199  function async  calls: schedStep, plateDrain  tests: plate-reader
plateReview  L62201-62218  function async  tabs: Properties, Units  calls: plateEnsure, plateRows, fetchTab, assetRows, plateJsonCell, place, unitsOf, plateKindLabel, card, json  tests: plate-reader
plateReviewRow  L62219-62219  function
plateReviewSave  L62221-62246  function async  tabs: Units  calls: plateRows, plateReviewRow, fiErr, fetchTab, plateResolveUnit, plateApplyFilter, fiNormalizeEquipment, assetSave, fiWoReadJson, plateUpdate, plateNowIso, plateTelemetry (+1)  tests: plate-reader
plateReviewDismiss  L62247-62253  function async  calls: plateRows, plateReviewRow, fiErr, plateUpdate, plateNowIso, fiStr, plateTelemetry, json
plateReviewReplacement  L62255-62269  function async  tabs: Asset_Registry  calls: plateRows, plateReviewRow, fiErr, updateRowVerified, plateNowIso, plateUpdate, plateTelemetry, json  tests: plate-reader
plateMissingDismiss  L62270-62275  function async  calls: plateRows, fiErr, plateUpdate, plateNowIso, fiStr, json
plateAssetDeactivate  L62277-62288  function async  tabs: Asset_Registry  calls: fiStr, fiErr, assetRows, json, updateRowVerified, plateNowIso, plateTelemetry  tests: plate-reader
plateDecisions  L62291-62303  function async  calls: plateRows, plateKindLabel, assetEasternToday, json  tests: plate-reader
plateBackfill  L62306-62342  function async  tabs: Attachments, Work_Orders  calls: plateEnsure, fetchTab, plateLooksImage, plateRows, fiErr, plateId, plateAppend, plateTelemetry, json, plateBudget, plateRunRef, sheetsQuotaBusyError  tests: plate-reader
recallNormModel  L62364-62364  arrow  tests: asset-recall
recallNormBrand  L62365-62365  arrow
recallText  L62367-62370  function
recallMatch  L62374-62384  function  calls: recallNormModel, recallText  tests: asset-recall
recallUrl  L62386-62388  function  tests: asset-recall
recallFetch  L62390-62407  function async  calls: recallUrl  tests: asset-recall
recallSince  L62409-62413  function  tests: asset-recall
recallGroupByBrand  L62415-62425  function  calls: recallNormBrand, recallNormModel  tests: asset-recall
recallRows  L62426-62429  function async  tabs: Asset_Recalls  calls: fetchTab, isMissingTabError
recallTelemetry  L62430-62433  function async  calls: logTelemetry
recallReadProgress  L62435-62440  function async  calls: fetchConfig
recallWriteConfig  L62441-62445  function async  calls: setConfigKey
recallBuildRow  L62447-62451  function  tests: asset-recall
schedRunAssetRecallCheck  L62454-62539  function async  tabs: Asset_Recalls, Asset_Registry, Properties, Units  calls: fetchTab, isMissingTabError, recallTelemetry, recallGroupByBrand, recallReadProgress, recallSince, ensureTab, ensureColumns, recallRows, recallFetch, recallMatch, updateRowVerified (+5)  tests: asset-recall
recallList  L62540-62546  function async  calls: fiErr, recallRows, json, fetchConfig  tests: asset-recall
recallSetStatus  L62547-62558  function async  tabs: Asset_Recalls  calls: fiErr, recallRows, updateRowVerified, json  tests: asset-recall
insbRateCents  L62583-62583  function  tests: insp-billing
insbTripCents  L62585-62597  function  calls: insbRateCents  tests: insp-billing
insbMarkup  L62599-62610  function  tests: insp-billing
insbNormWO  L62612-62612  function  tests: fi-billing-card, insp-billing, insp-book-wo-optional
insbOwnerInvoiceNumber  L62614-62619  function  calls: insbNormWO  tests: insp-billing
insbDollars  L62620-62620  function  tests: insp-billing
insbMDY  L62621-62621  function  tests: insp-billing
insbEmails  L62622-62622  function  tests: insp-billing
insbEmailOk  L62623-62623  function  tests: insp-billing
insbAddrLines  L62625-62630  function  tests: insp-billing
insbRecipients  L62634-62645  function  calls: insbEmails, insbEmailOk  tests: insp-billing
insbPlan  L62648-62691  function  calls: insbNormWO, insbTripCents, insbRecipients, insbOwnerInvoiceNumber, insbMarkup, insbAddrLines, inspAddDays  tests: insp-billing
insbAscii  L62695-62697  function  tests: insp-billing
insbTextWidth  L62698-62698  function  calls: insbAscii  tests: insp-billing
insbWrap  L62699-62703  function  calls: insbAscii, insbTextWidth  tests: insp-billing
insbPdfEsc  L62704-62704  function  calls: insbAscii
insbPdfBytes  L62706-62736  function  calls: insbTextWidth, insbPdfEsc  tests: insp-billing
insbOwnerInvoiceOps  L62740-62768  function  calls: insbWrap, insbMDY, insbTextWidth, insbDollars  tests: insp-billing
insbEnsureColumns  L62770-62773  function async  tabs: Insp_Bookings, Insp_Customers  calls: ensureColumns
insbJobType  L62778-62778  function  tests: insp-billing
insbFail  L62779-62782  function async  calls: logTelemetry, insbJobType  tests: fi-billing-card
insbOk  L62784-62787  function async  calls: logTelemetry
insbUnlock  L62789-62796  function async  tabs: Insp_Bookings  calls: invalidateTabCache, fetchTab, updateRowVerified, insbFail
insbLogLine  L62797-62797  function
insbB64  L62799-62799  function  calls: _b64urlBytes  tests: insp-billing
insbSendMail  L62802-62836  function async  calls: demoGuardEmail, isStaging, fetchConfig, gmailAccessToken, insbB64, _utf8B64url  tests: demo-guard
insbQbInvoicePdf  L62838-62844  function async  calls: qbBase
insbQbItem  L62847-62871  function async  calls: fetchConfig, qbApi, qbFault, qbDupId, failSetConfig, insbFail
insbQbFindInvoice  L62874-62884  function async  calls: qbApi, qbFault
insbWoInUse  L62885-62885  function  tests: insp-billing
insbCustomerRow  L62886-62890  function  calls: insbAddrLines, insbEmails  tests: insp-billing
insbQbStubbed  L62892-62892  function  calls: isStaging  tests: insp-billing
insbPublicBooking  L62893-62893  function  calls: inspAdminBooking
insbLoad  L62896-62904  function async  tabs: Insp_Bookings, Insp_Customers  calls: insbEnsureColumns, invalidateTabCache, fetchTab, json
insbTodayEt  L62905-62905  function  calls: inspEtDate
insbPreview  L62907-62918  function async  calls: insbLoad, insbPlan, insbTodayEt, qbLookupExisting, insbEmails, qbAccessToken, insbFail, json, insbPublicBooking  tests: insp-billing
insbOwnerPdf  L62920-62924  function  calls: insbAddrLines, insbNormWO, insbPdfBytes, insbOwnerInvoiceOps  tests: insp-billing
insbIsHold  L62929-62929  function
insbDeliver  L62930-63020  function async  tabs: Insp_Bookings  calls: insbIsHold, insbFail, insbQbInvoicePdf, insbOwnerPdf, insbDollars, _escHtml, invalidateTabCache, fetchTab, updateRowVerified, insbSendMail, insbLogLine
insbComplete  L63022-63149  function async  tabs: Insp_Bookings, Insp_Customers  calls: json, insbLoad, insbPlan, insbTodayEt, insbPublicBooking, insbFail, insbDollars, updateRowVerified, insbLogLine, inspRandToken, insbQbStubbed, qbAccessToken (+15)  tests: insp-billing
insbCustomerConfig  L63151-63171  function async  tabs: Insp_Bookings, Insp_Customers  calls: json, insbEnsureColumns, insbMarkup, insbEmails, insbEmailOk, updateRowVerified, fetchTab, insbFail  tests: insp-billing
insbSetWO  L63173-63185  function async  tabs: Insp_Bookings  calls: insbLoad, insbNormWO, json, fetchTab, insbWoInUse, updateRowVerified, insbLogLine, insbPublicBooking, insbFail  tests: insp-billing
insbBackfillWo  L63192-63231  function async  tabs: Insp_Bookings  calls: json, insbEnsureColumns, invalidateTabCache, insbNormWO, fetchTab, insbWoInUse, updateRowVerified, insbLogLine, logTelemetry  tests: fi-billed-collapse, insp-billing
insbQbBalance  L63234-63242  function async  calls: qbApi, qbFault
insbCheckPaid  L63244-63266  function async  tabs: Insp_Bookings  calls: insbEnsureColumns, invalidateTabCache, fetchTab, json, insbQbStubbed, qbAccessToken, insbQbBalance, updateRowVerified, insbLogLine, insbFail, insbOk  tests: fi-billing-card, insp-billing
insbMarkPaid  L63268-63286  function async  tabs: Insp_Bookings  calls: json, insbLoad, insbPublicBooking, updateRowVerified, insbLogLine, insbTodayEt, insbFail  tests: fi-billing-card, insp-billing
fiBilling  L63288-63297  function async  tabs: Insp_Bookings, Insp_Customers  calls: fiErr, insbEnsureColumns, invalidateTabCache, fetchTab, json, insbPublicBooking  tests: insp-billing
insbQueue  L63299-63315  function async  tabs: Insp_Bookings, Insp_Customers  calls: insbEnsureColumns, fetchTab, insbPublicBooking, insbIsHold, json, insbFail  tests: insp-billing
insbReleaseOwner  L63319-63362  function async  tabs: Insp_Bookings  calls: insbLoad, insbIsHold, json, insbPlan, inspEtDate, insbTodayEt, insbDollars, inspRandToken, updateRowVerified, insbDeliver, insbFail, insbUnlock (+4)  tests: insp-billing
insbCustomerUpdate  L63364-63368  function async  tabs: Insp_Customers  calls: insbFail, json, updateRow  tests: insp-billing
insbPdfDownload  L63370-63384  function async  calls: insbLoad, json, insbQbInvoicePdf, qbAccessToken, insbOwnerPdf, inspEtDate, insbFail  tests: insp-billing
ulid  L63402-63408  function  tests: tasks-list-sync, tasks-store
J  L63452-63452  arrow  tests: appointment-shift, delivery-email-intake, delivery-job-po-prep, fi-visit-bookings (+9)
hex  L63454-63454  arrow  tests: config-cache, fi-match-originals, fi-round2, fix-check (+6)
sha256Hex  L63455-63455  function async  calls: hex
randHex  L63456-63456  function  calls: hex
ctEq  L63457-63457  function
pbkdf2  L63458-63462  function async  calls: hex
normListName  L63465-63465  function  tests: tasks-list-sync
stripMarker  L63468-63473  function  tests: tasks-store
withMarker  L63474-63479  function  tests: tasks-store
googleDueToDate  L63480-63480  function  tests: tasks-store
dateToGoogleDue  L63481-63481  function
stripWaitingPrefix  L63482-63482  function
TasksStore.constructor  L63485-63488  class-method
TasksStore.q  L63489-63489  class-method  tests: tasks-list-sync, tasks-store, tasks-worker
TasksStore.one  L63490-63490  class-method  tests: activity-log, tasks-list-sync, tasks-store, tasks-worker
TasksStore.run  L63491-63491  class-method  tests: activity-log, tasks-list-sync, tasks-store
TasksStore.tx  L63492-63492  class-method  tests: tasks-list-sync
TasksStore.init  L63495-63534  class-method  calls: t  tests: tasks-list-sync, tasks-store, tasks-worker
TasksStore.seed  L63535-63546  class-method  calls: ulid  tests: tasks-store
TasksStore.migrateStatusColours  L63549-63562  class-method  calls: ulid
TasksStore.nextSeq  L63563-63563  class-method
TasksStore.setting  L63564-63564  class-method
TasksStore.settingNum  L63565-63565  class-method
TasksStore.setServerSetting  L63566-63566  class-method
TasksStore.ftsText  L63569-63574  class-method
TasksStore.tagNames  L63575-63579  class-method  tests: tasks-store
TasksStore.ftsPut  L63580-63590  class-method
TasksStore.kindOf  L63591-63591  class-method
TasksStore.afterWrite  L63592-63596  class-method
TasksStore.insertRaw  L63599-63608  class-method  tests: tasks-store
TasksStore.upsertFields  L63610-63631  class-method
TasksStore.coerce  L63632-63640  class-method
TasksStore.touchTask  L63641-63641  class-method
TasksStore.logConflict  L63642-63644  class-method
TasksStore.setTrash  L63645-63650  class-method
TasksStore.purge  L63651-63655  class-method
TasksStore.clampEdited  L63658-63658  class-method
TasksStore.applyMutation  L63659-63684  class-method  calls: ulid  tests: tasks-list-sync
TasksStore.reindexTag  L63686-63694  class-method
TasksStore.checkSingleFacet  L63695-63705  class-method
TasksStore.statusSideEffects  L63706-63711  class-method
TasksStore.push  L63712-63726  class-method async  tests: activity-log, tasks-list-sync, tasks-store, tasks-worker
TasksStore.maxSeq  L63727-63727  class-method  tests: tasks-list-sync
TasksStore.publicRow  L63728-63728  class-method
TasksStore.pull  L63731-63746  class-method  tests: tasks-store, tasks-worker
TasksStore.search  L63749-63769  class-method  tests: tasks-store, tasks-worker
TasksStore.now  L63772-63772  class-method  tests: activity-log, tasks-list-sync, tasks-store, tasks-worker
TasksStore.hasPassword  L63773-63773  class-method
TasksStore.lockState  L63774-63774  class-method
TasksStore.bump  L63775-63782  class-method
TasksStore.clearBumps  L63783-63783  class-method
TasksStore.mintCode  L63784-63791  class-method async  calls: randHex, sha256Hex  tests: tasks-worker
TasksStore.checkCode  L63792-63799  class-method async  calls: ctEq, sha256Hex
TasksStore.setPassword  L63800-63802  class-method async  calls: randHex, pbkdf2
