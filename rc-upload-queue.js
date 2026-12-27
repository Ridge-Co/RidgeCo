/* rc-upload-queue.js - background photo uploads, Phase 1 (Dec 2 2026). Brief: context/BACKGROUND_PHOTO_UPLOADS_BUILD_BRIEF_v1.0.md.
 *
 * What it does: a person picks photos, the page hands them to RCUpload.enqueue(), and the photos are first written to this phone (IndexedDB), so leaving the page,
 * tapping Save / Next / Close or reloading never loses them. A queue then uploads them one at a time: POST /upload/intent (the server learns a file is coming),
 * POST /create-upload-session, PUT the bytes straight to Google Drive, POST /upload/attach (the server attaches the Drive file to the record, idempotently).
 * A bar at the bottom of the screen says what is happening. The queue resumes by itself the next time ANY page that includes this script opens on the same site address.
 *
 * Page use (plain script, no build tools; needs rc-ui.css for the bar's look):
 *   <script src="rc-upload-queue.js"></script>
 *   RCUpload.configure({ worker: function(){ return WORKER; }, token: function(){ return SECRET; }, uploader: function(){ return vendorId; }, t: esT });
 *   RCUpload.enqueue(fileList, { record_type:'wo', record_id:'WO-12', file_type:'before', uploader_role:'vendor', uploader_id:'V1', property:'1 Main St', label:'WO-12' })
 *     .then(function(rows){ ... });                    // resolves once EVERY blob is stored on the phone: that is the "safe to leave" moment
 *   RCUpload.status('wo', 'WO-12')  ->  { pending, failed, total }      (also matches a draft id, for records that do not exist yet)
 *   RCUpload.pump()  ->  Promise                        (runs on load, after each enqueue, when back online, when the tab is shown again)
 *   RCUpload.onChange(fn) -> off()                      (fn({type:'state'|'done'|'failed', row}) for each row change)
 *   RCUpload.list(filter) / RCUpload.retry(id)          (rows as plain objects / put a failed row back in the queue)
 * Other pages (the crew page, Dec 18 2026) may configure three more things, all optional: paths { intent, session, attach } (default '/upload/intent', '/create-upload-session',
 * '/upload/attach'), extra() (an object merged into every JSON body, e.g. the person's own link; default {}) scope:'crew' (rows made on this page are only worked by pages with the same scope; default '' = every existing page) and signin:false (no Hub login on this page: the queue runs with
 * an empty token and sends no X-Auth-Token header; default true = nothing is sent until there is a token). With none of them set, nothing differs from before.
 * Draft binding: a record that does not exist yet (a trash visit) enqueues with { record_type:'trash_visit', draft_id:<uuid> } and no record_id; the record's own
 * save call sends the same draft_id and the server binds the already-uploaded files to it.
 *
 * Dec 26 2026 (queue #454, Phase 2): a terminal failure ALSO opens a lasting warning on the server (POST /upload/issue, idempotent per photo) that stays open until the photo is
 * replaced (enqueue with replaces_issue_id), marked Not needed, or its work order is voided / cancelled. A failed row that never got its warning (phone was offline) posts it on
 * the next load. RCUpload.reconcile(openIntentIds) drops failed rows whose warning has since closed. The crew page (custom paths, no sign-in) never posts warnings.
 *
 * Rules this file follows (CLAUDE.md): nothing fails silently. A terminal failure goes to window.hubReportFailure once and stays on screen as "failed" until Retry.
 * One persisted try counter per row covers session + PUT + attach. A Drive upload session is single use, so once the PUT succeeded the Drive file id is stored on the row
 * and a failed attach is retried alone (the bytes are never uploaded twice). 401 / 403 never burn tries: the row waits for a sign-in. beforeunload prompts only
 * while a blob is still being written to the phone, or while a photo exists only in memory because the phone could not store it (then it says so, loudly).
 * No IndexedDB, or a write the phone rejects (full, private mode): the photo is kept in memory and the bar says "stay on this page until it finishes".
 */
(function () {
  'use strict';
  if (window.RCUpload) return;

  var DB_NAME = 'rc_upload_queue', ROWS = 'rows', BLOBS = 'blobs';
  var MAX_TRIES = 10, BACKOFF = [5, 10, 20, 40, 60], MAX_BUSY_ROUNDS = 30, LEASE_MS = 120000, DONE_KEEP_MS = 86400000;
  var CALL_TIMEOUT_MS = 60000, PUT_TIMEOUT_MS = 240000;
  var FILE_TYPES = ['photo', 'before', 'after', 'receipt', 'report', 'video', 'document'];
  var OWNER = 'p' + Math.random().toString(36).slice(2) + Date.now().toString(36);

  var cfg = {
    worker: function () { return String(window.WORKER || '').replace(/\/+$/, ''); },
    token: function () { return String(window.AUTH_TOKEN || window.SECRET || ''); },
    uploader: function () { return ''; },
    t: function (s) { return s; },
    // Optional, for pages that are not the Hub (the crew page, Dec 18 2026). Defaults are exactly what the vendor portal and the trash page have always used.
    paths: { intent: '/upload/intent', session: '/create-upload-session', attach: '/upload/attach' },   // the three Worker routes
    extra: function () { return {}; },                                                                   // merged into every JSON body (e.g. the person's own link)
    scope: '',                                                                                           // rows are only worked by a page with the same scope (crew page = 'crew'), so two kinds of pages that share this phone's queue never send each other's photos to the wrong routes
    signin: true                                                                                         // false = this page has no Hub login: the queue runs without a token and sends no X-Auth-Token
  };
  var rows = {};                 // id -> row (no blob): the in-memory mirror of the rows store
  var memBlobs = {};             // id -> blob, only for rows the phone could not store
  var folders = {};              // 'record_type:record_id|draft' -> { id, url } so a batch reuses one Drive folder
  var listeners = [];
  var pendingOpts = null, dbp = null, noIdb = false, idbFault = '', writing = 0, pumping = false, pumpAgain = false, pumpP = null, timer = null;
  var authBlockedToken = null, bar = null, barPrevPad = null, doneFlashUntil = 0, flashCount = 0, flashTimer = null, loaded = false;

  function now() { return Date.now(); }
  function T(s) { try { return cfg.t(s); } catch (e) { return s; } }   // silent-ok: a broken translator shows the English text

  function uuid() {
    try { if (window.crypto && window.crypto.randomUUID) return window.crypto.randomUUID(); } catch (e) { /* the random id below is used instead */ }   // silent-ok: falls back to a random id
    return 'r' + now().toString(36) + Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10);
  }
  function report(where, msg, extra) {
    if (typeof window.hubReportFailure === 'function') { try { window.hubReportFailure(where, msg, extra || {}); return; } catch (e) { console.error('hubReportFailure threw', e); /* silent-ok: the reporter itself failed, console is all that is left */ } }
    console.error('[rc-upload-queue] ' + where + ': ' + msg);
  }
  function emit(type, row) {
    listeners.slice().forEach(function (fn) { try { fn({ type: type, row: plain(row) }); } catch (e) { report('upload queue listener', String((e && e.message) || e), { row_id: row && row.id }); } });
  }
  function plain(r) { var o = {}; for (var k in r) if (Object.prototype.hasOwnProperty.call(r, k)) o[k] = r[k]; o.mem = !!memBlobs[r.id]; if (r.busy && r.state === 'pending') o.state = 'uploading'; delete o.lease_owner; delete o.lease_until; return o; }

  // ---- IndexedDB (copy of field-inspect's pattern, two stores: small rows that change often, big blobs written once) ----
  function openDb() {
    if (dbp) return dbp;
    dbp = new Promise(function (resolve) {
      if (!window.indexedDB) { noIdb = true; idbFault = 'this browser has no IndexedDB'; resolve(null); return; }
      try {
        var rq = window.indexedDB.open(DB_NAME, 1);
        rq.onupgradeneeded = function () { var d = rq.result; d.createObjectStore(ROWS, { keyPath: 'id' }); d.createObjectStore(BLOBS, { keyPath: 'id' }); };
        rq.onsuccess = function () { resolve(rq.result); };
        rq.onerror = function () { noIdb = true; idbFault = String((rq.error && rq.error.message) || 'IndexedDB would not open'); resolve(null); };
        rq.onblocked = function () { noIdb = true; idbFault = 'IndexedDB is blocked'; resolve(null); };
      } catch (e) { noIdb = true; idbFault = String((e && e.message) || e); resolve(null); }
    });
    return dbp;
  }
  // fn(tx) issues requests; the promise resolves when the whole transaction completes, with whatever fn returned.
  function idb(stores, mode, fn) {
    return openDb().then(function (db) {
      if (!db) return Promise.reject(new Error('no IndexedDB'));
      return new Promise(function (resolve, reject) {
        var tx, out;
        try { tx = db.transaction(stores, mode); out = fn(tx); } catch (e) { reject(e); return; }
        tx.oncomplete = function () { resolve(typeof out === 'function' ? out() : out); };
        tx.onerror = function () { reject(tx.error || new Error('Local storage error')); };
        tx.onabort = function () { reject(tx.error || new Error('Local storage aborted (is the phone out of space?)')); };
      });
    });
  }
  function saveRow(row) {
    rows[row.id] = row;
    if (noIdb || memOnly(row)) { emit('state', row); return Promise.resolve(); }
    return idb([ROWS], 'readwrite', function (tx) { tx.objectStore(ROWS).put(row); }).catch(function (e) {
      // The row could not be persisted; the in-memory mirror still has it, so this run keeps going. Say so, once.
      report('upload queue: could not save a row on this phone', String((e && e.message) || e), { row_id: row.id });
    });
  }
  function memOnly(row) { return !!memBlobs[row.id]; }
  function getBlob(id) {
    if (memBlobs[id]) return Promise.resolve(memBlobs[id]);
    return idb([BLOBS], 'readonly', function (tx) { var rq = tx.objectStore(BLOBS).get(id); return function () { return rq.result ? rq.result.blob : null; }; });
  }
  function dropBlob(id) {
    delete memBlobs[id];
    if (noIdb) return Promise.resolve();
    return idb([BLOBS], 'readwrite', function (tx) { tx.objectStore(BLOBS).delete(id); }).catch(function (e) { report('upload queue: could not free a stored photo', String((e && e.message) || e), { row_id: id }); });
  }
  function loadAll() {
    return openDb().then(function (db) {
      if (!db) return;
      return idb([ROWS], 'readonly', function (tx) { var rq = tx.objectStore(ROWS).getAll(); return function () { return rq.result || []; }; }).then(function (list) {
        var cutoff = now() - DONE_KEEP_MS;
        list.forEach(function (r) {
          if (rows[r.id]) return;
          if (r.state === 'done' && Date.parse(r.done_at || r.created_at || '') < cutoff) { idb([ROWS], 'readwrite', function (tx) { tx.objectStore(ROWS).delete(r.id); }).catch(function (e) { report('upload queue: could not clear an old row', String((e && e.message) || e), { row_id: r.id }); }); return; }
          rows[r.id] = r;
        });
      });
    }).catch(function (e) { report('upload queue: could not read the saved photos on this phone', String((e && e.message) || e)); });
  }

  // ---- unload guard: only while a blob is being written, or a photo lives only in memory ----
  var guardOn = false;
  function memPending() { var n = 0; for (var id in memBlobs) if (rows[id] && rows[id].state !== 'done') n++; return n; }
  function onBeforeUnload(e) {
    if (writing > 0 || memPending() > 0) { e.preventDefault(); e.returnValue = T(memPending() > 0 ? 'This phone can\'t hold the photo; stay on this page until it finishes.' : 'Your photos are still being saved on this phone.'); return e.returnValue; }
  }
  function ensureGuard() { if (!guardOn) { guardOn = true; window.addEventListener('beforeunload', onBeforeUnload); } }

  // ---- enqueue ----
  function toArray(files) { var a = []; if (!files) return a; for (var i = 0; i < files.length; i++) a.push(files[i]); return a; }
  function enqueue(files, ctx) {
    ctx = ctx || {};
    var list = toArray(files);
    if (!list.length) return Promise.resolve([]);
    var rtype = String(ctx.record_type || ''), rid = String(ctx.record_id || ''), did = String(ctx.draft_id || '');
    var ftype = String(ctx.file_type || 'photo').toLowerCase();
    if (!rtype || (!rid && !did)) return Promise.reject(new Error('RCUpload.enqueue needs record_type and record_id (or draft_id)'));
    if (FILE_TYPES.indexOf(ftype) < 0) return Promise.reject(new Error('RCUpload.enqueue: file_type "' + ftype + '" is not a background-upload type'));
    ensureGuard();
    writing += list.length;
    var made = list.map(function (f) {
      return {
        id: uuid(), record_type: rtype, record_id: rid, draft_id: did, file_type: ftype,
        uploader_role: String(ctx.uploader_role || ''), uploader_id: String(ctx.uploader_id || ''), label: String(ctx.label || ''),
        property: String(ctx.property || ''), property_id: String(ctx.property_id || ''), session_wo_id: String(ctx.session_wo_id || ''), visit_date: String(ctx.visit_date || ''),
        file_name: String(f.name || 'photo'), mime: String(f.type || 'application/octet-stream'), size: Number(f.size) || 0,
        state: 'pending', tries: 0, busy_rounds: 0, err: '', created_at: new Date().toISOString(), next_at: 0, intent_id: '', file_id: '', file_url: '',
        folder_id: '', folder_url: '', drive_name: '', reported: false, auth: false, scope: cfg.scope,
        replaces_issue_id: String(ctx.replaces_issue_id || ''), issue_posted: false, issue_id: ''
      };
    });
    render();
    return Promise.all(made.map(function (row, i) { return storeNew(row, list[i]); })).then(function () {
      writing -= list.length;
      render();
      pump();
      return made.map(plain);
    });
  }
  // Never rejects: a phone that cannot store the file falls back to memory, loudly.
  function storeNew(row, blob) {
    return openDb().then(function (db) {
      if (!db) { toMemory(row, blob, idbFault || 'no IndexedDB'); return; }
      return idb([ROWS, BLOBS], 'readwrite', function (tx) { tx.objectStore(BLOBS).put({ id: row.id, blob: blob }); tx.objectStore(ROWS).put(row); }).then(function () { rows[row.id] = row; }, function (e) { toMemory(row, blob, String((e && e.message) || e)); });
    });
  }
  function toMemory(row, blob, why) {
    memBlobs[row.id] = blob; rows[row.id] = row;
    report('upload queue: this phone could not store a photo, it will upload only while the page stays open', why, { row_id: row.id, file_name: row.file_name });
  }

  // ---- network ----
  function extraBody() { var x = {}; try { x = cfg.extra() || {}; } catch (e) { report('upload queue: extra() threw', String((e && e.message) || e)); } return x; }
  function post(path, body, timeoutMs) {
    var ctl = window.AbortController ? new AbortController() : null, timedOut = false;
    var to = setTimeout(function () { timedOut = true; if (ctl) ctl.abort(); }, timeoutMs || CALL_TIMEOUT_MS);
    var tok = cfg.token(), hdrs = { 'Content-Type': 'application/json' };
    if (tok) hdrs['X-Auth-Token'] = tok;
    var opts = { method: 'POST', headers: hdrs, body: JSON.stringify(Object.assign({}, extraBody(), body)) };
    if (ctl) opts.signal = ctl.signal;
    return fetch(cfg.worker() + path, opts).then(function (res) {
      clearTimeout(to);
      return res.text().then(function (txt) {
        var j = null; try { j = JSON.parse(txt); } catch (e) { j = null; }
        return { status: res.status, ok: res.ok, json: j };
      });
    }, function () { clearTimeout(to); return { network: true, timedOut: timedOut, status: 0, ok: false, json: null }; });
  }
  // Sorts one answer into what the queue should do: ok | auth | busy | fatal | network | transient
  function classify(r, what) {
    var j = r.json || {}, msg = String(j.error || j.message || ('HTTP ' + r.status));
    if (r.network) return { kind: 'network', text: r.timedOut ? 'the server did not answer in time' : 'no connection to the server' };
    if (r.ok && j.ok !== false && j.success !== false && !j.error) return { kind: 'ok' };
    if (r.status === 403 && /_scope_denied$/.test(String(j.code || ''))) return { kind: 'fatal', text: msg };   // signing in again cannot fix a record that is not yours
    if (r.status === 401 || r.status === 403) return { kind: 'auth', text: 'Not signed in (' + msg + ')' };
    if (r.status === 429 || j.busy) return { kind: 'busy', wait: Math.max(5, Number(j.retry_after_seconds) || 8), text: 'the server is busy' };
    if (r.status === 400 || r.status === 404 || r.status === 409 || r.status === 413 || r.status === 415 || r.status === 422) return { kind: 'fatal', text: msg };
    return { kind: 'transient', text: msg + ' (' + what + ', HTTP ' + r.status + ')' };
  }
  function folderKey(row) { return row.record_type + ':' + (row.record_id || row.draft_id); }

  function postIntent(row) {
    return post(cfg.paths.intent, {
      client_row_id: row.id, record_type: row.record_type, record_id: row.record_id, draft_id: row.draft_id, wo_id: row.record_type === 'wo' ? row.record_id : '',
      file_name: row.file_name, file_type: row.file_type, size: row.size, mime_type: row.mime, property_id: row.property_id, visit_date: row.visit_date
    }).then(function (r) { var c = classify(r, 'intent'); if (c.kind === 'ok' && r.json && r.json.intent_id) c.intent_id = String(r.json.intent_id); return c; });
  }
  function postSession(row) {
    var f = folders[folderKey(row)] || (row.folder_id ? { id: row.folder_id, url: row.folder_url } : null);
    var b = { wo_id: row.session_wo_id || row.record_id, property: row.property || 'Unknown Property', property_id: row.property_id, file_name: row.file_name, file_type: row.file_type, mime_type: row.mime, origin: window.location && window.location.origin || '' };
    if (f && f.id) { b.folder_id = f.id; b.folder_url = f.url; }
    return post(cfg.paths.session, b).then(function (r) {
      var c = classify(r, 'session');
      if (c.kind === 'ok' && !(r.json && r.json.upload_url)) return { kind: 'transient', text: 'the server gave no upload address' };
      if (c.kind === 'ok') { c.session = r.json; }
      return c;
    });
  }
  function putDrive(row, blob, url) {
    var ctl = window.AbortController ? new AbortController() : null, timedOut = false;
    var to = setTimeout(function () { timedOut = true; if (ctl) ctl.abort(); }, PUT_TIMEOUT_MS);
    var opts = { method: 'PUT', headers: { 'Content-Type': row.mime }, body: blob };
    if (ctl) opts.signal = ctl.signal;
    return fetch(url, opts).then(function (res) {
      clearTimeout(to);
      return res.text().then(function (txt) {
        var j = null; try { j = JSON.parse(txt); } catch (e) { j = null; }
        if (res.ok && j && j.id) return { kind: 'ok', file_id: String(j.id), file_url: String(j.webViewLink || '') };
        return { kind: 'transient', text: 'Drive did not take the file (HTTP ' + res.status + ')' };   // the session is single use: the next try asks for a new one
      });
    }, function () { clearTimeout(to); return { kind: 'network', text: timedOut ? 'the upload to Drive timed out' : 'the connection dropped during the upload' }; });
  }
  function postAttach(row) {
    return post(cfg.paths.attach, {
      client_row_id: row.id, intent_id: row.intent_id, record_type: row.record_type, record_id: row.record_id, draft_id: row.draft_id, wo_id: row.record_type === 'wo' ? row.record_id : '',
      file_id: row.file_id, file_url: row.file_url, file_name: row.file_name, file_type: row.file_type, mime_type: row.mime, size: row.size, drive_name: row.drive_name,
      wo_folder_id: row.folder_id, wo_folder_url: row.folder_url, property_id: row.property_id, visit_date: row.visit_date, replaces_issue_id: row.replaces_issue_id || ''
    }).then(function (r) { var c = classify(r, 'attach'); if (c.kind === 'ok') c.status = r.json && r.json.status; return c; });
  }

  // ---- the pump ----
  function backoff(n) { return BACKOFF[Math.min(BACKOFF.length, Math.max(1, n)) - 1]; }
  function fail(row, text, why) {
    row.lease_until = 0; row.state = 'failed'; row.err = text; row.auth = false; row.next_at = 0;
    if (!row.reported) { row.reported = true; report('background photo upload failed (' + why + ')', text, { row_id: row.id, record_type: row.record_type, record_id: row.record_id || row.draft_id, file_name: row.file_name }); }
    return saveRow(row).then(function () { emit('failed', row); return postIssue(row); });
  }
  // Phase 2: the lasting warning on the server. Never rejects. Only for pages that sign in to the Hub (not the crew page) and only for this person's own rows.
  function issuesOn() { return !!cfg.signin && cfg.paths.intent === '/upload/intent'; }
  function postIssue(row) {
    if (!issuesOn() || row.state !== 'failed' || row.issue_posted) return Promise.resolve();
    var who = currentWho(); if (who && row.uploader_id && String(row.uploader_id) !== who) return Promise.resolve();
    return post('/upload/issue', {
      client_row_id: row.id, record_type: row.record_type, record_id: row.record_id, draft_id: row.draft_id, wo_id: row.record_type === 'wo' ? row.record_id : '',
      file_name: row.file_name, file_type: row.file_type, size: row.size, mime_type: row.mime, property_id: row.property_id, visit_date: row.visit_date, error: row.err
    }).then(function (r) {
      var c = classify(r, 'issue');
      if (c.kind === 'ok') { row.issue_posted = true; row.issue_id = String(r.json && r.json.issue && r.json.issue.id || ''); return saveRow(row).then(function () { emit('state', row); }); }
      if (!row.issue_reported) { row.issue_reported = true; report('background photo warning could not be opened', c.text, { row_id: row.id, record_id: row.record_id || row.draft_id, file_name: row.file_name }); return saveRow(row); }
    }).catch(function (e) { report('background photo warning threw', String((e && e.message) || e), { row_id: row.id }); });
  }
  // Failed rows whose warning is not on the server yet (the phone was offline when they failed, or they failed before this feature shipped). Idempotent on the server.
  function postMissingIssues() {
    return ready().then(function () {
      var todo = Object.keys(rows).map(function (id) { return rows[id]; }).filter(function (r) { return r.state === 'failed' && !r.issue_posted && (!cfg.scope || r.scope === cfg.scope); });
      var i = 0;
      function next() { if (i >= todo.length) return Promise.resolve(); return postIssue(todo[i++]).then(next); }
      return next();
    });
  }
  // The server's list of OPEN warnings (intent ids). A failed row whose warning was posted but is no longer open (replaced, marked Not needed, job voided) is dropped from this phone.
  function reconcile(openIntentIds) {
    var open = {}; (openIntentIds || []).forEach(function (x) { open[String(x)] = 1; });
    var gone = Object.keys(rows).map(function (id) { return rows[id]; }).filter(function (r) { return r.state === 'failed' && r.issue_posted && r.intent_id && !open[String(r.intent_id)]; });
    return Promise.all(gone.map(function (r) { return dismiss(r.id); })).then(function () { return gone.length; });
  }
  // Drops one FAILED row and its stored photo from this phone (Not needed, or replaced). A row still pending or done is left alone.
  function dismiss(id) {
    var r = rows[id]; if (!r || r.state !== 'failed') return Promise.resolve(false);
    return (noIdb ? Promise.resolve() : idb([ROWS], 'readwrite', function (tx) { tx.objectStore(ROWS).delete(id); })).then(function () { return dropBlob(id); }).then(function () { delete rows[id]; delete memBlobs[id]; render(); return true; },
      function (e) { report('upload queue: could not drop a photo from this phone', String((e && e.message) || e), { row_id: id }); return false; });
  }
  // Returns 'next' (carry on with the next row) or 'stop' (the cause is shared by every row: end this pass)
  function handle(row, c) {
    row.lease_until = 0;   // let another tab (or the next pass) pick it up when its wait is over
    if (c.kind === 'auth') {
      row.auth = true; row.err = c.text; authBlockedToken = cfg.token();
      return saveRow(row).then(function () { return 'stop'; });
    }
    if (c.kind === 'fatal') return fail(row, c.text, 'refused').then(function () { return 'next'; });
    if (c.kind === 'busy') {
      row.busy_rounds = (row.busy_rounds || 0) + 1; row.err = c.text;
      if (row.busy_rounds >= MAX_BUSY_ROUNDS) return fail(row, 'The server stayed busy: ' + c.text, 'busy').then(function () { return 'next'; });
      row.next_at = now() + (c.wait + Math.min(30, row.busy_rounds * 4)) * 1000;
      return saveRow(row).then(function () { return 'stop'; });
    }
    row.tries = (row.tries || 0) + 1; row.err = c.text;   // network or transient: ONE counter per row, persisted
    if (row.tries >= MAX_TRIES) return fail(row, 'Failed ' + row.tries + ' times: ' + c.text, 'gave up').then(function () { return 'next'; });
    row.next_at = now() + backoff(row.tries) * 1000;
    return saveRow(row).then(function () { return c.kind === 'network' ? 'stop' : 'next'; });
  }
  function claim(id) {
    return openDb().then(function (db) {
      if (!db || memBlobs[id]) return { ok: true, row: rows[id] };
      return new Promise(function (resolve, reject) {
        var tx = db.transaction([ROWS], 'readwrite'), st = tx.objectStore(ROWS), out = { ok: false, row: null };
        var g = st.get(id);
        g.onsuccess = function () {
          var r = g.result;
          if (!r || r.state === 'done' || r.state === 'failed') { out.row = r || null; return; }
          if (r.lease_until > now() && r.lease_owner !== OWNER) { out.row = r; return; }   // another tab is working on it
          r.lease_owner = OWNER; r.lease_until = now() + LEASE_MS; st.put(r); out.ok = true; out.row = r;
        };
        tx.oncomplete = function () { resolve(out); };
        tx.onerror = tx.onabort = function () { reject(tx.error || new Error('could not claim a row')); };
      });
    });
  }
  function processRow(id) {
    return claim(id).then(function (c) {
      if (!c.ok || !c.row) return 'next';
      var row = c.row; rows[id] = row; row.busy = true; emit('state', row); render();
      var step;
      if (!row.file_id) {
        step = getBlob(id).then(function (blob) {
          if (!blob) return fail(row, 'The photo is no longer stored on this phone', 'missing blob').then(function () { return 'next'; });
          return postSession(row).then(function (c1) {
            if (c1.kind !== 'ok') return handle(row, c1);
            row.folder_id = c1.session.wo_folder_id || ''; row.folder_url = c1.session.wo_folder_url || ''; row.drive_name = c1.session.drive_name || '';
            if (row.folder_id) folders[folderKey(row)] = { id: row.folder_id, url: row.folder_url };
            return putDrive(row, blob, c1.session.upload_url).then(function (c2) {
              if (c2.kind !== 'ok') return handle(row, c2);
              row.file_id = c2.file_id; row.file_url = c2.file_url; row.err = '';   // from here a failed attach is retried alone
              return saveRow(row).then(function () { return 'attach'; });
            });
          });
        });
      } else step = Promise.resolve('attach');
      return step.then(function (flow) {
        if (flow !== 'attach') return flow;
        return postAttach(row).then(function (c3) {
          if (c3.kind !== 'ok') return handle(row, c3);
          row.state = 'done'; row.err = ''; row.auth = false; row.done_at = new Date().toISOString(); row.unbound = c3.status === 'uploaded_unbound'; row.lease_until = 0;
          return saveRow(row).then(function () { return dropBlob(id); }).then(function () { if (doneFlashUntil < now()) flashCount = 0; flashCount++; doneFlashUntil = now() + 4000; scheduleFlash(); emit('done', row); return 'next'; });
        });
      }).then(function (r) { row.busy = false; return r; }, function (e) {
        row.busy = false;   // an unexpected throw is a failure of THIS pass, not a quiet skip: count it like any transient fault and report if it keeps happening
        return handle(row, { kind: 'transient', text: 'unexpected error: ' + String((e && e.message) || e) });
      });
    }, function (e) { report('upload queue: could not claim a row', String((e && e.message) || e), { row_id: id }); return 'next'; });
  }
  function currentWho() { var w = ''; try { w = String(cfg.uploader() || ''); } catch (e) { report('upload queue: uploader() threw', String((e && e.message) || e)); } return w; }
  function runPass(opts) {
    var token = cfg.token();
    if (authBlockedToken !== null && token !== authBlockedToken) { authBlockedToken = null; for (var k in rows) if (rows[k].auth) { rows[k].auth = false; saveRow(rows[k]); } }
    var who = currentWho();
    var todo = Object.keys(rows).map(function (id) { return rows[id]; }).filter(function (r) { return r.state === 'pending'; });
    todo.sort(function (a, b) { return a.created_at < b.created_at ? -1 : a.created_at > b.created_at ? 1 : 0; });
    if (!todo.length) return Promise.resolve();
    if (!token && cfg.signin) return Promise.resolve();                     // not signed in yet: the bar says so; the page calls pump() after login
    if (window.navigator && window.navigator.onLine === false) return Promise.resolve();
    todo = todo.filter(function (r) {
      if (String(r.scope || '') !== cfg.scope) return false;                       // a photo from a page with another scope waits for that page
      if (who && r.uploader_id && String(r.uploader_id) !== who) return false;   // another person's photos on a shared phone wait for that person
      if (r.lease_until > now() && r.lease_owner && r.lease_owner !== OWNER) return false;   // another tab is working on it
      if (r.auth && !(opts && opts.retryAuth)) return false;
      if (!(opts && opts.force) && r.next_at && r.next_at > now()) return false;
      return true;
    });
    // A: tell the server every file is coming before any bytes move (the server cannot know about a phone that dies mid-batch otherwise)
    var i = 0, stopped = false;
    function intents() {
      var need = todo.filter(function (r) { return !r.intent_id; });
      var j = 0;
      function nextI() {
        if (j >= need.length) return Promise.resolve();
        var r = need[j++];
        return postIntent(r).then(function (c) {
          if (c.kind === 'ok') { r.intent_id = c.intent_id || ''; return saveRow(r).then(nextI); }
          if (c.kind === 'auth' || c.kind === 'fatal') return handle(r, c).then(function (a) { if (a === 'stop') { stopped = true; return; } return nextI(); });
          return nextI();   // transient: the attach call creates the intent itself if it never arrived, so uploading still goes ahead
        });
      }
      return nextI();
    }
    function nextRow() {
      if (stopped || i >= todo.length) return Promise.resolve();
      var r = todo[i++];
      if (r.state !== 'pending') return nextRow();
      return processRow(r.id).then(function (a) { if (a === 'stop') { stopped = true; return; } return nextRow(); });
    }
    return intents().then(function () { todo = todo.filter(function (r) { return r.state === 'pending'; }); return nextRow(); });
  }
  function pump(opts) {
    if (pumping) { pumpAgain = true; pendingOpts = Object.assign(pendingOpts || {}, opts || {}); return pumpP; }   // keep what the queued pass was asked for (force / retryAuth)
    pumping = true; pumpAgain = false;
    if (timer) { clearTimeout(timer); timer = null; }
    pumpP = ready().then(function () { return runPass(opts); }).then(finishPump, function (e) { report('upload queue pass failed', String((e && e.message) || e)); return finishPump(); });
    return pumpP;
  }
  function finishPump() {
    pumping = false;
    render();
    if (pumpAgain) { pumpAgain = false; var o = pendingOpts; pendingOpts = null; return pump(o || undefined); }
    var soonest = 0;
    Object.keys(rows).forEach(function (id) { var r = rows[id]; if (r.state === 'pending' && !r.auth && r.next_at && (!soonest || r.next_at < soonest)) soonest = r.next_at; });
    if (soonest) timer = setTimeout(function () { timer = null; pump(); }, Math.max(1000, soonest - now()));
  }
  function ready() { return loaded ? Promise.resolve() : readyP; }

  // ---- status, list, retry ----
  function status(recordType, recordId) {
    var o = { pending: 0, failed: 0, total: 0 };
    Object.keys(rows).forEach(function (id) {
      var r = rows[id];
      if (r.state === 'done') return;
      if (recordType && r.record_type !== recordType) return;
      if (recordId && r.record_id !== String(recordId) && r.draft_id !== String(recordId)) return;
      o.total++; if (r.state === 'failed') o.failed++; else o.pending++;
    });
    return o;
  }
  function list(filter) {
    return Object.keys(rows).map(function (id) { return plain(rows[id]); }).filter(function (r) {
      if (!filter) return true;
      for (var k in filter) if (r[k] !== filter[k]) return false;
      return true;
    });
  }
  function retry(id) {
    var targets = id ? [rows[id]] : Object.keys(rows).map(function (k) { return rows[k]; }).filter(function (r) { return r.state === 'failed'; });
    return Promise.all(targets.filter(Boolean).map(function (r) {
      if (r.state !== 'failed') return null;
      r.state = 'pending'; r.tries = 0; r.busy_rounds = 0; r.err = ''; r.next_at = 0; r.reported = false; r.lease_until = 0;
      return saveRow(r);
    })).then(function () { render(); return pump({ force: true, retryAuth: true }); });
  }

  // ---- the bar ----
  var CSS = '.rcu-bar{position:fixed;left:0;right:0;bottom:0;z-index:var(--rc-z-menu);box-sizing:border-box;display:flex;flex-wrap:wrap;align-items:center;gap:var(--rc-s2);padding:var(--rc-s2) var(--rc-s4);' +
    'background:var(--rc-info-bg);color:var(--rc-text);border-top:1px solid var(--rc-border);font:400 var(--rc-fs-sm)/1.35 var(--rc-font)}' +
    '.rcu-bar--warn{background:var(--rc-warn-bg);color:var(--rc-warn-text);border-top-color:var(--rc-warn)}' +
    '.rcu-bar--fail{background:var(--rc-danger-bg);color:var(--rc-danger);border-top-color:var(--rc-danger)}' +
    '.rcu-bar--ok{background:var(--rc-success-bg);color:var(--rc-success);border-top-color:var(--rc-success)}' +
    '.rcu-msg{flex:1 1 220px;min-width:0;font-weight:600;overflow-wrap:anywhere}.rcu-sub{flex:1 1 100%;order:3;overflow-wrap:anywhere}.rcu-bar .rc-btn{flex:none}';
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
  function n(count, one, many) { return count + ' ' + (count === 1 ? one : many); }
  function scheduleFlash() { if (flashTimer) clearTimeout(flashTimer); flashTimer = setTimeout(function () { flashTimer = null; render(); }, 4100); }
  // The one place that decides what the bar says. Returns { cls, msg, sub, buttons:[{label, fn}] } or null (nothing to show).
  function barState() {
    var all = Object.keys(rows).map(function (id) { return rows[id]; });
    var failed = all.filter(function (r) { return r.state === 'failed'; });
    var active = all.filter(function (r) { return r.state === 'pending'; });
    var mem = memPending();
    var token = cfg.token(), who = currentWho();
    var held = active.filter(function (r) { return r.auth || (cfg.signin && !token) || (who && r.uploader_id && String(r.uploader_id) !== who); });
    var sub = '';
    if (mem) return { cls: 'warn', msg: 'This phone can\'t hold the photo; stay on this page until it finishes.', sub: idbFault ? ('Reason: ' + idbFault) : '', buttons: [] };
    if (failed.length) {
      var f = failed[0];
      return { cls: 'fail', msg: n(failed.length, 'photo', 'photos') + ' failed · tap Retry', sub: f.file_name + ': ' + f.err, buttons: [{ label: 'Retry', fn: function () { retry(); } }] };
    }
    if (held.length && held.length === active.length) return { cls: 'warn', msg: n(held.length, 'photo', 'photos') + ' waiting · sign in again to finish', sub: held[0].err || '', buttons: [{ label: 'Try again', fn: function () { pump({ retryAuth: true, force: true }); } }] };
    if (active.length) {
      var waiting = active.filter(function (r) { return r.next_at && r.next_at > now(); });
      var offline = window.navigator && window.navigator.onLine === false;
      if (offline) return { cls: '', msg: 'No internet · ' + n(active.length, 'photo', 'photos') + ' will upload when you are back online · safe to leave this page', sub: '', buttons: [] };
      if (waiting.length === active.length) { var w = waiting[0]; sub = 'Next try in ' + Math.max(1, Math.round((w.next_at - now()) / 1000)) + 's: ' + w.err; return { cls: '', msg: n(active.length, 'photo', 'photos') + ' waiting to upload · safe to leave this page', sub: sub, buttons: [] }; }
      return { cls: '', msg: n(active.length, 'photo', 'photos') + ' uploading · safe to leave this page', sub: '', buttons: [] };
    }
    if (doneFlashUntil > now()) return { cls: 'ok', msg: '✓ ' + n(flashCount || 1, 'photo', 'photos') + ' uploaded', sub: '', buttons: [] };
    return null;
  }
  function render() {
    if (!window.document || !document.body) return;
    var s = barState();
    if (!s) { if (bar && bar.parentNode) { bar.parentNode.removeChild(bar); if (barPrevPad !== null) { document.body.style.paddingBottom = barPrevPad; barPrevPad = null; } } return; }
    if (!bar) {
      var st = el('style'); st.setAttribute('data-rcu', '1'); st.textContent = CSS; (document.head || document.documentElement).appendChild(st);
      bar = el('div', 'rcu-bar'); bar.setAttribute('role', 'status'); bar.setAttribute('aria-live', 'polite'); bar.id = 'rcu-bar';
    }
    bar.className = 'rcu-bar' + (s.cls ? ' rcu-bar--' + s.cls : '');
    while (bar.firstChild) bar.removeChild(bar.firstChild);
    bar.appendChild(el('span', 'rcu-msg', T(s.msg)));
    s.buttons.forEach(function (b) { var btn = el('button', 'rc-btn rc-btn--secondary', T(b.label)); btn.setAttribute('type', 'button'); btn.addEventListener('click', b.fn); bar.appendChild(btn); });
    if (s.sub) bar.appendChild(el('span', 'rcu-sub', T(s.sub)));
    if (!bar.parentNode) {
      if (barPrevPad === null) { barPrevPad = document.body.style.paddingBottom || ''; document.body.style.paddingBottom = '80px'; }
      document.body.appendChild(bar);
    }
    if (s.cls === '' && s.sub && !flashTimer) flashTimer = setTimeout(function () { flashTimer = null; render(); }, 1000);   // keeps the "next try in Ns" count honest
  }

  // ---- startup ----
  // readyP ONLY loads the saved rows. pump() waits on it, so it must never call pump() itself (that was a promise cycle: review F1).
  var readyP = loadAll().then(function () {
    loaded = true;
    Object.keys(rows).forEach(function (id) { var r = rows[id]; if (r.state === 'uploading') r.state = 'pending'; });
    render();
  });
  var startP = readyP.then(function () { return pump({ retryAuth: true }); }).then(function () { return postMissingIssues(); });   // RCUpload.ready = rows loaded AND the first pass finished
  window.addEventListener('online', function () { pump({ force: true }); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') pump(); });

  window.RCUpload = {
    enqueue: enqueue, pump: pump, status: status, list: list, retry: retry, reconcile: reconcile, dismiss: dismiss, postIssues: postMissingIssues,
    configure: function (o) {
      o = o || {}; ['worker', 'token', 'uploader', 't', 'extra'].forEach(function (k) { if (typeof o[k] === 'function') cfg[k] = o[k]; });
      if (o.paths && typeof o.paths === 'object') ['intent', 'session', 'attach'].forEach(function (k) { if (typeof o.paths[k] === 'string' && o.paths[k].charAt(0) === '/') cfg.paths[k] = o.paths[k]; });
      if (typeof o.signin === 'boolean') cfg.signin = o.signin;
      if (typeof o.scope === 'string') cfg.scope = o.scope;
      render();
    },
    onChange: function (fn) { listeners.push(fn); return function () { listeners = listeners.filter(function (x) { return x !== fn; }); }; },
    ready: startP, noIdb: function () { return noIdb; }
  };
})();
