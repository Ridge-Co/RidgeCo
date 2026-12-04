# Context Pack v2 — Gmail Mail Hygiene & Triage System

**Date:** 2026-12-03 · **Status: APPROVED by Brett** (all ten recommendations accepted)
**Risk:** GATED (customer mail, personal data, irreversible deletion, unattended execution)
**Size:** L, phased · **Questions asked: 10 — settled by defaults: 11**
**Supersedes:** v1 of this file. Companion: `apps-script-inventory-and-runtime-dec3.md` (measured reality — read it before touching anything).

**v1 → v2 changes:** v1 had no classification logic, which was its central defect. Three v1 decisions were reversed as unsafe after a grounded review of the live code: hosting the engine inside `Hub Scheduler`, retiring labels that turned out to be load-bearing, and building an unsubscribe engine Gmail already ships. Two live production problems were found that gate the whole project.

---

## 1. Goal and why

Inbox to zero and keep it there, by automation. Brett's inbox is **14,685 threads / ~14,420 unread**: it has stopped working as a surface, so real customer, owner, tenant and vendor mail is being missed. The unread count is the symptom; the cause is that nothing routes mail *out* of the inbox to somewhere it gets handled.

Success is that **Brett can read his own mail again within a few days**, and that from then on every arriving message has exactly one destination and reaches it without him.

Serves service delivery and repeat customers. Not a cost trim.

**Stated scope limit:** inbox zero means *inbox-zero-except-L4*. Dated notifications deliberately stay in the inbox until their event passes — that is the point of L4, not a failure of the goal.

## 2. Who and where

Brett only. Chromebook + Chrome, phone for review screens. English. Melody has a `Tasks for Melody` label fed by a filter — out of scope, must not break.

**Mailboxes, in rollout order:**
1. `brett@bmoremanagement.com` — Workspace, primary. Proving ground.
2. `info@bmoremanagement.com` — receipts + delivery mail land here. **Gets its own full dry-run cycle, not a ride on brett@'s proof** (Brett's decision; highest downside in the estate).
3. `ridgecomaintenance@gmail.com` — SMS/heartbeat monitors.
4. `winchesterhauling@gmail.com` — **RESOLVED Dec 4. Not a separate install.** The POP3 import (failing auth silently since Feb 24) was deleted and replaced with native Gmail forwarding into brett@, labelled on arrival by `deliveredto:winchesterhauling@gmail.com` → `winchesterhauling@gmail.com`. Its mail is now brett@ mail and is covered by whatever covers brett@. The send-as alias is untouched. Full detail: `apps-script-runtime-recovery-dec4.md` §10.
5. `brettlambert@thirdhandpro.com` — confirm live or dead.

**Aliases, not mailboxes** (deliver into brett@, no separate install, but all count as "self" in the allowlist): `4019bge`, `brett.lambert`, `brett.usps`, `brett.usps.cube`, `brett.usps.po`, `brettbge`, `brettscottairbnb`, `Capitaloneprinttopdf`, `gomezhomes` (sends as Cesar Diaz — confirm still wanted).

## 3. Two live problems that gate this project

Measured, not estimated. Full evidence in the companion inventory doc.

**3a. Apps Script trigger runtime is at ~190% of the documented cap.** ≈698 min/day ≈ 11.6 h against a **6 h/day** Workspace limit. Largest consumers: `pollAll` 192 min, `masterTick` 151 min, `runScheduler` 123 min, `pollProjectTasks` 76 min. **Nothing new can be scheduled on this account until this comes down.** This is P0.

**3b. The Google Tasks API daily query quota is already exhausted daily.** `Tasks Manager v2` runs a **16% error rate** on `pollAll`, 15.5% on `processEmailToTasks`; Dec 1 shows `Quota exceeded for quota metric 'Queries' … 'tasks.googleapis.com'` in a solid block 01:00–03:00, plus one 1,919-second run. Cause: `listTaskListsByTitle_` calls `tasklists.list` uncached on every routing decision. Effect: the Gmail→task capture goes dark for hours with no alert. **P6 is gated on fixing this.**

## 4. Root cause of the old loop

Five live mechanisms. This diagnosis survived both reviews unchanged.

**A. One filter labels almost everything.** A filter matching the bare word `unsubscribe` anywhere in the message, with a short exclusion list, applies `Skip Inbox` + `Newsletters`. Nearly all commercial, notification and cold-outreach mail carries that word in a footer. **That is why `Newsletters` holds 12,033 threads that aren't newsletters.** Any system keyed to that label is keyed to noise.

**B. ~~"Override filters" fights "Skip Inbox."~~ RETRACTED — this was never true.**

Brett confirmed on Dec 4 that **"Don't override filters" was already selected** and that he had changed nothing except unchecking AI Inbox. The override has never been on.

**How the error happened, so it is not repeated:** the Dec 3 claim came from reading the Filters and Blocked Addresses page with `read_page`, which by default **returns all elements including non-visible ones**. Gmail renders both variants of that conditional notice into the DOM and displays only the applicable one. The hidden "Override filters" variant was read and reported as live state. **Never infer a Gmail setting from the Filters-page notice, or from any `read_page` output, without confirming on the settings screen that owns it.**

No setting change is needed, and none was ever needed. This was listed as the P1 blocker; **there is no such blocker.**

**Consequence for the diagnosis:** mechanism **D (forwarding round-trips) is now the primary re-inboxing mechanism**, not a supporting one. Re-delivery is a fresh delivery: it returns mail to the inbox and re-runs every filter against it. P1 should treat the two forwarding filters as a first-order target, not cleanup. Mechanisms A, C and E are direct observations and are unaffected.

**C. Gmail runs every matching filter, not the first.** Confirmed collisions:
- `capitalone@notification.capitalone.com` / "A new transaction was charged to your account" → **three** filters apply `Invoices/Tom's`, `Invoices/RC's` and `Invoices/Brett's Capital One Purchases`. One transaction, three labels.
- `HomeDepot@order.homedepot.com` → "Your Electronic Receipt" → `ENTER AS BILL`; "Electronic Receipt" → `Receipts/To Hub`. The second is a substring of the first, **so both fire** and one receipt enters two pipelines. Live candidate cause of the Reconciler duplicates (the $56.04 recurrence).
- Near-duplicate pairs on `invoices@fiverr.com`, `firstinsite@firstinsurancefunding.com`, `system@paysimple.com` (identical filter twice), `noreply@e.fiverr.com`, `email@consumer.realtor.com`, `chell21225@gmail.com`.

**D. Mail forwarded out and back re-triggers filters.** One filter forwards to `content-noheaders@pdfconvert.me`, which returns mail to `Capitaloneprinttopdf@bmoremanagement.com` where another filter labels it `ENTER AS BILL`; another forwards Calendly events to `info@`, which runs its own scripts. Re-delivery is fresh delivery.

**E. Generational marker drift.** Five "processed" labels from five attempts, none shared.

## 5. Lanes

| Lane | Action | Deletes? |
|---|---|---|
| **L1 Spam** | → `⏳ Spam Queue` + archive. **New mail:** 7-day hold, then **report as spam** (not trash — reporting is what trains Gmail). **Backlog: never auto-deletes; quarantined and archived, stays there.** Sender + matched signals written to Blocklist sheet. Never unsubscribe, never reply. | New mail only |
| **L2 Vendor prospect** | Capture to Vendor Prospects sheet → archive. Escalates to L1 only on **3+ unsolicited messages in 30 days** after capture. | No |
| **L3 Opted-in bulk** | Archive. Unsubscribing is Brett's, in Gmail's own Manage subscriptions. | No |
| **L4 Dated notification** | Stays in inbox until **event date + 7 days**, then mark read + archive. Never to Spam. | No |
| **L5 Real mail** | → task in Tasks Manager v2, venture-tagged → archive. | No |

## 6. Classification — the rule table (v1's missing piece)

**First match wins, Rule 0 → Rule 5. No message takes two lanes.**

### Rule 0 — PROTECTED. No destructive action, ever. Falls through to L5 or is left alone.
Any one of:
- Sender address is in the **derived allowlist** (§6a)
- Sender domain is in the **explicit protect list** (§6b)
- Thread carries any **operational label**: `Receipts/*`, `Delivery/*`, `Buildium/*`, `Invoices/*`, `RidgeCo/*`, `Tasks-Inbox`, `Tasks-Processed`, `Inspections/*`, `Inspection Request`, `Owner`, `Owner Inquiry`, `Owner Contributions`, `Eviction*`, `Vendor-Invoices/*`, `Enter As Work Order`, `Applications Processing`, `Wholesaler Deals`, `Google Voice SMS`, `truvi-synced`, `FLUID TRUCK`, `Fluid/King-Bee`, `Cargo Vans`, `Jack Putman`, `Tasks for Melody`, `SMS Alert`, `Security/Alerts`, `Sandcastle Field Services Local Inspection`, `Calend.ly*`
- `is:starred`
- Thread has an attachment **and** the candidate lane is destructive

### Rule 1 — L4, dated notification
`from:calendar-notification@google.com`, **or** the message carries an ICS attachment or a `text/calendar` part, **or** sender is a known event platform (Calendly, Eventbrite, Meetup) **and** an event date parses with confidence.
**If no date parses with confidence → not L4.** Falls through. Never archived on a guessed date.

### Rule 2 — L2, vendor prospect
Evaluated **before** L1, so that Brett's tie-break ("ambiguous resolves to L2") is produced by the ordering rather than left to a separate judgement call.

Unsolicited **and** a trade keyword: paint · clean / janitorial · plumb · HVAC / heating / cooling · electric · roof · drywall · haul / junk removal · landscape / lawn · locksmith · pest / exterminator · handyman · carpentry · flooring · concrete · masonry · gutter · window · pressure washing · snow.

A local signal (MD/VA area code — 410, 443, 667, 301, 240, 540, 571, 703 — or a Maryland/Virginia place name, local street address, or small-business sender domain) **strengthens** it but is **not required**: a trade pitch with no local signal still goes to L2, because the cost of a wrong L2 is a sheet row.

**One exception routes past L2 to L1:** the sender or its domain family is already in the Blocklist sheet with 3+ unsolicited messages in 30 days. A tradesman who keeps blasting has escalated himself; everyone else stays "pesky, not pest."

### Rule 3 — L1, spam
Unsolicited (sender not in allowlist, no prior Brett-initiated thread) **and** either (d) alone, or **two or more** of (a)–(c):
- **(a) Pitch category.** Financial products (working capital, line of credit, MCA, business funding, business loan, paid back on a set schedule) · lead-gen / list selling (off-market, buy box, owner phone and email, property leads, add N new clients) · SaaS/AI pitch (AI employee, AI agent, retention agent, back office, stack solution partner, cut accounting costs) · recruiting/staffing (replacement window, pending positions, should hire, hiring exposure) · SEO/reviews/ads (Google Maps listing, 5 star reviews, negative reviews, hiring exposure) · offshore back-office
- **(b) Bulk/sequence fingerprint.** `to:self` with Brett in Bcc · "bumping this" · "last note from me" · "following up on my last email" · "point me in the right direction" · "right person to talk to" · "reply opt out" / "not interested" / "no thanks" opt-out instructions
- **(c) Cold-domain signal.** No `List-ID` header **and** first-ever message from this domain **and** the domain belongs to a rotating-domain family already recorded in the Blocklist sheet
- **(d) Known sender or domain family already in the Blocklist sheet** — sufficient alone

Exactly two signals and none is (d) → quarantined with a **low-confidence flag**, sorted to the top of the digest.

### Rule 4 — L3, opted-in bulk
`List-ID` or `List-Unsubscribe` header present, **or** `category:promotions` / `category:updates`, and nothing above matched.

### Rule 5 — L5, real mail
Everything else.

**Why the order is L2 before L1:** Brett's stated tie-break is that when both fit, it is L2 — a wrong L2 costs a sheet row, a wrong L1 costs a customer. Putting L2 first makes the ordering produce that outcome instead of relying on a judgement call at classification time. The asymmetry is the design.

### 6a. Derived allowlist
**Address-level, never domain-level** (domain-level would exempt all of gmail.com). A sender is protected if **Brett started the thread** or **two or more messages were exchanged**. A single one-line brush-off reply to a cold pitch does **not** protect that sender. Rebuilt weekly from Sent mail (27,967 threads), cached.

### 6b. Explicit protect list
Senders Brett has never emailed but cannot afford to lose. Seeded with: all `@bmoremanagement.com` + every alias · `ridgecomaintenance@gmail.com` · `winchesterhauling@gmail.com` · **`donotreply@appfolio.com`, `@appfolio.com`, `@appfolioinc.com`, `@ppmillc.com`, `@ppmill.com`** (see §8, payment watcher) · `@managebuilding.com` · `@homedepot.com`, `@lowes.com`, `@acehardware.com`, `@walmart.com`, `@amazon.com`, `@harborfreight.com`, `@supplyhouse.com`, `@microcenter.com` · `@intuit.com` · `@mandtbank.com`, `@capitalone.com`, `@usaa.com`, `@secumd.org`, `@venmo.com`, `@squareup.com`, `@masspay.io` · `@airbnb.com`, `@vrbo.com`, `@homeway.com`, `@uplisting.io`, `@truvi.com`, `@giddyuprentals.com`, `@pricelabs.co`, `@remotelock.com` · `@sandcastlefs.com`, `@communityforklift.org`, `@clicknotices.com`, `@calendly.com`, `@kingbee-vans.com`, `@fluidtruck.com` · `@github.com`, `@mail.anthropic.com`, `@google.com`, `@bitwarden.com`, `@microsoft.com`. Maintained in a sheet, read every run.

### 6c. Blocklist sheet is read, not just written
Brett's stated rule — *save the sender/pattern data so it filters future mail of the same type* — means the engine **consults the Blocklist sheet on every run** as signal (d). v1 wrote to it and never read it back. No Gmail filters are created from it (§7).

## 7. Per-thread state machine

v1's single write-once `Hygiene/Done` marker contradicted L1 and L4, both of which need to be revisited on later runs. States, one label each:

`Hygiene/Pending-Quarantine` (L1, holding) → `Hygiene/Done` · `Hygiene/Pending-Date` (L4, holding to event+7) → `Hygiene/Done` · `Hygiene/Done` (terminal, excluded from all future classification).

**`Hygiene/*` is this engine's namespace only.** `Receipts/Sent to Hub`, `Delivery/Sent to Hub`, `Buildium/Sent to Hub` and `RidgeCo/Processed` are **four independent dedupe keys in four independent scripts and must not be folded into it.**

## 8. Hard lines

- Nothing deletes outside L1, and **nothing in the backlog deletes at all**
- Nothing non-spam reaches Spam. Calendar notifications never reach Spam
- No action against a Rule 0 sender
- No unsubscribe request and no reply to anything classified L1
- No new Gmail filter matching a bare common word
- **The engine gets its own trigger, time-boxed with a resumable cursor. It does NOT run inside `runScheduler`** — that function already averages 77 s against a hard 6-minute cap, holds `LockService`, and runs the Hub's sweeps, texts, receipts, deposits and Worker probes serially. A long job there takes the whole Hub scheduler down. (v1 said the opposite and was wrong: the 6 h budget is per-account, not per-trigger, so sharing the clock buys no runtime and adds a blast radius.)
- **Filter edits go through `Receipt Mail to Hub`'s Rules sheet, never the Gmail UI**, for any script-owned filter. That script calls `Gmail.Users.Settings.Filters.create/remove` every 10 minutes and **never verifies a filter still exists**: delete one in the UI and receipts from that sender stop being labelled forever with no error; delete one whose property record was cleared and it is recreated within 10 minutes, silently undoing the edit
- Do **not** delete `Receipts/To Hub`, `Tasks-Inbox` or `Tasks-Processed`. Zero threads means *working*, not dead — they are live queue labels drained every 5–10 minutes, and `Tasks-Inbox` is fed by a filter the script would not recreate
- Any hygiene action on `category:promotions` must exclude `homedepot.com`, `lowes.com`, `acehardware.com`, `walmart.com` — `Delivery Intake`'s `RESCUE_Q` deliberately hunts real order mail *inside* Promotions
- Nothing runs unattended without a log row, a digest and a kill switch
- No pasted credentials

**Non-goals:** not rebuilding the receipt, delivery or work-order pipelines; not a new task store; not AI reading every email (rules and headers first, AI only where rules genuinely cannot decide); not building an unsubscribe engine.

**Anti-goals:** no body-phrase denylist; no "human-paced" throttling against a bot detector that does not exist; no per-sender Gmail filters at scale (reps rotate domains — `cedarglen.co` / `thornbendgroup.co` / `cloverbluff.co` — and the cap is 1,000 filters against ~105 in use).

## 9. Safety controls, with values

- **Dry run.** Flag in the control sheet. First runs log and report, action nothing. Brett flips it to live.
- **Kill switch.** Named cell in the same sheet, read as the first statement of every run. A "cycle" is one trigger execution, so killing it stops all action within one execution.
- **Daily destructive cap:** 200 threads/day of L1 action, remainder carried forward. Backlog passes are capped separately at 1,000 threads/run with a resumable cursor.
- **Quarantine review surface.** The daily digest lists everything entering `Hygiene/Pending-Quarantine`, low-confidence items first, with a one-click rescue. Rescue removes the label, adds the sender to the allowlist sheet, and writes a row so the miss is visible.
- **Loop detector.** Any thread archived and re-inboxed inside 7 days is reported.

## 10. Phases

| | Phase | Notes |
|---|---|---|
| **P0** | **Runtime recovery** | Get under 6 h/day. Headroom is in `pollAll` (192) and `masterTick` (151). Nothing else is scheduled until this lands. **S** |
| **P1** | **Filter remediation** | Inventory which of ~105 filters are script-owned; fix the bare-word `unsubscribe` filter (candidate replacement: a `list:` condition — `List-ID` is set by almost all legitimate bulk senders and almost no cold outreach, which is exactly the discrimination the current filter fails; **test in the filter UI first**); de-duplicate the colliding filters; convert the ~15 delete filters to archive, including the two deleting calendar notifications; resolve the forwarding round-trips (**reaches into info@ — P1 is wider than brett@**); retire only the five genuinely orphaned markers; **strip `Newsletters` from the 12,033 mislabelled threads** so P5 has a valid input set. **Expect the next `weeklyDiscovery` to produce a very large Pending list** once `-label:newsletters` stops hiding real senders — cap it and warn Brett so it doesn't look like a malfunction. **M** |
| **P1-gate** | **P0/P1 completion assertion** | The engine refuses to run until: script-owned filters identified, no duplicate-label collisions detected, runtime under budget (**P0 done — ~254 min/day**). Plus a first-run re-inboxing detector. **The "override setting changed" assertion is deleted** — that setting was never wrong (§4B); asserting it would have been asserting a fiction. The re-inboxing detector stays and matters more now, since mechanism D (forwarding round-trips) is the primary cause. |
| **P2** | **Lane engine + log + dry run, brett@** | Own trigger, time-boxed, resumable cursor. Allowlist build, Rule 0–5 classification, state machine, Blocklist read/write, digest, kill switch. Backlog pass separated from inflow. **M** |
| **P3** | **L4 notification aging** | **S** |
| **P4** | **L2 vendor prospect capture** | **S** |
| **P5** | **Unsubscribe — no build** | Brett spends two sittings in Gmail's Manage subscriptions. Engine keeps L3 archiving and Blocklist capture only. **XS** |
| **P6** | **L5 real mail → tasks, venture-tagged** | **GATED on fixing the Tasks API quota** (§3b) — batch or cache `tasklists.list`. Mapping derived from existing labels and filters (Ridge Co/BMore, Timbercloth & Iron, cabin, Winchester Hauling, fleet/KingBee, Personal); unmatched → `Unsorted`, mapping learns from Brett's weekly sweep. Note `Tasks Manager v2`'s `setup()` deletes every trigger in its own project. **M** |
| **P7** | **Roll out** | info@ (own full dry run), ridgecomaintenance@. **winchesterhauling@ is no longer on this list** — it forwards into brett@ as of Dec 4, so it is covered by brett@ and needs no install of its own. Budget one manual click per remaining mailbox for the forwarding gate (§14.7). **M** |
| **P8** | **Vendor due diligence** | Separate project, later. Licensed? Insured/bonded? Genuinely local? Cleaners need insurance, not a license. |

**Housekeeping in P1:** rename `Email to Work Order` → `DEPRECATED` (working code, zero triggers, own header documents how to arm it — would create a second work-order path posting the same Buildium mail). Name the unidentified "Untitled project" running `syncNow` every 5 min. ~~Turn Gemini AI Inbox **off**.~~ **Done Dec 4.**

## 11. Done looks like

1. Over a 500-thread sample, zero messages take two lanes.
2. No filter applies two labels to the same sender+subject pair.
3. No thread archived and re-inboxed within 7 days.
4. Every Rule 0 sender survives a full dry run with zero actions taken.
5. A test invite is still in the inbox at event+6 and archived at event+8. A second test invite **with an unparseable date is never archived**.
6. No L2–L5 message ever reaches Spam or Trash. Asserted every run.
7. Receipt, delivery and Buildium throughput unchanged for 7 days after P2.
8. **Trigger runtime below 6 h/day after P0, and lower after P2 than before it.** (v1's "≤60% of budget" was unachievable — the account was already at 190%.)
9. **Inbox unread below 500 within 5 days of P2+P3**, which is where the backlog volume is handled. (v1 pinned this to the wrong phases.)
10. Every run writes a log row; the kill switch stops all action within one execution.
11. A rescued quarantine item adds its sender to the allowlist and never re-enters quarantine.

## 12. Words

Brett's terms: **spam** (cold outreach + phishing, deletable) · **pesky** (local vendor pitching, keep the data) · **notifications** (dated, archive after) · **newsletters** (opted-in bulk) · **real mail** (needs to become a task). "The Hub" = RidgeCo Hub. "Master clock" = Hub Scheduler. "Lane" is this document's term.

## 13. Open items

1. Is `brettlambert@thirdhandpro.com` live?
2. ~~winchesterhauling@ POP3 — fix the auth or retire the import?~~ **CLOSED Dec 4: retired, forwarding live.** Note for P1: the new `deliveredto:winchesterhauling@gmail.com` filter is **hand-made and not script-owned**, so it is safe to edit in the Gmail UI — unlike the `Receipt Mail to Hub` filters.
3. `gomezhomes@bmoremanagement.com` (sends as Cesar Diaz) — still wanted?
4. Identify the "Untitled project" running `syncNow`.
5. Triggers in the ~17 unopened Apps Script projects (none appeared in 7 days of executions, so probably none — confirm during P0).
6. Does the `list:` replacement for the bare-word filter behave as expected? Test in the filter UI before committing.

## 14. Manual steps for Brett

1. ~~**Gmail → Settings → Inbox → "Inbox setting for important messages"** → off *Override filters*.~~ **DELETE THIS STEP — it was never needed.** "Don't override filters" was already selected and always had been; the claim was a reading error (§4B). Nothing here requires a click.
2. ~~Decide winchesterhauling@ POP3: fix or retire.~~ **Done Dec 4** — retired, replaced by forwarding (§2).
3. ~~Turn Gemini AI Inbox off.~~ **Done — Brett unchecked it Dec 4.**
4. Flip dry-run to live when the first report looks right (twice: brett@, then info@). **Open.**
5. Two sittings in Gmail's Manage subscriptions (P5). **Open.**
6. Weekly sweep of `Unsorted` once P6 is live — this is what teaches the venture mapping. **Open.**
7. **One click per mailbox during P7.** Google's anti-automation gate blocks adding a forwarding address from automation, and that gate is not something to work around. Expect to do that one step by hand on each remaining account.

## 15. Decisions log

**STATED by Brett:** inbox zero, with real mail routed to venture-tagged tasks · never delete anything but actual spam, archive instead · calendar notifications never to Spam, kept archived · L4 at event + ~1 week so a missed birthday or event can still be followed up · spam email may be deleted but its sender/pattern data must be saved and used · unsubscribe only from legitimate retailers; never from phishing or cold outreach · local service vendors to a separate list, saved for follow-up, not treated as spam · prove in brett@ then every address · manageable inbox within a few days · **L1/L2 ambiguity resolves to L2** · **allowlist address-level, Brett-initiated or 2+ messages** · **backlog never auto-deletes** · **venture mapping derived, not hand-written; unmatched to Unsorted** · **Gemini AI Inbox off** · **info@ gets its own dry run** · **runtime overage fixed first** · **P6 gated on the Tasks quota fix** · **no unsubscribe build; use Gmail's Manage subscriptions** · **rename `Email to Work Order` DEPRECATED**

**DEFAULT (named rule):** nothing fails silently — log, digest, alerts (`no-silent-failures`) · kill switch Brett can flip without code (same) · no pasted credentials (standing preference) · free tiers only, adopt before building (standing rule) · no Cloudflare cron; Apps Script (receipts precedent) · front-end QC — this pack and its two reviews are the QC (standing preference)

**MY CALL:** archive rather than trash old newsletters (reconciles Brett's opening "delete the old newsletters" with his stronger later rule; inbox zero lands identically) · report-as-spam rather than trash for new L1 · own time-boxed trigger, not the master clock · state machine rather than one marker · `⏳ Spam Queue` as the quarantine label, retire `Spam/Junk` · 200/day destructive cap, 1,000/run backlog cap · low-confidence flagging at exactly two L1 signals · trade pitch without a local signal still goes L2

**Honest note for the record:** deleting mail is not itself a strong spam trainer — *reporting* spam is. Brett's rule is followed anyway because archiving costs nothing and removes the question, but the underlying model is worth correcting so later decisions aren't built on it.
