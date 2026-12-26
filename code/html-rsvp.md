# html-rsvp - rsvp.html lines 96-284
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

esc  L96-96  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
$  L97-97  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+344)
str  L98-98  function  tests: crew-store, crew-worker, delivery-rsvp-ui, door-watchdog (+14)
cleanAnswer  L99-99  function  tests: delivery-rsvp-ui
req  L102-111  function  tests: bg-upload-queue, delivery-rsvp-ui, fi-report-public-keys, fi-round2 (+12)
classify  L114-125  function  tests: ar-invoices, delivery-rsvp-ui, deposit-paid-who-to-pay, judge-write-gate
applyDetails  L128-132  function  calls: str  tests: delivery-rsvp-ui
keyOf  L133-133  function
load  L135-161  function  calls: render, req, classify, applyDetails, cleanAnswer, str, keyOf  tests: appointment-shift, asset-outlook, bg-upload-queue, client-quota-resilience (+43)
submit  L163-186  function  calls: str, render, announce, req, classify, cleanAnswer  tests: client-quota-resilience, contact-role-collision, council-drain, delivery-rsvp-ui (+32)
announce  L188-188  function  calls: $
facts  L191-198  function  calls: esc  tests: ai-eval-checks, ai-house-facts, delivery-rsvp-ui, invoice-draft-summary (+2)
hi  L199-199  function  calls: esc  tests: build-index, delivery-email-intake, delivery-rsvp-ui, demo-slots (+17)
banner  L200-200  function  calls: esc  tests: asset-outlook, asset-warranty, delivery-rsvp-ui, deploy-reload-no-stampede (+17)
viewForm  L202-227  function  calls: esc, banner, facts, hi  tests: delivery-rsvp-ui
viewDone  L229-240  function  calls: esc, banner, facts  tests: delivery-rsvp-ui
viewSimple  L242-244  function  tests: delivery-rsvp-ui
render  L246-261  function  calls: $, viewDone, viewForm, viewSimple  tests: access-code-visibility, asset-outlook, client-quota-resilience, command-center-aging (+20)
document.addEventListener('click')  L264-270  callback  calls: submit, render, load
document.addEventListener('input')  L271-273  callback  calls: $
maybeRefresh  L276-281  function  calls: load
window.addEventListener('pageshow')  L282-282  callback  calls: maybeRefresh
document.addEventListener('visibilitychange')  L283-283  callback  calls: maybeRefresh
window.addEventListener('online')  L284-284  callback  calls: load, maybeRefresh
