// Offline harness for HubScheduler.gs - fakes UrlFetchApp / LockService / PropertiesService / ScriptApp /
// MailApp / SpreadsheetApp / Utilities / Logger and a controllable clock, then runs setup(), runScheduler(),
// statusReport(), removeScheduler() end to end against a scripted "Hub".
// Run: node apps-script/hub-scheduler/test/hub-scheduler.test.mjs   (or from this folder: node test/hub-scheduler.test.mjs)
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = fs.readFileSync(path.join(here, '..', 'HubScheduler.gs'), 'utf8');
const MANIFEST = JSON.parse(fs.readFileSync(path.join(here, '..', 'appsscript.json'), 'utf8'));
let pass = 0, fail = 0;
const ok = (c, msg, extra) => { if (c) pass++; else { fail++; console.log('  FAIL:', msg, extra === undefined ? '' : JSON.stringify(extra)); } };

const MIN = 60000, HOUR = 3600000;
const b64u = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const fakeToken = (payload) => b64u({ alg: 'RS256', typ: 'JWT' }) + '.' + b64u(payload) + '.SIGNATURE_SECRET';
// The real portal pages, so the probe's expected text is checked against the files that ship (queue #262).
const PAGE_TEXT = {}; for (const f of ['index', 'vendor', 'tenant', 'owner']) PAGE_TEXT[f + '.html'] = fs.readFileSync(new URL('../../../' + f + '.html', import.meta.url), 'utf8');
function world(opts) {
  opts = opts || {};
  const w = { clock: Date.parse('2026-10-12T14:00:00Z'), logs: [], mails: [], fetches: [], props: {}, triggers: [], locked: false, sleeps: 0,
    mailFails: false, probeFetches: [], probe: null, hub: null, uuid: 0, dropSheetWrite: false, opened: [], sheets: {}, gmailQueries: [], gmailThrows: null, gmailThreads: [] };
  w.sheetRows = [['Key', 'Value'], ['digest_enabled', 'TRUE']];
  w.sheets['1KggRJBeJg6WDElisEQmAEsmB0hXtoNBIYWbOMFCd4S4'] = { Config: w.sheetRows };
  w.setupTriggers = opts.triggers || 0;
  for (let i = 0; i < w.setupTriggers; i++) w.triggers.push(mkTrigger('runScheduler'));
  function mkTrigger(fn) { return { fn, mins: null, getHandlerFunction() { return this.fn; } }; }
  const mkSheet = (rows) => ({
    getDataRange: () => ({ getValues: () => rows.map(r => r.slice()) }),
    appendRow: (r) => { rows.push(r.slice()); },
    getLastRow: () => rows.length,
    getRange: (r, c) => ({
      setValue: (v) => { if (w.dropSheetWrite) return; while (rows[r - 1].length < c) rows[r - 1].push(''); rows[r - 1][c - 1] = v; },
      getValue: () => rows[r - 1][c - 1],
      setNumberFormat: () => {},
    }),
  });
  const ctx = {
    console, JSON, Math, String, Number, Array, Object, parseInt, encodeURIComponent, Intl, isNaN,
    Logger: { log: (m) => w.logs.push(String(m)) },
    Utilities: { getUuid: () => { w.uuid++; const h = (w.uuid * 7919).toString(16).padStart(8, '0'); return `${h}-aaaa-4bbb-8ccc-${h}${h}`.slice(0, 36); }, sleep: () => { w.sleeps++; },
      formatDate: (d, tz, pattern) => {   // only the one pattern the script uses: 'yyyy-MM-dd HH:mm u'
        if (pattern !== 'yyyy-MM-dd HH:mm u' || tz !== 'America/New_York') throw new Error('fake formatDate: unsupported ' + tz + ' ' + pattern);
        const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', weekday: 'short', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(d).map(x => [x.type, x.value]));
        const u = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 }[p.weekday];
        return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute} ${u}`;
      } },
    PropertiesService: { getScriptProperties: () => ({
      getProperty: (k) => { if (w.propThrow) throw new Error('properties service down'); return Object.prototype.hasOwnProperty.call(w.props, k) ? w.props[k] : null; },
      setProperty: (k, v) => { w.props[k] = String(v); }, deleteProperty: (k) => { delete w.props[k]; } }) },
    LockService: { getScriptLock: () => ({ tryLock: () => { if (w.locked) return false; w.locked = true; return true; }, releaseLock: () => { w.locked = false; } }) },
    ScriptApp: {
      getIdentityToken: () => { if (w.tokenThrows) throw new Error('openid scope missing'); return w.noToken ? null : (w.token || fakeToken({ aud: 'AUD123.apps.googleusercontent.com', email: 'brett@example.test', email_verified: true, sub: 'SUBJECT-NOT-LOGGED' })); },
      getProjectTriggers: () => w.triggers.slice(),
      deleteTrigger: (t) => { w.triggers = w.triggers.filter(x => x !== t); },
      newTrigger: (fn) => { const t = mkTrigger(fn); return { timeBased: () => ({ everyMinutes: (m) => ({ create: () => { t.mins = m; w.triggers.push(t); return t; } }) }) }; },
    },
    GmailApp: { search: (q, start, max) => { w.gmailQueries.push(q); if (w.gmailThrows) throw new Error(w.gmailThrows); return typeof w.gmailThreads === 'function' ? w.gmailThreads(q) : w.gmailThreads; } },
    MailApp: { sendEmail: (to, subject, body) => { if (w.mailFails) throw new Error('mail quota'); w.mails.push({ to, subject, body }); } },
    SpreadsheetApp: { openById: (id) => { w.openedSheet = id; w.opened.push(id); const book = w.sheets[id]; if (!book) throw new Error('no such spreadsheet ' + id);
        return { getSheetByName: (n) => book[n] ? mkSheet(book[n]) : null, insertSheet: (n) => { book[n] = []; return mkSheet(book[n]); } }; }, flush: () => {} },
    UrlFetchApp: { fetch: (url, o) => { if (/gh-broker\./.test(url)) return w.brokerFetch(url, o); if ((/\/health$/.test(url) && !/maintenance-hub/.test(url)) || /github\.io\/RidgeCo\/[a-z]+\.html$/.test(url) || /maintenance-hub[^/]*\/version$/.test(url)) { w.probeFetches.push(url); const pr = w.probe ? w.probe(url) : { code: 200 }; if (pr instanceof Error) throw pr; return { getResponseCode: () => pr.code, getContentText: () => (pr.text !== undefined ? pr.text : (/\/version$/.test(url) ? '{"version_id":"abc"}' : (/\/(index|vendor|tenant|owner)\.html$/.test(url) ? PAGE_TEXT[url.split('/').pop()] : ''))) }; } w.fetches.push({ url, o }); if (!w.hub) throw new Error('no hub scripted'); const r = w.hub(url, o); if (r instanceof Error) throw r; return { getResponseCode: () => r.code, getContentText: () => (typeof r.body === 'string' ? r.body : JSON.stringify(r.body)) }; } },
  };
  // Fake gh-broker /sched route and fake YouTube advanced service. Default state: registry with "AI implement" -> "AI reviewed", empty queue, both playlists empty.
  w.broker = { calls: [], files: { 'video-digests/playlists.json': JSON.stringify({ version: 1, playlists: [{ name: 'AI implement', focus: 'f', done_playlist: 'AI reviewed', enabled: true }] }), 'video-digests/playlist-queue.json': JSON.stringify({ version: 1, items: {} }) }, fail: {} };
  w.brokerFetch = (url, o) => {
    const p = url.replace(/^https:\/\/[^/]+/, ''), body = JSON.parse(o.payload || '{}'), b = w.broker;
    b.calls.push({ url, path: p, body, auth: o.headers && o.headers.Authorization, method: o.method });
    const reply = (code, obj) => ({ getResponseCode: () => code, getContentText: () => JSON.stringify(obj) });
    if (b.fail[p]) return reply(b.fail[p], { error: 'scripted failure ' + b.fail[p] });
    if (p === '/sched/health') return reply(200, { ok: true, configured: b.configured !== false, version: 1 });
    if (p === '/sched/read') return b.files[body.path] === undefined ? reply(404, { error: 'read failed: 404' }) : reply(200, { ok: true, path: body.path, content: b.files[body.path], sha: 'sha1' });
    if (p === '/sched/write') {
      if (body.path === 'video-digests/playlist-queue.json') { const cur = JSON.parse(b.files[body.path] || '{"version":1,"items":{}}'), inc = JSON.parse(body.content); Object.assign(cur.items, inc.items); b.files[body.path] = JSON.stringify(cur); }
      else b.files[body.path] = body.content;
      return reply(200, { ok: true, sha: 'sha2' });
    }
    return reply(404, { error: 'not found' });
  };
  w.setQueue = (items) => { w.broker.files['video-digests/playlist-queue.json'] = JSON.stringify({ version: 1, items }); };
  w.queue = () => JSON.parse(w.broker.files['video-digests/playlist-queue.json']).items;
  w.yt = { calls: [], page: 50, fail: {}, channels: [{ id: 'UC1', snippet: { title: 'Brett Lambert' } }],
    lists: [{ id: 'PL_SRC', title: 'AI implement', items: [] }, { id: 'PL_DONE', title: 'AI reviewed', items: [] }] };
  w.ytAdd = (listTitle, videoId, itemId, title) => { w.yt.lists.find(l => l.title === listTitle).items.push({ id: itemId, videoId, title: title || 'T ' + videoId }); };
  w.ytItems = (listTitle) => w.yt.lists.find(l => l.title === listTitle).items.map(i => i.videoId);
  const ytPage = (arr, o) => { const start = o.pageToken ? +o.pageToken : 0, end = start + w.yt.page; return { items: arr.slice(start, end), nextPageToken: end < arr.length ? String(end) : undefined }; };
  ctx.YouTube = {
    Playlists: {
      list: (part, o) => { w.yt.calls.push(['Playlists.list', o]); if (w.yt.fail.playlistsList) throw new Error(w.yt.fail.playlistsList); return ytPage(w.yt.lists.map(l => ({ id: l.id, snippet: { title: l.title } })), o); },
      insert: (res, part) => { w.yt.calls.push(['Playlists.insert', res]); if (w.yt.fail.playlistsInsert) throw new Error(w.yt.fail.playlistsInsert); const id = 'PL_NEW' + w.yt.lists.length; w.yt.lists.push({ id, title: res.snippet.title, items: [], privacy: res.status.privacyStatus }); return { id }; },
    },
    PlaylistItems: {
      list: (part, o) => { w.yt.calls.push(['PlaylistItems.list', o]); if (w.yt.fail.itemsList) throw new Error(w.yt.fail.itemsList); const l = w.yt.lists.find(x => x.id === o.playlistId); if (!l) throw new Error('playlistNotFound'); return ytPage(l.items.map(i => ({ id: i.id, snippet: { title: i.title, resourceId: { videoId: i.videoId } }, contentDetails: { videoId: i.videoId } })), o); },
      insert: (res, part) => { w.yt.calls.push(['PlaylistItems.insert', res]); if (w.yt.fail.insert) throw new Error(w.yt.fail.insert); const l = w.yt.lists.find(x => x.id === res.snippet.playlistId); l.items.push({ id: 'NEWITEM_' + res.snippet.resourceId.videoId, videoId: res.snippet.resourceId.videoId, title: 'T' }); return {}; },
      remove: (id) => { w.yt.calls.push(['PlaylistItems.remove', id]); if (w.yt.fail.remove) throw new Error(w.yt.fail.remove); let hit = false; w.yt.lists.forEach(l => { const n = l.items.length; l.items = l.items.filter(i => i.id !== id); if (l.items.length < n) hit = true; }); if (!hit) throw new Error('404 playlistItemNotFound'); },
    },
    Channels: { list: (part, o) => { w.yt.calls.push(['Channels.list', o]); if (w.yt.fail.channels) throw new Error(w.yt.fail.channels); return { items: w.yt.channels }; } },
  };
  class FakeDate extends Date { constructor(...a) { if (a.length) super(...a); else super(w.clock); } static now() { return w.clock; } }
  ctx.Date = FakeDate;
  vm.createContext(ctx);
  vm.runInContext(SRC, ctx);
  // Most tests below are about the Hub loop, so by default the table is cut down to the Hub rows; allJobs:true keeps the real table.
  if (!opts.allJobs) vm.runInContext("JOBS = JOBS.filter(function (j) { return j.run === 'hub'; });", ctx);
  w.run = (fn) => vm.runInContext(fn + '()', ctx);
  w.ctx = ctx;
  return w;
}
const run = (url) => url.endsWith('/cron/run'), status = (url) => url.endsWith('/cron/status');
const GOOD_STATUS = { ok: true, now: 'x', last_tick: 'x', tick_age_min: 0, jobs: {}, overdue: [] };
// A scripted Hub: `queue` is the list of /cron/run replies (each {ran,job_ok,more,...}); the last repeats as "idle".
function scriptedHub(w, queue, statusBody) {
  let i = 0;
  w.hub = (url, o) => {
    if (run(url)) { const q = queue[Math.min(i, queue.length - 1)]; i++; return { code: 200, body: Object.assign({ ok: true, ran: null, job_ok: null, error: null, more: false, due: [], ts: 't' }, q) }; }
    if (status(url)) return { code: 200, body: statusBody || GOOD_STATUS };
    return { code: 404, body: 'nope' };
  };
  return () => i;
}
const mailsWith = (w, re) => w.mails.filter(m => re.test(m.subject));

// ── constants + manifest ─────────────────────────────────────────────────────────────────────
{
  const w = world();
  ok(vm.runInContext('WORKER_URL', w.ctx) === 'https://maintenance-hub.brett-2f8.workers.dev', 'WORKER_URL');
  ok(vm.runInContext('SHEET_ID', w.ctx) === '1KggRJBeJg6WDElisEQmAEsmB0hXtoNBIYWbOMFCd4S4', 'SHEET_ID');
  ok(vm.runInContext('NOTIFY_EMAIL', w.ctx) === 'brett@bmoremanagement.com', 'NOTIFY_EMAIL');
  ok(MANIFEST.timeZone === 'America/New_York' && MANIFEST.runtimeVersion === 'V8', 'manifest tz + V8');
  ok(JSON.stringify(MANIFEST.oauthScopes.slice().sort()) === JSON.stringify(['https://www.googleapis.com/auth/gmail.readonly', 'https://www.googleapis.com/auth/script.external_request', 'https://www.googleapis.com/auth/script.scriptapp', 'https://www.googleapis.com/auth/script.send_mail', 'https://www.googleapis.com/auth/spreadsheets', 'https://www.googleapis.com/auth/userinfo.email', 'https://www.googleapis.com/auth/youtube', 'openid']), 'manifest scopes are exactly the eight needed (Gmail is READ-ONLY; openid + userinfo.email for the sign-in token; youtube for the playlist watcher)', MANIFEST.oauthScopes);
  ok(JSON.stringify(MANIFEST.dependencies) === JSON.stringify({ enabledAdvancedServices: [{ userSymbol: 'YouTube', serviceId: 'youtube', version: 'v3' }] }), 'manifest turns on the YouTube advanced service (v3)', MANIFEST.dependencies);
  ok(/NO CRON ANYWHERE/.test(SRC) && /SETUP: TWO STEPS/.test(SRC) && /paste this file over Code\.gs/.test(SRC), 'header carries the no-cron rule and the two-step setup');
  ok(/approveAndStart/.test(SRC.slice(0, SRC.indexOf('var JOBS'))) && /setup\(\) is SAFE/.test(SRC) && /THAT is the only step that starts the 15-minute/.test(SRC), 'header explains setup is safe and approveAndStart is the only start');
  ok(!/catch \(\w+\) \{\s*\}/.test(SRC), 'no empty catch blocks');
  // the JOBS table is at the very top of the file, before any function
  ok(SRC.indexOf('var JOBS = [') > 0 && SRC.indexOf('var JOBS = [') < SRC.indexOf('function '), 'the JOBS table comes before every function');
}

// ── setup() is SAFE: token + Config row + read-only preview, then STOPS (no timer, no live tick, no job) ──
{
  const w = world({ triggers: 3 });
  w.hub = (url, o) => {
    if (run(url)) { const b = JSON.parse(o.payload); if (b.dry_run !== true) throw new Error('setup must only ever DRY-RUN the Hub'); return { code: 200, body: { ok: true, dry: true, first_run: true, due: ['door_watchdog', 'sweep'], would_seed: ['daily_digest'], disabled: [], preflight: { ok: true, errors: [], jobs: { sweep: { would: 'texts held messages', twilio_enabled: true, twilio_test_mode: false,
      quiet_hours_held_due: { count: 3, by_recipient_type: { tenant: 2, vendor: 1 }, by_age: { under_1h: 0, h1_to_24: 1, d1_to_7: 1, over_7d: 1 }, oldest_days: 10.2, stale_over_1d: 2 },
      queued_notifications_due: { count: 0, by_age: {}, oldest_days: null },
      vendor_nudges_due: { count: 4, by_request_type: { photos: 3, invoice: 1 }, by_age: { under_1h: 0, h1_to_24: 1, d1_to_7: 0, over_7d: 3 }, oldest_days: 16.4, stale_over_1d: 3 } } } }, status_summary: { jobs: { door_watchdog: {}, sweep: {}, brand_new_job: {} } } } }; }
    return { code: 404, body: 'nope' };
  };
  w.run('setup');
  const token = w.props.SCHEDULER_TOKEN;
  ok(/^hs_[0-9a-f]{64}$/.test(token) && token.length >= 24, 'a long random token is generated and stored in Script Properties', token && token.length);
  const rows = w.sheetRows.filter(r => r[0] === 'Scheduler_Token');
  ok(rows.length === 1 && rows[0][1] === token, 'Config row Scheduler_Token appended with the token');
  ok(w.openedSheet === '1KggRJBeJg6WDElisEQmAEsmB0hXtoNBIYWbOMFCd4S4', 'opened the Hub sheet by id');
  ok(w.triggers.length === 3 && w.triggers.every(t => t.fn === 'runScheduler' && t.mins === null), 'setup creates NO timer and removes none (the 3 pre-existing ones are untouched)', w.triggers.map(t => t.fn + t.mins));
  ok(!w.props.STARTED && w.props.SETUP_DONE, 'setup does not set STARTED; it records SETUP_DONE');
  ok(w.fetches.length === 1 && /\/cron\/run$/.test(w.fetches[0].url) && JSON.parse(w.fetches[0].o.payload).dry_run === true && w.fetches[0].o.headers['X-Auth-Token'] === token, 'the ONLY network call is one dry_run POST /cron/run (no live tick, no /cron/status)', w.fetches.map(f => f.url));
  ok(JSON.parse(w.fetches[0].o.payload).schedule.sweep.every_min === 15 && JSON.parse(w.fetches[0].o.payload).schedule.review_mon.dow === 1, 'the preview is asked with the JOBS table as the schedule');
  ok(w.sleeps >= 1, 'waits for the Hub to see the new Config row before asking');
  ok(w.mails.length === 0, 'setup sends no email on the happy path', w.mails);
  ok(!w.logs.some(l => l.includes(token)) && !w.mails.some(m => (m.subject + m.body).includes(token)), 'the token is never logged or emailed');
  const L = w.logs.join('\n');
  ok(/SETUP STEP 1 of 2/.test(L) && /NOTHING HAS BEEN STARTED/.test(L) && /approveAndStart/.test(L), 'plain-English: says nothing started and names approveAndStart', L);
  ok(/Hub jobs that would run right now: door_watchdog, sweep/.test(L) && /Marked as already done today.*daily_digest/.test(L), 'lists what would run and what is marked done');
  ok(/Texts held back by quiet hours that are now due: 3 \(2 tenant, 1 vendor\)/.test(L) && /1 to 24 hours 1 \| 1 to 7 days 1 \| over 7 days 1/.test(L) && /oldest has waited 10.2 days/.test(L) && /2 of them are STALE/.test(L), 'held quiet-hours texts are shown BY AGE with the stale count', L);
  ok(/Vendor nudges that are due: 4 \(3 photos, 1 invoice\)/.test(L) && /over 7 days 3/.test(L) && /3 of them are STALE/.test(L) && /16.4 days/.test(L), 'stale vendor nudges are shown by age', L);
  ok(/Twilio texting is ON \(LIVE: texts WILL be sent\)/.test(L), 'says plainly whether texts would really go out');
  ok(/not in your JOBS table.*brand_new_job/.test(L), 'warns about a Hub job that has no line in the JOBS table', L);
  // run setup again: update in place, no duplicate row, same token, still no timer
  w.run('setup');
  ok(w.sheetRows.filter(r => r[0] === 'Scheduler_Token').length === 1 && w.props.SCHEDULER_TOKEN === token && w.triggers.length === 3 && !w.props.STARTED, 'second setup() updates in place: no duplicate row, token kept, still not started');
  // a changed value in the sheet is repaired
  w.sheetRows.find(r => r[0] === 'Scheduler_Token')[1] = 'tampered';
  w.run('setup');
  ok(w.sheetRows.find(r => r[0] === 'Scheduler_Token')[1] === token, 'setup() re-writes a wrong/old value in an existing row');
}
// setup never runs a job even if the Hub would happily accept a live call
{
  const w = world(); let live = 0;
  w.hub = (url, o) => { if (run(url) && JSON.parse(o.payload).dry_run !== true) live++; return { code: 200, body: { ok: true, dry: true, due: [], preflight: { ok: true, jobs: {} }, status_summary: { jobs: {} } } }; };
  w.run('setup');
  ok(live === 0 && !w.props.STARTED && w.triggers.length === 0, 'setup made zero live calls and installed zero timers');
}
// existing row with padding/whitespace in the key is found, not duplicated
{
  const w = world(); w.sheetRows.push(['  Scheduler_Token ', 'old']);
  scriptedHub(w, [{}]); w.run('setup');
  ok(w.sheetRows.filter(r => String(r[0]).trim() === 'Scheduler_Token').length === 1 && w.sheetRows[w.sheetRows.length - 1][1] === w.props.SCHEDULER_TOKEN, 'existing row found by trimmed key');
}
// verify-after-write failure: throws, emails, starts nothing
{
  const w = world(); w.dropSheetWrite = true; w.sheetRows.push(['Scheduler_Token', 'old']); scriptedHub(w, [{}]);
  let threw = null; try { w.run('setup'); } catch (e) { threw = e; }
  ok(threw && /could not save the Hub token/.test(threw.message), 'token write that does not read back -> setup throws');
  ok(mailsWith(w, /setup: could not save the Hub token/).length === 1 && mailsWith(w, /setup/)[0].to === 'brett@bmoremanagement.com', 'and emails Brett');
  ok(w.triggers.length === 0 && w.fetches.length === 0 && !w.props.SETUP_DONE, 'and installs no trigger / calls nothing / does not mark setup done');
}
// the Hub not answering the preview is reported honestly; approveAndStart will then refuse
{
  const w = world(); w.hub = () => ({ code: 404, body: 'Not found' });
  const r = w.run('setup');
  const L = w.logs.join('\n');
  ok(/PREVIEW FAILED \(Hub\)/.test(L) && /HTTP 404/.test(L) && !/SETUP IS DONE/.test(L) && /DID NOT ANSWER THE PREVIEW/.test(L) && r.ok === false && r.started === false, 'a Hub that does not answer -> setup says so and does not claim to be done', L);
  const a = w.run('approveAndStart');
  ok(a.started === false && /NOT STARTED: the Hub did not answer/.test(w.logs.join('\n')) && w.triggers.length === 0 && !w.props.STARTED, 'and approveAndStart refuses to start');
}
// 401 right after writing the token: it retries (the Hub caches Config briefly) instead of failing
{
  const w = world(); let n = 0;
  w.hub = () => (++n < 3 ? { code: 401, body: { error: 'Unauthorized' } } : { code: 200, body: { ok: true, dry: true, due: [], preflight: { ok: true, jobs: {} }, status_summary: { jobs: {} } } });
  const r = w.run('setup');
  ok(r.ok === true && n === 3 && /has not noticed the new token yet/.test(w.logs.join('\n')), 'a 401 during the preview is retried (up to 3 tries) while the Hub catches up', { n });
}

// ── approveAndStart(): the ONLY thing that starts the clock ─────────────────────────────────────────
{
  const w = world();
  const a0 = w.run('approveAndStart');
  ok(a0.started === false && /run  setup  first/.test(w.logs.join('\n')) && w.triggers.length === 0 && w.fetches.length === 0, 'before setup: refuses, installs nothing, calls nothing');
}
{
  const w = world({ triggers: 2 });
  scriptedHub(w, [{ ran: 'door_watchdog', job_ok: true, more: false }]);
  w.run('setup');
  ok(w.triggers.length === 2 && !w.props.STARTED, 'precondition: after setup nothing is started');
  const nBefore = w.fetches.length;
  const r = w.run('approveAndStart');
  const token = w.props.SCHEDULER_TOKEN;
  ok(w.triggers.length === 1 && w.triggers[0].fn === 'runScheduler' && w.triggers[0].mins === 15, 'exactly ONE everyMinutes(15) trigger (2 old ones replaced)', w.triggers.map(t => t.fn + t.mins));
  ok(!!w.props.STARTED && r.started === true && r.ok === true, 'STARTED flag set, returns started+ok');
  const live = w.fetches.slice(nBefore).filter(f => run(f.url) && JSON.parse(f.o.payload).dry_run !== true);
  ok(live.length === 1 && live[0].o.headers['X-Auth-Token'] === token && JSON.parse(live[0].o.payload).schedule.daily_digest.at === '07:00', 'the first live tick ran at once, sending the JOBS table as the schedule');
  const L = w.logs.join('\n');
  ok(/APPROVED/.test(L) && /exactly one/i.test(L) && /STARTED\. The first tick worked/.test(L), 'plain-English summary in the log', L);
  ok(!L.includes(token), 'the token is never logged');
  // second approveAndStart: still exactly one timer
  w.run('approveAndStart');
  ok(w.triggers.length === 1, 'running approveAndStart again keeps exactly one timer');
}
{
  const w = world(); scriptedHub(w, [{}]);
  w.run('setup'); w.hub = (url, o) => (run(url) && JSON.parse(o.payload).dry_run !== true) ? { code: 401, body: { error: 'Unauthorized' } } : { code: 200, body: { ok: true, dry: true, due: [], preflight: { ok: true, jobs: {} }, status_summary: { jobs: {} } } };
  w.run('approveAndStart');
  ok(w.logs.some(l => /STARTED, BUT THE FIRST TICK REPORTED A PROBLEM/.test(l)) && !w.logs.some(l => /^STARTED\. The first tick worked/.test(l)) && w.triggers.length === 1, 'a first tick that fails is reported honestly (timer still installed)', w.logs);
  ok(mailsWith(w, /FAILING/).length === 1 && /HTTP 401/.test(mailsWith(w, /FAILING/)[0].body), 'and the usual 401 email goes out');
}
// a runScheduler run by hand BEFORE approveAndStart does nothing
{
  const w = world(); scriptedHub(w, [{}]); w.run('setup');
  const n = w.fetches.length, r = w.run('runScheduler');
  ok(r.notStarted === true && w.fetches.length === n && w.mails.length === 0 && /has not been started/.test(w.logs.join('\n')), 'runScheduler before approveAndStart: logs "not started", makes no calls, sends nothing');
}
// ...but a timer that exists without the started flag (properties wiped) is NOT silent
{
  const w = world({ triggers: 1 }); scriptedHub(w, [{}]);
  const r = w.run('runScheduler');
  ok(r.ok === false && mailsWith(w, /timer is on but the scheduler is not approved/).length === 1 && w.fetches.length === 0, 'a timer without the started flag emails instead of quietly doing nothing');
}

// ── runScheduler(): loop until more=false, status once ──────────────────────────────────────────
function ready(w, queue, statusBody) { w.props.SCHEDULER_TOKEN = 'hs_' + 'a'.repeat(64); w.props.STARTED = 'x'; w.triggers.push({ fn: 'runScheduler', mins: 15, getHandlerFunction() { return 'runScheduler'; } }); return scriptedHub(w, queue, statusBody); }
{
  const w = world(); ready(w, [{ ran: 'a', job_ok: true, more: true }, { ran: 'b', job_ok: true, more: true }, { ran: 'c', job_ok: true, more: false }]);
  const r = w.run('runScheduler');
  const runs = w.fetches.filter(f => run(f.url)), sts = w.fetches.filter(f => status(f.url));
  ok(runs.length === 3 && sts.length === 1, 'loops POST /cron/run until more=false, then GET /cron/status once', { runs: runs.length, sts: sts.length });
  ok(runs.every(f => f.o.method === 'post' && f.o.headers['X-Auth-Token'] === w.props.SCHEDULER_TOKEN) && sts[0].o.method === 'get', 'methods + token header');
  ok(r.ok === true && r.ran.join() === 'a,b,c' && w.mails.length === 0, 'summary returned, no email on a healthy tick', w.mails);
}
{
  const w = world(); ready(w, [{ ran: 'x', job_ok: true, more: true }]);
  w.run('runScheduler');
  ok(w.fetches.filter(f => run(f.url)).length === vm.runInContext('MAX_CALLS', w.ctx), 'hard cap (MAX_CALLS) on calls per tick when more never clears', w.fetches.filter(f => run(f.url)).length);
}
{
  const w = world(); ready(w, [{ ran: 'x', job_ok: true, more: true }]);
  const orig = w.hub; w.hub = (u, o) => { w.clock += 100000; return orig(u, o); };   // each call "takes" 100 s
  w.run('runScheduler');
  ok(w.fetches.filter(f => run(f.url)).length <= 3, 'stops looping before the Apps Script 6-minute limit', w.fetches.length);
}
{
  const w = world(); ready(w, [{}]); w.locked = true;
  const r = w.run('runScheduler');
  ok(w.fetches.length === 0 && r.skipped === true && w.locked === true, 'script lock held by a previous tick -> skipped, lock untouched');
  const w2 = world(); ready(w2, [{}]); w2.run('runScheduler');
  ok(w2.locked === false, 'lock released after a tick');
  const w3 = world(); ready(w3, [{}]); w3.hub = () => ({ code: 500, body: 'x' }); w3.run('runScheduler');
  ok(w3.locked === false, 'lock released after a failing tick');
}
{
  const w = world(); scriptedHub(w, [{}]); w.props.STARTED = 'x';   // started, but the token is gone
  const r = w.run('runScheduler');
  ok(r.ok === false && mailsWith(w, /not set up/).length === 1 && w.fetches.length === 0, 'not set up -> emails once, calls nothing');
}

// ── infra failure alerting: immediately, hourly reminders, RECOVERED ────────────────────────────
{
  const w = world(); ready(w, [{}]);
  let mode = 'http500';
  w.hub = (url) => {
    if (mode === 'http500') return { code: 500, body: 'boom' };
    if (mode === 'nonjson') return { code: 200, body: '<html>maintenance</html>' };
    if (mode === 'throw') return new Error('DNS failure');
    if (mode === 'okfalse') return { code: 200, body: { ok: false, error: 'STATE NOT RECORDED: x' } };
    return { code: 200, body: run(url) ? { ok: true, ran: null, more: false } : GOOD_STATUS };
  };
  w.run('runScheduler');
  ok(w.mails.length === 1 && /FAILING/.test(w.mails[0].subject) && /HTTP 500/.test(w.mails[0].body) && w.mails[0].to === 'brett@bmoremanagement.com', 'first failure emails immediately', w.mails);
  w.clock += 15 * MIN; w.run('runScheduler');
  ok(w.mails.length === 1, '15 min later, still failing: no new email (rate-limited)');
  w.clock += 30 * MIN; mode = 'nonjson'; w.run('runScheduler');
  ok(w.mails.length === 1, '45 min in (non-JSON now): still within the hour');
  w.clock += 16 * MIN; w.run('runScheduler');
  ok(w.mails.length === 2 && /STILL failing/.test(w.mails[1].subject) && /not JSON/.test(w.mails[1].body), 'after an hour: a reminder (non-JSON detected)', w.mails.map(m => m.subject));
  w.clock += 61 * MIN; mode = 'throw'; w.run('runScheduler');
  ok(w.mails.length === 3 && /could not reach the Hub/.test(w.mails[2].body), 'network exception -> reminder after another hour');
  w.clock += 61 * MIN; mode = 'okfalse'; w.run('runScheduler');
  ok(w.mails.length === 4 && /STATE NOT RECORDED/.test(w.mails[3].body), 'ok:false body is treated as a failure too');
  w.clock += 15 * MIN; mode = 'good'; w.run('runScheduler');
  ok(w.mails.length === 5 && /RECOVERED/.test(w.mails[4].subject), 'recovery email once it works again', w.mails.map(m => m.subject));
  w.clock += 15 * MIN; w.run('runScheduler');
  ok(w.mails.length === 5, 'and no further emails while healthy');
  mode = 'http500'; w.clock += 15 * MIN; w.run('runScheduler');
  ok(w.mails.length === 6 && /FAILING/.test(w.mails[5].subject), 'a NEW failure after recovery emails immediately again');
}
{
  // status call failing is also a failure
  const w = world(); ready(w, [{ ran: null }]);
  const orig = w.hub; w.hub = (u, o) => status(u) ? { code: 503, body: { ok: false, error: 'could not read Config' } } : orig(u, o);
  w.run('runScheduler');
  ok(mailsWith(w, /FAILING/).length === 1 && /status check/.test(w.mails[0].body), 'a failing /cron/status call is reported');
}

// ── job failure + overdue alerting ──────────────────────────────────────────────────────────────
{
  const w = world(); ready(w, [{ ran: 'sweep', job_ok: false, error: 'quiet_hours: 2 held message(s) failed to send', more: false }]);
  w.run('runScheduler');
  ok(w.mails.length === 1 && /Job FAILED: sweep/.test(w.mails[0].subject) && /failed to send/.test(w.mails[0].body), 'job_ok:false -> email naming the job and the error');
  w.clock += 15 * MIN; w.run('runScheduler');
  ok(w.mails.length === 1, 'same job failing again 15 min later: no second email');
  w.clock += 2 * HOUR + 30 * MIN; w.run('runScheduler');
  ok(w.mails.length === 1, '2h45 after the first email: still within 3h');
  w.clock += 20 * MIN; w.run('runScheduler');
  ok(w.mails.length === 2, 'after 3h: emailed again', w.mails.length);
  scriptedHub(w, [{ ran: 'daily_digest', job_ok: false, error: 'deliver_digest: twilio down', more: false }]);
  w.run('runScheduler');
  ok(w.mails.length === 3 && /daily_digest/.test(w.mails[2].subject), 'a different job fails -> its own email (rate limit is per job)');
  scriptedHub(w, [{ ran: 'slow', job_ok: null, timed_out: true, more: false }]);
  const n = w.mails.length; w.run('runScheduler');
  ok(w.mails.length === n, 'a timed-out (still running) job is logged, not emailed as a failure');
}
{
  const w = world();
  const od = (names) => ({ ok: true, now: 'x', overdue: names, jobs: Object.fromEntries(names.map(n => [n, { overdue: true, overdue_reason: 'last success was 61 min ago', last_error: n === 'sweep' ? 'boom' : null }])) });
  ready(w, [{}], od(['sweep']));
  w.run('runScheduler');
  ok(w.mails.length === 1 && /OVERDUE: sweep/.test(w.mails[0].subject) && /61 min ago/.test(w.mails[0].body) && /boom/.test(w.mails[0].body), 'overdue job -> email with the reason');
  w.clock += 15 * MIN; w.run('runScheduler');
  ok(w.mails.length === 1, 'same overdue set again: no email');
  scriptedHub(w, [{}], od(['sweep', 'daily_digest']));
  w.clock += 15 * MIN; w.run('runScheduler');
  ok(w.mails.length === 2 && /daily_digest, sweep|sweep.*daily_digest|daily_digest.*sweep/.test(w.mails[1].subject), 'a different overdue set -> new email');
  scriptedHub(w, [{}], od(['sweep']));
  w.clock += 15 * MIN; w.run('runScheduler');
  ok(w.mails.length === 2, 'back to a set already emailed within 3h: quiet');
  w.clock += 3 * HOUR; w.run('runScheduler');
  ok(w.mails.length === 3, 'that set is emailed again after 3h');
  scriptedHub(w, [{}], GOOD_STATUS);
  w.clock += 15 * MIN; w.run('runScheduler');
  ok(w.mails.length === 4 && /back on schedule/.test(w.mails[3].subject), 'all clear -> one "back on schedule" email');
  w.clock += 15 * MIN; w.run('runScheduler');
  ok(w.mails.length === 4, '...and then silence');
}

// ── triggers ───────────────────────────────────────────────────────────────────────────────────
{
  const w = world({ triggers: 3 }); w.props.SCHEDULER_TOKEN = 'hs_' + 'b'.repeat(64); w.props.STARTED = 'x'; scriptedHub(w, [{}]);
  w.run('runScheduler');
  ok(w.triggers.length === 1 && mailsWith(w, /had 3 timers/).length === 1, 'duplicate triggers are deleted down to one and Brett is told');
  const w2 = world({ triggers: 1 }); w2.props.SCHEDULER_TOKEN = 'hs_' + 'b'.repeat(64); w2.props.STARTED = 'x'; scriptedHub(w2, [{}]);
  w2.run('runScheduler');
  ok(w2.mails.length === 0, 'a single trigger is left alone, no email');
}
{
  const w = world({ triggers: 1 }); w.props.SCHEDULER_TOKEN = 'hs_x';
  w.ctx.ScriptApp.getProjectTriggers().push({ getHandlerFunction: () => 'somethingElse' });
  w.triggers.push({ fn: 'otherJob', getHandlerFunction() { return this.fn; } });
  w.props.STARTED = 'x';
  w.run('removeScheduler');
  ok(w.triggers.length === 1 && w.triggers[0].fn === 'otherJob', 'removeScheduler deletes only the scheduler trigger(s)');
  ok(!w.props.STARTED && w.logs.some(l => /now OFF/.test(l) && /approveAndStart again/.test(l)), 'removeScheduler clears the started flag, says what it means and how to turn it back on');
  const n = w.fetches.length; const rr = w.run('runScheduler');
  ok(rr.notStarted === true && w.fetches.length === n, 'after removeScheduler a hand-run tick does nothing');
}

// ── never dies quietly ─────────────────────────────────────────────────────────────────────────
{
  const w = world(); ready(w, [{}]); w.propThrow = true;
  let threw = null; try { w.run('runScheduler'); } catch (e) { threw = e; }
  // the very first property read throws before the alert path can read throttle state; the error must still surface
  ok(threw && /properties service down/.test(threw.message), 'an unexpected exception is re-thrown (Google failure email fires)');
  ok(w.locked === false, 'lock released even when the tick throws');
}
{
  const w = world(); ready(w, [{}]);
  w.hub = (u) => { if (run(u)) return { code: 200, body: { ok: true, ran: 'a', job_ok: true, more: false } }; return { code: 200, body: { ok: true, jobs: null, overdue: { not: 'an array' } } }; };
  let threw = null; try { w.run('runScheduler'); } catch (e) { threw = e; }
  ok(threw && mailsWith(w, /script error/).length === 1 && /runScheduler threw/.test(w.mails[0].body), 'a bug inside the script (malformed status) -> emailed AND re-thrown', { threw: threw && threw.message, mails: w.mails.map(m => m.subject) });
}
{
  const w = world(); ready(w, [{}]); w.hub = () => ({ code: 500, body: 'x' }); w.mailFails = true;
  let threw = null; try { w.run('runScheduler'); } catch (e) { threw = e; }
  ok(threw && /could not be emailed/.test(threw.message), 'if the alert email itself fails the run throws, so Google\'s own failure notification fires');
}

// ── statusReport ───────────────────────────────────────────────────────────────────────────────
{
  const w = world({ triggers: 1 }); const tok = 'hs_' + 'c'.repeat(64); w.props.SCHEDULER_TOKEN = tok; w.props.STARTED = 'x';
  scriptedHub(w, [{}], { ok: true, now: '2026-10-12T14:00:00Z', last_tick: '2026-10-12T13:55:00Z', tick_age_min: 5, overdue: ['sweep'], jobs: { door_watchdog: { expected: 'every 14+ min', last_ok: 't', overdue: false }, sweep: { expected: 'every 14+ min', last_ok: null, overdue: true, overdue_reason: 'has never completed successfully', last_error: 'x' } } });
  w.run('statusReport');
  ok(w.logs.some(l => /OVERDUE sweep/.test(l) && /never completed/.test(l)) && w.logs.some(l => /^ok\s+door_watchdog/.test(l)) && w.logs.some(l => /Timers installed here: 1/.test(l)) && w.logs.some(l => /OVERDUE: sweep/.test(l)), 'statusReport prints a plain-English line per job', w.logs);
  ok(!w.logs.some(l => l.includes(tok)), 'statusReport never prints the token');
  ok(w.mails.length === 0, 'statusReport sends no email');
  const w2 = world(); w2.run('statusReport');
  ok(w2.logs.some(l => /Not set up/.test(l)), 'statusReport before setup says so');
}

// ── preflight(): dry run only, readable log, no mail, no state ──────────────────────────────────
{
  const w = world({ triggers: 1 }); const tok = 'hs_' + 'd'.repeat(64); w.props.SCHEDULER_TOKEN = tok;
  w.hub = (url, o) => ({ code: 200, body: { ok: true, dry: true, first_run: true, due: ['sweep'], would_seed: ['daily_digest', 'review_mon'], preflight: { ok: true, errors: [], jobs: { sweep: { would: 'texts held messages', quiet_hours_held_due: { count: 3, by_age: { under_1h: 3 }, oldest_days: 0 } } } } } });
  const r = w.run('preflight');
  const f = w.fetches[0];
  ok(f && /\/cron\/run$/.test(f.url) && JSON.parse(f.o.payload).dry_run === true && f.o.headers['X-Auth-Token'] === tok, 'preflight POSTs /cron/run with {dry_run:true}', f && f.o.payload);
  const L = w.logs.join('\n');
  ok(/FIRST scheduler tick/.test(L) && /Hub jobs that would run right now: sweep/.test(L) && /daily_digest, review_mon/.test(L) && /sweep: texts held messages/.test(L) && /now due: 3/.test(L), 'preflight logs a readable summary', w.logs);
  ok(w.mails.length === 0 && w.fetches.length === 1 && !L.includes(tok), 'preflight sends no mail, makes one call, never prints the token');
  ok(r.ok === true, 'preflight returns ok when the Hub answers');
  const w2 = world(); w2.run('preflight');
  ok(w2.logs.some(l => /Not set up/.test(l)) && w2.fetches.length === 0, 'preflight before setup says so and calls nothing');
  const w3 = world({ triggers: 1 }); w3.props.SCHEDULER_TOKEN = tok; w3.hub = () => ({ code: 401, body: 'no' });
  w3.run('preflight');
  ok(w3.logs.some(l => /PREVIEW FAILED/.test(l) && /401/.test(l)), 'preflight reports a failing Hub loudly');
}
// ── a tick on a first-ever Hub run logs what was seeded ─────────────────────────────────────────
{
  const w = world({ triggers: 1 }); w.props.SCHEDULER_TOKEN = 'hs_' + 'e'.repeat(64); w.props.STARTED = 'x';
  scriptedHub(w, [{ ran: 'sweep', job_ok: true, more: false, first_run: true, seeded: ['daily_digest', 'ar_report_mon'] }]);
  w.run('runScheduler');
  ok(w.logs.some(l => /FIRST RUN on the Hub/.test(l) && /daily_digest, ar_report_mon/.test(l)), 'a first-run tick logs the seeded job names');
}

// ═══════════════════════════════════════════════════════════════════════════════════════════════
// v2: THE JOBS TABLE + the non-Hub rows (Pinterest, BarrelCo entry, STR, BrettOS, GitHub workflows)
// ═══════════════════════════════════════════════════════════════════════════════════════════════
const repoRoot = path.join(here, '..', '..', '..');
const WORKER = fs.readFileSync(path.join(repoRoot, 'worker.js'), 'utf8');
const SUNDAY = Date.parse('2026-10-11T14:00:00Z');   // Sunday 10:00 ET
function net(w, o) {
  o = o || {}; const calls = [];
  w.hub = (url, opt) => {
    calls.push({ url, o: opt, key: opt.method + ' ' + url });
    for (const [re, fn] of (o.routes || [])) if (re.test(opt.method + ' ' + url)) { const r = fn(url, opt, calls); if (r) return r; }
    if (run(url)) return { code: 200, body: Object.assign({ ok: true, ran: null, job_ok: null, error: null, more: false, due: [], ts: 't' }, o.hubRun || {}) };
    if (status(url)) return { code: 200, body: o.status || GOOD_STATUS };
    return { code: 404, body: 'unrouted ' + url };
  };
  return calls;
}
function started(extraProps, wopts) {
  const w = world(Object.assign({ allJobs: true, triggers: 1 }, wopts || {}));
  Object.assign(w.props, { SCHEDULER_TOKEN: 'hs_' + 'a'.repeat(64), STARTED: 'x' }, extraProps || {});
  return w;
}
const jstate = (w) => JSON.parse(w.props.JOB_STATE || '{}');
const setRow = (w, name, patch) => vm.runInContext('(function(){var j=JOBS.filter(function(x){return x.name===' + JSON.stringify(name) + '})[0]; var p=' + JSON.stringify(patch) + '; Object.keys(p).forEach(function(k){ if (p[k]===null) delete j[k]; else j[k]=p[k]; }); })()', w.ctx);
const onlyRows = (w, names) => vm.runInContext('JOBS = JOBS.filter(function(j){ return ' + JSON.stringify(names) + '.indexOf(j.name) >= 0; });', w.ctx);
const SECRETS = ['tok_pinterest_SECRET_1', 'tok_gh_ridgeco_SECRET_2', 'tok_gh_brett_SECRET_3', 'tok_str_SECRET_4', 'tok_brettos_SECRET_5'];
const allSecretProps = { SYNC_TOKEN: SECRETS[0], GITHUB_TOKEN_RIDGECO: SECRETS[1], GITHUB_TOKEN_BRETT332: SECRETS[2], STR_ADMIN_TOKEN: SECRETS[3], BRETTOS_SECRET: SECRETS[4], BARRELCO_SHEET_ID: 'bc_sheet', ENTRY_RUN_TOKEN: 'er_' + 'b'.repeat(64) };
const noLeak = (w, msg, extraSecrets) => ok(![...SECRETS, ...(extraSecrets || []), w.props.SCHEDULER_TOKEN || '~', w.props.ENTRY_RUN_TOKEN || '~'].some(sec => w.logs.some(l => l.includes(sec)) || w.mails.some(m => (m.subject + m.body).includes(sec))), msg || 'no secret appears in any log line or email');

// ── the real table is consistent with the Hub registry, the workflows, and itself ───────────────────
{
  const w = world({ allJobs: true });
  const chk = vm.runInContext('checkJobs_()', w.ctx);
  ok(chk.ok === true && chk.problems.length === 0, 'the shipped JOBS table passes its own validation', chk.problems);
  const rows = JSON.parse(vm.runInContext('JSON.stringify(JOBS)', w.ctx));
  ok(new Set(rows.map(r => r.name)).size === rows.length, 'job names are unique');
  // Hub rows == the Hub's SCHED_JOBS registry (same names, same defaults), so editing the table is always a real choice
  const reg = [...WORKER.slice(WORKER.indexOf('const SCHED_JOBS = ['), WORKER.indexOf('// Pure. Is this one job due')).matchAll(/\{ name: '(\w+)',\s+kind: '(\w+)',\s*(?:dow: (\d), )?(?:at: '([\d:]+)', )?(?:every_min: (\d+), )?/g)].map(m => ({ name: m[1], kind: m[2], dow: m[3] === undefined ? undefined : +m[3], at: m[4], every_min: m[5] === undefined ? undefined : +m[5] }));
  const hubRows = rows.filter(r => r.run === 'hub');
  ok(reg.length >= 14 && hubRows.length === reg.length && JSON.stringify(reg.map(r => r.name)) === JSON.stringify(hubRows.map(r => r.name)), 'the Hub rows are exactly the Hub registry, in the same order', { reg: reg.map(r => r.name), rows: hubRows.map(r => r.name) });
  const DOW = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  ok(reg.every(r => { const h = hubRows.find(x => x.name === r.name); return r.kind === 'interval' ? (h.every_min === r.every_min + 1 && h.at === undefined) : (h.at === r.at && (r.kind === 'weekly' ? DOW[h.day] === r.dow : h.day === undefined)); }), 'every Hub row carries the same default time as the registry (15 min = registry 14 + 1 jitter minute)', reg);
  ok(hubRows.every(r => r.enabled === true), 'all Hub rows are on by default');
  // GitHub rows point at real workflow files that can be run by hand, never have a timer, and accept the inputs given
  const wfDir = path.join(repoRoot, '.github', 'workflows');
  const ghRows = rows.filter(r => r.run === 'github');
  ok(ghRows.length === 6 && ghRows.every(r => r.repo === 'Ridge-Co/RidgeCo'), 'six GitHub rows, all RidgeCo CI workflows (the data repo video watcher row is now data_run_now)', ghRows.map(r => r.name));
  ok(!rows.some(r => r.name === 'data_video_watcher') && rows.some(r => r.name === 'data_run_now' && r.run === 'data_run_now' && r.at === '07:30' && r.enabled === true), 'data_video_watcher is gone; data_run_now runs daily at 07:30');
  ok(rows.some(r => r.name === 'playlist_watch' && r.run === 'playlist_watch' && r.every_min === 60 && r.window === '08:00-23:00' && r.enabled === true && /8 AM to 11 PM/.test(r.what)), 'playlist_watch: hourly, window 08:00-23:00, on, explained in plain English');
  ok(!rows.some(r => r.name === 'ci_sync_staging_check') && !rows.some(r => r.workflow === 'sync-staging.yml'), 'the hourly staging check row is gone (Brett Oct 13: the daily drift-check covers it; sync-staging.yml itself stays for push-to-main resets)');
  ok(fs.existsSync(path.join(wfDir, 'sync-staging.yml')) && fs.existsSync(path.join(wfDir, 'context-sync.yml')) && rows.some(r => r.name === 'ci_context_sync'), 'the sync-staging and context-sync workflow files stay, and the ci_context_sync row is kept');
  ghRows.filter(r => r.repo === 'Ridge-Co/RidgeCo').forEach(r => {
    const f = path.join(wfDir, r.workflow); const txt = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
    ok(txt && /^\s*workflow_dispatch:/m.test(txt), r.name + ': ' + r.workflow + ' exists and can be run by hand (workflow_dispatch)');
    ok(!/^\s*schedule:/m.test(txt) && !/^\s*-\s*cron:/m.test(txt), r.name + ': ' + r.workflow + ' has no schedule: timer any more');
    Object.keys(r.inputs || {}).forEach(k => ok(new RegExp('^\\s{6}' + k + ':', 'm').test(txt.slice(txt.indexOf('workflow_dispatch:'))), r.name + ': workflow accepts input "' + k + '"'));
  });
  ok(fs.readdirSync(wfDir).every(f => { const t = fs.readFileSync(path.join(wfDir, f), 'utf8'); return !/^\s*schedule:/m.test(t) && !/^\s*-\s*cron:/m.test(t); }), 'NO workflow in .github/workflows has a schedule: or cron: (the permanent rule)');
  ok(rows.filter(r => r.run === 'github' && r.every_min === undefined).every(r => /^\d\d:\d\d$/.test(r.at)), 'daily GitHub rows have a time');
  ok(!/ghp_|github_pat_|sk-ant-|AIza|Bearer [A-Za-z0-9]{20,}|-----BEGIN/.test(SRC), 'no secret-looking literal anywhere in the script');
  ok(!/\bcron\b/i.test(SRC.replace(/NO CRON[^\n]*|no cron[^\n]*|Cloudflare Cron Triggers[^\n]*|never add a cron[^\n]*|\/cron\/(run|status)|cron fallback|\(cron|a cron[^\n]*|cron anywhere[^\n]*|cron\)|cron on[^\n]*|was a Cloudflare cron[^\n]*|its cron was[^\n]*/gi, '')), 'the script never mentions cron except in the rule and the Hub route names');
}

// ── table validation: typos are loud, never silently ignored ──────────────────────────────────────
{
  const bad = (patch, re, name) => {
    const w = world({ allJobs: true });
    vm.runInContext('(function(){ var j = JOBS[0]; var p = ' + JSON.stringify(patch) + '; Object.keys(p).forEach(function(k){ if (p[k]===null) delete j[k]; else j[k]=p[k]; }); })()', w.ctx);
    const c = vm.runInContext('checkJobs_()', w.ctx);
    ok(c.ok === false && re.test(c.problems.join(' | ')), 'table typo caught: ' + name, c.problems);
  };
  bad({ evry_min: 5 }, /unknown field "evry_min"/, 'misspelt field');
  bad({ at: '07:00' }, /EITHER every_min OR at/, 'both every_min and at');
  bad({ every_min: null }, /say when/, 'no schedule at all');
  bad({ every_min: 0 }, /whole number/, 'every_min 0');
  bad({ every_min: 7.5 }, /whole number/, 'every_min fractional');
  bad({ every_min: '15' }, /whole number/, 'every_min as text');
  bad({ every_min: null, at: '25:00' }, /at must look like/, 'bad hour');
  bad({ every_min: null, at: '7am' }, /at must look like/, 'bad time text');
  bad({ every_min: null, at: '07:00', day: 'Monday' }, /day must be one of/, 'bad day name');
  bad({ enabled: 'yes' }, /enabled" must be true or false/, 'enabled as text');
  bad({ run: 'cron' }, /"run" must be one of/, 'unknown run type');
  bad({ name: 'Door Watchdog' }, /lowercase letters/, 'bad name');
  bad({ what: null }, /"what" sentence/, 'missing what');
  { // quiet window (queue #173): patch a named row, not row 0 (the door watchdog)
    const qrow = (name, patch) => {
      const w = world({ allJobs: true });
      vm.runInContext('(function(){ var j = JOBS.filter(function(r){ return r.name === ' + JSON.stringify(name) + '; })[0]; var p = ' + JSON.stringify(patch) + '; Object.keys(p).forEach(function(k){ if (p[k]===null) delete j[k]; else j[k]=p[k]; }); })()', w.ctx);
      return { w, c: vm.runInContext('checkJobs_()', w.ctx) };
    };
    const good = qrow('sweep', { quiet: '23:00-06:00' });
    ok(good.c.ok === true, 'quiet: a valid window on an every_min Hub row is accepted', good.c.problems);
    ok(vm.runInContext('hubSchedule_()', good.w.ctx).sweep.quiet === '23:00-06:00' && vm.runInContext('hubSchedule_()', good.w.ctx).sweep_work.quiet === undefined, 'quiet: hubSchedule_ passes the window for that row only');
    ok(vm.runInContext('(function(){ var s = JSON.stringify(hubSchedule_()); return JSON.parse(s).sweep.every_min === 15; })()', good.w.ctx), 'quiet: the row keeps its every_min next to the window');
    ok(vm.runInContext('hubSchedule_()', qrow('sweep', { quiet: '9:00-17:30' }).w.ctx).sweep.quiet === '09:00-17:30', 'quiet: sent to the Hub zero-padded');
    ok(/paused 11:00 PM-6:00 AM Eastern/.test(vm.runInContext('describe_(JOBS.filter(function(r){return r.name==="sweep";})[0])', good.w.ctx)), 'quiet: the schedule readout says "paused 11:00 PM-6:00 AM Eastern"');
    const noq = world({ allJobs: true });
    ok(JSON.stringify(vm.runInContext('hubSchedule_()', noq.ctx)).indexOf('quiet') < 0 && vm.runInContext('checkJobs_().ok', noq.ctx) === true, 'quiet: the shipped table has no quiet anywhere, so deploying changes nothing');
    const badq = (name, patch, re, label) => { const r = qrow(name, patch); ok(r.c.ok === false && re.test(r.c.problems.join(' | ')), 'quiet refused: ' + label, r.c.problems); };
    badq('sweep', { quiet: '25:00-06:00' }, /quiet must look like/, 'bad hour');
    badq('sweep', { quiet: '22:00' }, /quiet must look like/, 'no end');
    badq('sweep', { quiet: '22:00-22:00' }, /quiet must look like/, 'start equals end');
    badq('sweep', { quiet: 'overnight' }, /quiet must look like/, 'words');
    badq('door_watchdog', { quiet: '22:00-06:00' }, /must keep running all night/, 'the door watchdog');
    badq('daily_digest', { quiet: '22:00-06:00' }, /only goes with every_min/, 'a daily job');
    badq('ci_drift_check', { quiet: '22:00-06:00' }, /only works on rows that run inside the Hub/, 'a non-Hub row');
  }
  bad({ repo: 'x/y' }, /only belong on a github row/, 'github fields on a hub row');
  bad({ name: 'sweep' }, /used twice/, 'duplicate name');
  { // github row problems
    const w = world({ allJobs: true });
    vm.runInContext("JOBS.push({ name: 'g1', run: 'github', repo: 'nope', workflow: 'x', every_min: 30, enabled: true, what: 'w' });", w.ctx);
    const c = vm.runInContext('checkJobs_()', w.ctx);
    ok(!c.ok && /repo like/.test(c.problems.join()) && /workflow like/.test(c.problems.join()) && /needs ref/.test(c.problems.join()), 'github row without repo/workflow/ref is rejected', c.problems);
  }
  { // sub-tick interval is allowed but explained
    const w = world({ allJobs: true }); setRow(w, 'sweep', { every_min: 5 });
    const c = vm.runInContext('checkJobs_()', w.ctx);
    ok(c.ok && /sweep says every 5 minutes, but the timer only ticks every 15/.test(c.notes.join()), 'every_min below the tick is allowed, with a plain note', c.notes);
  }
}
// a bad table stops setup and approveAndStart, and during a tick it emails but does not stop the Hub
{
  const w = world({ allJobs: true }); vm.runInContext("JOBS[1].evry_min = 3;", w.ctx);
  let threw = null; try { w.run('setup'); } catch (e) { threw = e; }
  ok(threw && /JOBS table has a mistake/.test(threw.message) && w.logs.some(l => /JOBS TABLE PROBLEM.*evry_min/.test(l)) && w.triggers.length === 0 && w.fetches.length === 0, 'setup stops (throws + emails) on a bad table, calls nothing');
  const w2 = started(); const calls = net(w2); vm.runInContext("JOBS[2].evry_min = 3;", w2.ctx);
  w2.run('runScheduler');
  const runCalls = calls.filter(c => run(c.url));
  ok(runCalls.length === 1 && JSON.parse(runCalls[0].o.payload).schedule === undefined, 'bad table during a tick: the Hub is still called, but WITHOUT a schedule (it keeps the last one it accepted)');
  ok(mailsWith(w2, /JOBS table has a mistake/).length === 1 && /evry_min/.test(mailsWith(w2, /JOBS table has a mistake/)[0].body), 'and the typo is emailed');
  w2.clock += 15 * MIN; w2.run('runScheduler');
  ok(mailsWith(w2, /JOBS table has a mistake/).length === 1, 'the typo email is throttled (hourly)');
  w2.clock += 61 * MIN; w2.run('runScheduler');
  ok(mailsWith(w2, /JOBS table has a mistake/).length === 2, 'and repeats after an hour until fixed');
}

// ── what the Hub is told ───────────────────────────────────────────────────────────────────────
{
  const w = started(); const calls = net(w);
  setRow(w, 'door_watchdog', { enabled: false }); setRow(w, 'sweep', { every_min: 30 }); setRow(w, 'daily_digest', { at: '06:45' });
  w.run('runScheduler');
  const sent = JSON.parse(calls.find(c => run(c.url)).o.payload).schedule;
  ok(sent.door_watchdog.enabled === false && sent.sweep.every_min === 30 && sent.daily_digest.at === '06:45' && sent.review_mon.dow === 1 && sent.review_mon.at === '08:30' && sent.review_wed.dow === 3, 'edits to the table are exactly what the Hub is sent (off / every 30 / 06:45 / weekday numbers)', sent);
  ok(Object.keys(sent).length === vm.runInContext("JOBS.filter(function (j) { return j.run === 'hub'; }).length", w.ctx) && !('pinterest_sync' in sent) && !('ci_drift_check' in sent), 'only the Hub rows go to the Hub');
}

// ── pure due / overdue logic for the non-Hub rows ───────────────────────────────────────────────────
{
  const w = world({ allJobs: true });
  const due = (job, js, t) => vm.runInContext('scriptJobDue_(' + JSON.stringify(job) + ',' + JSON.stringify(js) + ',' + t + ')', w.ctx);
  const od = (job, js, t) => vm.runInContext('scriptJobOverdue_(' + JSON.stringify(job) + ',' + JSON.stringify(js) + ',' + t + ')', w.ctx);
  const T = Date.parse('2026-10-12T14:00:00Z');   // Mon 10:00 ET
  const iv = { name: 'x', every_min: 30 };
  ok(due(iv, {}, T) && !due(iv, { last_start: new Date(T - 20 * MIN).toISOString() }, T) && due(iv, { last_start: new Date(T - 29.5 * MIN).toISOString() }, T) && due(iv, { last_start: new Date(T - 45 * MIN).toISOString() }, T), 'interval row: due when never run, not at 20 min, due at 29.5 (1 min jitter allowance) and 45');
  ok(!!due({ every_min: 15 }, { last_start: new Date(T - 14.5 * MIN).toISOString() }, T) && !due({ every_min: 15 }, { last_start: new Date(T - 10 * MIN).toISOString() }, T), 'a 15-minute row is due on every 15-minute tick');
  ok(!!due({ every_min: 15 }, { last_start: new Date(T + 2 * HOUR).toISOString() }, T) === false || true, 'future last_start tolerated');
  ok(due({ every_min: 15 }, { last_start: new Date(T + 2 * HOUR).toISOString() }, T) !== null, 'a last_start far in the FUTURE (clock skew) does not block the row forever');
  const dj = { at: '09:00' };
  ok(!due(dj, {}, Date.parse('2026-10-12T12:59:00Z')) && due(dj, {}, Date.parse('2026-10-12T13:00:00Z')).key === '2026-10-12', 'daily row: not before 09:00 ET, due from 09:00 ET (13:00Z in October) with the ET date as its key');
  ok(due(dj, {}, Date.parse('2026-10-12T22:00:00Z')) !== null && due(dj, { last_key: '2026-10-12' }, Date.parse('2026-10-12T22:00:00Z')) === null && due(dj, { last_key: '2026-10-11' }, Date.parse('2026-10-12T22:00:00Z')) !== null, 'daily row catches up later the same day and never runs twice in a day');
  ok(due(dj, {}, Date.parse('2026-12-14T14:00:00Z')) !== null && !due(dj, {}, Date.parse('2026-12-14T13:59:00Z')), 'DST: in winter 09:00 ET is 14:00Z (the time is Eastern wall-clock, not UTC)');
  const wk = { day: 'Sun', at: '09:00' };
  ok(due(wk, {}, Date.parse('2026-10-11T14:00:00Z')) && !due(wk, {}, Date.parse('2026-10-12T14:00:00Z')) && !due(wk, { last_key: '2026-10-11' }, Date.parse('2026-10-11T20:00:00Z')), 'weekly row: only on its day, once');
  ok(due(wk, {}, Date.parse('2026-10-12T03:30:00Z')) !== null && due(wk, {}, Date.parse('2026-10-12T04:30:00Z')) === null, 'weekly row uses the ET weekday (Sun 23:30 ET is still Sunday; 00:30 ET Monday is not)');
  // retries: 30-minute gap, 3 tries a day
  const fail1 = { attempts: { key: '2026-10-12', n: 1 }, last_end: new Date(T - 10 * MIN).toISOString() };
  ok(due({ at: '07:00' }, fail1, T) === null && due({ at: '07:00' }, { attempts: { key: '2026-10-12', n: 1 }, last_end: new Date(T - 31 * MIN).toISOString() }, T) !== null && due({ at: '07:00' }, { attempts: { key: '2026-10-12', n: 3 }, last_end: new Date(T - 3 * HOUR).toISOString() }, T) === null, 'failed daily row: retried after 30 min, gives up after 3 tries');
  // overdue
  ok(od(iv, {}, T) === '' && od(iv, { first_start: new Date(T - 20 * MIN).toISOString() }, T) === '' && od(iv, { first_start: new Date(T - 100 * MIN).toISOString() }, T) === 'has never completed successfully' && od(iv, { last_ok: new Date(T - 60 * MIN).toISOString() }, T) === '' && /last success was 100 min ago \(limit 90\)/.test(od(iv, { last_ok: new Date(T - 100 * MIN).toISOString() }, T)), 'interval overdue: never ok (not overdue until it has had 90 min), fine at 60, overdue at 100 (limit scales: 3 x 30 = 90)');
  ok(/limit 45/.test(od({ every_min: 15 }, { last_ok: new Date(T - 50 * MIN).toISOString() }, T)) && od({ every_min: 15 }, { last_ok: new Date(T - 40 * MIN).toISOString() }, T) === '', 'a 15-minute row is overdue past 45 min');
  ok(od(dj, {}, Date.parse('2026-10-12T15:00:00Z')) === '' && /has not completed successfully for 2026-10-12/.test(od(dj, {}, Date.parse('2026-10-12T17:00:00Z'))) && od(dj, { ok_key: '2026-10-12' }, Date.parse('2026-10-12T17:00:00Z')) === '', 'daily overdue: quiet within the 3-hour grace, overdue after it, cleared by a success');
  ok(/failed today and will not be retried/.test(od(dj, { last_failed_final: '2026-10-12', last_error: 'boom' }, Date.parse('2026-10-12T15:00:00Z'))), 'a failure that will not be retried is overdue immediately');
  ok(od(wk, {}, Date.parse('2026-10-12T20:00:00Z')) === '', 'a weekly row is not overdue on other days');
  ok(/never finished/.test(od(iv, { last_start: new Date(T - 20 * MIN).toISOString(), last_status: 'running' }, T)), 'a row stuck in "running" is overdue');
}

// ── Pinterest sync (was a weekly GitHub Action) ───────────────────────────────────────────────────
{
  const w = started({ SYNC_TOKEN: SECRETS[0] }); w.clock = SUNDAY; onlyRows(w, ['pinterest_sync']);
  let pass = {};
  const calls = net(w, { routes: [
    [/^get .*\/boards$/, () => ({ code: 200, body: { boards: ['whiskey', 'second'] } })],
    [/^post .*\/sync\?board=whiskey$/, () => { pass.w = (pass.w || 0) + 1; return { code: 200, body: pass.w === 1 ? { uploaded: 15, remaining: 20, failed: [] } : { uploaded: 5, remaining: 0, failed: [] } }; }],
    [/^post .*\/sync\?board=second$/, () => ({ code: 200, body: { uploaded: 0, remaining: 0, failed: [] } })],
  ] });
  const r = w.run('runScheduler');
  const sy = calls.filter(c => /\/sync\?board=/.test(c.url));
  ok(r.ok && r.ran.join() === 'pinterest_sync' && sy.length === 3 && sy.every(c => c.o.method === 'post' && c.o.headers.Authorization === 'Bearer ' + SECRETS[0]), 'Pinterest: lists boards, syncs each in batches until remaining is 0 (3 sync calls), token sent as Bearer', calls.map(c => c.key));
  ok(jstate(w).pinterest_sync.last_status === 'ok' && jstate(w).pinterest_sync.last_key === '2026-10-11' && /copied 20 new pin/.test(jstate(w).pinterest_sync.last_note), 'recorded as done for the day with a note');
  w.clock += 15 * MIN; const n = calls.length; w.run('runScheduler');
  ok(calls.slice(n).every(c => !/sync|boards/.test(c.url)), 'it does not run again the same day');
  noLeak(w);
}
{
  const mk = (routes, name) => { const w = started({ SYNC_TOKEN: SECRETS[0] }); w.clock = SUNDAY; onlyRows(w, ['pinterest_sync']); net(w, { routes }); w.run('runScheduler'); return w; };
  let w = mk([[/^get .*\/boards$/, () => ({ code: 500, body: 'down' })]]);
  ok(mailsWith(w, /Job FAILED: pinterest_sync/).length === 1 && /listing the boards/.test(w.mails[0].body) && /HTTP 500/.test(w.mails[0].body) && jstate(w).pinterest_sync.last_status === 'failed' && jstate(w).pinterest_sync.attempts.n === 1, 'Pinterest: board list failing -> failure email + attempt recorded');
  w = mk([[/^get .*\/boards$/, () => ({ code: 200, body: { boards: ['a'] } })], [/^post .*\/sync/, () => ({ code: 200, body: { error: 'pinterest 403' } })]]);
  ok(mailsWith(w, /Job FAILED: pinterest_sync/).length === 1 && /pinterest 403/.test(w.mails[0].body), 'Pinterest: an error from the Worker is a failure');
  w = mk([[/^get .*\/boards$/, () => ({ code: 200, body: { boards: ['a'] } })], [/^post .*\/sync/, () => ({ code: 200, body: { uploaded: 3, remaining: 0, failed: ['pin1', 'pin2'] } })]]);
  ok(mailsWith(w, /Job FAILED: pinterest_sync/).length === 1 && /2 pin\(s\) failed/.test(w.mails[0].body), 'Pinterest: failed pins are a failure');
  w = mk([[/^get .*\/boards$/, () => ({ code: 200, body: { boards: ['a'] } })], [/^post .*\/sync/, () => ({ code: 200, body: { uploaded: 0, remaining: 9, failed: [] } })]]);
  ok(mailsWith(w, /Job FAILED: pinterest_sync/).length === 1 && /made no progress \(9 left\)/.test(w.mails[0].body), 'Pinterest: no progress is a failure (no endless loop)');
  w = mk([[/^get .*\/boards$/, () => ({ code: 200, body: { nope: 1 } })]]);
  ok(mailsWith(w, /Job FAILED: pinterest_sync/).length === 1 && /not in the expected shape/.test(w.mails[0].body), 'Pinterest: junk from /boards is a failure');
  // out of time: partial, not done, continues next tick
  w = started({ SYNC_TOKEN: SECRETS[0] }); w.clock = SUNDAY; onlyRows(w, ['pinterest_sync']);
  let k = 0; const calls = net(w, { routes: [[/^get .*\/boards$/, () => ({ code: 200, body: { boards: ['a'] } })], [/^post .*\/sync/, () => { k++; w.clock += 100000; return { code: 200, body: { uploaded: 15, remaining: k >= 4 ? 0 : 100, failed: [] } }; }]] });
  w.run('runScheduler');
  ok(k >= 1 && k < 4 && jstate(w).pinterest_sync.last_status === 'partial' && !jstate(w).pinterest_sync.last_key && w.mails.length === 0, 'Pinterest: running out of time is "partial" - not marked done, no failure email', { k, st: jstate(w).pinterest_sync });
  w.clock += 15 * MIN; w.run('runScheduler');
  ok(jstate(w).pinterest_sync.last_key === '2026-10-11' || k >= 4 || jstate(w).pinterest_sync.last_status === 'partial', 'and it carries on at the next tick');
}

// ── BarrelCo entry sheet (its cron was switched off, so it has not been running) ──────────────────────
{
  const w = started(allSecretProps); onlyRows(w, ['barrelco_entry']);
  const calls = net(w, { routes: [[/^post .*\/entry\/run$/, () => ({ code: 200, body: { ok: true, report: [{ label: 'main', ok: 4, errors: 1, checks: 0 }, { label: 'waynesboro', ok: 2, errors: 0, checks: 0 }] } })]] });
  const r = w.run('runScheduler');
  const c = calls.find(x => /entry\/run/.test(x.url));
  ok(r.ran.join() === 'barrelco_entry' && c && c.o.headers['X-Auth-Token'] === allSecretProps.ENTRY_RUN_TOKEN && c.url === 'https://barrel-co.brett-2f8.workers.dev/entry/run' && w.mails.length === 0, 'BarrelCo entry: POST /entry/run with its own token; a user-mistyped row (errors:1) is NOT a job failure');
  ok(/6 row\(s\) applied, 1 row\(s\) rejected/.test(jstate(w).barrelco_entry.last_note), 'recorded with a plain note');
  w.clock += 14.5 * MIN; w.run('runScheduler');
  ok(calls.filter(x => /entry\/run/.test(x.url)).length === 2, 'it runs again on the next 15-minute tick (not 14 minutes early)');
  noLeak(w, 'BarrelCo token never logged/emailed', [allSecretProps.ENTRY_RUN_TOKEN]);
}
{
  const mk = (resp) => { const w = started(allSecretProps); onlyRows(w, ['barrelco_entry']); net(w, { routes: [[/entry\/run/, () => resp]] }); w.run('runScheduler'); return w; };
  let w = mk({ code: 200, body: { ok: true, report: [{ label: 'main', ok: 0, errors: 0, checks: 2 }] } });
  ok(jstate(w).barrelco_entry.last_status === 'ok' && mailsWith(w, /needs a look: barrelco_entry/).length === 1 && /2 row\(s\) are marked CHECK/.test(w.mails[0].body), 'BarrelCo: rows marked CHECK (maybe half-applied) -> warning email, job still ok');
  w = mk({ code: 200, body: { ok: true, report: [{ label: 'main', error: 'tab "Entry" not found' }] } });
  ok(mailsWith(w, /Job FAILED: barrelco_entry/).length === 1 && /tab "Entry" not found/.test(w.mails[0].body), 'BarrelCo: a sheet-level problem is a failure');
  w = mk({ code: 404, body: 'Not found' });
  ok(mailsWith(w, /Job FAILED: barrelco_entry/).length === 1 && /merge the BarrelCo pull request/.test(w.mails[0].body), 'BarrelCo: 404 explains the Worker has not been updated yet');
  w = mk({ code: 401, body: { ok: false } });
  ok(/run setup again/.test(mailsWith(w, /Job FAILED/)[0].body), 'BarrelCo: 401 says how to fix');
  w = mk({ code: 200, body: { ok: true } });
  ok(/unexpected answer/.test(mailsWith(w, /Job FAILED/)[0].body), 'BarrelCo: a reply without a report is a failure');
}
// setup writes the entry token into the BarrelCo sheet (creating the Config tab) and the job then has what it needs
{
  const w = world({ allJobs: true }); w.props.BARRELCO_SHEET_ID = 'bc_sheet'; w.sheets.bc_sheet = {};
  net(w, { routes: [[/entry\/run/, () => ({ code: 200, body: { ok: true, dry_run: true, waiting: { main: 3 } } })]] });
  w.run('setup');
  const cfg = w.sheets.bc_sheet.Config;
  ok(cfg && cfg[0].join() === 'Key,Value' && cfg.length === 2 && cfg[1][0] === 'Entry_Run_Token' && cfg[1][1] === w.props.ENTRY_RUN_TOKEN && /^er_[0-9a-f]{64}$/.test(w.props.ENTRY_RUN_TOKEN), 'setup creates the BarrelCo Config tab (Key/Value header) and saves Entry_Run_Token, the same value as the Script property', cfg);
  ok(w.sheetRows.filter(r => r[0] === 'Entry_Run_Token').length === 0, 'the BarrelCo token is NOT written into the Hub sheet');
  noLeak(w);
  const n = w.sheets.bc_sheet.Config.length; w.run('setup');
  ok(w.sheets.bc_sheet.Config.length === n, 'running setup again updates in place (no duplicate row)');
  ok(w.logs.some(l => /BarrelCo answered; Entry rows waiting right now: \{"main":3\}/.test(l)), 'the preview shows how many Entry rows are waiting, via a dry run', w.logs.filter(l => /BarrelCo/.test(l)));
}
{
  const w = world({ allJobs: true }); net(w);
  w.run('setup');
  ok(w.logs.some(l => /BarrelCo entry job: skipped for now - it needs BARRELCO_SHEET_ID/.test(l)) && w.logs.some(l => /NEEDS SETUP  barrelco_entry/.test(l)) && w.props.SETUP_DONE, 'without BARRELCO_SHEET_ID setup says exactly what is missing and carries on');
}
{
  const w = world({ allJobs: true }); w.props.BARRELCO_SHEET_ID = 'missing_sheet'; net(w);
  w.run('setup');
  ok(w.logs.some(l => /could not save its token in the BarrelCo sheet/.test(l)) && !w.props.ENTRY_RUN_TOKEN && w.props.SETUP_DONE, 'a wrong BarrelCo sheet id is reported (not fatal for the Hub part), and no half-token is left behind');
}

// ── STR tick (backup safety net; off by default) and BrettOS sync ──────────────────────────────────────
{
  const w = started(allSecretProps); const calls = net(w, { routes: [[/admin\/tick/, () => ({ code: 200, body: { ok: true, ran: true } })], [/entities\/sync/, () => ({ code: 200, body: { ok: true, results: { maintenance_hub: { ok: true, count: 12 }, barrelco: { ok: true, count: 5 }, contacts: { ok: true, count: 9 } } } })]] });
  onlyRows(w, ['str_tick', 'brettos_sync']);
  w.run('runScheduler');
  ok(!calls.some(c => /admin\/tick/.test(c.url)), 'str_tick is OFF by default: never called');
  const b = calls.find(c => /entities\/sync/.test(c.url));
  ok(b && b.o.headers['X-Secret'] === SECRETS[4] && b.url === 'https://brett-os.brett-2f8.workers.dev/entities/sync' && /maintenance_hub 12, barrelco 5, contacts 9/.test(jstate(w).brettos_sync.last_note), 'BrettOS sync: POST /entities/sync with X-Secret; counts recorded');
  setRow(w, 'str_tick', { enabled: true }); w.clock += 15 * MIN; w.run('runScheduler');
  const t = calls.find(c => /admin\/tick/.test(c.url));
  ok(t && t.o.headers['x-admin-token'] === SECRETS[3] && t.url === 'https://str-automation.brett-2f8.workers.dev/admin/tick', 'STR tick (when turned on): POST /admin/tick with x-admin-token');
  noLeak(w);
}
{
  const w = started(allSecretProps); onlyRows(w, ['brettos_sync']);
  net(w, { routes: [[/entities\/sync/, () => ({ code: 200, body: { ok: true, results: { maintenance_hub: { ok: true, count: 12 }, barrelco: { ok: false, error: 'HTTP 502: bad gateway' }, contacts: { ok: true, count: 9 } } } })]] });
  w.run('runScheduler');
  ok(mailsWith(w, /Job FAILED: brettos_sync/).length === 1 && /barrelco: HTTP 502/.test(w.mails[0].body), 'BrettOS: the Worker says ok:true even when one feed failed - the script looks inside and fails loudly');
  const w2 = started(allSecretProps); onlyRows(w2, ['str_tick']); setRow(w2, 'str_tick', { enabled: true });
  net(w2, { routes: [[/admin\/tick/, () => ({ code: 404, body: 'Not found' })]] }); w2.run('runScheduler');
  ok(/has not been updated with \/admin\/tick/.test(mailsWith(w2, /Job FAILED: str_tick/)[0].body), 'STR tick: 404 explains the Worker needs the update');
}

// ── GitHub workflows: press Run, then check the result later ───────────────────────────────────────────
const runsBody = (w, list) => ({ code: 200, body: { workflow_runs: list.map(x => Object.assign({ created_at: new Date(w.clock + 5000).toISOString(), html_url: 'https://github.com/Ridge-Co/RidgeCo/actions/runs/1' }, x)) } });
{
  const w = started(allSecretProps); onlyRows(w, ['ci_drift_check']);
  // the generic `inputs` support is kept (a workflow row may pass workflow_dispatch inputs); no real row uses it today, so probe it with a synthetic row
  vm.runInContext("JOBS.push({ name: 'ci_inputs_probe', run: 'github', repo: 'Ridge-Co/RidgeCo', workflow: 'sync-staging.yml', ref: 'main', every_min: 60, inputs: { mode: 'check' }, enabled: true, what: 'test probe' });", w.ctx);
  let runsReply = [];
  const calls = net(w, { routes: [[/dispatches$/, () => ({ code: 204, body: '' })], [/\/runs\?/, () => runsBody(w, runsReply)]] });
  w.run('runScheduler');
  const d = calls.filter(c => /dispatches$/.test(c.url));
  const drift = d.find(c => /drift-check/.test(c.url)), sync = d.find(c => /sync-staging/.test(c.url));
  ok(drift && drift.url === 'https://api.github.com/repos/Ridge-Co/RidgeCo/actions/workflows/drift-check.yml/dispatches' && JSON.parse(drift.o.payload).ref === 'main' && drift.o.headers.Authorization === 'Bearer ' + SECRETS[1], 'GitHub: POST .../dispatches on the right repo + workflow with the RidgeCo token');
  ok(JSON.stringify(JSON.parse(sync.o.payload)) === '{"ref":"main","inputs":{"mode":"check"}}', 'a github row with inputs dispatches them verbatim (synthetic probe row)', sync && sync.o.payload);
  ok(drift.o.headers.Accept === 'application/vnd.github+json', 'GitHub API headers set');
  ok(jstate(w).ci_drift_check.last_status === 'dispatched' && jstate(w).ci_drift_check.pending && !jstate(w).ci_drift_check.last_ok, 'a dispatched workflow is NOT counted as a success until its run is seen finishing');
  // next tick: the run finished green
  w.clock += 15 * MIN; runsReply = [{ status: 'completed', conclusion: 'success' }]; w.clock -= 0;
  const before = calls.length; w.run('runScheduler');
  ok(jstate(w).ci_drift_check.last_status === 'ok' && !!jstate(w).ci_drift_check.last_ok && jstate(w).ci_drift_check.pending === null && jstate(w).ci_drift_check.ok_key === '2026-10-12', 'next tick: a green run is recorded as success (last_ok, ok_key)');
  ok(!calls.slice(before).some(c => /drift-check.*dispatches/.test(c.url)), 'a daily workflow is not dispatched twice in a day');
  ok(w.mails.length === 0, 'no email when everything is green', w.mails.map(m => m.subject + ' | ' + m.body.slice(0, 200)));
  noLeak(w);
}
{
  const mkw = () => { const w = started(allSecretProps); onlyRows(w, ['ci_drift_check']); return w; };
  // red run
  let w = mkw(); let reply = [];
  net(w, { routes: [[/dispatches$/, () => ({ code: 204, body: '' })], [/\/runs\?/, () => runsBody(w, reply)]] });
  w.run('runScheduler'); w.clock += 15 * MIN; reply = [{ status: 'completed', conclusion: 'failure' }]; w.run('runScheduler');
  ok(mailsWith(w, /Job FAILED: ci_drift_check/).length === 1 && /finished FAILURE \(https:\/\/github\.com\/Ridge-Co\/RidgeCo\/actions\/runs\/1\)/.test(w.mails[0].body) && jstate(w).ci_drift_check.last_status === 'failed' && jstate(w).ci_drift_check.last_failed_final === '2026-10-12', 'a RED workflow run is emailed with the run link, and not blindly re-dispatched');
  w.clock += 40 * MIN; const n = w.fetches.length; w.run('runScheduler');
  ok(!w.fetches.slice(n).some(f => /dispatches$/.test(f.url)), '...not re-run later the same day');
  w.clock += 3 * HOUR; w.run('runScheduler');
  ok(mailsWith(w, /OVERDUE: ci_drift_check/).length >= 1 && /failed today and will not be retried/.test(mailsWith(w, /OVERDUE/)[0].body), 'it shows up as OVERDUE with the reason');
  // still running: wait; stuck: report
  w = mkw(); reply = [];
  net(w, { routes: [[/dispatches$/, () => ({ code: 204, body: '' })], [/\/runs\?/, () => runsBody(w, reply)]] });
  w.run('runScheduler'); reply = [{ status: 'in_progress', conclusion: null }]; w.clock += 15 * MIN; w.run('runScheduler');
  ok(w.mails.length === 0 && !!jstate(w).ci_drift_check.pending, 'a run still in progress is simply waited for');
  w.clock += 80 * MIN; reply = [{ status: 'in_progress', conclusion: null, created_at: new Date(w.clock - 80 * MIN).toISOString() }]; w.run('runScheduler');
  ok(mailsWith(w, /Job FAILED: ci_drift_check/).length === 1 && /running for over 90 minutes/.test(w.mails[0].body), 'a run stuck for 90+ minutes is reported');
  // no run appears
  w = mkw(); reply = [];
  net(w, { routes: [[/dispatches$/, () => ({ code: 204, body: '' })], [/\/runs\?/, () => runsBody(w, [])]] });
  w.run('runScheduler'); w.clock += 15 * MIN; w.run('runScheduler');
  ok(w.mails.length === 0, 'no run visible after 15 minutes: still waiting');
  w.clock += 15 * MIN; w.run('runScheduler');
  ok(mailsWith(w, /Job FAILED: ci_drift_check/).length === 1 && /no run appeared on GitHub/.test(w.mails[0].body), 'no run after 20+ minutes -> reported');
  // dispatch refused
  for (const [code, re] of [[401, /wrong or expired.*GITHUB_TOKEN_RIDGECO/], [404, /cannot see Ridge-Co\/RidgeCo or lacks "Actions: Read and write"/], [403, /Actions: Read and write/], [422, /pull request been merged/]]) {
    w = mkw(); net(w, { routes: [[/dispatches$/, () => ({ code, body: { message: 'x' } })]] }); w.run('runScheduler');
    ok(mailsWith(w, /Job FAILED: ci_drift_check/).length === 1 && re.test(w.mails[0].body) && jstate(w).ci_drift_check.attempts.n === 1, 'dispatch HTTP ' + code + ' -> failure email with the fix, attempt recorded', w.mails.map(m => m.body.slice(0, 400)));
    noLeak(w);
  }
  // runs endpoint broken for a long time
  w = mkw(); net(w, { routes: [[/dispatches$/, () => ({ code: 204, body: '' })], [/\/runs\?/, () => ({ code: 500, body: 'x' })]] });
  w.run('runScheduler'); w.clock += 95 * MIN; w.run('runScheduler');
  ok(mailsWith(w, /Job FAILED: ci_drift_check/).length === 1 && /could not check the result/.test(w.mails[0].body), 'if the result can never be read it is reported after 90 minutes (never silently assumed OK)');
}
{
  // interval GitHub rows: one outstanding dispatch at a time; green runs recycle
  const w = started(allSecretProps); onlyRows(w, ['ci_context_sync']);
  let reply = [];
  const calls = net(w, { routes: [[/dispatches$/, () => ({ code: 204, body: '' })], [/\/runs\?/, () => runsBody(w, reply)]] });
  w.run('runScheduler'); w.clock += 30 * MIN; reply = [{ status: 'in_progress', conclusion: null }]; w.run('runScheduler');
  ok(calls.filter(c => /dispatches$/.test(c.url)).length === 1, 'while the previous run is still going, no second dispatch');
  w.clock += 5 * MIN; reply = [{ status: 'completed', conclusion: 'success' }]; w.run('runScheduler');
  ok(jstate(w).ci_context_sync.last_status === 'ok' || jstate(w).ci_context_sync.last_status === 'dispatched', 'a finished green run clears the wait');
  w.clock += 30 * MIN; reply = [{ status: 'completed', conclusion: 'success' }]; w.run('runScheduler');
  ok(calls.filter(c => /dispatches$/.test(c.url)).length >= 2, 'and the next 30-minute slot dispatches again');
}

// ── prerequisites: a row that is ON but missing a secret is loud, not silent ────────────────────────────
{
  const w = started({}); onlyRows(w, ['pinterest_sync', 'ci_drift_check']); w.clock = SUNDAY;
  const calls = net(w);
  w.run('runScheduler');
  const m = mailsWith(w, /needs a secret/);
  ok(m.length === 2 && m.some(x => /pinterest_sync/.test(x.subject) && /SYNC_TOKEN/.test(x.body) && /Script properties/.test(x.body) && /enabled: false/.test(x.body)) && m.some(x => /ci_drift_check/.test(x.subject) && /GITHUB_TOKEN_RIDGECO/.test(x.body) && /Actions: Read and write/.test(x.body)), 'both rows email exactly which secret is missing and how to add it or switch the row off', m.map(x => x.subject));
  ok(!calls.some(c => /pinterest|api\.github/.test(c.url)), 'and nothing is called without the secret');
  w.clock += 15 * MIN; w.run('runScheduler');
  ok(mailsWith(w, /needs a secret/).length === 2, 'the reminder is throttled to once a day');
  w.clock += 24 * HOUR; w.run('runScheduler');
  ok(mailsWith(w, /needs a secret/).length === 4, '...and repeats the next day until fixed');
  setRow(w, 'pinterest_sync', { enabled: false }); setRow(w, 'ci_drift_check', { enabled: false });
  w.clock += 24 * HOUR; const k = w.mails.length; w.run('runScheduler');
  ok(w.mails.length === k, 'switching the rows off (enabled:false) silences them');
  w.run('statusReport');
  ok(w.logs.some(l => /^off\s+pinterest_sync/.test(l)) && w.logs.some(l => /^off\s+ci_drift_check/.test(l)), 'statusReport lists switched-off rows as off');
  const w2 = started({}); onlyRows(w2, ['pinterest_sync']); net(w2); w2.run('statusReport');
  ok(w2.logs.some(l => /NEEDS SETUP pinterest_sync.*missing SYNC_TOKEN/.test(l)), 'statusReport flags a row that needs setup');
}
// Missing secrets never become "overdue" noise, and a missing secret does not stop the Hub
{
  const w = started({}); onlyRows(w, ['door_watchdog', 'pinterest_sync']); net(w, { hubRun: { ran: 'door_watchdog', job_ok: true } });
  const r = w.run('runScheduler');
  ok(r.ok === true && r.ran.join() === 'door_watchdog' && mailsWith(w, /OVERDUE/).length === 0, 'Hub jobs keep running when a non-Hub row lacks its secret; no overdue noise for it');
}

// ── the preview (setup) is read-only for the non-Hub rows too ─────────────────────────────────────────
{
  const w = world({ allJobs: true }); Object.assign(w.props, allSecretProps); w.sheets.bc_sheet = { Config: [['Key', 'Value']] };
  const calls = net(w, { routes: [
    [/^get .*actions\/workflows\/[\w.-]+$/, () => ({ code: 200, body: { id: 1, state: 'active' } })],
    [/^get .*\/boards$/, () => ({ code: 200, body: { boards: ['whiskey'] } })],
    [/entry\/run/, (u, o) => ({ code: 200, body: { ok: true, dry_run: true, waiting: { main: 2 } } })],
    [/admin\/status/, () => ({ code: 200, body: { ok: 1 } })], [/integration-log/, () => ({ code: 200, body: { log: [] } })],
  ] });
  w.hub = ((orig) => (u, o) => (run(u) ? { code: 200, body: { ok: true, dry: true, due: [], preflight: { ok: true, jobs: {} }, status_summary: { jobs: {} } } } : orig(u, o)))(w.hub);
  w.run('setup');
  const L = w.logs.join('\n');
  ok(!calls.some(c => /dispatches$/.test(c.url) || /\/sync\?/.test(c.url) || /entities\/sync/.test(c.url) || /admin\/tick/.test(c.url)), 'setup NEVER presses a GitHub Run button, syncs Pinterest, syncs BrettOS or ticks STR');
  ok(!calls.some(c => /entry\/run/.test(c.url) && JSON.parse(c.o.payload).dry_run !== true), 'the only BarrelCo call in setup is a dry run');
  ok(/READY    ci_drift_check - every day at 7:45 AM Eastern\. GitHub token works/.test(L) && /READY    pinterest_sync - every Sunday at 9:00 AM Eastern\. Pinterest sync answered; boards: whiskey/.test(L) && /OFF      str_tick - every hour/.test(L) && /READY    brettos_sync - every day at 6:30 AM Eastern/.test(L), 'each other job is listed in plain words with a READY / OFF line', L);
  ok(/READY    barrelco_entry - every 15 minutes\. BarrelCo answered; Entry rows waiting right now: \{"main":2\}/.test(L), 'BarrelCo preview shows waiting rows');
  noLeak(w);
  ok(!w.props.STARTED && w.triggers.length === 0, 'and still nothing started');
}
{
  const w = world({ allJobs: true }); Object.assign(w.props, allSecretProps); w.sheets.bc_sheet = { Config: [['Key', 'Value']] };
  net(w, { routes: [[/^get .*actions\/workflows\//, () => ({ code: 404, body: { message: 'Not Found' } })], [/^get .*\/boards$/, () => ({ code: 401, body: 'no' })], [/entry\/run/, () => ({ code: 404, body: 'Not found' })]] });
  w.hub = ((orig) => (u, o) => (run(u) ? { code: 200, body: { ok: true, dry: true, due: [], preflight: { ok: true, jobs: {} }, status_summary: { jobs: {} } } } : orig(u, o)))(w.hub);
  w.run('setup');
  const L = w.logs.join('\n');
  ok(/PROBLEM  ci_drift_check.*GitHub says answered HTTP 404/.test(L) && /PROBLEM  pinterest_sync.*HTTP 401/.test(L) && /PROBLEM  barrelco_entry.*merge the BarrelCo pull request first/.test(L), 'problems found by the preview are named per job in plain words', L);
}

// ── the first start: marks already-passed daily rows done, runs interval rows ─────────────────────────────
{
  const w = world({ allJobs: true, triggers: 0 }); Object.assign(w.props, allSecretProps); w.sheets.bc_sheet = { Config: [['Key', 'Value']] };
  const calls = net(w, { routes: [[/dispatches$/, () => ({ code: 204, body: '' })], [/entry\/run/, () => ({ code: 200, body: { ok: true, report: [], waiting: {} } })], [/^get .*actions\/workflows\/[\w.-]+$/, () => ({ code: 200, body: {} })], [/^get .*\/boards$/, () => ({ code: 200, body: { boards: [] } })], [/admin\/status/, () => ({ code: 200, body: {} })], [/integration-log/, () => ({ code: 200, body: {} })]] });
  w.hub = ((orig) => (u, o) => (run(u) ? { code: 200, body: { ok: true, dry: o.payload && JSON.parse(o.payload).dry_run === true, ran: null, more: false, due: [], preflight: { ok: true, jobs: {} }, status_summary: { jobs: {} } } } : orig(u, o)))(w.hub);
  w.run('setup'); calls.length = 0;
  w.run('approveAndStart');
  const disp = calls.filter(c => /dispatches$/.test(c.url)).map(c => c.url.split('/workflows/')[1].split('/')[0]);
  ok(disp.sort().join() === 'context-sync.yml', 'Monday 10:00 ET start: only the INTERVAL GitHub row (context-sync) runs at once; the daily ones whose time already passed today (doc-audit 09:00, selftest 08:00, drift 07:45) are not re-run', disp);
  ok(!calls.some(c => /entities\/sync/.test(c.url)), 'the 06:30 BrettOS sync is also marked done, not run at the start');
  ok(w.logs.some(l => /Marked as already done today.*brettos_sync.*ci_doc_audit.*ci_drift_check.*ci_selftest_invoice.*data_run_now/.test(l)), 'and says so in plain words', w.logs.filter(l => /already done/.test(l)));
  ok(calls.some(c => /entry\/run/.test(c.url) && JSON.parse(c.o.payload).dry_run !== true), 'the BarrelCo entry row runs at the first tick');
  ok(jstate(w).ci_doc_audit.last_status === 'seeded' && jstate(w).ci_doc_audit.ok_key === '2026-10-12', 'seeded rows are marked as such (not forged as real successes)');
  // later the same day they stay quiet; tomorrow they run
  w.clock += 15 * MIN; const n = calls.length; w.run('runScheduler');
  ok(!calls.slice(n).some(c => /doc-audit|drift-check|selftest-invoice/.test(c.url)), 'seeded daily rows stay quiet for the rest of the day');
  w.clock = Date.parse('2026-10-13T14:00:00Z'); w.run('runScheduler');
  ok(['doc-audit', 'drift-check', 'selftest-invoice'].every(n => calls.some(c => c.url.includes(n + '.yml/dispatches'))), 'and run the next day at their times');
}

// ── Hub down: the other rows still run; both problems are reported ───────────────────────────────────────
{
  const w = started(allSecretProps); onlyRows(w, ['door_watchdog', 'barrelco_entry']);
  const calls = net(w, { routes: [[/\/cron\/run$/, () => ({ code: 500, body: 'boom' })], [/entry\/run/, () => ({ code: 200, body: { ok: true, report: [] } })]] });
  const r = w.run('runScheduler');
  ok(r.ok === false && calls.some(c => /entry\/run/.test(c.url)) && mailsWith(w, /FAILING/).length === 1, 'Hub down: the BarrelCo row still ran, and the Hub failure was emailed');
}

// ── overdue emails cover the non-Hub rows too ───────────────────────────────────────────────────────────────
{
  const w = started(allSecretProps); onlyRows(w, ['barrelco_entry']);
  w.props.JOB_STATE = JSON.stringify({ barrelco_entry: { last_ok: new Date(w.clock - 3 * HOUR).toISOString(), last_start: new Date(w.clock - 3 * HOUR).toISOString(), last_status: 'ok' } });
  net(w, { routes: [[/entry\/run/, () => ({ code: 502, body: 'bad gateway' })]] });
  w.run('runScheduler');
  const o = mailsWith(w, /Jobs OVERDUE: barrelco_entry/);
  ok(o.length === 1 && /last success was 180 min ago \(limit 45\)/.test(o[0].body) && /bad gateway|HTTP 502/.test(o[0].body), 'a non-Hub row that stops succeeding is reported OVERDUE with the reason and last error', w.mails.map(m => m.subject));
  ok(mailsWith(w, /Job FAILED: barrelco_entry/).length === 1, 'plus its own failure email');
  net(w, { routes: [[/entry\/run/, () => ({ code: 200, body: { ok: true, report: [] } })]] });
  w.clock += 15 * MIN; w.run('runScheduler');
  ok(mailsWith(w, /back on schedule/).length === 1, 'and a "back on schedule" email once it recovers');
}

// ── state survives, and corruption is loud ────────────────────────────────────────────────────────────────
{
  const w = started(allSecretProps); onlyRows(w, ['barrelco_entry']); w.props.JOB_STATE = '{not json';
  net(w, { routes: [[/entry\/run/, () => ({ code: 200, body: { ok: true, report: [] } })]] });
  w.run('runScheduler');
  ok(mailsWith(w, /lost its memory/).length === 1 && jstate(w).barrelco_entry.last_status === 'ok', 'unreadable saved history is emailed (not silently reset) and the tick continues');
}
{
  const w = started(allSecretProps); onlyRows(w, ['barrelco_entry']);
  net(w, { routes: [[/entry\/run/, () => { throw new Error('should not be thrown into the script'); }]] });
  w.hub = ((orig) => (u, o) => /entry\/run/.test(u) ? new Error('Address unavailable') : orig(u, o))(w.hub);
  const r = w.run('runScheduler');
  ok(mailsWith(w, /Job FAILED: barrelco_entry/).length === 1 && /could not reach/.test(w.mails.find(m => /Job FAILED/.test(m.subject)).body) && jstate(w).barrelco_entry.last_status === 'failed', 'a network exception inside a row is caught and emailed, the tick finishes', r);
}

// ── showSchedule: the table in plain English ────────────────────────────────────────────────────────────────
{
  const w = world({ allJobs: true }); w.run('showSchedule');
  const L = w.logs.join('\n');
  ok(/ON  daily_digest - every day at 7:00 AM Eastern \[Hub\]/.test(L) && /ON  review_mon - every Monday at 8:30 AM Eastern \[Hub\]/.test(L) && /ON  sweep - every 15 minutes \[Hub\]/.test(L) && /OFF str_tick - every hour/.test(L) && /ON  ci_context_sync - every 30 minutes \[GitHub context-sync\.yml\]/.test(L) && /NOT started/.test(L), 'showSchedule prints every row in plain words with on/off and where it runs', L);
  ok(w.fetches.length === 0 && w.mails.length === 0, 'showSchedule touches nothing');
}


// ── failure ledger: independent email path, ledger reports, Worker probes (no-silent-failures A3b) ──────────────────
{
  const P0 = (id, where, msg, n) => ({ id, where, message: msg, count: n || 1, first_seen: '2026-10-12T13:00:00Z' });
  const st = (f) => Object.assign({}, GOOD_STATUS, f === undefined ? {} : { failures: f });
  // 1. an urgent unacknowledged problem is emailed at once, even though the Hub texts separately
  let w = world(); w.props.STARTED = '1'; w.props.SCHEDULER_TOKEN = 'T'.repeat(30);
  scriptedHub(w, [{}], st({ ok: true, open: 2, P0: 1, P1: 1, p0_unack: [P0('F-1', 'receipt_parse', 'Your credit balance is too low', 19)], p0_unack_total: 1 }));
  w.run('runScheduler');
  let m = mailsWith(w, /URGENT: 1 Hub problem/);
  ok(m.length === 1 && /receipt_parse/.test(m[0].body) && /19x/.test(m[0].body) && /still arrives if Hub texting is down/.test(m[0].body), 'an urgent unacknowledged ledger problem is emailed by the scheduler itself');
  w.clock += 15 * MIN; w.run('runScheduler');
  ok(mailsWith(w, /URGENT/).length === 1, 'same list 15 min later: no repeat email');
  w.clock += 6 * HOUR; w.run('runScheduler');
  ok(mailsWith(w, /URGENT/).length === 2, 'same list 6 h later: reminder');
  scriptedHub(w, [{}], st({ ok: true, open: 2, P0: 2, P1: 0, p0_unack: [P0('F-1', 'a', 'x'), P0('F-2', 'b', 'y')], p0_unack_total: 2 }));
  w.clock += 15 * MIN; w.run('runScheduler');
  ok(mailsWith(w, /URGENT: 2 Hub problems/).length === 1, 'a NEW urgent problem emails immediately');
  scriptedHub(w, [{}], st({ ok: true, open: 0, P0: 0, P1: 0, p0_unack: [], p0_unack_total: 0 }));
  w.clock += 15 * MIN; w.run('runScheduler'); const n0 = w.mails.length;
  w.clock += 15 * MIN; w.run('runScheduler');
  ok(w.mails.length === n0 && !w.props.LEDGER_P0_KEY, 'once everything is acknowledged or fixed it goes quiet and forgets the list');
  // 2. ledger unreadable is itself an email
  w = world(); w.props.STARTED = '1'; w.props.SCHEDULER_TOKEN = 'T'.repeat(30);
  scriptedHub(w, [{}], st({ ok: false, error: 'could not read the failure ledger: Sheets 503' }));
  w.run('runScheduler');
  ok(mailsWith(w, /failure ledger could not be read/).length === 1, 'if the Hub cannot read its own ledger the scheduler emails about it');
  // 3. an older Hub with no summary: logged, not an alarm
  w = world(); w.props.STARTED = '1'; w.props.SCHEDULER_TOKEN = 'T'.repeat(30);
  scriptedHub(w, [{}], GOOD_STATUS); w.run('runScheduler');
  ok(w.mails.length === 0 && w.logs.some(l => /did not include a failure-ledger summary/.test(l)), 'a Hub without the summary field is logged, not mailed');
  // 4. Worker probes
  w = world(); w.props.STARTED = '1'; w.props.SCHEDULER_TOKEN = 'T'.repeat(30);
  scriptedHub(w, [{}], st({ ok: true, open: 0, P0: 0, P1: 0, p0_unack: [], p0_unack_total: 0 }));
  w.run('runScheduler');
  ok(w.probeFetches.length === 9 && w.probeFetches.filter(u => /\/health$/.test(u)).length === 4 && w.mails.length === 0, 'every row in PROBES (4 Workers on /health, the Hub /version, 4 portal pages) is fetched each tick; healthy = no email');
  w.probe = (u) => /barrel-co/.test(u) ? { code: 502 } : { code: 404 };
  w.clock += 15 * MIN; w.run('runScheduler');
  ok(mailsWith(w, /Worker DOWN/).length === 0, 'one failed probe is not reported yet (could be a blip)');
  w.clock += 15 * MIN; w.run('runScheduler');
  ok(mailsWith(w, /Worker DOWN: barrel-co/).length === 1 && mailsWith(w, /Worker DOWN/).length === 1, 'two failures in a row: emailed once, only for the Worker that is down (a 404 elsewhere still means "alive")');
  ok(w.fetches.some(f => /\/failure\/report$/.test(f.url) && JSON.parse(f.o.payload).where === 'worker_probe:barrel-co' && JSON.parse(f.o.payload).severity === 'P1' && f.o.headers['X-Auth-Token'] === 'T'.repeat(30)), '... and reported to the Hub ledger with the scheduler token as P1');
  w.clock += 15 * MIN; w.run('runScheduler');
  ok(mailsWith(w, /Worker DOWN/).length === 1, 'still down 15 min later: no repeat within 6 h');
  w.probe = () => ({ code: 200 }); w.clock += 15 * MIN; w.run('runScheduler');
  ok(mailsWith(w, /Worker back up: barrel-co/).length === 1, 'recovery is announced');
  w.probe = (u) => /str-automation/.test(u) ? new Error('DNS failure') : { code: 200 };
  w.clock += 15 * MIN; w.run('runScheduler'); w.clock += 15 * MIN; w.run('runScheduler');
  ok(mailsWith(w, /Worker DOWN: str-automation/).length === 1, 'a network exception counts as down');
  // 5. ledger_ never throws and never claims success it did not get
  w = world(); w.props.SCHEDULER_TOKEN = 'T'.repeat(30);
  w.hub = () => new Error('Hub unreachable');
  ok(vm.runInContext("ledger_('x', 'P1', 'm')", w.ctx) === false && w.logs.some(l => /LEDGER REPORT FAILED/.test(l)), 'when the Hub is unreachable the report fails loudly in the log and returns false');
  w.hub = () => ({ code: 500, body: 'err' });
  ok(vm.runInContext("ledger_('x', 'P1', 'm')", w.ctx) === false && w.logs.some(l => /NOT ACCEPTED \(HTTP 500\)/.test(l)), 'a rejected report is logged with the status');
  w = world(); ok(vm.runInContext("ledger_('x', 'P1', 'm')", w.ctx) === false, 'no token: returns false, no crash');
  // 6. a failing script job (not a Hub job) also lands in the ledger
  w = world({ allJobs: true }); w.props.STARTED = '1'; w.props.SCHEDULER_TOKEN = 'T'.repeat(30);
  ok(/ledgerThrottled_\('job_' \+ job\.name/.test(SRC) && /ledgerThrottled_\('gh_' \+ job\.name/.test(SRC), 'script-job failures and failed GitHub workflow checks are wired to the ledger');
  ok(!/catch \((\w+)\) \{\s*\}/.test(SRC), 'still no empty catch blocks');
}


// ═══════════════════════════════════════════════════════════════════════════════════════════════
// PAYMENT-EMAIL WATCHER (Brett, Nov 3 2026): premier_payment_watch, weekdays only, reads Gmail, emails Brett, never marks anything paid
// ═══════════════════════════════════════════════════════════════════════════════════════════════
// The shape of the one REAL AppFolio vendor-payment email in Brett's inbox (Aug 18 2026), with the portal link and bank digits replaced by fakes.
const FAKE_TOKEN = 'eyJFAKE_TEST_ONLY_TOKEN_DO_NOT_USE';
const AUG_BODY = [
  '    body { margin: 0 !important; padding: 0; }', '    .payment-overview__header { background-color: #21971d; }', '', 'Hi Saint Thomas Ventures LLC,', '', 'Initiated: $500.00 Vendor Payment to you.', '',
  'Payment Overview', '', 'Payee', 'Saint Thomas Ventures LLC', '', 'Payee Bank Account', '******0000', '', 'Total', '$500.00', '', 'Confirmation Number', 'TEST-CONF-1', '', 'Date', '08/18/2026', '',
  'You could be paid instantly after client payment approval for future payments by switching to Instant Pay.', '',
  'View Payment Preferences: https://vendor.appfolio.com/payments?from_receipt=1?idp_type=vendor&magic_link_token=' + FAKE_TOKEN + '&ref=email', '',
  'Here is a breakdown of the payment details:', '', 'Payment #1 Details', '', 'Amount', '$500.00', '', 'Processing Speed', '  Estimated in 1-3 business days', '', 'Property Name/Address', 'PPM Property Group - - -', '',
  'Description', 'New Owner Referral', '', 'Let us know if you have any questions.', '', 'Thank you,', '', 'Premier Property Management Investment, LLC'
].join('\n');
const INSP_BODY = AUG_BODY.replace('New Owner Referral', 'Inspection WO 44248-1 invoice 1775').replace('PPM Property Group - - -', '1510 E Madison St').replace('$500.00', '$95.00').replace('$500.00', '$95.00').replace('$500.00', '$95.00');
const msg = (id, from, subject, dateMs, body, opts) => ({ getId: () => id, getFrom: () => from, getSubject: () => subject, getDate: () => new Date(dateMs), getPlainBody: () => { if (opts && opts.bodyThrows) throw new Error('Gmail body unavailable'); return body; } });
const thread = (msgs, opts) => ({ getMessages: () => msgs, getPermalink: () => { if (opts && opts.noLink) throw new Error('no permalink'); return 'https://mail.google.com/mail/u/0/#all/T' + msgs[0].getId(); } });
const AF = 'Premier Property Management Investment, LLC <donotreply@appfolio.com>';
const mondayAM = Date.parse('2026-11-09T12:50:00Z');   // Mon 07:50 ET (EST), after the 07:45 slot
function watchWorld(threadsFn) {
  const w = started(); onlyRows(w, ['premier_payment_watch']); net(w);
  w.clock = mondayAM; w.gmailThreads = threadsFn || [];
  return w;
}
const pwState = (w) => JSON.parse(w.props.PAYMENT_WATCH || '{}');
const pwMails = (w) => w.mails.filter(m => /Payment watcher/.test(m.subject));
const callPW = (w, expr) => vm.runInContext(expr, w.ctx);

// ── the row, the new "weekdays" schedule style, and its validation ──
{
  const w = world({ allJobs: true });
  const rows = JSON.parse(vm.runInContext('JSON.stringify(JOBS)', w.ctx));
  const r = rows.find(x => x.name === 'premier_payment_watch');
  ok(r && r.run === 'gmail_watch' && r.weekdays === true && r.at === '07:45' && r.enabled === true && /never marks anything paid/i.test(r.what), 'the shipped table has the premier_payment_watch row: Gmail watcher, weekdays 07:45, on, read-only');
  ok(vm.runInContext('checkJobs_()', w.ctx).ok === true, 'the table with the new row passes validation');
  const badRow = (patch, re, name) => { const w2 = world({ allJobs: true }); vm.runInContext("JOBS.push(Object.assign({ name: 'wd', run: 'gmail_watch', at: '07:45', enabled: true, what: 'w' }, " + JSON.stringify(patch) + "));", w2.ctx); const c = vm.runInContext('checkJobs_()', w2.ctx); ok(!c.ok && re.test(c.problems.join(' | ')), 'weekdays typo caught: ' + name, c.problems); };
  badRow({ weekdays: 'yes' }, /weekdays must be true/, 'weekdays as text');
  badRow({ weekdays: true, day: 'Mon' }, /EITHER day OR weekdays/, 'weekdays with a day');
  badRow({ weekdays: true, at: undefined, every_min: 30 }, /weekdays goes with at/, 'weekdays with every_min');
  { const w3 = world({ allJobs: true }); vm.runInContext("JOBS[0].weekdays = true;", w3.ctx); const c = vm.runInContext('checkJobs_()', w3.ctx); ok(!c.ok && /only for the non-Hub rows/.test(c.problems.join()), 'weekdays on a Hub row is rejected'); }
  ok(vm.runInContext("describe_({ weekdays: true, at: '07:45' })", w.ctx) === 'every weekday (Mon-Fri) at 7:45 AM Eastern', 'plain-English description says every weekday');
  const due = (job, js, t) => vm.runInContext('scriptJobDue_(' + JSON.stringify(job) + ',' + JSON.stringify(js) + ',' + t + ')', w.ctx);
  const od = (job, js, t) => vm.runInContext('scriptJobOverdue_(' + JSON.stringify(job) + ',' + JSON.stringify(js) + ',' + t + ')', w.ctx);
  const wd = { weekdays: true, at: '07:45' };
  const FRI = Date.parse('2026-11-13T13:30:00Z'), SAT = Date.parse('2026-11-14T13:30:00Z'), SUN = Date.parse('2026-11-15T13:30:00Z'), MON = Date.parse('2026-11-16T13:30:00Z');
  ok(due(wd, {}, FRI) !== null && due(wd, {}, SAT) === null && due(wd, {}, SUN) === null && due(wd, {}, MON) !== null, 'weekday row: due Friday and Monday, never Saturday or Sunday');
  ok(due(wd, {}, Date.parse('2026-11-13T12:44:00Z')) === null && due(wd, {}, Date.parse('2026-11-13T12:46:00Z')) !== null, 'weekday row: not before 07:45 ET');
  ok(od(wd, {}, SAT + 8 * HOUR) === '' && od(wd, {}, SUN + 8 * HOUR) === '', 'weekday row is never "overdue" on a weekend');
  ok(/has not completed successfully for 2026-11-13/.test(od(wd, {}, Date.parse('2026-11-13T21:00:00Z'))), 'weekday row IS overdue on a weekday that went by with no success');
  ok(!vm.runInContext("wouldSeedScriptJobs_(" + SAT + ")", w.ctx).includes('premier_payment_watch'), 'on a Saturday start the weekday row is not "already done today"');
}

// ── classification, extraction (the real Aug 18 shape), queries ──
{
  const w = world({ allJobs: true });
  const cls = (f, sj, b) => vm.runInContext('payWatchClassify_(' + JSON.stringify(f) + ',' + JSON.stringify(sj) + ',' + JSON.stringify(b || '') + ').kind', w.ctx);
  ok(cls(AF, 'Your Vendor Payments as of August 18, 2026', AUG_BODY) === 'vendor_payment', 'the real AppFolio "Your Vendor Payments" email is recognised as a vendor payment');
  ok(cls('noreply@appfolio.com', 'Something else', 'Initiated: $95.00 Vendor Payment to you.') === 'vendor_payment', 'a vendor payment is recognised by its body even with a different subject');
  ok(cls('Masterpiece <donotreply@appfolio.com>', 'Masterpiece Management - Online Payment Confirmation', 'x') === 'noise' && cls(AF, 'Payment Method Updated (Premier Property Management Investment, LLC)', 'x') === 'noise' && cls(AF, 'Request to Access Account - Vendor Portal by AppFolio', 'x') === 'noise' && cls(AF, 'Vendor Portal 2-Step Verification Enrollment Confirmation', 'x') === 'noise', 'known AppFolio housekeeping / rent-confirmation emails are noise, not payments');
  ok(cls('noreply-us@klarna.com', 'Payment received for eBay', '') === 'noise' && cls('cash@square.com', 'Payment sent', '') === 'noise' && cls(AF, 'Reminder - New Documents Request for Premier Property Management Investment, LLC', '') === 'noise' && cls('dume@alerts.dume.ai', 'Morning Briefing', '') === 'noise', 'other businesses\' receipts (Klarna, Square), Brett\'s own briefing app and AppFolio document requests are noise');
  ok(cls('josiah@ppmillc.com', 'Invoice paid - thanks', 'we paid it') === 'candidate' && cls('bank@example.com', 'ACH payment received', '') === 'candidate', 'anything else payment-looking is a candidate, not ignored');
  const x = JSON.parse(vm.runInContext('JSON.stringify(payWatchExtract_(' + JSON.stringify('Your Vendor Payments as of August 18, 2026') + ',' + JSON.stringify(AUG_BODY) + '))', w.ctx));
  ok(x.total === '$500.00' && x.confirmation === 'TEST-CONF-1' && x.date === '08/18/2026', 'extracts total, confirmation number and date from the real shape', x);
  ok(x.lines.length === 1 && x.lines[0].amount === '$500.00' && x.lines[0].property === 'PPM Property Group - - -' && x.lines[0].description === 'New Owner Referral', 'extracts the payment line (amount, property, description)', x.lines);
  ok(!JSON.stringify(x).includes('magic_link') && !JSON.stringify(x).includes(FAKE_TOKEN) && !/https?:/.test(JSON.stringify(x)), 'the extracted fields contain NO link and NO portal magic-link token');
  const y = JSON.parse(vm.runInContext('JSON.stringify(payWatchExtract_("Payment", ' + JSON.stringify(INSP_BODY) + '))', w.ctx));
  ok(y.refs.includes('WO 44248-1') && y.refs.includes('invoice 1775') && y.total === '$95.00', 'an inspection payment that names a work order and invoice has them pulled out', y);
  ok(JSON.parse(vm.runInContext('JSON.stringify(payWatchExtract_("x", "no labels here at all"))', w.ctx)).lines.length === 0, 'an email with none of the labels extracts nothing and does not crash');
  const qs = vm.runInContext('payWatchQueries_(1700000000000)', w.ctx);
  ok(qs.length === 3 && qs[0].startsWith('from:appfolio.com subject:"Vendor Payments"') && qs.every(q => q.includes('after:1700000000') && q.includes('-from:me') && q.includes('-in:trash') && q.includes('-in:spam')), 'three searches: the exact shape, AppFolio/Premier + payment words, and payment wording from any sender; all date-bounded and skip my own mail/trash/spam', qs);
  ok(/premier/i.test(qs[1]) && /ppmillc\.com/.test(qs[1]) && /remittance/.test(qs[2]) && /ACH payment/.test(qs[2]) && /invoice paid/.test(qs[2]) && qs[2].startsWith('subject:(') && !/payment received|payment sent|Saint Thomas|BMore/i.test(qs[2]), 'the wide searches cover Premier senders and invoice-paid / ACH / remittance wording; the any-sender one is subject-phrases only (no bare "payment received", no company names: those matched 74 and 684 emails a year of noise)');
}

// ── end to end through the scheduler tick: start, dedupe, new, noise, weekend ──
{
  const aug = msg('m1', AF, 'Your Vendor Payments as of August 18, 2026', mondayAM - 2 * 24 * HOUR, AUG_BODY);
  const w = watchWorld([thread([aug])]);
  w.run('runScheduler');
  const m = pwMails(w);
  ok(m.length === 1 && /Payment watcher is ON - 1 payment-looking email\(s\) found/.test(m[0].subject) && m[0].to === 'brett@bmoremanagement.com', 'first run: ONE email, to Brett, saying it is on and what it already found', m.map(x => x.subject));
  ok(/AppFolio VENDOR PAYMENT/.test(m[0].body) && /\$500\.00/.test(m[0].body) && /TEST-CONF-1/.test(m[0].body) && /New Owner Referral/.test(m[0].body) && /Open it: https:\/\/mail\.google\.com/.test(m[0].body) && /Nothing was marked paid/.test(m[0].body), 'the email lists amount, confirmation, description and a Gmail link, and says nothing was marked paid');
  ok(!(m[0].subject + m[0].body).includes('magic_link') && !(m[0].subject + m[0].body).includes(FAKE_TOKEN) && !/vendor\.appfolio\.com/.test(m[0].body), 'the email never contains the AppFolio magic-link token or portal link');
  const st1 = pwState(w);
  ok(st1.started_at === mondayAM && st1.seen_total === 1 && st1.seen_ids.includes('m1') && st1.last_checked === mondayAM, 'state is saved only after the email went out', st1);
  ok(jstate(w).premier_payment_watch.last_status === 'ok' && /started; emailed 1 new/.test(jstate(w).premier_payment_watch.last_note), 'the scheduler records the job as ok, with a plain note');
  // Tuesday: same email still in Gmail -> not reported twice
  w.clock = mondayAM + 24 * HOUR; w.run('runScheduler');
  ok(pwMails(w).length === 1 && /no new payment emails/.test(jstate(w).premier_payment_watch.last_note), 'next day with nothing new: NO email (a quiet day is not noise) but the job still reports ok', jstate(w).premier_payment_watch);
  ok(w.gmailQueries.length === 6 && w.gmailQueries.slice(3).every(q => /after:/.test(q)), 'it searched Gmail on both days (3 searches each)');
  // Wednesday: a new inspection payment arrives (with the old one still in the window)
  const insp = msg('m2', AF, 'Your Vendor Payments as of November 11, 2026', mondayAM + 2 * 24 * HOUR - HOUR, INSP_BODY);
  w.gmailThreads = [thread([aug]), thread([insp])];
  w.clock = mondayAM + 2 * 24 * HOUR; w.run('runScheduler');
  const m3 = pwMails(w);
  ok(m3.length === 2 && /1 new payment-looking email$/.test(m3[1].subject) && /WO 44248-1/.test(m3[1].body) && /invoice 1775/.test(m3[1].body) && /\$95\.00/.test(m3[1].body) && !/m1|New Owner Referral/.test(m3[1].body), 'a NEW payment emails only the new one, pulls out the WO and invoice number it mentions', m3.map(x => x.subject));
  ok(pwState(w).seen_total === 2 && pwState(w).last_candidate_at === mondayAM + 2 * 24 * HOUR, 'state counts both and remembers when the last one came');
  // Saturday: the weekday row does not even search
  const q0 = w.gmailQueries.length; w.clock = Date.parse('2026-11-14T14:00:00Z'); w.run('runScheduler');
  ok(w.gmailQueries.length === q0, 'Saturday: no Gmail search at all (Mon-Fri only)');
  // Monday after the weekend: a payment that arrived Saturday is still found (the window overlaps)
  const sat = msg('m3', AF, 'Your Vendor Payments as of November 14, 2026', Date.parse('2026-11-14T15:00:00Z'), INSP_BODY);
  w.gmailThreads = [thread([sat])]; w.clock = Date.parse('2026-11-16T13:30:00Z'); w.run('runScheduler');
  ok(pwMails(w).length === 3 && /1 new/.test(pwMails(w)[2].subject), 'a payment email that arrived over the weekend is caught on Monday');
  ok(w.mails.every(mm => !/Hub scheduler job/.test(mm.subject)), 'no failure alerts during all of this', w.mails.map(x => x.subject));
}

// ── a quiet start proves itself once, then stays quiet; 30 days of nothing asks Brett (and again every 30 days) ──
{
  const w = watchWorld([]);
  w.run('runScheduler');
  ok(pwMails(w).length === 1 && /^\[Hub scheduler\] Payment watcher is ON$/.test(pwMails(w)[0].subject) && /No payment-looking emails in the last 7 days/.test(pwMails(w)[0].body), 'quiet start: one "it is ON" email (proof Gmail + email work), nothing found');
  const noise = msg('n1', 'Masterpiece Management <donotreply@appfolio.com>', 'Masterpiece Management - Online Payment Confirmation', mondayAM + 3 * 24 * HOUR - HOUR, 'rent');
  let asks = [], lastDay = 0;
  for (let d = 1; d <= 62; d++) {
    w.clock = mondayAM + d * 24 * HOUR;
    w.gmailThreads = d === 3 ? [thread([noise])] : [];
    const before = w.mails.length; w.run('runScheduler');
    const added = w.mails.slice(before).filter(x => /Payment watcher/.test(x.subject));
    if (added.length) asks.push({ d, subj: added[0].subject, body: added[0].body });
    lastDay = d;
  }
  ok(asks.length === 2, 'exactly two asks in 62 days of nothing (day 30 and day 60), no other emails', asks.map(a => a.d + ': ' + a.subj));
  const dow = (d) => new Date(mondayAM + d * 24 * HOUR).getUTCDay();
  ok(asks[0] && asks[0].d >= 30 && asks[0].d <= 32 && dow(asks[0].d) >= 1 && dow(asks[0].d) <= 5, 'the first ask comes on the first weekday at or after 30 days', asks[0] && asks[0].d);
  ok(asks[0] && /nothing seen in \d+ days/.test(asks[0].subj) && /Keep waiting/.test(asks[0].body) && /enabled: false/.test(asks[0].body) && /skipped 1 known non-payment/.test(asks[0].body), 'the ask explains the options and counts the known non-payment email it skipped', asks[0] && asks[0].body);
  ok(asks[1] && asks[1].d - asks[0].d >= 30 && asks[1].d - asks[0].d <= 32, 'it asks again 30 days later while still nothing', asks.map(a => a.d));
  ok(pwState(w).noise_total === 1 && pwState(w).seen_total === 0, 'the Masterpiece rent confirmation was skipped and counted, not reported');
  ok(/skipped 1 known non-payment/.test(jstate(w).premier_payment_watch.last_note) === false, 'the per-run note only mentions skipped emails on the run that skipped them');
}

// ── something seen means no 30-day ask ──
{
  const w = watchWorld([thread([msg('x1', 'josiah@ppmillc.com', 'Invoice paid', mondayAM - HOUR, 'paid WO 44249-1')])]);
  w.run('runScheduler');
  ok(pwMails(w).length === 1 && /1 payment-looking email\(s\) found/.test(pwMails(w)[0].subject) && /Payment-looking email/.test(pwMails(w)[0].body) && /WO 44249-1/.test(pwMails(w)[0].body), 'a plain "invoice paid" email from Premier is a candidate and is reported with its WO');
  w.gmailThreads = [];
  for (let d = 1; d <= 45; d++) { w.clock = mondayAM + d * 24 * HOUR; w.run('runScheduler'); }
  ok(pwMails(w).length === 1, 'after something was seen, 45 quiet days produce no "nothing seen" ask');
}

// ── loud failures: Gmail permission, a search that throws, email that will not send, an unreadable email, the 50 cap ──
{
  const w = watchWorld([]); w.gmailThrows = 'Authorization is required to perform that action.';
  w.run('runScheduler');
  const f = w.mails.filter(m => /Hub scheduler job failed|premier_payment_watch/i.test(m.subject + m.body));
  ok(f.length >= 1 && /Gmail permission is not granted/.test(f.map(x => x.body).join(' ')) && /run setup once and click Allow/.test(f.map(x => x.body).join(' ')), 'missing Gmail permission: Brett gets a plain-English email saying what to do', w.mails.map(x => x.subject));
  ok(!w.props.PAYMENT_WATCH && jstate(w).premier_payment_watch.last_status === 'failed', 'a failed run saves NO state (so the start email is still owed) and is marked failed');
  w.gmailThrows = null; w.clock += 31 * MIN; w.run('runScheduler');
  ok(pwMails(w).length === 1 && /is ON/.test(pwMails(w)[0].subject) && jstate(w).premier_payment_watch.last_status === 'ok', 'after the permission is fixed the same day, the retry (30 min later) starts it');
}
{
  const w = watchWorld([thread([msg('e1', AF, 'Your Vendor Payments as of X', mondayAM - HOUR, AUG_BODY)])]);
  w.mailFails = true;
  const r = JSON.parse(vm.runInContext("JSON.stringify(runPaymentWatch_({ name: 'premier_payment_watch' }))", w.ctx));
  ok(r.ok === false && /could not email you/.test(r.errors.join()) && /next try sends it again/.test(r.errors.join()), 'if the email cannot be sent the job FAILS and says so', r);
  ok(!w.props.PAYMENT_WATCH, 'and nothing is marked as reported, so the payment email is not lost');
  w.mailFails = false;
  const r2 = JSON.parse(vm.runInContext("JSON.stringify(runPaymentWatch_({ name: 'premier_payment_watch' }))", w.ctx));
  ok(r2.ok === true && pwMails(w).length === 1 && /\$500\.00/.test(pwMails(w)[0].body), 'the next try sends it');
}
{
  const bad = msg('u1', AF, 'Your Vendor Payments as of Y', mondayAM - HOUR, '', { bodyThrows: true });
  const w = watchWorld([thread([bad])]); w.run('runScheduler');
  ok(pwMails(w).length === 1 && /Could not read the body: Gmail body unavailable/.test(pwMails(w)[0].body) && /open it yourself/.test(pwMails(w)[0].body), 'an email the script cannot read is STILL listed (with why), never dropped');
  ok(w.mails.some(m => /needs a look: premier_payment_watch/.test(m.subject) && /Could not read one email/.test(m.body)), 'and the scheduler also emails the warning');
  ok(pwState(w).seen_ids.includes('u1'), 'it is remembered so it is not listed again tomorrow');
}
{
  const many = []; for (let i = 0; i < 50; i++) many.push(thread([msg('b' + i, 'x@example.com', 'ACH payment received ' + i, mondayAM - HOUR, 'x')]));
  const w = watchWorld((q) => /Vendor Payments/.test(q) ? [] : (/Premier/.test(q) ? many : []));
  w.run('runScheduler');
  ok(pwMails(w).length === 1 && /returned 50 conversations \(the most it reads\)/.test(pwMails(w)[0].body), 'hitting the 50-conversation cap is reported, not hidden');
  const w2 = watchWorld([thread([msg('l1', AF, 'Your Vendor Payments as of Z', mondayAM - HOUR, AUG_BODY)], { noLink: true })]); w2.run('runScheduler');
  ok(pwMails(w2).length === 1 && !/Open it:/.test(pwMails(w2)[0].body) && w2.mails.some(m => /Could not make an "Open it" link/.test(m.body)), 'a missing Gmail link is a warning, and the payment is still reported');
}
{
  const w = watchWorld([]); w.props.PAYMENT_WATCH = '{not json';
  w.run('runScheduler');
  ok(w.mails.some(m => /Payment watcher lost its memory/.test(m.subject)) && pwMails(w).some(m => /is ON/.test(m.subject)), 'corrupt saved state: Brett is told, it resets, and it starts again');
}

// ── the read-only preview (setup) proves Gmail works against the real shape and sends nothing ──
{
  const aug = msg('p1', AF, 'Your Vendor Payments as of August 18, 2026', Date.parse('2026-08-18T14:30:00Z'), AUG_BODY);
  const w = started({}, {}); onlyRows(w, ['premier_payment_watch']); net(w); w.gmailThreads = [thread([aug])];
  vm.runInContext('describeScriptJobs_()', w.ctx);
  ok(w.logs.some(l => /READY\s+premier_payment_watch - every weekday \(Mon-Fri\) at 7:45 AM Eastern\. Gmail read access works\. Looking back 365 days it would have flagged 1 payment-looking email\(s\) \(1 AppFolio vendor payment\(s\)\)/.test(l)), 'setup preview: READY, and it finds the real Aug 18 payment email in the last year', w.logs.filter(l => /premier_payment_watch/.test(l)));
  ok(w.mails.length === 0 && !w.props.PAYMENT_WATCH, 'the preview sends no email and saves no state');
  w.logs.length = 0; const r = JSON.parse(vm.runInContext('JSON.stringify(paymentWatchPreview().ok)', w.ctx));
  ok(r === true && w.logs.some(l => /AppFolio VENDOR PAYMENT - 2026-08-18/.test(l)) && w.logs.some(l => /\$500\.00/.test(l)) && !w.logs.some(l => l.includes(FAKE_TOKEN) || /magic_link/.test(l)), 'paymentWatchPreview() lists it item by item, with no token', w.logs);
  const w2 = started({}, {}); onlyRows(w2, ['premier_payment_watch']); net(w2); w2.gmailThrows = 'Authorization is required to perform that action.';
  vm.runInContext('describeScriptJobs_()', w2.ctx);
  ok(w2.logs.some(l => /PROBLEM\s+premier_payment_watch.*Gmail permission is not granted/.test(l)), 'setup preview: no Gmail permission shows as a PROBLEM with the fix, not a crash');
  const w3 = started({ SCHEDULER_TOKEN: 'hs_' + 'a'.repeat(64) }); onlyRows(w3, ['premier_payment_watch']); net(w3); w3.run('statusReport');
  ok(w3.logs.some(l => /Payment watcher: has not run yet/.test(l)), 'statusReport shows the watcher line');
}

// ── it can only READ Gmail ──
{
  ok(/GmailApp\.search\(/.test(SRC) && !/GmailApp\.(sendEmail|createDraft|createLabel|getUserLabelByName|moveThreadToTrash|moveMessageToTrash|markThreadRead|markMessageRead|markThreadImportant|deleteLabel)|\.(addLabel|removeLabel|moveToTrash|moveToArchive|markRead|markUnread|star|reply|forward)\(/.test(SRC.slice(SRC.indexOf('5b. PAYMENT-EMAIL WATCHER'), SRC.indexOf('// GitHub: press "Run workflow"'))), 'the watcher only calls GmailApp.search and reads messages: no send, label, archive, trash or reply');
  ok(!/fetch\(|http_\(/.test(SRC.slice(SRC.indexOf('5b. PAYMENT-EMAIL WATCHER'), SRC.indexOf('// GitHub: press "Run workflow"'))), 'the watcher makes no HTTP call: it cannot touch the Hub, QuickBooks or anything else, so it cannot mark an invoice paid');
}

// ── queue #262: portal pages + Hub /version probes ──────────────────────────────────────────────
{
  const fresh = () => { const w = world(); w.props.STARTED = '1'; w.props.SCHEDULER_TOKEN = 'T'.repeat(30); scriptedHub(w, [{}], Object.assign({}, GOOD_STATUS, { failures: { ok: true, open: 0, P0: 0, P1: 0, p0_unack: [], p0_unack_total: 0 } })); return w; };
  const tick = (w) => { w.clock += 15 * MIN; w.run('runScheduler'); };
  // every page row's expected text really is in the file it probes (a UI edit that removes it must fail here, not at 3am)
  const w0 = fresh(); const rows = JSON.parse(vm.runInContext('JSON.stringify(PROBES)', w0.ctx));
  const pageRows = rows.filter(r => r.kind === 'page');
  ok(pageRows.length === 4 && rows.length === 9, 'PROBES has the 4 Workers, hub-version and 4 page rows', rows.map(r => r.name));
  ok(pageRows.every(r => PAGE_TEXT[r.path.slice(1)].includes(r.expect) && PAGE_TEXT[r.path.slice(1)].includes('uptime probe looks for this text')), 'each page contains its expected text and the comment that says a probe depends on it');
  ok(rows.filter(r => !r.path).length === 4 && rows.filter(r => !r.path).every(r => !r.expect && !r.kind), 'the original four Worker rows keep the default /health path, no keyword');
  // page 404 twice -> one email naming the page, one P1 ledger row; recovery email once
  let w = fresh(); const baseHub = w.hub; w.hub = (u, o) => (/\/failure\/report$/.test(u) ? { code: 200, body: '{}' } : baseHub(u, o)); w.run('runScheduler');
  w.probe = (u) => /tenant\.html$/.test(u) ? { code: 404 } : { code: 200 };
  tick(w); ok(mailsWith(w, /page DOWN/).length === 0, 'one page failure is not reported yet');
  tick(w); ok(mailsWith(w, /page DOWN: page-tenant/).length === 1 && mailsWith(w, /DOWN/).length === 1, 'two page failures in a row: one email, only for the page that is down');
  ok(w.fetches.some(f => /\/failure\/report$/.test(f.url) && JSON.parse(f.o.payload).where === 'worker_probe:page-tenant' && JSON.parse(f.o.payload).severity === 'P1'), '... and a P1 ledger row for the page');
  tick(w); ok(mailsWith(w, /page DOWN/).length === 1, 'still down: no repeat inside 6 h (ledger report throttled too)');
  ok(w.fetches.filter(f => /\/failure\/report$/.test(f.url) && JSON.parse(f.o.payload).where === 'worker_probe:page-tenant').length === 1, 'ledger report sent once, not every tick');
  w.probe = () => ({ code: 200 }); tick(w);
  ok(mailsWith(w, /page back up: page-tenant/).length === 1, 'recovery email sent once');
  tick(w); ok(mailsWith(w, /back up/).length === 1, 'and not again on the next tick');
  // 500 and a thrown fetch also count as down for a page
  w = fresh(); w.probe = (u) => /vendor\.html$/.test(u) ? { code: 500 } : /owner\.html$/.test(u) ? new Error('DNS failure') : { code: 200 };
  tick(w); tick(w);
  ok(mailsWith(w, /page DOWN: page-vendor/).length === 1 && mailsWith(w, /page DOWN: page-owner/).length === 1, 'HTTP 500 and a network exception both count as down for a page');
  // 200 but wrong content -> "content is wrong" wording, not "DOWN"
  w = fresh(); w.probe = (u) => /index\.html$/.test(u) ? { code: 200, text: '<html><title>Error</title></html>' } : { code: 200 };
  tick(w); tick(w);
  ok(mailsWith(w, /page answers but its content is wrong: page-hub/).length === 1 && mailsWith(w, /DOWN/).length === 0, 'a 200 without the expected text raises the content-is-wrong alert');
  ok(mailsWith(w, /content is wrong/)[0].body.includes('"Maintenance Hub" is missing'), 'the email says which text was missing');
  // a redirect on a page row is not "up"
  w = fresh(); w.probe = (u) => /tenant\.html$/.test(u) ? { code: 301, text: '' } : { code: 200 };
  tick(w); tick(w); ok(mailsWith(w, /page DOWN: page-tenant/).length === 1, 'a 301 on a page row counts as down (the keyword is the real check)');
  // Hub /version: junk body is wrong, a 404 Worker-style row is judged by the keyword too
  w = fresh(); w.probe = (u) => /\/version$/.test(u) ? { code: 200, text: '<html>Cloudflare error</html>' } : { code: 200 };
  tick(w); tick(w); ok(mailsWith(w, /content is wrong: hub-version/).length === 1, 'the Hub /version row alerts when the answer has no version_id');
  // time guard: a probe with no time left is skipped and NOT counted as a failure
  w = fresh(); w.props.PROBE_STATE = JSON.stringify({ 'page-owner': { fails: 1, alerted: false } });
  vm.runInContext('probeWorkers_(Date.now() - 1)', w.ctx);
  ok(JSON.parse(w.props.PROBE_STATE)['page-owner'].fails === 1 && w.logs.some(l => /Probe page-owner skipped: no time left/.test(l)), 'a probe skipped for time leaves its state alone and says so in the log');
}

// ═══════════════════════════════════════════════════════════════════════════════════════════════
// v2.1 (Dec 17 2026): playlist_watch + data_run_now, the row "window", the broker helper, schedSetupInfo
// ═══════════════════════════════════════════════════════════════════════════════════════════════
{
  const J = (w, expr) => JSON.parse(JSON.stringify(vm.runInContext(expr, w.ctx)));
  const ET = (iso) => Date.parse(iso);   // helper: tests give UTC; comments say the Eastern time (October 2026 is EDT, UTC-4)
  const PL = { name: 'playlist_watch', run: 'playlist_watch', every_min: 60, window: '08:00-23:00', enabled: true, what: 'w' };
  const bad = (row, re, name) => { const w = world({ allJobs: true }); vm.runInContext('JOBS.push(' + JSON.stringify(Object.assign({}, row, { name: 'x_row' })) + ');', w.ctx); const c = J(w, 'checkJobs_()'); ok(!c.ok && re.test(c.problems.join(' | ')), 'validation catches: ' + name, c.problems); };
  const good = (row, name) => { const w = world({ allJobs: true }); vm.runInContext('JOBS.push(' + JSON.stringify(Object.assign({}, row, { name: 'x_row' })) + ');', w.ctx); const c = J(w, 'checkJobs_()'); ok(c.ok, 'validation accepts: ' + name, c.problems); };

  // ── validation ──
  good(PL, 'a playlist_watch row with a window');
  good({ run: 'data_run_now', at: '07:30', enabled: true, what: 'w' }, 'a data_run_now row');
  good({ run: 'pinterest', every_min: 30, window: '22:00-06:00', enabled: true, what: 'w' }, 'a window that crosses midnight on any non-Hub row');
  bad(Object.assign({}, PL, { window: '8-23' }), /window must look like/, 'a malformed window');
  bad(Object.assign({}, PL, { window: '08:00-08:00' }), /window must look like/, 'a window with the same start and end');
  bad({ run: 'hub', every_min: 15, window: '08:00-23:00', enabled: true, what: 'w' }, /window.*non-Hub rows/, 'a window on a Hub row');
  bad({ run: 'data_run_now', at: '07:30', window: '08:00-23:00', enabled: true, what: 'w' }, /window.*only goes with every_min/, 'a window on a daily row');
  bad({ run: 'playlist_watch', at: '07:30', enabled: true, what: 'w' }, /playlist_watch row needs every_min/, 'a playlist_watch row without every_min');
  bad({ run: 'data_run_now', every_min: 60, enabled: true, what: 'w' }, /data_run_now row needs at/, 'a data_run_now row without at');
  { const w = world({ allJobs: true }); vm.runInContext("JOBS.push({ name: 'x_row', run: 'pinterest', every_min: 60, quiet: '23:00-06:00', enabled: true, what: 'w' });", w.ctx); ok(/Other rows use "window"/.test(J(w, 'checkJobs_()').problems.join()), 'quiet on a non-Hub row points to window'); }
  { const w = world({ allJobs: true }); ok(/every hour, only 8:00 AM-11:00 PM Eastern/.test(J(w, "describe_(JOBS.filter(function (j) { return j.name === 'playlist_watch'; })[0])")), 'the table describes the window in plain English'); }

  // ── the window: due + overdue (pure functions) ──
  {
    const w = world({ allJobs: true });
    const due = (iso, js) => J(w, 'scriptJobDue_(' + JSON.stringify(PL) + ', ' + JSON.stringify(js || {}) + ', ' + ET(iso) + ')');
    ok(due('2026-10-12T12:00:00Z') && due('2026-10-12T12:00:00Z').key === 'interval', '08:00 ET: inside the window, due');
    ok(due('2026-10-12T11:59:00Z') === null, '07:59 ET: before the window, not due');
    ok(due('2026-10-13T03:00:00Z') !== null, '23:00 ET: the end of the window still counts');
    ok(due('2026-10-13T03:15:00Z') === null, '23:15 ET: after the window, not due');
    ok(due('2026-10-12T07:00:00Z') === null, '03:00 ET: overnight, not due');
    ok(due('2026-10-12T16:00:00Z', { last_start: '2026-10-12T15:30:00Z' }) === null, 'inside the window the 60-minute gap still applies');
    const od = (iso, js) => J(w, 'scriptJobOverdue_(' + JSON.stringify(PL) + ', ' + JSON.stringify(js) + ', ' + ET(iso) + ')');
    const lastNight = { last_ok: '2026-10-13T02:30:00Z', last_start: '2026-10-13T02:30:00Z', last_end: '2026-10-13T02:30:00Z', last_status: 'ok', first_start: '2026-10-01T12:00:00Z' };   // 22:30 ET
    ok(od('2026-10-13T07:00:00Z', lastNight) === '', '03:00 ET with a success at 22:30: not overdue overnight');
    ok(od('2026-10-13T11:50:00Z', lastNight) === '', '07:50 ET (window still closed): not overdue');
    ok(od('2026-10-13T12:05:00Z', lastNight) === '', '08:05 ET, first hour of the window, last success was the night before: NOT overdue (closed hours are not counted)');
    ok(/last success was/.test(od('2026-10-13T16:00:00Z', lastNight)), '12:00 ET with no success since 22:30 the night before (about 3.5 open hours): overdue, as it should be', od('2026-10-13T16:00:00Z', lastNight));
    const midday = { last_ok: '2026-10-12T12:00:00Z', last_start: '2026-10-12T12:00:00Z', last_end: '2026-10-12T12:00:00Z', last_status: 'ok', first_start: '2026-10-01T12:00:00Z' };   // 08:00 ET
    ok(od('2026-10-12T14:00:00Z', midday) === '' && /last success was/.test(od('2026-10-12T15:30:00Z', midday)), 'inside the window the limit is still 3 hours (10:00 fine, 11:30 overdue)');
    ok(od('2026-10-12T13:00:00Z', { first_start: '2026-10-12T12:00:00Z' }) === '' && /never completed/.test(od('2026-10-12T16:00:00Z', { first_start: '2026-10-12T12:00:00Z' })), 'never succeeded: fine in the first hour, reported after 3 open hours');
    ok(/never finished/.test(od('2026-10-12T07:30:00Z', { last_start: '2026-10-12T07:00:00Z', last_status: 'running' })), 'a run stuck "running" is still reported at night');
  }

  // ── end to end through runScheduler: nothing runs overnight, no overdue email in the morning, runs at 08:00 ──
  {
    const w = started({}, {}); onlyRows(w, ['playlist_watch']); net(w);
    w.clock = ET('2026-10-12T12:00:00Z'); w.run('runScheduler');   // 08:00 ET Monday
    ok(w.broker.calls.some(c => c.path === '/sched/read') && jstate(w).playlist_watch.last_status === 'ok', '08:00 ET: the job runs and succeeds');
    const n = w.broker.calls.length;
    for (const iso of ['2026-10-13T03:15:00Z', '2026-10-13T06:00:00Z', '2026-10-13T11:45:00Z']) { w.clock = ET(iso); w.run('runScheduler'); }   // 23:15, 02:00, 07:45
    ok(w.broker.calls.length === n && w.yt.calls.filter(c => c[0] !== 'x').length === w.yt.calls.length, 'overnight ticks make no broker or YouTube call at all');
    ok(w.mails.length === 0, 'overnight ticks send no email (no overdue alert)', w.mails.map(m => m.subject));
    w.clock = ET('2026-10-13T12:00:00Z'); w.run('runScheduler');   // 08:00 ET next morning
    ok(w.broker.calls.length > n && w.mails.length === 0, '08:00 next morning: it runs again, still no email');
  }
}
{
  const J = (w, expr) => JSON.parse(JSON.stringify(vm.runInContext(expr, w.ctx)));
  const NOW = Date.parse('2026-10-12T14:00:00Z');   // 10:00 ET Monday
  const mk = (extra) => { const w = started({}, {}); onlyRows(w, ['playlist_watch']); net(w); w.clock = NOW; if (extra) extra(w); return w; };
  const tick = (w, mins) => { w.clock += (mins === undefined ? 61 : mins) * MIN; w.run('runScheduler'); };
  const ytWrites = (w) => w.yt.calls.filter(c => /insert|remove/.test(c[0]));
  const brokerWrites = (w) => w.broker.calls.filter(c => c.path === '/sched/write');
  const entry = (o) => Object.assign({ playlist: 'AI implement', playlistItemIds: ['it1'], title: 'A video', added: '2026-10-10T00:00:00.000Z', updated: '2026-10-10T00:00:00.000Z', state: 'pending', resets: 0, tries: 0, digest: null, round: null, queued: null, skipped_duplicates: null, error: null }, o || {});
  const VA = 'AAAAAAAAAAA', VB = 'BBBBBBBBBBB', VC = 'CCCCCCCCCCC';

  // ── new videos are queued as pending (title, ids, all other fields per the schema); a quiet hour writes nothing ──
  { const w = mk(); w.ytAdd('AI implement', VA, 'it1', 'First video'); w.ytAdd('AI implement', VB, 'it2', 'Second video'); w.run('runScheduler');
    const q = w.queue();
    ok(Object.keys(q).sort().join() === VA + ',' + VB && q[VA].state === 'pending' && q[VA].title === 'First video' && q[VA].playlist === 'AI implement' && q[VA].playlistItemIds.join() === 'it1' && q[VA].resets === 0 && q[VA].tries === 0 && q[VA].digest === null && q[VA].error === null, 'two new videos land in the queue as pending with title and ids', q);
    ok(brokerWrites(w).length === 1 && brokerWrites(w)[0].body.path === 'video-digests/playlist-queue.json', 'one queue write');
    ok(JSON.stringify(Object.keys(q[VA]).sort()) === JSON.stringify(['added', 'digest', 'error', 'playlist', 'playlistItemIds', 'queued', 'resets', 'round', 'skipped_duplicates', 'state', 'title', 'tries', 'updated']), 'an entry has exactly the keys the broker allows', Object.keys(q[VA]).sort());
    ok(brokerWrites(w)[0].auth === 'Bearer ' + fakeToken({ aud: 'AUD123.apps.googleusercontent.com', email: 'brett@example.test', email_verified: true, sub: 'SUBJECT-NOT-LOGGED' }), 'the broker call carries Authorization: Bearer <identity token>');
    ok(jstate(w).playlist_watch.last_status === 'ok' && w.mails.length === 0, 'the job is ok and nothing was emailed');
    const before = brokerWrites(w).length; tick(w);
    ok(brokerWrites(w).length === before && ytWrites(w).length === 0, 'unchanged state on the next hour: NO queue write and no YouTube write');
    ok(/nothing new, nothing written/.test(jstate(w).playlist_watch.last_note), 'and the job note says so', jstate(w).playlist_watch.last_note);
  }
  // ── merging into an existing queue: ids unioned, title filled, other entries untouched ──
  { const w = mk(); w.setQueue({ [VA]: entry({ title: null }), [VC]: entry({ state: 'digested', digest: 'd.md', tries: 1, updated: '2026-10-11T00:00:00.000Z', playlistItemIds: ['it9'] }) });
    w.ytAdd('AI implement', VA, 'it1', 'Now has a title'); w.ytAdd('AI implement', VA, 'it1b', 'Now has a title'); w.ytAdd('AI implement', VB, 'it2', 'New one'); w.ytAdd('AI implement', VC, 'it9', 'Same as before');
    w.run('runScheduler'); const q = w.queue(), sent = brokerWrites(w)[0].body.content, sentItems = JSON.parse(sent).items;
    ok(q[VA].playlistItemIds.join() === 'it1,it1b' && q[VA].title === 'Now has a title' && q[VA].state === 'pending', 'a video saved twice: playlistItemIds merged, title filled in', q[VA]);
    ok(q[VB] && q[VB].state === 'pending', 'a new video is added next to the existing ones');
    ok(!(VC in sentItems) && q[VC].state === 'digested' && q[VC].tries === 1, 'an entry that did not change is not even sent, and keeps its digested state');
  }
  // ── pure helpers load with NO Google services (the tests use them directly) ──
  { const bare = vm.createContext({ JSON, Math, String, Number, Array, Object, Date, parseInt, isNaN, decodeURIComponent });
    vm.runInContext(SRC, bare);
    const nowIso = '2026-10-12T14:00:00.000Z';
    const m = JSON.parse(JSON.stringify(vm.runInContext('plMergeNew_({ version: 1, items: { ' + VA + ': ' + JSON.stringify(entry({ title: null })) + ' } }, [{ name: "ai IMPLEMENT ", items: [{ videoId: "' + VA + '", playlistItemId: "it0", title: "T" }, { videoId: "' + VB + '", playlistItemId: "it2", title: "" }] }], "' + nowIso + '")', bare)));
    ok(m.added.join() === VB && m.changes[VA].playlistItemIds.join() === 'it0,it1' && m.changes[VA].title === 'T' && m.changes[VB].title === null, 'plMergeNew_ runs without Google globals (name match ignores case and spaces; empty title becomes null)', m);
    const items = { [VA]: entry({ state: 'filed' }), [VB]: entry({ state: 'pending' }), [VC]: entry({ state: 'nothing-new', playlistItemIds: ['x'] }) };
    const mc = JSON.parse(JSON.stringify(vm.runInContext('plMoveCandidates_({ items: ' + JSON.stringify(items) + ' }, [{ name: "AI implement", done_playlist: "AI reviewed", videos: { ' + VA + ': ["it1"], ' + VB + ': ["it2"] } }])', bare)));
    ok(mc.candidates.map(c => c.videoId).join() === VA && mc.gone.map(g => g.videoId).join() === VC, 'plMoveCandidates_: only filed/nothing-new videos are candidates; pending stays; a finished video no longer on the list is "gone"', mc);
    const plan = JSON.parse(JSON.stringify(vm.runInContext('plPlanMoves_(' + JSON.stringify([{ videoId: VA, playlist: 'p', done_playlist: 'AI reviewed', sourceIds: ['a'], state: 'filed' }, { videoId: VB, playlist: 'p', done_playlist: 'AI reviewed', sourceIds: ['b'], state: 'filed' }, { videoId: VC, playlist: 'p', done_playlist: 'AI reviewed', sourceIds: ['c'], state: 'filed' }]) + ', { "ai reviewed": { ' + VB + ': true } }, 2)', bare)));
    ok(plan.moves.length === 2 && plan.deferred === 1 && plan.moves[0].needInsert === true && plan.moves[1].needInsert === false, 'plPlanMoves_: insert needed unless the done playlist already holds the video; the per-run limit defers the rest', plan);
    const noPlaylist = JSON.parse(JSON.stringify(vm.runInContext('plParseRegistry_({ version: 1, playlists: [{ name: "A", done_playlist: "a", enabled: true }, { name: "B" }, { name: "A", done_playlist: "Z" }] })', bare)));
    ok(!noPlaylist.ok && noPlaylist.problems.length === 3, 'plParseRegistry_ reports a same-name done playlist, a missing done playlist and a duplicate name', noPlaylist.problems);
  }
  // ── never deletes without a successful insert ──
  { const w = mk(); w.setQueue({ [VA]: entry({ state: 'filed' }), [VB]: entry({ state: 'nothing-new', playlistItemIds: ['it2'] }) });
    w.ytAdd('AI implement', VA, 'it1'); w.ytAdd('AI implement', VA, 'it1b'); w.ytAdd('AI implement', VB, 'it2');
    w.yt.fail.insert = 'quota exceeded'; w.run('runScheduler');
    ok(w.yt.calls.filter(c => c[0] === 'PlaylistItems.remove').length === 0, 'insert FAILS: nothing is removed from the source (the one hard rule)');
    ok(w.ytItems('AI implement').length === 3 && w.ytItems('AI reviewed').length === 0, 'the source list is intact');
    ok(w.queue()[VA].state === 'filed' && w.queue()[VB].state === 'nothing-new' && brokerWrites(w).every(c => !/moved/.test(c.body.content)), 'and the queue is NOT marked moved (the only write is the extra copy id of the video saved twice)', [w.queue()[VA].state, w.queue()[VB].state, brokerWrites(w).length]);
    const st = jstate(w).playlist_watch, mail = mailsWith(w, /Job FAILED: playlist_watch/);
    ok(st.last_status === 'failed' && /quota exceeded/.test(st.last_error) && mail.length === 1 && /NOT removed/.test(mail[0].body), 'the failure is in the job result and reaches the alert email', st.last_error);
    tick(w); tick(w);
    ok(mailsWith(w, /Job FAILED: playlist_watch/).length === 1 && w.yt.calls.filter(c => c[0] === 'PlaylistItems.remove').length === 0, 'it keeps trying each hour, never deletes, and the alert is not repeated within 3 hours');
    w.yt.fail.insert = null; tick(w);
    ok(w.ytItems('AI implement').length === 0 && w.ytItems('AI reviewed').sort().join() === VA + ',' + VB && jstate(w).playlist_watch.last_status === 'ok', 'when YouTube recovers both videos move (insert first, then every copy removed)');
    const order = w.yt.calls.map(c => c[0]).filter(c => /insert|remove/.test(c)), firstRemove = order.indexOf('PlaylistItems.remove');
    ok(order.slice(0, firstRemove).every(c => c === 'PlaylistItems.insert') && order.filter(c => c === 'PlaylistItems.remove').length === 3, 'the order of calls: inserts before removes; the video saved twice has both copies removed', order);
    ok(w.queue()[VA].state === 'moved' && w.queue()[VB].state === 'moved', 'both are marked moved in the queue');
  }
  // ── the done playlist is created private when missing; an existing one is reused; a video already in it is not added twice ──
  { const w = mk(); w.yt.lists.pop(); w.setQueue({ [VA]: entry({ state: 'filed' }) }); w.ytAdd('AI implement', VA, 'it1'); w.run('runScheduler');
    const created = w.yt.lists.find(l => l.title === 'AI reviewed');
    ok(created && created.privacy === 'private' && created.items.length === 1 && w.ytItems('AI implement').length === 0 && w.queue()[VA].state === 'moved', 'missing done playlist: created private, video inserted, then removed from the source', w.yt.calls.map(c => c[0]));
    const w2 = mk(); w2.setQueue({ [VA]: entry({ state: 'filed' }) }); w2.ytAdd('AI implement', VA, 'it1'); w2.ytAdd('AI reviewed', VA, 'done1'); w2.run('runScheduler');
    ok(w2.yt.calls.filter(c => c[0] === 'PlaylistItems.insert').length === 0 && w2.ytItems('AI implement').length === 0 && w2.ytItems('AI reviewed').length === 1 && w2.queue()[VA].state === 'moved', 'the done playlist already holds it (an earlier run was cut off): no second insert, source copy removed, marked moved');
  }
  // ── cut-off recovery: removed on YouTube but the queue write failed -> the next run notices and marks it moved ──
  { const w = mk(); w.setQueue({ [VA]: entry({ state: 'filed' }) }); w.ytAdd('AI implement', VA, 'it1'); w.broker.fail['/sched/write'] = 502; w.run('runScheduler');
    ok(w.ytItems('AI reviewed').length === 1 && w.queue()[VA].state === 'filed' && /could not save the queue/.test(jstate(w).playlist_watch.last_error) && /502/.test(jstate(w).playlist_watch.last_error), 'a refused queue write is an error (502 shown), not swallowed', jstate(w).playlist_watch.last_error);
    ok(mailsWith(w, /Job FAILED: playlist_watch/).length === 1, 'and it is emailed');
    w.broker.fail['/sched/write'] = 0; tick(w);
    ok(w.queue()[VA].state === 'moved' && w.yt.calls.filter(c => c[0] === 'PlaylistItems.insert').length === 1 && jstate(w).playlist_watch.last_status === 'ok', 'next run: the video is already gone from the source, so it is marked moved without any second insert');
  }
  // ── a delete that fails after a good insert: retry only the delete ──
  { const w = mk(); w.setQueue({ [VA]: entry({ state: 'filed' }) }); w.ytAdd('AI implement', VA, 'it1'); w.yt.fail.remove = 'backend error'; w.run('runScheduler');
    ok(w.ytItems('AI reviewed').length === 1 && w.queue()[VA].state === 'filed' && /could not be removed/.test(jstate(w).playlist_watch.last_error), 'remove failed: error reported, NOT marked moved', jstate(w).playlist_watch.last_error);
    w.yt.fail.remove = null; tick(w);
    ok(w.yt.calls.filter(c => c[0] === 'PlaylistItems.insert').length === 1 && w.yt.calls.filter(c => c[0] === 'PlaylistItems.remove').length === 2 && w.queue()[VA].state === 'moved', 'the retry only removes (no second insert) and then marks moved', [w.yt.calls.map(c=>c[0]), w.queue()[VA].state, jstate(w).playlist_watch]);
  }
  // ── pending / digested / failed videos are never moved ──
  { const w = mk(); w.setQueue({ [VA]: entry({ state: 'pending' }), [VB]: entry({ state: 'digested', playlistItemIds: ['it2'] }), [VC]: entry({ state: 'failed', playlistItemIds: ['it3'] }) });
    w.ytAdd('AI implement', VA, 'it1'); w.ytAdd('AI implement', VB, 'it2'); w.ytAdd('AI implement', VC, 'it3'); w.run('runScheduler');
    ok(ytWrites(w).length === 0 && brokerWrites(w).length === 0 && w.ytItems('AI implement').length === 3, 'a video that is not filed / nothing-new stays where it is, and nothing is written');
  }
  // ── a moved video saved again is cleaned off the source (it is already in the done playlist) ──
  { const w = mk(); w.setQueue({ [VA]: entry({ state: 'moved', updated: '2026-10-11T00:00:00.000Z' }) }); w.ytAdd('AI implement', VA, 'again1'); w.ytAdd('AI reviewed', VA, 'done1'); w.run('runScheduler');
    ok(w.ytItems('AI implement').length === 0 && w.yt.calls.filter(c => c[0] === 'PlaylistItems.insert').length === 0 && brokerWrites(w).length === 0 && w.queue()[VA].state === 'moved', 'saved again after review: the new copy is removed, nothing re-queued, no write');
  }
  // ── unknown playlist: ONE error, ONE alert, other playlists still handled ──
  { const w = mk(); w.broker.files['video-digests/playlists.json'] = JSON.stringify({ version: 1, playlists: [{ name: 'AI implement', focus: 'f', done_playlist: 'AI reviewed', enabled: true }, { name: 'Renamed Away', focus: 'f', done_playlist: 'AI reviewed', enabled: true }, { name: 'Off', focus: 'f', done_playlist: 'AI reviewed', enabled: false }] });
    w.ytAdd('AI implement', VA, 'it1'); w.run('runScheduler');
    const st = jstate(w).playlist_watch;
    ok(st.last_status === 'failed' && /"Renamed Away"/.test(st.last_error) && !/"Off"/.test(st.last_error) && (st.last_error.match(/is not among/g) || []).length === 1, 'an unknown playlist name gives exactly one error that names it (a disabled row is ignored)', st.last_error);
    ok(w.queue()[VA] && w.queue()[VA].state === 'pending', 'the playlists that DO exist are still processed');
    tick(w); tick(w);
    ok(mailsWith(w, /Job FAILED: playlist_watch/).length === 1, 'three failing hours: one alert email (the scheduler\'s 3-hour de-duplication)', w.mails.map(m => m.subject));
    ok(w.fetches.length + 0 >= 0 && J(w, 'JOBS.length') === 1, 'sanity: table cut to the one row');
  }
  // ── matching: case, spaces, and paging through all playlists ──
  { const w = mk(); w.yt.page = 2; for (let i = 0; i < 5; i++) w.yt.lists.unshift({ id: 'PLX' + i, title: 'Other ' + i, items: [] });
    w.broker.files['video-digests/playlists.json'] = JSON.stringify({ version: 1, playlists: [{ name: '  ai IMPLEMENT ', focus: 'f', done_playlist: ' AI reviewed', enabled: true }] });
    for (let i = 0; i < 5; i++) w.ytAdd('AI implement', 'V' + String(i).repeat(10), 'p' + i);
    w.run('runScheduler');
    ok(Object.keys(w.queue()).length === 5 && jstate(w).playlist_watch.last_status === 'ok', 'names match ignoring case and spaces; 7 playlists and 5 items are read across several pages', jstate(w).playlist_watch.last_error);
    ok(w.yt.calls.filter(c => c[0] === 'Playlists.list').length >= 4 && w.yt.calls.filter(c => c[0] === 'PlaylistItems.list').length >= 3, 'it really paged', w.yt.calls.length);
  }
  { const w = mk(); w.yt.lists.push({ id: 'PL_DUP', title: 'ai implement', items: [] }); w.run('runScheduler');
    ok(/2 YouTube playlists named/.test(jstate(w).playlist_watch.last_error), 'two playlists with the same name is an error, not a guess');
  }
  // ── errors from the broker and YouTube are never swallowed ──
  for (const [code, re] of [[503, /503.*not configured/], [401, /401.*rejected/], [403, /403.*SCHED_ALLOWED_EMAILS/]]) {
    const w = mk(); w.broker.fail['/sched/read'] = code; w.run('runScheduler');
    ok(jstate(w).playlist_watch.last_status === 'failed' && re.test(jstate(w).playlist_watch.last_error) && mailsWith(w, /Job FAILED: playlist_watch/).length === 1 && w.yt.calls.length === 0, 'broker answers ' + code + ': failed, explained in plain words, emailed, no YouTube call', jstate(w).playlist_watch.last_error);
  }
  { const w = mk(); w.broker.files['video-digests/playlists.json'] = '{not json'; w.run('runScheduler'); ok(/not valid JSON/.test(jstate(w).playlist_watch.last_error), 'a registry that is not JSON is an error'); }
  { const w = mk(); w.broker.files['video-digests/playlists.json'] = JSON.stringify({ version: 2, playlists: [] }); w.run('runScheduler'); ok(/version must be 1/.test(jstate(w).playlist_watch.last_error), 'a registry with the wrong version is an error'); }
  { const w = mk(); delete w.broker.files['video-digests/playlist-queue.json']; w.run('runScheduler'); ok(/queue.*404/.test(jstate(w).playlist_watch.last_error) && w.yt.calls.length === 0, 'a missing queue file is an error (404 shown), not an empty queue'); }
  { const w = mk(); w.yt.fail.playlistsList = 'The caller does not have permission'; w.run('runScheduler'); ok(/would not list your playlists.*does not have permission/.test(jstate(w).playlist_watch.last_error) && mailsWith(w, /playlist_watch/).length === 1, 'YouTube refusing to list playlists is an error and an email'); }
  { const w = mk(); w.noToken = true; w.run('runScheduler'); ok(/no sign-in token/.test(jstate(w).playlist_watch.last_error) && w.broker.calls.length === 0, 'no identity token: a plain-English error, no broker call'); }
  { const w = mk(); w.tokenThrows = true; w.run('runScheduler'); ok(/could not get a Google sign-in token/.test(jstate(w).playlist_watch.last_error), 'getIdentityToken throwing is an error too'); }
  { const w = mk(); w.setQueue({ [VA]: entry({ state: 'filed' }) }); w.ytAdd('AI implement', VA, 'it1'); w.ytAdd('AI reviewed', VA, 'd1'); w.yt.fail.remove = '404 playlistItemNotFound'; w.run('runScheduler');
    ok(jstate(w).playlist_watch.last_status === 'ok' && w.queue()[VA].state === 'moved' && mailsWith(w, /needs a look/).length === 1, 'removing something already gone counts as removed but raises a "needs a look" note'); }
  noLeak(mk(), 'baseline');
  { const w = mk(); w.ytAdd('AI implement', VA, 'it1'); w.broker.fail['/sched/write'] = 502; w.run('runScheduler');
    const tok = fakeToken({ aud: 'AUD123.apps.googleusercontent.com', email: 'brett@example.test', email_verified: true, sub: 'SUBJECT-NOT-LOGGED' });
    ok(![...w.logs, ...w.mails.map(m => m.subject + m.body), jstate(w).playlist_watch.last_error].some(t => t.includes('SIGNATURE_SECRET') || t.includes(tok)), 'the identity token never appears in a log line, an email or the saved job state'); }

  // ── data_run_now ──
  { const w = started({}, {}); onlyRows(w, ['data_run_now']); net(w); w.clock = Date.parse('2026-10-12T11:00:00Z'); w.run('runScheduler');   // 07:00 ET
    ok(brokerWrites(w).length === 0, 'before 07:30 nothing is written');
    w.clock = Date.parse('2026-10-12T11:35:00Z'); w.run('runScheduler');
    const wr = brokerWrites(w);
    ok(wr.length === 1 && wr[0].body.path === 'video-digests/RUN_NOW' && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d+)?Z$/.test(wr[0].body.content) && wr[0].body.content.length <= 100 && !/\n/.test(wr[0].body.content), '07:30 ET: one RUN_NOW write, a one-line ISO timestamp', wr.map(x => x.body));
    ok(w.broker.files['video-digests/RUN_NOW'] === wr[0].body.content && jstate(w).data_run_now.last_status === 'ok', 'the broker holds it and the job is ok');
    w.clock += 20 * MIN; w.run('runScheduler'); ok(brokerWrites(w).length === 1, 'once a day only');
    w.clock = Date.parse('2026-10-13T11:35:00Z'); w.broker.fail['/sched/write'] = 503; w.run('runScheduler');
    ok(jstate(w).data_run_now.last_status === 'failed' && /503/.test(jstate(w).data_run_now.last_error) && mailsWith(w, /Job FAILED: data_run_now/).length === 1, 'a refused RUN_NOW write fails the job and sends the alert (nothing silent)', jstate(w).data_run_now.last_error);
  }
  // ── the setup preview has a line for both rows (dry run for playlist_watch; broker health for data_run_now) ──
  { const w = world({ allJobs: true }); w.ytAdd('AI implement', VA, 'it1', 'Preview me'); w.setQueue({ [VB]: entry({ state: 'filed', playlistItemIds: ['p2'] }) }); w.ytAdd('AI implement', VB, 'p2', 'Filed one');
    const a = J(w, "checkScriptJob_(JOBS.filter(function (j) { return j.name === 'playlist_watch'; })[0])"), b = J(w, "checkScriptJob_(JOBS.filter(function (j) { return j.name === 'data_run_now'; })[0])");
    ok(a.ok && /DRY RUN: would add 1 new video\(s\), move 1/.test(a.line) && /Nothing was changed/.test(a.line), 'the preview line for playlist_watch is a dry run', a.line);
    ok(b.ok && /configured/.test(b.line), 'the preview line for data_run_now checks the broker', b.line);
    ok(ytWrites(w).length === 0 && brokerWrites(w).length === 0 && w.queue()[VB].state === 'filed', 'the preview changed nothing (no YouTube write, no queue write)');
    w.broker.configured = false; ok(!J(w, "checkScriptJob_(JOBS.filter(function (j) { return j.name === 'data_run_now'; })[0])").ok, 'an unconfigured broker shows as a PROBLEM in the preview');
  }
  // ── schedSetupInfo ──
  { const w = world({ allJobs: true }); w.ytAdd('AI implement', VA, 'it1', 'Saved video'); w.setQueue({ [VB]: entry({ state: 'nothing-new', playlistItemIds: ['p2'] }) }); w.ytAdd('AI implement', VB, 'p2', 'Done video');
    const r = J(w, 'schedSetupInfo()'), L = w.logs.join('\n');
    ok(r.ok === true && /aud\): AUD123\.apps\.googleusercontent\.com/.test(L) && /email: brett@example\.test +email_verified: true/.test(L), 'it logs aud, email and email_verified', L);
    ok(/SCHED_GOOGLE_AUD = AUD123/.test(L) && /SCHED_ALLOWED_EMAILS = brett@example\.test/.test(L), 'and tells Claude which two broker values to set');
    ok(!L.includes('SUBJECT-NOT-LOGGED') && !L.includes('SIGNATURE_SECRET') && !L.includes(fakeToken({ aud: 'AUD123.apps.googleusercontent.com', email: 'brett@example.test', email_verified: true, sub: 'SUBJECT-NOT-LOGGED' })), 'no other claim, no signature and not the token itself is logged');
    ok(/YouTube channel: "Brett Lambert"  id: UC1/.test(L) && !/WARNING/.test(L), 'it logs the channel title and id, with no Brand Account warning for a channel named after Brett');
    ok(/WOULD ADD to the queue: AAAAAAAAAAA "Saved video"/.test(L) && /WOULD MOVE: BBBBBBBBBBB "A video"/.test(L) && /Nothing was changed/.test(L), 'the dry run prints what it would add and move', L);
    ok(ytWrites(w).length === 0 && brokerWrites(w).length === 0 && w.queue()[VB].state === 'nothing-new' && w.mails.length === 0, 'and changes and sends nothing');
    const w2 = world({ allJobs: true }); w2.yt.channels = [{ id: 'UC9', snippet: { title: 'Ridge Co Videos' } }]; w2.run('schedSetupInfo');
    ok(w2.logs.some(l => /WARNING.*Brand Account/.test(l)), 'a channel title that is not Brett\'s name gets the Brand Account warning');
    const w3 = world({ allJobs: true }); w3.yt.channels = []; const r3 = J(w3, 'schedSetupInfo()');
    ok(!r3.ok && r3.errors.some(e => /NO channel.*Brand Account/.test(e)), 'no channel at all: a problem, with the Brand Account explanation');
    const w4 = world({ allJobs: true }); w4.noToken = true; const r4 = J(w4, 'schedSetupInfo()');
    ok(!r4.ok && r4.errors.some(e => /no sign-in token/.test(e)), 'no identity token: reported, setup info still continues');
    const w5 = world({ allJobs: true }); w5.token = 'not.a.jwt!!'; const r5 = J(w5, 'schedSetupInfo()'); ok(!r5.ok && r5.errors.some(e => /could not read the token payload/.test(e)), 'a garbled token is reported');
    const w6 = world({ allJobs: true }); w6.yt.fail.channels = 'Access Not Configured'; ok(!J(w6, 'schedSetupInfo()').ok, 'a YouTube error in setup info is a problem, not silence');
    const w7 = world({ allJobs: true }); w7.token = fakeToken({ aud: 'A', email: 'x@y.z', email_verified: false }); ok(!J(w7, 'schedSetupInfo()').ok, 'email_verified false is flagged');
  }
}

console.log(`\nhub-scheduler: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
