// Browser pass for the checklist merge (Dec 21 2026, queue 451). Real vendor.html, wo.html and index.html functions, real saveChecklist from worker.js
// behind the mocked network, at 412 and 1366 px, English and Spanish. Run: node test/manual-verify-checklist-merge-ui.mjs [screenshot dir]
import { chromium } from 'playwright';
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), shots = process.argv[2] || '';
const src = fs.readFileSync(root + '/worker.js', 'utf8');
const grab = sig => { const i = src.indexOf(sig); return src.slice(i, src.indexOf('\n}\n', i) + 3); };
let cell = '', pass = 0, fail = 0; const ok = (c, m, x) => { c ? pass++ : fail++; console.log((c ? '  ✓ ' : '  ✗ FAIL: ') + m + (c || x === undefined ? '' : ' ' + JSON.stringify(x))); };
const D = { json: (o, s) => ({ status: s || 200, body: o }), ensureColumns: async () => {}, invalidateTabCache: () => {}, fetchTab: async () => [{ ID: 'WO-9', Checklist: cell }], findWO: a => a[0],
  updateWOFields: async (e, i, f) => { cell = f.Checklist; }, reportFailure: async () => {}, softFail: async () => {}, logWOAudit: async () => {}, parseJsonCell: (c, f) => { try { return c ? JSON.parse(c) : f; } catch (e) { return f; } } };
const save = new Function(...Object.keys(D), src.slice(src.indexOf('const CHECKLIST_REASONS = ['), src.indexOf("// role: 'vendor' for a vendor session")) + grab('function parseChecklistItems(') + grab('async function saveChecklist(') + 'return saveChecklist;')(...Object.values(D));
const L = (id, t, o) => Object.assign({ id, t, done: false, code: '', why: '' }, o), set = a => { cell = JSON.stringify(a); }, get = () => JSON.parse(cell);
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': f.endsWith('.html') ? 'text/html' : f.endsWith('.js') ? 'text/javascript' : f.endsWith('.css') ? 'text/css' : 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const base = 'http://127.0.0.1:' + srv.address().port + '/';
const br = await chromium.launch();
for (const [w, h] of [[412, 915], [1366, 768]]) for (const lang of ['en', 'es']) {
  console.log(w + 'px ' + lang);
  const page = await br.newPage({ viewport: { width: w, height: h } }); const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.route(u => !u.href.startsWith(base), async rt => {
    const u = rt.request().url(); if (rt.request().method() === 'OPTIONS') return rt.fulfill({ status: 200, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*' } });
    let out = { status: 200, body: {} };
    if (/\/wo\/(shared\/)?checklist/.test(u)) { const b = rt.request().postDataJSON(); out = await save({}, Object.assign(b, { wo_id: 'WO-9' }), 'vendor'); }
    return rt.fulfill({ status: out.status, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify(out.body) });
  });
  // ── vendor portal ──
  await page.goto(base + 'vendor.html'); await page.waitForTimeout(400);
  const mount = async () => page.evaluate(([c, lang]) => { window.LANG = lang; try { LANG = lang; } catch (e) {} window._wos = [{ ID: 'WO-9', Checklist: c }]; window.session = window.session || {}; try { session = { vendor_id: 'V1', vendor_name: 'T' }; } catch (e) {}
    let d = document.getElementById('zz'); if (!d) { d = document.createElement('div'); d.id = 'zz'; d.style.cssText = 'position:fixed;inset:0;overflow:auto;background:#fff;z-index:99999;padding:12px'; document.body.appendChild(d); } d.innerHTML = buildVendorChecklist(window._wos[0], 0); }, [cell, lang]);
  const btn = '#zz button', msg = () => page.locator('#cl-msg-0').innerText();
  set([L('La', 'Fix sink'), L('Lb', 'Check fan')]); await mount();
  await page.locator('#zz .clbox').first().check(); set([...get(), L('Lc', 'Added by Brett')]);
  await page.locator(btn).click(); await page.waitForTimeout(350);
  ok(get().length === 3 && get()[0].done && get()[2].t === 'Added by Brett', 'vendor tick saved and Brett\'s new line kept');
  ok(await page.locator('#zz .clbox').count() === 3 && await page.locator('#zz .clbox').first().isChecked(), 'the card refreshed to show the new line');
  ok((lang === 'es' ? /cambió esta lista/ : /changed this list/).test(await msg()), 'the vendor is told in their language', await msg());
  if (shots) await page.screenshot({ path: `${shots}/vendor-${w}-${lang}.png` });
  await page.locator('#zz select').nth(1).selectOption('other'); await page.locator(btn).click(); await page.waitForTimeout(250);
  ok(get()[1].code === '' && (lang === 'es' ? /Escriba una nota/ : /Write a note/).test(await msg()), '"Other" without a note is not saved and says why', await msg());
  await page.locator('#zz input[type=text]').nth(1).fill('dog in yard'); await page.locator(btn).click(); await page.waitForTimeout(250);
  ok(get()[1].code === 'other' && get()[1].why === 'dog in yard' && /Saved|Guardad/.test(await msg()), 'with a note it saves', await msg());
  await page.locator('#zz .clbox').first().uncheck(); await page.locator(btn).click(); await page.waitForTimeout(250); ok(get()[0].done === false, 'a vendor can undo their own tick');
  set(get().filter(l => l.id !== 'La')); await page.locator('#zz .clbox').first().check(); await page.locator(btn).click(); await page.waitForTimeout(300);
  ok(get().length === 2 && !get().some(l => l.t === 'Fix sink') && !/^✓/.test(await msg()), 'a line Brett removed does not come back, and no green Saved', await msg());
  cell = '{bad'; await page.locator('#zz .clbox').first().check(); await page.locator(btn).click(); await page.waitForTimeout(250); ok(cell === '{bad' && !/✓/.test(await msg()), 'an unreadable list is never overwritten', await msg());
  ok(await page.evaluate(() => { const d = document.getElementById('zz'); return d.scrollWidth <= d.clientWidth; }), 'no sideways scroll');
  // ── share link page ──
  await page.goto(base + 'wo.html'); await page.waitForTimeout(400); set([L('La', 'Fix sink'), L('Lb', 'Check fan', { inv: false })]);
  await page.evaluate(([c, lang]) => { LANG = lang; WO = 'WO-9'; VIEW = 'x'; const d = document.createElement('div'); d.id = 'zz'; d.style.cssText = 'position:fixed;inset:0;overflow:auto;background:#fff;z-index:99999;padding:12px'; document.body.appendChild(d); d.innerHTML = clRow({ Checklist: c }); }, [cell, lang]);
  await page.locator('#zz .clbox').first().check(); await page.locator('#zz button').click(); await page.waitForTimeout(300);
  ok(get()[0].done && get()[1].inv === false && await page.locator('#cl-msg.ok').count() === 1, 'share link: tick saved, other keys kept', await page.locator('#cl-msg').innerText());
  ok(!errs.length, 'no page errors', errs); await page.close();
}
await br.close(); srv.close(); console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
