# html-failures - failures.html lines 101-252
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

_stagingChoice  L101-107  function  tests: staging-ledger-noise
h  L116-116  function  tests: ai-bench, appointment-shift, asset-outlook, asset-registry (+139)
ago  L117-124  function  tests: command-center-aging, crew-checklist, cron-read-throttle, demo-slots (+26)
api  L125-133  function async  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+85)
noToken  L134-139  function  tests: council-drain, idea-mint, pr-body-check
saveTok  L140-141  function  calls: load
load  L143-165  function async  calls: noToken, api, render, h  tests: appointment-shift, asset-outlook, bg-upload-queue, client-quota-resilience (+43)
brief  L167-176  function  tests: bg-upload-queue, bg-upload-server, checklist-merge, helper-vendors (+23)
copyText  L177-186  function async
copyAll  L187-192  function  calls: copyText, brief
copyOne  L193-193  function  calls: copyText, brief
card  L195-212  function  calls: h, ago  tests: after-photo-skip, asset-outlook, bg-upload-queue, client-quota-resilience (+59)
setStatus  L214-225  function async  calls: api, load, alertBox  tests: scope-creator-milestone-ui
alertBox  L226-229  function  calls: h
render  L231-249  function  calls: ago  tests: access-code-visibility, asset-outlook, client-quota-resilience, command-center-aging (+20)
setInterval#0  L252-252  callback  calls: load
