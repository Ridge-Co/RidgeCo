# html-tenant - tenant.html lines 321-1565
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

tenantStatusLabel  L321-321  function
api  L323-357  function  tests: after-photo-skip, cap-036-batch2-ui, client-quota-resilience, command-center-aging (+66)
document.getElementById('pinInput').addEventListener('keydown')  L360-360  callback  calls: doLogin
document.getElementById('pinInput').addEventListener('input')  L361-361  callback
doLogin  L363-391  function  calls: showLoginMsg, api, onLoginSuccess  tests: client-quota-resilience, message-queue-page
demoBanner  L394-402  function  calls: demoTestPanel  tests: demo-hub-screen, demo-test-send, push-a2hs-card
demoTestPanel  L405-438  function  calls: api, refresh  tests: demo-hub-screen, demo-test-send
onLoginSuccess  L439-455  function  calls: demoBanner, show, loadWOs  tests: demo-test-send, portal-admin-view
doLogout  L461-473  function  calls: demoBanner, showLoginMsg, show  tests: demo-hub-screen
showLoginMsg  L475-477  function  calls: esc
loadWOs  L486-513  function  calls: api, renderWOs, applyDeepLink, showWOLoadError
showWOLoadError  L515-533  function  calls: esc
clearWOFilters  L535-539  function  calls: renderWOs
applyDeepLink  L547-558  function  calls: renderWOs, toggleCard, openNote
renderWOs  L560-616  function  calls: tenantStatusLabel, esc, fmtDate, buildDetail  tests: vendor-paid-tab
toggleCard  L618-627  function  calls: loadPortalAttachments
buildDetail  L629-710  function  calls: esc, renderDescription, fmtDate, buildPhotoSection  tests: tenant-held-display
renderDescription  L712-732  function  calls: esc  tests: tenant-held-display
openNote  L743-752  function  calls: openModal  tests: tenant-held-display
noteHandleFiles  L753-756  function  calls: renderNotePreview
renderNotePreview  L757-766  function
noteRemoveFile  L767-767  function  calls: renderNotePreview
uploadTenantPhoto  L770-772  function  calls: uploadTenantPhotoEx  tests: wo-similar
uploadTenantPhotoEx  L775-784  function  tests: photo-markup
submitNote  L786-821  function  calls: api, esc, loadWOs, closeModal, uploadTenantPhoto
openSubmitRequest  L830-842  function  calls: openModal, mountGuidedRequest
mountGuidedRequest  L845-865  function  calls: guidedFailure, api, renderSrPreview, loadWOs
guidedFailure  L866-869  function
fileGuidedRequest  L870-883  function  calls: api, renderSrPreview, loadWOs, uploadTenantPhoto  tests: tenant-submit-request
srHandleFiles  L884-887  function  calls: renderSrPreview
renderSrPreview  L888-902  function
srRemoveFile  L903-903  function  calls: renderSrPreview
srResetMark  L904-904  function  calls: renderSrPreview
srMarkUp  L905-915  function  calls: renderSrPreview, esc  tests: photo-markup
submitNewRequest  L917-931  function  calls: srSimilarCheck, srShowDup, srCreateRequest  tests: intake-flow-i18n, photo-markup, tenant-submit-request, wo-similar
srSimilarCheck  L943-952  function  calls: api, srReportMiss  tests: wo-similar
srReportMiss  L953-956  function  tests: wo-similar
srShowDup  L957-973  function  calls: esc, srDupGo, srCreateRequest
srDupGo  L974-978  function
srBackToForm  L980-980  function
srDupRestore  L981-985  function  calls: esc
srAddToExisting  L987-1008  function  calls: srDupGo, api, srDupRestore, loadWOs, esc, closeModal, uploadTenantPhoto  tests: wo-similar
srCreateRequest  L1010-1052  function  calls: api, srBackToForm, esc, loadWOs, closeModal, uploadTenantPhotoEx  tests: wo-similar
submitFeedback  L1055-1077  function  calls: closeModal, esc
fmtDate  L1080-1085  function
openModal  L1086-1086  function  tests: cap-036-batch2-ui, nearby-wos, vendor-additional-work-ui, wo-checklist-entry
closeModal  L1087-1087  function  tests: cap-036-batch2-ui, wo-checklist-entry
document.querySelectorAll('.modal-overlay').forEach#0  L1088-1090  callback
show  L1091-1091  function  tests: client-quota-resilience, delivery-email-intake, delivery-rsvp-ui, delivery-ui (+38)
esc  L1092-1092  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
_uploadOneFile  L1106-1158  function  calls: api, esc  tests: bg-upload-queue, vendor-additional-work-ui
portalUploadFiles  L1161-1184  function  calls: _uploadOneFile  tests: bg-upload-queue, vendor-additional-work-ui
attachmentsFailed  L1188-1196  function
loadPortalAttachments  L1197-1224  function  calls: api, attachmentsFailed  tests: bg-upload-queue, vendor-home
buildPhotoSection  L1227-1279  function  calls: esc
noteEdit  L1289-1289  function
dSkip  L1296-1300  function
dNote  L1301-1306  function  calls: dSkip
dSave  L1307-1313  function
dApply  L1317-1324  function
dOffer  L1325-1352  function  calls: btn, dApply
dirty  L1355-1362  function  tests: deploy-reload-no-stampede, door-watchdog, fi-billed-collapse, fi-match-originals (+5)
reloadFresh  L1363-1372  function  tests: deploy-reload-no-stampede
autoReload  L1379-1387  function  calls: banner, reloadFresh  tests: deploy-reload-no-stampede
banner  L1388-1396  function  calls: reloadFresh  tests: delivery-rsvp-ui, deploy-reload-no-stampede, deposit-paid-who-to-pay, fi-billing-card (+13)
check  L1397-1414  function  calls: dirty, banner, reloadFresh, autoReload  tests: admin-items-summarize-test, after-photo-skip, ai-bench, appointment-shift (+125)
document.addEventListener('visibilitychange')  L1417-1417  callback  calls: check
tenantBusy  L1444-1448  function
applyRefresh  L1450-1471  function
check  L1473-1481  function  calls: tenantBusy, api, doLogout, showLoginMsg, applyRefresh  tests: admin-items-summarize-test, after-photo-skip, ai-bench, appointment-shift (+125)
document.addEventListener('visibilitychange')  L1488-1490  callback  calls: check
window.addEventListener('focus')  L1491-1493  callback  calls: check
attach  L1508-1561  function  tests: attachments-scope, bg-upload-queue, bg-upload-server, fi-attach-drive-originals (+13)
scan  L1562-1565  function  calls: attach  tests: ai-house-facts, fi-attach-drive-originals, house-style-lint, property-toggles (+10)
