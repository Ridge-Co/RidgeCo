# html-deliveries - deliveries.html lines 240-618
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

qs  L240-240  function  tests: delivery-ui, failure-ledger, intake-flow-i18n, ops-queue-read-all-active (+2)
api  L241-250  function  tests: after-photo-skip, cap-036-batch2-ui, client-quota-resilience, command-center-aging (+66)
esc  L251-251  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
toast  L252-252  function  tests: fi-billing-card, fi-duplicate-check, fi-match-originals, fi-move-issue (+10)
doLogin  L255-259  function  calls: api, enterApp  tests: client-quota-resilience, message-queue-page
document.getElementById('login-input').addEventListener('keydown')  L260-260  callback  calls: doLogin
enterApp  L265-273  function  calls: api, loadEntities, qs, openAdd, load
loadEntities  L276-282  function  calls: api
load  L283-289  function  calls: api, render, esc  tests: appointment-shift, bg-upload-queue, client-quota-resilience, devlog-tools (+34)
statusPill  L290-294  function  calls: esc  tests: delivery-rsvp-ui, delivery-ui, scope-return-to-wo
whereText  L295-298  function  tests: delivery-rsvp-ui
relayTarget  L299-305  function  tests: delivery-relay, delivery-rsvp-ui
relayText  L306-312  function  calls: whereText
relay  L313-331  function  calls: relayTarget, toast, relayText, api  tests: appointment-shift, delivery-email-intake, delivery-relay, delivery-ui (+1)
bucket  L332-340  function  tests: command-center-aging, delivery-ui, house-style-lint, insp-booking (+1)
render  L341-355  function  calls: bucket, section  tests: access-code-visibility, client-quota-resilience, command-center-aging, delivery-rsvp-ui (+15)
section  L356-363  function  calls: dcard  tests: bg-upload-queue, bg-upload-server, delivery-email-intake, delivery-rsvp-ui (+28)
contactLabel  L364-369  function  calls: esc  tests: delivery-rsvp-ui, delivery-ui
srcBadge  L370-374  function  calls: esc  tests: delivery-rsvp-ui, delivery-ui
rsvpState  L377-383  function  tests: delivery-rsvp-ui
rsvpOpen  L384-384  function  tests: delivery-rsvp-ui
rsvpWhen  L385-390  function  tests: delivery-rsvp-ui
rsvpBadge  L391-410  function  calls: rsvpState, rsvpOpen, rsvpWhen, esc  tests: delivery-rsvp-ui
driverNote  L411-413  function  tests: delivery-rsvp-ui, delivery-ui
dcard  L414-433  function  calls: esc, contactLabel, relayTarget, rsvpState, rsvpOpen, srcBadge, statusPill, whereText, rsvpBadge, driverNote  tests: delivery-rsvp-ui, delivery-ui
fillProps  L436-441  function  calls: esc
onStoreSelectChange  L447-452  function  tests: delivery-ui
syncStoreSelectFromValue  L453-459  function
onPropertyChange  L460-470  function  calls: esc, fillTenants
onUnitChange  L471-471  function  calls: fillTenants
fillTenants  L472-485  function  calls: esc
resetForm  L486-495  function  calls: syncStoreSelectFromValue, fillProps
openAdd  L496-511  function  calls: resetForm, onPropertyChange, onUnitChange
openEdit  L512-539  function  calls: fillProps, syncStoreSelectFromValue, onPropertyChange, onUnitChange, setSel  tests: delivery-ui
setSel  L542-549  function  tests: delivery-ui
closeD  L550-550  function
formBody  L551-569  function
normOrder  L570-570  function  tests: delivery-ui
dupOrder  L571-574  function  calls: normOrder  tests: delivery-ui
saveD  L575-611  function  calls: dupOrder, formBody, api, toast, closeD, load  tests: delivery-ui
removeD  L612-618  function  calls: api, toast, closeD, load
