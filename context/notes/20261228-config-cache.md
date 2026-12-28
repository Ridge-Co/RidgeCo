# Remembered settings (queue #419): fewer Google Sheets reads — Dec 28 2026 — PR into main, head `feat/config-cache` (cut from main tip 0b62759), merged: no

## CURRENT
**Status: built and unit-tested; Brett merges.** Plan: Project doc `claude/config-cache-quota-build-brief-dec4.md`. Brett, Dec 28 2026: "build 419 now".

- `fetchConfig(env)` is unchanged (live, ~6 s). `fetchConfig(env, { cached: true })` may use a copy up to 5 minutes old; 11 reviewed display readers use it.
  This is the reverse of the plan's wording (cache by default, live list for switches). Reason: 60+ callers read a switch, send, bill or dedupe, and a new caller
  written later is now safe by default.
- `configChanged` raises a shared number after every settings write made through the Hub; each instance re-checks it at most every 10 s. Bookkeeping rows are not announced.
- The number lives in its own instance (`config-v1`) of the existing `ReadMeterStore` class, so there is no new class, binding or migration.
- `POST /config/flush` (admin only) announces an edit typed straight into the Config tab.
- `/cron/run` is let in on the remembered token, then `schedRunNext` checks it again on the live read it already makes, before any job starts.
- Seven `ensure*Tabs` helpers ask Google for the tab list once per instance.

**What this does NOT fix.** On Dec 28 (30-minute window, 20:33Z) Config was 47 of 140 reads. Scheduler bookkeeping was 28 of them (4 strict reads x 7 ticks) and its
token check 7. This PR removes the 7 and most display reads; the 28 stay, so the plan's "under 10" target will not be met by this PR. The next step is to
move `Scheduler_State` out of the Sheet into a Durable Object (its own brief: a mistake there can send texts twice).

## Pre-build gate
Shapes: endpoint, job (scheduler login), shared read path. C2 no cron added. C3 a store failure files a P2 `configEpoch:*` row and settings fall back to the
5 minutes; flush answers 503. C9 GATED (scheduler login + admin route). C17 no Sheet column or tab.

## Late requests
Brett, Dec 28: Who To Pay and Review Bills re-read QuickBooks on every open. True, and separate: those are QuickBooks reads, not Sheets reads. Not in this PR.

## FEATURE_LOG
**[FL-20261228-config-cache]** Regression rules:
1. A switch, a send, a bill, a dedupe marker or a read-then-write never uses `{ cached: true }`. The allowed list is in the test.
2. Any new code that writes the Config tab calls `configChanged(env, key)`.
3. A remembered token may only let a scheduler tick in; the live check in `schedRunNext` stays before the claim.
Tests: `test/config-cache.test.mjs`.
