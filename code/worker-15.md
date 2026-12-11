# worker-15 - worker.js lines 54361-57000
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

fiNormalizeRoute  L54361-54392  function  calls: fiStr, fiNormalizeIssue, fiNormalizeEquipment  tests: fi-multi-unit-building, fi-round2
fiRouteNotes  L54393-54408  function async  calls: fiErr, fiTypesLoad, fiTypeOut, routeAI, fiBuildRoutePrompt, aiCreditIsPausedError, fiNormalizeRoute, fiExtractJson, fiRouteUnits, json  tests: fi-round2
fiReadLabel  L54412-54436  function async  tabs: FI_Photos  calls: fiErr, fiEnsureTabs, fiReadFresh, getAccessToken, routeAI, bytesToB64, aiCreditIsPausedError, fiExtractJson, fiNormalizeEquipment, json  tests: asset-registry, fi-electrical-panel, fi-round2
fiOwnerName  L54440-54444  function  tests: fi-round3
fiNormName  L54445-54447  function  tests: fi-round3
fiStreetOf  L54448-54448  function  tests: fi-round3
fiFolderSafe  L54449-54449  function  tests: fi-round3
fiInspFolderName  L54451-54455  function  tests: fi-round3
fiDirectory  L54457-54470  function async  tabs: Owners, Properties, Units  calls: fetchTab, fiOwnerName, json  tests: fi-round3
fiPropertyCreate  L54472-54527  function async  tabs: Owners, Properties, Units  calls: fiStr, fiErr, findSimilarProperties, fetchTab, fiNormName, fiOwnerName, ensureColumns, addOwnerWithQBSync, fiReadFresh, addRow, ownerOnboardInferMarket, unitAddWithDupeCheck (+1)  tests: fi-round3
fiBookingAddrParts  L54533-54536  function
fiBookingLabel  L54537-54537  function
fiBookingOwnerRow  L54539-54546  function  calls: fiNormName, fiOwnerName
fiBookingPropMatches  L54547-54553  function  calls: qbNormAddress  tests: fi-premier-repair
fiBookingOut  L54554-54566  function  calls: fiBookingAddrParts, fiBookingOwnerRow, fiBookingPropMatches, inspFmtEt, inspFmtEtTime, fiBookingLabel, inspSizeText, fiOwnerName
fiBookings  L54567-54581  function async  tabs: Insp_Bookings, Insp_Customers, Owners, Properties  calls: inspEnsureTabsOnce, fiEnsureTabs, fiReadFresh, fetchTab, inspEtDate, fiDupKey, json, fiBookingOut  tests: fi-billed-collapse, fi-premier-repair, fi-visit-bookings
fiBookingStart  L54582-54615  function async  tabs: Insp_Bookings, Insp_Customers, Owners, Properties  calls: fiErr, inspEnsureTabsOnce, fiEnsureTabs, fiReadFresh, fiFindInspection, fetchTab, fiBookingOwnerRow, fiBookingAddrParts, fiBookingPropMatches, fiPropertyCreate, updateRowVerified, fiBookingOut (+1)  tests: fi-visit-bookings
fiPremierRepair  L54621-54708  function async  tabs: Insp_Bookings, Insp_Customers, Owners, Properties  calls: fiErr, inspEnsureTabsOnce, fiEnsureTabs, fiReadFresh, logTelemetry, json, updateRowVerified, normalizePhone, fiFindInspection, fiBookingAddrParts, qbNormAddress, fiStreetOf (+7)  tests: fi-premier-repair
fiReword  L54712-54721  function async  calls: fiStr, fiErr, routeAI, aiCreditIsPausedError, fiExtractJson, fiClean, json  tests: fi-visit-bookings
fiBridgeDrive  L54736-54743  function async
fiBridgeList  L54744-54754  function async  calls: fiBridgeDrive
fiBridgeContext  L54756-54777  function async  tabs: FI_Photos  calls: fiFindInspection, fiErr, getAccessToken, fiDriveSharedRoot, fiBridgeDrive, fiBridgeList, fiReadFresh, ensureColumns
fiOrigBridge  L54778-54867  function async  tabs: FI_Photos  calls: fiErr, fiBridgeContext, json, bytesToB64, fiBridgeList, fiBridgeDrive, fiReadFresh, col, sheetsRequest, fiViewCacheDropInsp, logTelemetry  tests: fi-attach-drive-originals
fiDriveSharedRoot  L54868-54874  function async  tests: fi-attach-drive-originals
fiDriveFindFolders  L54875-54882  function async
fiDriveEnsureFolder  L54884-54892  function async  calls: fiDriveFindFolders
fiDriveChildIds  L54893-54904  function async
fiWriteCells  L54905-54911  function async  calls: sheetsRequest, col
fiInspectionFolder  L54913-54937  function async  calls: fiJoinRow, fiFolderSafe, fiStreetOf, fiDriveSharedRoot, fiDriveEnsureFolder, fiReadFresh, fiInspFolderName, fiDriveFindFolders, fiWriteCells, fiFindInspection
fiFolderOrganize  L54939-54972  function async  tabs: FI_Photos  calls: fiErr, fiEnsureTabs, fiFindInspection, getAccessToken, fiInspectionFolder, fiReadFresh, fiDriveChildIds, fiDriveSharedRoot, json  tests: fi-round3
fiWoValidateGroups  L54981-54995  function
fiWoCollect  L54998-55007  function  tests: fi-wo-convert
fiWoUniqueTitle  L55008-55012  function  calls: fiStr
fiWoAutoGroups  L55015-55029  function  calls: fiWoUniqueTitle  tests: fi-wo-convert
fiWoSevPriority  L55030-55030  function
fiWoBuildPayload  L55032-55057  function  calls: looksLikeAccessDetail, fiStr, fiWoSevPriority  tests: fi-wo-convert
fiWoVendors  L55059-55062  function async  tabs: Vendors  calls: fetchTab, json  tests: fi-wo-convert
fiWoLoad  L55063-55075  function async  calls: fiErr, fiEnsureTabs, fiFindInspection, fiJoinRow
fiWoReadJson  L55076-55076  function async
fiWoPlan  L55077-55106  function async  tabs: FI_Photos, Vendors, Work_Orders  calls: fiWoLoad, fiWoCollect, fiWoAutoGroups, fiErr, json, fetchTab, fiReadFresh, fiWoBuildPayload  tests: fi-wo-convert
fiWoCreate  L55107-55169  function async  tabs: FI_Photos, Vendors, Work_Orders  calls: fiWoLoad, fiWoCollect, fiErr, ensureColumns, fetchTab, fiReadFresh, fiWoBuildPayload, fiWoReadJson, createWorkOrder, updateWOFields, assignVendor, logAttachment (+4)  tests: fi-wo-convert
assetNormSerial  L55186-55186  arrow
assetNormText  L55187-55187  arrow
assetFindDuplicate  L55189-55200  function  calls: assetNormSerial, assetNormText  tests: asset-registry
assetRoute  L55201-55211  function async  calls: sheetsQuotaBusyError, logTelemetry, fiErr  tests: asset-registry
assetRows  L55213-55216  function async  tabs: Asset_Registry  calls: fetchTab, isMissingTabError
assetTelemetry  L55217-55220  function async  calls: logTelemetry
assetReadNameplate  L55221-55249  function async  calls: fiErr, routeAI, aiCreditIsPausedError, assetTelemetry, fiExtractJson, fiNormalizeEquipment, json, assetFindDuplicate, assetRows  tests: asset-registry
assetSave  L55250-55281  function async  tabs: Asset_Registry, Properties, Units  calls: fiNormalizeEquipment, fiErr, fetchTab, ensureTab, ensureColumns, assetFindDuplicate, assetRows, fiStr, addRow, assetTelemetry, invalidateTabCache, json  tests: asset-registry
assetList  L55282-55288  function async  calls: assetRows, assetTelemetry, json  tests: asset-registry
insbRateCents  L55313-55313  function  tests: insp-billing
insbTripCents  L55315-55327  function  calls: insbRateCents  tests: insp-billing
insbMarkup  L55329-55340  function  tests: insp-billing
insbNormWO  L55342-55342  function  tests: fi-billing-card, insp-billing, insp-book-wo-optional
insbOwnerInvoiceNumber  L55344-55349  function  calls: insbNormWO  tests: insp-billing
insbDollars  L55350-55350  function  tests: insp-billing
insbMDY  L55351-55351  function  tests: insp-billing
insbEmails  L55352-55352  function  tests: insp-billing
insbEmailOk  L55353-55353  function  tests: insp-billing
insbAddrLines  L55355-55360  function  tests: insp-billing
insbRecipients  L55364-55375  function  calls: insbEmails, insbEmailOk  tests: insp-billing
insbPlan  L55378-55421  function  calls: insbNormWO, insbTripCents, insbRecipients, insbOwnerInvoiceNumber, insbMarkup, insbAddrLines, inspAddDays  tests: insp-billing
insbAscii  L55425-55427  function  tests: insp-billing
insbTextWidth  L55428-55428  function  calls: insbAscii  tests: insp-billing
insbWrap  L55429-55433  function  calls: insbAscii, insbTextWidth  tests: insp-billing
insbPdfEsc  L55434-55434  function  calls: insbAscii
insbPdfBytes  L55436-55466  function  calls: insbTextWidth, insbPdfEsc  tests: insp-billing
insbOwnerInvoiceOps  L55470-55498  function  calls: insbWrap, insbMDY, insbTextWidth, insbDollars  tests: insp-billing
insbEnsureColumns  L55500-55503  function async  tabs: Insp_Bookings, Insp_Customers  calls: ensureColumns
insbJobType  L55508-55508  function  tests: insp-billing
insbFail  L55509-55512  function async  calls: logTelemetry, insbJobType  tests: fi-billing-card
insbOk  L55514-55517  function async  calls: logTelemetry
insbUnlock  L55519-55526  function async  tabs: Insp_Bookings  calls: invalidateTabCache, fetchTab, updateRowVerified, insbFail
insbLogLine  L55527-55527  function
insbB64  L55529-55529  function  calls: _b64urlBytes  tests: insp-billing
insbSendMail  L55532-55566  function async  calls: demoGuardEmail, isStaging, fetchConfig, gmailAccessToken, insbB64, _utf8B64url  tests: demo-guard
insbQbInvoicePdf  L55568-55574  function async  calls: qbBase
insbQbItem  L55577-55601  function async  calls: fetchConfig, qbApi, qbFault, qbDupId, failSetConfig, insbFail
insbQbFindInvoice  L55604-55614  function async  calls: qbApi, qbFault
insbWoInUse  L55615-55615  function  tests: insp-billing
insbCustomerRow  L55616-55620  function  calls: insbAddrLines, insbEmails  tests: insp-billing
insbQbStubbed  L55622-55622  function  calls: isStaging  tests: insp-billing
insbPublicBooking  L55623-55623  function  calls: inspAdminBooking
insbLoad  L55626-55634  function async  tabs: Insp_Bookings, Insp_Customers  calls: insbEnsureColumns, invalidateTabCache, fetchTab, json
insbTodayEt  L55635-55635  function  calls: inspEtDate
insbPreview  L55637-55648  function async  calls: insbLoad, insbPlan, insbTodayEt, qbLookupExisting, insbEmails, qbAccessToken, insbFail, json, insbPublicBooking  tests: insp-billing
insbOwnerPdf  L55650-55654  function  calls: insbAddrLines, insbNormWO, insbPdfBytes, insbOwnerInvoiceOps  tests: insp-billing
insbIsHold  L55659-55659  function
insbDeliver  L55660-55750  function async  tabs: Insp_Bookings  calls: insbIsHold, insbFail, insbQbInvoicePdf, insbOwnerPdf, insbDollars, _escHtml, invalidateTabCache, fetchTab, updateRowVerified, insbSendMail, insbLogLine
insbComplete  L55752-55879  function async  tabs: Insp_Bookings, Insp_Customers  calls: json, insbLoad, insbPlan, insbTodayEt, insbPublicBooking, insbFail, insbDollars, updateRowVerified, insbLogLine, inspRandToken, insbQbStubbed, qbAccessToken (+15)  tests: insp-billing
insbCustomerConfig  L55881-55901  function async  tabs: Insp_Bookings, Insp_Customers  calls: json, insbEnsureColumns, insbMarkup, insbEmails, insbEmailOk, updateRowVerified, fetchTab, insbFail  tests: insp-billing
insbSetWO  L55903-55915  function async  tabs: Insp_Bookings  calls: insbLoad, insbNormWO, json, fetchTab, insbWoInUse, updateRowVerified, insbLogLine, insbPublicBooking, insbFail  tests: insp-billing
insbBackfillWo  L55922-55961  function async  tabs: Insp_Bookings  calls: json, insbEnsureColumns, invalidateTabCache, insbNormWO, fetchTab, insbWoInUse, updateRowVerified, insbLogLine, logTelemetry  tests: fi-billed-collapse, insp-billing
insbQbBalance  L55964-55972  function async  calls: qbApi, qbFault
insbCheckPaid  L55974-55996  function async  tabs: Insp_Bookings  calls: insbEnsureColumns, invalidateTabCache, fetchTab, json, insbQbStubbed, qbAccessToken, insbQbBalance, updateRowVerified, insbLogLine, insbFail, insbOk  tests: fi-billing-card, insp-billing
insbMarkPaid  L55998-56016  function async  tabs: Insp_Bookings  calls: json, insbLoad, insbPublicBooking, updateRowVerified, insbLogLine, insbTodayEt, insbFail  tests: fi-billing-card, insp-billing
fiBilling  L56018-56027  function async  tabs: Insp_Bookings, Insp_Customers  calls: fiErr, insbEnsureColumns, invalidateTabCache, fetchTab, json, insbPublicBooking  tests: insp-billing
insbQueue  L56029-56045  function async  tabs: Insp_Bookings, Insp_Customers  calls: insbEnsureColumns, fetchTab, insbPublicBooking, insbIsHold, json, insbFail  tests: insp-billing
insbReleaseOwner  L56049-56092  function async  tabs: Insp_Bookings  calls: insbLoad, insbIsHold, json, insbPlan, inspEtDate, insbTodayEt, insbDollars, inspRandToken, updateRowVerified, insbDeliver, insbFail, insbUnlock (+4)  tests: insp-billing
insbCustomerUpdate  L56094-56098  function async  tabs: Insp_Customers  calls: insbFail, json, updateRow  tests: insp-billing
insbPdfDownload  L56100-56114  function async  calls: insbLoad, json, insbQbInvoicePdf, qbAccessToken, insbOwnerPdf, inspEtDate, insbFail  tests: insp-billing
ulid  L56132-56138  function  tests: tasks-list-sync, tasks-store
J  L56182-56182  arrow  tests: appointment-shift, delivery-email-intake, delivery-job-po-prep, fi-visit-bookings (+8)
hex  L56184-56184  arrow  tests: fi-match-originals, fi-round2, fix-check, queue-sync-github-401 (+2)
sha256Hex  L56185-56185  function async  calls: hex
randHex  L56186-56186  function  calls: hex
ctEq  L56187-56187  function
pbkdf2  L56188-56192  function async  calls: hex
normListName  L56195-56195  function  tests: tasks-list-sync
stripMarker  L56198-56203  function  tests: tasks-store
withMarker  L56204-56209  function  tests: tasks-store
googleDueToDate  L56210-56210  function  tests: tasks-store
dateToGoogleDue  L56211-56211  function
stripWaitingPrefix  L56212-56212  function
TasksStore.constructor  L56215-56218  class-method
TasksStore.q  L56219-56219  class-method  tests: tasks-list-sync, tasks-store, tasks-worker
TasksStore.one  L56220-56220  class-method  tests: activity-log, tasks-list-sync, tasks-store, tasks-worker
TasksStore.run  L56221-56221  class-method  tests: activity-log, tasks-list-sync, tasks-store
TasksStore.tx  L56222-56222  class-method  tests: tasks-list-sync
TasksStore.init  L56225-56264  class-method  calls: t  tests: tasks-list-sync, tasks-store, tasks-worker
TasksStore.seed  L56265-56276  class-method  calls: ulid  tests: tasks-store
TasksStore.migrateStatusColours  L56279-56292  class-method  calls: ulid
TasksStore.nextSeq  L56293-56293  class-method
TasksStore.setting  L56294-56294  class-method
TasksStore.settingNum  L56295-56295  class-method
TasksStore.setServerSetting  L56296-56296  class-method
TasksStore.ftsText  L56299-56304  class-method
TasksStore.tagNames  L56305-56309  class-method  tests: tasks-store
TasksStore.ftsPut  L56310-56320  class-method
TasksStore.kindOf  L56321-56321  class-method
TasksStore.afterWrite  L56322-56326  class-method
TasksStore.insertRaw  L56329-56338  class-method  tests: tasks-store
TasksStore.upsertFields  L56340-56361  class-method
TasksStore.coerce  L56362-56370  class-method
TasksStore.touchTask  L56371-56371  class-method
TasksStore.logConflict  L56372-56374  class-method
TasksStore.setTrash  L56375-56380  class-method
TasksStore.purge  L56381-56385  class-method
TasksStore.clampEdited  L56388-56388  class-method
TasksStore.applyMutation  L56389-56414  class-method  calls: ulid  tests: tasks-list-sync
TasksStore.reindexTag  L56416-56424  class-method
TasksStore.checkSingleFacet  L56425-56435  class-method
TasksStore.statusSideEffects  L56436-56441  class-method
TasksStore.push  L56442-56456  class-method async  tests: activity-log, tasks-list-sync, tasks-store, tasks-worker
TasksStore.maxSeq  L56457-56457  class-method  tests: tasks-list-sync
TasksStore.publicRow  L56458-56458  class-method
TasksStore.pull  L56461-56476  class-method  tests: tasks-store, tasks-worker
TasksStore.search  L56479-56499  class-method  tests: tasks-store, tasks-worker
TasksStore.now  L56502-56502  class-method  tests: activity-log, tasks-list-sync, tasks-store, tasks-worker
TasksStore.hasPassword  L56503-56503  class-method
TasksStore.lockState  L56504-56504  class-method
TasksStore.bump  L56505-56512  class-method
TasksStore.clearBumps  L56513-56513  class-method
TasksStore.mintCode  L56514-56521  class-method async  calls: randHex, sha256Hex  tests: tasks-worker
TasksStore.checkCode  L56522-56529  class-method async  calls: ctEq, sha256Hex
TasksStore.setPassword  L56530-56532  class-method async  calls: randHex, pbkdf2
TasksStore.newSession  L56533-56537  class-method async  calls: randHex, ulid, sha256Hex
TasksStore.sessionFrom  L56538-56543  class-method async  calls: sha256Hex
TasksStore.bridgeOk  L56544-56547  class-method async  calls: ctEq, sha256Hex
TasksStore.bget  L56550-56550  class-method  tests: tasks-list-sync
TasksStore.bset  L56551-56551  class-method  tests: tasks-list-sync, tasks-store
TasksStore.mode  L56552-56552  class-method  tests: tasks-store
TasksStore.setMode  L56553-56553  class-method  tests: tasks-list-sync
TasksStore.logSync  L56554-56554  class-method
TasksStore.defaultStatus  L56555-56555  class-method  tests: tasks-list-sync, tasks-store
TasksStore.doneStatus  L56556-56556  class-method  tests: tasks-store
TasksStore.waitingStatusId  L56557-56557  class-method  tests: tasks-store
TasksStore.listForGoogle  L56558-56571  class-method  calls: normListName, ulid
TasksStore.requeueListTasks  L56573-56579  class-method
TasksStore.dupListGroups  L56581-56585  class-method  calls: normListName
TasksStore.mergeDuplicateLists  L56587-56613  class-method
TasksStore.notInGoogleWhere  L56615-56615  class-method
TasksStore.notInGoogleCount  L56616-56616  class-method
TasksStore.selfHeal  L56618-56623  class-method
TasksStore.applyGoogleTask  L56625-56647  class-method  calls: stripWaitingPrefix, stripMarker, googleDueToDate, ulid
TasksStore.ensureProjectFor  L56649-56656  class-method  calls: ulid
TasksStore.ingestGoogle  L56657-56681  class-method async  tests: tasks-list-sync
TasksStore.trackFullListing  L56682-56689  class-method
TasksStore.importCounts  L56690-56698  class-method
TasksStore.applyImport  L56699-56716  class-method
TasksStore.nextStepFor  L56717-56720  class-method
TasksStore.googleOps  L56721-56750  class-method  calls: dateToGoogleDue, withMarker  tests: tasks-list-sync
TasksStore.applyReport  L56751-56768  class-method  tests: tasks-list-sync
TasksStore.ensureListGid  L56769-56775  class-method  calls: normListName, ulid
TasksStore.importKeep  L56778-56796  class-method  calls: ulid
TasksStore.freeTagId  L56797-56804  class-method  calls: ulid
TasksStore.daily  L56807-56824  class-method  tests: tasks-store, tasks-worker
TasksStore.watch  L56826-56843  class-method  tests: tasks-list-sync, tasks-store
TasksStore.mirror  L56844-56848  class-method  tests: tasks-store, tasks-worker
TasksStore.health  L56850-56854  class-method  tests: tasks-list-sync, tasks-store, tasks-worker
TasksStore.fetch  L56857-56991  class-method async  calls: J, ulid, ctEq, sha256Hex, randHex, pbkdf2  tests: activity-log, tasks-list-sync, tasks-store, tasks-worker
TasksStore.tagByName  L56992-56992  class-method
TasksStore.internal  L56995-57000  class-method async  tests: activity-log, tasks-store, tasks-worker
