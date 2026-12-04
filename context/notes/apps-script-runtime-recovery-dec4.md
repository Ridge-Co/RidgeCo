# Session note — Apps Script runtime recovery (P0 of the mail hygiene plan)

**Date:** 2026-12-04 (work started Dec 3)
**Read this before** `apps-script-inventory-and-runtime-dec3.md` — that doc's runtime table is now the **before** picture, not current state.
**Next phase:** P1 filter remediation, in `gmail-mail-hygiene-context-pack-dec3.md` §10.

---

## 1. Ledger — what reached what stage

Apps Script changes have no PR/deploy pipeline: saving in the editor **is** production. Stages below reflect that.

| Item | Stage | Evidence |
|---|---|---|
| `masterTick` 1 → 15 min | **Verified live** | Dialog reopened after page reload shows "Every 15 minutes" |
| `pollAll` 5 → 15 min | **Verified live** | Reload + run spacing 11:55:07 / 12:10:07 / 12:25:07 |
| `pollProjectTasks` 5 → 15 min | **Verified live** | Dialog reopened after reload |
| `processBuildiumEmails` 1 → 15 min | **Verified live** | Run spacing 12:09:02 / 12:24:02 / 12:39:02 |
| `processDeliveryEmails` 1 → 15 min | **Verified live** | Run spacing 12:09:16 / 12:24:16 / 12:39:16 |
| `BarrelEntry.gs` — `stockSyncDue_()` replaces `ctx.minute % 10` | **Verified live** | Saved to Drive; `masterTick` mean fell 6.3s → ~3.5s, which is the removed 10-minute stock sync |
| `TasksSync.gs` — `LIST_CACHE_` execution memo | **Verified live** | Saved; `pollAll` 12:25:07 Completed 36.7s, first run through the new code |
| `TasksApp.gs` — `TASKS_APP_MAX_MS_` 270000 → 180000 | **Deployed, not independently verified** | Saved and read back. No run has yet hit the budget ceiling, so nothing has exercised it. |
| Context Pack v2 + inventory doc | **Built, not merged** | Branch `docs/gmail-mail-hygiene-context-pack`. `main` is protected (requires `guard` + `Unit tests`). Brett's call. |

## 2. Runtime: before → after

| Job | Before | After |
|---|---|---|
| `pollAll` | 192 | ~64 |
| `runScheduler` *(untouched)* | 123 | 123 |
| `masterTick` | 151 | ~6 |
| `pollProjectTasks` | 76 | ~25 |
| `processBuildiumEmails` | 70 | ~5 |
| `processDeliveryEmails` | 58 | ~4 |
| everything else | 28 | 28 |
| **Total** | **≈698 min/day** | **≈254 min/day** |

Against a documented **6 h/day (360 min)** Workspace cap: from ~190% to ~71%. Roughly 106 min of headroom.

`masterTick` beat its estimate — removing the 10-minute stock sync cut its mean run, not just its frequency.

## 3. What the changes actually do

**`stockSyncDue_()`** — the Waynesboro stock sync was gated on `ctx.minute % 10 === 0`, which silently stops firing at any trigger interval not anchored to 1 minute. Replaced with a timestamp check (`LAST_STOCK_SYNC_MS` script property, 24-hour window). A real change (`r.ok` / `r.errors` / `r.checks`) still syncs immediately; the timestamp only governs the idle periodic refresh. **Brett's decision: once per day.**

**`LIST_CACHE_`** — `listTaskListsByTitle_` called `Tasks.Tasklists.list` uncached on every invocation: up to ~67 per `pollAll` run, and once per row in `pollProjectTasks`. That was exhausting the Google Tasks API daily query quota (16% error rate; one 1,919-second run on Dec 1). Now memoized per execution. The original comment said caching was avoided to prevent staleness when a list is created mid-run — the fix closes that properly by writing `created.id` straight into the cache in `getOrCreateListId_`, which is more correct than re-fetching, not less.

**`TASKS_APP_MAX_MS_` 4.5 min → 3 min** — that budget is measured from `syncWithTasksApp_`'s own start, not `pollAll`'s, so the earlier phases aren't counted. At a longer interval more work accumulates per run; 4.5 minutes of bridge work plus earlier phases can exceed the 6-minute hard cap.

## 4. Operational gotchas — read before touching Apps Script again

These cost real time this session.

1. **Trigger saves can fail silently.** Set an interval, click Save, and the dialog may freeze with **both Save and Cancel greyed out**. It never commits, and there is no error — console is clean. Happened twice on Dec 3, worked on Dec 4 with identical steps. **Always reload the page and reopen the trigger to confirm the new value, or check run spacing on the Executions page.** A closed dialog is weak evidence; a reload is proof.
2. **Never change an interval by re-running `setup()` (Tasks Manager v2) or `installTriggers()` (Brett Master Automation).** Both recreate triggers at hard-coded intervals. `setup()` additionally does `getProjectTriggers().forEach(deleteTrigger)` — it wipes **every** trigger in its project, including both onEdit triggers. Change intervals in the Triggers UI only.
3. **The Apps Script editor does not auto-insert a closing brace.** Typing `function f() {` leaves the function unterminated. Check before saving.
4. **Find/replace fields append, they do not replace.** Clicking into the find or replace box and typing adds to whatever is already there, producing a silent no-op match. **Triple-click to select first, every time.**
5. **The trigger row's pencil icon often needs two or three clicks** — the first registers as hover and only shows the tooltip.
6. **`script.google.com/home/triggers`** (the account-wide view) does not render for this account, by URL or nav click. Per-project `…/projects/<id>/triggers` works fine.

## 5. Project IDs (full)

- Brett Master Automation — `134ZlNp9qKHK0KFYv4YnKHAtoJtcePLJEc8s0rDRxzmUujGwYwAgW7IL4`
- Tasks Manager v2 (BrettOS Master) — `1GnQ5-6PalnMFADIwjQKDzkEF5cbhqR-APvUHgd7g0CKb48CsOQJVV3YD`
- Delivery Intake — `12nii3LJqj_Af6s_hHQZNEtRwo1_qMO4IPBHP11tUbWdd18NAYF3HFMBO`
- **Buildium Intake** — `1RBnrauTY6TaRqlHNg73kQY2JzEaWtFXWPAnrxcnpzcCf_FJspbipn6Ve` — **listed as "Untitled project"**. This is the live Phoenix/Buildium work-order pipeline. Derive inventory from the Executions page, never from project titles.

## 6. Decisions this session, in Brett's words

- "15 minutes is fine" — Buildium and delivery intake, rather than the 5 minutes proposed
- "mastertick seems like it should be 5 minutes" → later, after learning the stock sync no longer depended on the interval: "Let's do 15 minutes on that"
- "mom doesn't need inventory updates that often. it could 2x daily" → corrected in the same message to "change it to once per day"
- "I know that's not a big savings but one less call where it isn't truly needed there are a few things where I really do need up-to-date information on a regular basis but there aren't that many"
- "you do it" — authorising Claude to make the edits directly in production Apps Script rather than handing back steps

## 7. Open items

**Deferred with reasons, not forgotten:**
- **`runScheduler` — 123 min/day, now over half the total.** Deliberately untouched: it averages 77s against a 6-minute hard cap, holds `LockService`, and runs the Hub's sweeps, texts, receipts, deposits and Worker probes serially in one execution. The lever is splitting it so heavy phases don't fire every tick. Do not treat as routine.
- **`pushProjectTasksToGoogle_` still patches every project row on every run**, change or not. Separate quota consumer from the list cache. Proper fix is a dirty-check against a stored hash — needs a new column, so it is a real change, not a five-liner.
- **The 13% `pollAll` error rate is a 7-day rolling figure** and will decay rather than reset. If it is still climbing in a few days, the cache fix was not the whole story.

**Never started:**
- Rename `Email to Work Order` → DEPRECATED. Working code, zero triggers, header documents how to arm it. If revived it creates a second work-order path posting the same `donotreply@managebuilding.com` mail as Buildium Intake.
- Name the unidentified "Untitled project" running `syncNow` every 5 min (~8 min/day).
- **Add an onEdit trigger for mother's external Waynesboro entry sheet.** Only one onEdit trigger exists in Brett Master Automation, and `installTriggers()` only creates the second if `WaynesboroEntrySheetId` was set at install time. Her sheet therefore appears to be poll-dependent, so her manual entries now wait up to 15 minutes instead of 1. Proposed to Brett; **not answered, not done.** Low stakes (sales marking) but it is a real behaviour change shipped without his explicit sign-off on that specific consequence.

## 8. What only Brett can do

1. ~~**"Inbox setting for important messages" → off *Override filters*.**~~ **CLOSED — no change was ever needed.** Brett confirmed Dec 4 that "Don't override filters" was already selected and always had been. This was wrongly listed as the P1 blocker. **There is no P1 blocker of this kind.** See the retraction in the context pack §4B.
2. ~~Turn **Gemini AI Inbox** off.~~ **Done — Brett unchecked it Dec 4.** (The earlier claim that it was enabled was inferred from an "AI Inbox" sidebar link rather than the settings screen; the inference happened to be right, the method was not.)
3. ~~Decide **winchesterhauling@ POP3**: fix the auth or retire the import.~~ **CLOSED Dec 4 — retired and replaced.** See §10.
4. ~~Merge the `docs/gmail-mail-hygiene-context-pack` branch~~ **Done — PR #714 squash-merged into `main` Dec 4** (`8751c383`).

## 10. winchesterhauling@ — POP3 retired, forwarding live

The POP3 "Check mail from other accounts" import had been failing auth since Feb 24, silently. It is gone, replaced by native Gmail forwarding.

| Step | Stage | Evidence |
|---|---|---|
| POP3 fetch deleted in brett@ | **Verified live** | "Check mail from other accounts" section absent after reload. The **send-as alias is untouched** — Brett can still send as the address. |
| Forwarding address verified | **Verified live** | Confirmation link from `forwarding-noreply@google.com` clicked; "Confirmation Success!" page returned |
| Forwarding switched on | **Verified live** | Fresh page load shows radio on `brett@bmoremanagement.com (in use)`, plus Gmail's own "You are forwarding your email to…" banner, which only renders when forwarding is active |
| Disposition: **archive Gmail's copy** | **Verified live** | Same reload. Claude's call, not Brett's — non-destructive (mail stays in Winchester's All Mail), keeps that unattended inbox from piling up. One word changes it. |
| POP disabled on the Winchester side | **Verified live** | "Status: POP is disabled" — Brett did this himself |
| brett@ filter: `deliveredto:winchesterhauling@gmail.com` → apply label `winchesterhauling@gmail.com` | **Verified live** | Filter visible on screen in the filter list after a hard reload |
| A real forwarded message arriving and getting labelled | **NOT YET VERIFIED** | No Winchester mail has arrived since the switch was thrown. This is the one untested link; the next inbound message proves it. |

**Why `deliveredto:` and not `from:` or `to:`** — Gmail forwarding preserves the original `From:`, so sender matching is useless. `deliveredto:` reads the `Delivered-To` header. Checked before creating the filter: 408 matches, spot-checked 8, all genuinely addressed to the Winchester mailbox. That is consistent with the existing label's 406 threads.

**Reused the existing `winchesterhauling@gmail.com` label** (406 threads, created by the old POP3 import) rather than making a second one — new forwarded mail lands alongside the history. Creating a parallel label is exactly the duplication this project exists to stop.

**Deliberately NOT set on the filter:**
- *Skip the Inbox* — this is real business mail; hiding it is a silent failure by another name.
- *Never send it to Spam* — the Winchester mailbox gets genuine cold-outreach spam (SEO pitches, junk-removal scrapers). Forcing all of it into the inbox would fight L1 of the hygiene plan.
- *Also apply filter to matching messages* — the 408 are already labelled; a bulk relabel buys nothing and stirs 408 threads.

**Caveat Brett should know about, not a regression.** Forwarded mail is a *fresh delivery* into brett@, so it runs **all ~105 brett@ filters**, not just the new one — this is mechanism C (Gmail runs every matching filter) meeting mechanism D (forwarding is fresh delivery). In practice: any Winchester message containing the bare word `unsubscribe` — which is most cold outreach, and Winchester gets a lot — will be given `Newsletters` **and Skip Inbox** by the broken bare-word filter, *in addition to* its `winchesterhauling@gmail.com` label. It is labelled, not lost, and the POP3 import behaved the same way, so nothing got worse. But **do not read a quiet Winchester label as "no Winchester mail"** until P1 fixes that filter. P1 fixing the bare-word filter is what makes this clean.

**Anti-automation gate, for the record.** Adding the forwarding address from automation returned *"An error occurred with the secure Google verification."* Claude did not retry past it — bot detection on a forwarding change is an account-takeover guard and is not something to work around, even on Brett's own account at his request. Brett completed that one step himself. Expect the same gate on the other mailboxes during P7 rollout: **budget one manual click per account.**

### Added gotcha (cost a wrong root-cause mechanism)

7. **`read_page` returns non-visible elements by default.** Gmail — and other apps — render conditional notices for *every* branch into the DOM and show only the applicable one. Reading one of those hidden variants and reporting it as live state is exactly how mechanism B got into the diagnosis and stayed there for two days. **For any setting, confirm on the screen that owns the setting.** A banner, notice or summary elsewhere in the app is not evidence, and neither is anything `read_page` returns without a visibility check. Prefer `get_page_text`, a screenshot, or opening the settings page itself.

## 9. Next action

Fresh session: **P1 filter remediation.** Start by reading `gmail-mail-hygiene-context-pack-dec3.md` (§4 root cause, §10 phases) and `apps-script-inventory-and-runtime-dec3.md` §3a.

The first move is **not** editing filters. It is determining which of the ~105 filters are owned by `Receipt Mail to Hub`'s `syncRules_` — that script recreates its filters every 10 minutes from its Rules sheet and never checks whether they still exist. Delete one in the Gmail UI and receipts from that sender stop being labelled forever, with no error; delete one whose property record was cleared and it reappears within 10 minutes, silently undoing the edit. **Script-owned filters are edited in the Rules sheet, never in Gmail.**
