# Build Brief — P1 Filter Remediation (Gmail Mail Hygiene)

**For:** a fresh session with no history of this project
**Date written:** 2026-12-04
**Risk:** GATED — touches live mail routing for a business that runs on email
**Size:** M
**Depends on:** P0 (done — trigger runtime recovered from ~698 to ~254 min/day against a 360 min cap)

---

## 0. How to run this — model split and skills

**Brett's standing rule: design with Opus, build with Sonnet, check with Opus.**

| Stage | Model | What it does |
|---|---|---|
| **Design** | Opus | Phase 1 (inventory) and every decision about *which* filter changes and *how*. Do not delegate judgement about mail routing to a cheaper model. |
| **Build** | Sonnet | The mechanical work: Rules-sheet edits, the Apps Script backlog job, the UI filter edits once the exact change is specified. |
| **Check** | Opus | Independent adversarial review before anything destructive runs, and again before calling the phase done. The checker must **not** be the session that built it. |

Load these skills: `brett-context` (light), `brett-flow`, `no-silent-failures`, `test-verified-builds`, `ridgeco-validate`.

**Brett does quality control at the front end.** He should not be the one who finds the bug. If something is ambiguous, resolve it in design, not by shipping and seeing.

---

## 1. Goal and why

Brett's inbox is ~14,700 threads / ~14,400 unread. It has stopped working as a surface, so real customer, owner, tenant and vendor mail gets missed. P1 does not build the triage engine — **P1 makes the filter layer trustworthy enough that an engine built on top of it isn't built on sand.**

Concretely: today one filter mislabels ~12,000 threads, several filters fire on the same message and apply contradictory labels, and ~15 filters silently delete mail. Any classifier reading those labels is reading noise.

**Success:** every filter does exactly one intended thing, no message gets two conflicting labels, nothing is deleted by a filter, and the `Newsletters` label means "newsletter" again.

---

## 2. Required reading before you touch anything

In the repo `Ridge-Co/RidgeCo` (use the GH Broker connector, not local git):

1. `context/notes/gmail-mail-hygiene-context-pack-dec3.md` — the approved plan. §4 root cause, §6 classification, §8 hard lines, §10 phases.
2. `context/notes/apps-script-inventory-and-runtime-dec3.md` — **§3a especially.** Measured reality.
3. `context/notes/apps-script-runtime-recovery-dec4.md` — §4 operational gotchas, §10 the Winchester forwarding change.

**Counts in those docs are from Dec 3. Re-measure before acting on any number.**

---

## 3. The five things that will bite you

These are not theoretical. Each one already cost real time.

### 3.1 Some filters are owned by a script and must never be edited in Gmail

`Receipt Mail to Hub` has a function `syncRules_` that calls `Gmail.Users.Settings.Filters.create` and `.remove` **every 10 minutes**, rebuilding its filters from a Rules spreadsheet. **It never verifies that a filter it created still exists.**

Two failure modes, both silent:
- Delete a script-owned filter in the Gmail UI → the script still believes it exists → **receipts from that sender stop being labelled forever, with no error.**
- Delete one whose stored record was cleared → **it reappears within 10 minutes**, silently undoing your edit, and you will think you are losing your mind.

**Rule: script-owned filters are changed in the Rules sheet. Hand-made filters are changed in the Gmail UI. You must know which is which before you change anything.** That is Phase 1 below and it is not optional.

### 3.2 Gmail runs every matching filter, not the first

There is no first-match-wins. Confirmed collisions:
- `capitalone@notification.capitalone.com` + "A new transaction was charged to your account" → **three** filters apply `Invoices/Tom's`, `Invoices/RC's` and `Invoices/Brett's Capital One Purchases`. One transaction, three labels.
- `HomeDepot@order.homedepot.com` → one filter matches `"Your Electronic Receipt"`, another matches `"Electronic Receipt"`. **The second is a substring of the first, so both fire** and one receipt enters two pipelines. This is a live candidate cause of the Receipt Reconciler duplicates.
- Near-duplicate pairs on `invoices@fiverr.com`, `firstinsite@firstinsurancefunding.com`, `system@paysimple.com` (the identical filter exists twice), `noreply@e.fiverr.com`, `email@consumer.realtor.com`, `chell21225@gmail.com`.

### 3.3 `read_page` returns hidden elements and will lie to you about settings

Gmail renders *both* branches of a conditional notice into the DOM and displays only the applicable one. Reading the hidden variant and reporting it as live state produced a completely fictional root-cause mechanism in this project that survived two days and sent Brett a manual instruction he did not need.

**Confirm any setting on the screen that owns that setting, with a screenshot or `get_page_text` — never from `read_page`, and never from a banner or summary elsewhere in the app.**

### 3.4 A clicked Save is weak evidence

Gmail and the Apps Script editor both silently fail to commit sometimes — dialogs freeze with Save *and* Cancel greyed out, no console error. **Reload and re-read the saved state. Every time.**

### 3.5 Zero threads on a label means it is working, not dead

`Receipts/To Hub`, `Tasks-Inbox` and `Tasks-Processed` all show zero threads. They are **live queue labels drained every 5–10 minutes.** `Tasks-Inbox` is fed by a filter the script would not recreate. **Do not delete them.** An earlier plan called for retiring them and would have broken three live pipelines.

---

## 4. Scope — the seven tasks, in dependency order

Order matters. Do not reorder without a reason you can state.

### Phase 1 — Inventory (read-only, no changes, Opus)

Produce a table of every filter: criteria, actions, and **owner: script or hand-made**.

Method:
- `Gmail.Users.Settings.Filters.list` for ground truth on what exists.
- Open `Receipt Mail to Hub`, find `syncRules_`, and read how it stores the filters it created (check `PropertiesService` script properties and the Rules sheet it reads). That mapping is what tells you which Gmail filter IDs are script-owned.
- Anything in Gmail that the script does not claim is hand-made and safe to edit in the UI.

**Known hand-made and safe:** `deliveredto:winchesterhauling@gmail.com` → label `winchesterhauling@gmail.com`, created Dec 4.

**Deliverable:** the table, committed to `context/notes/`. **Nothing else in P1 may start until this exists.**

### Phase 2 — Fix the bare-word `unsubscribe` filter

One filter matches the bare word `unsubscribe` anywhere in the message, with a short exclusion list, and applies `Skip Inbox` + `Newsletters`. Nearly all commercial, notification and cold-outreach mail carries that word in a footer. **That is why `Newsletters` holds ~12,000 threads that are not newsletters.**

Candidate replacement: a `list:` condition. `List-ID` is set by almost all legitimate bulk senders and almost no cold outreach — exactly the discrimination the current filter fails to make.

**Test it in the Gmail filter search UI first and compare the result set against the current filter's.** Do not swap it blind. Report both counts to Brett before committing.

### Phase 3 — De-duplicate the colliding filters

The Capital One trio and the Home Depot substring pair from §3.2, plus the near-duplicate pairs. For each: decide which single filter survives, and route the change through the Rules sheet or the UI according to the Phase 1 table.

The Home Depot pair is the highest-value fix here — it is a live suspect for the Reconciler duplicates.

### Phase 4 — Convert delete filters to archive

~15 filters currently delete mail, **including two that delete calendar notifications.** Brett's rule is explicit: nothing is deleted except actual spam, and calendar notifications never go to Spam or Trash. Convert every one to archive.

### Phase 5 — Resolve the forwarding round-trips

**Re-delivery is a fresh delivery: it returns mail to the inbox and re-runs every filter against it.** This is now understood to be the *primary* re-inboxing mechanism, not a minor one.

- One filter forwards to `content-noheaders@pdfconvert.me`, which returns mail to `Capitaloneprinttopdf@bmoremanagement.com`, where another filter labels it `ENTER AS BILL`.
- Another forwards Calendly events to `info@`, which runs its own scripts.

**This phase reaches into `info@`, not just `brett@`. Scope accordingly.** `info@` carries the receipt and delivery pipelines and has the highest downside in the estate — treat any change there as its own gated step.

### Phase 6 — Retire the five orphaned marker labels

Five "processed" markers from five previous attempts, none shared. **Confirm each is genuinely orphaned against the Phase 1 table before deleting.** Re-read §3.5 first.

### Phase 7 — Strip `Newsletters` from the mislabelled backlog

**Must run after Phase 2**, or the broken filter just re-applies the label to new mail.

~12,000 threads. Notes:
- Stripping a label does **not** un-archive anything. These threads were given Skip Inbox at delivery and stay archived. Nothing lands back in the inbox. Verify this on a sample of 10 before running the batch.
- This is a bulk mutation: needs a dry-run flag, a resumable cursor, a per-run cap, and a log row per batch. Gmail API allows 50,000 ops/day on Workspace; ~12,000 fits, but do not assume the job finishes in one execution — the Apps Script per-execution cap is 6 minutes.
- Decide with Brett whether to strip the label from **all** threads or only those that lack a `List-ID` header. The second is more precise and leaves genuine newsletters correctly labelled. **Recommend the second.**

---

## 5. Hard lines

- Nothing is deleted. Archive instead. No exceptions in P1.
- Nothing non-spam reaches Spam. Calendar notifications never reach Spam.
- No new filter matching a bare common word — that is the bug being fixed, do not reintroduce it.
- Script-owned filters change in the Rules sheet, never the Gmail UI.
- Do not delete `Receipts/To Hub`, `Tasks-Inbox`, `Tasks-Processed`.
- Any change touching `category:promotions` must exclude `homedepot.com`, `lowes.com`, `acehardware.com`, `walmart.com` — `Delivery Intake`'s `RESCUE_Q` deliberately hunts real order mail *inside* Promotions.
- Nothing runs unattended without a log row and a kill switch.
- No pasted credentials. If an operation is blocked, say so and flag any exposed credential for rotation — never work around the block with a pasted token.
- Do not work around Google's anti-automation gates. If one fires, stop and hand that single step to Brett.

**Filter cap:** Gmail allows 1,000 filters; ~105 are in use. Headroom is not the constraint — correctness is.

---

## 6. What failure looks like

Name these out loud, because most of them are silent:

- A receipt sender stops being labelled and **nobody notices for months** (this already happened: the winchesterhauling@ POP3 import failed silently for nine months).
- An edit is silently reverted within 10 minutes by `syncRules_` and the session reports success.
- A filter change sends real customer mail to Spam or Trash.
- Stripping `Newsletters` dumps thousands of threads somewhere unexpected.
- The `list:` replacement is *narrower* than expected and real bulk mail starts hitting the inbox — or *broader*, and the same bug persists under a new name.
- A change to `info@` breaks the receipt or delivery pipeline. **Throughput there must be unchanged for 7 days after any `info@` edit.**

---

## 7. Done looks like

Each of these is a check a reviewer can actually run:

1. Every filter in the Phase 1 table is tagged script-owned or hand-made, and the table is committed.
2. No sender+subject pair matches two filters that apply different labels. Assert across the full filter set, not a sample.
3. Zero filters perform a delete action.
4. The Home Depot substring collision is gone — one receipt, one pipeline. Verify on a real recent Home Depot receipt.
5. `Newsletters` thread count drops from ~12,000 to a number Brett agrees looks like his actual newsletter volume.
6. A spot-check of 20 stripped threads shows none moved to the inbox, Spam or Trash.
7. Receipt, delivery and Buildium throughput unchanged for 7 days after the `info@` changes.
8. No thread is archived and then re-inboxed within 7 days (the loop detector).
9. Trigger runtime still under 360 min/day.

---

## 8. Expect this and warn Brett before it happens

**The next `weeklyDiscovery` run will produce a very large Pending list.** Today `-label:newsletters` is hiding thousands of real senders from it. The moment the label is corrected, they all become visible at once.

**Cap the list and tell Brett in advance**, or it will look like a malfunction the morning it lands.

---

## 9. Context you would otherwise have to rediscover

- **Mechanism B is retracted.** An earlier version of the plan claimed Gmail's "Override filters" setting was on and fighting Skip Inbox. **It was never on.** Do not re-add any step about it, and do not assert it in a gate. If you find a reference to it anywhere, it is stale text — delete it.
- **winchesterhauling@ is no longer a separate mailbox to roll out.** As of Dec 4 it forwards into `brett@` and is labelled on arrival. Its mail is brett@ mail.
- **Forwarded mail runs the full filter set.** Winchester mail now hits all ~105 brett@ filters including the broken bare-word one. Fixing Phase 2 cleans this up as a side effect.
- **Runtime budget:** ~254 min/day against 360. About 106 min of headroom for anything new. `runScheduler` alone is 123 min/day and is deliberately untouched — it averages 77s against a 6-minute hard cap and holds `LockService`. Do not add work to it.
- **`Tasks Manager v2`'s `setup()` deletes every trigger in its own project.** Never run it to change an interval.
- **`Brett Master Automation`'s `installTriggers()`** recreates triggers at hard-coded intervals. Same warning.

---

## 10. Open items for Brett — ask before the destructive phases

1. **Phase 7 scope:** strip `Newsletters` from all ~12,000 threads, or only those without a `List-ID` header? *Recommend: only those without `List-ID`.*
2. **Phase 3 Capital One:** three filters apply three different people's labels to the same transaction mail. Which one is correct — or does the routing need to be by something other than sender?
3. **Phase 5 `info@`:** does he want the forwarding round-trips resolved in this phase, or split into its own gated session given `info@`'s blast radius? *Recommend: its own session.*

---

## 11. First action

**Phase 1 inventory, read-only, Opus.** Do not change a single filter until that table exists and Brett has seen it.
