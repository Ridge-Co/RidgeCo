// Manual UI check for rc-draft.js (Dec 18 2026, "Recovered unsaved entries" bar). Needs Playwright + Chromium, so it is not in the
// node --test suite; run it by hand:  node test/manual-verify-draft-bar-ui.mjs   (PLAYWRIGHT_BROWSERS_PATH if your browsers live elsewhere)
// Serves the repo on localhost, answers every Worker call with a stub, and checks on index.html and submit.html:
//   type in a form -> reload -> the bar lists the field by name and value -> Restore -> reload -> no bar
//   save a form -> reload -> no bar;  change a filter / search -> reload -> no bar;  per-entry Restore and Discard all.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let chromium;
for (const base of [ROOT + '/', '/opt/npm-tools/node_modules/', process.cwd() + '/']) {
  try { chromium = createRequire(base)('playwright').chromium; } catch (e) { chromium = null; } // silent-ok: try the next place playwright might be installed
  if (chromium) break;
}
if (!chromium) { console.log('playwright is not installed; npm i playwright, then rerun'); process.exit(2); }

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (p.startsWith(ROOT) && fs.existsSync(p) && fs.statSync(p).isFile()) { r.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); r.end(fs.readFileSync(p)); }
  else { r.writeHead(404); r.end(); }
}).listen(0);
const BASE = 'http://localhost:' + srv.address().port + '/';

let n = 0, bad = 0;
const ok = (c, m) => { n++; if (!c) { bad++; console.log('FAIL — ' + m); } else console.log('PASS — ' + m); };
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 412, height: 860 } });
await ctx.route(/workers\.dev|ridgeco\.app\/(api|workorder)/, (r) => {
  const u = r.request().url();
  if (/\/workorder$/.test(u) && r.request().method() === 'POST') return r.fulfill({ status: 200, contentType: 'application/json', body: '{"id":"WO-9999"}' });
  return r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":false,"error":"stub"}' });
});
const page = await ctx.newPage();
page.on('pageerror', () => {}); // the stubbed Worker makes some page scripts error; that is not what this checks
const bar = () => page.$('#rc-draft-bar');
const settle = (ms = 2200) => page.waitForTimeout(ms);
// filters sit behind the login screen in this stubbed run, so they are changed the way a person's typing reaches the page: value + input/change events
const typeHidden = (sel, v) => page.evaluate(([sel, v]) => { const el = document.querySelector(sel); if (el.tagName === 'SELECT') { el.selectedIndex = Math.min(1, el.options.length - 1); } else el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); }, [sel, v]);

// ── index.html (the Hub) ───────────────────────────────────────────────────
await page.goto(BASE + 'index.html'); await settle(600);
await page.evaluate(() => { localStorage.clear(); document.getElementById('modal-new-wo').classList.add('open'); });
await page.fill('#wo-desc', 'Kitchen faucet leaking under the sink');
await page.fill('#wo-room', 'Kitchen');
await typeHidden('#wo-filter'); // filter outside any form: must never be kept
await typeHidden('#wo-search', '1253');
await typeHidden('#f-owner');
await settle(1000);
await page.reload(); await settle();
let b = await bar();
ok(!!b, 'Hub: after a reload the bar appears');
let txt = b ? await b.innerText() : '';
ok(/Description:\s*Kitchen faucet leaking under the sink/.test(txt), 'Hub: the bar lists the field by its label and value ("Description: Kitchen faucet...")');
ok(/Room \/ Area:\s*Kitchen/.test(txt) && !/optional/.test(txt), 'Hub: the label drops the "(optional ...)" hint');
ok(/NEW WORK ORDER/i.test(txt), 'Hub: entries are grouped under the window title (New work order)');
ok(!/1253|Search/i.test(txt), 'Hub: the WO search box and filters are not offered');
ok(/2 unsaved entries/.test(txt), 'Hub: the count is 2 (filters not counted)');
await page.screenshot({ path: '/tmp/draft-bar-hub-412.png' });

// per-entry restore: only Room
await page.click('#rc-draft-bar [data-rc-entry="wo-room"] button');
ok(await page.inputValue('#wo-room') === 'Kitchen', 'Hub: per-entry Restore fills that one field');
txt = (await bar()) ? await (await bar()).innerText() : '';
ok(/1 unsaved entry/.test(txt) && !/Room/.test(txt), 'Hub: the restored entry leaves the list, the other stays');
await settle(1200); // give the autosave its chance to (wrongly) re-save the restore
await page.reload(); await settle();
txt = (await bar()) ? await (await bar()).innerText() : '';
ok(/Description/.test(txt) && !/Room/.test(txt), 'Hub: after a reload only the un-restored entry is offered (restore did not re-save)');
await page.click('text=Restore all');
ok(!(await bar()), 'Hub: Restore all closes the bar');
ok(await page.inputValue('#wo-desc') === 'Kitchen faucet leaking under the sink', 'Hub: Restore all filled the description');
await settle(1200);
await page.reload(); await settle();
ok(!(await bar()), 'Hub: after Restore all and a reload there is no bar (the bar no longer comes back)');

// saved form: a window that closes after saving clears its draft
await page.evaluate(() => document.getElementById('modal-new-wo').classList.add('open'));
await page.fill('#wo-desc', 'Replace smoke detector');
await settle(1000);
await page.evaluate(() => closeModal('modal-new-wo'));
await page.reload(); await settle();
ok(!(await bar()), 'Hub: a form saved and closed is not offered back after a reload');

// filter only
await typeHidden('#wo-search', 'Streeper');
await typeHidden('#wo-sort');
await typeHidden('#prop-view');
await settle(1000);
await page.reload(); await settle();
ok(!(await bar()), 'Hub: changing a filter, sort or search shows no bar after a reload');

// Discard all
await page.evaluate(() => document.getElementById('modal-new-wo').classList.add('open'));
await page.fill('#wo-desc', 'Throw this away');
await settle(1000);
await page.reload(); await settle();
await page.click('text=Discard all');
await page.reload(); await settle();
ok(!(await bar()), 'Hub: Discard all empties storage (no bar on the next reload)');

// an old Dec 2 draft ({id: value}) is still offered for a real field, and its filters are dropped
await page.evaluate(() => localStorage.setItem('rc_draft:' + location.pathname, JSON.stringify({ t: Date.now(), f: { 'wo-desc': 'Old style draft', 'wo-filter': 'open', 'f-owner': 'x' } })));
await page.reload(); await settle();
txt = (await bar()) ? await (await bar()).innerText() : '';
ok(/Description:\s*Old style draft/.test(txt) && /1 unsaved entry/.test(txt), 'Hub: a draft saved by the old code is shown with its label; its filters are dropped');
await page.click('text=Discard all');

// ── submit.html (tenant portal) ────────────────────────────────────────────
await page.goto(BASE + 'submit.html?t=test'); await settle(600);
await page.evaluate(() => { localStorage.clear(); document.getElementById('form-screen').style.display = 'block'; });
await page.selectOption('#trade-select', 'Plumbing');
await page.fill('#description', 'Bathtub drain is slow');
await settle(1000);
await page.reload(); await settle();
txt = (await bar()) ? await (await bar()).innerText() : '';
ok(/Describe the Issue:\s*Bathtub drain is slow/.test(txt), 'Tenant page: the bar names the field ("Describe the Issue") and its value');
ok(/Type of Issue:\s*Plumbing/.test(txt), 'Tenant page: a menu entry shows the chosen option');
ok(/Work order request/.test(txt), 'Tenant page: grouped under "Work order request"');
await page.screenshot({ path: '/tmp/draft-bar-tenant-412.png' });
await page.click('text=Restore all');
await settle(1200);
await page.reload(); await settle();
ok(!(await bar()), 'Tenant page: after Restore and a reload there is no bar');
// a real successful submit clears the draft
await page.evaluate(() => { document.getElementById('form-screen').style.display = 'block'; window.tenantData = window.tenantData || { property_id: 'P1', unit_id: '', tenant_id: 'T1' }; });
await page.selectOption('#trade-select', 'Plumbing');
await page.fill('#description', 'Toilet runs all night');
await settle(1000);
await page.evaluate(() => submitRequest());
await page.waitForSelector('#success-screen', { state: 'visible', timeout: 5000 }).catch(() => null);
ok(await page.isVisible('#success-screen'), 'Tenant page: the stubbed submit succeeded');
await page.reload(); await settle();
ok(!(await bar()), 'Tenant page: a submitted request is not offered back after a reload');

// desktop look
await page.setViewportSize({ width: 1366, height: 900 });
await page.goto(BASE + 'index.html'); await settle(600);
await page.evaluate(() => { document.getElementById('modal-new-wo').classList.add('open'); });
await page.fill('#wo-desc', 'Desktop screenshot');
await settle(1000);
await page.reload(); await settle();
await page.screenshot({ path: '/tmp/draft-bar-hub-1366.png' });
await page.click('text=Discard all');

await browser.close(); srv.close();
console.log('manual-verify-draft-bar-ui: ' + (n - bad) + '/' + n + ' passing');
if (bad) process.exit(1);
