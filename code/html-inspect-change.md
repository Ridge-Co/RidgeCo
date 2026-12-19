# html-inspect-change - inspect-change.html lines 41-103
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

$  L41-41  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+330)
esc  L42-42  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
call  L43-46  function  tests: activity-log, admin-items-summarize-test, admin-share-attachments-smoke, after-photo-skip (+163)
set  L47-47  function  calls: $  tests: access-code-visibility, activity-log, admin-share-attachments-smoke, ai-bench (+129)
banner  L48-48  function  calls: esc  tests: asset-outlook, asset-warranty, delivery-rsvp-ui, deploy-reload-no-stampede (+16)
fail  L49-49  function  tests: access-code-visibility, activity-log, agent-permissions, ai-eval-checks (+261)
netFail  L50-50  function  calls: fail, set, banner
card  L51-64  function  calls: esc, banner  tests: after-photo-skip, asset-outlook, bg-upload-queue, client-quota-resilience (+53)
render  L65-79  function  calls: esc, set  tests: access-code-visibility, asset-outlook, client-quota-resilience, command-center-aging (+20)
approve  L80-89  function  calls: $, call, set, banner, card, esc, fail, netFail  tests: ai-bench, appointment-shift, client-quota-resilience, estimate-skip-vendor-sms (+33)
resched  L90-97  function  calls: $, call, set, banner, esc, fail, netFail
call('GET','/insp-change/info?'+(C?'c='+encodeURIComponent(C):'b='+encodeURIComponent(B))).then(function(r){if(!r.ok){set(banner('err',r.message||'Thislinkisnolongervalid.'));if(r._http>=500)fail('inspect-change.info',newError(r.error||'infofailed'));return;}data=r;render();}).catch#0  L100-103  callback  calls: netFail
