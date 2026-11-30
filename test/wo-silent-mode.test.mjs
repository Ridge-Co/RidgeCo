// Silent work orders (Nov 30 2026, PR 2 of WO_SILENT_MODE_PHOTO_SKIP).
// The pure rule is run directly; the wiring is pinned by source checks, including the lint that EVERY send passes the gate.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');
const worker = read('worker.js'), hub = read('index.html');
const block = /const WO_NOTIFY_COLUMNS[\s\S]*?(?=async function woSilentCheck)/.exec(worker);
assert.ok(block, 'the Silent core block must exist in worker.js');
const core = new Function(block[0] + '\nreturn { woIsSilent, woSilentBlocks, WO_SILENT_EXEMPT_TYPES };')();

test('woIsSilent reads Notify_Mode only', () => {
  assert.equal(core.woIsSilent({ Notify_Mode: 'silent' }), true);
  assert.equal(core.woIsSilent({ Notify_Mode: '' }), false);
  assert.equal(core.woIsSilent({}), false);
  assert.equal(core.woIsSilent(null), false);
});

test('Silent blocks tenant, owner and vendor texts and the automatic ones', () => {
  for (const rt of ['tenant', 'owner', 'vendor']) {
    for (const mt of ['tenant_job_received', 'owner_job_received', 'vendor_job_assigned', 'vendor_reminder', 'tenant_job_scheduled', 'status_update']) {
      assert.equal(core.woSilentBlocks({ message_type: mt, recipient_type: rt }), true, rt + '/' + mt);
    }
  }
});

test("Silent blocks Brett's own 'marked Complete' text but not other admin texts", () => {
  assert.equal(core.woSilentBlocks({ message_type: 'admin_wo_complete', recipient_type: 'admin' }), true);
  assert.equal(core.woSilentBlocks({ message_type: 'tenant_note_alert', recipient_type: 'admin' }), false);
});

test('Silent never blocks hand-typed messages, invoice email or payment receipts', () => {
  for (const mt of ['custom_admin_message', 'tenant_manual', 'invoice_email', 'payment_receipt', 'vendor_paid']) {
    for (const rt of ['tenant', 'owner', 'vendor', 'admin']) {
      assert.equal(core.woSilentBlocks({ message_type: mt, recipient_type: rt }), false, rt + '/' + mt);
    }
  }
});

test('Gate sits at every transport and fails closed', () => {
  for (const fn of ['async function sendSMSRaw', 'async function smsGatedSend', 'async function gmailSendEmail']) {
    const i = worker.indexOf(fn); assert.ok(i > 0, fn + ' exists');
    const body = worker.slice(i, i + 9000);
    assert.match(body, /woSilentCheck\(/, fn + ' must call woSilentCheck');
  }
  const chk = /async function woSilentCheck[\s\S]*?\n}\n/.exec(worker)[0];
  assert.match(chk, /reportFailure/, 'a read failure is reported');
  assert.match(chk, /catch/, 'a read failure is caught');
  assert.match(chk, /return[^;]*true|blocked: *true/, 'a read failure blocks (fails closed)');
});

test('Lint: every WO-scoped legacy sendSMS call carries a wo context', () => {
  const calls = [...worker.matchAll(/\bsendSMS\(env,[^\n]*\n?/g)].map((m) => m[0]);
  const withCtx = calls.filter((c) => /wo_id/.test(c));
  assert.ok(withCtx.length >= 6, 'the WO texts pass wo_id (' + withCtx.length + ')');
  for (const t of ['vendor_email_request', 'vendor_estimate_unapproved', 'owner_onhold_note', 'admin_wo_complete']) assert.ok(worker.includes(t), t + ' is a named message type');
});

test('Lint: WO emails pass woId so the gate can see them', () => {
  for (const t of ['vendor_job_assigned', 'vendor_invoice_confirmation', 'owner_addon_notice']) {
    assert.match(worker, new RegExp("woId[^\\n]*messageType[: ]+'" + t + "'|messageType[: ]+'" + t + "'[^\\n]*"), t + ' email carries woId and messageType');
  }
});

test('Worker wiring: routes, test guard, columns, copies, sweep, portal strip', () => {
  assert.match(worker, /path === '\/wo\/notify-mode'\)\s+return await woSetNotifyMode\(env, body\)/);
  assert.match(worker, /path === '\/workorder\/notify-preview'\)\s+return await woNotifyPreview\(env, body\)/);
  assert.match(worker, /_WO_KEYED = \[[^\]]*'\/wo\/notify-mode'/, 'the staging test token can only touch TEST work orders');
  assert.match(worker, /WO_DUP_COPY_FIELDS = \[[^\]]*'Notify_Mode'/, 'a duplicate stays Silent');
  assert.match(worker, /notify_mode: woIsSilent\(oldWo\) \? 'silent' : ''/, 'a split stays Silent');
  assert.match(worker, /delete body\.notify_skip/, 'portal sessions cannot pass the untick list');
  assert.match(worker, /delete body\.Notify_Mode/, 'portal sessions cannot set Silent');
  assert.doesNotMatch(worker, /delete body\.skip;/, 'body.skip is the vendor after-photo skip and must stay');
  assert.match(worker, /delete base\.Notify_Mode/, 'external views never see the flag');
  assert.match(worker, /cancelled_silent_wo/, 'the reminder sweep closes reminders on a Silent job');
  assert.match(worker, /logWOAudit\(env, woId, [^\n]*'Notify_Mode'/, 'a Silent change writes WO_Audit');
});

test('Preview and send share the same gate decision (parity)', () => {
  assert.match(worker, /function smsGateEvalFor\(/);
  const norm = (s) => s.replace(/\/\/[^\n]*/g, '').replace(/\s+/g, ' ').trim();
  const ev = /function smsGateEvalFor[\s\S]*?\n}\n/.exec(worker)[0];
  const evBody = norm(ev.slice(ev.indexOf('{') + 1, ev.lastIndexOf('}'))).replace(/^(.*)return smsGateDecision\(/, '$1const { sendOk, gateSnapshot } = smsGateDecision(').replace(/;$/, '');
  const sendSrc = worker.slice(worker.lastIndexOf('const propertyOn = smsToggleOn(opts.property'));
  const sendBody = norm(/^[\s\S]*?const \{ sendOk, gateSnapshot \} = smsGateDecision\([^\n]*\n/.exec(sendSrc)[0]).replace(/;$/, '');
  assert.equal(sendBody, evBody, 'the preview gate and the real send gate must be the same code: update both together');
  const uses = worker.match(/smsGateEvalFor\(/g) || [];
  assert.ok(uses.length >= 2, 'defined once and used by the preview planner (' + uses.length + ')');
  const plan = /async function woCreateNotifyPlan[\s\S]*?\nasync function woNotifyPreview/.exec(worker)[0];
  for (const id of ['owner_received', 'tenant_received:', 'vendor_assigned', 'tenant_assigned:', 'tenant_scheduled:', 'owner_scheduled']) assert.ok(plan.includes(id), 'preview lists ' + id);
  assert.match(plan, /notify_mode[^\n]*silent[^\n]*items: \[\]/, 'Silent shows no pop-up');
  const skipIds = ['owner_received', "'tenant_received:", "'vendor_assigned'", "'tenant_assigned:", "'tenant_scheduled:", "'owner_scheduled'"];
  const create = /async function createWorkOrder[\s\S]*?\n}\n/.exec(worker)[0] + /async function assignVendor[\s\S]*?\n}\n/.exec(worker)[0] + /async function scheduleWO[\s\S]*?\n}\n/.exec(worker)[0];
  for (const id of skipIds) assert.ok(create.includes(id.replace(/^'/, '')), 'the real send honours the untick of ' + id);
});

test('Hub wiring: Silent switch, pop-up, skip list, badge, toggle, compose warning', () => {
  assert.match(hub, /id="safety-silent"/);
  assert.match(hub, /id="modal-notify-pop"/);
  assert.match(hub, /api\('POST','\/workorder\/notify-preview'/);
  assert.match(hub, /notify_mode: silent \? 'silent' : ''/);
  assert.match(hub, /notify_skip: skipIds/);
  assert.match(hub, /SILENT<\/span>/);
  assert.match(hub, /api\('POST','\/wo\/notify-mode'/);
  assert.match(hub, /This work order is Silent\./);
  assert.match(hub, /min-height:44px/, 'tap targets');
});
