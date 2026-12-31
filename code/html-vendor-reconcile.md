# html-vendor-reconcile - vendor-reconcile.html lines 161-402
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

worker  L161-161  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+373)
token  L162-162  function  tests: activity-log, admin-share-attachments-smoke, after-photo-skip, ai-eval-checks (+145)
post  L165-172  function async  calls: worker, token  tests: activity-log, delivery-email-intake, do-rows-read, insp-billing (+26)
esc  L173-173  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+28)
money  L174-174  function  tests: admin-share-attachments-smoke, ai-eval-checks, attachments-scope, bg-upload-server (+69)
ageTxt  L175-175  function
init  L177-198  function async  calls: post, esc  tests: ar-paylink-failures, bg-upload-queue, bg-upload-server, build-ages (+61)
loadVendor  L200-211  function async  calls: post, render
render  L213-274  function  calls: card, money, esc, statusPill, ageTxt, renderQB  tests: access-code-visibility, asset-outlook, client-quota-resilience, command-center-aging (+21)
renderQB  L276-329  function  calls: esc, card, money, ageTxt
reconcilePreview  L333-344  function async  calls: post, renderReconcile, esc
renderReconcile  L345-380  function  calls: esc, money
reconcileApply  L381-393  function async  calls: post, esc
card  L395-395  function  calls: esc  tests: after-photo-skip, asset-outlook, bg-upload-queue, client-quota-resilience (+61)
statusPill  L396-402  function  calls: esc  tests: delivery-rsvp-ui, delivery-ui, scope-return-to-wo
