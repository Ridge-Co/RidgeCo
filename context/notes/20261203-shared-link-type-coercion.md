# Shared WO link: refuse a cost document instead of relabelling it `other` (Dec 3 2026)

Branch `fix/shared-link-type-coercion`, PR into `main`. Claim `W-1`. **GATED — Brett merges.**

## CURRENT

`woSharedUploadSession` and `woSharedLogAttachment` (the public, view-token-gated doors behind
`wo.html`) coerced any `file_type` outside their allow-list to `'other'`. Their own comment says
vendors "cannot post internal bill/invoice docs through this door" — the relabel was meant to be
the refusal. It wasn't:

- `'other'` is not `invoice`/`bill`, so it skipped `createUploadSession`'s internal-folder branch
  and fell through to the **customer-facing WO folder**.
- `'other'` is not in `NON_SHARE_FILE_TYPES`, so `logAttachment` also gave the file **its own
  anyone-with-link permission**.
- `qbSendInvoice` puts that folder's URL on the customer's QuickBooks invoice memo.

So the code that intended to hide a vendor invoice published it, with Ridge Co's cost on it.
WO-1253 class.

**Now:** an unrecognised type is refused with `400 file_type_not_allowed` and a plain-English
message. `'other'` is dropped from both allow-lists — no page sends it, and a catch-all type must
not be accepted at a public door that shares what it stores. Validation moved ahead of the two
Sheets reads, so a refusal costs no read quota.

Also in this PR:
- `owner-submit.html` sent the field name `type`, which `handlePhotoUploadClean` ignores, so every
  owner upload defaulted to `photo` regardless. It now sends `file_type: 'photo'` — the same
  behaviour, said out loud, so nobody later "fixes" the field name into passing `'other'` through.
- `wo.html` discarded the upload error, showing only a warning triangle and the filename. It now
  shows the server's message, so a vendor who tries to attach an invoice is told where to send it.

**Live-data audit, read-only, before the change.** `Attachments` tab, 1258 rows: **zero rows typed
`other`**; all four real vendor invoices (IDs 407, 587, 588, 589) correctly typed `invoice`; zero
PDFs typed `photo`; `Uploaded_By` blank on all 1244 real rows, so the owner-submit mistyping has no
footprint either. **Both bugs were possible but never fired.** One tidiness item, not exposure:
ID 287 (WO-1136) is `931_St_Paul_Scope_of_Work.pdf` typed `before` — a scope carries no prices, so
it is not a leak, but it is a PDF in a photo slot.

## Pre-build gate

Shapes: `endpoint` `write` `photo` `role` `ui`. (Not `money` — no money maths; not `message` — no
sends; not `schedule`, not `doc`.) Standing parameters C1–C17 walked.

Items answered **N**, or where Brett's default was overridden:

- **B18 Warn, don't block → N, deliberately a hard block.** The default is a warning "unless it
  protects money, privacy or a wrong customer send". This protects exactly those, so a 400 refusal
  is correct here.
- **B24 Photos: who may see which file → Y, and the item's own default text is now wrong.** It reads
  "owners see receipts, never vendor bills; receipts never Drive-shared". Brett corrected that on
  Dec 3: purchase receipts *are* owner-visible documentation of a charge; vendor invoices never are.
  Correcting B24's wording, FEATURE_LOG rule 13 and `DRIVE_FOLDER_CONVENTION_v1.0.md` is scoped to
  the receipt-flow brief (`claude/receipt-drive-link-brief-dec3.md`), not this PR.
- **B26 Spanish → N (known gap).** The refusal message is English only. `wo.html` has a language
  toggle; wiring this string into it belongs with the vendor-facing string work, not here.
- **B27 Where else will he look → N.** No new data to surface anywhere.
- **B31 Settings, not constants → N, on purpose.** The allow-list is a security boundary at a public
  door, not a tunable. It stays in code, not Config.
- **C12 Existing data → N for this PR.** Nothing is re-typed or repaired. The audit above shows
  nothing needs repairing; if it ever does, C16 applies.
- **D4 Worker memory and file size → N (known gap).** The QuickBooks attachment size limit that
  silently kills an invoice send is the separate receipt-flow brief. Untouched here.

Answered **Y**: B5, B32, B33, B25 (role matrix — the anonymous token link may post job media and
purchase receipts, never cost docs; identity from the view token as before), C1, C3, C7, C8, C9,
C10, C11, C13, C14, **C5 — fail CLOSED, chosen on purpose: an unrecognised type is refused**,
C16, D9, **D13 — this is a tokened public link; the change narrows what it accepts and the token is
still verified by `woShareAuth`**, D1/D2 (fewer reads on a refusal, no new reads otherwise).

**n/a:** B13, B20, B21, B22, B23 (no change to photo handling for allowed types), C2, C4 (this
prevents a write rather than making one), C6, C15, C17 (no schema change).

Companion actions included: the `wo.html` error-surfacing fix, so the refusal is visible rather
than a silent warning triangle (C3), and the `owner-submit.html` field-name fix, same family.

**Silent-failure check:** forced a refused type at both doors in `test/shared-link-file-type.test.mjs`
and asserted the 400 and its message; confirmed `wo.html`'s `post()` returns the parsed body on a
400 so the message reaches the chip. The refusal is surfaced to the person, not swallowed.

## Late requests

None. Scope matched the ask.

## FEATURE_LOG

Rule entry to add on merge: **a refusal must refuse.** Coercing an unrecognised value to a
"safe-looking" default is not a refusal — check what that default means downstream. Here
`'other'` meant customer-facing folder plus anyone-with-link, so the relabel inverted the intent.
Any `file_type` allow-list at a public door refuses with a 400; it never substitutes a value.
