# worker-18 - worker.js lines 63803-65105
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

TasksStore.newSession  L63803-63807  class-method async  calls: randHex, ulid, sha256Hex
TasksStore.sessionFrom  L63808-63813  class-method async  calls: sha256Hex
TasksStore.bridgeOk  L63814-63817  class-method async  calls: ctEq, sha256Hex
TasksStore.bget  L63820-63820  class-method  tests: tasks-list-sync
TasksStore.bset  L63821-63821  class-method  tests: tasks-list-sync, tasks-store
TasksStore.mode  L63822-63822  class-method  tests: tasks-store
TasksStore.setMode  L63823-63823  class-method  tests: tasks-list-sync, tasks-store
TasksStore.logSync  L63824-63824  class-method
TasksStore.defaultStatus  L63825-63825  class-method  tests: tasks-list-sync, tasks-store
TasksStore.doneStatus  L63826-63826  class-method  tests: tasks-store
TasksStore.waitingStatusId  L63827-63827  class-method  tests: tasks-store
TasksStore.listForGoogle  L63828-63841  class-method  calls: normListName, ulid
TasksStore.requeueListTasks  L63843-63849  class-method
TasksStore.dupListGroups  L63851-63855  class-method  calls: normListName
TasksStore.mergeDuplicateLists  L63857-63883  class-method
TasksStore.notInGoogleWhere  L63885-63885  class-method
TasksStore.notInGoogleCount  L63886-63886  class-method
TasksStore.selfHeal  L63888-63893  class-method
TasksStore.applyGoogleTask  L63895-63917  class-method  calls: stripWaitingPrefix, stripMarker, googleDueToDate, ulid
TasksStore.ensureProjectFor  L63919-63926  class-method  calls: ulid
TasksStore.ingestGoogle  L63927-63951  class-method async  tests: tasks-list-sync
TasksStore.trackFullListing  L63952-63959  class-method
TasksStore.importCounts  L63960-63968  class-method
TasksStore.applyImport  L63969-63986  class-method
TasksStore.nextStepFor  L63987-63990  class-method
TasksStore.googleOps  L63991-64020  class-method  calls: dateToGoogleDue, withMarker  tests: tasks-list-sync
TasksStore.applyReport  L64021-64038  class-method  tests: tasks-list-sync
TasksStore.ensureListGid  L64039-64045  class-method  calls: normListName, ulid
TasksStore.importKeep  L64048-64066  class-method  calls: ulid
TasksStore.freeTagId  L64067-64074  class-method  calls: ulid
TasksStore.daily  L64077-64094  class-method  tests: tasks-store, tasks-worker
TasksStore.watch  L64096-64121  class-method  tests: tasks-list-sync, tasks-store
TasksStore.mirror  L64122-64126  class-method  tests: tasks-store, tasks-worker
TasksStore.health  L64128-64132  class-method  tests: tasks-list-sync, tasks-store, tasks-worker
TasksStore.fetch  L64135-64269  class-method async  calls: J, ulid, ctEq, sha256Hex, randHex, pbkdf2  tests: activity-log, tasks-list-sync, tasks-store, tasks-worker
TasksStore.tagByName  L64270-64270  class-method
TasksStore.internal  L64273-64278  class-method async  tests: activity-log, tasks-store, tasks-worker
J  L64306-64306  arrow  tests: appointment-shift, delivery-email-intake, delivery-job-po-prep, fi-visit-bookings (+9)
hex  L64308-64308  arrow  tests: config-cache, fi-match-originals, fi-round2, fix-check (+6)
crewSha256  L64309-64309  function async  calls: hex  tests: crew-store
randHex  L64310-64310  function  calls: hex
newId  L64311-64311  function  calls: randHex  tests: auth-session-pin-failure-reports, money-proposals-qb-link-failure-reports, money-receipts-qb-failure-reports, wo-split
ctEq  L64312-64312  function
pinHash  L64313-64317  function async  calls: hex
clip  L64318-64318  arrow  tests: fi-round2, rc-ui
crewNewToken  L64319-64319  function  calls: randHex
firstName  L64320-64320  function
codeAllowed  L64324-64328  function  tests: crew-store
validPin  L64329-64329  function
crewVisitPlan  L64334-64341  function  tests: crew-store
crewSummary  L64344-64368  function  calls: esc  tests: crew-checklist, crew-stock, crew-store
stockState  L64377-64390  function  tests: crew-stock
stockOneMoreUse  L64392-64392  function  calls: stockState  tests: crew-stock
parseStores  L64393-64396  function  calls: clip
etDate  L64403-64403  function  tests: crew-checklist, fi-premier-repair, fi-visit-bookings, overnight-heartbeat
validDate  L64404-64404  function
dayNum  L64405-64405  function
addDays  L64406-64406  function  calls: dayNum  tests: crew-checklist, tenant-roster, vendor-job-order
etDayDiff  L64408-64408  function  calls: dayNum, etDate  tests: crew-checklist
dateToMs  L64409-64409  function  tests: crew-checklist
isRecurring  L64410-64410  arrow
taskDue  L64412-64416  function  calls: isRecurring, etDayDiff  tests: crew-checklist
taskNextDue  L64417-64420  function  calls: isRecurring, addDays, etDate  tests: crew-checklist
taskForPerson  L64422-64429  function  tests: crew-checklist
validWho  L64430-64430  function
pickDeepArea  L64433-64442  function  calls: etDayDiff  tests: crew-checklist
restockLines  L64445-64448  function  calls: isRecurring  tests: crew-checklist
parseArr  L64449-64449  arrow
CrewStore.constructor  L64452-64452  class-method
CrewStore.q  L64453-64453  class-method  tests: crew-visit-worker
CrewStore.one  L64454-64454  class-method  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.run  L64455-64455  class-method  tests: crew-stock, crew-store, crew-visit-worker, crew-worker
CrewStore.tx  L64456-64456  class-method
CrewStore.init  L64458-64488  class-method  tests: crew-visit-worker, crew-worker
CrewStore.event  L64489-64489  class-method  calls: clip  tests: crew-checklist, crew-stock
CrewStore.person  L64490-64490  class-method  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.site  L64491-64491  class-method  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.fetch  L64493-64507  class-method async  calls: J, out  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.fail  L64508-64508  class-method  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.internal  L64511-64563  class-method async  calls: clip, parseStores  tests: crew-checklist, crew-stock, crew-store
CrewStore.page  L64565-64579  class-method  calls: validDate, etDate, firstName  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.vid  L64582-64582  class-method  tests: crew-checklist, crew-visit-worker
CrewStore.visitRow  L64583-64583  class-method
CrewStore.visitPublic  L64584-64588  class-method  calls: parseArr
CrewStore.ensureVisit  L64590-64595  class-method
CrewStore.assigned  L64597-64602  class-method  tests: crew-checklist, crew-store, crew-visit-worker, crew-worker
CrewStore.siteInfo  L64603-64603  class-method
CrewStore.deepEligible  L64604-64604  class-method  calls: parseArr
CrewStore.siteSlice  L64606-64625  class-method  calls: taskForPerson, taskDue, pickDeepArea, restockLines
CrewStore.slices  L64626-64632  class-method  calls: validDate, etDate  tests: crew-checklist
CrewStore.cleanPlan  L64633-64636  class-method  calls: validDate, clip
CrewStore.visit  L64637-64702  class-method  calls: validDate, etDate, firstName, clip, parseArr, taskForPerson, isRecurring  tests: crew-checklist, crew-store, crew-visit-worker, crew-worker
CrewStore.cleanRowId  L64704-64704  class-method
CrewStore.photoGuard  L64708-64713  class-method  calls: validDate, dayNum
CrewStore.photoIntent  L64714-64725  class-method  calls: validDate, etDate, clip
CrewStore.photoName  L64727-64733  class-method  calls: validDate, etDate, firstName
CrewStore.photoAttach  L64734-64748  class-method  calls: parseArr
CrewStore.setPin  L64750-64758  class-method async  calls: validPin, randHex, pinHash
CrewStore.codes  L64760-64788  class-method async  calls: codeAllowed, validPin, ctEq, pinHash  tests: crew-stock, crew-store, crew-worker
CrewStore.admin  L64791-64946  class-method async  calls: clip, newId, crewNewToken, crewSha256, validDate, etDate, dateToMs  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.saveArea  L64947-64958  class-method  calls: clip, newId
CrewStore.taskFields  L64960-64970  class-method  calls: clip, validWho
CrewStore.saveTask  L64971-64981  class-method  calls: newId, clip
CrewStore.checklistBulk  L64984-65009  class-method  calls: clip, newId
CrewStore.saveAreaBulk  L65010-65013  class-method  calls: newId
CrewStore.amountText  L65014-65018  class-method
CrewStore.locName  L65019-65019  class-method
CrewStore.itemPublic  L65021-65028  class-method  calls: stockState, firstName, stockOneMoreUse
CrewStore.setCount  L65030-65043  class-method  calls: stockState
CrewStore.stockTap  L65044-65060  class-method  calls: firstName
CrewStore.cleanCount  L65061-65066  class-method
CrewStore.itemFields  L65067-65076  class-method  calls: clip, parseStores
CrewStore.saveItem  L65077-65088  class-method  calls: newId, stockState
CrewStore.adminState  L65089-65105  class-method  calls: parseArr, parseStores, taskNextDue, taskDue, etDate
