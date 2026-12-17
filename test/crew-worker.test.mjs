// Crew Pages (Dec 17 2026): the REAL worker.js request path in front of the REAL CrewStore (SQLite via node:sqlite), over the fake Sheets of _demo-world.
// Proves: a cleaner's existing cleaning link opens the crew page only once Brett has set them up; a helper link works; codes need the PIN and never ride
// in the page; a portal session cannot reach /crew/admin; a rotated cleaning link stops opening the crew page; the old cleaner page only forwards when
// the person's switch is ON; the 6 PM summary emails Brett once and then stays quiet. Invented data only.
import { worker, env as worldEnv, SECRET, tab, outbound, twilioPosts } from './_demo-world.mjs';
import { CrewStore } from '../worker.js';
import { makeState } from './_tasks-sql-shim.mjs';
import fs from 'fs';
import crypto from 'node:crypto';
let pass = 0, fail = 0; const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x).slice(0, 400)); } };
const store = new CrewStore(makeState(), {});
const ns = { idFromName: (n) => n, get: () => ({ fetch: (url, init) => store.fetch(new Request(url, init)) }) };
// A stand-in Tasks store: the first add into a list says the list does not exist (the summary must still get the item in, with no list).
const taskAdds = []; let listExists = false;
const tasksNs = { idFromName: (n) => n, get: () => ({ fetch: async (url, init) => { const b = JSON.parse(init.body || '{}'); taskAdds.push({ url, mode: new Headers(init.headers).get('X-Tasks-Mode'), b });
  if (b.list && !listExists) return new Response(JSON.stringify({ ok: false, error: 'no list named ' + b.list }), { status: 400 });
  return new Response(JSON.stringify({ ok: true, id: 'TASK' + taskAdds.length }), { status: 200 }); } }) };
const env = Object.assign({}, worldEnv, { CREW_STORE: ns, TASKS_STORE: tasksNs });
const BASE = 'https://maintenance-hub.brett-2f8.workers.dev';
const go = async (e, method, path, { headers = {}, body } = {}) => {
  const res = await worker.fetch(new Request(BASE + path, { method, headers: { 'Content-Type': 'application/json', ...headers }, body: body ? JSON.stringify(body) : undefined }), e, { waitUntil() {} });
  const text = await res.text(); let j = null; try { j = JSON.parse(text); } catch (_) {} return { status: res.status, j, text };
};
const admin = (method, op, body) => go(env, method, '/crew/admin/' + op, { headers: { 'X-Auth-Token': SECRET }, body });

// cleaning schedule: one cleaner (Ann) with a link, one turnover today assigned to her (a pre-arrival clean = work day)
const ANN_TOKEN = 'annTestLinkToken_abcdefghijklmnop';
const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
tab('STR_Cleaners', ['ID', 'Vendor_ID', 'Name', 'Nickname', 'Language', 'Link_Token', 'Active', 'Digest', 'Created_Date'], [{ ID: 'C1', Name: 'Ann Tester', Link_Token: ANN_TOKEN, Active: 'TRUE' }]);
tab('STR_Turnovers', ['ID', 'Task_Key', 'Property_Key', 'Kind', 'Date', 'Win_Start', 'Win_End', 'Next_Arrival', 'Guests', 'Status', 'Assigned_Cleaner_ID', 'Assigned_Via', 'Missing_Count', 'Checkout_Text_Sent', 'Created_At', 'Updated_At', 'Note', 'Pending', 'Pending_Note', 'Pending_Text', 'Pending_Mail', 'Pending_Cal', 'Pending_Body', 'Converted_To', 'Manual_Until'],
  [{ ID: 'T1', Task_Key: 'milam-ridge|prearrival|' + today, Property_Key: 'milam-ridge', Kind: 'prearrival', Date: today, Status: 'covered', Assigned_Cleaner_ID: 'C1', Next_Arrival: today }]);

// 1. before setup: Ann's cleaning link does not open the crew page
t('cleaner not set up yet -> bad_link', (await go(env, 'GET', '/crew/c/page?k=' + ANN_TOKEN)).status === 404);
t('a made-up link -> bad_link', (await go(env, 'GET', '/crew/c/page?k=nopeNopeNopeNopeNopeNopeNope')).status === 404);

// 2. admin set-up
const st0 = await admin('GET', 'state');
t('admin state lists the cleaning-schedule cleaners', st0.status === 200 && st0.j.str_cleaners.some(c => c.id === 'C1'), st0.j);
const cabin = (await admin('POST', 'site/save', { name: 'Test Cabin', short: 'Cabin', str_property: 'milam-ridge' })).j.id;
const ann = (await admin('POST', 'person/save', { name: 'Ann Tester', str_cleaner_id: 'C1' })).j.id;
const helper = (await admin('POST', 'person/save', { name: 'Dan Helper' })).j;
await admin('POST', 'assign/save', { person_id: ann, site_id: cabin, role: 'cleaner', code_access: 'always' });
await admin('POST', 'assign/save', { person_id: helper.id, site_id: cabin, role: 'helper', code_access: 'never' });
const box = (await admin('POST', 'location/save', { site_id: cabin, name: 'Supply box 6', kind: 'supply_box', contents: 'Test paper towels' })).j.id;
await admin('POST', 'code/save', { location_id: box, code: 'TEST-731' });

// 3. portal sessions and anonymous callers cannot reach admin
const portal = (() => { const now = Math.floor(Date.now() / 1000); const b = Buffer.from(JSON.stringify({ role: 'vendor', id: '7', iat: now, exp: now + 3600 })).toString('base64url'); return b + '.' + crypto.createHmac('sha256', SECRET).update(b).digest('base64url'); })();
t('no token -> admin refused', (await go(env, 'GET', '/crew/admin/state')).status === 401);
const pv = await go(env, 'GET', '/crew/admin/state', { headers: { 'X-Auth-Token': portal } });
t('portal session -> admin refused', pv.status === 401 || pv.status === 403, pv);
t('a caller cannot fake the store mode header', (await go(env, 'POST', '/crew/c/codes', { headers: { 'X-Crew-Mode': 'admin' }, body: { k: 'x', site_id: cabin } })).status === 404);

// 4. Ann's page: work day, no codes in it
const pg = await go(env, 'GET', '/crew/c/page?k=' + ANN_TOKEN);
t('Ann opens the crew page with her cleaning link', pg.status === 200 && pg.j.person.first === 'Ann', pg.j);
t('today is a work day (pre-arrival clean = no guests since last clean)', pg.j && pg.j.sites[0].plan.layout === 'work_day' && pg.j.sites[0].plan.visit.mine, pg.j && pg.j.sites[0].plan);
t('page carries no code and no STR id', !pg.text.includes('TEST-731') && !pg.text.includes('"C1"'));
t('page carries no money words', !/\b(rate|pay|price|cost|markup)\b/i.test(pg.text));

// 5. codes need a PIN
t('codes before a PIN -> pin_not_set', (await go(env, 'POST', '/crew/c/codes', { body: { k: ANN_TOKEN, site_id: cabin, pin: '1234' } })).j.error === 'pin_not_set');
t('Ann sets a PIN', (await go(env, 'POST', '/crew/c/pin', { body: { k: ANN_TOKEN, pin: '2468' } })).j.ok === true);
const bad = await go(env, 'POST', '/crew/c/codes', { body: { k: ANN_TOKEN, site_id: cabin, pin: '0000' } });
t('wrong PIN -> 401 and no code', bad.status === 401 && !bad.text.includes('TEST-731'), bad);
const good = await go(env, 'POST', '/crew/c/codes', { body: { k: ANN_TOKEN, site_id: cabin, pin: '2468' } });
t('right PIN -> the code', good.status === 200 && good.j.codes[0].code === 'TEST-731', good);
const hp = await go(env, 'POST', '/crew/c/pin', { body: { k: helper.token, pin: '1111' } });
const hc = await go(env, 'POST', '/crew/c/codes', { body: { k: helper.token, site_id: cabin, pin: '1111' } });
t('helper set to never -> no codes', hp.j.ok && hc.status === 403 && !hc.text.includes('TEST-731'), hc);

// 6. the old cleaner page forwards only when the switch is ON
const old1 = await go(env, 'GET', '/str/c/page?k=' + ANN_TOKEN);
t('old page: crew_page false before the switch', old1.status === 200 && old1.j.crew_page === false, old1.j);
await admin('POST', 'person/flags', { id: ann, crew_page_on: true });
t('old page: crew_page true after the switch', (await go(env, 'GET', '/str/c/page?k=' + ANN_TOKEN)).j.crew_page === true);
const noStore = await go(Object.assign({}, worldEnv), 'GET', '/str/c/page?k=' + ANN_TOKEN);
t('crew store missing -> old page still works and does not forward', noStore.status === 200 && noStore.j.crew_page === false, noStore.j);
const cleanerHtml = fs.readFileSync(new URL('../cleaner.html', import.meta.url), 'utf8');
t('cleaner.html forwards only on crew_page, and never with ?stay=1', /crew_page/.test(cleanerHtml) && /stay/.test(cleanerHtml) && /crew\/\?k=/.test(cleanerHtml));

// 6b. stock (Phase 1b): a tap goes through the link check; a critical item turning red texts Brett once; red items reach the shopping list once
await admin('POST', 'location/save', { site_id: cabin, name: 'Cleaning closet', kind: 'other', contents: 'Bin 3' });
const seeded = await admin('POST', 'item/bulk', { site_id: cabin, items: [{ name: 'Toilet paper', unit_label: 'rolls', reorder_at: 6, full: 18, critical: true, restock: '3 fresh rolls in each bathroom TP basket', backup: 'Cleaning closet' }, { name: 'Test sugar', reorder_at: 1, full: 3 }] });
t('items seeded through the Worker', seeded.status === 200 && seeded.j.added === 2, seeded.j);
const tpId = seeded.j.state.items.find(i => i.name === 'Toilet paper').id, sugarId = seeded.j.state.items.find(i => i.name === 'Test sugar').id;
const pg2 = await go(env, 'GET', '/crew/c/page?k=' + ANN_TOKEN);
t('page carries the item with its restock standard', pg2.j.sites[0].items.some(i => i.name === 'Toilet paper' && /3 fresh rolls/.test(i.restock)));
t('stock tap with a made-up link refused', (await go(env, 'POST', '/crew/c/stock', { body: { k: 'nopeNopeNopeNopeNopeNopeNope', site_id: cabin, item_id: tpId, action: 'count', value: 3 } })).status === 404);
const tw0 = twilioPosts().length;
const c1 = await go(env, 'POST', '/crew/c/stock', { body: { k: ANN_TOKEN, site_id: cabin, item_id: tpId, action: 'count', value: 7 } });
t('count 7 saved, not red, no text', c1.status === 200 && c1.j.item.count === 7 && !c1.j.item.red && twilioPosts().length === tw0, c1.j);
const c2 = await go(env, 'POST', '/crew/c/stock', { body: { k: ANN_TOKEN, site_id: cabin, item_id: tpId, action: 'refill' } });
t('refill -> 6 -> red -> ONE text to Brett', c2.j.item.count === 6 && c2.j.item.red && twilioPosts().length === tw0 + 1 && /Toilet paper/.test(decodeURIComponent(twilioPosts().slice(-1)[0].body.replace(/\+/g, ' '))), c2.j);
t('the alert text is not sent back to the phone', !('alert' in c2.j));
await go(env, 'POST', '/crew/c/stock', { body: { k: ANN_TOKEN, site_id: cabin, item_id: tpId, action: 'refill' } });
t('still red -> no second text', twilioPosts().length === tw0 + 1);
await go(env, 'POST', '/crew/c/stock', { body: { k: ANN_TOKEN, site_id: cabin, item_id: sugarId, action: 'count', value: 0 } });
t('a non-critical item going red sends no text', twilioPosts().length === tw0 + 1);

// 7. a rotated cleaning link stops opening the crew page
await go(env, 'POST', '/str/admin/cleaner/new-link', { headers: { 'X-Auth-Token': SECRET }, body: { id: 'C1' } });
t('old cleaning link no longer opens the crew page', (await go(env, 'GET', '/crew/c/page?k=' + ANN_TOKEN)).status === 404);

// 8. the 6 PM summary: one email to Brett, then quiet
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
t('job is in SCHED_JOBS, the preflight text and the Apps Script table; crons stay empty', /name: 'crew_daily_summary', kind: 'daily',\s+at: '18:00'/.test(src) && /crew_daily_summary: '/.test(src) && /name: 'crew_daily_summary',\s+run: 'hub', at: '18:00'/.test(fs.readFileSync(new URL('../apps-script/hub-scheduler/HubScheduler.gs', import.meta.url), 'utf8')) && /crons\s*=\s*\[\]/.test(fs.readFileSync(new URL('../wrangler.toml', import.meta.url), 'utf8')));
t('wrangler binds CREW_STORE with a new migration v4 (v1-v3 untouched)', /name = "CREW_STORE"\s*\nclass_name = "CrewStore"/.test(fs.readFileSync(new URL('../wrangler.toml', import.meta.url), 'utf8')) && /tag = "v4"\s*\nnew_sqlite_classes = \["CrewStore"\]/.test(fs.readFileSync(new URL('../wrangler.toml', import.meta.url), 'utf8')));
t('the entry file re-exports CrewStore', /CrewStore/.test(fs.readFileSync(new URL('../src/workflows-entry.js', import.meta.url), 'utf8')));
const before = outbound.filter(o => /gmail\.googleapis\.com.*messages\/send/.test(o.url)).length;
const run1 = await go(env, 'POST', '/cron/run', { headers: { 'X-Auth-Token': SECRET }, body: { only: 'crew_daily_summary', force: true } });
const sendsAfter1 = outbound.filter(o => /gmail\.googleapis\.com.*messages\/send/.test(o.url));
const mail = sendsAfter1[sendsAfter1.length - 1];
const mime = mail ? Buffer.from(JSON.parse(mail.body).raw.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8') : '';
t('summary emailed Brett once', sendsAfter1.length === before + 1 && /To: brett@/i.test(mime), run1.j);
t('summary names the code view, never the code', /opened the codes|Codes viewed/i.test(mime) || /Q29kZXMgdmlld2Vk/.test(mime), mime.slice(0, 300));
t('summary never carries a code', !mime.includes('TEST-731'));
await go(env, 'POST', '/cron/run', { headers: { 'X-Auth-Token': SECRET }, body: { only: 'crew_daily_summary', force: true } });
t('red items went to the Tasks store as the agent, once each', taskAdds.filter(a => /\/tasks\/agent\/add$/.test(a.url) && a.mode === 'agent' && !a.b.list).length === 2 && taskAdds.some(a => a.b.title === 'Test Cabin Shopping: Toilet paper (critical)' || /Shopping: Toilet paper/.test(a.b.title)), taskAdds);
t('summary says the shopping list is missing and lists Reorder', /Reorder/.test(mime) || /UmVvcmRlcg/.test(mime), mime.slice(0, 200));
t('second run with nothing new sends nothing', outbound.filter(o => /gmail\.googleapis\.com.*messages\/send/.test(o.url)).length === before + 1);
t('second run adds no shopping tasks', taskAdds.filter(a => /\/tasks\/agent\/add$/.test(a.url)).length === 4);

console.log(`crew-worker: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
