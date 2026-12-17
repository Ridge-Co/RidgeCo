# Crew Pages Phase 0 + 1a (crew store, crew page, PIN codes, work-day layout, 6 PM summary) - Dec 17 2026 - PR #769 into main, head `feat/crew-pages-phase1a` (cut from main tip b567acf), merged: no

## CURRENT
**Status: built and tested locally; PR open for Brett (GATED: lock and box codes, personal data, a new Durable Object).** Plan: Crew Pages Context Pack
v1.1 (Claude Project doc `claude/crew-pages-context-pack-dec17.md`, Brett said "build this" Dec 17 12:38 ET). This PR is Phase 0 + Phase 1a of the
revised phasing (Pack §12). Phases 1b, 2 and 3 are separate PRs.

**What it adds**
- `crew-store.js` (inlined into worker.js by `scripts/inline-crew-store.mjs`, same pattern as tasks-store.js): SQLite Durable Object `CrewStore`
  (binding `CREW_STORE`, wrangler migration **v4**, idFromName `crew-v1`). Tables: sites (with `str_property` link to the cleaning schedule and a
  free-text `work_day_note`), people, assignments (person + site + role cleaner/helper/inspector + code access always/scheduled/never), locations,
  codes (own table, write-only from admin, `hub_ref` hook for Brett's Q26 cross-listing later, not built), code_views, events, kv.
- Worker: `/crew/c/page`, `/crew/c/pin`, `/crew/c/codes` answered BEFORE the Hub auth gate; the person is found from their own link
  (`crewResolve`): helpers/inspectors by the sha-256 of their own crew link; cleaners by their EXISTING cleaning-schedule link, checked against
  STR_Cleaners on every call and then remembered as a hash. `/crew/admin/*` sits after the auth gate and refuses any portal session (callerRole).
- PIN: 4 digits, PBKDF2, set by the person on first "Show codes" (or cleared by Brett), 5 wrong tries = 15-minute lock + an event for the summary.
  Codes come back ONLY from `/crew/c/codes` after the PIN; never in the page payload, admin state, logs, events or the summary.
  Rachel-style "only on scheduled dates" = she holds a covered turnover dated today (ET).
- Work-day layout (Pack decision 17 + §12): a cleaner's own next clean that is the scheduler's `prearrival` turnover = "No guests since last clean:
  work day" + the site's work-day list Brett types in admin (the deep-clean / check-on / recurring / fill-in lists arrive in 1b and 2). A visit covered
  only by a hand-typed calendar entry (`ext_covered`) reads the bookings feed once; unreadable = a visible "Couldn't check the bookings" card, never a guess.
- `crew/index.html` (own folder + own service worker `crew/sw.js`, scope /crew/, the site-wide push `sw.js` is untouched): tabs Today, Where things are,
  Schedule (cleaners only; the full offer/backup/cancel page stays `cleaner.html?stay=1`). Every string in one `STRINGS.en` table for Spanish later.
  No-signal reading from a saved copy (codes are never saved on the phone; they hide after 2 minutes or when the screen goes off).
- `cleaner.html`: ONE change. `/str/c/page` now carries `crew_page`; true = forward to `crew/?k=<same link>`. Never with `?stay=1`, `?offer=` or
  `?backup=` (text links keep working as before). Off, missing or any crew-store error = no forward. `strAdminNewLink` also tells the crew store
  to forget the old link.
- `crew-admin.html`: People (link a person to a cleaning-schedule entry or make a helper link shown once, places + roles + code access,
  "Move to the crew page" switch, "Switch codes off", clear PIN), Places (+ work-day list), Where things are + codes (bulk paste "Name | kind |
  contents", codes write-only with a confirm before replacing), Code views log. Linked from the cleaning board via `rc-related.js` group `cleaning`.
- Phase 0: scheduler job `crew_daily_summary` (SCHED_JOBS daily 18:00 ET + HubScheduler.gs row + preflight text + severity P2): one email to
  brett@ with the day's crew events (codes opened, PIN lockouts, refusals, admin changes) and work days 2 days out ("Cancel it on the cleaning board,
  or let it run"). Nothing sent when there is nothing. Never a text (R-1). Items are marked sent only after the send succeeds.

**Tests:** `test/crew-store.test.mjs` (57), `test/crew-worker.test.mjs` (27, real worker.js over fake Sheets in front of the real store),
`test/crew-inline.test.mjs`; updated `scheduler`, `no-cron-anywhere`, `str-cleaning`, `str-pending` for the new job and the two crew stubs.
Full suite locally (main b567acf + branch): 625/625 pass. UI check: crew/index.html, crew-admin.html, cleaner.html, str-cleaning.html PASS (nothing worse); screenshots
at 412 and 1366 with mocked data looked at (Today work day, Where things are, PIN sheet, codes shown, Schedule, admin People and Where things are).

**Not verified live:** staging run (the twin PR must merge into `staging` first; the new Durable Object deploys there with migration v4).
**After merge (Claude, not Brett):** paste the updated HubScheduler.gs into the Hub Scheduler Apps Script project (Brett's Dec 2 rule);
seed the cabin (place, Gina/Kayla/Rachel linked, Dale as helper, storage spots from the supply-box sheet via "Paste a list").
**Brett's manual steps (one sitting in crew admin):** type the box/lock codes, type the work-day list, check the seed, then "Move to the crew page"
for Gina when happy. Nobody is moved by this PR.

## Pre-build gate
Shapes: record list ui endpoint job external write; GATED. Answered in the Context Pack (intake Q1-Q28 + blind review §12). Items overridden or
narrowed here: (1) light/dark theme: DESIGN.md says light only, so light only; (2) Tasks and Stock tabs are not shown until 1b/2 builds them (no
"coming soon" tabs); (3) offer/backup text links keep opening cleaner.html even after the switch, so answering an offer is unchanged; (4) codes are
write-only in admin (Brett re-types to change); (5) the PIN lock is 15 minutes rather than until-reset, so Gina is never stuck at the door for long,
and every lock is in the summary. Companion actions included: failure-ledger rows for every crew failure, summary email, rc-related link, ui-check mocks.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261217-crew-pages-1a]** Crew store + crew page + crew admin + 6 PM crew summary. Regression rules: (a) a code value never appears in
`/crew/c/page`, `/crew/admin/state`, code_views, events or the summary (tests assert it); (b) a person sees only sites they are assigned to;
(c) `cleaner.html` forwards only on `crew_page === true` and never with `stay`, `offer` or `backup`; a crew-store error must return false, never
forward; (d) a rotated or deactivated cleaning link stops opening the crew page (checked against STR_Cleaners on every crew call);
(e) CrewStore must stay exported from worker.js AND src/workflows-entry.js forever (migration v4); (f) crew-store.js is the source, worker.js
carries an inlined copy (`node scripts/inline-crew-store.mjs`; test/crew-inline.test.mjs fails on drift); (g) the summary never texts.
