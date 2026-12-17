# Agent permission hardening (queue #161 fixes) — Dec 12 2026 — PR into main, head `queue-161-agent-permissions`, merged: no (GATED, waiting for Brett)
## CURRENT
Applies the three REAL findings from the Dec 5 agentshield scan (report: brett332/data `ops/build-reports/agentshield-scan-2026-12-05.md`) to `.claude/settings.json` and nothing else: (1) `Bash(curl:*)` narrowed to the staging Worker address; (2) `Bash(node:*)` replaced by `node --check`, `node --test`, `node scripts/`; (3) a new deny list: force push (two spellings) and `Read(.env*)`. New `test/agent-permissions.test.mjs` pins all three.
NOT done on purpose: the CLAUDE.md injection sentence (Brett's file, advisory only), PreToolUse hooks (noise per the report), main branch protection check on GitHub (not checked from this run).
Verified: JSON parses, new test 7/7, full suite (see PR body). NOT verified: that the Claude Code permission syntax `Bash(curl <url>:*)` matches in a live session (permission rules are matched by the tool, not testable from here). If a curl to the staging host asks for approval, loosen that one rule.
## Pre-build gate
Shapes: `config` `write`. Not a feature with screens, records or texts, so most items do not apply; the ones that do:
- B15 History: git history is the history. N: no separate log.
- C9 Risk: GATED (permissions). The PR stays open for Brett; this run never merges it.
- C3 Silent-failure line in the PR body: nothing runs, no catch added.
- Autonomy: AUTONOMY_GUARDRAILS_v1.0.md is not touched and is not loosened by this change (it only tightens).
Defaults taken: curl narrowed to staging only (CLAUDE.md line 97 is the one place curl is required); prod access stays on GH Broker; `git push:*` allow rule left in place because the ask rules for main still win and a force push is now denied.
Companion actions included: test pinning the three lines; rollback = revert this file.
## Late requests
None yet.
## FEATURE_LOG
**[FL-20261212-queue-161-agent-permissions]** `.claude/settings.json` tightened: curl staging-only, node limited to check/test/scripts, deny force push and .env reads. Regression rule: never add `Bash(curl:*)`, `Bash(node:*)` or remove the deny list without Brett. Test: `test/agent-permissions.test.mjs`.
