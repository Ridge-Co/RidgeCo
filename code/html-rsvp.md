# html-rsvp - rsvp.html lines 96-284
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

esc  L96-96  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
$  L97-97  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+297)
str  L98-98  function  tests: delivery-rsvp-ui, door-watchdog, failure-reporter-noise, fi-compare (+11)
cleanAnswer  L99-99  function  tests: delivery-rsvp-ui
req  L102-111  function  tests: bg-upload-queue, delivery-rsvp-ui, fi-round2, insp-reopen-block (+6)
classify  L114-125  function  tests: ar-invoices, delivery-rsvp-ui, deposit-paid-who-to-pay, judge-write-gate
applyDetails  L128-132  function  calls: str  tests: delivery-rsvp-ui
keyOf  L133-133  function
load  L135-161  function  calls: render, req, classify, applyDetails, cleanAnswer, str, keyOf  tests: appointment-shift, bg-upload-queue, client-quota-resilience, devlog-tools (+34)
submit  L163-186  function  calls: str, render, announce, req, classify, cleanAnswer  tests: client-quota-resilience, delivery-rsvp-ui, demo-seed, demo-slots (+24)
announce  L188-188  function  calls: $
facts  L191-198  function  calls: esc  tests: ai-house-facts, delivery-rsvp-ui, invoice-draft-summary, share-attachments-limit
hi  L199-199  function  calls: esc  tests: build-index, delivery-email-intake, delivery-rsvp-ui, demo-slots (+13)
banner  L200-200  function  calls: esc  tests: delivery-rsvp-ui, deploy-reload-no-stampede, deposit-paid-who-to-pay, fi-billing-card (+13)
viewForm  L202-227  function  calls: esc, banner, facts, hi  tests: delivery-rsvp-ui
viewDone  L229-240  function  calls: esc, banner, facts  tests: delivery-rsvp-ui
viewSimple  L242-244  function  tests: delivery-rsvp-ui
render  L246-261  function  calls: $, viewDone, viewForm, viewSimple  tests: access-code-visibility, client-quota-resilience, command-center-aging, delivery-rsvp-ui (+15)
document.addEventListener('click')  L264-270  callback  calls: submit, render, load
document.addEventListener('input')  L271-273  callback  calls: $
maybeRefresh  L276-281  function  calls: load
window.addEventListener('pageshow')  L282-282  callback  calls: maybeRefresh
document.addEventListener('visibilitychange')  L283-283  callback  calls: maybeRefresh
window.addEventListener('online')  L284-284  callback  calls: load, maybeRefresh
