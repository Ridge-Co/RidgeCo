// Queue #226: runs scripts/smoke-portals.mjs against a MOCK (local static server for the pages, Worker calls answered inside the browser
// and inside Node's fetch). Proves the wiring: green path, a broken page turns it red and names page + step, the test window is closed
// after every run, and a non-GET to production is blocked and fails the run. It does NOT prove the real staging/production Workers.
// Needs Playwright + Chromium.  Run from the repo root:  node test/manual-verify-portal-smoke.mjs
import { createRequire } from 'node:module'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import assert from 'node:assert';
const { chromium } = createRequire(import.meta.url)('playwright');
import { run } from '../scripts/smoke-portals.mjs';
const ROOT = process.cwd(), STG = 'https://maintenance-hub-staging.brett-2f8.workers.dev', PRD = 'https://maintenance-hub.brett-2f8.workers.dev', TOKEN = 'tok_SECRET_mock_1234';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webmanifest': 'application/json' };
let broken = '';
const server = http.createServer((req, res) => { const u = new URL(req.url, 'http://x'); const p = path.join(ROOT, decodeURIComponent(u.pathname)); fs.readFile(p, (e, d) => { if (e) { res.writeHead(404); return res.end('nf'); }
  let body = d; if (broken === 'script-error' && u.pathname.endsWith('/tenant.html')) body = Buffer.from(String(d).replace('</head>', '<script>throw new Error("deliberate smoke break")</script></head>'));
  if (broken === 'console-error' && u.pathname.endsWith('/tenant.html')) body = Buffer.from(String(d).replace('</head>', '<script>console.error("deliberate console break")</script></head>'));
  res.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); res.end(body); }); });
await new Promise(r => server.listen(0, r)); const PAGES = `http://localhost:${server.address().port}`;
let pass = 0, fail = 0; const t = async (n, f) => { try { await f(); pass++; console.log('PASS', n); } catch (e) { fail++; console.log('FAIL', n, '-', String(e.message).split('\n')[0]); } };
const J = (o, s = 200) => ({ status: s, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'content-type': 'application/json' }, body: JSON.stringify(o) });
function world(opts = {}) {
  const w = { windowOpen: false, windowCalls: [], prodWrites: 0, woList: opts.woList ?? [], stagingToken: [], ver: 'v1+1' };
  const handle = async (host, method, p, hdr, body) => {
    if (method === 'OPTIONS') return J({});
    if (host === 'stg' && p === '/staging/ui-test-window') { w.stagingToken.push(hdr['x-auth-token']); if (hdr['x-auth-token'] !== TOKEN) return J({ error: 'Unauthorized' }, 401); const m = JSON.parse(body).minutes; w.windowCalls.push(m); if (opts.closeFails && m === 0) return J({ ok: false }, 500); w.windowOpen = m > 0; return J({ ok: true, open: m > 0, until: m > 0 ? new Date(Date.now() + m * 60000).toISOString() : null, max_minutes: 120 }); }
    if (host === 'stg' && p === '/staging/ui-test-session') return J({ token: 'sess', tenant_id: 'T1', tenant_name: 'TEST Tenant', property_address: '1 TEST St', can_submit_wo: true, _testmode: true });
    if (opts.worker500 && host === 'stg' && p === '/version') return J({ error: 'boom' }, 500);
    if (p === '/version') return J({ version: (opts.stale && hdr['x-node'] ? 'v0+0' : w.ver) });
    if (host === 'stg' && p === '/tenant-workorders') return opts.listError ? J({ error: 'boom' }, 500) : J(w.woList);
    if (host === 'prd' && method !== 'GET') w.prodWrites++;
    return J({});
  };
  w.fetch = async (url, init = {}) => { init = { ...init, headers: { ...(init.headers || {}), 'x-node': '1' } }; const u = new URL(url); const host = url.startsWith(STG) ? 'stg' : url.startsWith(PRD) ? 'prd' : null; if (!host) throw new Error('unexpected fetch ' + url);
    const r = await handle(host, (init.method || 'GET'), u.pathname, Object.fromEntries(Object.entries(init.headers || {}).map(([k, v]) => [k.toLowerCase(), v])), init.body);
    return { ok: r.status < 400, status: r.status, json: async () => JSON.parse(r.body) }; };
  w.onContext = async (ctx, part) => { for (const [host, base] of [['stg', STG], ['prd', PRD]]) await ctx.route(base + '/**', async (route) => { const rq = route.request(); const r = await handle(host, rq.method(), new URL(rq.url()).pathname, rq.headers(), rq.postData()); await route.fulfill(r); }); };
  return w;
}
const realFetch = globalThis.fetch;
async function go(opts, extra = {}) { const w = world(opts); globalThis.fetch = (u, i) => (String(u).startsWith(STG) || String(u).startsWith(PRD)) ? w.fetch(String(u), i) : realFetch(u, i);
  const out = fs.mkdtempSync('/tmp/smoke-out-'); const logs = []; const r = await run({ token: TOKEN, stagingUrl: STG, prodUrl: PRD, pagesUrl: PAGES, outDir: out, log: (m) => logs.push(m), onContext: w.onContext, ...extra }); globalThis.fetch = realFetch; return { w, r, out, logs }; }
const card = { ID: 'WO-9', Status: 'New', Trade: 'Plumbing', Description: 'TEST leak', Priority: 'normal', Created_Date: '2026-12-01' };

await t('healthy run: green, screenshots taken, window closed', async () => { broken = ''; const { w, r, out, logs } = await go({ woList: [card] }); assert(!r.red, r.text); assert.deepStrictEqual(w.windowCalls.slice(-1), [0]); assert(!w.windowOpen); assert(fs.readdirSync(out).length >= 4, fs.readdirSync(out).join()); assert(!logs.join('\n').includes(TOKEN)); assert.strictEqual(w.prodWrites, 0); });
await t('empty list is fine (a real empty message is not "Loading")', async () => { const { r } = await go({ woList: [] }); assert(!r.red, r.text); });
await t('a script error on tenant.html turns it red and names the page and step; window still closed', async () => { broken = 'script-error'; const { w, r } = await go({ woList: [card] }); broken = ''; assert(r.red); assert(/tenant\.html/.test(r.text) && /no page errors|sign-in screen renders/.test(r.text), r.text); assert(!w.windowOpen); });
await t('the list failing to load is named', async () => { const { w, r } = await go({ listError: true }); assert(r.red && /staging \/ tenant\.html \/ list leaves Loading: the list is error/.test(r.text), r.text); assert(!w.windowOpen); });
await t('production build stamp not matching /version is red', async () => { const { r } = await go({ woList: [card], stale: true }); assert(r.red && /does not match the live \/version/.test(r.text), r.text); });
await t('a wrong token fails loudly and nothing is tested', async () => { const w = world(); globalThis.fetch = (u, i) => w.fetch(String(u), i); const r = await run({ token: 'bad_token_xx', stagingUrl: STG, prodUrl: PRD, pagesUrl: PAGES, outDir: '/tmp/smoke-bad', log: () => {}, onContext: w.onContext }); globalThis.fetch = realFetch; assert(r.red && /HTTP 401/.test(r.text) && !/bad_token_xx/.test(r.text), r.text); });
await t('no token: red with a plain message', async () => { const r = await run({ token: '', log: () => {} }); assert(r.red && /HUB_TEST_TOKEN is not set/.test(r.text)); });
await t('a window that will not close is itself red', async () => { const { r } = await go({ woList: [card], closeFails: true }); assert(r.red && /close the test window/.test(r.text), r.text); });
await t('production write is blocked and fails the run', async () => { // a page variant that POSTs to prod on load
  broken = ''; const w = world({ woList: [card] }); globalThis.fetch = (u, i) => (String(u).startsWith(STG) || String(u).startsWith(PRD)) ? w.fetch(String(u), i) : realFetch(u, i);
  const r = await run({ token: TOKEN, stagingUrl: STG, prodUrl: PRD, pagesUrl: PAGES, outDir: '/tmp/smoke-w', log: () => {}, onContext: async (ctx, part) => { await w.onContext(ctx, part); if (part === 'B') await ctx.addInitScript(() => { window.addEventListener('DOMContentLoaded', () => fetch('https://maintenance-hub.brett-2f8.workers.dev/workorder', { method: 'POST', body: '{}' }).catch(() => {})); }); } });
  globalThis.fetch = realFetch; assert(r.red && /look-only rule broken/.test(r.text) && /POST \/workorder/.test(r.text), r.text); assert(!/request failed/.test(r.text), 'a blocked non-GET must not also be counted as a failed request: ' + r.text); assert.strictEqual((r.text.match(/look-only rule broken/g) || []).length, 1, r.text); assert.strictEqual(w.prodWrites, 0); });
await t('a console.error on tenant.html turns it red and names the page and step; token never printed', async () => { broken = 'console-error'; const { w, r, logs } = await go({ woList: [card] }); broken = ''; assert(r.red && /staging \/ tenant\.html \/ no page errors, no sideways scroll: page error: console: deliberate console break/.test(r.text), r.text); assert(!w.windowOpen); assert(!(r.text + logs.join('\n')).includes(TOKEN)); });
await t('a Worker call answering 500 turns it red, path only, no query string, token never printed', async () => { const { w, r, logs } = await go({ woList: [card], worker500: true }); assert(r.red && /staging \/ tenant\.html \/ no page errors, no sideways scroll: page error: \/version answered HTTP 500/.test(r.text), r.text); assert(!/\?/.test((r.text.match(/answered HTTP 500[^\n]*/) || [''])[0])); assert(!w.windowOpen); assert(!(r.text + logs.join('\n')).includes(TOKEN)); });
await t('the green path stays green with the console and network watch on (no console errors, no 5xx from the mock Workers)', async () => { broken = ''; const { r } = await go({ woList: [card] }); assert(!r.red, r.text); });
server.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
