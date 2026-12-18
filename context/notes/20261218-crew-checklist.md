# Crew Pages Phase 1b part 2: start-of-visit report, checklist, deep-clean rotation, recurring tasks - Dec 18 2026 - PR #779 into main, head `feat/crew-checklist` (cut from main tip 49454f6, rebased onto 517bd71), merged: no

## CURRENT
**Status: built and tested locally, not pushed (GATED: texts Brett on damage, new Drive photo folders, schema change on the crew store).**
Plan: Crew Pages Context Pack v1.1 (checklist, deep clean, recurring items) and the build spec `crew-1b2-build-spec.md`.

**What it adds**
- `crew-store.js`: tables `areas`, `tasks`, `visits`, `upload_rows`; `sites.deep_people` (guarded ALTER). Pure rules: ET calendar-day math, `taskDue` /
  `taskNextDue` (weekly 7, every 2 weeks 14, monthly 30, quarterly 91, twice a year 182, yearly 365 or custom; reset from completion), `taskForPerson`
  (who + never_role), `pickDeepArea` (a priority area 30+ days old goes first, otherwise the oldest area; never done = oldest; same-day turnover = optional),
  `restockLines` (restock standards of items no every-time task links to). Visit ids are deterministic: `v|<site>|<date>|<person>`.
- Visit routes (store): `report` (rating 1-5, damage yes/no + note, a turnover day only, upsert), `area_done` (every-time or deep), `task_done` (recurring only),
  photo `intent / name / attach` (idempotent, scoped to the person's own visit today, 60 photos per visit). Admin routes: `area/save`, `task/save`,
  `area/set-deep` and `task/set-done` (Brett fixes a date by hand), `checklist/bulk` (seed; all-or-nothing; same area name or same task text = update, never
  deletes, unresolved stock names are returned and the task is saved unlinked). `site/save` takes `deep_people`. Admin state carries areas, tasks, the last 30 visits.
- Worker: `POST /crew/c/visit` (link re-checked on every call, the person must be assigned to the place, the plan is computed server side, never taken from
  the page). A first damage report texts Brett once (`crewDamageAlert`, text + admin link, no codes); a failed text = P1 ledger row, `texted:false` to the page,
  and the store un-marks it so the next save tries again. Photo routes `/crew/c/upload/intent`, `/crew/c/create-upload-session`, `/crew/c/upload/attach`:
  image only, 15 MB, the Drive folder is built on the server as **Crew photos / <place> / <date>** (a folder id sent by the page is ignored). Everything else
  waits for the 6 PM `crew_daily_summary` email (new **Visits** section; a rating of 2 or less shows under Needs a look). No cron, no new scheduled job.
- `rc-upload-queue.js` (shared with the vendor portal and the trash page, default config unchanged and tested): optional `paths`, `extra()`, `signin:false`
  and `scope`. The queue runs on the crew page with no Hub login (the person's own link rides in `extra`). `signin` and `scope` are two keys beyond the
  spec's two: without `signin:false` the queue stops when the token is empty, and without `scope` a crew page and a vendor/trash page sharing one phone queue
  would send each other's photos to the wrong routes.
- Crew page Today tab: turnover today = report card (1-5, photos, damage yes/no + required note) -> checklist per area with "Area done" -> deep-clean card ->
  recurring "Due now" with a Done each. Work day = work-day card, deep clean, due list, then the note. Another day = next-visit card + "Deep clean planned: <area>".
  Every tap says Saved. or Not saved. <reason>; damage whose text failed shows a persistent red line. Optional ticks live on the phone only.
- Crew admin: **Checklists** tab (areas, tasks, How often, Who, Never for, stock item, last done/last deep clean editable, next due) and **Visit reports**
  tab; Places form gets "Deep-clean visits go to".
- `scripts/crew-seed-cabin-checklist.json`: Brett's cabin lists. **Applied after merge by the planning session** (POST `checklist/bulk` with the cabin's site_id); the
  Small cabin list is Claude's draft for Brett to edit. Tested to load through `checklist/bulk` (six areas, 101 tasks, stock names resolve, re-apply = no duplicates).
- `strSendBrett` (worker.js) now treats a Twilio refusal that has no `error` key as a failed text (`sendFailure`). Before, it logged "sms: ok", which would have
  told the page the damage text went out when it did not. This also hardens the critical-stock text.

**Not in this PR:** guest arrival-time texts and Dale/helper texts (later phases). Offline queue for taps (Pack 37) still not built.

## Pre-build gate
- Grepped FEATURE_LOG for crew/str/tasks/upload rules: no cron (rides the 6 PM job: met), no money, prices or store links on crew pages (met), texts to Brett only
  for a physical-world problem (damage report only; everything else waits for the email: met), codes never in a payload, event, log or summary (tested),
  nothing fails silently (every tap shows Saved or the reason; every server failure reaches the ledger via `crewFault`/`reportFailure`; client errors via `report()`),
  upload queue changes backward compatible (default-config test), no `capture=` on file inputs, no label-wrapped file input, no browser pop-ups.
- Silent-failure check: new catches either report or carry a `// silent-ok:` reason; the damage text is the only new outbound message and its failure is a P1.

## Late requests
- Guest arrival-time texts and Dale/helper texts: later PR.
- Brett's small cabin checklist: Claude's draft in the seed file until he edits it in the Checklists tab.

## FEATURE_LOG
- 2026-12-18 crew checklist: the visit id is `v|<site>|<date>|<person>` and every visit action is re-checked server side from the link (assigned to the place;
  deep clean only for a person in the place's `deep_people`; a helper never gets one). A report is allowed only on a turnover day. Damage texts Brett ONCE per
  visit (`damage_texted`); a failed text resets it and logs P1. Deep clean = the oldest area, a priority area 30+ days old first; a same-day turnover makes it optional.
  Recurring tasks reset from completion (last_done), not from a calendar. Crew photos go to Drive "Crew photos/<place>/<date>" through `/crew/c/` routes only.
  The upload queue's default config must stay identical for the vendor portal and trash page; crew rows carry `scope:'crew'`.
