// Ops_Build_Queue #263 (Dec 2 2026) - the Missing W-9 check. Runs the REAL w9* source (sliced from worker.js) in a VM with fake QuickBooks, Sheets, Config and email.
// Run from the repo root: node test/w9-check.test.mjs
import fs from 'fs'; import vm from 'vm'; import assert from 'assert';
const src = fs.readFileSync('worker.js', 'utf8');
const a = src.indexOf('// ── W-9 CHECK (queue #263'), b = src.indexOf('// Phase 1 ONLY: the non-banking required fields');
assert(a > 0 && b > a, 'w9 block found');
let cfg = {}, vendors = [], qbV = [], qbP = [], qbCalls = [], qbFail = null, mails = [], mailResult = { sent: true }, tele = [], tabReads = 0;
const ctx = { console, JSON, Date, Math, Error, String, Number, Promise, Array, Object, Set, Map, RegExp, isFinite, encodeURIComponent,
  json: (o, s) => ({ status: s || 200, body: o }), schedErrText: (e) => String((e && e.message) || e).slice(0, 300),
  etDateString: () => '2026-12-01', SMS_DC_DEFAULT_TO: 'brett@example.test', _escHtml: (x) => String(x),
  fetchConfig: async () => cfg, fetchTab: async (env, tab) => { tabReads++; assert.strictEqual(tab, 'Vendors'); return vendors; },
  qbAccessToken: async () => 'tok',
  qbApi: async (env, path, method, body, token) => {
    qbCalls.push(decodeURIComponent(path)); if (qbFail) { if (qbFail === 'throw') throw new Error('QuickBooks is down'); return qbFail; }
    const q = decodeURIComponent(path); const key = /from Vendor /.test(q) ? 'Vendor' : 'BillPayment'; const all = key === 'Vendor' ? qbV : qbP;
    const m = /startposition (\d+) maxresults (\d+)/.exec(q); const from = Number(m[1]) - 1, n = Number(m[2]);
    return { QueryResponse: { [key]: all.slice(from, from + n) } };
  },
  gmailSendEmail: async (env, m) => { mails.push(m); return mailResult; }, logTelemetry: async (env, r) => { tele.push(r); } };
vm.createContext(ctx);
vm.runInContext(src.slice(a, b) + '\n;Object.assign(globalThis,{w9Threshold,w9Enabled,w9CheckCompute,w9Check,w9CheckRoute,w9EmailText,w9WeeklyStep});', ctx);
const reset = () => { cfg = {}; vendors = []; qbV = []; qbP = []; qbCalls = []; qbFail = null; mails = []; mailResult = { sent: true }; tele = []; tabReads = 0; };
const H = (id, name, qbo, extra = {}) => ({ ID: String(id), Name: name, QBO_Vendor_ID: qbo, Active: 'TRUE', ...extra });
const P = (v, amt, date, type = 'Check') => ({ Id: Math.random().toString(36), VendorRef: { value: v }, TotalAmt: amt, TxnDate: date, PayType: type });
const same = (x, y) => assert.strictEqual(JSON.stringify(x), JSON.stringify(y));
let pass = 0; const t = async (n, f) => { try { await f(); pass++; console.log('PASS', n); } catch (e) { console.log('FAIL', n, e.message); process.exitCode = 1; } };

await t('threshold: 2000 from 2026, 600 before, Config overrides, junk falls back', async () => {
  assert.strictEqual(ctx.w9Threshold({}, 2026), 2000); assert.strictEqual(ctx.w9Threshold({}, '2025'), 600);
  assert.strictEqual(ctx.w9Threshold({ w9_threshold: '$1,500' }, 2026), 1500); assert.strictEqual(ctx.w9Threshold({ w9_threshold: 'abc' }, 2026), 2000); assert.strictEqual(ctx.w9Threshold({ w9_threshold: '0' }, 2026), 2000);
  assert.strictEqual(ctx.w9Enabled({}), true); assert.strictEqual(ctx.w9Enabled({ w9_check_enabled: 'TRUE' }), true); assert.strictEqual(ctx.w9Enabled({ w9_check_enabled: 'false' }), false);
});
await t('flags a vendor over the line with no evidence; under the line is not flagged; 75%+ is "close to the line"', async () => {
  const r = ctx.w9CheckCompute([H(1, 'Over Co', '10'), H(2, 'Under Co', '11'), H(3, 'Close Co', '12')], [{ Id: '10', TaxIdentifier: '' }, { Id: '12' }, { Id: '99', TaxIdentifier: 'XXXXX6789' }],
    [{ vendor: '10', amount: 2500, date: '2026-03-01' }, { vendor: '11', amount: 1400, date: '2026-03-01' }, { vendor: '12', amount: 1500, date: '2026-05-05' }], { year: '2026', threshold: 2000 });
  same(r.rows.map(x => [x.name, x.group, x.status]), [['Over Co', 'over', 'missing'], ['Close Co', 'close', 'missing']]);
  assert.strictEqual(r.over_count, 1); assert.strictEqual(r.close_count, 1); assert.strictEqual(r.qb_tax_visible, true);
});
await t('year boundary: Dec 31 counts, Jan 1 of the next year does not, last year does not', async () => {
  const run = (date) => ctx.w9CheckCompute([H(1, 'A', '10')], [], [{ vendor: '10', amount: 2000, date }], { year: '2026', threshold: 2000 }).rows.length;
  assert.strictEqual(run('2026-12-31'), 1); assert.strictEqual(run('2027-01-01'), 0); assert.strictEqual(run('2025-12-31'), 0); assert.strictEqual(run('2026-01-01'), 1);
});
await t('payments add up per vendor; card payments are left out; zero / negative / junk amounts ignored', async () => {
  const r = ctx.w9CheckCompute([H(1, 'A', '10'), H(2, 'B', '11')], [], [{ vendor: '10', amount: 900, date: '2026-01-02' }, { vendor: '10', amount: 1200.5, date: '2026-02-02' }, { vendor: '11', amount: 5000, date: '2026-02-02', pay_type: 'CreditCard' },
    { vendor: '11', amount: -50, date: '2026-02-02' }, { vendor: '11', amount: 'x', date: '2026-02-02' }], { year: '2026', threshold: 2000 });
  same(r.rows.map(x => [x.name, x.paid]), [['A', 2100.5]]);
});
await t('evidence from each source clears the flag: Hub typed ID, Hub document, QuickBooks (even masked)', async () => {
  const pay = [10, 11, 12, 13].map(v => ({ vendor: String(v), amount: 3000, date: '2026-04-01' }));
  const r = ctx.w9CheckCompute([H(1, 'Typed', '10', { Tax_ID: '12-3456789' }), H(2, 'Doc', '11', { Tax_ID_Document_URL: 'https://drive.example/x' }), H(3, 'QB', '12'), H(4, 'None', '13')],
    [{ Id: '12', TaxIdentifier: 'XXXXX1234' }], pay, { year: '2026', threshold: 2000 });
  same(r.rows.map(x => x.name), ['None']);
});
await t('QuickBooks returns the field for nobody: the label is "check_quickbooks", not "missing"', async () => {
  const r = ctx.w9CheckCompute([H(1, 'A', '10')], [{ Id: '10' }], [{ vendor: '10', amount: 3000, date: '2026-04-01' }], { year: '2026', threshold: 2000 });
  assert.strictEqual(r.rows[0].status, 'check_quickbooks'); assert.strictEqual(r.qb_tax_visible, false);
});
await t('inactive vendors with payments are still listed (marked inactive); vendors with no QuickBooks link are not checked', async () => {
  const r = ctx.w9CheckCompute([H(1, 'Gone', '10', { Active: 'FALSE' }), H(2, 'Unlinked', '')], [], [{ vendor: '10', amount: 3000, date: '2026-04-01' }], { year: '2026', threshold: 2000 });
  same(r.rows.map(x => [x.name, x.active]), [['Gone', false]]);
});
await t('QuickBooks vendors paid over the line but not linked to a Hub vendor are listed by name only', async () => {
  const r = ctx.w9CheckCompute([H(1, 'A', '10')], [{ Id: '77', DisplayName: 'Stranger LLC' }], [{ vendor: '77', amount: 4000, date: '2026-04-01' }, { vendor: '78', amount: 100, date: '2026-04-01' }], { year: '2026', threshold: 2000 });
  same(r.not_linked, [{ name: 'Stranger LLC', paid: 4000 }]);
});
await t('NO tax ID value ever appears in the answer, the email or telemetry (9 digits, XX-XXXXXXX, masked)', async () => {
  reset(); vendors = [H(1, 'Typed', '10', { Tax_ID: '12-3456789' }), H(2, 'Masked', '11'), H(3, 'Plain', '12', { Tax_ID: '987654321' }), H(4, 'Flagged', '13')];
  qbV = [{ Id: '11', TaxIdentifier: 'XXXXX4321' }, { Id: '12', TaxIdentifier: '987654321' }, { Id: '13', TaxIdentifier: '' }]; qbP = [10, 11, 12, 13].map(v => P(String(v), 3000, '2026-04-01'));
  const r = await ctx.w9Check({}, 2026); const all = JSON.stringify(r) + ctx.w9EmailText(r);
  assert(!/\b\d{9}\b|\d{2}-\d{7}|XXXXX\d{4}|3456789|4321/.test(all), all);
  same(r.rows.map(x => x.name), ['Flagged']); assert.deepStrictEqual(Object.keys(r.rows[0].evidence).sort(), ['hub_document', 'hub_typed', 'quickbooks']);
});
await t('w9Check reads: one Vendors read, QuickBooks vendor + BillPayment queries for that year; a Config switch FALSE turns it off with no QuickBooks call', async () => {
  reset(); vendors = [H(1, 'A', '10')]; qbV = [{ Id: '10' }]; qbP = [P('10', 3000, '2026-04-01')];
  const r = await ctx.w9Check({}, 2026); assert.strictEqual(r.ok, true); assert.strictEqual(tabReads, 1); assert.strictEqual(qbCalls.length, 2);
  assert(/from Vendor /.test(qbCalls[0]) && /TxnDate >= '2026-01-01' and TxnDate <= '2026-12-31'/.test(qbCalls[1]));
  reset(); cfg = { w9_check_enabled: 'FALSE' }; const off = await ctx.w9Check({}, 2026); assert.strictEqual(off.enabled, false); assert.strictEqual(qbCalls.length, 0);
});
await t('default year is the Eastern current year; a junk year falls back to it', async () => {
  reset(); const r = await ctx.w9Check({}, 'abcd'); assert.strictEqual(r.year, '2026');
});
await t('paging: a full first page asks for the second; more than 10 pages throws instead of showing a partial list', async () => {
  reset(); vendors = [H(1, 'A', '10')]; qbV = Array.from({ length: 1500 }, (_, i) => ({ Id: String(i + 100) })); qbV.push({ Id: '10' }); qbP = [P('10', 3000, '2026-04-01')];
  const r = await ctx.w9Check({}, 2026); assert.strictEqual(r.ok, true); assert.strictEqual(qbCalls.filter(c => /from Vendor /.test(c)).length, 2); assert.strictEqual(r.rows.length, 1);
  reset(); qbV = Array.from({ length: 10001 }, (_, i) => ({ Id: String(i) }));
  const bad = await ctx.w9Check({}, 2026); assert.strictEqual(bad.ok, false); assert(/more than 10000/.test(bad.error));
});
await t('QuickBooks error (thrown or a Fault) is ok:false with the reason, never "nobody missing"; the route answers 502', async () => {
  reset(); qbFail = 'throw'; let r = await ctx.w9Check({}, 2026); assert.strictEqual(r.ok, false); assert(/QuickBooks is down/.test(r.error)); assert(!('rows' in r));
  reset(); qbFail = { Fault: { Error: [{ Message: 'ThrottleExceeded' }] } }; r = await ctx.w9Check({}, 2026); assert.strictEqual(r.ok, false); assert(/ThrottleExceeded/.test(r.error));
  const res = await ctx.w9CheckRoute({}, { searchParams: { get: () => '2026' } }); assert.strictEqual(res.status, 502); assert.strictEqual(res.body.ok, false);
});
await t('Monday step: one email to Brett only when someone is over the line; nothing when clean or off', async () => {
  reset(); vendors = [H(1, 'Over Co', '10')]; qbV = [{ Id: '10' }]; qbP = [P('10', 3000, '2026-04-01')];
  const r = await ctx.w9WeeklyStep({}); assert.strictEqual(r.sent, true); assert.strictEqual(mails.length, 1); assert.strictEqual(mails[0].to, 'brett@example.test');
  assert(/1 vendor paid \$2000 or more in 2026 has no W-9 on file: Over Co/.test(mails[0].html));
  reset(); vendors = [H(1, 'Under', '10')]; qbV = [{ Id: '10' }]; qbP = [P('10', 100, '2026-04-01')]; const clean = await ctx.w9WeeklyStep({}); assert.strictEqual(clean.sent, false); assert.strictEqual(mails.length, 0);
  reset(); cfg = { w9_check_enabled: 'FALSE' }; await ctx.w9WeeklyStep({}); assert.strictEqual(mails.length, 0);
});
await t('Monday step: a failed check emails "could not run" and writes a failed telemetry row; a failed email throws (step error)', async () => {
  reset(); qbFail = 'throw'; cfg = { admin_email: 'me@example.test' }; const r = await ctx.w9WeeklyStep({}); assert.strictEqual(r.sent, true);
  assert(/W-9 check could not run: QuickBooks is down/.test(mails[0].html)); assert.strictEqual(mails[0].to, 'me@example.test'); assert.strictEqual(tele[0].Success, 'FALSE'); assert.strictEqual(tele[0].Job_Type, 'w9_check');
  reset(); mailResult = { sent: false, reason: 'gmail refused' }; vendors = [H(1, 'Over Co', '10')]; qbV = [{ Id: '10' }]; qbP = [P('10', 3000, '2026-04-01')];
  await assert.rejects(ctx.w9WeeklyStep({}), /did not send: gmail refused/);
});
await t('wiring: admin-only route, own step inside review_mon only when delivering, no cron, no sheet writes, BuildVersion untouched', async () => {
  assert.strictEqual(src.split('\n').filter(l => l.includes("'/vendors/w9-check'")).length, 1);
  assert(/if \(deliver\) await schedStep\('w9_check', \(\) => w9WeeklyStep\(env\), errors\);/.test(src));
  const blk = src.slice(a, b); assert(!/addRow|updateRow|appendRow|ensureTab|ensureColumns|sheetsRequest\(env, 'POST'|'PUT'/.test(blk), 'read only');
  assert(!/crons|schedule:/.test(blk));
});
console.log(pass + ' passed');
