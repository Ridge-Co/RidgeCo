// Queue #467. Drives the REAL index.html + hub-checklist-plan.js with the REAL checklistPlan from worker.js behind the mocked network.
//   node test/manual-verify-template-checklists-ui.mjs [screenshot-folder]
import { chromium } from 'playwright';
import fs from 'node:fs';
import './_wo-status-global.mjs';
const src = fs.readFileSync('worker.js', 'utf8'), shots = process.argv[2] || '';
const block = src.slice(src.indexOf('const TPL_EVERY_DAYS'), src.indexOf('async function checklistPlanLoad'));
const { checklistPlan, tplChecklistFields } = new Function('WOStatus', block + 'return { checklistPlan, tplChecklistFields };')(globalThis.WOStatus);
let pass = 0, fail = 0; const ok = (c, m) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + m); };
const browser = await chromium.launch();
for (const [w, h] of [[412, 900], [1366, 900]]) {
  console.log('== ' + w);
  const db = { templates: [
    { ID: '8', Name: 'Appliance Service', Trade: 'Appliance', Active: 'TRUE', Description: '1. DISHWASHER\n[ ] Clean filter\n[ ] Seal rodent holes' },
    { ID: '9', Name: 'Owner two only', Trade: 'General', Owner_ID: '2', Active: 'TRUE', Checklist: JSON.stringify([{ t: 'Other owner item', rid: 'Rzzzzzzz1', every: '' }]) }],
    properties: [{ ID: 'P1', Address: '1 Test St', Owner_ID: '1', Active: 'TRUE' }], units: [{ ID: 'U1', Property_ID: 'P1', Unit_Label: '1' }, { ID: 'U2', Property_ID: 'P1', Unit_Label: '2' }],
    owners: [{ ID: '1', Company: 'Owner One', Active: 'TRUE' }, { ID: '2', Company: 'Owner Two', Active: 'TRUE' }],
    workorders: [{ ID: 'WO-1', Property_ID: 'P1', Unit_ID: 'U1', Status: 'Paid', Trade: 'Plumbing', Created_Date: '2026-12-01', Checklist: JSON.stringify([{ t: 'Seal rodent holes', done: true, at: '2026-12-01T15:00:00Z' }]) },
      { ID: 'WO-2', Property_ID: 'P1', Unit_ID: 'U2', Status: 'Assigned', Trade: 'Plumbing', Created_Date: '2026-12-20', Description: 'Leak', Checklist: JSON.stringify([{ id: 'L1', t: 'Fix leak', done: true }, { id: 'L2', t: 'Clean filter', done: false }]) }] };
  let failPlan = false; const posts = { wo: [], cl: [], tpl: [] };
  const page = await browser.newPage({ viewport: { width: w, height: h } }); const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.addInitScript(() => { try { localStorage.setItem('mh_auth', 'T'); } catch (e) {} });
  await page.route(/^https?:/, r => {
    const u = new URL(r.request().url()), p = u.pathname, b = r.request().method() === 'POST' ? JSON.parse(r.request().postData() || '{}') : null, g = k => u.searchParams.get(k) || '';
    const j = (o, s) => r.fulfill({ status: s || 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(o) });
    if (p === '/hub-bootstrap') return j({ ...db, tenants: [], vendors: [], invoices: [], keys: [] });
    if (p === '/wo-templates') return j(db.templates);
    if (p === '/wo-checklist-plan') return failPlan ? j({ error: 'Could not check' }, 503) : j({ ok: true, ...checklistPlan({ templates: db.templates, workorders: db.workorders, units: db.units, property: db.properties.find(x => x.ID === g('property_id')), unit_id: g('unit_id'), trade: g('trade'), type: g('type'), wo_id: g('wo_id'), defaults: g('defaults') === '1', picked: g('templates').split(',').filter(Boolean), today: '2026-12-29' }) });
    if (p === '/wo-template/update') { posts.tpl.push(b); const e = tplChecklistFields(b.fields); if (e) return j({ error: e }, 400); Object.assign(db.templates.find(t => t.ID === b.id), b.fields); return j({ success: true }); }
    if (p === '/workorder/notify-preview') return j({ items: [] });
    if (p === '/workorder') { posts.wo.push(b); return j({ id: 'WO-3' }); }
    if (p === '/wo/checklist') { posts.cl.push(b); return j({ success: true, checklist: b.checklist }); }
    return j(/list|pending|wishlist|s$/.test(p) ? [] : { success: true });
  });
  await page.goto('file://' + process.cwd() + '/index.html'); await page.waitForTimeout(900);
  const V = s => page.$eval(s, e => e.value), X = s => page.$eval(s, e => e.innerText), shot = async n => { if (shots) await page.screenshot({ path: `${shots}/${n}-${w}.png` }); };
  const wide = s => page.$eval(s, e => e.scrollWidth - e.clientWidth);
  const small = s => page.$$eval(s + ' button', b => b.filter(x => x.offsetParent && x.getBoundingClientRect().height < 43.5).map(x => x.textContent.trim()));
  ok(!errs.length, 'page loads without errors ' + errs.join('|'));
  // Template editor
  await page.evaluate(() => openManageTemplatesModal()); await page.waitForTimeout(200);
  ok(/Owner two only/.test(await X('#templates-list')), 'a template for one owner shows in the list');
  await page.evaluate(() => openEditTemplateModal('8')); await page.click('text=Move these lines into the checklist');
  ok((await page.$$('#tmpl-cl-rows select')).length === 3, 'description lines moved to 3 rows'); ok(await V('#tmpl-desc') === '', 'description emptied');
  await page.click('#tmpl-cl-rows button >> nth=0');
  await page.selectOption('#tmpl-cl-rows select >> nth=0', 'annual'); await page.selectOption('#tmpl-cl-rows select >> nth=1', 'once');
  await page.selectOption('#tmpl-cl-every', 'quarterly'); await page.fill('#tmpl-cl-quick', 'Check thermostat batteries'); await page.press('#tmpl-cl-quick', 'Enter');
  await page.selectOption('#tmpl-default-on', 'repair'); await page.check('#tmpl-default-owners input[value="1"]');
  ok(await wide('#modal-add-template .modal') <= 1, 'editor does not scroll sideways'); ok(!(await small('#tmpl-cl-block')).length, 'editor buttons are finger size');
  await page.$eval('#tmpl-cl-block', e => e.scrollIntoView()); await shot('editor');
  await page.click('#tmpl-save-btn'); await page.waitForTimeout(250);
  const saved = JSON.parse(posts.tpl[0].fields.Checklist); ok(saved.map(x => x.every).join() === 'annual,once,quarterly' && posts.tpl[0].fields.Default_Owners === '1', 'template saved with schedules and customer');
  await page.evaluate(() => { closeModal('modal-add-template'); closeModal('modal-manage-templates'); });
  // New work order
  await page.evaluate(() => openNewWOModal()); await page.selectOption('#wo-trade', 'Plumbing'); await page.selectOption('#wo-property', 'P1'); await page.waitForTimeout(200);
  ok(/Pick a unit/.test(await X('#wo-cl-plan')), 'asks for the unit first');
  await page.fill('#wo-checklist', 'My own line'); await page.selectOption('#wo-unit', 'U1'); await page.waitForTimeout(250);
  ok(await V('#wo-checklist') === 'My own line\nClean filter\nCheck thermostat batteries', 'due items filled in, his own line kept, one-time item left off'); ok(/One-time item, done Dec 1, 2026 on WO-1/.test(await page.$eval('#wo-cl-plan', e => e.textContent)), 'says why it was left off');
  await page.$eval('#wo-checklist-block', e => e.scrollIntoView()); await page.click('#wo-cl-plan summary'); await shot('new'); ok(!(await small('#wo-cl-plan')).length, 'buttons are finger size'); ok(await wide('#modal-new-wo .modal') <= 1, 'New Work Order does not scroll sideways');
  await page.click('#wo-cl-plan >> text=Remove >> nth=0'); ok(!/Clean filter/.test(await V('#wo-checklist')), 'Remove takes it off');
  await page.selectOption('#wo-trade', 'Electrical'); await page.waitForTimeout(250); ok(!/Clean filter/.test(await V('#wo-checklist')), 'a removed item stays off when the trade changes');
  await page.$eval('#wo-cl-plan details', d => { d.open = true; }); await page.click('#wo-cl-plan div:has(> button):has-text("Seal rodent holes") >> button'); ok(/Seal rodent holes/.test(await V('#wo-checklist')), '+ Add puts a left-off item on');
  await page.selectOption('#wo-type', 'owner'); await page.waitForTimeout(250); ok(/Seal rodent holes/.test(await V('#wo-checklist')), 'an item added with + Add stays when something else changes');
  await page.click('#wo-cl-plan div:has(> button):has-text("Seal rodent holes") >> button');
  await page.selectOption('#wo-trade', 'Landscaping'); await page.waitForTimeout(250); ok(await V('#wo-checklist') === 'My own line', 'landscaping gets no repair list: ' + JSON.stringify(await V('#wo-checklist')));
  await page.selectOption('#wo-trade', 'Plumbing'); await page.selectOption('#wo-unit', 'U2'); await page.waitForTimeout(250); ok(/open job WO-2/.test(await page.$eval('#wo-cl-plan', e => e.textContent)) && /Seal rodent holes/.test(await V('#wo-checklist')), 'unit 2: the filter is held by open WO-2, the one-time item is due');
  await page.evaluate(() => openTenantSafetyScreen()); await page.evaluate(() => submitNewWO()); await page.waitForTimeout(300);
  const sent = JSON.parse(posts.wo[0].checklist); ok(sent[0].t === 'My own line' && !sent[0].rid && sent.find(x => x.t === 'Seal rodent holes').every === 'once' && /^R/.test(sent.find(x => x.t === 'Seal rodent holes').rid), 'created with ids and schedules');
  await page.evaluate(() => { document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open')); });
  // Create before the check has run; failure; picked template
  await page.evaluate(() => { openNewWOModal(); document.getElementById('wo-trade').value = 'Plumbing'; document.getElementById('wo-property').value = 'P1'; document.getElementById('wo-unit').innerHTML = '<option value="U1" selected>1</option>'; openTenantSafetyScreen(); }); await page.waitForTimeout(300);
  ok(/Clean filter/.test(await V('#wo-checklist')) && !(await page.$eval('#modal-tenant-safety', e => e.classList.contains('open'))), 'Create stops once to show items just filled in');
  await page.evaluate(() => openTenantSafetyScreen()); ok(await page.$eval('#modal-tenant-safety', e => e.classList.contains('open')), 'the second tap goes on');
  await page.evaluate(() => { closeModal('modal-tenant-safety'); _getCache = {}; openNewWOModal(); }); failPlan = true;
  await page.selectOption('#wo-trade', 'Plumbing'); await page.selectOption('#wo-property', 'P1'); await page.selectOption('#wo-unit', 'U1'); await page.waitForTimeout(300);
  ok(/Could not check/.test(await X('#wo-cl-plan')), 'a failed check says so'); failPlan = false; await page.click('#wo-cl-plan >> text=Retry'); await page.waitForTimeout(300); ok(/Clean filter/.test(await V('#wo-checklist')), 'Retry really asks again');
  failPlan = true; await page.evaluate(() => { _getCache = {}; }); await page.selectOption('#wo-unit', 'U2'); await page.waitForTimeout(300); ok(await V('#wo-checklist') === '', 'a failed check takes the last unit\'s items off');
  failPlan = false; await page.selectOption('#wo-unit', 'U1'); await page.waitForTimeout(300); ok(/Clean filter/.test(await V('#wo-checklist')), 'and they come back when it works');
  await page.evaluate(() => { openNewWOModal(); }); await page.selectOption('#wo-property', 'P1'); await page.selectOption('#wo-unit', 'U1'); await page.click('#wo-checklist'); await page.keyboard.type('Fix sink\n');
  await page.evaluate(() => { document.getElementById('wo-trade').value = 'Plumbing'; return ClPlan.refresh(); }); await page.keyboard.type('Paint wall'); ok(/^Fix sink\nPaint wall\nClean filter/.test(await V('#wo-checklist')), 'typing during the check is not garbled: ' + JSON.stringify(await V('#wo-checklist')));
  await page.evaluate(() => { const t = document.getElementById('wo-checklist'); t.value = 'Fix sink\nPaint wall\n\nClean filter\nCheck thermostat batteries'; t.focus(); t.setSelectionRange(20, 20); document.getElementById('wo-unit').value = 'U2'; return ClPlan.refresh(); }); await page.keyboard.type('Third'); ok(/^Fix sink\nPaint wall\nThird\nSeal rodent holes/.test(await V('#wo-checklist')), 'typing on a blank line above filled-in items is safe: ' + JSON.stringify(await V('#wo-checklist')));
  await page.evaluate(() => { const t = document.getElementById('wo-checklist'); t.value = 'A\n\nFix si\nSeal rodent holes'; t.focus(); t.setSelectionRange(9, 9); document.getElementById('wo-unit').value = 'U1'; return ClPlan.refresh(); }); await page.keyboard.type('nk'); ok(/^A\nFix sink\n/.test(await V('#wo-checklist')), 'typing mid-line under a blank line is safe: ' + JSON.stringify(await V('#wo-checklist')));
  await page.evaluate(() => { openNewWOModal(); document.getElementById('wo-property').value = 'P1'; document.getElementById('wo-trade').value = 'HVAC'; openTenantSafetyScreen(); closeModal('modal-new-wo'); }); await page.waitForTimeout(300); ok(!(await page.$eval('#modal-tenant-safety', e => e.classList.contains('open'))), 'Cancel during the check really cancels');
  await page.evaluate(() => { openNewWOModal(); }); await page.selectOption('#wo-trade', 'Plumbing'); await page.selectOption('#wo-property', 'P1'); await page.selectOption('#wo-unit', 'U1'); await page.waitForTimeout(300);
  await page.fill('#wo-desc', 'Typed by Brett'); await page.click('#wo-checklist-block >> text=Add from template'); await page.waitForTimeout(150); await shot('picker'); await page.click('#wo-template-list >> text=Appliance Service'); await page.waitForTimeout(250);
  ok(await V('#wo-desc') === 'Typed by Brett' && await V('#wo-trade') === 'Appliance' && /Clean filter/.test(await V('#wo-checklist')), 'a checklist-only template keeps the typed description');
  await page.evaluate(() => closeModal('modal-new-wo'));
  // Edit work order
  await page.evaluate(() => openEditWOModal('WO-2')); const desc = await V('#ewo-description'); await page.click('#ewo-checklist-block >> text=Add from template'); await page.waitForTimeout(150);
  const pick = await X('#wo-template-list'); ok(/Everything due here/.test(pick) && /Appliance Service/.test(pick) && !/Owner two only|BUILT-IN/.test(pick), 'edit picker: only lists that fit this job'); await page.click('#wo-template-list >> text=Appliance Service'); await page.waitForTimeout(250);
  ok(await V('#ewo-checklist') === 'Fix leak\nClean filter\nSeal rodent holes\nCheck thermostat batteries' && await V('#ewo-description') === desc, 'new items go to the end, repeats skipped, description untouched');
  await page.$eval('#ewo-checklist-block', e => e.scrollIntoView()); await shot('edit'); ok(await wide('#modal-edit-wo .modal') <= 1, 'Edit does not scroll sideways');
  await page.evaluate(() => submitEditWO()); await page.waitForTimeout(300);
  const e = posts.cl[0], ls = JSON.parse(e.checklist); ok(e.mode === 'structure' && e.base_checklist === db.workorders[1].Checklist && ls[0].id === 'L1' && ls[0].done === true && ls.length === 4 && ls[3].every === 'quarterly', 'saved through the merge route with the vendor tick kept');
  ok(!errs.length, 'no script errors ' + errs.join('|')); await page.close();
}
{ const page = await browser.newPage(); const errs = []; page.on('pageerror', e => errs.push(String(e))); await page.addInitScript(() => localStorage.setItem('mh_auth', 'T'));
  await page.route(/hub-checklist-plan\.js/, r => r.abort()); await page.route(/^https?:/, r => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '[]' }));
  await page.goto('file://' + process.cwd() + '/index.html'); await page.waitForTimeout(600); await page.evaluate(() => openNewWOModal()); ok(!errs.length && await page.$eval('#modal-new-wo', e => e.classList.contains('open')), 'New Work Order still opens if the new file fails to load ' + errs.join('|')); await page.close(); }
await browser.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
