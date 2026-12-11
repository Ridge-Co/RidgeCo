# html-inspection-photos - inspection-photos.html lines 52-127
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

esc  L52-52  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
safeColor  L53-53  function  tests: tasks-theme
show  L54-54  function  tests: client-quota-resilience, delivery-email-intake, delivery-rsvp-ui, delivery-ui (+38)
fail  L55-55  function  calls: show, esc  tests: access-code-visibility, activity-log, append-id-race, appointment-shift (+230)
imgUrl  L56-56  function
fullUrl  L57-57  function  calls: imgUrl
dlUrl  L58-58  function  calls: fullUrl
reportUrl  L59-59  function  tests: fi-review-fixes
mb  L60-60  function  tests: delivery-email-intake
imgErr  L62-66  function  calls: imgUrl
load  L73-84  function  calls: fail, draw  tests: appointment-shift, bg-upload-queue, client-quota-resilience, devlog-tools (+34)
groups  L86-98  function  tests: ar-report-core, combined-invoice, delivery-ui, fi-multi-unit-building (+10)
cardHtml  L99-105  function  calls: esc, fullUrl, imgUrl, mb, dlUrl
draw  L106-127  function  calls: groups, safeColor, esc, reportUrl, show  tests: bg-upload-queue, devlog-tools, message-queue-page, payment-schedule
