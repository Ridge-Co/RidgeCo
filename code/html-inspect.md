# html-inspect - inspect.html lines 550-1522
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

api  L550-559  function  tests: after-photo-skip, cap-036-batch2-ui, client-quota-resilience, command-center-aging (+66)
esc  L560-560  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
toast  L561-561  function  tests: fi-billing-card, fi-duplicate-check, fi-match-originals, fi-move-issue (+10)
toggleSection  L562-565  function
closeModal  L566-566  function  tests: cap-036-batch2-ui, wo-checklist-entry
doLogin  L569-573  function  calls: api, enterApp  tests: client-quota-resilience, message-queue-page
document.getElementById('login-input').addEventListener('keydown')  L574-574  callback  calls: doLogin
enterApp  L579-585  function  calls: api, populateAnnualPicker, loadCustomers, fillCustomerSelects, loadBlocks, loadAvailability, loadBookings, sgLoad
switchTab  L588-594  function  calls: loadBookings, fillCustomerSelects, loadBlocks  tests: message-queue-page, pending-info, vendor-paid-tab
loadCustomers  L597-610  function  calls: api, esc, refreshCustomerPicker
refreshCustomerPicker  L611-618  function  calls: esc
addCustomer  L619-633  function  calls: toast, api, loadCustomers
openCustomerEdit  L634-652  function
saveCustomerEdit  L653-676  function  calls: api, toast, closeModal, loadCustomers
removeCustomer  L677-684  function  calls: api, toast, closeModal, loadCustomers
onCustomerPick  L687-693  function  calls: loadProperties
toggleZipSort  L694-698  function  calls: renderProperties
loadProperties  L699-712  function  calls: api
togglePropUnits  L714-714  function  calls: renderProperties
renderProperties  L715-753  function  calls: esc
quickAddUnit  L754-761  function  calls: toast, api, loadProperties
onPropTypeChange  L762-764  function
addProperty  L765-780  function  calls: toast, api, loadProperties
openPropertyEdit  L781-792  function  calls: onPropEditTypeChange
onPropEditTypeChange  L793-795  function
savePropertyEdit  L796-807  function  calls: api, toast, closeModal, loadProperties
removeProperty  L808-815  function  calls: api, toast, closeModal, loadProperties
openUnitEdit  L816-824  function
saveUnitEdit  L825-835  function  calls: api, toast, closeModal, loadProperties
removeUnit  L836-843  function  calls: api, toast, closeModal, loadProperties
loadAvailability  L846-851  function  calls: api, renderAvailRules, renderBlackouts
renderAvailRules  L853-862  function  calls: esc
addAvailRule  L863-871  function  calls: toast, api, loadAvailability
removeAvailRule  L872-876  function  calls: api, toast, loadAvailability
fmtBlackout  L878-889  function
renderBlackouts  L890-899  function  calls: esc, fmtBlackout
removeBlackout  L900-904  function  calls: api, toast, loadAvailability
populateAnnualPicker  L906-909  function
setBoType  L910-917  function
addBlackoutDateChip  L918-924  function  calls: toast, renderDateChips
addBlackoutRangeChip  L925-933  function  calls: toast, renderDateChips
parseBulkDates  L934-947  function  calls: toast, renderDateChips
chipLabel  L948-948  function
chipKey  L949-949  function
renderDateChips  L950-954  function  calls: esc, chipLabel, chipKey
removeDateChip  L955-955  function  calls: chipKey, renderDateChips
saveBlackout  L956-980  function  calls: toast, api, renderDateChips, loadAvailability
parseDelimited  L984-1009  function  tests: bulk-import-csv-parse
previewBulkImport  L1010-1035  function  calls: toast, parseDelimited
confirmBulkImport  L1036-1067  function  calls: loadProperties, api, toast
loadBookings  L1072-1085  function  calls: loadCustomers, api, renderBillingCard, bookingCard
bookingCard  L1086-1097  function  calls: esc, billBlock
custOf  L1100-1100  function
isBillable  L1101-1101  function  calls: custOf
money  L1102-1102  function  tests: admin-share-attachments-smoke, attachments-scope, bg-upload-server, billing-log-not-notes (+53)
needsCompletion  L1103-1103  function  calls: isBillable
billState  L1105-1110  function
billStuck  L1111-1111  function  calls: billState
billBlock  L1112-1147  function  calls: isBillable, billState, esc, money
renderBillingCard  L1148-1165  function  calls: isBillable, billStuck, billState, esc
billOpen  L1167-1176  function  calls: billKind
billKind  L1177-1182  function  calls: billPreview
billUnitsChanged  L1184-1184  function
billPreview  L1185-1211  function  calls: api, esc, money
billConfirm  L1212-1227  function  calls: api, esc, toast, loadBookings, billPreview
billResume  L1229-1237  function  calls: api, toast, loadBookings
billRelease  L1239-1251  function  calls: api, loadBookings, money, toast
billSetWO  L1252-1259  function  calls: toast, api, loadBookings
billPdf  L1260-1267  function
decideBooking  L1268-1283  function  calls: api, toast, loadBookings
cancelBooking  L1284-1292  function  calls: api, toast, loadBookings
fillCustomerSelects  L1293-1299  function  calls: esc
kpFill  L1300-1303  function
kpSave  L1304-1312  function  calls: toast, api, loadCustomers
obAddDate  L1313-1316  function  calls: toast, renderObChips
renderObChips  L1317-1319  function  calls: esc
obSave  L1320-1330  function  calls: toast, api, obSaveGo
obSaveGo  L1331-1342  function  calls: api, toast, renderObChips, loadBlocks
loadBlocks  L1343-1366  function  calls: api, esc
obRemove  L1367-1370  function  calls: api, toast, loadBlocks
ormOpen  L1374-1384  function  calls: ormFetch
ormFetch  L1385-1395  function  calls: api, ormInit, ormRender
ormInit  L1396-1405  function
ormRender  L1406-1430  function  calls: esc, ormRefresh
ormPick  L1431-1431  function  calls: ormRender, ormFetch
ormPreview  L1432-1432  function  calls: ormFetch
ormChosen  L1433-1433  function
ormRefresh  L1434-1448  function  calls: ormChosen, esc
ormConfirm  L1449-1466  function  calls: ormChosen, api, ormRefresh, closeModal, loadBlocks, toast
blGet  L1467-1475  function  calls: toast, api, loadCustomers
blCopy  L1476-1480  function  calls: toast
sgRender  L1483-1495  function  calls: esc
sgLoad  L1496-1496  function  calls: api, esc
sgSave  L1497-1507  function  calls: toast, api, sgRender
sgSwitch  L1508-1512  function  calls: api, sgRender, toast  tests: insp-booking
calTest  L1513-1522  function  calls: api, esc
