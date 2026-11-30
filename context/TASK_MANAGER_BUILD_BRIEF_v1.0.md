# Task Manager ("Tasks") — Context Pack + Build Brief v1.0 (Nov 30, 2026)

**Header:** risk **GATED** (new login, personal data) · shapes `record list ui endpoint job external write` · size **L** (phased; Phase 1 is M) · planner: Opus · builder: Sonnet · Brett merges every PR.
**Status:** design approved in chat Nov 30 2026 ("go ahead and get started building the plan for implementation by sonnet"). Nothing built yet.

---

## 1. Goal and why (Brett's words, condensed)
One place, on his phone and Chromebook, that is:
- as fast as **Google Keep** for quick notes: paste on the desktop, copy on the phone a few seconds later, search everything, tag it;
- as simple as **Google Tasks** for short lists (cabin "to take home / from home", cabin shopping) that still sync with Google Tasks;
- as capable as **ClickUp / Monday** for projects (subtasks, statuses, automations, at-a-glance progress) **without their complexity or subscription cost**.

Why: Google Tasks has become an endless flat list (about 165 open tasks across about 20 lists, many from July) and he cannot prioritize or even see what he has to do. He dropped ClickUp because he set it up before he had workflows, it was overwhelming, and he can't afford subscriptions right now. **Failure looks like:** it becomes another tool he has to maintain, feels cluttered, or costs money.
Priority class: it is an operating tool for Brett. It is not customer-facing, but it serves every venture.

## 2. Who and where
- **Phase 1–2:** Brett only, on an S23 Ultra phone and a Chromebook in Chrome. English.
- **Later (Phase 3, model it now):** helpers such as Dale (cabin site work), Gina and Kayla (cabin cleaners). Each gets their **own page** showing only the lists or tasks shared with them. They can mark items complete and add notes and photos. They never see Brett's other tasks.
- Must work **offline** (cabin signal is unreliable) and sync when the device reconnects.

## 3. What exists (reuse; do not rebuild)
| Thing | Where | Use |
|---|---|---|
| Google Tasks ↔ Sheet two-way sync, live (last sync Nov 30 2026) | `brett332/BrettOS` → `apps-script/tasks-sync/TasksSync.js` (auto-deploys via clasp on push to main; scriptId `1IxKwV5-dAaiwR5dr0lAoHP3a6gdVitKe5nhfi8y3ppGKIUb3s2hcuo6m`) | Already has the Tasks Advanced Service, a 5-min trigger, multi-list routing, learned `Category_Rules`, email capture (`task:` subject), and the review page. **Extend it** to sync with the Worker. |
| BrettOS Tasks Sheet | `1X2oYjDfnGzJWDI84e1t4p7cbt9iWxq5qbPmNFI9auuA` (tabs Tasks_Sync, Tasks, Projects, Category_Rules, List_Categories, Ventures…) | Source for the one-time import and Category_Rules. **NOT** the RidgeCo Hub sheet `1Kgg…`. |
| SQLite Durable Object, proven on the Free plan via this deploy path | `wrangler.toml` (`ReadMeterStore`, migration tag `v1`) | Add class `TasksStore` with a new migration tag `v2` `new_sqlite_classes = ["TasksStore"]`. |
| Hub frontend (static HTML on ridgeco.app), PWA manifests, `sw.js`, `rc-ui.css`/`rc-ui.js`, `DESIGN.md`, `failure-reporter.js`, `push-client.js` | repo root | New page `tasks.html` uses the same design system and failure reporter. |
| Hub scheduler (the only clock) | `apps-script/hub-scheduler/HubScheduler.gs` JOBS table + `SCHED_JOBS` in `worker.js` | Daily auto-archive / sweep job. |
| Decision Inbox + failure ledger | `brett332/data/ops/decision-inbox.json`, Worker failure ledger | Sync and import failures land here (never texts; standing rule R-1). |
| Existing design docs to fold in | `priority-layer-today-page-design-oct8` (project doc), `TASK_LINKING_BUILD_BRIEF_v1.0.md`, `NOTES_SYSTEM_BUILD_BRIEF_v1.0.md` | The Today page and daily printout come from Oct 8. Hub property/WO notes (Notes tab) are a **different** system. Phase 1 only links to WOs and properties by ID. |
| Agent write path into the Hub | GH Broker `hub_prod_get` / `hub_prod_post` (see `PROD_WRITE_TOKEN_BUILD_BRIEF_v1.0.md`) | The Claude/voice path into Tasks uses this existing credential, scoped to `/tasks/*`. **No new secret.** |

Adopt-first check (builder confirms, 15 minutes max): the UI is custom, but reuse small MIT libraries where they save real work. Candidates are `idb` (an IndexedDB wrapper) and `SortableJS` (finger drag). Vendor them as files. No CDN, no npm build step.

## 4. Decisions
Tags: **STATED** = Brett said it · **DEFAULT** = written standing rule · **MY CALL** = planner's call, not individually confirmed.

**Data and sync**
1. MY CALL: the primary store is **one SQLite Durable Object `TasksStore`** (single user, strongly consistent, built-in FTS5 full-text search). It is not Sheets, because a 5–10 s sync from two devices would burn the shared 60-reads/min Sheets quota (gate D1). The Sheet becomes a **nightly mirror** (backup, and readable by other tools).
2. STATED: a quick note appears on the other device within **5–10 seconds** when online. MY CALL: the client pushes its outbox immediately and pulls deltas (`since=<cursor>`) every 8 s while the page is visible and on focus/online events. No WebSockets in Phase 1.
3. STATED: **offline-first.** MY CALL: IndexedDB holds the full local copy plus an outbox of mutations (each with a client UUID, so a retry is idempotent). A service worker `tasks-sw.js` (scope `/tasks`) caches the app shell. Banner states: "Offline – N changes waiting" / "Synced 12s ago" / "Sync failed – retrying" (never silent).
4. MY CALL: conflict rule is **last-write-wins per field** using server-stamped `updated_at` per field group (title, notes, status, tags, due, order). Every overwrite of a different value made on another device within 2 minutes is written to `conflict_log` and shown as a small "changed on other device" chip with the old value restorable (B15).
5. STATED: **Google Tasks stays the capture and simple-list layer.** Every Google list syncs both ways. Voice (Assistant → default list) and email capture keep working, and auto-routing keeps working.
6. MY CALL: the sync owner is the **existing Apps Script** (it already holds Google Tasks access). Every 5 min it (a) pushes Google changes to `POST /tasks/sync/google` and (b) pulls app-side changes from `GET /tasks/sync/google?since=` and applies them to Google Tasks. The Worker never holds a Google Tasks OAuth token. Apps Script → Worker auth reuses whatever credential the Hub scheduler already uses to call the Worker (builder: read `HubScheduler.gs`, add **no new secret**; if none can be reused, stop and file a Decision Inbox card).
7. Mapping: a Google list = a **List** in the app (shown as-is, so the cabin lists look exactly like today). needsAction ↔ any not-done status; completed ↔ Done. Google `notes` ↔ app task notes. Google `due` ↔ due date (keep the existing 2099 far-future = "no due date" rule).
8. STATED: **projects live in the app.** Only each project's **next step** (the first not-done subtask in hand order, or one Brett pins) syncs into Google Tasks, as one line in the project's chosen list (default list "Projects"). Its Google notes carry the task notes plus one marker line `↗ ridgeco.app/tasks#p=<projectId>&t=<taskId>`. STATED: the notes and project link must be one tap from the Google Tasks item. The marker is stripped on ingest so it never duplicates. When that step is ticked off in Google Tasks, the app completes it and the next step appears in Google Tasks on the following sync.
9. Delete in Google Tasks → the app moves the task to Trash (restorable 30 days; B5). Delete in the app → Trash in the app, and deleted in Google Tasks.

**Organizing**
10. STATED: statuses are **To do · Doing · Waiting on someone · Done · Someday**, and he can **add his own later**. MY CALL: statuses are a table (`statuses`: id, name, color, order, `is_done` flag, `is_active` flag) edited on a Settings screen. Removing a status is a soft hide, and its tasks are moved to a status he picks (B3, B5).
11. STATED: **many ways to tag one item** (business area, location, phone vs desktop, type of work), and the categories will grow (e.g. "admin task at the cabin" vs "cabin-related admin in Baltimore"). MY CALL: tags are grouped in **facets**, each user-editable on Settings:
    - **Area** (multi): Ridge Co, Timbercloth & Iron, Cabin, Handyman, Winchester Hauling, Personal/Admin, Ideas
    - **Where** (multi): Baltimore, Cabin (Springfield WV), Waynesboro, Winchester, Anywhere
    - **Device** (single): Phone OK, Needs desktop
    - **Type** (multi): Call, Email/Message, Admin, Errand/Buy, Fix/Build, Research, Follow-up, Billing
    - **Free tags**: anything typed with `#`
    Facets and their values are rows (`facets`, `tags`), so he adds facets and values without code. MY CALL: the existing `Category_Rules` keyword table is reused to **suggest** tags on new items (one tap to accept). It never applies them silently.
12. DEFAULT (Oct 8 decision): priority is P1/P2/P3/none. MY CALL: Phase 1 uses a deterministic score for Today ordering (overdue, due soon, "waiting" item resurfaced, pinned, project priority, age), and Brett can override with one tap. The AI-proposed priority (free-tier Gemini via `routeAI` CHEAP) is Phase 2.
13. STATED: **notes are first-class.** A note has a title (optional), a body, tags, pinned, color (optional), archived, and an optional link to a project or task. It can be converted to a task (keeps ID history). Every note has a one-tap **Copy** button.
14. STATED (Q12): a task or note can carry **WO number(s) and/or a Hub property**, shown as chips that deep-link into the Hub (`index.html?page=…`). Deeper links come later.

**Automations (STATED: start with these)**
15. "Waiting on someone" items get a **resurface date** (default 3 days, a setting; B31). On that date they rise to the top of Today with "Follow up?" (Done / Snooze 3d / Still waiting).
16. When a project's last subtask is done → prompt "Close project?" (Close / Add more).
17. **Weekly sweep:** anything not touched in 30 days (setting) shows on a Sweep screen with Keep / Someday / Drop. Drop = Trash.
18. STATED: **auto-archive**: Done items older than 14 days (setting) leave every list and board but stay **fully searchable** (an "Include archived" toggle, on by default in Search).
19. **Today view** + a **printable one-pager** (Today + overdue + waiting follow-ups + top 5 projects with meters). The printout was already on his task list and in the Oct 8 design.
Automations 15–18 are computed at read time where possible. The archive flag and weekly sweep stamp run as **one Hub scheduler job** `tasks_daily` (SCHED_JOBS + JOBS row; DEFAULT no cron).

**Access and security**
20. STATED: its own page (`ridgeco.app/tasks.html`, installable as its own home-screen app "Tasks"), **linked from the Hub**, and behind its **own password** so a Hub login alone does not open it.
21. MY CALL: first run shows **"Create your Tasks password"**. Brett types it once on his own device and it is never sent through chat. The Worker stores a PBKDF2 hash (≥100k iterations, per-user salt) inside `TasksStore`. Login issues a 30-day device session token (HMAC, stored in IndexedDB; revocable from Settings → "Signed-in devices"). Five wrong tries → 15-minute lockout (B18: a block, because it protects privacy).
    - **Reset:** a "Forgot password" button emails a one-time 6-digit code to brett@ through the Hub's existing mail path (C10). The code is good for 15 minutes.
    - All `/tasks/*` endpoints **refuse** Hub admin tokens and portal tokens. They accept only (a) a Tasks session token, or (b) the existing broker/agent credential, and (b) only for `/tasks/agent/*` (B25).
22. STATED: Claude/voice access. `GET /tasks/agent/search`, `POST /tasks/agent/add` (title, notes, list, project, tags, due), `POST /tasks/agent/update` (status, notes). These go through GH Broker's existing Hub path. Every agent write is stamped `source=agent:<name>` and listed under "Added by Claude" on Today until Brett opens it.
23. DEFAULT C7: no task content ever lands in the public repo (tests use invented data). Personal items (taxes, LLC) live only in the DO and the private Sheet mirror.

**Helpers (Phase 3, modeled in Phase 1)**
24. STATED: Dale/Gina/Kayla eventually get their own page, synced from what Brett assigns. Phase 1 adds the fields only: `assignee_id` on tasks, a `people` table, and `share` rows (list or project → person). No helper UI or login until Phase 3. Today Dale's list keeps working through Google Tasks.

**One-time jobs**
25. STATED: **initial import + cleanup.** Import every Google Tasks list and task (open and completed; completed → archived). Then build a **Cleanup** screen. The planner/agent pre-labels each open task as Looks done / Duplicate / Stale / Keep, with the evidence (e.g. "WO-1130 invoiced, QBO #1657"). Brett approves in batches with per-row leave-out (B16). Nothing changes until he taps (C16). Checking against the Hub and QuickBooks is **read-only** (`hub_prod_get`, `hub_prod_qb_query`).
26. STATED: **Google Keep import.** Brett does one Google Takeout export (Keep only) and saves the zip to Google Drive. The session reads it via the Drive connector and imports through `POST /tasks/agent/import-keep`:
    - Keep labels → free tags; pinned/archived/color kept; checklists → a note with checklist lines; created/edited times kept.
    - **Images and other attachments are not imported in Phase 1**: each such note gets a tag `#had-attachment` and the count is reported (never silent).
    - Re-running the import is idempotent (keyed on the Takeout file name + created time).

## 5. Hard lines, non-goals, anti-goals
- DEFAULTS: nothing fails silently; no cron (Hub scheduler only); no pasted credentials and **no new Cloudflare secret** (if one becomes truly unavoidable, stop and file a card: Brett sets it, the session never sees it); free tiers only; zero AI cost in Phase 1; no texts for sync or app failures (R-1).
- Non-goals Phase 1: Gantt charts, time tracking, recurring tasks (Google Tasks already handles repeats for simple lists), helper logins, image attachments, real-time WebSockets, a two-way Keep sync (Keep has no API, so Keep is retired after import).
- Anti-goals (what made ClickUp fail): no setup required before it is useful; no screen showing everything at once; no automation builder UI. Automations are the fixed set above, with settings. **Three taps max** from opening the app to adding a task to any list.

## 6. What failure looks like (and where it shows)
| Failure | Where it shows |
|---|---|
| Phone offline, changes queued | Top banner "Offline – N changes waiting"; outbox persists across app restarts |
| Push rejected (4xx/5xx) | Banner "Sync failed – retrying (tap for details)"; after 3 failures over 10 min → failure ledger row; item flagged with a red dot. Never dropped. |
| Google sync run fails or partially applies | The Apps Script writes the result to `POST /tasks/sync/google/report`. The Settings → Sync health card shows last good run, items pending, and errors. If there is no good run for 60 min → failure ledger + Decision Inbox card (no text). |
| A task exists in Google but not the app (or reverse) after 2 runs | Nightly reconcile in `tasks_daily` counts both sides, lists the mismatches on Sync health, and auto-repairs where safe |
| Session expired | Login screen. The outbox is kept, and it pushes after login. |
| Keep import skips something | Import report: imported N, skipped M with reasons, attachments not imported K |
| Quiet failure: the Google next-step line is not updated | Sync health shows "projects whose next step is not in Google Tasks" (should be 0) |
| Durable Object binding missing on a deploy | `/tasks/health` returns `store:false`, the page shows a full-screen error, and a ledger row is written |

Fail-open or fail-closed (C5): login **fails closed**. Sync **fails open**: local edits are always accepted and queued.

## 7. Approaches considered
- **A. Apps Script web app over the Sheet** (cheapest to start). Rejected: Apps Script pages run in a sandbox iframe with no service worker, so no true offline; they are slow; and they consume the Sheets quota.
- **B. Static PWA on ridgeco.app + Worker + SQLite Durable Object, with Apps Script bridging Google Tasks** — **CHOSEN.** It reuses a proven DO path, the existing Tasks sync and the design system. It is fast, offline, free, and searchable with FTS5.
- **C. Adopt an open-source app (Vikunja, Planka, Memos, Joplin)** and self-host. Rejected for now: each needs a server or paid hosting, none syncs Google Tasks, and the home PC is not an always-on host yet. Worth a second look if the home server lands.

## 8. Phases and tasks (builder: Sonnet; one PR per phase, branch from current main, staging twin PR, Brett merges)

### Phase 1 — Core app (M/L): store, sync, Lists, Projects, Notes, Search, Today, login
**P1.1 Store.** `TasksStore` DO class exported from `worker.js` (or `tasks-store.js` imported, if the build supports modules; check how `ReadMeterStore` is done and copy that pattern). Migration `v2`.
SQLite tables:
- `lists(id, name, google_list_id, order, archived)`
- `projects(id, title, notes, status_id, priority, list_id, pinned_next_task_id, created, updated, archived_at, trashed_at)`
- `tasks(id, project_id, parent_task_id, list_id, title, notes, status_id, priority, due, resurface_at, order, assignee_id, wo_ids, property_id, source, google_task_id, google_updated, created, updated, completed_at, archived_at, trashed_at, last_touched)`
- `notes(id, title, body, pinned, color, project_id, task_id, archived_at, trashed_at, created, updated, source, keep_key)`
- `statuses`, `facets`, `tags`, `item_tags(item_type, item_id, tag_id)`
- `people`, `shares`, `settings(key, value)`, `conflict_log`, `sync_log`, `auth(...)`, `sessions(...)`
- `fts` = FTS5 over title, notes, body and tag names, kept in sync by the write functions.

Seed the statuses and facets from §4.10–11. All IDs are server-assigned ULIDs. The client may propose a UUID for idempotency.
*Test:* unit tests against an in-memory SQLite shim, or DO test harness if the repo has one. CRUD, FTS hit, soft-delete hides from lists but not from search with archived on.

**P1.2 Endpoints** (all under `/tasks/`, JSON, identity from the session only):
- `POST /tasks/auth/setup`: only when no password exists. `POST /tasks/auth/login`, `POST /tasks/auth/logout`, `POST /tasks/auth/forgot`, `POST /tasks/auth/reset`, `GET /tasks/auth/sessions`, `POST /tasks/auth/revoke`.
- `GET /tasks/pull?since=<cursor>` returns every changed row of every table plus a new cursor. The first call returns everything. `POST /tasks/push` takes a batch of mutations `[{client_id, op, table, id, fields}]` and returns per-mutation results. It is idempotent on `client_id`.
- `GET /tasks/search?q=&archived=1`
- `POST /tasks/sync/google` (from Apps Script) applies Google changes. `GET /tasks/sync/google?since=` returns app changes for Google. `POST /tasks/sync/google/report`.
- `/tasks/agent/search|add|update|import-keep`, agent credential only.
- `GET /tasks/health` returns store binding, last Google sync, pending counts.

Add these routes to CODEMAP via `ridgeco-map`. Check that the `/tasks/` prefix does not collide with any existing route (the Hub may have a `/task` or `/tasks-summary` route: grep first).
*Test:* HTTP tests. Hub admin token → 401 on every `/tasks/*`. Portal token → 401. Agent credential → 200 on `/tasks/agent/*` only. Push the same `client_id` twice → one row. Pull after push → the row is returned. Lockout after 5 bad logins.

**P1.3 Google bridge** (`brett332/BrettOS/apps-script/tasks-sync/TasksSync.js`, additive): a new function `syncWithTasksApp_()` added to the existing 5-min trigger, *after* routing.
- Push changed Google tasks since the last run (Google `updated` > stored cursor).
- Pull app changes and apply them: create, update, complete or move Google tasks. Create or update the project next-step line with the marker line. Strip the marker on read.
- Report results.
- Handle the Google `parent` field: Google subtasks import as app subtasks under a project auto-created from the parent.
- Cap each run at about 40 writes and resume next run (gate D3).
- Keep the existing Sheet sync as is (it becomes the mirror).

*Test:* a fake-Tasks-service unit test in Apps Script style (or extract the pure mapping functions to a Node-testable file). Round-trip a task with notes and the marker: no duplicate marker, no ping-pong update loop (the pushed-back `updated` stamp must not re-trigger a push; track `google_updated` per task).

**P1.4 Client** `tasks.html` + `tasks-app.js` + `tasks.css` (built on `rc-ui.css` tokens) + `tasks-sw.js` + `manifest-tasks.webmanifest` (name "Tasks", Ridge Co icon per `topics/ridge-co-brand-assets`, `start_url /tasks.html`, scope `/tasks`).
Screens (bottom nav on phone, left rail on desktop): **Today · Lists · Projects · Notes · Search**, with Settings behind the avatar.
- **Quick capture bar** pinned on every screen: type or paste, then Enter. Default = note; a toggle chip switches to task. `#tag` and `@list` parse inline. Voice dictation via the browser mic (B20).
- **Lists:** Google-list view with big checkboxes (44px), drag to reorder (B4), swipe or long-press for status, tags, move to another list or project (B3). Collapsed "Done (N)" (B28).
- **Projects:** card grid. Each card shows the title, a **battery meter** (see §9), "6 / 10 done", the next step, a status chip, the last activity, and its tags. The project page has subtasks (one level in Phase 1, drag reorder), notes, linked notes, WO/property chips, and an activity list.
- **Notes:** a Keep-style masonry grid on desktop and a single column on phone. Pinned first. Copy button on every card. Tap to edit inline, autosave.
- **Search:** one box across everything, with filter chips per facet, status, list and archived. Results grouped Tasks / Notes / Projects. Instant from the local IndexedDB copy; server FTS used when the local copy is incomplete.
- **Today:** Overdue · Due today · Follow-ups resurfaced · Pinned/P1 · "Added by Claude". Filter chips for **Where** and **Device** (STATED: "things I can do on my phone" vs desktop; location is key). Print button → one-page print stylesheet.
- **Settings:** Statuses, Facets & tags, Lists, Automation numbers (resurface days, stale days, archive days), Sync health, Signed-in devices, Password.
- Edit everything inline (B1). Every delete → Trash with Undo toast (B5). Empty, loading and error states on every list (B32). 390px, 44px taps, 16px inputs (B33).

*Test:* Playwright at 390px and 1280px.
1. Create password → log in.
2. Add note offline (context.setOffline) → banner shows 1 waiting → online → pushed within 10 s → appears in a second browser context within 10 s.
3. Drag reorder persists.
4. Battery meter shows the right fill for 0, 3/10 and 10/10.
5. A search finds an archived item.
6. Hub token can't load data.
Run `scripts/ui-check.mjs`.

**P1.5 Hub link.** Add a "Tasks" entry to the Hub nav and Command Center (the same place as the existing Tasks Manager button, FEATURE_LOG rule 198; replace that button's target once Phase 1 is live, and keep the old review page reachable from Settings → Sync health).

**P1.6 Import.** `POST /tasks/agent/import-google` is triggered once, after merge, by a session. It is **dry-run first**: it returns counts per list and per status, with nothing written. Then the real run, then a read-only verify that the counts match Google (C16). Completed items are imported archived.

**P1.7 Nightly job** `tasks_daily`: archive stamping, sweep stamping, Sheet mirror write (one batched write, gate D1), reconcile counts. SCHED_JOBS entry + JOBS row in `HubScheduler.gs` (Brett pastes nothing if the JOBS table lives in the repo-deployed script; builder confirms and lists the manual step if not).

### Phase 1b — Cleanup + Keep import (S/M)
- Cleanup screen (decision 25). The pre-labels are produced by an agent session (Opus to check, Sonnet to gather), stored as `cleanup_suggestions`, and Brett approves in batches.
- Keep import (decision 26) after Brett's Takeout.

### Phase 2 — Board, dashboard, smarter Today (M)
- Board view (kanban by status, drag between columns) for any list, project or filter.
- Dashboard: battery meters per Area and per project, counts by status, "stuck" (no movement in 7 days), follow-ups due this week.
- AI-proposed priority + auto-tag suggestions via `routeAI` CHEAP (free tier), always one-tap accept. Nothing is applied silently.
- Saved filters ("Cabin + Phone OK", "Baltimore errands").

### Phase 3 — Helper pages (M, GATED: logins for other people)
- `helper.html`: a per-person PIN page (reusing the portal PIN pattern) showing only shared lists and tasks. Mark done, add notes and photos. Brett sees their notes. Dale's cabin checklist is the first one.

## 9. Look (STATED: clean, organized, battery-style meters)
- Calm and white/neutral per `DESIGN.md`. One accent color. Tags as small muted pills. Lots of whitespace. No more than 3 levels of hierarchy on a screen.
- **Battery meter:** a horizontal battery outline (rounded body + small cap) with **10 segments**, filled left to right by % of subtasks done, the label "6/10" to its right.
  - Green when on track. Amber when no activity for 7 days (a setting) or a subtask is overdue. Red when the project itself is overdue. Grey when the project is Someday.
  - Accessible: `role="meter"` with `aria-valuenow`, and the color is never the only signal (the stuck/overdue icon sits next to it).
- Text sketch (phone, Projects):
```
[ Quick add: type or paste…                 + ]
Projects                       Filter: All areas ▾
┌──────────────────────────────────────────────┐
│ Barre property turnover        Ridge Co      │
│ [■■■■■■□□□□]▌ 6/10     Next: Schedule Mook   │
│ Waiting · updated 2d ago      #Baltimore      │
└──────────────────────────────────────────────┘
┌──────────────────────────────────────────────┐
│ Cabin winterizing              Cabin   ⚠ 9d  │
│ [■■■□□□□□□□]▌ 3/10     Next: Spray-foam panels│
└──────────────────────────────────────────────┘
 Today   Lists   Projects   Notes   Search
```

## 10. Done looks like (tests prove)
1. Paste a note on the Chromebook → visible on the phone within 10 s (two Playwright contexts).
2. Offline add/edit/complete on the phone → all synced after reconnect, with no duplicates.
3. A task added by voice to Google Tasks appears in the app within 5–6 min. Ticking it in the app completes it in Google Tasks within 5–6 min.
4. A project's next step shows in Google Tasks with notes and the `↗` link. Completing it there advances to the next step.
5. Search finds a task, a note and an archived Done item by a word in their notes.
6. A custom status and a new facet/tag can be added in Settings without code and used immediately.
7. Hub admin token and portal tokens get 401 on all `/tasks/*`. Five wrong passwords lock the login.
8. The `/tasks/health` and Sync health card show green after a real run. Killing the Apps Script push for 60 min produces a ledger row and a Decision Inbox card.
9. Battery meters render correctly at 0%, 30% and 100%, including amber and red.
10. No task content in the repo; `node --check`, the full test suite, the no-cron test and the pre-build-gate test all pass.

## 11. Words (use Brett's terms)
"Tasks" (the app), "Lists" (= Google Tasks lists), "Projects", "Notes", "Quick add", "Today", "Waiting on", "Someday", "Cabin to home / Home to cabin", "next step", "battery meter", "Sweep", "Cleanup".

## Pre-build gate (shapes: record list ui endpoint job external write)
- B1 Y · B3 Y · B4 Y · B5 Y (Trash 30 d) · B6 Y (reopen a Done task/project) · B7 n/a (no calendar in Phase 1) · B8 n/a · B9 n/a Phase 1 (no messages; helper notifications Phase 3) · B15 Y (conflict_log + activity list) · B16 Y (multi-select move/tag/status; Cleanup batches) · B17 Y (duplicate warning on import and quick-add of identical title in the same list within 1 min; double-tap guard via client_id) · B18 Y (warnings; only login blocks) · B20 Y · B21–24 N Phase 1 (no photos; Known gap) · B25 Y · B27 Y (Hub nav + Command Center; Google Tasks next step) · B28 Y · B31 Y · B32 Y · B33 Y
- C1 Y · C2 Y (tasks_daily via scheduler) · C3 Y (§6) · C4 Y (push returns re-read rows) · C5 Y (login fails closed, sync fails open) · C7 Y · C8 Y · C9 **GATED** (auth + personal data) · C10 Y (existing mail path, scheduler, broker credential) · C11 Y (nothing changes for Google Tasks until the import runs; the bridge function is a no-op until `tasks_bridge_enabled` = TRUE in Script Properties, set by the session after import) · C12 Y (import never overwrites Google; dry run first) · C13 below · C14 Y · C15 Y ($0: no SMS, no AI in Phase 1) · C16 Y (import and cleanup dry-run first) · C17 n/a for the DO; Y for the Sheet mirror
- D1 Y (DO, not Sheets; nightly batched mirror) · D3 Y (≤40 Google writes per run) · D10 Y · D11 Y (no new secret) · D13 n/a (no public links) · D14 Y (Eastern days for due/Today)
- Companion actions included: edit inline, move, reorder, Trash/undo, reopen, bulk, search/filter/collapse, settings for every number, sync-health card.

## Manual steps for Brett (as few as possible)
1. Review on the S23 before merging the Phase 1 PR (the PR note will include a short list of what to tap).
2. Merge the Phase 1 PRs: RidgeCo, BrettOS (Apps Script bridge) and gh-broker (agent path allow-list). All three are GATED: auth and personal data.
3. Open `ridgeco.app/tasks.html` on his phone → "Email me a setup code" → enter it → create the Tasks password → "Add to Home Screen". Then log in on the Chromebook.
3b. Settings → **Connect Google Tasks** → tap Allow on the Google page that opens (one time). Then tap **Apply import** after checking the counts.
4. Phase 1b: Google Takeout → deselect all → select **Keep** → export to Drive (exact clicks provided at that time).
5. Approve Cleanup batches.

## Open items
- Confirm the Apps Script → Worker credential can be reused (decision 6). If not, file a Decision Inbox card.
- Confirm `/tasks/` route names don't collide with existing Hub routes.
- The Hub mail path for the reset code exists (vendor-assign email, note 20261105). Builder confirms which sender function to call.

Questions asked: 12 (+1 open-ended). Settled by defaults or recon: 21. Reader-check: 5 blockers, 9 ambiguities, 10 risks — all settled as MY CALL in §12; none needed Brett.

---

## 12. Reader-check resolutions (fresh-reader check, Nov 30 2026). BINDING: where these conflict with the text above, these win.
All are MY CALL unless marked.

**Credentials (replaces decisions 6, 21, 22; still no new Cloudflare secret, no paste)**
- R1. **Google bridge key via a tap-to-connect handshake.**
  - Settings → "Connect Google Tasks" makes the Worker mint a one-time code (5 min). The app then opens the tasks-sync Apps Script web app URL (`…/exec?connect=<code>`; deployment runs as Brett, access "Only myself").
  - `doGet` exchanges the code at `POST /tasks/bridge/claim` for a long-lived random **bridge key**. The DO stores only its hash, and Apps Script stores the key in its own Script Properties.
  - The key is revocable and rotatable from Settings with one tap (re-connect). Nobody sees or pastes it.
  - Bridge routes accept only header `X-Tasks-Bridge: <key>`: `/tasks/sync/google*`, `/tasks/bridge/*`, `/tasks/mirror`.
- R2. **Agent (Claude/voice) routes** use the broker's existing narrow tokens through the existing auth cascade. Header `X-Auth-Token`; `HUB_PROD_RO_TOKEN` for `GET /tasks/agent/search`; `HUB_PROD_WRITE_TOKEN` for `POST /tasks/agent/add|update|import-keep|import-google-status`.
  - Each path is added to `HUB_PROD_RO_PATHS` / `HUB_PROD_WRITE_PATHS` in `worker.js` **and** in `brett332/gh-broker` `src/index.ts`. That is a second PR, GATED, Brett merges.
  - Agent routes **never** accept `WORKER_SECRET`, Hub sessions or portal tokens. The §10.7 test stays valid.
- R3. **Human routes** (everything else under `/tasks/`) are handled *before* the Hub's main auth gate (add a `/tasks/` prefix branch the same way `PUBLIC_PATHS` bypasses it) and check only the Tasks session token, header `X-Tasks-Session`. `WORKER_SECRET` → 401.
- R4. **Session tokens** are 32 random bytes. The DO stores only their SHA-256 hash with device name, created and last_seen. No HMAC key is needed.
- R5. **Password hashing:** PBKDF2-SHA256, exactly **100,000** iterations (the WebCrypto cap on Workers), 16-byte salt, stored in the DO.
- R6. **Setup is not open to anyone.** `POST /tasks/auth/setup` requires a 6-digit code emailed to brett@ (requested with `POST /tasks/auth/setup-code`; the same mail sender as reset). This applies until a password exists, after which setup is refused.
- R7. **Lockout is per IP and per account.** 5 bad tries from one IP → that IP is locked 15 min. 20 bad tries account-wide in an hour → login needs a fresh emailed code (so a stranger can slow it but not lock Brett out permanently). Reset and setup codes allow 5 attempts, then the code is dead.

**Staging vs production**
- R8. Staging and production are separate Workers (`maintenance-hub-staging` / `maintenance-hub`), so each gets its own `TasksStore` (as `ReadMeterStore` already does). Use `idFromName("tasks-v1")`.
- R9. **Only production is ever connected to Google** (R1). Staging tests use invented data and no bridge.
- R10. The migration is appended as `[[migrations]] tag = "v2" new_sqlite_classes = ["TasksStore"]` after v1. The class must stay exported forever: rolling back to pre-v2 code is not allowed. Put that warning in a comment in `wrangler.toml` and in the PR note.

**Import order (replaces P1.6, C11)**
- R11. The bridge has a mode in the DO `settings`: `off` → `import` → `on`. Default `off`. Connect (R1) sets `import`.
  - In `import` mode Apps Script **only pushes**: every list and task including hidden and completed, using `showHidden=true, showCompleted=true, showDeleted=false`. Nothing is written to Google, and the DO stages everything as a dry run.
  - Sync health then shows counts per list. Brett (or the session, then Brett) taps **Apply import**, which commits, verifies the counts read-only, and sets mode `on`.
  - The §6 60-minute "no good run" alarm is suppressed while the mode is `off` or `import`.
- R12. **Sheet mirror:** Apps Script (bound to the BrettOS sheet, already authorized) pulls `GET /tasks/mirror` nightly and writes a `Tasks_App_Mirror` tab in one batch. The Worker writes nothing to that sheet. Run it from the existing tasks-sync trigger once a day after 2am ET.

**Sync correctness**
- R13. **Every change row carries `origin`** (`app:<deviceId>`, `google`, `agent:<name>`, `system`) and a per-DO **monotonic sequence number** `seq`. Every pull cursor is `seq`, never a timestamp. `GET /tasks/sync/google?since=` excludes `origin=google` rows (no ping-pong). The client pull excludes nothing but ignores rows it already applied by `client_id`.
- R14. **Conflict rule (replaces 4):** each field group carries `edited_at` = the client's edit time, clamped to no later than server receipt time and no earlier than receipt time minus 7 days. Higher `edited_at` wins, and a tie goes to server receipt order. Losing values go to `conflict_log` (restorable).
- R15. **IDs (replaces P1.1 ID line):** the client generates the permanent ID (ULID) at creation, even offline. The server accepts it (validates format and uniqueness). No remapping. Outbox children reference parent IDs directly.
- R16. **Pull returns tombstones** for trashed rows (`trashed_at` set) and for purged rows (`{id, purged:true}`, kept 90 days). It **never** returns `auth` or `sessions` rows.
- R17. **Google hidden ≠ deleted.** Only a task the API reports `deleted:true`, or one missing from two consecutive full listings, counts as deleted → app Trash. Deleting a project's next-step line in Google does **not** trash the subtask: it marks the line "removed from Google", and the next sync re-creates it unless Brett unpins it in the app.
- R18. **Google subtasks:** if a Google task has children, the parent becomes an app Project and the children become its subtasks. After the import, Google keeps only the next-step line for that project (rule 8). The parent and other children are deleted from Google **only after** the project shows in the app, and the import report lists them.
- R19. **Status mapping:** an app task in Waiting or Someday still shows in Google (as needsAction), with the title prefixed "⏳ " for Waiting and placed in its list. Un-completing in Google returns the task to its previous non-done status (stored as `prev_status_id`), or To do. App-only lists are **not** created in Google unless the list has the "Show in Google Tasks" toggle on (default ON for imported lists, OFF for new ones). The "Projects" list is auto-created in Google on first need.
- R20. **Order:** hand order is app-only in Phase 1. Google keeps its own order. Not synced.
- R21. **Marker line:** the format is exactly `\n—\n↗ ridgeco.app/tasks#p=<id>&t=<id>` at the end of the notes. On ingest, strip **any** line containing `ridgeco.app/tasks#` (even if edited), and strip a trailing `—` line. Notes over 7,000 characters are cut in Google with "… (full notes in app)" before the marker. The app copy stays full.
- R22. **Cursor per item:** Apps Script saves its cursor after each applied item, not per run. It stops at 40 writes or 4.5 minutes, whichever comes first, and resumes next run.
- R23. **Due dates** are stored as a plain Eastern **date** (`YYYY-MM-DD`). Google's midnight-UTC `due` is converted by taking its UTC date. The 2099 far-future rule maps to null.

**Client**
- R24. **Quick add:** the chip state decides note vs task. `@list` or a due date typed into a note flips the chip to task automatically, with the chip highlighted so it's visible before Enter.
- R25. The service worker caches only static files and **never** intercepts `/tasks/` API paths (check `url.pathname.startsWith('/tasks/')` → network only). The root `sw.js` must not cache `tasks.html` (builder checks). Call `navigator.storage.persist()` on first login.
- R26. **Outbox:** each mutation is removed only after its own result comes back OK. If a push gets a 401 mid-batch, the rest are kept, and results already returned are applied by `client_id` (no duplicates on replay).
- R27. **Pull pacing:** every 8 s while visible **and** the user interacted in the last 2 min. Every 60 s while visible but idle. Not at all while hidden. Immediately on focus, online, and after any push. Budget target: under 3,000 requests per device per day. `/tasks/health` reports today's count.

**Schema additions (P1.1)**
- R28. Add these:
  - `tasks.opened_at` (clears "Added by Claude") and `tasks.prev_status_id`
  - `cleanup_suggestions(id, task_id, label, evidence, created, decided, decision)`
  - `bridge(...)` and `codes(...)` tables
  - `facets.single` (boolean; the Device facet is single). The UI enforces it with radio chips, and the server rejects a second tag in a single facet.
  - `seq`, `origin` and `edited_at` per change (R13–14)
- R29. **Trash purge:** `tasks_daily` hard-purges Trash older than 30 days (a setting) and writes tombstones.

**Search**
- R30. **FTS is maintained in one place:** all writes go through a single `writeItem()` / `bulkWrite()` path in the DO that updates FTS in the same transaction (import, archive, trash and tag rename included).
  - A tag rename re-indexes items carrying that tag, in slices of 200.
  - Tokenizer: `unicode61` with `tokenchars '-#'`, so "WO-1130" and "#cabin" are whole tokens. Also index a punctuation-free copy so "1130" matches.
  - The builder's **first test** confirms FTS5 is available in DO SQLite. If it is not, fall back to a LIKE search over a normalized column and flag it in the PR note.

**Agent import status**
- R31. `GET /tasks/agent/import-status` (RO token) lets a session watch the R11 import counts and run the C16 read-only verify.

**Found Nov 30 2026 (after the reader check)**
- R32. **The sync file is `apps-script/tasks-sync/TasksSync.js`, never `Code.js`.** The Apps Script project has its own unrelated `Code.gs`, and clasp maps by file name, so a `Code.js` would overwrite it. Put new bridge code in `TasksSync.js` or a new file such as `TasksApp.js`.
- R33. **There is a SECOND writer into Google Tasks: the BrettOS sheet's `Tasks` tab** (`pushProjectTasksToGoogle_` / `pullProjectTaskCompletions_` / `onProjectTasksEdit`).
  - Any row with a List_Category is created in or patched into Google Tasks every 5 min, with notes rebuilt from Description / Next_Action / Venture / Priority. It carries `Google_Task_ID` / `Google_List_ID` back.
  - Sessions add tasks this way today (rows BTOS-2026-001 to 058).
  - On import (R11), these rows import with their facets mapped: Venture→Area, Device→Device, Location_Tags→Where, Context→Type, Project_ID→project, Next_Action/Depends_On→notes.
  - Then **retire that writer in the same BrettOS PR** (guard `pushProjectTasksToGoogle_` with `tasks_bridge_enabled`) so two writers never patch the same Google task. Otherwise the sheet would overwrite app edits to notes every 5 min.
  - Until the app is live, the Tasks tab stays the way Claude sessions add tasks.
- R34. Email capture (`processEmailToTasks`, subject `task:`) is **not active**: there is no Tasks-Inbox Gmail filter, and the `Tasks-Processed` label is empty. Do not turn it on as-is: Uplisting sends "No one has taken this task:" emails that would flood the inbox list. If it is ever wanted, the filter must match `from:me subject:"task:"`.
