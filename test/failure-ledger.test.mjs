// Offline tests for the failure ledger (no-silent-failures phase A1, Oct 16 2026).
// Extracts the REAL code between FAILURE-LEDGER-BEGIN/END out of worker.js and runs it against an in-memory fake of Sheets, so the test cannot drift from what ships.
// Run: node test/failure-ledger.test.mjs
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const src = readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'worker.js'), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ✓ ' + m); } else { fail++; console.log('  ✗ FAIL: ' + m); } };
function grab(name, kind = 'function') {
  const sig = (kind === 'async' ? 'async function ' : 'function ') + name + '(';
  const start = src.indexOf(sig); if (start < 0) throw new Error('missing ' + name);
  let i = src.indexOf('{', src.indexOf(')', start)), d = 0;
  for (; i < src.length; i++) { if (src[i] === '{') d++; else if (src[i] === '}') { d--; if (!d) { i++; break; } } }
  return src.slice(start, i);
}
const bi = src.indexOf('// ═══ FAILURE-LEDGER-BEGIN'), be = src.indexOf('// ═══ FAILURE-LEDGER-END');
if (bi < 0 || be < bi) throw new Error('ledger block markers missing');
const block = src.slice(bi, be);

// ── fake world ──
let SHEET, SMS, SMS_RESULT, OVERDUE, FAIL_APPEND, ERR;
const colIdx = L => L.split('').reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0) - 1;
async function sheetsRequest(env, method, path, body) {
  let m;
  if (method === 'GET' && (m = /^\/values\/([^!:?]+)(?:!(.+))?$/.exec(path))) {
    if (!SHEET[m[1]]) { const e = new Error('Unable to parse range: ' + m[1]); throw e; }
    const rows = SHEET[m[1]]; let from = 0, to;
    if (m[2]) {
      let r;
      if ((r = /^A(\d+):[A-Z]+(\d+)?$/.exec(m[2]))) { from = parseInt(r[1], 10) - 1; to = r[2] ? parseInt(r[2], 10) : undefined; }
      else if ((r = /^1:1$/.exec(m[2]))) { return { values: rows.slice(0, 1).map(x => x.slice()) }; }
      else if ((r = /^([A-Z]+)2:([A-Z]+)$/.exec(m[2]))) { const ci = colIdx(r[1]); return { values: rows.slice(1).map(x => [x[ci] === undefined ? '' : x[ci]]) }; }
      else throw new Error('unhandled range ' + m[2]);
    }
    return { values: rows.slice(from, to).map(r => r.slice()) };
  }
  if (method === 'POST' && (m = /^\/values\/([^!:?]+):append/.exec(path))) {
    if (FAIL_APPEND) throw new Error('Sheets 503');
    const t = SHEET[m[1]] || (SHEET[m[1]] = []); const first = t.length + 1; for (const r of body.values) t.push(r.slice());
    return { updates: { updatedRange: `${m[1]}!A${first}:Z${first + body.values.length - 1}`, updatedRows: body.values.length } };
  }
  if (method === 'POST' && path === '/values:batchUpdate') {
    let n = 0; for (const u of body.data) { const mm = /^([^!]+)!([A-Z]+)(\d+)(?::([A-Z]+)\d+)?$/.exec(u.range); const t = SHEET[mm[1]]; const r = +mm[3] - 1; const c0 = colIdx(mm[2]); u.values[0].forEach((v, j) => { t[r][c0 + j] = v; n++; }); }
    return { totalUpdatedCells: n };
  }
  throw new Error('unhandled ' + method + ' ' + path);
}
const ensureTab = async (env, name, headers) => { if (!SHEET[name]) SHEET[name] = [headers.slice()]; };
const isMissingTabError = e => /Unable to parse range/.test(String(e && e.message));
const json = (o, s) => ({ body: o, status: s || 200 });
const sendSMS = async (env, to, text) => { SMS.push({ to, text }); return SMS_RESULT; };
const setConfigKey = async (env, { key, value }) => { const t = SHEET.Config; const r = t.find(x => x[0] === key); if (r) r[1] = value; else t.push([key, value]); return json({ success: true }); };
const schedReadConfigRows = async () => SHEET.Config;
const schedParseState = () => ({ state: {} });
const SCHED_TOKEN_MIN_LEN = 24, SCHED_TOKEN_KEY = 'Scheduler_Token';
const schedEffective = () => ({ jobs: [] });
const schedStatus = () => ({ overdue: OVERDUE.map(o => o.name), jobs: Object.fromEntries(OVERDUE.map(o => [o.name, { overdue_reason: o.reason }])), tick_age_min: 3 });
const SCHED_STATE_KEY = 'Scheduler_State';
const OPS_QUEUE_TAB = 'Ops_Build_Queue', OPS_QUEUE_COLS = ['ID', 'Timestamp', 'Title', 'Rank', 'Problem', 'Impact', 'Effort', 'Tag', 'First_Step', 'Review_TS', 'Status', 'Approved_By', 'Risk_Class', 'Lens', 'Requires_Spend', 'Spend_Note', 'Workaround', 'PR_Number', 'Build_State', 'Build_Updated', 'Held_Note'];
let QUEUE_WRITE_FAIL = false;   // #247: fake of updateQueueRowOrThrow (writes by header name, like the real one)
const updateQueueRowOrThrow = async (env, id, fields) => { if (QUEUE_WRITE_FAIL) throw new Error('queue row #' + id + ' could not be updated (HTTP 500)'); const t = SHEET[OPS_QUEUE_TAB]; const ri = t.findIndex((r, i) => i > 0 && String(r[0]) === String(id)); if (ri < 0) throw new Error('queue row #' + id + ' could not be updated (HTTP 404)'); for (const [k, v] of Object.entries(fields)) { const ci = t[0].indexOf(k); if (ci < 0) throw new Error('no column ' + k); t[ri][ci] = String(v); } };
let TWILIO, QUEUE_FAIL;
let GH = null, GH_CALLS = [];   // #239: fake GitHub; GH(path) returns { status, body } or null
const fetch = async (url) => { if (/api\.github\.com/.test(url)) { const p = String(url).split('/contents/')[1]; GH_CALLS.push(p); const g = GH ? GH(p) : null; if (!g) throw new Error('no fake github'); return { ok: g.status < 400, status: g.status, text: async () => typeof g.body === 'string' ? g.body : JSON.stringify(g.body) }; }
  if (TWILIO instanceof Error) throw TWILIO; return { ok: TWILIO.status === undefined ? true : TWILIO.status < 400, status: TWILIO.status || 200, text: async () => JSON.stringify(TWILIO.body) }; };
const ensureColumns = async () => {};
const addRow = async (env, tab, obj) => { if (QUEUE_FAIL) return { status: 500, clone() { return this; }, async json() { return {}; } }; const t = SHEET[tab] || (SHEET[tab] = [OPS_QUEUE_COLS.slice()]); const id = String(t.length); t.push(OPS_QUEUE_COLS.map(c => c === 'ID' ? id : (obj[c] === undefined ? '' : String(obj[c])))); return { status: 200, clone() { return this; }, async json() { return { id }; } }; };
const constLine = (n) => { const m = new RegExp('^const ' + n + ' = .*;$', 'm').exec(src); if (!m) throw new Error('missing const ' + n); return m[0]; };
const pieces = [constLine('AI_CREDIT_KEYS'), constLine('AI_CREDIT_FIX'), grab('schedTokenOk'), grab('schedFindRow'), grab('schedCell'), grab('buildScoutQueueRow'), grab('col'), grab('configFromValues'), grab('appendedRowNumber'), grab('schedEtParts')].join('\n');
const L = new Function('SCHED_TOKEN_MIN_LEN', 'SCHED_TOKEN_KEY', 'MSG_QUEUE_TAB', 'fetch', 'ensureColumns', 'addRow', 'OPS_QUEUE_TAB', 'OPS_QUEUE_COLS', 'sheetsRequest', 'ensureTab', 'isMissingTabError', 'updateQueueRowOrThrow', 'json', 'sendSMS', 'setConfigKey', 'schedReadConfigRows', 'schedParseState', 'schedEffective', 'schedStatus', 'SCHED_STATE_KEY',
  pieces + '\n' + block + '\nreturn { failSevRank, failNormalizeMessage, failFingerprint, failSeverity, failBuildEvent, failRollupPlan, failFormatP0Sms, failDigestPlan, failLegacyAlerted, reportFailure, failRollupRun, failOpenList, failUpdate, failReportEndpoint, failConditions, failInvariantItems, failQueueReconcilePlan, failQueueReconcileRun, watchHealthPlan, watchHealthCollect, watchScoutNewest, failDuplicateIds, failMessageQueueStats, failInvariantConditions, failQueuePlan, failQueueItem, failStatusSummary, failStatusForScheduler, __reset: () => { _failTabsReady = false; for (const w of [_failWin, _failAnonWin]) { w.start = 0; w.n = 0; w.dropped = 0; } }, FAIL_EVENT_COLS, FAIL_LEDGER_COLS, FAIL_P0_REPEAT_MS, FAIL_P0_REMIND_MS };')(
  SCHED_TOKEN_MIN_LEN, SCHED_TOKEN_KEY, 'Message_Queue', fetch, ensureColumns, addRow, OPS_QUEUE_TAB, OPS_QUEUE_COLS, sheetsRequest, ensureTab, isMissingTabError, updateQueueRowOrThrow, json, sendSMS, setConfigKey, schedReadConfigRows, schedParseState, schedEffective, schedStatus, SCHED_STATE_KEY);
const reset = (cfg) => {
  SHEET = { Config: [['failure_alert_enabled', 'TRUE'], ['admin_phone', '+15550001111'], ['dead_man_switch_enabled', 'TRUE']].concat(cfg || []) };
  L.__reset(); TWILIO = new Error('no twilio'); QUEUE_FAIL = false; SMS = []; SMS_RESULT = { sid: 'SM1' }; OVERDUE = []; FAIL_APPEND = false; ERR = [];
};
const origErr = console.error; console.error = (...a) => { ERR.push(a.join(' ')); };
const T0 = Date.UTC(2026, 9, 16, 12, 5);      // 8:05 AM ET
const env = {};

console.log('failure ledger — offline tests\n');
console.log('Pure helpers');
ok(L.failFingerprint('hub', 'scheduler_job', 'deposit_paid: ok:false [] 12') === L.failFingerprint('hub', 'scheduler_job', 'deposit_paid: ok:false [] 97'), 'the same failure with different numbers has one fingerprint');
ok(L.failFingerprint('hub', 'a', 'x') !== L.failFingerprint('hub', 'b', 'x'), 'different places do not merge');
ok(L.failSeverity('receipt_parse', 'Your credit balance is too low to access the Anthropic API') === 'P0', 'API credits exhausted is P0 even though receipt parsing is normally P2');
ok(L.failSeverity('receipt_parse', 'could not read the PDF') === 'P2', 'ordinary parse failures are P2');
ok(L.failSeverity('door_watchdog', 'problem_alerted: key=problem:lock_set via=sms') === 'P2', 'door watchdog (already texted) is P2 on screen');
ok(L.failSeverity('scheduler_job', 'deposit_paid: ok:false []') === 'P0', 'scheduler job failures are P0');
ok(L.failSeverity('wo_status', "Quota exceeded for quota metric 'Read requests'") === 'P1', 'Sheets quota errors are P1');
ok(L.failSeverity('anything', 'x', 'P1') === 'P1' && L.failSeverity('door_watchdog', 'credit balance', 'P2') === 'P2', 'an explicit severity always wins');
ok(L.failSeverity('mystery', 'mystery') === 'P2', 'unknown defaults to P2 (visible, not noisy)');
let ev = L.failBuildEvent({ where: 'x', err: new Error('boom') }, 5, 'ab12');
ok(ev.Message === 'boom' && ev.ID === '5-ab12' && ev.System === 'hub', 'an Error object becomes its message');
ev = L.failBuildEvent(undefined, 5, 'ab12'); ok(ev.Message === '(no details)' && ev.Where === 'unknown', 'a completely empty report still produces a row');
ev = L.failBuildEvent({ where: 'x', message: 'a\nb'.repeat(500), system: 'Bad Sys!!' }, 5, 'ab12'); ok(ev.Message.length <= 400 && !/\n/.test(ev.Message) && ev.System === 'badsys', 'long/multiline messages and odd system names are cleaned');

console.log('\nreportFailure never throws, never stays silent');
reset();
let r = await L.reportFailure(env, { where: 'wo_status', message: 'Sheets 500' });
ok(r.ok && SHEET.Failure_Events.length === 2 && SHEET.Failure_Events[1][4] === 'wo_status', 'a report appends one event row (tab self-provisions)');
reset(); FAIL_APPEND = true;
r = await L.reportFailure(env, { where: 'wo_status', message: 'x' });
ok(r.ok === false && ERR.some(e => /COULD NOT BE SAVED/.test(e)), 'when the sheet is down it returns ok:false and console.errors the full report (no throw)');
reset();
const bad = {}; bad.self = bad;
r = await L.reportFailure(env, { where: 'x', message: 'm', context: bad });
ok(r.ok === true, 'an unserialisable context cannot break reporting');
reset();
let dropped = 0; for (let i = 0; i < 70; i++) { const q = await L.reportFailure(env, { where: 'loop', message: 'again' }); if (q.dropped) dropped++; }
ok(dropped === 10 && SHEET.Failure_Events.length === 61, 'a runaway loop is capped at 60 events a minute and the rest are counted as dropped');
r = await L.reportFailure(env, { where: 'loop', message: 'again' });
ok(r.dropped === true, 'still capped inside the same minute');

console.log('\nRollup plan (pure)');
const evt = (id, where, msg, sev, ts) => ({ ID: id, Timestamp: ts || '2026-10-16T12:00:00.000Z', System: 'hub', Source: 'worker', Where: where, Ref: '', Severity: sev || 'P0', Message: msg, Context: '' });
const plan = (events, ledger, extra) => L.failRollupPlan(Object.assign({ events, ledger: ledger || [], conditions: [], nowMs: T0 }, extra || {}));
let p = plan([evt('100-a', 'sms', 'twilio down', 'P0'), evt('101-b', 'sms', 'twilio down', 'P0')]);
ok(p.created.length === 1 && p.created[0].Count === 2 && p.created[0].Status === 'open', 'two identical events become ONE ledger row with count 2');
ok(p.sms.length === 1, 'a new open P0 is texted');
const row = Object.assign({}, p.created[0], { _row: 2 });
p = plan([evt('100-a', 'sms', 'twilio down'), evt('101-b', 'sms', 'twilio down')], [row]);
ok(p.created.length === 0 && p.updates.length === 0, 'events already counted (ID <= Last_Event_ID) change nothing (idempotent)');
p = plan([evt('102-c', 'sms', 'twilio down')], [row]);
ok(p.updates.length === 1 && p.updates[0].Count === 3, 'a new event bumps the count');
p = plan([evt('102-c', 'sms', 'twilio down', 'P0')], [Object.assign({}, row, { Severity: 'P2' })]);
ok(p.updates[0].Severity === 'P0', 'severity only ever escalates');
p = plan([evt('103-d', 'sms', 'twilio down')], [Object.assign({}, row, { Status: 'fixed', Fixed_In: 'PR 340' })]);
ok(p.updates[0].Status === 'open' && /reopened/.test(p.updates[0].Notes) && p.updates[0].Count === 1 && p.sms.length === 1, 'a recurrence after "fixed" reopens, notes the build, and alerts again');
p = plan([evt('103-d', 'sms', 'twilio down')], [Object.assign({}, row, { Status: 'wontfix' })]);
ok(p.updates[0].Status === 'wontfix' && p.updates[0].Count === 3 && p.sms.length === 0, 'won\'t-fix keeps counting but never alerts');
p = plan([], [Object.assign({}, row, { Status: 'acknowledged' })]);
ok(p.sms.length === 0, 'acknowledged problems are not re-texted');
const notified = Object.assign({}, row, { Notified_At: new Date(T0 - 3600000).toISOString(), Notified_Count: 2 });
p = plan([], [notified]); ok(p.sms.length === 0, 'texted an hour ago and nothing new: quiet');
p = plan([], [Object.assign({}, notified, { Count: 5 })]); ok(p.sms.length === 0, 'grown but texted only an hour ago: still quiet (6h repeat guard)');
p = plan([], [Object.assign({}, notified, { Count: 5, Notified_At: new Date(T0 - 7 * 3600000).toISOString() })]); ok(p.sms.length === 1, 'grown and texted 7 h ago: texted again');
p = plan([], [Object.assign({}, notified, { Notified_At: new Date(T0 - 25 * 3600000).toISOString() })]); ok(p.sms.length === 1, 'still open and unacknowledged after 25 h: daily reminder');
p = plan([evt('100-a', 'scheduler_job', 'x')], [], { legacyAlerted: (w) => w === 'scheduler_job' });
ok(p.sms.length === 0 && p.quiet.length === 1, 'already texted by the older alert path: recorded as notified, not texted twice');
p = plan([evt('100-a', 'x', 'p1 thing', 'P1')]); ok(p.sms.length === 0 && p.created[0].Severity === 'P1', 'P1 is never texted immediately');
// conditions
p = plan([], [], { conditions: [{ key: 'overdue:daily_receipts', where: 'scheduler:daily_receipts', severity: 'P0', message: 'overdue' }] });
ok(p.created.length === 1 && p.created[0].Source === 'condition' && p.sms.length === 1, 'an overdue-job condition creates a P0 row and texts');
const crow = Object.assign({}, p.created[0], { _row: 3, Notified_At: new Date(T0).toISOString(), Notified_Count: 1 });
p = plan([], [crow], { conditions: [{ key: 'overdue:daily_receipts', where: 'scheduler:daily_receipts', severity: 'P0', message: 'still overdue' }] });
ok(p.updates.length === 1 && p.updates[0].Count === 1 && p.updates[0].Message === 'still overdue' && p.sms.length === 0, 'a persisting condition refreshes Last_Seen without inflating the count or re-texting');
p = plan([], [crow], { conditions: [] });
ok(p.updates[0].Status === 'fixed' && /cleared/.test(p.updates[0].Notes), 'a condition that stops being true clears itself');

// ── Oct 21 2026: ledger self-healing (the 32 open problems on Needs Attention) ──
console.log('\nSelf-healing (Oct 21 2026)');
const DAY = 86400000;
const old = (sev, days, extra) => Object.assign({}, row, { _row: 7, Severity: sev, Source: 'worker', Last_Seen: new Date(T0 - days * DAY).toISOString(), Notified_At: new Date(T0 - days * DAY).toISOString(), Notified_Count: 1 }, extra || {});
p = plan([], [old('P1', 4)]);
ok(p.updates.length === 1 && p.updates[0].Status === 'fixed' && /quiet/.test(p.updates[0].Fixed_In) && /reopens if it happens again/.test(p.updates[0].Notes), 'a P1 that has not recurred for 4 days closes itself and says it will reopen');
p = plan([], [old('P1', 2)]); ok(p.updates.length === 0, 'a P1 quiet for only 2 days stays open');
p = plan([], [old('P2', 4)]); ok(p.updates.length === 1 && p.updates[0].Status === 'fixed', 'a quiet P2 closes after 3 days');
p = plan([], [old('P0', 5)]); ok(p.updates.length === 0, 'a P0 is NOT closed after 5 quiet days (money/door/text failures wait 7)');
p = plan([], [old('P0', 8)]); ok(p.updates.length === 1 && p.updates[0].Status === 'fixed', 'a P0 quiet for 8 days closes');
p = plan([], [old('P1', 9, { Status: 'acknowledged' })]); ok(p.updates.length === 1 && p.updates[0].Status === 'fixed', 'an acknowledged row also closes when quiet');
p = plan([], [old('P1', 9, { Status: 'wontfix' })]); ok(p.updates.length === 0, "won't-fix rows are left alone");
p = plan([], [old('P1', 9, { Source: 'condition', Fingerprint: 'cond|x' })], { conditions: [{ key: 'x', where: 'w', severity: 'P1', message: 'still true' }] });
ok(p.updates.every(u => u.Status !== 'fixed'), 'condition rows are never quiet-closed (they follow whether they are still true)');
const closed = plan([], [old('P1', 4)]).updates[0];
p = plan([evt('900-z', 'sms', 'twilio down', 'P0')], [Object.assign({}, closed, { Last_Event_ID: '100-a' })]);
ok(p.updates[0].Status === 'open' && /reopened/.test(p.updates[0].Notes) && p.sms.length === 1, 'a quiet-closed problem that happens again reopens and alerts again');
p = plan([evt('950-q', 'qb_payables_payment_date_missing', 'WO-1246 err=1 paid invoice(s) have no QuickBooks Payment', 'P2')], [Object.assign({}, row, { Severity: 'P0', Where: 'qb_payables_payment_date_missing', Fingerprint: L.failFingerprint('hub', 'qb_payables_payment_date_missing', 'WO-1246 err=1 paid invoice(s) have no QuickBooks Payment'), Last_Event_ID: '900-a' })]);
ok(p.updates.length === 1 && p.updates[0].Severity === 'P2' && /severity P0 -> P2/.test(p.updates[0].Notes), 'a row that is a P0 only because it was classed P0 when first seen drops to P2 once the latest events are P2 (F-1792452838483)');
ok(L.failSeverity('qb_payables_payment_date_missing', 'WO-1246 err=1 paid invoice(s) have no QuickBooks Payment with a usable date') === 'P2', 'the code classes the display-only QuickBooks date warning as P2');
p = plan([evt('960-q', 'sms', 'twilio down', 'P0')], [Object.assign({}, row, { Severity: 'P2', Last_Event_ID: '900-a' })]);
ok(p.updates[0].Severity === 'P0', 'escalation still works');
// the two switches Brett controls
reset([]); SHEET.Config[0][1] = 'FALSE'; SHEET.Config.push(['dead_man_switch_enabled', 'FALSE']);
await L.failRollupRun(env, { nowMs: T0 });
const sw = SHEET.Failures.slice(1);
ok(sw.find(x => x[1] === 'cond|alerts_off')[2] === 'P2' && sw.find(x => x[1] === 'cond|dead_man_off')[2] === 'P2', 'alerts-off and dead-man-off appear in the ledger as P2 (F-c1792189002339-1 / -2), not as red P0/P1');
ok(SMS.length === 0, '... and cause no text');
// end to end: a quota failure recorded as an event, quiet for 4 days, then closes in the real rollup
reset();
await L.reportFailure(env, { where: 'insp_guard', message: "Sheets API error on GET /values/Insp_Bookings: Quota exceeded for quota metric 'Read requests'" });
await L.failRollupRun(env, { nowMs: T0 });
ok(SHEET.Failures.slice(1).some(x => x[4] === 'insp_guard' && x[10] === 'open'), 'a Sheets quota failure shows up in the ledger as open');
await L.failRollupRun(env, { nowMs: Date.now() + 4 * DAY });
ok(SHEET.Failures.slice(1).find(x => x[4] === 'insp_guard')[10] === 'fixed', '... and closes itself after 4 quiet days in the real rollup');

console.log('\nTexts');
ok(/Hub problem \(3x\)/.test(L.failFormatP0Sms([{ Count: 3, Where: 'scheduler_job', Message: 'deposit' }])), 'single-problem text includes the count');
const multi = L.failFormatP0Sms([1, 2, 3, 4, 5].map(i => ({ Count: 1, Where: 'w' + i, Message: 'm' + i })));
ok(/5 urgent Hub problems/.test(multi) && /\+2 more/.test(multi) && multi.length < 320, 'many problems are consolidated into one short text');
let dg = L.failDigestPlan([{ Status: 'open', Severity: 'P1', Where: 'selftest', Message: '37/39', Last_Seen: new Date(T0 - 3600000).toISOString() }], T0, '');
ok(dg && /1 Hub problem/.test(dg.text) && dg.dateKey === '2026-10-16', 'morning digest lists recent P1s');
ok(L.failDigestPlan([], T0, '2026-10-16') === null, 'one digest per ET day');
ok(L.failDigestPlan([], Date.UTC(2026, 9, 16, 11, 0), '') === null, 'no digest before 8 AM ET');
dg = L.failDigestPlan([{ Status: 'open', Severity: 'P2', Where: 'a', Message: 'b', Last_Seen: new Date(T0).toISOString() }], Date.UTC(2026, 9, 19, 12, 5), '');
ok(dg && /1 minor open/.test(dg.text), 'Mondays also mention minor problems');

console.log('\nFull rollup against the fake sheet');
reset();
await L.reportFailure(env, { where: 'scheduler_job', message: 'deposit_paid: ok:false []' });
await L.reportFailure(env, { where: 'scheduler_job', message: 'deposit_paid: ok:false []' });
await L.reportFailure(env, { where: 'receipt_parse', message: 'Your credit balance is too low to access the Anthropic API.' });
let res = await L.failRollupRun(env, { nowMs: T0 });
ok(res.ok && res.events_in === 3 && res.new_rows >= 2, 'rollup reads the events and writes ledger rows');
const led = SHEET.Failures.slice(1);
ok(led.some(x => x[4] === 'scheduler_job' && x[9] === '2'), 'the two scheduler events are one row with count 2');
ok(led.some(x => x[4] === 'receipt_parse' && x[2] === 'P0'), 'the credit-balance failure is a P0 row');
ok(SMS.length >= 1 && /urgent Hub problems|Hub problem/.test(SMS[0].text) && SMS[0].to === '+15550001111', 'Brett was texted once, consolidated');
ok(SHEET.Config.find(x => x[0] === 'failure_rollup_cursor') && /^\d+:/.test(SHEET.Config.find(x => x[0] === 'failure_rollup_cursor')[1]), 'the cursor was saved');
ok(led.filter(x => x[2] === 'P0' && x[10] === 'open').every(x => x[11]), 'texted rows are marked with Notified_At');
const smsAfter1 = SMS.length;
res = await L.failRollupRun(env, { nowMs: T0 + 15 * 60000 });
ok(res.events_in === 0 && SMS.length === smsAfter1, 'a second run with nothing new reads nothing and texts nothing');
// Event IDs are `<ms>-<4 random chars>` and the rollup skips ID <= Last_Event_ID, so a new event that lands in the SAME millisecond as the
// previous one (this fake sheet is instant) can sort below it and be skipped. Real appends are never that close; let the clock tick here.
await new Promise(r => setTimeout(r, 5));
await L.reportFailure(env, { where: 'scheduler_job', message: 'deposit_paid: ok:false []' });
res = await L.failRollupRun(env, { nowMs: T0 + 30 * 60000 });
ok(res.events_in === 1 && SHEET.Failures.slice(1).find(x => x[4] === 'scheduler_job')[9] === '3' && SMS.length === smsAfter1, 'a new occurrence bumps the count without re-texting inside 6 h');
// alerts off: recorded, not texted, and the condition tells Brett why
const quietInv = () => SHEET.Config.push(['failure_invariants_json', JSON.stringify({ at: T0, items: [], balance: null })]);   // #239: no GitHub token in this fake world, so the real check would add a watch_unreadable row; these two tests are about alert texting
reset([]); SHEET.Config[0][1] = 'FALSE'; quietInv();
await L.reportFailure(env, { where: 'scheduler_job', message: 'boom' });
res = await L.failRollupRun(env, { nowMs: T0 });
ok(SMS.length === 0 && res.alerts_on === false, 'alerts switched off: nothing texted');
ok(SHEET.Failures.slice(1).some(x => x[1] === 'cond|alerts_off' && x[2] === 'P2'), '... but a P2 "alerts are OFF" row explains why on screen (Oct 21 2026: OFF is Brett\'s standing choice, not an emergency)');
SHEET.Config[0][1] = 'TRUE';
res = await L.failRollupRun(env, { nowMs: T0 + 900000 });
ok(SMS.length === 1, 'when Brett switches alerts on, the backlog of urgent problems is texted (once)');
ok(SHEET.Failures.slice(1).find(x => x[1] === 'cond|alerts_off')[10] === 'fixed', 'and the "alerts are OFF" row clears itself');
// SMS failure retried
reset(); SMS_RESULT = { code: 21608, message: 'unverified' }; quietInv();
await L.reportFailure(env, { where: 'scheduler_job', message: 'boom' });
res = await L.failRollupRun(env, { nowMs: T0 });
ok(res.ok === false && res.errors.some(e => e.step === 'notify_p0') && !SHEET.Failures.slice(1).find(x => x[4] === 'scheduler_job')[11], 'a failed alert text is reported as a job error and the row stays un-notified');
SMS_RESULT = { sid: 'SM2' }; res = await L.failRollupRun(env, { nowMs: T0 + 900000 });
ok(SMS.length === 2 && SHEET.Failures.slice(1).find(x => x[4] === 'scheduler_job')[11], 'next run retries the text and marks it');
// overdue scheduler job
reset(); OVERDUE = [{ name: 'daily_receipts', reason: 'has not run for 2026-10-16' }];
res = await L.failRollupRun(env, { nowMs: T0 });
ok(SHEET.Failures.slice(1).some(x => x[1] === 'cond|overdue:daily_receipts' && x[2] === 'P0'), 'an overdue scheduler job becomes a P0 ledger row');
// morning digest
reset(); await L.reportFailure(env, { where: 'selftest', message: '37/39 passed' });
res = await L.failRollupRun(env, { nowMs: T0 });
ok(SMS.some(s => /🟠/.test(s.text)) && SHEET.Config.find(x => x[0] === 'failure_digest_last_date')[1] === '2026-10-16', 'P1s go out in the 8 AM digest and the date is recorded');
// header drift and bad cursor
reset(); await L.reportFailure(env, { where: 'x', message: 'y' }); SHEET.Failures[0][0] = 'Oops';
let thrown = ''; try { await L.failRollupRun(env, { nowMs: T0 }); } catch (e) { thrown = e.message; }
ok(/header row changed/.test(thrown), 'a changed ledger header makes the job fail loudly instead of writing to the wrong columns');
reset(); await L.reportFailure(env, { where: 'x', message: 'y' }); SHEET.Config.push(['failure_rollup_cursor', '9:nope']);
res = await L.failRollupRun(env, { nowMs: T0 });
ok(res.events_in === 1, 'a cursor that no longer matches the sheet falls back to a full read');

console.log('\nEndpoints');
reset(); await L.reportFailure(env, { where: 'a', message: 'one', severity: 'P2' }); await L.reportFailure(env, { where: 'b', message: 'two', severity: 'P0' });
await L.failRollupRun(env, { nowMs: T0 });
let o = await L.failOpenList(env, new URL('https://x/failures/open'));
ok(o.status === 200 && o.body.ok && o.body.counts.P0 >= 1 && o.body.failures[0].Severity === 'P0' && !('_row' in o.body.failures[0]), 'open list is sorted worst first, counts included, no internal fields');
const id0 = o.body.failures.find(f => f.Where === 'a').ID;
let u = await L.failUpdate(env, { id: id0, status: 'acknowledged', notes: 'looking' });
ok(u.status === 200 && u.body.failure.Status === 'acknowledged' && /looking/.test(u.body.failure.Notes), 'acknowledge saves and reads back');
ok((await L.failUpdate(env, { id: id0, status: 'bogus' })).status === 400, 'bad status refused');
ok((await L.failUpdate(env, { id: 'nope', status: 'fixed' })).status === 404, 'unknown id is a 404, not a silent no-op');
const mk = (tok, body) => ({ request: { headers: { get: (h) => (h === 'X-Auth-Token' ? tok : h === 'User-Agent' ? 'UA' : '') } }, body });
env.WORKER_SECRET = 'adm'; env.FAILURE_INGEST_TOKEN = 'ing';
reset();
let a = mk('', { system: 'barrelco', where: 'checkout', message: 'boom', severity: 'P0' });
r = await L.failReportEndpoint(env, a.request, a.body);
ok(r.status === 200 && SHEET.Failure_Events[1][2] === 'page:barrelco' && SHEET.Failure_Events[1][6] === 'P2', 'an anonymous page report is forced to P2 and tagged page:');
a = mk('ing', { system: 'barrelco', where: 'checkout', message: 'boom', severity: 'P0' });
r = await L.failReportEndpoint(env, a.request, a.body);
ok(r.status === 200 && SHEET.Failure_Events[2][2] === 'barrelco' && SHEET.Failure_Events[2][6] === 'P0', 'a caller with the ingest token may set system and severity');
a = mk('', { where: 'x' }); r = await L.failReportEndpoint(env, a.request, a.body); ok(r.status === 400, 'a report without a message is refused');
FAIL_APPEND = true; a = mk('', { where: 'x', message: 'm' }); r = await L.failReportEndpoint(env, a.request, a.body); ok(r.status === 503, 'if the report could not be saved the caller is told (503)');
FAIL_APPEND = false;
reset(); for (let i = 0; i < 25; i++) { a = mk('', { where: 'spam', message: 'm' + i }); r = await L.failReportEndpoint(env, a.request, a.body); }
ok(r.status === 429, 'anonymous spam is rate limited (429)');
reset(); r = await L.reportFailure(env, { where: 'real', message: 'important' }); ok(r.ok, 'real reports still get through while anonymous spam is capped');

console.log('\nA3a: daily checks');
ok(JSON.stringify(L.failDuplicateIds(['1', '2', '2', ' 3', '3', '', '4'])) === '["2","3"]', 'duplicate ids found, blanks ignored');
const NOW = T0;
let st = L.failMessageQueueStats([
  { Status: 'pending', Active: 'TRUE', Send_After: new Date(NOW - 8 * 3600000).toISOString() },
  { Status: 'pending', Active: 'TRUE', Send_After: new Date(NOW - 1 * 3600000).toISOString() },
  { Status: 'pending', Active: 'FALSE', Send_After: new Date(NOW - 9 * 3600000).toISOString() },
  { Status: 'pending', Active: 'TRUE', Send_After: '' },
  { Status: 'failed', Created_Date: new Date(NOW - 2 * 3600000).toISOString() },
  { Status: 'failed', Created_Date: new Date(NOW - 50 * 3600000).toISOString() },
  { Status: 'sent' }], NOW);
ok(st.stuck === 1 && st.oldest_hours === 8 && st.failed24 === 1, 'stuck = active pending text >6 h past its send time; failed counted for 24 h only; held/inactive/old rows ignored');
let it = L.failInvariantItems({ dup: [{ tab: 'Message_Queue', ids: ['298'] }, { tab: 'Work_Orders', ids: [] }], mq: { stuck: 2, oldest_hours: 9, failed24: 0 }, twilio: { balance: 8.5 }, errors: [{ check: 'message_queue', error: 'boom' }] });
ok(it.length === 4 && it.find(x => x.key === 'inv:dup:Message_Queue').severity === 'P1' && it.find(x => x.key === 'inv:twilio_balance').severity === 'P0' && it.find(x => x.key === 'inv:check_failed:message_queue'), 'items: duplicates P1, Twilio under $10 P0, and a check that could not run is itself an item');
ok(L.failInvariantItems({ twilio: { balance: 18 } })[0].severity === 'P1' && L.failInvariantItems({ twilio: { balance: 80 } }).length === 0, 'Twilio $10-$25 is P1; healthy balance raises nothing');
// full run against fake sheet
reset();
SHEET.Message_Queue = [['ID', 'Status', 'Active', 'Send_After', 'Created_Date'], ['1', 'pending', 'TRUE', new Date(T0 - 9 * 3600000).toISOString(), ''], ['2', 'sent', 'TRUE', '', ''], ['2', 'sent', 'TRUE', '', '']];
SHEET.Work_Orders = [['Vendor_Needs_Access', 'ID'], ['', 'WO-1'], ['', 'WO-2']];
const envT = { TWILIO_SID: 'AC1', TWILIO_API_SID: 'SK1', TWILIO_API_KEY: 'k' }; TWILIO = { body: { balance: '7.10' } };
res = await L.failRollupRun(envT, { nowMs: T0 });
const rowsA = SHEET.Failures.slice(1).map(x => x[1]);
ok(rowsA.includes('cond|inv:dup:Message_Queue') && rowsA.includes('cond|inv:mq_stuck') && rowsA.includes('cond|inv:twilio_balance') && !rowsA.includes('cond|inv:dup:Work_Orders'), 'the daily checks put duplicate IDs, a stuck text and a low Twilio balance on the ledger (WO header is not column A: found by name)');
ok(SMS.length >= 1 && /Twilio balance|Hub problem/.test(SMS[0].text), 'a low Twilio balance (P0) texts');
const storedCfg = SHEET.Config.find(x => x[0] === 'failure_invariants_json');
ok(storedCfg && JSON.parse(storedCfg[1]).items.length >= 3, 'the result is stored in Config so the next 15-minute runs do not re-read every tab');
const reads = []; const origSR = sheetsRequest;
SHEET.Message_Queue.splice(2, 1);                                // fix the duplicate; the stored result is still fresh, so nothing changes yet
res = await L.failRollupRun(envT, { nowMs: T0 + 900000 });
ok(SHEET.Failures.slice(1).find(x => x[1] === 'cond|inv:dup:Message_Queue')[10] === 'open', 'within 20 h the stored result is used (no re-read)');
res = await L.failRollupRun(envT, { nowMs: T0 + 21 * 3600000 });
ok(SHEET.Failures.slice(1).find(x => x[1] === 'cond|inv:dup:Message_Queue')[10] === 'fixed', 'after 20 h the checks re-run and a repaired problem clears itself');
reset(); TWILIO = new Error('Twilio down');
res = await L.failRollupRun(envT, { nowMs: T0 });
ok(SHEET.Failures.slice(1).some(x => x[1] === 'cond|inv:check_failed:twilio_balance' && x[2] === 'P1'), 'if the Twilio check cannot run, that is itself a visible problem (never silent)');
reset(); TWILIO = { body: { balance: '50' } };
const storedBad = JSON.parse(JSON.stringify([['failure_invariants_json', '{not json']])); SHEET.Config.push(storedBad[0]);
res = await L.failRollupRun(envT, { nowMs: T0 });
ok(res.ok !== undefined && !SHEET.Failures.slice(1).some(x => /inv:run_failed/.test(x[1])), 'a corrupt stored result is simply recomputed');

console.log('\nA3a: auto-queue of problems left open > 24 h');
const lrow = (o) => Object.assign({ ID: 'F1', Fingerprint: 'hub|x|y', Severity: 'P0', System: 'hub', Where: 'receipt_parse', Message: 'credit balance too low', Count: '19', Status: 'open', First_Seen: new Date(T0 - 30 * 3600000).toISOString(), Last_Seen: new Date(T0).toISOString(), Notes: '', _row: 2 }, o);
ok(L.failQueuePlan([lrow({})], T0).length === 1, 'P0 open 30 h is queued');
ok(L.failQueuePlan([lrow({ First_Seen: new Date(T0 - 5 * 3600000).toISOString() })], T0).length === 0, 'not before 24 h');
ok(L.failQueuePlan([lrow({ Severity: 'P2' })], T0).length === 0 && L.failQueuePlan([lrow({ Status: 'fixed' })], T0).length === 0 && L.failQueuePlan([lrow({ Status: 'wontfix' })], T0).length === 0, 'minor, fixed and won\'t-fix problems are never queued');
ok(L.failQueuePlan([lrow({ Notes: '2026-10-16 queued: Ops_Build_Queue #77' })], T0).length === 0, 'already queued: never twice');
ok(L.failQueuePlan([lrow({ Fingerprint: 'cond|alerts_off' })], T0).length === 0, 'switches Brett flips himself are not build work');
ok(L.failQueuePlan([1, 2, 3, 4, 5].map(i => lrow({ ID: 'F' + i, _row: i + 1 })), T0).length === 3, 'at most 3 per run (a pile-up cannot flood the queue)');
ok(/^Fix: receipt_parse/.test(L.failQueueItem(lrow({})).title) && /Needs Attention ID F1/.test(L.failQueueItem(lrow({})).problem), 'queue item names the place and the ledger ID');
const R0 = Date.now();
reset(); await L.reportFailure(env, { where: 'receipt_parse', message: 'credit balance too low' });
await L.failRollupRun(env, { nowMs: R0 });
res = await L.failRollupRun(env, { nowMs: R0 + 30 * 3600000 });
const q = SHEET.Ops_Build_Queue;
ok(res.queued === 1 && q && q.length === 2 && q[1][10] === 'proposed' && q[1][11] === 'failure-ledger' && /Fix: receipt_parse/.test(q[1][2]), 'after 24 h an open P0 lands in Ops_Build_Queue as "proposed" (Brett still decides)');
ok(/queued: Ops_Build_Queue #1/.test(SHEET.Failures.slice(1).find(x => x[4] === 'receipt_parse')[15]), 'the ledger row records which queue item it became');
res = await L.failRollupRun(env, { nowMs: R0 + 31 * 3600000 });
ok(res.queued === 0 && SHEET.Ops_Build_Queue.length === 2, 'and the next run does not queue it again');
reset(); await L.reportFailure(env, { where: 'receipt_parse', message: 'credit balance too low' });
await L.failRollupRun(env, { nowMs: R0 }); QUEUE_FAIL = true;
res = await L.failRollupRun(env, { nowMs: R0 + 30 * 3600000 });
ok(res.ok === false && res.errors.some(e => e.step === 'queue_item') && !/queued:/.test(SHEET.Failures.slice(1).find(x => x[4] === 'receipt_parse')[15]), 'if the queue write fails the job reports it and the ledger is not marked queued (it retries)');

console.log('\nA3a: the Apps Script scheduler token may report with real severities');
reset(); SHEET.Config.push(['Scheduler_Token', 'sched-secret-token-0123456789abcdef0123456789']);
env.WORKER_SECRET = 'adm'; env.FAILURE_INGEST_TOKEN = '';
a = mk('sched-secret-token-0123456789abcdef0123456789', { system: 'scheduler', source: 'apps-script', where: 'worker_probe:barrel-co', message: 'barrel-co /health HTTP 502', severity: 'P1' });
r = await L.failReportEndpoint(env, a.request, a.body);
ok(r.status === 200 && SHEET.Failure_Events[1][2] === 'scheduler' && SHEET.Failure_Events[1][6] === 'P1', 'the scheduler token is trusted: system and severity are kept');
a = mk('wrong-token', { system: 'scheduler', where: 'x', message: 'm', severity: 'P0' });
r = await L.failReportEndpoint(env, a.request, a.body);
ok(r.status === 200 && SHEET.Failure_Events[2][6] === 'P2' && SHEET.Failure_Events[2][2] === 'page:scheduler', 'a wrong token is treated as anonymous (P2, tagged page:)');

console.log('\nA3b: summary for the outside watcher');
const sm = L.failStatusSummary([
  { ID: 'a', Severity: 'P0', Status: 'open', Where: 'sms', Message: 'twilio down', Count: '4', First_Seen: '2026-10-16T10:00:00Z' },
  { ID: 'b', Severity: 'P0', Status: 'acknowledged', Where: 'x', Message: 'seen', Count: '1', First_Seen: '2026-10-16T09:00:00Z' },
  { ID: 'c', Severity: 'P1', Status: 'open', Where: 'y', Message: 'important', Count: '1', First_Seen: '2026-10-16T08:00:00Z' },
  { ID: 'd', Severity: 'P0', Status: 'fixed', Where: 'z', Message: 'old', Count: '9', First_Seen: '2026-10-15T08:00:00Z' }]);
ok(sm.ok && sm.open === 3 && sm.P0 === 2 && sm.P1 === 1 && sm.p0_unack.length === 1 && sm.p0_unack[0].id === 'a' && sm.p0_unack[0].count === 4, 'summary counts open problems and lists only urgent ones nobody has acknowledged');
ok(L.failStatusSummary([1, 2, 3, 4, 5, 6, 7].map(i => ({ ID: 'i' + i, Severity: 'P0', Status: 'open', Where: 'w', Message: 'm', Count: '1', First_Seen: '2026-10-16T0' + i + ':00:00Z' }))).p0_unack.length === 5, 'at most 5 listed (the rest are in the total)');
reset();
let sres = await L.failStatusForScheduler(env);
ok(sres.ok && sres.open === 0, 'no ledger tab yet is simply "nothing open"');
await L.reportFailure(env, { where: 'receipt_parse', message: 'credit balance too low' }); await L.failRollupRun(env, { nowMs: Date.now() });
sres = await L.failStatusForScheduler(env);
ok(sres.ok && sres.p0_unack.length >= 1 && sres.p0_unack[0].where === 'receipt_parse', 'a real P0 in the ledger shows up for the watcher');
{ const keep = SHEET; SHEET = null; sres = await L.failStatusForScheduler(env); SHEET = keep; ok(sres.ok === false && /could not read the failure ledger/.test(sres.error), 'if the ledger cannot be read the summary says so (the watcher then emails about it; never a quiet "nothing wrong")'); }
ok(/function failStatusForScheduler/.test(src) && /failures: await failStatusForScheduler\(env\)/.test(grab('schedStatusHandler', 'async')), '/cron/status carries the ledger summary');

console.log('\n#247: "Fix:" queue rows close when the check stays green, reopen when it comes back');
{
  const D1 = '2026-11-29', D0 = '2026-11-28';
  const led = (id, status, notes, extra) => Object.assign({ ID: id, Status: status, Notes: notes, Fixed_In: 'cleared automatically', Count: 3, _row: 2 }, extra || {});
  const q = (id, status, extra) => Object.assign({ ID: id, Approved_By: 'failure-ledger', Status: status, Problem: 'Seen 3 time(s). Needs Attention ID F-1.', PR_Number: '', Build_State: '', Held_Note: '', Title: 'Fix: x' }, extra || {});
  const link = 'queued: Ops_Build_Queue #';
  let p = L.failQueueReconcilePlan([led('F-1', 'fixed', '2026-11-20 ' + link + '7')], [q('7', 'greenlit')], D1);
  ok(p.close.length === 0 && p.stamps.length === 1 && /green 1\/2 2026-11-29/.test(p.stamps[0].notes), 'plan: first green pass only stamps "green 1/2"');
  p = L.failQueueReconcilePlan([led('F-1', 'fixed', link + '7 | green 1/2 ' + D0)], [q('7', 'greenlit')], D1);
  ok(p.close.length === 1 && p.close[0].was === 'greenlit' && /green 2\/2 2026-11-29/.test(p.stamps[0].notes), 'plan: second daily pass closes the greenlit row');
  p = L.failQueueReconcilePlan([led('F-1', 'fixed', link + '7 | green 1/2 ' + D1)], [q('7', 'greenlit')], D1);
  ok(p.close.length === 0 && p.stamps.length === 0, 'plan: a second run on the same day changes nothing (the pass counts once a day)');
  p = L.failQueueReconcilePlan([led('F-1', 'fixed', link + '7 | green 2/2 ' + D0)], [q('7', 'proposed')], D1);
  ok(p.close.length === 1 && p.close[0].was === 'proposed', 'plan: already 2/2 closes a proposed row too');
  p = L.failQueueReconcilePlan([led('F-1', 'fixed', link + '7 | green 2/2 ' + D0)], [q('7', 'prepared'), ], D1);
  ok(p.close.length === 0 && p.note.length === 1, 'plan: a prepared row is NOT closed, it only gets a note');
  p = L.failQueueReconcilePlan([led('F-1', 'fixed', link + '7 | green 2/2 ' + D0)], [q('7', 'prepared', { Held_Note: 'x already green' })], D1);
  ok(p.note.length === 0, 'plan: the green note is added once');
  p = L.failQueueReconcilePlan([led('F-1', 'fixed', link + '7 | green 2/2 ' + D0)], [q('7', 'building')], D1);
  ok(p.close.length === 0 && p.note.length === 1, 'plan: a building row is note-only');
  for (const [name, row] of [['PR number', q('7', 'greenlit', { PR_Number: '412' })], ['closed by hand (done)', q('7', 'done')], ['dropped', q('7', 'dropped')], ['not filed by the ledger', q('7', 'greenlit', { Approved_By: 'Brett' })], ['points at another ledger row', q('7', 'greenlit', { Problem: 'Needs Attention ID F-99.' })]]) {
    p = L.failQueueReconcilePlan([led('F-1', 'fixed', link + '7 | green 2/2 ' + D0)], [row], D1);
    ok(p.close.length === 0 && p.note.length === 0 && p.reopen.length === 0, 'plan: ' + name + ' is never closed');
  }
  p = L.failQueueReconcilePlan([led('F-1', 'open', link + '7 | green 1/2 ' + D0)], [q('7', 'greenlit')], D1);
  ok(p.stamps.length === 1 && !/green/.test(p.stamps[0].notes) && p.close.length === 0, 'plan: red again wipes the green count');
  const closedRow = (extra) => q('7', 'done', Object.assign({ Build_State: 'auto-closed', Held_Note: 'Auto-closed 2026-11-28 ... Was proposed.' }, extra || {}));
  p = L.failQueueReconcilePlan([led('F-1', 'open', link + '7')], [closedRow()], D1);
  ok(p.reopen.length === 1 && p.reopen[0].to === 'proposed', 'plan: a failure that came back reopens the auto-closed row to its saved status');
  p = L.failQueueReconcilePlan([led('F-1', 'open', link + '7')], [closedRow({ PR_Number: '9' })], D1);
  ok(p.reopen.length === 0, 'plan: a row with a PR is never reopened');
  p = L.failQueueReconcilePlan([led('F-1', 'open', link + '7')], [q('7', 'done', { Build_State: 'live' })], D1);
  ok(p.reopen.length === 0, 'plan: a row closed by hand or by a merged PR is never reopened');
  p = L.failQueueReconcilePlan([led('F-1', 'acknowledged', link + '7')], [closedRow({ Held_Note: 'no marker' })], D1);
  ok(p.reopen.length === 1 && p.reopen[0].to === 'greenlit', 'plan: acknowledged counts as back; no saved status falls back to greenlit');
  const many = [], qs = [];
  for (let i = 1; i <= 14; i++) { many.push(led('F-' + i, 'fixed', link + i + ' | green 2/2 ' + D0, { _row: i + 1 })); qs.push(q(String(i), 'greenlit', { Problem: 'Needs Attention ID F-' + i + '.' })); }
  p = L.failQueueReconcilePlan(many, qs, D1);
  ok(p.close.length === 10, 'plan: at most 10 queue changes per run (the rest wait for tomorrow)');

  // full run through failRollupRun with the fake sheet
  const setup = (qStatus) => {
    reset(); SHEET.Message_Queue = [['ID', 'Status', 'Active', 'Send_After', 'Created_Date']];
    SHEET.Config.push(['failure_invariants_json', JSON.stringify({ at: Date.UTC(2026, 10, 29, 12), items: [], balance: null })]);
    SHEET.Failures = [L.FAIL_LEDGER_COLS.slice()];
    const row = { ID: 'F-1', Fingerprint: 'hub|x|y', Severity: 'P1', System: 'hub', Where: 'x', Message: 'y', Source: 'event', First_Seen: '2026-11-10T00:00:00.000Z', Last_Seen: '2026-11-10T00:00:00.000Z', Count: '3', Status: 'fixed', Fixed_In: 'quiet - closed automatically', Notes: '2026-11-11 queued: Ops_Build_Queue #1' };
    SHEET.Failures.push(L.FAIL_LEDGER_COLS.map(c => row[c] === undefined ? '' : String(row[c])));
    SHEET.Ops_Build_Queue = [OPS_QUEUE_COLS.slice(), OPS_QUEUE_COLS.map(c => ({ ID: '1', Title: 'Fix: x - y', Status: qStatus, Approved_By: 'failure-ledger', Problem: 'Needs Attention ID F-1.' }[c] || ''))];
    QUEUE_WRITE_FAIL = false;
  };
  const qv = (c) => SHEET.Ops_Build_Queue[1][OPS_QUEUE_COLS.indexOf(c)];
  const notesOf = () => SHEET.Failures[1][L.FAIL_LEDGER_COLS.indexOf('Notes')];
  const DAY = 86400000, T1 = Date.UTC(2026, 10, 29, 12, 0);
  setup('greenlit');
  let rr = await L.failRollupRun({}, { nowMs: T1 });
  ok(qv('Status') === 'greenlit' && /green 1\/2 2026-11-29/.test(notesOf()), 'run 1: stamped green 1/2, queue row untouched');
  await L.failRollupRun({}, { nowMs: T1 + 900000 });
  ok(qv('Status') === 'greenlit' && /green 1\/2 2026-11-29/.test(notesOf()), 'same day again (Config date gate): nothing changes');
  rr = await L.failRollupRun({}, { nowMs: T1 + DAY });
  ok(qv('Status') === 'done' && qv('Build_State') === 'auto-closed' && /Was greenlit\./.test(qv('Held_Note')) && /green for 2 daily passes/.test(qv('Held_Note')) && /auto-closed 2026-11-30/.test(notesOf()) && rr.ok, 'run 2: queue row done / auto-closed with the dated note; ledger notes say so');
  const snap = JSON.stringify(SHEET.Ops_Build_Queue);
  await L.failRollupRun({}, { nowMs: T1 + 2 * DAY });
  ok(JSON.stringify(SHEET.Ops_Build_Queue) === snap, 'run 3: a closed row is left alone (idempotent)');
  // the failure comes back
  SHEET.Failures[1][L.FAIL_LEDGER_COLS.indexOf('Status')] = 'open';
  SHEET.Failures[1][L.FAIL_LEDGER_COLS.indexOf('Last_Seen')] = new Date(T1 + 3 * DAY - 3600000).toISOString();   // it just fired again, so the ledger's own quiet-close does not shut it
  rr = await L.failRollupRun({}, { nowMs: T1 + 3 * DAY });
  ok(qv('Status') === 'greenlit' && qv('Build_State') === 'reopened' && /Reopened 2026-12-02: the failure came back/.test(qv('Held_Note')), 'failure back: queue row returns to greenlit with the reopen note');
  // write failure is reported, not swallowed
  setup('greenlit'); await L.failRollupRun({}, { nowMs: T1 });
  QUEUE_WRITE_FAIL = true; rr = await L.failRollupRun({}, { nowMs: T1 + DAY });
  ok(rr.ok === false && rr.errors.some(e => e.step === 'queue_auto_close' && /HTTP 500/.test(e.error)) && qv('Status') === 'greenlit', 'a queue write failure lands in errors and the row stays as it was');
  QUEUE_WRITE_FAIL = false; rr = await L.failRollupRun({}, { nowMs: T1 + 2 * DAY });
  ok(qv('Status') === 'done', 'the next day retries and closes it (date gate was not set after the failed pass)');
  // staging: only TEST- rows
  setup('greenlit'); await L.failRollupRun({ STAGING: '1' }, { nowMs: T1 }); await L.failRollupRun({ STAGING: '1' }, { nowMs: T1 + DAY });
  ok(qv('Status') === 'greenlit', 'staging: a non-TEST- row is never touched');
  // dry run
  setup('greenlit'); await L.failRollupRun({}, { nowMs: T1 });
  const errs = []; const dry = await L.failQueueReconcileRun({}, [{ ID: 'F-1', Status: 'fixed', Notes: '2026-11-11 queued: Ops_Build_Queue #1 | green 1/2 2026-11-29', _row: 2, Fixed_In: 'x', Count: 3 }], T1 + DAY, errs, { dry: true });
  ok(dry.plan.close.join() === '1' && qv('Status') === 'greenlit' && errs.length === 0, 'dry run: returns the plan and writes nothing');
}
console.log('\n#239: idea-pipeline health (watch_pipeline)');
{
  const N = Date.UTC(2026, 10, 29, 12, 0), D = 86400000, iso = (t) => new Date(t).toISOString();
  const fresh = { digest_at: N - D, state_seen: true, radar_at: N - D, radar_nights: [{ items: 40 }, { items: 30 }, { items: 20 }], home: { last_event: 'COMPLETE', detail: '3 items' }, scout_at: N - 2 * D };
  let w = L.watchHealthPlan(fresh, N);
  ok(w.length === 0, 'plan: everything fresh raises nothing');
  w = L.watchHealthPlan(Object.assign({}, fresh, { digest_at: N - 4 * D }), N);
  ok(w.length === 1 && w[0].key === 'watch_videos' && w[0].severity === 'P1' && w[0].where === 'watch_pipeline' && /since 2026-11-25 \(4 days\)/.test(w[0].message), 'plan: videos stale 4 days -> one P1 watch_videos naming the date and age');
  ok(L.watchHealthPlan(Object.assign({}, fresh, { digest_at: N - 3 * D + 1000 }), N).length === 0, 'plan: just under 3 days is still fine');
  w = L.watchHealthPlan(Object.assign({}, fresh, { radar_at: N - 5 * D, home: { last_event: 'ERROR', detail: 'PC asleep' } }), N);
  ok(w.length === 1 && w[0].key === 'watch_radar' && /PC asleep/.test(w[0].message), 'plan: radar stale -> watch_radar with the home runner text as the cause');
  w = L.watchHealthPlan(Object.assign({}, fresh, { radar_nights: [{ items: 3 }, { items: 1 }, { items: 0 }] }), N);
  ok(w.length === 1 && w[0].key === 'watch_radar' && /almost nothing \(4 items/.test(w[0].message), 'plan: low-yield radar (4 items over 3 nights) is flagged');
  ok(L.watchHealthPlan(Object.assign({}, fresh, { radar_nights: [{ items: 3 }] }), N).length === 0, 'plan: only one night of history known -> low-yield rule stays quiet');
  ok(L.watchHealthPlan(Object.assign({}, fresh, { scout_at: N - 4 * D }), N).length === 0, 'plan: Scout 4 days old (Monday case) does NOT alarm: its limit is 5 days');
  w = L.watchHealthPlan(Object.assign({}, fresh, { scout_at: N - 6 * D }), N);
  ok(w.length === 1 && w[0].key === 'watch_scout', 'plan: Scout 6 days old -> watch_scout');
  w = L.watchHealthPlan({ unreadable: { file: 'home/status.json', why: 'GitHub answered HTTP 403' } }, N);
  ok(w.length === 1 && w[0].key === 'watch_unreadable' && w[0].severity === 'P1' && /403/.test(w[0].message) && /GITHUB_READ_TOKEN/.test(w[0].message), 'plan: unreadable repo -> ONE watch_unreadable, P1, says how to fix');
  w = L.watchHealthPlan({}, N);
  ok(w.map(x => x.key).sort().join() === 'watch_radar,watch_scout,watch_videos', 'plan: missing fields are reported, never treated as healthy');
  w = L.watchHealthPlan(Object.assign({}, fresh, { digest_at: N - 9 * D, radar_at: N - 9 * D, scout_at: N - 9 * D }), N);
  ok(w.length === 3, 'plan: all three stale -> three separate conditions');
  ok(L.watchScoutNewest(['2026-11-20T00:00:00Z', '2026-11-27T00:00:00Z', '2026-11-28T00:00:00Z', 'junk'], ['scout-reuse-radar', 'scout-reuse-radar', 'Brett', 'scout-reuse-radar']) === Date.parse('2026-11-27T00:00:00Z'), 'scoutNewest: only Scout-filed rows count, newest wins, junk dates ignored');
  ok(L.watchScoutNewest([], []) === null, 'scoutNewest: no rows -> null');

  const files = (over) => (p) => {
    const m = Object.assign({
      'video-digests/state.json': { status: 200, body: { done: { a: iso(N - 5 * D), b: iso(N - 2 * D) } } },
      'home/status.json': { status: 200, body: { last_event: 'COMPLETE', last_seen: iso(N - D), detail: 'ok' } },
      'radar/shortlist/latest.json': { status: 200, body: { generated: iso(N - D), items: [1, 2, 3] } },
      'radar/shortlist': { status: 200, body: [{ name: 'latest.json' }, { name: '2026-11-27.json' }, { name: '2026-11-28.json' }, { name: '2026-11-26.json' }] },
      'radar/shortlist/2026-11-28.json': { status: 200, body: { generated: iso(N - 2 * D), items: [1] } },
      'radar/shortlist/2026-11-27.json': { status: 200, body: { generated: iso(N - 3 * D), items: [] } },
    }, over || {});
    return m[p] || { status: 404, body: 'nf' };
  };
  const envG = { GITHUB_READ_TOKEN: 'ghp_abc123' };
  GH = files(); GH_CALLS = [];
  let c = await L.watchHealthCollect(envG, N, N - D);
  ok(!c.unreadable && c.digest_at === N - 2 * D && c.radar_nights.length === 3 && c.radar_nights[0].items === 3 && c.scout_at === N - D, 'collect: reads newest digest, radar history (latest + 2 dated files) and passes the Scout time through');
  ok(L.watchHealthPlan(c, N).length === 1 && L.watchHealthPlan(c, N)[0].key === 'watch_radar', 'collect+plan: 3+1+0 = 4 items over 3 nights -> low-yield flagged end to end');
  GH = files({ 'home/status.json': { status: 403, body: 'no' } });
  c = await L.watchHealthCollect(envG, N, null);
  ok(c.unreadable && c.unreadable.file === 'home/status.json' && /HTTP 403/.test(c.unreadable.why), 'collect: a 403 becomes an unreadable result naming the file and status (never a quiet pass)');
  c = await L.watchHealthCollect({}, N, null);
  ok(c.unreadable && /no GITHUB_READ_TOKEN/.test(c.unreadable.why), 'collect: no token -> unreadable, not healthy');
  GH = files({ 'radar/shortlist': { status: 404, body: 'nf' } });
  c = await L.watchHealthCollect(envG, N, null);
  ok(!c.unreadable && c.radar_nights.length === 1, 'collect: a missing history folder only turns off the low-yield rule');

  // full path: cache, call counter, rows appear and clear themselves, no Fix: queue row
  reset(); GH = files({ 'video-digests/state.json': { status: 200, body: { done: { a: iso(N - 6 * D) } } } }); GH_CALLS = [];
  SHEET.Ops_Build_Queue = [['ID', 'Timestamp', 'Approved_By'], ['1', iso(N - 2 * D), 'scout-reuse-radar']];
  SHEET.Message_Queue = [['ID', 'Status', 'Active', 'Send_After', 'Created_Date']];
  const envF = { GITHUB_READ_TOKEN: 'ghp_abc123' };
  let r1 = await L.failRollupRun(envF, { nowMs: N });
  const callsAfterFirst = GH_CALLS.length;
  let rowV = SHEET.Failures.slice(1).find(x => x[1] === 'cond|watch_videos');
  ok(rowV && rowV[2] === 'P1' && rowV[10] === 'open' && /since 2026-11-23/.test(rowV[5]), 'rollup: stale videos open one P1 Needs Attention row with the cause text');
  ok(callsAfterFirst > 0, 'rollup: GitHub was read on the first pass');
  await L.failRollupRun(envF, { nowMs: N + 900000 }); await L.failRollupRun(envF, { nowMs: N + 1800000 });
  ok(GH_CALLS.length === callsAfterFirst, 'rollup: later 15-minute passes reuse the 20 h cache (no more GitHub calls)');
  ok(L.failQueuePlan(SHEET.Failures.slice(1).map(x => ({ ID: x[0], Fingerprint: x[1], Severity: x[2], Status: x[10], First_Seen: iso(N - 3 * D), Notes: '' })), N + 2 * D).every(x => !/^cond\|watch_/.test(x.Fingerprint)), 'queue plan: watch rows never become "Fix:" build rows');
  GH = files(); GH_CALLS = [];
  await L.failRollupRun(envF, { nowMs: N + 21 * 3600000 });
  ok(SHEET.Failures.slice(1).find(x => x[1] === 'cond|watch_videos')[10] === 'fixed', 'rollup: once the data is fresh the next daily pass closes the row by itself');
  GH = files({ 'video-digests/state.json': { status: 403, body: 'x' } }); SHEET.Config = SHEET.Config.filter(x => x[0] !== 'failure_invariants_json');
  let rr = await L.failRollupRun(envF, { nowMs: N + 50 * 3600000 });
  ok(SHEET.Failures.slice(1).some(x => x[1] === 'cond|watch_unreadable' && x[2] === 'P1' && x[10] === 'open') && rr.ok !== false, 'rollup: a GitHub 403 raises watch_unreadable and does not fail the job');
  GH = null;
}
console.log('\nWiring (static) + telemetry bridge');
const lt = grab('logTelemetry', 'async');
ok(/Success == null \? '' : rec\.Success\)\.toUpperCase\(\) === 'FALSE'/.test(lt) && /reportFailure\(env/.test(lt), 'logTelemetry mirrors every Success=FALSE row into the ledger');
ok(lt.indexOf('reportFailure(') < lt.indexOf('ensureTab(env, TELEMETRY_TAB'), 'the mirror runs before the telemetry write, so a telemetry write failure still leaves a ledger event');
ok(!/logTelemetry/.test(block.replace(/\/\/.*$/gm, '')), 'the ledger code never calls logTelemetry (no recursion)');
ok(/failure_ledger', \(\) => failRollupRun\(env\)/.test(grab('schedRunSweepChecks', 'async')), 'the rollup runs in the sweep_checks job');
ok(/path === '\/failures\/open'/.test(src) && /path === '\/failure\/update'/.test(src) && /path === '\/failure\/report'/.test(src), 'routes are registered');
const pub = src.slice(src.indexOf('const PUBLIC_PATHS'), src.indexOf('if (!PUBLIC_PATHS.includes(path))'));
ok(/'\/failure\/report'/.test(pub) && !/'\/failure\/update'/.test(pub) && !/'\/failures\/open'/.test(pub), 'only /failure/report is public; the list and update are admin-only');
const scopes = src.slice(src.indexOf('const ROLE_SCOPES'), src.indexOf('const ROLE_SCOPES') + 200000);
ok(!/\/failure\/update|\/failures\/open/.test(scopes.slice(0, scopes.indexOf('\n};'))), 'no portal role can list or change failures');

console.error = origErr;
console.log(`\n${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
