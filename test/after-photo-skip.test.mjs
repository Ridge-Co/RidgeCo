// After-photo skip (Nov 30 2026, PR 1 of WO_SILENT_MODE_PHOTO_SKIP). Pure rule + Worker plan are run directly;
// the wiring (route, vendor scope, role scope, test-WO guard, Hub and portal buttons, Spanish) is pinned by source checks.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');
const JobOrder = new Function(read('vendor-job-order.js') + '\nreturn JobOrder;')();
const worker = read('worker.js'), hub = read('index.html'), i18n = read('vendor-i18n.js');
const planSrc = /function afterPhotoSkipPlan[\s\S]*?\n}\n/.exec(worker);
assert.ok(planSrc, 'afterPhotoSkipPlan must exist in worker.js');
const plan = new Function(planSrc[0] + '\nreturn afterPhotoSkipPlan;')();
const NOW = '2026-11-30T20:00:00.000Z';

test('missingForBill: a skipped after photo never blocks, an unskipped missing one still does', () => {
  const keys = (s) => JobOrder.missingForBill(s).map((m) => m.key);
  const ok = { jobDone: true, afterPhotos: 0, description: 'Replaced the kitchen faucet cartridge', receipts: [] };
  assert.deepEqual(keys(ok), ['after']);
  assert.deepEqual(keys({ ...ok, afterSkipped: true }), []);
  assert.deepEqual(keys({ ...ok, afterSkipped: false }), ['after']);
  assert.deepEqual(keys({ ...ok, afterSkipped: true, jobDone: false, description: '' }), ['complete', 'desc'], 'a skip only removes the after-photo item');
});

test('vendor reason picker: a reason is required, Other needs words', () => {
  assert.equal(JobOrder.checkSkipReason({ code: '' }).error, 'reason');
  assert.equal(JobOrder.checkSkipReason({ code: 'other', detail: ' ' }).error, 'other');
  assert.equal(JobOrder.checkSkipReason({ code: 'phone' }).ok, true);
  assert.equal(JobOrder.checkSkipReason({ code: 'other', detail: 'Owner said no' }).ok, true);
  assert.equal(JobOrder.skipReasonText({ code: 'denied', detail: ' not   today ' }), 'Tenant or owner did not allow photos — not today');
  assert.equal(JobOrder.isSkipped({ After_Photo_Skip: 'vendor' }), true);
  assert.equal(JobOrder.isSkipped({ After_Photo_Skip: '' }), false);
  assert.equal(JobOrder.isSkipped(null), false);
});

test('Worker plan: Brett can skip any job with no reason and can undo any skip', () => {
  const a = plan('', 'admin', true, '', NOW);
  assert.equal(a.ok, true); assert.equal(a.fields.After_Photo_Skip, 'admin'); assert.equal(a.audit.new, 'admin');
  const undoAdmin = plan('admin', 'admin', false, '', NOW);
  assert.equal(undoAdmin.ok, true); assert.equal(undoAdmin.fields.After_Photo_Skip, '');
  const undoVendorSkip = plan('vendor', 'admin', false, '', NOW);
  assert.equal(undoVendorSkip.ok, true); assert.equal(undoVendorSkip.fields.After_Photo_Skip, '');
  assert.equal(plan('', 'admin', false, '', NOW).fields, null, 'undoing nothing writes nothing');
});

test('Worker plan: a vendor needs a reason, cannot clear an admin skip, and cannot overwrite one', () => {
  assert.equal(plan('', 'vendor', true, '', NOW).status, 400);
  assert.equal(plan('', 'vendor', true, ' x ', NOW).status, 400, 'under 3 characters is not a reason');
  const v = plan('', 'vendor', true, 'Phone or camera problem', NOW);
  assert.equal(v.ok, true); assert.equal(v.fields.After_Photo_Skip, 'vendor'); assert.equal(v.fields.After_Photo_Skip_Reason, 'Phone or camera problem');
  assert.equal(plan('admin', 'vendor', false, '', NOW).status, 403);
  const keep = plan('admin', 'vendor', true, 'Phone or camera problem', NOW);
  assert.equal(keep.ok, true); assert.equal(keep.fields, null, "Brett's skip stays Brett's");
  assert.equal(plan('vendor', 'vendor', false, '', NOW).fields.After_Photo_Skip, '', 'a vendor may undo their own skip');
});

test('Worker wiring: route, vendor write scope with session role, role scope, TEST-only guard, columns, audit', () => {
  assert.match(worker, /if \(path === '\/wo\/after-photo-skip'\)\s+return await woAfterPhotoSkip\(env, body\);/);
  assert.match(worker, /VENDOR_WO_WRITE_PATHS = \[[^\]]*'\/wo\/after-photo-skip'/, 'a vendor may only write to a job assigned to them');
  assert.match(worker, /path === '\/wo\/checklist' \|\| path === '\/wo\/after-photo-skip'\) b\.updated_by_role = 'vendor'/, 'the acting role comes from the session');
  assert.match(worker, /vendor: \[[^\]]*'\/wo\/after-photo-skip'/, 'the vendor role may call it');
  assert.match(worker, /_WO_KEYED = \[[^\]]*'\/wo\/after-photo-skip'/, 'the staging test token can only touch TEST work orders');
  assert.match(worker, /AFTER_PHOTO_SKIP_COLUMNS = \['After_Photo_Skip', 'After_Photo_Skip_Reason', 'After_Photo_Skip_At'\]/);
  assert.match(worker, /ensureColumns\(env, 'Work_Orders', AFTER_PHOTO_SKIP_COLUMNS\)/, 'columns are ensured before the first read or write');
  assert.match(worker, /logWOAudit\(env, woId, changedBy, role, 'After_Photo_Skip'/, 'every change writes WO_Audit');
  assert.match(worker, /delete base\.After_Photo_Skip_Reason/, 'tenant, owner and shared views never carry the reason');
});

test('Hub wiring: Skip button in the red list, detail toggle, badges on card and Review Bills, no text', () => {
  assert.match(hub, /afterSkipped: woAfterSkipped\(wo\)/, 'the bill check reads the skip');
  assert.match(hub, /hubBillSkipAfter\(/, 'Skip button on the after-photo line');
  assert.match(hub, /No after photo needed/, 'detail toggle');
  assert.match(hub, /afterSkipBadgeHTML\(w, false\)/, 'badge on the work order card');
  assert.match(hub, /afterSkipBadgeHTML\(safeArray\(state\.workorders\)/, 'flag on the Review Bills card');
  assert.match(hub, /After photo skipped by vendor: /);
  assert.match(hub, /api\('POST', '\/wo\/after-photo-skip'/);
});

test('Vendor portal wiring and Spanish', () => {
  const jo = read('vendor-job-order.js');
  assert.match(jo, /JobOrder\.openSkipAfter\(/, 'the red box links to the reason picker');
  assert.match(jo, /api\('\/wo\/after-photo-skip'/);
  for (const s of ["I can't take an after photo", "Why can't you take an after photo?", 'Ridge Co will see your reason on this job.', 'Phone or camera problem', 'Tenant or owner did not allow photos', 'Other (explain)', 'Continue without an after photo', 'Could not save. Try again.', "Finished work can't be seen (inside a wall, underground)"]) {
    assert.ok(i18n.includes('"' + s + '":'), 'Spanish missing for: ' + s);
  }
});
