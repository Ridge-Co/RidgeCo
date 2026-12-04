# Apps Script — Verified Inventory, Triggers and Runtime

**Date:** 2026-12-03
**Method:** read directly from the Apps Script editor and the per-project Executions pages for brett@bmoremanagement.com. Durations are observed means from execution samples, not estimates from code.
**Status:** supersedes the inventory in §3 of `gmail-mail-hygiene-context-pack-dec3.md`, which was derived from project titles and was wrong in both directions.

> **PARTLY SUPERSEDED — read `apps-script-runtime-recovery-dec4.md` first.** The runtime figures in §1a below are the **before** picture. The overage was fixed on 2026-12-04: total trigger runtime is now ≈254 min/day against the 360 cap, and the Google Tasks quota bleed in §1b is fixed. Everything else here — the inventory in §2, the constraints in §3, the platform limits in §4 and the adopt-first find in §5 — still stands unchanged.

---

## 1. Two live issues, independent of any new build

### 1a. Trigger runtime is at roughly 190% of the documented daily cap

Google's documented Workspace limit is **6 hours/day total trigger runtime**, with a hard **6 minutes per execution**.

| Job | Project | Observed mean | Runs/day | Min/day |
|---|---|---|---|---|
| `pollAll` | Tasks Manager v2 | ~40 s (17 samples, 22–85 s) | 288 | **192** |
| `masterTick` | Brett Master Automation | ~6.3 s (50 samples; outliers 28.4 s, 113.9 s) | 1440 | **151** |
| `runScheduler` | Hub Scheduler (master clock) | 77 s | 96 | **123** |
| `pollProjectTasks` | Tasks Manager v2 | ~15.9 s | 288 | **76** |
| `processBuildiumEmails` | Untitled (Buildium Intake) | ~2.9 s | 1440 | **70** |
| `processDeliveryEmails` | Delivery Intake | ~2.4 s | 1440 | **58** |
| `processQueue` | Receipt Mail to Hub | ~4.8 s | 144 | **12** |
| `processEmailToTasks` | Tasks Manager v2 | ~1.6 s | 288 | **8** |
| `syncNow` | Untitled (unidentified) | ~1.6 s | 288 | **8** |
| | | | **Total** | **≈ 698 min ≈ 11.6 h/day** |

Headroom is negative. Nothing new can be scheduled on this account until this comes down. The headroom to recover is in `pollAll` (192 min) and `masterTick` (151 min) — both are 1–5 minute polls.

### 1b. The Google Tasks API daily quota is already being exhausted

`Tasks Manager v2` shows a **16.07% error rate on `pollAll`** and **15.55% on `processEmailToTasks`**. Dec 1, ~01:00–03:00, both failing together:

> `GoogleJsonResponseException: API call to tasks.tasklists.list failed with error: Quota exceeded for quota metric 'Queries' and limit 'Queries per day' of service 'tasks.googleapis.com'`

`pollProjectTasks` also logged a **1,919-second (32-minute)** run on Dec 1 before failing.

Cause: `listTaskListsByTitle_` calls `tasklists.list` uncached on every routing decision — the code comment says *"refreshed fresh every call (no caching — avoids staleness bugs right after a list is created)"*.

Effect: the Gmail→task capture goes dark for hours at a time, with no alert.

---

## 2. Verified inventory — what actually touches mail

**Live and mail-touching:**

| Project | Script ID prefix | Trigger | Selector | Writes |
|---|---|---|---|---|
| Receipt Mail to Hub | `1YVL1sb…` | `processQueue` every 10 min | **label** `Receipts/To Hub` | labels only |
| Delivery Intake | `12nii3LJ…` | every 1 min | sender-domain + keyword search | labels only |
| Untitled — **"Buildium Intake"** | `1RBnrau…` | `processBuildiumEmails` every 1 min | `from:donotreply@managebuilding.com subject:"Work order"` | labels only |
| Tasks Manager v2 | `1GnQ5-6P…` | `processEmailToTasks` every 5 min | **label** `Tasks-Inbox` | label swap → Google Task |
| Hub Scheduler (master clock) | `1mZHiJZ…` | `runScheduler` every 15 min | payment-watch searches | **reads only, never writes** |

**Dead or irrelevant, despite being listed as mail-touching:**

- `Email Invoice Processor` — **empty.** One file, 29 characters: `function myFunction() {\n\n}`. Zero triggers. There is no invoice email pipeline; it is a name, not a system.
- `Email to Work Order` — **dead.** Working, label-based code; **zero triggers.** Superseded by Buildium Intake.
- `Brett Master Automation` — **does not touch Gmail at all.** Five files, no `GmailApp`, no `MailApp`, no Gmail search. It is BarrelCo sheet automation.

**Key correction:** the live, 1,440-runs-per-day Buildium work-order pipeline lives in a project called **"Untitled project"** and was missing from the pack's inventory entirely. Derive inventory from `script.google.com/home/executions` (what actually runs), never from project titles.

---

## 3. Critical constraints for any filter work

### 3a. `Receipt Mail to Hub` owns Gmail filters and will not notice if you delete one

`syncRules_()` calls `Gmail.Users.Settings.Filters.create/remove` from its Rules sheet **on every 10-minute run**. It stores each filter id under a Script Property `'filter:' + Rule_ID` with a signature and short-circuits: `if (rec && rec.sig === sig) return; // already in place`.

**It never verifies the filter still exists.**

Two failure modes:
- Delete a script-owned filter in the Gmail UI → the script never notices, never recreates it, and receipts from that sender stop being labelled **forever, with no error**.
- Delete a filter whose property record was cleared → it is **recreated within 10 minutes**, silently undoing the edit.

**Therefore: filter remediation must first identify which of the ~105 filters are script-owned, and edit those in the Rules sheet — never in the Gmail UI.** This is the most likely way filter work gets "partially applied" without anyone knowing.

### 3b. Three labels that look orphaned are load-bearing

Zero threads means *working*, not *dead*:
- `Receipts/To Hub` — `LABEL_QUEUE`, drained every 10 min
- `Tasks-Inbox` / `Tasks-Processed` — `EMAIL_LABEL_INBOX` / `EMAIL_LABEL_DONE`, 5-min job. Code comment: *"Gmail filter applies this label"* — deleting the label breaks the feeding filter, and the script recreates the label but not the filter.

Genuinely orphaned (safe to retire): `Processed`, `Processed - Email Triage`, `ProcessedByScript`, `TriageProcessed`, `triaged`.

**Do not** consolidate `Receipts/Sent to Hub`, `Delivery/Sent to Hub`, `Buildium/Sent to Hub` or `RidgeCo/Processed` into one marker — they are four independent dedupe keys in four independent scripts.

### 3c. Hub Scheduler cannot host long work

`runScheduler` averages **77 s against a 6-minute hard cap**, holds `LockService` (`lock.tryLock(1000)`, so the next tick is skipped on overrun), and runs the Hub's sweeps, texts, receipts, deposits and Worker probes **serially inside one execution**. Any long-running job added here blows the cap and takes the whole Hub scheduler down with it — texts, vendor nudges, recurring work orders, the dead-man check.

### 3d. The payment watcher is blind to Spam and Trash

All three `payWatchQueries_()` queries carry `-in:trash -in:spam`, and it only re-reads a 36-hour overlap window. An AppFolio or Premier payment email that gets quarantined to Spam is **permanently missed, not delayed**. `donotreply@appfolio.com` and `ppmillc.com` have never been sent to, so a sent-mail-derived allowlist will not cover them — they must be added explicitly.

### 3e. `Email to Work Order` is a loaded gun

Working code, zero triggers, and its own header documents how to add the trigger. If a future session "fixes" it, it will post the **same** `from:donotreply@managebuilding.com` work orders that Buildium Intake already posts, under a label namespace neither script excludes — two independent work-order creation paths. It also alerts to nobody: `Logger.log('ERROR: …'); return;`. Retire or delete it.

### 3f. `Tasks Manager v2`'s `setup()` deletes every trigger in its own project

`ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t)); // avoid dupes on re-run`. Scoped to that project, so it cannot harm the other six — but anything scheduled there disappears silently if `setup()` is ever re-run.

---

## 4. Platform limits, verified

| Limit | Value | Note |
|---|---|---|
| Trigger runtime | **6 hr/day** Workspace (90 min consumer) | currently ~190% consumed |
| Per-execution | **6 min** | `runScheduler` at 77 s mean |
| Gmail read/write ops (excl. send) | **50,000/day** Workspace (20,000 consumer) | a one-pass 14,685-thread sweep fits; repeated hourly sweeps do not |
| Mail recipients | 1,500/day Workspace | |
| UrlFetchApp | 100,000/day Workspace | not a constraint |
| Gmail filters per account | **1,000** | ~105 in use |

**Gmail search cannot select on `List-Unsubscribe`.** The `list:` operator matches `List-ID`, not `List-Unsubscribe`. There is a generic `header:` operator but no documented support for bare-name matching. Any header-driven selection must read headers per message — a per-message Gmail read, not a cheap query.

**Useful consequence:** `List-ID` is set by essentially all legitimate bulk senders and almost no cold outreach — which is exactly the discrimination the bare-word `unsubscribe` filter fails at. A `list:` condition is a candidate replacement for that filter. Untested; verify in the filter UI before committing.

---

## 5. Adopt-first find that removes a whole phase

**Gmail's built-in "Manage subscriptions"** (shipped July 2025, available to all Workspace customers, no admin control needed) lists active subscriptions ranked by sender volume over recent weeks and unsubscribes in one click, sending the request to the sender on Gmail's behalf.

That is the candidate list, the volume ranking, the review-first approval step and the one-click unsubscribe — built in, free, no code, no quota, and the sender name is visible before the click, which removes the risk of unsubscribing from an address that also sends receipts.

---

## 6. Not verified / open

- `script.google.com/home/triggers` (account-wide view) does not render for this account, by URL or by nav click. Per-project `…/projects/<id>/triggers` works. The table in §1a covers the nine functions appearing in 7 days of Executions; there may be triggers in the ~17 projects not opened.
- The second "Untitled project" running `syncNow` every 5 min is unidentified (~8 min/day). Name it.
- `RidgeCo Contacts Sync`, `Maintenance System Scripts`, `DEPRECATED - DO NOT USE` not opened; none appeared in 7 days of executions.
- Gmail filters, label counts and the "Override filters" setting were not re-verified here (read separately, see the context pack §3–§4).
