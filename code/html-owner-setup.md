# html-owner-setup - owner-setup.html lines 137-251
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

WORKER_URL  L137-137  arrow
TOKEN  L138-138  arrow  tests: activity-log, delivery-rsvp-ui, door-watchdog, queue-v2 (+1)
apiGet  L140-143  function async  calls: WORKER_URL, TOKEN
apiPost  L144-147  function async  calls: WORKER_URL, TOKEN
connect  L152-162  function async  calls: apiGet  tests: fi-round2, sms-cost-d16, tasks-store, tasks-worker
runSetup  L168-251  function async  calls: apiPost, apiGet
