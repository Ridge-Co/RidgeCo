# Asset recall check (queue #257), Phase 1 of 3: weekly CPSC match for registered appliances. PR -> main, head `feat/queue-257-recall-v2` (Dec 15 re-cut of #730 on main tip 3f8ac6e, replaces #730), merged: no

## CURRENT
**Status: built, unit-tested, waiting for Brett's merge. GATED row, so no session merges it.** Verified against the LIVE CPSC service (Dec 11 2026, free, no key); NOT verified on staging or production (see PR).

- Weekly scheduler job `asset_recall_check` (Tuesday 07:45 ET) reads active `Asset_Registry` rows (#145, built) with a brand and a model, makes ONE CPSC call per distinct brand (cap 40 brands per tick, resumes), and matches the model number against the recall text.
- New isolated tab `Asset_Recalls` (created by `ensureTab`). Exact match: one row + one P1 Needs Attention item (`asset_recall_match:<asset id>`). Possible match (same kind of appliance, or a 6-character model prefix): row only, never an alert.
- CPSC outage: P2 `asset_recall_check` row naming the unchecked brands; those brands stay "not done" and are retried on the next run; no all-clear is recorded (`asset_recall_last_ok` does not move).
- Admin-only routes: `GET /assets/recalls?status=open|handled|not_ours`, `POST /assets/recall/status {id, status, note}` (written with `updateRowVerified`, who / when / note kept).
- Nothing is sent to an owner or tenant. No screen yet (Phase 2 chip on the registry list; Phase 3 owner draft notice, GATED).
- **Needs Brett:** (1) merge. (2) paste the new `asset_recall_check` row into the Apps Script JOBS table (until then the Hub job runs on its default Tuesday 07:45 slot).
- **Dec 15 re-cut:** #730 conflicted with #242 (idea_mint_mon) and #249 (warranty check) on the same lines; both sides kept. JOBS rows 39 -> 40, scheduler job functions 29 -> 30. The new `ensureTab(Asset_Recalls)` carries `// house-ok:` (the tab is created by this change and holds no data, and ensureTab only writes headers to an empty or missing tab), so the house-style lint is green without raising its baseline. Full suite 557/557 locally.

## Pre-build gate
Shapes: `list` `endpoint` `job` `external` `write` `record`. Nobody was available to ask (scheduled run), so every item took its default (the brief's two questions were answered with the brief's recommended defaults: Brett only; possible matches never alert).

Items that are N (known gaps):
- B1 Edit after create: N. Only the status and note can be changed from the Hub (route only, no screen yet); the match fields are written by the job and not hand-editable.
- B4 Reorder by hand: n/a, the list is sorted exact first, newest first.
- B15 History: partly. `Status_By`, `Status_At`, `Status_Note` keep the last change only; no change log.
- B16 Bulk: N. One recall at a time through the route; the screen (Phase 2) will add bulk.
- B20 Voice dictation: n/a, no screen.
- B27 Where else will he look: N. Needs Attention only; the registry chip and filter are Phase 2.
- B28 Long lists: N until the Phase 2 screen.
- B31 Settings, not constants: N. 40-brand cap, 15-year first look-back, 30-day overlap and 10 s timeout are constants.
- D10 Scheduled job = two places: the JOBS row is in the repo file; Brett must paste it.
- D1 Sheets quota: one registry read and one Asset_Recalls read per tick (plus Properties / Units only when there is a new exact match); no per-appliance reads.
- D3 About 50 outbound calls: 40-brand cap per tick, progress saved in Config `asset_recall_progress`, resumes with no duplicates (rows are keyed by Asset_ID + Recall_Number).
- Possible-match volume is not capped: a brand with many recalls that name the same kind of appliance writes one row per (asset, recall). Watch the tab after the first live run.
- First run looks 15 years back, so the first run may list many old "possible" rows.

Overridden from the brief because the live check showed otherwise: the brief assumed a Products Model field; the live CPSC data leaves it blank almost always and puts model numbers in the description text, so the matcher searches Title + Description + Products text (exact needs 5+ characters with a digit).

Companion actions included: status route with read-back and who / when / note; "handled" removes it from the open list; dedupe on re-run; a failed write is an error not a skipped row; outage row names the brands; resumable slice; no-cron wiring test; ensureTab / ensureColumns only (no existing tab is written).

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261211-asset-recall]** Appliance recall check (#257, Phase 1). Regression rules:
1. **The check never writes to Properties, Units, Work_Orders or Asset_Registry.** It only writes `Asset_Recalls`, Config `asset_recall_progress` / `asset_recall_last_ok`, telemetry and the failure ledger.
2. **A CPSC failure is never "no recalls".** Any non-200, timeout, junk body or non-list answer throws for that brand; the brand stays un-done and `asset_recall_last_ok` does not move.
3. **An exact match alerts once.** The P1 row is raised only when its `Asset_Recalls` row was just created and read back.
4. **No text, email or QuickBooks call.** Owner and tenant notices are Phase 3 (GATED).
5. **No cron.** `asset_recall_check` is a SCHED_JOBS entry plus a JOBS row; `test/no-cron-anywhere.test.mjs` and `test/scheduler.test.mjs` pin the count.
Tests: `test/asset-recall.test.mjs`.
