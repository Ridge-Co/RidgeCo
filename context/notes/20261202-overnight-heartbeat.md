# Overnight heartbeat (re-cut of #507): one morning report of what ran, failed or never ran (Dec 2, 2026)
PR #696 -> `main` (verified with the PR's own base field; re-cut of #507, supersedes it). Head `recut/overnight-heartbeat-dec2`, cut from main tip 8e1594e5 (main was merged back in once with update-branch because main moved to 973b8a09 while this was open). Merged: no. Staging twin: none made (the old twin #509 is untouched; the brief says do not touch staging). Staging NOT verified. BUILD_VERSION untouched.
Risk class: SAFE (read-only report, one email, one Config key; no money, PII, auth, schema or customer text). Brett merges.

## CURRENT
Status: re-applied onto current main, tests green locally, not yet seen running on staging or production.
- New daily scheduler job `overnight_heartbeat` at 06:45 ET (Hub `SCHED_JOBS` entry + a row in the Apps Script `JOBS` table in `apps-script/hub-scheduler/HubScheduler.gs`; NO CRON) and `GET /heartbeat/latest`.
- The report lists every Hub scheduler job as ok / failed / overdue / never ran / paused / new / seeded / off, the age of the Apps Script clock, the home-PC overnight runner (`brett332/data` `home/status.json`: done / missed a night / stuck / unreadable) and the open Needs Attention counts.
- Delivery: an email to Config `admin_email` (default Brett), never a text (R-1). The same report is saved in Config `heartbeat_last` and returned by `GET /heartbeat/latest` (admin or the read-only prod token, same as `/failures/open`; in no role scope).
- Rules kept from #507: no texts; a thing that cannot be checked says UNKNOWN and is never counted healthy; email failure, unconfirmed email, Config save failure, unreadable Config or corrupt scheduler state fail the job (named in `errors[]`); `retry: false` and `no_retry` once an email may have gone out; `heartbeat_quiet_when_ok = TRUE` (opt in) skips the email on a clean night but a problem always emails; not in `SCHED_STAGING_SAFE_JOBS`.
- Changed versus #507: the home status file now uses main's `WATCH_REPO` constant (same private repo and `GITHUB_READ_TOKEN` as the idea-pipeline check) instead of a second hard-coded URL; test and registry counts moved to today's main (28 jobs, 38 JOBS rows, 13 seeded dailies); wiring tests added for the data-repo path, role scopes and the dry-run description. On main the home runner's `status.json` exists and has the shape the report expects.
- Also new: the saved Config report is never cut mid-JSON; over 8000 characters it drops the plain-text copy and shortens the lists, with a warning in the job result (a test covers it).
- Overlap noticed, kept separate on purpose: main's idea-pipeline check (`watchHealthPlan`) already files P1 rows when the Repo Radar goes stale. The heartbeat is the one daily summary and does not replace it.

## Pre-build gate
Shapes: `job` `message` `endpoint` `external` `write` (a Config write). Not: record, list, money, doc, photo, ui, role, schedule-of-visits.
Standing parameters C1-C17: all applied. Defaults taken (no question needed, Brett decided these in #507 and the gate file's own dogfood section records them):
- C1 Y: email only, no text. C2 Y: SCHED_JOBS entry + JOBS row, no cron. C3 Y: every failure is in `errors[]`, in the report, or a P2 ledger row. C4 Y: Config save error fails the job; the email still goes out so Brett sees it. C5 UNKNOWN on purpose (home unreadable, Needs Attention unreadable). C6 n/a: no owner surface. C7 Y: no codes, costs or notes in the report. C8 Y: branch from main, one notes file, BUILD_VERSION untouched. C9 not GATED (no money, PII, auth, schema, customer text, write allow-list). C10 Y: reuses `gmailSendEmail`, `failSetConfig`, `reportFailure`, `schedStatus`. C11 Y: quiet mode is opt-in OFF; blank means normal email. C12 n/a: no existing rows. C13 listed below. C14 Y: nothing Brett must check by hand that a tool can. C15 Y: 0 texts, 0 AI calls, 1 GitHub read, 1 Sheets read for the failure ledger, 1 Config read, 1 Config write, 1 email per run. C16 n/a. C17 n/a: no new columns (one Config key, `heartbeat_last`).
Items that were N (known gaps, same as the #507 dogfood):
- B15 History: N. Only the latest report is kept. Why: trends were not asked for; add a daily row to a tab if Brett wants them.
- B27 Where else he looks: N. Email plus the endpoint only; not on the Needs Attention page or the Decision Inbox. Why: the ask was one morning report; a tile can follow.
- B31 Settings: N for the 30 h / 8 h home-runner limits (constants `HB_HOME_*`). Why: they rarely change; the 06:45 time is editable in the JOBS table.
- B9 notify matrix: Brett only (default). B11/B12/B13/B14 n/a: email, not a text. B18: warnings, never blocks. B25 n/a: admin-only read. B26 n/a: Brett only.
- D1 Sheets quota: 2 reads (Config, Failures) and 1 write per day. D2 n/a. D3 n/a (one pass). D5 n/a (no text). D9: staging stubs Gmail and the job is not staging-safe, so the first real email is the live test. D10: both places done. D11: needs the Cloudflare secret `GITHUB_READ_TOKEN` (read-only, contents on `brett332/data`); only Brett can set it. D14: Eastern date via `schedEtParts`; tests pin the clock.
Companion actions included: the Apps Script JOBS row, the `SCHED_PF_WHAT` dry-run description, the registry/seed/count updates in `test/scheduler.test.mjs` and `test/no-cron-anywhere.test.mjs`, the UNKNOWN wording, the P2 ledger row for a missed home runner.

Manual steps for Brett after merge (C13), in order:
1. Paste the new `overnight_heartbeat` row into the Apps Script JOBS table so the schedule is editable in one place (until then the Hub-side job still runs on its default 06:45 slot).
2. Confirm the Worker secret `GITHUB_READ_TOKEN` is set (main's idea-pipeline check already needs it). If not, the report says "Home PC runner: UNKNOWN" every morning, which is the intended loud fallback.
3. First morning: read the email, or `GET /heartbeat/latest`.

## Tests
`test/overnight-heartbeat.test.mjs` (60 assertions), updated `test/scheduler.test.mjs` and `test/no-cron-anywhere.test.mjs`. Proven to fail without the worker.js change (heartbeat test cannot find its block; scheduler test 12 failures; no-cron-anywhere 1 failure). Full suite 521 of 521.

## Silent-failure check
Every failure path is returned in `errors[]`, shown in the report as UNKNOWN or PROBLEM, or filed as a Needs Attention row. No empty catch in the block (a test checks). Nothing is sent by text.

## Late requests
None yet.
