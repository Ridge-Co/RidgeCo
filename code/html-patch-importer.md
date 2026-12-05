# html-patch-importer - patch-importer.html lines 143-327
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

getWorker  L143-143  function
getToken  L144-144  function
apiGet  L146-149  function async  calls: getWorker, getToken
apiPost  L150-153  function async  calls: getWorker, getToken
connect  L159-172  function async  calls: apiGet, toast  tests: fi-round2, sms-cost-d16, tasks-store, tasks-worker
runPatch  L174-321  function async  calls: toast, apiPost
toast  L323-327  function  tests: fi-billing-card, fi-duplicate-check, fi-match-originals, fi-move-issue (+10)
