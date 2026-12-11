# html-vendor-reconcile - vendor-reconcile.html lines 161-402
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

worker  L161-161  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+311)
token  L162-162  function  tests: activity-log, admin-share-attachments-smoke, after-photo-skip, appointment-shift (+105)
post  L165-172  function async  calls: worker, token  tests: activity-log, delivery-email-intake, insp-billing, instant-fee-pad-credit-sweep (+18)
esc  L173-173  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
money  L174-174  function  tests: admin-share-attachments-smoke, attachments-scope, bg-upload-server, billing-log-not-notes (+53)
ageTxt  L175-175  function
init  L177-198  function async  calls: post, esc  tests: bg-upload-queue, bg-upload-server, build-ages, delivery-email-intake (+44)
loadVendor  L200-211  function async  calls: post, render
render  L213-274  function  calls: card, money, esc, statusPill, ageTxt, renderQB  tests: access-code-visibility, client-quota-resilience, command-center-aging, delivery-rsvp-ui (+15)
renderQB  L276-329  function  calls: esc, card, money, ageTxt
reconcilePreview  L333-344  function async  calls: post, renderReconcile, esc
renderReconcile  L345-380  function  calls: esc, money
reconcileApply  L381-393  function async  calls: post, esc
card  L395-395  function  calls: esc  tests: after-photo-skip, bg-upload-queue, client-quota-resilience, command-center-aging (+46)
statusPill  L396-402  function  calls: esc  tests: delivery-rsvp-ui, delivery-ui, scope-return-to-wo
