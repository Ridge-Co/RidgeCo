// Crew stock (Crew Pages Phase 1b, Dec 17 2026): stock math, taps, red/ok events, critical alerts, the shopping-list hand-off and the "full circle" item record.
// The real CrewStore class run against SQLite (node:sqlite). All names are invented.
import { CrewStore, stockState, stockOneMoreUse, crewSummary } from '../crew-store.js';
import { makeState } from './_tasks-sql-shim.mjs';
let pass = 0, fail = 0; const t = (n, c) => { if (c) pass++; else { fail++; console.log('FAIL:', n); } };
const call = async (s, mode, path, body) => {
  const r = await s.fetch(new Request('https://crew.internal' + path, { method: 'POST', headers: { 'X-Crew-Mode': mode }, body: JSON.stringify(body || {}) }));
  return { status: r.status, j: await r.json() };
};
const A = (s, op, b) => call(s, 'admin', '/admin/' + op, b);
const I = (s, op, b) => call(s, 'internal', '/internal/' + op, b);
const now = Date.now();

// 1. Pack test: Lysol reorder-at 2 / full 3 -> counts 4, 3 green, 2 and 1 red, 0 Empty
const ly = c => stockState({ kind: 'count', count: c, reorder_at: 2, full: 3, counted_at: now }, now);
t('4 full', ly(4).key === 'full' && !ly(4).red);
t('3 full', ly(3).key === 'full');
t('2 red', ly(2).key === 'reorder' && ly(2).red);
t('1 red', ly(1).red);
t('0 empty', ly(0).key === 'empty' && ly(0).red);
t('not counted', stockState({ kind: 'count', count: null, reorder_at: 2, full: 3 }, now).key === 'unknown');
const big = c => stockState({ kind: 'count', count: c, reorder_at: 4, full: 12, counted_at: now }, now).key;
t('almost full at 75% of the way', big(10) === 'almost' && big(9) === 'low' && big(12) === 'full' && big(5) === 'low' && big(4) === 'reorder');
const lv = c => stockState({ kind: 'level', count: c, reorder_at: 0.25, full: 1, counted_at: now }, now);
t('level full/half/low/empty', lv(1).key === 'full' && lv(0.5).key === 'low' && !lv(0.5).red && lv(0.25).red && lv(0).key === 'empty');
t('stale after 14 days', stockState({ kind: 'count', count: 3, reorder_at: 2, full: 3, counted_at: now - 15 * 86400000 }, now).stale);
t('one more use', stockOneMoreUse({ kind: 'count', count: 3, reorder_at: 2, full: 3 }, now) && !stockOneMoreUse({ kind: 'count', count: 4, reorder_at: 2, full: 3 }, now) && !stockOneMoreUse({ kind: 'count', count: 2, reorder_at: 2, full: 3 }, now));

// 2. world
const s = new CrewStore(makeState(), {});
const cabin = (await A(s, 'site/save', { name: 'Test Cabin', short: 'Cabin', shop_list: 'Cabin Shopping' })).j.id;
const town = (await A(s, 'site/save', { name: 'Town', short: 'Town' })).j.id;
const ann = (await A(s, 'person/save', { name: 'Ann Tester', str_cleaner_id: 'C1' })).j.id;
const tom = (await A(s, 'person/save', { name: 'Tom Town' })).j.id;
await A(s, 'assign/save', { person_id: ann, site_id: cabin, role: 'cleaner', code_access: 'always' });
await A(s, 'assign/save', { person_id: tom, site_id: town, role: 'inspector', code_access: 'never' });
const closet = (await A(s, 'location/save', { site_id: cabin, name: 'Cleaning closet', contents: 'Bin 3' })).j.id;
await A(s, 'location/save', { site_id: cabin, name: 'Plastic shed', contents: 'Overstock' });
const townSpot = (await A(s, 'location/save', { site_id: town, name: 'Town closet' })).j.id;

// 3. bulk seed by spot name; unknown spot refused with a plain message
let r = await A(s, 'item/bulk', { site_id: cabin, items: [
  { name: 'Toilet paper', aliases: 'TP, rolls', category: 'Paper goods', unit_label: 'rolls', reorder_at: 6, full: 18, critical: true, use_spot: 'Bathroom TP baskets under the sinks', restock: '3 fresh rolls in each bathroom TP basket under the sinks', backup: 'Cleaning closet', overstock: 'Plastic shed', stores: 'Amazon | https://example.com/tp\nWalmart' },
  { name: 'Lysol toilet cleaner', unit_label: 'bottles', reorder_at: 2, full: 3, backup: 'cleaning closet' },
  { name: 'Firewood', kind: 'level' },
] });
t('bulk added 3', r.j.ok && r.j.added === 3);
const items = r.j.state.items, tp = items.find(i => i.name === 'Toilet paper'), lys = items.find(i => i.name === 'Lysol toilet cleaner'), fw = items.find(i => i.name === 'Firewood');
t('backup + overstock resolved by name (any case)', tp.backup_location_id === closet && !!tp.overstock_location_id && lys.backup_location_id === closet);
t('stores parsed, bad link dropped', tp.stores.length === 2 && tp.stores[0].url === 'https://example.com/tp' && tp.stores[1].url === '');
t('level defaults', fw.kind === 'level' && fw.reorder_at === 0.25 && fw.full === 1);
r = await A(s, 'item/bulk', { site_id: cabin, items: [{ name: 'Sugar', backup: 'Kitchen bin 99' }] });
t('unknown spot refused', r.status === 400 && /Kitchen bin 99/.test(r.j.message));
r = await A(s, 'item/bulk', { site_id: cabin, items: [{ name: 'toilet PAPER', reorder_at: 6, full: 20, backup: 'Cleaning closet' }] });
t('same name updates, no duplicate', r.j.updated === 1 && r.j.state.items.filter(i => /toilet paper/i.test(i.name)).length === 1);
await A(s, 'item/bulk', { site_id: cabin, items: [{ name: 'Toilet paper', aliases: 'TP, rolls', category: 'Paper goods', unit_label: 'rolls', reorder_at: 6, full: 18, critical: true, use_spot: 'Bathroom TP baskets under the sinks', restock: '3 fresh rolls in each bathroom TP basket under the sinks', backup: 'Cleaning closet', overstock: 'Plastic shed' }] });
r = await A(s, 'item/save', { site_id: cabin, name: 'Bad', reorder_at: 3, full: 3 });
t('full must exceed reorder', r.status === 400);
r = await A(s, 'item/save', { site_id: cabin, name: 'Cross', backup_location_id: townSpot });
t('backup spot from another site refused', r.status === 400);

// 4. page carries the full-circle record (no store links, no codes)
let pg = (await I(s, 'page', { person_id: ann })).j;
const ptp = pg.sites[0].items.find(i => i.name === 'Toilet paper');
t('page has restock standard + spots', ptp.restock.startsWith('3 fresh rolls') && ptp.backup_location_id === closet && ptp.state === 'unknown');
t('page item has no stores', !('stores' in ptp));
t('other-site person sees no cabin items', (await I(s, 'page', { person_id: tom })).j.sites.every(x => x.items.every(i => i.name !== 'Toilet paper')));

// 5. taps
r = await I(s, 'stock', { person_id: ann, site_id: cabin, item_id: tp.id, action: 'refill' });
t('refill before any count refused', r.status === 409 && r.j.error === 'count_first');
r = await I(s, 'stock', { person_id: ann, site_id: cabin, item_id: tp.id, action: 'count', value: 7 });
t('count 7 -> low, not red, no alert', r.j.ok && r.j.item.state === 'low' && !r.j.item.red && !r.j.alert && r.j.item.counted_by === 'Ann');
r = await I(s, 'stock', { person_id: ann, site_id: cabin, item_id: tp.id, action: 'refill' });
t('refill lowers backup to 6 -> red + critical alert once', r.j.item.count === 6 && r.j.item.red && r.j.alert && /Toilet paper/.test(r.j.alert.text));
r = await I(s, 'stock', { person_id: ann, site_id: cabin, item_id: tp.id, action: 'refill' });
t('still red: no second alert', r.j.item.count === 5 && !r.j.alert);
r = await I(s, 'stock', { person_id: ann, site_id: cabin, item_id: tp.id, action: 'count', value: 2.5 });
t('fraction refused', r.status === 400);
r = await I(s, 'stock', { person_id: ann, site_id: cabin, item_id: fw.id, action: 'count', value: 0.5 });
t('level half ok', r.j.ok && r.j.item.count === 0.5);
r = await I(s, 'stock', { person_id: ann, site_id: cabin, item_id: fw.id, action: 'count', value: 0.3 });
t('level odd value refused', r.status === 400);
r = await I(s, 'stock', { person_id: ann, site_id: cabin, item_id: fw.id, action: 'refill' });
t('level refill refused', r.status === 400);
r = await I(s, 'stock', { person_id: tom, site_id: cabin, item_id: tp.id, action: 'count', value: 9 });
t('person not at this site refused', r.status === 404);
r = await I(s, 'stock', { person_id: tom, site_id: town, item_id: tp.id, action: 'count', value: 9 });
t('item from another site refused', r.status === 404);
await I(s, 'stock', { person_id: ann, site_id: cabin, item_id: lys.id, action: 'count', value: 1 });

// 6. shopping list: exactly one task per red spell
let sp = (await I(s, 'shop-pending', {})).j.items;
t('two red items pending, list name from site', sp.length === 2 && sp.every(x => x.list === 'Cabin Shopping') && sp.find(x => x.name === 'Toilet paper').critical);
await I(s, 'shop-ack', { item_id: tp.id, task_id: 'TASK1' });
await I(s, 'stock', { person_id: ann, site_id: cabin, item_id: tp.id, action: 'count', value: 3 });   // re-count while red
sp = (await I(s, 'shop-pending', {})).j.items;
t('re-count while red does not re-add', sp.length === 1 && sp[0].name === 'Lysol toilet cleaner');
await A(s, 'item/count', { id: tp.id, value: 18 });   // order arrived
r = await I(s, 'stock', { person_id: ann, site_id: cabin, item_id: tp.id, action: 'count', value: 6 });
t('red again after restock: new alert', r.j.alert);
sp = (await I(s, 'shop-pending', {})).j.items;
t('red again after restock: back on the pending list', sp.some(x => x.name === 'Toilet paper'));

// 7. limits change re-checks red without a new count
r = await A(s, 'item/save', Object.assign({}, lys, { site_id: cabin, backup_location_id: closet, reorder_at: 0, full: 3 }));
const lys2 = r.j.state.items.find(i => i.id === lys.id);
t('lower reorder-at takes item out of red, count kept', !lys2.red && lys2.count === 1 && lys2.counted_by === 'Ann');

// 8. events reach the 6 PM summary under Reorder
const pend = (await I(s, 'summary-pending', {})).j;
const red = pend.events.filter(e => e.kind === 'stock_red');
t('red events logged (TP twice, Lysol once)', red.length === 3 && red.some(e => /^CRITICAL: Toilet paper/.test(e.text) && /Cleaning closet/.test(e.text)));
t('restock event logged', pend.events.some(e => e.kind === 'stock_ok' && /Toilet paper is restocked/.test(e.text)));
const m = crewSummary({ events: pend.events, headsUps: [], today: '2026-12-17' });
t('summary has a Reorder section', /<h3[^>]*>Reorder<\/h3>/.test(m.html) && /reorder/.test(m.subject));

console.log('crew-stock: ' + pass + ' passed, ' + fail + ' failed');
if (fail) process.exit(1);
