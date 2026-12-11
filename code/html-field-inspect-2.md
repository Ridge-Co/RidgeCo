# html-field-inspect-2 - field-inspect.html lines 2154-3363
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

woCreate  L2154-2178  function  calls: woState, claim, $, api, urgentEnsureSaved, persistLocal, release, render, renderWoResult, renderWoPlan
renderWoResult  L2179-2190  function  calls: woState, esc, openSheet
openBrands  L2192-2192  function  calls: render, refreshList
viewBrands  L2193-2199  function  calls: esc
deactivateBrand  L2200-2204  function  calls: claim, api, refreshList, release, closeSheet, toast, render
equipKeys  L2215-2215  function  tests: fi-multi-unit-building
equipSuggest  L2216-2225  function  tests: fi-multi-unit-building
equipTitle  L2226-2226  function
equipSummary  L2227-2232  function
walkKey  L2235-2261  function  tests: fi-multi-unit-building
sortWalk  L2262-2266  function  calls: walkKey  tests: fi-multi-unit-building
mkArea  L2267-2267  function  calls: rid
isBuilding  L2272-2272  function
layoutUnits  L2273-2273  function  calls: isBuilding
unitById  L2274-2274  function  calls: layoutUnits
sectionKeys  L2275-2275  function  calls: layoutUnits
sectionLabel  L2276-2276  function  calls: unitById
areaSection  L2278-2278  function  calls: isBuilding, unitById  tests: fi-multi-unit-building
unitAreaName  L2280-2280  function
areaShortName  L2281-2281  function  calls: unitById  tests: fi-multi-unit-building
groupAreas  L2282-2286  function  calls: isBuilding, areaSection, sectionKeys, sectionLabel  tests: fi-multi-unit-building
preEquipKinds  L2288-2295  function
mkEquip  L2296-2296  function  calls: rid
preAttach  L2297-2297  function  calls: preEquipKinds, mkEquip
equipHasInfo  L2298-2298  function  calls: equipKeys  tests: fi-multi-unit-building
blankEquip  L2299-2302  function  calls: equipHasInfo  tests: fi-multi-unit-building
blankEquipWarn  L2303-2303  function  calls: blankEquip  tests: fi-multi-unit-building
equipServes  L2305-2305  function  calls: isBuilding, unitById, areaSection
equipServesText  L2306-2306  function  calls: equipServes, unitById  tests: fi-multi-unit-building
cleanUnits  L2307-2318  function  calls: rid  tests: fi-multi-unit-building
unitRooms  L2319-2328  function  calls: mkArea, unitAreaName, preEquipKinds, mkEquip
buildBuildingAreas  L2329-2342  function  calls: mkArea, preAttach, unitRooms  tests: fi-multi-unit-building
renameUnitInDoc  L2344-2348  function  calls: unitById  tests: fi-multi-unit-building
moveAreaToSection  L2350-2355  function  calls: areaShortName, unitById, unitAreaName  tests: fi-multi-unit-building
findBlankCard  L2357-2362  function  calls: equipHasInfo  tests: fi-multi-unit-building
findBlankCardNear  L2366-2372  function  calls: findBlankCard, areaSection, equipHasInfo  tests: fi-multi-unit-building
buildAreas  L2374-2389  function  calls: buildBuildingAreas, mkArea, preAttach, sortWalk  tests: fi-multi-unit-building
groupLabel  L2390-2390  function  tests: fi-areas-no-photo-marker, fi-move-issue, fi-multi-unit-building
toggleReorder  L2391-2391  function  calls: render
moveArea  L2392-2404  function  calls: mut, render
reorderApply  L2406-2412  function  tests: fi-reorder-apply
dragStart  L2415-2426  function
dragUpdate  L2427-2438  function
dragTick  L2439-2446  function  calls: dragUpdate
dragFinish  L2447-2459  function  calls: mut, reorderApply, toast, render
document.addEventListener('pointerdown')  L2460-2463  callback  calls: dragStart
document.addEventListener('pointermove')  L2464-2464  callback  calls: dragFinish, dragUpdate
document.addEventListener('pointerup')  L2465-2465  callback  calls: dragFinish
document.addEventListener('pointercancel')  L2466-2466  callback  calls: dragFinish
document.addEventListener('lostpointercapture')  L2468-2468  callback  calls: dragFinish
window.addEventListener('blur')  L2469-2469  callback  calls: dragFinish
document.addEventListener('visibilitychange')  L2470-2470  callback  calls: dragFinish
document.addEventListener('keydown')  L2471-2471  callback  calls: dragFinish
document.addEventListener('contextmenu')  L2472-2472  callback
document.addEventListener('keydown')  L2473-2477  callback  calls: moveArea
autoOrderSheet  L2478-2480  function  calls: openSheet
autoOrderApply  L2481-2481  function  calls: claim, mut, sortWalk, release, closeSheet, render, toast
viewInsp  L2484-2518  function  calls: inspectedCount, brandById, defaultBrand, esc, unitText, typeLabel, urgentCardHtml, ownerCardHtml, compareCardHtml, bookingCardHtml, bookingLinkHtml, visitCardHtml (+8)
animalsText  L2520-2525  function
coopText  L2526-2530  function
visitCardHtml  L2531-2534  function  calls: animalsText, coopText, esc
vGet  L2535-2541  function
visitSheet  L2542-2557  function  calls: esc, openSheet  tests: fi-visit-bookings
vAnimals  L2558-2558  function  calls: mut, vGet, visitSheet
vAnimalType  L2559-2559  function  calls: mut, vGet
vAnimalCount  L2560-2560  function  calls: mut, vGet, visitSheet
vAnimalDel  L2561-2561  function  calls: mut, vGet, visitSheet
vAnimalAdd  L2562-2562  function  calls: mut, vGet, visitSheet
vCoop  L2563-2563  function  calls: mut, vGet, visitSheet
vNote  L2564-2564  function  calls: mut, vGet
vReword  L2566-2574  function  calls: $, claim, api, release, esc
vUseReword  L2575-2575  function  calls: $, vNote
areaPill  L2577-2577  function  calls: condPill  tests: fi-areas-no-photo-marker
accessHtml  L2578-2587  function  calls: esc  tests: fi-visit-bookings
setNoAccess  L2588-2588  function  calls: curArea, mut, render
setAccessReason  L2589-2589  function  calls: curArea, mut, render
setAccessNote  L2590-2590  function  calls: curArea, mut
hasPending  L2591-2591  function  tests: fi-areas-no-photo-marker, fi-review-fixes
areaRow  L2592-2597  function  calls: issueCount, issuesNoPhoto, hasPending, esc, groupLabel, areaPill  tests: fi-areas-no-photo-marker, fi-review-fixes
openArea  L2598-2602  function  calls: findArea, mut, stopDictation, render  tests: fi-areas-no-photo-marker, fi-duplicate-check, fi-move-issue
backToInsp  L2603-2603  function  calls: stopDictation, render
addrKey  L2606-2606  function
compareCardHtml  L2607-2610  function
cmpCandidates  L2611-2617  function  calls: addrKey
openCompare  L2618-2628  function  calls: toast, cmpCandidates, openSheet, esc
startCompare  L2629-2629  function  calls: closeSheet, render, loadCompare
loadCompare  L2630-2635  function  calls: render, api
cmpPick  L2636-2636  function  calls: render
cmpPhotoSrc  L2637-2637  function
cmpPhoto  L2638-2641  function  calls: openSheet, esc, cmpPhotoSrc
cmpSide  L2642-2652  function  calls: esc, cmpPhotoSrc
viewCompare  L2653-2666  function  calls: esc, unitText, cmpSide
viewArea  L2669-2704  function  calls: curArea, esc, accessHtml, hasPending, issueCount, proposalsHtml, issueCard, equipSuggest, equipServesText, equipTitle, equipSummary, equipHasInfo (+2)
thumbHtml  L2705-2708  function  calls: photoSrc, esc
issueCard  L2709-2711  function  calls: esc, sentWhen
selCount  L2714-2714  function
selIds  L2715-2715  function  calls: curArea
toggleSelMode  L2716-2716  function  calls: render
togglePhotoSel  L2717-2717  function  calls: render
selAll  L2718-2718  function  calls: curArea, selCount, render
moveSelected  L2719-2719  function  calls: selIds, movePhotosSheet
removeSelected  L2720-2720  function  calls: selIds, removePhotosSheet
photosOnIssues  L2721-2721  function
movePhotosSheet  L2722-2727  function  calls: curArea, photosOnIssues, esc, groupLabel, openSheet
movePhotosTo  L2728-2740  function  calls: claim, curArea, findArea, release, closeSheet, mut, render, toast
removePhotosSheet  L2741-2744  function  calls: openSheet
removePhotosNow  L2745-2756  function  calls: claim, $, curArea, mut, purgeOrphanPhotos, release, closeSheet, render, toast
purgeOrphanPhotos  L2758-2763  function  calls: dbDel, setSync
viewPhoto  L2764-2770  function  calls: curArea, openSheet, esc, photoSrc
viewPhotoStep  L2771-2771  function  calls: curArea, viewPhoto
equipKindSheet  L2775-2779  function  calls: equipSuggest, curArea, openSheet, esc
editEquip  L2780-2785  function  calls: curArea, rid, renderEquipSheet
eqField  L2786-2789  function  calls: esc
renderEquipSheet  L2790-2813  function  calls: curArea, esc, isBuilding, equipServes, layoutUnits, eqField, photoSrc, equipHasInfo, openSheet
equipSetKind  L2816-2816  function  calls: equipKeys  tests: fi-multi-unit-building
setEquipKind  L2817-2817  function  calls: equipSetKind, renderEquipSheet  tests: fi-multi-unit-building
setEquipNotOwned  L2818-2818  function  calls: renderEquipSheet
equipAddPhoto  L2820-2820  function  calls: $  tests: fi-multi-unit-building
moveEquipInDoc  L2822-2833  function  calls: findArea, isBuilding, areaSection, unitById  tests: fi-multi-unit-building
moveEquipTo  L2834-2843  function  calls: mut, findArea, moveEquipInDoc, closeSheet, render, toast  tests: fi-multi-unit-building
toggleEquipPhoto  L2844-2844  function  calls: renderEquipSheet
saveEquip  L2845-2854  function  calls: equipHasInfo, toast, curArea, mut, closeSheet, render
deleteEquipStep  L2855-2855  function  calls: $, curArea, mut, closeSheet, render
readLabel  L2856-2876  function  calls: toast, claim, renderEquipSheet, api, release
useLabelValues  L2877-2877  function  calls: renderEquipSheet
loadTypes  L2880-2883  function  calls: api, lsSet, flushTypeQueue, lsGet
typeMatchesArea  L2884-2884  function
typePickerSheet  L2886-2894  function  calls: curArea, openSheet, esc, renderTypeList
renderTypeList  L2895-2902  function  calls: $, curArea, typeMatchesArea, esc
pickType  L2903-2911  function  calls: renderIssueSheet
pickNewType  L2912-2912  function  calls: $, toast, renderIssueSheet
clearIssueType  L2913-2913  function  calls: renderIssueSheet
touchTypes  L2915-2923  function  calls: api, loadTypes, lsGet, lsSet, toast
flushTypeQueue  L2924-2929  function  calls: lsGet, api, lsSet
typeDatalist  L2932-2932  function  calls: esc
proposalsHtml  L2933-2950  function  calls: esc, typeDatalist, curArea
acceptProposals  L2951-2962  function  calls: claim, curArea, mut, rid, release, render, toast, touchTypes
editIssue  L2966-2969  function  calls: curArea, rid, renderIssueSheet
renderIssueSheet  L2970-2986  function  calls: curArea, esc, reqName, sentWhen, photoSrc, openSheet  tests: fi-move-issue
saveIssue  L2987-2993  function  calls: toast, curArea, mut, closeSheet, render, touchTypes
moveIssueInDoc  L2998-3020  function  calls: findArea  tests: fi-move-issue
moveIssueSheet  L3021-3031  function  calls: curArea, toast, issueCount, esc, groupLabel, openSheet  tests: fi-move-issue
moveIssueTo  L3032-3047  function  calls: claim, curArea, release, toast, moveIssueInDoc, mut, esc, openSheet, render  tests: fi-move-issue
editBrand  L3051-3055  function  calls: brandById, renderBrandSheet
renderBrandSheet  L3056-3086  function  calls: esc, openSheet
captureBrand  L3087-3093  function  calls: toast, claim, renderBrandSheet, api, release
applyScrape  L3095-3104  function  calls: useScrapedLogo, renderBrandSheet, toast
useScrapedLogo  L3105-3109  function  calls: shrinkLogo, renderBrandSheet, toast
shrinkLogo  L3111-3126  function
$('logo-in').addEventListener('change')  L3127-3132  callback  calls: shrinkLogo, renderBrandSheet, toast
saveBrand  L3133-3141  function  calls: toast, claim, $, brandById, api, refreshList, release, closeSheet, render
openVoice  L3145-3145  function  calls: render
voiceItems  L3146-3146  function
pickAudio  L3147-3147  function  calls: $
$('audio-in').addEventListener('change')  L3148-3156  callback  calls: toast, rid, render, pumpVoice
mutRec  L3157-3160  function  calls: mut, dbPut
pumpVoice  L3161-3171  function  calls: safeRender, mutRec, toast, setSync
retryVoice  L3172-3172  function  calls: render, pumpVoice
dropVoice  L3173-3173  function  calls: render
typedNoteSheet  L3174-3176  function  calls: openSheet
saveTypedNote  L3177-3182  function  calls: $, toast, mut, rid, closeSheet, render
toggleVoiceText  L3184-3184  function  calls: render
setVoiceText  L3185-3185  function  calls: mut
removeVoiceStep  L3186-3186  function  calls: mut, render
markUnrouted  L3187-3187  function  calls: mut, render
viewVoice  L3188-3207  function  calls: voiceItems, routeResumeHtml, esc
routeKey  L3209-3209  function
saveRouteDraft  L3210-3210  function  calls: lsSet, routeKey
dropRouteDraft  L3211-3211  function  calls: lsDel, routeKey
loadRouteDraft  L3212-3216  function  calls: lsGet, routeKey, lsDel
routeCount  L3217-3217  function
routeResumeHtml  L3218-3221  function  calls: routeCount
routeAreas  L3222-3222  function  calls: areaSection, unitById
routeUnits  L3223-3223  function  calls: layoutUnits  tests: fi-multi-unit-building
chunkText  L3224-3229  function
startRoute  L3230-3242  function  calls: voiceItems, toast, claim, chunkText, runChunks, release, saveRouteDraft, render, dropRouteDraft
runChunks  L3243-3261  function  calls: safeRender, api, routeAreas, routeUnits, findArea
retryRouteErrors  L3262-3265  function  calls: claim, runChunks, release, render
areaOpts  L3267-3267  function  calls: esc
areaName  L3268-3268  function  calls: findArea
viewRoute  L3269-3326  function  calls: typeDatalist, esc, areaOpts, isBuilding, layoutUnits, findArea
routeSetArea  L3327-3327  function  calls: render
routeCreateArea  L3328-3328  function  calls: mkArea, isBuilding, mut, render, toast
unassignedSend  L3329-3333  function  calls: $, findArea, mut, render, toast
unassignedDismiss  L3334-3334  function  calls: render
discardRoute  L3335-3335  function  calls: dropRouteDraft, render
acceptRoute  L3336-3363  function  calls: claim, mut, findArea, rid, isBuilding, unitById, findBlankCardNear, dropRouteDraft, release, render, toast, touchTypes
