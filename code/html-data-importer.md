# html-data-importer - data-importer.html lines 318-652
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

getWorker  L318-318  function
getToken  L319-319  function
apiGet  L320-320  function async  calls: getWorker, getToken
apiPost  L321-321  function async  calls: getWorker, getToken
connect  L323-338  function async  calls: apiGet, renderBmoreProps, renderWbProps, renderManual, toast  tests: fi-round2, sms-cost-d16, tasks-store, tasks-worker
showTab  L341-346  function
toggleAll  L348-351  function  calls: updateCounts
updateCounts  L352-357  function
renderBmoreProps  L360-376  function  calls: updateCounts
importBmoreProperties  L381-471  function async  calls: toast, apiPost
renderWbProps  L474-482  function  calls: updateCounts
importWbProperties  L484-517  function async  calls: toast, apiPost
renderManual  L521-524  function  calls: addManualEntry
addManualEntry  L525-540  function
importManual  L542-563  function async  calls: toast, apiPost
searchUnits  L566-588  function
editTenant  L590-600  function
saveTenantEdit  L602-630  function async  calls: apiPost, toast, apiGet, searchUnits
markVacant  L632-646  function async  calls: toast, apiPost, apiGet, searchUnits
toast  L648-652  function  tests: fi-billing-card, fi-duplicate-check, fi-match-originals, fi-move-issue (+10)
