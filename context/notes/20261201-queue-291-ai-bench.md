# AI bench for the CHEAP-tier jobs (queue #291) — Dec 1 2026 — PR into main, head `feat/queue-291-ai-bench` (cut from main tip c514327), merged: no

## CURRENT
**Status: built and unit-tested, waiting for Brett. Not merged by the build runner: the brief gates the deploy to a session with Brett present, and the build also moves the `judge()` prompt text into a shared function (same words, new place).** PR base is `main` (number is in the PR title: "queue #291").
Staging twin: none. The endpoint is admin-only (WORKER_SECRET) and the staging token cannot reach it, so there is nothing a staging smoke test can prove that the unit tests do not. NOT verified live: the 401 check, a real run, the read-back on the real sheet.

What it is: `POST /admin/ai-bench { job_type: 'items_summarize'|'write_gate_judge', candidates: [{ provider, model, cost_per_1k_in?, cost_per_1k_out? }], repeat?: 1|2 }`.
It runs 12 synthetic cases per job against the current CHEAP model (read from `MODEL_REGISTRY`, never edited) and up to 4 candidates, writes one row per case per model to the NEW tab `Ops_AI_Bench`, reads the rows back, and answers with pass rate, tokens, cost (only when the caller gave prices), p50 latency and a plain-English line per candidate. Pass/fail is deterministic (valid JSON of the right shape + expected words / verdict); no model grades another. Three of the twelve judge cases are deliberately BAD and must be rejected.
`itemsSummarizePrompt` and `judgePromptText` are the live prompt builders, pulled out of `summarizeItemsCheap` and `judge()` with the same text, so the bench cannot drift from the real jobs. Tests: `test/ai-bench.test.mjs` (16).

Correction to the queue text: row #57 is the deploy self-test, not an AI-quality golden set. There was none; this build adds one (CHEAP text jobs only). Vision jobs (receipt / invoice / statement / label) are Phase 2: they need about 15 redacted real images from Brett. Nothing swaps a model: that is a separate approval (CHEAP = one-line change, REASON/HARD = GATED).

## Pre-build gate
Shapes: `endpoint` `write` `external`. Nobody was available to ask (scheduled run), so every item took its default or the safer option.

Items that are N (known gaps):
- B27 Where else will he look: N. Endpoint only; no Dev Log button (the brief marks it optional; skipped to keep the diff small).
- B31 Settings, not constants: N. The caps (4 candidates, 40 calls, 300 tokens) and the 12 cases are constants. Candidate prices ARE request fields, not constants.
- B15 History: partly. Every run is kept row by row in `Ops_AI_Bench` (run id, model, case, pass, tokens, cost, latency, error); there is no screen for it, read the tab.
- D3 outbound calls: the brief allowed 100 model calls per run; one Worker request can only make about 50 outbound calls, so the cap is 40 (the brief's "max 100" still holds). Two candidates x 12 cases = 36 calls.
- D9 Staging cannot prove it: staging has no WORKER_SECRET path for this route. The first live run is Brett's (or a session with him present) and is read-only afterwards (read the tab, confirm `/model-registry` is unchanged).

Defaults taken (brief's "Decisions for Brett"): 1. build golden set + bench only, decide any swap after results = yes. 2. vision/receipt benchmark = listed as a follow-up, not built.
Standing parameters: C1 no texts (nothing sends); C2 no cron (none added); C3 silent-failure line: a provider error is a per-case `Error` cell and a count, more than half failing returns ok:false, a save that did not read back returns ok:false, and both write a Success=FALSE telemetry row (which becomes a failure-ledger entry); C4 write re-read yes; C5 fail-closed (a bad run says so, never a quiet low score); C6/C7 no owner screens, no PII (the golden set passes `aiHouseFactsHits`); C8 branch first, PR into main, Brett merges; C9 SAFE class (additive admin route, new isolated tab, no money, no auth change); C11 nothing calls it by default; C12 no existing data touched; C13 manual steps below; C15 under a dollar (at most 40 calls x 300 tokens); C17 `ensureTab` then `ensureColumns` on the NEW tab only.
Companion actions included: paused-credit guard (zero calls, covers Gemini too); candidate model ids validated; hard caps; read-back of the rows; summary says "inconclusive" under a 10-point gap and never recommends a swap on one run.

## Late requests
None yet.

## Manual steps for Brett (after merge)
1. Confirm each candidate model id with a one-token call first (the Sep 19 lesson: do not trust a guessed name).
2. Run `POST /admin/ai-bench` for `items_summarize` and for `write_gate_judge` with the candidates, passing the provider's current per-1k prices that day. Run twice (repeat 2) before believing a gap.
3. Read `Ops_AI_Bench`, then decide any `MODEL_REGISTRY` change as its own PR.

## FEATURE_LOG
**[FL-20261201-ai-bench]** AI bench. `POST /admin/ai-bench` is admin-only and measures CHEAP-tier text jobs on a synthetic golden set, writing to its own tab `Ops_AI_Bench`. Regression rules:
1. **It never edits `MODEL_REGISTRY`, `JOB_ROUTES` or `routeAI`.** A swap is its own PR.
2. **`itemsSummarizePrompt` and `judgePromptText` are the live prompts.** Change the prompt there, not in a copy, so the bench keeps measuring what runs.
3. **Checks are deterministic; no model grades a model.** The golden set holds no real names, addresses, phones, emails or amounts (test scans it).
4. **Paused AI means zero calls; a run where more than half the calls fail, or whose rows do not read back, is ok:false.**
5. Caps: 4 candidates, 40 calls, 300 tokens per call.
