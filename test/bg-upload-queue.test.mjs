// Background photo uploads, Phase 1 CLIENT (Dec 2 2026): rc-upload-queue.js run for real in a vm against a fake DOM, a fake IndexedDB (shared between "page loads" so a
// reload is real) and a scripted server. Covers brief section 6 items 1, 2, 3, 12, 14 (client half), 18 (no SMS/Twilio call), and: one persisted try counter per row,
// 401/403 never burn tries, intents go out before bytes, a stored Drive file id means only /upload/attach is retried, draft rows, a shared phone, a second tab's lease.
import fs from 'node:fs';
import vm from 'node:vm';
const src = fs.readFileSync(new URL('../rc-upload-queue.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const t = (n, c, got) => { if (c) pass++; else { fail++; console.log('FAIL:', n, got !== undefined ? ('got ' + JSON.stringify(got)) : ''); } };
const tick = () => new Promise(r => setImmediate(r));
const settle = async (n = 12) => { for (let i = 0; i < n; i++) await tick(); };

// ── fake IndexedDB (data survives the page: pass the same `data` to the next page load) ──
function makeIDB(data, opts) {
  opts = opts || {};
  const store = n => (data[n] = data[n] || new Map());
  function makeTx(names) {
    const tx = { oncomplete: null, onerror: null, onabort: null, error: null, _p: 0, _dead: false, _done: false };
    function finishSoon() { setImmediate(() => { if (tx._p === 0 && !tx._dead && !tx._done) { tx._done = true; const go = () => tx.oncomplete && tx.oncomplete(); opts.gate && names.length > 1 ? opts.gate.then(go) : go(); } }); }
    function req(fn) {
      const r = { result: undefined, onsuccess: null }; tx._p++;
      setImmediate(() => {
        if (tx._dead) return;
        try { r.result = fn(); if (r.onsuccess) r.onsuccess({ target: r }); }
        catch (e) { tx._dead = true; tx.error = e; if (tx.onabort) tx.onabort(); return; }
        tx._p--; if (tx._p === 0) finishSoon();
      });
      return r;
    }
    tx.objectStore = (name) => {
      if (!names.includes(name)) throw new Error('store not in transaction: ' + name);
      return {
        put: v => req(() => { if (opts.failPut && opts.failPut(name, v)) throw new Error('QuotaExceededError: the phone is full'); store(name).set(v.id, structuredClone(v)); }),
        get: id => req(() => { const v = store(name).get(id); return v === undefined ? undefined : structuredClone(v); }),
        getAll: () => req(() => [...store(name).values()].map(v => structuredClone(v))),
        delete: id => req(() => { store(name).delete(id); }),
      };
    };
    return tx;
  }
  const db = { createObjectStore: n => { store(n); return {}; }, transaction: (names) => makeTx(Array.isArray(names) ? names : [names]) };
  return { open() { const rq = { result: db, onsuccess: null, onerror: null, onupgradeneeded: null }; setImmediate(() => { if (!data.__made) { data.__made = true; rq.onupgradeneeded && rq.onupgradeneeded(); } rq.onsuccess && rq.onsuccess(); }); return rq; } };
}

// ── fake DOM ──
function makeEl(tag) {
  const e = { tagName: tag, children: [], attrs: {}, style: {}, className: '', _text: '', parentNode: null, listeners: {}, id: '',
    get firstChild() { return this.children[0] || null; },
    set textContent(v) { this._text = String(v); this.children = []; }, get textContent() { return this._text + this.children.map(c => c.textContent).join(' '); },
    appendChild(c) { c.parentNode = this; this.children.push(c); return c; },
    removeChild(c) { this.children = this.children.filter(x => x !== c); c.parentNode = null; return c; },
    setAttribute(k, v) { this.attrs[k] = String(v); }, addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); },
    querySelector() { return null; }, querySelectorAll() { return []; }, contains(c) { return this.children.includes(c) || this.children.some(k => k.contains && k.contains(c)); }, remove() { if (this.parentNode) this.parentNode.removeChild(this); },
    click() { (this.listeners.click || []).forEach(f => f()); } };
  return e;
}
const bytesOf = (name, size = 1000, type = 'image/jpeg') => ({ name, size, type });

// ── one "page load": script run in a fresh context ──
function loadPage(o) {
  o = o || {};
  const data = o.data || {};
  const calls = [], reports = [], listeners = {};
  let clock = o.clock || 1_800_000_000_000;
  const body = makeEl('body'), head = makeEl('head');
  const doc = { body, head, documentElement: makeEl('html'), visibilityState: 'visible', createElement: makeEl, addEventListener() {} };
  const state = { token: o.token === undefined ? 'tok-1' : o.token, who: o.who || '' };
  const srv = {
    attached: new Map(), intents: new Map(), issues: new Map(), puts: 0, sessions: 0,
    intent: () => ({ status: 200, json: { ok: true, intent_id: 'I' + (srv.intents.size + 1), status: 'pending' } }),
    session: () => ({ status: 200, json: { success: true, upload_url: 'https://drive.test/put/' + (++srv.sessions), wo_folder_id: 'FOLD', wo_folder_url: 'https://d/fold', drive_name: 'std.jpg' } }),
    put: () => ({ status: 200, json: { id: 'DRV' + (++srv.puts), webViewLink: 'https://d/view' } }),
    attach: (b) => ({ status: 200, json: { ok: true, status: b.draft_id && !b.record_id ? 'uploaded_unbound' : 'done' } }),
  };
  const resp = (r) => ({ ok: r.status >= 200 && r.status < 300, status: r.status, text: () => Promise.resolve(JSON.stringify(r.json)) });
  const fetch = async (url, init) => {
    const body = init && init.body && typeof init.body === 'string' ? JSON.parse(init.body) : null;
    calls.push({ url: String(url), method: init && init.method, token: init && init.headers && init.headers['X-Auth-Token'], body, blob: init && init.body && typeof init.body !== 'string' ? init.body : null });
    if (o.netDown) throw new TypeError('Failed to fetch');
    const u = String(url);
    if (u.startsWith('https://drive.test/put/')) { if (srv.putFail) { const f = srv.putFail(); if (f) return resp(f); } return resp(srv.put()); }
    if (u.endsWith('/upload/intent')) { const r = srv.intentFn ? srv.intentFn(body) : srv.intent(); if (r.status === 200) srv.intents.set(body.client_row_id, r.json.intent_id); return resp(r); }
    if (u.endsWith('/upload/issue')) {   // Phase 2 (queue #454): the lasting warning; idempotent per client_row_id like the real route
      const r = srv.issueFn ? srv.issueFn(body) : null;
      if (r && r.status !== 200) return resp(r);
      if (!srv.issues.has(body.client_row_id)) srv.issues.set(body.client_row_id, 'ISS' + (srv.issues.size + 1));
      return resp({ status: 200, json: { ok: true, already: false, issue: { id: srv.issues.get(body.client_row_id), intent_id: srv.intents.get(body.client_row_id) || 'I?' } } });
    }
    if (u.endsWith('/create-upload-session')) return resp(srv.sessionFn ? srv.sessionFn(body) : srv.session());
    if (u.endsWith('/upload/attach')) {
      const r = srv.attachFn ? srv.attachFn(body) : null;
      if (r && r.status !== 200) return resp(r);
      if (!srv.attached.has(body.client_row_id)) srv.attached.set(body.client_row_id, body.file_id);   // idempotent like the real route
      return resp(r || srv.attach(body));
    }
    throw new Error('unexpected request ' + u);
  };
  const FakeDate = class extends Date { constructor(...a) { if (a.length) super(...a); else super(clock); } static now() { return clock; } };
  const sandbox = {
    document: doc, console, fetch, Promise, Object, Array, String, Number, JSON, Math, Date: FakeDate, Error, TypeError, Set, Map, parseInt, isFinite, structuredClone,
    setTimeout: (fn, ms) => { const id = ++timerSeq; timers.set(id, { fn, ms }); return id; }, clearTimeout: id => timers.delete(id),
    navigator: { onLine: o.online !== false },
    location: { origin: 'https://ridge-co.github.io' },
    WORKER: 'https://maintenance-hub.test', get SECRET() { return state.token; },
    hubReportFailure: (where, msg, extra) => reports.push({ where, msg, extra }),
  };
  let timerSeq = 0; const timers = new Map();
  sandbox.window = sandbox;
  const evs = {}; sandbox.addEventListener = (ev, fn) => { (evs[ev] = evs[ev] || []).push(fn); };
  if (o.idb !== false) sandbox.indexedDB = makeIDB(data, o.idbOpts);
  vm.createContext(sandbox);
  vm.runInContext(src, sandbox);
  const RC = sandbox.RCUpload;
  if (o.configure !== false) RC.configure({ uploader: () => state.who });
  const bar = () => { const b = body.children.find(c => c.id === 'rcu-bar'); return b ? b.textContent : ''; };
  const beforeUnload = () => { const e = { prevented: false, returnValue: undefined, preventDefault() { this.prevented = true; } }; (evs.beforeunload || []).forEach(f => f(e)); return e; };
  return { RC, calls, reports, srv, data, state, bar, body, beforeUnload, advance: ms => { clock += ms; }, now: () => clock, timers,
    sandbox, kinds: () => calls.map(c => c.url.replace(/^https?:\/\/[^/]+/, '').replace(/\/put\/\d+$/, '/put')) };
}
const wo = (extra) => Object.assign({ record_type: 'wo', record_id: 'WO-1', file_type: 'before', uploader_role: 'vendor', uploader_id: 'V1', property: '1 Main St', label: 'WO-1' }, extra || {});
const files3 = () => [bytesOf('a.jpg'), bytesOf('b.jpg'), bytesOf('c.jpg')];

// ── 1. reload: enqueue 3, drop the page, new page on the same IDB, pump -> 3 attaches, each exactly once (brief item 1) ──
{
  const data = {};
  const A = loadPage({ data, online: false });
  await A.RC.ready;
  const made = await A.RC.enqueue(files3(), wo());
  t('1: enqueue resolved with 3 rows', made.length === 3 && made.every(r => r.id && r.state === 'pending'), made);
  t('1: all 3 rows AND blobs are in the phone store before anything uploads', data.rows.size === 3 && data.blobs.size === 3);
  t('1: offline, so nothing went to the network', A.calls.length === 0);
  t('1: the bar says it is safe to leave', /3 photos will upload when you are back online · safe to leave this page/.test(A.bar()), A.bar());
  const B = loadPage({ data });                       // the "reload"
  await B.RC.ready; await B.RC.pump();
  const attaches = B.calls.filter(c => c.url.endsWith('/upload/attach'));
  t('1: the new page uploaded all 3 and attached each exactly once', attaches.length === 3 && new Set(attaches.map(c => c.body.client_row_id)).size === 3 && B.srv.attached.size === 3, B.kinds());
  t('1: three Drive PUTs, one per file', B.srv.puts === 3);
  t('1: rows are done and the blobs were dropped to free the phone', [...data.rows.values()].every(r => r.state === 'done') && data.blobs.size === 0, [...data.rows.values()].map(r => r.state));
  t('1: the attach carried the Drive file id and the record', attaches.every(c => /^DRV/.test(c.body.file_id) && c.body.record_type === 'wo' && c.body.record_id === 'WO-1' && c.body.wo_id === 'WO-1' && c.body.file_type === 'before'), attaches[0] && attaches[0].body);
  t('1: the session request names the WO, property and token', B.calls.find(c => c.url.endsWith('/create-upload-session')).body.wo_id === 'WO-1' && B.calls.find(c => c.url.endsWith('/create-upload-session')).token === 'tok-1');
  await B.RC.pump();
  t('1: a further pump does nothing (no double attach)', B.calls.filter(c => c.url.endsWith('/upload/attach')).length === 3);
  const C = loadPage({ data }); await C.RC.ready;
  t('1: a third load finds nothing left to do', C.calls.length === 0 && C.RC.status('wo', 'WO-1').pending === 0);
  t('1: the bar goes away when the queue is empty', B.bar().indexOf('failed') < 0 && !/uploading/.test(B.bar()));
}

// ── 8. intents go out for every file BEFORE any bytes move ──
{
  const P = loadPage({}); await P.RC.ready;
  await P.RC.enqueue(files3(), wo()); await P.RC.pump();
  const k = P.kinds();
  const firstSession = k.indexOf('/create-upload-session');
  t('8: 3 intents were posted before the first upload session', k.slice(0, 3).every(x => x === '/upload/intent') && firstSession === 3, k);
  t('8: the intent carries what the server needs', P.calls[0].body.client_row_id && P.calls[0].body.record_type === 'wo' && P.calls[0].body.record_id === 'WO-1' && P.calls[0].body.file_name === 'a.jpg' && P.calls[0].body.file_type === 'before' && P.calls[0].body.size === 1000, P.calls[0].body);
  t('8: the attach carries the stored intent id', P.calls.filter(c => c.url.endsWith('/upload/attach')).every(c => /^I\d/.test(c.body.intent_id)));
  t('8: only the Worker and Drive were called (no SMS / Twilio / QuickBooks, brief item 18)', P.calls.every(c => /^https:\/\/(maintenance-hub\.test|drive\.test)\//.test(c.url)) && !P.calls.some(c => /sms|twilio|quickbooks|notify/i.test(c.url)));
}

// ── 2. enqueue() resolves only after every blob is stored; beforeunload prompts only while writing (brief item 2) ──
{
  let release; const gate = new Promise(r => { release = r; });
  const P = loadPage({ idbOpts: { gate }, online: false }); await P.RC.ready;
  let resolved = false; const pr = P.RC.enqueue(files3(), wo()).then(r => { resolved = true; return r; });
  await settle(20);
  t('2: still not resolved while the writes are pending', resolved === false);
  const e1 = P.beforeUnload();
  t('2: leaving now is stopped (a blob is mid-write)', e1.prevented === true && /still being saved/.test(String(e1.returnValue)), e1);
  release(); await pr; await settle();
  t('2: resolved after the stores completed', resolved === true && P.data.blobs.size === 3);
  const e2 = P.beforeUnload();
  t('2: once stored, leaving is NOT stopped (the upload itself never blocks leaving)', e2.prevented === false && e2.returnValue === undefined, e2);
}

// ── 3. retry classes (brief item 3) ──
{
  const P = loadPage({}); await P.RC.ready;
  P.srv.sessionFn = () => ({ status: 500, json: { error: 'boom' } });
  await P.RC.enqueue([bytesOf('t.jpg')], wo()); await P.RC.pump();
  let row = () => P.RC.list()[0];
  t('3 transient: row stays pending, one try counted, next try 5 s away', row().state === 'pending' && row().tries === 1 && row().next_at === P.now() + 5000, row());
  const before = P.kinds().length; await P.RC.pump();
  t('3 transient: a plain pump honours the wait (no new request)', P.kinds().length === before);
  const waits = [];
  for (let i = 0; i < 5; i++) { P.advance(1); await P.RC.pump({ force: true }); waits.push(row().next_at - P.now()); }
  t('3 transient: the wait grows 5, 10, 20, 40, 60 s then stays at 60 (first 5 s checked above)', waits.join() === '10000,20000,40000,60000,60000', waits);
  t('3 transient: tries are counted on the ROW and persisted', row().tries === 6 && [...P.data.rows.values()][0].tries === 6, row());
  for (let i = 0; i < 3; i++) { P.advance(1); await P.RC.pump({ force: true }); }
  t('3 transient: after 9 failures it is still pending', row().state === 'pending' && row().tries === 9, row());
  P.advance(1); await P.RC.pump({ force: true });
  t('3 transient: the 10th failure makes it failed, with the reason', row().state === 'failed' && row().tries === 10 && /Failed 10 times: boom/.test(row().err), row());
  t('3 transient: reported to hubReportFailure exactly once', P.reports.length === 1 && /background photo upload failed/.test(P.reports[0].where) && P.reports[0].extra.record_id === 'WO-1' && P.reports[0].extra.file_name === 't.jpg', P.reports);
  t('3 transient: the bar shows a visible failed state with Retry', /1 photo failed · tap Retry/.test(P.bar()) && /Retry/.test(P.bar()) && /t\.jpg/.test(P.bar()), P.bar());
  const n = P.kinds().length; await P.RC.pump({ force: true });
  t('3 transient: a failed row is left alone (no hammering, no second report)', P.kinds().length === n && P.reports.length === 1);
  t('3 transient: the failed row is still on the phone with its blob (nothing is dropped)', P.data.blobs.size === 1 && P.RC.status('wo', 'WO-1').failed === 1);
  P.srv.sessionFn = null;
  await P.RC.retry(); await P.RC.pump({ force: true });
  t('3 retry: Retry puts it back with a fresh counter and it uploads', row().state === 'done' && P.srv.attached.size === 1, row());
}
{ // fatal: one answer, failed at once, reported once, tries untouched
  const P = loadPage({}); await P.RC.ready;
  P.srv.attachFn = () => ({ status: 400, json: { ok: false, error: 'file_type "bill" is not allowed' } });
  await P.RC.enqueue([bytesOf('f.jpg')], wo()); await P.RC.pump();
  const r = P.RC.list()[0];
  t('3 fatal: marked failed on the first answer, no tries burned', r.state === 'failed' && r.tries === 0 && /not allowed/.test(r.err), r);
  t('3 fatal: reported once', P.reports.length === 1, P.reports);
  await P.RC.pump({ force: true });
  t('3 fatal: and not retried or re-reported', P.reports.length === 1 && P.calls.filter(c => c.url.endsWith('/upload/attach')).length === 1);
}
{ // a record that is not yours: a 403 with a scope-denied code is fatal (signing in again cannot fix it)
  const P = loadPage({}); await P.RC.ready;
  P.srv.intentFn = () => ({ status: 403, json: { ok: false, error: 'This work order is not assigned to you', code: 'vendor_write_scope_denied' } });
  await P.RC.enqueue([bytesOf('n.jpg')], wo({ record_id: 'WO-2' })); await P.RC.pump();
  const r = P.RC.list()[0];
  t('3 not yours: failed and reported, never uploaded', r.state === 'failed' && /not assigned/.test(r.err) && P.reports.length === 1 && P.srv.puts === 0, { r, k: P.kinds() });
}
{ // busy (429) does not burn tries
  const P = loadPage({}); await P.RC.ready;
  P.srv.attachFn = () => ({ status: 429, json: { error: 'Sheets busy', busy: true } });
  await P.RC.enqueue([bytesOf('b.jpg')], wo()); await P.RC.pump();
  const r = P.RC.list()[0];
  t('3 busy: stays pending, tries not burned, waits', r.state === 'pending' && r.tries === 0 && r.busy_rounds === 1 && r.next_at > P.now(), r);
}

// ── 4. 401/403 = sign in again, never burns tries ──
{
  const P = loadPage({}); await P.RC.ready;
  P.srv.attachFn = () => ({ status: 401, json: { error: 'Unauthorized' } });
  await P.RC.enqueue([bytesOf('s.jpg')], wo()); await P.RC.pump();
  let r = P.RC.list()[0];
  t('4: a 401 leaves the row pending with 0 tries, flagged for sign-in, not reported as a failure', r.state === 'pending' && r.tries === 0 && r.auth === true && P.reports.length === 0, r);
  t('4: the bar says to sign in again', /1 photo waiting · sign in again to finish/.test(P.bar()) && /Try again/.test(P.bar()), P.bar());
  const n = P.kinds().length; await P.RC.pump({ force: true });
  t('4: no hammering with the same dead token', P.kinds().length === n);
  P.srv.attachFn = null; P.state.token = 'tok-2'; await P.RC.pump();
  r = P.RC.list()[0];
  t('4: a new token is picked up and the photo goes through (the Drive file was NOT uploaded again)', r.state === 'done' && P.srv.puts === 1 && P.calls.filter(c => c.url.endsWith('/upload/attach')).pop().token === 'tok-2', { r, puts: P.srv.puts });
}
{ // not signed in at all: nothing is sent, the bar says so
  const P = loadPage({ token: '' }); await P.RC.ready;
  await P.RC.enqueue([bytesOf('q.jpg')], wo()); await P.RC.pump();
  t('4: with no token nothing is sent and the bar asks for a sign-in', P.calls.length === 0 && /sign in again/.test(P.bar()), { k: P.kinds(), bar: P.bar() });
  P.state.token = 'tok-9'; await P.RC.pump();
  t('4: after sign-in it uploads', P.RC.list()[0].state === 'done');
}
{ // a shared phone: another person's photos wait for that person
  const P = loadPage({ who: 'V2' }); await P.RC.ready;
  await P.RC.enqueue([bytesOf('v.jpg')], wo({ uploader_id: 'V1' })); await P.RC.pump();
  t('4: photos queued by vendor V1 are not uploaded under vendor V2\'s login', P.calls.length === 0 && P.RC.list()[0].state === 'pending' && /sign in again/.test(P.bar()), P.kinds());
  P.state.who = 'V1'; await P.RC.pump();
  t('4: they go up when V1 is back', P.RC.list()[0].state === 'done');
}

// ── 14. attach fails after a good PUT: retry sends only /upload/attach with the stored file id ──
{
  const P = loadPage({}); await P.RC.ready;
  let n = 0; P.srv.attachFn = () => (++n === 1 ? { status: 500, json: { error: 'Sheets write failed' } } : null);
  await P.RC.enqueue([bytesOf('x.jpg')], wo()); await P.RC.pump();
  let r = P.RC.list()[0];
  t('14: after the failed attach the Drive file id is stored on the row and persisted', r.state === 'pending' && r.file_id === 'DRV1' && r.tries === 1 && [...P.data.rows.values()][0].file_id === 'DRV1', r);
  const sess = P.srv.sessions, puts = P.srv.puts; P.advance(10000); await P.RC.pump({ force: true });
  r = P.RC.list()[0];
  t('14: the retry made NO new session and NO new PUT', P.srv.sessions === sess && P.srv.puts === puts && puts === 1, { sess: P.srv.sessions, puts: P.srv.puts });
  t('14: it sent /upload/attach again with the same client_row_id and file id, and it is done', P.calls.filter(c => c.url.endsWith('/upload/attach')).length === 2 && r.state === 'done' && P.calls.filter(c => c.url.endsWith('/upload/attach')).every(c => c.body.file_id === 'DRV1'), r);
  // and the same after a reload in between
  const data = {}; const A = loadPage({ data }); await A.RC.ready; A.srv.attachFn = () => ({ status: 500, json: { error: 'down' } });
  await A.RC.enqueue([bytesOf('y.jpg')], wo()); await A.RC.pump();
  const B = loadPage({ data }); await B.RC.ready; await B.RC.pump({ force: true });
  t('14: after a RELOAD in between, still only /upload/attach (no session, no PUT)', B.kinds().filter(k => k === '/create-upload-session' || k === '/put').length === 0 && B.kinds().includes('/upload/attach') && B.RC.list()[0].state === 'done', B.kinds());
}
{ // the PUT itself failing is retried from the start with a NEW session (a Drive session is single use)
  const P = loadPage({}); await P.RC.ready;
  let n = 0; P.srv.putFail = () => (++n === 1 ? { status: 503, json: { error: 'x' } } : null);
  await P.RC.enqueue([bytesOf('z.jpg')], wo()); await P.RC.pump();
  P.advance(10000); await P.RC.pump({ force: true });
  t('14: a failed PUT asks for a new session next time and the row finishes', P.srv.sessions === 2 && P.RC.list()[0].state === 'done' && P.RC.list()[0].tries === 1, { s: P.srv.sessions, r: P.RC.list()[0] });
}

// ── 12. no IndexedDB / a write the phone rejects: loud warning, nothing silently dropped ──
{
  const P = loadPage({ idb: false }); await P.RC.ready;
  P.srv.sessionFn = () => ({ status: 500, json: { error: 'down' } });
  const made = await P.RC.enqueue(files3(), wo());
  t('12 no IDB: rows are kept in memory and marked so', made.length === 3 && made.every(r => r.mem === true), made);
  t('12 no IDB: the bar says, loudly, to stay on this page', /This phone can't hold the photo; stay on this page until it finishes\./.test(P.bar()), P.bar());
  t('12 no IDB: leaving is stopped while photos live only in memory', P.beforeUnload().prevented === true);
  t('12 no IDB: it was reported to the failure ledger', P.reports.some(r => /could not store a photo/.test(r.where)), P.reports);
  P.srv.sessionFn = null; P.advance(100000); await P.RC.pump({ force: true });
  t('12 no IDB: it still uploads from memory', P.RC.list().every(r => r.state === 'done') && P.srv.attached.size === 3, P.RC.list().map(r => r.state));
  t('12 no IDB: once done, leaving is no longer stopped', P.beforeUnload().prevented === false);
}
{
  const P = loadPage({ idbOpts: { failPut: (store) => store === 'blobs' } }); await P.RC.ready;
  P.srv.sessionFn = () => ({ status: 500, json: { error: 'down' } });
  const made = await P.RC.enqueue([bytesOf('q.jpg')], wo());
  t('12 rejecting put: the photo falls back to memory (not dropped)', made.length === 1 && made[0].mem === true && P.data.rows.size === 0, { made, rows: P.data.rows.size });
  t('12 rejecting put: loud stay-on-page warning and a reported failure', /stay on this page until it finishes/.test(P.bar()) && P.reports.some(r => /Quota|full/i.test(r.msg)), { bar: P.bar(), rep: P.reports });
  P.srv.sessionFn = null; P.advance(100000); await P.RC.pump({ force: true });
  t('12 rejecting put: and it uploads', P.RC.list()[0].state === 'done');
}

// ── status(), drafts ──
{
  const P = loadPage({ online: false }); await P.RC.ready;
  await P.RC.enqueue(files3(), wo()); await P.RC.enqueue([bytesOf('o.jpg')], wo({ record_id: 'WO-9' }));
  t('status: counts per record', P.RC.status('wo', 'WO-1').pending === 3 && P.RC.status('wo', 'WO-9').pending === 1 && P.RC.status('wo', 'WO-5').total === 0 && P.RC.status().total === 4);
  const D = loadPage({}); await D.RC.ready;
  await D.RC.enqueue([bytesOf('d1.jpg'), bytesOf('d2.jpg')], { record_type: 'trash_visit', draft_id: 'DRAFT-1', file_type: 'photo', uploader_role: 'admin', property: '12 Main St', property_id: 'TP1', session_wo_id: 'TRASH-TP1' });
  { const O = loadPage({ online: false }); await O.RC.ready; await O.RC.enqueue([bytesOf('d3.jpg')], { record_type: 'trash_visit', draft_id: 'DRAFT-2', file_type: 'photo' }); t('draft: status can be asked by draft id', O.RC.status('trash_visit', 'DRAFT-2').pending === 1 && O.RC.status('trash_visit', 'DRAFT-3').total === 0); }
  await D.RC.pump();
  const att = D.calls.filter(c => c.url.endsWith('/upload/attach'));
  t('draft: the attach carries draft_id and no record_id; the session uses the page\'s own wo id', att.length === 2 && att.every(c => c.body.draft_id === 'DRAFT-1' && c.body.record_id === '') && D.calls.find(c => c.url.endsWith('/create-upload-session')).body.wo_id === 'TRASH-TP1', att[0] && att[0].body);
  t('draft: an uploaded_unbound answer still counts as done on the phone', D.RC.list().every(r => r.state === 'done' && r.unbound === true), D.RC.list());
  t('draft: the second file reuses the first file\'s Drive folder', D.calls.filter(c => c.url.endsWith('/create-upload-session'))[1].body.folder_id === 'FOLD');
}
{ // the file types are the canonical ones
  const P = loadPage({}); await P.RC.ready;
  let err = null; await P.RC.enqueue([bytesOf('i.pdf')], wo({ file_type: 'invoice' })).catch(e => { err = e; });
  t('types: a private cost-doc type is refused at enqueue (never queued)', err && /not a background-upload type/.test(err.message) && P.RC.list().length === 0, err && err.message);
  err = null; await P.RC.enqueue([bytesOf('i.jpg')], { record_type: 'wo', file_type: 'before' }).catch(e => { err = e; });
  t('types: enqueue with no record is refused', !!err);
}

// ── F1 (review round 1): pump() or enqueue() BEFORE the IndexedDB load finishes must not stall the queue ──
{
  const P = loadPage({});                              // no await RC.ready: the page hooks (login, online) can fire this early
  const early = P.RC.pump({ retryAuth: true });
  await early; await P.RC.ready; await settle(40);
  t('F1: an early pump() settles (no promise cycle)', true);
  const made = await P.RC.enqueue([bytesOf('e1.jpg')], wo());
  await P.RC.pump(); await settle(20);
  t('F1: after an early pump, a later enqueue still uploads', P.RC.list().every(r => r.state === 'done') && P.srv.attached.size === 1, P.RC.list());
}
{
  const P = loadPage({});                              // enqueue before ready
  const pr = P.RC.enqueue(files3(), wo());
  await pr; await P.RC.ready; await P.RC.pump(); await settle(20);
  t('F1: enqueue before ready uploads all 3', P.RC.list().length === 3 && P.RC.list().every(r => r.state === 'done') && P.srv.attached.size === 3, P.RC.list().map(r => r.state));
}
{
  const data = {}; const A = loadPage({ data, online: false }); await A.RC.ready; await A.RC.enqueue([bytesOf('r.jpg')], wo());
  const B = loadPage({ data }); B.RC.pump({ retryAuth: true });   // pump while B is still loading the saved rows
  await settle(60);
  t('F1: a page that pumps while still loading finishes the saved photo', B.srv.attached.size === 1 && B.RC.list()[0].state === 'done', B.RC.list());
}

// ── F4: the bar's sub line goes through the page's translator ──
{
  const P = loadPage({}); await P.RC.ready;
  P.RC.configure({ t: (x) => '«' + x + '»' });
  P.srv.sessionFn = () => ({ status: 500, json: { error: 'boom' } });
  await P.RC.enqueue([bytesOf('t.jpg')], wo()); await P.RC.pump();
  t('F4: the "Next try in" line is translated too', /«Next try in \d+s: boom/.test(P.bar()), P.bar());
}

// ── the REAL portalUploadFiles / _upCardUpdate / _upQueuedCards from vendor.html, run against the real queue (not source greps) ──
{
  const vend = fs.readFileSync(new URL('../vendor.html', import.meta.url), 'utf8');
  const grab = (name) => { const i = vend.indexOf('function ' + name + '('); if (i < 0) throw new Error('vendor.html has no ' + name); let d = 0, j = vend.indexOf('{', i); for (let k = j; k < vend.length; k++) { if (vend[k] === '{') d++; else if (vend[k] === '}' && --d === 0) return vend.slice(i, k + 1); } throw new Error('unbalanced ' + name); };
  const wire = vend.slice(vend.indexOf('var _UP_CARD_CSS'), vend.indexOf('function _upCardUpdate'));
  const page = (o) => {
    const P = loadPage(o || {});
    const sb = P.sandbox, containers = {};
    sb.document.getElementById = (id) => (containers[id] = containers[id] || makeEl('div'));
    Object.assign(sb, { t: s => s, esc: s => String(s), esT: s => s, session: { vendor_id: 'V1' }, _activeUploads: 0 });
    vm.runInContext([wire, grab('_upCardUpdate'), grab('_upQueuedCards'), grab('_upRedrawQueued'), grab('portalUploadFiles')].join('\n'), sb);
    return Object.assign(P, { containers, input: (n) => ({ files: Array.from({ length: n }, (_, i) => bytesOf('p' + i + '.jpg')), value: 'C:\\fakepath' }) });
  };
  const V = page({}); await V.RC.ready;
  const inp = V.input(3);
  V.sandbox.portalUploadFiles(inp, 'WO-1', '1 Main St', 'before', 'uploads-before-WO-1');
  const box = V.containers['uploads-before-WO-1'];
  t('page: three placeholder cards appear at once and the picker is freed', box.children.length === 3 && inp.value === '', { n: box.children.length, v: inp.value });
  t('page: the page is held (no auto refresh) while the photos are being saved', V.sandbox._activeUploads === 3);
  await settle(30);
  t('page: after saving, the 3 rows are queued for WO-1 as "before" by V1 and the hold is released', V.sandbox._activeUploads === 0 && V.RC.list().length === 3 && V.RC.list().every(r => r.record_id === 'WO-1' && r.file_type === 'before' && r.uploader_id === 'V1'), V.RC.list());
  await V.RC.pump(); await settle(30);
  t('page: each card ends as a finished link once uploaded', V.RC.list().every(r => r.state === 'done') && box.children.every(c => /p\d\.jpg/.test(c.innerHTML || '') && c.style.borderColor === 'var(--accent2)'), box.children.map(c => c.innerHTML));
  t('page: nothing but the queue was used (no direct /upload-photo or old _uploadOneFile path)', V.kinds().every(k => /^\/(upload\/intent|create-upload-session|put|upload\/attach)$/.test(k)), V.kinds());
}
{ // F5: a rebuilt list gets the queued card back, once
  const V2 = (() => { const P = loadPage({ online: false }); return P; })();
  const vend = fs.readFileSync(new URL('../vendor.html', import.meta.url), 'utf8');
  const wire = vend.slice(vend.indexOf('var _UP_CARD_CSS'), vend.indexOf('function _upCardUpdate'));
  const grab = (name) => { const i = vend.indexOf('function ' + name + '('); let d = 0, j = vend.indexOf('{', i); for (let k = j; k < vend.length; k++) { if (vend[k] === '{') d++; else if (vend[k] === '}' && --d === 0) return vend.slice(i, k + 1); } };
  const sb = V2.sandbox, boxes = {}; sb.document.getElementById = (id) => (boxes[id] = boxes[id] || makeEl('div'));
  Object.assign(sb, { t: s => s, esc: s => String(s), esT: s => s, session: { vendor_id: 'V1' }, _activeUploads: 0 });
  vm.runInContext([wire, grab('_upCardUpdate'), grab('_upQueuedCards'), grab('_upRedrawQueued'), grab('portalUploadFiles')].join('\n'), sb);
  await V2.RC.ready;
  sb.portalUploadFiles({ files: [bytesOf('q.jpg')], value: 'x' }, 'WO-1', '1 Main St', 'before', 'uploads-before-WO-1'); await settle(30);
  const fresh = makeEl('div'); fresh.appendChild(Object.assign(makeEl('span'), { className: 'upload-ph' }));   // the list was rebuilt: a new, empty container
  sb._upQueuedCards(fresh, 'WO-1', 'before'); sb._upQueuedCards(fresh, 'WO-1', 'before');
  t('F5: after a rebuild the queued photo has a card again, exactly one', fresh.children.filter(c => !/upload-ph/.test(c.className)).length === 1, fresh.children.length);
  const other = makeEl('div'); sb._upQueuedCards(other, 'WO-1', 'after'); sb._upQueuedCards(other, 'WO-9', 'before');
  t('F5: other work orders and other photo types get no card', other.children.length === 0);
}
{ // the queue script missing: a visible failure and a report, not a silent drop
  const V3 = (() => { const P = loadPage({}); return P; })();
  const sb = V3.sandbox; const vend = fs.readFileSync(new URL('../vendor.html', import.meta.url), 'utf8');
  const wire = vend.slice(vend.indexOf('var _UP_CARD_CSS'), vend.indexOf('function _upCardUpdate'));
  const grab = (name) => { const i = vend.indexOf('function ' + name + '('); let d = 0, j = vend.indexOf('{', i); for (let k = j; k < vend.length; k++) { if (vend[k] === '{') d++; else if (vend[k] === '}' && --d === 0) return vend.slice(i, k + 1); } };
  const box = makeEl('div'); sb.document.getElementById = () => box;
  Object.assign(sb, { t: s => s, esc: s => String(s), esT: s => s, session: { vendor_id: 'V1' }, _activeUploads: 0 });
  vm.runInContext([wire, grab('_upCardUpdate'), grab('_upQueuedCards'), grab('_upRedrawQueued'), grab('portalUploadFiles')].join('\n'), sb);
  sb.RCUpload = undefined;
  sb.portalUploadFiles({ files: [bytesOf('m.jpg')], value: 'x' }, 'WO-1', '1 Main St', 'before', 'x');
  t('page: with no queue script the card says so in red and the failure is reported', /did not load/.test(box.children[0]._text) && box.children[0].style.color === 'var(--danger)' && V3.reports.some(r => r.where === 'vendor_photo_upload_not_queued'), { c: box.children[0] && box.children[0]._text, r: V3.reports });
}

// ── FIX-1 (re-review): after a reload the queued cards must come back once the queue has loaded, even when the attachments request wins the race ──
{
  const vend = fs.readFileSync(new URL('../vendor.html', import.meta.url), 'utf8');
  const grab = (name) => { const i = vend.indexOf('function ' + name + '('); let d = 0, j = vend.indexOf('{', i); for (let k = j; k < vend.length; k++) { if (vend[k] === '{') d++; else if (vend[k] === '}' && --d === 0) return vend.slice(i, k + 1); } };
  t('FIX-1: the attachments renderer (loadPortalAttachments) still calls _upQueuedCards for every container', /_upQueuedCards\(el, woId, type\)/.test(grab('loadPortalAttachments')));
  const wire = vend.slice(vend.indexOf('var _UP_CARD_CSS'), vend.indexOf('function _upCardUpdate'));
  const data = {}; const A = loadPage({ data, online: false }); await A.RC.ready; await A.RC.enqueue([bytesOf('s1.jpg'), bytesOf('s2.jpg')], wo());
  let release; const gate = new Promise(r => { release = r; });
  const B = loadPage({ data, online: false, idbOpts: { gate } });           // slow phone: the saved rows are not loaded yet
  const sb = B.sandbox, boxes = {};
  for (const id of ['uploads-before-WO-1', 'uploads-after-WO-1']) { const c = makeEl('div'); c.appendChild(Object.assign(makeEl('span'), { className: 'upload-ph' })); boxes[id] = c; }
  sb.document.getElementById = (id) => boxes[id] || null;
  Object.assign(sb, { t: s => s, esc: s => String(s), esT: s => s, session: { vendor_id: 'V1' }, _activeUploads: 0 });
  vm.runInContext([wire, grab('_upCardUpdate'), grab('_upQueuedCards'), grab('_upRedrawQueued')].join('\n'), sb);
  sb._upQueuedCards(boxes['uploads-before-WO-1'], 'WO-1', 'before');          // the attachments reply arrives FIRST: nothing queued is known yet
  t('FIX-1: before the queue has loaded there is nothing to draw', boxes['uploads-before-WO-1'].children.length === 1);
  await settle(20); release(); await B.RC.ready; await settle(30);
  const cards = boxes['uploads-before-WO-1'].children.filter(c => !/upload-ph/.test(c.className));
  t('FIX-1: once the queue is ready the 2 saved photos get their cards back', cards.length === 2, boxes['uploads-before-WO-1'].children.length);
  t('FIX-1: and a container for another photo type gets none', boxes['uploads-after-WO-1'].children.length === 1);
  sb._upRedrawQueued(); sb._upQueuedCards(boxes['uploads-before-WO-1'], 'WO-1', 'before');
  t('FIX-1: redrawing again adds no duplicate', boxes['uploads-before-WO-1'].children.filter(c => !/upload-ph/.test(c.className)).length === 2);
}

// ── re-review N3: a pump asked for while one is running keeps its options (force / retryAuth) ──
{
  const P = loadPage({}); await P.RC.ready;
  P.srv.sessionFn = () => ({ status: 500, json: { error: 'boom' } });
  await P.RC.enqueue([bytesOf('n3.jpg')], wo()); await P.RC.pump();          // now waiting 5 s for its next try
  P.srv.sessionFn = null;
  const first = P.RC.pump();                                                  // a pass that finds nothing due ...
  const second = P.RC.pump({ force: true });                                  // ... and a forced one queued behind it
  await first; await second; await settle(20);
  t('N3: the forced pump queued behind a running one still runs forced (the waiting photo goes up)', P.RC.list()[0].state === 'done', P.RC.list()[0]);
}

// ── a second tab's lease ──
{
  const data = {}; const A = loadPage({ data, online: false }); await A.RC.ready;
  await A.RC.enqueue([bytesOf('l.jpg')], wo());
  const row = [...data.rows.values()][0]; row.lease_owner = 'another-tab'; row.lease_until = A.now() + 60000; data.rows.set(row.id, row);
  const B = loadPage({ data, clock: A.now() }); await B.RC.ready; await B.RC.pump();
  t('lease: a row another tab is working on is skipped', B.calls.length === 0, B.kinds());
}

// ── Dec 18 2026 (crew page): optional paths / extra / signin. The DEFAULT config must stay exactly what the vendor portal and the trash page always used ──
{
  const P = loadPage({}); await P.RC.ready;
  await P.RC.enqueue([bytesOf('d.jpg')], wo()); await P.RC.pump();
  const urls = P.calls.filter(c => !/drive\.test/.test(c.url)).map(c => c.url.replace('https://maintenance-hub.test', ''));
  t('default config: the same three paths, in the same order', urls.join() === '/upload/intent,/create-upload-session,/upload/attach', urls);
  const ib = P.calls[0].body, sb = P.calls.find(c => c.url.endsWith('/create-upload-session')).body, ab = P.calls.find(c => c.url.endsWith('/upload/attach')).body;
  t('default config: intent body has exactly the keys it always had', Object.keys(ib).join() === 'client_row_id,record_type,record_id,draft_id,wo_id,file_name,file_type,size,mime_type,property_id,visit_date', Object.keys(ib));
  t('default config: session body has exactly the keys it always had', Object.keys(sb).join() === 'wo_id,property,property_id,file_name,file_type,mime_type,origin', Object.keys(sb));
  t('default config: attach body has exactly the keys it always had', Object.keys(ab).join() === 'client_row_id,intent_id,record_type,record_id,draft_id,wo_id,file_id,file_url,file_name,file_type,mime_type,size,drive_name,wo_folder_id,wo_folder_url,property_id,visit_date,replaces_issue_id', Object.keys(ab));   // queue #454 added replaces_issue_id (blank unless a replacement)
  t('default config: every Worker call carries the X-Auth-Token header', P.calls.filter(c => !/drive\.test/.test(c.url)).every(c => c.token === 'tok-1'));
  const none = loadPage({ token: '' }); await none.RC.ready;
  await none.RC.enqueue([bytesOf('n.jpg')], wo()); await none.RC.pump();
  t('default config: no token = nothing is sent (the bar says sign in)', none.calls.length === 0 && /sign in again/.test(none.bar()), none.bar());
}
{
  const P = loadPage({ token: '', configure: false }); await P.RC.ready;
  await P.RC.enqueue([bytesOf('old.jpg')], wo());   // a photo from a page with the default scope (vendor / trash) sits in the same phone queue
  P.RC.configure({ uploader: () => 'per_1', token: () => '', signin: false, scope: 'crew', paths: { intent: '/crew/c/upload/intent', session: '/crew/c/create-upload-session', attach: '/crew/c/upload/attach' }, extra: () => ({ k: 'LINK', site_id: 'site_1' }) });
  await P.RC.enqueue([bytesOf('c.jpg')], { record_type: 'crew_visit', record_id: 'v|site_1|2026-12-18|per_1', file_type: 'photo', uploader_role: 'crew', uploader_id: 'per_1', label: 'Visit' }); await P.RC.pump();
  const w = P.calls.filter(c => !/drive\.test/.test(c.url));
  t('crew config: the three crew paths are used', w.map(c => c.url.replace('https://maintenance-hub.test', '')).join() === '/crew/c/upload/intent,/crew/c/create-upload-session,/crew/c/upload/attach', w.map(c => c.url));
  t('crew config: the link and place ride on every body, the queue\'s own keys win', w.every(c => c.body.k === 'LINK' && c.body.site_id === 'site_1') && w[0].body.record_type === 'crew_visit' && w[0].body.record_id === 'v|site_1|2026-12-18|per_1');
  t('crew config: no X-Auth-Token header is sent', w.every(c => c.token === undefined), w.map(c => c.token));
  t('crew config: the photo went all the way up without a Hub login', P.RC.list().filter(r => r.scope === 'crew')[0].state === 'done' && P.srv.attached.size === 1, P.RC.list());
  t('crew config: a photo made by a page with another scope is left alone (it waits for its own page)', P.RC.list().filter(r => r.scope === '').every(r => r.state === 'pending') && w.length === 3, P.RC.list().map(r => [r.scope, r.state]));
}


// ── Phase 2 (queue #454): a terminal failure opens a lasting warning on the server ──
{ // 1. a failed photo posts exactly one warning with the row's own fields and error; a retry that fails again does not post a second
  const P = loadPage({ who: 'V1' }); await P.RC.ready;
  P.srv.attachFn = () => ({ status: 400, json: { ok: false, error: 'file_type "bill" is not allowed' } });
  await P.RC.enqueue([bytesOf('w1.jpg')], wo()); await P.RC.pump(); await settle();
  const iss = P.calls.filter(c => c.url.endsWith('/upload/issue'));
  const r = P.RC.list()[0];
  t('P2 warning: one POST /upload/issue for the failed photo', iss.length === 1 && iss[0].token === 'tok-1', iss.map(c => c.url));
  t('P2 warning: it carries the record, file name and the error text', iss[0].body.client_row_id === r.id && iss[0].body.record_type === 'wo' && iss[0].body.record_id === 'WO-1' && iss[0].body.file_name === 'w1.jpg' && /not allowed/.test(iss[0].body.error), iss[0].body);
  t('P2 warning: the row remembers it is posted (and its id), so it is not posted twice', r.issue_posted === true && r.issue_id === 'ISS1', r);
  await P.RC.retry(); await P.RC.pump({ force: true }); await settle();
  t('P2 warning: Retry that fails again posts no second warning', P.calls.filter(c => c.url.endsWith('/upload/issue')).length === 1, P.calls.filter(c => c.url.endsWith('/upload/issue')).length);
}
{ // 2. the warning could not be posted (server down): reported once, the row stays failed, the NEXT page load posts it exactly once
  const data = {};
  const A = loadPage({ data, who: 'V1' }); await A.RC.ready;
  A.srv.attachFn = () => ({ status: 400, json: { ok: false, error: 'gone wrong' } });
  A.srv.issueFn = () => ({ status: 500, json: { ok: false, error: 'sheet down' } });
  await A.RC.enqueue([bytesOf('w2.jpg')], wo()); await A.RC.pump(); await settle();
  const rA = A.RC.list()[0];
  t('P2 backfill: the warning post failed, so the row is not marked posted and the failure is reported (not silent)', rA.state === 'failed' && !rA.issue_posted && A.reports.some(x => /warning could not be opened/.test(x.where) && /sheet down/.test(x.msg)), { rA, rep: A.reports });
  const B = loadPage({ data, who: 'V1', clock: A.now() }); await B.RC.ready; await settle();
  const post = B.calls.filter(c => c.url.endsWith('/upload/issue'));
  t('P2 backfill: the next load posts the missing warning for the already-failed row, once', post.length === 1 && post[0].body.client_row_id === rA.id && B.RC.list()[0].issue_posted === true, { n: post.length, row: B.RC.list()[0] });
  const C = loadPage({ data, who: 'V1', clock: B.now() }); await C.RC.ready; await settle();
  t('P2 backfill: a third load posts nothing more', C.calls.filter(c => c.url.endsWith('/upload/issue')).length === 0);
}
{ // 3. who may post: not the crew page, not another person's row, not a page with no sign-in
  const P = loadPage({ token: '', configure: false }); await P.RC.ready;
  P.RC.configure({ uploader: () => 'per_1', token: () => '', signin: false, scope: 'crew', paths: { intent: '/crew/c/upload/intent', session: '/crew/c/create-upload-session', attach: '/crew/c/upload/attach' }, extra: () => ({ k: 'LINK', site_id: 'site_1' }) });
  P.srv.attachFn = () => ({ status: 400, json: { ok: false, error: 'nope' } });
  await P.RC.enqueue([bytesOf('c.jpg')], { record_type: 'crew_visit', record_id: 'V1', file_type: 'photo', uploader_role: 'crew', uploader_id: 'per_1' }).catch(() => {});
  await P.RC.pump({ force: true }); await settle();
  t('P2 who: setup: the crew photo really did fail', P.RC.list().some(r => r.scope === 'crew' && r.state === 'failed'), P.RC.list().map(r => [r.scope, r.state]));
  t('P2 who: the crew page (custom paths, no sign-in) never posts a warning', P.calls.filter(c => c.url.endsWith('/upload/issue')).length === 0);
  const Q = loadPage({ who: 'V2' }); await Q.RC.ready;
  Q.srv.attachFn = () => ({ status: 400, json: { ok: false, error: 'nope' } });
  await Q.RC.enqueue([bytesOf('x.jpg')], wo({ uploader_id: 'V1' })); await Q.RC.pump(); await settle();
  t('P2 who: a row made by another vendor on a shared phone is not posted by this vendor\'s session', Q.calls.filter(c => c.url.endsWith('/upload/issue')).length === 0);
}
{ // 4. a replacement carries the warning id on its attach
  const P = loadPage({ who: 'V1' }); await P.RC.ready;
  await P.RC.enqueue([bytesOf('rep.jpg')], wo({ replaces_issue_id: 'ISS7' })); await P.RC.pump(); await settle();
  const ab = P.calls.find(c => c.url.endsWith('/upload/attach')).body;
  t('P2 replace: the attach for a replacement names the warning it replaces', ab.replaces_issue_id === 'ISS7' && P.RC.list()[0].state === 'done', ab);
  const P2 = loadPage({ who: 'V1' }); await P2.RC.ready;
  await P2.RC.enqueue([bytesOf('norep.jpg')], wo()); await P2.RC.pump(); await settle();
  t('P2 replace: an ordinary photo sends a blank replaces_issue_id', P2.calls.find(c => c.url.endsWith('/upload/attach')).body.replaces_issue_id === '', P2.calls.find(c => c.url.endsWith('/upload/attach')).body);
}
{ // 5. reconcile / dismiss: only failed rows whose warning was posted and is no longer open are dropped from the phone
  const P = loadPage({ who: 'V1' }); await P.RC.ready;
  P.srv.attachFn = (b) => (/keep|open/.test(b.file_name) || true) ? ({ status: 400, json: { ok: false, error: 'bad' } }) : null;
  await P.RC.enqueue([bytesOf('gone.jpg'), bytesOf('open.jpg')], wo()); await P.RC.pump(); await settle();
  const rows = P.RC.list(); const gone = rows.find(r => r.file_name === 'gone.jpg'), open = rows.find(r => r.file_name === 'open.jpg');
  t('P2 reconcile: setup: two failed rows, both posted, both with an intent id', gone.state === 'failed' && open.state === 'failed' && gone.issue_posted && open.issue_posted && gone.intent_id && open.intent_id, rows);
  const n = await P.RC.reconcile([open.intent_id]);
  const after = P.RC.list();
  t('P2 reconcile: the row whose warning is no longer open is dropped, with its stored photo; the one still open stays', n === 1 && after.length === 1 && after[0].file_name === 'open.jpg' && P.data.blobs.size === 1 && P.data.rows.size === 1, { n, after, blobs: P.data.blobs.size });
  const n2 = await P.RC.reconcile([]);
  t('P2 reconcile: an empty open list drops what is left', n2 === 1 && P.RC.list().length === 0);
  const P3 = loadPage({ who: 'V1', online: false }); await P3.RC.ready;
  await P3.RC.enqueue([bytesOf('p.jpg')], wo()); await settle();
  t('P2 reconcile: a pending (not failed) row is never dropped, even when nothing is open', (await P3.RC.reconcile([])) === 0 && P3.RC.list().length === 1 && (await P3.RC.dismiss(P3.RC.list()[0].id)) === false && P3.RC.list().length === 1);
}

console.log(`\n${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
