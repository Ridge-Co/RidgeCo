# Later plan: pieces of Matt Pocock's agent-team system (Brett, Dec 21 2026; queue #510 Part B)

Source: Continuous Improvement project doc `claude/merge-danger-and-retro-brief-dec21.md` (Part B, approved Dec 21 2026), from the review
`claude/video-review-pocock-agent-teams-dec21.md` of Austin Marchese's video on Matt Pocock's system (https://youtu.be/yPPsXlVRdKM).
Pocock's public skills repo: https://github.com/mattpocock/skills (no licence is stated in its README: take ideas, not text).

Nothing here is built. Each item becomes its own brief and queue row when its trigger is met. The weekly improve-system run checks each trigger
and writes one line per item in its review doc: "trigger met / not met, because [evidence]". A met trigger goes on the weekly card as a yes/no
"write the brief for [item]".

| # | Piece (from Pocock's system) | What it would do for Brett | Trigger to start | First step when triggered |
|---|---|---|---|---|
| B1 | Vertical-slice tickets with blockers (`to-tickets`) | A Large brief is split into small slices, each with its own claim and PR, each listing which slices it waits for. Smaller PRs, easier merges, less rebase trouble. | Part A has run 2 weeks, AND an L-size brief is next in the queue. | Add a `blocked_by` field to Ops_Build_Queue rows (Sheet schema change = GATED, Brett's go), and a "Slices" section in brett-brief for L briefs. Pilot on one L brief. |
| B2 | Glossary / shared language (`grill-with-docs`, `wait-what`) | One file of Brett's terms (work order, scope proposal, helper vendor, D list, claim, etc.) that every session uses, so Claude and Brett mean the same thing. It also fixes the open "one fact in one place" gap (same rule written two ways, duplicate memory files). | The next improve-system run finds a term confusion or a contradicting rule, OR Brett asks. | `context/GLOSSARY.md` built from CLAUDE.md, PRE_BUILD_GATE and memory; the hygiene sweep flags duplicates (home-box vs home-overnight-runner, portal-access vs portal-login tracking memory files). |
| B3 | Codebase architecture scan (`improve-codebase-architecture`) | Finds where worker.js (now about 5.1 MB) and index.html (about 1.5 MB) can be split into smaller modules safely. This is the step before B4. | After B1 pilot, or when pr-touches shows repeated conflicts in the same worker.js area. | Run it read-only as part of the hindsight review; output a split plan, no code moves. Each split is its own GATED brief. |
| B4 | Parallel agent teams (`implement-spec`: parallel workers in separate worktrees, merger agent) | Several builds at once without Brett coordinating. | Only after B3 splits the biggest files AND pr-touches/claims show low conflict rates for 4 weeks. Pocock's own guide warns that separate worktrees don't stop conflicting edits to shared files, which is exactly the current risk. | Pilot with 2 workers on disjoint files only, behind the claims system. |
| B5 | Software Factory (event-triggered runs on CI) | Already mostly covered by the nightly runner + build blitz. Only the "bounded rework after review" idea is new. | When the runner's review step keeps bouncing the same PRs. | Compare to the runner flow; adopt only the rework cap if it helps. |

Already covered, no action: grill-me (brett-intake), to-spec (brett-brief), code-review (ridgeco-validate), tdd (test-verified-builds), handoff
(brett-closeout), to-questionnaire (Decision Inbox), Chief of Staff (planned Dec 12, `claude/chief-of-staff-video-deep-dive-dec12.md`).
