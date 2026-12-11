# html-owner - owner.html lines 490-1756
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

api  L490-523  function  tests: after-photo-skip, cap-036-batch2-ui, client-quota-resilience, command-center-aging (+66)
sortPropsNumeric  L525-531  function
document.getElementById('pinInput').addEventListener('keydown')  L535-535  callback  calls: doLogin
document.getElementById('pinInput').addEventListener('input')  L536-536  callback
doLogin  L538-567  function  calls: showLoginMsg, api, onLoginSuccess  tests: client-quota-resilience, message-queue-page
demoBanner  L570-578  function  calls: demoTestPanel  tests: demo-hub-screen, demo-test-send, push-a2hs-card
demoTestPanel  L581-614  function  calls: api, refresh  tests: demo-hub-screen, demo-test-send
onLoginSuccess  L615-628  function  calls: demoBanner, show, loadDashboard  tests: demo-test-send, portal-admin-view
doLogout  L634-645  function  calls: demoBanner, showLoginMsg, show  tests: demo-hub-screen
showLoginMsg  L647-650  function  calls: esc
loadDashboard  L654-703  function  calls: api, sortPropsNumeric, buildSubmitDD, renderWOs, oaLoad, esc
switchTab  L707-721  function  calls: loadNotifyPrefs, openTenantsTab, oaLoad  tests: message-queue-page, pending-info, vendor-paid-tab
oaT  L738-738  function  tests: owner-approvals
oaShowTab  L740-747  function  calls: oaT
oaWhen  L748-754  function  calls: oaT
oaDay  L755-755  function
oaMoney  L756-756  function
oaLoad  L758-773  function  calls: oaT, api, oaShowTab, oaRender
oaCardHtml  L774-795  function  calls: esc, oaT, oaMoney, oaDay, oaWhen
oaRender  L796-809  function  calls: esc, oaT
oaOpenBox  L810-821  function  calls: oaT, esc
oaSubmit  L822-842  function  calls: oaT, api, oaLoad, esc
openTenantsTab  L845-852  function  calls: api
renderWOs  L854-911  function  calls: esc  tests: vendor-paid-tab
toggleWO  L913-923  function  calls: loadWODetail
loadWODetail  L925-944  function  calls: api, buildWODetail, loadPortalAttachments
buildWODetail  L946-1030  function  calls: row, esc, renderDescription, buildPhotoSection, editableRow, ownerTvToggle, truncate
renderDescription  L1032-1052  function  calls: esc  tests: tenant-held-display
ownerTvToggle  L1054-1060  function
toggleOwnerTvField  L1062-1068  function  calls: api, refreshWOInList
toggleManagedBy  L1075-1087  function  calls: api, refreshWOInList  tests: tenant-wo-settings-ui
editableRow  L1089-1094  function  calls: esc
row  L1096-1098  function  tests: access-code-visibility, activity-log, admin-share-attachments-smoke, ai-bench (+195)
openDescUpdate  L1102-1102  function  calls: openModal
submitDescUpdate  L1103-1119  function  calls: api, closeModal, refreshWOInList, esc
openNote  L1123-1123  function  calls: openModal  tests: tenant-held-display
submitNote  L1124-1136  function  calls: api, closeModal, refreshWOInList, esc
openEditField  L1141-1159  function  calls: esc, openModal
submitFieldEdit  L1160-1172  function  calls: api, closeModal, refreshWOInList, esc
refreshWOInList  L1174-1191  function  calls: api, renderWOs, toggleWO
buildSubmitDD  L1194-1196  function
filterSubmitProps  L1197-1206  function  calls: renderSubmitDD
openSubmitDD  L1207-1207  function  calls: renderSubmitDD
renderSubmitDD  L1208-1216  function
selectSubmitProp  L1217-1231  function
document.addEventListener('click')  L1232-1232  callback
submitRequest  L1234-1266  function  calls: api, esc, loadDashboard, switchTab  tests: intake-flow-i18n
openModal  L1269-1269  function  tests: cap-036-batch2-ui, nearby-wos, vendor-additional-work-ui, wo-checklist-entry
closeModal  L1270-1270  function  tests: cap-036-batch2-ui, wo-checklist-entry
document.querySelectorAll('.modal-overlay').forEach#0  L1271-1273  callback
show  L1274-1274  function  tests: client-quota-resilience, delivery-email-intake, delivery-rsvp-ui, delivery-ui (+38)
esc  L1275-1275  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
truncate  L1276-1276  function
loadNotifyPrefs  L1300-1313  function  calls: api, notifyPrefsLoadFailed
notifyPrefsLoadFailed  L1314-1316  function
saveNotifyPrefs  L1317-1338  function  calls: notifyPrefsLoadFailed, api
openFeedback  L1340-1340  function  calls: openModal
submitFeedback  L1341-1357  function  calls: closeModal
_uploadOneFile  L1371-1423  function  calls: api, esc  tests: bg-upload-queue, vendor-additional-work-ui
portalUploadFiles  L1426-1449  function  calls: _uploadOneFile  tests: bg-upload-queue, vendor-additional-work-ui
ownerFileUrl  L1457-1459  function
attachmentsFailed  L1463-1469  function
loadPortalAttachments  L1470-1497  function  calls: api, attachmentsFailed, ownerFileUrl  tests: bg-upload-queue, vendor-home
buildPhotoSection  L1500-1545  function  calls: esc
noteEdit  L1555-1555  function
dSkip  L1562-1566  function
dNote  L1567-1572  function  calls: dSkip
dSave  L1573-1579  function
dApply  L1583-1590  function
dOffer  L1591-1618  function  calls: btn, dApply
dirty  L1621-1628  function  tests: deploy-reload-no-stampede, door-watchdog, fi-billed-collapse, fi-match-originals (+5)
reloadFresh  L1629-1638  function  tests: deploy-reload-no-stampede
autoReload  L1645-1653  function  calls: banner, reloadFresh  tests: deploy-reload-no-stampede
banner  L1654-1662  function  calls: reloadFresh  tests: delivery-rsvp-ui, deploy-reload-no-stampede, deposit-paid-who-to-pay, fi-billing-card (+13)
check  L1663-1680  function  calls: dirty, banner, reloadFresh, autoReload  tests: admin-items-summarize-test, after-photo-skip, ai-bench, appointment-shift (+125)
document.addEventListener('visibilitychange')  L1683-1683  callback  calls: check
attach  L1699-1752  function  tests: attachments-scope, bg-upload-queue, bg-upload-server, fi-attach-drive-originals (+13)
scan  L1753-1756  function  calls: attach  tests: ai-house-facts, fi-attach-drive-originals, house-style-lint, property-toggles (+10)
