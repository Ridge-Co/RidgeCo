# Queue #426: a test that keeps the Dec 14 session-loading rules from coming back — Dec 28 2026 — PR into main, head `queue-426-loading-rules-test` (cut from main tip 3c81344), merged: no

## CURRENT
**Status: built by the nightly runner, tests green on the branch head, waiting for Brett's tap (SAFE class by the risk check if it answers SAFE; see the PR).**

- New `test/session-loading-rules.test.mjs`: 31 checks. It reads only `context/SESSION_EFFICIENCY_PROTOCOL_v1.0.md` (Rule 1, Rule 3), the `CLAUDE.md` "load context" block and the `context/CURRENT.md` ALWAYS-LOAD table.
- It pins: FEATURE_LOG and CREDENTIALS_MAP are not on the read-every-session list; FEATURE_LOG is grep-only; Rule 3 has no live turn-count checkpoint; CLAUDE.md says "Read only its ALWAYS-LOAD set" and "never read it whole"; the CURRENT.md FEATURE_LOG row says grep and "do not read whole".
- It fails loudly (not silently passes) when any of the four sections is renamed or empty.
- Seven planted regressions run inside the test on in-memory broken copies (FEATURE_LOG added to the always list, CREDENTIALS_MAP added, turn-count rule restored, "Read every file it lists" restored, CURRENT.md row loosened, two renamed headings). Each must turn the right check red.
- No worker.js, HTML, Sheet, Config or workflow change.

**Not done (left for a live session, by choice or by tool limits):**
- brett-context and test-verified-builds skill rewording cards (b, c in the brief): no propose_skills tool in a scheduled run; the exact old/new text is in the brief section 6 step 5.
- Runner and blitz prompt check (d): `list_triggers` pages are too large to read the two prompts in a run. The nightly prompt itself states no clock time or hard stop (only "up to 5 rows"); the blitz prompt states a 45-minute no-new-row rule. No Decision Inbox card filed by this run.
- `/doctor prompt-audit` and SEP Rule 6 measurement: not buildable now (sessions do not post telemetry yet).

## Pre-build gate
Shapes: none of the 13 (tests and docs only: no record, list, schedule, message, money, doc, photo, ui, endpoint, job, external, role or write). Standing parameters C1-C17: n/a, nothing the Hub does at run time changes.
Items that are N: none that apply. Defaults taken (brief section 7): Q1 strip the dated Dec 14 parenthetical in Rule 3 before matching turn counts; Q2 no CLAUDE.md edit (the test header explains the why); Q3 no new queue row for Rule 6 measurement; Q4 no card, since the prompt list could not be read.
Companion actions included: planted-regression checks inside the test; loud failure on a renamed heading; header comment saying that loosening needs Brett.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261228-queue-426]** Session loading rules test. `test/session-loading-rules.test.mjs` pins the Dec 14 2026 harness-audit rules (PR #736): the read-every-session list in SEP Rule 1 never names FEATURE_LOG or CREDENTIALS_MAP; Rule 3 never checkpoints on a turn count; CLAUDE.md and CURRENT.md keep "Read only its ALWAYS-LOAD set" and FEATURE_LOG grep-only. Regression rules: 1. When the test goes red after an honest edit, reword the edit; do not delete or loosen the test without Brett. 2. A renamed heading in the four sections fails the test on purpose. Tests: `test/session-loading-rules.test.mjs`.
