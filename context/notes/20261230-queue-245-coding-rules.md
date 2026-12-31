# Queue #245: short coding rules for agent-built changes (nightly run, Dec 30 2026)

What changes: one new subsection "### How to change code (agent rules)" with 6 one-line bullets inside "## Workflow: PLAN first, then implement" in CLAUDE.md. Docs only.

Source: the Karpathy-style guideline file (forrestchang/andrej-karpathy-skills) could not be fetched in this run (WebFetch error), so the rules were written from the four headings in the brief (state assumptions, simplest change, touch only what is needed, define how you will check it) plus two from the brief's draft list (match file style, stop when the diff outgrows the row size). No outside text was copied.

## Pre-build gate
Shapes: none apply (documentation only: no record, list, schedule, message, money, doc, photo, ui, endpoint, job, external, role or write).
Items that are N: none. Standing parameters C1-C17: n/a for a docs change (no code, no secret, no cron, no screen).
Defaults taken: Q1 CLAUDE.md subsection (always loaded); Q2 not added to the playbook repo. First bullet says "ask, or in an unattended run take the brief's default", so it does not contradict PAT-025 (ask first) for scheduled runs.
Companion actions included: undo (revert the PR; nothing else changes).

## Late requests
None yet.
