// Crew checklist (Crew Pages Phase 1b part 2, Dec 18 2026): pure rules (due dates, who may do a task, the deep-clean rotation, restock lines) and the real CrewStore
// routes (guest report, damage alert once, area done, deep clean, recurring Done, photo intent/attach, checklist bulk, admin edits, summary). Invented data only.
import { CrewStore, etDate, etDayDiff, addDays, dateToMs, taskDue, taskNextDue, taskForPerson, pickDeepArea, restockLines, crewSummary } from '../crew-store.js';
import { makeState } from './_tasks-sql-shim.mjs';
let pass = 0, fail = 0; const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x).slice(0, 300)); } };
const call = async (s, mode, path, body) => { const r = await s.fetch(new Request('https://crew.internal' + path, { method: 'POST', headers: { 'X-Crew-Mode': mode }, body: JSON.stringify(body || {}) })); return { status: r.status, j: await r.json() }; };
const A = (s, op, b) => call(s, 'admin', '/admin/' + op, b);
const I = (s, op, b) => call(s, 'internal', '/internal/' + op, b);
const TODAY = '2026-12-18';
const dayBack = (n) => { const d = new Date(TODAY + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() - n); return d.toISOString().slice(0, 10); };
const turnover = (next) => ({ layout: 'turnover', visit: { date: TODAY, kind: 'checkout', next_arrival: next || '2026-12-22' } });
const workday = { layout: 'work_day', visit: { date: TODAY, kind: 'prearrival', next_arrival: TODAY } };

// ── 1. pure rules ──
{
  const noon = d => dateToMs(d);
  t('etDayDiff: same day is 0, next day 1', etDayDiff(noon('2026-12-18'), '2026-12-18') === 0 && etDayDiff(noon('2026-12-17'), '2026-12-18') === 1);
  t('etDayDiff: 11:30 PM Eastern counts as that evening, not the next UTC day', etDayDiff(Date.parse('2026-12-18T04:30:00Z'), '2026-12-18') === 1 && etDate(Date.parse('2026-12-18T04:30:00Z')) === '2026-12-17');
  t('etDayDiff: the fall-back weekend still counts whole days', etDayDiff(noon('2026-10-31'), '2026-11-02') === 2 && etDayDiff(noon('2026-11-01'), '2026-11-15') === 14);
  t('addDays crosses a month', addDays('2026-12-30', 3) === '2027-01-02');
  const wk = { cadence_days: 7, last_done: null };
  t('never done = due', taskDue(wk, TODAY));
  t('every-time task is never "due" (it is on the checklist instead)', !taskDue({ cadence_days: null, last_done: null }, TODAY) && !taskDue({ cadence_days: 0 }, TODAY));
  t('weekly: 6 days ago not due, 7 days due', !taskDue({ cadence_days: 7, last_done: noon('2026-12-12') }, TODAY) && taskDue({ cadence_days: 7, last_done: noon('2026-12-11') }, TODAY));
  t('every other week: due on the first visit 14+ days after, reset from completion (Pack 18)', !taskDue({ cadence_days: 14, last_done: noon('2026-12-05') }, TODAY) && taskDue({ cadence_days: 14, last_done: noon('2026-12-04') }, TODAY) && taskDue({ cadence_days: 14, last_done: noon('2026-11-20') }, TODAY));
  t('next due is last done + cadence; never done = blank', taskNextDue({ cadence_days: 14, last_done: noon('2026-12-05') }) === '2026-12-19' && taskNextDue({ cadence_days: 14, last_done: null }) === '' && taskNextDue({ cadence_days: null, last_done: 5 }) === '');
  t('who: anyone / role / person', taskForPerson({ who: 'anyone' }, 'helper', 'p1') && taskForPerson({ who: 'role:cleaner' }, 'cleaner', 'p1') && !taskForPerson({ who: 'role:cleaner' }, 'helper', 'p1') && taskForPerson({ who: 'person:p1' }, 'helper', 'p1') && !taskForPerson({ who: 'person:p2' }, 'helper', 'p1'));
  t('never_role wins even over "anyone" and a named person', !taskForPerson({ who: 'anyone', never_role: 'helper' }, 'helper', 'p1') && !taskForPerson({ who: 'person:p1', never_role: 'helper' }, 'helper', 'p1') && taskForPerson({ who: 'anyone', never_role: 'helper' }, 'cleaner', 'p1'));
  // deep rotation (Pack §8)
  const ar = (name, sort, o) => Object.assign({ id: name, name, sort, deep_clean: 1, priority: 0, active: 1, last_deep_clean: null }, o || {});
  const ago = d => noon(addDays(TODAY, -d));
  const pick = (areas, o) => pickDeepArea(Object.assign({ areas, visitDate: TODAY, eligible: true, sameDay: false }, o || {}));
  const base = () => [ar('Kitchen', 1, { priority: 1, last_deep_clean: ago(31) }), ar('Bathrooms', 2, { priority: 1, last_deep_clean: ago(20) }), ar('Living room', 3, { last_deep_clean: ago(90) }), ar('Main bedroom', 4, { last_deep_clean: ago(60) })];
  t('kitchen 31 days and others older -> kitchen first', pick(base()).area.name === 'Kitchen');
  t('kitchen 10 / bathrooms 40 -> bathrooms', pick([ar('Kitchen', 1, { priority: 1, last_deep_clean: ago(10) }), ar('Bathrooms', 2, { priority: 1, last_deep_clean: ago(40) }), ar('Living room', 3, { last_deep_clean: ago(90) })]).area.name === 'Bathrooms');
  t('both priority under 30 -> the oldest of the rest', pick([ar('Kitchen', 1, { priority: 1, last_deep_clean: ago(10) }), ar('Bathrooms', 2, { priority: 1, last_deep_clean: ago(29) }), ar('Living room', 3, { last_deep_clean: ago(90) }), ar('Main bedroom', 4, { last_deep_clean: ago(60) })]).area.name === 'Living room');
  t('both priority 30+ -> the older of the two', pick([ar('Kitchen', 1, { priority: 1, last_deep_clean: ago(35) }), ar('Bathrooms', 2, { priority: 1, last_deep_clean: ago(50) }), ar('Living room', 3, { last_deep_clean: ago(200) })]).area.name === 'Bathrooms');
  t('never-done areas come first (infinitely old)', pick([ar('Kitchen', 1, { priority: 1, last_deep_clean: ago(10) }), ar('Living room', 3, { last_deep_clean: ago(90) }), ar('Small cabin', 5)]).area.name === 'Small cabin');
  t('exactly 30 days counts as 30+', pick([ar('Kitchen', 1, { priority: 1, last_deep_clean: ago(30) }), ar('Living room', 3, { last_deep_clean: ago(90) })]).area.name === 'Kitchen');
  t('ties go to the lower sort, then the name', pick([ar('Zed', 2), ar('Abe', 2), ar('First', 1)]).area.name === 'First' && pick([ar('Zed', 2), ar('Abe', 2)]).area.name === 'Abe');
  t('same-day turnover -> optional', pick(base(), { sameDay: true }).optional === true && pick(base()).optional === false);
  t('not eligible (Kayla) -> nothing', pick(base(), { eligible: false }) === null);
  t('no deep-clean areas -> nothing; inactive and non-deep areas never picked', pick([ar('Exterior', 6, { deep_clean: 0 }), ar('Old', 7, { active: 0 })]) === null);
  // restock lines
  const items = [{ id: 'i1', name: 'Toilet paper', restock: '3 fresh rolls', active: 1 }, { id: 'i2', name: 'Soap', restock: '', active: 1 }, { id: 'i3', name: 'Pods', restock: '2 pods', active: 1 }, { id: 'i4', name: 'Old', restock: 'x', active: 0 }];
  t('restock: only items with a standard and no every-time task linking them', JSON.stringify(restockLines(items, [{ item_id: 'i1', cadence_days: null, active: 1 }]).map(x => x.item_id)) === '["i3"]');
  t('restock: a RECURRING task linking an item does not take it off the list', restockLines(items, [{ item_id: 'i1', cadence_days: 7, active: 1 }]).length === 2);
  t('restock: an inactive linking task does not take it off either', restockLines(items, [{ item_id: 'i1', cadence_days: null, active: 0 }]).length === 2);
}

// ── 2. world ──
async function world() {
  const s = new CrewStore(makeState(), {});
  const cabin = (await A(s, 'site/save', { name: 'Test Cabin', short: 'Cabin', str_property: 'test-ridge' })).j.id;
  const other = (await A(s, 'site/save', { name: 'Test Town House', short: 'Town' })).j.id;
  const gina = (await A(s, 'person/save', { name: 'Gina Tester', str_cleaner_id: 'C1' })).j.id;
  const kayla = (await A(s, 'person/save', { name: 'Kayla Tester', str_cleaner_id: 'C2' })).j.id;
  const dan = (await A(s, 'person/save', { name: 'Dan Helper' })).j.id;
  const tom = (await A(s, 'person/save', { name: 'Tom Town' })).j.id;
  for (const [pid, role] of [[gina, 'cleaner'], [kayla, 'cleaner'], [dan, 'helper']]) await A(s, 'assign/save', { person_id: pid, site_id: cabin, role, code_access: 'never' });
  await A(s, 'assign/save', { person_id: tom, site_id: other, role: 'inspector', code_access: 'never' });
  const closet = (await A(s, 'location/save', { site_id: cabin, name: 'Cleaning closet' })).j.id;
  await A(s, 'code/save', { location_id: closet, code: 'TESTCODE-7731' });
  await A(s, 'item/bulk', { site_id: cabin, items: [{ name: 'Toilet paper', unit_label: 'rolls', reorder_at: 6, full: 18, restock: '3 fresh rolls in each bathroom TP basket', backup: 'Cleaning closet' }, { name: 'Dish pods', reorder_at: 2, full: 6, restock: '2 pods under the sink' }, { name: 'Firewood', kind: 'level' }] });
  const seed = await A(s, 'checklist/bulk', { site_id: cabin, areas: [
    { name: 'Kitchen', deep_clean: true, priority: true, sort: 1, tasks: [{ text: 'Shelves' }, { text: 'Vent hood' }, { text: 'Replenish soaps' }, { text: 'Chandeliers', cadence_days: 7 }, { text: 'Clean kettle', cadence_days: 14 }, { text: 'HVAC filters', cadence_days: 30, who: 'role:helper' }] },
    { name: 'Bathrooms', deep_clean: true, priority: true, sort: 2, tasks: [{ text: 'Replenish toilet paper', item_name: 'Toilet paper' }, { text: 'Toilet' }, { text: 'Dehumidifier filter', cadence_days: 30 }] },
    { name: 'Living room', deep_clean: true, sort: 3, tasks: [{ text: 'Wood stove glass' }, { text: 'Remove wood-stove ash', cadence_days: 7 }] },
    { name: 'Exterior', deep_clean: false, sort: 6, tasks: [{ text: 'Hot tub top' }, { text: 'Hot tub interior', never_role: 'helper' }, { text: 'Deck firewood to full', cadence_days: 7, item_name: 'Firewood' }] },
  ] });
  const st = (await A(s, 'state')).j, area = n => st.areas.find(a => a.name === n).id, task = n => st.tasks.find(x => x.text === n).id;
  await A(s, 'site/save', { id: cabin, name: 'Test Cabin', short: 'Cabin', str_property: 'test-ridge', deep_people: [gina] });
  return { s, cabin, other, gina, kayla, dan, tom, closet, seed: seed.j, area, task, st };
}
const V = (w, pid, b) => I(w.s, 'visit', Object.assign({ person_id: pid, site_id: w.cabin, today: TODAY, plan: turnover() }, b));
const pageOf = async (w, pid, plan) => { const pg = (await I(w.s, 'page', { person_id: pid, today: TODAY })).j; const sl = (await I(w.s, 'slices', { person_id: pid, today: TODAY, plans: { [w.cabin]: plan || turnover() } })).j; return { pg, site: Object.assign({}, pg.sites[0], sl.slices[w.cabin]) }; };

// ── 3. bulk seed, page payload ──
{
  const w = await world();
  t('bulk: 4 areas and 14 tasks added, nothing unresolved', w.seed.added_areas === 4 && w.seed.added_tasks === 14 && w.seed.unresolved.length === 0, w.seed);
  const again = (await A(w.s, 'checklist/bulk', { site_id: w.cabin, areas: [{ name: 'KITCHEN', tasks: [{ text: 'shelves', description: 'Wipe every shelf' }, { text: 'Brand new task' }] }] })).j;
  t('bulk: same area (any case) and same task text update instead of duplicating', again.updated_areas === 1 && again.added_areas === 0 && again.updated_tasks === 1 && again.added_tasks === 1);
  const st = (await A(w.s, 'state')).j;
  t('bulk: still 4 areas, shelf task not duplicated, update kept flags it did not mention', st.areas.length === 4 && st.tasks.filter(x => /^shelves$/i.test(x.text)).length === 1 && st.areas.find(a => a.name === 'Kitchen').deep_clean === true && st.areas.find(a => a.name === 'Kitchen').priority === true);
  t('bulk: an update keeps the cadence and who it was not told about', st.tasks.find(x => x.text === 'Chandeliers').cadence_days === 7);
  const bad = (await A(w.s, 'checklist/bulk', { site_id: w.cabin, areas: [{ name: 'Garage', tasks: [{ text: 'Sweep' }, { text: 'Bad', cadence_days: 'often' }] }] }));
  t('bulk: one bad task refuses the whole file and adds nothing', bad.status === 400 && !(await A(w.s, 'state')).j.areas.some(a => a.name === 'Garage'));
  const unres = (await A(w.s, 'checklist/bulk', { site_id: w.cabin, areas: [{ name: 'Bathrooms', tasks: [{ text: 'Replenish bath soaps', item_name: 'Bath soap bar' }] }] })).j;
  t('bulk: a stock-item name that does not match is reported, and the task is still saved', unres.unresolved.length === 1 && unres.unresolved[0].item_name === 'Bath soap bar' && unres.added_tasks === 1);
  t('bulk: item names resolve case-insensitively to the item id', w.st.tasks.find(x => x.text === 'Replenish toilet paper').item_id === w.st.items.find(i => i.name === 'Toilet paper').id);

  const { pg, site } = await pageOf(w, w.gina);
  t('page: Gina is deep-eligible, Kayla and Dan are not', site.deep_eligible === true && (await pageOf(w, w.kayla)).site.deep_eligible === false && (await pageOf(w, w.dan)).site.deep_eligible === false);
  t('page: areas sorted with flags', site.areas.map(a => a.name).join() === 'Kitchen,Bathrooms,Living room,Exterior' && site.areas[0].priority === true && site.areas[3].deep_clean === false);
  const dan = (await pageOf(w, w.dan)).site;
  t('page: never_role helper hides the hot tub interior from Dan; who:role:helper shows HVAC filters only to helpers', !dan.tasks.some(x => x.text === 'Hot tub interior') && dan.tasks.some(x => x.text === 'HVAC filters') && !site.tasks.some(x => x.text === 'HVAC filters') && site.tasks.some(x => x.text === 'Hot tub interior'));
  t('page: a never-done recurring task is due, an every-time task is not', site.tasks.find(x => x.text === 'Chandeliers').due === true && site.tasks.find(x => /^shelves$/i.test(x.text)).due === false);
  t('page: restock lines = items with a standard that no every-time task links (toilet paper is linked, dish pods are not)', site.restock_lines.length === 1 && site.restock_lines[0].name === 'Dish pods');
  t('page: Gina gets a deep-clean area (Kitchen: oldest of the never-done, lowest sort among ties); Kayla gets none', site.deep && site.deep.name === 'Kitchen' && site.deep.optional === false && (await pageOf(w, w.kayla)).site.deep === null);
  t('page: no visit today yet', site.visit_today === null && site.visit_id === 'v|' + w.cabin + '|' + TODAY + '|' + w.gina);
  const text = JSON.stringify(pg);
  t('page: other people\'s ids and the deep-people list never ride in the payload', !text.includes(w.kayla) && !text.includes(w.dan) && !/deep_people/.test(text));
  t('page: Tom at another place sees nothing from the cabin', !JSON.stringify((await I(w.s, 'page', { person_id: w.tom, today: TODAY })).j).includes('Kitchen'));
  const wd = (await pageOf(w, w.gina, workday)).site;
  t('work day: the deep area is still planned and never "optional" (only a same-day turnover is)', wd.deep && wd.deep.optional === false);
  const same = (await pageOf(w, w.gina, turnover(TODAY))).site;
  t('same-day turnover (next guest arrives today): deep clean optional', same.deep.optional === true);
  t('no planned visit -> no deep area', (await pageOf(w, w.gina, { layout: 'none', visit: null })).site.deep === null);
}

// ── 4. guest report, damage alert ──
{
  const w = await world();
  const r1 = await V(w, w.gina, { action: 'report', rating: 4, damage: false });
  t('report saved with rating', r1.status === 200 && r1.j.visit.rating === 4 && r1.j.visit.damage === false && r1.j.damage_alert === null && r1.j.visit.kind === 'turnover', r1.j);
  t('report again the same day updates the same row', (await V(w, w.gina, { action: 'report', rating: 5, damage: false })).j.visit.rating === 5 && (await A(w.s, 'state')).j.visits.length === 1);
  t('report on a work day -> 409 not_turnover_today', (await V(w, w.gina, { action: 'report', rating: 3, damage: false, plan: workday })).status === 409);
  t('report when the turnover is tomorrow -> 409', (await V(w, w.gina, { action: 'report', rating: 3, damage: false, plan: { layout: 'turnover', visit: { date: '2026-12-19', next_arrival: '' } } })).status === 409);
  t('rating must be 1 to 5, whole', (await V(w, w.gina, { action: 'report', rating: 6, damage: false })).status === 400 && (await V(w, w.gina, { action: 'report', rating: 2.5, damage: false })).status === 400 && (await V(w, w.gina, { action: 'report', rating: 0, damage: false })).status === 400);
  t('damage must be answered yes or no', (await V(w, w.gina, { action: 'report', rating: 3 })).status === 400);
  t('damage yes needs a note of 3+ characters', (await V(w, w.gina, { action: 'report', rating: 3, damage: true, damage_note: '' })).status === 400 && (await V(w, w.gina, { action: 'report', rating: 3, damage: true, damage_note: 'ab' })).status === 400);
  const d1 = await V(w, w.gina, { action: 'report', rating: 2, damage: true, damage_note: 'Cracked glass on the porch door' });
  t('first damage: ONE alert with the place, first name and note', d1.j.damage_alert && /^Damage reported at Test Cabin by Gina: Cracked glass on the porch door \(0 photos so far\)\.$/.test(d1.j.damage_alert.text) && d1.j.damage_alert.visit_id === d1.j.visit.id, d1.j.damage_alert);
  t('damage again (edit the note): NO second alert', (await V(w, w.gina, { action: 'report', rating: 2, damage: true, damage_note: 'Cracked glass, also a chipped step' })).j.damage_alert === null);
  t('damage -> no -> yes again: still no second alert (it was already sent)', (await V(w, w.gina, { action: 'report', rating: 2, damage: false })).j.damage_alert === null && (await V(w, w.gina, { action: 'report', rating: 2, damage: true, damage_note: 'Cracked glass again' })).j.damage_alert === null);
  // failed text: undo makes the next save alert again
  const w2 = await world();
  const f1 = await V(w2, w2.gina, { action: 'report', rating: 3, damage: true, damage_note: 'Broken lamp' });
  await V(w2, w2.gina, { action: 'alert-undo-damage', visit_id: f1.j.damage_alert.visit_id });
  const f2 = await V(w2, w2.gina, { action: 'report', rating: 3, damage: true, damage_note: 'Broken lamp' });
  t('after a failed text the next save tries again', f2.j.damage_alert && f2.j.damage_alert.visit_id === f1.j.damage_alert.visit_id);
  const ev = (await I(w2.s, 'summary-pending', { keys: [] })).j.events.filter(e => e.kind === 'visit_report');
  t('the 6 PM line says TEXT FAILED when the text failed (and never "texted" for it)', ev.some(e => /Damage \(TEXT FAILED\): Broken lamp/.test(e.text)) && !ev.some(e => /\(texted\): Broken lamp/.test(e.text)), ev.map(e => e.text));
  t('undo cannot touch another person\'s visit', (await V(w2, w2.dan, { action: 'alert-undo-damage', visit_id: f1.j.damage_alert.visit_id })).status === 404);
  // low rating event, photos in the alert count
  const w3 = await world();
  await V(w3, w3.gina, { action: 'report', rating: 1, damage: false });
  const ev3 = (await I(w3.s, 'summary-pending', { keys: [] })).j.events;
  t('rating 1-2 without damage -> a visit_low event; the report event is there too', ev3.some(e => e.kind === 'visit_low' && /messy/.test(e.text)) && ev3.some(e => e.kind === 'visit_report' && /rated the guest condition 1\/5 at Test Cabin/.test(e.text)));
  const w4 = await world();
  await V(w4, w4.gina, { action: 'report', rating: 4, damage: false });
  t('rating 4 -> no visit_low', !(await I(w4.s, 'summary-pending', { keys: [] })).j.events.some(e => e.kind === 'visit_low'));
  // photo count rides in the alert
  const w5 = await world(), vid5 = 'v|' + w5.cabin + '|' + TODAY + '|' + w5.gina;
  for (const n of [1, 2]) { await I(w5.s, 'photo-intent', { person_id: w5.gina, site_id: w5.cabin, today: TODAY, client_row_id: 'row-photo-' + n, visit_id: vid5 }); await I(w5.s, 'photo-attach', { person_id: w5.gina, site_id: w5.cabin, client_row_id: 'row-photo-' + n, file_id: 'DriveFile000' + n }); }
  t('damage alert counts the photos so far', /\(2 photos so far\)/.test((await V(w5, w5.gina, { action: 'report', rating: 2, damage: true, damage_note: 'Hole in the wall' })).j.damage_alert.text));
}

// ── 5. area done, deep clean, recurring Done ──
{
  const w = await world();
  const early = Date.now() - 5000;
  const k = await V(w, w.gina, { action: 'area_done', area_id: w.area('Kitchen'), deep: false });
  const st = (await A(w.s, 'state')).j;
  t('area done (not deep): the every-time tasks get last done + who; recurring tasks do not', k.status === 200 && st.tasks.filter(x => x.area_id === w.area('Kitchen') && !x.cadence_days).every(x => x.last_done >= early && x.last_done_by === 'Gina') && st.tasks.find(x => x.text === 'Chandeliers').last_done === null);
  t('area done: the visit lists it once', k.j.visit.areas_done.length === 1 && k.j.visit.areas_done[0].deep === 0);
  const k2 = await V(w, w.gina, { action: 'area_done', area_id: w.area('Kitchen'), deep: false });
  t('area done twice is idempotent (one entry, last-done time unchanged)', k2.j.visit.areas_done.length === 1 && (await A(w.s, 'state')).j.tasks.find(x => x.text === 'Shelves').last_done === st.tasks.find(x => x.text === 'Shelves').last_done);
  t('area done for a Kayla-only reason: Dan (helper) skips tasks he may not do (hot tub interior)', (await V(w, w.dan, { action: 'area_done', area_id: w.area('Exterior'), deep: false })).status === 200 && (await A(w.s, 'state')).j.tasks.find(x => x.text === 'Hot tub interior').last_done === null && (await A(w.s, 'state')).j.tasks.find(x => x.text === 'Hot tub top').last_done_by === 'Dan');
  t('area from another place -> 404', (await I(w.s, 'visit', { person_id: w.gina, site_id: w.cabin, today: TODAY, plan: turnover(), action: 'area_done', area_id: 'area_nope' })).status === 404);
  t('a place the person is not assigned to -> 404', (await I(w.s, 'visit', { person_id: w.tom, site_id: w.cabin, today: TODAY, plan: turnover(), action: 'area_done', area_id: w.area('Kitchen') })).status === 404);
  // deep
  t('deep clean by someone not on the list -> 403', (await V(w, w.kayla, { action: 'area_done', area_id: w.area('Kitchen'), deep: true })).status === 403 && (await V(w, w.dan, { action: 'area_done', area_id: w.area('Kitchen'), deep: true })).status === 403);
  t('deep clean of a non-deep area -> 400', (await V(w, w.gina, { action: 'area_done', area_id: w.area('Exterior'), deep: true })).status === 400);
  const d = await V(w, w.gina, { action: 'area_done', area_id: w.area('Kitchen'), deep: true });
  const st2 = (await A(w.s, 'state')).j, kit = st2.areas.find(a => a.name === 'Kitchen');
  t('deep done: area last deep clean + who set, its recurring tasks marked done, visit row carries the area', d.status === 200 && kit.last_deep_clean > early && kit.last_deep_by === 'Gina Tester' && st2.tasks.find(x => x.text === 'Chandeliers').last_done > early && st2.tasks.find(x => x.text === 'Clean kettle').last_done > early && d.j.visit.deep_area_id === w.area('Kitchen') && d.j.visit.deep_done_at > early);
  t('deep done: a recurring task Gina may not do (helper-only HVAC filters) is NOT marked', st2.tasks.find(x => x.text === 'HVAC filters').last_done === null);
  t('deep done: a recurring task in ANOTHER area is untouched', st2.tasks.find(x => x.text === 'Dehumidifier filter').last_done === null);
  t('deep done: the page now shows it as done, not a new area to do', (await pageOf(w, w.gina)).site.deep.done === true && (await pageOf(w, w.gina)).site.deep.name === 'Kitchen');
  t('a second deep clean the same day is refused', (await V(w, w.gina, { action: 'area_done', area_id: w.area('Bathrooms'), deep: true })).status === 409);
  const ev = (await I(w.s, 'summary-pending', { keys: [] })).j.events;
  t('deep_done event written once', ev.filter(e => e.kind === 'deep_done').length === 1 && /Gina finished the deep clean of Kitchen at Test Cabin/.test(ev.find(e => e.kind === 'deep_done').text));
  // next visit picks the next area
  const nextDay = (await I(w.s, 'slices', { person_id: w.gina, today: '2026-12-25', plans: { [w.cabin]: { layout: 'turnover', visit: { date: '2026-12-25', next_arrival: '' } } } })).j.slices[w.cabin];
  t('next week the rotation moves on (kitchen was just done; never-done areas first)', nextDay.deep.name === 'Bathrooms');
  // recurring Done
  const rd = await V(w, w.gina, { action: 'task_done', task_id: w.task('Dehumidifier filter') });
  t('recurring Done sets last done and the page says not due', rd.status === 200 && rd.j.site.tasks.find(x => x.text === 'Dehumidifier filter').due === false && rd.j.site.tasks.find(x => x.text === 'Dehumidifier filter').last_done_by === 'Gina');
  const ld = (await A(w.s, 'state')).j.tasks.find(x => x.text === 'Dehumidifier filter').last_done;
  await V(w, w.gina, { action: 'task_done', task_id: w.task('Dehumidifier filter') });
  t('recurring Done twice the same day changes nothing', (await A(w.s, 'state')).j.tasks.find(x => x.text === 'Dehumidifier filter').last_done === ld);
  t('Done on an every-time task -> 400 (use Area done)', (await V(w, w.gina, { action: 'task_done', task_id: w.task('Toilet') })).status === 400);
  t('Done on a task the person may not do (never_role / who) -> 403', (await V(w, w.gina, { action: 'task_done', task_id: w.task('HVAC filters') })).status === 403 && (await V(w, w.dan, { action: 'task_done', task_id: w.task('HVAC filters') })).status === 200);
  t('Done works on a day with no visit planned', (await V(w, w.gina, { action: 'task_done', task_id: w.task('Remove wood-stove ash'), plan: { layout: 'none', visit: null } })).status === 200);
  t('unknown action refused', (await V(w, w.gina, { action: 'explode' })).status === 400);
}

// ── 6. photos ──
{
  const w = await world(), vid = 'v|' + w.cabin + '|' + TODAY + '|' + w.gina, P = (op, b) => I(w.s, op, Object.assign({ person_id: w.gina, site_id: w.cabin, today: TODAY }, b));
  t('photo intent for this person\'s own visit today is accepted and makes the visit row', (await P('photo-intent', { client_row_id: 'row-aaaa-0001', visit_id: vid, file_name: 'a.jpg' })).j.intent_id === 'row-aaaa-0001' && (await A(w.s, 'state')).j.visits.length === 1);
  t('intent twice = same answer, no second row', (await P('photo-intent', { client_row_id: 'row-aaaa-0001', visit_id: vid })).j.already === true);
  const other = 'v|' + w.cabin + '|' + TODAY + '|' + w.kayla;
  t('intent for another person\'s visit id -> 403', (await P('photo-intent', { client_row_id: 'row-aaaa-0002', visit_id: other })).status === 403);
  t('intent for a visit 4 days back -> 403', (await P('photo-intent', { client_row_id: 'row-aaaa-0003', visit_id: 'v|' + w.cabin + '|' + dayBack(4) + '|' + w.gina })).status === 403);
  t('intent for yesterday\'s own visit (photos sent after midnight) -> ok, filed under yesterday', (await P('photo-intent', { client_row_id: 'row-aaaa-0009', visit_id: 'v|' + w.cabin + '|' + dayBack(1) + '|' + w.gina })).status === 200 && (await P('photo-name', { visit_id: 'v|' + w.cabin + '|' + dayBack(1) + '|' + w.gina })).j.date === dayBack(1));
  t('a visit dated in the future -> 403', (await P('photo-intent', { client_row_id: 'row-aaaa-0010', visit_id: 'v|' + w.cabin + '|' + dayBack(-1) + '|' + w.gina })).status === 403);
  t('intent for another place\'s visit id -> 403', (await P('photo-intent', { client_row_id: 'row-aaaa-0004', visit_id: 'v|' + w.other + '|' + TODAY + '|' + w.gina })).status === 403);
  t('a row id someone else already used -> 403', (await I(w.s, 'photo-intent', { person_id: w.kayla, site_id: w.cabin, today: TODAY, client_row_id: 'row-aaaa-0001', visit_id: other })).status === 403);
  t('a bad row id is refused', (await P('photo-intent', { client_row_id: 'x', visit_id: vid })).status === 400);
  const at = await P('photo-attach', { client_row_id: 'row-aaaa-0001', file_id: 'DriveFileId12345' });
  t('attach adds the photo to the visit', at.j.status === 'attached' && (await A(w.s, 'state')).j.visits[0].photos.length === 1 && /^https:\/\/drive\.google\.com\/file\/d\/DriveFileId12345\/view$/.test((await A(w.s, 'state')).j.visits[0].photos[0].url));
  t('attach twice (a retried upload) adds nothing', (await P('photo-attach', { client_row_id: 'row-aaaa-0001', file_id: 'DriveFileId12345' })).j.already === true && (await A(w.s, 'state')).j.visits[0].photos.length === 1);
  t('attach for an announced-by-someone-else row -> 403', (await I(w.s, 'photo-attach', { person_id: w.kayla, site_id: w.cabin, client_row_id: 'row-aaaa-0001', file_id: 'DriveFileId99999' })).status === 403);
  t('attach for a row never announced -> 404', (await P('photo-attach', { client_row_id: 'row-never-0009', file_id: 'DriveFileId12345' })).status === 404);
  t('attach with a junk file id is refused', (await P('photo-attach', { client_row_id: 'row-aaaa-0001', file_id: '../etc/passwd' })).status === 400);
  const n1 = (await P('photo-name', { visit_id: vid })).j, n2 = (await P('photo-name', { visit_id: vid })).j;
  t('photo names: date, first name, running number; place name for the folder', n1.n === 1 && n2.n === 2 && n1.date === TODAY && n1.first === 'Gina' && n1.site_name === 'Test Cabin');
  t('photo name for someone else\'s visit -> 403', (await P('photo-name', { visit_id: other })).status === 403);
  t('the report counts the photo', (await V(w, w.gina, { action: 'report', rating: 5, damage: false })).j.visit.photos === 1);
  for (let i = 0; i < 59; i++) await P('photo-intent', { client_row_id: 'row-many-' + String(i).padStart(4, '0'), visit_id: vid });
  t('60 photos is the most one visit holds', (await P('photo-intent', { client_row_id: 'row-many-9999', visit_id: vid })).status === 409);
}

// ── 7. admin edits ──
{
  const w = await world();
  const ar = (await A(w.s, 'area/save', { site_id: w.cabin, name: 'Garage', sort: 9, deep_clean: false })).j;
  t('area/save creates', !!ar.id && ar.state.areas.some(a => a.name === 'Garage'));
  t('area names are unique per place (any case)', (await A(w.s, 'area/save', { site_id: w.cabin, name: 'garage' })).status === 400);
  t('area/save edits flags', (await A(w.s, 'area/save', { id: ar.id, site_id: w.cabin, name: 'Garage', deep_clean: true, priority: true, active: true })).j.state.areas.find(a => a.id === ar.id).priority === true);
  const mk = (b) => A(w.s, 'task/save', Object.assign({ site_id: w.cabin, area_id: ar.id, text: 'Sweep floor' }, b));
  t('task/save creates; blank cadence = every time; default who anyone', (await mk({})).j.state.tasks.find(x => x.text === 'Sweep floor').who === 'anyone');
  t('cadence must be a whole number 0..730', (await mk({ text: 'a', cadence_days: 731 })).status === 400 && (await mk({ text: 'b', cadence_days: 1.5 })).status === 400 && (await mk({ text: 'c', cadence_days: -1 })).status === 400 && (await mk({ text: 'd', cadence_days: 730 })).status === 200 && (await mk({ text: 'e', cadence_days: 0 })).j.state.tasks.find(x => x.text === 'e').cadence_days === null);
  t('who must be a known shape and a named person must be at this place', (await mk({ text: 'f', who: 'everyone' })).status === 400 && (await mk({ text: 'g', who: 'person:' + w.tom })).status === 400 && (await mk({ text: 'h', who: 'person:' + w.dan })).status === 200 && (await mk({ text: 'i', who: 'role:inspector' })).status === 200);
  t('never_role must be a real role or blank', (await mk({ text: 'j', never_role: 'boss' })).status === 400 && (await mk({ text: 'k', never_role: 'helper' })).status === 200);
  const itemId = w.st.items.find(i => i.name === 'Dish pods').id;
  t('item link must be an item at this place', (await mk({ text: 'l', item_id: 'itm_nope' })).status === 400 && (await mk({ text: 'm', item_id: itemId })).status === 200);
  t('area must belong to the place; text is required', (await A(w.s, 'task/save', { site_id: w.other, area_id: ar.id, text: 'x' })).status === 400 && (await mk({ text: '  ' })).status === 400);
  const tid = (await A(w.s, 'state')).j.tasks.find(x => x.text === 'Sweep floor').id;
  t('task/save edits and can hide a task', (await A(w.s, 'task/save', { id: tid, site_id: w.cabin, area_id: ar.id, text: 'Sweep floor', cadence_days: 14, active: false })).j.state.tasks.find(x => x.id === tid).active === false);
  const sd = await A(w.s, 'task/set-done', { id: w.task('Chandeliers'), date: '2026-12-10' });
  const ch = sd.j.state.tasks.find(x => x.text === 'Chandeliers');
  t('task/set-done: Brett sets last done by hand; next due = +cadence; shown due when overdue', etDate(ch.last_done) === '2026-12-10' && ch.next_due === '2026-12-17' && ch.due_now === true && ch.last_done_by === 'Brett (by hand)');
  t('task/set-done: blank clears it; future dates and junk are refused', (await A(w.s, 'task/set-done', { id: w.task('Chandeliers'), date: '' })).j.state.tasks.find(x => x.text === 'Chandeliers').last_done === null && (await A(w.s, 'task/set-done', { id: w.task('Chandeliers'), date: '2099-01-01' })).status === 400 && (await A(w.s, 'task/set-done', { id: w.task('Chandeliers'), date: 'yesterday' })).status === 400);
  const sdeep = await A(w.s, 'area/set-deep', { id: w.area('Kitchen'), date: '2026-11-01' });
  t('area/set-deep sets the last deep clean date; the rotation reads it', etDate(sdeep.j.state.areas.find(a => a.name === 'Kitchen').last_deep_clean) === '2026-11-01');
  const dp = await A(w.s, 'site/save', { id: w.cabin, name: 'Test Cabin', deep_people: [w.gina, w.kayla] });
  t('site/save deep_people: only people assigned to the place; the list shows in admin state', dp.status === 200 && dp.j.state.sites.find(x => x.id === w.cabin).deep_people.length === 2 && (await A(w.s, 'site/save', { id: w.cabin, name: 'Test Cabin', deep_people: [w.tom] })).status === 400);
  t('site/save without deep_people leaves the list alone (the places form of 1a still works)', (await A(w.s, 'site/save', { id: w.cabin, name: 'Test Cabin' })).j.state.sites.find(x => x.id === w.cabin).deep_people.length === 2);
  const evs = (await I(w.s, 'summary-pending', { keys: [] })).j.events.filter(e => e.kind === 'admin_change').map(e => e.text).join('|');
  t('every admin change wrote an admin_change event', /New area: Garage/.test(evs) && /New task: Sweep floor/.test(evs) && /Last done for "Chandeliers"/.test(evs) && /Deep clean date for Kitchen/.test(evs));
  // deep rotation honours the hand-set dates (Garage was only a test area, Bathrooms is also priority)
  await A(w.s, 'area/save', { id: ar.id, site_id: w.cabin, name: 'Garage', deep_clean: false });
  await A(w.s, 'area/set-deep', { id: w.area('Bathrooms'), date: '2026-12-10' });
  const sl = (await I(w.s, 'slices', { person_id: w.gina, today: TODAY, plans: { [w.cabin]: turnover() } })).j.slices[w.cabin];
  t('with Kitchen at 47 days (priority) it goes first', sl.deep.name === 'Kitchen');
}

// ── 8. admin visit list and summary ──
{
  const w = await world(), vid = 'v|' + w.cabin + '|' + TODAY + '|' + w.gina;
  await I(w.s, 'photo-intent', { person_id: w.gina, site_id: w.cabin, today: TODAY, client_row_id: 'row-sum-0001', visit_id: vid });
  await I(w.s, 'photo-attach', { person_id: w.gina, site_id: w.cabin, client_row_id: 'row-sum-0001', file_id: 'DriveFile0000001' });
  await V(w, w.gina, { action: 'report', rating: 2, damage: true, damage_note: 'Torn screen' });
  await V(w, w.gina, { action: 'area_done', area_id: w.area('Kitchen'), deep: true });
  const v = (await A(w.s, 'state')).j.visits[0];
  t('admin visits: person, place, rating, damage + note, photo links, areas, deep area', v.person === 'Gina Tester' && v.site === 'Test Cabin' && v.rating === 2 && v.damage && v.damage_note === 'Torn screen' && v.photos.length === 1 && v.areas_done[0].area === 'Kitchen' && v.areas_done[0].deep && v.deep_area_id === w.area('Kitchen'));
  const pend = (await I(w.s, 'summary-pending', { keys: [] })).j, m = crewSummary({ events: pend.events, headsUps: [], today: TODAY });
  t('summary: Visits section carries the report line and the deep clean; "Needs a look" is not used for a damage report', /Visits/.test(m.text) && /rated the guest condition 2\/5 at Test Cabin\. Damage \(texted\): Torn screen/.test(m.text) && /finished the deep clean of Kitchen/.test(m.text));
  const low = crewSummary({ today: TODAY, headsUps: [], events: [{ kind: 'visit_low', text: 'Guests left Test Cabin messy: Gina rated it 1/5.' }, { kind: 'visit_report', text: 'Gina rated the guest condition 1/5 at Test Cabin.' }] });
  t('summary: a low rating shows under Needs a look and the report line under Visits', /Needs a look\n- Guests left/.test(low.text) && /Visits\n- Gina rated/.test(low.text) && !/Changes/.test(low.text));
  const all = JSON.stringify([(await A(w.s, 'state')).j, pend, (await I(w.s, 'page', { person_id: w.gina, today: TODAY })).j, (await I(w.s, 'slices', { person_id: w.gina, today: TODAY, plans: { [w.cabin]: turnover() } })).j, m]);
  t('no code value appears in any new payload, event or the summary', !all.includes('TESTCODE-7731'));
  const old = makeState();   // a store as 1a shipped it: a sites table with neither shop_list nor deep_people, and a row in it
  old.db.exec("CREATE TABLE sites (id TEXT PRIMARY KEY, name TEXT, short TEXT, str_property TEXT, work_day_note TEXT, active INTEGER DEFAULT 1, sort INTEGER DEFAULT 0, created INTEGER, updated INTEGER)");
  old.db.exec("INSERT INTO sites (id, name, short, active, sort, created, updated) VALUES ('site_old', 'Old Cabin', 'Old', 1, 0, 1, 1)");
  const up = new CrewStore(old, {}), upState = (await A(up, 'state')).j;
  t('a store from 1a upgrades in place: old row kept, new column empty, new tables usable', upState.sites.length === 1 && upState.sites[0].name === 'Old Cabin' && upState.sites[0].deep_people.length === 0 && (await A(up, 'area/save', { site_id: 'site_old', name: 'Kitchen' })).status === 200);
}

// ── 4. the committed seed file is accepted by checklist/bulk as written (the planning session applies it after merge) ──
{
  const seedFile = JSON.parse((await import('node:fs')).readFileSync(new URL('../scripts/crew-seed-cabin-checklist.json', import.meta.url), 'utf8'));
  const s = new CrewStore(makeState(), {});
  const site = (await A(s, 'site/save', { name: 'Seed Cabin', short: 'Seed', str_property: 'test-ridge' })).j.id;
  await A(s, 'item/bulk', { site_id: site, items: ['Toilet paper', 'Firewood', 'Kindling'].map(n => ({ name: n, unit_label: 'x', reorder_at: 1, full: 3 })) });
  const r = await A(s, 'checklist/bulk', { site_id: site, areas: seedFile.areas });
  const names = seedFile.areas.map(a => a.name).join();
  t('seed file: six areas in the agreed order, every task accepted, all three stock names resolve', r.status === 200 && r.j.added_areas === 6 && r.j.added_tasks === seedFile.areas.reduce((n, a) => n + a.tasks.length, 0) && r.j.unresolved.length === 0 && names === 'Kitchen,Bathrooms,Living room,Main bedroom,Small cabin,Exterior', r.j);
  const st = (await A(s, 'state')).j, ex = st.areas.find(a => a.name === 'Exterior'), k = st.areas.find(a => a.name === 'Kitchen');
  t('seed file: Exterior is not a deep-clean area, Kitchen and Bathrooms are priority, hot tub interior is never for a helper, all tasks are for anyone', !ex.deep_clean && k.deep_clean && k.priority && st.areas.find(a => a.name === 'Bathrooms').priority && st.tasks.find(x => x.text === 'Hot tub interior').never_role === 'helper' && st.tasks.every(x => x.who === 'anyone'));
  t('seed file: cadences are only 7, 14, 30, 91, 182 or none, and carries the draft note', st.tasks.every(x => x.cadence_days == null || [7, 14, 30, 91, 182].includes(x.cadence_days)) && /Small cabin/.test(seedFile._note) && /draft/.test(seedFile._note));
  const again = await A(s, 'checklist/bulk', { site_id: site, areas: seedFile.areas });
  t('seed file: applying it twice updates and never duplicates', again.j.added_areas === 0 && again.j.added_tasks === 0 && (await A(s, 'state')).j.tasks.length === st.tasks.length);
}

console.log(`crew-checklist: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
