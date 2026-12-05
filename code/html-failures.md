# html-failures - failures.html lines 102-231
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

h  L102-102  function  tests: ai-bench, appointment-shift, asset-registry, bg-upload-server (+113)
ago  L103-110  function  tests: command-center-aging, cron-read-throttle, demo-slots, door-watchdog (+22)
api  L111-119  function async  tests: after-photo-skip, cap-036-batch2-ui, client-quota-resilience, command-center-aging (+66)
noToken  L120-125  function
saveTok  L126-127  function  calls: load
load  L129-144  function async  calls: noToken, api, render, h  tests: appointment-shift, bg-upload-queue, client-quota-resilience, devlog-tools (+34)
brief  L146-155  function  tests: bg-upload-queue, bg-upload-server, hub-improvements-sweep, instant-fee-pad-credit-sweep (+14)
copyText  L156-165  function async
copyAll  L166-171  function  calls: copyText, brief
copyOne  L172-172  function  calls: copyText, brief
card  L174-191  function  calls: h, ago  tests: after-photo-skip, bg-upload-queue, client-quota-resilience, command-center-aging (+46)
setStatus  L193-204  function async  calls: api, load, alertBox  tests: scope-creator-milestone-ui
alertBox  L205-208  function  calls: h
render  L210-228  function  calls: ago  tests: access-code-visibility, client-quota-resilience, command-center-aging, delivery-rsvp-ui (+15)
setInterval#0  L231-231  callback  calls: load
