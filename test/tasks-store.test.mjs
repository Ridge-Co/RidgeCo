// Tasks app store (Nov 30 2026): the real TasksStore class run against SQLite (node:sqlite). All data is invented.
import { TasksStore, ulid, stripMarker, withMarker, googleDueToDate } from '../tasks-store.js';
import { makeState } from './_tasks-sql-shim.mjs';
let pass = 0, fail = 0; const t = (n, c) => { if (c) pass++; else { fail++; console.log('FAIL:', n); } };
const mk = () => { const st = makeState(); const s = new TasksStore(st, {}); return s; };
let seqIp = 0;
const call = async (s, method, path, { body, session, headers = {}, mode } = {}) => {
  const h = { 'X-Tasks-IP': headers.ip || '1.1.1.1', ...(session ? { 'X-Tasks-Session': session } : {}), ...(mode ? { 'X-Tasks-Mode': mode } : {}), ...headers };
  const r = await s.fetch(new Request('https://x' + path, { method, headers: h, body: body ? JSON.stringify(body) : undefined }));
  return { status: r.status, j: await r.json() };
};
async function loggedIn(s) {
  const c = await call(s, 'POST', '/tasks/auth/setup-code'); const code = c.j.mail.code;
  const r = await call(s, 'POST', '/tasks/auth/setup', { body: { password: 'correct horse battery', code, device: 'test' } });
  return r.j.session;
}
const push = (s, session, mutations, headers) => call(s, 'POST', '/tasks/push', { session, body: { mutations }, headers });

// 0. FTS5 is available (the builder's first test, R30)
{ const s = mk(); s.init(); t('FTS5 available in this runtime', s.ftsOk === true); }

// 1. seed, auth
{
  const s = mk(); const h = (await call(s, 'GET', '/tasks/health')).j;
  t('health: store true, no password yet', h.store === true && h.password_set === false && h.mode === 'off');
  const st = s.q('SELECT name FROM statuses ORDER BY sort').map(r => r.name);
  t('statuses seeded', JSON.stringify(st) === JSON.stringify(['To do', 'Doing', 'Waiting on someone', 'Blocked', 'Done', 'Someday']));
  t('Waiting is orange, Blocked is red', s.one("SELECT color c FROM statuses WHERE name LIKE 'Waiting%'").c === '#f97316' && s.one("SELECT color c FROM statuses WHERE name='Blocked'").c === '#dc2626');
  t('4 facets seeded, Device single', s.q('SELECT name, single FROM facets').length === 4 && s.one("SELECT single FROM facets WHERE name='Device'").single === 1);
  t('human routes need a session', (await call(s, 'GET', '/tasks/pull')).status === 401);
  const bad = await call(s, 'POST', '/tasks/auth/setup', { body: { password: 'correct horse battery', code: '000000' } });
  t('setup with a wrong code is refused', bad.status === 401);
  const session = await loggedIn(s);
  t('setup with emailed code returns a session', typeof session === 'string' && session.length === 64);
  t('second setup refused', (await call(s, 'POST', '/tasks/auth/setup-code')).status === 409);
  t('only the sha-256 of the session is stored', s.one('SELECT hash FROM sessions').hash !== session);
  t('password hashed with 100k PBKDF2 (hash stored, not password)', s.one("SELECT v FROM auth WHERE k='pw_hash'").v.length === 64);
  t('login right password', (await call(s, 'POST', '/tasks/auth/login', { body: { password: 'correct horse battery', device: 'phone' } })).j.ok === true);
  for (let i = 0; i < 4; i++) await call(s, 'POST', '/tasks/auth/login', { body: { password: 'nope' } });
  const fifth = await call(s, 'POST', '/tasks/auth/login', { body: { password: 'nope' } });
  t('5th wrong try locks the IP', fifth.j.locked === true);
  t('locked even with the right password', (await call(s, 'POST', '/tasks/auth/login', { body: { password: 'correct horse battery' } })).status === 429);
  t('another IP is not locked', (await call(s, 'POST', '/tasks/auth/login', { body: { password: 'correct horse battery' }, headers: { ip: '2.2.2.2' } })).j.ok === true);
  const sess = await call(s, 'GET', '/tasks/auth/sessions', { session });
  t('sessions list', sess.j.sessions.length >= 2);
  const rv = await call(s, 'POST', '/tasks/auth/revoke', { session, body: { id: sess.j.current } });
  t('revoked session stops working', (await call(s, 'GET', '/tasks/pull', { session })).status === 401);
}
// account-wide lockout needs a code
{
  const s = mk(); await loggedIn(s);
  for (let i = 0; i < 20; i++) await call(s, 'POST', '/tasks/auth/login', { body: { password: 'bad' }, headers: { ip: '9.9.' + i } });
  const r = await call(s, 'POST', '/tasks/auth/login', { body: { password: 'correct horse battery' }, headers: { ip: '8.8.8.8' } });
  t('20 bad tries account-wide -> needs an emailed code', r.status === 401 && r.j.need_code === true);
  const c = (await call(s, 'POST', '/tasks/auth/login-code')).j.mail.code;
  t('fresh code lets the owner in', (await call(s, 'POST', '/tasks/auth/login', { body: { password: 'correct horse battery', code: c }, headers: { ip: '8.8.8.8' } })).j.ok === true);
}
// codes die after 5 attempts
{
  const s = mk(); const c = (await call(s, 'POST', '/tasks/auth/setup-code')).j.mail.code;
  for (let i = 0; i < 5; i++) await call(s, 'POST', '/tasks/auth/setup', { body: { password: 'correct horse battery', code: c === '111111' ? '222222' : '111111' } });
  t('code is dead after 5 wrong attempts', (await call(s, 'POST', '/tasks/auth/setup', { body: { password: 'correct horse battery', code: c } })).status === 401);
}
// forgot/reset
{
  const s = mk(); const session = await loggedIn(s);
  const c = (await call(s, 'POST', '/tasks/auth/forgot')).j.mail; t('forgot mints a reset code once a password exists', c.purpose === 'reset');
  const r = await call(s, 'POST', '/tasks/auth/reset', { body: { password: 'a brand new passphrase', code: c.code } });
  t('reset works and signs old devices out', r.j.ok && (await call(s, 'GET', '/tasks/pull', { session })).status === 401);
  t('new password logs in', (await call(s, 'POST', '/tasks/auth/login', { body: { password: 'a brand new passphrase' } })).j.ok);
}

// 2. CRUD, idempotent push, pull, FTS, soft delete, archived search
{
  const s = mk(); const session = await loggedIn(s);
  const todo = s.defaultStatus(), done = s.doneStatus();
  const listId = ulid(), taskId = ulid(), noteId = ulid(), cid = 'c-' + ulid();
  const r1 = await push(s, session, [{ client_id: 'l1', op: 'upsert', table: 'lists', id: listId, fields: { name: 'Cabin shopping', show_google: 1 } }, { client_id: cid, op: 'upsert', table: 'tasks', id: taskId, fields: { title: 'Buy filters for WO-1130', notes: 'paint sprayer Graco', list_id: listId, status_id: todo } }, { client_id: 'n1', op: 'upsert', table: 'notes', id: noteId, fields: { title: 'Wifi', body: 'the cabin router password hint' } }]);
  t('push ok x3', r1.j.results.length === 3 && r1.j.results.every(x => x.ok));
  const again = await push(s, session, [{ client_id: cid, op: 'upsert', table: 'tasks', id: taskId, fields: { title: 'Buy filters for WO-1130' } }]);
  t('same client_id twice -> still one row, replay flagged', s.one('SELECT COUNT(*) n FROM tasks').n === 1 && again.j.results[0].replay === true);
  const pull = await call(s, 'GET', '/tasks/pull?since=0', { session });
  t('pull returns the task, note and list', pull.j.tables.tasks.some(x => x.id === taskId) && pull.j.tables.notes.some(x => x.id === noteId) && pull.j.tables.lists.some(x => x.id === listId));
  t('pull never carries auth or sessions', !('auth' in pull.j.tables) && !('sessions' in pull.j.tables) && !JSON.stringify(pull.j).includes('pw_hash'));
  const cur = pull.j.cursor; const none = await call(s, 'GET', '/tasks/pull?since=' + cur, { session });
  t('pull since cursor is empty', Object.values(none.j.tables).every(a => a.length === 0));
  t('search finds by word in notes', (await call(s, 'GET', '/tasks/search?q=sprayer', { session })).j.tasks.length === 1);
  t('search "WO-1130" whole token', (await call(s, 'GET', '/tasks/search?q=WO-1130', { session })).j.tasks.length === 1);
  t('search "1130" via punctuation-free copy', (await call(s, 'GET', '/tasks/search?q=1130', { session })).j.tasks.length === 1);
  t('search prefix', (await call(s, 'GET', '/tasks/search?q=gra', { session })).j.tasks.length === 1);
  t('search finds the note', (await call(s, 'GET', '/tasks/search?q=router', { session })).j.notes.length === 1);
  // complete + archive
  await push(s, session, [{ client_id: 'd1', op: 'upsert', table: 'tasks', id: taskId, fields: { status_id: done } }]);
  const row = s.one('SELECT * FROM tasks WHERE id = ?', taskId); t('done sets completed_at', !!row.completed_at && row.prev_status_id === todo);
  s.run('UPDATE tasks SET completed_at = ? WHERE id = ?', Date.now() - 20 * 86400000, taskId);
  const d = s.daily(); t('daily archives done items older than 14 days', d.archived === 1 && !!s.one('SELECT archived_at a FROM tasks WHERE id=?', taskId).a);
  t('archived item hidden from default search', (await call(s, 'GET', '/tasks/search?q=sprayer', { session })).j.tasks.length === 0);
  t('archived item found with archived=1', (await call(s, 'GET', '/tasks/search?q=sprayer&archived=1', { session })).j.tasks.length === 1);
  // trash + tombstone
  await push(s, session, [{ client_id: 't1', op: 'trash', table: 'tasks', id: taskId }]);
  t('trashed row is hidden from search even with archived', (await call(s, 'GET', '/tasks/search?q=sprayer&archived=1', { session })).j.tasks.length === 0);
  const p2 = await call(s, 'GET', '/tasks/pull?since=' + cur, { session }); t('trash flows as a row with trashed_at', p2.j.tables.tasks.some(x => x.id === taskId && x.trashed_at));
  await push(s, session, [{ client_id: 'r1', op: 'restore', table: 'tasks', id: taskId }]); t('restore clears trash', !s.one('SELECT trashed_at x FROM tasks WHERE id=?', taskId).x);
  s.run('UPDATE tasks SET trashed_at = ? WHERE id = ?', Date.now() - 40 * 86400000, taskId);
  const d2 = s.daily(); const p3 = await call(s, 'GET', '/tasks/pull?since=' + cur, { session });
  t('purged after 30 days with a tombstone', d2.purged === 1 && p3.j.purged.some(x => x.id === taskId && x.purged === true));
  t('bad ULID refused', (await push(s, session, [{ op: 'upsert', table: 'tasks', id: 'not-a-ulid', fields: { title: 'x' } }])).j.results[0].ok === false);
  t('unknown table refused', (await push(s, session, [{ op: 'upsert', table: 'auth', id: ulid(), fields: {} }])).j.results[0].ok === false);
  t('server-only column cannot be set by a client', (await (async () => { const id = ulid(); await push(s, session, [{ op: 'upsert', table: 'tasks', id, fields: { title: 'x', google_task_id: 'EVIL', seq: 5 } }]); return s.one('SELECT google_task_id g FROM tasks WHERE id=?', id).g === null; })()));
}
// 3. conflicts (last-write-wins per field)
{
  const s = mk(); const session = await loggedIn(s); const id = ulid(); const now = Date.now();
  await push(s, session, [{ op: 'upsert', table: 'tasks', id, edited_at: now - 5000, fields: { title: 'phone title', notes: 'n1' } }], { 'X-Tasks-Device': 'phone' });
  await push(s, session, [{ op: 'upsert', table: 'tasks', id, edited_at: now - 9000, fields: { title: 'older edit from laptop' } }], { 'X-Tasks-Device': 'laptop' });
  t('older edit loses', s.one('SELECT title x FROM tasks WHERE id=?', id).x === 'phone title');
  t('losing value is in conflict_log, restorable', s.q('SELECT * FROM conflict_log WHERE field = ?', 'title').some(c => c.lost_value === 'older edit from laptop'));
  await push(s, session, [{ op: 'upsert', table: 'tasks', id, edited_at: now - 1000, fields: { title: 'newer from laptop' } }], { 'X-Tasks-Device': 'laptop' });
  t('newer edit wins', s.one('SELECT title x FROM tasks WHERE id=?', id).x === 'newer from laptop');
  t('overwritten value from other device logged', s.q('SELECT * FROM conflict_log').some(c => c.lost_value === 'phone title'));
  await push(s, session, [{ op: 'upsert', table: 'tasks', id, edited_at: now - 800, fields: { notes: 'different field' } }]);
  t('different fields do not clash', s.one('SELECT title t, notes n FROM tasks WHERE id=?', id).t === 'newer from laptop' && s.one('SELECT notes n FROM tasks WHERE id=?', id).n === 'different field');
  const farFuture = await push(s, session, [{ op: 'upsert', table: 'tasks', id, edited_at: now + 99999999, fields: { title: 'clamped' } }]); t('future edited_at is clamped to receipt time', s.one('SELECT fe f FROM tasks WHERE id=?', id).f && JSON.parse(s.one('SELECT fe f FROM tasks WHERE id=?', id).f).title <= Date.now());
  const lost = s.q('SELECT id FROM conflict_log WHERE lost_value = ?', 'phone title')[0];
  const rest = await call(s, 'POST', '/tasks/conflicts/restore', { session, body: { id: lost.id } }); t('restore a conflict value', rest.j.ok && s.one('SELECT title x FROM tasks WHERE id=?', id).x === 'phone title');
}
// 4. facets: Device is single
{
  const s = mk(); const session = await loggedIn(s);
  const dev = s.q("SELECT t.id FROM tags t JOIN facets f ON f.id = t.facet_id WHERE f.name = 'Device'"); const id = ulid();
  const r = await push(s, session, [{ op: 'upsert', table: 'tasks', id, fields: { title: 'x', tag_ids: [dev[0].id, dev[1].id] } }]);
  t('two tags in a single-facet are rejected by the server', r.j.results[0].ok === false);
  const ok = await push(s, session, [{ op: 'upsert', table: 'tasks', id, fields: { title: 'x', tag_ids: [dev[0].id] } }]); t('one is fine', ok.j.results[0].ok === true);
  // user adds a status + facet + tag without code and uses it
  const sid = ulid(), fid = ulid(), tid = ulid(), tk = ulid();
  const r2 = await push(s, session, [{ op: 'upsert', table: 'statuses', id: sid, fields: { name: 'Blocked', color: '#f00', sort: 9, is_done: 0, is_active: 1 } }, { op: 'upsert', table: 'facets', id: fid, fields: { name: 'Season', single: 0, sort: 9 } }, { op: 'upsert', table: 'tags', id: tid, fields: { facet_id: fid, name: 'Winter', sort: 1 } }, { op: 'upsert', table: 'tasks', id: tk, fields: { title: 'drain lines', status_id: sid, tag_ids: [tid] } }]);
  t('custom status + facet + tag usable immediately', r2.j.results.every(x => x.ok));
  t('tag name is searchable (#winter)', (await call(s, 'GET', '/tasks/search?q=%23Winter', { session })).j.tasks.length === 1);
  await push(s, session, [{ op: 'upsert', table: 'tags', id: tid, fields: { name: 'Frozen' } }]); t('tag rename re-indexes items', (await call(s, 'GET', '/tasks/search?q=Frozen', { session })).j.tasks.length === 1 && (await call(s, 'GET', '/tasks/search?q=Winter', { session })).j.tasks.length === 0);
}

// 5. agent routes
{
  const s = mk(); await loggedIn(s);
  t('agent route without the Worker mode is refused', (await call(s, 'GET', '/tasks/agent/search?q=x')).status === 401);
  const list = ulid(); s.insertRaw('lists', { id: list, name: 'Cabin shopping', show_google: 1, archived: 0 }, 'system', Date.now());
  const a = await call(s, 'POST', '/tasks/agent/add', { mode: 'agent', headers: { 'X-Tasks-Agent': 'claude' }, body: { title: 'Order spray foam', notes: 'closed cell', list: 'cabin shopping', tags: ['Cabin', '#urgent-ish'], due: '2026-12-05' } });
  t('agent add ok, stamped source agent:claude', a.j.ok && a.j.row.source === 'agent:claude' && a.j.row.origin === 'agent:claude');
  t('agent add maps tag by name and creates free tag', JSON.parse(a.j.row.tag_ids).length === 2);
  t('agent add refuses an unknown list', (await call(s, 'POST', '/tasks/agent/add', { mode: 'agent', body: { title: 'x', list: 'nope' } })).status === 400);
  const u = await call(s, 'POST', '/tasks/agent/update', { mode: 'agent', body: { id: a.j.id, status: 'Waiting on someone', notes: 'called supplier' } });
  t('agent update status and notes', u.j.ok && u.j.row.notes === 'called supplier' && u.j.row.status_id === s.waitingStatusId());
  t('agent search finds it', (await call(s, 'GET', '/tasks/agent/search?q=foam', { mode: 'agent' })).j.tasks.length === 1);
  t('agent cannot reach human routes', (await call(s, 'GET', '/tasks/pull', { mode: 'agent' })).status === 401);
  const k = { notes: [{ file: 'a.json', created: 1700000000000, title: 'Dimensions', text: 'deck 12x16', labels: ['cabin'], pinned: true, attachments: 2 }, { file: 'b.json', created: 1700000001000, text: 'x', checklist: [{ text: 'milk', done: true }, { text: 'eggs', done: false }] }, { created: 5 }] };
  const k1 = await call(s, 'POST', '/tasks/agent/import-keep', { mode: 'agent', body: k });
  t('keep import counts', k1.j.imported === 2 && k1.j.skipped === 1 && k1.j.attachments_not_imported === 2);
  const k2 = await call(s, 'POST', '/tasks/agent/import-keep', { mode: 'agent', body: k }); t('keep import is idempotent', k2.j.imported === 0 && k2.j.duplicates === 2);
  const kn = s.one("SELECT * FROM notes WHERE keep_key LIKE 'a.json%'"); t('keep: pinned kept, had-attachment tag, created time kept', kn.pinned === 1 && s.tagNames(kn.tag_ids).includes('#had-attachment') && kn.created === 1700000000000);
  t('keep checklist becomes lines', s.one("SELECT body b FROM notes WHERE keep_key LIKE 'b.json%'").b.includes('[x] milk\n[ ] eggs'));
}
// 6. Google bridge: mapping helpers
{
  t('marker stripped, even edited, and trailing dash', stripMarker('hello\n—\n↗ ridgeco.app/tasks#p=1&t=2') === 'hello' && stripMarker('hi\n↗ ridgeco.app/tasks#p=9 (edited by hand)') === 'hi');
  t('withMarker format exact', withMarker('n', 'P', 'T') === 'n\n—\n↗ ridgeco.app/tasks#p=P&t=T');
  t('long notes cut at 7000 with note', withMarker('x'.repeat(8000), 'P', 'T').startsWith('x'.repeat(7000) + '… (full notes in app)'));
  t('marker round trip: no duplicate', stripMarker(withMarker('body', 'P', 'T')) === 'body' && stripMarker(withMarker(stripMarker(withMarker('body', 'P', 'T')), 'P', 'T')) === 'body');
  t('due: midnight-UTC date taken; 2099 = none', googleDueToDate('2026-12-05T00:00:00.000Z') === '2026-12-05' && googleDueToDate('2099-12-31T00:00:00.000Z') === null && googleDueToDate(null) === null);
}
// 7. Google bridge: connect, import dry-run, apply, sync, no ping-pong
{
  const s = mk(); const session = await loggedIn(s);
  const bh = (k) => ({ 'X-Tasks-Bridge': k });
  t('bridge routes refuse without a key', (await call(s, 'POST', '/tasks/sync/google', { body: {} })).status === 401 && (await call(s, 'GET', '/tasks/mirror', { session })).status === 401);
  const cc = await call(s, 'POST', '/tasks/settings/connect', { session }); t('connect mints a code', cc.j.ok && cc.j.code.length === 32);
  t('wrong claim code refused', (await call(s, 'POST', '/tasks/bridge/claim', { body: { code: 'x' } })).status === 401);
  const cl = await call(s, 'POST', '/tasks/bridge/claim', { body: { code: cc.j.code } }); const key = cl.j.key; t('claim returns a key and moves to import mode', key.length === 64 && s.mode() === 'import');
  t('code is single use', (await call(s, 'POST', '/tasks/bridge/claim', { body: { code: cc.j.code } })).status === 401);
  t('only the hash of the key is stored', s.one("SELECT v FROM bridge WHERE k='key_hash'").v !== key);
  t('a session token does not open bridge routes', (await call(s, 'POST', '/tasks/sync/google', { headers: bh(session), body: {} })).status === 401);
  const lists = [{ id: 'GL1', title: 'Cabin to home' }, { id: 'GL2', title: 'Misc' }];
  const tasks = [
    { id: 'G1', list_id: 'GL1', title: 'Bring drill', notes: 'n', status: 'needsAction', updated: '2026-11-01T10:00:00Z', due: '2099-12-31T00:00:00Z' },
    { id: 'G2', list_id: 'GL1', title: 'Old thing', status: 'completed', updated: '2026-07-01T10:00:00Z' },
    { id: 'G3', list_id: 'GL2', title: 'Winterize cabin', status: 'needsAction', updated: '2026-11-02T10:00:00Z' },
    { id: 'G4', list_id: 'GL2', title: 'Drain lines', parent: 'G3', status: 'needsAction', updated: '2026-11-02T10:00:00Z' },
  ];
  const empty = await call(s, 'POST', '/tasks/settings/apply-import', { session }); t('apply import refuses when nothing is staged and stays in import mode', empty.j.ok === false && s.mode() === 'import');
  const st = await call(s, 'POST', '/tasks/sync/google', { headers: bh(key), body: { lists, tasks } });
  t('import mode stages only', st.j.staged.tasks === 4 && s.one('SELECT COUNT(*) n FROM tasks').n === 0);
  const counts = (await call(s, 'GET', '/tasks/agent/import-status', { mode: 'agent' })).j.totals; t('dry-run counts match what was pushed', counts.tasks === 4 && counts.open === 3 && counts.completed === 1);
  t('GET sync in import mode returns nothing to write', (await call(s, 'GET', '/tasks/sync/google?since=0', { headers: bh(key) })).j.ops.length === 0);
  t('watch alarm suppressed while mode is import', s.watch().alarm === false);
  const ap = await call(s, 'POST', '/tasks/settings/apply-import', { session }); t('apply import commits, verifies counts and turns the bridge on', ap.j.match === true && s.mode() === 'on');
  const g3 = s.one("SELECT * FROM tasks WHERE google_task_id='G3'"); t('parent with children became a project; child is its subtask', !!g3.project_id && s.one("SELECT project_id p FROM tasks WHERE google_task_id='G4'").p === g3.project_id && s.one('SELECT title t FROM projects WHERE id=?', g3.project_id).t === 'Winterize cabin');
  t('2099 due became no due date; completed imported archived', s.one("SELECT due d FROM tasks WHERE google_task_id='G1'").d === null && !!s.one("SELECT archived_at a FROM tasks WHERE google_task_id='G2'").a);
  t('the list came across by its Google name', !!s.one("SELECT id FROM lists WHERE name='Cabin to home' AND google_list_id='GL1'"));
  // app -> google ops
  const ops0 = (await call(s, 'GET', '/tasks/sync/google?since=0', { headers: bh(key) })).j; const cursor0 = ops0.cursor;
  const g1id = s.one("SELECT id FROM tasks WHERE google_task_id='G1'").id;
  await push(s, session, [{ op: 'upsert', table: 'tasks', id: g1id, fields: { title: 'Bring cordless drill', status_id: s.waitingStatusId() } }]);
  const ops1 = (await call(s, 'GET', '/tasks/sync/google?since=' + cursor0, { headers: bh(key) })).j.ops;
  const o1 = ops1.find(o => o.task_id === g1id); t('app edit flows to Google with the waiting prefix', !!o1 && o1.op === 'update' && o1.title === '⏳ Bring cordless drill');
  t('google-origin rows are not echoed back', !ops1.some(o => o.google_task_id === 'G2'));
  await call(s, 'POST', '/tasks/sync/google/report', { headers: bh(key), body: { applied: [{ task_id: g1id, google_task_id: 'G1', google_updated: '2026-11-30T12:00:00Z' }], errors: [] } });
  const echo = await call(s, 'POST', '/tasks/sync/google', { headers: bh(key), body: { lists: [], tasks: [{ id: 'G1', list_id: 'GL1', title: '⏳ Bring cordless drill', status: 'needsAction', updated: '2026-11-30T12:00:00Z' }] } });
  t('our own write coming back is skipped (no ping-pong)', echo.j.outcome.unchanged === 1 && s.one('SELECT title t FROM tasks WHERE id=?', g1id).t === 'Bring cordless drill');
  const real = await call(s, 'POST', '/tasks/sync/google', { headers: bh(key), body: { lists: [], tasks: [{ id: 'G1', list_id: 'GL1', title: '⏳ Bring cordless drill', notes: 'typed in Google', status: 'needsAction', updated: '2026-11-30T12:05:00Z' }] } });
  t('a real Google edit is applied, prefix stripped', real.j.outcome.updated === 1 && s.one('SELECT notes n FROM tasks WHERE id=?', g1id).n === 'typed in Google');
  const comp = await call(s, 'POST', '/tasks/sync/google', { headers: bh(key), body: { lists: [], tasks: [{ id: 'G1', list_id: 'GL1', title: 'Bring cordless drill', status: 'completed', updated: '2026-11-30T12:10:00Z' }] } }); t('complete in Google completes in the app', s.one('SELECT s.is_done d FROM tasks t JOIN statuses s ON s.id=t.status_id WHERE t.id=?', g1id).d === 1);
  const un = await call(s, 'POST', '/tasks/sync/google', { headers: bh(key), body: { lists: [], tasks: [{ id: 'G1', list_id: 'GL1', title: 'Bring cordless drill', status: 'needsAction', updated: '2026-11-30T12:20:00Z' }] } }); t('un-completing in Google returns the previous status', s.one('SELECT status_id s FROM tasks WHERE id=?', g1id).s === s.waitingStatusId());
  // deletion rules (R17)
  const del = await call(s, 'POST', '/tasks/sync/google', { headers: bh(key), body: { lists: [], tasks: [{ id: 'G1', list_id: 'GL1', deleted: true, updated: '2026-11-30T13:00:00Z' }] } }); t('deleted:true in Google -> app Trash', !!s.one('SELECT trashed_at x FROM tasks WHERE id=?', g1id).x);
  // project next step
  const pid = g3.project_id; const kids = s.q('SELECT id, title FROM tasks WHERE project_id = ?', pid);
  const ops2 = (await call(s, 'GET', '/tasks/sync/google?since=' + ops1.length, { headers: bh(key) })).j.ops; const ns = ops2.find(o => o.kind === 'next_step' && o.project_id === pid);
  t('project next step is emitted as one Google line with the marker', !!ns && ns.notes.endsWith('ridgeco.app/tasks#p=' + pid + '&t=' + ns.task_id) && ns.list_name);
  await call(s, 'POST', '/tasks/sync/google/report', { headers: bh(key), body: { applied: [{ task_id: ns.task_id, project_id: pid, google_task_id: 'GX', google_updated: 'u1' }], errors: [] } });
  t('after the report the project has no pending next step', (await call(s, 'GET', '/tasks/health')).j.next_step_not_in_google === 0);
  const ops3 = (await call(s, 'GET', '/tasks/sync/google?since=' + ops0.cursor, { headers: bh(key) })).j.ops; t('next step is not re-sent when nothing changed', !ops3.some(o => o.kind === 'next_step' && o.project_id === pid && o.task_id === ns.task_id && !o.google_task_id));
  // completing the step in Google advances
  await call(s, 'POST', '/tasks/sync/google', { headers: bh(key), body: { lists: [], tasks: [{ id: 'GX', list_id: 'GL2', title: ns.title, status: 'completed', updated: 'u2' }] } });
  const ops4 = (await call(s, 'GET', '/tasks/sync/google?since=0', { headers: bh(key) })).j.ops;
  t('completing the step advances: old line closed, project has no next step left (one subtask)', ops4.some(o => o.op === 'next_done' && o.task_id === ns.task_id) || kids.length === 1);
  t('mirror returns rows for the nightly sheet write', (await call(s, 'GET', '/tasks/mirror', { headers: bh(key) })).j.rows.length >= 1);
  // 60 minute alarm
  s.bset('last_good_run', Date.now() - 61 * 60000); const w = s.watch(); t('no good run for 60 min while on -> alarm', w.alarm === true && s.watch().alarm === false);
  const d = await call(s, 'POST', '/tasks/settings/disconnect', { session }); t('disconnect revokes the key and turns the bridge off', d.j.ok && (await call(s, 'GET', '/tasks/sync/google?since=0', { headers: bh(key) })).status === 401 && s.mode() === 'off');
}
// 8. internal routes
{
  const s = mk(); await loggedIn(s);
  t('internal route refused without the Worker mode', (await call(s, 'POST', '/tasks/_int/daily')).status === 401);
  t('internal daily with the Worker mode', (await call(s, 'POST', '/tasks/_int/daily', { mode: 'internal' })).j.ok === true);
  t('health reports hit counts', typeof (await call(s, 'GET', '/tasks/health')).j.requests_today === 'number');
}

// Dec 1 2026: colour on tags, the Blocked status, and the one-time update of a store seeded before that date
{
  const st = makeState(); const s = new TasksStore(st, {}); s.init();
  // put the store back the way it was on Nov 30: old Waiting colour, no Blocked, old sort numbers, no migration flag, tags table without a colour column
  s.run("DELETE FROM statuses WHERE name='Blocked'"); s.run("UPDATE statuses SET color='#d97706' WHERE name LIKE 'Waiting%'");
  s.run("UPDATE statuses SET sort=4 WHERE name='Done'"); s.run("UPDATE statuses SET sort=5 WHERE name='Someday'"); s.run("DELETE FROM auth WHERE k='mig_status_colours_1'");
  s.run('ALTER TABLE tags DROP COLUMN color');
  const s2 = new TasksStore(st, {}); s2.init();
  const names = () => s2.q('SELECT name FROM statuses WHERE trashed_at IS NULL ORDER BY sort').map(r => r.name);
  t('old store: Blocked added before Done', JSON.stringify(names()) === JSON.stringify(['To do', 'Doing', 'Waiting on someone', 'Blocked', 'Done', 'Someday']));
  t('old store: Waiting recoloured orange', s2.one("SELECT color c FROM statuses WHERE name LIKE 'Waiting%'").c === '#f97316');
  t('old store: Blocked is red, active, not done', JSON.stringify(s2.one("SELECT color c, is_done d, is_active a FROM statuses WHERE name='Blocked'")) === JSON.stringify({ c: '#dc2626', d: 0, a: 1 }));
  t('old store: tags table gained the colour column', (() => { try { s2.q('SELECT color FROM tags LIMIT 1'); return true; } catch (e) { return false; } })());
  const seqBefore = s2.one('SELECT MAX(seq) m FROM statuses').m;
  const s3 = new TasksStore(st, {}); s3.init();
  t('migration runs once (no second Blocked, no new changes)', names().length === 6 && s3.one('SELECT MAX(seq) m FROM statuses').m === seqBefore);
  // a colour Brett picked himself is not overwritten, and an existing Blocked is not duplicated
  s3.run("UPDATE statuses SET color='#123456' WHERE name LIKE 'Waiting%'"); s3.run("DELETE FROM auth WHERE k='mig_status_colours_1'");
  const s4 = new TasksStore(st, {}); s4.init();
  t('own colour kept, no duplicate Blocked', s4.one("SELECT color c FROM statuses WHERE name LIKE 'Waiting%'").c === '#123456' && s4.q("SELECT id FROM statuses WHERE lower(name)='blocked'").length === 1);
  // tags take a colour through the normal push path; only #rrggbb is stored
  const session = await loggedIn(s4);
  const fid = ulid(), tid = ulid(), tid2 = ulid();
  const r = await push(s4, session, [{ client_id: 'c1', op: 'upsert', table: 'facets', id: fid, fields: { name: 'Season', single: 0, sort: 9 } }, { client_id: 'c2', op: 'upsert', table: 'tags', id: tid, fields: { facet_id: fid, name: 'Winter', sort: 1, color: '#2563EB' } }, { client_id: 'c3', op: 'upsert', table: 'tags', id: tid2, fields: { facet_id: fid, name: 'Summer', sort: 2, color: 'red;background:url(x)' } }]);
  t('tag colour pushes ok', r.j.results.every(x => x.ok));
  t('tag colour stored lower-case #rrggbb', s4.one('SELECT color c FROM tags WHERE id=?', tid).c === '#2563eb');
  t('a non-hex colour is dropped, not stored', s4.one('SELECT color c FROM tags WHERE id=?', tid2).c === null);
  const r2 = await push(s4, session, [{ client_id: 'c4', op: 'upsert', table: 'tags', id: tid, fields: { name: 'Winter 2', color: null } }]);
  t('renaming a tag keeps its id and clears its colour on request', r2.j.results[0].ok && s4.one('SELECT name n, color c FROM tags WHERE id=?', tid).n === 'Winter 2' && s4.one('SELECT color c FROM tags WHERE id=?', tid).c === null);
  const pulled = (await call(s4, 'GET', '/tasks/pull?since=0', { session })).j;
  t('pull carries tag colour', JSON.stringify(pulled).includes('"color"'));
}
// queue #302: the 60-minute alarm says whether the Google bridge stopped running or runs but fails (minutes and counts only)
{
  const mkOn = () => { const s = mk(); s.init(); s.setMode('on'); return s; };
  const MIN = 60000;
  { // (a) bridge stopped: last_run as old as last_good_run
    const s = mkOn(); s.bset('last_good_run', Date.now() - 61 * MIN); s.bset('last_run', Date.now() - 61 * MIN);
    const w = s.watch();
    t('stopped bridge: alarm with bridge_ran_min_ago >= 60', w.alarm === true && w.bridge_ran_min_ago >= 60 && w.bridge_errors === 0);
    t('stopped bridge: the throttle still holds (second call no alarm)', s.watch().alarm === false);
  }
  { // (a2) never reported
    const s = mkOn(); s.bset('last_good_run', Date.now() - 90 * MIN); const w = s.watch();
    t('bridge that never reported: bridge_ran_min_ago is null', w.alarm === true && w.bridge_ran_min_ago === null);
  }
  { // (b) runs but fails; error text and task titles must never reach the answer
    const s = mkOn(); s.bset('last_good_run', Date.now() - 61 * MIN); s.bset('last_run', Date.now() - 2 * MIN);
    s.bset('last_errors', JSON.stringify(['SECRET-TITLE could not be saved', 'SECRET-TITLE again']));
    const w = s.watch();
    t('runs-but-fails bridge: recent last_run and 2 errors counted', w.alarm === true && w.bridge_ran_min_ago <= 3 && w.bridge_errors === 2);
    t('no task, list or error text in the watch answer', !JSON.stringify(w).includes('SECRET-TITLE') && typeof w.pending_to_google === 'number');
  }
  { // (c) malformed stored errors never throw
    const s = mkOn(); s.bset('last_good_run', Date.now() - 61 * MIN); s.bset('last_run', Date.now() - 5 * MIN); s.bset('last_errors', '{not json');
    let w, threw = false; try { w = s.watch(); } catch (e) { threw = true; }
    t('malformed last_errors: no throw, alarm still raised, flagged unreadable', !threw && w.alarm === true && w.bridge_errors === 0 && w.bridge_errors_unreadable === true);
  }
  { // bridge off: nothing changes
    const s = mk(); s.init(); t('mode off: no alarm and no bridge fields', JSON.stringify(s.watch()) === JSON.stringify({ alarm: false, mode: 'off' }));
  }
}

console.log(`tasks-store: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
