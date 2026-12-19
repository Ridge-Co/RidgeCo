# html-crew-admin - crew-admin.html lines 73-475
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

$  L73-73  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+330)
esc  L74-74  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
lsGet  L75-75  function
lsSet  L76-76  function
api  L77-89  function  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+78)
fail  L90-90  function  calls: showLogin  tests: access-code-visibility, activity-log, agent-permissions, ai-eval-checks (+261)
showLogin  L91-91  function  calls: lsSet, $
load  L92-101  function  calls: api, $, render, showLogin, esc  tests: appointment-shift, asset-outlook, bg-upload-queue, client-quota-resilience (+42)
after  L102-102  function  calls: render  tests: access-code-visibility, admin-share-attachments-smoke, after-photo-skip, ai-eval-checks (+154)
siteName  L103-103  function
strName  L104-104  function
render  L106-119  function  calls: $, esc, renderPeople, renderSites, renderInfo, renderStock, renderLists, renderVisits, loadLog  tests: access-code-visibility, asset-outlook, client-quota-resilience, command-center-aging (+20)
renderPeople  L122-141  function  calls: esc, strName, siteName
field  L142-148  function  calls: esc  tests: access-code-visibility, activity-log, admin-items-summarize-test, ai-eval-checks (+90)
form  L149-155  function  tests: build-ages, crew-checklist, delivery-ui, emergency-guide (+23)
val  L156-156  function  tests: delivery-job-po-prep, devlog-tools, dupe-guard, trade-map
personForm  L157-171  function  calls: form, field, api, val, after, showLink
showLink  L172-176  function  calls: esc
assignForm  L177-191  function  calls: esc, siteName, field, form, val, api, after
renderSites  L194-202  function  calls: esc
siteForm  L203-214  function  calls: form, field, deepPeopleBox, api, deepPeoplePicked, val, after
deepPeople  L217-217  function
deepPeopleBox  L218-223  function  calls: deepPeople, esc
deepPeoplePicked  L224-224  function  calls: deepPeople
renderInfo  L227-239  function  calls: field, esc
locForm  L240-248  function  calls: form, field, api, val, after
codeForm  L249-260  function  calls: form, field, val, api, after, go
bulkForm  L261-266  function  calls: form, siteName, field, api, val, after
locLabel  L273-273  function  calls: find
amountOf  L274-274  function
renderStock  L275-304  function  calls: field, esc, amountOf, locLabel
itemForm  L305-327  function  calls: form, field, api, val, after
countForm  L328-335  function  calls: field, form, val, api, after
cadLabel  L340-340  function
whoLabel  L341-341  function  calls: find
isoOf  L342-342  function
dayLabel  L343-343  function
renderLists  L344-361  function  calls: field, esc, dayLabel, isoOf, cadLabel, whoLabel, find
areaForm  L362-377  function  calls: isoOf, form, field, api, val, after
taskForm  L378-402  function  calls: deepPeople, find, isoOf, form, field, esc, dayLabel, val, api, after
renderVisits  L405-418  function  calls: esc, dayLabel  tests: vendor-invoice-v2-portal
loadLog  L421-429  function  calls: api, $, esc
find  L431-431  function  tests: ai-bench, appointment-shift, approval-stage, asset-outlook (+146)
document.addEventListener('click')  L432-473  callback  calls: render, $, lsSet, load, personForm, find, assignForm, siteForm, locForm, bulkForm, codeForm, itemForm (+8)
document.addEventListener('change')  L474-474  callback  calls: render
document.addEventListener('keydown')  L475-475  callback
