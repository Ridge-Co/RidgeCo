# html-keys - keys.html lines 257-482
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

apiFetch  L257-260  function async
apiPost  L261-264  function async
init  L266-281  function async  calls: apiFetch, populateAddProps, render  tests: ar-paylink-failures, bg-upload-queue, bg-upload-server, build-ages (+56)
populateAddProps  L283-287  function
loadAddUnits  L288-294  function
doSearch  L296-296  function  calls: render
clearSearch  L297-297  function  calls: render  tests: message-queue-page
setFilter  L298-303  function  calls: render
render  L305-344  function  calls: renderKeyCard  tests: access-code-visibility, asset-outlook, client-quota-resilience, command-center-aging (+20)
renderKeyCard  L346-380  function
openEditModal  L382-394  function  calls: openModal
saveKeyUpdate  L396-422  function async  calls: showToast, apiPost, closeModal, init
openAddModal  L424-424  function  calls: openModal
saveNewKey  L426-451  function async  calls: showToast, apiPost, closeModal, init
showHistory  L453-472  function  calls: openModal
openModal  L474-474  function  tests: cap-036-batch2-ui, nearby-wos, vendor-additional-work-ui, wo-checklist-entry
closeModal  L475-475  function  tests: cap-036-batch2-ui, wo-checklist-entry
document.querySelectorAll('.modal-overlay').forEach#0  L476-476  callback
showToast  L478-482  function  tests: queue-v3
