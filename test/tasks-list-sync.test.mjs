// Tasks app, Dec 8 2026: lists made in the app reach Google Tasks. Same-name matching, merge of duplicates, requeue on toggle, self-heal, honest health. All data invented.
import { createRequire } from 'module';
import { TasksStore, ulid, normListName } from '../tasks-store.js';
import { makeState } from './_tasks-sql-shim.mjs';
const require = createRequire(import.meta.url);
let pass = 0, fail = 0; const t = (n, c) => { if (c) pass++; else { fail++; console.log('FAIL:', n); } };
const mk = () => { const s = new TasksStore(makeState(), {}); s.init(); s.setMode('on'); return s; };
const call = async (s, method, path, { body, headers = {} } = {}) => { const r = await s.fetch(new Request('https://x' + path, { method, headers: { 'X-Tasks-IP': '1.1.1.1', ...headers }, body: body ? JSON.stringify(body) : undefined })); return { status: r.status, j: await r.json() }; };
const mut = (s, table, id, fields, op = 'upsert') => s.tx(() => s.applyMutation({ op, table, id, fields, edited_at: Date.now() }, 'web', Date.now()));
const todo = (s) => s.defaultStatus();
const addTask = (s, list, title, extra = {}) => { const id = ulid(); mut(s, 'tasks', id, { title, list_id: list, status_id: todo(s), ...extra }); return id; };
const ing = (s, lists, tasks = []) => s.ingestGoogle({ lists, tasks });
const liveLists = (s) => s.q('SELECT * FROM lists WHERE trashed_at IS NULL');
const creates = (s, since = 0) => s.googleOps(since).filter(o => o.op === 'create' && !o.kind);
const report = (s, ops, gidFor = (o, i) => 'GT' + i) => s.applyReport({ applied: ops.map((o, i) => ({ task_id: o.task_id, google_task_id: gidFor(o, i), google_updated: 'u' + i, list_gid: o.list_gid || undefined, list_name: o.list_name })), errors: [], cursor: s.maxSeq() });

// helper
t('normListName trims, collapses, lower-cases', normListName('  Log   Finder ') === 'log finder' && normListName(null) === '');
t('client copy of normListName is identical', ['  Log   Finder ', 'A\tB', '', 'ÉCOLE  x'].every(x => require('../tasks-app.js').normListName(x) === normListName(x)));

// 1. Google list first, then app list with 3 tasks, then ingest -> one list, 3 creates with the Google id
{
  const s = mk(); await ing(s, [{ id: 'G', title: 'Log Finder' }]);
  const app = ulid(); mut(s, 'lists', app, { name: 'Log Finder', sort: 50 });
  ['Logs from Micah', 'Oak rounds', 'Birch'].forEach(x => addTask(s, app, x));
  await ing(s, [{ id: 'G', title: 'Log Finder' }]);
  const ls = liveLists(s);
  t('1: one live list, gid G, sync on', ls.length === 1 && ls[0].google_list_id === 'G' && ls[0].show_google === 1);
  t('1: duplicate trashed, not purged', !!s.one('SELECT trashed_at x FROM lists WHERE id = ?', app).x);
  const ops = creates(s);
  t('1: three create ops with list_gid G', ops.length === 3 && ops.every(o => o.list_gid === 'G'));
  t('1: merge is logged', !!s.one("SELECT id FROM sync_log WHERE kind = 'list-merge'"));
}
// 2. app list first, no Google list
{
  const s = mk(); const app = ulid(); mut(s, 'lists', app, { name: 'Materials Finder' }); addTask(s, app, 'Pallets');
  const ops = creates(s);
  t('2: emitted with list_gid null and list_name', ops.length === 1 && ops[0].list_gid == null && ops[0].list_name === 'Materials Finder');
  report(s, ops, () => 'GT1'); s.applyReport({ applied: [{ task_id: ops[0].task_id, google_task_id: 'GT1', google_updated: 'u', list_gid: 'GM', list_name: 'Materials Finder' }], errors: [] });
  t('2: the report links the list', s.one('SELECT google_list_id g FROM lists WHERE id = ?', app).g === 'GM');
  await ing(s, [{ id: 'GM', title: 'Materials Finder' }], [{ id: 'GT1', list_id: 'GM', title: 'Pallets', status: 'needsAction', updated: 'u' }]);
  t('2: the next Google push does not make a second list', liveLists(s).length === 1);
}
// 3. normalized match
{
  const s = mk(); const app = ulid(); mut(s, 'lists', app, { name: 'Log Finder' });
  await ing(s, [{ id: 'G3', title: ' log  finder ' }]);
  t('3: " log  finder " links to "Log Finder"', liveLists(s).length === 1 && s.one('SELECT google_list_id g FROM lists WHERE id = ?', app).g === 'G3');
}
// 4. toggle off -> on requeues; on -> off sends nothing and deletes nothing
{
  const s = mk(); const l = ulid(); mut(s, 'lists', l, { name: 'Scrapwood Finder', show_google: 0 });
  addTask(s, l, 'Pine boards'); addTask(s, l, 'Plywood');
  const cur = s.maxSeq(); t('4: off list emits nothing', creates(s).length === 0);
  mut(s, 'lists', l, { show_google: 1 });
  t('4: turning it on sends the existing open tasks', s.googleOps(cur).filter(o => o.op === 'create').length === 2);
  const ops = creates(s); report(s, ops); const cur2 = s.maxSeq();
  mut(s, 'lists', l, { show_google: 0 });
  t('4: turning it off emits nothing and no deletes', s.googleOps(cur2).length === 0 && !s.googleOps(0).some(o => o.op === 'delete'));
}
// 5. two real Google lists with the same name: not merged, counted
{
  const s = mk(); await ing(s, [{ id: 'GA', title: 'Log Finder' }, { id: 'GB', title: 'log finder' }]);
  const h = (await call(s, 'GET', '/tasks/health')).j;
  t('5: both kept, duplicate_list_names is 1', liveLists(s).length === 2 && h.duplicate_list_names === 1);
}
// 6. project subtasks in a merged list are not sent as plain tasks
{
  const s = mk(); await ing(s, [{ id: 'G', title: 'Cabin' }]);
  const app = ulid(); mut(s, 'lists', app, { name: 'cabin' });
  const pid = ulid(); mut(s, 'projects', pid, { title: 'Winterize', list_id: app, status_id: todo(s) });
  const sub = addTask(s, app, 'Drain lines', { project_id: pid }); addTask(s, app, 'Plain one');
  await ing(s, [{ id: 'G', title: 'Cabin' }]);
  const ops = s.googleOps(0);
  t('6: project moved to the survivor', s.one('SELECT list_id l FROM projects WHERE id = ?', pid).l === s.one("SELECT id FROM lists WHERE google_list_id = 'G'").id);
  t('6: subtask not emitted as a plain task', !ops.some(o => o.task_id === sub && !o.kind));
  t('6: next step still emitted as a next_step line', ops.some(o => o.kind === 'next_step' && o.project_id === pid) && ops.some(o => o.title === 'Plain one'));
}
// 7. tasks_not_in_google before / after the report
{
  const s = mk(); const l = ulid(); mut(s, 'lists', l, { name: 'Log Finder' }); addTask(s, l, 'A'); addTask(s, l, 'B');
  const before = (await call(s, 'GET', '/tasks/health')).j.tasks_not_in_google;
  report(s, creates(s));
  t('7: above 0 before the report, 0 after', before === 2 && (await call(s, 'GET', '/tasks/health')).j.tasks_not_in_google === 0);
}
// 8. no ping-pong
{
  const s = mk(); const l = ulid(); mut(s, 'lists', l, { name: 'Log Finder' }); addTask(s, l, 'A'); addTask(s, l, 'B');
  const ops = creates(s); report(s, ops, (o, i) => 'GT' + i); s.applyReport({ applied: [{ task_id: ops[0].task_id, google_task_id: 'GT0', google_updated: 'u0', list_gid: 'GL', list_name: 'Log Finder' }], errors: [] });
  const cur = s.maxSeq();
  const r = await ing(s, [{ id: 'GL', title: 'Log Finder' }], ops.map((o, i) => ({ id: 'GT' + i, list_id: 'GL', title: o.title, status: 'needsAction', updated: 'u' + i })));
  t('8: echoed tasks are unchanged and nothing new is emitted', r.outcome.unchanged === 2 && !r.outcome.created && s.googleOps(cur).length === 0 && liveLists(s).length === 1);
}
// 9. health carries no names or text
{
  const s = mk(); const l = ulid(); mut(s, 'lists', l, { name: 'Log Finder', show_google: 0 }); addTask(s, l, 'Logs from Micah');
  const h = (await call(s, 'GET', '/tasks/health')).j, str = JSON.stringify(h);
  t('9: no list name or task title in /tasks/health', !str.includes('Log Finder') && !str.includes('Micah') && h.app_only_lists_with_open_tasks === 1);
  t('9: all four new counters are present', ['tasks_not_in_google', 'app_only_lists_with_open_tasks', 'duplicate_list_names', 'merge_skipped'].every(k => typeof h[k] === 'number'));
}
// 10. merge guard
{
  const s = mk(); await ing(s, [{ id: 'G', title: 'Log Finder' }]);
  const dup = ulid(); mut(s, 'lists', dup, { name: 'Log Finder' }); const tk = addTask(s, dup, 'Has a Google id');
  s.run("UPDATE tasks SET google_task_id = 'GX' WHERE id = ?", tk);
  await ing(s, [{ id: 'G', title: 'Log Finder' }]);
  const h = (await call(s, 'GET', '/tasks/health')).j;
  t('10: the Google task stays, merge_skipped is 1, the twin is not trashed', s.one('SELECT list_id l FROM tasks WHERE id = ?', tk).l === dup && h.merge_skipped === 1 && !s.one('SELECT trashed_at x FROM lists WHERE id = ?', dup).x);
}
// 11. self-heal
{
  const s = mk(); const l = ulid(); mut(s, 'lists', l, { name: 'Log Finder' });
  const old = addTask(s, l, 'Old'), fresh = addTask(s, l, 'Fresh');
  const cur = s.maxSeq(), now = Date.now();
  s.run('UPDATE tasks SET updated = ? WHERE id = ?', now - 11 * 60000, old); s.run('UPDATE tasks SET updated = ? WHERE id = ?', now - 2 * 60000, fresh);
  const ops = s.googleOps(cur);
  t('11: the 11-minute-old task is re-emitted, the 2-minute-old one is not', ops.some(o => o.task_id === old && o.op === 'create') && !ops.some(o => o.task_id === fresh));
  t('11: and not again right away', !s.googleOps(s.maxSeq()).some(o => o.task_id === old));
}
// 12. new list without show_google is stored as 1; an explicit 0 is respected
{
  const s = mk(); const a = ulid(), b = ulid(); const r = mut(s, 'lists', a, { name: 'X' }); mut(s, 'lists', b, { name: 'Y', show_google: 0 });
  t('12: created without show_google -> 1; explicit 0 kept', r.ok && s.one('SELECT show_google v FROM lists WHERE id = ?', a).v === 1 && s.one('SELECT show_google v FROM lists WHERE id = ?', b).v === 0);
}
// watch: not-in-Google alarm after 60 minutes, once per 6 hours, no names
{
  const s = mk(); const l = ulid(); mut(s, 'lists', l, { name: 'Log Finder' }); addTask(s, l, 'A'); s.bset('last_good_run', Date.now());
  t('watch: first sight only starts the clock', s.watch().nig_alarm !== true && !!s.bget('nig_since'));
  s.bset('nig_since', Date.now() - 61 * 60000); const w = s.watch();
  t('watch: alarms after 60 minutes with a count and no text', w.nig_alarm === true && w.tasks_not_in_google === 1 && !JSON.stringify(w).includes('Log Finder'));
  t('watch: throttled for 6 hours', s.watch().nig_alarm !== true);
  report(s, creates(s)); s.watch(); t('watch: clears when the count is 0', s.bget('nig_since') === null);
}
console.log(`tasks-list-sync: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
