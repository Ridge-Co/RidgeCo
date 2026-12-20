# Queue #255 Phase 1 of 2: Gemini Scout email import, Hub side — Dec 19 2026 — PR into main (number in the PR header), head `feat/queue-255-gemini-import` (cut from main tip 8b3e345), merged: no

## CURRENT
**Status: built and unit-tested, waiting for Brett's merge. GATED (it widens the Scheduler_Token by one route and files rows unattended). No session merges it. Nothing calls the new route yet, so merging it changes nothing until Phase 2 is installed.**

- New `POST /ops-queue/gemini-import { message_id, subject, date?, items }` (or `{ message_id, subject, error }`). Admin secret or the Scheduler_Token. Not a public path.
- Plain code, no AI call: `geminiScoutValidate` checks the parsed block (max 8 items; title, known `track` fees/replace/other/business, known `fit`; repo items need a license; Gemini's own SKIP items are not filed). Every refusal is named in the response (`refused`, `skipped_fit`, `over_cap`), never dropped quietly.
- `geminiScoutToQueueItem` maps to the existing scout-submit item: Lens "Gemini Scout", tag ADOPT (repo) or idea (business), never COPY; a restricted license (AGPL, GPL, BSL, SSPL, source-available...) is written into the Problem text. Rows are filed through `opsQueueScoutSubmit`, so its duplicate / overlap / already-built checks apply and every row is `proposed` (buildScoutQueueRow hardcodes it).
- At most 5 new rows per New York day (state in Config `gemini_scout_last_import`: date, filed, last 30 message ids, last result). Idempotent per `message_id`: the same email again files nothing and returns the stored result.
- Loud failures: an unreadable email (`error` posted by the reader), a block with more than 8 items or none, a broken or unreadable Config state, a failed filing: each is a P2 failure (`where gemini_scout`) naming the email subject, and nothing is marked imported. A state save that does not read back is a P1.
- Token gate: `schedTokenOk` and `schedAuthCheck` accept exactly one more method+path (POST `/ops-queue/gemini-import`); every other route is still refused for the Scheduler_Token (tested).
- Tests: `test/gemini-scout-import.test.mjs` (32 checks, the REAL functions). `scheduler`, `no-cron-anywhere`, `scheduler-http-retry`, `cron-read-throttle` pass.
- **Phase 1 of 2. NOT built:** (a) the Apps Script reader in `HubScheduler.gs` (`gemini_scout_import` JOBS row, `runGeminiScout_`, `geminiScoutExtract_`, setup preview line) that finds the email and posts it here; (b) the daily `gemini_scout_check` job at 10:30 ET that reports "no Gemini Scout email arrived today" (it needs a SCHED_JOBS entry plus a JOBS row and their parity tests); (c) the staging `TEST-` guard (the staging token cannot call this route at all, which is the safe direction). Brett must also approve and install the new Gemini prompt (the brief's question 1) before any email carries the JSON block.
- NOT verified: against a real email or the live Sheet; staging (the route is not on the staging write allow-list); the Apps Script side does not exist yet.
- Brief was dated Nov 16 (over 30 days). Re-checked: the Worker still cannot read Gmail, `schedTokenOk` still allows only the two cron routes, and `opsQueueScoutSubmit` / `buildScoutQueueRow` are as described.

## Pre-build gate
Shapes: `endpoint` `job` `external` `write`. Nobody was available to ask (scheduled run), so every item took its default or the safer option.

Items that are N or partly:
- B25 Role matrix: partly. One more route for the Scheduler_Token; admin secret also works; no portal session can reach it.
- B27 Where else will he look: partly. Filed rows show on Proposals under "Needs your review" with the Gemini Scout lens; the "no email today" alert is Phase 2.
- B31 Settings, not constants: N. The cap of 5 a day and 8 items are constants.
- D9 Staging cannot prove Gmail: yes, and no staging run was done.
- D10 Scheduled job = two places: N in this PR (no job added); Phase 2 adds the JOBS row Brett must paste.
- D11 Secret: none needed beyond the existing Scheduler_Token.
- D12 Outside system with no API: the Gemini email format is a contract nobody has run yet (brief question 3): Brett runs the new prompt once by hand first.

Defaults taken (brief QUESTIONS): Q1 replace the Gemini prompt with the Nov 9 draft: yes, but that is Brett's step, not part of this PR. Q2 mailbox: brett@ (the scheduler script already reads it); Phase 2. Q3 run the prompt once by hand before switching the import on: yes. Q4 cap 5 a day: built. Q5 delete the blocked snapshot trigger once the new prompt reads VENTURES.md from GitHub: not touched.

Companion actions included: C2 no cron; C3 every failure path reports and says which email; C4 the state write is read back; C5 fail-closed (an unreadable state or Config stops the import, nothing is filed); C9 GATED; C10 files through the one existing `opsQueueScoutSubmit`; C11 nothing calls the route until Phase 2 exists; C12 no existing rows touched; C15 0 SMS, 0 AI.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261219-queue-255-gemini-import]** Gemini Scout import route (Hub side). Regression rules:
1. **The Scheduler_Token may call exactly three things**: POST `/cron/run`, GET `/cron/status`, POST `/ops-queue/gemini-import`. Both `schedTokenOk` and `schedAuthCheck` carry the list; keep them in step.
2. **Rows are only ever `proposed`** (via `opsQueueScoutSubmit`); nothing in the email can set status, risk class or approver, and the tag is never COPY.
3. **No quiet drops**: refused, SKIP and over-cap items are named in the response and the stored `last` result.
4. **An unreadable state is an error, never empty** (an empty reading would lift the daily cap).
5. **A message id is imported once.** The id is stored only after the rows are filed and the state reads back.
Tests: `test/gemini-scout-import.test.mjs`.
