# html-ar-report-admin - ar-report-admin.html lines 144-244
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

worker  L144-144  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+311)
token  L145-145  function  tests: activity-log, admin-share-attachments-smoke, after-photo-skip, appointment-shift (+105)
document.getElementById('auth-token').addEventListener('change')  L147-147  callback
esc  L149-149  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
money  L150-150  function  tests: admin-share-attachments-smoke, attachments-scope, bg-upload-server, billing-log-not-notes (+53)
get  L152-158  function async  calls: worker, token  tests: activity-log, admin-share-attachments-smoke, asset-registry, attachments-scope (+109)
post  L159-166  function async  calls: worker, token  tests: activity-log, delivery-email-intake, insp-billing, instant-fee-pad-credit-sweep (+18)
loadAll  L168-182  function async  calls: get, render, esc  tests: network-drop-quiet-log, scope-return-to-wo
render  L184-207  function  calls: esc, money  tests: access-code-visibility, client-quota-resilience, command-center-aging, delivery-rsvp-ui (+15)
toggleOptIn  L209-212  function async  calls: post, loadAll
sendOne  L214-244  function async  calls: post, money
