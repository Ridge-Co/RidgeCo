// Who gets messages about a job (Dec 23 2026): silence the vendor, tenant or owner on ONE work order, at creation or any time later.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const root = new URL('../', import.meta.url);
const worker = fs.readFileSync(new URL('worker.js', root), 'utf8'), hub = fs.readFileSync(new URL('index.html', root), 'utf8');
const fn = (name) => { const m = new RegExp('(?:async )?function ' + name + '\\([\\s\\S]*?\\n}\\n').exec(worker); assert.ok(m, name); return m[0]; };
const core = /const WO_NOTIFY_COLUMNS[\s\S]*?(?=async function woSilentCheck)/.exec(worker)[0];
function rig(row, { dropWrites = false, failRead = false, failColumns = false } = {}) {
  const log = { audit: [], failures: [], writes: [] };
  const deps = {
    fetchTab: async () => { if (failRead) throw new Error('quota'); return [row]; },
    findWO: (rows, id) => rows.find(r => r.ID === id),
    reportFailure: async (e, f) => { log.failures.push(f); },
    ensureColumns: async () => { if (failColumns) throw new Error('no columns'); }, invalidateTabCache: () => {},
    updateWOFields: async (e, id, f) => { log.writes.push(f); if (!dropWrites) Object.assign(row, f); },
    logWOAudit: async (...a) => { log.audit.push(a); }, json: (b, status = 200) => ({ b, status }),
  };
  const api = new Function(...Object.keys(deps), core + fn('woSilentCheck') + fn('woSetNotifyMode') + '\nreturn { woSilentCheck, woSetNotifyMode, woMuteList, woMutes, woHiddenFromOwner };')(...Object.values(deps));
  return { ...api, log, row };
}
const ctx = (recipient_type, message_type = 'x') => ({ wo_id: 'WO-1', recipient_type, message_type });

test('names are cleaned, unknown ones dropped, order fixed', () => {
  const r = rig({ ID: 'WO-1' });
  assert.deepEqual(r.woMuteList('owner, Vendor,vendor,cat'), ['vendor', 'owner']);
  assert.deepEqual(r.woMuteList(undefined), []); assert.deepEqual(r.woMuteList(['tenant']), ['tenant']);
});
test('only the muted person is blocked', async () => {
  const r = rig({ ID: 'WO-1', Notify_Mute: 'vendor' });
  assert.equal((await r.woSilentCheck({}, ctx('vendor', 'vendor_job_assigned'))).blocked, true);
  for (const p of ['tenant', 'owner', 'admin']) assert.equal((await r.woSilentCheck({}, ctx(p))).blocked, false, p);
});
test('invoice, receipt, vendor-paid and hand-typed messages still reach a muted person', async () => {
  const r = rig({ ID: 'WO-1', Notify_Mute: 'vendor,tenant,owner' });
  for (const m of ['invoice_email', 'payment_receipt', 'vendor_paid', 'custom_admin_message', 'tenant_manual']) assert.equal((await r.woSilentCheck({}, ctx('vendor', m))).blocked, false, m);
});
test('a job with nothing set is unchanged; a failed read holds the message and reports', async () => {
  for (const p of ['vendor', 'tenant', 'owner']) assert.equal((await rig({ ID: 'WO-1' }).woSilentCheck({}, ctx(p))).blocked, false);
  const r = rig({ ID: 'WO-1' }, { failRead: true });
  assert.equal((await r.woSilentCheck({}, ctx('vendor'))).blocked, true); assert.equal(r.log.failures.length, 1);
});
test('changing it later: saves, reads back, audits; old Silent calls still work', async () => {
  const r = rig({ ID: 'WO-1' });
  let a = await r.woSetNotifyMode({}, { wo_id: 'WO-1', mute: ['owner', 'vendor'], owner_visible: false });
  assert.equal(a.b.success, true); assert.equal(r.row.Notify_Mute, 'vendor,owner'); assert.equal(r.row.Owner_Visible, 'FALSE'); assert.equal(r.log.audit.length, 2);
  a = await r.woSetNotifyMode({}, { wo_id: 'WO-1', mode: 'silent' });
  assert.equal(r.row.Notify_Mode, 'silent'); assert.equal(r.row.Notify_Mute, 'vendor,owner', 'Silent on its own leaves the list alone');
  a = await r.woSetNotifyMode({}, { wo_id: 'WO-1', mode: 'normal', mute: [], owner_visible: true });
  assert.deepEqual([r.row.Notify_Mode, r.row.Notify_Mute, r.row.Owner_Visible], ['', '', '']);
  assert.equal((await r.woSetNotifyMode({}, { wo_id: 'WO-1', mute: [] })).b.unchanged, true);
});
test('bad input is refused and nothing is written', async () => {
  const r = rig({ ID: 'WO-1' });
  for (const b of [{}, { mode: 'loud' }, { mute: 'vendor' }, { mute: ['vendro'] }, { owner_visible: 'no' }]) assert.equal((await r.woSetNotifyMode({}, { wo_id: 'WO-1', ...b })).status, 400, JSON.stringify(b));
  assert.equal(r.log.writes.length, 0);
  assert.equal((await r.woSetNotifyMode({}, { wo_id: 'WO-9', mute: ['vendor'] })).status, 404);
});
test('a write that does not stick is an error, never "saved"', async () => {
  const r = rig({ ID: 'WO-1' }, { dropWrites: true });
  const a = await r.woSetNotifyMode({}, { wo_id: 'WO-1', mute: ['vendor'] });
  assert.equal(a.status, 500); assert.equal(r.log.failures[0].severity, 'P1'); assert.equal(r.log.audit.length, 0);
});
test('portal sessions cannot set it, portals never see it, copies keep it, reminders stop', () => {
  for (const k of ['notify_mute', 'owner_visible', 'fields.Notify_Mute', 'fields.Owner_Visible']) assert.ok(worker.includes('delete body.' + k), k);
  assert.ok(worker.includes('delete base.Notify_Mute; delete base.Owner_Visible;'));
  assert.match(worker, /WO_DUP_COPY_FIELDS = \[[^\]]*'Notify_Mute', 'Owner_Visible'\]/);
  assert.match(fn('processVendorNudges'), /woIsSilent\(wo\) \|\| woMutes\(wo, 'vendor'\)/);
  assert.match(fn('ownerWorkorders'), /!woHiddenFromOwner\(w\)/); assert.match(fn('ownerSummaryCollect'), /woHiddenFromOwner\(w\)/);
  assert.match(worker, /!isHiddenBidCopy\(wo\) && !woHiddenFromOwner\(wo\)/);
});
test('the job is refused, not created loud, when the silence columns cannot be added', () => {
  assert.match(fn('createWorkOrder'), /if \(_notifyMode \|\| _notifyMute\.length \|\| _ownerHidden\) await ensureColumns\(env, 'Work_Orders', WO_NOTIFY_COLUMNS\);/);
});
test('Hub: ticks at creation, assign, copy and later', () => {
  for (const id of ['safety-mute-vendor', 'safety-mute-owner', 'safety-owner-visible', 'assign-notify', 'dup-notify', 'wm-vendor', 'wm-tenant', 'wm-owner', 'wm-owner-visible']) assert.ok(hub.includes('id="' + id + '"'), id);
  assert.match(hub, /vendor_id:vendorId,notify:document\.getElementById\('assign-notify'\)\.checked/);
  assert.equal((hub.match(/notify_mute: ?newWoMute\(\)/g) || []).length, 2, 'the preview and the create call send the same list');
});
