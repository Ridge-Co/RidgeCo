// Crew store (Crew Pages, Context Pack v1.1, Dec 17 2026). ONE SQLite Durable Object (class CrewStore) holds every site (property / location), the people who
// work them and their role per site, storage locations ("where things are"), lock and box codes, each person's PIN, the code-view log and the event feed
// that the 6 PM summary email reads. Scheduling stays in the STR Sheet tabs; nothing here touches Google Sheets.
//
// ROLLBACK WARNING: the class must stay exported from worker.js forever (migration tag v4 created it). Rolling back to code from before v4 is not allowed.
//
// Every request reaches this class ONLY through the Worker (worker.js crewRoute / crewAdmin), which has already deleted any X-Crew-* header the caller sent
// and set X-Crew-Mode to 'internal' (the crew page, after the Worker resolved the person's link) or 'admin' (the Hub auth gate passed). Codes are only
// ever returned by /internal/codes after the PIN check; never by /internal/page, never by an admin route, never in a log or an event.
//
// The SQL interface used is the Durable Object one: sql.exec(query, ...params) -> cursor. test/_tasks-sql-shim.mjs adapts node:sqlite.

export const CREW_ROLES = ['cleaner', 'helper', 'inspector'];
export const CODE_ACCESS = ['always', 'scheduled', 'never'];
export const LOCATION_KINDS = ['footlocker', 'kitchen_bin', 'supply_box', 'firewood', 'kindling', 'lock', 'other'];
export const PIN_MAX_FAILS = 5;
export const PIN_LOCK_MINUTES = 15;
const PIN_ITERS = 20000;
const J = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json' } });
const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
export async function crewSha256(s) { return hex(await crypto.subtle.digest('SHA-256', enc.encode(String(s)))); }
function randHex(n) { const r = new Uint8Array(n); crypto.getRandomValues(r); return hex(r); }
function newId(prefix) { return prefix + '_' + Date.now().toString(36) + randHex(4); }
function ctEq(a, b) { a = String(a); b = String(b); let d = a.length ^ b.length; for (let i = 0; i < Math.max(a.length, b.length); i++) d |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0); return d === 0; }
async function pinHash(pin, saltHex) {
  const salt = new Uint8Array(saltHex.match(/../g).map(h => parseInt(h, 16)));
  const key = await crypto.subtle.importKey('raw', enc.encode(String(pin)), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: PIN_ITERS }, key, 256));
}
const clip = (s, n) => String(s == null ? '' : s).trim().slice(0, n);
export function crewNewToken() { return 'c' + randHex(16); }   // 33 characters, the same "long random link" idea as the cleaner links
export function firstName(name) { return String(name || '').trim().split(/\s+/)[0] || ''; }

// ── Pure rules (exported for tests) ──
// May this person see this site's codes right now? policy is the per-site, per-person setting (Q2): always / only on my scheduled dates / never.
export function codeAllowed(policy, scheduledToday) {
  if (policy === 'always') return { ok: true };
  if (policy === 'scheduled') return scheduledToday ? { ok: true } : { ok: false, reason: 'not_scheduled' };
  return { ok: false, reason: 'never' };
}
export function validPin(pin) { return /^\d{4}$/.test(String(pin == null ? '' : pin)); }

// What the Today card says about the next visit at a site, from the cleaning scheduler's turnovers (simplified views: {date, kind, status, mine, next}).
// "No guests since last clean" = the scheduler's pre-arrival clean (Context Pack v1.1 §12). A visit covered only by a hand-typed calendar entry is checked
// against the bookings feed by the Worker; feedOk false = say it could not be checked, never guess (Pack §6).
export function crewVisitPlan({ views, today, role, feedOk, feedChecked }) {
  const vs = (Array.isArray(views) ? views : []).filter(v => v && v.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  const pick = role === 'cleaner' ? (vs.find(v => v.mine) || null) : (vs[0] || null);
  if (!pick) return { visit: null, layout: 'none', warning: '' };
  const visit = { date: pick.date, kind: pick.kind, mine: !!pick.mine, next_arrival: pick.next || '', today: pick.date === today };
  if (pick.status === 'ext_covered' && feedChecked && !feedOk) return { visit, layout: 'unknown', warning: 'bookings_unreadable' };
  return { visit, layout: pick.kind === 'prearrival' ? 'work_day' : 'turnover', warning: '' };
}

// The 6 PM email (Phase 0, Brett Q27): changes only, no texts, nothing sent when there is nothing to say.
export function crewSummary({ events, headsUps, today }) {
  const ev = Array.isArray(events) ? events : [], hu = Array.isArray(headsUps) ? headsUps : [];
  if (!ev.length && !hu.length) return null;
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const sections = [];
  if (hu.length) sections.push({ title: 'Coming up', lines: hu.map(h => h.text) });
  const views = ev.filter(e => e.kind === 'code_view');
  if (views.length) {
    const by = {}; views.forEach(e => { const k = (e.person_name || 'Someone') + ' at ' + (e.site_name || 'a site'); by[k] = (by[k] || 0) + 1; });
    sections.push({ title: 'Codes viewed', lines: Object.entries(by).map(([k, n]) => k + (n > 1 ? ' (' + n + ' times)' : '')) });
  }
  const reorder = ev.filter(e => e.kind === 'stock_red');
  if (reorder.length) sections.push({ title: 'Reorder', lines: reorder.map(e => e.text) });
  const visits = ev.filter(e => ['visit_report', 'deep_done'].includes(e.kind));
  if (visits.length) sections.push({ title: 'Visits', lines: visits.map(e => e.text) });
  const problems = ev.filter(e => ['pin_locked', 'code_denied', 'page_error', 'visit_low'].includes(e.kind));
  if (problems.length) sections.push({ title: 'Needs a look', lines: problems.map(e => e.text) });
  const other = ev.filter(e => !['code_view', 'pin_locked', 'code_denied', 'page_error', 'stock_red', 'visit_report', 'deep_done', 'visit_low'].includes(e.kind));
  if (other.length) sections.push({ title: 'Changes', lines: other.map(e => e.text) });
  const subject = 'Crew summary ' + today + ': ' + sections.map(s => s.title.toLowerCase()).join(', ');
  const html = '<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.45">' + sections.map(s => '<h3 style="margin:16px 0 6px">' + esc(s.title) + '</h3><ul style="margin:0;padding-left:20px">' + s.lines.map(l => '<li>' + esc(l) + '</li>').join('') + '</ul>').join('') +
    '<p style="color:#666;font-size:13px;margin-top:18px">Crew admin: https://ridge-co.github.io/RidgeCo/crew-admin.html</p></div>';
  const text = sections.map(s => s.title + '\n' + s.lines.map(l => '- ' + l).join('\n')).join('\n\n');
  return { subject, html, text, count: ev.length + hu.length };
}

// ── Stock (Phase 1b, Pack decisions 23-29 + Brett Dec 17 "full circle") ──
// One item record ties everything together: where it is used and the restock standard for that spot ("3 fresh rolls in each bathroom TP basket under
// the sinks"), the backup and overstock spots (location records), reorder-at / full, the stores, and the live count. The COUNT is what is on hand in
// backup + overstock, because "out" means the backup is out (an empty sugar bowl is not out of sugar). Level items (firewood, kindling) count in quarters.
export const ITEM_KINDS = ['count', 'level'];
export const LEVELS = [1, 0.5, 0.25, 0];
export const STALE_DAYS = 14;
export function stockState(it, now) {
  const kind = it && it.kind === 'level' ? 'level' : 'count', c = it && it.count != null && it.count !== '' ? Number(it.count) : null;
  const ro = Number(it && it.reorder_at != null && it.reorder_at !== '' ? it.reorder_at : (kind === 'level' ? 0.25 : 0)), full = Number(it && it.full ? it.full : (kind === 'level' ? 1 : 0));
  const stale = c != null && !!(it.counted_at) && (Number(now || Date.now()) - Number(it.counted_at)) > STALE_DAYS * 86400000;
  if (c == null || !Number.isFinite(c)) return { key: 'unknown', red: false, stale: false, pct: 0 };
  const pct = full > 0 ? Math.max(0, Math.min(1, c / full)) : (c > 0 ? 1 : 0);
  let key;
  if (c <= 0) key = 'empty';
  else if (c <= ro) key = 'reorder';
  else if (full > 0 && c >= full) key = 'full';
  else if (full > ro && c >= ro + 0.75 * (full - ro)) key = 'almost';
  else key = 'low';
  return { key, red: key === 'empty' || key === 'reorder', stale, pct };
}
// "Will be red after one more use": shown on the reorder list so Brett can add it to the same order (Pack 28).
export function stockOneMoreUse(it, now) { const st = stockState(it, now); return it && it.kind !== 'level' && !st.red && st.key !== 'unknown' && Number(it.count) - 1 <= Number(it.reorder_at || 0); }
function parseStores(v) {
  let arr = v; if (typeof v === 'string') { try { arr = JSON.parse(v || '[]'); } catch (e) { arr = String(v).split(/\r?\n/).map(l => { const [store, url] = l.split('|').map(x => x.trim()); return { store, url }; }); } }   // silent-ok: plain "Store | link" lines are the other accepted form
  return (Array.isArray(arr) ? arr : []).map(x => ({ store: clip(x && x.store, 40), url: /^https:\/\//.test(String((x && x.url) || '').trim()) ? clip(x.url, 500) : '' })).filter(x => x.store).slice(0, 8);
}

// ── Checklist, deep-clean rotation and recurring items (Phase 1b part 2, Pack decisions 14-22) ──
// Dates are Eastern calendar days ('YYYY-MM-DD'), compared as whole days so DST never moves a due date. A "last done" is stored as a millisecond time.
export const CADENCE_MAX = 730;
export const DEEP_PRIORITY_DAYS = 30;
const ET_FMT = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' });
export function etDate(ms) { return ET_FMT.format(new Date(Number(ms))); }
export function validDate(s) { if (!/^\d{4}-\d{2}-\d{2}$/.test(String(s || ''))) return false; const d = new Date(s + 'T12:00:00Z'); return !isNaN(d) && d.toISOString().slice(0, 10) === s; }
function dayNum(date) { const [y, m, d] = String(date).split('-').map(Number); return Date.UTC(y, m - 1, d) / 86400000; }
export function addDays(date, n) { return new Date((dayNum(date) + n) * 86400000).toISOString().slice(0, 10); }
// Whole ET calendar days from the ET date of fromMs to toDate.
export function etDayDiff(fromMs, toDate) { return Math.round(dayNum(toDate) - dayNum(etDate(fromMs))); }
export function dateToMs(date) { return Date.parse(date + 'T12:00:00Z'); }   // noon UTC is the same ET calendar day all year
const isRecurring = t => Number(t && t.cadence_days) > 0;
// Recurring tasks only: due when never done, or when the cadence has passed since the last time it was done (calendar time, reset from completion: Pack 18).
export function taskDue(task, visitDate) {
  if (!isRecurring(task)) return false;
  if (task.last_done == null || task.last_done === '') return true;
  return etDayDiff(task.last_done, visitDate) >= Number(task.cadence_days);
}
export function taskNextDue(task) {
  if (!isRecurring(task) || task.last_done == null || task.last_done === '') return '';
  return addDays(etDate(task.last_done), Number(task.cadence_days));
}
// who: 'anyone' | 'role:cleaner' | 'role:helper' | 'role:inspector' | 'person:<id>'. never_role wins over everything (e.g. hot tub interior never a helper).
export function taskForPerson(task, role, personId) {
  if (task.never_role && task.never_role === role) return false;
  const w = String(task.who || 'anyone');
  if (w === 'anyone') return true;
  if (w.startsWith('role:')) return w.slice(5) === role;
  if (w.startsWith('person:')) return w.slice(7) === String(personId);
  return false;
}
export function validWho(w) { return w === 'anyone' || CREW_ROLES.some(r => w === 'role:' + r) || /^person:[A-Za-z0-9_-]{1,60}$/.test(String(w)); }
// Which area gets the deep clean on this visit. Only people on the site's deep-clean list get one (Pack 14: Gina). Never-done areas count as infinitely old.
// An area marked "first when 30+ days" (Kitchen, Bathrooms) goes first once it is 30+ days; otherwise the oldest area goes. A same-day turnover makes it optional.
export function pickDeepArea({ areas, visitDate, eligible, sameDay }) {
  if (!eligible) return null;
  const cands = (Array.isArray(areas) ? areas : []).filter(a => a && a.deep_clean && a.active !== 0 && a.active !== false);
  if (!cands.length) return null;
  const age = a => (a.last_deep_clean == null || a.last_deep_clean === '') ? Infinity : etDayDiff(a.last_deep_clean, visitDate);
  const order = (x, y) => (age(y) - age(x)) || ((Number(x.sort) || 0) - (Number(y.sort) || 0)) || String(x.name).localeCompare(String(y.name));
  const urgent = cands.filter(a => a.priority && age(a) >= DEEP_PRIORITY_DAYS).sort(order);
  const area = (urgent.length ? urgent : cands.slice().sort(order))[0];
  return { area, optional: !!sameDay };
}
// Stock items with a restock standard that no every-time task points at. They become a "Restock" group at the end of the turnover checklist, so one edit to the
// item's restock text changes the checklist, the search and the stock card together.
export function restockLines(items, tasks) {
  const linked = new Set((Array.isArray(tasks) ? tasks : []).filter(t => t && !isRecurring(t) && t.item_id && t.active !== 0 && t.active !== false).map(t => String(t.item_id)));
  return (Array.isArray(items) ? items : []).filter(i => i && i.active !== 0 && i.active !== false && String(i.restock || '').trim() && !linked.has(String(i.id))).map(i => ({ item_id: i.id, name: i.name, restock: i.restock }));
}
const parseArr = v => { try { const a = JSON.parse(v || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } };   // silent-ok: a damaged cell reads as an empty list; every write rewrites it whole

export class CrewStore {
  constructor(state, env) { this.state = state; this.env = env; this.sql = state.storage.sql; this.ready = false; }
  q(query, ...p) { return [...this.sql.exec(query, ...p)]; }
  one(query, ...p) { return this.q(query, ...p)[0] || null; }
  run(query, ...p) { this.sql.exec(query, ...p); }
  tx(fn) { return this.state.storage.transactionSync ? this.state.storage.transactionSync(fn) : fn(); }

  init() {
    if (this.ready) return;
    this.run('CREATE TABLE IF NOT EXISTS sites (id TEXT PRIMARY KEY, name TEXT, short TEXT, str_property TEXT, work_day_note TEXT, active INTEGER DEFAULT 1, sort INTEGER DEFAULT 0, created INTEGER, updated INTEGER)');
    this.run('CREATE TABLE IF NOT EXISTS people (id TEXT PRIMARY KEY, name TEXT, phone TEXT, str_cleaner_id TEXT, token_hash TEXT, active INTEGER DEFAULT 1, crew_page_on INTEGER DEFAULT 0, codes_off INTEGER DEFAULT 0, pin_hash TEXT, pin_salt TEXT, pin_fails INTEGER DEFAULT 0, pin_lock_until INTEGER DEFAULT 0, created INTEGER, updated INTEGER)');
    this.run('CREATE TABLE IF NOT EXISTS assignments (person_id TEXT, site_id TEXT, role TEXT, code_access TEXT, created INTEGER, PRIMARY KEY (person_id, site_id))');
    this.run('CREATE TABLE IF NOT EXISTS locations (id TEXT PRIMARY KEY, site_id TEXT, name TEXT, kind TEXT, contents TEXT, photo_url TEXT, sort INTEGER DEFAULT 0, has_code INTEGER DEFAULT 0, active INTEGER DEFAULT 1, created INTEGER, updated INTEGER)');
    // Codes live in their own table so no query that builds a page can pick them up by accident. hub_ref: a later hook so a code can point at a Hub
    // property or key-registry entry (Brett Q26: cross-listing is NOT built now).
    this.run('CREATE TABLE IF NOT EXISTS codes (location_id TEXT PRIMARY KEY, code TEXT, hub_ref TEXT, updated INTEGER)');
    this.run('CREATE TABLE IF NOT EXISTS code_views (id INTEGER PRIMARY KEY AUTOINCREMENT, at INTEGER, person_id TEXT, site_id TEXT, ok INTEGER, reason TEXT)');
    this.run('CREATE TABLE IF NOT EXISTS events (id INTEGER PRIMARY KEY AUTOINCREMENT, at INTEGER, kind TEXT, site_id TEXT, person_id TEXT, text TEXT, summarized INTEGER DEFAULT 0)');
    this.run('CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT)');
    this.run('CREATE TABLE IF NOT EXISTS items (id TEXT PRIMARY KEY, site_id TEXT, name TEXT, aliases TEXT, category TEXT, kind TEXT, unit_label TEXT, reorder_at REAL, full REAL, critical INTEGER DEFAULT 0, use_spot TEXT, restock TEXT, backup_location_id TEXT, overstock_location_id TEXT, stores TEXT, notes TEXT, active INTEGER DEFAULT 1, sort INTEGER DEFAULT 0, count REAL, counted_at INTEGER, counted_by TEXT, red INTEGER DEFAULT 0, red_since INTEGER, shop_task_id TEXT, alerted INTEGER DEFAULT 0, created INTEGER, updated INTEGER)');
    this.run('CREATE TABLE IF NOT EXISTS stock_log (id INTEGER PRIMARY KEY AUTOINCREMENT, at INTEGER, item_id TEXT, person_id TEXT, action TEXT, before REAL, after REAL)');
    this.run('CREATE INDEX IF NOT EXISTS i_items_site ON items(site_id, active)');
    // Checklist (Phase 1b part 2): areas hold the deep-clean rotation state, tasks are every-time (no cadence) or recurring (cadence_days), visits are one row per
    // person + place + day (deterministic id, so a double tap can never make two), upload_rows makes a photo's attach idempotent.
    this.run('CREATE TABLE IF NOT EXISTS areas (id TEXT PRIMARY KEY, site_id TEXT, name TEXT, sort INTEGER DEFAULT 0, deep_clean INTEGER DEFAULT 0, priority INTEGER DEFAULT 0, last_deep_clean INTEGER, last_deep_by TEXT, active INTEGER DEFAULT 1, created INTEGER, updated INTEGER)');
    this.run('CREATE TABLE IF NOT EXISTS tasks (id TEXT PRIMARY KEY, site_id TEXT, area_id TEXT, text TEXT, description TEXT, cadence_days INTEGER, who TEXT DEFAULT \'anyone\', never_role TEXT DEFAULT \'\', item_id TEXT, sort INTEGER DEFAULT 0, active INTEGER DEFAULT 1, last_done INTEGER, last_done_by TEXT, created INTEGER, updated INTEGER)');
    this.run('CREATE TABLE IF NOT EXISTS visits (id TEXT PRIMARY KEY, site_id TEXT, person_id TEXT, date TEXT, kind TEXT, rating INTEGER, damage INTEGER DEFAULT 0, damage_note TEXT, report_at INTEGER, photos TEXT DEFAULT \'[]\', areas_done TEXT DEFAULT \'[]\', deep_area_id TEXT, deep_done_at INTEGER, damage_texted INTEGER DEFAULT 0, created INTEGER, updated INTEGER)');
    this.run('CREATE TABLE IF NOT EXISTS upload_rows (client_row_id TEXT PRIMARY KEY, visit_id TEXT, person_id TEXT, file_name TEXT, state TEXT, file_id TEXT, created INTEGER, updated INTEGER)');
    this.run('CREATE INDEX IF NOT EXISTS i_areas_site ON areas(site_id, active)');
    this.run('CREATE INDEX IF NOT EXISTS i_tasks_site ON tasks(site_id, active)');
    this.run('CREATE INDEX IF NOT EXISTS i_visits_site ON visits(site_id, date)');
    // Columns added after a table first shipped: add each one once. A "duplicate column" answer just means it is already there.
    for (const [tbl, col] of [['sites', 'shop_list TEXT'], ['sites', 'deep_people TEXT']]) { try { this.run('ALTER TABLE ' + tbl + ' ADD COLUMN ' + col); } catch (e) { if (!/duplicate column/i.test(String((e && e.message) || e))) throw e; } }
    this.run('CREATE INDEX IF NOT EXISTS i_people_token ON people(token_hash)');
    this.run('CREATE INDEX IF NOT EXISTS i_people_str ON people(str_cleaner_id)');
    this.run('CREATE INDEX IF NOT EXISTS i_events_sum ON events(summarized, at)');
    this.ready = true;
  }
  event(kind, { site_id = '', person_id = '', text = '' } = {}) { this.run('INSERT INTO events (at, kind, site_id, person_id, text, summarized) VALUES (?, ?, ?, ?, ?, 0)', Date.now(), kind, site_id, person_id, clip(text, 400)); }
  person(id) { return this.one('SELECT * FROM people WHERE id = ?', id); }
  site(id) { return this.one('SELECT * FROM sites WHERE id = ?', id); }

  async fetch(request) {
    try {
      this.init();
      const url = new URL(request.url), path = url.pathname, mode = request.headers.get('X-Crew-Mode') || '';
      let body = {};
      if (request.method === 'POST') { const t = await request.text(); if (t) { try { body = JSON.parse(t); } catch (e) { return J({ ok: false, error: 'bad_json', message: 'The request was not valid JSON.' }, 400); } } }
      const out = (r) => { const st = typeof r.status === 'number' ? r.status : (r.ok === false ? 400 : 200); if (typeof r.status === 'number') delete r.status; return J(r, st); };   // a numeric status is the HTTP code; a text status (photo routes) stays in the body
      if (mode === 'internal' && path.startsWith('/internal/')) return out(await this.internal(path.slice(10), body, url));
      if (mode === 'admin' && path.startsWith('/admin/')) return out(await this.admin(path.slice(7), body));
      return J({ ok: false, error: 'unauthorized' }, 401);
    } catch (e) {
      const status = (e && e.status) || 500;
      return J({ ok: false, error: (e && e.code) || 'store_error', message: String((e && e.message) || e).slice(0, 300) }, status);
    }
  }
  fail(code, message, status) { const e = new Error(message); e.code = code; e.status = status || 400; throw e; }

  // ── internal: called by the Worker for the crew page and the scheduler ──
  async internal(op, b) {
    if (op === 'whois') {
      const p = b.hash ? this.one('SELECT id, name, str_cleaner_id, active FROM people WHERE token_hash = ?', String(b.hash)) : null;
      return { ok: true, person: p && p.active ? { id: p.id, name: p.name, str_cleaner_id: p.str_cleaner_id || '' } : null };
    }
    if (op === 'bind-str') {   // the Worker proved this STR cleaner link is valid right now: remember its hash for later taps
      const p = this.one('SELECT id FROM people WHERE str_cleaner_id = ? AND active = 1', String(b.str_cleaner_id || ''));
      if (!p || !b.hash) return { ok: true, person: null };
      this.run('UPDATE people SET token_hash = ?, updated = ? WHERE id = ?', String(b.hash), Date.now(), p.id);
      return { ok: true, person: { id: p.id } };
    }
    if (op === 'forget-str') {   // the cleaner's link was replaced or turned off on the cleaning board: the old link stops opening the crew page at once
      this.run('UPDATE people SET token_hash = NULL, updated = ? WHERE str_cleaner_id = ?', Date.now(), String(b.str_cleaner_id || ''));
      return { ok: true };
    }
    if (op === 'switch-status') {   // cleaner.html forwards to the crew page only when this says on (Pack decision 4)
      const p = this.one('SELECT crew_page_on, active FROM people WHERE str_cleaner_id = ?', String(b.str_cleaner_id || ''));
      return { ok: true, crew_page_on: !!(p && p.active && p.crew_page_on) };
    }
    if (op === 'page') return this.page(String(b.person_id || ''), b.today);
    if (op === 'set-pin') return this.setPin(String(b.person_id || ''), b.pin);
    if (op === 'codes') return this.codes(String(b.person_id || ''), String(b.site_id || ''), b.pin, !!b.scheduled_today);
    if (op === 'log-event') { this.event(clip(b.kind, 40) || 'note', { site_id: clip(b.site_id, 60), person_id: clip(b.person_id, 60), text: b.text }); return { ok: true }; }
    if (op === 'summary-pending') {
      const evs = this.q('SELECT e.id, e.at, e.kind, e.text, s.name site_name, p.name person_name FROM events e LEFT JOIN sites s ON s.id = e.site_id LEFT JOIN people p ON p.id = e.person_id WHERE e.summarized = 0 ORDER BY e.at LIMIT 300');
      const seen = (Array.isArray(b.keys) ? b.keys : []).filter(k => this.one('SELECT v FROM kv WHERE k = ?', 'sent|' + k)).map(String);
      return { ok: true, events: evs, already_sent: seen, sites: this.q('SELECT id, name, str_property FROM sites WHERE active = 1') };
    }
    if (op === 'summary-ack') {
      const ids = (Array.isArray(b.ids) ? b.ids : []).map(Number).filter(Number.isFinite), keys = (Array.isArray(b.keys) ? b.keys : []).map(String), now = Date.now();
      this.tx(() => { ids.forEach(id => this.run('UPDATE events SET summarized = 1 WHERE id = ?', id)); keys.forEach(k => this.run('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)', 'sent|' + k, String(now))); });
      return { ok: true, acked: ids.length, keys: keys.length };
    }
    if (op === 'stock') return this.stockTap(String(b.person_id || ''), String(b.site_id || ''), String(b.item_id || ''), String(b.action || ''), b.value);
    if (op === 'shop-pending') {   // red items not yet on the shopping list in the Tasks app (one task per red spell, never duplicates)
      const rows = this.q("SELECT i.id, i.name, i.count, i.reorder_at, i.kind, i.unit_label, i.stores, i.notes, i.critical, s.name site_name, s.short site_short, s.shop_list FROM items i JOIN sites s ON s.id = i.site_id WHERE i.active = 1 AND s.active = 1 AND i.red = 1 AND (i.shop_task_id IS NULL OR i.shop_task_id = '') ORDER BY s.sort, i.sort, i.name LIMIT 100");
      return { ok: true, items: rows.map(r => ({ id: r.id, name: r.name, list: r.shop_list || ((r.site_short || r.site_name) + ' Shopping'), site: r.site_name, critical: !!r.critical, have: this.amountText(r), stores: parseStores(r.stores).map(x => x.store + (x.url ? ' ' + x.url : '')) })) };
    }
    if (op === 'shop-ack') {
      const it = this.one('SELECT id, red FROM items WHERE id = ?', String(b.item_id || '')); if (!it) this.fail('not_found', 'Item not found.', 404);
      if (it.red) this.run('UPDATE items SET shop_task_id = ? WHERE id = ?', clip(b.task_id, 60) || 'added', it.id);
      return { ok: true };
    }
    if (op === 'alert-undo') { this.run('UPDATE items SET alerted = 0 WHERE id = ?', String(b.item_id || '')); return { ok: true }; }   // the text to Brett failed: a later count tries again
    if (op === 'site-info') return this.siteInfo(String(b.person_id || ''), String(b.site_id || ''));
    if (op === 'slices') return this.slices(String(b.person_id || ''), b.today, b.plans);
    if (op === 'visit') return this.visit(String(b.person_id || ''), String(b.site_id || ''), b);
    if (op === 'photo-intent') return this.photoIntent(String(b.person_id || ''), String(b.site_id || ''), b);
    if (op === 'photo-name') return this.photoName(String(b.person_id || ''), String(b.site_id || ''), b);
    if (op === 'photo-attach') return this.photoAttach(String(b.person_id || ''), String(b.site_id || ''), b);
    if (op === 'str-sites') return { ok: true, sites: this.q("SELECT id, name, short, str_property FROM sites WHERE active = 1 AND str_property IS NOT NULL AND str_property != ''") };
    return this.fail('unknown_route', 'Unknown crew route.', 404);
  }

  page(personId, today) {
    const p = this.person(personId); if (!p || !p.active) this.fail('bad_link', 'This link is not valid any more. Ask Brett for a new one.', 404);
    const now = Date.now();
    today = validDate(today) ? today : etDate(now);
    const asg = this.q('SELECT a.site_id, a.role, a.code_access, s.name, s.short, s.str_property, s.work_day_note, s.deep_people FROM assignments a JOIN sites s ON s.id = a.site_id WHERE a.person_id = ? AND s.active = 1 ORDER BY s.sort, s.name', personId);
    const sites = asg.map(a => ({
      id: a.site_id, name: a.name, short: a.short || a.name, role: a.role, str_property: a.str_property || '', work_day_note: a.work_day_note || '',
      codes: p.codes_off ? 'off' : (a.code_access || 'never'),
      // NOTE: no code values here, ever. has_code only says a code exists behind "Show codes".
      locations: this.q('SELECT id, name, kind, contents, photo_url, has_code FROM locations WHERE site_id = ? AND active = 1 ORDER BY sort, name', a.site_id).map(l => ({ id: l.id, name: l.name, kind: l.kind, contents: l.contents || '', photo_url: l.photo_url || '', has_code: !!l.has_code })),
      items: this.q('SELECT * FROM items WHERE site_id = ? AND active = 1 ORDER BY sort, name', a.site_id).map(it => this.itemPublic(it, now)),
      ...this.siteSlice(p, a, today, null),
    }));
    return { ok: true, person: { id: p.id, name: p.name, first: firstName(p.name), str_cleaner_id: p.str_cleaner_id || '' }, pin_set: !!p.pin_hash, sites };
  }

  // ── Checklist, visits and photos (Phase 1b part 2) ──
  vid(siteId, date, personId) { return 'v|' + siteId + '|' + date + '|' + personId; }
  visitRow(id) { return this.one('SELECT * FROM visits WHERE id = ?', id); }
  visitPublic(v) {
    if (!v) return null;
    return { id: v.id, kind: v.kind, date: v.date, rating: v.rating == null ? null : Number(v.rating), damage: !!v.damage, damage_note: v.damage_note || '', report_at: v.report_at || null,
      photos: parseArr(v.photos).length, areas_done: parseArr(v.areas_done), deep_area_id: v.deep_area_id || '', deep_done_at: v.deep_done_at || null };
  }
  // The row for this person at this place today; made on first need, never twice. A known kind (turnover / work_day) replaces a placeholder 'other'.
  ensureVisit(personId, siteId, date, kind, now) {
    const id = this.vid(siteId, date, personId);
    this.run("INSERT OR IGNORE INTO visits (id, site_id, person_id, date, kind, damage, photos, areas_done, damage_texted, created, updated) VALUES (?, ?, ?, ?, ?, 0, '[]', '[]', 0, ?, ?)", id, siteId, personId, date, kind || 'other', now, now);
    if (kind && kind !== 'other') this.run("UPDATE visits SET kind = ? WHERE id = ? AND (kind IS NULL OR kind = 'other')", kind, id);
    return this.visitRow(id);
  }
  // A person only ever acts on a place they are assigned to; this is re-checked on every call from the link, never from the page.
  assigned(personId, siteId) {
    const p = this.person(personId); if (!p || !p.active) this.fail('bad_link', 'This link is not valid any more. Ask Brett for a new one.', 404);
    const a = this.one('SELECT a.site_id, a.role, a.code_access, s.name, s.short, s.str_property, s.work_day_note, s.deep_people FROM assignments a JOIN sites s ON s.id = a.site_id WHERE a.person_id = ? AND a.site_id = ? AND s.active = 1', personId, siteId);
    if (!a) this.fail('not_assigned', 'You are not set up for this place.', 404);
    return { p, a };
  }
  siteInfo(personId, siteId) { const { a } = this.assigned(personId, siteId); return { ok: true, role: a.role, str_property: a.str_property || '', name: a.name }; }
  deepEligible(a, personId) { return parseArr(a.deep_people).map(String).includes(String(personId)); }
  // Everything the Today tab needs for one place: the areas, this person's tasks (due flags computed for today), today's deep-clean area, today's visit.
  siteSlice(p, a, today, plan) {
    const siteId = a.site_id, role = a.role;
    const areas = this.q('SELECT id, name, sort, deep_clean, priority, last_deep_clean, last_deep_by, active FROM areas WHERE site_id = ? AND active = 1 ORDER BY sort, name', siteId);
    const live = new Set(areas.map(x => x.id));
    const all = this.q('SELECT * FROM tasks WHERE site_id = ? AND active = 1 ORDER BY sort, text', siteId).filter(t => live.has(t.area_id));
    const items = this.q('SELECT id, name, restock, active FROM items WHERE site_id = ? AND active = 1 ORDER BY sort, name', siteId);
    const tasks = all.filter(t => taskForPerson(t, role, p.id)).map(t => ({ id: t.id, area_id: t.area_id, text: t.text, description: t.description || '', cadence_days: t.cadence_days == null ? null : Number(t.cadence_days), item_id: t.item_id || '',
      last_done: t.last_done || null, last_done_by: t.last_done_by || '', due: taskDue(t, today) }));
    const elig = this.deepEligible(a, p.id), vt = this.visitPublic(this.visitRow(this.vid(siteId, today, p.id)));
    let deep = null;
    if (plan && plan.visit && elig) {
      if (vt && vt.deep_done_at && vt.deep_area_id) { const ar = areas.find(x => x.id === vt.deep_area_id); deep = { area_id: vt.deep_area_id, name: ar ? ar.name : '', optional: false, done: true, done_at: vt.deep_done_at, date: today }; }
      else {
        const pk = pickDeepArea({ areas, visitDate: plan.visit.date, eligible: true, sameDay: plan.layout === 'turnover' && !!plan.visit.next_arrival && plan.visit.next_arrival === plan.visit.date });
        if (pk) deep = { area_id: pk.area.id, name: pk.area.name, optional: pk.optional, done: false, done_at: null, date: plan.visit.date };
      }
    }
    return { areas: areas.map(x => ({ id: x.id, name: x.name, deep_clean: !!x.deep_clean, priority: !!x.priority, last_deep_clean: x.last_deep_clean || null })), tasks, deep_eligible: elig, deep, visit_id: this.vid(siteId, today, p.id), visit_today: vt,
      restock_lines: restockLines(items, all) };
  }
  slices(personId, today, plans) {
    const p = this.person(personId); if (!p || !p.active) this.fail('bad_link', 'This link is not valid any more. Ask Brett for a new one.', 404);
    today = validDate(today) ? today : etDate(Date.now());
    const out = {};
    this.q('SELECT a.site_id, a.role, s.deep_people FROM assignments a JOIN sites s ON s.id = a.site_id WHERE a.person_id = ? AND s.active = 1', personId).forEach(a => { out[a.site_id] = this.siteSlice(p, a, today, plans && plans[a.site_id]); });
    return { ok: true, slices: out };
  }
  cleanPlan(plan) {   // the Worker computed this from the cleaning schedule; the page never sends it
    const pl = plan && typeof plan === 'object' ? plan : {}, v = pl.visit && typeof pl.visit === 'object' ? pl.visit : null;
    return { layout: ['turnover', 'work_day', 'unknown', 'none'].includes(pl.layout) ? pl.layout : 'none', visit: v ? { date: validDate(v.date) ? v.date : '', kind: clip(v.kind, 20), next_arrival: validDate(v.next_arrival) ? v.next_arrival : '' } : null };
  }
  visit(personId, siteId, b) {
    const now = Date.now(), action = String(b.action || ''), { p, a } = this.assigned(personId, siteId);
    const today = validDate(b.today) ? b.today : etDate(now), plan = this.cleanPlan(b.plan), first = firstName(p.name) || 'Someone';
    const kindToday = plan.visit && plan.visit.date === today && plan.layout === 'turnover' ? 'turnover' : (plan.visit && plan.visit.date === today && plan.layout === 'work_day' ? 'work_day' : 'other');
    const done = (extra) => Object.assign({ ok: true, site: this.siteSlice(p, a, today, plan) }, extra || {});
    if (action === 'alert-undo-damage') {
      const v = this.visitRow(String(b.visit_id || '')); if (!v || v.person_id !== p.id) this.fail('not_found', 'Visit not found.', 404);
      this.tx(() => {
        this.run('UPDATE visits SET damage_texted = 0, updated = ? WHERE id = ?', now, v.id);
        // The 6 PM line must not say "texted" when the text did not go out. If the line already went out in an email, a new line says so.
        const ev = this.one("SELECT id FROM events WHERE kind = 'visit_report' AND summarized = 0 AND site_id = ? AND person_id = ? AND text LIKE '%Damage (texted):%' ORDER BY id DESC LIMIT 1", v.site_id, p.id);
        if (ev) this.run("UPDATE events SET text = replace(text, 'Damage (texted):', 'Damage (TEXT FAILED):') WHERE id = ?", ev.id);
        else this.event('page_error', { site_id: v.site_id, person_id: p.id, text: 'The damage text to Brett from ' + first + ' at ' + a.name + ' did NOT go out. Check the visit report in crew admin.' });
      });
      return done();
    }
    if (action === 'report') {
      if (!(plan.layout === 'turnover' && plan.visit && plan.visit.date === today)) this.fail('not_turnover_today', 'The guest report is only for turnover days.', 409);
      const rating = Number(b.rating);
      if (!Number.isInteger(rating) || rating < 1 || rating > 5) this.fail('bad_value', 'Pick a number from 1 (very messy) to 5 (spotless).');
      if (typeof b.damage !== 'boolean') this.fail('bad_value', 'Say Yes or No for damage.');
      const note = b.damage ? clip(b.damage_note, 600) : '';
      if (b.damage && note.length < 3) this.fail('bad_value', 'Say what was damaged, in a few words.');
      let alert = null;
      this.tx(() => {
        const ex = this.ensureVisit(p.id, siteId, today, 'turnover', now), n = parseArr(ex.photos).length;
        const firstDamage = b.damage && !ex.damage_texted, changed = ex.rating == null || Number(ex.rating) !== rating || !!ex.damage !== b.damage || String(ex.damage_note || '') !== note;
        this.run("UPDATE visits SET kind = 'turnover', rating = ?, damage = ?, damage_note = ?, report_at = ?, damage_texted = ?, updated = ? WHERE id = ?", rating, b.damage ? 1 : 0, note, now, (b.damage ? 1 : (ex.damage_texted ? 1 : 0)), now, ex.id);
        if (changed) {
          this.event('visit_report', { site_id: siteId, person_id: p.id, text: first + ' rated the guest condition ' + rating + '/5 at ' + a.name + '.' + (b.damage ? ' Damage' + (firstDamage ? ' (texted)' : ' (texted earlier)') + ': ' + note : '') });
          if (rating <= 2 && !b.damage) this.event('visit_low', { site_id: siteId, person_id: p.id, text: 'Guests left ' + a.name + ' messy: ' + first + ' rated it ' + rating + '/5.' });
        }
        if (firstDamage) alert = { visit_id: ex.id, text: 'Damage reported at ' + a.name + ' by ' + first + ': ' + note + ' (' + n + (n === 1 ? ' photo' : ' photos') + ' so far).' };
      });
      return done({ visit: this.visitPublic(this.visitRow(this.vid(siteId, today, p.id))), damage_alert: alert });
    }
    if (action === 'area_done') {
      const area = this.one('SELECT * FROM areas WHERE id = ? AND site_id = ? AND active = 1', String(b.area_id || ''), siteId); if (!area) this.fail('not_found', 'That area is not on the list any more. Pull down to refresh.', 404);
      const deep = b.deep === true;
      if (deep && !this.deepEligible(a, p.id)) this.fail('not_deep_eligible', 'The deep clean is not on your list at this place.', 403);
      if (deep && !area.deep_clean) this.fail('bad_value', area.name + ' is not a deep-clean area.');
      this.tx(() => {
        const v = this.ensureVisit(p.id, siteId, today, kindToday, now), list = parseArr(v.areas_done);
        if (list.some(x => x.area_id === area.id && !!x.deep === deep)) return;   // a second tap changes nothing
        if (deep && v.deep_done_at && v.deep_area_id && v.deep_area_id !== area.id) this.fail('deep_already_done', 'You already finished a deep clean today.', 409);
        const tasks = this.q('SELECT * FROM tasks WHERE area_id = ? AND site_id = ? AND active = 1', area.id, siteId).filter(t => taskForPerson(t, a.role, p.id));
        tasks.filter(t => deep ? isRecurring(t) : !isRecurring(t)).forEach(t => this.run('UPDATE tasks SET last_done = ?, last_done_by = ?, updated = ? WHERE id = ?', now, first, now, t.id));
        list.push({ area_id: area.id, at: now, deep: deep ? 1 : 0 });
        if (deep) {
          this.run('UPDATE areas SET last_deep_clean = ?, last_deep_by = ?, updated = ? WHERE id = ?', now, p.name || first, now, area.id);
          this.run('UPDATE visits SET areas_done = ?, deep_area_id = ?, deep_done_at = ?, updated = ? WHERE id = ?', JSON.stringify(list), area.id, now, now, v.id);
          this.event('deep_done', { site_id: siteId, person_id: p.id, text: first + ' finished the deep clean of ' + area.name + ' at ' + a.name + '.' });
        } else this.run('UPDATE visits SET areas_done = ?, updated = ? WHERE id = ?', JSON.stringify(list), now, v.id);
      });
      return done({ visit: this.visitPublic(this.visitRow(this.vid(siteId, today, p.id))) });
    }
    if (action === 'task_done') {
      const t = this.one('SELECT t.* FROM tasks t JOIN areas ar ON ar.id = t.area_id AND ar.active = 1 WHERE t.id = ? AND t.site_id = ? AND t.active = 1', String(b.task_id || ''), siteId);
      if (!t) this.fail('not_found', 'That task is not on the list any more. Pull down to refresh.', 404);
      if (!isRecurring(t)) this.fail('not_recurring', 'That task is part of the every-visit checklist: use Area done.', 400);
      if (!taskForPerson(t, a.role, p.id)) this.fail('not_for_you', 'That task is not on your list.', 403);
      if (!(t.last_done && etDate(t.last_done) === etDate(now))) this.run('UPDATE tasks SET last_done = ?, last_done_by = ?, updated = ? WHERE id = ?', now, first, now, t.id);
      return done();
    }
    return this.fail('bad_value', 'Unknown visit action.');
  }
  // Photos: the page uploads straight to Drive; these three calls only keep the record straight (intent before the bytes, attach after, each repeatable).
  cleanRowId(v) { const s = String(v || ''); if (!/^[A-Za-z0-9_-]{8,80}$/.test(s)) this.fail('bad_value', 'The photo id was not valid.'); return s; }
  // A photo belongs to this person's own visit at this site, dated today or up to 3 days back: the phone keeps photos and sends them when it has signal
  // again (the cabin's signal is weak), which can be after midnight. Returns the visit date. A refusal is 403 with code
  // *_scope_denied, which the queue treats as final (reported), not as a sign-in problem.
  photoGuard(p, a, siteId, visitId, today) {
    const m = /^v\|([^|]+)\|(\d{4}-\d{2}-\d{2})\|([^|]+)$/.exec(String(visitId || ''));
    const age = m && validDate(m[2]) ? dayNum(today) - dayNum(m[2]) : -1;
    if (!m || m[1] !== siteId || m[3] !== p.id || !(age >= 0 && age <= 3)) { const e = new Error('That photo is not for one of your visits here in the last 3 days.'); e.code = 'visit_scope_denied'; e.status = 403; throw e; }
    return m[2];
  }
  photoIntent(personId, siteId, b) {
    const now = Date.now(), { p, a } = this.assigned(personId, siteId), today = validDate(b.today) ? b.today : etDate(now), rid = this.cleanRowId(b.client_row_id);
    const vdate = this.photoGuard(p, a, siteId, b.visit_id, today);
    const ex = this.one('SELECT * FROM upload_rows WHERE client_row_id = ?', rid);
    if (ex) { if (ex.person_id !== p.id || ex.visit_id !== String(b.visit_id)) { const e = new Error('That photo id belongs to someone else.'); e.code = 'visit_scope_denied'; e.status = 403; throw e; } return { ok: true, success: true, intent_id: rid, status: ex.state === 'attached' ? 'attached' : 'pending', already: true }; }
    if (Number(this.one('SELECT COUNT(*) n FROM upload_rows WHERE visit_id = ?', b.visit_id).n) >= 60) this.fail('too_many_photos', 'That is the most photos one visit can hold (60).', 409);
    this.tx(() => {
      this.ensureVisit(p.id, siteId, vdate, 'other', now);
      this.run("INSERT INTO upload_rows (client_row_id, visit_id, person_id, file_name, state, file_id, created, updated) VALUES (?, ?, ?, ?, 'intent', '', ?, ?)", rid, b.visit_id, p.id, clip(b.file_name, 120), now, now);
    });
    return { ok: true, success: true, intent_id: rid, status: 'pending' };
  }
  // Next number for "<date> <first name> <n>.jpg": one counter per visit, so two photos never share a name.
  photoName(personId, siteId, b) {
    const now = Date.now(), { p, a } = this.assigned(personId, siteId), today = validDate(b.today) ? b.today : etDate(now);
    const vdate = this.photoGuard(p, a, siteId, b.visit_id, today);
    const k = 'pn|' + b.visit_id, n = Number((this.one('SELECT v FROM kv WHERE k = ?', k) || {}).v || 0) + 1;
    this.run('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)', k, String(n));
    return { ok: true, n, date: vdate, first: firstName(p.name) || 'crew', site_name: a.name };
  }
  photoAttach(personId, siteId, b) {
    const now = Date.now(), { p } = this.assigned(personId, siteId), rid = this.cleanRowId(b.client_row_id);
    const fid = String(b.file_id || ''); if (!/^[A-Za-z0-9_-]{10,120}$/.test(fid)) this.fail('bad_value', 'The photo file id was not valid.');
    const row = this.one('SELECT * FROM upload_rows WHERE client_row_id = ?', rid);
    if (!row) this.fail('not_found', 'That photo was never announced. Try the upload again.', 404);
    const v = this.visitRow(row.visit_id);
    if (row.person_id !== p.id || !v || v.site_id !== siteId) { const e = new Error('That photo is not for your visit.'); e.code = 'visit_scope_denied'; e.status = 403; throw e; }
    if (row.state === 'attached') return { ok: true, success: true, status: 'attached', already: true };
    this.tx(() => {
      const list = parseArr(v.photos); list.push({ file_id: fid, at: now });
      this.run('UPDATE visits SET photos = ?, updated = ? WHERE id = ?', JSON.stringify(list), now, v.id);
      this.run("UPDATE upload_rows SET state = 'attached', file_id = ?, updated = ? WHERE client_row_id = ?", fid, now, rid);
    });
    return { ok: true, success: true, status: 'attached' };
  }

  async setPin(personId, pin) {
    const p = this.person(personId); if (!p || !p.active) this.fail('bad_link', 'This link is not valid any more.', 404);
    if (p.pin_hash) this.fail('pin_exists', 'You already have a PIN. If you forgot it, text Brett to reset it.', 409);
    if (!validPin(pin)) this.fail('bad_pin', 'The PIN must be exactly 4 numbers.', 400);
    const salt = randHex(16), h = await pinHash(pin, salt);
    this.run('UPDATE people SET pin_hash = ?, pin_salt = ?, pin_fails = 0, pin_lock_until = 0, updated = ? WHERE id = ?', h, salt, Date.now(), personId);
    this.event('pin_set', { person_id: personId, text: (p.name || 'Someone') + ' set their PIN on the crew page.' });
    return { ok: true };
  }

  async codes(personId, siteId, pin, scheduledToday) {
    const now = Date.now(), p = this.person(personId); if (!p || !p.active) this.fail('bad_link', 'This link is not valid any more.', 404);
    const a = this.one('SELECT a.code_access, s.name FROM assignments a JOIN sites s ON s.id = a.site_id WHERE a.person_id = ? AND a.site_id = ? AND s.active = 1', personId, siteId);
    const deny = (reason, msg, status) => {
      this.run('INSERT INTO code_views (at, person_id, site_id, ok, reason) VALUES (?, ?, ?, 0, ?)', now, personId, siteId, reason);
      return { ok: false, error: reason, message: msg, status: status || 403 };
    };
    if (!a) return deny('not_assigned', 'You are not set up for this place.', 404);
    if (p.codes_off) return deny('switched_off', 'Codes are switched off for you. Text Brett if you need them.');
    const allowed = codeAllowed(a.code_access, scheduledToday);
    if (!allowed.ok) {
      const r = deny(allowed.reason, allowed.reason === 'not_scheduled' ? 'Codes show on the days you are scheduled to clean here.' : 'Codes are not available to you for this place. Text Brett if you need one.');
      if (allowed.reason === 'not_scheduled') this.event('code_denied', { site_id: siteId, person_id: personId, text: (p.name || 'Someone') + ' tried to open codes for ' + a.name + ' on a day they are not scheduled.' });
      return r;
    }
    if (!p.pin_hash) return deny('pin_not_set', 'Make your 4-number PIN first.', 409);
    if (Number(p.pin_lock_until) > now) return deny('pin_locked', 'Too many wrong PINs. Try again in ' + Math.ceil((Number(p.pin_lock_until) - now) / 60000) + ' minutes, or text Brett.', 429);
    if (!validPin(pin) || !ctEq(await pinHash(pin, p.pin_salt), p.pin_hash)) {
      const fails = Number(p.pin_fails || 0) + 1, lock = fails >= PIN_MAX_FAILS;
      this.run('UPDATE people SET pin_fails = ?, pin_lock_until = ? WHERE id = ?', lock ? 0 : fails, lock ? now + PIN_LOCK_MINUTES * 60000 : 0, personId);
      if (lock) { this.event('pin_locked', { site_id: siteId, person_id: personId, text: (p.name || 'Someone') + ' typed a wrong PIN ' + PIN_MAX_FAILS + ' times; codes are locked for ' + PIN_LOCK_MINUTES + ' minutes.' }); return deny('pin_locked', 'Too many wrong PINs. Codes are locked for ' + PIN_LOCK_MINUTES + ' minutes. Text Brett if you need in now.', 429); }
      return deny('bad_pin', 'That PIN is not right. ' + (PIN_MAX_FAILS - fails) + ' tries left.', 401);
    }
    this.run('UPDATE people SET pin_fails = 0, pin_lock_until = 0 WHERE id = ?', personId);
    const codes = this.q("SELECT l.id, l.name, c.code FROM locations l JOIN codes c ON c.location_id = l.id WHERE l.site_id = ? AND l.active = 1 AND l.has_code = 1 AND c.code IS NOT NULL AND c.code != '' ORDER BY l.sort, l.name", siteId);
    this.run('INSERT INTO code_views (at, person_id, site_id, ok, reason) VALUES (?, ?, ?, 1, ?)', now, personId, siteId, 'shown');
    this.event('code_view', { site_id: siteId, person_id: personId, text: (p.name || 'Someone') + ' opened the codes for ' + a.name + '.' });
    return { ok: true, codes: codes.map(c => ({ location_id: c.id, name: c.name, code: c.code })) };
  }

  // ── admin: called by the Worker after the Hub auth gate ──
  async admin(op, b) {
    const now = Date.now();
    if (op === 'state') return this.adminState();
    if (op === 'site/save') {
      const name = clip(b.name, 80); if (!name) this.fail('bad_value', 'A site needs a name.');
      const id = b.id ? String(b.id) : newId('site'), ex = this.site(id), strp = clip(b.str_property, 60);
      if (b.id && !ex) this.fail('not_found', 'Site not found.', 404);
      if (strp && this.one('SELECT id FROM sites WHERE str_property = ? AND id != ?', strp, id)) this.fail('bad_value', 'Another site is already linked to that cleaning schedule.');
      const wdn = clip(b.work_day_note, 2000);
      const shop = b.shop_list === undefined && ex ? (ex.shop_list || '') : clip(b.shop_list, 60);   // the Tasks-app list red items go to (blank = <short name> Shopping)
      // Who carries the deep-clean area on their visits (Pack 14: only Gina at the cabin). Blank = leave as it is; only people assigned to this place can be on it.
      let deepPeople = ex ? (ex.deep_people || '[]') : '[]';
      if (b.deep_people !== undefined) {
        const ids = [...new Set((Array.isArray(b.deep_people) ? b.deep_people : []).map(x => String(x)))];
        const ok = new Set(this.q('SELECT person_id FROM assignments WHERE site_id = ?', id).map(r => r.person_id));
        const bad = ids.find(x => !ok.has(x)); if (bad) this.fail('bad_value', 'Only people assigned to this place can do its deep clean.');
        deepPeople = JSON.stringify(ids);
      }
      if (ex) this.run('UPDATE sites SET name = ?, short = ?, str_property = ?, work_day_note = ?, shop_list = ?, deep_people = ?, active = ?, sort = ?, updated = ? WHERE id = ?', name, clip(b.short, 30) || name, strp || null, wdn, shop, deepPeople, b.active === false ? 0 : 1, Number(b.sort) || 0, now, id);
      else this.run('INSERT INTO sites (id, name, short, str_property, work_day_note, shop_list, deep_people, active, sort, created, updated) VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?)', id, name, clip(b.short, 30) || name, strp || null, wdn, shop, deepPeople, Number(b.sort) || 0, now, now);
      this.event('admin_change', { site_id: id, text: (ex ? 'Site updated: ' : 'New site: ') + name });
      return { ok: true, id, state: this.adminState() };
    }
    if (op === 'person/save') {
      const name = clip(b.name, 80); if (!name) this.fail('bad_value', 'A person needs a name.');
      const strId = clip(b.str_cleaner_id, 40), id = b.id ? String(b.id) : newId('per'), ex = this.person(id);
      if (b.id && !ex) this.fail('not_found', 'Person not found.', 404);
      if (strId && this.one('SELECT id FROM people WHERE str_cleaner_id = ? AND id != ?', strId, id)) this.fail('bad_value', 'That cleaner is already linked to another person.');
      let token = null;
      if (ex) {
        const changedLink = (ex.str_cleaner_id || '') !== strId;
        this.run('UPDATE people SET name = ?, phone = ?, str_cleaner_id = ?, active = ?, token_hash = CASE WHEN ? THEN NULL ELSE token_hash END, updated = ? WHERE id = ?', name, clip(b.phone, 30), strId || null, b.active === false ? 0 : 1, changedLink ? 1 : 0, now, id);
      } else {
        // Cleaners use their existing cleaning-schedule link; helpers and inspectors get a new link of their own (shown to Brett once).
        let hash = null; if (!strId) { token = crewNewToken(); hash = await crewSha256(token); }
        this.run('INSERT INTO people (id, name, phone, str_cleaner_id, token_hash, active, created, updated) VALUES (?, ?, ?, ?, ?, 1, ?, ?)', id, name, clip(b.phone, 30), strId || null, hash, now, now);
      }
      this.event('admin_change', { person_id: id, text: (ex ? 'Person updated: ' : 'New person: ') + name });
      return { ok: true, id, token, state: this.adminState() };
    }
    if (op === 'person/new-link') {
      const p = this.person(String(b.id || '')); if (!p) this.fail('not_found', 'Person not found.', 404);
      if (p.str_cleaner_id) this.fail('bad_value', 'Cleaners use their cleaning-schedule link. Make a new one on the cleaning board.');
      const token = crewNewToken(); this.run('UPDATE people SET token_hash = ?, updated = ? WHERE id = ?', await crewSha256(token), now, p.id);
      this.event('admin_change', { person_id: p.id, text: 'New crew link made for ' + p.name + ' (the old link stopped working).' });
      return { ok: true, token, state: this.adminState() };
    }
    if (op === 'person/flags') {
      const p = this.person(String(b.id || '')); if (!p) this.fail('not_found', 'Person not found.', 404);
      const sets = [], vals = [], said = [];
      if (typeof b.crew_page_on === 'boolean') { sets.push('crew_page_on = ?'); vals.push(b.crew_page_on ? 1 : 0); said.push(b.crew_page_on ? 'moved to the crew page' : 'moved back to the old cleaning page'); }
      if (typeof b.codes_off === 'boolean') { sets.push('codes_off = ?'); vals.push(b.codes_off ? 1 : 0); said.push(b.codes_off ? 'codes switched OFF' : 'codes switched back on'); }
      if (!sets.length) this.fail('bad_value', 'Nothing to change.');
      this.run('UPDATE people SET ' + sets.join(', ') + ', updated = ? WHERE id = ?', ...vals, now, p.id);
      this.event('admin_change', { person_id: p.id, text: p.name + ': ' + said.join(', ') + '.' });
      return { ok: true, state: this.adminState() };
    }
    if (op === 'pin/reset') {
      const p = this.person(String(b.id || '')); if (!p) this.fail('not_found', 'Person not found.', 404);
      this.run('UPDATE people SET pin_hash = NULL, pin_salt = NULL, pin_fails = 0, pin_lock_until = 0, updated = ? WHERE id = ?', now, p.id);
      this.event('admin_change', { person_id: p.id, text: p.name + "'s PIN was cleared; they make a new one next time they open codes." });
      return { ok: true, state: this.adminState() };
    }
    if (op === 'assign/save') {
      const p = this.person(String(b.person_id || '')), s = this.site(String(b.site_id || ''));
      if (!p || !s) this.fail('not_found', 'Person or site not found.', 404);
      if (!CREW_ROLES.includes(b.role)) this.fail('bad_value', 'Role must be cleaner, helper or inspector.');
      if (!CODE_ACCESS.includes(b.code_access)) this.fail('bad_value', 'Code access must be always, scheduled or never.');
      if (b.code_access === 'scheduled' && !p.str_cleaner_id) this.fail('bad_value', '"Only on scheduled dates" needs a person linked to the cleaning schedule.');
      if (b.role === 'cleaner' && !p.str_cleaner_id) this.fail('bad_value', 'A cleaner must be linked to their cleaning-schedule entry first.');
      this.run('INSERT INTO assignments (person_id, site_id, role, code_access, created) VALUES (?, ?, ?, ?, ?) ON CONFLICT(person_id, site_id) DO UPDATE SET role = excluded.role, code_access = excluded.code_access', p.id, s.id, b.role, b.code_access, now);
      this.event('admin_change', { person_id: p.id, site_id: s.id, text: p.name + ' at ' + s.name + ': ' + b.role + ', codes ' + b.code_access + '.' });
      return { ok: true, state: this.adminState() };
    }
    if (op === 'assign/remove') {
      this.run('DELETE FROM assignments WHERE person_id = ? AND site_id = ?', String(b.person_id || ''), String(b.site_id || ''));
      return { ok: true, state: this.adminState() };
    }
    if (op === 'location/save') {
      const s = this.site(String(b.site_id || '')); if (!s) this.fail('not_found', 'Site not found.', 404);
      const name = clip(b.name, 80); if (!name) this.fail('bad_value', 'A location needs a name.');
      const kind = LOCATION_KINDS.includes(b.kind) ? b.kind : 'other', id = b.id ? String(b.id) : newId('loc'), ex = this.one('SELECT id FROM locations WHERE id = ?', id);
      if (b.id && !ex) this.fail('not_found', 'Location not found.', 404);
      const photo = clip(b.photo_url, 500); if (photo && !/^https:\/\//.test(photo)) this.fail('bad_value', 'The photo link must start with https://');
      if (ex) this.run('UPDATE locations SET name = ?, kind = ?, contents = ?, photo_url = ?, sort = ?, has_code = ?, active = ?, updated = ? WHERE id = ?', name, kind, clip(b.contents, 1500), photo, Number(b.sort) || 0, b.has_code ? 1 : 0, b.active === false ? 0 : 1, now, id);
      else this.run('INSERT INTO locations (id, site_id, name, kind, contents, photo_url, sort, has_code, active, created, updated) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)', id, s.id, name, kind, clip(b.contents, 1500), photo, Number(b.sort) || 0, b.has_code ? 1 : 0, now, now);
      return { ok: true, id, state: this.adminState() };
    }
    if (op === 'location/bulk') {   // one per line: Name | kind | contents   (the Drive box sheet pasted in once)
      const s = this.site(String(b.site_id || '')); if (!s) this.fail('not_found', 'Site not found.', 404);
      const lines = String(b.text || '').split(/\r?\n/).map(l => l.trim()).filter(Boolean); if (!lines.length || lines.length > 200) this.fail('bad_value', 'Paste between 1 and 200 lines.');
      const rows = lines.map((l, i) => { const [name, kind, ...rest] = l.split('|').map(x => x.trim()); return { name: clip(name, 80), kind: LOCATION_KINDS.includes(kind) ? kind : 'other', contents: clip(rest.join(' | '), 1500), sort: i + 1 }; });
      const bad = rows.find(r => !r.name); if (bad) this.fail('bad_value', 'Every line needs a name before the first |.');
      let added = 0, updated = 0;
      this.tx(() => rows.forEach(r => {
        const ex = this.one('SELECT id FROM locations WHERE site_id = ? AND lower(name) = lower(?)', s.id, r.name);
        if (ex) { this.run('UPDATE locations SET kind = ?, contents = ?, sort = ?, active = 1, updated = ? WHERE id = ?', r.kind, r.contents, r.sort, now, ex.id); updated++; }
        else { this.run("INSERT INTO locations (id, site_id, name, kind, contents, photo_url, sort, has_code, active, created, updated) VALUES (?, ?, ?, ?, ?, '', ?, 0, 1, ?, ?)", newId('loc'), s.id, r.name, r.kind, r.contents, r.sort, now, now); added++; }
      }));
      return { ok: true, added, updated, state: this.adminState() };
    }
    if (op === 'code/save') {   // write-only: the admin screen never reads a code back
      const l = this.one('SELECT id, site_id, name FROM locations WHERE id = ?', String(b.location_id || '')); if (!l) this.fail('not_found', 'Location not found.', 404);
      const code = clip(b.code, 60);
      if (code) { this.run('INSERT INTO codes (location_id, code, hub_ref, updated) VALUES (?, ?, ?, ?) ON CONFLICT(location_id) DO UPDATE SET code = excluded.code, updated = excluded.updated', l.id, code, clip(b.hub_ref, 120) || null, now); this.run('UPDATE locations SET has_code = 1, updated = ? WHERE id = ?', now, l.id); }
      else { this.run('DELETE FROM codes WHERE location_id = ?', l.id); this.run('UPDATE locations SET has_code = 0, updated = ? WHERE id = ?', now, l.id); }
      this.event('admin_change', { site_id: l.site_id, text: 'Code ' + (code ? 'set' : 'removed') + ' for ' + l.name + '.' });
      return { ok: true, state: this.adminState() };
    }
    if (op === 'item/save') {
      const st = this.site(String(b.site_id || '')); if (!st) this.fail('not_found', 'Site not found.', 404);
      const r = this.saveItem(b, st.id, now);
      return { ok: true, id: r.id, alert: r.alert ? { item_id: r.id, text: 'Crew stock: ' + clip(b.name, 80) + ' at ' + st.name + ' is now at its reorder level after a limits change.' } : null, state: this.adminState() };
    }
    if (op === 'item/bulk') {   // Claude's seeding and Brett's paste: [{ name, ..., backup: 'location name', overstock: 'location name' }]. Same name = update.
      const st = this.site(String(b.site_id || '')); if (!st) this.fail('not_found', 'Site not found.', 404);
      const list = Array.isArray(b.items) ? b.items : []; if (!list.length || list.length > 300) this.fail('bad_value', 'Send between 1 and 300 items.');
      const locId = (name, label, item) => { if (!name) return ''; const l = this.one('SELECT id FROM locations WHERE site_id = ? AND lower(name) = lower(?)', st.id, String(name).trim()); if (!l) this.fail('bad_value', label + ' "' + name + '" for ' + item + ' is not a spot at ' + st.name + '. Add the spot first.'); return l.id; };
      let added = 0, updated = 0;
      this.tx(() => list.forEach((x, i) => {
        const ex = this.one('SELECT id FROM items WHERE site_id = ? AND lower(name) = lower(?)', st.id, clip(x && x.name, 80));
        const body = Object.assign({}, x, { id: ex ? ex.id : '', sort: x.sort != null ? x.sort : i + 1, backup_location_id: x.backup_location_id || locId(x.backup, 'The backup spot', x.name), overstock_location_id: x.overstock_location_id || locId(x.overstock, 'The overstock spot', x.name) });
        this.saveItem(body, st.id, now); if (ex) updated++; else added++;
      }));
      this.event('admin_change', { site_id: st.id, text: 'Stock list for ' + st.name + ': ' + added + ' added, ' + updated + ' updated.' });
      return { ok: true, added, updated, state: this.adminState() };
    }
    if (op === 'item/count') {   // Brett's own count, e.g. after an order arrives
      const it = this.one('SELECT * FROM items WHERE id = ?', String(b.id || '')); if (!it) this.fail('not_found', 'Item not found.', 404);
      const r = this.setCount(it, this.cleanCount(it, b.value), 'brett', 'admin_count', now);
      return { ok: true, alert: r.alert ? { item_id: it.id, text: 'Crew stock: ' + it.name + ' is at its reorder level.' } : null, state: this.adminState() };
    }
    if (op === 'area/save') {
      const st = this.site(String(b.site_id || '')); if (!st) this.fail('not_found', 'Place not found.', 404);
      const id = this.saveArea(b, st, now);
      return { ok: true, id, state: this.adminState() };
    }
    if (op === 'task/save') {
      const st = this.site(String(b.site_id || '')); if (!st) this.fail('not_found', 'Place not found.', 404);
      const id = this.saveTask(b, st, now);
      return { ok: true, id, state: this.adminState() };
    }
    if (op === 'area/set-deep' || op === 'task/set-done') {   // Brett fixes "last done" by hand (Dec 17: every list editable by him). Blank date = never done.
      const isArea = op === 'area/set-deep', row = this.one('SELECT * FROM ' + (isArea ? 'areas' : 'tasks') + ' WHERE id = ?', String(b.id || '')); if (!row) this.fail('not_found', (isArea ? 'Area' : 'Task') + ' not found.', 404);
      const date = String(b.date || '').trim(); if (date && !validDate(date)) this.fail('bad_value', 'Pick a real date.');
      if (date && date > etDate(now)) this.fail('bad_value', 'A last-done date cannot be in the future.');
      const ms = date ? dateToMs(date) : null;
      if (isArea) this.run('UPDATE areas SET last_deep_clean = ?, last_deep_by = ?, updated = ? WHERE id = ?', ms, date ? 'Brett (by hand)' : null, now, row.id);
      else this.run('UPDATE tasks SET last_done = ?, last_done_by = ?, updated = ? WHERE id = ?', ms, date ? 'Brett (by hand)' : null, now, row.id);
      this.event('admin_change', { site_id: row.site_id, text: (isArea ? 'Deep clean date for ' + row.name : 'Last done for "' + clip(row.text, 60) + '"') + ' set to ' + (date || 'never') + ' by hand.' });
      return { ok: true, state: this.adminState() };
    }
    if (op === 'checklist/bulk') return this.checklistBulk(b, now);
    if (op === 'views') return { ok: true, views: this.q('SELECT v.at, v.ok, v.reason, p.name person, s.name site FROM code_views v LEFT JOIN people p ON p.id = v.person_id LEFT JOIN sites s ON s.id = v.site_id ORDER BY v.at DESC LIMIT 200') };
    return this.fail('unknown_route', 'Unknown crew admin route.', 404);
  }
  saveArea(b, st, now) {
    const name = clip(b.name, 60); if (!name) this.fail('bad_value', 'An area needs a name.');
    const id = b.id ? String(b.id) : newId('area'), ex = this.one('SELECT * FROM areas WHERE id = ?', id);
    if (b.id && !ex) this.fail('not_found', 'Area not found.', 404);
    if (ex && ex.site_id !== st.id) this.fail('bad_value', 'That area belongs to another place.');
    if (this.one('SELECT id FROM areas WHERE site_id = ? AND lower(name) = lower(?) AND id != ?', st.id, name, id)) this.fail('bad_value', 'There is already an area called "' + name + '" at ' + st.name + '.');
    const f = { sort: Number(b.sort) || 0, deep_clean: b.deep_clean ? 1 : 0, priority: b.priority ? 1 : 0, active: b.active === false ? 0 : 1 };
    if (ex) this.run('UPDATE areas SET name = ?, sort = ?, deep_clean = ?, priority = ?, active = ?, updated = ? WHERE id = ?', name, f.sort, f.deep_clean, f.priority, f.active, now, id);
    else this.run('INSERT INTO areas (id, site_id, name, sort, deep_clean, priority, active, created, updated) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)', id, st.id, name, f.sort, f.deep_clean, f.priority, f.active, now, now);
    this.event('admin_change', { site_id: st.id, text: (ex ? 'Area updated: ' : 'New area: ') + name + ' at ' + st.name + '.' });
    return id;
  }
  // Validates one task's fields (shared by task/save and checklist/bulk). itemId is resolved by the caller when it came in as a name.
  taskFields(b, st, area, itemId) {
    const text = clip(b.text, 160); if (!text) this.fail('bad_value', 'A task needs words.');
    let cad = null;
    if (b.cadence_days !== undefined && b.cadence_days !== null && b.cadence_days !== '') { cad = Number(b.cadence_days); if (!Number.isInteger(cad) || cad < 0 || cad > CADENCE_MAX) this.fail('bad_value', '"How often" must be a whole number of days from 0 to ' + CADENCE_MAX + ' (0 or blank = every visit): ' + text + '.'); if (cad === 0) cad = null; }
    const who = b.who === undefined || b.who === null || b.who === '' ? 'anyone' : String(b.who);
    if (!validWho(who)) this.fail('bad_value', '"Who" is not valid for "' + text + '".');
    if (who.startsWith('person:') && !this.one('SELECT person_id FROM assignments WHERE person_id = ? AND site_id = ?', who.slice(7), st.id)) this.fail('bad_value', 'The person for "' + text + '" is not assigned to ' + st.name + '.');
    const never = String(b.never_role || ''); if (never && !CREW_ROLES.includes(never)) this.fail('bad_value', '"Never for" must be one of ' + CREW_ROLES.join(', ') + ' (' + text + ').');
    if (itemId && !this.one('SELECT id FROM items WHERE id = ? AND site_id = ?', itemId, st.id)) this.fail('bad_value', 'The stock item for "' + text + '" is not at ' + st.name + '.');
    return { text, description: clip(b.description, 600), cadence_days: cad, who, never_role: never, item_id: itemId || '' };
  }
  saveTask(b, st, now) {
    const id = b.id ? String(b.id) : newId('task'), ex = this.one('SELECT * FROM tasks WHERE id = ?', id);
    if (b.id && !ex) this.fail('not_found', 'Task not found.', 404);
    if (ex && ex.site_id !== st.id) this.fail('bad_value', 'That task belongs to another place.');
    const area = this.one('SELECT * FROM areas WHERE id = ? AND site_id = ?', String(b.area_id || ''), st.id); if (!area) this.fail('bad_value', 'Pick an area at ' + st.name + ' for this task.');
    const f = this.taskFields(b, st, area, clip(b.item_id, 60)), sort = Number(b.sort) || 0, active = b.active === false ? 0 : 1;
    if (ex) this.run('UPDATE tasks SET area_id = ?, text = ?, description = ?, cadence_days = ?, who = ?, never_role = ?, item_id = ?, sort = ?, active = ?, updated = ? WHERE id = ?', area.id, f.text, f.description, f.cadence_days, f.who, f.never_role, f.item_id, sort, active, now, id);
    else this.run('INSERT INTO tasks (id, site_id, area_id, text, description, cadence_days, who, never_role, item_id, sort, active, created, updated) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', id, st.id, area.id, f.text, f.description, f.cadence_days, f.who, f.never_role, f.item_id, sort, active, now, now);
    this.event('admin_change', { site_id: st.id, text: (ex ? 'Task updated: ' : 'New task: ') + clip(f.text, 80) + ' (' + area.name + ', ' + st.name + ').' });
    return id;
  }
  // Seeding and big edits (Claude's seed file, Brett's paste). Same area name (any case) = update; same task text in the same area = update. Item names are resolved
  // on this place's stock list; a name that does not resolve is reported back (and the task is still saved, with no link), never dropped quietly. Never deletes.
  checklistBulk(b, now) {
    const st = this.site(String(b.site_id || '')); if (!st) this.fail('not_found', 'Place not found.', 404);
    const list = Array.isArray(b.areas) ? b.areas : [];
    const total = list.reduce((n, x) => n + (Array.isArray(x && x.tasks) ? x.tasks.length : 0), 0);
    if (!list.length || list.length > 40 || total > 600) this.fail('bad_value', 'Send between 1 and 40 areas and at most 600 tasks.');
    const out = { added_areas: 0, updated_areas: 0, added_tasks: 0, updated_tasks: 0, unresolved: [] };
    this.tx(() => list.forEach((ar, ai) => {
      const name = clip(ar && ar.name, 60); if (!name) this.fail('bad_value', 'Every area needs a name.');
      const ex = this.one('SELECT * FROM areas WHERE site_id = ? AND lower(name) = lower(?)', st.id, name);
      const has = k => Object.prototype.hasOwnProperty.call(ar, k);
      const areaId = this.saveAreaBulk(ex, st, name, { sort: has('sort') ? Number(ar.sort) || 0 : (ex ? ex.sort : ai + 1), deep_clean: has('deep_clean') ? !!ar.deep_clean : (ex ? !!ex.deep_clean : false), priority: has('priority') ? !!ar.priority : (ex ? !!ex.priority : false) }, now);
      out[ex ? 'updated_areas' : 'added_areas']++;
      (Array.isArray(ar.tasks) ? ar.tasks : []).forEach((tk, ti) => {
        const text = clip(tk && tk.text, 160); if (!text) this.fail('bad_value', 'Every task in ' + name + ' needs words.');
        let itemId = '';
        if (tk.item_name) { const it = this.one('SELECT id FROM items WHERE site_id = ? AND lower(name) = lower(?)', st.id, String(tk.item_name).trim()); if (it) itemId = it.id; else out.unresolved.push({ area: name, task: text, item_name: String(tk.item_name) }); }
        const tex = this.one('SELECT * FROM tasks WHERE area_id = ? AND lower(text) = lower(?)', areaId, text);
        const hasT = k => tex && !Object.prototype.hasOwnProperty.call(tk, k);   // an update keeps whatever the file did not mention
        const f = this.taskFields({ text, description: hasT('description') ? tex.description : tk.description, cadence_days: hasT('cadence_days') ? tex.cadence_days : tk.cadence_days, who: hasT('who') ? tex.who : tk.who, never_role: hasT('never_role') ? tex.never_role : tk.never_role }, st, null, tk.item_name ? itemId : (tex ? tex.item_id : ''));
        if (tex) { this.run('UPDATE tasks SET text = ?, description = ?, cadence_days = ?, who = ?, never_role = ?, item_id = ?, sort = ?, updated = ? WHERE id = ?', f.text, f.description, f.cadence_days, f.who, f.never_role, f.item_id, Object.prototype.hasOwnProperty.call(tk, 'sort') ? Number(tk.sort) || 0 : tex.sort, now, tex.id); out.updated_tasks++; }
        else { this.run('INSERT INTO tasks (id, site_id, area_id, text, description, cadence_days, who, never_role, item_id, sort, active, created, updated) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)', newId('task'), st.id, areaId, f.text, f.description, f.cadence_days, f.who, f.never_role, f.item_id, Object.prototype.hasOwnProperty.call(tk, 'sort') ? Number(tk.sort) || 0 : ti + 1, now, now); out.added_tasks++; }
      });
    }));
    this.event('admin_change', { site_id: st.id, text: 'Checklist for ' + st.name + ': ' + out.added_areas + ' areas added, ' + out.updated_areas + ' updated; ' + out.added_tasks + ' tasks added, ' + out.updated_tasks + ' updated' + (out.unresolved.length ? '; ' + out.unresolved.length + ' stock-item names did not match' : '') + '.' });
    return Object.assign({ ok: true }, out, { state: this.adminState() });
  }
  saveAreaBulk(ex, st, name, f, now) {
    if (ex) { this.run('UPDATE areas SET sort = ?, deep_clean = ?, priority = ?, updated = ? WHERE id = ?', f.sort, f.deep_clean ? 1 : 0, f.priority ? 1 : 0, now, ex.id); return ex.id; }
    const id = newId('area'); this.run('INSERT INTO areas (id, site_id, name, sort, deep_clean, priority, active, created, updated) VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?)', id, st.id, name, f.sort, f.deep_clean ? 1 : 0, f.priority ? 1 : 0, now, now); return id;
  }
  amountText(it) {
    if (it.count == null) return 'not counted yet';
    if (it.kind === 'level') return ({ 1: 'full', 0.5: 'half', 0.25: 'low', 0: 'empty' })[Number(it.count)] || String(it.count);
    return Number(it.count) + (it.unit_label ? ' ' + it.unit_label : '') + ' in backup';
  }
  locName(id) { const l = id ? this.one('SELECT name FROM locations WHERE id = ?', id) : null; return l ? l.name : ''; }
  // What the crew page gets for one item. Store names only (no links, never a price).
  itemPublic(it, now) {
    const st = stockState(it, now), by = it.counted_by ? this.one('SELECT name FROM people WHERE id = ?', it.counted_by) : null;
    return { id: it.id, name: it.name, aliases: it.aliases || '', category: it.category || '', kind: it.kind === 'level' ? 'level' : 'count', unit_label: it.unit_label || '',
      reorder_at: it.reorder_at, full: it.full, critical: !!it.critical, use_spot: it.use_spot || '', restock: it.restock || '', notes: it.notes || '',
      backup_location_id: it.backup_location_id || '', overstock_location_id: it.overstock_location_id || '',
      count: it.count == null ? null : Number(it.count), counted_at: it.counted_at || null, counted_by: by ? firstName(by.name) : (it.counted_by === 'brett' ? 'Brett' : ''),
      state: st.key, red: st.red, stale: st.stale, pct: st.pct, one_more: stockOneMoreUse(it, now) };
  }
  // One count or "refilled from backup" tap. Returns alert when a CRITICAL item just turned red (the Worker texts Brett: physical-world rule).
  setCount(it, next, personId, action, now) {
    const before = it.count == null ? null : Number(it.count), st = stockState(Object.assign({}, it, { count: next, counted_at: now }), now), wasRed = !!it.red;
    const who = personId === 'brett' ? 'Brett' : ((this.person(personId) || {}).name || 'Someone');
    this.tx(() => {
      const keep = action === 'limits';   // new limits only: the count and who counted it stay as they were
      this.run('UPDATE items SET count = ?, counted_at = ?, counted_by = ?, red = ?, red_since = ?, shop_task_id = ?, alerted = ?, updated = ? WHERE id = ?', next, keep ? it.counted_at : now, keep ? it.counted_by : personId, st.red ? 1 : 0, st.red ? (wasRed ? it.red_since : now) : null, st.red ? (it.shop_task_id || null) : null, st.red ? (wasRed ? it.alerted : (it.critical ? 1 : 0)) : 0, now, it.id);
      this.run('INSERT INTO stock_log (at, item_id, person_id, action, before, after) VALUES (?, ?, ?, ?, ?, ?)', now, it.id, personId, action, before, next);
      const fresh = Object.assign({}, it, { count: next }), backup = this.locName(it.backup_location_id);
      if (st.red && !wasRed) this.event('stock_red', { site_id: it.site_id, person_id: personId === 'brett' ? '' : personId, text: (it.critical ? 'CRITICAL: ' : '') + it.name + ': ' + (st.key === 'empty' ? 'OUT (backup empty)' : this.amountText(fresh) + ', reorder at ' + it.reorder_at) + (backup ? '. Backup spot: ' + backup : '') + '. Counted by ' + who + '.' });
      if (!st.red && wasRed) this.event('stock_ok', { site_id: it.site_id, person_id: personId === 'brett' ? '' : personId, text: it.name + ' is restocked (' + this.amountText(fresh) + ', counted by ' + who + ').' });
    });
    const alert = st.red && !wasRed && !!it.critical;
    return { alert, state: st.key };
  }
  stockTap(personId, siteId, itemId, action, value) {
    const now = Date.now(), p = this.person(personId); if (!p || !p.active) this.fail('bad_link', 'This link is not valid any more.', 404);
    const a = this.one('SELECT a.role, s.name FROM assignments a JOIN sites s ON s.id = a.site_id WHERE a.person_id = ? AND a.site_id = ? AND s.active = 1', personId, siteId);
    if (!a) this.fail('not_assigned', 'You are not set up for this place.', 404);
    const it = this.one('SELECT * FROM items WHERE id = ? AND site_id = ? AND active = 1', itemId, siteId); if (!it) this.fail('not_found', 'That item is not on the list any more. Pull down to refresh.', 404);
    let next;
    if (action === 'count') next = this.cleanCount(it, value);
    else if (action === 'refill') {
      if (it.kind === 'level') this.fail('bad_value', 'Firewood and kindling are set as Full, Half, Low or Empty.');
      if (it.count == null) this.fail('count_first', 'Count what is in the backup spot first, then use Refilled from backup.', 409);
      if (Number(it.count) <= 0) this.fail('backup_empty', 'The backup is already at 0. If you found more, count it.', 409);
      next = Number(it.count) - 1;
    } else this.fail('bad_value', 'Unknown stock action.');
    const r = this.setCount(it, next, personId, action, now);
    const fresh = this.one('SELECT * FROM items WHERE id = ?', it.id);
    return { ok: true, item: this.itemPublic(fresh, now), alert: r.alert ? { item_id: it.id, text: 'Crew page: ' + it.name + ' at ' + a.name + ' is ' + (r.state === 'empty' ? 'OUT' : 'at reorder level (' + this.amountText(fresh) + ')') + '. Counted by ' + firstName(p.name) + '.' } : null };
  }
  cleanCount(it, value) {
    const v = Number(value);
    if (it.kind === 'level') { if (!LEVELS.includes(v)) this.fail('bad_value', 'Pick Full, Half, Low or Empty.'); return v; }
    if (!Number.isFinite(v) || v < 0 || v > 9999 || Math.floor(v) !== v) this.fail('bad_value', 'The count must be a whole number from 0 up.');
    return v;
  }
  itemFields(b, siteId) {
    const name = clip(b.name, 80); if (!name) this.fail('bad_value', 'An item needs a name.');
    const kind = ITEM_KINDS.includes(b.kind) ? b.kind : 'count', num = (v, d) => (v === '' || v == null || !Number.isFinite(Number(v))) ? d : Number(v);
    const reorder_at = num(b.reorder_at, kind === 'level' ? 0.25 : 1), full = num(b.full, kind === 'level' ? 1 : Math.max(2, reorder_at + 1));
    if (reorder_at < 0 || full <= reorder_at) this.fail('bad_value', '"Full" must be more than "reorder at" for ' + name + '.');
    const loc = (id, label) => { id = clip(id, 60); if (!id) return null; const l = this.one('SELECT id FROM locations WHERE id = ? AND site_id = ?', id, siteId); if (!l) this.fail('bad_value', label + ' for ' + name + ' is not a spot at this place.'); return id; };
    return { name, aliases: clip(b.aliases, 300), category: clip(b.category, 40), kind, unit_label: clip(b.unit_label, 20), reorder_at, full, critical: b.critical ? 1 : 0,
      use_spot: clip(b.use_spot, 300), restock: clip(b.restock, 600), backup_location_id: loc(b.backup_location_id, 'The backup spot'), overstock_location_id: loc(b.overstock_location_id, 'The overstock spot'),
      stores: JSON.stringify(parseStores(b.stores)), notes: clip(b.notes, 600), active: b.active === false ? 0 : 1, sort: Number(b.sort) || 0 };
  }
  saveItem(b, siteId, now) {
    const f = this.itemFields(b, siteId), id = b.id ? String(b.id) : newId('itm'), ex = this.one('SELECT * FROM items WHERE id = ?', id);
    if (b.id && !ex) this.fail('not_found', 'Item not found.', 404);
    const cols = Object.keys(f);
    if (ex) this.run('UPDATE items SET ' + cols.map(c => c + ' = ?').join(', ') + ', updated = ? WHERE id = ?', ...cols.map(c => f[c]), now, id);
    else this.run('INSERT INTO items (id, site_id, ' + cols.join(', ') + ', created, updated) VALUES (?, ?, ' + cols.map(() => '?').join(', ') + ', ?, ?)', id, siteId, ...cols.map(c => f[c]), now, now);
    // New limits can move an item in or out of red without a new count: re-check against the saved count.
    const it = this.one('SELECT * FROM items WHERE id = ?', id);
    let alert = false;
    if (it.count != null && !!stockState(it, now).red !== !!it.red) alert = this.setCount(it, Number(it.count), 'brett', 'limits', now).alert;
    return { id, alert };
  }
  adminState() {
    const now = Date.now();
    return {
      ok: true,
      sites: this.q('SELECT id, name, short, str_property, work_day_note, shop_list, deep_people, active, sort FROM sites ORDER BY sort, name').map(x => ({ ...x, deep_people: parseArr(x.deep_people) })),
      people: this.q('SELECT id, name, phone, str_cleaner_id, active, crew_page_on, codes_off, pin_hash IS NOT NULL AS pin_set, pin_lock_until, token_hash IS NOT NULL AS link_set FROM people ORDER BY name').map(p => ({ ...p, pin_set: !!p.pin_set, link_set: !!p.link_set, pin_locked: Number(p.pin_lock_until) > now })),
      assignments: this.q('SELECT person_id, site_id, role, code_access FROM assignments'),
      items: this.q('SELECT * FROM items ORDER BY site_id, sort, name').map(it => Object.assign(this.itemPublic(it, now), { site_id: it.site_id, active: !!it.active, sort: it.sort, stores: parseStores(it.stores), on_shop_list: !!it.shop_task_id, red_since: it.red_since || null })),
      areas: this.q('SELECT id, site_id, name, sort, deep_clean, priority, last_deep_clean, last_deep_by, active FROM areas ORDER BY site_id, sort, name').map(x => ({ ...x, deep_clean: !!x.deep_clean, priority: !!x.priority, active: !!x.active })),
      tasks: this.q('SELECT id, site_id, area_id, text, description, cadence_days, who, never_role, item_id, sort, active, last_done, last_done_by FROM tasks ORDER BY site_id, area_id, sort, text').map(x => ({ ...x, active: !!x.active, next_due: taskNextDue(x), due_now: taskDue(x, etDate(now)) })),
      visits: this.q('SELECT v.*, p.name person_name, s.name site_name FROM visits v LEFT JOIN people p ON p.id = v.person_id LEFT JOIN sites s ON s.id = v.site_id ORDER BY v.date DESC, v.updated DESC LIMIT 30').map(v => ({
        id: v.id, date: v.date, kind: v.kind, person: v.person_name || '?', site: v.site_name || '?', rating: v.rating == null ? null : Number(v.rating), damage: !!v.damage, damage_note: v.damage_note || '', report_at: v.report_at || null,
        photos: parseArr(v.photos).map(x => ({ url: 'https://drive.google.com/file/d/' + x.file_id + '/view', at: x.at })), deep_area_id: v.deep_area_id || '', deep_done_at: v.deep_done_at || null,
        areas_done: parseArr(v.areas_done).map(x => ({ at: x.at, deep: !!x.deep, area: (this.one('SELECT name FROM areas WHERE id = ?', x.area_id) || {}).name || '(removed area)' })) })),
      locations: this.q('SELECT l.id, l.site_id, l.name, l.kind, l.contents, l.photo_url, l.sort, l.has_code, l.active, c.updated code_updated FROM locations l LEFT JOIN codes c ON c.location_id = l.id ORDER BY l.site_id, l.sort, l.name').map(l => ({ ...l, has_code: !!l.has_code, code_set: !!l.code_updated })),
    };
  }
}
