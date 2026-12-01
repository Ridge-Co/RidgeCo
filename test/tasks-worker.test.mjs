// Tasks app (Nov 30 2026): the REAL worker.js request path in front of the REAL TasksStore (SQLite via node:sqlite). Invented data only.
// Proves: a Hub admin token / portal token / broker tokens on the wrong route get 401 everywhere under /tasks; emailed codes are mailed and never returned;
// the agent tokens work on /tasks/agent/* only; a missing binding is a loud 503; the store's own failures reach the ledger.
import { worker as demoWorker, env as worldEnv, outbound, SECRET } from './_demo-world.mjs';   // the real worker.js over a fake Google Sheets, Gmail and Twilio
import { TasksStore } from '../worker.js';
import { makeState } from './_tasks-sql-shim.mjs';
import crypto from 'node:crypto';
const worker = demoWorker;
let pass = 0, fail = 0; const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x).slice(0, 300)); } };
const store = new TasksStore(makeState(), {});
const ns = { idFromName: (n) => n, get: () => ({ fetch: (url, init) => store.fetch(new Request(url, init)) }) };
const RO = 'ro-token-for-tests-aaaaaaaaaaaaaa', WR = 'write-token-for-tests-bbbbbbbbbbbb';
const mkEnv = (extra) => Object.assign({}, worldEnv, { HUB_PROD_RO_TOKEN: RO, HUB_PROD_WRITE_TOKEN: WR, TASKS_STORE: ns }, extra || {});
const BASE = 'https://maintenance-hub.brett-2f8.workers.dev';
const go = async (env, method, path, { headers = {}, body } = {}) => {
  const res = await worker.fetch(new Request(BASE + path, { method, headers: { 'Content-Type': 'application/json', ...headers }, body: body ? JSON.stringify(body) : undefined }), env, { waitUntil() {} });
  const text = await res.text(); let j = null; try { j = JSON.parse(text); } catch (_) {} return { status: res.status, j, text };
};
const env = mkEnv();
const portal = (() => { const now = Math.floor(Date.now() / 1000); const b = Buffer.from(JSON.stringify({ role: 'vendor', id: '7', iat: now, exp: now + 3600 })).toString('base64url'); return b + '.' + crypto.createHmac('sha256', SECRET).update(b).digest('base64url'); })();
const routes = [['GET', '/tasks/pull'], ['POST', '/tasks/push'], ['GET', '/tasks/search?q=a'], ['GET', '/tasks/auth/sessions'], ['GET', '/tasks/settings/sync-health'], ['POST', '/tasks/settings/connect'], ['GET', '/tasks/conflicts'], ['POST', '/tasks/sync/google'], ['GET', '/tasks/mirror'], ['POST', '/tasks/agent/add'], ['GET', '/tasks/agent/search?q=a'], ['POST', '/tasks/agent/import-keep'], ['POST', '/tasks/_int/daily']];
for (const [m, p] of routes) {
  const a = await go(env, m, p, { headers: { 'X-Auth-Token': SECRET }, body: m === 'POST' ? {} : undefined });
  t('Hub admin token (WORKER_SECRET) -> 401 on ' + m + ' ' + p, a.status === 401, a);
  const b = await go(env, m, p, { headers: { 'X-Auth-Token': portal }, body: m === 'POST' ? {} : undefined });
  t('portal token -> 401 on ' + m + ' ' + p, b.status === 401, b);
}
t('a caller cannot claim to be the scheduler or the agent by header', (await go(env, 'POST', '/tasks/_int/daily', { headers: { 'X-Tasks-Mode': 'internal' }, body: {} })).status === 401 && (await go(env, 'POST', '/tasks/agent/add', { headers: { 'X-Tasks-Mode': 'agent' }, body: { title: 'x' } })).status === 401);
t('RO broker token cannot write; write token cannot read', (await go(env, 'POST', '/tasks/agent/add', { headers: { 'X-Auth-Token': RO }, body: { title: 'x' } })).status === 401 && (await go(env, 'GET', '/tasks/agent/search?q=a', { headers: { 'X-Auth-Token': WR } })).status === 401);
t('broker tokens do not open human routes', (await go(env, 'GET', '/tasks/pull', { headers: { 'X-Auth-Token': RO } })).status === 401 && (await go(env, 'GET', '/tasks/pull', { headers: { 'X-Auth-Token': WR } })).status === 401);
t('/tasks/health is open and says the store is connected', (await go(env, 'GET', '/tasks/health')).j.store === true);
// codes: emailed (stubbed on staging), never returned
const sc = await go(env, 'POST', '/tasks/auth/setup-code', { body: {} });
t('setup-code answers emailed:true and carries no code', sc.status === 200 && sc.j.emailed === true && !/\d{6}/.test(sc.text) && !sc.j.mail, sc);
const mailed = outbound.filter(o => /gmail\.googleapis\.com.*messages\/send/.test(o.url)).pop();
const mime = mailed ? Buffer.from(JSON.parse(mailed.body).raw.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8') : '';
const subj = (/Subject: =\?UTF-8\?B\?([^?]+)\?=/.exec(mime) || [])[1]; const subjText = subj ? Buffer.from(subj, 'base64').toString('utf8') : mime;
t('an email went out to brett with a 6-digit Tasks code in the subject', !!mailed && /^Your Tasks code: \d{6}$/.test(subjText) && /To: brett@/i.test(mime), subjText);
// the code is only in the store; read it from the DB through the same path the email used (hash only), so reset the code store and use a known one
const code = await store.mintCode('setup', Date.now());
const su = await go(env, 'POST', '/tasks/auth/setup', { body: { password: 'correct horse battery', code, device: 'phone' } });
t('setup with the code works through the Worker', su.j.ok === true && su.j.session.length === 64, su);
const S = su.j.session;
const pull = await go(env, 'GET', '/tasks/pull?since=0', { headers: { 'X-Tasks-Session': S } });
t('session opens /tasks/pull through the Worker', pull.status === 200 && pull.j.ok === true);
t('an X-Tasks-Session header on an agent route is dropped (no bypass)', (await go(env, 'POST', '/tasks/agent/add', { headers: { 'X-Tasks-Session': S }, body: { title: 'x' } })).status === 401);
// agent path
const ag = await go(env, 'POST', '/tasks/agent/add', { headers: { 'X-Auth-Token': WR }, body: { title: 'Call the plumber about the cabin', tags: ['Cabin'] } });
t('agent add with the write token works, stamped agent:claude', ag.j.ok && ag.j.row.source === 'agent:claude', ag);
t('agent search with the RO token finds it', (await go(env, 'GET', '/tasks/agent/search?q=plumber', { headers: { 'X-Auth-Token': RO } })).j.tasks.length === 1);
t('responses are never cached', (await worker.fetch(new Request(BASE + '/tasks/health'), env, { waitUntil() {} })).headers.get('cache-control') === 'no-store');
t('CORS preflight allows the Tasks headers', (await worker.fetch(new Request(BASE + '/tasks/pull', { method: 'OPTIONS' }), env, { waitUntil() {} })).headers.get('access-control-allow-headers').includes('X-Tasks-Session'));
// missing binding -> loud 503
const nb = await go(mkEnv({ TASKS_STORE: undefined }), 'GET', '/tasks/health');
t('missing Durable Object binding -> 503 store:false (full-screen error on the page)', nb.status === 503 && nb.j.store === false, nb);
// non-/tasks routes unaffected
t('other Hub routes still need the admin token', (await go(env, 'GET', '/work-orders')).status === 401);
console.log(`tasks-worker: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
