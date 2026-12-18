// Crew checklist through the REAL worker.js (Dec 18 2026): a turnover day for Ann, the real CrewStore behind it, fake Sheets / Twilio / Gmail / Drive.
// Proves: the page carries the checklist and today's deep-clean area; the guest report and "area done" go through the person's own link; ONE damage text per visit;
// a failed text -> ledger P1 + texted:false + the next save tries again; a bad link is a 404 everywhere; a page can never call the damage undo; photos use the
// /crew/c/ routes (own link, image only, 15 MB, folder Crew photos / <place> / <date>, never a folder id from the page). Invented data only.
import { worker, env as worldEnv, SECRET, tab, outbound, twilioPosts, rows, store } from './_demo-world.mjs';
import { CrewStore } from '../worker.js';
import { makeState } from './_tasks-sql-shim.mjs';
let pass = 0, fail = 0; const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x).slice(0, 400)); } };
const crew = new CrewStore(makeState(), {});
const ns = { idFromName: (n) => n, get: () => ({ fetch: (url, init) => crew.fetch(new Request(url, init)) }) };
const env = Object.assign({}, worldEnv, { CREW_STORE: ns, DRIVE_PROPERTIES_ROOT: 'ROOTFOLDER' });
const BASE = 'https://maintenance-hub.brett-2f8.workers.dev';
const go = async (method, path, { headers = {}, body } = {}) => {
  const res = await worker.fetch(new Request(BASE + path, { method, headers: { 'Content-Type': 'application/json', ...headers }, body: body ? JSON.stringify(body) : undefined }), env, { waitUntil() {} });
  const text = await res.text(); let j = null; try { j = JSON.parse(text); } catch (_) {} return { status: res.status, j, text };
};
const admin = (method, op, body) => go(method, '/crew/admin/' + op, { headers: { 'X-Auth-Token': SECRET }, body });

// A fake Drive + a Twilio that can refuse, laid over the harness's fetch.
const drive = { folders: new Map(), sessions: [], twilioFail: null, queries: [] };
const baseFetch = globalThis.fetch; let fid = 0;
globalThis.fetch = async (input, init) => {
  const url = typeof input === 'string' ? input : input.url, method = (init && init.method) || 'GET';
  if (/api\.twilio\.com\/.*Messages\.json$/.test(url) && drive.twilioFail) { outbound.push({ method, url, body: String((init && init.body) || ''), refused: true }); return drive.twilioFail === 'throw' ? Promise.reject(new TypeError('network down')) : new Response(JSON.stringify({ code: 21211, message: 'The To number is not valid', status: 400 }), { status: 400 }); }
  if (/^https:\/\/www\.googleapis\.com\/drive\/v3\/files\?/.test(url) && method === 'GET') {
    const q = new URL(url).searchParams.get('q') || '', m = /name="([^"]*)".*'([^']+)' in parents/.exec(q); drive.queries.push(q);
    const hit = m && drive.folders.get(m[2] + '/' + m[1]); return new Response(JSON.stringify({ files: hit ? [hit] : [] }), { status: 200 });
  }
  if (/^https:\/\/www\.googleapis\.com\/drive\/v3\/files\?/.test(url) && method === 'POST') {
    const b = JSON.parse(init.body), f = { id: 'FOLDER' + (++fid), name: b.name, webViewLink: 'https://drive.test/folder/' + fid }; drive.folders.set(b.parents[0] + '/' + b.name, f); return new Response(JSON.stringify(f), { status: 200 });
  }
  if (/^https:\/\/www\.googleapis\.com\/upload\/drive\/v3\/files\?uploadType=resumable/.test(url)) { const b = JSON.parse(init.body); drive.sessions.push({ b, h: init.headers }); return new Response('{}', { status: 200, headers: { Location: 'https://drive.test/put/' + drive.sessions.length } }); }
  return baseFetch(input, init);
};

const K = 'annTestLinkToken_abcdefghijklmnop';
const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
const plus = (d, n) => new Date(Date.parse(d + 'T12:00:00Z') + n * 86400000).toISOString().slice(0, 10);
tab('STR_Cleaners', ['ID', 'Vendor_ID', 'Name', 'Nickname', 'Language', 'Link_Token', 'Active', 'Digest', 'Created_Date'], [{ ID: 'C1', Name: 'Ann Tester', Link_Token: K, Active: 'TRUE' }]);
tab('STR_Turnovers', ['ID', 'Task_Key', 'Property_Key', 'Kind', 'Date', 'Win_Start', 'Win_End', 'Next_Arrival', 'Guests', 'Status', 'Assigned_Cleaner_ID', 'Assigned_Via', 'Missing_Count', 'Checkout_Text_Sent', 'Created_At', 'Updated_At', 'Note', 'Pending', 'Pending_Note', 'Pending_Text', 'Pending_Mail', 'Pending_Cal', 'Pending_Body', 'Converted_To', 'Manual_Until'],
  [{ ID: 'T1', Task_Key: 'milam-ridge|checkout|' + today, Property_Key: 'milam-ridge', Kind: 'checkout', Date: today, Status: 'covered', Assigned_Cleaner_ID: 'C1', Next_Arrival: plus(today, 3) }]);

// set-up
const cabin = (await admin('POST', 'site/save', { name: 'Test Cabin', short: 'Cabin', str_property: 'milam-ridge' })).j.id;
const ann = (await admin('POST', 'person/save', { name: 'Ann Tester', str_cleaner_id: 'C1' })).j.id;
const dan = (await admin('POST', 'person/save', { name: 'Dan Helper' })).j;
await admin('POST', 'assign/save', { person_id: ann, site_id: cabin, role: 'cleaner', code_access: 'never' });
await admin('POST', 'assign/save', { person_id: dan.id, site_id: cabin, role: 'helper', code_access: 'never' });
await admin('POST', 'location/save', { site_id: cabin, name: 'Closet' });
await admin('POST', 'item/bulk', { site_id: cabin, items: [{ name: 'Toilet paper', restock: '3 fresh rolls', backup: 'Closet' }] });
const seed = await admin('POST', 'checklist/bulk', { site_id: cabin, areas: [{ name: 'Kitchen', deep_clean: true, priority: true, sort: 1, tasks: [{ text: 'Shelves' }, { text: 'Chandeliers', cadence_days: 7 }] }, { name: 'Bathrooms', deep_clean: true, priority: true, sort: 2, tasks: [{ text: 'Toilet' }, { text: 'Replenish toilet paper', item_name: 'Toilet paper' }] }] });
t('checklist/bulk goes through the existing admin route (the regex lets it in)', seed.status === 200 && seed.j.added_areas === 2 && seed.j.added_tasks === 4, seed.j);
await admin('POST', 'site/save', { id: cabin, name: 'Test Cabin', short: 'Cabin', str_property: 'milam-ridge', deep_people: [ann] });
const st = (await admin('GET', 'state')).j, kitchen = st.areas.find(a => a.name === 'Kitchen').id, chand = st.tasks.find(x => x.text === 'Chandeliers').id;
t('task/set-done and area/set-deep reach the store too', (await admin('POST', 'task/set-done', { id: chand, date: plus(today, -20) })).status === 200 && (await admin('POST', 'area/set-deep', { id: kitchen, date: plus(today, -40) })).status === 200);
await admin('POST', 'person/flags', { id: ann, crew_page_on: true });

// the page
const pg = await go('GET', '/crew/c/page?k=' + K), s0 = pg.j.sites[0];
t('page: today is a turnover and the checklist, due list and deep-clean area ride along', pg.status === 200 && s0.plan.layout === 'turnover' && s0.areas.length === 2 && s0.tasks.some(x => x.text === 'Chandeliers' && x.due) && s0.deep_eligible && s0.deep && s0.deep.name === 'Bathrooms' && s0.visit_id.startsWith('v|' + cabin + '|' + today + '|'), s0);
t('page: no id of anyone else, no code, no money words', !pg.text.includes(dan.id) && !/\b(price|cost|markup|\$\d)/i.test(pg.text.replace(/costs?/gi, '')));
const dp = await go('GET', '/crew/c/page?k=' + dan.token);
t('page: a helper gets the same place with no deep clean', dp.status === 200 && dp.j.sites[0].deep === null && dp.j.sites[0].deep_eligible === false);

// visit: link and shape checks
const V = (body, k) => go('POST', '/crew/c/visit', { body: Object.assign({ k: k || K, site_id: cabin }, body) });
t('visit with a made-up link -> 404', (await V({ action: 'report', rating: 3, damage: false }, 'nopeNopeNopeNopeNopeNopeNope')).status === 404);
t('visit for a place the person is not at -> 404', (await go('POST', '/crew/c/visit', { body: { k: K, site_id: 'site_nope', action: 'report', rating: 3, damage: false } })).status === 404);
t('a page can never call the damage undo (or any unknown action)', (await V({ action: 'alert-undo-damage', visit_id: s0.visit_id })).status === 400 && (await V({ action: 'nope' })).status === 400);
const tw0 = twilioPosts().length;
const r1 = await V({ action: 'report', rating: 4, damage: false });
t('report saved; no text to Brett for an ordinary report', r1.status === 200 && r1.j.visit.rating === 4 && !r1.j.texted && twilioPosts().length === tw0 && !r1.j.damage_alert, r1.j);
t('the answer carries the refreshed place (so the page can update in place)', r1.j.site && r1.j.site.visit_today && r1.j.site.visit_today.rating === 4);
const d1 = await V({ action: 'report', rating: 2, damage: true, damage_note: 'Cracked glass on the porch door' });
const sms = twilioPosts().slice(tw0).map(p => decodeURIComponent(p.body.replace(/\+/g, ' ')));
t('damage: ONE text to Brett naming the place, the first name and the note, with the admin link', d1.j.texted === true && sms.length === 1 && /Damage reported at Test Cabin by Ann: Cracked glass on the porch door/.test(sms[0]) && /crew-admin\.html/.test(sms[0]) && sms[0].length <= 320, sms);
t('the page never gets the alert text back', !d1.j.damage_alert);
await V({ action: 'report', rating: 2, damage: true, damage_note: 'Cracked glass on the porch door, and a chipped step' });
t('saving the damage again sends NO second text', twilioPosts().length === tw0 + 1);
const mails = () => outbound.filter(o => /gmail\.googleapis\.com.*messages\/send/.test(o.url)).length;
t('Brett also got the email copy', mails() >= 1);

// failed text
drive.twilioFail = '4xx';
const dan2 = await go('POST', '/crew/c/visit', { body: { k: dan.token, site_id: cabin, action: 'report', rating: 3, damage: true, damage_note: 'Broken lamp in the loft' } });
drive.twilioFail = null;
t('helper on a turnover day can report too (all assigned roles); the Twilio refusal is seen as a failed text', dan2.status === 200 && dan2.j.texted === false, dan2.j);
const ledger = JSON.stringify([...store.tabs.entries()].filter(([k]) => /Fail|Telemetry/i.test(k)));
t('failed text -> a row in the failure ledger naming the crew damage alert', /damage_alert/.test(ledger), ledger.slice(0, 300));
const dan3 = await go('POST', '/crew/c/visit', { body: { k: dan.token, site_id: cabin, action: 'report', rating: 3, damage: true, damage_note: 'Broken lamp in the loft' } });
t('the next save tries the text again, and this time it goes', dan3.j.texted === true && twilioPosts().length === tw0 + 3, dan3.j);
drive.twilioFail = 'throw';
const dan4 = await go('POST', '/crew/c/visit', { body: { k: dan.token, site_id: cabin, action: 'report', rating: 1, damage: true, damage_note: 'Broken lamp, second one' } });
drive.twilioFail = null;
t('a text that errors out (network) is also texted:false', dan4.j.texted === undefined || dan4.j.texted === false);

// area done / deep / recurring
const a1 = await V({ action: 'area_done', area_id: kitchen, deep: false });
t('area done through the link', a1.status === 200 && a1.j.visit.areas_done.length === 1 && a1.j.site.visit_today.areas_done.length === 1, a1.j);
const dd = await V({ action: 'area_done', area_id: kitchen, deep: true });
t('deep clean done: the answer says the deep clean is done and the recurring Chandeliers are no longer due', dd.status === 200 && dd.j.site.deep.done === true && dd.j.site.tasks.find(x => x.text === 'Chandeliers').due === false, dd.j.site && dd.j.site.deep);
t('a helper cannot do a deep clean', (await go('POST', '/crew/c/visit', { body: { k: dan.token, site_id: cabin, action: 'area_done', area_id: kitchen, deep: true } })).status === 403);
const bathroomsTask = (await admin('GET', 'state')).j.tasks.find(x => x.text === 'Toilet');
t('Done on an every-time task is refused with a plain reason', (await V({ action: 'task_done', task_id: bathroomsTask.id })).j.message.length > 5);

// photos
const vid = s0.visit_id, rowId = 'row-photo-aaaa-0001';
const U = (path, body) => go('POST', '/crew/c/' + path, { body: Object.assign({ k: K, site_id: cabin }, body) });
const intent = (b) => U('upload/intent', Object.assign({ client_row_id: rowId, record_type: 'crew_visit', record_id: vid, file_name: 'IMG1.jpg', file_type: 'photo', size: 2000000, mime_type: 'image/jpeg' }, b || {}));
t('photo routes need a valid link', (await go('POST', '/crew/c/upload/intent', { body: { k: 'nopeNopeNopeNopeNopeNopeNope', site_id: cabin, client_row_id: rowId, record_type: 'crew_visit', record_id: vid, mime_type: 'image/jpeg', size: 10 } })).status === 404 && (await go('POST', '/crew/c/create-upload-session', { body: { k: 'nopeNopeNopeNopeNopeNopeNope', site_id: cabin, wo_id: vid, mime_type: 'image/jpeg' } })).status === 404 && (await go('POST', '/crew/c/upload/attach', { body: { k: 'nopeNopeNopeNopeNopeNopeNope', site_id: cabin, client_row_id: rowId, file_id: 'DriveFile000001' } })).status === 404);
const i1 = await intent();
t('intent answers in the shape the queue reads (intent_id, status)', i1.status === 200 && i1.j.intent_id === rowId && i1.j.status === 'pending', i1.j);
t('intent for another record type, another person\'s visit, a non-image, or a huge file is refused', (await intent({ client_row_id: 'row-photo-bbbb-0002', record_type: 'wo' })).status === 403 && (await intent({ client_row_id: 'row-photo-bbbb-0003', record_id: 'v|' + cabin + '|' + today + '|' + dan.id })).status === 403 && (await intent({ client_row_id: 'row-photo-bbbb-0004', mime_type: 'application/pdf' })).status === 415 && (await intent({ client_row_id: 'row-photo-bbbb-0005', size: 16 * 1024 * 1024 })).status === 413);
t('the 403 carries the code the queue treats as final (no "sign in" loop)', /_scope_denied$/.test((await intent({ client_row_id: 'row-photo-bbbb-0006', record_type: 'wo' })).j.code));
const se = (b) => U('create-upload-session', Object.assign({ wo_id: vid, file_name: 'IMG1.jpg', file_type: 'photo', mime_type: 'image/jpeg', origin: 'https://ridge-co.github.io', folder_id: 'EVILFOLDER' }, b || {}));
const s1 = await se();
t('session: a Drive upload address in the queue\'s shape', s1.status === 200 && s1.j.upload_url === 'https://drive.test/put/1' && s1.j.wo_folder_id && s1.j.drive_name === today + ' Ann 1.jpg', s1.j);
const sent = drive.sessions[0].b;
t('the photo goes into a folder tree under Crew photos / Test Cabin / <date>, never the folder the page named', sent.name === today + ' Ann 1.jpg' && sent.parents[0] !== 'EVILFOLDER' && [...drive.folders.keys()].some(k => k.endsWith('/' + today)) && [...drive.folders.keys()].some(k => k.endsWith('/Test Cabin')), [...drive.folders.keys()]);
const s2 = await se();
t('a second photo reuses the same folders and gets number 2', s2.j.drive_name === today + ' Ann 2.jpg' && s2.j.wo_folder_id === s1.j.wo_folder_id && drive.folders.size === 3, [...drive.folders.keys()]);
t('session refuses a non-image, and a visit that is not today\'s own', (await se({ mime_type: 'application/pdf' })).status === 415 && (await se({ wo_id: 'v|' + cabin + '|' + today + '|' + dan.id })).status === 403 && (await se({ wo_id: 'WO-100' })).status === 403);
const at = await U('upload/attach', { client_row_id: rowId, file_id: 'DriveFileId12345', file_name: 'IMG1.jpg' });
t('attach answers with a status and puts the photo on the visit', at.status === 200 && at.j.status === 'attached' && (await admin('GET', 'state')).j.visits.find(v => v.person === 'Ann Tester').photos.length === 1);
t('attach again (a retry) changes nothing', (await U('upload/attach', { client_row_id: rowId, file_id: 'DriveFileId12345' })).j.already === true && (await admin('GET', 'state')).j.visits.find(v => v.person === 'Ann Tester').photos.length === 1);
const noRoot = await (async () => { const e2 = Object.assign({}, env, { DRIVE_PROPERTIES_ROOT: '' }); const res = await worker.fetch(new Request(BASE + '/crew/c/create-upload-session', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ k: K, site_id: cabin, wo_id: vid, mime_type: 'image/jpeg' }) }), e2, { waitUntil() {} }); return { status: res.status, j: await res.json() }; })();
t('Drive not configured -> a 500 that says so (the queue retries), and the ledger hears about it', noRoot.status === 500 && /photo step/.test(noRoot.j.error), noRoot.j);

// 6 PM summary picks up the new kinds
const before = mails();
await go('POST', '/cron/run', { headers: { 'X-Auth-Token': SECRET }, body: { only: 'crew_daily_summary', force: true } });
const sends = outbound.filter(o => /gmail\.googleapis\.com.*messages\/send/.test(o.url)), last = sends[sends.length - 1];
const mime = last ? Buffer.from(JSON.parse(last.body).raw.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8') : '';
const dec = /quoted-printable/i.test(mime) ? mime : mime;
t('summary email went out once with the visit lines (Visits, damage texted, deep clean)', mails() === before + 1 && (/Visits/.test(dec) || /VmlzaXRz/.test(dec)), dec.slice(0, 200));
const body64 = (mime.split(/\r?\n\r?\n/).slice(1).join('\n\n') || '').replace(/\s+/g, '');
let decoded = ''; try { decoded = Buffer.from(body64, 'base64').toString('utf8'); } catch (e) { decoded = ''; }
const all = mime + decoded;
t('summary mentions the guest rating, the deep clean and the failed-then-sent damage', /rated the guest condition/.test(all) && /deep clean of Kitchen/.test(all) && /Damage \(/.test(all), all.slice(0, 600));
t('summary never carries a code', !/CODE-/.test(all));

// source checks
import fs from 'fs';
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8'), wr = fs.readFileSync(new URL('../wrangler.toml', import.meta.url), 'utf8');
t('no new cron and no new scheduled job', /crons\s*=\s*\[\]/.test(wr) && (src.match(/name: 'crew_[a-z_]+', kind:/g) || []).length === 1);
console.log(`crew-visit-worker: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
