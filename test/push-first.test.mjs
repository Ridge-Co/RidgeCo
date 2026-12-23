// Push first (queue #225, Phase 1, Dec 19 2026): Brett's own messages try a free push before the paid text. Runs the REAL smsGatedSend and the REAL
// pushFirstDecide out of worker.js. Switch OFF = nothing changes; ON + admin + a device = one push, no Twilio; no device / error = exactly one text.
import fs from 'fs';
import assert from 'node:assert';
import { d16Deps } from './_d16-support.mjs';
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
function grab(name) {
  let i = src.indexOf('function ' + name + '(');
  if (i < 0) throw new Error('missing ' + name);
  if (src.slice(i - 6, i) === 'async ') i -= 6;
  let d = 0, j = src.indexOf('{', src.indexOf(')', i));
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  return src.slice(i, j + 1);
}
const grabConst = (re) => { const m = src.match(re); assert.ok(m, 'missing ' + re); return m[0]; };
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
const decide = new Function(grabConst(/const PUSH_FIRST_NEVER_TYPES = [^\n]*\n/) + grabConst(/const PUSH_FIRST_CODE_WORDS = [^\n]*\n/) + grab('pushFirstDecide') + '\nreturn pushFirstDecide;')();
const QCOLS = ['ID', 'WO_ID', 'Message_Type', 'Recipient_Type', 'Recipient_Name', 'Recipient_Phone', 'Property_ID', 'Property_Address', 'Message_Body', 'Status', 'Delivered_To', 'Gate_Snapshot', 'Created_Date', 'Sent_Date', 'Twilio_Message_SID', 'Active', 'Send_After', 'Original_Body', 'Translated_To', 'Skip_If_Seen', 'Error_Code', 'Error_Reason', 'Channel'];
function makeGate(cfg, push) {
  const state = { raw: [], updates: [], pushes: [], audits: [], reports: [] };
  const deps = {
    ensureSmsInfra: async () => {}, fetchConfig: async () => Object.assign({ TWILIO_ENABLED: 'TRUE', TWILIO_TEST_MODE: 'FALSE' }, cfg || {}),
    normalizePhone: p => { const d = String(p || '').replace(/\D/g, ''); return d.length === 10 ? '+1' + d : (d.length === 11 && d[0] === '1' ? '+' + d : ''); },
    sheetsRequest: async (e, m) => m === 'GET' ? { values: [QCOLS] } : {}, nextSafeId: () => 7, appendedRowNumber: () => 0, guardAppendedIds: async (e, t, r, n, c, ids) => ({ ids: ids.map(String), row: 0, repaired: false }), mqReportFailure: async () => {},
    isQuietHoursNow: () => false, nextQuietHoursEnd: () => new Date(), etHour: () => 12, quietHoldUntil: () => null,
    updateMessageQueueRow: async (e, id, f) => { state.updates.push(f); return true; },
    sendSMSRaw: async (e, to, msg) => { state.raw.push({ to, msg }); return { sid: 'SM1' }; },
    logMessageAudit: async (e, a) => { state.audits.push(a); },
    smsGateDecision: new Function(grab('smsGateDecision') + '\nreturn smsGateDecision;')(),
    smsToggleOn: v => String(v == null ? '' : v).toUpperCase() !== 'FALSE',
    translateForVendorDetailed: async () => ({ translated: false }),
    MSG_QUEUE_TAB: 'Message_Queue', MSG_QUEUE_COLS: QCOLS,
    pushFirstDecide: decide, tenantMovedOut: () => false,
    pushNotify: async (e, o) => { state.pushes.push(o); if (push instanceof Error) throw push; return push || { ok: true, sent: 0, failed: 0, devices: [] }; },
  };
  Object.assign(deps, d16Deps());
  const orig = deps.reportFailure; deps.reportFailure = async (e, o) => { state.reports.push(o); return orig(e, o); };
  const names = Object.keys(deps);
  return { fn: new Function(...names, grab('smsGatedSend') + '\nreturn smsGatedSend;')(...names.map(k => deps[k])), state };
}
const admin = { Name: 'Brett', Phone: '4439617927' };
const base = { message_type: 'admin_alert', recipient_type: 'admin', admin, message_body: 'Vendor accepted WO-1253', wo_id: 'WO-1253', bypassQuietHours: true };
const ON = { push_first_enabled: 'TRUE' };

// 1. switch OFF (blank) = exactly today's behaviour: one text, no push attempt, no Channel written
{ const { fn, state } = makeGate({}, { ok: true, sent: 1, failed: 0, devices: [] }); const r = await fn({}, base);
  ok(r.sent && state.raw.length === 1 && state.pushes.length === 0, 'switch off: one text, pushNotify never called');
  ok(!state.updates.some(u => 'Channel' in u), 'switch off: no Channel written, queue rows behave as before'); }
// 2. ON + admin + a device: one push, NO Twilio call, row says push
{ const { fn, state } = makeGate(ON, { ok: true, sent: 1, failed: 0, devices: [] }); const r = await fn({}, base);
  ok(r.sent === true && r.channel === 'push' && state.raw.length === 0 && state.pushes.length === 1, 'on + device: one push, zero Twilio calls');
  ok(state.updates.some(u => u.Status === 'sent' && u.Channel === 'push' && /^push/.test(u.Delivered_To)), 'queue row marked sent with Channel push');
  ok(state.pushes[0].recipient_type === 'admin' && state.pushes[0].body === 'Vendor accepted WO-1253' && state.pushes[0].title === 'Ridge Co', 'push goes to the admin, title Ridge Co, same body as the text');
  ok(state.audits.length === 1 && state.audits[0].channel === 'push', 'WO audit row says push'); }
// 3. ON + no device (sent 0): exactly one text, row says why
{ const { fn, state } = makeGate(ON, { ok: true, sent: 0, failed: 0, devices: [] }); const r = await fn({}, base);
  ok(r.sent && state.raw.length === 1 && state.pushes.length === 1, 'no device: the text goes, once');
  ok(state.updates.some(u => u.Channel === 'sms' && /no push device/.test(u.Gate_Snapshot)), 'row says Channel sms and why'); }
// 4. ON + push refused on every device: one text
{ const { fn, state } = makeGate(ON, { ok: true, sent: 0, failed: 2, devices: [] }); const r = await fn({}, base);
  ok(r.sent && state.raw.length === 1 && state.updates.some(u => /2 devices refused/.test(u.Gate_Snapshot)), 'refused push: one text, row names it'); }
// 5. ON + pushNotify errors or throws: one text AND a P2 failure row (never silent, never zero, never two)
for (const p of [{ ok: false, sent: 0, failed: 0, devices: [], error: 'keys missing' }, new Error('boom')]) {
  const { fn, state } = makeGate(ON, p); const r = await fn({}, base);
  ok(r.sent && state.raw.length === 1, 'push error: exactly one text');
  ok(state.reports.some(x => x.where === 'push_first_error' && x.severity === 'P2'), 'push error: reported, not swallowed'); }
// 6. recipients other than admin are untouched in Phase 1
for (const kind of ['vendor', 'tenant', 'owner']) {
  const { fn, state } = makeGate(ON, { ok: true, sent: 1, failed: 0, devices: [] });
  const o = { message_type: 'status', recipient_type: kind, message_body: 'hi', bypassQuietHours: true }; o[kind] = { ID: '1', Name: 'X', Phone: '5403364284', Language: 'en', SMS_Enabled: 'TRUE' };
  await fn({}, o); ok(state.pushes.length === 0 && state.raw.length === 1, kind + ': Phase 1 never pushes, the text goes'); }
// 7. test mode and redirects: texts only
{ const { fn, state } = makeGate(Object.assign({ TWILIO_TEST_MODE: 'TRUE' }, ON), { ok: true, sent: 1, failed: 0, devices: [] }); await fn({}, base);
  ok(state.pushes.length === 0 && state.raw.length === 1, 'test mode: no push, the text goes to the test phone'); }
{ const { fn, state } = makeGate(ON, { ok: true, sent: 1, failed: 0, devices: [] }); await fn({}, Object.assign({}, base, { redirectTo: '4439617927' }));
  ok(state.pushes.length === 0 && state.raw.length === 1, 'redirectTo: no push'); }
// 8. codes and PINs always go by text
for (const [t, b] of [['admin_alert', 'Door code is 4821'], ['admin_alert', 'Your PIN: 1234'], ['pin_reset', 'hello'], ['tenant_welcome', 'hello'], ['x', 'Lockbox ready']]) {
  const { fn, state } = makeGate(ON, { ok: true, sent: 1, failed: 0, devices: [] }); await fn({}, Object.assign({}, base, { message_type: t, message_body: b }));
  ok(state.pushes.length === 0 && state.raw.length === 1, 'never push-only: ' + t + ' / ' + b); }
// 9. a message a gate holds is not pushed early (global texting OFF -> blocked, nothing goes anywhere)
{ const { fn, state } = makeGate(Object.assign({ TWILIO_ENABLED: 'FALSE' }, ON), { ok: true, sent: 1, failed: 0, devices: [] }); const r = await fn({}, base);
  ok(!r.sent && state.pushes.length === 0 && state.raw.length === 0, 'blocked by the global switch: not pushed, not texted'); }
{ const { fn, state } = makeGate(ON, { ok: true, sent: 1, failed: 0, devices: [] });
  const hold = new Date(Date.now() + 3600e3);
  const g = makeGate(ON, { ok: true, sent: 1, failed: 0, devices: [] }); // quiet-hours hold: use opts.holdUntil
  const r2 = await g.fn({}, Object.assign({}, base, { holdUntil: hold.toISOString() }));
  ok(r2.held_for_quiet_hours && g.state.pushes.length === 0 && g.state.raw.length === 0, 'held message: not pushed early'); }
// 10. pure rule
ok(decide(ON, base, { kind: 'admin', body: 'ok' }).try === true, 'rule: admin, plain body, switch on = try');
ok(decide({}, base, { kind: 'admin', body: 'ok' }).try === false, 'rule: default is off');
ok(decide(Object.assign({ push_first_recipients: 'vendor' }, ON), base, { kind: 'admin', body: 'ok' }).try === false, 'rule: admin must be on the recipients list');
// 11. wiring is where it should be
ok(/'Error_Reason','Channel'\]/.test(src), 'Message_Queue Channel column is in the ensureColumns list');
const _g = grab('smsGatedSend');
ok(_g.indexOf('pushFirstDecide(cfg, opts') > _g.indexOf('if (_holdNow) {') && _g.indexOf('pushFirstDecide(cfg, opts') < _g.indexOf('sendSMSRaw(env, deliveredTo'), 'push is tried after the quiet-hours hold and before the Twilio call');
const html = fs.readFileSync(new URL('../message-queue.html', import.meta.url), 'utf8');
ok(/function channelLabel\(r\)/.test(html) && /Push \(free\)/.test(html) && /channel unknown/.test(html), 'Message Queue page names Push / Text / unknown');
console.log(`push-first: ${n} passed`);
