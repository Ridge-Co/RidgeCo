# html-intake - intake.html lines 91-290
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

$  L91-91  function-expr  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+297)
h  L93-98  function  tests: ai-bench, appointment-shift, asset-registry, bg-upload-server (+113)
ago  L99-105  function  tests: command-center-aging, cron-read-throttle, demo-slots, door-watchdog (+22)
api  L106-114  function async  tests: after-photo-skip, cap-036-batch2-ui, client-quota-resilience, command-center-aging (+66)
report  L115-115  function  tests: activity-log, append-id-race, ar-report-core, attachments-scope (+77)
toast  L116-116  function  tests: fi-billing-card, fi-duplicate-check, fi-match-originals, fi-move-issue (+10)
load  L119-132  function async  calls: $, api, report, h, render  tests: appointment-shift, bg-upload-queue, client-quota-resilience, devlog-tools (+34)
counts  L133-133  function  tests: admin-share-attachments-smoke, appointment-shift, bg-upload-queue, bill-number (+78)
matches  L134-138  function  tests: appointment-shift, attachments-scope, build-hindsight-units, build-index (+62)
render  L139-154  function  calls: counts, $, h, waitingCard, parkedCard, doneCard  tests: access-code-visibility, client-quota-resilience, command-center-aging, delivery-rsvp-ui (+15)
$('q').addEventListener('input')  L155-155  callback  calls: render
photos  L158-172  function  calls: h, report  tests: admin-share-attachments-smoke, after-photo-skip, attachments-scope, bg-upload-queue (+39)
head  L173-176  function  calls: h, ago  tests: bg-upload-queue, delivery-email-intake, delivery-job-po-prep, delivery-rsvp-ui (+8)
words  L177-180  function  calls: h  tests: after-photo-skip, ai-house-facts, buildium-notice-intake, delivery-email-intake (+41)
act  L181-184  function async  calls: api, toast, load, report  tests: bill-to-note, delivery-email-intake, demo-hub-screen, fi-photo-uploader-client (+3)
waitingCard  L187-222  function  calls: h, head, words, photos, toast, act, dismissBox
dismissBox  L223-231  function  calls: h, toast, act
parkedCard  L234-247  function  calls: h, head, words, photos, openLink, dismissBox
openLink  L248-265  function async  calls: api, report, toast, h, act
doneCard  L268-284  function  calls: h, head, words, act
$('tokgo').addEventListener('click')  L286-290  callback  calls: $, toast, load
