# Plate photos -> reader -> equipment registry, with a blind kind cross-check — Dec 21 2026 — PR into main, head `feat/plate-reader-registry` (cut from main tip 467a6bb, rebased onto 2810883), merged: no

## CURRENT
**Status: built, unit-tested (648/648 files green after review fixes, new `test/plate-reader.test.mjs` 62 checks), GATED: Brett merges.** Brief: Project doc
`claude/plate-reader-to-registry-brief-dec21.md`. Claim W-9.

What it does:
- **Button:** every WO in the Hub gets an "Appliance plates" card (under the warranty notice) with **Read plates from this job**. It runs the pipeline
  on every image Attachment of the WO (before, after, receipts; any vendor) in budgeted slices (6 photos per call, the page keeps calling until done)
  and lists every photo in exactly one group: saved, saved under the right appliance (corrected), already on file, held for review, still missing,
  waiting (cap / AI pause / read but waiting for the rest), could not be read, not a plate (collapsed, thumbnails, **Read this one** per photo).
- **Automatic:** every `plate_read_drain` tick (SCHED_JOBS interval 14 min + HubScheduler.gs row, no cron) first queues each WO that is Complete or
  later, finished on or after Config `plate_read_since` (default 2026-12-21), with no queue row yet: one `Plate_Read_Queue` row per WO, ever
  (Pending Invoice / Invoiced never re-queue; older jobs are the backfill's). **Changed from the brief on purpose (review, Dec 21):** the brief said the
  status-change path adds the row; a hook in `updateWOFields` added ~8-10 outbound calls to every Complete save, including the vendor-bill and invoice
  paths that already sit near Cloudflare's per-request limit (staging hit that limit today). The sweep costs one cached Work_Orders read per tick and
  queues within ~15 minutes. `fiPublish` still queues `FI:<inspection id>` inline (not a money path). The scheduler's run state is what `/cron/status`
  watches for overdue (the heartbeat). A queue row is done only when every photo has an outcome; errors count an attempt, 3 = `failed` (shown);
  the daily cap and an AI pause never count. Config `plate_read_auto = FALSE` turns the automatic part off (button still works).
- **Spend cap:** Config `plate_read_daily_cap` (default 60) paid REASON reads per Eastern day, button + scheduler together, counted from `Plate_Reads`
  (`Paid`, `Day`). Over the cap the photo is `deferred` and the WO result + drain status say "continues tomorrow". Gemini is not capped.
- **Pre-filter:** CHEAP Gemini, JSON `{label, kind}` (FI_EQUIP_KINDS keys + `hvac_filter` + `unknown`). New `routeAI` flag `noEscalate` keeps it on
  CHEAP (a bad answer is a retry, never a silent paid Sonnet call); `callGemini` now sends an Anthropic-shape image block as `inline_data` (every
  earlier media caller is REASON/pinned, so nothing else changes).
- **Blind read:** the paid reader is `assetReadNameplate` called with NO kind, so its prompt has no "This is a ..." line. The prompt text is untouched
  (the pin test still passes). It now also returns `read: {readable, kind, filter_size}` (raw, before normalizing) so a filter edge can be judged.
- **Confident (the only threshold):** pre-filter kind == reader kind, both named with no hint, AND the reader returned a model or a serial. Filter:
  pre-filter said `hvac_filter` AND the reader returned a filter size. Anything else is held (`kinds_disagree`, `unreadable`, `no_model_serial`, `no_filter_size`).
- **Cross-check:** expected kinds from checklist lines that ask for a label photo/record (`PLATE_INTENT_RE`), kinds from the existing
  `assetKindsForText` (no second map); a filter line expects `hvac_filter`; "hvac" alone expects any HVAC kind. Matches save; a confident plate that
  matches no slot while a slot is unfilled is saved under its real kind with `Kind_Corrected_From = <expected>` and the slot stays missing; no slots =
  save as read. A correction is claimed only when it is unambiguous (exactly one unfilled appliance slot and exactly one unmatched appliance plate);
  otherwise extra plates save as read and the slots stay missing. Decisions wait until no photo of the job is pending, so a correction is never decided while the right plate is waiting on the cap.
  Inspection photos are bound to their own equipment card (the card is the slot).
- **Save:** through `assetSave` (new internal 3rd arg, never from HTTP: source `wo_photo_ocr` / `inspection_ocr`, `Confirmed_By auto-check`, only the
  link columns). 409 duplicate = "already on file" + `Last_Seen_At/Last_Seen_WO_ID` on the existing row. Same unit+kind, different serial = new row +
  a replacement question (`Plate_Reads.Review_Kind replacement`); the old row is never touched until Brett taps Yes. Filter: fills `Filter_Size` on the
  unit's ONE active HVAC row only when blank; none / several / a different size = held. WO with no unit on a multi-unit property = held "which unit?";
  single-unit property = that unit; no unit rows = property level.
- **New registry columns** (ensureColumns, appended): `Source_WO_ID, Read_Confidence, Kind_Corrected_From, Last_Seen_At, Last_Seen_WO_ID,
  Source_Inspection_ID, Deactivated_At, Deactivated_Reason`.
- **Review ("Plates to review", on the Replacement Outlook page):** held readings with kind / unit / brand / model / serial / year / filter fields and
  Save to registry or Not a plate; replacement Yes / No; plates still missing (Dismiss); filed under another appliance in the last 30 days (photo
  links); saved from plate photos with **Remove from registry** (needs a reason; Active FALSE + reason, never deleted; telemetry is the audit trail).
- **Missing plates persist** in `Plate_Missing` per property + unit until a later save of that kind closes them (`filled`) or Brett dismisses them.
- **HEIC:** brief option (a): `files.get?fields=thumbnailLink`, `=s1600`, fetched with the service-account token (then without it for a shared photo).
  No preview = `cant_read` "can't read this photo type yet", shown and counted, never silent. JPEG/PNG/WebP under 4.5 MB are read as is.
- **Backfill:** `POST /plates/backfill {mode:'preview', days:120}` runs only the pre-filter (budgeted, press again until `remaining` is 0) and returns
  photo count, plate candidates and the estimated paid cost (~$0.012 a read). `{mode:'apply', confirm:true}` queues the jobs, WO-1308 first; the
  daily cap still governs spend.
- **Decision Inbox:** the Hub has no write access to the inbox (same decision as idea_mint, Dec 4). `GET /plates/decisions` (admin and the prod
  read-only token) returns the cards in inbox words: each replacement, one batch card for held plates, a weekly auto-correction digest, failed jobs.
  A session (or a scheduled task, if Brett wants one) files them.

**Staging (twins #801-#804):** WO-1308's real photos attached to a TEST job (WO-1218 on staging). HEIC read through Drive's preview: YES (fridge, washer,
dryer, filter plates all read from .heic). Fixes found on staging: missing registry tab, Cloudflare subrequest limit (now a per-request budget,
~2 photos per call), receipt Drive 404 (now final "cannot open"), over-eager corrections (now only when unambiguous). **NOT verified:** the live
WO-1308 run (after merge). Known accepted limit: two identical appliances with no readable serial at one unit merge into one row ("same model already on file").
Re-reading a photo on the same day counts once toward the cap.

**After merge (Claude):** paste the HubScheduler.gs row; run WO-1308 live and report saved / corrected / held / missing; run the backfill preview and
put the cost card in the Decision Inbox.

## Pre-build gate
Shapes: `photo` `record` `list` `job` `endpoint` `ui` `write` `external`. The brief answered the open questions; defaults taken for the rest.
- B1 Edit after create: Y (review save; registry rows are edited where they were before). Auto rows are undone, not edited, from this screen.
- B5 Undo: Y, "Remove from registry" = Active FALSE + reason, never deleted.
- B9 Who hears: nobody is texted (C1). Brett sees the WO card, the review list, Needs Attention (P2 `plate_read_drain` / telemetry `plate_read`) and `/plates/decisions`.
- B16 Bulk: N. One held reading at a time; the backfill is the bulk path.
- B17 Duplicates: Y (assetFindDuplicate + one queue row per WO + one Plate_Reads row per photo; re-run makes zero rows and zero AI calls).
- B19 Preview first: Y for the backfill (preview + cost before apply).
- B20 Voice: N (typed fields only).
- B21/B22 Photos: Y, every photo is listed in one group; not-a-plate stays visible with a one-tap re-read.
- B24 Who sees which file: admin only. Thumbnails use the Drive thumbnail of the job photo (already anyone-with-link); receipts are not shared, so their thumbnail may be blank.
- B26 Spanish: n/a (Hub only).
- B27 Where else he looks: Decision Inbox needs a session (Hub has no inbox write access): N for automatic cards.
- B31 Settings: `plate_read_daily_cap`, `plate_read_auto` in Config; 6 photos per call, 45 s budget, 3 attempts are constants.
- C6 / C7: no cost, price or tenant data in any new row; nothing reaches a portal.
- C15 Cost: CHEAP pre-filter on every photo (uncapped, about $0.0005); REASON only inside the cap.
- D1/D2: three isolated tabs written in one append / one batchUpdate + one verify read each; assetSave does its own reads per saved plate.
- D3: 6 photos per call (about 4 outbound calls each) keeps a request under ~50.
- D10: SCHED_JOBS entry + JOBS row; the row must be pasted into Apps Script after merge (the Hub job runs on its default 14-minute slot until then).
Companion actions included: undo with reason, replacement yes/no, missing list, review list with unit picker, backfill preview with cost, telemetry on every failure, staging token limited to TEST- work orders.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261221-plate-reader]** Plate photos -> registry. Regression rules:
1. **The paid reader is always called blind** (`assetReadNameplate` with no `kind`). Never pass the expected kind; it biases a dishwasher plate into a range.
2. **Confident has one meaning** (pre-filter kind == reader kind, no hint, + model or serial; filter: hvac_filter + a size). Nothing else saves automatically.
3. **Never deactivate or overwrite an existing registry row automatically.** Only `Last_Seen_*` and a BLANK `Filter_Size` are written to an old row; `Active` changes only on Brett's tap.
4. **Never guess a unit** on a multi-unit property.
5. **The pre-filter stays CHEAP** (`noEscalate`); paid reads stay inside `plate_read_daily_cap`.
6. **A queue row is done only when every photo has an outcome**; decisions wait until nothing of the job is pending.
7. **One queue row per WO, ever**; the drain's sweep queues it (never the status save: no extra calls on money paths).
8. No cron; no texts; no cost or price columns (the rows will feed the owner portal later, P5, which must decide whether serials and plate photos are shown).
Tests: `test/plate-reader.test.mjs` (plus re-pinned counts in `test/scheduler.test.mjs`, `test/no-cron-anywhere.test.mjs`, `test/property-ref-registry.test.mjs`).
