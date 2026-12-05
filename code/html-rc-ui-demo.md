# html-rc-ui-demo - rc-ui-demo.html lines 109-189
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

$  L109-109  function-expr  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+297)
out  L110-110  function-expr  calls: $  tests: activity-log, appointment-shift, asset-registry, attachments-scope (+200)
btn  L111-111  function  tests: client-quota-resilience, delivery-rsvp-ui, delivery-ui, devlog-tools (+18)
clear  L112-112  function  tests: activity-log, after-photo-skip, checklist-checkbox-size, delivery-email-intake (+56)
build  L115-186  function  calls: $, clear, btn, out  tests: admin-items-summarize-test, ai-bench, attachments-scope, bg-upload-server (+84)
setLang  L187-187  function  calls: $, build
$('lang-en').addEventListener('click')  L188-188  callback  calls: setLang
$('lang-es').addEventListener('click')  L189-189  callback  calls: setLang
