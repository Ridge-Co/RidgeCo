# routeAI model fallback (queue #246) — Dec 18 2026 — PR into main, head `queue-246-routeai-fallback`, merged: no (GATED, Brett merges)

## CURRENT
`routeAI` now makes ONE fallback call when the answering model has a provider or network failure (HTTP 408, 429, 500, 502, 503, 504, 529, a timeout, or a dropped connection). REASON falls up to HARD; HARD falls down to REASON for jobs that are NOT customer/money pinned (pinned jobs fail loudly instead). CHEAP is unchanged (it already escalates to REASON, and that escalation now also gets the fallback: worst case 3 calls). Bad requests (400, 401, 403, 404) and the AI-credit pause are never retried. Both adapters now time out (45 s text, 90 s with a photo or PDF, `job.timeoutMs` overrides) and attach the HTTP status to the error. A request stops adding calls after 100 s. Telemetry: `Model_Used` is the model that answered, `Notes` gets `fallback_from: <model> (<reason>)`, the return value gets `fallback: true`. If both calls fail, the error carries both reasons. Kill switch: Config `route_ai_fallback_enabled` = FALSE restores the old behaviour with no deploy (blank or missing = on).
Tested: `node --check worker.js`; `test/model-routing.test.mjs` (pure retry rules, timeouts, wiring checks); full suite on this branch head (see PR). NOT tested live: no real provider outage was simulated on staging, so the fallback path itself has only run against source-level checks.
Not changed: ~15 other places that call Anthropic directly (scope, translation, weekly review) stay out of scope. No Sheet schema change, no screen.

## Pre-build gate
Shapes: `endpoint` `external` `job` (an AI call path with spend). Nobody was available to ask (scheduled run), so every item took its default or the safer option.

Items that are N (known gaps):
- Spend: a Sonnet-to-Opus fallback costs about 5x for that one call; only on failures, capped by the AI-credit guard and the one-fallback rule. Recommended default taken.
- No live outage test: a provider outage cannot be forced from here; the retry rules are tested as pure functions only.
- No third provider (OpenAI / Workers AI): N by Brett's locked decision (Gemini + Claude only), a full Anthropic outage still fails loudly.
- The ~15 direct Anthropic call sites do not get this fallback.

Defaults taken for the brief's four questions: (1) HARD may fall to Sonnet for non-pinned jobs only, marked `fallback: true`; (2) pinned jobs may fall UP to Opus, never down; (3) no third provider; (4) timeouts 45 s text / 90 s with a photo, adjustable per job.

Companion actions included: kill switch in Config; both reasons in the final error so Needs Attention shows the whole story; the credit pause path unchanged; customer pages never show model names (note stays in telemetry only); C3 no silent failure (a failed Config read keeps fallback ON and the AI error still surfaces); C2 no cron.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261218-queue-246-routeai-fallback]** routeAI fallback. Regression rules: 1. One fallback per call, never more, never past 100 s. 2. Only provider/network failures are retried (`routeAIRetryable`); bad requests and the AI-credit pause (`AI_CREDIT_CODE`) never are. 3. A pinned (customer or money) job never falls down to a weaker model, and nothing ever falls to Gemini. 4. Fallback detail lives in `Ops_Telemetry` Notes only, never on a customer page. 5. Config `route_ai_fallback_enabled` FALSE is the off switch. Tests: `test/model-routing.test.mjs`.
