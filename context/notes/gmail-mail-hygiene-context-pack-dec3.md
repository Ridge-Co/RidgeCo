# Context Pack — Gmail Mail Hygiene & Triage System

**Date:** 2026-12-03
**Risk:** GATED (customer mail, personal data, irreversible deletion, outbound requests to third parties)
**Gate shapes:** customer/owner/vendor mail, personal data, destructive actions, unattended execution
**Size:** L (phased; P0 is S)
**Questions asked: 8 — settled by defaults: 11**
**Origin:** Brett brought a Gemini-authored "automated spam filtering" plan (share link, Dec 3) for review. Review found it unsafe to run as written; this pack replaces it.

---

## 1. Goal and why

Inbox to zero, and keep it there — permanently, by automation. Not "spam cleanup." Brett's inbox is **14,685 threads / ~14,420 unread**, which means it has stopped functioning as a work surface: he cannot see what needs him, so real customer, owner and vendor mail is being missed. The unread count is the symptom; the cause is that nothing routes mail *out* of the inbox to a place it gets handled.

The win is not a cleaner inbox. It is that **Brett can see his own mail again within a few days**, and that from then on every arriving message has exactly one destination and gets there without him.

Priority served: service delivery (missed tenant/owner/vendor mail is missed work) and repeat customers. Not a cost trim.

## 2. Who and where

Single user: Brett. Chromebook + Chrome primarily, phone for review screens. English.
No other human touches this. Melody (VA) has a `Tasks for Melody` label fed by a filter — out of scope for now but must not break.

**Mailboxes** (he wants all of them, after brett@ proves out):
- `brett@bmoremanagement.com` — primary, Workspace. **Phase 1 proving ground.**
- `info@bmoremanagement.com` — he owns/manages via brett@; receipts + delivery emails land here. Highest downside.
- `ridgecomaintenance@gmail.com` — SMS/heartbeat monitors
- `winchesterhauling@gmail.com` — **POP3 import into brett@ has been failing since Feb 24 with an authentication error. ~9 months of silent failure.** Must be fixed or retired before this mailbox counts as covered.
- `brettlambert@thirdhandpro.com` — label exists, 1 thread; confirm whether live.
- 10 send-as aliases on bmoremanagement.com (`4019bge`, `brett.lambert`, `brett.usps*`, `brettbge`, `brettscottairbnb`, `Capitaloneprinttopdf`, `gomezhomes` → sends as Cesar Diaz). **Aliases, not mailboxes** — they deliver into brett@ and need no separate install, but the allowlist must treat all of them as "self."

## 3. What exists today (measured, not assumed)

**Gmail — brett@:**
- ~105 active filters, 29 manually blocked addresses
- Labels: `Newsletters` 12,033 threads / 5,830 unread · `CATEGORY_PROMOTIONS` 15,992 · `CATEGORY_UPDATES` 42,273 · `Sent` 27,967 · `Spam` only 284 · `Trash` 0 (being emptied)
- Five orphaned processed-markers, all at 0 threads: `Processed`, `Processed - Email Triage`, `ProcessedByScript`, `TriageProcessed`, `triaged`. Plus `Tasks-Inbox` / `Tasks-Processed` (0), `Receipts/To Hub` (0), `HD Processed` (11)
- Two competing quarantine labels: `Spam/Junk` (4) and `⏳ Spam Queue` (0, never used)
- Gemini **AI Inbox** is enabled — a third actor that reorganizes mail
- Inbox setting for important messages = **"Override filters"**

**Apps Script — 26 projects** (14 untitled, dating to 2020). Mail-touching:
`Hub Scheduler (master clock)` (Dec 2) · `Tasks Manager v2 (BrettOS Master)` (Nov 30) · `Delivery Intake` (Oct 23) · `Brett Master Automation` (Oct 12) · `Receipt Mail to Hub` (Sep 22) · `Email Invoice Processor` (Aug 6) · `Email to Work Order` (Jul 21) · `RidgeCo Contacts Sync` (Aug 6) · `Maintenance System Scripts` (Jun 2025) · `DEPRECATED - DO NOT USE`

**To reuse (adopt-first):**
- `Hub Scheduler (master clock)` — the new work attaches here as functions. **No new trigger set.**
- `Tasks Manager v2` + Google Tasks sync — the destination for real mail (Lane 5). Do not build a new task store.
- The receipts pattern of "weekly list of candidate senders to approve, approved ones go automatic" — reuse verbatim for unsubscribe approval.
- Gmail's own `List-Unsubscribe` / RFC 8058 one-click headers — no scraping, no browser.

**Could not verify:** the Apps Script **trigger inventory** (`script.google.com/home/triggers` would not render through the browser extension). Needed before P1 to confirm current trigger count and daily runtime headroom. Open item.

## 4. Root cause of the old loop (Brett's "it kept moving things in and out of labels")

Four separate mechanisms, all live right now:

**A. One filter is labelling almost everything.** A filter matches the bare word **`unsubscribe`** anywhere in the message, with a small exclusion list, and applies `Skip Inbox` + label `Newsletters`. Virtually every commercial, notification and cold-outreach email contains that word in its footer. **This is why `Newsletters` holds 12,033 threads that aren't newsletters** — exactly the pollution Brett described. Any system keyed on the `Newsletters` label is keyed on noise.

**B. "Override filters" fights "Skip Inbox."** The important-messages inbox setting is on `Override filters`. Dozens of filters say `Skip Inbox`; several others say `Mark it as important`. A message matching both gets archived by the filter and then **pulled back into the inbox** by the override. A script that archives it sees it again on the next run. Archive → re-inbox → archive is the ping-pong.

**C. Gmail applies every matching filter, not the first.** Confirmed duplicate-action collisions:
- `capitalone@notification.capitalone.com`, subject "A new transaction was charged to your account" → **three** filters apply three different labels (`Invoices/Tom's`, `Invoices/RC's`, `Invoices/Brett's Capital One Purchases`). One transaction lands in all three. A fourth filter deletes a different Capital One subject.
- `HomeDepot@order.homedepot.com` → one filter on subject "Your Electronic Receipt" sends it to `Invoices/.../ENTER AS BILL`; another on subject "Electronic Receipt" sends it to `Receipts/To Hub`. **"Electronic Receipt" is a substring of "Your Electronic Receipt", so both fire** and the same receipt enters two pipelines. This is a live candidate cause of the duplicate receipts in the Reconciler (the $56.04 recurrence).
- Near-duplicate filter pairs on `invoices@fiverr.com` ("New Invoice From Fiverr" / "...Fiverr-"), `firstinsite@firstinsurancefunding.com`, `system@paysimple.com` (identical filter twice), `noreply@e.fiverr.com`, `email@consumer.realtor.com` ("listings sold in" twice), `chell21225@gmail.com` (two labels).

**D. Mail forwarded out and back in re-triggers filters.** Two forwarding filters are active: one forwards to `content-noheaders@pdfconvert.me`, one forwards Calendly events to `info@bmoremanagement.com`. The pdfconvert chain returns mail to `Capitaloneprinttopdf@bmoremanagement.com`, where another filter labels it `ENTER AS BILL`. Mail leaving and re-entering is a fresh delivery, so filters run again — and `info@` runs its own mirrored scripts. Every round trip is a duplication opportunity.

**E. Generational marker drift.** Five "processed" labels from five attempts, none shared. Two systems running at once, each not recognising the other's marker, re-process each other's output indefinitely.

**Conclusion: P0 must fix the filters before any new automation runs.** Adding a triage engine on top of this substrate reproduces the loop with more moving parts.

## 5. Lanes — one destination per message, no overlap

| Lane | Contents | Action | Deletes? |
|---|---|---|---|
| **L1 Spam** | Cold outreach, MCA/loan pitches, lead-gen, phishing | Quarantine label → 7 days → Spam/delete. Sender + matched pattern recorded to Blocklist sheet. **Never unsubscribe, never reply.** | Yes (only lane that does) |
| **L2 Vendor prospects** | Local painters, cleaners, plumbers pitching service | Capture to Vendor Prospects sheet → archive. Treated as "pesky, not pest" unless they repeat-spam, then → L1 | No |
| **L3 Opted-in bulk** | Real retailers, SaaS, trade pubs | One-click unsubscribe (review-first) → archive | No |
| **L4 Dated notifications** | Calendar invites, event reminders, birthdays | **Stay in inbox until event date + 7 days**, then mark read + archive | No, and never to Spam |
| **L5 Real mail** | Everything else — customers, owners, vendors, tenants, personal | Becomes a task/project in Tasks Manager v2, tagged to a business or Personal → then archived | No |

L5 is where inbox zero actually comes from. L1–L4 are the easy volume.

**L2 capture fields:** name, company, trade, email, phone, website, date received, source. **Phase 7 due-diligence questions** (Brett's backend, later): licensed? insured/bonded? genuinely local (real local Google presence / local business address)? — cleaners need insurance, not a license.

## 6. Decisions

**STATED (Brett said it):**
- Inbox zero is the goal; non-junk mail must be routed into projects/tasks tied to a business or personal
- **Never delete anything but actual spam.** Archive instead — he has seen deletion lead to mail landing in Spam or on wrong labels
- Calendar/event notifications **never** go to Spam, and are kept archived even though the data is probably useless
- L4 timing: event date + ~1 week, so a missed birthday can still be acknowledged and a missed event followed up on
- For actual spam: deleting the email is fine, **but save the sender/pattern data** to filter future mail of the same type
- Unsubscribe only from legitimate retailers; phishing and cold outreach get treated as spam, never unsubscribed
- Local service vendors go on a separate list, saved for future follow-up, not treated as spam
- Prove it in brett@ first, then every address he has
- Wants a manageable inbox within a few days

**DEFAULT (from written rules — named):**
- Nothing fails silently: Sheet log of every action, daily digest, failures reach Brett (`no-silent-failures`)
- Kill switch Brett can flip without code (`no-silent-failures`)
- No pasted credentials, ever (standing preference)
- Free tiers only; adopt before building (standing rule)
- No Cloudflare cron for this; Apps Script + the existing master clock (receipts precedent)
- Front-end QC: this pack and its reader checks are the QC, not post-ship bug reports (standing preference)

**MY CALL (recommended, not yet confirmed — overrule freely):**
1. **Newsletters get unsubscribed and archived, not deleted.** This reverses Brett's opening ask ("delete all the old newsletters") in favour of his later and stronger rule ("I don't want to delete them because then they become a potential source of items ending up in spam"). Archiving achieves inbox zero identically, storage is free, and it removes the risk he described. Only L1 spam deletes. *Say the word and old newsletters get trashed instead.*
2. **Allowlist derived from Sent mail.** Anyone among the 27,967 sent threads is permanently exempt from every destructive action, plus a Sheet for the rest. Highest-value protection available and it costs nothing.
3. **Attach to `Hub Scheduler (master clock)`** rather than creating a new trigger set — avoids starving the receipt and delivery watchers.
4. **One marker convention.** Retire the five orphaned processed-labels; one `Hygiene/Done` marker, written once, respected by every lane.
5. **Set the important-messages inbox setting off "Override filters"** as part of P0, or the ping-pong cannot be fixed.
6. **Quarantine label = the existing `⏳ Spam Queue`.** Retire `Spam/Junk`.
7. **Dry run first**: first runs log and report, action nothing, until Brett flips a flag.
8. **Daily destructive-action cap** with the remainder carried to the next run.
9. **Turn Gemini AI Inbox off** for the duration, or accept it as an uncontrolled third actor.
10. **Per-sender blocking is not worth building.** The audit shows reps rotating domains (`cedarglen.co` / `thornbendgroup.co` / `cloverbluff.co`; two recruiter domains). The recurring sweep is the defence; the Blocklist sheet exists for pattern learning, not for creating 400 Gmail filters against a 1,000-filter cap.
11. **Honest note on the premise:** deleting mail is not itself a strong spam trainer — *reporting* spam is. But archiving costs nothing and removes the question, so the design follows Brett's rule regardless. Worth saying so he isn't working from a wrong model later.

## 7. Hard lines, non-goals, anti-goals

**Hard lines:** Nothing deletes outside L1. Nothing non-spam reaches Spam. No action on a sender in the allowlist. No unsubscribe or reply to cold outreach. No new Gmail filter that matches on a bare common word. Nothing runs unattended without a log and a kill switch. No credentials pasted into chat.

**Non-goals:** Not rebuilding the receipt, delivery, invoice or work-order pipelines. Not a new task manager. Not AI reading every email (classification is rules + headers first; AI only where rules genuinely cannot decide).

**Anti-goals:** Not a body-phrase denylist. Not "human-paced" throttling to defeat a bot detector that does not exist. Not per-sender Gmail filters at scale.

## 8. What failure looks like

**Loud:** script errors, quota exhaustion, unsubscribe POST failures — all logged and digested.

**Quiet, and these are the ones that matter:**
- A tenant repair request or owner email classified L1 and deleted 7 days later. **Worst case in the system.**
- L5 becomes a junk drawer: mail leaves the inbox into tasks nobody reads. Inbox zero achieved, work still missed. *Mitigation: L5 volume and task-completion rate are reported; if tasks aren't being closed, the lane is failing.*
- Unsubscribing from a sender that also sends receipts (Home Depot, Lowe's, Amazon) and silently killing the Reconciler's input.
- The aging sweep archiving an event **before** it happens through a date-parse or timezone error.
- New triggers starving the receipt/delivery watchers of daily runtime — the failure is the *other* scripts stopping.
- The loop returning because P0 was partially applied.
- winchesterhauling@ still not importing, so "every address is covered" is false.

## 9. Approaches considered

**A. Fix filters only, no new code.** Smallest thing. Repairs the loop and the pollution, converts delete→archive. Cannot do date-based aging, cannot unsubscribe, cannot route to tasks. Effort S, risk low. *Rejected as the whole answer, adopted as P0.*

**B. Gemini's plan — body-phrase denylist straight to Spam.** Effort S, risk high. Rejected: no log, no undo, denylist protecting a production queue, destroys triggers via `clearAllTriggers_`, burns ~4 hrs/day of runtime on pointless sleeps.

**C. Lane engine on the existing master clock, header-driven, allowlist-first, quarantine-then-act.** Effort L phased, risk medium and controlled. **Chosen.** Reuses the scheduler, the task manager and the receipts approval pattern; every destructive step has a holding period and a log.

**D. Third-party tool (Clean Email, Unroll.me, SaneBox).** Effort S. Rejected: paid, hands mailbox contents to a third party, and cannot touch his Hub pipelines or task routing — the parts that matter.

## 10. Phases

- **P0 — Filter remediation.** Fix the `unsubscribe` filter, de-duplicate the colliding filters, convert the ~15 delete filters to archive, resolve the forwarding round-trips, retire orphan labels, change the override setting. *Nothing else runs until this lands.* S
- **P1 — Lane engine + log + dry run, brett@ only.** Allowlist from Sent, L1 quarantine, Sheet log, digest, kill switch. M
- **P2 — L4 notification aging.** S
- **P3 — L3 unsubscribe, review-first.** M
- **P4 — L2 vendor prospect capture.** S
- **P5 — L5 real mail → Tasks Manager v2, business-tagged.** M, the hard one
- **P6 — Roll to info@, ridgecomaintenance@, winchesterhauling@ (after its import is fixed).** M
- **P7 — Vendor due-diligence lookups (license, insurance, local presence).** Separate project, later. Brett raised it mid-sketch; parked deliberately.

## 11. Done looks like (testable)

1. No message matches more than one lane. A conflict test over a 500-thread sample reports zero double-assignments.
2. No filter applies more than one label to the same sender+subject pair.
3. No message is archived and re-inboxed within one week (loop detector over the log).
4. Every allowlist sender survives a full dry run with zero actions taken against it.
5. An L4 test invite is still in the inbox at event date + 6 days and archived at +8.
6. No L2–L5 message ever reaches Spam or Trash. Asserted on every run.
7. Receipt and delivery pipelines show unchanged throughput for 7 days after P1 (the real regression test).
8. Apps Script daily runtime after P1 ≤ 60% of the account budget.
9. Inbox unread drops below 500 within 5 days of P1+P2 going live.
10. Every run writes a log row; killing the switch stops all action within one cycle.

## 12. Words (Brett's terms)

"Lane" is new here — his terms: **spam** (cold outreach + phishing, deletable), **pesky** (local vendor pitching, keep the data), **notifications** (dated, archive after), **newsletters** (opted-in bulk), **real mail** (needs to become a task). "The Hub" = RidgeCo Hub. "Master clock" = Hub Scheduler.

## 13. Open items

1. Apps Script trigger inventory + current daily runtime — blocked, see §3. Needed before P1.
2. Is `brettlambert@thirdhandpro.com` a live mailbox or a dead label?
3. winchesterhauling@ POP3: fix the auth or retire the import?
4. Do `Receipt Mail to Hub`, `Delivery Intake`, `Email to Work Order`, `Email Invoice Processor` key off **label**, **inbox presence**, or **unread state**? Label-based is safe for inbox zero; unread-based breaks the moment anything bulk-marks read. Must read all four before P1. *(Answer to Brett's Q7 — partial: the `Receipts/To Hub` → `Receipts/Sent to Hub` pattern indicates label-based, which is the safe case, but it needs confirming in source, not inferred.)*
5. Keep or retire Gemini AI Inbox.
6. `gomezhomes@bmoremanagement.com` sends as Cesar Diaz — confirm this alias is still wanted before the allowlist treats it as self.

## 14. Manual steps for Brett (kept as few as possible)

1. **Gmail → Settings → Inbox → "Inbox setting for important messages"**: change off *Override filters*. One click, cannot be done by script.
2. Decide on winchesterhauling@ POP3 (fix or retire).
3. Flip the dry-run flag to live when the first report looks right.
4. Approve unsubscribe sender batches (a few sittings, then automatic).
5. Decide whether Gemini AI Inbox stays on.
