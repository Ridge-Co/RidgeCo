# worker-16 - worker.js lines 57245-60191
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

assetIsoDate  L57245-57255  function  tests: asset-outlook, asset-warranty
assetAddMonths  L57257-57262  function  tests: asset-warranty
assetWarrantyStatus  L57265-57275  function  calls: assetIsoDate, assetAddMonths  tests: asset-warranty
assetKindsForText  L57292-57297  function  tests: asset-warranty
assetWarrantyInput  L57299-57309  function  calls: assetIsoDate  tests: asset-warranty
assetEasternToday  L57310-57310  arrow  tests: asset-outlook, asset-warranty
assetWarrantyCheck  L57314-57338  function async  tabs: Work_Orders  calls: fetchTab, fiErr, assetEasternToday, assetRows, assetWarrantyStatus, assetKindsForText, assetNormSerial, assetIsoDate, json  tests: asset-warranty
assetLifeTable  L57354-57365  function  tests: asset-outlook
assetInstallYear  L57367-57374  function  calls: assetIsoDate  tests: asset-outlook
assetBand  L57375-57384  function  tests: asset-outlook
assetOutlook  L57387-57436  function async  tabs: Asset_Registry, Properties, Units  calls: assetEasternToday, fetchTabs, isMissingTabError, fetchConfig, assetLifeTable, assetTelemetry, assetInstallYear, assetBand, json  tests: asset-outlook
recallNormModel  L57458-57458  arrow  tests: asset-recall
recallNormBrand  L57459-57459  arrow
recallText  L57461-57464  function
recallMatch  L57468-57478  function  calls: recallNormModel, recallText  tests: asset-recall
recallUrl  L57480-57482  function  tests: asset-recall
recallFetch  L57484-57501  function async  calls: recallUrl  tests: asset-recall
recallSince  L57503-57507  function  tests: asset-recall
recallGroupByBrand  L57509-57519  function  calls: recallNormBrand, recallNormModel  tests: asset-recall
recallRows  L57520-57523  function async  tabs: Asset_Recalls  calls: fetchTab, isMissingTabError
recallTelemetry  L57524-57527  function async  calls: logTelemetry
recallReadProgress  L57529-57534  function async  calls: fetchConfig
recallWriteConfig  L57535-57539  function async  calls: setConfigKey
recallBuildRow  L57541-57545  function  tests: asset-recall
schedRunAssetRecallCheck  L57548-57633  function async  tabs: Asset_Recalls, Asset_Registry, Properties, Units  calls: fetchTab, isMissingTabError, recallTelemetry, recallGroupByBrand, recallReadProgress, recallSince, ensureTab, ensureColumns, recallRows, recallFetch, recallMatch, updateRowVerified (+5)  tests: asset-recall
recallList  L57634-57640  function async  calls: fiErr, recallRows, json, fetchConfig  tests: asset-recall
recallSetStatus  L57641-57652  function async  tabs: Asset_Recalls  calls: fiErr, recallRows, updateRowVerified, json  tests: asset-recall
insbRateCents  L57677-57677  function  tests: insp-billing
insbTripCents  L57679-57691  function  calls: insbRateCents  tests: insp-billing
insbMarkup  L57693-57704  function  tests: insp-billing
insbNormWO  L57706-57706  function  tests: fi-billing-card, insp-billing, insp-book-wo-optional
insbOwnerInvoiceNumber  L57708-57713  function  calls: insbNormWO  tests: insp-billing
insbDollars  L57714-57714  function  tests: insp-billing
insbMDY  L57715-57715  function  tests: insp-billing
insbEmails  L57716-57716  function  tests: insp-billing
insbEmailOk  L57717-57717  function  tests: insp-billing
insbAddrLines  L57719-57724  function  tests: insp-billing
insbRecipients  L57728-57739  function  calls: insbEmails, insbEmailOk  tests: insp-billing
insbPlan  L57742-57785  function  calls: insbNormWO, insbTripCents, insbRecipients, insbOwnerInvoiceNumber, insbMarkup, insbAddrLines, inspAddDays  tests: insp-billing
insbAscii  L57789-57791  function  tests: insp-billing
insbTextWidth  L57792-57792  function  calls: insbAscii  tests: insp-billing
insbWrap  L57793-57797  function  calls: insbAscii, insbTextWidth  tests: insp-billing
insbPdfEsc  L57798-57798  function  calls: insbAscii
insbPdfBytes  L57800-57830  function  calls: insbTextWidth, insbPdfEsc  tests: insp-billing
insbOwnerInvoiceOps  L57834-57862  function  calls: insbWrap, insbMDY, insbTextWidth, insbDollars  tests: insp-billing
insbEnsureColumns  L57864-57867  function async  tabs: Insp_Bookings, Insp_Customers  calls: ensureColumns
insbJobType  L57872-57872  function  tests: insp-billing
insbFail  L57873-57876  function async  calls: logTelemetry, insbJobType  tests: fi-billing-card
insbOk  L57878-57881  function async  calls: logTelemetry
insbUnlock  L57883-57890  function async  tabs: Insp_Bookings  calls: invalidateTabCache, fetchTab, updateRowVerified, insbFail
insbLogLine  L57891-57891  function
insbB64  L57893-57893  function  calls: _b64urlBytes  tests: insp-billing
insbSendMail  L57896-57930  function async  calls: demoGuardEmail, isStaging, fetchConfig, gmailAccessToken, insbB64, _utf8B64url  tests: demo-guard
insbQbInvoicePdf  L57932-57938  function async  calls: qbBase
insbQbItem  L57941-57965  function async  calls: fetchConfig, qbApi, qbFault, qbDupId, failSetConfig, insbFail
insbQbFindInvoice  L57968-57978  function async  calls: qbApi, qbFault
insbWoInUse  L57979-57979  function  tests: insp-billing
insbCustomerRow  L57980-57984  function  calls: insbAddrLines, insbEmails  tests: insp-billing
insbQbStubbed  L57986-57986  function  calls: isStaging  tests: insp-billing
insbPublicBooking  L57987-57987  function  calls: inspAdminBooking
insbLoad  L57990-57998  function async  tabs: Insp_Bookings, Insp_Customers  calls: insbEnsureColumns, invalidateTabCache, fetchTab, json
insbTodayEt  L57999-57999  function  calls: inspEtDate
insbPreview  L58001-58012  function async  calls: insbLoad, insbPlan, insbTodayEt, qbLookupExisting, insbEmails, qbAccessToken, insbFail, json, insbPublicBooking  tests: insp-billing
insbOwnerPdf  L58014-58018  function  calls: insbAddrLines, insbNormWO, insbPdfBytes, insbOwnerInvoiceOps  tests: insp-billing
insbIsHold  L58023-58023  function
insbDeliver  L58024-58114  function async  tabs: Insp_Bookings  calls: insbIsHold, insbFail, insbQbInvoicePdf, insbOwnerPdf, insbDollars, _escHtml, invalidateTabCache, fetchTab, updateRowVerified, insbSendMail, insbLogLine
insbComplete  L58116-58243  function async  tabs: Insp_Bookings, Insp_Customers  calls: json, insbLoad, insbPlan, insbTodayEt, insbPublicBooking, insbFail, insbDollars, updateRowVerified, insbLogLine, inspRandToken, insbQbStubbed, qbAccessToken (+15)  tests: insp-billing
insbCustomerConfig  L58245-58265  function async  tabs: Insp_Bookings, Insp_Customers  calls: json, insbEnsureColumns, insbMarkup, insbEmails, insbEmailOk, updateRowVerified, fetchTab, insbFail  tests: insp-billing
insbSetWO  L58267-58279  function async  tabs: Insp_Bookings  calls: insbLoad, insbNormWO, json, fetchTab, insbWoInUse, updateRowVerified, insbLogLine, insbPublicBooking, insbFail  tests: insp-billing
insbBackfillWo  L58286-58325  function async  tabs: Insp_Bookings  calls: json, insbEnsureColumns, invalidateTabCache, insbNormWO, fetchTab, insbWoInUse, updateRowVerified, insbLogLine, logTelemetry  tests: fi-billed-collapse, insp-billing
insbQbBalance  L58328-58336  function async  calls: qbApi, qbFault
insbCheckPaid  L58338-58360  function async  tabs: Insp_Bookings  calls: insbEnsureColumns, invalidateTabCache, fetchTab, json, insbQbStubbed, qbAccessToken, insbQbBalance, updateRowVerified, insbLogLine, insbFail, insbOk  tests: fi-billing-card, insp-billing
insbMarkPaid  L58362-58380  function async  tabs: Insp_Bookings  calls: json, insbLoad, insbPublicBooking, updateRowVerified, insbLogLine, insbTodayEt, insbFail  tests: fi-billing-card, insp-billing
fiBilling  L58382-58391  function async  tabs: Insp_Bookings, Insp_Customers  calls: fiErr, insbEnsureColumns, invalidateTabCache, fetchTab, json, insbPublicBooking  tests: insp-billing
insbQueue  L58393-58409  function async  tabs: Insp_Bookings, Insp_Customers  calls: insbEnsureColumns, fetchTab, insbPublicBooking, insbIsHold, json, insbFail  tests: insp-billing
insbReleaseOwner  L58413-58456  function async  tabs: Insp_Bookings  calls: insbLoad, insbIsHold, json, insbPlan, inspEtDate, insbTodayEt, insbDollars, inspRandToken, updateRowVerified, insbDeliver, insbFail, insbUnlock (+4)  tests: insp-billing
insbCustomerUpdate  L58458-58462  function async  tabs: Insp_Customers  calls: insbFail, json, updateRow  tests: insp-billing
insbPdfDownload  L58464-58478  function async  calls: insbLoad, json, insbQbInvoicePdf, qbAccessToken, insbOwnerPdf, inspEtDate, insbFail  tests: insp-billing
ulid  L58496-58502  function  tests: tasks-list-sync, tasks-store
J  L58546-58546  arrow  tests: appointment-shift, delivery-email-intake, delivery-job-po-prep, fi-visit-bookings (+8)
hex  L58548-58548  arrow  tests: fi-match-originals, fi-round2, fix-check, helper-vendors (+5)
sha256Hex  L58549-58549  function async  calls: hex
randHex  L58550-58550  function  calls: hex
ctEq  L58551-58551  function
pbkdf2  L58552-58556  function async  calls: hex
normListName  L58559-58559  function  tests: tasks-list-sync
stripMarker  L58562-58567  function  tests: tasks-store
withMarker  L58568-58573  function  tests: tasks-store
googleDueToDate  L58574-58574  function  tests: tasks-store
dateToGoogleDue  L58575-58575  function
stripWaitingPrefix  L58576-58576  function
TasksStore.constructor  L58579-58582  class-method
TasksStore.q  L58583-58583  class-method  tests: tasks-list-sync, tasks-store, tasks-worker
TasksStore.one  L58584-58584  class-method  tests: activity-log, tasks-list-sync, tasks-store, tasks-worker
TasksStore.run  L58585-58585  class-method  tests: activity-log, tasks-list-sync, tasks-store
TasksStore.tx  L58586-58586  class-method  tests: tasks-list-sync
TasksStore.init  L58589-58628  class-method  calls: t  tests: tasks-list-sync, tasks-store, tasks-worker
TasksStore.seed  L58629-58640  class-method  calls: ulid  tests: tasks-store
TasksStore.migrateStatusColours  L58643-58656  class-method  calls: ulid
TasksStore.nextSeq  L58657-58657  class-method
TasksStore.setting  L58658-58658  class-method
TasksStore.settingNum  L58659-58659  class-method
TasksStore.setServerSetting  L58660-58660  class-method
TasksStore.ftsText  L58663-58668  class-method
TasksStore.tagNames  L58669-58673  class-method  tests: tasks-store
TasksStore.ftsPut  L58674-58684  class-method
TasksStore.kindOf  L58685-58685  class-method
TasksStore.afterWrite  L58686-58690  class-method
TasksStore.insertRaw  L58693-58702  class-method  tests: tasks-store
TasksStore.upsertFields  L58704-58725  class-method
TasksStore.coerce  L58726-58734  class-method
TasksStore.touchTask  L58735-58735  class-method
TasksStore.logConflict  L58736-58738  class-method
TasksStore.setTrash  L58739-58744  class-method
TasksStore.purge  L58745-58749  class-method
TasksStore.clampEdited  L58752-58752  class-method
TasksStore.applyMutation  L58753-58778  class-method  calls: ulid  tests: tasks-list-sync
TasksStore.reindexTag  L58780-58788  class-method
TasksStore.checkSingleFacet  L58789-58799  class-method
TasksStore.statusSideEffects  L58800-58805  class-method
TasksStore.push  L58806-58820  class-method async  tests: activity-log, tasks-list-sync, tasks-store, tasks-worker
TasksStore.maxSeq  L58821-58821  class-method  tests: tasks-list-sync
TasksStore.publicRow  L58822-58822  class-method
TasksStore.pull  L58825-58840  class-method  tests: tasks-store, tasks-worker
TasksStore.search  L58843-58863  class-method  tests: tasks-store, tasks-worker
TasksStore.now  L58866-58866  class-method  tests: activity-log, tasks-list-sync, tasks-store, tasks-worker
TasksStore.hasPassword  L58867-58867  class-method
TasksStore.lockState  L58868-58868  class-method
TasksStore.bump  L58869-58876  class-method
TasksStore.clearBumps  L58877-58877  class-method
TasksStore.mintCode  L58878-58885  class-method async  calls: randHex, sha256Hex  tests: tasks-worker
TasksStore.checkCode  L58886-58893  class-method async  calls: ctEq, sha256Hex
TasksStore.setPassword  L58894-58896  class-method async  calls: randHex, pbkdf2
TasksStore.newSession  L58897-58901  class-method async  calls: randHex, ulid, sha256Hex
TasksStore.sessionFrom  L58902-58907  class-method async  calls: sha256Hex
TasksStore.bridgeOk  L58908-58911  class-method async  calls: ctEq, sha256Hex
TasksStore.bget  L58914-58914  class-method  tests: tasks-list-sync
TasksStore.bset  L58915-58915  class-method  tests: tasks-list-sync, tasks-store
TasksStore.mode  L58916-58916  class-method  tests: tasks-store
TasksStore.setMode  L58917-58917  class-method  tests: tasks-list-sync
TasksStore.logSync  L58918-58918  class-method
TasksStore.defaultStatus  L58919-58919  class-method  tests: tasks-list-sync, tasks-store
TasksStore.doneStatus  L58920-58920  class-method  tests: tasks-store
TasksStore.waitingStatusId  L58921-58921  class-method  tests: tasks-store
TasksStore.listForGoogle  L58922-58935  class-method  calls: normListName, ulid
TasksStore.requeueListTasks  L58937-58943  class-method
TasksStore.dupListGroups  L58945-58949  class-method  calls: normListName
TasksStore.mergeDuplicateLists  L58951-58977  class-method
TasksStore.notInGoogleWhere  L58979-58979  class-method
TasksStore.notInGoogleCount  L58980-58980  class-method
TasksStore.selfHeal  L58982-58987  class-method
TasksStore.applyGoogleTask  L58989-59011  class-method  calls: stripWaitingPrefix, stripMarker, googleDueToDate, ulid
TasksStore.ensureProjectFor  L59013-59020  class-method  calls: ulid
TasksStore.ingestGoogle  L59021-59045  class-method async  tests: tasks-list-sync
TasksStore.trackFullListing  L59046-59053  class-method
TasksStore.importCounts  L59054-59062  class-method
TasksStore.applyImport  L59063-59080  class-method
TasksStore.nextStepFor  L59081-59084  class-method
TasksStore.googleOps  L59085-59114  class-method  calls: dateToGoogleDue, withMarker  tests: tasks-list-sync
TasksStore.applyReport  L59115-59132  class-method  tests: tasks-list-sync
TasksStore.ensureListGid  L59133-59139  class-method  calls: normListName, ulid
TasksStore.importKeep  L59142-59160  class-method  calls: ulid
TasksStore.freeTagId  L59161-59168  class-method  calls: ulid
TasksStore.daily  L59171-59188  class-method  tests: tasks-store, tasks-worker
TasksStore.watch  L59190-59207  class-method  tests: tasks-list-sync, tasks-store
TasksStore.mirror  L59208-59212  class-method  tests: tasks-store, tasks-worker
TasksStore.health  L59214-59218  class-method  tests: tasks-list-sync, tasks-store, tasks-worker
TasksStore.fetch  L59221-59355  class-method async  calls: J, ulid, ctEq, sha256Hex, randHex, pbkdf2  tests: activity-log, tasks-list-sync, tasks-store, tasks-worker
TasksStore.tagByName  L59356-59356  class-method
TasksStore.internal  L59359-59364  class-method async  tests: activity-log, tasks-store, tasks-worker
J  L59392-59392  arrow  tests: appointment-shift, delivery-email-intake, delivery-job-po-prep, fi-visit-bookings (+8)
hex  L59394-59394  arrow  tests: fi-match-originals, fi-round2, fix-check, helper-vendors (+5)
crewSha256  L59395-59395  function async  calls: hex  tests: crew-store
randHex  L59396-59396  function  calls: hex
newId  L59397-59397  function  calls: randHex  tests: auth-session-pin-failure-reports, money-proposals-qb-link-failure-reports, money-receipts-qb-failure-reports, wo-split
ctEq  L59398-59398  function
pinHash  L59399-59403  function async  calls: hex
clip  L59404-59404  arrow  tests: fi-round2, rc-ui
crewNewToken  L59405-59405  function  calls: randHex
firstName  L59406-59406  function
codeAllowed  L59410-59414  function  tests: crew-store
validPin  L59415-59415  function
crewVisitPlan  L59420-59427  function  tests: crew-store
crewSummary  L59430-59454  function  calls: esc  tests: crew-checklist, crew-stock, crew-store
stockState  L59463-59476  function  tests: crew-stock
stockOneMoreUse  L59478-59478  function  calls: stockState  tests: crew-stock
parseStores  L59479-59482  function  calls: clip
etDate  L59489-59489  function  tests: crew-checklist, fi-premier-repair, fi-visit-bookings, overnight-heartbeat
validDate  L59490-59490  function
dayNum  L59491-59491  function
addDays  L59492-59492  function  calls: dayNum  tests: crew-checklist, tenant-roster, vendor-job-order
etDayDiff  L59494-59494  function  calls: dayNum, etDate  tests: crew-checklist
dateToMs  L59495-59495  function  tests: crew-checklist
isRecurring  L59496-59496  arrow
taskDue  L59498-59502  function  calls: isRecurring, etDayDiff  tests: crew-checklist
taskNextDue  L59503-59506  function  calls: isRecurring, addDays, etDate  tests: crew-checklist
taskForPerson  L59508-59515  function  tests: crew-checklist
validWho  L59516-59516  function
pickDeepArea  L59519-59528  function  calls: etDayDiff  tests: crew-checklist
restockLines  L59531-59534  function  calls: isRecurring  tests: crew-checklist
parseArr  L59535-59535  arrow
CrewStore.constructor  L59538-59538  class-method
CrewStore.q  L59539-59539  class-method  tests: crew-visit-worker
CrewStore.one  L59540-59540  class-method  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.run  L59541-59541  class-method  tests: crew-stock, crew-store, crew-visit-worker, crew-worker
CrewStore.tx  L59542-59542  class-method
CrewStore.init  L59544-59574  class-method  tests: crew-visit-worker, crew-worker
CrewStore.event  L59575-59575  class-method  calls: clip  tests: crew-checklist, crew-stock
CrewStore.person  L59576-59576  class-method  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.site  L59577-59577  class-method  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.fetch  L59579-59593  class-method async  calls: J, out  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.fail  L59594-59594  class-method  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.internal  L59597-59649  class-method async  calls: clip, parseStores  tests: crew-checklist, crew-stock, crew-store
CrewStore.page  L59651-59665  class-method  calls: validDate, etDate, firstName  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.vid  L59668-59668  class-method  tests: crew-checklist, crew-visit-worker
CrewStore.visitRow  L59669-59669  class-method
CrewStore.visitPublic  L59670-59674  class-method  calls: parseArr
CrewStore.ensureVisit  L59676-59681  class-method
CrewStore.assigned  L59683-59688  class-method  tests: crew-checklist, crew-store, crew-visit-worker, crew-worker
CrewStore.siteInfo  L59689-59689  class-method
CrewStore.deepEligible  L59690-59690  class-method  calls: parseArr
CrewStore.siteSlice  L59692-59711  class-method  calls: taskForPerson, taskDue, pickDeepArea, restockLines
CrewStore.slices  L59712-59718  class-method  calls: validDate, etDate  tests: crew-checklist
CrewStore.cleanPlan  L59719-59722  class-method  calls: validDate, clip
CrewStore.visit  L59723-59788  class-method  calls: validDate, etDate, firstName, clip, parseArr, taskForPerson, isRecurring  tests: crew-checklist, crew-store, crew-visit-worker, crew-worker
CrewStore.cleanRowId  L59790-59790  class-method
CrewStore.photoGuard  L59794-59799  class-method  calls: validDate, dayNum
CrewStore.photoIntent  L59800-59811  class-method  calls: validDate, etDate, clip
CrewStore.photoName  L59813-59819  class-method  calls: validDate, etDate, firstName
CrewStore.photoAttach  L59820-59834  class-method  calls: parseArr
CrewStore.setPin  L59836-59844  class-method async  calls: validPin, randHex, pinHash
CrewStore.codes  L59846-59874  class-method async  calls: codeAllowed, validPin, ctEq, pinHash  tests: crew-stock, crew-store, crew-worker
CrewStore.admin  L59877-60032  class-method async  calls: clip, newId, crewNewToken, crewSha256, validDate, etDate, dateToMs  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.saveArea  L60033-60044  class-method  calls: clip, newId
CrewStore.taskFields  L60046-60056  class-method  calls: clip, validWho
CrewStore.saveTask  L60057-60067  class-method  calls: newId, clip
CrewStore.checklistBulk  L60070-60095  class-method  calls: clip, newId
CrewStore.saveAreaBulk  L60096-60099  class-method  calls: newId
CrewStore.amountText  L60100-60104  class-method
CrewStore.locName  L60105-60105  class-method
CrewStore.itemPublic  L60107-60114  class-method  calls: stockState, firstName, stockOneMoreUse
CrewStore.setCount  L60116-60129  class-method  calls: stockState
CrewStore.stockTap  L60130-60146  class-method  calls: firstName
CrewStore.cleanCount  L60147-60152  class-method
CrewStore.itemFields  L60153-60162  class-method  calls: clip, parseStores
CrewStore.saveItem  L60163-60174  class-method  calls: newId, stockState
CrewStore.adminState  L60175-60191  class-method  calls: parseArr, parseStores, taskNextDue, taskDue, etDate
