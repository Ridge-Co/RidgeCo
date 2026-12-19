# html-message-queue - message-queue.html lines 268-898
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

el  L268-268  function  tests: ai-eval-checks, asset-warranty, bg-upload-queue, demo-hub-screen (+17)
esc  L269-269  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
toast  L270-270  function  calls: el  tests: asset-outlook, fi-billing-card, fi-duplicate-check, fi-match-originals (+14)
reportFail  L272-277  function  tests: asset-seed-delivery
api  L279-288  function  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+78)
getStoredAuth  L291-294  function
loadPrefs  L295-304  function
savePrefs  L305-311  function
showLoginError  L315-315  function  calls: el
probe  L316-321  function  calls: api  tests: client-quota-resilience, idea-mint, insp-booking, read-meter (+2)
doLogin  L322-333  function  calls: el, probe, toast, enterApp, showLoginError, reportFail  tests: client-quota-resilience, message-queue-page
bootApp  L334-347  function  calls: loadPrefs, el, doLogin, getStoredAuth, probe, enterApp, showLoginError
enterApp  L348-357  function  calls: el, syncHeaderHeight, syncControls, api, reportFail, loadStatus, listFailed, applyList
syncHeaderHeight  L358-361  function  calls: el
loadStatus  L365-376  function  calls: api, el, reportFail  tests: invoice-no-bill
parseMs  L380-380  function
tzFail  L381-381  function  calls: reportFail
partsOf  L382-382  function
nyDayNum  L383-389  function  calls: partsOf, tzFail  tests: message-queue-page
todayNum  L390-390  function  calls: nyDayNum
fmtET  L391-397  function  calls: partsOf, tzFail  tests: message-queue-page
fmtTimeET  L398-403  function  calls: partsOf, tzFail
dateLabel  L404-408  function  calls: parseMs, esc, fmtET
ageBucket  L409-416  function
digitsOf  L419-419  function
prepare  L420-434  function  calls: parseMs, nyDayNum, digitsOf  tests: ops-queue-prepare
matchTokens  L435-446  function
dayFromInput  L449-449  function
dateCtx  L450-459  function  calls: todayNum, dayFromInput
passBase  L460-473  function  calls: matchTokens
statusRank  L474-474  function
tOf  L475-475  function
idNum  L476-476  function
newestCmp  L477-477  function  calls: tOf, idNum
nameOf  L478-478  function
strCmp  L479-479  function
sortRows  L480-488  function  calls: newestCmp, nameOf, strCmp, statusRank
compute  L489-499  function  calls: dateCtx, passBase, sortRows  tests: insp-booking, vendor-invoice-v2, vendor-pay-rollover
groupKey  L500-503  function
buildGroups  L504-521  function  calls: ageBucket, nameOf, digitsOf, groupKey
narrowing  L522-522  function  calls: dateCtx  tests: message-queue-page
okeyOf  L523-523  function
resolveOpen  L524-536  function  calls: narrowing, okeyOf
activeFilterCount  L537-539  function  calls: dateCtx  tests: message-queue-page
setText  L542-542  function  calls: el
setCls  L543-543  function  calls: el
render  L544-544  function  calls: renderList, autoTranslate  tests: access-code-visibility, asset-outlook, client-quota-resilience, command-center-aging (+20)
renderList  L545-574  function  calls: compute, buildGroups, resolveOpen, el, emptyHtml, okeyOf, esc, rowHtml, updateChrome, updateBatchBar, renderConfirm
emptyHtml  L575-588  function  calls: activeFilterCount, esc
updateChrome  L589-612  function  calls: setText, setCls, activeFilterCount, el, renderBanner, setLoadedUi
renderBanner  L613-622  function  calls: esc, fmtTimeET, el
setLoadedUi  L623-626  function  calls: el, fmtTimeET
syncControls  L627-630  function  calls: el
gateFixHtml  L633-639  function
rowHtml  L640-669  function  calls: esc, englishHtml, gateFixHtml, dateLabel
loadList  L672-683  function  calls: setLoadedUi, renderList, api, applyList, listFailed
refreshList  L684-684  function  calls: loadList  tests: message-queue-page
listFailed  L685-693  function  calls: el, showLoginError, reportFail, renderList
applyList  L694-709  function  calls: listFailed, prepare, reportFail, buildDropdowns, render
fillSelect  L710-714  function  calls: esc, el
buildDropdowns  L715-724  function  calls: fillSelect
resetView  L727-727  function
onFilterChange  L728-728  function  calls: resetView, render
switchTab  L729-729  function  calls: savePrefs, resetView, render  tests: message-queue-page, pending-info, vendor-paid-tab
setSort  L730-730  function  calls: savePrefs, resetView, render  tests: message-queue-page
setGroup  L731-731  function  calls: savePrefs, resetView, render  tests: message-queue-page
setRType  L732-732  function  calls: onFilterChange  tests: message-queue-page
setMType  L733-733  function  calls: onFilterChange  tests: message-queue-page
setProp  L734-734  function  calls: onFilterChange  tests: message-queue-page
setPreset  L735-735  function  calls: el, onFilterChange  tests: message-queue-page
setRange  L736-740  function  calls: el, onFilterChange  tests: message-queue-page
toggleFilters  L741-745  function  calls: el
clearFilters  L746-750  function  calls: el, syncControls, onFilterChange  tests: message-queue-page
applySearch  L751-755  function  calls: onFilterChange  tests: message-queue-page
onSearchInput  L756-761  function  calls: el, applySearch  tests: message-queue-page
onSearchKey  L762-762  function  calls: clearSearch
clearSearch  L763-767  function  calls: el, applySearch  tests: message-queue-page
toggleGroup  L768-773  function  calls: okeyOf, narrowing, savePrefs, render  tests: message-queue-page
showMore  L774-777  function  calls: okeyOf, render  tests: message-queue-page
englishHtml  L786-794  function  calls: esc  tests: scope-addons
autoTranslate  L795-802  function  calls: fetchEnglish
fetchEnglish  L803-820  function  calls: api, renderList, reportFail
retryEnglish  L821-821  function  calls: fetchEnglish  tests: message-queue-page
toggleBulkMode  L824-827  function  calls: render  tests: message-queue-page
toggleSelect  L828-831  function  calls: updateBatchBar  tests: message-queue-page
sendableIds  L833-836  function  tests: message-queue-page
selectedExistingCount  L837-837  function
updateBatchBar  L838-842  function  calls: sendableIds, selectedExistingCount, el
shownPendingIds  L843-843  function
askSelectAll  L844-847  function  calls: shownPendingIds, toast, renderConfirm  tests: message-queue-page
renderConfirm  L848-855  function  calls: el, shownPendingIds
confirmSelectAll  L856-859  function  calls: shownPendingIds, render  tests: message-queue-page
cancelSelectAll  L860-860  function  calls: renderConfirm  tests: message-queue-page
clearSelection  L861-861  function  calls: render  tests: message-queue-page
releaseOne  L864-864  function  calls: releaseIds  tests: message-queue-page
skipOne  L865-865  function  calls: skipIds  tests: message-queue-page
releaseSelected  L866-866  function  calls: releaseIds, sendableIds  tests: message-queue-page
skipSelected  L867-867  function  calls: skipIds, sendableIds  tests: message-queue-page
pendingOnly  L868-868  function
releaseIds  L870-886  function  calls: pendingOnly, toast, api, reportFail, loadList
skipIds  L887-898  function  calls: pendingOnly, toast, api, reportFail, loadList  tests: wo-silent-mode
