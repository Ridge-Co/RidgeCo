# html-message-queue - message-queue.html lines 268-907
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

el  L268-268  function  tests: ai-eval-checks, asset-warranty, bg-upload-queue, demo-hub-screen (+19)
esc  L269-269  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
toast  L270-270  function  calls: el  tests: asset-outlook, fi-billing-card, fi-duplicate-check, fi-match-originals (+14)
reportFail  L272-277  function  tests: asset-seed-delivery
api  L279-288  function  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+85)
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
channelLabel  L641-647  function  tests: push-first
rowHtml  L648-678  function  calls: esc, englishHtml, gateFixHtml, dateLabel, channelLabel
loadList  L681-692  function  calls: setLoadedUi, renderList, api, applyList, listFailed
refreshList  L693-693  function  calls: loadList  tests: message-queue-page
listFailed  L694-702  function  calls: el, showLoginError, reportFail, renderList
applyList  L703-718  function  calls: listFailed, prepare, reportFail, buildDropdowns, render
fillSelect  L719-723  function  calls: esc, el
buildDropdowns  L724-733  function  calls: fillSelect
resetView  L736-736  function
onFilterChange  L737-737  function  calls: resetView, render
switchTab  L738-738  function  calls: savePrefs, resetView, render  tests: message-queue-page, pending-info, vendor-paid-tab
setSort  L739-739  function  calls: savePrefs, resetView, render  tests: message-queue-page
setGroup  L740-740  function  calls: savePrefs, resetView, render  tests: message-queue-page
setRType  L741-741  function  calls: onFilterChange  tests: message-queue-page
setMType  L742-742  function  calls: onFilterChange  tests: message-queue-page
setProp  L743-743  function  calls: onFilterChange  tests: message-queue-page
setPreset  L744-744  function  calls: el, onFilterChange  tests: message-queue-page
setRange  L745-749  function  calls: el, onFilterChange  tests: message-queue-page
toggleFilters  L750-754  function  calls: el
clearFilters  L755-759  function  calls: el, syncControls, onFilterChange  tests: message-queue-page
applySearch  L760-764  function  calls: onFilterChange  tests: message-queue-page
onSearchInput  L765-770  function  calls: el, applySearch  tests: message-queue-page
onSearchKey  L771-771  function  calls: clearSearch
clearSearch  L772-776  function  calls: el, applySearch  tests: message-queue-page
toggleGroup  L777-782  function  calls: okeyOf, narrowing, savePrefs, render  tests: message-queue-page
showMore  L783-786  function  calls: okeyOf, render  tests: message-queue-page
englishHtml  L795-803  function  calls: esc  tests: scope-addons
autoTranslate  L804-811  function  calls: fetchEnglish
fetchEnglish  L812-829  function  calls: api, renderList, reportFail
retryEnglish  L830-830  function  calls: fetchEnglish  tests: message-queue-page
toggleBulkMode  L833-836  function  calls: render  tests: message-queue-page
toggleSelect  L837-840  function  calls: updateBatchBar  tests: message-queue-page
sendableIds  L842-845  function  tests: message-queue-page
selectedExistingCount  L846-846  function
updateBatchBar  L847-851  function  calls: sendableIds, selectedExistingCount, el
shownPendingIds  L852-852  function
askSelectAll  L853-856  function  calls: shownPendingIds, toast, renderConfirm  tests: message-queue-page
renderConfirm  L857-864  function  calls: el, shownPendingIds
confirmSelectAll  L865-868  function  calls: shownPendingIds, render  tests: message-queue-page
cancelSelectAll  L869-869  function  calls: renderConfirm  tests: message-queue-page
clearSelection  L870-870  function  calls: render  tests: message-queue-page
releaseOne  L873-873  function  calls: releaseIds  tests: message-queue-page
skipOne  L874-874  function  calls: skipIds  tests: message-queue-page
releaseSelected  L875-875  function  calls: releaseIds, sendableIds  tests: message-queue-page
skipSelected  L876-876  function  calls: skipIds, sendableIds  tests: message-queue-page
pendingOnly  L877-877  function
releaseIds  L879-895  function  calls: pendingOnly, toast, api, reportFail, loadList
skipIds  L896-907  function  calls: pendingOnly, toast, api, reportFail, loadList  tests: wo-silent-mode
