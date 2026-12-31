# html-deliveries - deliveries.html lines 242-658
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

qs  L242-242  function  tests: delivery-ui, failure-ledger, intake-flow-i18n, ops-queue-read-all-active (+3)
api  L243-252  function  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+89)
esc  L253-253  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+28)
toast  L254-254  function  tests: asset-outlook, fi-billing-card, fi-duplicate-check, fi-match-originals (+15)
doLogin  L257-261  function  calls: api, enterApp  tests: client-quota-resilience, message-queue-page
document.getElementById('login-input').addEventListener('keydown')  L262-262  callback  calls: doLogin
enterApp  L267-275  function  calls: api, loadEntities, qs, openAdd, load
loadEntities  L278-284  function  calls: api
load  L285-291  function  calls: api, render, esc  tests: appointment-shift, asset-outlook, bg-upload-queue, client-quota-resilience (+47)
statusPill  L292-296  function  calls: esc  tests: delivery-rsvp-ui, delivery-ui, scope-return-to-wo
whereText  L297-300  function  tests: delivery-rsvp-ui
relayTarget  L301-307  function  tests: delivery-relay, delivery-rsvp-ui
relayText  L308-314  function  calls: whereText
relay  L315-333  function  calls: relayTarget, toast, relayText, api  tests: appointment-shift, delivery-email-intake, delivery-relay, delivery-ui (+1)
bucket  L334-342  function  tests: command-center-aging, delivery-ui, house-style-lint, idea-mint (+3)
render  L343-357  function  calls: bucket, section  tests: access-code-visibility, asset-outlook, client-quota-resilience, command-center-aging (+21)
section  L358-365  function  calls: dcard  tests: bg-upload-queue, bg-upload-server, checklist-merge, client-quota-resilience (+41)
contactLabel  L366-371  function  calls: esc  tests: delivery-rsvp-ui, delivery-ui
srcBadge  L372-376  function  calls: esc  tests: delivery-rsvp-ui, delivery-ui
rsvpState  L379-385  function  tests: delivery-rsvp-ui
rsvpOpen  L386-386  function  tests: delivery-rsvp-ui
rsvpWhen  L387-392  function  tests: delivery-rsvp-ui
rsvpBadge  L393-412  function  calls: rsvpState, rsvpOpen, rsvpWhen, esc  tests: delivery-rsvp-ui
driverNote  L413-415  function  tests: delivery-rsvp-ui, delivery-ui
dcard  L416-436  function  calls: esc, contactLabel, relayTarget, rsvpState, rsvpOpen, srcBadge, statusPill, whereText, rsvpBadge, driverNote  tests: delivery-rsvp-ui, delivery-ui
fillProps  L439-444  function  calls: esc
onStoreSelectChange  L450-455  function  tests: delivery-ui
syncStoreSelectFromValue  L456-462  function
onPropertyChange  L463-473  function  calls: esc, fillTenants
onUnitChange  L474-474  function  calls: fillTenants
fillTenants  L475-488  function  calls: esc
resetForm  L489-498  function  calls: syncStoreSelectFromValue, fillProps
openAdd  L499-514  function  calls: resetForm, onPropertyChange, onUnitChange
openEdit  L515-542  function  calls: fillProps, syncStoreSelectFromValue, onPropertyChange, onUnitChange, setSel  tests: delivery-ui
setSel  L545-552  function  tests: delivery-ui
closeD  L553-553  function
formBody  L554-572  function
normOrder  L573-573  function  tests: delivery-ui
dupOrder  L574-577  function  calls: normOrder  tests: delivery-ui
saveD  L578-614  function  calls: dupOrder, formBody, api, toast, closeD, load  tests: delivery-ui
notAppliance  L616-621  function  calls: api, toast, load
cleanupRows  L623-628  function  calls: esc
cleanupPreview  L629-642  function  calls: api, cleanupRows, esc
cleanupConfirm  L643-651  function  calls: api, esc, load, toast
removeD  L652-658  function  calls: api, toast, closeD, load
