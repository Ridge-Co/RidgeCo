# OWNER IDENTITY & ONBOARDING CONFLICT — BUILD BRIEF v1.0

**Date:** 2026-12-03 · **Owner of decisions:** Brett · **Status:** approved for the queue, not built
**Self-contained:** a fresh session or the overnight runner can execute this with no chat history.

---

## 1. What happened (the incident this comes from)

A new customer (Owner 29, Rockell Jackson / Properties & Company LLC) had a mini-split filter job
done at 3016 and 3018 DuPont Ave (WO-1289, completed 2026-12-03, customer total $624.97).

Sequence:
1. **Dec 1** — Brett created property **111 "3018 DuPont Ave"** with no owner, `Type=multi`,
   `Unit_Count=2`, `Access_Notes="Multi-unit building, tenant contacts not on file yet. Customer to
   confirm unit count and site contact."` — a placeholder so WO-1289 could exist. He also created
   property **112 "6106 Everall Ave"** with a blank `Owner_ID`. He issued an owner onboarding invite
   (`Owner_Invites` ID 3) with the note "Name unknown at invite time."
2. **Dec 2** — she submitted the onboarding form. `ownerOnboardSubmit` created Owner 29 with correct
   billing + QBO customer 492, address-deduped "3018 DuPont ave" to existing property 111 and linked
   it (`action: linked_existing`), and set `Needs_Review=TRUE` on the invite row with the warning
   *"3018 DuPont ave: already in the Hub (ID 111, no owner) — linked to this owner. Check its
   type/unit count."*
3. The form's tenant step is mandatory, so to get past it she invented a tenant: **Tenant 147 "John
   Doe", phone +14433102902, email info@realpropertiesco.com — her own contact details** — attached to
   a unit she labelled **"All 10 units"** (Unit 66).
4. **Dec 3** — Brett hit a conflict error while invoicing. The invoice attempt was withdrawn
   (`Invoice_Review` ID 160: `QB_Invoice_Status=withdrawn`, `QB_Invoice_ID` empty, `Active=FALSE`).

**Root cause:** the same person's phone and email ended up in two roles (Owners and Tenants) because
nothing in the Hub checks for cross-role contact collisions, and the onboarding form forces a tenant
to exist. The `Needs_Review` flag that would have told Brett about the placeholder collision has no
surface anywhere in the Hub, so he never saw it.

**Already fixed by hand on 2026-12-03** (no code; do NOT redo these):
Tenant 147 → `Active=FALSE`, PIN cleared, phone/email cleared, provenance note in `Roster_Source`.
Unit 66 → `Active=FALSE`, `Tenant_ID` cleared, note written. Property 112 → `Owner_ID=29`.
Property 111 → stale `Access_Notes` cleared. `Owner_Invites` row 3 → `Needs_Review=FALSE`.
Brett separately created property **116 "3016 Dupont Ave"** (multi, 5 units, owner 29) and set 111 to
5 units. Real unit records are deliberately NOT created — waiting on her unit list.

---

## 2. Brett's decisions (locked — do not re-litigate)

- **Owner-submitted data is the source of truth.** When an owner's own submission collides with a
  placeholder Brett typed, **her data wins, auto-applied, with the old value logged.** No approval
  queue, no "blanks only" merge.
- Scope is the four items below. Owner-row merge tooling (the Goldszmidt 3/19 pair) is explicitly
  **out of scope** for this brief.
- Unit records are not invented. `Unit_Count` without unit rows is acceptable.

---

## 3. Current code (verified 2026-12-03, index commit 42f61e87, main 11730e0d)

Read line ranges only; never read worker.js (3.8 MB) or index.html (1.3 MB) whole. Use
`mcp__GH_Broker__index_lookup` with `{names:[...]}` / `{route:"..."}` / `{tab:"..."}`.

| Thing | Where |
|---|---|
| `ownerOnboardSubmit` | worker.js 33282–33431, router 1060, PUBLIC |
| `ownerOnboardValidate` | worker.js 33067–33174 |
| `ooPinTaken` | worker.js 33259–33263 — checks Owners/Owner_Users/Vendors/Tenants for **PIN** only |
| `addOwnerWithQBSync` | worker.js 40839–40854 |
| `findSimilarProperties` | worker.js 36557–36565 — `qbNormAddress` + city, active rows only |
| `qbNormAddress` | worker.js 39507–39515 (`QB_ADDR_WORDS`) |
| `qbFindOrCreateCustomer` | worker.js 40777–40819 → `qbLookupExisting` 40753–40774, `qbMappingClash` 39335–39341, `qbOwnerDisplayName` 39093–39096 |
| `updateOwnerBilling` | worker.js 19171–19177, POST `/owner/billing`, admin |
| `propertyUpdate` | worker.js 37582–37591, POST `/property/update`, admin |
| Onboarding page | `owner-onboard.html` (3 steps) |
| Tests | `test/owner-onboarding.test.mjs`, `test/qb-owner-customer-email.test.mjs`, `test/qb-address.test.mjs` |

**Behaviour today, confirmed:**
- Owner dedupe on submit is **phone only**, via `fetchTab` + `normalizePhone`, and it runs *before*
  the invite is claimed. A match → **409, nothing written, invite not burned, no conflict record
  anywhere**. A different or blank phone → **a second Owners row and a second QB customer**, silently.
- No check on email, `Billing_Email`, Company or name. `qbNormName` is not called here.
- Nothing checks whether the submitted phone/email already exists as a **Tenant or Vendor**.
- Property dedupe works: unowned existing → linked to new owner; owned by someone else → skipped and
  flagged `skipped_owned_by_other`. **But Brett's placeholder field values (`Type`, `Unit_Count`,
  `Access_Notes`) are left untouched** — only the invite-row warning records the mismatch.
- **There is no QuickBooks customer-update function at all.** `qbUpdateCustomer`, `qbCustomerUpdate`,
  `qbSyncCustomer`, `qbCustomerUpsert`, `qbOwnerSync`, `qbPushCustomer`, `qbSyncOwnerBilling` are all
  unknown to the index. Once `QBO_Customer_ID` is set, `qbFindOrCreateCustomer` returns the existing
  id and makes **zero** API calls (asserted in `test/qb-owner-customer-email.test.mjs`). So a later
  `/owner/billing` or `/owner/update` edit changes the Sheet only; the QB customer keeps its original
  name, address and email forever unless edited by hand in QuickBooks.
- `Needs_Review` exists only on the `Owner_Invites` row. `GET /owner-onboard/invites` is on the prod
  read-only token **deny-list**. Nothing in index.html surfaces it. No Needs-Attention entry, no badge.

---

## 4. Build items

### Item 1 — Cross-role contact collision check (do this first)

A new helper, `contactRoleCollision(env, { phone, email, excludeRole, excludeId })`, that normalizes
with `normalizePhone` and a lowercased/trimmed email and searches **Owners, Owner_Users, Tenants,
Vendors** (all rows, active and inactive — an inactive row still blocks a future dedupe). Returns
`[{ role, id, name, field }]`.

Wire it into:
- `ownerOnboardSubmit`, **before** the invite is claimed, same place as the existing phone check.
  A collision with another **Owner** keeps today's behaviour: refuse (409), friendly message, invite
  not burned. A collision with a **Tenant or Vendor** does **not** refuse — it writes the owner,
  and records the collision for review (Item 4). Rationale: an owner who is also a tenant in one of
  her own buildings is legitimate; refusing would strand her.
- `POST /owner/update`, `POST /owner/billing`, tenant create/update and vendor create/update, as a
  **warning in the response body** (`collisions: [...]`), never a hard block on the admin side —
  Brett must always be able to type what he needs.

Acceptance:
- Submitting an owner whose phone matches an active Owner → 409, nothing written, invite still
  `pending`, `Check_Attempts` not consumed.
- Submitting an owner whose phone matches a **Tenant** → owner created, collision recorded, no 409.
- Email-only match (different phone) → detected and recorded; previously invisible.
- Inactive rows are matched. `+1 443-310-2902`, `4433102902` and `(443) 310-2902` all match.
- A regression test reproducing the DuPont case exactly: Owner 29's phone/email vs Tenant 147.

### Item 2 — Fix the tenant step on the onboarding form

In `owner-onboard.html` step 2, the tenant block must stop forcing a name/phone. Add, per unit, three
mutually exclusive choices:
- **"Tenant occupied — I'll give their details"** (today's fields; move-in date stays mandatory per
  the Oct 14 2026 rule)
- **"Vacant"** (no tenant row created; `Access_Notes` gets the vacancy note as it does now)
- **"Occupied, but I'll send the tenant list later"** → **no tenant row created**; sets
  `later_units` on the invite result as the existing brief already contemplates, and leaves the unit
  with no `Tenant_ID`.

Add a fourth choice at the **property** level: **"I'm the site contact"** → records the owner as the
contact for the property (new `Site_Contact` column on Properties holding `owner:<id>`), creating
**no tenant row at all**. This is what she actually needed.

Also: the unit-label field must reject a label that describes a count rather than a unit
(`/^all\b/i`, `/\d+\s*units?\b/i`) with inline help — "one row per unit; if you don't know the labels
yet, choose 'I'll send the list later'."

Acceptance:
- Each of the four paths submits successfully.
- "I'm the site contact" and "list later" create **zero** Tenants rows.
- "All 10 units" is rejected at the field with help text, not silently accepted.
- `ownerOnboardValidate` still rejects a genuinely incomplete tenant block.
- Existing happy path (tenant with details) unchanged — `test/owner-onboarding.test.mjs` still green.

### Item 3 — QuickBooks customer update path (GATED — money. Brett merges.)

New `qbUpdateCustomer(env, ownerId)`:
- Reads the Owners row, builds the same payload shape `qbFindOrCreateCustomer` uses
  (`DisplayName` ← `qbOwnerDisplayName`, `PrimaryEmailAddr` ← `Billing_Email || Email`,
  `PrimaryPhone` ← `Phone`, `CompanyName` ← `Company`, `BillAddr` ← `Billing_Address`/`Billing_City`/
  `Billing_State`/`Billing_Zip`).
- QuickBooks customer update is a **sparse update** and requires the current `SyncToken`: read the
  customer first (`GET /customer/<id>`), then `POST /customer` with `Id`, `SyncToken`,
  `sparse: true` and only the changed fields. Do not send a full replace.
- **Never changes `DisplayName` silently if an invoice already exists under the old name** — compute
  the diff, and when `DisplayName` would change, require an explicit `allowRename: true`.
- Routes `softFail` on every failure path (no silent failures) and writes an audit row.

Call it from `updateOwnerBilling` and `POST /owner/update` **when `QBO_Customer_ID` is already set and
a QB-relevant field changed**, and expose `POST /owner/qb-resync` for a manual push.

Also backfill-safe: a one-off admin endpoint that lists owners whose Sheet billing differs from
QuickBooks, report-only, so Brett can see how many existing customers are stale before anything is
pushed.

Acceptance:
- Editing `Billing_Address` on an owner with `QBO_Customer_ID` set results in exactly one QB API
  read + one sparse update, and the QB customer reflects the new address.
- A `DisplayName` change without `allowRename` is refused with a clear reason.
- A QB 401/invalid_grant is `softFail`ed and surfaced, never swallowed.
- Owner with no `QBO_Customer_ID` → no QB calls (falls through to find-or-create as today).
- Nothing in this item touches invoices, bills or payments.

### Item 4 — Surface the review flag

A **`Record_Conflicts` tab** (`ID, Created_Date, Kind, Primary_Role, Primary_ID, Other_Role,
Other_ID, Field, Detail, Status, Resolved_By, Resolved_Date`) written by Item 1's collision
recording, by the onboarding submit's existing `warnings[]`, and by the placeholder-overwrite log
(below). `Status` is `open | resolved | ignored`.

Surfaces:
- A **Needs Attention / Problems** entry on the Hub home, counting open rows.
- A banner on the **owner detail** and **property detail** pages when that record has an open
  conflict, with the detail text and a Resolve / Ignore control.
- Backfill the existing `Owner_Invites` rows with `Needs_Review=TRUE` into this tab on first deploy
  (today: invite 1 is `FALSE`, invite 3 was `TRUE` and has been hand-resolved — so expect zero or one).

**Placeholder-overwrite log (the "her data wins, logged" decision):** when onboarding links to an
existing property, it must now also **overwrite** `Type`, `Unit_Count`, `Commercial_Subtype` and
`Access_Notes` with the owner's submitted values, and write one `Record_Conflicts` row per changed
field recording the old value, `Kind='placeholder_overwritten'`, `Status='resolved'` (informational,
not an action item). Same for Owners: an owner-submitted `Billing_*` value overwriting a
Brett-entered one is logged the same way.

Acceptance:
- The DuPont case replayed on staging: property keeps *her* unit count, Brett's placeholder
  `Access_Notes` is replaced, and three `Record_Conflicts` rows record what changed.
- Open conflicts appear on the Hub home and on the relevant owner/property page; resolving clears it.
- No conflict row is ever visible in the vendor, tenant or owner portals (money/data firewall).

---

## 5. Guardrails

- **Portals:** nothing from `Record_Conflicts`, `Invoice_Review` or any cost/markup field may reach
  vendor, tenant or owner portal views. Hub-admin only.
- **GATED:** Item 3 touches QuickBooks — Brett merges it himself; the overnight runner must not.
  Items 1, 2 and 4 are non-money and may follow the normal tested-and-merged path.
- **No silent failures:** every new write path gets `softFail` and a Failure ledger entry.
- **No credentials:** no pasted PAT, no `WORKER_SECRET` in a session. GH Broker only.
- Branch from the current `main` tip; one `context/notes/YYYYMMDD-<slug>.md` per PR; do not edit
  `CURRENT.md` or `FEATURE_LOG.md`.
- Every item ships with tests run against the deployed staging stack before it is called done.

## 6. Suggested order

1 → 2 → 4 → 3. Item 1 is the actual bug, Item 2 removes the cause, Item 4 makes the next one visible,
Item 3 is the largest and the only money-gated one.
