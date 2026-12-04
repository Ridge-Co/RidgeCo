# Queue sync: say GitHub's own reason in the "blocked" failure row (Dec 4 2026) - PR into main, head `fix/queue-sync-blocked-reason`, merged: no

## CURRENT
**Status: built, local tests pass, open PR into `main`. Worker message text only: no money, no texts, no logins, no data written.**

- Why: PR #705 (deployed Dec 3 21:17Z) retries GitHub without the token on a 403, yet `queue_sync_github_blocked` (F-1794947554340-t3dg) still fired at 10:48Z Dec 4. The row never said what GitHub answered, so the cause was guesswork.
- What changed: the one calm P2 row now ends with "GitHub said: <first refusal, 110 characters max>" (taken from the first refused lookup, which already carries GitHub's own words and the "token also refused" part from #705). The start of the message is unchanged, so the row keeps its fingerprint.
- Tests: `test/queue-sync-github-403.test.mjs`, `queue-sync-github-401.test.mjs`, `ops-queue-upgrade.test.mjs`, `queue-v2.test.mjs` pass locally.

## FEATURE_LOG
Not edited (frozen); this note replaces the entry.

## Pre-build gate
Shapes: `job` `external` (GitHub read). No end user, no money, no message to anyone.
- B1-B20: n/a. Only the text of an existing ledger row changes.
- B5 undo: Y (revert the one line).
- B17 duplicates: Y (same fingerprint, same row, count goes up as before).
- C items: no cron added; nothing fails silently (this makes a silent cause visible); no money in portals (not touched); BUILD_VERSION frozen and untouched; no CURRENT.md or FEATURE_LOG.md edit.
Companion actions included: none needed.

## Late requests
None yet (first delivery).
