# Queue sync: retry without the token when GitHub answers a token request with 403 (Dec 3 2026)

## CURRENT
- Failure-fixer run Dec 3: ledger row F-1794947554340-t3dg (queue_sync_github_blocked) still refused 100% of lookups after the new GITHUB_READ_TOKEN (fine-grained, owner brett332) was deployed Dec 2.
- Cause (likely, not provable from here: GitHub's reply text was never logged): GitHub refuses a fine-grained token owned by another account with 403 on Ridge-Co repos; `ghPublicJson` only retried anonymously on 401.
- Change: `ghPublicJson` now also retries once without the token on 403, and a final refusal keeps GitHub's own words ("token also refused: ...") so the next run can see the real cause.
- Not touched: token storage, auth, money, portals. No change to what any page shows.

## FEATURE_LOG rule
- A 403 on a token request to GitHub is retried anonymously (public repo) and its message is kept in the final error. Test: `test/gh-public-json-403-token-fallback.test.mjs`.

## Pre-build gate
- Shape: Worker-only, read-only GitHub lookup in the scheduler path. No UI, no new endpoint, no new sheet column, no text, no money.
- Items answered N: none. Defaults taken: no new Config key; failure stays a calm P2 (existing `queue_sync_github_blocked`).
- Companion actions: new offline test; failure row message now carries GitHub's reason; Silent-failure check: no catch added or left swallowing; a refusal still throws and reaches the ledger.

## Late requests
- None yet.
