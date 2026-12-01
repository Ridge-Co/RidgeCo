# Watcher health line (queue #239) — Nov 29 2026 — branch `build/queue-239-watcher-health`

## CURRENT
**Status: built and unit-tested, PR open for Brett. GATED (the Hub starts reading the private data repo), so no session merges it.**

When the Video Watcher, the Repo Radar or the Scout goes quiet, Needs Attention gets one P1 row that names which one and why. It rides the existing daily invariants check (`failInvariantConditions`, cached 20 h), so GitHub is read about once a day and no new scheduler job exists.

- `watchHealthPlan` (pure), `watchHealthCollect` (IO), `watchScoutNewest` (pure) in worker.js beside `failInvariantItems`.
- Keys `watch_videos`, `watch_radar`, `watch_scout`, `watch_unreadable`; Where `watch_pipeline` = P1; all four in `FAIL_NO_QUEUE_KEYS` (never auto-filed as "Fix:" rows).
- Limits: videos and radar 3 days, Scout 5 days (it runs Mon and Thu), low-yield radar = under 5 items over the last 3 shortlists.
- Unreadable repo (no token, 401/403/404, network) = one `watch_unreadable` row, never a quiet pass. A GitHub outage does not fail `sweep_checks`.
- Tests: `test/failure-ledger.test.mjs` (plan table, collect, cache call counter, clears itself, no Fix: row, 403 case).

**Needs Brett:** (1) the Worker secret `GITHUB_READ_TOKEN` must be able to read `brett332/data` (private). Until it can, the only new row is `watch_unreadable`, telling him exactly that. Never paste the token in chat. (2) merge.

**NOT verified:** against the real brett332/data files on production or staging (the staging token cannot reach them); the shape of `radar/shortlist/` history files (assumed dated `*.json` beside `latest.json`; if not, only the low-yield rule stays quiet); the Needs Attention page in a browser (no page code changed).

## FEATURE_LOG
Rule: the idea pipeline (Video Watcher, Repo Radar, Scout) must never go quiet unnoticed: stale or unreadable inputs raise a P1 Needs Attention row that clears itself.

## Pre-build gate
Shapes: `job` `external` `list`. Nobody was available to ask (scheduled run), so every item took its default or the safer option.

Items that are N (known gaps):
- Settings not constants: N. 3 / 5 days and the 5-item floor are constants at the top of the block (WATCH_*), as the brief specified.
- Where else will he look: N. Needs Attention and the daily digest only; no Command Center tile.
- Voice / photo / money / customer text: not applicable (admin-only, read-only, no money, no texting; P1 never texts, it only shows in the existing digest).
- Secret: `GITHUB_READ_TOKEN` read access to the private repo is only Brett's to give; the build shows `watch_unreadable` until then (companion action included: that row names the fix).
- Staging smoke with TEST- rows: N. The failure ledger code path is unit-tested against a fake sheet and a fake GitHub; staging cannot read the private repo, so a staging run would only show `watch_unreadable`.

Defaults taken (brief questions): Scout 5 days; unreadable repo is its own Needs Attention item; low-yield radar counts as "nothing" (3 nights under 5 items).
Companion actions included: self-clearing rows; `FAIL_NO_QUEUE_KEYS`; unreadable-repo row that says how to fix it.

## Late requests
(none yet)
