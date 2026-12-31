// Queue #391 (security sweep S-2): portal PIN logins lock per caller address as well as per PIN, a main owner must give their first name,
// a one or two letter name no longer signs a tenant or vendor in, and an unreadable lockout sheet refuses the sign-in (503) instead of letting it through.
// Drives the REAL worker.js over a fake Google Sheets with the real router. Run: node --test test/pin-lockout-ip.test.mjs
import './_midday-clock.mjs';
import fs from 'fs';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
let pass = 0, fail = 0;
const t = (name, cond, extra) => { if (cond) pass++; else { fail++; console.log('FAIL:', name, extra === undefined ? '' : JSON.stringify(extra)); } };

function makeStore() {
  const tabs = new Map(); const st = { tabs, failLockoutRead: false };
  const missing = (name) => ({ error: { code: 400, message: `Unable to parse range: ${name}` } });
  st.handle = async (method, path, body) => {
    let m;
    if (st.failLockoutRead && method === 'GET' && /^\/values\/PIN_Lockout$/.test(path)) return { error: { code: 500, message: 'injected lockout read failure' } };
    if (method === 'GET' && (m = /^\/values\/([^!:?]+)$/.exec(path))) { const n = decodeURIComponent(m[1]); if (!tabs.has(n)) return missing(n); return { range: n, values: tabs.get(n).map(r => r.slice()) }; }
    if (method === 'GET' && (m = /^\/values:batchGet\?(.*)$/.exec(path))) {
      const names = m[1].split('&').map(x => decodeURIComponent(x.replace(/^ranges=/, ''))); const valueRanges = [];
      for (const n of names) { if (!tabs.has(n)) return missing(n); valueRanges.push({ range: n, values: tabs.get(n).map(r => r.slice()) }); }
      return { valueRanges };
    }
    if (method === 'GET' && path.startsWith('?fields=')) return { sheets: [...tabs.keys()].map((title, i) => ({ properties: { sheetId: i + 1, title, gridProperties: { columnCount: 60, rowCount: 1000 } } })) };
    if (method === 'POST' && (m = /^\/values\/([^!:?]+):append/.exec(path))) { const n = decodeURIComponent(m[1]); if (!tabs.has(n)) return missing(n); for (const r of body.values) tabs.get(n).push(r.slice()); return { updates: { updatedRows: body.values.length } }; }
    if (method === 'POST' && path === '/values:batchUpdate') {
      for (const d of body.data) {
        const [tab, cell] = d.range.split('!'); const mm = /^([A-Z]+)(\d+)$/.exec(cell);
        const col = mm[1].split('').reduce((a, c) => a * 26 + c.charCodeAt(0) - 64, 0) - 1, row = +mm[2] - 1;
        const rows = tabs.get(tab); if (!rows) return missing(tab);
        while (rows.length <= row) rows.push([]); while (rows[row].length <= col) rows[row].push('');
        rows[row][col] = d.values[0][0];
      }
      return { totalUpdatedCells: body.data.length };
    }
    if (method === 'POST' && path === ':batchUpdate') { for (const r of body.requests || []) if (r.addSheet) tabs.set(r.addSheet.properties.title, []); return {}; }
    return { error: { code: 400, message: 'fake sheets: unsupported ' + method + ' ' + path } };
  };
  return st;
}
const { privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048, privateKeyEncoding: { type: 'pkcs8', format: 'pem' }, publicKeyEncoding: { type: 'spki', format: 'pem' } });
const store = makeStore();
globalThis.fetch = async (input, init) => {
  const url = typeof input === 'string' ? input : input.url; const method = (init && init.method) || 'GET';
  if (url.startsWith('https://oauth2.googleapis.com/token')) return new Response(JSON.stringify({ access_token: 'fake-access', expires_in: 3600 }), { status: 200 });
  const m = /^https:\/\/sheets\.googleapis\.com\/v4\/spreadsheets\/TESTSHEET(.*)$/.exec(url);
  if (m) { const b = init && init.body ? JSON.parse(init.body) : undefined; const r = await store.handle(method, decodeURIComponent(m[1]).replace(/%3A/gi, ':'), b); return new Response(JSON.stringify(r), { status: r && r.error ? r.error.code : 200 }); }
  return new Response(JSON.stringify({ ok: true }), { status: 200 });
};
const worker = (await import(root + 'worker.js')).default;
const BASE = 'https://maintenance-hub.brett-2f8.workers.dev';
const env = { SHEET_ID: 'TESTSHEET', GOOGLE_SA_KEY: privateKey, GOOGLE_SA_EMAIL: 'sa@test.iam', WORKER_SECRET: 'admin-secret-for-tests-0123456789' };
let skew = 0; const _realNow = Date.now.bind(Date); Date.now = () => _realNow() + skew;   // defeats the 6s tab cache between calls
const advance = (ms) => { skew += ms; };
const login = async (kind, name, pin, ip) => {
  advance(10000);
  const headers = ip === undefined ? {} : { 'CF-Connecting-IP': ip };
  const res = await worker.fetch(new Request(`${BASE}/${kind}-by-pin?pin=${encodeURIComponent(pin)}&name=${encodeURIComponent(name)}`, { headers }), env, { waitUntil() {} });
  let j = null; try { j = JSON.parse(await res.text()); } catch (_) {}
  return { status: res.status, json: j };
};
const tab = (name, headers, rows) => store.tabs.set(name, [headers, ...rows.map(r => headers.map(h => r[h] ?? ''))]);
const rows = (name) => { const r = store.tabs.get(name) || [[]], h = r[0]; return r.slice(1).map(x => { const o = {}; h.forEach((c, i) => o[c] = x[i] === undefined ? '' : x[i]); return o; }); };
const resetLockout = () => tab('PIN_Lockout', ['PIN', 'Fail_Count', 'Locked_Until'], []);

tab('Owners', ['ID', 'First_Name', 'Last_Name', 'Company', 'Phone', 'PIN', 'Active'], [
  { ID: '1', First_Name: 'Olive', Last_Name: 'Owner', PIN: 'OLI12345', Active: 'TRUE' },
  { ID: '2', Company: 'Acme Rentals LLC', PIN: 'ACM12345', Active: 'TRUE' },
  { ID: '3', PIN: 'NON12345', Active: 'TRUE' }]);
tab('Tenants', ['ID', 'First_Name', 'Last_Name', 'Phone', 'PIN', 'Active', 'Property_ID', 'Unit_ID', 'Move_Out_Date'], [{ ID: '40', First_Name: 'Albert', Last_Name: 'Tenant', PIN: 'ALB12345', Active: 'TRUE', Property_ID: '7', Unit_ID: '9' }]);
tab('Properties', ['ID', 'Owner_ID', 'Address', 'Active'], [{ ID: '7', Owner_ID: '1', Address: '500 Test Street', Active: 'TRUE' }]);
tab('Units', ['ID', 'Property_ID', 'Unit_Label', 'Active'], [{ ID: '9', Property_ID: '7', Unit_Label: '1', Active: 'TRUE' }]);
tab('Owner_Users', ['ID', 'Owner_ID', 'First_Name', 'Last_Name', 'Phone', 'PIN', 'Active'], [{ ID: 'U1', Owner_ID: '1', First_Name: 'Sam', PIN: 'SAM12345', Active: 'TRUE' }]);
tab('Vendors', ['ID', 'Name', 'First_Name', 'Phone', 'PIN', 'Active'], [{ ID: '3', Name: 'Victor Vendor', First_Name: 'Victor', PIN: 'VIC12345', Active: 'TRUE' }]);
store.tabs.set('Config', [['Key', 'Value']]);
tab('Ops_Telemetry', ['ID', 'Timestamp', 'Source', 'Job_Type', 'Skill_Or_Endpoint', 'Success', 'Latency_ms', 'Notes', 'Model', 'Tokens_In', 'Tokens_Out', 'Cost_USD'], []);
resetLockout();

// ── 1. the name rule (pure helper, sliced out of worker.js)
const wsrc = fs.readFileSync(root + 'worker.js', 'utf8');
const hs = wsrc.indexOf('function pinNameMatches'); const he = wsrc.indexOf('\n}\n', hs) + 3;
const pinNameMatches = new Function(wsrc.slice(hs, he) + '; return pinNameMatches;')();
t('exact name matches', pinNameMatches('Albert', 'Albert'));
t('case and spaces do not matter', pinNameMatches(' albert ', 'ALBERT'));
t('3 letter prefix matches', pinNameMatches('Albert', 'alb'));
t('2 letter prefix does not', !pinNameMatches('Albert', 'al'));
t('1 letter prefix does not', !pinNameMatches('Albert', 'a'));
t('a short exact name still matches', pinNameMatches('Al', 'Al'));
t('blank stored name never matches', !pinNameMatches('', 'alb') && !pinNameMatches(null, 'alb'));
t('blank entered name never matches', !pinNameMatches('Albert', ''));
t('a longer typed name does not match a shorter stored one', !pinNameMatches('Alb', 'Albert'));

// ── 2. the three sign-ins still work with the right name, and a short prefix no longer does
let r = await login('tenant', 'Albert', 'ALB12345', '1.1.1.1'); t('tenant: exact name signs in', r.status === 200 && r.json && r.json.token, r);
r = await login('tenant', 'alb', 'ALB12345', '1.1.1.1'); t('tenant: 3 letter prefix signs in', r.status === 200, r);
r = await login('tenant', 'al', 'ALB12345', '1.1.1.1'); t('tenant: 2 letter prefix is refused', r.status === 404, r);
r = await login('vendor', 'Victor', 'VIC12345', '1.1.1.1'); t('vendor: exact name signs in', r.status === 200 && r.json && r.json.token, r);
r = await login('vendor', 'v', 'VIC12345', '1.1.1.1'); t('vendor: 1 letter name is refused', r.status === 404, r);
r = await login('owner', 'Olive', 'OLI12345', '1.1.1.1'); t('owner: right PIN and first name signs in', r.status === 200 && r.json && r.json.token, r);
r = await login('owner', 'Wrong', 'OLI12345', '1.1.1.1'); t('owner: right PIN, wrong first name is refused (was: signed in on the PIN alone)', r.status === 404, r);
r = await login('owner', 'Sam', 'SAM12345', '1.1.1.1'); t('owner sub-user: right name signs in', r.status === 200 && r.json && r.json.is_sub_user === true, r);
r = await login('owner', 'acme', 'ACM12345', '1.1.1.1'); t('owner with no first name: first word of Company signs in', r.status === 200, r);
r = await login('owner', 'Nope', 'ACM12345', '1.1.1.1'); t('owner with no first name: a wrong word is refused', r.status === 404, r);
const failBefore = rows('Failure_Events').length;
r = await login('owner', 'anything', 'NON12345', '1.1.1.1'); t('owner with no first name and no company: still signs in, as today', r.status === 200, r);
const fe = rows('Failure_Events').slice(failBefore);
t('...and one P2 report names the owner so Brett fills the name in', fe.length >= 1 && fe.some(x => /no first name or company/.test(JSON.stringify(x)) && /P2/.test(JSON.stringify(x))), fe);

// ── 3. wrong PINs are counted per address, with one row that is updated in place
resetLockout();
const IP = '9.9.9.9';
const codes = [];
for (let i = 0; i < 12; i++) { const x = await login('tenant', 'Albert', 'ZZZ' + String(10000 + i), IP); codes.push(x.status); }
t('10 wrong PINs from one address: the first 9 answer 404', codes.slice(0, 9).every(c => c === 404), codes);
t('the 10th locks the address (429) and every later try is 429', codes.slice(9).every(c => c === 429), codes);
const lk = rows('PIN_Lockout');
t('only ONE ip row was written, updated in place', lk.filter(x => x.PIN === 'ip:' + IP).length === 1, lk);
t('random wrong PINs add no per-PIN rows', lk.filter(x => !x.PIN.startsWith('ip:')).length === 0, lk);
r = await login('tenant', 'Albert', 'ALB12345', IP); t('a locked address cannot sign in even with the right PIN', r.status === 429, r);
r = await login('tenant', 'Albert', 'ALB12345', '8.8.8.8'); t('another address is not affected', r.status === 200, r);
advance(16 * 60000);
r = await login('tenant', 'Albert', 'ALB12345', IP); t('after 15 minutes the address works again', r.status === 200, r);
r = await login('tenant', 'Albert', 'ZZZ99999', IP); t('after a lock ends the count starts over (one wrong PIN does not relock)', r.status === 404, r);

// ── 4. the per-PIN lock still works for a real PIN with a wrong name
resetLockout();
const nm = [];
for (let i = 0; i < 5; i++) nm.push((await login('tenant', 'Zed', 'ALB12345', '7.7.7.' + i)).status);   // a different address each time: only the PIN row can lock
t('4 wrong names against a real PIN lock that PIN (5 minutes)', nm[0] === 404 && nm[1] === 404 && nm[2] === 404 && nm[3] === 429 && nm[4] === 429, nm);
const pinRow = rows('PIN_Lockout').find(x => x.PIN === 'ALB12345');
t('the PIN row exists and is locked', pinRow && pinRow.Locked_Until, pinRow);

// ── 5. a window of old failures stops counting
resetLockout();
for (let i = 0; i < 6; i++) await login('tenant', 'Albert', 'QQQ0000' + i, '6.6.6.6');
advance(61 * 60000);
for (let i = 0; i < 6; i++) await login('tenant', 'Albert', 'QQQ1000' + i, '6.6.6.6');
r = await login('tenant', 'Albert', 'ALB12345', '6.6.6.6'); t('6 failures, an hour pause, 6 more: not locked (the window moved on)', r.status === 200, r);

// ── 6. no address header: behaves like before (the PIN row counts, no ip row)
resetLockout();
for (let i = 0; i < 2; i++) await login('tenant', 'Albert', 'KKK0000' + i);
t('without an address header the PIN row still counts and no ip row is written', rows('PIN_Lockout').length === 2 && rows('PIN_Lockout').every(x => !x.PIN.startsWith('ip:')), rows('PIN_Lockout'));

// ── 7. an unreadable lockout sheet refuses the sign-in
resetLockout();
store.failLockoutRead = true;
const tele0 = rows('Failure_Events').length;
r = await login('tenant', 'Albert', 'ALB12345', '5.5.5.5');
t('lockout sheet unreadable: 503 with the busy message and no token', r.status === 503 && r.json && r.json.busy === true && /busy/i.test(r.json.error) && /ocupado/.test(r.json.error_es || '') && !r.json.token, r);
t('...and the P0 report is filed', rows('Failure_Events').slice(tele0).some(x => /checkPinLockout/.test(JSON.stringify(x)) && /P0/.test(JSON.stringify(x))), rows('Failure_Events').slice(tele0));
store.failLockoutRead = false;
r = await login('tenant', 'Albert', 'ALB12345', '5.5.5.5'); t('sheet readable again: signs in', r.status === 200, r);

// ── 8. the share-link lock (key 'share:<wo>') still counts with no options
{
  resetLockout();
  const s = wsrc.indexOf('async function recordPinFailure'); void s;
  t('recordPinFailure keeps its no-options form for the share link', /recordPinFailure\(env, lockKey\)/.test(wsrc));
}
console.log(pass + ' passed, ' + fail + ' failed');
if (fail) process.exit(1);
