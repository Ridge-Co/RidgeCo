# html-wo-bulk-fix - wo-bulk-fix.html lines 141-322
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

getWorker  L141-141  function
getToken  L142-142  function
apiGet  L143-143  function async  calls: getWorker, getToken
apiPost  L144-144  function async  calls: getWorker, getToken
loadData  L146-165  function async  calls: apiGet, renderTable
renderTable  L167-236  function  calls: updateReadyCount
unitChanged  L238-249  function  calls: updateReadyCount
updateReadyCount  L251-260  function
applyAll  L262-316  function async  calls: apiPost, toast, loadData
toast  L318-322  function  tests: fi-billing-card, fi-duplicate-check, fi-match-originals, fi-move-issue (+10)
