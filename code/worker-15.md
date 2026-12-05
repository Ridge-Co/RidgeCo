# worker-15 - worker.js lines 54357-56917
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

fiNormalizeRoute  L54357-54388  function  calls: fiStr, fiNormalizeIssue, fiNormalizeEquipment  tests: fi-multi-unit-building, fi-round2
fiRouteNotes  L54389-54404  function async  calls: fiErr, fiTypesLoad, fiTypeOut, routeAI, fiBuildRoutePrompt, aiCreditIsPausedError, fiNormalizeRoute, fiExtractJson, fiRouteUnits, json  tests: fi-round2
fiReadLabel  L54408-54432  function async  tabs: FI_Photos  calls: fiErr, fiEnsureTabs, fiReadFresh, getAccessToken, routeAI, bytesToB64, aiCreditIsPausedError, fiExtractJson, fiNormalizeEquipment, json  tests: asset-registry, fi-electrical-panel, fi-round2
fiOwnerName  L54436-54440  function  tests: fi-round3
fiNormName  L54441-54443  function  tests: fi-round3
fiStreetOf  L54444-54444  function  tests: fi-round3
fiFolderSafe  L54445-54445  function  tests: fi-round3
fiInspFolderName  L54447-54451  function  tests: fi-round3
fiDirectory  L54453-54466  function async  tabs: Owners, Properties, Units  calls: fetchTab, fiOwnerName, json  tests: fi-round3
fiPropertyCreate  L54468-54523  function async  tabs: Owners, Properties, Units  calls: fiStr, fiErr, findSimilarProperties, fetchTab, fiNormName, fiOwnerName, ensureColumns, addOwnerWithQBSync, fiReadFresh, addRow, ownerOnboardInferMarket, unitAddWithDupeCheck (+1)  tests: fi-round3
fiBookingAddrParts  L54529-54532  function
fiBookingLabel  L54533-54533  function
fiBookingOwnerRow  L54535-54542  function  calls: fiNormName, fiOwnerName
fiBookingPropMatches  L54543-54549  function  calls: qbNormAddress  tests: fi-premier-repair
fiBookingOut  L54550-54562  function  calls: fiBookingAddrParts, fiBookingOwnerRow, fiBookingPropMatches, inspFmtEt, inspFmtEtTime, fiBookingLabel, inspSizeText, fiOwnerName
fiBookings  L54563-54577  function async  tabs: Insp_Bookings, Insp_Customers, Owners, Properties  calls: inspEnsureTabsOnce, fiEnsureTabs, fiReadFresh, fetchTab, inspEtDate, fiDupKey, json, fiBookingOut  tests: fi-billed-collapse, fi-premier-repair, fi-visit-bookings
fiBookingStart  L54578-54611  function async  tabs: Insp_Bookings, Insp_Customers, Owners, Properties  calls: fiErr, inspEnsureTabsOnce, fiEnsureTabs, fiReadFresh, fiFindInspection, fetchTab, fiBookingOwnerRow, fiBookingAddrParts, fiBookingPropMatches, fiPropertyCreate, updateRowVerified, fiBookingOut (+1)  tests: fi-visit-bookings
fiPremierRepair  L54617-54704  function async  tabs: Insp_Bookings, Insp_Customers, Owners, Properties  calls: fiErr, inspEnsureTabsOnce, fiEnsureTabs, fiReadFresh, logTelemetry, json, updateRowVerified, normalizePhone, fiFindInspection, fiBookingAddrParts, qbNormAddress, fiStreetOf (+7)  tests: fi-premier-repair
fiReword  L54708-54717  function async  calls: fiStr, fiErr, routeAI, aiCreditIsPausedError, fiExtractJson, fiClean, json  tests: fi-visit-bookings
fiBridgeDrive  L54732-54739  function async
fiBridgeList  L54740-54750  function async  calls: fiBridgeDrive
fiBridgeContext  L54752-54773  function async  tabs: FI_Photos  calls: fiFindInspection, fiErr, getAccessToken, fiDriveSharedRoot, fiBridgeDrive, fiBridgeList, fiReadFresh, ensureColumns
fiOrigBridge  L54774-54863  function async  tabs: FI_Photos  calls: fiErr, fiBridgeContext, json, bytesToB64, fiBridgeList, fiBridgeDrive, fiReadFresh, col, sheetsRequest, fiViewCacheDropInsp, logTelemetry  tests: fi-attach-drive-originals
fiDriveSharedRoot  L54864-54870  function async  tests: fi-attach-drive-originals
fiDriveFindFolders  L54871-54878  function async
fiDriveEnsureFolder  L54880-54888  function async  calls: fiDriveFindFolders
fiDriveChildIds  L54889-54900  function async
fiWriteCells  L54901-54907  function async  calls: sheetsRequest, col
fiInspectionFolder  L54909-54933  function async  calls: fiJoinRow, fiFolderSafe, fiStreetOf, fiDriveSharedRoot, fiDriveEnsureFolder, fiReadFresh, fiInspFolderName, fiDriveFindFolders, fiWriteCells, fiFindInspection
fiFolderOrganize  L54935-54968  function async  tabs: FI_Photos  calls: fiErr, fiEnsureTabs, fiFindInspection, getAccessToken, fiInspectionFolder, fiReadFresh, fiDriveChildIds, fiDriveSharedRoot, json  tests: fi-round3
fiWoValidateGroups  L54977-54991  function
fiWoCollect  L54994-55003  function  tests: fi-wo-convert
fiWoUniqueTitle  L55004-55008  function  calls: fiStr
fiWoAutoGroups  L55011-55025  function  calls: fiWoUniqueTitle  tests: fi-wo-convert
fiWoSevPriority  L55026-55026  function
fiWoBuildPayload  L55028-55053  function  calls: looksLikeAccessDetail, fiStr, fiWoSevPriority  tests: fi-wo-convert
fiWoVendors  L55055-55058  function async  tabs: Vendors  calls: fetchTab, json  tests: fi-wo-convert
fiWoLoad  L55059-55071  function async  calls: fiErr, fiEnsureTabs, fiFindInspection, fiJoinRow
fiWoReadJson  L55072-55072  function async
fiWoPlan  L55073-55102  function async  tabs: FI_Photos, Vendors, Work_Orders  calls: fiWoLoad, fiWoCollect, fiWoAutoGroups, fiErr, json, fetchTab, fiReadFresh, fiWoBuildPayload  tests: fi-wo-convert
fiWoCreate  L55103-55165  function async  tabs: FI_Photos, Vendors, Work_Orders  calls: fiWoLoad, fiWoCollect, fiErr, ensureColumns, fetchTab, fiReadFresh, fiWoBuildPayload, fiWoReadJson, createWorkOrder, updateWOFields, assignVendor, logAttachment (+4)  tests: fi-wo-convert
assetNormSerial  L55182-55182  arrow
assetNormText  L55183-55183  arrow
assetFindDuplicate  L55185-55196  function  calls: assetNormSerial, assetNormText  tests: asset-registry
assetRoute  L55197-55207  function async  calls: sheetsQuotaBusyError, logTelemetry, fiErr  tests: asset-registry
assetRows  L55209-55212  function async  tabs: Asset_Registry  calls: fetchTab, isMissingTabError
assetTelemetry  L55213-55216  function async  calls: logTelemetry
assetReadNameplate  L55217-55245  function async  calls: fiErr, routeAI, aiCreditIsPausedError, assetTelemetry, fiExtractJson, fiNormalizeEquipment, json, assetFindDuplicate, assetRows  tests: asset-registry
assetSave  L55246-55277  function async  tabs: Asset_Registry, Properties, Units  calls: fiNormalizeEquipment, fiErr, fetchTab, ensureTab, ensureColumns, assetFindDuplicate, assetRows, fiStr, addRow, assetTelemetry, invalidateTabCache, json  tests: asset-registry
assetList  L55278-55284  function async  calls: assetRows, assetTelemetry, json  tests: asset-registry
insbRateCents  L55309-55309  function  tests: insp-billing
insbTripCents  L55311-55323  function  calls: insbRateCents  tests: insp-billing
insbMarkup  L55325-55336  function  tests: insp-billing
insbNormWO  L55338-55338  function  tests: fi-billing-card, insp-billing, insp-book-wo-optional
insbOwnerInvoiceNumber  L55340-55345  function  calls: insbNormWO  tests: insp-billing
insbDollars  L55346-55346  function  tests: insp-billing
insbMDY  L55347-55347  function  tests: insp-billing
insbEmails  L55348-55348  function  tests: insp-billing
insbEmailOk  L55349-55349  function  tests: insp-billing
insbAddrLines  L55351-55356  function  tests: insp-billing
insbRecipients  L55360-55371  function  calls: insbEmails, insbEmailOk  tests: insp-billing
insbPlan  L55374-55417  function  calls: insbNormWO, insbTripCents, insbRecipients, insbOwnerInvoiceNumber, insbMarkup, insbAddrLines, inspAddDays  tests: insp-billing
insbAscii  L55421-55423  function  tests: insp-billing
insbTextWidth  L55424-55424  function  calls: insbAscii  tests: insp-billing
insbWrap  L55425-55429  function  calls: insbAscii, insbTextWidth  tests: insp-billing
insbPdfEsc  L55430-55430  function  calls: insbAscii
insbPdfBytes  L55432-55462  function  calls: insbTextWidth, insbPdfEsc  tests: insp-billing
insbOwnerInvoiceOps  L55466-55494  function  calls: insbWrap, insbMDY, insbTextWidth, insbDollars  tests: insp-billing
insbEnsureColumns  L55496-55499  function async  tabs: Insp_Bookings, Insp_Customers  calls: ensureColumns
insbJobType  L55504-55504  function  tests: insp-billing
insbFail  L55505-55508  function async  calls: logTelemetry, insbJobType  tests: fi-billing-card
insbOk  L55510-55513  function async  calls: logTelemetry
insbUnlock  L55515-55522  function async  tabs: Insp_Bookings  calls: invalidateTabCache, fetchTab, updateRowVerified, insbFail
insbLogLine  L55523-55523  function
insbB64  L55525-55525  function  calls: _b64urlBytes  tests: insp-billing
insbSendMail  L55528-55562  function async  calls: demoGuardEmail, isStaging, fetchConfig, gmailAccessToken, insbB64, _utf8B64url  tests: demo-guard
insbQbInvoicePdf  L55564-55570  function async  calls: qbBase
insbQbItem  L55573-55597  function async  calls: fetchConfig, qbApi, qbFault, qbDupId, failSetConfig, insbFail
insbQbFindInvoice  L55600-55610  function async  calls: qbApi, qbFault
insbWoInUse  L55611-55611  function  tests: insp-billing
insbCustomerRow  L55612-55616  function  calls: insbAddrLines, insbEmails  tests: insp-billing
insbQbStubbed  L55618-55618  function  calls: isStaging  tests: insp-billing
insbPublicBooking  L55619-55619  function  calls: inspAdminBooking
insbLoad  L55622-55630  function async  tabs: Insp_Bookings, Insp_Customers  calls: insbEnsureColumns, invalidateTabCache, fetchTab, json
insbTodayEt  L55631-55631  function  calls: inspEtDate
insbPreview  L55633-55644  function async  calls: insbLoad, insbPlan, insbTodayEt, qbLookupExisting, insbEmails, qbAccessToken, insbFail, json, insbPublicBooking  tests: insp-billing
insbOwnerPdf  L55646-55650  function  calls: insbAddrLines, insbNormWO, insbPdfBytes, insbOwnerInvoiceOps  tests: insp-billing
insbIsHold  L55655-55655  function
insbDeliver  L55656-55746  function async  tabs: Insp_Bookings  calls: insbIsHold, insbFail, insbQbInvoicePdf, insbOwnerPdf, insbDollars, _escHtml, invalidateTabCache, fetchTab, updateRowVerified, insbSendMail, insbLogLine
insbComplete  L55748-55875  function async  tabs: Insp_Bookings, Insp_Customers  calls: json, insbLoad, insbPlan, insbTodayEt, insbPublicBooking, insbFail, insbDollars, updateRowVerified, insbLogLine, inspRandToken, insbQbStubbed, qbAccessToken (+15)  tests: insp-billing
insbCustomerConfig  L55877-55897  function async  tabs: Insp_Bookings, Insp_Customers  calls: json, insbEnsureColumns, insbMarkup, insbEmails, insbEmailOk, updateRowVerified, fetchTab, insbFail  tests: insp-billing
insbSetWO  L55899-55911  function async  tabs: Insp_Bookings  calls: insbLoad, insbNormWO, json, fetchTab, insbWoInUse, updateRowVerified, insbLogLine, insbPublicBooking, insbFail  tests: insp-billing
insbBackfillWo  L55918-55957  function async  tabs: Insp_Bookings  calls: json, insbEnsureColumns, invalidateTabCache, insbNormWO, fetchTab, insbWoInUse, updateRowVerified, insbLogLine, logTelemetry  tests: fi-billed-collapse, insp-billing
insbQbBalance  L55960-55968  function async  calls: qbApi, qbFault
insbCheckPaid  L55970-55992  function async  tabs: Insp_Bookings  calls: insbEnsureColumns, invalidateTabCache, fetchTab, json, insbQbStubbed, qbAccessToken, insbQbBalance, updateRowVerified, insbLogLine, insbFail, insbOk  tests: fi-billing-card, insp-billing
insbMarkPaid  L55994-56012  function async  tabs: Insp_Bookings  calls: json, insbLoad, insbPublicBooking, updateRowVerified, insbLogLine, insbTodayEt, insbFail  tests: fi-billing-card, insp-billing
fiBilling  L56014-56023  function async  tabs: Insp_Bookings, Insp_Customers  calls: fiErr, insbEnsureColumns, invalidateTabCache, fetchTab, json, insbPublicBooking  tests: insp-billing
insbQueue  L56025-56041  function async  tabs: Insp_Bookings, Insp_Customers  calls: insbEnsureColumns, fetchTab, insbPublicBooking, insbIsHold, json, insbFail  tests: insp-billing
insbReleaseOwner  L56045-56088  function async  tabs: Insp_Bookings  calls: insbLoad, insbIsHold, json, insbPlan, inspEtDate, insbTodayEt, insbDollars, inspRandToken, updateRowVerified, insbDeliver, insbFail, insbUnlock (+4)  tests: insp-billing
insbCustomerUpdate  L56090-56094  function async  tabs: Insp_Customers  calls: insbFail, json, updateRow  tests: insp-billing
insbPdfDownload  L56096-56110  function async  calls: insbLoad, json, insbQbInvoicePdf, qbAccessToken, insbOwnerPdf, inspEtDate, insbFail  tests: insp-billing
ulid  L56128-56134  function  tests: tasks-store
J  L56178-56178  arrow  tests: appointment-shift, delivery-email-intake, delivery-job-po-prep, fi-visit-bookings (+8)
hex  L56180-56180  arrow  tests: fi-match-originals, fi-round2, fix-check, queue-sync-github-401 (+2)
sha256Hex  L56181-56181  function async  calls: hex
randHex  L56182-56182  function  calls: hex
ctEq  L56183-56183  function
pbkdf2  L56184-56188  function async  calls: hex
stripMarker  L56191-56196  function  tests: tasks-store
withMarker  L56197-56202  function  tests: tasks-store
googleDueToDate  L56203-56203  function  tests: tasks-store
dateToGoogleDue  L56204-56204  function
stripWaitingPrefix  L56205-56205  function
TasksStore.constructor  L56208-56211  class-method
TasksStore.q  L56212-56212  class-method  tests: tasks-store, tasks-worker
TasksStore.one  L56213-56213  class-method  tests: activity-log, tasks-store, tasks-worker
TasksStore.run  L56214-56214  class-method  tests: activity-log, tasks-store
TasksStore.tx  L56215-56215  class-method
TasksStore.init  L56218-56257  class-method  calls: t  tests: tasks-store, tasks-worker
TasksStore.seed  L56258-56269  class-method  calls: ulid  tests: tasks-store
TasksStore.migrateStatusColours  L56272-56285  class-method  calls: ulid
TasksStore.nextSeq  L56286-56286  class-method
TasksStore.setting  L56287-56287  class-method
TasksStore.settingNum  L56288-56288  class-method
TasksStore.setServerSetting  L56289-56289  class-method
TasksStore.ftsText  L56292-56297  class-method
TasksStore.tagNames  L56298-56302  class-method  tests: tasks-store
TasksStore.ftsPut  L56303-56313  class-method
TasksStore.kindOf  L56314-56314  class-method
TasksStore.afterWrite  L56315-56319  class-method
TasksStore.insertRaw  L56322-56331  class-method  tests: tasks-store
TasksStore.upsertFields  L56333-56354  class-method
TasksStore.coerce  L56355-56363  class-method
TasksStore.touchTask  L56364-56364  class-method
TasksStore.logConflict  L56365-56367  class-method
TasksStore.setTrash  L56368-56373  class-method
TasksStore.purge  L56374-56378  class-method
TasksStore.clampEdited  L56381-56381  class-method
TasksStore.applyMutation  L56382-56404  class-method  calls: ulid
TasksStore.reindexTag  L56406-56414  class-method
TasksStore.checkSingleFacet  L56415-56425  class-method
TasksStore.statusSideEffects  L56426-56431  class-method
TasksStore.push  L56432-56446  class-method async  tests: activity-log, tasks-store, tasks-worker
TasksStore.maxSeq  L56447-56447  class-method
TasksStore.publicRow  L56448-56448  class-method
TasksStore.pull  L56451-56466  class-method  tests: tasks-store, tasks-worker
TasksStore.search  L56469-56489  class-method  tests: tasks-store, tasks-worker
TasksStore.now  L56492-56492  class-method  tests: activity-log, tasks-store, tasks-worker
TasksStore.hasPassword  L56493-56493  class-method
TasksStore.lockState  L56494-56494  class-method
TasksStore.bump  L56495-56502  class-method
TasksStore.clearBumps  L56503-56503  class-method
TasksStore.mintCode  L56504-56511  class-method async  calls: randHex, sha256Hex  tests: tasks-worker
TasksStore.checkCode  L56512-56519  class-method async  calls: ctEq, sha256Hex
TasksStore.setPassword  L56520-56522  class-method async  calls: randHex, pbkdf2
TasksStore.newSession  L56523-56527  class-method async  calls: randHex, ulid, sha256Hex
TasksStore.sessionFrom  L56528-56533  class-method async  calls: sha256Hex
TasksStore.bridgeOk  L56534-56537  class-method async  calls: ctEq, sha256Hex
TasksStore.bget  L56540-56540  class-method
TasksStore.bset  L56541-56541  class-method  tests: tasks-store
TasksStore.mode  L56542-56542  class-method  tests: tasks-store
TasksStore.setMode  L56543-56543  class-method
TasksStore.logSync  L56544-56544  class-method
TasksStore.defaultStatus  L56545-56545  class-method  tests: tasks-store
TasksStore.doneStatus  L56546-56546  class-method  tests: tasks-store
TasksStore.waitingStatusId  L56547-56547  class-method  tests: tasks-store
TasksStore.listForGoogle  L56548-56553  class-method  calls: ulid
TasksStore.applyGoogleTask  L56555-56577  class-method  calls: stripWaitingPrefix, stripMarker, googleDueToDate, ulid
TasksStore.ensureProjectFor  L56579-56586  class-method  calls: ulid
TasksStore.ingestGoogle  L56587-56610  class-method async
TasksStore.trackFullListing  L56611-56618  class-method
TasksStore.importCounts  L56619-56627  class-method
TasksStore.applyImport  L56628-56645  class-method
TasksStore.nextStepFor  L56646-56649  class-method
TasksStore.googleOps  L56650-56678  class-method  calls: dateToGoogleDue, withMarker
TasksStore.applyReport  L56679-56696  class-method
TasksStore.ensureListGid  L56697-56701  class-method  calls: ulid
TasksStore.importKeep  L56704-56722  class-method  calls: ulid
TasksStore.freeTagId  L56723-56730  class-method  calls: ulid
TasksStore.daily  L56733-56750  class-method  tests: tasks-store, tasks-worker
TasksStore.watch  L56752-56760  class-method  tests: tasks-store
TasksStore.mirror  L56761-56765  class-method  tests: tasks-store, tasks-worker
TasksStore.health  L56767-56771  class-method  tests: tasks-store, tasks-worker
TasksStore.fetch  L56774-56908  class-method async  calls: J, ulid, ctEq, sha256Hex, randHex, pbkdf2  tests: activity-log, tasks-store, tasks-worker
TasksStore.tagByName  L56909-56909  class-method
TasksStore.internal  L56912-56917  class-method async  tests: activity-log, tasks-store, tasks-worker
