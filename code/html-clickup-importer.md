# html-clickup-importer - clickup-importer.html lines 171-321
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

CLICKUP_PROP_IDS.forEach#0  L171-171  callback
WORK_ORDERS.forEach#0  L172-172  callback
getWorker  L177-177  function
getToken  L178-178  function
apiCall  L180-183  function async  calls: getWorker, getToken
apiPost  L184-187  function async  calls: getWorker, getToken
loadProperties  L189-200  function async  calls: apiCall, renderPropMap, renderWOPreview
renderPropMap  L202-216  function
updateMapping  L218-222  function  calls: renderWOPreview
renderWOPreview  L224-241  function  calls: updateCount
updateCount  L243-246  function
selectAll  L248-251  function  calls: updateCount
startImport  L253-313  function async  calls: showToast, apiPost
showToast  L315-321  function  tests: queue-v3
