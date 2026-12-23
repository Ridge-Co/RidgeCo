# Plate reader follow-ups after the live WO-1308 run — Dec 21 2026 — PR into main, head `fix/plate-reader-followups`, merged: no

## CURRENT
Two fixes found by the first live run (WO-1308, after #800 merged):
1. A checklist slot whose photo WAS found but held (the HVAC filter size, held because no furnace is on file) was also listed as
   "HVAC filter size: no photo found". Now a held photo of that kind keeps the slot off the missing list (it is on the held list).
   The open `Plate_Missing` row already written for WO-1308's filter needs one Dismiss on Plates to review.
2. The empty state said "read by themselves when the job is marked Complete", which is wrong for jobs finished before Dec 21 2026
   (those are the backfill's or the button's). Reworded.
Tests: `test/plate-reader.test.mjs` +1 check (69).

## Pre-build gate
Shapes: `list` `ui`. Small wording + one filter on an existing list; no new write path, no money, no texts.

## Late requests
None.

## FEATURE_LOG
**[FL-20261221-plate-reader]** rule 9: a slot with a found-but-held photo is never listed as "no photo found".
