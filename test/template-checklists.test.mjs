// Queue #467: template checklists with a schedule per item. The Worker's real functions run over plain rows.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import './_wo-status-global.mjs';
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
function grab(name) {
  let i = src.indexOf('async function ' + name + '('); if (i < 0) i = src.indexOf('function ' + name + '('); assert.ok(i >= 0, name);
  const one = src.slice(i, src.indexOf('\n', i)); if (/\}\s*(\/\/.*)?$/.test(one)) return one;   // a one-line function
  return src.slice(i, src.indexOf('\n}\n', i) + 2);
}
const consts = src.slice(src.indexOf('const TPL_EVERY_DAYS'), src.indexOf('function tplItemKey'));
const names = ['recurDayNum', 'recurISOFromDayNum', 'recurAddDays', 'recurWeekday', 'recurDaysInMonth', 'recurInSeason', 'recurIsOccurrence', 'recurNextOccurrences', 'tplItemKey', 'tplChecklistClean', 'tplChecklistFields', 'checklistStampDone', 'tplDay', 'tplTickDay', 'tplAddDays', 'checklistPlan', 'checklistPlanLoad', 'recurChecklistDue', 'recurPostWO', 'recurSanitizeTemplateFields', 'recurInt', 'recurParseISO', 'recurIsTrue', 'maxPriceNum', 'recurCopyTemplate', 'woDupResetChecklist'];
function world(tabs = {}, over = {}) {
  const w = { posts: [], reports: [], added: [] };
  const deps = { fetchTab: async (e, t) => { if (over.fail === t) throw new Error('quota'); return tabs[t] || []; }, etTodayISO: () => over.today || '2026-12-29', recurEnsureCols: async () => {}, json: (o, s) => ({ status: s || 200, json: async () => o }),
    createWorkOrder: async (e, b) => { w.posts.push(b); return { json: async () => ({ id: 'WO-9' }) }; }, assignVendor: async () => ({}), reportFailure: async (e, f) => { w.reports.push(f); }, addRow: async (e, t, r) => { w.added.push(r); return r; } };
  Object.assign(w, new Function(...Object.keys(deps), 'WOStatus', consts + names.map(grab).join('\n') + '\nreturn {' + names.join(',') + '};')(...Object.values(deps), globalThis.WOStatus));
  return w;
}
const W = world();
const L = (t, every = '', rid = '') => ({ t, every, rid: rid || 'R' + t.toLowerCase().replace(/[^a-z0-9]/g, '').padEnd(8, 'x').slice(0, 10) });
const tpl = (o, lines) => ({ ID: '8', Name: 'Appliance Service', Trade: 'Appliance', Active: 'TRUE', Checklist: JSON.stringify(lines), ...o });
const wo = (o, lines) => ({ ID: 'WO-1', Property_ID: '5', Unit_ID: '50', Status: 'Paid', Created_Date: '2026-01-02', Checklist: JSON.stringify(lines), ...o });
const base = { units: [{ ID: '50', Property_ID: '5' }, { ID: '51', Property_ID: '5' }, { ID: '70', Property_ID: '7' }], property: { ID: '5', Owner_ID: '1' }, unit_id: '50', trade: 'Plumbing', type: 'manual', today: '2026-12-29' };
const plan = o => W.checklistPlan({ ...base, workorders: [], picked: ['8'], ...o });
const T = a => a.map(x => x.t);
const tick = (day, o = {}) => ({ done: true, at: day + 'T18:00:00.000Z', ...o });

test('saving: JSON and plain text are cleaned; blanks and repeats dropped; ids kept', () => {
  const a = W.tplChecklistClean([{ t: ' Clean filter ', every: 'annual', rid: 'Rabc12345', price: 5 }, { t: 'clean  FILTER.' }, { t: '' }], true);
  assert.deepEqual(a.lines, [{ t: 'Clean filter', rid: 'Rabc12345', every: 'annual' }]);
  assert.deepEqual(T(W.tplChecklistClean('One\n\n[ ] Two\nthree', true).lines), ['One', '[ ] Two', 'three']);
  assert.equal(W.tplChecklistClean('', true).lines.length, 0);
});
test('saving: too long, too many, unreadable or an unknown schedule is refused with a message', () => {
  for (const bad of ['[{"t":', '{"a":1}', [{ t: 'x'.repeat(501) }], Array.from({ length: 101 }, (_, i) => 'i' + i), [{ t: 'a', every: 'constructor' }]]) assert.ok(W.tplChecklistClean(bad, true).error, JSON.stringify(bad).slice(0, 40));
  const f = { Name: 'x', Checklist: '{"a":1}' }; assert.ok(W.tplChecklistFields(f)); assert.equal(f.Checklist, '{"a":1}');
  const g = { Checklist: 'A\nB', Default_On: 'nope', Default_Owners: ['1', ' 3 '] }; assert.equal(W.tplChecklistFields(g), ''); assert.equal(g.Default_On, ''); assert.equal(g.Default_Owners, '1,3'); assert.equal(JSON.parse(g.Checklist).length, 2);
  assert.match(src, /const _tc = tplChecklistFields\([^\n]*return json\(\{ error: _tc \}, 400\)/);
});
test('posting trims instead of refusing', () => { assert.equal(W.tplChecklistClean(Array.from({ length: 130 }, (_, i) => 'i' + i), false).lines.length, 100); });

test('a one-time item never comes back once ticked, on any later job at that unit', () => {
  const t = [tpl({}, [L('Plate photo', 'once')])];
  assert.deepEqual(T(plan({ templates: t }).add), ['Plate photo']);
  const p = plan({ templates: t, workorders: [wo({}, [{ t: 'Plate photo', ...tick('2020-01-05') }])] });
  assert.equal(p.add.length, 0); assert.equal(p.left[0].why, 'once'); assert.equal(p.left[0].last, '2020-01-05'); assert.equal(p.left[0].wo, 'WO-1');
  assert.deepEqual(T(plan({ templates: t, unit_id: '51', workorders: [wo({}, [{ t: 'Plate photo', ...tick('2026-01-05') }])] }).add), ['Plate photo']);
});
test('quarterly, yearly and monthly items come back only when due (small early window)', () => {
  const at = (every, day) => plan({ templates: [tpl({}, [L('Item', every)])], workorders: [wo({}, [{ t: 'Item', ...tick(day) }])] }).add.length;
  assert.equal(at('quarterly', '2026-12-01'), 0); assert.equal(at('quarterly', '2026-10-11'), 0); assert.equal(at('quarterly', '2026-10-10'), 1);
  assert.equal(at('annual', '2026-06-01'), 0); assert.equal(at('annual', '2026-01-29'), 0); assert.equal(at('annual', '2026-01-28'), 1);
  assert.equal(at('monthly', '2026-12-01'), 0); assert.equal(at('monthly', '2026-11-30'), 1);
  assert.equal(at('semiannual', '2026-10-01'), 0); assert.equal(at('', '2026-12-28'), 1);
});
test('not done comes back; not applicable stays off; cancelled and voided jobs do not count; an open job holds the item', () => {
  const t = [tpl({}, [L('Item', 'once')])], one = (o, l) => plan({ templates: t, workorders: [wo(o, [{ t: 'Item', done: false, code: '', why: '', ...l }])] });
  assert.equal(one({}, { code: 'time' }).add.length, 1); assert.equal(one({}, {}).add.length, 1);
  assert.equal(one({ Completed_Date: '2026-11-01' }, { code: 'na' }).left[0].why, 'na');
  assert.equal(one({ Status: 'Cancelled' }, tick('2026-12-01')).add.length, 1); assert.equal(one({ Voided: 'TRUE' }, tick('2026-12-01')).add.length, 1);
  const o = one({ Status: 'Assigned' }, {}); assert.equal(o.add.length, 0); assert.equal(o.left[0].why, 'open'); assert.equal(o.left[0].wo, 'WO-1');
  assert.equal(plan({ templates: t, wo_id: 'WO-1', workorders: [wo({ Status: 'Assigned' }, [{ t: 'Item' }])] }).add.length, 1);
});
test('a reworded item keeps its history by id; old ticks without a date use the job date', () => {
  assert.equal(plan({ templates: [tpl({}, [L('New words', 'once', 'Rsame12345')])], workorders: [wo({}, [{ t: 'Old words', rid: 'Rsame12345', ...tick('2026-01-01') }])] }).add.length, 0);
  assert.equal(plan({ templates: [tpl({}, [L('Item', 'annual')])], workorders: [wo({ Completed_Date: '2026-12-01' }, [{ t: 'item', done: true }])] }).left[0].last, '2026-12-01');
});
test('blank unit and the only unit are the same home', () => {
  const o = { templates: [tpl({}, [L('Item', 'once')])], property: { ID: '7', Owner_ID: '1' }, workorders: [wo({ Property_ID: '7', Unit_ID: '' }, [{ t: 'Item', ...tick('2026-01-01') }])] };
  assert.equal(plan({ ...o, unit_id: '70' }).add.length, 0); assert.equal(plan({ ...o, unit_id: '' }).add.length, 0);
});
test('defaults: customer, trade and unit decide who gets the list', () => {
  const t = [tpl({ Default_On: 'repair', Default_Owners: '1,3' }, [L('Every visit item')])], d = o => plan({ templates: t, picked: [], defaults: true, ...o });
  assert.equal(d({}).add.length, 1); assert.equal(d({ defaults: false }).add.length, 0); assert.equal(d({ property: { ID: '5', Owner_ID: '9' } }).add.length, 0);
  for (const tr of ['Landscaping', 'Roofing', 'Cleaning', '']) assert.equal(d({ trade: tr }).add.length, 0, tr);
  const n = d({ unit_id: '' }); assert.equal(n.add.length, 0); assert.equal(n.need_unit, true);
  const y = [tpl({ Default_On: 'trade', Trade: 'Landscaping' }, [L('Pull weeds')])];
  assert.equal(d({ templates: y, trade: 'Landscaping', unit_id: '' }).add.length, 1); assert.equal(d({ templates: y }).add.length, 0);
  assert.equal(d({ templates: [tpl({ Default_On: 'repair', Owner_ID: '2' }, [L('x')])] }).add.length, 0);
});
test('a repair job takes 3 scheduled items, most overdue first; photos and every-time items ride free; a picked template is not capped', () => {
  const lines = [L('A', 'annual'), L('B', 'annual'), L('C', 'annual'), L('D', 'annual'), L('E', 'annual'), L('Fridge plate photo', 'once'), L('Always')];
  const t = [tpl({ Default_On: 'repair' }, lines)];
  const hist = [wo({}, [{ t: 'A', ...tick('2025-06-01') }, { t: 'B', ...tick('2025-01-01') }])];
  const p = plan({ templates: t, picked: [], defaults: true, workorders: hist });
  assert.deepEqual(T(p.add), ['C', 'D', 'E', 'Fridge plate photo', 'Always']); assert.deepEqual(p.left.map(x => x.t + ':' + x.why), ['A:cap', 'B:cap']);
  assert.equal(plan({ templates: t, workorders: hist }).add.length, 7);
  const next = plan({ templates: t, picked: [], defaults: true, workorders: [...hist, wo({ ID: 'WO-2' }, ['C', 'D', 'E'].map(x => ({ t: x, ...tick('2026-12-20') })))] });
  assert.deepEqual(T(next.add).slice(0, 2), ['A', 'B']);
});
test('two templates sharing an item add it once, and an unreadable template is named', () => {
  const p = plan({ templates: [tpl({}, [L('Same')]), tpl({ ID: '9' }, [L('same')]), tpl({ ID: '10', Name: 'Broken', Checklist: '[{"t":' })], picked: ['8', '9', '10'] });
  assert.equal(p.add.length, 1); assert.deepEqual(p.unreadable, [{ id: '10', name: 'Broken' }]);
});
test('tick dates come from the server: set once, kept, and cleared when unticked or copied', () => {
  const now = '2026-12-29T15:00:00.000Z';
  const l = W.checklistStampDone([{ id: 'a', t: 'A', done: true, at: 'forged' }, { id: 'b', t: 'B', done: true }, { id: 'c', t: 'C', done: false, at: 'x' }, { id: 'n', t: 'Old', done: true }], [{ id: 'a', t: 'A', done: false }, { id: 'b', t: 'B', done: true, at: '2026-01-01' }, { t: 'Old', done: true }], now);
  assert.equal(l[0].at, now); assert.equal(l[1].at, '2026-01-01'); assert.ok(!('at' in l[2])); assert.ok(!('at' in l[3]));
  assert.ok(!('at' in JSON.parse(W.woDupResetChecklist(JSON.stringify([{ t: 'A', done: true, at: now, rid: 'Rabc12345' }])).value)[0]));
});
test('recurring post carries only due items; a broken list or a failed read still posts and is reported', async () => {
  const t = tpl({ Trade: 'HVAC', Description: 'Visit' }, [L('Filter', 'quarterly'), L('Batteries', 'annual')]);
  const tabs = { Properties: [base.property], Units: base.units, Work_Orders: [wo({}, [{ t: 'Batteries', ...tick('2026-10-01') }])] };
  let w = world(tabs); await w.recurPostWO({}, t, { p: '5', u: '50' }, '2026-12-29');
  assert.deepEqual(w.posts[0].checklist.map(x => [x.t, x.every, x.done]), [['Filter', 'quarterly', false]]); assert.equal(w.reports.length, 0);
  w = world(tabs); const r = await w.recurPostWO({}, { ...t, Checklist: '[{"t":' }, { p: '5', u: '50' }, ''); assert.equal(r.wo_id, 'WO-9'); assert.ok(!('checklist' in w.posts[0])); assert.equal(w.reports.length, 1);
  w = world(tabs, { fail: 'Work_Orders' }); await w.recurPostWO({}, t, { p: '5', u: '50' }, ''); assert.equal(w.posts[0].checklist.length, 2); assert.match(w.reports[0].message, /every checklist item/);
  w = world(tabs); await w.recurPostWO({}, { ...t, Checklist: undefined }, { p: '5', u: '50' }, ''); assert.ok(!('checklist' in w.posts[0]));
});
test('a late tick never makes an item skip a recurring visit, and it is not done early either', async () => {
  const months = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'].map(m => '2026-' + m + '-01');
  const run = async (every, late) => { const jobs = [], got = [];
    for (const day of months) { const w = world({ Properties: [base.property], Units: base.units, Work_Orders: jobs }, { today: day });
      const t = tpl({ Recurrence_Enabled: 'TRUE', Freq_Type: 'monthly_date', Freq_Interval: '1', Freq_Day_Of_Month: '1', Start_Date: '2026-01-01' }, [L('Item', every)]);
      const due = await w.recurChecklistDue({}, t, { p: '5', u: '50' }); assert.equal(w.reports.length, 0);
      if (due.length) { got.push(day.slice(5, 7)); jobs.push(wo({ ID: 'J' + day }, [{ t: 'Item', ...tick(new Date(Date.parse(day) + late * 864e5).toISOString().slice(0, 10)) }])); } }
    return got.join(); };
  for (const late of [0, 3, 8]) assert.equal(await run('monthly', late), '01,02,03,04,05,06,07,08,09,10,11,12', 'monthly, ticked ' + late + ' days late');
  for (const late of [0, 3, 12]) assert.equal(await run('quarterly', late), '01,04,07,10', 'quarterly, ticked ' + late + ' days late');
  assert.equal(await run('once', 3), '01'); assert.equal(await run('semiannual', 5), '01,07');
});
test('a job that posts days before its visit (lead days) does not skip turns either', async () => {
  const add = (d, n) => new Date(Date.parse(d) + n * 864e5).toISOString().slice(0, 10);
  const run = async (every, months, lead, late) => { const jobs = []; let got = 0;
    for (let m = 0; m < 24; m += months) { const visit = new Date(Date.UTC(2026, m, 1)).toISOString().slice(0, 10), post = add(visit, -lead);
      const w = world({ Properties: [base.property], Units: base.units, Work_Orders: jobs }, { today: post });
      const t = tpl({ Recurrence_Enabled: 'TRUE', Freq_Type: 'monthly_date', Freq_Interval: String(months), Freq_Day_Of_Month: '1', Start_Date: '2026-01-01', Lead_Days: String(lead) }, [L('Item', every)]);
      await w.recurPostWO({}, t, { p: '5', u: '50' }, visit); assert.equal(w.reports.length, 0);
      if (w.posts[0].checklist) { got++; jobs.push(wo({ ID: 'J' + m }, [{ t: 'Item', ...tick(add(post, late)) }])); } }
    return got; };
  for (const [lead, late] of [[7, 3], [7, 12], [14, 14], [0, 3]]) { assert.equal(await run('monthly', 1, lead, late), 24, `monthly lead ${lead} late ${late}`); assert.equal(await run('quarterly', 3, lead, late), 8, `quarterly lead ${lead} late ${late}`); const y = await run('annual', 1, lead, late); assert.ok(y === 2 || y === 3, `annual lead ${lead} late ${late}: ${y}`); }   // 3 is right too: a yearly item may come back up to 30 days early (Brett, Sep 30)
});
test('a picked template beats a default list that shares its item', () => {
  const shared = ['A', 'B', 'C', 'D'].map(x => L(x, 'annual'));
  const p = plan({ templates: [tpl({ ID: '1', Default_On: 'repair' }, shared), tpl({ ID: '2' }, [L('D', 'annual')])], picked: ['2'], defaults: true });
  assert.ok(T(p.add).includes('D')); assert.equal(p.add.length, 4);
});
test('a copied template gets its own item ids', async () => { const w = world({ WO_Templates: [tpl({}, [L('A', 'once')])] }); await w.recurCopyTemplate({}, { template_id: '8' }); const c = JSON.parse(w.added[0].Checklist)[0]; assert.notEqual(c.rid, L('A').rid); assert.equal(c.every, 'once'); });
test('copying a template carries the checklist', async () => { const w = world({ WO_Templates: [tpl({}, [L('A', 'once')])] }); await w.recurCopyTemplate({}, { template_id: '8' }); assert.equal(JSON.parse(w.added[0].Checklist)[0].t, 'A'); });
test('the due check is admin only and the Hub asks for every template', () => {
  assert.equal(src.split("'/wo-checklist-plan'").length, 2, 'the route is in no portal or public list');
  assert.ok(html.includes("api('GET','/wo-templates?all=1')")); assert.ok(html.includes("openTemplateModal(\\'edit\\')") || html.includes("openTemplateModal('edit')"));
  assert.ok(!/ewo-description/.test(html.slice(html.indexOf('function applySheetTemplate'), html.indexOf('function applySheetTemplate') + 2200)), 'edit mode never touches the description');
});
test('the template picker has its own element (it was blank on every screen: two elements shared one id)', () => {
  for (const id of ['template-list', 'wo-template-list', 'wo-cl-plan', 'ewo-cl-plan']) assert.equal(html.split('id="' + id + '"').length, 2, id);
  assert.match(html, /function renderTemplatePicker\(\) \{\s*var listEl = document\.getElementById\('wo-template-list'\)/);
});
