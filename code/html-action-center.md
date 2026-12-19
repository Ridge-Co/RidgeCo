# html-action-center - action-center.html lines 164-345
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

h  L164-164  function  tests: ai-bench, appointment-shift, asset-outlook, asset-registry (+129)
money  L165-165  function  tests: admin-share-attachments-smoke, ai-eval-checks, attachments-scope, bg-upload-server (+62)
arr  L166-166  function  tests: estimate-translation, fi-reorder-apply, json-cells-gate-failure-reports, message-queue-page (+6)
errOf  L167-167  function
getJSON  L169-178  function async  tests: delivery-ui
noToken  L180-188  function  tests: idea-mint
saveTok  L189-190  function  calls: load
load  L192-204  function async  calls: noToken, getJSON, render  tests: appointment-shift, asset-outlook, bg-upload-queue, client-quota-resilience (+42)
render  L206-327  function  calls: errOf, arr, jumpBtn, h, money  tests: access-code-visibility, asset-outlook, client-quota-resilience, command-center-aging (+20)
jumpBtn  L328-330  function
check  L338-345  function  tests: admin-items-summarize-test, after-photo-skip, agent-permissions, ai-bench (+149)
