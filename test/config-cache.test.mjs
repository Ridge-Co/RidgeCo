// Queue #419: remembered settings. Runs the REAL worker.js as separate instances (own memory each) that share one fake Sheet and one real settings store,
// the way Cloudflare runs the Hub, and counts what each one really reads from Google.
import fs from 'fs';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url)), src = fs.readFileSync(root + 'worker.js', 'utf8');
let pass = 0, fail = 0;
const t = (name, cond, extra) => { if (cond) pass++; else { fail++; console.log('FAIL:', name, extra === undefined ? '' : JSON.stringify(extra).slice(0, 500)); } };
const { privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048, privateKeyEncoding: { type: 'pkcs8', format: 'pem' }, publicKeyEncoding: { type: 'spki', format: 'pem' } });
const rnd = () => crypto.randomBytes(24).toString('hex'), SECRET = rnd(), TOK = rnd(), READER = rnd();   // made up fresh on every run: no password-like text in the repo
let skew = 0; const real = Date.now.bind(Date); Date.now = () => real() + skew;

// one shared Sheet
const tabs = new Map(); let calls = [], hold = null;
const cfg = (k, v) => { const r = tabs.get('Config'), i = r.findIndex(x => x[0] === k); if (i >= 0) r[i][1] = v; else r.push([k, v]); };
tabs.set('Config', [['Key', 'Value'], ['Gemini_Context_Snapshot', 'one'], ['Scheduler_Token', TOK], ['TWILIO_ENABLED', 'FALSE']]);
globalThis.fetch = async (input, init) => {
  const url = typeof input === 'string' ? input : input.url, method = (init && init.method) || 'GET', body = init && init.body;
  if (url.startsWith('https://oauth2.googleapis.com/token')) return new Response(JSON.stringify({ access_token: 'x', expires_in: 3600 }));
  const m = /spreadsheets\/TESTSHEET(.*)$/.exec(url); if (!m) return new Response('{}');
  const path = decodeURIComponent(m[1]); calls.push(method + ' ' + path);
  const out = (o, s) => new Response(JSON.stringify(o), { status: s || 200 });
  let k;
  if (method === 'GET' && (k = /^\/values\/([^!:?]+)$/.exec(path))) {
    if (!tabs.has(k[1])) return out({ error: { code: 400, message: 'Unable to parse range: ' + k[1] } }, 400);
    const values = tabs.get(k[1]).map(r => r.slice());
    if (hold && k[1] === 'Config') { const h = hold; hold = null; await h; }   // the answer was already taken when the change lands
    return out({ values });
  }
  if (method === 'GET' && path.startsWith('?fields=')) return out({ sheets: [...tabs.keys()].map((title, i) => ({ properties: { sheetId: i, title, gridProperties: { columnCount: 60, rowCount: 1000 } } })) });
  if (method === 'GET' && path.startsWith('/values:batchGet')) { const ns = path.split('?')[1].split('&').map(x => x.replace('ranges=', '')); return out({ valueRanges: ns.map(n => ({ values: tabs.get(n) || [] })) }); }
  if (method === 'POST' && (k = /^\/values\/([^!:?]+):append/.exec(path))) { if (!tabs.has(k[1])) tabs.set(k[1], []); for (const r of JSON.parse(body).values) tabs.get(k[1]).push(r); return out({}); }
  if (path === '/values:batchUpdate') { for (const d of JSON.parse(body).data) { const [tb, c] = d.range.split('!'), mm = /^([A-Z]+)(\d+)/.exec(c); if (mm[1].length === 1 && tabs.has(tb)) { const row = tabs.get(tb)[+mm[2] - 1]; if (row) row[mm[1].charCodeAt(0) - 65] = d.values[0][0]; } } return out({}); }
  if (path === ':batchUpdate') { for (const r of JSON.parse(body).requests || []) if (r.addSheet) tabs.set(r.addSheet.properties.title, []); return out({}); }
  return out({});
};
const cfgReads = () => calls.filter(c => c === 'GET /values/Config').length;

// one shared settings store: the real class
const mod = [await import(root + 'worker.js?i=A'), await import(root + 'worker.js?i=B')];
const objs = new Map(); let storeDown = false, storeCalls = [];
const ns = { idFromName: (n) => n, get: (n) => ({ fetch: async (u, i) => {
  if (String(u).includes('config-epoch')) { storeCalls.push(((i && i.method) || 'GET') + ' ' + n); if (storeDown) throw new Error('store is down'); }
  if (!objs.has(n)) { const m = new Map(); objs.set(n, new mod[0].ReadMeterStore({ storage: { get: async k => m.get(k), put: async (k, v) => { m.set(k, v); }, delete: async () => {}, list: async () => new Map() } }, {})); }
  return objs.get(n).fetch(new Request(u, i)); } }) };
const env = { SHEET_ID: 'TESTSHEET', GOOGLE_SA_KEY: privateKey, GOOGLE_SA_EMAIL: 'sa@test.iam', WORKER_SECRET: SECRET, GEMINI_CONTEXT_TOKEN: READER, READ_METER_STORE: ns };
const call = async (i, method, path, tok, body) => {
  const w = []; const res = await mod[i].default.fetch(new Request('https://maintenance-hub.brett-2f8.workers.dev' + path, { method, headers: Object.assign({ 'Content-Type': 'application/json' }, tok ? { 'X-Auth-Token': tok } : {}), body: body ? JSON.stringify(body) : undefined }), env, { waitUntil: p => w.push(p) });
  const text = await res.text(); await Promise.allSettled(w); let j = null; try { j = JSON.parse(text); } catch (e) { j = null; } return { status: res.status, text, json: j };
};
const snap = async (i) => (await call(i, 'GET', '/gemini-context?token=' + READER)).text;   // a display read: uses the remembered copy
const A = 0, B = 1, SEC = 1000, MIN = 60000;

// 1. five minutes of traffic costs one read per instance
await snap(A); await snap(B); calls = [];
for (let i = 0; i < 28; i++) { skew += 10 * SEC; await snap(A); await snap(B); }
t('display reads for ~5 minutes: no further Config reads', cfgReads() === 0, cfgReads());
skew += 40 * SEC; await snap(A); t('after 5 minutes it reads once more', cfgReads() === 1, cfgReads());
calls = []; skew += 6 * MIN; await Promise.all([snap(A), snap(A), snap(A), snap(A)]);
t('a burst on an expired copy shares one read', cfgReads() === 1, cfgReads());

// 2. a change made through the Hub on A reaches B in ~10 s; A sees it at once
await snap(B); await call(A, 'POST', '/config/set', SECRET, { key: 'Gemini_Context_Snapshot', value: 'two' });
t('the instance that saved it uses it at once', await snap(A) === 'two');
skew += 11 * SEC; t('the other instance has it 11 s later', await snap(B) === 'two');

// 3. an edit typed in the Sheet: waits for the 5 minutes, or for a flush, which clears BOTH instances
cfg('Gemini_Context_Snapshot', 'three'); skew += 30 * SEC;
t('a hand edit is not seen yet (this is the documented delay)', await snap(B) === 'two' && await snap(A) === 'two');
const f = await call(A, 'POST', '/config/flush', SECRET, {}); t('flush says ok', f.status === 200 && f.json.ok === true && f.json.epoch > 0, f);
skew += 11 * SEC; t('after a flush on A, B has the hand edit', await snap(A) === 'three' && await snap(B) === 'three');
cfg('Gemini_Context_Snapshot', 'four'); skew += 5 * MIN + SEC; t('with no flush it lands by itself after 5 minutes', await snap(B) === 'four');

// 4. flush is admin only
const n0 = storeCalls.filter(c => c.startsWith('POST')).length;
t('no code: refused', (await call(A, 'POST', '/config/flush', '', {})).status === 401);
t('scheduler token: refused', (await call(A, 'POST', '/config/flush', TOK, {})).status === 401);
const mint = (role) => { const b = Buffer.from(JSON.stringify({ role, id: 'X1', iat: Math.floor(Date.now() / 1000), exp: Math.floor(Date.now() / 1000) + 3600 })).toString('base64url'); return b + '.' + crypto.createHmac('sha256', SECRET).update(b).digest('base64url'); };
for (const r of ['vendor', 'tenant', 'owner']) t(r + ' session: refused', (await call(A, 'POST', '/config/flush', mint(r), {})).status === 401);
t('none of those touched the store', storeCalls.filter(c => c.startsWith('POST')).length === n0);

// 5. a read already on its way when a change lands is never remembered
skew += 6 * MIN; let go; hold = new Promise(r => { go = r; });
const slow = snap(A); await new Promise(r => setTimeout(r, 60));
await call(A, 'POST', '/config/set', SECRET, { key: 'Gemini_Context_Snapshot', value: 'five' });
go(); await slow; t('the late, older answer did not stick', await snap(A) === 'five');

// 6. store down: settings still work on the 5 minutes, the failure is recorded, flush does not pretend
storeDown = true; cfg('Gemini_Context_Snapshot', 'six'); skew += 5 * MIN + SEC; calls = [];
t('store down: display reads still work and refresh on the 5 minutes', await snap(B) === 'six');
t('store down: a failure row was written', calls.some(c => /POST .*(Failure|Telemetry)/.test(c)), calls);
const bad = await call(A, 'POST', '/config/flush', SECRET, {}); t('store down: flush says it did not reach the rest of the Hub', bad.status === 503 && bad.json.ok === false && /within 5 minutes/.test(bad.json.error), bad);
t('store down: saving a setting still succeeds', (await call(A, 'POST', '/config/set', SECRET, { key: 'Gemini_Context_Snapshot', value: 'seven' })).json.success === true && await snap(A) === 'seven');
storeDown = false;

// 7. on/off switches stay live: a hand edit shows after the old ~6 s even while the remembered copy is still in use
skew += 11 * SEC; await snap(B); cfg('TWILIO_ENABLED', 'TRUE'); skew += 7 * SEC; await snap(B);
t('the texting switch is read live', (await call(B, 'GET', '/health')).json.twilio.twilio_enabled === true);
cfg('TWILIO_ENABLED', 'FALSE'); skew += 7 * SEC; await snap(B);
t('and switching it off is seen just as fast', (await call(B, 'GET', '/health')).json.twilio.twilio_enabled === false);

// 8. bookkeeping rows do not make every instance re-read
await snap(B); const p0 = storeCalls.filter(c => c.startsWith('POST')).length;
await call(A, 'POST', '/config/set', SECRET, { key: 'door_watchdog_state', value: '{}' });
t('a bookkeeping write is not announced', storeCalls.filter(c => c.startsWith('POST')).length === p0);
t('the number is kept apart from the read meter', storeCalls.every(c => c.endsWith(' config-v1')));

// 9. scheduler token: remembered copy saves a read, but a removed token is refused at once and no job runs
await snap(A); calls = [];
const dry = await call(A, 'POST', '/cron/run', TOK, { dry: true, only: ['door_watchdog'], preflight: false }); t('scheduler tick works', dry.status === 200, dry);
t('one Config read for a dry tick, not two', cfgReads() === 1, calls);
cfg('Scheduler_Token', ''); const rev = await call(A, 'POST', '/cron/run', TOK, {});
t('a token deleted in the Sheet is refused on the very next tick', rev.status === 401, rev);
t('and nothing was claimed', !tabs.get('Config').some(r => r[0] === 'Scheduler_State' && String(r[1]).includes('claim')));
skew += 11 * SEC; calls = []; for (let i = 0; i < 10; i++) await call(A, 'POST', '/cron/run', 'wrong-but-long-enough-to-be-checked', {}); t('ten bad scheduler calls cost one Sheet read at most', cfgReads() <= 1, cfgReads());
cfg('Scheduler_Token', TOK); skew += 11 * SEC; t('the token works again when put back', (await call(A, 'POST', '/cron/run', TOK, { dry: true, preflight: false })).status === 200);
cfg('Scheduler_Token', TOK + 'NEW'); skew += 11 * SEC; t('a new token typed in the Sheet works at once', (await call(A, 'POST', '/cron/run', TOK + 'NEW', { dry: true, preflight: false })).status === 200);

// 10. who may use the remembered copy. Adding a name here is a decision: never a switch, a send, a bill, a dedupe marker or a read-then-write.
const ALLOWED = ['portalAccessList', 'receiptCustomerCards', 'receiptAccuracyCtx', 'scopeDriveList', 'listNearbyWOs', 'w9Check', 'aiHouseFacts', 'geminiContext', 'qbPayables', 'assetOutlook', 'woTriagePreview'];
let fn = ''; const users = {};
for (const l of src.split('\n')) { const m = /^(?:export )?(?:async )?function (\w+)/.exec(l); if (m) fn = m[1]; (users[fn] = users[fn] || []).push(l); }
const found = Object.keys(users).filter(k => users[k].some(l => /fetchConfig\(env, \{ cached: true \}\)/.test(l) && !/^\/\//.test(l)));
t('only the reviewed readers use the remembered copy', found.slice().sort().join() === ALLOWED.slice().sort().join(), found);
const HOT = /TWILIO_|STR_SMS|STR_ENGINE|failure_alert_enabled|dead_man_switch|digest_(sms|email)_enabled|setConfigKey|smsGatedSend|sendSMS\(/;
for (const k of ALLOWED) t(k + ' reads no switch and sends nothing', !HOT.test((users[k] || []).filter(l => !/^\s*\/\//.test(l)).join('\n')));

// 11. tab checks: once per instance, and a failed check is not remembered
for (const name of ['ensureInspTabs', 'ensureTrashTabs', 'ensureDeliveryTab', 'ensureProposalTab', 'ensureFeeCreditTab', 'ensureLoanLedgerTab', 'ensureReceiptDuplicateAuditTabs']) {
  const st = src.indexOf('async function ' + name + '(env)'), body = src.slice(st, src.indexOf('\n}\n', st) + 3); let n = 0, boom = true;
  const ids = [...new Set(body.match(/\b[A-Z][A-Z_]{4,}\b/g))].filter(x => !['SHEET_ID', 'POST', 'GET'].includes(x));
  const go2 = new Function('sheetsRequest', 'ensureColumns', '__tabsReady', ...ids, body + '; return ' + name + ';')(async (e, m) => { if (m === 'GET') n++; return { sheets: [] }; }, async () => { if (boom) throw new Error('x'); }, new Set(), ...ids.map(x => x === 'INSP_TABS' ? { T: [] } : 'T'));
  await go2({ SHEET_ID: 's' }).catch(() => {}); boom = false; await go2({ SHEET_ID: 's' }); await go2({ SHEET_ID: 's' });
  t(name + ': retried after a failure, then asked once', n === 2, n);
}
console.log(`config-cache: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
