// Nov 30 2026 (Brett): the Split panel on the Receipt Reconciler page. Drives the real receipt-reconciler.html with every Worker call mocked,
// at phone (412) and desktop (1366) widths. Skips (loudly) when Playwright is not installed.
// Run: node test/receipt-reconciler-split-ui.test.mjs
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let chromium; try { ({ chromium } = createRequire(import.meta.url)('playwright')); } catch (e) { console.log('NOT RUN: Playwright is not installed here'); process.exit(0); }
let pass = 0, fail = 0; const ok = (c, n) => { if (c) { pass++; console.log('  ✓ ' + n); } else { fail++; console.log('  ✗ FAIL: ' + n); } };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': f.endsWith('.html') ? 'text/html' : f.endsWith('.js') ? 'text/javascript' : 'application/octet-stream' }); r.end(d); }); }).listen(0);
const origin = 'http://127.0.0.1:' + srv.address().port;
const today = new Date().toISOString().slice(0, 10), d = n => new Date(Date.now() - n * 86400000).toISOString().slice(0, 10);
const props = [{ ID: '52', Address: '1928 E 28th St', Active: 'TRUE' }, { ID: '14', Address: '2100 Walbrook Ave', Active: 'TRUE' }];
const wos = [{ ID: 'WO-1288', Property_ID: '52', Status: 'In Progress', Description: 'dryer vent', Created_Date: d(5) }, { ID: 'WO-1020', Property_ID: '14', Status: 'In Progress', Description: 'walbrook duct', Created_Date: d(8) }];
const q = (o) => Object.assign({ Status: 'pending', Vendor: 'Home Depot', Total: '231.02', Receipt_Date: '2026-07-06', Received_Date: new Date().toISOString(), Card_Last4: '', Invoice_Number: 'WK31235957', items: [], items_summary: [], duplicate_evidence: [], rescan_matches: [], Active: 'TRUE', Source_File_ID: 'f1', Source_File_URL: 'https://drive.example/f1', suggestion: { category: 'billable', action: 'need_property', flags: [] } }, o);
const pending = [q({ ID: '1' })];
const calls = []; let splitResponse = null;
const mock = (u, method) => {
  const p = u.pathname;
  if (p === '/receipt-recon/queue') return u.searchParams.get('status') === 'confirmed' ? [] : pending;
  if (p === '/properties') return props; if (p === '/workorders') return wos; if (p === '/units') return [];
  if (p === '/receipt-recon/cards') return { ok: true, mine: [], customer: [], customer_from_secret: false, errors: [] };
  if (p === '/receipt-recon/rules') return { ok: true, rules: [] };
  if (p === '/receipt-recon/split') return splitResponse;
  return method === 'GET' ? [] : { ok: true, success: true };
};
const browser = await chromium.launch();
async function run(label, viewport, mobile) {
  console.log(label);
  calls.length = 0;
  splitResponse = { ok: true, split: true, id: '1', total: '231.02', parts: [{ part: '1/2', receipt_id: '1000', wo_id: 'WO-1288', amount: '115.51', invoice_link: { linked: true } }, { part: '2/2', receipt_id: '1001', wo_id: 'WO-1020', amount: '115.51', invoice_link: { linked: true } }] };
  const ctx = await browser.newContext({ viewport, isMobile: mobile, hasTouch: mobile, serviceWorkers: 'block' });
  await ctx.addInitScript(() => { try { localStorage.setItem('mh_auth', 'x'); } catch (e) {} });
  await ctx.route('**/*', async route => {
    const r = route.request(), u = new URL(r.url());
    if (u.origin === origin) return route.continue();
    if (/workers\.dev$/.test(u.hostname)) {
      const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
      if (r.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
      if (r.method() === 'POST') calls.push({ path: u.pathname, body: JSON.parse(r.postData() || '{}') });
      return route.fulfill({ status: 200, contentType: 'application/json', headers: cors, body: JSON.stringify(mock(u, r.method())) });
    }
    return ['font', 'image', 'stylesheet'].includes(r.resourceType()) ? route.continue() : route.abort();
  });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(String(e).slice(0, 160))); page.on('dialog', dl => { errs.push('dialog: ' + dl.message().slice(0, 60)); dl.dismiss(); });
  await page.goto(origin + '/receipt-reconciler.html'); await page.waitForSelector('#rc1', { timeout: 15000 });
  const txt = sel => page.locator(sel).first().innerText();
  const go = page.locator('#rc1-splitgo');

  ok(await page.locator('#rc1 button:has-text("Split across several jobs")').count() === 1, 'the card has a Split button');
  await page.locator('#rc1 button:has-text("Split across several jobs")').click();
  ok(await page.locator('#rc1 .rc-split-row').count() === 2, 'it opens with two rows');
  ok(/Assigned \$0\.00 of \$231\.02/.test(await txt('#rc1-splitsum')) || /Assigned \$231\.02 of \$231\.02/.test(await txt('#rc1-splitsum')), 'live line shows Assigned vs the receipt total');
  ok(await go.isDisabled(), 'Confirm split is OFF while rows have no work order');
  ok(/needs a work order/.test(await txt('#rc1-splitsum')), 'it says plainly what is missing');

  // Row 1 -> 1928 E 28th / WO-1288, Row 2 -> Walbrook / WO-1020
  await page.locator('#rc1-sp-p-0').selectOption('52'); await page.locator('#rc1-sp-w-0').selectOption('WO-1288');
  await page.locator('#rc1-sp-p-1').selectOption('14'); await page.locator('#rc1-sp-w-1').selectOption('WO-1020');
  ok(await page.locator('#rc1-sp-a-0').inputValue() === '115.51' && await page.locator('#rc1-sp-a-1').inputValue() === '115.51', 'evenly: $231.02 shows $115.51 and $115.51');
  ok(await page.locator('#rc1-sp-q-0').inputValue() === '50' && await page.locator('#rc1-sp-q-1').inputValue() === '50', 'evenly: percents show 50 and 50');
  ok(/Assigned \$231\.02 of \$231\.02 · Remaining \$0\.00/.test(await txt('#rc1-splitsum')), 'Remaining reads $0.00');
  ok(await go.isEnabled(), 'Confirm split turns ON when the rows add up and have places to go');

  // dollar amount mode
  await page.locator('#rc1 input[value="amount"]').check();
  await page.locator('#rc1-sp-a-0').fill('100'); await page.locator('#rc1-sp-a-1').fill('100');
  ok(/Assigned \$200\.00 of \$231\.02 · Remaining \$31\.02/.test(await txt('#rc1-splitsum')) && await go.isDisabled(), 'amount mode: short by $31.02, Confirm OFF');
  ok(/Add \$31\.02 more/.test(await txt('#rc1-splitsum')), 'tells him how much to add');
  await page.locator('#rc1-sp-a-1').fill('140');
  ok(/over by \$8\.98/.test(await txt('#rc1-splitsum')) && await go.isDisabled(), 'amount mode: over by $8.98, Confirm OFF');
  await page.locator('#rc1-sp-a-1').fill('131.02');
  ok(await go.isEnabled(), 'amount mode: $100.00 + $131.02 matches, Confirm ON');

  // percent mode
  await page.locator('#rc1 input[value="percent"]').check();
  await page.locator('#rc1-sp-q-0').fill('60'); await page.locator('#rc1-sp-q-1').fill('30');
  ok(/add up to 90%/.test(await txt('#rc1-splitsum')) && await go.isDisabled(), 'percent mode: 60 + 30 = 90%, Confirm OFF');
  await page.locator('#rc1-sp-q-1').fill('40');
  ok(await page.locator('#rc1-sp-a-0').inputValue() === '138.61' && await page.locator('#rc1-sp-a-1').inputValue() === '92.41' && await go.isEnabled(), 'percent mode: 60/40 shows $138.61 + $92.41, Confirm ON');

  // duplicate destination, extra row, remove row, expense row
  await page.locator('#rc1 input[value="even"]').check();
  await page.locator('#rc1-sp-m-1').fill('WO-1288');
  ok(/same place/.test(await txt('#rc1-splitsum')) && await go.isDisabled(), 'two rows on the same work order are flagged, Confirm OFF');
  await page.locator('#rc1-sp-m-1').fill('');
  await page.locator('#rc1-sp-w-1').selectOption('WO-1020');
  await page.locator('#rc1 button:has-text("+ Add a row")').click();
  ok(await page.locator('#rc1 .rc-split-row').count() === 3 && /Row 3 needs a work order/.test(await txt('#rc1-splitsum')), 'Add a row gives a third row that needs a destination');
  await page.locator('#rc1-sp-x-2').check();
  ok(await go.isEnabled() && await page.locator('#rc1-sp-a-0').inputValue() === '77.01' && await page.locator('#rc1-sp-a-2').inputValue() === '77.00', 'business-expense row needs no work order; three-way even is $77.01 / $77.01 / $77.00');
  await page.locator('#rc1 .rc-split-row[data-k="2"] button:has-text("Remove row")').click();
  ok(await page.locator('#rc1 .rc-split-row').count() === 2 && await go.isEnabled(), 'Remove row drops it and recalculates');
  await page.locator('#rc1 .rc-split-row[data-k="1"] button:has-text("Remove row")').click();
  ok(await page.locator('#rc1 .rc-split-row').count() === 2, 'cannot go below two rows');
  // typed WO number that does not exist
  await page.locator('#rc1-sp-m-1').fill('9999');
  ok(/no work order with the number "9999"/.test(await txt('#rc1-splitsum')) && await go.isDisabled(), 'a typed work order number that does not exist is flagged');
  await page.locator('#rc1-sp-m-1').fill('WO-1020');
  ok(await go.isEnabled(), 'a typed valid work order number works');

  // changing the receipt total above re-checks live
  await page.locator('#rc1-amt').fill('300.00');
  ok(/Assigned \$300\.00 of \$300\.00/.test(await txt('#rc1-splitsum')) && await page.locator('#rc1-sp-a-0').inputValue() === '150.00', 'editing the receipt amount above recalculates the split');
  await page.locator('#rc1-amt').fill('231.02');

  // layout: nothing overflows sideways, tap targets big enough on a phone
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  ok(over <= 1, 'no sideways overflow (' + over + 'px)');
  if (mobile) {
    const small = await page.evaluate(() => [...document.querySelectorAll('#rc1-splitbox input,#rc1-splitbox select,#rc1-splitbox button')].filter(e => e.offsetParent && e.getBoundingClientRect().height < 40 && e.type !== 'radio' && e.type !== 'checkbox').length);
    ok(small === 0, 'every field and button in the panel is at least 40px tall on a phone (' + small + ' too small)');
  }

  // post
  await go.click(); await page.waitForTimeout(500);
  const sp = calls.filter(c => c.path === '/receipt-recon/split');
  ok(sp.length === 1 && sp[0].body.id === '1' && sp[0].body.mode === 'even' && sp[0].body.amount === '231.02' && sp[0].body.parts.length === 2, 'posts /receipt-recon/split once with the mode, total and two parts');
  ok(sp[0].body.parts[0].wo_id === 'WO-1288' && sp[0].body.parts[1].wo_id === 'WO-1020' && sp[0].body.parts[0].property_id === '52', 'parts carry the work orders and properties');
  ok(!calls.some(c => c.path === '/receipt-recon/confirm'), 'the single-receipt confirm was not called');
  ok(await page.locator('#rc1').count() === 0, 'a successful split takes the card out of Pending');
  ok(errs.length === 0, 'no page errors or pop-ups (' + errs.join(' | ') + ')');
  await ctx.close();
}
await run('phone 412px', { width: 412, height: 915 }, true);
await run('desktop 1366px', { width: 1366, height: 900 }, false);

// failure path: the server refuses -> message on the card, buttons come back, card stays
console.log('server refusal');
{
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await ctx.addInitScript(() => { try { localStorage.setItem('mh_auth', 'x'); } catch (e) {} });
  splitResponse = { error: 'Part 2 of 2 was not saved (sheet down). The earlier part was pulled back.' };
  await ctx.route('**/*', async route => {
    const r = route.request(), u = new URL(r.url());
    if (u.origin === origin) return route.continue();
    if (/workers\.dev$/.test(u.hostname)) {
      const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
      if (r.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
      const isSplit = u.pathname === '/receipt-recon/split';
      return route.fulfill({ status: isSplit ? 500 : 200, contentType: 'application/json', headers: cors, body: JSON.stringify(mock(u, r.method())) });
    }
    return ['font', 'image', 'stylesheet'].includes(r.resourceType()) ? route.continue() : route.abort();
  });
  const page = await ctx.newPage(); await page.goto(origin + '/receipt-reconciler.html'); await page.waitForSelector('#rc1', { timeout: 15000 });
  await page.locator('#rc1 button:has-text("Split across several jobs")').click();
  await page.locator('#rc1-sp-p-0').selectOption('52'); await page.locator('#rc1-sp-w-0').selectOption('WO-1288');
  await page.locator('#rc1-sp-p-1').selectOption('14'); await page.locator('#rc1-sp-w-1').selectOption('WO-1020');
  await page.locator('#rc1-splitgo').click(); await page.waitForTimeout(500);
  ok(/Part 2 of 2 was not saved/.test(await page.locator('#rc1-splitstatus').innerText()), 'the refusal reason is shown on the card in plain words');
  ok(await page.locator('#rc1').count() === 1 && await page.locator('#rc1-splitgo').isEnabled(), 'the card stays and Confirm split comes back so he can retry');
  await ctx.close();
}
await browser.close(); srv.close();
console.log(`\n${pass} passed, ${fail} failed`); if (fail) process.exit(1);
