# P1 Phase 1 — Gmail Filter Inventory (brett@ and info@)

**Date:** 2026-12-04, captured ~15:50–16:10 ET · **Status:** read-only. **No filter was changed.**
**For:** `P1-filter-remediation-build-brief` Phase 1 deliverable. Nothing else in P1 starts until Brett has seen this.

## How this was measured (so the next session can trust or redo it)

- **Filter lists:** Gmail → Settings → Filters and Blocked Addresses, both mailboxes, rows extracted from the DOM **only where the row is visible** (`offsetParent !== null`). This avoids the §3.3 hidden-element trap. brett@ = **106 filters**, info@ = **141 filters**.
- **Ownership:** read from `Receipt Mail to Hub`'s Script Properties in **both** installs (brett@ project `1YVL1sbAE…XxV5h`, info@ project `1jvtvXed…FOPJL`). Each install stores `filter:<Rule_ID>` → `{id, sig}`.
- **Live code = repo code:** both installs' `Code.gs` are byte-identical in size to `apps-script/receipt-mail-to-hub/ReceiptMailToHub.gs` (34,754 bytes) and contain the same `syncRules_` / `findExistingFilter_` logic.
- **Rules sheet** (`1nGAlu3RqTQVwLad3QxDsK8oSbC9Qcr9WWScT_GFnMzA`, shared by both installs): 304 rows. **21 Approved**, 229 Pending, 54 Denied.
- **Result:** 21 Approved rules ↔ 21 `filter:` records in each mailbox ↔ 21 visible `Receipts/To Hub` filters in each mailbox. **Exact 1:1 match in both. No orphans, no missing filters.**
- **Not verifiable from the UI:** that each stored filter *id* still exists (the UI shows no ids). The 1:1 criteria match makes a silent gap very unlikely. A `Filters.list` id check can be added when the Phase 3 change script is written.
- **Other scripts:** `Tasks Manager v2` contains no `Settings.Filters` calls. Per the Dec 3 inventory, Delivery Intake, Buildium Intake and Hub Scheduler only use labels. **`Receipt Mail to Hub` is the only owner of filters.**

### The ownership rule, stated precisely

A filter is **script-owned** if its criteria are exactly `from:X subject:Y` (or `from:X` alone), its only action is "Apply label Receipts/To Hub", and an Approved Rules row has that From and Subject. **Every other filter is hand-made.** One note: `findExistingFilter_` *adopts* a hand-made filter if one already exists with the same from+subject+label. So a hand-made filter of that exact shape becomes script-owned the next time its rule is approved.

**To change a script-owned filter:** edit or deny its Rules row. **Never in the Gmail UI.**

---

## Corrections to the brief and the Dec 3 docs (found while measuring)

1. **Capital One fires two labels per transaction, not three.** #39 (ends 6127 → Tom's) and #40 (ends 5955 → RC's) can't both match one message. #41 has no account qualifier, so it fires on **every** transaction. A 6127 charge gets Tom's **and** Brett's. A 5955 charge gets RC's **and** Brett's. Brett's own card gets only Brett's.
2. **New collision not in the brief:** `payments-noreply@google.com`. #30 (hand-made, "Your invoice is available for bmoremanagement" + attachment → ENTER AS BILL/CAPITAL ONE, Skip Inbox) and #95 (script R45, "Google Workspace: Your invoice is available for bmoremanagement.com" → Receipts/To Hub). The same invoice email matches both. The pattern is the same as Home Depot.
3. **The Home Depot pair exists in info@ too:** info@ #98 (hand-made → ENTER AS BILL) and #121 (script R1). The script de-duplicates the Hub upload across mailboxes by RFC Message-ID. **No script in the inventory reads `ENTER AS BILL`**, though. So the second "pipeline" is a manual-bookkeeping label, not a second Hub upload. The overlap is real. Whether it *causes* the Reconciler duplicates is **not proven**. Phase 3 should test that, not assume it.
4. **No filter feeds `Tasks-Inbox` in either mailbox.** `Tasks Manager v2` says "Gmail filter applies this label". No such filter exists in brett@ or info@, and `label:tasks-processed` in brett@ returns **zero messages ever**. So the email→task capture may never have been fed (or was only ever fed by hand). **Still do not delete the label.** The script needs it. This is a separate silent-failure item, not P1 work.
5. **There are 17 delete filters in brett@** (brief said ~15), including two that delete calendar notifications (#23, #25). **info@ has 8 more.**
6. **Forwarding is much wider than two filters.** brett@ has 2 forwards. **info@ has 10**, eight of them into brett@. Every one is a fresh delivery that re-runs all 106 brett@ filters, including the bare-word one.
7. **The `weeklyDiscovery` Pending list already holds 229 rows** before the Newsletters fix. §8's "very large Pending list" warning starts from that baseline.

---

## brett@bmoremanagement.com — 106 filters

Key: **SI** Skip Inbox · **MR** Mark read · **DEL** Delete it · **NS** Never Spam · **NI** Never important · **MI** Mark important · **L:** apply label · **FWD:** forward · **CAT:** categorize · **TPL:** send canned reply.
Flags: **DELETE** · **CAL-DELETE** · **FWD** · **BARE-WORD** · **C#** collision group (see below) · **DUP** redundant twin.

| # | Criteria (abridged) | Actions | Owner | Flags |
|---|---|---|---|---|
| 1 | from noreply@box.com, subj "Success! Your email attachment was uploaded to Box" | MR, DEL, NI | hand | DELETE |
| 2 | from donotreply@email.acs-education.com, subj "ACS Payment Received" | MR, DEL, NI | hand | DELETE |
| 3 | from messages-noreply@linkedin.com, subj "Jonathan Midgett's invitation…" | MR, DEL | hand | DELETE |
| 4 | from baltimorereia@gmail.com, subj "Next Harford meeting" | MR, DEL, NS, NI | hand | DELETE, C9 |
| 5 | from team@dogvacay.com, subj "Your Reservation Request for Tiffany…" | MR, DEL, NS | hand | DELETE |
| 6 | from VSPMemberServices@vsp.com, subj "…scheduled payment reminder" + long body text | MR, DEL, NS | hand | DELETE |
| 7 | from vspmemberservices@vsp.com, subj "VSP® Vision Care Payment Receipt" + body + attachment | MR, DEL, NS | hand | DELETE |
| 8 | from carefirstmembercommunications@carefirst.com, subj "Explanation of Benefits…" | MR, DEL, NS | hand | DELETE |
| 9 | from siddhartha@mas.net.in, subj "Invoice for Services" + text | SI, MR | hand | |
| 10 | from firstinsite@firstinsurancefunding.com, subj "FIRST Insurance Funding Payment Invoice" + text + attachment | SI, MR, L:Invoices/…/ENTER AS BILL, NS | hand | C4 |
| 11 | from CareFirstBilling@carefirst.com, "Your payment has been successfully completed" | SI, MR, NS | hand | |
| 12 | from capitalone@notification.capitalone.com, subj "Your Rewards check is on the way" | MR, DEL, NS | hand | DELETE |
| 13 | from online@secumd.org, subj "Your SECU online statement is ready" | MR, DEL, NS, NI | hand | DELETE |
| 14 | from donotreply@appfolio.com to info@, subj "AppFolio Online Contribution Confirmation" + text | L:Owner Contributions, NS, MI | hand | C10 |
| 15 | from invoices@fiverr.com, subj "New Invoice From Fiverr-" + text + attachment | SI, MR, NS | hand | C3 |
| 16 | from invoices@fiverr.com, subj "New Invoice From Fiverr" + text + attachment | SI, MR, L:…/ENTER AS BILL/CAPITAL ONE, NS | hand | C3 |
| 17 | from baltimorereia@gmail.com, subj "Strategies South meeting TODAY" | MR, DEL, NS, NI | hand | DELETE, C9 |
| 18 | from firstinsite@firstinsurancefunding.com — **identical criteria to #10** | SI, MR, NS | hand | C4, DUP |
| 19 | from accounting@offcampuspartners.com + text + attachment | SI, MR, L:…/ENTER AS BILL, NS, MI | hand | |
| 20 | from brett@ to info@, subj "Task for Melody" | L:Tasks for Melody, NS, MI | hand | protected (Melody) |
| 21 | from promos@youmail.com, subj "YouMail Transcription Limit Reached" | MR, DEL, NS, NI | hand | DELETE |
| 22 | from quickbooks@notification.intuit.com, subj "Invoice from HQ VIRTUAL U LLC" + attachment | SI, MR, L:…/ENTER AS BILL/CAPITAL ONE, NS | hand | |
| 23 | from calendar-notification@google.com, subj "Melody Notify all Tenants about Inspections AND Pest Cont" | MR, DEL, NS | hand | **CAL-DELETE** |
| 24 | from donotreply@appfolio.com, subj "AppFolio Online Contribution Confirmation" + text | L:Owner Contributions, NS | hand | C10 |
| 25 | from calendar-notification@google.com, subj "Notification Put Out Recycling" | MR, DEL, NS | hand | **CAL-DELETE** |
| 26 | from info@clicknotices.com, subj "Court Date Number Assigned" | L:Eviction Court Date Case Number Assigned, NS, MI | hand | |
| 27 | from info@clicknotices.com, subj "Upcoming Court Date" | L:…/Eviction Upcoming Court Date | hand | |
| 28 | from (ezhome123@aol.com, marc@rentgrace.com, baltimorereia@gmail.com, homedepotcommercialcredit@…, features@loadingdock.org, jason@openpotion.com, editor@mrlandlord.com, hello@theguarantors.com, daniel@baltimorewholesaleproperty.com) excl. shaun.knotts / e.fiverr | SI, MR, L:Newsletters, NS, NI, CAT:Promotions | hand | C9 |
| 29 | from notifications@calendly.com, subj "New Event Phone Video Meeting with Property Manager" | L:Calend.ly Prospective Client Meeting, NS, MI | hand | |
| 30 | from payments-noreply@google.com, subj "Your invoice is available for bmoremanagement" + attachment | SI, MR, L:…/ENTER AS BILL/CAPITAL ONE | hand | **C12** |
| 31 | from info@ultrainvestmentgroup.com, "View pictures of the property here" | SI, MR, L:Wholesaler Deals, NS, NI | hand | C11 |
| 32 | from zev@ultrainvestmentgroup.com, "Claim this property today…" | SI, MR, L:Wholesaler Deals, NS, NI | hand | |
| 33 | from HomeDepot@order.homedepot.com, subj "Your Electronic Receipt" + attachment | SI, MR, L:Invoices/…/ENTER AS BILL, NS | hand | **C2** |
| 34 | from info@revolutionaryhomebuyers.com | SI, MR, L:Wholesaler Deals | hand | |
| 35 | from ben@revolutionaryhomebuyers.com | SI, MR, L:Wholesaler Deals | hand | |
| 36 | from info@ultrainvestmentgroup.com (no other condition) | SI, MR, L:Wholesaler Deals | hand | C11, DUP (superset of #31) |
| 37 | from auto-confirm@amazon.com, "Order submitted for approval personal" | SI, MR, L:Invoices/Amazon Orders, NS, NI | hand | |
| 38 | from help@walmart.com, subj "We received your delivery order" | SI, MR | hand | check vs Delivery Intake |
| 39 | from capitalone@…, subj "A new transaction was charged…", "Account ending in 6127" | SI, MR, L:Invoices/Tom's Capital One Purchases, NS, NI | hand | **C1** |
| 40 | same, "Account ending in 5955" | SI, MR, L:Invoices/RC's Capital One Purchases, NS, NI | hand | **C1** |
| 41 | same, **no account condition** | SI, MR, L:Invoices/Brett's Capital One Purchases, NS, NI | hand | **C1** |
| 42 | from norton@email.norton.com, subj "Your LifeLock subscription has been renewed", "Card Ending In" | SI, MR, **FWD:content-noheaders@pdfconvert.me**, NS | hand | **FWD** (round-trip → #44) |
| 43 | from notifications@calendly.com, "A new event has been scheduled" | L:Calend.ly Event, **FWD:info@**, NS, MI | hand | **FWD** (into info@) |
| 44 | from pdfconvert@pdfconvert.me to Capitaloneprinttopdf@, attachment | SI, MR, L:…/ENTER AS BILL/CAPITAL ONE, NS | hand | return leg of #42 |
| 45 | from:iStaging, subj "Your receipt from iStaging", attachment | SI, MR, L:…/ENTER AS BILL/CAPITAL ONE, NS | hand | |
| 46 | from ebill@sprintcustserv.com, subj "Your Sprint bill is now available online" | SI, MR, L:Invoices/Invoice Email Print to PDF…, NS | hand | |
| **47** | **`unsubscribe`** −{appfolio, showmojo, threefeasts@msn.com, Westenburg, SBA, Small Business Administration, Paypal, APM Help, Capital One, Airbnb, Google Payments, Gary Kenner, Google My Business, Google Maps, Maryland Business Express, Shaun Knotts, guesty.com} | **SI, L:Newsletters** | hand | **BARE-WORD** (Phase 2 target); overlaps almost every other row |
| 48 | subj "Your receipt from APM Help", attachment | SI, MR, L:…/ENTER AS BILL/CAPITAL ONE, NS | hand | |
| 49 | from noreply@uber.com, subj "Your Receipt" | SI, MR, L:…Print to PDF…, NS | hand | |
| 50 | from info@andesbusinesssolutions.com, subj "Andes Invoice", attachment | SI, MR, L:…/ENTER AS BILL, NS | hand | |
| 51 | from system@paysimple.com, subj "Receipt for scheduled payment to VirtuallyinCredible" + text | SI, MR, L:…Print to PDF…, NS | hand | C5 |
| 52 | from USAA.Customer.Service@mailcenter.usaa.com, subj "USAA Automatic Insurance Payment Scheduled" | SI, MR, L:…Print to PDF…, NS | hand | |
| 53 | **identical criteria to #51** | SI, MR, L:…Print to PDF… (no NS) | hand | C5, DUP |
| 54 | from eburke13@msn.com OR threefeasts@msn.com | L:Owner, NS, **TPL** "Meetings and Calls are not always necessary…" | hand | auto-replies to owners (note only) |
| 55 | from team@calendly.com, subj "Your receipt from Calendly LLC", attachment | SI, MR, L:…/ENTER AS BILL/CAPITAL ONE, NS | hand | |
| 56 | from leasinglinesupport@virtuallyincredible.com, subj "Urgent Message New Owner" | L:Owner Inquiry, NS, MI | hand | |
| 57 | from Apps@yesvirtual.com | L:Applications Processing, NS, MI | hand | |
| 58 | from donotreply@invoices.appfolio.com, subj "Re We have successfully received the following invoice" | DEL, NS, NI | hand | DELETE |
| 59 | from info@integromat.com, subj "Thank you for your payment" | SI, MR, L:…Print to PDF…, NS | hand | |
| 60 | from davidwestenburg44@gmail.com, subj "Fwd Forwarded Message" | SI, MR, NI | hand | |
| 61 | from info@andesbusinessgroup.com, subj "Invoice BMore Management", attachment | SI, MR, L:…/ENTER AS BILL, NS | hand | |
| 62 | from targetcard.services@myredcard.target.com, subj "your statement is available" | SI, MR, NS | hand | |
| 63 | from no_reply@monday.com, subj "your daily highlights" | MR, DEL, NS | hand | DELETE |
| 64 | from email@w7u.29f.myftpupload.com, subj "email list signup" | SI, MR, NS | hand | |
| 65 | from notifications@monday.com, subj "New incoming email from brett bmoremanagement com" | MR, DEL, NS, NI | hand | DELETE |
| 66 | from email@consumer.realtor.com, subj "listing(s) just sold" | SI, MR, NS, NI | hand | C7 |
| 67 | same sender, "new price increase(s)" | SI, MR, NS, NI | hand | C7 |
| 68 | same sender, "open house(s)" | SI, MR, NS, NI | hand | C7 |
| 69 | from donotreply@managebuilding.com, subj "Rental Application" | SI, MR, NS, NI | hand | Buildium sender, separate from WO intake |
| 70 | from email@consumer.realtor.com, subj "listings sold in" + text | SI, MR, NS, NI | hand | C7, DUP (covered by #75) |
| 71 | from support@masspay.io, subj "You just got paid" | L:SMS Alert, NS, MI | hand | |
| 72 | from support@onlineacademy.com | NS | hand | |
| 73 | from adamh@abundant-ventures.com, subj "Coop Report" | NS, MI | hand | |
| 74 | from membersupport@baltimorereia.com, subj "Property Leads" | SI, MR, L:Newsletters, NS, NI | hand | |
| 75 | from email@consumer.realtor.com, subj "listings sold in" | SI, MR, NS, NI | hand | C7 |
| 76 | from sender@messages.homeway.com, "VRBO" | NS | hand | |
| 77 | from noreply@e.fiverr.com, "fiverr" | NS, MI | hand | C6 |
| 78 | **identical criteria to #77** | NS, MI, CAT:Primary | hand | C6, DUP |
| 79 | from @amscre.com, −subject:re −subject:fwd | L:Inspection Request, NS, MI | hand | protected |
| 80 | from agent@sandcastlefs.com, subj "Assignments Available" + local zip list | L:Sandcastle Field Services Local Inspection, NS, MI | hand | protected |
| 81 | from hive.network@kingbee-vans.com | L:Fluid/King-Bee, NS, MI, CAT:Primary | hand | protected |
| 82 | from @txt.voice.google.com | SI, MR, L:Google Voice SMS, NS | hand | protected |
| 83 | from chell21225@gmail.com, attachment | L:Vendor-Invoices/Michelle, NS, MI | hand | **C8** |
| 84 | from notification@msg.getjobber.com, subj "Invoice from Andreas Cleaning Service Llc", attachment | L:Vendor-Invoices/Andrea, NS, MI | hand | |
| 85 | from HomeDepot@order.homedepot.com, subj "Electronic Receipt" | L:Receipts/To Hub | **script R1** | **C2** |
| 86 | from HomeDepotReceipt@homedepot.com, subj "Electronic Receipt" | L:Receipts/To Hub | **script R2** | |
| 87 | from microcenter@email.microcenter.com, subj "Thank you for your Micro Center purchase - Ref." | L:Receipts/To Hub | **script R6** | |
| 88 | from abusey87@gmail.com, subj "Alex Busey Calvert Invoice" | L:Receipts/To Hub | **script R80** | |
| 89 | from abusey87@gmail.com, subj "Alex Busey Clarks ln Invoice" | L:Receipts/To Hub | **script R79** | |
| 90 | from abusey87@gmail.com, subj "Alex Busey Dukeland st invoice" | L:Receipts/To Hub | **script R81** | |
| 91 | from billing@alliancevirtualoffices.com, subj "Alliance Virtual Offices - Monthly Invoice" | L:Receipts/To Hub | **script R135** | |
| 92 | from responder@goldmedal.net, subj "Apple Valley Waste Invoice Notification" | L:Receipts/To Hub | **script R192** | |
| 93 | from chell21225@gmail.com, subj "Billings" | L:Receipts/To Hub | **script R84** | **C8** |
| 94 | from orders@supplyhouse.com, subj "Confirmation for your order" | L:Receipts/To Hub | **script R53** | |
| 95 | from payments-noreply@google.com, subj "Google Workspace: Your invoice is available for bmoremanagement.com" | L:Receipts/To Hub | **script R45** | **C12** |
| 96 | from sunoco@mailer.sunocoapp.com, subj "Here's your Sunoco receipt" | L:Receipts/To Hub | **script R36** | |
| 97 | from HomeDepot@order.homedepot.com, subj "Hi Brett Lambert, your Home Depot receipt for is here" | L:Receipts/To Hub | **script R175** | |
| 98 | from noreply@onservicetitan.com, subj "HVAC Invoice for East Street…" | L:Receipts/To Hub | **script R74** | |
| 99 | from robertskey@verizon.net, subj "Invoice" | L:Receipts/To Hub | **script R28** | |
| 100 | from support@pricelabs.co, subj "PriceLabs - Your recurring payment…" | L:Receipts/To Hub | **script R27** | |
| 101 | from noreply@payment.vrbo.com, subj "Important information about your account" | L:Receipts/To Hub | **script R42** | |
| 102 | from Support@remotelock.com, subj "Invoice, RemoteLock, Inc" | L:Receipts/To Hub | **script R95** | |
| 103 | from towsonappliance@aol.com, subj "N Calvert St" | L:Receipts/To Hub | **script R163** | |
| 104 | from do-not-reply@receipt.lowes.com, subj "Purchase Receipt" | L:Receipts/To Hub | **script R272** | |
| 105 | from do-not-reply@receipt.lowes.com, subj "Your Sales Receipt" | L:Receipts/To Hub | **script R273** | |
| 106 | deliveredto:winchesterhauling@gmail.com | L:winchesterhauling@gmail.com | hand (Dec 4) | safe to edit in UI |

**Totals, brett@:** 106 filters · **21 script-owned** (#85–#105) · 85 hand-made · **17 delete** (#1–8, 12, 13, 17, 21, 23, 25, 58, 63, 65), **2 of them calendar** · **2 forward** (#42, #43) · 1 bare-word (#47).

---

## info@bmoremanagement.com — 141 filters (summary; full capture in the appendix)

- **Script-owned: #121–#141**, the same 21 rules (R1…R273). Confirmed against info@'s own Script Properties: same 21 `filter:` keys, same SHEET_ID.
- **Delete filters (8):** #1 box.com, #5 box.com, #7 "Jonathan Midgett via LinkedIn Via ShowMojo", #8 AppFolio support request, #11 gosection8 prospects, #28 Home Depot card payment confirmation, #29 $99 Social receipt, #48 Fuel Rewards statement. No calendar deletes.
- **Forwards (10):** #41 ShowMojo Partner Lead → bmoremgmt@incontactemail.com · **#44 AppFolio contributions → brett@** · **#94 Ace/Logan Hardware statement → content-noheaders@pdfconvert.me** (round-trip; returns via #101/#102) · #107 Baltimore Housing → brett@ · #111 Gusto payroll → brett@ · #115 and #118 Alliance "Got Mail" → brett@ (two near-identical filters, **possible double forward**) · #116 spfpoa@gmail.com → brett@ · #119 KingBee → brett@ · #120 @craigslist.org → brett@.
- **Collisions worth knowing:** Home Depot #98 (→ ENTER AS BILL) + #121 (script R1), **the same C2 pair as brett@**. AppFolio guest cards #15 "New Lead for" ⊂ #75 "New Lead", **both send the "Appfolio Guest Cards" canned reply**, and #81 sends it as well. **A prospective tenant may get the auto-reply twice.** Not P1 scope; flagged. Ace Hardware #17/#24/#79 overlap on invoice mail (ENTER AS BILL vs ENTER AS WORK ORDER). Exact or near twins: #10/#81 (same criteria), #14/#83.
- **No bare-word filter in info@.**

---

## Collision groups (brett@)

| Group | Filters | What happens today | Suggested survivor (needs Brett where marked) |
|---|---|---|---|
| **C1 Capital One** | #39, #40, #41 | 6127 → Tom's **+** Brett's; 5955 → RC's **+** Brett's | Keep all three. Add `-"Account ending in 6127" -"Account ending in 5955"` to #41 so each charge gets exactly one person's label. **Brett to confirm.** |
| **C2 Home Depot** | #33 (hand), #85 (script R1) | e-receipt with PDF → ENTER AS BILL **and** Receipts/To Hub | Hub pipeline is the system of record → retire #33 (and info@ #98). **Brett to confirm ENTER AS BILL isn't still used for manual bill entry.** Verify on a real recent HD receipt. |
| **C12 Google Workspace invoice** | #30 (hand), #95 (script R45) | same pattern as C2 | Same decision as C2. |
| **C8 Michelle** | #83 (hand), #93 (script R84) | "Billings" with attachment → Vendor-Invoices/Michelle **and** Receipts/To Hub | **Brett: which one is right for Michelle's bills?** |
| C3 Fiverr invoices | #15, #16 | both fire; #16 also labels | Keep #16, retire #15 |
| C4 First Insurance | #10, #18 | identical; #10 also labels | Keep #10, retire #18 |
| C5 PaySimple | #51, #53 | identical twins | Keep #51, retire #53 |
| C6 e.fiverr | #77, #78 | identical twins | Keep #78, retire #77 |
| C7 realtor.com | #66–68, #70, #75 | #70 ⊂ #75 | Retire #70 |
| C9 Baltimore REIA | #4, #17, #28 | delete filters fire alongside the Newsletters list | Resolved when #4/#17 become archive (Phase 4) |
| C10 AppFolio contributions | #14, #24 | same label; body phrases differ slightly, so not a strict superset | Leave both (no conflict). Optional merge after checking one real message |
| C11 Ultra Investment | #31, #36 | same label; #36 is the superset | Add NS + NI to #36, retire #31 |
| **BARE-WORD** | #47 vs nearly everything | any mail with "unsubscribe" in a footer gets Newsletters + Skip Inbox, **including receipts and forwarded info@ mail** | Phase 2 |

None of the redundant twins (C3–C7, C10, C11) apply *conflicting* labels. They're cleanup, and they lower the risk of a future one-sided edit. **Every C-group fix above touches only hand-made filters, except that C2/C8/C12 leave the script-owned side alone.** No Rules-sheet edit is needed for any of them.

---

## Labels — status per the inventory

- **Load-bearing, do not delete:** `Receipts/To Hub`, `Receipts/Sent to Hub`, `Receipts/Hub Error`, `Tasks-Inbox`, `Tasks-Processed`, `Delivery/Sent to Hub`, `Buildium/Sent to Hub`, `RidgeCo/Processed`.
- **Phase 6 retirement candidates (orphaned markers):** `Processed`, `Processed - Email Triage`, `ProcessedByScript`, `TriageProcessed`, `triaged`. **No filter in either mailbox applies any of them.** The code check (no live script references them) is still to be done in Phase 6.

---

## Appendix — info@ full capture

The full 141-row info@ capture (abridged criteria → actions) is in the Continuous Improvement project doc `claude/gmail-filter-inventory-dec4.md`. Key rows are summarised above. Re-capture it from Settings → Filters on info@ (u/1) with the same visible-row method if a fresh copy is needed.
