# Repo-wide secret scan (queue #375) — Jan 2 2027 — PR into main, head `queue-375-secret-scan` (cut from main tip 121054d), merged: no
## CURRENT
**Status: built and tested, waiting for Brett's merge decision (SAFE class: a script, a test and one CLAUDE.md line; nothing deployed).**

- PR -> `main` (the PR's own base field; number is on the PR). Head `queue-375-secret-scan`, cut from main tip 121054d. No staging twin: nothing runs against a Worker. BUILD_VERSION untouched. No temp or nudge commits on staging.
- New `scripts/secret-scan.mjs`: walks every text file in the repo (skips `.git/`, `node_modules/`, `context/index-out/`, binary files, files over 5 MB) and fails on a real-looking GitHub, Anthropic, OpenAI-style, Google API, AWS, Slack or Twilio API key, or a private key with a body of 200+ characters. Exit 0 pass, 1 finding, 2 the scanner itself broke (unreadable root).
- A finding prints file, line and kind, and only the first 4 characters plus the length of the value (the CI log of a public repo is public).
- A line is exempt only with `secret-scan-ok: <3+ word reason>`; a shorter reason is itself a finding.
- New `test/secret-scan.test.mjs` (44 checks, runs inside the normal `node --test test/*.test.mjs` step): one positive per pattern (fixtures built by concatenation, so the file holds no literal token), negatives (short `ghp_` text, PEM format-check strings, base64 runs), exemption cases, temp-copy plant test (exit 1, names file and line, skipped folders not scanned, no run of 20 fixture characters in the output), unreadable root = exit 2, and the real repo = 0 findings.
- CLAUDE.md: one line added as item 8 of the silent-failure list. `test/bug-class-tripwires.test.mjs` is untouched; its worker.js credential ratchets stay at baseline 0.
- Not verified: a true finding on main cannot be shown (main has 0); the suite's wall time impact is about 0.2 s here.
- Brief defaults taken: scan `test/` too (yes); private repo brett332/data not scanned (follow-up row if wanted); fail CI rather than warn. The row proposed adopting agentic-radar: not adopted (not a secret scanner; no downloaded third-party code in an unattended run).

## Pre-build gate
Shapes: `tooling` (test and script only; none of the product shapes record, list, ui, endpoint, job, external, write apply). Scheduled run, nobody to ask: every item took its default or the safer option.

Items that are N or not applicable:
- B27 Where else will he look: N. A finding shows only in the unit-test run and `node scripts/secret-scan.mjs`; there is no Hub page or alert.
- B31 Settings, not constants: N. Patterns, 5 MB cap and the 200-character key-body rule are constants in the script.
- C2 No cron: n-a, no scheduled work, no workflow file added.
- C6 Owners, C7 private data: n-a; the scan reads the public repo only and never prints a value.
- C9 GATED class: no (no money, QuickBooks, PII, auth, schema or write allow-list change).
- C11, C12, C13, C15, C16, C17: n-a (no switch, no existing data, no columns, no SMS or AI cost, no live-data repair). C13: Brett has no step after merge.

Defaults taken: the three brief questions above. Companion actions included: exit 2 on the scanner's own failure (C3/C5: fails closed), value never printed, exemption needs a reason, CLAUDE.md line so sessions run it before docs/skills/prompts PRs.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20270102-secret-scan]** Repo-wide secret scan. `scripts/secret-scan.mjs` + `test/secret-scan.test.mjs`. Regression rules:
1. **Never print a matched value**: first 4 characters and the length only.
2. **A finding is never exempted to get green**: rotate the value. `secret-scan-ok:` needs a 3+ word reason and is for fixtures and format strings only.
3. **Narrow a too-wide pattern, never add a blanket folder skip.** The 200-character key-body rule and exact key lengths keep fixtures out.
4. **The scanner must not swallow errors**: an unreadable root is exit 2.
5. Test fixtures are built by concatenation; never paste a literal token into a test.
Tests: `test/secret-scan.test.mjs`.
