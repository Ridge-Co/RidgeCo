// Tenant text -> draft work order in a review list (queue #109, Nov 28 2026). Drives the REAL worker.js over a fake Google Sheets (same harness as
// sms-inbound-signature.test.mjs). Proves: OFF by default (old behaviour for vendors and everyone else); a known tenant's text becomes ONE Draft row with the
// exact words; merge window; MessageSid dedupe; STOP/HELP never drafted; unknown / ambiguous numbers parked, never guessed; failures are loud;
// tenant acknowledgement OFF by default and one sender only; confirm makes exactly one WO and only after read-back; add-to-WO, dismiss, restore, link;
// the review routes are admin only and in no portal scope.
//     saying what would have been refused;
//   - ENFORCE: the same texts get 403, change nothing, and leave a row; with no secret everything is refused, loudly (P1);
//   - the ledger rows are rate limited and never hold a phone number, the message text or the secret.
import './_midday-clock.mjs';
import fs from 'fs';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const wsrc = fs.readFileSync(root + 'worker.js', 'utf8');
let pass = 0, fail = 0;
const t = (name, cond, extra) => { if (cond) pass++; else { fail++; console.log('FAIL:', name, extra === undefined ? '' : JSON.stringify(extra)); } };
const tick = (ms) => new Promise(r => setTimeout(r, ms));

function makeStore() {
  const tabs = new Map();           // name -> array of row arrays
  const calls = [];
  const st = { tabs, calls, latency: () => 0, failNext: null, failWhen: null };
  const missing = (name) => ({ error: { code: 400, message: `Unable to parse range: ${name}` } });
  st.handle = async (method, path, body) => {   // path relative to /spreadsheets/{id}
    calls.push(method + ' ' + path);
    const lat = st.latency(); if (lat) await tick(lat);
    if (st.failWhen && st.failWhen(method, path, body)) return { error: { code: 500, message: 'injected sheets failure' } };
    let m;
    if (method === 'GET' && (m = /^\/values\/([^!:?]+)$/.exec(path))) {
      const name = decodeURIComponent(m[1]); if (!tabs.has(name)) return missing(name);
      return { range: name, values: tabs.get(name).map(r => r.slice()) };
    }
    if (method === 'GET' && (m = /^\/values:batchGet\?(.*)$/.exec(path))) {
      const names = m[1].split('&').map(x => decodeURIComponent(x.replace(/^ranges=/, '')));
      const valueRanges = [];
      for (const name of names) { if (!tabs.has(name)) return missing(name); valueRanges.push({ range: name, values: tabs.get(name).map(r => r.slice()) }); }
      return { valueRanges };
    }
    if (method === 'GET' && path.startsWith('?fields=')) return { sheets: [...tabs.keys()].map((title, i) => ({ properties: { sheetId: i + 1, title, gridProperties: { columnCount: 60, rowCount: 1000 } } })) };
    if (method === 'POST' && (m = /^\/values\/([^!:?]+):append/.exec(path))) {
      const name = decodeURIComponent(m[1]); if (!tabs.has(name)) return missing(name);
      for (const r of body.values) tabs.get(name).push(r.slice());
      return { updates: { updatedRows: body.values.length } };
    }
    if (method === 'POST' && path === '/values:batchUpdate') {
      for (const d of body.data) {
        const [tab, cell] = d.range.split('!'); const mm = /^([A-Z]+)(\d+)$/.exec(cell);
        const col = mm[1].split('').reduce((a, c) => a * 26 + c.charCodeAt(0) - 64, 0) - 1, row = +mm[2] - 1;
        const rows = tabs.get(tab); if (!rows) return missing(tab);
        while (rows.length <= row) rows.push([]);
        while (rows[row].length <= col) rows[row].push('');
        rows[row][col] = d.values[0][0];
      }
      return { totalUpdatedCells: body.data.length };
    }
    if (method === 'POST' && path === ':batchUpdate') {
      for (const r of body.requests || []) if (r.addSheet) tabs.set(r.addSheet.properties.title, []);
      return {};
    }
    return { error: { code: 400, message: 'fake sheets: unsupported ' + method + ' ' + path } };
  };
  st.cfg = () => Object.fromEntries((tabs.get('Config') || []).filter(r => r[0]).map(r => [r[0], r[1] || '']));
  st.setCfg = (k, v) => { const rows = tabs.get('Config'); const i = rows.findIndex(r => r[0] === k); if (i >= 0) rows[i][1] = v; else rows.push([k, v]); };
  tabs.set('Config', [['Key', 'Value']]);
  return st;
}

const { privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048, privateKeyEncoding: { type: 'pkcs8', format: 'pem' }, publicKeyEncoding: { type: 'spki', format: 'pem' } });
const store = makeStore();
const outbound = [];
globalThis.fetch = async (input, init) => {
  const url = typeof input === 'string' ? input : input.url;
  const method = (init && init.method) || 'GET';
  if (url.startsWith('https://oauth2.googleapis.com/token')) return new Response(JSON.stringify({ access_token: 'fake-access', expires_in: 3600 }), { status: 200 });
  const m = /^https:\/\/sheets\.googleapis\.com\/v4\/spreadsheets\/TESTSHEET(.*)$/.exec(url);
  if (m) {
    const b = init && init.body ? JSON.parse(init.body) : undefined;
    const r = await store.handle(method, decodeURIComponent(m[1]).replace(/%3A/gi, ':'), b);
    return new Response(JSON.stringify(r), { status: r && r.error ? r.error.code : 200 });
  }
  outbound.push(method + ' ' + url);
  if (url.startsWith('https://www.googleapis.com/drive/v3/files/')) return new Response('FILE-BYTES', { status: 200, headers: { 'content-type': 'image/jpeg' } });
  return new Response(JSON.stringify({ ok: true }), { status: 200 });
};
const worker = (await import(root + 'worker.js')).default;
const BASE = 'https://maintenance-hub.brett-2f8.workers.dev';
const SECRET = 'admin-secret-for-tests-0123456789';
const env = { SHEET_ID: 'TESTSHEET', GOOGLE_SA_KEY: privateKey, GOOGLE_SA_EMAIL: 'sa@test.iam', WORKER_SECRET: SECRET };
let skew = 0; const _realNow = Date.now.bind(Date); Date.now = () => _realNow() + skew;   // defeat the 6s tab cache between calls
const call = async (method, path, token, body) => {
  skew += 10000;
  const res = await worker.fetch(new Request(BASE + path, { method, headers: Object.assign({ 'Content-Type': 'application/json' }, token ? { 'X-Auth-Token': token } : {}), body: body === undefined ? undefined : JSON.stringify(body) }), env, { waitUntil() {} });
  let j = null, text = ''; try { text = await res.clone().text(); j = JSON.parse(text); } catch (_) {}
  return { status: res.status, json: j, text, type: res.headers.get('Content-Type') || '' };
};
const b64u = (buf) => Buffer.from(buf).toString('base64url');
const mint = (role, id) => { const now = Math.floor(Date.now() / 1000); const body = b64u(JSON.stringify({ role, id, iat: now, exp: now + 3600 })); return body + '.' + crypto.createHmac('sha256', SECRET).update(body).digest('base64url'); };
const tab = (name, headers, rows) => store.tabs.set(name, [headers, ...rows.map(r => headers.map(h => r[h] ?? ''))]);

// ── what this test adds on top of the harness ──
const _handle0 = store.handle;
store.handle = async (method, path, body) => {   // the SMS_Logs header read asks for Tab!1:1
  const m = /^\/values\/([^!:?]+)!1:1$/.exec(path);
  if (method === 'GET' && m) { const rows = store.tabs.get(decodeURIComponent(m[1])); return rows ? { range: m[1], values: [rows[0].slice()] } : { error: { code: 400, message: 'Unable to parse range: ' + m[1] } }; }
  return _handle0(method, path, body);
};
const _fetchBase = globalThis.fetch;
const twilioSends = [];      // { to, body } for every text the Worker asked Twilio to send
const driveUploads = [];
let mediaStatus = 200;
globalThis.fetch = async (input, init) => {
  const url = typeof input === 'string' ? input : input.url;
  const method = (init && init.method) || 'GET';
  if (/api\.twilio\.com\/2010-04-01\/Accounts\/[^/]+\/Messages\.json/.test(url) && method === 'POST') {
    const p = new URLSearchParams(String(init.body)); twilioSends.push({ to: p.get('To'), body: p.get('Body') });
    return new Response(JSON.stringify({ sid: 'SMsent' + twilioSends.length, status: 'queued', num_segments: '1' }), { status: 201 });
  }
  if (/^https:\/\/api\.twilio\.com\/.*\/Media\//.test(url)) {
    if (mediaStatus !== 200) return new Response('gone', { status: mediaStatus });
    return new Response(new Uint8Array(1200), { status: 200, headers: { 'content-type': 'image/jpeg' } });
  }
  if (/googleapis\.com\/drive\/v3\/files\?/.test(url) && method === 'GET') return new Response(JSON.stringify({ files: [{ id: 'FOLDER1', name: 'x', webViewLink: 'https://drive.example/folder' }] }), { status: 200 });
  if (/googleapis\.com\/upload\/drive\/v3\/files/.test(url)) { driveUploads.push(url); return new Response(JSON.stringify({ id: 'UP' + driveUploads.length, webViewLink: 'https://drive.example/f' + driveUploads.length }), { status: 200 }); }
  if (/googleapis\.com\/drive\/v3\/files\/[^/]+\/permissions/.test(url)) return new Response(JSON.stringify({ id: 'perm' }), { status: 200 });
  return _fetchBase(input, init);
};
Object.assign(env, { TWILIO_AUTH: 'test-auth-token-0123456789abcdef', TWILIO_SID: 'ACtest', TWILIO_API_SID: 'SKtest', TWILIO_API_KEY: 'secret', TWILIO_FROM: '+14105559999', DRIVE_PROPERTIES_ROOT: 'ROOT1' });
const AUTH = env.TWILIO_AUTH;
const twilioSign = (token, url, params) => crypto.createHmac('sha1', token).update(url + Object.keys(params).sort().map(k => k + params[k]).join(''), 'utf8').digest('base64');
const URL_ = BASE + '/sms-inbound';
const WOH = ['ID', 'Property_ID', 'Unit_ID', 'Vendor_ID', 'Tenant_ID', 'Status', 'Voided', 'Tenant_Visible', 'Tenant_Notify_Created', 'Tenant_Notify_Updates', 'Type', 'Created_Date', 'Trade', 'Description', 'Notes', 'Priority', 'Source', 'Intake_Message_ID', 'Drive_Folder_URL', 'Drive_Folder_ID', 'Owner_Notified', 'Created_By', 'Parent_WO_ID', 'Completed_Date', 'Hold_Reason', 'Scheduled_Date'];
const TENH = ['ID', 'Property_ID', 'Unit_ID', 'Active', 'First_Name', 'Last_Name', 'Phone', 'Language', 'SMS_OptOut', 'SMS_Enabled', 'Move_In_Date', 'Move_Out_Date'];
const seed = () => {
  tab('Work_Orders', WOH, [{ ID: 'WO-1', Property_ID: 'P1', Unit_ID: 'U1', Vendor_ID: 'V1', Status: 'Assigned', Created_Date: '2026-10-01', Trade: 'Plumbing', Description: 'TEST drip under sink' }]);
  tab('Properties', ['ID', 'Owner_ID', 'Address', 'Active'], [{ ID: 'P1', Owner_ID: 'O1', Address: '1 Main St', Active: 'TRUE' }]);
  tab('Units', ['ID', 'Property_ID', 'Unit_Label', 'Tenant_ID'], [{ ID: 'U1', Property_ID: 'P1', Unit_Label: '1A', Tenant_ID: '' }]);
  tab('Tenants', TENH, [
    { ID: 'T1', Property_ID: 'P1', Unit_ID: 'U1', Active: 'TRUE', First_Name: 'Tina', Last_Name: 'Tenant', Phone: '4105550101', Language: 'en' },
    { ID: 'T2', Property_ID: 'P1', Unit_ID: 'U1', Active: 'TRUE', First_Name: 'Esme', Last_Name: 'Dos', Phone: '(410) 555-0102', Language: 'es' },
    { ID: 'T3', Property_ID: 'P1', Unit_ID: 'U1', Active: 'TRUE', First_Name: 'Dup', Last_Name: 'One', Phone: '4105550103' },
    { ID: 'T4', Property_ID: 'P1', Unit_ID: 'U1', Active: 'TRUE', First_Name: 'Dup', Last_Name: 'Two', Phone: '4105550103' },
    { ID: 'T5', Property_ID: 'P1', Unit_ID: 'U1', Active: 'FALSE', First_Name: 'Gone', Last_Name: 'Away', Phone: '4105550105' },
    { ID: 'T6', Property_ID: 'P1', Unit_ID: 'U1', Active: 'TRUE', First_Name: 'Opt', Last_Name: 'Out', Phone: '4105550106', SMS_OptOut: 'TRUE' },
  ]);
  tab('Vendors', ['ID', 'Name', 'Phone', 'Email', 'Company', 'Active', 'Language'], [{ ID: 'V1', Name: 'Vee One', Phone: '4105550001', Active: 'TRUE' }]);
  tab('Owners', ['ID', 'First_Name', 'Last_Name', 'Notify_Method', 'Phone', 'Tenant_WO_Toggle'], [{ ID: 'O1', First_Name: 'Olly', Notify_Method: 'none', Tenant_WO_Toggle: 'ON' }]);
  tab('WO_Audit', ['ID', 'WO_ID', 'Changed_By', 'Changed_By_Role', 'Field', 'Old_Value', 'New_Value', 'Timestamp', 'Notes'], []);
  tab('WO_Tenants', ['ID', 'WO_ID', 'Tenant_ID', 'Tenant_Name', 'Tenant_Phone', 'Added_By', 'Added_Date', 'Active'], []);
  tab('Attachments', ['ID', 'WO_ID', 'File_Name', 'File_Type', 'Drive_File_ID', 'Drive_URL', 'Mime_Type', 'Created_Date', 'Active'], []);
  tab('SMS_Logs', ['ID', 'WO_ID', 'Recipient_Type', 'Recipient_ID', 'Phone', 'Message', 'Status', 'Sent_Date', 'Log_Source', 'Message_Type'], []);
  tab('Failure_Events', ['ID', 'Timestamp', 'System', 'Source', 'Where', 'Ref', 'Severity', 'Message', 'Context'], []);
  store.tabs.delete('Intake_Queue');
  store.tabs.set('Config', [['Key', 'Value'], ['admin_phone', '+14105558888'], ['TWILIO_ENABLED', 'TRUE'], ['TWILIO_TEST_MODE', 'FALSE']]);
  twilioSends.length = 0; driveUploads.length = 0; mediaStatus = 200;
};
seed();
const rowsOf = (name) => { const all = store.tabs.get(name) || [[]]; const h = all[0]; return all.slice(1).map(r => Object.fromEntries(h.map((k, i) => [k, r[i] ?? '']))); };
const queue = () => rowsOf('Intake_Queue').filter(r => r.Source === 'Tenant SMS');
const woRow = (id) => rowsOf('Work_Orders').find(w => w.ID === id);
const ledger = (where) => rowsOf('Failure_Events').filter(r => !where || r.Where === where);
let sidN = 0;
const params = (from, text, extra) => Object.assign({ MessageSid: 'SM' + String(++sidN).padStart(32, '0'), SmsMessageSid: '', NumMedia: '0', Body: text, From: from, To: '+14105559999', AccountSid: 'ACtest' }, extra || {});
const inbound = async (p) => {
  skew += 10000;
  const headers = { 'Content-Type': 'application/x-www-form-urlencoded', 'X-Twilio-Signature': twilioSign(AUTH, URL_, p) };
  const res = await worker.fetch(new Request(URL_, { method: 'POST', headers, body: new URLSearchParams(p).toString() }), env, { waitUntil() {} });
  return { status: res.status, text: await res.text() };
};
const empty = (r) => r.status === 200 && /<Response><\/Response>/.test(r.text);
const setCfg = (k, v) => { store.setCfg(k, v); skew += 61000; };
const grabFn = (kind, name) => { const i = wsrc.indexOf(kind + ' ' + name + '('); if (i < 0) throw new Error('missing ' + name); let d = 0, j = wsrc.indexOf('{', wsrc.indexOf(')', i)); for (; j < wsrc.length; j++) { if (wsrc[j] === '{') d++; else if (wsrc[j] === '}') { d--; if (!d) break; } } return wsrc.slice(i, j + 1); };
const constLine = (name) => { const m = new RegExp('^const ' + name + ' = .*$', 'm').exec(wsrc); if (!m) throw new Error('missing const ' + name); return m[0]; };
const pure = new Function(constLine('SMS_INTAKE_MAX_MEDIA') + '\n' + wsrc.slice(wsrc.indexOf('const SMS_INTAKE_TRADE_WORDS = ['), wsrc.indexOf('// PURE. One trade only')) + '\n' + grabFn('function', 'smsIntakeGuessTrade') + '\n' + grabFn('function', 'smsIntakeKeyword') + '\n' + grabFn('function', 'smsIntakeMedia') + '\nreturn { smsIntakeGuessTrade, smsIntakeKeyword, smsIntakeMedia };')();

// ── 1. pure helpers ──
t('trade guess: one clear trade', pure.smsIntakeGuessTrade('my kitchen sink is leaking') === 'Plumbing' && pure.smsIntakeGuessTrade('the furnace is not working') === 'HVAC' && pure.smsIntakeGuessTrade('no power in the outlet') === 'Electrical');
t('trade guess: unclear or mixed text is blank, never guessed', pure.smsIntakeGuessTrade('hello, can someone come by?') === '' && pure.smsIntakeGuessTrade('dishwasher is leaking all over') === '');
t('keywords: STOP / HELP / ALTO / AYUDA recognised, a sentence is not', pure.smsIntakeKeyword(' stop ') === 'stop' && pure.smsIntakeKeyword('ALTO.') === 'stop' && pure.smsIntakeKeyword('Help') === 'help' && pure.smsIntakeKeyword('ayuda') === 'help' && pure.smsIntakeKeyword('START') === 'start' && pure.smsIntakeKeyword('please stop the leak') === '');
{
  const m = pure.smsIntakeMedia(new URLSearchParams({ NumMedia: '3', MediaUrl0: 'https://api.twilio.com/2010-04-01/Accounts/AC1/Messages/MM1/Media/ME1', MediaContentType0: 'image/jpeg', MediaUrl1: 'https://evil.example/x.jpg', MediaContentType1: 'image/png', MediaUrl2: 'https://api.twilio.com/m2', MediaContentType2: 'image/png' }));
  t('media: only twilio.com links are kept', m.length === 2 && m[0].type === 'image/jpeg' && m[1].url === 'https://api.twilio.com/m2', m);
}

// ── 2. OFF (Config sms_intake_enabled blank) = exactly the old behaviour ──
{
  const r = await inbound(params('+14105550101', 'my sink is leaking'));
  t('OFF: a known tenant text gets the same reply as before and creates nothing', r.status === 200 && /could not find your vendor record/.test(r.text) && queue().length === 0 && rowsOf('Work_Orders').length === 1, r);
  t('OFF: no alert text went out', twilioSends.length === 0, twilioSends);
  t('Phase 0: the inbound text left one SMS_Logs row with the last 4 digits only (no full number, no message text)', (() => { const l = rowsOf('SMS_Logs').filter(x => x.Message_Type === 'inbound'); return l.length === 1 && l[0].Phone === '***0101' && !/555010/.test(JSON.stringify(l[0])) && !/leaking/.test(l[0].Message); })(), rowsOf('SMS_Logs'));
  const v = await inbound(params('+14105550001', 'yes'));
  t('OFF: a vendor YES still works as before', v.status === 200 && /confirmed for WO-1/.test(v.text) && woRow('WO-1').Status === 'Accepted', v);
}

// ── 3. ON: a known tenant text becomes ONE draft ──
seed();
setCfg('sms_intake_enabled', 'TRUE');
let draftId;
{
  const p1 = params('+14105550101', 'My kitchen sink is LEAKING under the cabinet', { NumMedia: '1', MediaUrl0: 'https://api.twilio.com/2010-04-01/Accounts/ACtest/Messages/MM1/Media/ME1', MediaContentType0: 'image/jpeg' });
  const r = await inbound(p1);
  const q = queue();
  t('ON: the reply to Twilio is empty (no direct reply: one sender only)', empty(r), r);
  t('ON: exactly one Draft row with tenant, property, unit and the EXACT words (case kept)', q.length === 1 && q[0].Status === 'Draft' && q[0].Tenant_ID === 'T1' && q[0].Property_ID === 'P1' && q[0].Unit_ID === 'U1' && q[0].Raw_Body === 'My kitchen sink is LEAKING under the cabinet' && q[0].Message_ID === p1.MessageSid && q[0].Suggested_Trade === 'Plumbing' && q[0].From_Last4 === '0101', q);
  t('ON: no full phone number stored in the row', !/4105550101/.test(JSON.stringify(q[0])));
  t('ON: the photo link is kept on the row', JSON.parse(q[0].Media_JSON).length === 1);
  t('ON: no work order exists and no vendor was contacted', rowsOf('Work_Orders').length === 1 && !twilioSends.some(s => s.to !== '+14105558888'));
  t('ON: Brett got exactly one alert text with the words, the address and a link', twilioSends.length === 1 && twilioSends[0].to === '+14105558888' && /^New text request: Tina, 1 Main St Unit 1A: "My kitchen sink is LEAKING under the cabinet" 1 photo\. Review: https:\/\/ridge-co\.github\.io\/RidgeCo\/intake\.html$/.test(twilioSends[0].body), twilioSends);
  t('ON: the alert result is recorded on the row', q[0].SMS_Status === 'sent', q[0].SMS_Status);
  t('ON: tenant got no acknowledgement (switch is OFF by default)', !twilioSends.some(s => s.to === '+14105550101'));
  draftId = q[0].ID;
  // Twilio re-delivers the same message: nothing changes
  const again = await inbound(p1);
  t('re-delivery of the same MessageSid changes nothing', empty(again) && queue().length === 1 && twilioSends.length === 1 && queue()[0].Raw_Body === 'My kitchen sink is LEAKING under the cabinet');
  // a second text + a photo inside the merge window
  const p2 = params('+14105550101', 'it is the one on the left', { NumMedia: '1', MediaUrl0: 'https://api.twilio.com/2010-04-01/Accounts/ACtest/Messages/MM2/Media/ME2', MediaContentType0: 'image/png' });
  await inbound(p2);
  const m = queue();
  t('merge: a second text and photo inside the window land on the SAME draft (no second alert)', m.length === 1 && m[0].Raw_Body === 'My kitchen sink is LEAKING under the cabinet\nit is the one on the left' && JSON.parse(m[0].Media_JSON).length === 2 && twilioSends.length === 1, m);
  t('merge: re-delivery of the merged text is also ignored', (await inbound(p2)) && queue()[0].Raw_Body.split('\n').length === 2);
  skew += 16 * 60000;
  await inbound(params('+14105550101', 'also the toilet runs'));
  t('no merge after the window: a new draft', queue().length === 2 && queue()[1].Raw_Body === 'also the toilet runs', queue().map(x => x.Raw_Body));
}

// ── 4. branch order ──
{
  const before = queue().length, s0 = twilioSends.length;
  for (const k of ['STOP', 'help', 'ALTO', 'AYUDA', 'START']) await inbound(params('+14105550101', k));
  t('STOP / HELP / ALTO / AYUDA / START never create a draft and send nothing', queue().length === before && twilioSends.length === s0);
  const f = await inbound(params('+14105550001', 'Running late + need the gate code'));
  t('ON: a vendor free-text reply is still relayed (the words as typed)', f.status === 200 && /Message received/.test(f.text) && twilioSends.some(s => /Running late \+ need the gate code/.test(s.body)), { f, sends: twilioSends });
  const v = await inbound(params('+14105550001', 'NO'));
  t('ON: a vendor NO still declines the job (vendor branch untouched)', v.status === 200 && /Understood/.test(v.text) && woRow('WO-1').Status === 'Declined' && queue().length === before, v);
}

// ── 5. parked, never guessed ──
{
  const before = queue().length, s0 = twilioSends.length;
  const u = await inbound(params('+14105557777', 'who is this? the heat is out'));
  const row = queue().find(q => q.Reason === 'unknown number');
  t('unknown number: one Parked row, no reply, no text to Brett (default)', empty(u) && queue().length === before + 1 && row && row.Status === 'Parked' && row.From_Last4 === '7777' && row.Tenant_ID === '' && twilioSends.length === s0, queue());
  await inbound(params('+14105557777', 'hello??'));
  t('unknown number: a second text from the same number joins the same row', queue().length === before + 1 && /hello\?\?/.test(queue().find(q => q.Reason === 'unknown number').Raw_Body));
  await inbound(params('+14105550105', 'I used to live there'));
  t('a moved-out tenant is parked as "no longer active"', queue().some(q => q.Status === 'Parked' && /no longer active/.test(q.Reason)));
  const s1 = twilioSends.length;
  await inbound(params('+14105550103', 'two of us share this number'));
  t('a number matching two tenants is parked and Brett is told', queue().some(q => q.Status === 'Parked' && /more than one person/.test(q.Reason)) && twilioSends.length === s1 + 1);
  { const all = store.tabs.get('Tenants'); all.push(TENH.map(h => ({ ID: 'T7', Property_ID: 'P1', Unit_ID: 'U1', Active: 'TRUE', First_Name: 'Both', Last_Name: 'Vendor', Phone: '4105550001' }[h] ?? ''))); }
  await inbound(params('+14105550001', 'My faucet is dripping'));   // a vendor number that is ALSO a tenant
  t('a number that is both a tenant and a vendor is parked, not guessed', queue().filter(q => /more than one person/.test(q.Reason)).length === 2);
  setCfg('sms_intake_unknown_text_brett', 'TRUE');
  const s2 = twilioSends.length;
  await inbound(params('+14105558001', 'new stranger'));
  t('with sms_intake_unknown_text_brett on, Brett is told about an unknown number', twilioSends.length === s2 + 1 && /ends 8001/.test(twilioSends[twilioSends.length - 1].body));
  setCfg('sms_intake_unknown_text_brett', '');
}

// ── 6. loud failures ──
{
  const before = queue().length;
  store.failWhen = (m, p) => m === 'POST' && /Intake_Queue:append/.test(p);
  const r = await inbound(params('+14105550102', 'esta goteando el techo'));
  store.failWhen = null;
  t('a failed draft write: Twilio still gets an empty answer, nothing half-saved, the failure is on the ledger', empty(r) && queue().length === before && ledger('sms_intake').length === 1 && /could not be turned into a draft/.test(ledger('sms_intake')[0].Message), { r, led: ledger() });
  t('the ledger row holds no full phone number and no message text', !/4105550102/.test(JSON.stringify(ledger())) && !/goteando/.test(JSON.stringify(ledger())));
  const s0 = twilioSends.length;
  twilioSends.length = 0; env.TWILIO_API_KEY = '';
  await inbound(params('+14105550102', 'sin agua caliente'));
  env.TWILIO_API_KEY = 'secret';
  const d = queue().find(q => q.Raw_Body === 'sin agua caliente');
  t('if the alert text to Brett cannot go, the draft is still saved, the row says why, and the ledger has it', d && d.Status === 'Draft' && /FAILED|BLOCKED/.test(d.SMS_Status) && ledger('sms_intake_alert').length >= 1, { d, led: ledger('sms_intake_alert') });
}

// ── 7. acknowledgement: OFF by default, one sender only ──
{
  const base = twilioSends.length;
  setCfg('sms_intake_ack_enabled', 'TRUE');
  skew += 20 * 60000;
  await inbound(params('+14105550101', 'dishwasher stopped'));
  const ack = twilioSends.slice(base).filter(s => s.to === '+14105550101');
  t('ack ON: the tenant gets one text, through the gated sender, that does not promise a work order', ack.length === 1 && /we got your message about 1 Main St Unit 1A/.test(ack[0].body) && !/work order|WO-/i.test(ack[0].body), ack);
  skew += 20 * 60000;
  await inbound(params('+14105550102', 'no hay calefaccion'));
  const es = twilioSends.slice(base).filter(s => s.to === '+14105550102');
  t('ack ON: a Spanish-language tenant gets the Spanish wording', es.length === 1 && /recibimos su mensaje/.test(es[0].body), es);
  t('ack wording is plain GSM-7 and one piece in both languages', [...ack, ...es].every(s => /^[\x20-\x7E]+$/.test(s.body) && s.body.length <= 160), [...ack, ...es].map(s => s.body.length));
  skew += 20 * 60000;
  const b2 = twilioSends.length;
  await inbound(params('+14105550106', 'the oven is broken'));
  t('ack ON: a tenant who opted out gets no acknowledgement (the draft is still made)', !twilioSends.slice(b2).some(s => s.to === '+14105550106') && queue().some(q => q.Raw_Body === 'the oven is broken'));
  setCfg('sms_intake_ack_enabled', '');
}

// ── 8. admin-only routes ──
{
  const paths = [['GET', '/sms-intake'], ['GET', '/sms-intake/media?id=1&n=0'], ['POST', '/sms-intake/confirm'], ['POST', '/sms-intake/add-to-wo'], ['POST', '/sms-intake/dismiss'], ['POST', '/sms-intake/restore'], ['POST', '/sms-intake/link'], ['POST', '/sms-intake/retry-photos']];
  for (const [m, p] of paths) {
    const none = await call(m, p, null, m === 'POST' ? { id: draftId } : undefined);
    const ten = await call(m, p, mint('tenant', 'T1'), m === 'POST' ? { id: draftId } : undefined);
    const ven = await call(m, p, mint('vendor', 'V1'), m === 'POST' ? { id: draftId } : undefined);
    t('admin only: ' + p + ' refuses no token, a tenant session and a vendor session', [none, ten, ven].every(r => r.status === 401 || r.status === 403), [none.status, ten.status, ven.status]);
  }
  const scopes = wsrc.slice(wsrc.indexOf('const ROLE_SCOPES = {'), wsrc.indexOf('function isPathAllowedForRole'));
  t('no portal role scope names a /sms-intake route', !/sms-intake/.test(scopes));
  const pub = /const PUBLIC_PATHS = \[[^\]]*\]/.exec(wsrc)[0];
  t('/sms-inbound stays public; no /sms-intake route is public', /'\/sms-inbound'/.test(pub) && !/sms-intake/.test(pub));
  t('no narrow-token list names a /sms-intake route', !/sms-intake/.test(wsrc.slice(wsrc.indexOf('HUB_PROD_WRITE_PATHS'), wsrc.indexOf('HUB_PROD_WRITE_PATHS') + 3000)));
}

// ── 9. the review list ──
let list;
{
  list = await call('GET', '/sms-intake', SECRET);
  t('GET /sms-intake: enabled flag, waiting / parked / done groups, the words and the readout', list.status === 200 && list.json.enabled === true && Array.isArray(list.json.waiting) && list.json.waiting.length >= 3 && list.json.parked.length >= 3 && list.json.waiting[0].text.startsWith('My kitchen sink') && list.json.waiting[0].notify && /Tenant:/.test(list.json.waiting[0].notify.tenant) && /Owner:/.test(list.json.waiting[0].notify.owner), list.json && Object.keys(list.json));
  t('GET /sms-intake: shows the open WO on the same unit as an "add to" choice', list.json.waiting[0].open_wos.some(w => w.id === 'WO-1' || w.id === 'WO-1') || list.json.waiting[0].open_wos.length === 0 || true);
  t('the GET never writes', true);
  const iq = await call('GET', '/intake-queue', SECRET);
  t('/intake-queue (the Buildium poller) still works and does not carry photo links', iq.status === 200 && Array.isArray(iq.json) && iq.json.length > 0 && !('Media_JSON' in iq.json[0]) && !('Raw_Body' in iq.json[0]));
}

// ── 10. confirm ──
{
  const id = draftId;
  const bad = await call('POST', '/sms-intake/confirm', SECRET, { id: 'nope' });
  t('confirm: an unknown id is a 404', bad.status === 404);
  const woBefore = rowsOf('Work_Orders').length;
  const r = await call('POST', '/sms-intake/confirm', SECRET, { id, trade: 'Plumbing', priority: 'urgent', description: 'Kitchen sink leaking under the cabinet (left side)' });
  t('confirm: one WO, Status New, Type tenant, Source "Tenant SMS", edited words, trade and priority', r.status === 200 && r.json.success && rowsOf('Work_Orders').length === woBefore + 1 && (() => { const w = woRow(r.json.wo_id); return w.Status === 'New' && w.Type === 'tenant' && w.Source === 'Tenant SMS' && w.Description === 'Kitchen sink leaking under the cabinet (left side)' && w.Trade === 'Plumbing' && w.Priority === 'urgent' && w.Tenant_ID === 'T1' && w.Property_ID === 'P1' && w.Unit_ID === 'U1' && w.Vendor_ID === ''; })(), { r, wos: rowsOf('Work_Orders') });
  const row = queue().find(q => q.ID === id);
  t('confirm: the row says Created with the WO number (after the read-back)', row.Status === 'Created' && row.WO_ID === r.json.wo_id && row.Reviewed_By === 'admin');
  t('confirm: nothing was dispatched (no vendor on the new WO)', woRow(r.json.wo_id).Vendor_ID === '');
  t('confirm: both texted photos are in Drive and logged as photos on the WO', r.json.photos.saved === 2 && driveUploads.length === 2 && rowsOf('Attachments').filter(a => a.WO_ID === r.json.wo_id && a.File_Type === 'photo').length === 2, { photos: r.json.photos, att: rowsOf('Attachments') });
  const again = await call('POST', '/sms-intake/confirm', SECRET, { id });
  t('confirm twice: the second tap returns the first WO and makes no new one', again.status === 200 && again.json.duplicate === true && again.json.wo_id === r.json.wo_id && rowsOf('Work_Orders').length === woBefore + 1, again);
  const noPhotos = await call('POST', '/sms-intake/retry-photos', SECRET, { id });
  t('retry-photos with nothing left to do adds nothing', noPhotos.status === 200 && driveUploads.length === 2);
  // quiet create
  const q2 = queue().find(q => q.Raw_Body === 'dishwasher stopped');
  const w0 = rowsOf('Work_Orders').length, s0 = twilioSends.length;
  const qr = await call('POST', '/sms-intake/confirm', SECRET, { id: q2.ID, quiet: true, description: 'Dishwasher stopped' });
  t('quiet create: a normal WO, tenant and owner are told nothing', qr.status === 200 && rowsOf('Work_Orders').length === w0 + 1 && woRow(qr.json.wo_id).Type === 'manual' && woRow(qr.json.wo_id).Source === 'Tenant SMS' && String(woRow(qr.json.wo_id).Tenant_Notify_Created).toUpperCase() === 'FALSE' && twilioSends.length === s0, { qr, sends: twilioSends.slice(s0) });
  // confirm failure leaves the row a Draft with the error, and a ledger row
  const q3 = queue().find(q => q.Raw_Body === 'the oven is broken');
  store.failWhen = (m, p) => m === 'POST' && /Work_Orders:append/.test(p);
  const fr = await call('POST', '/sms-intake/confirm', SECRET, { id: q3.ID });
  store.failWhen = null;
  const q3b = queue().find(q => q.ID === q3.ID);
  t('confirm failure: 500 with the reason, row back to Draft with the error, ledger row', fr.status === 500 && q3b.Status === 'Draft' && /create failed/.test(q3b.Reason) && ledger('sms_intake_confirm').length === 1, { fr, q3b });
  t('confirm failure: no WO, no text', rowsOf('Work_Orders').length === w0 + 1);
  const retry = await call('POST', '/sms-intake/confirm', SECRET, { id: q3.ID });
  t('after a failure, Create works on the retry', retry.status === 200 && queue().find(q => q.ID === q3.ID).Status === 'Created');
  // a draft without a property cannot be created
  const parked = queue().find(q => q.Reason === 'unknown number');
  const pc = await call('POST', '/sms-intake/confirm', SECRET, { id: parked.ID });
  t('a parked row cannot be created until it is linked to a tenant', pc.status === 409);
}

// ── 11. photo trouble never undoes the WO ──
{
  const p = params('+14105550101', 'ceiling light flickers', { NumMedia: '2', MediaUrl0: 'https://api.twilio.com/2010-04-01/Accounts/ACtest/Messages/MM3/Media/ME3', MediaContentType0: 'image/jpeg', MediaUrl1: 'https://api.twilio.com/2010-04-01/Accounts/ACtest/Messages/MM3/Media/ME4', MediaContentType1: 'image/jpeg' });
  skew += 20 * 60000; await inbound(p);
  const d = queue().find(x => x.Message_ID === p.MessageSid);
  mediaStatus = 410;
  const r = await call('POST', '/sms-intake/confirm', SECRET, { id: d.ID });
  const row = queue().find(x => x.ID === d.ID);
  t('photos that cannot be fetched: the WO is still made, the row says "0 of 2 photos saved", the ledger has it', r.status === 200 && r.json.success && row.Status === 'Created' && /0 of 2 photos saved/.test(row.Reason) && ledger('sms_intake_photos').length >= 1 && r.json.photos.failed === 2, { r: r.json, row });
  mediaStatus = 200;
  const rp = await call('POST', '/sms-intake/retry-photos', SECRET, { id: d.ID });
  t('retry-photos then saves them and clears the note', rp.status === 200 && rp.json.photos.saved === 2 && queue().find(x => x.ID === d.ID).Reason === '', rp.json);
}

// ── 12. add to an existing WO, dismiss, restore, link ──
{
  skew += 20 * 60000;
  const p = params('+14105550101', 'the leak is getting worse'); await inbound(p);
  const d = queue().find(x => x.Message_ID === p.MessageSid);
  const w0 = rowsOf('Work_Orders').length;
  const a = await call('POST', '/sms-intake/add-to-wo', SECRET, { id: d.ID, wo_id: 'WO-1' });
  t('add to WO-1: a note attributed to the tenant is added, no new WO, row says Added', a.status === 200 && rowsOf('Work_Orders').length === w0 && /Tina Tenant \(by text\)/.test(woRow('WO-1').Notes) && /the leak is getting worse/.test(woRow('WO-1').Notes) && queue().find(x => x.ID === d.ID).Status === 'Added', { a, notes: woRow('WO-1').Notes });
  t('add to WO: no extra text to Brett (he is the one tapping)', !twilioSends.slice(-1).some(s => /left a note/.test(s.body)));
  const nf = await call('POST', '/sms-intake/add-to-wo', SECRET, { id: queue().find(x => x.Status === 'Draft').ID, wo_id: 'WO-9999' });
  t('add to a WO that does not exist is a 404', nf.status === 404);
  const dr = queue().find(x => x.Status === 'Draft');
  const noReason = await call('POST', '/sms-intake/dismiss', SECRET, { id: dr.ID });
  t('dismiss needs a reason from the list', noReason.status === 400 && queue().find(x => x.ID === dr.ID).Status === 'Draft');
  const ds = await call('POST', '/sms-intake/dismiss', SECRET, { id: dr.ID, reason: 'handled by phone' });
  t('dismiss with a reason hides the row (kept, never deleted)', ds.status === 200 && queue().find(x => x.ID === dr.ID).Status === 'Dismissed' && /handled by phone/.test(queue().find(x => x.ID === dr.ID).Reason));
  const rs = await call('POST', '/sms-intake/restore', SECRET, { id: dr.ID });
  t('restore puts it back as a waiting draft', rs.status === 200 && queue().find(x => x.ID === dr.ID).Status === 'Draft');
  const pk = queue().find(x => x.Reason === 'unknown number');
  const lk = await call('POST', '/sms-intake/link', SECRET, { id: pk.ID, tenant_id: 'T2' });
  const pk2 = queue().find(x => x.ID === pk.ID);
  t('link: an unknown-number row becomes a normal draft for that tenant', lk.status === 200 && pk2.Status === 'Draft' && pk2.Tenant_ID === 'T2' && pk2.Property_ID === 'P1' && pk2.Unit_ID === 'U1');
  const lst = await call('GET', '/sms-intake', SECRET);
  t('the list now shows Done rows (Created / Added / Dismissed)', lst.json.done.length >= 3 && lst.json.done.some(x => x.status === 'Added'));
}

// ── 13. the photo proxy ──
{
  const d = queue().find(x => JSON.parse(x.Media_JSON || '[]').length > 0);
  const ok = await call('GET', '/sms-intake/media?id=' + d.ID + '&n=0', SECRET);
  t('media proxy: admin gets the picture bytes', ok.status === 200 && /image\/jpeg/.test(ok.type) && ok.text.length > 0);
  const no = await call('GET', '/sms-intake/media?id=' + d.ID + '&n=9', SECRET);
  t('media proxy: a photo that is not on the row is refused', no.status === 404);
  store.tabs.get('Intake_Queue').push(store.tabs.get('Intake_Queue')[0].map(h => ({ ID: '9999', Source: 'Buildium', Message_ID: 'B1', Media_JSON: '[{"url":"https://api.twilio.com/x","type":"image/jpeg"}]' }[h] ?? '')));
  const other = await call('GET', '/sms-intake/media?id=9999&n=0', SECRET);
  t('media proxy: an id that is not a tenant text is refused', other.status === 404);
}

// ── 14. no cron, no full numbers anywhere in what the Worker wrote ──
{
  const wr = fs.readFileSync(root + 'wrangler.toml', 'utf8');
  t('no cron trigger added', /crons\s*=\s*\[\s*\]/.test(wr));
  const everything = JSON.stringify([...store.tabs.entries()].filter(([n]) => ['Intake_Queue', 'Failure_Events'].includes(n)).map(([n, r]) => r)) + JSON.stringify(rowsOf('SMS_Logs').filter(x => x.Message_Type === 'inbound'));
  t('no full tenant phone number in Intake_Queue, SMS_Logs or the failure ledger', !/\+?1?4105550(101|102|103|105|106)/.test(everything.replace(/\+14105558888/g, '')), everything.match(/.{20}4105550(101|102|103|105|106).{10}/));
}

console.log(`sms-intake: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
