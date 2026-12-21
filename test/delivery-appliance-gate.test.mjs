// Appliance-only deliveries (Dec 20 2026, Brett's rules). The Deliveries page is for APPLIANCE deliveries only:
//   1 = refrigerator, freezer, range/stove/wall oven/cooktop, dishwasher, washer, dryer, over-the-range or built-in microwave, water heater, range hood
//   2 = not an appliance: ignored quietly (no row, no text, no WO, no calendar, no tenant text)
//   3 = unsure: a Needs Review row, NO text, no calendar, no tenant text, no WO
//   4 = cleanup of the junk filed before: POST /admin/delivery-retire-non-appliance
// Part 1 is the pure verdict; Part 2 drives the real worker over a fake Sheets / Twilio / Calendar (same harness as delivery-email-intake.test.mjs).
// Run: node test/delivery-appliance-gate.test.mjs
import './_midday-clock.mjs';
import fs from 'fs';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const src = fs.readFileSync(root + 'worker.js', 'utf8');
let pass = 0, fail = 0;
const t = (n, c, extra) => { if (c) pass++; else { fail++; console.log('FAIL:', n, extra === undefined ? '' : JSON.stringify(extra).slice(0, 700)); } };
const eq = (n, a, b) => { if (JSON.stringify(a) === JSON.stringify(b)) pass++; else { fail++; console.log('FAIL:', n, '\n   got ', JSON.stringify(a), '\n   want', JSON.stringify(b)); } };
function grabFn(sig) {
  const i = src.indexOf(sig); if (i < 0) throw new Error('missing ' + sig);
  let d = 0, j = src.indexOf('{', src.indexOf(')', i));
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  return src.slice(i, j + 1);
}
const pa = src.indexOf('// ═══ DELIVERY-EMAIL-PURE-START'), pb = src.indexOf('// ═══ DELIVERY-EMAIL-PURE-END');
t('pure block markers exist', pa > 0 && pb > pa);
const P = new Function(grabFn('function nyOffsetMinutes(') + '\n' + grabFn('function etHour(') + '\n' + src.slice(pa, pb) +
  '\nreturn { DEP, deliveryApplianceVerdict, deliveryParseEmail, deliveryParseItem };')();
const RECV = '2026-10-14T14:00:00Z';
const parse = (subject, body, store) => P.deliveryParseEmail({ subject, body, received_at: RECV, store: store || 'homedepot.com' });
const V = (subject, body, store) => { const r = parse(subject, body, store); return [r.appliance_verdict, r.appliance_why]; };
const ADDR = 'Delivery Address:\n5425 Belle Vista Ave\nBaltimore, MD 21206\n';

// ════════════════ PART 1: the verdict ════════════════
{
  eq("Lowe's purchase receipt (subject) -> not_appliance", V("Your Lowe's Purchase Receipt", 'Receipt 2029-1234-5678\nThank you for shopping. Order #2029123456 total $42.10 Delta faucet B3518LF')[0], 'not_appliance');
  eq('Sales receipt / refund receipt / electronic receipt subjects', ['Your Sales Receipt', 'Refund Receipt for your return', 'Your electronic receipt'].map(s => V(s, 'Order 4455667788 thanks')[0]), ['not_appliance', 'not_appliance', 'not_appliance']);
  eq("Lowe's.com order, faucet B3518LF -> not_appliance, product named", V('Thanks for Your Order!', 'Order #300900123456\nThank you for your order!\nDelta Faucet B3518LF Item # 1234567 $89.00\nDelivery Address: 5425 Belle Vista Ave, Baltimore, MD 21206', 'lowes.com'), ['not_appliance', 'product_named_not_appliance']);
  eq("Lowe's.com order, blinds -> not_appliance", V('Thanks for Your Order!', 'Order #300900123457\nLevolor Cordless Blinds 35 in Item # 998877 $24.00', 'lowes.com')[0], 'not_appliance');
  eq("Lowe's.com order, only GE JGBS66REKSS -> appliance", V('Thanks for Your Order!', 'Order #300900123458\nGE JGBS66REKSS 30 in gas\nItem # 5001', 'lowes.com')[0], 'appliance');
  eq('GE LED bulb SKU -> not appliance (a brand alone never counts)', V('Thanks for Your Order!', 'Order #300900123459\nGE Reveal LED light bulbs BA19 SKU 123456 $9.98', 'lowes.com')[0], 'not_appliance');
  eq('GE model-like token but NOT an appliance prefix and no brand -> not appliance', V('Thanks for Your Order!', 'Order #300900123459\nJGBS66REKSS SKU 1 $9.00', 'lowes.com')[0], 'not_appliance');
  eq('HD "Appliance Delivery Today!" -> appliance', V('Appliance Delivery Today!', 'Order H2345-678901 your driver is on the way')[0], 'appliance');
  eq('HD subject Appliance from HomeDepotPro', V('Your Appliance order update', 'Home Depot Pro Xtra. Order H2345-678901')[0], 'appliance');
  eq('haul away phrase -> appliance', V('Order confirmation', 'Order H2345-678901. Haul-away of your old unit is included.')[0], 'appliance');
  eq('countertop microwave -> not_appliance', V('Order confirmation', 'Order H2345-678901\nPanasonic countertop microwave NN-SN67HS SKU 111 $129.00')[0], 'not_appliance');
  eq('over-the-range microwave -> appliance (Microwave)', [V('Order confirmation', 'Order H2345-678901\nGE over-the-range microwave JVM3160RFSS')[0], parse('Order confirmation', 'Order H2345-678901\nGE over-the-range microwave JVM3160RFSS').item_type], ['appliance', 'Microwave']);
  eq('pressure washer / lock washer / dryer vent kit are not Washer / Dryer', ['Ryobi pressure washer RY142300 SKU 22 $199', 'Everbilt lock washers 1/4 SKU 33 $2', 'Dryer vent kit 4 in SKU 44 $12'].map(b => parse('Order confirmation', 'Order H2345-678901\n' + b).item_type), ['', '', '']);
  eq('pressure washer order -> not_appliance', V('Order confirmation', 'Order H2345-678901\nRyobi pressure washer RY142300 SKU 22 $199')[0], 'not_appliance');
  { const r = parse('Order confirmation', 'Order H2345-678901\nBroan 30 in range hood BCSQ130SS SKU 55 $199'); eq('range hood -> appliance, item Range hood, no "also mentions: Range"', [r.appliance_verdict, r.item_type, r.notes.join(';').indexOf('Range') >= 0], ['appliance', 'Range hood', false]); }
  { const r = parse('Order confirmation', 'Order H2345-678901\nFrigidaire 7 cu ft upright freezer FFUE2022AW'); eq('freezer -> Freezer, appliance', [r.appliance_verdict, r.item_type], ['appliance', 'Freezer']); }
  eq('Walmart "Arrived: Your 2X ..." -> not_appliance', V('Arrived: Your 2X Everstar fan', 'Your package arrived. Order 2000123-456789', 'walmart.com')[0], 'not_appliance');
  eq('Walmart appliance word still counts as appliance', V('Order confirmation', 'Order 2000123456789\nGE 30 in electric range', 'walmart.com')[0], 'appliance');
  eq('unsure: order number, no readable product', V('Your delivery is scheduled', 'Order H2345-678901\nYour delivery is scheduled.\n' + ADDR), ['unsure', 'no_appliance_named']);
  eq('no order number and no kind -> not_appliance', parse('Hello', 'nothing here').appliance_verdict, 'not_appliance');
  eq('bare receipt subject, no product -> not_appliance', V('Your receipt', 'Order H2345-678901 thanks')[0], 'not_appliance');
  eq('appliance model + brand within 60 chars (Whirlpool WRS325SDHZ, no appliance word)', V('Order confirmation', 'Order H2345-678901\nWhirlpool WRS325SDHZ SKU 1')[0], 'appliance');
  eq('Samsung RF27T5201SR model', V('Order confirmation', 'Order H2345-678901\nSamsung RF27T5201SR Item # 9')[0], 'appliance');
  t('water heater / hood brand list is in DEP.brands', ['Rheem', 'A.O. Smith', 'Bradford White', 'Broan', 'Zephyr', 'Cosmo'].every(b => P.DEP.brands.indexOf(b) >= 0), P.DEP.brands);
  eq('early not_delivery returns keep not_appliance', parse('Save 30% on appliances!', 'Shop now. unsubscribe').appliance_verdict, 'not_appliance');
}

// ════════════════ PART 2: the real worker ════════════════
// ════════════════════════════════ PART 2: the real worker over fake Sheets + Twilio ════════════════════════════════
const tick = (ms) => new Promise(r => setTimeout(r, ms));
function makeStore() {
  const tabs = new Map(); const calls = [];
  const st = { tabs, calls, latency: () => 0, failWhen: null };
  const missing = (name) => ({ error: { code: 400, message: `Unable to parse range: ${name}` } });
  st.handle = async (method, path, body) => {
    calls.push(method + ' ' + path); if (process.env.DBG) console.error('  sheets', method, path);
    const lat = st.latency(); if (lat) await tick(lat);
    if (st.failWhen && st.failWhen(method, path, body)) return { error: { code: 500, message: 'injected sheets failure' } };
    let m;
    if (method === 'GET' && (m = /^\/values\/([^!:?]+)$/.exec(path))) { const name = decodeURIComponent(m[1]); if (!tabs.has(name)) return missing(name); return { range: name, values: tabs.get(name).map(r => r.slice()) }; }
    if (method === 'GET' && (m = /^\/values:batchGet\?(.*)$/.exec(path))) {
      const names = m[1].split('&').map(x => decodeURIComponent(x.replace(/^ranges=/, ''))); const valueRanges = [];
      for (const name of names) { if (!tabs.has(name)) return missing(name); valueRanges.push({ range: name, values: tabs.get(name).map(r => r.slice()) }); }
      return { valueRanges };
    }
    if (method === 'GET' && path.startsWith('?fields=')) return { sheets: [...tabs.keys()].map((title, i) => ({ properties: { sheetId: i + 1, title, gridProperties: { columnCount: 200, rowCount: 1000 } } })) };
    if (method === 'POST' && (m = /^\/values\/([^!:?]+):append/.exec(path))) { const name = decodeURIComponent(m[1]); if (!tabs.has(name)) return missing(name); for (const r of body.values) tabs.get(name).push(r.slice()); return { updates: { updatedRows: body.values.length, updatedRange: name + '!A' + tabs.get(name).length } }; }
    if (method === 'POST' && path === '/values:batchUpdate') {
      for (const d of body.data) {
        const [tab, cell] = d.range.split('!'); const mm = /^([A-Z]+)(\d+)$/.exec(cell);
        const c = mm[1].split('').reduce((a, ch) => a * 26 + ch.charCodeAt(0) - 64, 0) - 1, row = +mm[2] - 1;
        const rows = tabs.get(tab); if (!rows) return missing(tab);
        while (rows.length <= row) rows.push([]); while (rows[row].length <= c) rows[row].push(''); rows[row][c] = d.values[0][0];
      }
      return { totalUpdatedCells: body.data.length };
    }
    if (method === 'POST' && path === ':batchUpdate') { for (const r of body.requests || []) if (r.addSheet) tabs.set(r.addSheet.properties.title, []); return {}; }
    return { error: { code: 400, message: 'fake sheets: unsupported ' + method + ' ' + path } };
  };
  return st;
}
const { privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048, privateKeyEncoding: { type: 'pkcs8', format: 'pem' }, publicKeyEncoding: { type: 'spki', format: 'pem' } });
let store = makeStore();
const twilio = [];            // every outbound text the worker tried to send
let twilioFailTo = '';       // fail only this number (a co-tenant whose text bounces)
let twilioMode = 'ok';        // 'ok' | 'fail'
let tokenMode = 'ok', calMode = 'ok', jwksMode = 'ok', jwksFetches = 0, calSeq = 0, jwksKeys = [];   // fake Google: sign-in token endpoint, Calendar API, published sign-in keys
const calEvents = new Map(), calLog = [];
let lastClaim = null;
globalThis.fetch = async (input, init) => {
  const url = typeof input === 'string' ? input : input.url; const method = (init && init.method) || 'GET';
  if (url.startsWith('https://oauth2.googleapis.com/token')) { try { const a = /assertion=([^&]+)/.exec(String(init && init.body || '')); lastClaim = JSON.parse(Buffer.from(a[1].split('.')[1], 'base64url').toString()); } catch (_) {} }
  if (url.startsWith('https://oauth2.googleapis.com/token')) return tokenMode === 'ok' ? new Response(JSON.stringify({ access_token: 'fake-access', expires_in: 3600 }), { status: 200 }) : new Response(JSON.stringify({ error: 'unauthorized_client', error_description: 'Client is unauthorized to retrieve access tokens using this method' }), { status: 400 });
  if (url.startsWith('https://www.googleapis.com/oauth2/v3/certs')) {
    jwksFetches++;
    if (jwksMode !== 'ok') return new Response('boom', { status: 500 });
    return new Response(JSON.stringify({ keys: jwksKeys }), { status: 200, headers: { 'Cache-Control': 'public, max-age=3600' } });
  }
  const cm = /^https:\/\/www\.googleapis\.com\/calendar\/v3\/calendars\/primary(\/events.*)?$/.exec(url);
  if (cm) {
    const sub = cm[1] || '', b = init && init.body ? JSON.parse(init.body) : undefined; calLog.push(method + ' ' + decodeURIComponent(sub).slice(0, 80));
    if (calMode === 'down') return new Response(JSON.stringify({ error: { code: 503, message: 'backend error' } }), { status: 503 });
    if (method === 'GET') { const q = /privateExtendedProperty=([^&]+)/.exec(sub); const [k, v] = q ? decodeURIComponent(q[1]).split('=') : []; return new Response(JSON.stringify({ items: [...calEvents.values()].filter(e => !k || (e.extendedProperties && e.extendedProperties.private && e.extendedProperties.private[k] === v)).map(e => ({ id: e.id, status: e.status })) }), { status: 200 }); }
    if (method === 'POST') { const id = 'ev' + (++calSeq); calEvents.set(id, Object.assign({ id }, b)); return new Response(JSON.stringify({ id }), { status: 200 }); }
    const idm = /^\/events\/([^?]+)/.exec(sub), eid = idm && decodeURIComponent(idm[1]);
    if (method === 'PATCH') {
      if (!calEvents.has(eid)) return new Response('{"error":{"code":404}}', { status: 404 });
      const cur = calEvents.get(eid), merged = Object.assign({}, cur, b);
      for (const k of ['start', 'end']) if (b[k]) {   // Google merges nested objects on PATCH; null clears a field; date AND dateTime together is a 400
        const m2 = Object.assign({}, cur[k] || {}, b[k]); for (const kk of Object.keys(m2)) if (m2[kk] === null) delete m2[kk];
        if (m2.date && m2.dateTime) return new Response('{"error":{"code":400,"errors":[{"domain":"global","reason":"invalid","message":"Invalid start time."}],"message":"Invalid start time."}}', { status: 400 });
        merged[k] = m2;
      }
      calEvents.set(eid, merged); return new Response(JSON.stringify({ id: eid }), { status: 200 });
    }
    if (method === 'DELETE') { if (!calEvents.has(eid)) return new Response('{"error":{"code":410}}', { status: 410 }); calEvents.delete(eid); return new Response(null, { status: 204 }); }
  }
  const m = /^https:\/\/sheets\.googleapis\.com\/v4\/spreadsheets\/TESTSHEET(.*)$/.exec(url);
  if (m) { const b = init && init.body ? JSON.parse(init.body) : undefined; const r = await store.handle(method, decodeURIComponent(m[1]).replace(/%3A/gi, ':'), b); return new Response(JSON.stringify(r), { status: r && r.error ? r.error.code : 200 }); }
  if (url.startsWith('https://api.twilio.com/')) {
    const p = new URLSearchParams(init.body); twilio.push({ to: p.get('To'), body: p.get('Body') });
    return twilioMode === 'ok' && p.get('To') !== twilioFailTo ? new Response(JSON.stringify({ sid: 'SM' + twilio.length, status: 'queued' }), { status: 201 }) : new Response(JSON.stringify({ code: 21608, message: 'forced failure' }), { status: 400 });
  }
  return new Response(JSON.stringify({ ok: true }), { status: 200 });
};
// The main Worker is also loaded from a temp copy that exports its 6-second sheet-tab cache, so seed() can empty it: tests that jump the clock FORWARD
// (token expiry, the quiet-hours release) leave cache entries whose expiry is in the "future" of the normal test clock, and the next seed would then be
// served the PREVIOUS seed's Tenants rows (that is how two seeds once produced the identical text "Hi Tamvb..." and tripped the D-16 duplicate guard).
const WK = await (async () => {
  const os = await import('node:os'), path = await import('node:path'), url = await import('node:url');
  const f = path.join(os.tmpdir(), 'worker-wk-' + process.pid + '-' + Date.now() + '.mjs');
  fs.writeFileSync(f, src + '\nexport { __tabCache };\nexport function __resetGoogleAuth() { __gJwks = null; __gJwksTriedAt = 0; __gAuthAlertAt = {}; }\n');
  try { return await import(url.pathToFileURL(f).href); } finally { try { fs.unlinkSync(f); } catch (_) {} }
})();
const worker = WK.default;
// A second copy of worker.js that also exports the (module-private) release sweep, so the test can run exactly that step without the whole cronSweep.
const QH = await (async () => {
  const os = await import('node:os'), path = await import('node:path'), url = await import('node:url');
  const f = path.join(os.tmpdir(), 'worker-qh-' + process.pid + '-' + Date.now() + '.mjs');
  fs.writeFileSync(f, src + '\nexport { processQuietHoursQueue, __smsRecent, __tabCache };\n');
  try { return await import(url.pathToFileURL(f).href); } finally { try { fs.unlinkSync(f); } catch (_) {} }
})();
// Run fn with "now" set to an exact instant (the clock keeps advancing from there).
let clockBump = 0;   // each use starts 10 s later than the last so the release module's 6 s tab cache can never serve a previous store's rows
async function withClock(iso, fn) {
  const D0 = globalThis.Date, n0 = D0.now, start = n0.call(D0), target = Date.parse(iso) + (clockBump += 10000);
  class Fixed extends D0 { constructor(...a) { if (a.length === 0) super(target + (n0.call(D0) - start)); else super(...a); } static now() { return target + (n0.call(D0) - start); } }
  const dn = D0.now; globalThis.Date = Fixed;
  try { return await fn(); } finally { globalThis.Date = D0; D0.now = dn; }
}
const BASE = 'https://maintenance-hub.brett-2f8.workers.dev';
const SECRET = 'admin-secret-for-tests-0123456789', INTAKE = 'intake-token-for-tests-9876543210';
const env = { SHEET_ID: 'TESTSHEET', GOOGLE_SA_KEY: privateKey, GOOGLE_SA_EMAIL: 'sa@test.iam', WORKER_SECRET: SECRET, INTAKE_TOKEN: INTAKE, TWILIO_SID: 'ACtest', TWILIO_API_SID: 'SKtest', TWILIO_API_KEY: 'keytest', TWILIO_FROM: '+14105550999' };
let skew = 0; const _realNow = Date.now.bind(Date); Date.now = () => _realNow() + skew;   // defeat the 6s tab cache between calls
const call = async (method, path, token, body, e) => {
  if (process.env.DBG) console.error('CALL', method, path);
  skew += 10000;
  const res = await worker.fetch(new Request(BASE + path, { method, headers: Object.assign({ 'Content-Type': 'application/json' }, token ? { 'X-Auth-Token': token } : {}), body: body === undefined ? undefined : JSON.stringify(body) }), e || env, { waitUntil() {} });
  let j = null, text = ''; try { text = await res.clone().text(); j = JSON.parse(text); } catch (_) {}
  return { status: res.status, json: j, text };
};
const ADMIN = '+14435550000', TENANT_PHONE = '+14105550101';
const tab = (name, headers, rows) => store.tabs.set(name, [headers, ...rows.map(r => headers.map(h => r[h] ?? ''))]);
const rowsOf = (name) => { const t = store.tabs.get(name); if (!t || !t.length) return []; const h = t[0]; return t.slice(1).map(r => Object.fromEntries(h.map((k, i) => [k, r[i] ?? '']))); };
const WOH = ['Vendor_Needs_Access', 'ID', 'Property_ID', 'Unit_ID', 'Tenant_ID', 'Vendor_ID', 'Type', 'Trade', 'Description', 'Priority', 'Status', 'Scheduled_Date', 'Scheduled_Window', 'Completed_Date', 'Invoice_ID', 'Owner_WO_Ref', 'WO_Contact_Name', 'WO_Contact_Phone', 'Tenant_Visible', 'Tenant_Notify_Created', 'Tenant_Notify_Updates', 'Vendor_SMS_Sent', 'Tenant_SMS_Sent', 'Owner_Notified', 'Created_By', 'Created_Date', 'Notes', 'Room', 'Checklist', 'Source', 'Intake_Message_ID'];
// The Worker now refuses to send the SAME text to the SAME number twice within 10 minutes (D-16 guard). Every seed is a fresh world, so give its tenant a fresh first name.
let seedNo = 0, SEED_NAME = 'Tam';
function seed(over) {
  over = over || {};
  seedNo++; SEED_NAME = 'Tam' + 'abcdefghijklmnopqrstuvwxyz'[seedNo % 26] + 'abcdefghijklmnopqrstuvwxyz'[Math.floor(seedNo / 26) % 26];
  // The worker memoises ensureColumns for 10 minutes per process, so a brand-new fake store must keep the HEADER rows the previous run created
  // (exactly what the live sheet looks like after the first email): carry headers over, drop the data.
  WK.__tabCache.clear(); QH.__tabCache.clear();   // every seed is a fresh world: no sheet rows may be served from a previous seed's cache. NOTE: the D-16 duplicate-text memory is deliberately NOT cleared.
  const prev = store; store = makeStore(); skew += 60000; twilio.length = 0; twilioMode = 'ok'; twilioFailTo = ''; tokenMode = 'ok'; calMode = 'ok'; calEvents.clear(); calLog.length = 0;
  for (const [name, rows] of prev.tabs) if (rows.length && rows[0].length) store.tabs.set(name, [rows[0].slice()]);
  tab('Config', ['Key', 'Value'], Object.entries(Object.assign({ admin_phone: ADMIN, TWILIO_ENABLED: 'TRUE', TWILIO_TEST_MODE: 'FALSE', Delivery_Claim_Settle_Ms: '40', Delivery_Cal_Impersonate: 'brett@bmoremanagement.com' }, over.config || {})).map(([Key, Value]) => ({ Key, Value })));
  tab('Owners', ['ID', 'First_Name', 'Company', 'SMS_Enabled', 'Phone'], [{ ID: 'O1', First_Name: 'Olly', Company: 'Phoenix Estate Rentals', SMS_Enabled: 'TRUE' }]);
  tab('Properties', ['ID', 'Owner_ID', 'Address', 'City', 'Type', 'Unit_Count', 'Active', 'Access_Notes', 'SMS_Enabled'], [
    { ID: 'P1', Owner_ID: 'O1', Address: '5425 Belle Vista Ave', City: 'Baltimore', Type: 'house', Unit_Count: '1', Active: 'TRUE' },
    { ID: 'P2', Owner_ID: 'O1', Address: '928 N Calvert St', City: 'Baltimore', Type: 'multi', Unit_Count: '2', Active: 'TRUE' },
    { ID: 'P3', Owner_ID: 'O1', Address: '10 Dup Ave', City: 'Baltimore', Type: 'house', Unit_Count: '1', Active: 'TRUE' },
    { ID: 'P4', Owner_ID: 'O1', Address: '10 Dup Ave', City: 'Baltimore', Type: 'house', Unit_Count: '1', Active: 'TRUE' },
    { ID: 'P5', Owner_ID: 'O1', Address: '3 Test Ct', City: 'Baltimore', Type: 'house', Unit_Count: '1', Active: 'TRUE', Access_Notes: 'TEST-PROPERTY' },
  ]);
  tab('Units', ['ID', 'Property_ID', 'Unit_Label', 'Active'], [{ ID: 'U1', Property_ID: 'P1', Unit_Label: '1', Active: 'TRUE' }, { ID: 'U2', Property_ID: 'P2', Unit_Label: 'Apt 2', Active: 'TRUE' }, { ID: 'U3', Property_ID: 'P2', Unit_Label: 'Apt 3R', Active: 'TRUE' }]);
  tab('Tenants', ['ID', 'Property_ID', 'Unit_ID', 'Active', 'First_Name', 'Last_Name', 'Phone', 'SMS_Enabled', 'SMS_OptOut', 'Move_In_Date', 'Move_Out_Date'], [
    Object.assign({ ID: 'T1', Property_ID: 'P1', Unit_ID: 'U1', Active: 'TRUE', First_Name: SEED_NAME, Last_Name: 'One', Phone: TENANT_PHONE, Move_In_Date: '2025-01-01' }, over.t1 || {}),
    { ID: 'T2', Property_ID: 'P2', Unit_ID: 'U2', Active: 'TRUE', First_Name: 'Tia', Last_Name: 'Two', Phone: '+14105550102', Move_In_Date: '2025-01-01' },
    { ID: 'T3', Property_ID: 'P2', Unit_ID: 'U3', Active: 'TRUE', First_Name: 'Tom', Last_Name: 'Three', Phone: '+14105550103', Move_In_Date: '2025-01-01' },
    { ID: 'T4', Property_ID: 'P2', Unit_ID: 'U3', Active: 'TRUE', First_Name: 'Tess', Last_Name: 'Four', Phone: '+14105550104', Move_In_Date: '2025-01-01' },
  ]);
  tab('Work_Orders', WOH, []);
  tab('Vendors', ['ID', 'Name', 'Phone', 'SMS_Enabled'], []);
  tab('WO_Tenants', ['ID', 'WO_ID', 'Tenant_ID', 'Tenant_Name', 'Tenant_Phone', 'Added_By', 'Added_Date', 'Active'], []);
}
let mseq = 0;
const send = (o, mailbox) => call('POST', '/intake/delivery-email', INTAKE, Object.assign({ from: 'Home Depot <orders@order.homedepot.com>', message_id: 'MSG-' + (++mseq), received_at: RECV, mailbox: mailbox || 'info@bmoremanagement.com' }, o));
const LOWES = "Lowe's <orders@lowes.com>", WALMART = 'Walmart <help@walmart.com>';
const dels = () => rowsOf('Deliveries'), wos = () => rowsOf('Work_Orders'), mq = () => rowsOf('Message_Queue'), ign = () => rowsOf('Delivery_Ignored'), tele = () => rowsOf('Ops_Telemetry');
const toAdmin = () => twilio.filter(x => x.to === ADMIN), toTenant = () => twilio.filter(x => x.to === TENANT_PHONE);
const noticeRows = () => mq().filter(r => r.Message_Type === 'delivery_tenant_notice');
const intakeTele = () => tele().filter(r => r.Job_Type === 'delivery_email_intake');
const BELLE = 'Delivery Address:\nBrett Lambert\n5425 Belle Vista Ave\nBaltimore, MD 21206\n';
const RECEIPT = { from: LOWES, subject: "Your Lowe's Purchase Receipt", body: 'Thank you for shopping at Lowe\'s.\nReceipt number 2029 0123 4567\nYour order details: Order #202901234567\nDelta faucet B3518LF $89.00 total $94.45' };
const FAUCET = { from: LOWES, subject: 'Thanks for Your Order!', body: 'Order #300900111111\nThank you for your order!\nDelta Faucet B3518LF Item # 1234567 $89.00\n' + BELLE };
const BLINDS = { from: LOWES, subject: 'Thanks for Your Order!', body: 'Order #300900222222\nThank you for your order!\nLevolor Cordless Blinds Item # 998877 $24.00\n' + BELLE };
const FAUCET_WAY = { from: LOWES, subject: 'Your Item(s) Are On the Way', body: 'Order #300900111111\nYour order is on the way.\n' + BELLE };
const UNSURE = { subject: 'Your delivery has been scheduled', body: 'Order Number: H5555-000001\nYour delivery is scheduled for Friday, October 16, 2026.\n' + BELLE };
const FRIDGE_CONF = { subject: 'Your Home Depot Order Confirmation - H2345-678901', body: 'Thank you for your order!\nOrder Number: H2345-678901\nEstimated delivery Friday, October 16, 2026\n' + BELLE + 'Item\nWhirlpool 25 cu. ft. Side by Side Refrigerator WRS325SDHZ\n' };
const noSideEffects = (label) => t(label + ': no Deliveries row, no WO, no text, no tenant notice, no calendar', dels().length === 0 && wos().length === 0 && twilio.length === 0 && noticeRows().length === 0 && calLog.length === 0, { d: dels().length, w: wos().length, tw: twilio.length, cal: calLog });

// ── receipts ──
{
  seed();
  const a = await send(RECEIPT, 'info@bmoremanagement.com');
  t('receipt: 200 success, reason not_appliance, verdict in the response', a.status === 200 && a.json.success && a.json.reason === 'not_appliance' && a.json.appliance_verdict === 'not_appliance' && a.json.appliance_why === 'in_store_receipt' && !a.json.created, a.json);
  noSideEffects('receipt');
  eq('receipt: one Delivery_Ignored row', ign().length, 1);
  eq('receipt: ONE telemetry row for it', intakeTele().length, 1);
  t('receipt: telemetry says ignored not_appliance', /ignored not_appliance: in_store_receipt/.test(intakeTele()[0].Notes), intakeTele()[0]);
  const b = await send(RECEIPT, 'brett@bmoremanagement.com');   // the same receipt from the other mailbox, a different message_id
  t('receipt: a second copy -> still not_appliance, no new telemetry, no text', b.json.reason === 'not_appliance' && intakeTele().length === 1 && twilio.length === 0 && dels().length === 0, b.json);
  const c = await send(Object.assign({}, RECEIPT, { message_id: 'SAME-RFC-1', rfc_message_id: 'rfc-aaa@lowes.com' }), 'info@bmoremanagement.com');
  const d2 = await send(Object.assign({}, RECEIPT, { body: RECEIPT.body.replace('202901234567', '202999999999'), message_id: 'SAME-RFC-2', rfc_message_id: 'rfc-bbb@lowes.com' }), 'info@bmoremanagement.com');
  const e = await send(Object.assign({}, RECEIPT, { body: RECEIPT.body.replace('202901234567', '202999999999'), message_id: 'SAME-RFC-3', rfc_message_id: 'rfc-bbb@lowes.com' }), 'brett@bmoremanagement.com');
  t('receipt: same RFC id from the other mailbox, other order -> counted once', ign().length === 2 && intakeTele().length === 2, { ign: ign().length, tele: intakeTele().length });
  const rec = ign().find(r => r.Order_Number === '202999999999');
  t('receipt: Count and Message_IDs grow on the repeat', rec && Number(rec.Count) === 2 && /rfc-bbb/.test(rec.Message_IDs), rec);
  eq('receipt: never a text, never a row', [twilio.length, dels().length], [0, 0]);
}
// ── Lowe's.com orders: faucet, blinds, then "on the way" ──
{
  seed();
  const f = await send(FAUCET);
  t('faucet order: not_appliance (product_named_not_appliance)', f.json.reason === 'not_appliance' && f.json.appliance_why === 'product_named_not_appliance', f.json);
  const bl = await send(BLINDS);
  t('blinds order: not_appliance', bl.json.reason === 'not_appliance', bl.json);
  noSideEffects('faucet + blinds');
  const t0n = intakeTele().length;
  const w = await send(FAUCET_WAY);
  t('faucet "on the way" for the same order: still ignored, no row, no text', w.json.reason === 'not_appliance' && w.json.detail === 'order previously ignored' && twilio.length === 0 && dels().length === 0 && intakeTele().length === t0n, w.json);
  noSideEffects('faucet follow-up');
  eq('Delivery_Ignored: one record per order, the faucet counted twice', ign().map(r => [r.Order_Number, Number(r.Count)]), [['300900111111', 2], ['300900222222', 1]]);
  // dry run answers the same and writes nothing
  const before = JSON.stringify([...store.tabs.entries()]);
  const dr = await send(Object.assign({}, FAUCET_WAY, { dry_run: true }));
  if (process.env.DBGDIFF) { const a = JSON.parse(before), b = [...store.tabs.entries()]; for (let i = 0; i < b.length; i++) if (JSON.stringify(a[i]) !== JSON.stringify(b[i])) console.log('DIFF', b[i][0], JSON.stringify(a[i][1]).slice(-300), JSON.stringify(b[i][1]).slice(-300)); }
  t('dry run on an ignored order: verdict shown, nothing written', dr.json.dry_run === true && dr.json.reason === 'not_appliance' && dr.json.appliance_verdict === 'unsure' && JSON.stringify([...store.tabs.entries()]) === before, dr.json);
}
// ── real Lowe's formats (checked against three real emails in the info@ mailbox, Nov 2026: do-not-reply@receipt.lowes.com "Your Lowe's Purchase Receipt" order 2029..., "Your Sales Receipt", and do-not-reply@notifications.lowes.com "<PO> - Thanks for Your Order! #30090...") ──
{
  seed();
  const r1 = await send({ from: "Lowe's Home Improvement <do-not-reply@receipt.lowes.com>", subject: "Your Lowe's Purchase Receipt", body: 'Thank you for shopping at Lowe\'s. Your order number: 202995325262345429. Sold from LOWE\'S OF TOWSON.' });
  const r2 = await send({ from: "Lowe's Home Improvement <do-not-reply@receipt.lowes.com>", subject: 'Your Sales Receipt', body: 'The following is a copy of your sales receipt. Order #300901325261613399 Item # 55 total $12.00' });
  const r3 = await send({ from: "Lowe's Home Improvement <do-not-reply@notifications.lowes.com>", subject: 'PO#1301 Clarkson - Thanks for Your Order! #300901313260484310', body: 'We got your order. Order #300901313260484310 Delta Faucet B3518LF Item # 1234567 $89.00\n' + BELLE });
  t("real Lowe's formats: receipts and a faucet order are all ignored", [r1, r2, r3].every(r => r.json.reason === 'not_appliance') && dels().length === 0 && twilio.length === 0, [r1.json.reason, r2.json.reason, r3.json.reason]);
}
// ── real appliances still work ──
{
  seed();
  const g = await send({ from: LOWES, subject: 'Thanks for Your Order!', body: 'Order #300900333333\nThank you for your order!\nGE JGBS66REKSS gas range\nScheduled delivery: 10/22/2026 between 8am-12pm\n' + BELLE });
  t('Lowe\'s.com order naming GE JGBS66REKSS is an appliance: row, WO, text', g.json.created === true && g.json.appliance_verdict === 'appliance' && dels().length === 1 && wos().length === 1 && toAdmin().length === 1, g.json);
  seed();
  const hd = await send({ subject: 'Appliance Delivery Today!', body: 'Order H7777-111111\nYour driver is on the way.\n' + BELLE + 'Whirlpool refrigerator WRS325SDHZ' });
  t('HD "Appliance Delivery Today!" with a refrigerator is filed and texted', hd.json.created === true && hd.json.item_type === 'Refrigerator' && toAdmin().length === 1, hd.json);
  seed();
  const hf = await send({ subject: 'Appliance Delivery Today!', body: 'Order H7777-222222\nYour driver is on the way.\n' + BELLE });
  t('HD "Appliance Delivery Today!" naming no item is still an appliance (strong phrase)', hf.json.created === true && hf.json.appliance_why === 'appliance_phrase' && dels().length === 1 && toAdmin().length === 1, hf.json);
  seed();
  const rh = await send({ subject: 'Order confirmation', body: 'Order Number: H7777-333333\n' + BELLE + 'Broan 30 in range hood BCSQ130SS' });
  t('range hood order is filed as Range hood', rh.json.created === true && dels()[0].Item_Type === 'Range hood', rh.json);
  seed();
  const fz = await send({ subject: 'Order confirmation', body: 'Order Number: H7777-444444\n' + BELLE + 'Frigidaire 7 cu ft chest freezer' });
  t('freezer order is filed as Freezer', fz.json.created === true && dels()[0].Item_Type === 'Freezer', fz.json);
}
// ── Walmart ──
{
  seed();
  const w = await send({ from: WALMART, subject: 'Arrived: Your 2X Everstar box fan', body: 'Your package has arrived.\nOrder 2000123456789 was delivered' });
  t('Walmart package email -> not_appliance, no row, no text', w.json.reason === 'not_appliance' && dels().length === 0 && twilio.length === 0, w.json);
}
// ── unsure ──
{
  seed();
  const u = await send(UNSURE, 'info@bmoremanagement.com');
  t('unsure: parked as unsure_appliance, Needs Review', u.json.parked === true && u.json.reason === 'unsure_appliance' && u.json.appliance_verdict === 'unsure' && u.json.created === true, u.json);
  let d = dels();
  eq('unsure: one row, Needs Review, texted nobody', [d.length, d[0].Status, d[0].Brett_SMS_Status, twilio.length], [1, 'Needs Review', 'not texted: unsure if appliance', 0]);
  t('unsure: Last_Event unsure_appliance and the CHECK note', d[0].Last_Event === 'unsure_appliance' && /^CHECK: not sure this is an appliance \(no_appliance_named\)\. Mark it Not appliance or set the item\./.test(d[0].Delivery_Notes), d[0].Delivery_Notes);
  t('unsure: no WO, no calendar, no tenant notice', wos().length === 0 && calLog.length === 0 && noticeRows().length === 0 && !d[0].Calendar_Event_ID);
  const other = await send(Object.assign({}, UNSURE, { message_id: 'MSG-OTHERBOX' }), 'brett@bmoremanagement.com');
  t('unsure: a different email for the same order from the other mailbox -> still ONE active row', dels().filter(x => x.Active !== 'FALSE').length === 1 && twilio.length === 0, other.json);
  // same email (same RFC id) from both mailboxes
  seed();
  const m1 = await send(Object.assign({}, UNSURE, { rfc_message_id: 'rfc-unsure-1@homedepot.com' }), 'info@bmoremanagement.com');
  const m2 = await send(Object.assign({}, UNSURE, { rfc_message_id: 'rfc-unsure-1@homedepot.com' }), 'brett@bmoremanagement.com');
  t('unsure: the SAME email from both mailboxes -> one active row, no text', dels().filter(x => x.Active !== 'FALSE').length === 1 && m2.json.duplicate === true && twilio.length === 0, m2.json);
  // parallel arrival
  seed();
  const par = await Promise.all([send(Object.assign({}, UNSURE, { rfc_message_id: 'rfc-par@homedepot.com' }), 'info@bmoremanagement.com'), send(Object.assign({}, UNSURE, { rfc_message_id: 'rfc-par@homedepot.com' }), 'brett@bmoremanagement.com')]);
  t('unsure: both mailboxes at the same instant -> exactly one active row', dels().filter(x => x.Active !== 'FALSE').length === 1 && twilio.length === 0, { rows: dels().map(x => [x.ID, x.Active]), r: par.map(x => x.json.reason) });
  // dry run shows the verdict
  seed();
  const dr = await send(Object.assign({}, UNSURE, { dry_run: true }));
  t('unsure dry run: parked in the answer, verdict shown, nothing written', dr.json.dry_run && dr.json.parked && dr.json.appliance_verdict === 'unsure' && dels().length === 0 && twilio.length === 0, dr.json);
}
// ── unsure row, later emails ──
{
  seed();
  await send(UNSURE);
  const later = await send({ subject: 'Your delivery has been scheduled', body: 'Order Number: H5555-000001\nYour delivery is scheduled for Friday, October 16, 2026. Delivery window 9:00 AM and 1:00 PM.\n' + BELLE });
  t('unsure row + later scheduled email with no item: stays Needs Review, no text, no WO, no tenant notice, no calendar', later.json.reason === 'unsure_appliance_pending' && dels()[0].Status === 'Needs Review' && twilio.length === 0 && wos().length === 0 && noticeRows().length === 0 && calLog.length === 0, later.json);
  t('unsure row: the later email is remembered in the notes + Seen ids', /still not sure/.test(dels()[0].Delivery_Notes) && dels()[0].Seen_Message_IDs.split(',').length === 2, dels()[0]);
  const up = await send({ subject: 'Your delivery has been scheduled', body: 'Order Number: H5555-000001\nYour delivery is scheduled for Friday, October 16, 2026. Delivery window 9:00 AM and 1:00 PM.\n' + BELLE + 'Whirlpool refrigerator WRS325SDHZ' });
  const d = dels();
  t('unsure row + a later email that names a refrigerator: promoted, today\'s path runs (status, item, WO, text, calendar)', up.json.updated === true && d.length === 1 && d[0].Status === 'Window-Set' && d[0].Item_Type === 'Refrigerator' && wos().length === 1 && toAdmin().length === 1 && /Delivery/.test(toAdmin()[0].body) && calLog.length > 0, { j: up.json, d: d[0] });
  t('promoted: no longer marked unsure', d[0].Last_Event !== 'unsure_appliance' && !deliveryUnsure(d[0]));
  // unsure row + a later email that names a faucet -> retired
  seed();
  await send(UNSURE);
  const fq = await send({ subject: 'Your order update', body: 'Order Number: H5555-000001\nYour order is being processed.\nDelta Faucet B3518LF Item # 1234567 $89.00' });
  t('unsure row + a later email naming a faucet: retired, remembered, quiet', fq.json.reason === 'not_appliance' && dels()[0].Active === 'FALSE' && ign().length === 1 && twilio.length === 0, fq.json);
  const after = await send({ subject: 'Your delivery has been scheduled', body: 'Order Number: H5555-000001\nYour delivery is scheduled for Friday.\n' + BELLE });
  t('...and the next email for that order stays quiet (no new unsure row)', after.json.reason === 'not_appliance' && dels().filter(x => x.Active !== 'FALSE').length === 0, after.json);
  // Brett removes an unsure row by hand: the next email for the order must not bring it back
  seed();
  await send(UNSURE);
  await call('POST', '/delivery/update', SECRET, { id: dels()[0].ID, fields: { Active: 'FALSE' } });
  const back = await send({ subject: 'Your delivery has been scheduled', body: 'Order Number: H5555-000001\nYour delivery is on the way.\n' + BELLE });
  t('Brett removed an unsure row: a later email does not re-create it', back.json.reason === 'not_appliance' && dels().filter(x => x.Active !== 'FALSE').length === 0 && twilio.length === 0, back.json);
}
function deliveryUnsure(r) { return r.Last_Event === 'unsure_appliance'; }
// ── existing appliance rows work as today ──
{
  seed();
  await send(FRIDGE_CONF);
  const n0 = toAdmin().length;
  const en = await send({ subject: 'Your delivery is on its way', body: 'Order H2345-678901 is on its way. Your driver will arrive today between 9am-1pm.' });
  t('existing appliance row + item-less "On the way": updates, texts as today', en.json.updated === true && dels()[0].Status === 'En-Route' && toAdmin().length === n0 + 1, en.json);
  // park branch: unknown-kind email for an appliance row texts; for an unsure row does not
  const pk = await send({ subject: 'Important information about your Home Depot order H2345-678901', body: 'Please contact us regarding your order and your delivery options. Thank you for shopping with us.' });
  t('park: unknown-kind email for an APPLIANCE row texts Brett', pk.json.parked === true && toAdmin().length === n0 + 2, pk.json);
  seed();
  await send(UNSURE);
  const pu = await send({ subject: 'Important information about your Home Depot order H5555-000001', body: 'Please contact us regarding your order and your delivery options. Thank you for shopping with us.' });
  t('park: unknown-kind email for an UNSURE row does NOT text', twilio.length === 0 && dels().length === 1 && dels()[0].Status === 'Needs Review', pu.json);
  seed();
  const pn = await send({ subject: 'Important information about your Home Depot order H6666-000002', body: 'Please contact us regarding your order and your delivery options. Thank you for shopping with us.' });
  t('park: unknown-kind email, no row, no appliance named -> unsure row, no text', pn.json.parked === true && pn.json.reason === 'unsure_appliance' && twilio.length === 0 && dels().length === 1, pn.json);
  seed();
  const pa2 = await send({ subject: 'Important information about your Home Depot order H6666-000003', body: 'Please contact us about your Whirlpool refrigerator WRS325SDHZ and your delivery options.' });
  t('park: unknown-kind email, no row, names a refrigerator -> today\'s park, texts', pa2.json.parked === true && pa2.json.reason === 'needs_review' && toAdmin().length === 1, pa2.json);
}

// ── cleanup ──
const SECRETCALL = (body) => call('POST', '/admin/delivery-retire-non-appliance', SECRET, body);
{
  seed();
  const DH = ['ID', 'Order_Number', 'Store', 'Item_Type', 'New_Make_Model', 'Delivery_Address', 'Expected_Date', 'Expected_Window', 'Property_ID', 'Unit_ID', 'Tenant_ID', 'Linked_WO_IDs', 'Status', 'Source', 'Message_ID', 'Seen_Message_IDs', 'Created_Date', 'Active', 'Delivery_Notes', 'Calendar_Event_ID', 'Calendar_Status', 'Last_Event'];
  // build the rows the OLD watcher made
  const rows = [
    { ID: '1', Order_Number: '202901234567', Store: "Lowe's", Status: 'Needs Review', Source: 'email-watcher', Message_ID: 'm1', Active: 'TRUE', Last_Event: 'unknown', Delivery_Notes: "NEEDS REVIEW: store email mentions an order. Subject: Your Lowe's Purchase Receipt | Excerpt: Your Lowe's Purchase Receipt Thank you" },
    { ID: '2', Order_Number: '2000123456789', Store: 'Walmart', Status: 'Needs Review', Source: 'email-watcher', Message_ID: 'm2', Active: 'TRUE', Last_Event: 'unknown', Delivery_Notes: 'NEEDS REVIEW: x. Subject: Arrived: Your 2X fan | Excerpt: package' },
    { ID: '3', Order_Number: '300900111111', Store: "Lowe's", Status: 'Scheduled', Source: 'email-watcher', Message_ID: 'm3', Active: 'TRUE', Item_Type: '', New_Make_Model: 'Delta B3518LF', Property_ID: 'P1', Linked_WO_IDs: 'WO-7001', Expected_Date: '2026-10-22', Calendar_Event_ID: 'evFAUCET', Last_Event: 'scheduled', Delivery_Notes: 'Email (scheduled, info@bmoremanagement.com): Your Item(s) Are On the Way' },
    { ID: '4', Order_Number: 'H2345-678901', Store: 'Home Depot', Status: 'Ordered', Source: 'email-watcher', Message_ID: 'm4', Active: 'TRUE', Item_Type: 'Refrigerator', New_Make_Model: 'Whirlpool WRS325SDHZ', Property_ID: 'P1', Linked_WO_IDs: 'WO-7002', Last_Event: 'order_confirmation', Delivery_Notes: 'Email (order_confirmation, info@bmoremanagement.com): Your Home Depot Order Confirmation - H2345-678901' },
    { ID: '5', Order_Number: 'H9999-000009', Store: 'Home Depot', Status: 'Delivered', Source: 'email-watcher', Message_ID: 'm5', Active: 'TRUE', Last_Event: 'delivered', Delivery_Notes: "Email (delivered, x): Thanks for Your Order!" },
    { ID: '6', Order_Number: 'H5555-000001', Store: 'Home Depot', Status: 'Needs Review', Source: 'email-watcher', Message_ID: 'm6', Active: 'TRUE', Last_Event: 'unsure_appliance', Delivery_Notes: 'CHECK: not sure this is an appliance (no_appliance_named). Mark it Not appliance or set the item.\nSubject: Your delivery has been scheduled | Excerpt: x' },
  ];
  tab('Deliveries', DH, rows);
  tab('Work_Orders', WOH, [{ ID: 'WO-7001', Property_ID: 'P1', Status: 'New', Description: 'Receive appliance delivery (Lowes): faucet', Source: 'email-watcher' }, { ID: 'WO-7002', Property_ID: 'P1', Status: 'New', Description: 'Receive appliance delivery fridge', Source: 'Brett' }]);
  const MQH = ['ID', 'Created_Date', 'Status', 'Message_Type', 'Recipient_Type', 'Recipient_Phone', 'Property_ID', 'WO_ID', 'Message_Body', 'Send_After', 'Gate_Snapshot'];
  tab('Message_Queue', MQH, [{ ID: '1', Status: 'pending', Message_Type: 'delivery_tenant_notice', Recipient_Type: 'tenant', Recipient_Phone: TENANT_PHONE, Property_ID: 'P1', WO_ID: 'WO-7001', Message_Body: 'New washer ordered', Send_After: '2026-10-14T22:00:00.000Z' }, { ID: '2', Status: 'pending', Message_Type: 'delivery_tenant_notice', Recipient_Type: 'tenant', Recipient_Phone: TENANT_PHONE, Property_ID: 'P1', WO_ID: 'WO-7002', Message_Body: 'New fridge ordered', Send_After: '2026-10-14T22:00:00.000Z' }]);
  calEvents.set('evFAUCET', { id: 'evFAUCET', summary: 'Delivery: faucet', extendedProperties: { private: { ridgecoDelivery: 'delivery-300900111111' } } });
  const before = JSON.stringify([...store.tabs.entries()]);
  const noAuth = await call('POST', '/admin/delivery-retire-non-appliance', INTAKE, {});
  t('cleanup: the intake token is refused (WORKER_SECRET only)', noAuth.status === 401, noAuth.status);
  const dry = await SECRETCALL({});
  t('cleanup dry run (default): lists, writes nothing', dry.json.dry_run === true && JSON.stringify([...store.tabs.entries()]) === before, dry.json);
  eq('cleanup dry run: retires the receipt, Walmart, faucet rows', dry.json.retired.map(r => r.id), ['1', '2', '3']);
  eq('cleanup dry run: check list has the fridge and the unsure row', dry.json.check.map(r => r.id).sort(), ['4', '6']);
  eq('cleanup dry run: Delivered left alone, listed', dry.json.untouched_delivered.map(r => r.id), ['5']);
  eq('cleanup dry run: would cancel one calendar event and one queued notice; WO-7001 flagged (Source email-watcher), WO-7002 not', [dry.json.calendar_cancelled, dry.json.queue_cancelled, dry.json.flag_wos.map(w => w.wo_id)], [1, 1, ['WO-7001']]);
  const real = await SECRETCALL({ dry_run: false });
  t('cleanup real run: success, no errors', real.json.success === true && real.json.errors.length === 0 && real.json.dry_run === false, real.json);
  const d = dels();
  eq('cleanup: only the eligible rows are inactive', d.map(r => [r.ID, r.Active]), [['1', 'FALSE'], ['2', 'FALSE'], ['3', 'FALSE'], ['4', 'TRUE'], ['5', 'TRUE'], ['6', 'TRUE']]);
  t('cleanup: retired note written', /Retired Dec 2026: not an appliance delivery \(in_store_receipt\)/.test(d[0].Delivery_Notes) && /walmart/.test(d[1].Delivery_Notes), [d[0].Delivery_Notes, d[1].Delivery_Notes]);
  t('cleanup: the calendar event was cancelled', !calEvents.has('evFAUCET') && real.json.calendar_cancelled === 1, calLog);
  const q = mq();
  eq('cleanup: the faucet\'s queued notice is skipped, the fridge\'s is still pending', [q[0].Status, q[1].Status], ['skipped', 'pending']);
  t('cleanup: work orders untouched', wos().length === 2 && wos().every(w => w.Status === 'New'));
  t('cleanup: retired orders remembered in Delivery_Ignored; one telemetry row for the run', ign().length === 3 && tele().filter(r => r.Job_Type === 'delivery_retire_non_appliance').length === 1, { ign: ign().length });
  eq('cleanup: nothing was texted', twilio.length, 0);
  const again = await SECRETCALL({ dry_run: false });
  t('cleanup: a second run retires nothing', again.json.retired.length === 0 && again.json.calendar_cancelled === 0 && again.json.queue_cancelled === 0, again.json);
  // the queue release skips a notice whose delivery was retired
  await call('POST', '/delivery/update', SECRET, { id: '4', fields: { Active: 'FALSE' } });
  const MQ2 = rowsOf('Message_Queue');
  store.tabs.get('Message_Queue').push(['3', '', 'pending', 'delivery_tenant_notice', 'tenant', TENANT_PHONE, 'P1', 'WO-7002', 'late notice', '2026-10-14T10:00:00.000Z', '']);
  const rel = await withClock('2026-10-14T16:00:00Z', async () => { QH.__tabCache.clear(); return await QH.processQuietHoursQueue(Object.assign({}, env)); });
  const q3 = rowsOf('Message_Queue').find(r => r.ID === '3');
  t('queue release: a held notice for a retired delivery is skipped, not sent', q3 && q3.Status === 'skipped' && /retired/.test(q3.Gate_Snapshot) && twilio.length === 0, { q3, rel });
}

console.log(`\ndelivery-appliance-gate: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
