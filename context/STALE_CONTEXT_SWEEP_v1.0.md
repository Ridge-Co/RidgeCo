# STALE CONTEXT SWEEP v1.0 (Dec 17 2026)

**Why:** Google measured agents chasing stale notes in code: sessions that went on an unrequested side quest took about 70% more steps and 77% more tokens (Google Developers Blog, "Agent Distraction", Nov 6 2026; measured on bug-linked TODO comments). Brett's setup has the same build-up in docs and memory. Examples found Dec 17 2026: two different Sheets service accounts named in CLAUDE.md vs project memory; memory still naming the retired `gemini-2.5-flash-lite` CHEAP tier; two duplicate pairs of memory files; CONTINUOUS_IMPROVEMENT_STRATEGY v1.0/v1.1/v1.2 side by side. Source review: Continuous Improvement doc `claude/video-review-4-videos-dec17.md`.

**Where it runs:** inside the existing weekly improve-system review (the Sunday scheduled task), as part of its "hygiene (report only)" section. No new scheduled task. A live `improve-system` session may run it deeper (memory and project docs are only readable there).

## Scope
1. `CLAUDE.md` and `context/*.md` in Ridge-Co/RidgeCo (skip `FEATURE_LOG.md` and `notes/`; grep them only as history).
2. Skills in `.claude/skills/` and the skills Brett uses in chat (live pass only).
3. Continuous Improvement project docs and project memory files (live pass only).
4. Code comments in `worker.js`, `*.html`, `apps-script/**`: `TODO`, `FIXME`, and any comment naming a `B-<n>`, `Q-<n>`, `D-<n>` or `WO-<n>` id. Check each id's status in BACKLOG.md / Ops_Build_Queue / the Decision Inbox.
5. brett332/data: `CREDENTIALS_MAP.md`, `business-context/`, `ops/` files the scheduled tasks read.

## What counts as a finding
- **Stale fact:** a doc says X; the live code, deployed Worker (`workers_get_worker_code`), Sheet or a newer note says Y.
- **Done/dropped pointer:** a TODO or doc line pointing to a B/Q/D item that is done, dropped or superseded.
- **Duplicate:** two files covering the same subject (say which one is newer and more complete).
- **Superseded version:** an older `_vX.Y` doc kept beside a newer one with no "superseded by" line.
- **Conflict:** two current sources disagree and nothing shows which is right (e.g. a memory line vs a CLAUDE.md line). List these separately for Brett; never auto-pick.

## Rules (copied from Google's cleaner, which reached 95%+ reviewer acceptance)
1. **History check before calling anything stale.** Look at git log for the file and the code it describes, the notes folder, and FEATURE_LOG (grep). A line that warns about a past bug ("don't remove this or X comes back") is NOT stale just because the bug is fixed.
2. **Independent checker.** Hand each finding as a bare claim ("file F line L says X; current truth is Y, evidence E") to a fresh subagent that has not seen the sweep's reasoning. Drop anything it cannot confirm from the evidence.
3. **No proof, no finding.** Leave it alone.
4. **Report only.** The sweep never edits, deletes or archives. Each surviving finding becomes an item on the weekly review card with the exact old text, the proposed fix (edit / archive / mark superseded), and the evidence link. Brett's yes applies it through the normal improve-system Mode B path.
5. **Archive, don't delete.** An approved archive moves the file under `context/archive/` (repo) with a one-line pointer left behind, the way the old CURRENT.md log moved to branch `archive/current-md-history`.
6. **Never weaken a money, QuickBooks, personal-data, login, customer-text or no-silent-failure rule**, even if it looks stale. Flag it instead.
7. Cap: at most 15 findings per weekly card, highest-impact first (rules that load every session > docs read on demand > code comments).

## Output
A `## Stale context` section in the weekly review file (`brett332/data ops/improve-system-reviews/<date>.md`) and the items on that week's single Decision Inbox card. Also record counts (found / confirmed by checker / dropped) so the hit rate can be tracked.
