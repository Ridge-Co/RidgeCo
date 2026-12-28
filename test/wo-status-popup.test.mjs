// Status-change pop-up (Nov 30 2026, PR 3 of WO_SILENT_MODE_PHOTO_SKIP). The planner is run for real against fake sheets; the wiring is pinned by source checks.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const worker = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
const hub = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
function grab(name) {
  let i = worker.indexOf('async function ' + name + '(');
  if (i < 0) i = worker.indexOf('function ' + name + '(');
  assert.ok(i >= 0, 'missing ' + name);
  let d = 0, j = worker.indexOf('{', worker.indexOf(')', i));
  for (; j < worker.length; j++) { if (worker[j] === '{') d++; else if (worker[j] === '}') { d--; if (!d) break; } }
  return worker.slice(i, j + 1);
}
const NAMES = ['findWO', 'woIsSilent', 'woMutes', 'fetchTab', 'fetchTabs', 'fetchConfig', 'formatUnitLabel', 'tenantsForDispatch', 'isTenantNotifiable', 'smsGateEvalFor', 'woJobLabel', 'smsShort', 'shouldNotifyOwner', 'SMS_MSG', 'adminCompleteTextWanted'];
function makePlan(world) {
  const w = Object.assign({
    findWO: (l, id) => l.find(x => x.ID === id) || null, woIsSilent: (wo) => !!wo && wo.Notify_Mode === 'silent', woMutes: (wo, who) => String((wo && wo.Notify_Mute) || '').split(',').includes(who),
    fetchTab: async () => world.wos, fetchTabs: async () => [world.units, world.tenants, world.properties, world.owners],
    fetchConfig: async () => world.config, formatUnitLabel: (x) => String(x), tenantsForDispatch: (t) => t, isTenantNotifiable: () => true,
    smsGateEvalFor: () => ({ sendOk: world.gateOpen !== false }), woJobLabel: () => 'plumbing job', smsShort: (s) => s, shouldNotifyOwner: async () => true, adminCompleteTextWanted: new Function(grab('adminCompleteTextWanted') + '\nreturn adminCompleteTextWanted;')(),
    SMS_MSG: { tenantJobCompleted: (o) => 'done ' + o.first, ownerJobComplete: (o) => 'owner done ' + o.first },
  }, world.over || {});
  return new Function(...NAMES, grab('woStatusNotifyPlan') + '\nreturn woStatusNotifyPlan;')(...NAMES.map((k) => w[k]));
}
const base = () => ({
  wos: [{ ID: 'WO-1', Status: 'In Progress', Unit_ID: 'U1', Property_ID: 'P1' }], units: [{ ID: 'U1', Unit_Label: '2' }],
  tenants: [{ ID: 'T1', First_Name: 'Sam', Phone: '4105550101' }], properties: [{ ID: 'P1', Address: '1 Main St', Owner_ID: 'O1' }], owners: [{ ID: 'O1', First_Name: 'Olive', Phone: '4105550102' }],
  config: { TWILIO_ENABLED: 'TRUE', admin_phone: '+14105550100' },
});
const ids = (r) => r.items.map((i) => i.id);

test('Complete lists the tenant and the owner, never Brett (Dec 28 2026: he is the one doing it)', async () => {
  const r = await makePlan(base())({}, { wo_id: 'WO-1', status: 'Complete', updated_by: 'admin' });
  assert.deepEqual(ids(r), ['tenant_completed:T1', 'owner_complete']);
  assert.equal(r.silent, false);
});
test('A Silent job lists who could be told and says it is Silent (the Hub shows them unticked); a person set to "never" stays off', async () => {
  const w = base(); w.wos[0].Notify_Mode = 'silent'; w.wos[0].Tenant_Notify_Updates = 'FALSE';
  const r = await makePlan(w)({}, { wo_id: 'WO-1', status: 'Complete' });
  assert.equal(r.silent, true); assert.deepEqual(ids(r), ['tenant_completed:T1', 'owner_complete']);
  w.wos[0].Notify_Mute = 'tenant';
  assert.deepEqual(ids(await makePlan(w)({}, { wo_id: 'WO-1', status: 'Complete' })), ['owner_complete']);
});
test('A status that sends nothing lists nothing', async () => {
  const r = await makePlan(base())({}, { wo_id: 'WO-1', status: 'In Progress' });
  assert.deepEqual(r.items, []);
});
test('Same status posted again: no Brett text and no Accepted text (matches updateStatus)', async () => {
  const w = base(); w.wos[0].Status = 'Complete';
  assert.deepEqual(ids(await makePlan(w)({}, { wo_id: 'WO-1', status: 'Complete' })), ['tenant_completed:T1', 'owner_complete']);
  const a = base(); a.wos[0].Status = 'Accepted';
  assert.deepEqual(await makePlan(a)({}, { wo_id: 'WO-1', status: 'Accepted' }).then((r) => r.items), []);
});
test('Accepted lists each tenant; On Hold lists the owner with the reason', async () => {
  assert.deepEqual(ids(await makePlan(base())({}, { wo_id: 'WO-1', status: 'Accepted' })), ['tenant_accepted:T1']);
  const r = await makePlan(base())({}, { wo_id: 'WO-1', status: 'On Hold', hold_reason: 'waiting on parts' });
  assert.deepEqual(ids(r), ['owner_on_hold']); assert.match(r.items[0].text, /waiting on parts/);
});
test('Switches that block a text keep it off the list; tenant updates off drops tenants', async () => {
  const closed = base(); closed.gateOpen = false;
  assert.deepEqual(ids(await makePlan(closed)({}, { wo_id: 'WO-1', status: 'Complete' })), []);
  const off = base(); off.wos[0].Tenant_Notify_Updates = 'FALSE';
  assert.deepEqual(ids(await makePlan(off)({}, { wo_id: 'WO-1', status: 'Complete' })), ['owner_complete']);
  const noGlobal = base(); noGlobal.config = { TWILIO_ENABLED: 'FALSE', admin_phone: '+14105550100' };
  assert.deepEqual(ids((await makePlan(noGlobal)({}, { wo_id: 'WO-1', status: 'Accepted' }))), []);
});
test('Unknown work order is reported, not an empty list', async () => {
  assert.equal((await makePlan(base())({}, { wo_id: 'WO-9', status: 'Complete' })).notFound, true);
});

test('Parity: every id the preview can list is honoured by updateStatus', () => {
  const us = grab('updateStatus');
  for (const id of ["'tenant_completed:' + tenant.ID", "'admin_complete'", "'tenant_accepted:' + tenant.ID", "'owner_' + ownerEvent.toLowerCase()"]) assert.ok(us.includes('_statusSkip.has(' + id + ')'), 'updateStatus honours the untick of ' + id);
  const plan = grab('woStatusNotifyPlan');
  for (const id of ["'tenant_completed:' + t.ID", "'admin_complete'", "'tenant_accepted:' + t.ID", "'owner_' + ownerEvent.toLowerCase()"]) assert.ok(plan.includes('id: ' + id), 'preview lists ' + id);
  for (const call of ['SMS_MSG.tenantJobCompleted', 'SMS_MSG.ownerJobComplete', 'shouldNotifyOwner', 'tenantsForDispatch', 'isTenantNotifiable', 'smsGateEvalFor']) assert.ok(plan.includes(call) && (us.includes(call) || call === 'smsGateEvalFor'), 'same builder or rule: ' + call);
  assert.ok(us.includes('_repeatStatus') && plan.includes('repeat'), 'the repeat-status rule is in both');
});
test('Wiring: routes, test guard, portal strip, Hub pop-up', () => {
  assert.match(worker, /path === '\/status\/preview'\)\s+return await woStatusPreview\(env, body\)/);
  assert.match(worker, /_WO_KEYED = \['\/status\/preview'/);
  assert.match(worker, /delete body\.notify_skip/, 'portal sessions cannot pass notify_skip');
  assert.doesNotMatch(worker, /VENDOR_WO_WRITE_PATHS = \[[^\]]*'\/status\/preview'/, 'a vendor cannot use the admin preview');
  assert.match(hub, /api\('POST','\/status\/preview'/);
  assert.match(hub, /notify_skip: skip\|\|\[\]/);
  assert.equal((hub.match(/statusWithPopup\(/g) || []).length >= 4, true, 'detail button and quick change (hold and normal) use the pop-up');
});
test('Brett is texted only when someone else completed the job; if we cannot tell who the vendor is, he is told', () => {
  const f = new Function(grab('adminCompleteTextWanted') + '\nreturn adminCompleteTextWanted;')();
  assert.equal(f({}, null), false); assert.equal(f({ updated_by_role: 'admin' }, null), false);
  assert.equal(f({ updated_by_role: 'vendor' }, { In_House: 'TRUE' }), false);
  assert.equal(f({ updated_by_role: 'vendor' }, { In_House: '' }), true); assert.equal(f({ updated_by_role: 'vendor' }, null), true);
});
