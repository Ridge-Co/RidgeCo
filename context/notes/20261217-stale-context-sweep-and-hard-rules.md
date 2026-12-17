# Stale-context sweep spec, 3 CLAUDE.md rules, hard deny/ask rules — 2026-12-17 — PR into main, head `fix/stale-context-sweep-and-hard-rules` (cut from main tip b567acf)
## CURRENT
Docs and settings only; no worker.js / html / apps-script change, nothing to verify on staging.
- New `context/STALE_CONTEXT_SWEEP_v1.0.md`: report-only sweep run inside the weekly improve-system review (history check, independent checker, conflicts listed for Brett, archive not delete).
- `CLAUDE.md`: new section "Source of truth and scope" with 3 rules (live code/data beat docs and mismatches get reported; leave unasked things alone and log them; check new asks against existing briefs/queue first).
- `.claude/settings.json`: deny `wrangler` CLI (PAT-004); ask before editing the two portal-money firewall tests and `wrangler.toml`. Ask (not deny) so a legitimate strengthening edit is still possible with Brett's yes; in an unattended run it stops and surfaces instead of proceeding.
Source: Continuous Improvement doc `claude/video-review-4-videos-dec17.md` (items 1 and 3), approved by Brett Dec 17 2026.
Not done here: wiring the sweep into the Sunday scheduled task prompt (done separately via update_trigger), `/doctor prompt-audit` run (queued).
## Pre-build gate
Shape: docs/config only (no worker.js, html, apps-script, Sheet, QB, texts, logins or schedule change). Walked the always-on standing parameters: none apply beyond "nothing fails silently" (the sweep reports found/confirmed/dropped counts every run) and "no cron" (no new schedule; runs inside the existing Sunday review task). Nothing overridden.
## Late requests
None yet.
## FEATURE_LOG
**[FL-20261217-stale-context-sweep]** Stale context is a measured cost (Google, Nov 2026). The sweep is report-only and must never weaken money/QB/PII/login/customer-text/no-silent-failure rules. Harness rules: `Bash(wrangler:*)` is denied in `.claude/settings.json`; edits to `test/portal-money-firewall.test.mjs`, `test/external-money-strip.test.mjs` and `wrangler.toml` require approval. Do not remove these rules without Brett's yes.
