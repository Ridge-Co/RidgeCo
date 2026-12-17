/* Tasks app client (Nov 30 2026, TASK_MANAGER_BUILD_BRIEF_v1.0). Offline-first: the whole local copy lives in IndexedDB, every change goes to an outbox
 * that is pushed at once and retried; the Worker (/tasks/*) is the source of truth. No framework, no CDN, no build step. */
(function (root) {
  'use strict';
  /* ---------- pure helpers (also unit-tested in node: test/tasks-client.test.mjs) ---------- */
  var B32 = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
  function ulid() { var t = '', n = Date.now(), i; for (i = 0; i < 10; i++) { t = B32[n % 32] + t; n = Math.floor(n / 32); } var r = new Uint8Array(16); (root.crypto || require('crypto').webcrypto).getRandomValues(r); var s = ''; for (i = 0; i < 16; i++) s += B32[r[i] % 32]; return t + s; }
  function etToday(d) { return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(d || new Date()); }
  function addDays(date, n) { var d = new Date(date + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  /** Battery meter state. pct = done/total. Amber: no activity for stuckDays or a subtask overdue. Red: the project itself is overdue. Grey: Someday. */
  function meterState(p) {
    var total = p.total || 0, done = p.done || 0, filled = total ? Math.round(done / total * 10) : 0, cls = 'ok', icon = '';
    if (p.someday) cls = 'grey';
    else if (p.projectOverdue) { cls = 'red'; icon = '⚠'; }
    else if (p.subtaskOverdue || (p.idleDays != null && p.idleDays >= (p.stuckDays || 7))) { cls = 'amber'; icon = '⚠'; }
    return { filled: filled, total: total, done: done, cls: cls, icon: icon, label: done + '/' + total };
  }
  function meterHtml(m) {
    var segs = ''; for (var i = 0; i < 10; i++) segs += '<span class="seg' + (i < m.filled ? ' f' : '') + '"></span>';
    return '<span class="batt ' + m.cls + '" role="meter" aria-valuemin="0" aria-valuemax="' + m.total + '" aria-valuenow="' + m.done + '" aria-label="' + m.label + ' done"><span class="body">' + segs + '</span><span class="cap"></span></span> <span>' + m.label + '</span>' + (m.icon ? ' <span title="' + (m.cls === 'red' ? 'overdue' : 'stuck or has an overdue step') + '">' + m.icon + '</span>' : '');
  }
  /** Quick add parsing: #tag and @list inline; a due word or @list in a note flips it to a task (R24). */
  function parseQuick(text, mode) {
    var tags = [], list = null, out = String(text || '');
    out = out.replace(/(^|\s)#([\w\-]+)/g, function (m, sp, t) { tags.push(t); return sp; });
    out = out.replace(/(^|\s)@([\w\-]+)/g, function (m, sp, l) { list = l; return sp; });
    var due = null, today = etToday(), dm = /(^|\s)(today|tomorrow|\d{4}-\d{2}-\d{2})(?=\s|$)/i.exec(out);
    if (dm) { var w = dm[2].toLowerCase(); due = w === 'today' ? today : w === 'tomorrow' ? addDays(today, 1) : w; out = out.replace(dm[0], dm[1]); }
    out = out.replace(/\s+/g, ' ').trim();
    return { title: out, tags: tags, list: list, due: due, mode: (list || due) ? 'task' : mode };
  }
  /** Today buckets from plain task rows. Waiting items resurface on resurface_at. */
  function todayBuckets(tasks, statusById, today, filters) {
    var b = { overdue: [], due: [], followups: [], pinned: [], claude: [] };
    tasks.forEach(function (t) {
      if (t.trashed_at || t.archived_at) return; var st = statusById[t.status_id] || {}; if (st.is_done) return;
      if (filters && filters.tagIds && filters.tagIds.length && !filters.tagIds.every(function (id) { return (t._tags || []).indexOf(id) >= 0; })) return;
      if (t.due && t.due < today) b.overdue.push(t); else if (t.due === today) b.due.push(t);
      if (/^waiting/i.test(st.name || '') && t.resurface_at && t.resurface_at <= today) b.followups.push(t);
      if (t.pinned || t.priority === 1) b.pinned.push(t);
      if (String(t.source || '').indexOf('agent:') === 0 && !t.opened_at) b.claude.push(t);
    });
    return b;
  }
  /** Colours (Dec 1 2026): only #rrggbb is ever used; text colour is whichever of black or white reads best on it (WCAG relative luminance). */
  function safeColor(c) { return /^#[0-9a-f]{6}$/i.test(c || '') ? String(c).toLowerCase() : ''; }
  function textOn(c) {
    var n = parseInt(c.slice(1), 16), ch = [n >> 16 & 255, n >> 8 & 255, n & 255].map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    var L = 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
    return (L + 0.05) / 0.05 >= 1.05 / (L + 0.05) ? '#111827' : '#ffffff';   // contrast with black vs with white
  }
  function chipStyle(c) { c = safeColor(c); return c ? 'background:' + c + ';color:' + textOn(c) + ';' : ''; }
  /** Same list name = trim, collapse spaces, lower-case. Identical to normListName in tasks-store.js (a test compares them). */
  function normListName(s) { return String(s == null ? '' : s).trim().replace(/\s+/g, ' ').toLowerCase(); }
  var SWATCHES = ['#6b7280', '#2563eb', '#0891b2', '#16a34a', '#ca8a04', '#f97316', '#dc2626', '#db2777', '#7c3aed', '#92400e'];
  var pure = { safeColor: safeColor, textOn: textOn, chipStyle: chipStyle, ulid: ulid, etToday: etToday, addDays: addDays, meterState: meterState, meterHtml: meterHtml, parseQuick: parseQuick, todayBuckets: todayBuckets, normListName: normListName };
  if (typeof module !== 'undefined' && module.exports) { module.exports = pure; return; }
  root.TasksPure = pure;

  /* ---------- app ---------- */
  var PARAMS = new URLSearchParams(location.search), STAGING = PARAMS.has('staging');
  var API = PARAMS.get('api') || (STAGING ? 'https://maintenance-hub-staging.brett-2f8.workers.dev' : 'https://maintenance-hub.brett-2f8.workers.dev');
  var CONNECT_URL = 'https://script.google.com/a/macros/bmoremanagement.com/s/AKfycbzltTOJzjv_rkHUGeWpzcVLIoB2qnUEcFuPIun-Iw12FC-71jL0vIREmElTIKKk6PBu2w/exec';
  var TABLES = ['lists', 'projects', 'tasks', 'notes', 'statuses', 'facets', 'tags', 'people', 'shares', 'settings'];
  var S = { rows: {}, cursor: 0, outbox: [], session: '', device: '', route: 'today', listId: null, projectId: null, quickMode: 'note', archived: true, q: '', filters: { tagIds: [] }, openGroups: {}, lastSync: 0, syncState: 'ok', failures: 0, lastError: '', storeDown: false, lastInteract: Date.now() };
  TABLES.forEach(function (t) { S.rows[t] = {}; });
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var report = function (where, msg) { try { if (window.hubReportFailure) window.hubReportFailure('tasks:' + where, String(msg).slice(0, 300)); } catch (e) { console.error('tasks report failed', e); } };   // silent-ok: the failure reporter itself failing has nowhere else to go

  /* IndexedDB: one key/value store; whole local copy is loaded into memory at start */
  var idb = null;
  function idbOpen() { return new Promise(function (res, rej) { var r = indexedDB.open('tasks-app', 1); r.onupgradeneeded = function () { r.result.createObjectStore('kv'); }; r.onsuccess = function () { idb = r.result; res(); }; r.onerror = function () { rej(r.error); }; }); }
  function kvGet(k) { return new Promise(function (res) { var q = idb.transaction('kv').objectStore('kv').get(k); q.onsuccess = function () { res(q.result); }; q.onerror = function () { res(undefined); }; }); }
  function kvSet(k, v) { return new Promise(function (res) { var tx = idb.transaction('kv', 'readwrite'); tx.objectStore('kv').put(v, k); tx.oncomplete = res; tx.onerror = res; }); }
  var saveTimer = null;
  function persist() { clearTimeout(saveTimer); saveTimer = setTimeout(function () { kvSet('rows', S.rows); kvSet('cursor', S.cursor); kvSet('outbox', S.outbox); kvSet('session', S.session); kvSet('device', S.device); }, 150); }
  function persistNow() { kvSet('outbox', S.outbox); kvSet('rows', S.rows); }

  /* ---------- local reads ---------- */
  function all(t) { return Object.keys(S.rows[t]).map(function (k) { return S.rows[t][k]; }); }
  function live(t) { return all(t).filter(function (r) { return !r.trashed_at; }); }
  function tagIdsOf(r) { try { return JSON.parse(r.tag_ids || '[]'); } catch (e) { return []; } }   // silent-ok: a malformed tag list reads as no tags
  function statusMap() { var m = {}; all('statuses').forEach(function (s) { m[s.id] = s; }); return m; }
  function statusByName(n) { return all('statuses').filter(function (s) { return s.name.toLowerCase().indexOf(n.toLowerCase()) === 0 && !s.hidden; })[0]; }
  function doneStatus() { return all('statuses').filter(function (s) { return s.is_done && !s.hidden; }).sort(function (a, b) { return a.sort - b.sort; })[0]; }
  function todoStatus() { return all('statuses').filter(function (s) { return !s.is_done && s.is_active && !s.hidden; }).sort(function (a, b) { return a.sort - b.sort; })[0]; }
  function setting(k, d) { var r = S.rows.settings[k]; return r && r.value != null ? r.value : d; }
  function tagName(id) { var t = S.rows.tags[id]; return t ? t.name : ''; }

  /* ---------- mutations: apply locally at once, queue for the server ---------- */
  function mutate(op, table, id, fields) {
    var now = Date.now(), m = { client_id: 'c' + ulid(), op: op, table: table, id: id, fields: fields || {}, edited_at: now };
    var row = S.rows[table][id];
    if (op === 'upsert') { row = row || { id: id, created: now }; Object.keys(m.fields).forEach(function (k) { row[k] = (m.fields[k] && typeof m.fields[k] === 'object') ? JSON.stringify(m.fields[k]) : m.fields[k]; }); row.updated = now; row._pending = true; S.rows[table][id] = row; }
    else if (row) { row.trashed_at = op === 'trash' ? now : null; row._pending = true; }
    S.outbox.push(m); persistNow(); schedulePush(); return m;
  }
  function toast(msg, undo) { var t = $('toast'); t.innerHTML = '<span>' + esc(msg) + '</span>' + (undo ? '<button id="undo">Undo</button>' : ''); t.hidden = false; if (undo) $('undo').onclick = function () { undo(); t.hidden = true; }; clearTimeout(toast.t); toast.t = setTimeout(function () { t.hidden = true; }, 6000); }
  function trash(table, id, label) { mutate('trash', table, id); render(); toast((label || 'Item') + ' moved to Trash', function () { mutate('restore', table, id); render(); }); }

  /* ---------- sync ---------- */
  var pushing = false, pushTimer = null, pullTimer = null;
  function api(method, path, body) {
    var h = { 'Content-Type': 'application/json', 'X-Tasks-Device': S.device };
    if (S.session) h['X-Tasks-Session'] = S.session;
    return fetch(API + path, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined, cache: 'no-store' }).then(function (r) { return r.text().then(function (t) { var j = null; try { j = JSON.parse(t); } catch (e) { j = null; } return { status: r.status, j: j }; }); });
  }
  function schedulePush() { clearTimeout(pushTimer); pushTimer = setTimeout(push, 120); banner(); }
  /** Background syncs must never redraw the page under someone who is typing (Dec 2 2026): a redraw replaces every input, so the text, cursor and keyboard were lost.
   *  While a field has focus the redraw waits; it runs shortly after the person leaves the field (the delay lets a tap on a button land first). Nothing is skipped: the data is already saved. */
  function editing() { var a = document.activeElement; return !!(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) || !!(a && a.isContentEditable); }
  function softRender() { if (editing()) { S.renderPending = true; return; } S.renderPending = false; render(); }
  document.addEventListener('focusout', function () { if (S.renderPending) setTimeout(function () { if (S.renderPending && !editing()) { S.renderPending = false; render(); } }, 700); });
  function push() {
    if (pushing || !S.outbox.length || !S.session) return Promise.resolve();
    if (!navigator.onLine) { banner(); return Promise.resolve(); }
    pushing = true; var batch = S.outbox.slice(0, 100);
    return api('POST', '/tasks/push', { mutations: batch }).then(function (r) {
      pushing = false;
      if (r.status === 401) { S.session = ''; persist(); showLogin(); return; }   // outbox is kept; pushes after login (R26)
      if (r.status === 503 && r.j && r.j.store === false) { S.storeDown = true; render(); return; }
      if (r.status >= 400 || !r.j || !r.j.results) throw new Error('push HTTP ' + r.status);
      var byId = {}; r.j.results.forEach(function (x) { byId[x.client_id] = x; });
      S.outbox = S.outbox.filter(function (m) { var x = byId[m.client_id]; if (!x) return true; if (x.ok) { if (x.row && S.rows[m.table]) { var row = x.row; S.rows[m.table][row.id] = row; } return false; } m.error = x.error; m.tries = (m.tries || 0) + 1; return m.tries < 5; });   // a refused mutation is dropped after 5 tries and reported, never retried forever
      r.j.results.forEach(function (x) { if (!x.ok) report('push_refused', x.error); });
      S.failures = 0; S.syncState = 'ok'; S.lastSync = Date.now(); persistNow(); persist(); banner(); softRender(); if (S.outbox.length) schedulePush();
    }).catch(function (e) { pushing = false; S.failures++; S.syncState = 'bad'; S.lastError = String(e.message || e); banner(); if (S.failures === 3) report('push_failing', S.lastError); setTimeout(push, Math.min(60000, 2000 * Math.pow(2, S.failures))); });
  }
  function pull() {
    if (!S.session || !navigator.onLine) return Promise.resolve();
    return api('GET', '/tasks/pull?since=' + S.cursor).then(function (r) {
      if (r.status === 401) { S.session = ''; persist(); showLogin(); return; }
      if (r.status === 503 && r.j && r.j.store === false) { S.storeDown = true; render(); return; }
      if (!r.j || !r.j.tables) throw new Error('pull HTTP ' + r.status);
      var pendingIds = {}, changed = false; S.outbox.forEach(function (m) { pendingIds[m.table + ':' + m.id] = 1; });
      TABLES.forEach(function (t) { (r.j.tables[t] || []).forEach(function (row) { if (!pendingIds[t + ':' + row.id]) { if (JSON.stringify(S.rows[t][row.id]) !== JSON.stringify(row)) changed = true; S.rows[t][row.id] = row; } }); });
      (r.j.purged || []).forEach(function (p) { if (S.rows[p.table] && S.rows[p.table][p.id]) { changed = true; delete S.rows[p.table][p.id]; } });
      S.cursor = r.j.cursor; S.lastSync = Date.now(); S.syncState = 'ok'; S.failures = 0; persist(); banner(); if (changed) softRender(); if (r.j.more) return pull();
    }).catch(function (e) { S.syncState = 'bad'; S.lastError = String(e.message || e); banner(); });
  }
  function pullLoop() {   // R27: 8 s while visible and active, 60 s while visible but idle, never while hidden
    clearTimeout(pullTimer);
    var wait = (Date.now() - S.lastInteract < 120000) ? 8000 : 60000;
    pullTimer = setTimeout(function () { if (!document.hidden) pull().then(pullLoop, pullLoop); else pullLoop(); }, wait);
  }
  function banner() {
    var b = $('banner'), n = S.outbox.length, txt = '', cls = 'banner';
    if (!navigator.onLine) { txt = 'Offline – ' + n + ' change' + (n === 1 ? '' : 's') + ' waiting'; cls += ' off'; }
    else if (S.syncState === 'bad') { txt = 'Sync failed – retrying (tap for details)'; cls += ' bad'; }
    else if (n) txt = 'Syncing ' + n + ' change' + (n === 1 ? '' : 's') + '…';
    else if (S.lastSync) txt = 'Synced ' + Math.max(0, Math.round((Date.now() - S.lastSync) / 1000)) + 's ago';
    b.hidden = !txt || (!n && S.syncState === 'ok' && navigator.onLine && Date.now() - S.lastSync > 20000); b.className = cls; b.textContent = txt;
    b.onclick = function () { if (S.syncState === 'bad') alert('Last error: ' + S.lastError + '\nWaiting changes: ' + n + ' (kept safe on this device).'); };
  }
  setInterval(banner, 5000);

  /* ---------- screens ---------- */
  function quickBar() {
    return '<div class="bar noprint"><input id="qa" placeholder="Quick add: type or paste…  #tag @list" autocomplete="off" enterkeyhint="done"><button id="qm" class="chip ' + (S.quickMode === 'task' ? 'on' : '') + '">' + (S.quickMode === 'task' ? 'Task' : 'Note') + '</button><button id="mic" title="Dictate">🎤</button><button class="btn pri" id="qgo">+</button></div>';
  }
  function bindQuick() {
    var qa = $('qa'); if (!qa) return;
    var mode = function () { var p = parseQuick(qa.value, S.quickMode); var chip = $('qm'); chip.className = 'chip ' + (p.mode === 'task' ? 'on' : ''); chip.textContent = p.mode === 'task' ? 'Task' : 'Note'; return p; };
    qa.oninput = mode; qa.onkeydown = function (e) { if (e.key === 'Enter') go(); };
    $('qm').onclick = function () { S.quickMode = S.quickMode === 'task' ? 'note' : 'task'; mode(); };
    $('qgo').onclick = go;
    $('mic').onclick = function () { var SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) { toast('Dictation is not available in this browser. Use the keyboard mic.'); return; } var r = new SR(); r.lang = 'en-US'; r.onresult = function (e) { qa.value += (qa.value ? ' ' : '') + e.results[0][0].transcript; mode(); }; r.onerror = function (e) { toast('Dictation failed: ' + e.error); }; r.start(); };
    function go() {
      var raw = qa.value; if (!raw.trim()) return; var p = parseQuick(raw, S.quickMode); var tagIds = [];
      p.tags.forEach(function (name) { var f = freeTag(name); if (f) tagIds.push(f); });
      var list = p.list ? live('lists').filter(function (l) { return l.name.toLowerCase().replace(/\s+/g, '-').indexOf(p.list.toLowerCase()) === 0; })[0] : null;
      if (p.mode === 'task') {
        var t0 = todoStatus(); var dupe = live('tasks').some(function (t) { return t.title === p.title && t.list_id === (list ? list.id : S.listId) && Date.now() - (t.created || 0) < 60000; });
        if (dupe && !confirm('You just added "' + p.title + '". Add it again?')) return;   // B17
        mutate('upsert', 'tasks', ulid(), { title: p.title || raw, list_id: list ? list.id : (S.route === 'lists' ? S.listId : null), project_id: S.route === 'projects' ? S.projectId : null, status_id: t0 && t0.id, due: p.due, tag_ids: tagIds, sort: Date.now() / 1e6, source: 'app' });
      } else mutate('upsert', 'notes', ulid(), { title: '', body: p.title || raw, tag_ids: tagIds, source: 'app' });
      qa.value = ''; mode(); render(); qa.focus();
    }
  }
  function freeTag(name) {
    var clean = name.replace(/^#/, ''), ex = all('tags').filter(function (t) { return t.name.toLowerCase() === clean.toLowerCase(); })[0]; if (ex) return ex.id;
    var f = all('facets').filter(function (x) { return x.name === 'Free tags'; })[0]; if (!f) { f = { id: ulid() }; mutate('upsert', 'facets', f.id, { name: 'Free tags', single: 0, sort: 99 }); }
    var id = ulid(); mutate('upsert', 'tags', id, { facet_id: f.id, name: clean, sort: 99 }); return id;
  }
  function tagPills(r) { return tagIdsOf(r).filter(function (id) { var t = S.rows.tags[id]; return t && !t.hidden && !t.trashed_at; }).map(function (id) { var c = safeColor(S.rows.tags[id].color); return '<span class="tag' + (c ? ' colored' : '') + '"' + (c ? ' style="' + chipStyle(c) + '"' : '') + '>' + esc(tagName(id)) + '</span>'; }).join(''); }
  function taskRow(t) {
    var st = statusMap()[t.status_id] || {}, done = !!st.is_done, flag = t._pending ? '' : '';
    var showSt = st.name && !done && st.name !== 'To do', sc = safeColor(st.color);
    var chips = (showSt ? '<span class="tag' + (sc ? ' colored' : '') + '" style="' + chipStyle(sc) + '">' + esc(st.name) + '</span>' : '') + (t.due ? '<span class="tag">' + esc(t.due) + '</span>' : '') + (t.wo_ids ? '<span class="tag">' + esc(t.wo_ids) + '</span>' : '') + tagPills(t);
    var err = S.outbox.some(function (m) { return m.id === t.id && m.tries >= 3; }) ? '<span class="dot" title="Not saved to the server yet"></span>' : '';
    return '<div class="row' + (showSt && sc ? ' st' : '') + '" data-id="' + t.id + '"' + (showSt && sc ? ' style="border-left-color:' + sc + '"' : '') + ' draggable="true"><button class="cb ' + (done ? 'on' : '') + '" data-act="tick" aria-label="Done"><i></i></button><div class="tt ' + (done ? 'done' : '') + '" data-act="edit">' + esc(t.title) + '<div>' + chips + '</div></div>' + err + '<button data-act="menu" aria-label="More">⋯</button></div>';
  }
  function bindRows(scope) {
    scope.querySelectorAll('.row[data-id]').forEach(function (row) {
      var id = row.getAttribute('data-id');
      row.querySelector('[data-act=tick]').onclick = function () { var t = S.rows.tasks[id], st = statusMap()[t.status_id] || {}; var tgt = st.is_done ? (S.rows.statuses[t.prev_status_id] ? t.prev_status_id : todoStatus().id) : doneStatus().id; mutate('upsert', 'tasks', id, { status_id: tgt, completed_at: st.is_done ? null : Date.now(), prev_status_id: st.is_done ? t.prev_status_id : t.status_id }); render(); };
      row.querySelector('[data-act=edit]').onclick = function () { taskMenu(id); };
      row.querySelector('[data-act=menu]').onclick = function () { taskMenu(id); };
      row.ondragstart = function (e) { e.dataTransfer.setData('text/plain', id); };
      row.ondragover = function (e) { e.preventDefault(); };
      row.ondrop = function (e) { e.preventDefault(); var from = e.dataTransfer.getData('text/plain'); if (from && from !== id) reorder(from, id); };
    });
  }
  function reorder(fromId, beforeId) { var b = S.rows.tasks[beforeId], prev = live('tasks').filter(function (t) { return t.list_id === b.list_id && t.id !== fromId && (t.sort || 0) < (b.sort || 0); }).sort(function (x, y) { return y.sort - x.sort; })[0]; mutate('upsert', 'tasks', fromId, { sort: ((prev ? prev.sort : (b.sort || 0) - 1) + (b.sort || 0)) / 2 }); render(); }
  /* ---------- sheet (bottom panel): task menu, status editor, tag editor ---------- */
  function openSheet(html, bind) { var sh = $('sheet'); sh.innerHTML = '<div class="sheet-bg" data-close="1"></div><div class="sheet-body" role="dialog">' + html + '</div>'; sh.hidden = false; sh.querySelectorAll('[data-close]').forEach(function (b) { b.onclick = closeSheet; }); if (bind) bind(sh); }
  function closeSheet() { var sh = $('sheet'); sh.hidden = true; sh.innerHTML = ''; render(); }
  function sortedStatuses() { return all('statuses').filter(function (s) { return !s.hidden && !s.trashed_at; }).sort(function (a, b) { return a.sort - b.sort; }); }
  function pickChip(label, color, on, attrs) { var c = safeColor(color); return '<button class="pick' + (on ? ' on' : '') + '" ' + attrs + ' style="' + chipStyle(c) + '">' + esc(label) + '</button>'; }
  /** The tag toggles for one item (task, note or project): every visible tag grouped by facet; tap to add or remove. A single-pick facet (Device) swaps. */
  function tagToggles(table, id) {
    var r = S.rows[table][id], cur = tagIdsOf(r);
    return all('facets').filter(function (f) { return !f.hidden && !f.trashed_at; }).sort(function (a, b) { return a.sort - b.sort; }).map(function (f) {
      var ts = all('tags').filter(function (t) { return t.facet_id === f.id && !t.hidden && !t.trashed_at; }).sort(function (a, b) { return a.sort - b.sort; });
      if (!ts.length) return '';
      return '<div class="muted" style="margin-top:6px">' + esc(f.name) + (f.single ? ' (pick one)' : '') + '</div>' + ts.map(function (t) { return pickChip(t.name, t.color, cur.indexOf(t.id) >= 0, 'data-tg="' + t.id + '"'); }).join('');
    }).join('') || '<p class="muted">No tags yet. Add some under Settings.</p>';
  }
  function bindTagToggles(root, table, id, redraw) {
    root.querySelectorAll('[data-tg]').forEach(function (b) { b.onclick = function () {
      var tid = b.getAttribute('data-tg'), r = S.rows[table][id], ids = tagIdsOf(r), i = ids.indexOf(tid);
      if (i >= 0) ids.splice(i, 1);
      else { var f = S.rows.facets[(S.rows.tags[tid] || {}).facet_id]; if (f && f.single) ids = ids.filter(function (x) { return (S.rows.tags[x] || {}).facet_id !== f.id; }); ids.push(tid); }
      mutate('upsert', table, id, { tag_ids: ids }); redraw();
    }; });
  }
  function tagSheet(table, id) {
    var title = (S.rows[table][id].title || S.rows[table][id].body || 'Item').slice(0, 60);
    var draw = function () { openSheet('<h3>Tags</h3><div class="muted">' + esc(title) + '</div><div class="sheet-sec">' + tagToggles(table, id) + '</div><div class="sheet-actions"><button class="btn pri" data-close="1">Done</button></div>', function (sh) { bindTagToggles(sh, table, id, draw); }); };
    draw();
  }
  function taskMenu(id) {
    var draw = function () {
      var t = S.rows.tasks[id], sm = statusMap();
      var lists = live('lists'), projs = live('projects');
      var moveOpts = '<option value="">(no list)</option>' + '<optgroup label="Lists">' + lists.map(function (l) { return '<option value="L:' + l.id + '"' + (t.list_id === l.id && !t.project_id ? ' selected' : '') + '>' + esc(l.name) + '</option>'; }).join('') + '</optgroup><optgroup label="Projects">' + projs.map(function (p) { return '<option value="P:' + p.id + '"' + (t.project_id === p.id ? ' selected' : '') + '>' + esc(p.title) + '</option>'; }).join('') + '</optgroup>';
      var html = '<h3>' + esc(t.title) + '</h3>' +
        '<div class="sheet-sec"><b>Title</b><input type="text" id="sh-title" value="' + esc(t.title) + '"></div>' +
        '<div class="sheet-sec"><b>Status</b>' + sortedStatuses().map(function (s) { return pickChip(s.name, s.color, s.id === t.status_id, 'data-st="' + s.id + '"'); }).join('') + '</div>' +
        '<div class="sheet-sec"><b>Due date</b><div style="display:flex;gap:8px"><input type="date" id="sh-due" value="' + esc(t.due || '') + '"><button class="btn" id="sh-nodue">Clear</button></div></div>' +
        '<div class="sheet-sec"><b>Tags</b>' + tagToggles('tasks', id) + '</div>' +
        '<div class="sheet-sec"><b>Move to</b><select id="sh-move">' + moveOpts + '</select></div>' +
        '<div class="sheet-sec"><b>Work order numbers</b><input type="text" id="sh-wo" placeholder="WO-1130, WO-1131" value="' + esc(t.wo_ids || '') + '"></div>' +
        '<div class="sheet-sec"><button class="menu-btn" id="sh-up">Move up <span>↑</span></button><button class="menu-btn" id="sh-down">Move down <span>↓</span></button><button class="menu-btn" id="sh-del" style="color:var(--t-red);border-color:var(--t-red)">Move to Trash <span>🗑</span></button></div>' +
        '<div class="sheet-actions"><button class="btn pri" data-close="1">Done</button></div>';
      openSheet(html, function (sh) {
        sh.querySelector('#sh-title').onchange = function () { var v = this.value.trim(); if (v) mutate('upsert', 'tasks', id, { title: v }); };
        sh.querySelectorAll('[data-st]').forEach(function (b) { b.onclick = function () { var s = sm[b.getAttribute('data-st')], f = { status_id: s.id, completed_at: s.is_done ? Date.now() : null }; if (/^waiting/i.test(s.name)) f.resurface_at = addDays(etToday(), Number(setting('resurface_days', 3))); mutate('upsert', 'tasks', id, f); draw(); }; });
        sh.querySelector('#sh-due').onchange = function () { mutate('upsert', 'tasks', id, { due: this.value || null }); };
        sh.querySelector('#sh-nodue').onclick = function () { mutate('upsert', 'tasks', id, { due: null }); draw(); };
        bindTagToggles(sh, 'tasks', id, draw);
        sh.querySelector('#sh-move').onchange = function () { var v = this.value; if (!v) mutate('upsert', 'tasks', id, { list_id: null, project_id: null }); else if (v[0] === 'L') mutate('upsert', 'tasks', id, { list_id: v.slice(2), project_id: null }); else { var p = S.rows.projects[v.slice(2)]; mutate('upsert', 'tasks', id, { project_id: p.id, list_id: p.list_id }); } };
        sh.querySelector('#sh-wo').onchange = function () { mutate('upsert', 'tasks', id, { wo_ids: this.value.trim() }); };
        sh.querySelector('#sh-up').onclick = function () { moveTask(id, -1); draw(); };
        sh.querySelector('#sh-down').onclick = function () { moveTask(id, 1); draw(); };
        sh.querySelector('#sh-del').onclick = function () { $('sheet').hidden = true; $('sheet').innerHTML = ''; trash('tasks', id, 'Task'); };
      });
    };
    draw();
  }
  function moveTask(id, dir) {
    var t = S.rows.tasks[id], sib = live('tasks').filter(function (x) { return x.list_id === t.list_id && x.project_id === t.project_id; }).sort(function (a, b) { return (a.sort || 0) - (b.sort || 0); });
    var ix = sib.findIndex(function (x) { return x.id === id; }), o = sib[ix + dir]; if (!o) return;
    var o2 = sib[ix + 2 * dir];   // the one beyond the neighbour (or a step past it at the end) so the item lands between them
    mutate('upsert', 'tasks', id, { sort: ((o.sort || 0) + (o2 ? (o2.sort || 0) : (o.sort || 0) + dir)) / 2 });
  }
  /** Colour picker block used by the status and tag editors: quick swatches plus any colour (the round button opens the phone's colour picker). */
  function colorBlock(cur, allowNone) {
    var c = safeColor(cur);
    return '<div class="colorrow">' + SWATCHES.map(function (x) { return '<button class="swatch' + (x === c ? ' on' : '') + '" data-sw="' + x + '" style="background:' + x + '" aria-label="Colour ' + x + '"></button>'; }).join('') + '<input type="color" id="ed-color" value="' + (c || '#6b7280') + '" aria-label="Pick any colour">' + (allowNone ? '<button class="btn" id="ed-nocolor">No colour</button>' : '') + '</div>';
  }
  function bindColorBlock(sh, st, onChange) {
    var set = function (c) { st.color = c; var inp = sh.querySelector('#ed-color'); if (c && inp) inp.value = c; sh.querySelectorAll('[data-sw]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-sw') === c); }); onChange(); };
    sh.querySelectorAll('[data-sw]').forEach(function (b) { b.onclick = function () { set(b.getAttribute('data-sw')); }; });
    sh.querySelector('#ed-color').oninput = function () { set(this.value.toLowerCase()); };
    var no = sh.querySelector('#ed-nocolor'); if (no) no.onclick = function () { set(''); };
  }
  function statusSheet(id) {
    var cur = id ? S.rows.statuses[id] : null, st = { color: safeColor(cur && cur.color) || '#6b7280' };
    openSheet('<h3>' + (cur ? 'Edit status' : 'New status') + '</h3><div class="sheet-sec"><b>Name</b><input type="text" id="ed-name" value="' + esc(cur ? cur.name : '') + '" maxlength="40" placeholder="e.g. Blocked"></div><div class="sheet-sec"><b>Colour</b>' + colorBlock(st.color, false) + '<div style="margin-top:8px"><span class="tag colored" id="ed-prev" style="font-size:14px">Preview</span></div></div>' +
      '<div class="sheet-sec"><label><input type="checkbox" id="ed-done"' + (cur && cur.is_done ? ' checked' : '') + ' style="width:22px;height:22px;vertical-align:middle"> This status means DONE</label></div>' +
      '<div class="sheet-actions"><button class="btn pri" id="ed-save">Save</button>' + (cur ? '<button class="btn danger" id="ed-remove">Remove</button>' : '') + '<button class="btn" data-close="1">Cancel</button></div><div class="err" id="ed-err"></div>', function (sh) {
      var prev = function () { var p = sh.querySelector('#ed-prev'); p.textContent = sh.querySelector('#ed-name').value.trim() || 'Preview'; p.setAttribute('style', 'font-size:14px;' + chipStyle(st.color)); };
      bindColorBlock(sh, st, prev); sh.querySelector('#ed-name').oninput = prev; prev();
      sh.querySelector('#ed-save').onclick = function () {
        var name = sh.querySelector('#ed-name').value.trim(), done = sh.querySelector('#ed-done').checked ? 1 : 0;
        if (!name) { sh.querySelector('#ed-err').textContent = 'Give the status a name.'; return; }
        if (all('statuses').some(function (x) { return !x.hidden && x.id !== id && x.name.toLowerCase() === name.toLowerCase(); })) { sh.querySelector('#ed-err').textContent = 'A status with that name already exists.'; return; }
        if (cur) mutate('upsert', 'statuses', id, { name: name, color: st.color, is_done: done, is_active: done ? 0 : 1 });
        else { var first = sortedStatuses().filter(function (x) { return x.is_done; })[0], last = sortedStatuses().slice(-1)[0]; mutate('upsert', 'statuses', ulid(), { name: name, color: st.color, sort: done ? (last ? last.sort + 1 : 1) : (first ? first.sort - 0.5 : (last ? last.sort + 1 : 1)), is_done: done, is_active: done ? 0 : 1 }); }
        closeSheet();
      };
      var rm = sh.querySelector('#ed-remove'); if (rm) rm.onclick = function () {
        var used = live('tasks').filter(function (t) { return t.status_id === id; }), others = sortedStatuses().filter(function (x) { return x.id !== id; });
        if (!used.length) { mutate('upsert', 'statuses', id, { hidden: 1 }); closeSheet(); return; }
        sh.querySelector('#ed-err').innerHTML = '';
        var box = document.createElement('div'); box.className = 'sheet-sec';
        box.innerHTML = '<b>' + used.length + ' task' + (used.length === 1 ? '' : 's') + ' use this status. Move them to:</b>' + others.map(function (x) { return pickChip(x.name, x.color, false, 'data-to="' + x.id + '"'); }).join('');
        sh.querySelector('.sheet-body').appendChild(box);
        box.querySelectorAll('[data-to]').forEach(function (b) { b.onclick = function () { used.forEach(function (t) { mutate('upsert', 'tasks', t.id, { status_id: b.getAttribute('data-to') }); }); mutate('upsert', 'statuses', id, { hidden: 1 }); closeSheet(); }; });
      };
    });
  }
  function facetSheet(id) {
    var cur = id ? S.rows.facets[id] : null;
    openSheet('<h3>' + (cur ? 'Edit facet' : 'New facet') + '</h3><div class="muted">A facet is a group of tags, like Area or Where.</div><div class="sheet-sec"><b>Name</b><input type="text" id="ed-name" value="' + esc(cur ? cur.name : '') + '" maxlength="40" placeholder="e.g. Season"></div><div class="sheet-sec"><label><input type="checkbox" id="ed-single"' + (cur && cur.single ? ' checked' : '') + ' style="width:22px;height:22px;vertical-align:middle"> Pick only ONE tag per item</label></div><div class="sheet-actions"><button class="btn pri" id="ed-save">Save</button><button class="btn" data-close="1">Cancel</button></div><div class="err" id="ed-err"></div>', function (sh) {
      sh.querySelector('#ed-save').onclick = function () { var name = sh.querySelector('#ed-name').value.trim(); if (!name) { sh.querySelector('#ed-err').textContent = 'Give the facet a name.'; return; } var f = { name: name, single: sh.querySelector('#ed-single').checked ? 1 : 0 }; if (!cur) f.sort = 30; mutate('upsert', 'facets', id || ulid(), f); closeSheet(); };
    });
  }
  function tagEditSheet(id, facetId) {
    var cur = id ? S.rows.tags[id] : null, st = { color: safeColor(cur && cur.color) };
    openSheet('<h3>' + (cur ? 'Edit tag' : 'New tag') + '</h3><div class="sheet-sec"><b>Name</b><input type="text" id="ed-name" value="' + esc(cur ? cur.name : '') + '" maxlength="40" placeholder="e.g. Winter"></div><div class="sheet-sec"><b>Colour (optional)</b>' + colorBlock(st.color, true) + '<div style="margin-top:8px"><span class="tag" id="ed-prev" style="font-size:14px">Preview</span></div></div>' +
      '<div class="sheet-actions"><button class="btn pri" id="ed-save">Save</button>' + (cur ? '<button class="btn danger" id="ed-remove">Remove</button>' : '') + '<button class="btn" data-close="1">Cancel</button></div><div class="muted" style="margin-top:8px">' + (cur ? 'Renaming keeps this tag on everything that has it. Remove hides the tag from the pickers and the pills; you can undo right after.' : '') + '</div><div class="err" id="ed-err"></div>', function (sh) {
      var prev = function () { var p = sh.querySelector('#ed-prev'); p.textContent = sh.querySelector('#ed-name').value.trim() || 'Preview'; p.className = 'tag' + (st.color ? ' colored' : ''); p.setAttribute('style', 'font-size:14px;' + chipStyle(st.color)); };
      bindColorBlock(sh, st, prev); sh.querySelector('#ed-name').oninput = prev; prev();
      sh.querySelector('#ed-save').onclick = function () {
        var name = sh.querySelector('#ed-name').value.trim(); if (!name) { sh.querySelector('#ed-err').textContent = 'Give the tag a name.'; return; }
        var fid = cur ? cur.facet_id : facetId;
        if (all('tags').some(function (x) { return !x.hidden && x.id !== id && x.facet_id === fid && x.name.toLowerCase() === name.toLowerCase(); })) { sh.querySelector('#ed-err').textContent = 'That facet already has a tag with this name.'; return; }
        var f = { name: name, color: st.color || null }; if (!cur) { f.facet_id = facetId; f.sort = 50; f.hidden = 0; }
        mutate('upsert', 'tags', id || ulid(), f); closeSheet();
      };
      var rm = sh.querySelector('#ed-remove'); if (rm) rm.onclick = function () { mutate('upsert', 'tags', id, { hidden: 1 }); $('sheet').hidden = true; $('sheet').innerHTML = ''; render(); toast('Tag "' + cur.name + '" removed', function () { mutate('upsert', 'tags', id, { hidden: 0 }); render(); }); };
    });
  }
  function esc2(s) { return String(s).replace(/\n/g, ' '); }

  function viewLists() {
    var ls = live('lists').filter(function (l) { return !l.archived; }).sort(function (a, b) { return (a.sort || 0) - (b.sort || 0) || a.name.localeCompare(b.name); });
    if (!S.listId || !S.rows.lists[S.listId] || S.rows.lists[S.listId].trashed_at || S.rows.lists[S.listId].archived) { var gone = S.rows.lists[S.listId], twin = gone && ls.filter(function (l) { return normListName(l.name) === normListName(gone.name); })[0]; S.listId = (twin || ls[0] || {}).id; }   // a merged-away list: show its survivor, never a blank screen
    var sm = statusMap(), tasks = live('tasks').filter(function (t) { return t.list_id === S.listId && !t.project_id && !t.archived_at; }).sort(function (a, b) { return (a.sort || 0) - (b.sort || 0); });
    var open = tasks.filter(function (t) { return !(sm[t.status_id] || {}).is_done; }), done = tasks.filter(function (t) { return (sm[t.status_id] || {}).is_done; });
    var h = '<div class="noprint">' + ls.map(function (l) { return '<button class="chip ' + (l.id === S.listId ? 'on' : '') + '" data-list="' + l.id + '">' + esc(l.name) + '</button>'; }).join('') + '<button class="chip" id="newlist">+ List</button></div>';
    h += '<div id="rows">' + (open.length ? open.map(taskRow).join('') : '<p class="muted">Nothing here. Type above and switch the chip to Task.</p>') + '</div>';
    if (done.length) h += '<h2><button class="chip" id="donetog">' + (S.openGroups.done ? '▾' : '▸') + ' Done (' + done.length + ')</button></h2>' + (S.openGroups.done ? done.map(taskRow).join('') : '');
    return h;
  }
  function projectStats(p) {
    var sm = statusMap(), subs = live('tasks').filter(function (t) { return t.project_id === p.id && !t.archived_at || (t.project_id === p.id && sm[t.status_id] && sm[t.status_id].is_done); }), today = etToday();
    var done = subs.filter(function (t) { return (sm[t.status_id] || {}).is_done; }).length, last = Math.max.apply(null, [p.updated || 0].concat(subs.map(function (t) { return t.last_touched || t.updated || 0; })));
    var next = subs.filter(function (t) { return !(sm[t.status_id] || {}).is_done; }).sort(function (a, b) { return (a.sort || 0) - (b.sort || 0); })[0];
    var pinned = p.pinned_next_task_id && S.rows.tasks[p.pinned_next_task_id]; if (pinned && !(sm[pinned.status_id] || {}).is_done) next = pinned;
    return { total: subs.length, done: done, next: next, idleDays: Math.floor((Date.now() - last) / 86400000), subtaskOverdue: subs.some(function (t) { return t.due && t.due < today && !(sm[t.status_id] || {}).is_done; }), projectOverdue: !!(p.due && p.due < today), someday: /someday/i.test((sm[p.status_id] || {}).name || ''), stuckDays: Number(setting('stuck_days', 7)) };
  }
  function viewProjects() {
    if (S.projectId && S.rows.projects[S.projectId]) return viewProject(S.rows.projects[S.projectId]);
    var ps = live('projects').filter(function (p) { return !p.archived_at; }), sm = statusMap();
    var h = '<h2>Projects <button class="btn noprint" id="newproj">+ New</button></h2>';
    if (!ps.length) return h + '<p class="muted">No projects yet. A project is a task with steps. Tap + New.</p>';
    return h + '<div class="grid">' + ps.map(function (p) { var st = projectStats(p), m = meterState(st); return '<div class="card" data-proj="' + p.id + '"><h3>' + esc(p.title) + '</h3><div class="meter">' + meterHtml(m) + '</div><div class="muted">Next: ' + (st.next ? esc(st.next.title) : '—') + '</div><div class="muted">' + esc((sm[p.status_id] || {}).name || '') + ' · updated ' + (st.idleDays <= 0 ? 'today' : st.idleDays + 'd ago') + '</div><div>' + tagPills(p) + '</div></div>'; }).join('') + '</div>';
  }
  function viewProject(p) {
    var st = projectStats(p), m = meterState(st), subs = live('tasks').filter(function (t) { return t.project_id === p.id; }).sort(function (a, b) { return (a.sort || 0) - (b.sort || 0); });
    var sm = statusMap(), notes = live('notes').filter(function (n) { return n.project_id === p.id; });
    var prompt2 = st.total && st.done === st.total ? '<div class="card">All steps are done. <button class="btn" id="closeproj">Close project</button> <span class="muted">or add more below.</span></div>' : '';
    return '<p><button class="btn noprint" id="back">← Projects</button></p><h2 id="ptitle" data-edit>' + esc(p.title) + '</h2><div class="meter">' + meterHtml(m) + '</div>' + prompt2 +
      '<div>' + tagPills(p) + ' <button class="chip noprint" data-tagsfor="projects:' + p.id + '">Tags</button></div><textarea id="pnotes" placeholder="Project notes" style="width:100%;min-height:80px;font-size:16px">' + esc(p.notes || '') + '</textarea>' +
      '<h2>Steps</h2><div id="rows">' + subs.map(taskRow).join('') + '</div><div class="bar noprint"><input id="newstep" placeholder="Add a step, then Enter"></div>' +
      '<h2>Notes</h2>' + (notes.length ? notes.map(function (n) { return '<div class="card">' + esc(n.body) + '</div>'; }).join('') : '<p class="muted">Linked notes show here.</p>') + '<p><button class="btn noprint" id="delproj">Move project to Trash</button></p>';
  }
  function viewNotes() {
    var ns = live('notes').filter(function (n) { return !n.archived_at; }).sort(function (a, b) { return (b.pinned || 0) - (a.pinned || 0) || (b.updated || 0) - (a.updated || 0); });
    return '<h2>Notes</h2>' + (ns.length ? '<div class="grid">' + ns.map(function (n) { return '<div class="card" data-note="' + n.id + '" style="' + (n.color ? 'background:' + esc(n.color) : '') + '"><input class="nt" value="' + esc(n.title || '') + '" placeholder="Title" style="width:100%;border:0;font-weight:700;font-size:16px;background:none"><textarea class="nb">' + esc(n.body || '') + '</textarea><div>' + tagPills(n) + '</div><div class="row noprint" style="border:0"><button data-n="copy">Copy</button><button data-n="pin">' + (n.pinned ? 'Unpin' : 'Pin') + '</button><button data-n="task">→ Task</button><button data-n="tags">Tags</button><button data-n="del">Delete</button></div></div>'; }).join('') + '</div>' : '<p class="muted">No notes yet. Paste anything in the bar above and press Enter.</p>');
  }
  function searchLocal(q, archived) {
    var toks = q.toLowerCase().split(/\s+/).filter(Boolean), sm = statusMap();
    var hit = function (r, fields) { var txt = (fields.map(function (f) { return r[f] || ''; }).join(' ') + ' ' + tagIdsOf(r).map(tagName).join(' ')).toLowerCase(), norm = txt.replace(/[^a-z0-9\s]+/g, ''); return toks.every(function (t) { return txt.indexOf(t) >= 0 || norm.indexOf(t.replace(/[^a-z0-9]+/g, '')) >= 0; }); };
    var ok = function (r) { return !r.trashed_at && (archived || !r.archived_at); };
    return { tasks: all('tasks').filter(function (r) { return ok(r) && hit(r, ['title', 'notes', 'wo_ids']); }), notes: all('notes').filter(function (r) { return ok(r) && hit(r, ['title', 'body']); }), projects: all('projects').filter(function (r) { return ok(r) && hit(r, ['title', 'notes']); }), sm: sm };
  }
  function viewSearch() {
    var res = S.q ? searchLocal(S.q, S.archived) : null;
    var h = '<div class="bar"><input id="sq" value="' + esc(S.q) + '" placeholder="Search tasks, notes, projects…"><button class="chip ' + (S.archived ? 'on' : '') + '" id="arch">Include archived</button></div>';
    if (!res) return h + '<p class="muted">Search covers everything, including finished and archived items.</p>';
    h += '<h2>Tasks (' + res.tasks.length + ')</h2>' + res.tasks.map(function (t) { return '<div class="row"><div class="tt ' + ((res.sm[t.status_id] || {}).is_done ? 'done' : '') + '">' + esc(t.title) + (t.archived_at ? ' <span class="tag">archived</span>' : '') + '<div class="muted">' + esc((t.notes || '').slice(0, 100)) + '</div></div></div>'; }).join('');
    h += '<h2>Notes (' + res.notes.length + ')</h2>' + res.notes.map(function (n) { return '<div class="card">' + esc(n.title) + ' ' + esc((n.body || '').slice(0, 200)) + '</div>'; }).join('');
    h += '<h2>Projects (' + res.projects.length + ')</h2>' + res.projects.map(function (p) { return '<div class="card">' + esc(p.title) + '</div>'; }).join('');
    return h + '<p class="muted noprint"><button class="btn" id="srv">Search the server too</button></p><div id="srvres"></div>';
  }
  function viewToday() {
    var tasks = live('tasks').map(function (t) { t._tags = tagIdsOf(t); return t; }), b = todayBuckets(tasks, statusMap(), etToday(), S.filters);
    var chips = ['Where', 'Device'].map(function (fn) { var f = all('facets').filter(function (x) { return x.name === fn; })[0]; return f ? all('tags').filter(function (t) { return t.facet_id === f.id && !t.hidden; }).map(function (t) { return '<button class="chip ' + (S.filters.tagIds.indexOf(t.id) >= 0 ? 'on' : '') + '" data-ftag="' + t.id + '">' + esc(t.name) + '</button>'; }).join('') : ''; }).join(' ');
    var sec = function (title, arr, extra) { return arr.length ? '<h2>' + title + ' (' + arr.length + ')</h2>' + arr.map(function (t) { return taskRow(t) + (extra ? extra(t) : ''); }).join('') : ''; };
    var h = '<h2 class="noprint">Today <button class="btn" onclick="window.print()">Print</button></h2><div class="noprint">' + chips + '</div>';
    h += sec('Added by Claude', b.claude, function (t) { return '<div class="muted"><button data-open="' + t.id + '">Got it</button></div>'; });
    h += sec('Overdue', b.overdue) + sec('Due today', b.due);
    h += sec('Follow up?', b.followups, function (t) { return '<div class="noprint" data-fu="' + t.id + '"><button>Done</button> <button>Snooze 3d</button> <button>Still waiting</button></div>'; });
    h += sec('Pinned / P1', b.pinned);
    var top5 = live('projects').filter(function (p) { return !p.archived_at; }).map(function (p) { return { p: p, st: projectStats(p) }; }).sort(function (a, b2) { return b2.st.total - a.st.total; }).slice(0, 5);
    if (top5.length) h += '<h2>Projects</h2>' + top5.map(function (x) { return '<div class="row"><div class="tt">' + esc(x.p.title) + '</div><div>' + meterHtml(meterState(x.st)) + '</div></div>'; }).join('');
    if (!b.claude.length && !b.overdue.length && !b.due.length && !b.followups.length && !b.pinned.length) h += '<p class="muted">Nothing due. Add a due date to a task, or pin one, and it shows here.</p>';
    return h;
  }
  function viewSettings() {
    var sts = all('statuses').filter(function (s) { return !s.hidden; }).sort(function (a, b) { return a.sort - b.sort; });
    var h = '<h2>Appearance</h2><div class="card"><div class="muted" style="margin-bottom:6px">Auto turns dark at 7pm and back to light at 6am (Eastern).</div>' + ['auto', 'light', 'dark'].map(function (m) { return '<button class="chip ' + (window.TasksTheme && TasksTheme.get() === m ? 'on' : '') + '" data-theme="' + m + '">' + ({ auto: 'Auto', light: 'Light', dark: 'Dark' }[m]) + '</button>'; }).join('') + '</div>';
    h += '<h2>Statuses</h2><p class="muted">Tap a status to rename it or change its colour.</p>' + sts.map(function (s) { return '<div class="row"><button class="tag colored" style="min-height:36px;font-size:14px;' + chipStyle(s.color) + '" data-edit-status="' + s.id + '">' + esc(s.name) + '</button><span class="muted">' + (s.is_done ? 'counts as done' : '') + '</span></div>'; }).join('') + '<p><button class="btn" id="addstatus">+ Add status</button></p>';
    h += '<h2>Facets & tags</h2><p class="muted">Tap a tag to rename it, change its colour or remove it. Tap a facet name to rename it.</p>' + all('facets').filter(function (f) { return !f.hidden && !f.trashed_at; }).sort(function (a, b) { return a.sort - b.sort; }).map(function (f) { return '<div class="card"><button class="menu-btn" style="margin-bottom:6px" data-edit-facet="' + f.id + '"><b>' + esc(f.name) + '</b>' + (f.single ? '<span class="muted">pick one</span>' : '<span class="muted">edit</span>') + '</button><div>' + all('tags').filter(function (t) { return t.facet_id === f.id && !t.hidden && !t.trashed_at; }).sort(function (a, b) { return a.sort - b.sort; }).map(function (t) { var c = safeColor(t.color); return '<button class="pick" style="' + chipStyle(c) + '" data-edit-tag="' + t.id + '">' + esc(t.name) + '</button>'; }).join('') + '</div><p><button class="btn" data-addtag="' + f.id + '">+ Tag</button></p></div>'; }).join('') + '<p><button class="btn" id="addfacet">+ Add facet</button></p>';
    h += '<h2>Lists</h2>' + live('lists').map(function (l) { return '<div class="row"><div class="tt">' + esc(l.name) + '</div><label class="muted"><input type="checkbox" data-gl="' + l.id + '" ' + (l.show_google ? 'checked' : '') + '> Show in Google Tasks</label></div>'; }).join('') + '<p class="muted">Off: new items stay in the app only. Nothing already in Google is removed.</p><p><button class="btn" id="newlist2">+ List</button></p>';
    h += '<h2>Automation numbers</h2>' + [['resurface_days', 'Follow-up after (days) when Waiting'], ['stale_days', 'Sweep: untouched for (days)'], ['archive_days', 'Archive Done after (days)'], ['stuck_days', 'Project is stuck after (days)']].map(function (x) { return '<div class="row"><div class="tt">' + x[1] + '</div><input type="number" data-set="' + x[0] + '" value="' + esc(setting(x[0], '')) + '" style="width:80px;min-height:44px;font-size:16px"></div>'; }).join('');
    h += '<h2>Sync health</h2><div id="health" class="card muted">Loading…</div><p><button class="btn" id="connect">Connect Google Tasks</button> <button class="btn" id="applyimp">Apply import</button></p>';
    h += '<h2>Signed-in devices</h2><div id="devices" class="muted">Loading…</div><h2>Password</h2><p><button class="btn" id="chpw">Change password</button> <button class="btn" id="logout">Sign out</button></p>';
    return h;
  }
  /* Dec 8 2026: items that never reached Google must not hide. The server sends counts only; list names come from the local copy. */
  function nigHtml(x) {
    var n = Number(x.tasks_not_in_google || 0), out = '';
    if (n > 0) { S.nigSince = S.nigSince || Date.now(); } else { S.nigSince = 0; }
    if (n > 0) out += '<br><span style="' + (Date.now() - S.nigSince > 15 * 60000 ? 'color:#b42318;font-weight:600' : '') + '">' + n + ' item' + (n === 1 ? '' : 's') + ' not in Google Tasks yet</span>';
    var sm = statusMap(), openByList = {};
    live('tasks').forEach(function (t) { if (t.list_id && !t.project_id && !t.archived_at && !(sm[t.status_id] || {}).is_done) openByList[t.list_id] = (openByList[t.list_id] || 0) + 1; });
    live('lists').filter(function (l) { return !l.archived && !l.show_google && openByList[l.id]; }).forEach(function (l) {
      out += '<div class="row"><div class="tt">' + esc(l.name) + ' <span class="muted">(' + openByList[l.id] + ' open, app only)</span></div><button class="btn" data-gon="' + l.id + '">Turn on Google sync</button></div>';
    });
    if (Number(x.duplicate_list_names || 0) > 0) out += '<br><span style="color:#b42318">' + x.duplicate_list_names + ' list name' + (x.duplicate_list_names === 1 ? ' is' : 's are') + ' used by two different Google lists. Rename one of them in Google Tasks.</span>';
    return out;
  }
  function loadSettingsExtras() {
    api('GET', '/tasks/settings/sync-health').then(function (r) {
      var el = $('health'); if (!el) return; if (!r.j || !r.j.health) { el.textContent = 'Could not load (HTTP ' + r.status + ')'; return; }
      var x = r.j.health, mins = x.last_good_run ? Math.round((Date.now() - x.last_good_run) / 60000) : null;
      el.innerHTML = 'Bridge: <b>' + esc(r.j.mode) + '</b> · last good run: ' + (mins == null ? 'never' : mins + ' min ago') + ' · waiting to send to Google: ' + x.pending_to_google + ' · projects whose next step is not in Google: ' + x.next_step_not_in_google + ' · search: ' + esc(x.fts) + ' · requests today: ' + x.requests_today + (x.last_errors && x.last_errors.length ? '<br><span style="color:#b42318">Errors: ' + esc(JSON.stringify(x.last_errors)) + '</span>' : '') + nigHtml(x) + (r.j.import ? '<br><b>Import ready:</b> ' + r.j.import.totals.tasks + ' tasks in ' + r.j.import.totals.lists + ' lists (' + r.j.import.totals.open + ' open, ' + r.j.import.totals.completed + ' completed). Check these, then tap Apply import.' : '');
      el.querySelectorAll('[data-gon]').forEach(function (b) { b.onclick = function () { mutate('upsert', 'lists', b.getAttribute('data-gon'), { show_google: 1 }); toast('Google sync turned on. Open items are sent within about 5 minutes.'); loadSettingsExtras(); }; });
    }).catch(function (e) { var el = $('health'); if (el) el.textContent = 'Could not load: ' + e.message; });
    api('GET', '/tasks/auth/sessions').then(function (r) { var el = $('devices'); if (!el || !r.j) return; el.innerHTML = (r.j.sessions || []).map(function (s) { return '<div class="row"><div class="tt">' + esc(s.device) + (s.id === r.j.current ? ' (this device)' : '') + '<div class="muted">last used ' + new Date(s.last_seen).toLocaleString() + '</div></div>' + (s.id === r.j.current ? '' : '<button data-revoke="' + s.id + '">Sign out</button>') + '</div>'; }).join(''); el.querySelectorAll('[data-revoke]').forEach(function (b) { b.onclick = function () { api('POST', '/tasks/auth/revoke', { id: b.getAttribute('data-revoke') }).then(loadSettingsExtras); }; }); });
  }

  function bindView() {
    var m = $('main');
    m.querySelectorAll('[data-list]').forEach(function (b) { b.onclick = function () { S.listId = b.getAttribute('data-list'); render(); }; });
    var nl = $('newlist') || $('newlist2'); if (nl) nl.onclick = function () { var n = prompt('List name'); if (n && n.trim()) { var same = live('lists').filter(function (l) { return !l.archived && normListName(l.name) === normListName(n); })[0]; if (same) { S.listId = same.id; S.route = 'lists'; location.hash = 'lists'; render(); toast('"' + same.name + '" already exists, opened it'); return; } var id = ulid(); mutate('upsert', 'lists', id, { name: n.trim(), sort: 50, show_google: 1 }); S.listId = id; render(); } };
    if ($('donetog')) $('donetog').onclick = function () { S.openGroups.done = !S.openGroups.done; render(); };
    bindRows(m);
    m.querySelectorAll('[data-proj]').forEach(function (c) { c.onclick = function () { S.projectId = c.getAttribute('data-proj'); render(); }; });
    if ($('newproj')) $('newproj').onclick = function () { var n = prompt('Project name'); if (n && n.trim()) { var id = ulid(), t0 = todoStatus(); mutate('upsert', 'projects', id, { title: n.trim(), status_id: t0 && t0.id }); S.projectId = id; render(); } };
    if ($('back')) $('back').onclick = function () { S.projectId = null; render(); };
    if ($('closeproj')) $('closeproj').onclick = function () { mutate('upsert', 'projects', S.projectId, { archived_at: Date.now() }); S.projectId = null; render(); };
    if ($('delproj')) $('delproj').onclick = function () { var id = S.projectId; S.projectId = null; trash('projects', id, 'Project'); };
    if ($('ptitle')) $('ptitle').onclick = function () { var v = prompt('Project name', S.rows.projects[S.projectId].title); if (v && v.trim()) { mutate('upsert', 'projects', S.projectId, { title: v.trim() }); render(); } };
    if ($('pnotes')) $('pnotes').onchange = function () { mutate('upsert', 'projects', S.projectId, { notes: this.value }); };
    if ($('newstep')) $('newstep').onkeydown = function (e) { if (e.key === 'Enter' && this.value.trim()) { var t0 = todoStatus(), p = S.rows.projects[S.projectId]; mutate('upsert', 'tasks', ulid(), { title: this.value.trim(), project_id: S.projectId, list_id: p.list_id, status_id: t0 && t0.id, sort: Date.now() / 1e6, source: 'app' }); render(); var n = $('newstep'); if (n) n.focus(); } };
    m.querySelectorAll('[data-note]').forEach(function (c) {
      var id = c.getAttribute('data-note'), tmr = null, save = function () { clearTimeout(tmr); tmr = setTimeout(function () { mutate('upsert', 'notes', id, { title: c.querySelector('.nt').value, body: c.querySelector('.nb').value }); }, 600); };
      c.querySelector('.nt').oninput = save; c.querySelector('.nb').oninput = save;
      c.querySelectorAll('[data-n]').forEach(function (b) { b.onclick = function () { var a = b.getAttribute('data-n'), n = S.rows.notes[id];
        if (a === 'copy') { var txt = (n.title ? n.title + '\n' : '') + n.body; (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { toast('Copied'); }, function () { var ta = c.querySelector('.nb'); ta.select(); document.execCommand('copy'); toast('Copied'); }); }
        else if (a === 'tags') tagSheet('notes', id);
        else if (a === 'pin') { mutate('upsert', 'notes', id, { pinned: n.pinned ? 0 : 1 }); render(); }
        else if (a === 'task') { var t0 = todoStatus(); mutate('upsert', 'tasks', ulid(), { title: (n.title || n.body.split('\n')[0]).slice(0, 200), notes: n.body, status_id: t0 && t0.id, tag_ids: n.tag_ids, source: 'note:' + id }); mutate('trash', 'notes', id); render(); toast('Converted to a task'); }
        else if (a === 'del') trash('notes', id, 'Note'); }; });
    });
    if ($('sq')) { $('sq').oninput = function () { S.q = this.value; var pos = this.selectionStart; render(); var s = $('sq'); if (s) { s.focus(); s.setSelectionRange(pos, pos); } }; $('arch').onclick = function () { S.archived = !S.archived; render(); }; if ($('srv')) $('srv').onclick = function () { api('GET', '/tasks/search?q=' + encodeURIComponent(S.q) + '&archived=' + (S.archived ? 1 : 0)).then(function (r) { $('srvres').innerHTML = r.j ? '<h2>On the server</h2>' + ['tasks', 'notes', 'projects'].map(function (k) { return (r.j[k] || []).map(function (x) { return '<div class="card">' + esc(x.title || x.body) + '</div>'; }).join(''); }).join('') : 'Search failed'; }); }; }
    m.querySelectorAll('[data-ftag]').forEach(function (b) { b.onclick = function () { var id = b.getAttribute('data-ftag'), i = S.filters.tagIds.indexOf(id); if (i >= 0) S.filters.tagIds.splice(i, 1); else S.filters.tagIds.push(id); render(); }; });
    m.querySelectorAll('[data-open]').forEach(function (b) { b.onclick = function () { mutate('upsert', 'tasks', b.getAttribute('data-open'), { opened_at: Date.now() }); render(); }; });
    m.querySelectorAll('[data-fu]').forEach(function (d) { var id = d.getAttribute('data-fu'), bs = d.querySelectorAll('button'); bs[0].onclick = function () { mutate('upsert', 'tasks', id, { status_id: doneStatus().id, completed_at: Date.now() }); render(); }; bs[1].onclick = function () { mutate('upsert', 'tasks', id, { resurface_at: addDays(etToday(), 3) }); render(); }; bs[2].onclick = function () { mutate('upsert', 'tasks', id, { resurface_at: addDays(etToday(), Number(setting('resurface_days', 3))) }); render(); }; });
    m.querySelectorAll('[data-gl]').forEach(function (c) { c.onchange = function () { mutate('upsert', 'lists', c.getAttribute('data-gl'), { show_google: c.checked ? 1 : 0 }); }; });
    m.querySelectorAll('[data-set]').forEach(function (i) { i.onchange = function () { mutate('upsert', 'settings', i.getAttribute('data-set'), { value: i.value }); }; });
    if ($('connect')) $('connect').onclick = function () { api('POST', '/tasks/settings/connect').then(function (r) { if (r.j && r.j.code) window.open(CONNECT_URL + '?connect=' + r.j.code, '_blank'); else toast('Could not start connect: ' + (r.j && r.j.error)); }); };
    if ($('applyimp')) $('applyimp').onclick = function () { if (!confirm('Apply the import? Check the counts under Sync health first.')) return; api('POST', '/tasks/settings/apply-import').then(function (r) { toast(r.j && r.j.ok ? (r.j.match ? 'Import applied. Bridge is on.' : 'Imported, but the counts do not match. Check Sync health.') : 'Failed: ' + (r.j && r.j.error)); pull(); }); };
    if ($('logout')) $('logout').onclick = function () { api('POST', '/tasks/auth/logout').then(function () { S.session = ''; persist(); showLogin(); }); };
    if ($('chpw')) $('chpw').onclick = function () { var o = prompt('Current password'); if (!o) return; var n = prompt('New password (10+ characters)'); if (!n) return; api('POST', '/tasks/auth/change-password', { old_password: o, password: n }).then(function (r) { toast(r.j && r.j.ok ? 'Password changed' : 'Failed: ' + (r.j && r.j.error)); }); };
    if ($('addstatus')) $('addstatus').onclick = function () { statusSheet(null); };
    m.querySelectorAll('[data-edit-status]').forEach(function (b) { b.onclick = function () { statusSheet(b.getAttribute('data-edit-status')); }; });
    if ($('addfacet')) $('addfacet').onclick = function () { facetSheet(null); };
    m.querySelectorAll('[data-edit-facet]').forEach(function (b) { b.onclick = function () { facetSheet(b.getAttribute('data-edit-facet')); }; });
    m.querySelectorAll('[data-addtag]').forEach(function (b) { b.onclick = function () { tagEditSheet(null, b.getAttribute('data-addtag')); }; });
    m.querySelectorAll('[data-edit-tag]').forEach(function (b) { b.onclick = function () { tagEditSheet(b.getAttribute('data-edit-tag')); }; });
    m.querySelectorAll('[data-theme]').forEach(function (b) { b.onclick = function () { TasksTheme.set(b.getAttribute('data-theme')); render(); }; });
    m.querySelectorAll('[data-tagsfor]').forEach(function (b) { b.onclick = function () { var x = b.getAttribute('data-tagsfor').split(':'); tagSheet(x[0], x[1]); }; });
    if (S.route === 'settings') loadSettingsExtras();
    bindQuick();
  }
  var NAV = [['today', 'Today'], ['lists', 'Lists'], ['projects', 'Projects'], ['notes', 'Notes'], ['search', 'Search'], ['settings', 'Settings']];
  var ICONS = {   // small line icons so each menu item looks like its own button, not plain text
    today: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    lists: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
    projects: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    notes: '<path d="M5 3h10l4 4v14H5z"/><path d="M15 3v4h4M8 12h8M8 16h6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>' };
  function render() {
    if (S.storeDown) { var f = $('full'); f.hidden = false; f.innerHTML = '<div><h2>Tasks is not available</h2><p>The Tasks store is not connected on the server. The problem was reported automatically. Your changes are safe on this device.</p><button class="btn" onclick="location.reload()">Try again</button></div>'; return; }
    if (!S.session) return;
    $('full').hidden = true; var nav = $('nav'); nav.hidden = false;
    nav.innerHTML = NAV.map(function (n) { return '<button data-r="' + n[0] + '" class="' + (S.route === n[0] ? 'on' : '') + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[n[0]] + '</svg><span>' + n[1] + '</span></button>'; }).join('');
    nav.querySelectorAll('button').forEach(function (b) { b.onclick = function () { S.route = b.getAttribute('data-r'); S.projectId = null; location.hash = S.route; render(); }; });
    var focusQ = document.activeElement && document.activeElement.id === 'qa' ? $('qa').value : null;
    var body = { today: viewToday, lists: viewLists, projects: viewProjects, notes: viewNotes, search: viewSearch, settings: viewSettings }[S.route]();
    $('main').innerHTML = (S.route === 'search' ? '' : quickBar()) + body; bindView();
    if (focusQ != null && $('qa')) { $('qa').value = focusQ; $('qa').focus(); }
  }
  /* ---------- login ---------- */
  function showLogin(mode) {
    $('nav').hidden = true; $('banner').hidden = true; var m = $('main');
    api('GET', '/tasks/auth/status').then(function (r) {
      var set = r.j && r.j.password_set, md = mode || (set ? 'login' : 'setup');
      if (r.status === 503) { S.storeDown = true; render(); return; }
      var h = '<div class="login"><h2>' + ({ login: 'Tasks', setup: 'Create your Tasks password', reset: 'Reset password' }[md]) + '</h2><div class="err" id="err"></div>';
      if (md === 'login') h += '<input id="pw" type="password" placeholder="Password" autocomplete="current-password"><button class="btn pri" id="go" style="width:100%">Sign in</button><p><button class="btn" id="fg" style="width:100%">Forgot password</button></p>';
      else h += '<p class="muted">We will email a 6-digit code to you.</p><button class="btn" id="sendcode" style="width:100%">Email me a code</button><input id="code" placeholder="6-digit code" inputmode="numeric" autocomplete="one-time-code"><input id="pw" type="password" placeholder="New password (10+ characters)" autocomplete="new-password"><button class="btn pri" id="go" style="width:100%">' + (md === 'setup' ? 'Create password' : 'Reset password') + '</button>';
      m.innerHTML = h; var err = function (t) { $('err').textContent = t; };
      var done = function (r2) { if (r2.j && r2.j.session) { S.session = r2.j.session; persist(); kvSet('session', S.session); err(''); if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); start(); } else err((r2.j && r2.j.error) || 'Something went wrong (HTTP ' + r2.status + ')'); };
      if (md === 'login') { $('go').onclick = function () { api('POST', '/tasks/auth/login', { password: $('pw').value, device: S.device }).then(done); }; $('pw').onkeydown = function (e) { if (e.key === 'Enter') $('go').click(); }; $('fg').onclick = function () { api('POST', '/tasks/auth/forgot').then(function (r2) { if (r2.j && r2.j.ok) showLogin('reset'); else err((r2.j && r2.j.error) || 'Could not send the code'); }); }; }
      else { $('sendcode').onclick = function () { api('POST', md === 'setup' ? '/tasks/auth/setup-code' : '/tasks/auth/forgot').then(function (r2) { err(r2.j && r2.j.ok ? 'Code sent. Check your email.' : (r2.j && r2.j.error) || 'Could not send'); }); }; $('go').onclick = function () { api('POST', md === 'setup' ? '/tasks/auth/setup' : '/tasks/auth/reset', { code: $('code').value.trim(), password: $('pw').value, device: S.device }).then(done); }; }
    }).catch(function () { m.innerHTML = '<div class="login"><h2>Offline</h2><p>Connect to the internet to sign in.</p></div>'; });
  }
  function start() {
    if (S.outbox.length) push();
    pull().then(function () { if (!all('statuses').length) pull(); render(); pullLoop(); });
    render();
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { pull(); push(); } });
  window.addEventListener('online', function () { banner(); push(); pull(); });
  window.addEventListener('offline', banner);
  window.addEventListener('focus', function () { pull(); });
  ['click', 'keydown', 'touchstart'].forEach(function (e) { document.addEventListener(e, function () { S.lastInteract = Date.now(); }, { passive: true }); });
  window.addEventListener('hashchange', function () { var r = location.hash.replace('#', '').split('&')[0]; if (NAV.some(function (n) { return n[0] === r; })) { S.route = r; render(); } });
  (function deepLink() { var h = location.hash.replace('#', ''); var m = /p=([0-9A-Z]{26})(?:&t=([0-9A-Z]{26}))?/.exec(h); if (m) { S.route = 'projects'; S.projectId = m[1]; } else if (NAV.some(function (n) { return n[0] === h; })) S.route = h; })();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('tasks-sw.js', { scope: './tasks' }).catch(function (e) { report('sw_register', e.message); });
  idbOpen().then(function () { return Promise.all([kvGet('rows'), kvGet('cursor'), kvGet('outbox'), kvGet('session'), kvGet('device')]); }).then(function (v) {
    if (v[0]) TABLES.forEach(function (t) { S.rows[t] = v[0][t] || {}; });
    S.cursor = v[1] || 0; S.outbox = v[2] || []; S.session = v[3] || ''; S.device = v[4] || ('D' + ulid().slice(-8));
    kvSet('device', S.device);
    if (S.session) start(); else showLogin();
  }).catch(function (e) { $('main').innerHTML = '<p>Tasks could not open its local storage: ' + esc(e && e.message) + '. Private browsing blocks it.</p>'; report('idb_open', e && e.message); });
  window.__tasks = S;   // for tests and support
})(typeof window !== 'undefined' ? window : globalThis);
