# html-fix-check - fix-check.html lines 90-251
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

T  L90-90  function  tests: activity-log, asset-outlook, asset-registry, asset-seed-delivery (+40)
L  L91-91  function  tests: append-id-race, checklist-merge, council-drain, delivery-email-intake (+26)
esc  L92-92  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
app  L93-93  function  tests: delivery-email-intake, delivery-relay, delivery-rsvp-ui, deploy-reload-no-stampede (+11)
post  L94-97  function  tests: activity-log, delivery-email-intake, insp-billing, instant-fee-pad-credit-sweep (+24)
setLang  L98-105  function  calls: render
phoneLink  L106-106  function  calls: esc, T
load  L109-122  function  calls: showEnd, savedLang, setLang, render, app, T  tests: appointment-shift, asset-outlook, bg-upload-queue, client-quota-resilience (+43)
savedLang  L123-123  function  calls: setLang
showEnd  L124-131  function  calls: T, app, phoneLink
spec  L134-134  function  tests: delivery-email-intake, door-watchdog, fix-check, rc-ui (+6)
render  L135-152  function  calls: spec, T, esc, fmtDate, L, app  tests: access-code-visibility, asset-outlook, client-quota-resilience, command-center-aging (+20)
fieldHTML  L153-166  function  calls: spec, esc, L, T
fmtDate  L167-167  function
pick  L168-168  function  calls: render  tests: bulk-import-csv-parse, cap-036-batch2-ui, crew-checklist, delivery-email-intake (+23)
setVal  L169-169  function  calls: render
chipPick  L170-170  function  calls: render
showErr  L171-171  function  calls: esc
pickPhotos  L174-185  function  calls: upload, T  tests: trash-add-photos
upload  L186-195  function  calls: post  tests: bg-upload-queue, bg-upload-server, crew-checklist, crew-visit-worker (+26)
submit  L198-206  function  calls: spec, showErr, T, L, send  tests: client-quota-resilience, contact-role-collision, council-drain, delivery-rsvp-ui (+32)
send  L207-221  function  calls: T, post, safetyScreen, thanks, render, showErr, showEnd  tests: appointment-shift, ar-invoices, ar-paylink-failures, bill-number (+109)
thanks  L222-230  function  calls: app, T, esc, fmtDate  tests: delivery-appliance-gate, fix-check, owner-approvals, scope-addons
safety  L233-237  function  calls: spec, L, T, send  tests: bill-number, cap-036-batch2-ui, combined-invoice, demo-slots (+17)
safetyScreen  L238-243  function  calls: L, spec, T, app, esc, phoneLink
chk  L251-251  function  tests: fi-review-fixes, fix-check, scheduler, wo-silent-mode
