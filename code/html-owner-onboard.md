# html-owner-onboard - owner-onboard.html lines 117-495
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

newUnit  L117-117  function
newProperty  L118-118  function  calls: newUnit
isSingle  L119-119  function
esc  L121-121  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
get  L122-122  function  calls: parsePath  tests: activity-log, admin-share-attachments-smoke, asset-outlook, asset-registry (+131)
set  L123-123  function  calls: parsePath  tests: access-code-visibility, activity-log, admin-share-attachments-smoke, ai-bench (+135)
parsePath  L124-124  function
saveDraft  L128-128  function
loadDraft  L129-129  function
clearDraft  L130-130  function
digits  L133-133  function  tests: demo-slots, insp-billing, message-queue-page, owner-onboarding (+13)
phoneOk  L134-134  function  calls: digits
emailOk  L135-135  function
pinRules  L136-143  function
validate  L144-204  function  calls: phoneOk, emailOk, pinRules, isSingle  tests: combined-invoice, fi-round2, gemini-scout-import, payment-schedule (+2)
field  L207-225  function  calls: get, esc  tests: access-code-visibility, activity-log, admin-items-summarize-test, ai-eval-checks (+97)
choice  L226-229  function  calls: get, esc  tests: failure-ledger, fi-visit-bookings, fix-check, insp-reopen-block (+12)
errLine  L230-230  function  calls: esc
renderStep1  L232-255  function  calls: pinRules, field, choice, errLine, esc
renderUnit  L257-286  function  calls: isSingle, field, choice, errLine
renderProperty  L288-305  function  calls: isSingle, field, errLine, renderUnit
renderStep2  L307-312  function  calls: esc, renderProperty
unitSummary  L314-319  function  calls: isSingle, esc
renderStep3  L320-335  function  calls: esc, isSingle, unitSummary
renderDone  L337-342  function  calls: esc
renderBad  L344-346  function  calls: esc
render  L348-362  function  calls: esc, renderStep1, renderStep2, renderStep3, updatePinUI  tests: access-code-visibility, asset-outlook, client-quota-resilience, command-center-aging (+20)
updatePinUI  L364-372  function  calls: pinRules
api  L374-374  function  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+85)
checkPin  L375-386  function  calls: pinRules, api, updatePinUI, showErrs
showErrs  L387-390  function
scrollToFirstError  L391-393  function
goNext  L395-405  function  calls: validate, render, scrollToFirstError, saveDraft, submit
fieldStep  L406-406  function
submit  L407-421  function  calls: render, isSingle, api, clearDraft, renderDone, fieldStep, scrollToFirstError  tests: client-quota-resilience, contact-role-collision, council-drain, delivery-rsvp-ui (+32)
document.addEventListener('input')  L424-432  callback  calls: set, showErrs, updatePinUI, saveDraft
document.addEventListener('change')  L433-447  callback  calls: set, isSingle, newUnit, saveDraft, render
document.addEventListener('click')  L448-459  callback  calls: suggestAndCheck, goNext, render, newProperty, newUnit, saveDraft
suggestPin  L462-471  function  calls: digits, pinRules
suggestAndCheck  L473-482  function  calls: suggestPin, render, saveDraft, api, updatePinUI
api('/owner-onboard/info?token='+encodeURIComponent(TOKEN)).then(function(j){if(!j.valid){document.getElementById('app').innerHTML=renderBad(j.message||j.error||'Thislinkisn\'tvalid.');return;}varrestored=loadDraft();if(!restored&&j.prefill){S.owner.first=j.prefill.first||'';S.owner.last=j.prefill.last||'';S.owner.phone=j.prefill.phone||'';S.owner.billing_email=j.prefill.email||'';}if(S.step>=4)S.step=1;render();if(restored){vard=document.createElement('div');d.className='bannerinfo';d.textContent='Welcomeback—wesavedwhatyou\'dalreadyfilledin.(Foryoursecurity,pleasere-enteryourPIN.)';document.getElementById('app').insertBefore(d,document.getElementById('app').firstChild);}}).catch#0  L486-495  callback  calls: renderBad
