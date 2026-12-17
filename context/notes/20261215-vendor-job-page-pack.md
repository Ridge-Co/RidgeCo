# Context Pack: Vendor job page rework (one top-to-bottom job screen) — Dec 15 2026

Risk: **GATED** (vendor-facing, touches complete/bill flow). Shapes: `ui` `role` `photo` `money-adjacent`. Size: M-L. Status: goals and first-round decisions approved by Brett Dec 15; open-source research and code read still to do before approaches. Must ship before the Tracked Service Items P2 gate (`context/notes/20261215-tracked-service-items-pack.md`). Mirror: project `claude/vendor-job-page-context-pack-dec15.md`.

## Goal and why
Vendors open a job and know what's expected from start to finish without effort. The portal is still not user-friendly despite earlier reworks: a recent job came back with no before/after photos, no description and no checklist progress. Checklist items are becoming required, so they must be visibly required, visibly separate from the WO description, and clearly part of the job. Framing is not "you won't get paid": a visit should cover more than the one fix, adding real value for the customer (not padding the bill).

## Decisions (stated Dec 15)
- V1 One scrolling page: What to do -> Contact & access -> Schedule / Start job -> Before photos -> "Also on this visit" items -> After photos -> Notes -> Time log (optional) -> Mark complete (shows what's missing) -> Invoice at the bottom (unlocks after complete).
- V2 Item section wording: "Also on this visit: part of this job. Mark each one Done, or tell us why." Sticky "3 of 9 done" counter. No pay language.
- V3 Start job asks for before photos (skippable only with a reason); after photos required to complete.
- V4 Rollout per vendor via the existing Config switch, two vendors first (one Spanish), then the rest.
- V5 Research free open-source UI options (no build step, works in the existing single-file pages) and bring 2-3 with real examples before building anything from them.
- Time tracking: vendors can log time per visit (e.g. information-gathering visit, then a return day). Must read as optional and helpful, saves immediately, feeds the invoice when the job is done. Reuse the vendor invoice v2 Job Log, do not build a new one.
- Spanish on everything vendor-facing, always.
- From tracked items: vendors tick / give reasons only; "no photo + reason" allowed, Brett then approves as-is or sends back.

## Exists already
vendor.html (job cards, Phase 1a home list, `checklistGate`, `persistChecklist`), `vendor-job-order.js`, `vendor-i18n.js`, vendor invoice v2 (Worker PR 684 merged Dec 3; screen PR status to check), background uploads, After_Photo_Skip.

## Pre-build gate
Planning pack only (no code in this PR). Shapes for the build: `ui` `role` `photo` `money-adjacent`; GATED. The gate walk is done in the build brief once an approach is chosen.

## Open
Open-source options and approaches; whether invoice v2 screens are live for any vendor.
