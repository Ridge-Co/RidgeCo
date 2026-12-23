// Tasks app store (Nov 30 2026, TASK_MANAGER_BUILD_BRIEF_v1.0). ONE SQLite Durable Object (class TasksStore) holds every list, project, task, note,
// status, facet and tag, plus the login (password hash, device sessions) and the Google Tasks bridge state. Nothing here touches Google Sheets.
//
// ROLLBACK WARNING: the class must stay exported from worker.js forever (migration tag v2 created it). Rolling back to code from before v2 is not allowed.
//
// Every request reaches this class ONLY through the Worker (worker.js tasksRoute), which has already (a) answered /tasks/agent/* only for the broker
// tokens and sets X-Tasks-Mode: agent, (b) stamped X-Tasks-IP, and (c) deleted any X-Tasks-* header the caller tried to send. Human routes are checked
// here against X-Tasks-Session (sha-256 stored), bridge routes against X-Tasks-Bridge (sha-256 stored).
//
// The SQL interface used is the Durable Object one: sql.exec(query, ...params) -> cursor (iterable, toArray()). test/_tasks-sql-shim.mjs adapts node:sqlite.

const ULID_RE = /^[0-9A-HJKMNP-TV-Z]{26}$/;
const B32 = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
export function ulid(now = Date.now()) {
  let t = '', n = now;
  for (let i = 0; i < 10; i++) { t = B32[n % 32] + t; n = Math.floor(n / 32); }
  const r = new Uint8Array(16); crypto.getRandomValues(r);
  let s = ''; for (let i = 0; i < 16; i++) s += B32[r[i] % 32];
  return t + s;
}

// Syncable tables: every row carries seq (monotonic change number), origin (who wrote it), fe (JSON: field -> edited_at ms), created, updated, trashed_at.
// `fields` lists the columns a client mutation may set (never seq/origin/fe/created/updated).
export const TABLES = {
  lists: { fields: ['name', 'google_list_id', 'sort', 'show_google', 'archived'] },
  projects: { fields: ['title', 'notes', 'status_id', 'priority', 'list_id', 'pinned_next_task_id', 'archived_at', 'tag_ids', 'due', 'area_note'] },
  tasks: { fields: ['project_id', 'parent_task_id', 'list_id', 'title', 'notes', 'status_id', 'priority', 'due', 'resurface_at', 'sort', 'assignee_id', 'wo_ids', 'property_id', 'source', 'completed_at', 'archived_at', 'tag_ids', 'opened_at', 'pinned'] },
  notes: { fields: ['title', 'body', 'pinned', 'color', 'project_id', 'task_id', 'archived_at', 'tag_ids', 'source', 'keep_key'] },
  statuses: { fields: ['name', 'color', 'sort', 'is_done', 'is_active', 'hidden'] },
  facets: { fields: ['name', 'single', 'sort', 'hidden'] },
  tags: { fields: ['facet_id', 'name', 'sort', 'hidden', 'color'] },
  people: { fields: ['name', 'phone', 'note'] },
  shares: { fields: ['person_id', 'list_id', 'project_id'] },
  settings: { fields: ['value'] },
};
const COLTYPES = {
  lists: { sort: 'INTEGER', show_google: 'INTEGER', archived: 'INTEGER' },
  projects: { priority: 'INTEGER' },
  tasks: { priority: 'INTEGER', sort: 'REAL', pinned: 'INTEGER' },
  notes: { pinned: 'INTEGER' },
  statuses: { sort: 'INTEGER', is_done: 'INTEGER', is_active: 'INTEGER', hidden: 'INTEGER' },
  facets: { single: 'INTEGER', sort: 'INTEGER', hidden: 'INTEGER' },
  tags: { sort: 'INTEGER', hidden: 'INTEGER' },
};
// Server-only columns (never writable by a client mutation).
const SERVER_COLS = {
  tasks: ['google_task_id', 'google_updated', 'last_touched', 'prev_status_id', 'removed_from_google', 'cleanup_seen'],
  projects: ['google_next_task_id', 'last_touched'],
  notes: [],
};
const SEED_STATUSES = [
  ['To do', '#6b7280', 1, 0, 1], ['Doing', '#2563eb', 2, 0, 1], ['Waiting on someone', '#f97316', 3, 0, 1], ['Blocked', '#dc2626', 4, 0, 1], ['Done', '#16a34a', 5, 1, 0], ['Someday', '#9ca3af', 6, 0, 0],
];
const SEED_FACETS = [
  ['Area', 0, ['Ridge Co', 'Timbercloth & Iron', 'Cabin', 'Handyman', 'Winchester Hauling', 'Personal/Admin', 'Ideas']],
  ['Where', 0, ['Baltimore', 'Cabin (Springfield WV)', 'Waynesboro', 'Winchester', 'Anywhere']],
  ['Device', 1, ['Phone OK', 'Needs desktop']],
  ['Type', 0, ['Call', 'Email/Message', 'Admin', 'Errand/Buy', 'Fix/Build', 'Research', 'Follow-up', 'Billing']],
];
const DEFAULT_SETTINGS = { resurface_days: '3', stale_days: '30', archive_days: '14', trash_days: '30', stuck_days: '7', purge_tombstone_days: '90', bridge_mode: 'off', google_projects_list: 'Projects' };
const MARKER_RE = /ridgeco\.app\/tasks#/;
const PBKDF2_ITERS = 100000;
const SESSION_DAYS = 30;
const J = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json' } });
const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
async function sha256Hex(s) { return hex(await crypto.subtle.digest('SHA-256', enc.encode(s))); }
function randHex(n) { const r = new Uint8Array(n); crypto.getRandomValues(r); return hex(r); }
function ctEq(a, b) { a = String(a); b = String(b); let d = a.length ^ b.length; for (let i = 0; i < Math.max(a.length, b.length); i++) d |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0); return d === 0; }
async function pbkdf2(password, saltHex) {
  const salt = new Uint8Array(saltHex.match(/../g).map(h => parseInt(h, 16)));
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: PBKDF2_ITERS }, key, 256));
}

// Dec 8 2026: ONE definition of "same list name": trim, collapse runs of whitespace, lower-case. tasks-app.js keeps an identical copy (a test compares them).
export function normListName(s) { return String(s == null ? '' : s).trim().replace(/\s+/g, ' ').toLowerCase(); }

// ── Pure mapping helpers for the Google bridge (exported: Apps Script keeps a copy; tests cover both) ──
export function stripMarker(notes) {
  const lines = String(notes || '').replace(/\r/g, '').split('\n').filter(l => !MARKER_RE.test(l));
  while (lines.length && /^\s*—\s*$/.test(lines[lines.length - 1])) lines.pop();
  while (lines.length && lines[lines.length - 1].trim() === '') lines.pop();
  return lines.join('\n');
}
export function withMarker(notes, projectId, taskId) {
  let body = String(notes || '');
  const tail = '\n—\n↗ ridgeco.app/tasks#p=' + projectId + '&t=' + taskId;
  if (body.length > 7000) body = body.slice(0, 7000) + '… (full notes in app)';
  return body + tail;
}
export function googleDueToDate(due) { if (!due) return null; const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(due)); if (!m) return null; if (Number(m[1]) >= 2099) return null; return m[1] + '-' + m[2] + '-' + m[3]; }
export function dateToGoogleDue(d) { return d ? d + 'T00:00:00.000Z' : null; }
export function stripWaitingPrefix(title) { return String(title || '').replace(/^⏳\s*/, ''); }

export class TasksStore {
  constructor(state, env) {
    this.state = state; this.env = env; this.sql = state.storage.sql; this.ready = false; this.ftsOk = true;
    this.lastSeen = 0; this.pullsToday = { day: '', n: 0 };
  }
  q(query, ...p) { return [...this.sql.exec(query, ...p)]; }
  one(query, ...p) { return this.q(query, ...p)[0] || null; }
  run(query, ...p) { this.sql.exec(query, ...p); }
  tx(fn) { return this.state.storage.transactionSync ? this.state.storage.transactionSync(fn) : fn(); }

  // ── schema ──
  init() {
    if (this.ready) return;
    const common = 'seq INTEGER NOT NULL DEFAULT 0, origin TEXT, fe TEXT, created INTEGER, updated INTEGER, trashed_at INTEGER';
    const t = (name, cols) => this.run(`CREATE TABLE IF NOT EXISTS ${name} (id TEXT PRIMARY KEY, ${cols}, ${common})`);
    t('lists', 'name TEXT, google_list_id TEXT, sort INTEGER, show_google INTEGER DEFAULT 0, archived INTEGER DEFAULT 0');
    t('projects', 'title TEXT, notes TEXT, status_id TEXT, priority INTEGER, list_id TEXT, pinned_next_task_id TEXT, google_next_task_id TEXT, archived_at INTEGER, tag_ids TEXT, due TEXT, area_note TEXT, last_touched INTEGER');
    t('tasks', 'project_id TEXT, parent_task_id TEXT, list_id TEXT, title TEXT, notes TEXT, status_id TEXT, prev_status_id TEXT, priority INTEGER, due TEXT, resurface_at TEXT, sort REAL, assignee_id TEXT, wo_ids TEXT, property_id TEXT, source TEXT, google_task_id TEXT, google_updated TEXT, removed_from_google INTEGER DEFAULT 0, completed_at INTEGER, archived_at INTEGER, tag_ids TEXT, opened_at INTEGER, pinned INTEGER DEFAULT 0, last_touched INTEGER, cleanup_seen INTEGER');
    t('notes', 'title TEXT, body TEXT, pinned INTEGER DEFAULT 0, color TEXT, project_id TEXT, task_id TEXT, archived_at INTEGER, tag_ids TEXT, source TEXT, keep_key TEXT');
    t('statuses', 'name TEXT, color TEXT, sort INTEGER, is_done INTEGER DEFAULT 0, is_active INTEGER DEFAULT 1, hidden INTEGER DEFAULT 0');
    t('facets', 'name TEXT, single INTEGER DEFAULT 0, sort INTEGER, hidden INTEGER DEFAULT 0');
    t('tags', 'facet_id TEXT, name TEXT, sort INTEGER, hidden INTEGER DEFAULT 0, color TEXT');
    try { this.run('ALTER TABLE tags ADD COLUMN color TEXT'); } catch (e) { if (!/duplicate column/i.test(String(e && e.message))) throw e; }   // tags made before Dec 1 2026 have no colour column; any other error must surface
    t('people', 'name TEXT, phone TEXT, note TEXT');
    t('shares', 'person_id TEXT, list_id TEXT, project_id TEXT');
    t('settings', 'value TEXT');
    this.run('CREATE INDEX IF NOT EXISTS i_tasks_seq ON tasks(seq)'); this.run('CREATE INDEX IF NOT EXISTS i_tasks_gid ON tasks(google_task_id)');
    this.run('CREATE INDEX IF NOT EXISTS i_notes_keep ON notes(keep_key)');
    this.run('CREATE TABLE IF NOT EXISTS purged (id TEXT, tbl TEXT, seq INTEGER, at INTEGER)');
    this.run('CREATE TABLE IF NOT EXISTS applied (client_id TEXT PRIMARY KEY, result TEXT, at INTEGER)');
    this.run('CREATE TABLE IF NOT EXISTS conflict_log (id INTEGER PRIMARY KEY AUTOINCREMENT, tbl TEXT, row_id TEXT, field TEXT, lost_value TEXT, kept_value TEXT, lost_origin TEXT, kept_origin TEXT, at INTEGER, restored INTEGER DEFAULT 0)');
    this.run('CREATE TABLE IF NOT EXISTS sync_log (id INTEGER PRIMARY KEY AUTOINCREMENT, at INTEGER, kind TEXT, ok INTEGER, detail TEXT)');
    this.run('CREATE TABLE IF NOT EXISTS auth (k TEXT PRIMARY KEY, v TEXT)');
    this.run('CREATE TABLE IF NOT EXISTS sessions (hash TEXT PRIMARY KEY, id TEXT, device TEXT, created INTEGER, last_seen INTEGER, expires INTEGER, revoked INTEGER DEFAULT 0)');
    this.run('CREATE TABLE IF NOT EXISTS codes (id INTEGER PRIMARY KEY AUTOINCREMENT, purpose TEXT, hash TEXT, expires INTEGER, attempts INTEGER DEFAULT 0, used INTEGER DEFAULT 0)');
    this.run('CREATE TABLE IF NOT EXISTS lockouts (k TEXT PRIMARY KEY, fails INTEGER, window_start INTEGER, until INTEGER)');
    this.run('CREATE TABLE IF NOT EXISTS bridge (k TEXT PRIMARY KEY, v TEXT)');
    this.run('CREATE TABLE IF NOT EXISTS staged_google (kind TEXT, gid TEXT, list_gid TEXT, payload TEXT, PRIMARY KEY(kind, gid))');
    this.run('CREATE TABLE IF NOT EXISTS cleanup_suggestions (id TEXT PRIMARY KEY, task_id TEXT, label TEXT, evidence TEXT, created INTEGER, decided INTEGER, decision TEXT)');
    this.run('CREATE TABLE IF NOT EXISTS counters (k TEXT PRIMARY KEY, n INTEGER)');
    try {
      this.run("CREATE VIRTUAL TABLE IF NOT EXISTS fts USING fts5(kind UNINDEXED, id UNINDEXED, title, body, tags, norm, tokenize = \"unicode61 tokenchars '-#'\")");
      this.ftsOk = true;
    } catch (e) {
      this.ftsOk = false;   // FTS5 missing in this runtime: fall back to LIKE over a normalised column (flagged on /tasks/health)
      this.run('CREATE TABLE IF NOT EXISTS fts_fb (kind TEXT, id TEXT, title TEXT, body TEXT, tags TEXT, norm TEXT, PRIMARY KEY(kind, id))');
    }
    if (!this.one('SELECT v FROM auth WHERE k = ?', 'seeded')) this.seed();
    else if (!this.one('SELECT v FROM auth WHERE k = ?', 'mig_status_colours_1')) this.migrateStatusColours();
    this.ready = true;
  }
  seed() {
    const now = Date.now();
    this.tx(() => {
      SEED_STATUSES.forEach(([name, color, sort, done, active]) => this.insertRaw('statuses', { id: ulid(), name, color, sort, is_done: done, is_active: active, hidden: 0 }, 'system', now));
      SEED_FACETS.forEach(([name, single, vals], fi) => {
        const fid = ulid(); this.insertRaw('facets', { id: fid, name, single, sort: fi + 1, hidden: 0 }, 'system', now);
        vals.forEach((v, i) => this.insertRaw('tags', { id: ulid(), facet_id: fid, name: v, sort: i + 1, hidden: 0 }, 'system', now));
      });
      Object.entries(DEFAULT_SETTINGS).forEach(([k, v]) => this.insertRaw('settings', { id: k, value: v }, 'system', now));
      this.run('INSERT OR REPLACE INTO auth (k, v) VALUES (?, ?)', 'seeded', '1');
    });
  }
  // Dec 1 2026 (Brett): Waiting on someone is orange, and there is a red Blocked status. Runs once on a store seeded before that date. It only recolours Waiting
  // while it still has the old seed colour (so a colour Brett picked himself is kept), only adds Blocked if no status of that name exists, and slots it before Done.
  migrateStatusColours() {
    const now = Date.now();
    this.tx(() => {
      const waiting = this.one("SELECT id, color FROM statuses WHERE name LIKE 'Waiting%' AND trashed_at IS NULL ORDER BY sort LIMIT 1");
      if (waiting && waiting.color === '#d97706') this.upsertFields('statuses', waiting.id, { color: '#f97316' }, 'system', now, now);
      if (!this.one("SELECT id FROM statuses WHERE lower(name) = 'blocked' AND trashed_at IS NULL")) {
        const done = this.one('SELECT sort FROM statuses WHERE is_done = 1 AND trashed_at IS NULL ORDER BY sort LIMIT 1');
        const at = done ? Number(done.sort) || 4 : 4;
        this.q('SELECT id, sort FROM statuses WHERE sort >= ? AND trashed_at IS NULL', at).forEach(r => this.upsertFields('statuses', r.id, { sort: Number(r.sort) + 1 }, 'system', now, now));
        this.insertRaw('statuses', { id: ulid(), name: 'Blocked', color: '#dc2626', sort: at, is_done: 0, is_active: 1, hidden: 0 }, 'system', now);
      }
      this.run('INSERT OR REPLACE INTO auth (k, v) VALUES (?, ?)', 'mig_status_colours_1', '1');
    });
  }
  nextSeq() { this.run('INSERT INTO counters (k, n) VALUES (?, 1) ON CONFLICT(k) DO UPDATE SET n = n + 1', 'seq'); return this.one('SELECT n FROM counters WHERE k = ?', 'seq').n; }
  setting(k) { const r = this.one('SELECT value FROM settings WHERE id = ?', k); return r ? r.value : (DEFAULT_SETTINGS[k] ?? null); }
  settingNum(k) { return Number(this.setting(k)) || Number(DEFAULT_SETTINGS[k]) || 0; }
  setServerSetting(k, v) { this.upsertFields('settings', k, { value: String(v) }, 'system', Date.now(), Date.now()); }

  // ── FTS: the ONE place that writes the search index (R30) ──
  ftsText(kind, row) {
    const tags = this.tagNames(row.tag_ids);
    if (kind === 'task') return { title: row.title || '', body: row.notes || '', tags, wo: row.wo_ids || '' };
    if (kind === 'note') return { title: row.title || '', body: row.body || '', tags, wo: '' };
    return { title: row.title || '', body: row.notes || '', tags, wo: '' };
  }
  tagNames(tagIdsJson) {
    let ids = []; try { ids = JSON.parse(tagIdsJson || '[]'); } catch (e) { ids = []; }   // silent-ok: a bad tag list just indexes no tags
    if (!ids.length) return '';
    return ids.map(id => { const r = this.one('SELECT name FROM tags WHERE id = ?', id); return r ? '#' + r.name.replace(/\s+/g, '-') + ' ' + r.name : ''; }).join(' ');
  }
  ftsPut(kind, id, row, deleted) {
    if (kind === 'task' || kind === 'note' || kind === 'project') {
      if (this.ftsOk) this.run('DELETE FROM fts WHERE kind = ? AND id = ?', kind, id); else this.run('DELETE FROM fts_fb WHERE kind = ? AND id = ?', kind, id);
      if (deleted) return;
      const x = this.ftsText(kind, row);
      const all = [x.title, x.body, x.tags, x.wo].join(' ');
      const norm = all.replace(/[^\p{L}\p{N}\s]+/gu, ' ').toLowerCase();   // punctuation-free copy so "1130" matches "WO-1130"
      if (this.ftsOk) this.run('INSERT INTO fts (kind, id, title, body, tags, norm) VALUES (?, ?, ?, ?, ?, ?)', kind, id, x.title, x.body, x.tags + ' ' + x.wo, norm);
      else this.run('INSERT OR REPLACE INTO fts_fb (kind, id, title, body, tags, norm) VALUES (?, ?, ?, ?, ?, ?)', kind, id, x.title, x.body, x.tags + ' ' + x.wo, (all + ' ' + norm).toLowerCase());
    }
  }
  kindOf(tbl) { return { tasks: 'task', notes: 'note', projects: 'project' }[tbl] || null; }
  afterWrite(tbl, id) {
    const kind = this.kindOf(tbl); if (!kind) return;
    const row = this.one(`SELECT * FROM ${tbl} WHERE id = ?`, id);
    this.ftsPut(kind, id, row || {}, !row || !!row.trashed_at && false);
  }

  // ── raw row writes (single path; FTS is updated in the same transaction) ──
  insertRaw(tbl, fields, origin, editedAt) {
    const now = Date.now(), seq = this.nextSeq();
    const cols = Object.keys(fields);
    const fe = {}; cols.forEach(c => { if (c !== 'id') fe[c] = editedAt || now; });
    const allCols = [...cols, 'seq', 'origin', 'fe', 'created', 'updated'];
    const vals = [...cols.map(c => fields[c]), seq, origin, JSON.stringify(fe), now, now];
    this.run(`INSERT INTO ${tbl} (${allCols.join(',')}) VALUES (${allCols.map(() => '?').join(',')})`, ...vals);
    this.afterWrite(tbl, fields.id);
    return seq;
  }
  // Apply field values to an existing or new row with per-field last-write-wins. Returns { created, changed:[...], lost:[...] }.
  upsertFields(tbl, id, fields, origin, editedAt, now) {
    const allowed = TABLES[tbl].fields;
    const clean = {};
    for (const [k, v] of Object.entries(fields || {})) if (allowed.includes(k)) clean[k] = this.coerce(tbl, k, v);
    const row = this.one(`SELECT * FROM ${tbl} WHERE id = ?`, id);
    if (!row) { this.insertRaw(tbl, { id, ...clean }, origin, editedAt); this.touchTask(tbl, id, now); return { created: true, changed: Object.keys(clean), lost: [] }; }
    const fe = JSON.parse(row.fe || '{}'), set = [], vals = [], changed = [], lost = [];
    for (const [k, v] of Object.entries(clean)) {
      const prevAt = Number(fe[k] || 0), cur = row[k];
      if (String(cur ?? '') === String(v ?? '')) { if (editedAt >= prevAt) fe[k] = editedAt; continue; }
      if (editedAt >= prevAt) {    // ties go to the later receipt (this write)
        if (cur != null && cur !== '' && row.origin && row.origin !== origin && now - Number(row.updated || 0) < 120000) this.logConflict(tbl, id, k, cur, v, row.origin, origin, now);
        set.push(k + ' = ?'); vals.push(v); fe[k] = editedAt; changed.push(k);
      } else { lost.push(k); this.logConflict(tbl, id, k, v, cur, origin, row.origin, now); }
    }
    if (changed.length || Object.keys(fe).length !== Object.keys(JSON.parse(row.fe || '{}')).length) {
      const seq = this.nextSeq();
      this.run(`UPDATE ${tbl} SET ${[...set, 'seq = ?', 'origin = ?', 'fe = ?', 'updated = ?'].join(', ')} WHERE id = ?`, ...vals, seq, changed.length ? origin : row.origin, JSON.stringify(fe), now, id);
      this.afterWrite(tbl, id); this.touchTask(tbl, id, now);
    }
    return { created: false, changed, lost };
  }
  coerce(tbl, k, v) {
    if (v === undefined) return null;
    if (k === 'color' && (tbl === 'statuses' || tbl === 'tags')) return v != null && /^#[0-9a-fA-F]{6}$/.test(String(v)) ? String(v).toLowerCase() : null;   // only a #rrggbb colour is ever stored
    if (Array.isArray(v) || (v && typeof v === 'object')) return JSON.stringify(v);
    const ty = (COLTYPES[tbl] || {})[k];
    if (ty === 'INTEGER' || ty === 'REAL') { if (v === null || v === '') return null; const n = Number(v); return Number.isFinite(n) ? n : null; }
    if (typeof v === 'boolean') return v ? 1 : 0;
    return v === null ? null : String(v).slice(0, 200000);
  }
  touchTask(tbl, id, now) { if (tbl === 'tasks' || tbl === 'projects') this.run(`UPDATE ${tbl} SET last_touched = ? WHERE id = ?`, now, id); }
  logConflict(tbl, id, field, lost, kept, lostOrigin, keptOrigin, now) {
    this.run('INSERT INTO conflict_log (tbl, row_id, field, lost_value, kept_value, lost_origin, kept_origin, at) VALUES (?,?,?,?,?,?,?,?)', tbl, id, field, String(lost ?? ''), String(kept ?? ''), lostOrigin, keptOrigin, now);
  }
  setTrash(tbl, id, trashed, origin, now) {
    const row = this.one(`SELECT id FROM ${tbl} WHERE id = ?`, id); if (!row) return false;
    const seq = this.nextSeq();
    this.run(`UPDATE ${tbl} SET trashed_at = ?, seq = ?, origin = ?, updated = ? WHERE id = ?`, trashed ? now : null, seq, origin, now, id);
    this.afterWrite(tbl, id); return true;
  }
  purge(tbl, id, now) {
    const seq = this.nextSeq();
    this.run(`DELETE FROM ${tbl} WHERE id = ?`, id); this.run('INSERT INTO purged (id, tbl, seq, at) VALUES (?,?,?,?)', id, tbl, seq, now);
    const kind = this.kindOf(tbl); if (kind) this.ftsPut(kind, id, {}, true);
  }

  // ── mutations (push) ──
  clampEdited(t, now) { const n = Number(t); if (!Number.isFinite(n) || n <= 0) return now; return Math.min(now, Math.max(now - 7 * 86400000, n)); }
  applyMutation(m, origin, now) {
    if (!m || typeof m !== 'object') return { ok: false, error: 'bad mutation' };
    const tbl = m.table;
    if (!TABLES[tbl]) return { ok: false, error: 'unknown table ' + tbl };
    let id = m.id;
    if (tbl === 'settings') { if (!id || !(id in DEFAULT_SETTINGS) || id === 'bridge_mode') return { ok: false, error: 'unknown setting' }; }
    else if (id) { if (!ULID_RE.test(id)) return { ok: false, error: 'id must be a ULID' }; }
    else if (m.op === 'upsert') id = ulid(); else return { ok: false, error: 'id required' };
    const edited = this.clampEdited(m.edited_at, now);
    if (m.op === 'upsert') {
      const f = { ...(m.fields || {}) };
      if (tbl === 'tasks' || tbl === 'projects' || tbl === 'notes') { /* tag_ids validated below */ }
      if (f.tag_ids !== undefined) { const bad = this.checkSingleFacet(f.tag_ids); if (bad) return { ok: false, error: bad }; }
      if (tbl === 'tasks' && f.status_id) this.statusSideEffects(id, f, edited);
      let wasOff = false;
      if (tbl === 'lists') { const ex = this.one('SELECT show_google FROM lists WHERE id = ?', id); if (!ex && f.show_google === undefined) f.show_google = 1; wasOff = !!ex && !ex.show_google; }   // Dec 8 2026: a new list syncs to Google unless the client says 0 on purpose
      const r = this.upsertFields(tbl, id, f, origin, edited, now);
      if (tbl === 'lists' && wasOff && r.changed.includes('show_google') && (this.one('SELECT show_google FROM lists WHERE id = ?', id) || {}).show_google) this.requeueListTasks(id, now);   // turning sync ON sends what is already in the list
      if (tbl === 'tags' && r.changed.includes('name')) this.reindexTag(id);
      return { ok: true, id, created: r.created, changed: r.changed, lost: r.lost };
    }
    if (m.op === 'trash') return this.setTrash(tbl, id, true, origin, now) ? { ok: true, id } : { ok: false, error: 'not found' };
    if (m.op === 'restore') return this.setTrash(tbl, id, false, origin, now) ? { ok: true, id } : { ok: false, error: 'not found' };
    if (m.op === 'purge') { this.purge(tbl, id, now); return { ok: true, id }; }
    return { ok: false, error: 'unknown op ' + m.op };
  }
  // A tag rename re-indexes every item carrying that tag, in slices of 200 (R30).
  reindexTag(tagId) {
    for (const [tbl, kind] of [['tasks', 'task'], ['notes', 'note'], ['projects', 'project']]) {
      for (let off = 0; ; off += 200) {
        const rows = this.q(`SELECT * FROM ${tbl} WHERE tag_ids LIKE ? ORDER BY id LIMIT 200 OFFSET ?`, '%"' + tagId + '"%', off);
        for (const r of rows) this.ftsPut(kind, r.id, r, false);
        if (rows.length < 200) break;
      }
    }
  }
  checkSingleFacet(tagIds) {
    let ids = tagIds; if (typeof ids === 'string') { try { ids = JSON.parse(ids); } catch (e) { return 'tag_ids must be a list'; } }   // silent-ok: reported to the caller as an error
    if (!Array.isArray(ids)) return 'tag_ids must be a list';
    const byFacet = {};
    for (const tid of ids) {
      const t = this.one('SELECT facet_id FROM tags WHERE id = ?', tid); if (!t) continue;
      const f = this.one('SELECT single, name FROM facets WHERE id = ?', t.facet_id);
      if (f && f.single) { byFacet[t.facet_id] = (byFacet[t.facet_id] || 0) + 1; if (byFacet[t.facet_id] > 1) return 'only one tag allowed in the ' + f.name + ' facet'; }
    }
    return '';
  }
  statusSideEffects(id, f, edited) {
    const st = this.one('SELECT is_done FROM statuses WHERE id = ?', f.status_id); const cur = this.one('SELECT status_id FROM tasks WHERE id = ?', id);
    if (st && st.is_done) { if (f.completed_at === undefined) f.completed_at = Date.now(); }
    else if (st && f.completed_at === undefined) f.completed_at = null;
    if (cur && cur.status_id && cur.status_id !== f.status_id) { const cs = this.one('SELECT is_done FROM statuses WHERE id = ?', cur.status_id); if (cs && !cs.is_done) this.run('UPDATE tasks SET prev_status_id = ? WHERE id = ?', cur.status_id, id); }
  }
  async push(body, origin) {
    const now = Date.now(), results = [];
    const muts = Array.isArray(body && body.mutations) ? body.mutations.slice(0, 200) : [];
    for (const m of muts) {
      const cid = m && m.client_id;
      if (cid) { const done = this.one('SELECT result FROM applied WHERE client_id = ?', String(cid)); if (done) { results.push({ client_id: cid, ...JSON.parse(done.result), replay: true }); continue; } }
      let r;
      try { this.tx(() => { r = this.applyMutation(m, origin, now); if (cid && r.ok) this.run('INSERT OR REPLACE INTO applied (client_id, result, at) VALUES (?,?,?)', String(cid), JSON.stringify(r), now); }); }
      catch (e) { r = { ok: false, error: String((e && e.message) || e).slice(0, 200) }; }
      const out = { client_id: cid, ...r };
      if (r.ok && r.id && TABLES[m.table] && m.table !== 'settings') { const row = this.one(`SELECT * FROM ${m.table} WHERE id = ?`, r.id); if (row) out.row = this.publicRow(m.table, row); }   // C4: re-read row so the client shows what was really saved
      results.push(out);
    }
    return { results, cursor: this.maxSeq() };
  }
  maxSeq() { const r = this.one('SELECT n FROM counters WHERE k = ?', 'seq'); return r ? r.n : 0; }
  publicRow(tbl, row) { const o = { ...row }; delete o.fe; return o; }

  // ── pull ──
  pull(since, origin) {
    const out = { tables: {}, purged: [], cursor: since, more: false };
    let budget = 3000;
    for (const tbl of Object.keys(TABLES)) {
      const rows = this.q(`SELECT * FROM ${tbl} WHERE seq > ? ORDER BY seq LIMIT ?`, since, budget);
      out.tables[tbl] = rows.map(r => this.publicRow(tbl, r));
      budget -= rows.length;
    }
    out.purged = this.q('SELECT id, tbl AS "table", seq FROM purged WHERE seq > ? ORDER BY seq LIMIT 2000', since).map(r => ({ id: r.id, table: r.table, purged: true, seq: r.seq }));
    // The cursor is the highest seq actually returned; if any table filled the budget we say there is more.
    let max = since; for (const tbl of Object.keys(out.tables)) for (const r of out.tables[tbl]) if (r.seq > max) max = r.seq;
    for (const p of out.purged) if (p.seq > max) max = p.seq;
    if (budget <= 0) { out.more = true; } else max = Math.max(max, this.maxSeq());
    out.cursor = out.more ? max : this.maxSeq();
    return out;
  }

  // ── search ──
  search(qs, includeArchived, limit = 60) {
    const raw = String(qs || '').trim(); if (!raw) return { tasks: [], notes: [], projects: [] };
    const toks = raw.split(/\s+/).filter(Boolean).slice(0, 8);
    let hits = [];
    if (this.ftsOk) {
      const exprs = toks.map(t => { const bare = t.replace(/"/g, ''); const norm = bare.replace(/[^\p{L}\p{N}]+/gu, '').toLowerCase(); return '(' + [`"${bare}"*`, norm ? `norm:"${norm}"*` : ''].filter(Boolean).join(' OR ') + ')'; });
      try { hits = this.q('SELECT kind, id FROM fts WHERE fts MATCH ? ORDER BY rank LIMIT 300', exprs.join(' AND ')); } catch (e) { hits = []; }   // silent-ok: a malformed query just matches nothing
    } else {
      const where = toks.map(() => 'norm LIKE ?').join(' AND ');
      hits = this.q(`SELECT kind, id FROM fts_fb WHERE ${where} LIMIT 300`, ...toks.map(t => '%' + t.toLowerCase() + '%'));
    }
    const out = { tasks: [], notes: [], projects: [], fts: this.ftsOk ? 'fts5' : 'like-fallback' };
    for (const h of hits) {
      const tbl = { task: 'tasks', note: 'notes', project: 'projects' }[h.kind]; if (!tbl) continue;
      const row = this.one(`SELECT * FROM ${tbl} WHERE id = ?`, h.id);
      if (!row || row.trashed_at) continue;
      if (!includeArchived && row.archived_at) continue;
      const key = tbl; if (out[key].length < limit) out[key].push(this.publicRow(tbl, row));
    }
    return out;
  }

  // ── auth ──
  now() { return Date.now(); }
  hasPassword() { return !!this.one('SELECT v FROM auth WHERE k = ?', 'pw_hash'); }
  lockState(key, now) { const r = this.one('SELECT * FROM lockouts WHERE k = ?', key); return r && r.until > now ? r.until : 0; }
  bump(key, now, maxFails, windowMs, lockMs) {
    const r = this.one('SELECT * FROM lockouts WHERE k = ?', key);
    let fails = 1, ws = now;
    if (r && now - r.window_start < windowMs) { fails = r.fails + 1; ws = r.window_start; }
    const until = fails >= maxFails ? now + lockMs : 0;
    this.run('INSERT OR REPLACE INTO lockouts (k, fails, window_start, until) VALUES (?,?,?,?)', key, fails, ws, until);
    return { fails, locked: !!until };
  }
  clearBumps(key) { this.run('DELETE FROM lockouts WHERE k = ?', key); }
  async mintCode(purpose, now) {
    const recent = this.one('SELECT COUNT(*) AS n FROM codes WHERE purpose = ? AND expires > ?', purpose, now - 3600000 + 15 * 60000);
    if (recent && recent.n >= 5) return null;
    const r = new Uint32Array(1); crypto.getRandomValues(r); const code = String(r[0] % 1000000).padStart(6, '0');
    const salt = randHex(8);
    this.run('INSERT INTO codes (purpose, hash, expires) VALUES (?,?,?)', purpose, salt + ':' + await sha256Hex(salt + code), now + 15 * 60000);
    return code;
  }
  async checkCode(purpose, code, now) {
    const row = this.one('SELECT * FROM codes WHERE purpose = ? AND used = 0 AND expires > ? AND attempts < 5 ORDER BY id DESC LIMIT 1', purpose, now);
    if (!row) return false;
    const [salt, h] = row.hash.split(':');
    if (ctEq(await sha256Hex(salt + String(code || '')), h)) { this.run('UPDATE codes SET used = 1 WHERE id = ?', row.id); return true; }
    this.run('UPDATE codes SET attempts = attempts + 1 WHERE id = ?', row.id);
    return false;
  }
  async setPassword(pw) {
    const salt = randHex(16); this.run('INSERT OR REPLACE INTO auth (k, v) VALUES (?, ?)', 'pw_salt', salt); this.run('INSERT OR REPLACE INTO auth (k, v) VALUES (?, ?)', 'pw_hash', await pbkdf2(pw, salt));
  }
  async newSession(device, now) {
    const token = randHex(32), id = ulid(now);
    this.run('INSERT INTO sessions (hash, id, device, created, last_seen, expires) VALUES (?,?,?,?,?,?)', await sha256Hex(token), id, String(device || 'device').slice(0, 60), now, now, now + SESSION_DAYS * 86400000);
    return { token, id };
  }
  async sessionFrom(request, now) {
    const t = request.headers.get('X-Tasks-Session'); if (!t) return null;
    const row = this.one('SELECT * FROM sessions WHERE hash = ? AND revoked = 0 AND expires > ?', await sha256Hex(t), now);
    if (row && now - row.last_seen > 60000) this.run('UPDATE sessions SET last_seen = ? WHERE hash = ?', now, row.hash);
    return row;
  }
  async bridgeOk(request) {
    const k = request.headers.get('X-Tasks-Bridge'); if (!k) return false;
    const r = this.one('SELECT v FROM bridge WHERE k = ?', 'key_hash'); return !!r && ctEq(await sha256Hex(k), r.v);
  }

  // ── Google bridge ──
  bget(k) { const r = this.one('SELECT v FROM bridge WHERE k = ?', k); return r ? r.v : null; }
  bset(k, v) { this.run('INSERT OR REPLACE INTO bridge (k, v) VALUES (?, ?)', k, String(v)); }
  mode() { return this.setting('bridge_mode') || 'off'; }
  setMode(m) { this.setServerSetting('bridge_mode', m); }
  logSync(kind, ok, detail) { this.run('INSERT INTO sync_log (at, kind, ok, detail) VALUES (?,?,?,?)', Date.now(), kind, ok ? 1 : 0, JSON.stringify(detail || {}).slice(0, 2000)); }
  defaultStatus() { const r = this.one("SELECT id FROM statuses WHERE hidden = 0 AND is_done = 0 AND is_active = 1 ORDER BY sort LIMIT 1"); return r && r.id; }
  doneStatus() { const r = this.one('SELECT id FROM statuses WHERE hidden = 0 AND is_done = 1 ORDER BY sort LIMIT 1'); return r && r.id; }
  waitingStatusId() { const r = this.one("SELECT id FROM statuses WHERE name LIKE 'Waiting%' ORDER BY sort LIMIT 1"); return r && r.id; }
  listForGoogle(gid, title, now) {
    let l = this.one('SELECT * FROM lists WHERE google_list_id = ?', gid);
    if (l) return l.id;
    // Dec 8 2026: a list made in the app and not yet linked is the same list when the name matches (trim, spaces, case). Link the oldest; mergeDuplicateLists handles any others.
    const want = normListName(title || 'List');
    const mine = this.q('SELECT * FROM lists WHERE google_list_id IS NULL AND trashed_at IS NULL AND COALESCE(archived, 0) = 0 ORDER BY created, id').filter(x => normListName(x.name) === want)[0];
    if (mine) {
      this.upsertFields('lists', mine.id, { google_list_id: gid, show_google: 1 }, 'system', now, now);
      this.requeueListTasks(mine.id, now);
      return mine.id;
    }
    const id = ulid(now); this.insertRaw('lists', { id, name: title || 'List', google_list_id: gid, sort: 99, show_google: 1, archived: 0 }, 'google', now);
    return id;
  }
  // Re-send every open plain task of a list that Google does not have yet (a fresh seq makes googleOps emit it as a create).
  requeueListTasks(listId, now) {
    let n = 0;
    for (const t of this.q('SELECT id FROM tasks WHERE list_id = ? AND project_id IS NULL AND trashed_at IS NULL AND archived_at IS NULL AND google_task_id IS NULL', listId)) {
      this.run("UPDATE tasks SET seq = ?, origin = 'system', updated = ? WHERE id = ?", this.nextSeq(), now, t.id); this.afterWrite('tasks', t.id); n++;
    }
    return n;
  }
  // Live lists grouped by normalised name; only groups of 2+ are returned. gids = the distinct Google list ids in the group.
  dupListGroups() {
    const by = {};
    for (const l of this.q('SELECT * FROM lists WHERE trashed_at IS NULL AND COALESCE(archived, 0) = 0 ORDER BY created, id')) (by[normListName(l.name)] = by[normListName(l.name)] || []).push(l);
    return Object.values(by).filter(g => g.length > 1).map(g => ({ members: g, gids: [...new Set(g.filter(x => x.google_list_id).map(x => x.google_list_id))] }));
  }
  // Dec 8 2026: two live lists with the same name become one. The survivor is the list that holds the Google id (or the oldest if none does). Nothing is purged: the emptied twin goes to Trash.
  mergeDuplicateLists(now) {
    const groups = this.dupListGroups(); let skipped = 0;
    for (const g of groups) {
      if (g.gids.length > 1) continue;   // two real Google lists with the same name: never merge (counted in health as duplicate_list_names)
      const surv = g.gids.length === 1 ? g.members.find(x => x.google_list_id) : g.members[0];
      let moved = 0, movedP = 0, any = !!surv.show_google, mergedAny = false;
      for (const d of g.members) {
        if (d.id === surv.id) continue;
        if (d.show_google) any = true;
        let skip = 0;
        for (const t of this.q('SELECT id, google_task_id FROM tasks WHERE list_id = ?', d.id)) {
          if (t.google_task_id) { skip++; continue; }   // never move a Google task across lists silently
          this.upsertFields('tasks', t.id, { list_id: surv.id }, 'system', now, now); moved++;
        }
        for (const p of this.q('SELECT id FROM projects WHERE list_id = ?', d.id)) { this.upsertFields('projects', p.id, { list_id: surv.id }, 'system', now, now); movedP++; }
        skipped += skip;
        if (!skip) { this.setTrash('lists', d.id, true, 'system', now); mergedAny = true; }
        this.logSync('list-merge', !skip, { from: d.id, to: surv.id, tasks: moved, projects: movedP, skipped: skip });
      }
      if (mergedAny || moved) {
        if ((any || surv.google_list_id) && !surv.show_google) this.upsertFields('lists', surv.id, { show_google: 1 }, 'system', now, now);
        if (any || surv.google_list_id) this.requeueListTasks(surv.id, now);
      }
    }
    this.bset('merge_skipped', skipped);
    return groups.length;
  }
  // Open plain tasks in a Google-synced list that Google does not have (no google_task_id). Counts only.
  notInGoogleWhere() { return "FROM tasks t JOIN lists l ON l.id = t.list_id WHERE l.show_google = 1 AND l.trashed_at IS NULL AND t.project_id IS NULL AND t.trashed_at IS NULL AND t.archived_at IS NULL AND t.google_task_id IS NULL"; }
  notInGoogleCount() { return this.one('SELECT COUNT(*) AS n ' + this.notInGoogleWhere()).n; }
  // Self-heal: a task that is in a synced list, has no Google id and is older than 10 minutes but sits behind the cursor gets a fresh seq so it is sent again.
  selfHeal(since, now) {
    const rows = this.q('SELECT t.id ' + this.notInGoogleWhere() + ' AND t.seq <= ? AND t.updated < ? ORDER BY t.seq LIMIT 100', since, now - 10 * 60000);
    for (const r of rows) { this.run("UPDATE tasks SET seq = ?, origin = 'system', updated = ? WHERE id = ?", this.nextSeq(), now, r.id); this.afterWrite('tasks', r.id); }
    if (rows.length) this.logSync('self-heal', true, { requeued: rows.length });
    return rows.length;
  }
  // Apply one Google task to the app. Returns a short outcome string.
  applyGoogleTask(g, listId, now, parentMap) {
    const doneSt = this.doneStatus(), todoSt = this.defaultStatus();
    const existing = this.one('SELECT * FROM tasks WHERE google_task_id = ?', g.id);
    if (existing && existing.google_updated && g.updated && existing.google_updated === g.updated) return 'unchanged';   // our own write coming back: no ping-pong
    const title = stripWaitingPrefix(g.title), notes = stripMarker(g.notes), due = googleDueToDate(g.due);
    const completed = g.status === 'completed';
    if (g.deleted) { if (existing && !existing.trashed_at) { this.setTrash('tasks', existing.id, true, 'google', now); return 'trashed'; } return 'unchanged'; }
    if (existing) {
      if (existing.removed_from_google) this.run('UPDATE tasks SET removed_from_google = 0 WHERE id = ?', existing.id);
      const f = { title, notes, due, list_id: listId };
      if (completed && !(this.one('SELECT is_done FROM statuses WHERE id = ?', existing.status_id) || {}).is_done) { f.status_id = doneSt; f.completed_at = now; this.run('UPDATE tasks SET prev_status_id = ? WHERE id = ?', existing.status_id, existing.id); }
      if (!completed) { const cur = this.one('SELECT is_done FROM statuses WHERE id = ?', existing.status_id); if (cur && cur.is_done) { f.status_id = existing.prev_status_id || todoSt; f.completed_at = null; } }
      const r = this.upsertFields('tasks', existing.id, f, 'google', now, now);
      this.run('UPDATE tasks SET google_updated = ? WHERE id = ?', g.updated || null, existing.id);
      return r.changed.length ? 'updated' : 'unchanged';
    }
    const id = ulid(now);
    let projectId = null, parentTask = null;
    if (g.parent && parentMap) { const p = this.one('SELECT * FROM tasks WHERE google_task_id = ?', g.parent); if (p) { projectId = this.ensureProjectFor(p, now); parentTask = null; } }
    this.insertRaw('tasks', { id, project_id: projectId, parent_task_id: parentTask, list_id: listId, title, notes, status_id: completed ? doneSt : todoSt, due, source: 'google', completed_at: completed ? now : null, archived_at: completed ? now : null, sort: now / 1e6 }, 'google', now);
    this.run('UPDATE tasks SET google_task_id = ?, google_updated = ?, last_touched = ? WHERE id = ?', g.id, g.updated || null, now, id);
    return 'created';
  }
  // R18: a Google task that has children becomes an app Project.
  ensureProjectFor(parentTask, now) {
    if (parentTask.project_id && this.one('SELECT id FROM projects WHERE id = ?', parentTask.project_id)) return parentTask.project_id;
    const pid = ulid(now);
    this.insertRaw('projects', { id: pid, title: parentTask.title, notes: parentTask.notes || '', status_id: parentTask.status_id, list_id: parentTask.list_id, priority: null }, 'google', now);
    this.run('UPDATE tasks SET project_id = ? WHERE id = ?', pid, parentTask.id);
    this.setTrash('tasks', parentTask.id, true, 'google', now);   // the project replaces the parent line in the app; the Google parent is deleted only by the bridge once the project is visible (R18)
    return pid;
  }
  async ingestGoogle(body) {
    const now = Date.now(), mode = this.mode();
    if (mode === 'off') return { ok: false, error: 'bridge is off (connect Google Tasks in Settings first)' };
    const lists = Array.isArray(body.lists) ? body.lists : [], tasks = Array.isArray(body.tasks) ? body.tasks : [];
    if (mode === 'import') {      // dry run: stage only, nothing visible
      this.tx(() => {
        for (const l of lists) this.run('INSERT OR REPLACE INTO staged_google (kind, gid, list_gid, payload) VALUES (?,?,?,?)', 'list', String(l.id), '', JSON.stringify(l));
        for (const t of tasks) this.run('INSERT OR REPLACE INTO staged_google (kind, gid, list_gid, payload) VALUES (?,?,?,?)', 'task', String(t.id), String(t.list_id || ''), JSON.stringify(t));
      });
      this.bset('last_import_push', now); this.logSync('import-stage', true, { lists: lists.length, tasks: tasks.length });
      return { ok: true, mode, staged: { lists: lists.length, tasks: tasks.length } };
    }
    const outcome = { created: 0, updated: 0, trashed: 0, unchanged: 0 };
    this.tx(() => {
      const listMap = {}; for (const l of lists) listMap[l.id] = this.listForGoogle(l.id, l.title, now);
      this.mergeDuplicateLists(now);
      // parents first so children can find them
      const sorted = [...tasks].sort((a, b) => (a.parent ? 1 : 0) - (b.parent ? 1 : 0));
      for (const g of sorted) { const lid = listMap[g.list_id] || this.listForGoogle(g.list_id, g.list_title || 'List', now); const r = this.applyGoogleTask(g, lid, now, true); outcome[r] = (outcome[r] || 0) + 1; }
      // R17: a full listing records which ids it saw; two consecutive full listings missing a task => deleted
      if (body.full && body.list_id) this.trackFullListing(body.list_id, tasks, now);
    });
    this.bset('last_good_run', now); this.logSync('push', true, outcome);
    return { ok: true, mode, outcome };
  }
  trackFullListing(listGid, tasks, now) {
    const seen = new Set(tasks.map(t => t.id)), key = 'miss:' + listGid;
    const appTasks = this.q("SELECT id, google_task_id FROM tasks WHERE google_task_id IS NOT NULL AND trashed_at IS NULL AND list_id = (SELECT id FROM lists WHERE google_list_id = ?)", listGid);
    let prev = {}; try { prev = JSON.parse(this.bget(key) || '{}'); } catch (e) { prev = {}; }   // silent-ok: no previous listing yet
    const nowMissing = {};
    for (const t of appTasks) { if (!seen.has(t.google_task_id)) { nowMissing[t.id] = 1; if (prev[t.id]) this.setTrash('tasks', t.id, true, 'google', now); } }
    this.bset(key, JSON.stringify(nowMissing));
  }
  importCounts() {
    const lists = this.q("SELECT gid, payload FROM staged_google WHERE kind = 'list'").map(r => JSON.parse(r.payload));
    const tasks = this.q("SELECT list_gid, payload FROM staged_google WHERE kind = 'task'").map(r => ({ list_gid: r.list_gid, ...JSON.parse(r.payload) }));
    const per = {}; for (const l of lists) per[l.id] = { list: l.title, open: 0, completed: 0, with_children: 0 };
    for (const t of tasks) { const p = per[t.list_gid] || (per[t.list_gid] = { list: t.list_gid, open: 0, completed: 0, with_children: 0 }); if (t.status === 'completed') p.completed++; else p.open++; }
    const parents = new Set(tasks.filter(t => t.parent).map(t => t.parent));
    for (const t of tasks) if (parents.has(t.id)) (per[t.list_gid] || {}).with_children++;
    return { lists: Object.values(per), totals: { lists: lists.length, tasks: tasks.length, open: tasks.filter(t => t.status !== 'completed').length, completed: tasks.filter(t => t.status === 'completed').length } };
  }
  applyImport() {
    const now = Date.now();
    if (this.mode() !== 'import') return { ok: false, error: 'bridge is not in import mode' };
    const before = this.importCounts();
    if (before.totals.lists === 0 && before.totals.tasks === 0) return { ok: false, error: 'nothing is staged yet: wait for the next Google sync (about 5 minutes), then check the counts and try again' };
    this.tx(() => {
      const listMap = {};
      for (const r of this.q("SELECT payload FROM staged_google WHERE kind = 'list'")) { const l = JSON.parse(r.payload); listMap[l.id] = this.listForGoogle(l.id, l.title, now); }
      const tasks = this.q("SELECT list_gid, payload FROM staged_google WHERE kind = 'task'").map(r => ({ list_gid: r.list_gid, ...JSON.parse(r.payload) })).sort((a, b) => (a.parent ? 1 : 0) - (b.parent ? 1 : 0));
      for (const g of tasks) this.applyGoogleTask(g, listMap[g.list_gid] || this.listForGoogle(g.list_gid, 'List', now), now, true);
      this.run('DELETE FROM staged_google');
    });
    const after = { tasks: this.one('SELECT COUNT(*) AS n FROM tasks WHERE google_task_id IS NOT NULL').n, open: this.one('SELECT COUNT(*) AS n FROM tasks t JOIN statuses s ON s.id = t.status_id WHERE t.google_task_id IS NOT NULL AND s.is_done = 0').n };
    const match = after.tasks === before.totals.tasks && after.open === before.totals.open;
    if (match) { this.setMode('on'); this.bset('last_good_run', now); }
    this.logSync('apply-import', match, { before: before.totals, after });
    return { ok: true, match, before: before.totals, after, mode: this.mode() };
  }
  nextStepFor(p) {
    if (p.pinned_next_task_id) { const t = this.one('SELECT t.*, s.is_done FROM tasks t JOIN statuses s ON s.id = t.status_id WHERE t.id = ? AND t.trashed_at IS NULL', p.pinned_next_task_id); if (t && !t.is_done) return t; }
    return this.one('SELECT t.* FROM tasks t JOIN statuses s ON s.id = t.status_id WHERE t.project_id = ? AND t.trashed_at IS NULL AND s.is_done = 0 ORDER BY t.sort, t.created LIMIT 1', p.id);
  }
  googleOps(since) {
    const ops = [], now = Date.now();
    this.tx(() => { this.mergeDuplicateLists(now); this.selfHeal(since, now); });
    const gl = (lid) => { const l = this.one('SELECT * FROM lists WHERE id = ?', lid); return l; };
    const mapTask = (t, extra) => {
      const waiting = t.status_id && t.status_id === this.waitingStatusId();
      const st = this.one('SELECT is_done FROM statuses WHERE id = ?', t.status_id);
      return { task_id: t.id, google_task_id: t.google_task_id || null, title: (waiting && !(st && st.is_done) ? '⏳ ' : '') + t.title, notes: t.notes || '', due: dateToGoogleDue(t.due), completed: !!(st && st.is_done), ...extra };
    };
    // 1. changed tasks that belong in Google (plain list tasks; project tasks only via next-step lines)
    for (const t of this.q("SELECT * FROM tasks WHERE seq > ? AND (origin IS NULL OR origin != 'google') ORDER BY seq LIMIT 400", since)) {
      if (t.project_id) continue;
      const l = t.list_id ? gl(t.list_id) : null;
      if (t.trashed_at) { if (t.google_task_id) ops.push({ op: 'delete', task_id: t.id, google_task_id: t.google_task_id, list_gid: l && l.google_list_id, seq: t.seq }); continue; }
      if (!l || !l.show_google) continue;
      ops.push({ op: t.google_task_id ? 'update' : 'create', list_gid: l.google_list_id, list_name: l.name, seq: t.seq, ...mapTask(t) });
    }
    // 2. project next-step lines: reconcile every project whose next step differs from what Google has
    for (const p of this.q('SELECT * FROM projects WHERE trashed_at IS NULL AND archived_at IS NULL')) {
      const nt = this.nextStepFor(p); const prevId = p.google_next_task_id || null;
      const listName = (p.list_id && gl(p.list_id) && gl(p.list_id).name) || this.setting('google_projects_list') || 'Projects';
      const changedSince = nt && Number(nt.seq) > since;
      if (prevId && (!nt || nt.id !== prevId)) { const old = this.one('SELECT * FROM tasks WHERE id = ?', prevId); if (old && old.google_task_id) ops.push({ op: 'next_done', project_id: p.id, task_id: old.id, google_task_id: old.google_task_id, list_name: listName, seq: this.maxSeq() }); }
      if (nt && !nt.removed_from_google && (nt.id !== prevId || changedSince)) {
        const base = mapTask(nt, { project_id: p.id });
        ops.push({ op: nt.google_task_id ? 'update' : 'create', kind: 'next_step', list_name: listName, seq: Math.max(Number(nt.seq) || 0, 1), ...base, notes: withMarker(nt.notes || '', p.id, nt.id) });
      }
    }
    return ops;
  }
  applyReport(rep) {
    const now = Date.now();
    this.tx(() => {
      for (const a of (rep.applied || [])) {
        if (!a.task_id) continue;
        this.run('UPDATE tasks SET google_task_id = COALESCE(?, google_task_id), google_updated = COALESCE(?, google_updated) WHERE id = ?', a.google_task_id || null, a.google_updated || null, a.task_id);
        if (a.project_id) this.run('UPDATE projects SET google_next_task_id = ? WHERE id = ?', a.task_id, a.project_id);
        if (a.removed) this.run('UPDATE tasks SET removed_from_google = 1 WHERE id = ?', a.task_id);
        if (a.list_gid && a.list_name) this.ensureListGid(a.list_name, a.list_gid, now);
      }
    });
    const ok = !(rep.errors && rep.errors.length);
    if (ok) this.bset('last_good_run', now);
    if (rep.cursor !== undefined) this.bset('google_cursor', rep.cursor);
    this.bset('last_run', now); this.bset('pending', rep.pending || 0); this.bset('last_errors', JSON.stringify((rep.errors || []).slice(0, 10)));
    this.logSync('report', ok, { applied: (rep.applied || []).length, errors: (rep.errors || []).length });
    return { ok: true };
  }
  ensureListGid(name, gid, now) {
    if (this.one('SELECT id FROM lists WHERE google_list_id = ?', gid)) return;   // some list already holds this id: never make a second one
    const want = normListName(name);
    const l = this.q('SELECT * FROM lists WHERE google_list_id IS NULL AND trashed_at IS NULL AND COALESCE(archived, 0) = 0 ORDER BY created, id').filter(x => normListName(x.name) === want)[0];
    if (l) this.run('UPDATE lists SET google_list_id = ? WHERE id = ?', gid, l.id);
    else this.insertRaw('lists', { id: ulid(now), name, google_list_id: gid, sort: 99, show_google: 1, archived: 0 }, 'system', now);
  }

  // ── Keep import (agent) ──
  importKeep(body) {
    const now = Date.now(), items = Array.isArray(body.notes) ? body.notes : [], rep = { imported: 0, skipped: 0, duplicates: 0, attachments_not_imported: 0, reasons: [] };
    this.tx(() => {
      for (const n of items) {
        const key = String(n.file || '') + '|' + String(n.created || '');
        if (!n.file) { rep.skipped++; rep.reasons.push('note without a file name'); continue; }
        if (this.one('SELECT id FROM notes WHERE keep_key = ?', key)) { rep.duplicates++; continue; }
        const tags = (n.labels || []).map(l => this.freeTagId(l, now)).filter(Boolean);
        const hadAtt = Number(n.attachments || 0) > 0; if (hadAtt) { rep.attachments_not_imported += Number(n.attachments); tags.push(this.freeTagId('had-attachment', now)); }
        let body2 = String(n.text || '');
        if (Array.isArray(n.checklist) && n.checklist.length) body2 += (body2 ? '\n' : '') + n.checklist.map(c => (c.done ? '[x] ' : '[ ] ') + c.text).join('\n');
        const id = ulid(now);
        this.insertRaw('notes', { id, title: n.title || '', body: body2, pinned: n.pinned ? 1 : 0, color: n.color || null, archived_at: n.archived ? now : null, tag_ids: JSON.stringify(tags), source: 'keep', keep_key: key }, 'agent:import-keep', now);
        if (n.created) this.run('UPDATE notes SET created = ?, updated = ? WHERE id = ?', Number(n.created) || now, Number(n.edited || n.created) || now, id);
        rep.imported++;
      }
    });
    this.logSync('import-keep', true, rep); return rep;
  }
  freeTagId(name, now) {
    let facet = this.one("SELECT id FROM facets WHERE name = 'Free tags'");
    if (!facet) { const fid = ulid(now); this.insertRaw('facets', { id: fid, name: 'Free tags', single: 0, sort: 99, hidden: 0 }, 'system', now); facet = { id: fid }; }
    const clean = String(name).trim().replace(/^#/, ''); if (!clean) return null;
    let t = this.one('SELECT id FROM tags WHERE facet_id = ? AND name = ?', facet.id, clean);
    if (!t) { const id = ulid(now); this.insertRaw('tags', { id, facet_id: facet.id, name: clean, sort: 99, hidden: 0 }, 'system', now); t = { id }; }
    return t.id;
  }

  // ── nightly (tasks_daily): archive, sweep, purge, reconcile counts ──
  daily() {
    const now = Date.now(), rep = { archived: 0, purged: 0, tombstones_dropped: 0 };
    const archiveMs = this.settingNum('archive_days') * 86400000, trashMs = this.settingNum('trash_days') * 86400000, tombMs = this.settingNum('purge_tombstone_days') * 86400000;
    this.tx(() => {
      for (const t of this.q('SELECT t.id FROM tasks t JOIN statuses s ON s.id = t.status_id WHERE s.is_done = 1 AND t.archived_at IS NULL AND t.trashed_at IS NULL AND t.completed_at IS NOT NULL AND t.completed_at < ?', now - archiveMs)) {
        const seq = this.nextSeq(); this.run("UPDATE tasks SET archived_at = ?, seq = ?, origin = 'system', updated = ? WHERE id = ?", now, seq, now, t.id); this.afterWrite('tasks', t.id); rep.archived++;
      }
      for (const tbl of ['tasks', 'notes', 'projects']) for (const r of this.q(`SELECT id FROM ${tbl} WHERE trashed_at IS NOT NULL AND trashed_at < ?`, now - trashMs)) { this.purge(tbl, r.id, now); rep.purged++; }
      const d = this.one('SELECT COUNT(*) AS n FROM purged WHERE at < ?', now - tombMs); rep.tombstones_dropped = d.n; this.run('DELETE FROM purged WHERE at < ?', now - tombMs);
      this.run('DELETE FROM applied WHERE at < ?', now - 30 * 86400000);
      this.run('DELETE FROM sync_log WHERE at < ?', now - 30 * 86400000);
    });
    const staleMs = this.settingNum('stale_days') * 86400000;
    rep.stale = this.one('SELECT COUNT(*) AS n FROM tasks t JOIN statuses s ON s.id = t.status_id WHERE s.is_done = 0 AND s.is_active = 1 AND t.trashed_at IS NULL AND t.archived_at IS NULL AND COALESCE(t.last_touched, t.updated) < ?', now - staleMs).n;
    rep.mirror_ready = true;
    this.bset('last_daily', now); this.logSync('daily', true, rep);
    return rep;
  }
  // Called by the 15-minute watch job: has the Google bridge been silent for 60 minutes while it is on?
  watch() {
    const now = Date.now(), mode = this.mode();
    if (mode !== 'on') return { alarm: false, mode };
    const last = Number(this.bget('last_good_run') || 0);
    const silent = now - last > 60 * 60000;
    const already = Number(this.bget('alarm_at') || 0);
    const out = { alarm: false, mode, silent };
    if (silent && now - already > 6 * 3600000) { this.bset('alarm_at', now); Object.assign(out, { alarm: true, last_good_run: last, minutes_silent: Math.round((now - last) / 60000) });
      // queue #302: say whether the Google bridge stopped running or keeps running and failing. Minutes and counts only: never a list name, task title or error text.
      const lr = Number(this.bget('last_run') || 0);
      out.bridge_ran_min_ago = lr ? Math.round((now - lr) / 60000) : null;
      let errN = 0, unreadable = false;
      try { const arr = JSON.parse(this.bget('last_errors') || '[]'); errN = Array.isArray(arr) ? arr.length : 0; } catch (e) { unreadable = true; }   // a bad stored value is reported as unreadable, never thrown out of watch()
      out.bridge_errors = errN; if (unreadable) out.bridge_errors_unreadable = true;
      out.pending_to_google = this.one("SELECT COUNT(*) AS n FROM tasks WHERE seq > ? AND (origin IS NULL OR origin != 'google')", Number(this.bget('google_cursor') || 0)).n;
    }
    // Dec 8 2026: tasks that sit in a Google-synced list but never reached Google, for 60+ minutes in a row. Counts only; same 6-hour re-alarm throttle.
    const nig = this.notInGoogleCount();
    if (!nig) this.run('DELETE FROM bridge WHERE k = ?', 'nig_since');
    else {
      const since = Number(this.bget('nig_since') || 0);
      if (!since) this.bset('nig_since', now);
      else if (now - since >= 60 * 60000 && now - Number(this.bget('nig_alarm_at') || 0) > 6 * 3600000) { this.bset('nig_alarm_at', now); Object.assign(out, { nig_alarm: true, tasks_not_in_google: nig, minutes_not_in_google: Math.round((now - since) / 60000) }); }
    }
    return out;
  }
  mirror() {
    const rows = this.q("SELECT t.id, t.title, t.notes, s.name AS status, l.name AS list, t.due, t.completed_at, t.archived_at, t.project_id, t.tag_ids, t.updated FROM tasks t LEFT JOIN statuses s ON s.id = t.status_id LEFT JOIN lists l ON l.id = t.list_id WHERE t.trashed_at IS NULL ORDER BY t.updated DESC LIMIT 5000");
    const proj = this.q('SELECT id, title FROM projects WHERE trashed_at IS NULL').reduce((a, p) => { a[p.id] = p.title; return a; }, {});
    return { header: ['ID', 'Title', 'Status', 'List', 'Project', 'Due', 'Tags', 'Archived', 'Notes', 'Updated'], rows: rows.map(r => [r.id, r.title, r.status || '', r.list || '', proj[r.project_id] || '', r.due || '', this.tagNames(r.tag_ids).replace(/#\S+ /g, ''), r.archived_at ? 'yes' : '', String(r.notes || '').slice(0, 2000), new Date(r.updated).toISOString()]) };
  }

  health() {
    const day = new Date().toISOString().slice(0, 10);
    const pending = this.one("SELECT COUNT(*) AS n FROM tasks WHERE seq > ? AND (origin IS NULL OR origin != 'google')", Number(this.bget('google_cursor') || 0)).n;
    return { store: true, fts: this.ftsOk ? 'fts5' : 'like-fallback', password_set: this.hasPassword(), mode: this.mode(), last_good_run: Number(this.bget('last_good_run') || 0) || null, last_run: Number(this.bget('last_run') || 0) || null, pending_to_google: pending, last_errors: JSON.parse(this.bget('last_errors') || '[]'), counts: { tasks: this.one('SELECT COUNT(*) AS n FROM tasks WHERE trashed_at IS NULL').n, notes: this.one('SELECT COUNT(*) AS n FROM notes WHERE trashed_at IS NULL').n, projects: this.one('SELECT COUNT(*) AS n FROM projects WHERE trashed_at IS NULL').n }, requests_today: this.pullsToday.day === day ? this.pullsToday.n : 0, next_step_not_in_google: this.q('SELECT p.id FROM projects p WHERE p.trashed_at IS NULL AND p.archived_at IS NULL').filter(p => { const pr = this.one('SELECT * FROM projects WHERE id = ?', p.id); const nt = this.nextStepFor(pr); return nt && !nt.removed_from_google && pr.google_next_task_id !== nt.id; }).length, last_daily: Number(this.bget('last_daily') || 0) || null, tasks_not_in_google: this.notInGoogleCount(), app_only_lists_with_open_tasks: this.one("SELECT COUNT(*) AS n FROM lists l WHERE l.trashed_at IS NULL AND COALESCE(l.archived, 0) = 0 AND COALESCE(l.show_google, 0) = 0 AND EXISTS (SELECT 1 FROM tasks t LEFT JOIN statuses s ON s.id = t.status_id WHERE t.list_id = l.id AND t.project_id IS NULL AND t.trashed_at IS NULL AND t.archived_at IS NULL AND COALESCE(s.is_done, 0) = 0)").n, duplicate_list_names: this.dupListGroups().filter(g => g.gids.length > 1).length, merge_skipped: Number(this.bget('merge_skipped') || 0) };   // counts only: this route is public, so never a list name or task text
  }

  // ── router ──
  async fetch(request) {
    try { this.init(); } catch (e) { return J({ error: 'store init failed: ' + String((e && e.message) || e).slice(0, 200), store: false }, 500); }
    const url = new URL(request.url), path = url.pathname, method = request.method, now = Date.now();
    const ip = request.headers.get('X-Tasks-IP') || 'unknown', mode = request.headers.get('X-Tasks-Mode') || 'human';
    const day = new Date(now).toISOString().slice(0, 10); if (this.pullsToday.day !== day) this.pullsToday = { day, n: 0 }; this.pullsToday.n++;
    let body = {}; if (method === 'POST') { try { body = JSON.parse((await request.text()) || '{}'); } catch (e) { body = {}; } }   // silent-ok: an empty or bad body is treated as no fields and each route validates what it needs
    const bad = (m, s = 400) => J({ ok: false, error: m }, s);
    try {
      if (path === '/tasks/health') { const h = this.health(); return J(h); }
      if (path.startsWith('/tasks/_int/')) {      // scheduler entry points: only the Worker (which sets X-Tasks-Mode: internal after a server-side check) reaches these
        if (mode !== 'internal') return bad('unauthorized', 401);
        return J({ ok: true, ...(await this.internal(path.slice('/tasks/_int/'.length))) });
      }

      // ---- agent routes (token already checked by the Worker, which set X-Tasks-Mode: agent) ----
      if (path.startsWith('/tasks/agent/')) {
        if (mode !== 'agent') return bad('unauthorized', 401);
        const name = (request.headers.get('X-Tasks-Agent') || 'claude').slice(0, 40), origin = 'agent:' + name;
        if (path === '/tasks/agent/search' && method === 'GET') return J({ ok: true, ...this.search(url.searchParams.get('q'), url.searchParams.get('archived') !== '0') });
        if (path === '/tasks/agent/import-status' && method === 'GET') return J({ ok: true, mode: this.mode(), ...this.importCounts(), health: this.health() });
        if (path === '/tasks/agent/add' && method === 'POST') {
          const title = String(body.title || '').trim(); if (!title) return bad('title required');
          const id = ulid(now); let tagIds = [];
          for (const t of (body.tags || [])) { const tid = this.tagByName(t) || this.freeTagId(t, now); if (tid) tagIds.push(tid); }
          let listId = null; if (body.list) { const l = this.one('SELECT id FROM lists WHERE lower(name) = lower(?) AND trashed_at IS NULL', String(body.list)); listId = l && l.id; if (!l) return bad('no list named ' + body.list); }
          let projectId = null; if (body.project) { const p = this.one('SELECT id FROM projects WHERE (id = ? OR lower(title) = lower(?)) AND trashed_at IS NULL', String(body.project), String(body.project)); projectId = p && p.id; if (!p) return bad('no project named ' + body.project); }
          const r = this.tx(() => this.upsertFields('tasks', id, { title, notes: body.notes || '', list_id: listId, project_id: projectId, due: body.due || null, status_id: this.defaultStatus(), source: origin, tag_ids: JSON.stringify(tagIds), sort: now / 1e6 }, origin, now, now));
          return J({ ok: true, id, row: this.publicRow('tasks', this.one('SELECT * FROM tasks WHERE id = ?', id)) });
        }
        if (path === '/tasks/agent/update' && method === 'POST') {
          if (!body.id || !ULID_RE.test(body.id)) return bad('id required');
          const f = {}; if (body.status) { const s = this.one('SELECT id FROM statuses WHERE lower(name) = lower(?) AND hidden = 0', String(body.status)); if (!s) return bad('no status named ' + body.status); f.status_id = s.id; }
          if (body.notes !== undefined) f.notes = String(body.notes);
          if (!Object.keys(f).length) return bad('nothing to update');
          if (!this.one('SELECT id FROM tasks WHERE id = ?', body.id)) return bad('not found', 404);
          if (f.status_id) this.statusSideEffects(body.id, f, now);
          this.tx(() => this.upsertFields('tasks', body.id, f, origin, now, now));
          return J({ ok: true, row: this.publicRow('tasks', this.one('SELECT * FROM tasks WHERE id = ?', body.id)) });
        }
        if (path === '/tasks/agent/import-keep' && method === 'POST') return J({ ok: true, ...this.importKeep(body) });
        if (path === '/tasks/agent/import-google-status' && method === 'POST') { if (body.apply === true) return J(this.applyImport()); return J({ ok: true, mode: this.mode(), ...this.importCounts() }); }
        return bad('not found', 404);
      }

      // ---- bridge routes (Apps Script) ----
      if (path === '/tasks/bridge/claim' && method === 'POST') {
        const code = String(body.code || ''); const row = this.one('SELECT v FROM bridge WHERE k = ?', 'connect_code');
        const exp = Number(this.bget('connect_expires') || 0);
        if (!row || now > exp || !ctEq(await sha256Hex(code), row.v)) return bad('code invalid or expired', 401);
        this.run('DELETE FROM bridge WHERE k IN (?, ?)', 'connect_code', 'connect_expires');
        const key = randHex(32); this.bset('key_hash', await sha256Hex(key)); this.bset('connected_at', now);
        if (this.mode() === 'off') this.setMode('import');
        this.logSync('connect', true, {}); return J({ ok: true, key, mode: this.mode() });
      }
      if (path.startsWith('/tasks/sync/google') || path === '/tasks/mirror' || path === '/tasks/bridge/state') {
        if (!(await this.bridgeOk(request))) return bad('unauthorized', 401);
        if (path === '/tasks/sync/google' && method === 'POST') return J(await this.ingestGoogle(body));
        if (path === '/tasks/sync/google' && method === 'GET') { const since = Number(url.searchParams.get('since') || 0); if (this.mode() !== 'on') return J({ ok: true, mode: this.mode(), ops: [], cursor: since }); const ops = this.googleOps(since); return J({ ok: true, mode: 'on', ops, cursor: this.maxSeq() }); }
        if (path === '/tasks/sync/google/report' && method === 'POST') return J(this.applyReport(body));
        if (path === '/tasks/bridge/state') return J({ ok: true, mode: this.mode(), cursor: Number(this.bget('google_cursor') || 0) });
        if (path === '/tasks/mirror' && method === 'GET') return J({ ok: true, ...this.mirror() });
        return bad('not found', 404);
      }

      // ---- human routes ----
      if (path === '/tasks/auth/status' && method === 'GET') return J({ ok: true, password_set: this.hasPassword() });
      if (path === '/tasks/auth/setup-code' && method === 'POST') {
        if (this.hasPassword()) return bad('a password already exists', 409);
        const code = await this.mintCode('setup', now); if (!code) return bad('too many codes requested; try again in an hour', 429);
        return J({ ok: true, mail: { code, purpose: 'setup' } });
      }
      if (path === '/tasks/auth/setup' && method === 'POST') {
        if (this.hasPassword()) return bad('a password already exists', 409);
        if (String(body.password || '').length < 10) return bad('password must be at least 10 characters');
        if (!(await this.checkCode('setup', body.code, now))) return bad('code wrong or expired', 401);
        await this.setPassword(String(body.password)); const s = await this.newSession(body.device, now);
        return J({ ok: true, session: s.token, session_id: s.id, days: SESSION_DAYS });
      }
      if (path === '/tasks/auth/login' && method === 'POST') {
        if (!this.hasPassword()) return bad('no password yet', 409);
        const lockUntil = this.lockState('ip:' + ip, now); if (lockUntil) return J({ ok: false, error: 'too many tries; locked', locked_until: lockUntil }, 429);
        const needCode = this.lockState('acct', now) > 0;
        if (needCode && !(await this.checkCode('login', body.code, now))) return J({ ok: false, error: 'too many tries on this account; enter the code from your email', need_code: true }, 401);
        const salt = this.one('SELECT v FROM auth WHERE k = ?', 'pw_salt').v, want = this.one('SELECT v FROM auth WHERE k = ?', 'pw_hash').v;
        if (!ctEq(await pbkdf2(String(body.password || ''), salt), want)) {
          const a = this.bump('ip:' + ip, now, 5, 15 * 60000, 15 * 60000), b = this.bump('acct', now, 20, 3600000, 3600000);
          return J({ ok: false, error: a.locked ? 'too many tries; locked for 15 minutes' : 'wrong password', locked: a.locked, need_code: b.locked }, 401);
        }
        this.clearBumps('ip:' + ip); const s = await this.newSession(body.device, now);
        return J({ ok: true, session: s.token, session_id: s.id, days: SESSION_DAYS });
      }
      if (path === '/tasks/auth/forgot' && method === 'POST') {
        const code = await this.mintCode(this.hasPassword() ? 'reset' : 'setup', now); if (!code) return bad('too many codes requested; try again in an hour', 429);
        return J({ ok: true, mail: { code, purpose: this.hasPassword() ? 'reset' : 'setup' } });
      }
      if (path === '/tasks/auth/login-code' && method === 'POST') { const code = await this.mintCode('login', now); if (!code) return bad('too many codes requested', 429); return J({ ok: true, mail: { code, purpose: 'login' } }); }
      if (path === '/tasks/auth/reset' && method === 'POST') {
        if (String(body.password || '').length < 10) return bad('password must be at least 10 characters');
        if (!(await this.checkCode('reset', body.code, now))) return bad('code wrong or expired', 401);
        await this.setPassword(String(body.password)); this.run('UPDATE sessions SET revoked = 1'); this.clearBumps('acct');
        const s = await this.newSession(body.device, now); return J({ ok: true, session: s.token, session_id: s.id, days: SESSION_DAYS, note: 'all other devices were signed out' });
      }

      const sess = await this.sessionFrom(request, now);
      if (!sess) return bad('sign in required', 401);
      if (path === '/tasks/auth/logout' && method === 'POST') { this.run('UPDATE sessions SET revoked = 1 WHERE hash = ?', sess.hash); return J({ ok: true }); }
      if (path === '/tasks/auth/sessions' && method === 'GET') return J({ ok: true, current: sess.id, sessions: this.q('SELECT id, device, created, last_seen, expires FROM sessions WHERE revoked = 0 AND expires > ? ORDER BY last_seen DESC', now) });
      if (path === '/tasks/auth/revoke' && method === 'POST') { this.run('UPDATE sessions SET revoked = 1 WHERE id = ?', String(body.id || '')); return J({ ok: true }); }
      if (path === '/tasks/auth/change-password' && method === 'POST') {
        const salt = this.one('SELECT v FROM auth WHERE k = ?', 'pw_salt').v, want = this.one('SELECT v FROM auth WHERE k = ?', 'pw_hash').v;
        if (!ctEq(await pbkdf2(String(body.old_password || ''), salt), want)) return bad('current password is wrong', 401);
        if (String(body.password || '').length < 10) return bad('password must be at least 10 characters');
        await this.setPassword(String(body.password)); return J({ ok: true });
      }
      const origin = 'app:' + String(request.headers.get('X-Tasks-Device') || sess.id).slice(0, 40);
      if (path === '/tasks/pull' && method === 'GET') return J({ ok: true, ...this.pull(Number(url.searchParams.get('since') || 0), origin) });
      if (path === '/tasks/push' && method === 'POST') return J({ ok: true, ...(await this.push(body, origin)) });
      if (path === '/tasks/search' && method === 'GET') return J({ ok: true, ...this.search(url.searchParams.get('q'), url.searchParams.get('archived') === '1') });
      if (path === '/tasks/conflicts' && method === 'GET') return J({ ok: true, conflicts: this.q('SELECT * FROM conflict_log WHERE restored = 0 ORDER BY id DESC LIMIT 100') });
      if (path === '/tasks/conflicts/restore' && method === 'POST') {
        const c = this.one('SELECT * FROM conflict_log WHERE id = ?', Number(body.id)); if (!c || c.restored) return bad('not found', 404);
        this.tx(() => { this.upsertFields(c.tbl, c.row_id, { [c.field]: c.lost_value }, origin, now, now); this.run('UPDATE conflict_log SET restored = 1 WHERE id = ?', c.id); });
        return J({ ok: true });
      }
      if (path === '/tasks/settings/sync-health' && method === 'GET') return J({ ok: true, health: this.health(), log: this.q('SELECT * FROM sync_log ORDER BY id DESC LIMIT 30'), mode: this.mode(), import: this.mode() === 'import' ? this.importCounts() : null });
      if (path === '/tasks/settings/connect' && method === 'POST') {
        const code = randHex(16); this.bset('connect_code', await sha256Hex(code)); this.bset('connect_expires', now + 5 * 60000);
        return J({ ok: true, code, expires_in: 300 });
      }
      if (path === '/tasks/settings/disconnect' && method === 'POST') { this.run('DELETE FROM bridge WHERE k IN (?,?)', 'key_hash', 'connected_at'); this.setMode('off'); return J({ ok: true }); }
      if (path === '/tasks/settings/apply-import' && method === 'POST') return J(this.applyImport());
      if (path === '/tasks/cleanup' && method === 'GET') return J({ ok: true, suggestions: this.q('SELECT * FROM cleanup_suggestions WHERE decided IS NULL ORDER BY created LIMIT 500') });
      return bad('not found', 404);
    } catch (e) { return J({ ok: false, error: 'store error: ' + String((e && e.message) || e).slice(0, 300) }, 500); }
  }
  tagByName(name) { const r = this.one('SELECT id FROM tags WHERE lower(name) = lower(?) AND hidden = 0', String(name).replace(/^#/, '')); return r && r.id; }

  // Scheduler / internal entry points (called by the Worker, never by the network).
  async internal(action) {
    this.init();
    if (action === 'daily') { const last = Number(this.bget('last_daily') || 0); if (Date.now() - last < 20 * 3600000) return { skipped: true, last_daily: last }; return this.daily(); }
    if (action === 'watch') return this.watch();
    return { error: 'unknown action' };
  }
}
