# 2026-12-14 — Harness audit (Anthropic "unhobbling agent harnesses", Dec 8 2026)

## CURRENT
Docs-only PR. Brett asked for an audit of his skills, context loading and build pipeline against the Chase AI short
"10 Ways You're Making Claude Code Worse", which summarizes Anthropic's claude.dev post "unhobbling-agent-harnesses"
(Lance Martin, Dec 8 2026). Full findings: Continuous Improvement project `claude/harness-audit-unhobbling-dec14.md`.

Changed here:
- `SESSION_EFFICIENCY_PROTOCOL_v1.0.md` Rule 1: FEATURE_LOG (about 900 KB) and CREDENTIALS_MAP moved out of the
  read-every-session list (grep-only / on demand). The old list contradicted CURRENT.md and brett-context, and SEP wins
  on loading.
- SEP Rule 3: checkpoint at phase boundaries or real context weight, not every 15-20 turns.
- `CLAUDE.md`: "Read every file it lists" replaced with "read only its ALWAYS-LOAD set; grep the rest".

Companion changes outside this repo: skill edit proposals (brett-flow, brett-intake, test-verified-builds) and a
brett332/data PR archiving old Decision Inbox cards.

## Pre-build gate
Shape: docs only. No code, money, texts, logins or customer-facing words. SAFE. Standing parameters: n/a (no runtime change).

## Late requests
None yet.

## FEATURE_LOG
- Rule: FEATURE_LOG.md is grep-only in every loading doc (CURRENT, SEP, CLAUDE.md, brett-context). Never list it as
  read-every-session again.
- Rule: checkpoints are triggered by phase boundaries or real context weight, never by a turn count.
