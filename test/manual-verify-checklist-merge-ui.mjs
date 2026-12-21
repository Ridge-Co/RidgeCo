// Browser pass for the checklist merge (Dec 21 2026, queue 451). Real vendor.html, wo.html and index.html functions, real saveChecklist from worker.js
// behind the mocked network, at 412 and 1366 px, English and Spanish. Run: node test/manual-verify-checklist-merge-ui.mjs [screenshot dir]
import { chromium } from 'playwright';
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), shots = process.argv[2] || '';
const src = fs.readFileSync(root + '/worker.js', 'utf8');
const grab = sig => { const i = src.indexOf(sig); return src.slice(i, src.indexOf('\n}\n', i) + 3); };
let slow = 0, oldWorker = false, cell = '', pass = 0, fail = 0; const ok = (c, m, x) => { c ? pass++ : fail++; console.log((c ? '  ✓ ' : '  ✗ FAIL: ') + m + (c || x === undefined ? '' : ' ' + JSON.stringify(x))); };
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
    if (/\/wo\/(shared\/)?checklist/.test(u)) { const b = rt.request().postDataJSON(); if (slow) await new Promise(r => setTimeout(r, slow)); if (oldWorker) { cell = typeof b.checklist === 'string' ? b.checklist : JSON.stringify(b.checklist); out = { status: 200, body: { success: true } }; } else out = await save({}, Object.assign(b, { wo_id: 'WO-9' }), 'vendor'); }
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
  // review R2: a tick made while a save is on its way
  set([L('La', 'A'), L('Lb', 'B')]); await mount(); slow = 400; await page.locator('#zz .clbox').first().check(); await page.locator(btn).click(); await page.waitForTimeout(100);
  await page.locator('#zz .clbox').nth(1).check(); await page.waitForTimeout(1200); slow = 0;
  ok(get().every(l => l.done) && await page.locator('#zz .clbox').nth(1).isChecked(), 'a tick made during a save is saved too', get());
  // review R3: same words twice, list saved before ids existed
  cell = JSON.stringify([{ t: 'Bulb', done: true }, { t: 'Bulb', done: false }]); await mount(); await page.locator('#zz .clbox').nth(1).check(); await page.locator(btn).click(); await page.waitForTimeout(250);
  ok(get().length === 2 && get()[1].done === true, 'same words twice: the right one is ticked', get());
  // review R7: one line missing its note does not hold back the others
  set([L('La', 'A'), L('Lb', 'B')]); await mount(); await page.locator('#zz .clbox').first().check(); await page.locator('#zz select').nth(1).selectOption('other'); await page.locator(btn).click(); await page.waitForTimeout(250);
  ok(get()[0].done && get()[1].code === '' && /note|nota/i.test(await msg()), 'the other ticks still save, and the note is asked for', await msg());
  await page.locator('#zz input[type=text]').nth(1).fill('dog'); await page.locator(btn).click(); await page.waitForTimeout(250);
  ok(get()[1].code === 'other' && get()[1].why === 'dog' && await page.locator('#zz select').nth(1).inputValue() === 'other', 'then adding the note saves "Other" with it', get());
  for (const ids of [true, false]) { cell = JSON.stringify(ids ? [L('La', 'A'), L('Lb', 'B')] : [{ t: 'A' }, { t: 'B' }]); await mount(); await page.locator('#zz .clbox').first().check(); await page.locator('#zz select').nth(1).selectOption('parts'); await page.locator('#zz input[type=text]').nth(1).fill('n'.repeat(310)); await page.locator(btn).click(); await page.waitForTimeout(250);
  await page.locator('#zz input[type=text]').nth(1).fill('short'); await page.locator(btn).click(); await page.waitForTimeout(250);
  ok(get()[1].code === 'parts' && get()[1].why === 'short', 'a refused note can be shortened and saved, reason kept' + (ids ? '' : ' (list without ids)'), get()); }
  // new page, Worker not updated yet
  oldWorker = true; set([L('La', 'A'), L('Lb', 'B')]); await mount(); await page.locator('#zz .clbox').first().check(); await page.locator(btn).click(); await page.waitForTimeout(250); oldWorker = false;
  ok(get().length === 2 && get()[0].done, 'new page with the old Worker: list intact, tick saved', get());
  cell = '{bad'; await mount(); set([L('La', 'A')]); await mount(); cell = '{bad'; await page.locator('#zz .clbox').first().check(); await page.locator(btn).click(); await page.waitForTimeout(250); ok(cell === '{bad' && !/✓/.test(await msg()), 'an unreadable list is never overwritten', await msg());
  ok(await page.evaluate(() => { const d = document.getElementById('zz'); return d.scrollWidth <= d.clientWidth; }), 'no sideways scroll');
  // ── share link page ──
  await page.goto(base + 'wo.html'); await page.waitForTimeout(400); set([L('La', 'Fix sink'), L('Lb', 'Check fan', { inv: false })]);
  await page.evaluate(([c, lang]) => { LANG = lang; WO = 'WO-9'; VIEW = 'x'; const d = document.createElement('div'); d.id = 'zz'; d.style.cssText = 'position:fixed;inset:0;overflow:auto;background:#fff;z-index:99999;padding:12px'; document.body.appendChild(d); d.innerHTML = clRow({ Checklist: c }); }, [cell, lang]);
  await page.locator('#zz .clbox').first().check(); await page.locator('#zz button').click(); await page.waitForTimeout(300);
  ok(get()[0].done && get()[1].inv === false && await page.locator('#cl-msg.ok').count() === 1, 'share link: tick saved, other keys kept', await page.locator('#cl-msg').innerText());
  slow = 400; await page.locator('#zz button').click(); await page.waitForTimeout(60); await page.locator('#zz .clbox').nth(1).check(); await page.waitForTimeout(1300); slow = 0;
  ok(get()[1].done === true, 'share link: a tick made during a save is saved too', get());
  await page.locator('#zz .clbox').nth(1).uncheck(); await page.locator('#zz select').nth(1).selectOption('other'); await page.locator('#zz .clbox').first().uncheck(); await page.locator('#zz button').click(); await page.waitForTimeout(250);
  await page.locator('#zz input[type=text]').nth(1).fill('dog'); await page.locator('#zz button').click(); await page.waitForTimeout(250);
  ok(get()[0].done === false && get()[1].code === 'other' && get()[1].why === 'dog', 'share link: "Other", then the note, both saved', get());
  await page.locator('#zz .clbox').first().check();
  await page.evaluate(() => { document.getElementById('zz').innerHTML = clRow({ Checklist: '[{"t":"A"},{"t":"B"}]' }); }); cell = '[{"t":"A"},{"t":"B"}]';
  await page.locator('#zz .clbox').first().check(); await page.locator('#zz select').nth(1).selectOption('parts'); await page.locator('#zz input[type=text]').nth(1).fill('n'.repeat(310)); await page.locator('#zz button').click(); await page.waitForTimeout(250);
  await page.locator('#zz input[type=text]').nth(1).fill('short'); await page.locator('#zz button').click(); await page.waitForTimeout(250);
  ok(get()[0].done && get()[1].code === 'parts' && get()[1].why === 'short', 'share link: a refused note shortened and saved, reason kept (list without ids)', get());
  oldWorker = true; await page.locator('#zz .clbox').first().uncheck(); await page.locator('#zz button').click(); await page.waitForTimeout(250); oldWorker = false;
  ok(await page.locator('#cl-msg.ok').count() === 1 && get().length === 2, 'share link with the old Worker: saved, no false "reload"', await page.locator('#cl-msg').innerText());
  ok(!errs.length, 'no page errors', errs); await page.close();
}
await br.close(); srv.close(); console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
