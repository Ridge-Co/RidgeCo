// Dec 28 2026: "open WO" on Who To Pay must find the job whatever filters were left on the Work Orders page.
// Runs the REAL goToWorkOrder, clearWOFilters and the filter part of renderWOPage from index.html against a small fake page.
import fs from 'fs';
import assert from 'node:assert';
const H = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
function grab(sig) {
  const st = H.indexOf(sig); if (st < 0) throw new Error('not found: ' + sig);
  const open = H.indexOf('{', st); let d = 0, i = open;
  for (; i < H.length; i++) { if (H[i] === '{') d++; else if (H[i] === '}') { d--; if (!d) break; } }
  return H.slice(st, i + 1);
}
const render = grab('function renderWOPage()');
const cut = render.indexOf('var PRI = {'); assert.ok(cut > 0);
const filterPart = render.slice(0, cut) + ' shown = wos.map(function(w){ return w.ID; }); }';
const ids = ['wo-filter', 'f-owner', 'f-property', 'f-unit', 'f-vendor', 'f-trade', 'f-priority', 'f-stage', 'wo-search', 'wo-sort'];
const el = Object.fromEntries(ids.map(i => [i, { value: '', innerHTML: '', scrollIntoView() {} }]));
const state = { workorders: [
  { ID: 'WO-1', Status: 'Invoiced', Property_ID: '9', Vendor_ID: '4', Trade: 'Plumbing' },
  { ID: 'WO-2', Status: 'In Progress', Property_ID: '7', Vendor_ID: '2' },
  { ID: 'WO-3', Status: 'Cancelled', Voided: 'TRUE', Property_ID: '9' } ], properties: [], vendors: [] };
const api = new Function('document', 'state', 'WOStatus', 'safeArray', 'navigateTo', 'updateFilterBadge',
  'var shown = [];\n' + filterPart + '\n' + grab('function clearWOFilters()') + '\n' + grab('function goToWorkOrder(woId)') + '\nreturn { goToWorkOrder, renderWOPage, shown: function(){ return shown; } };')(
  { getElementById: (i) => el[i] || null }, state, { sets: { DASH_OPEN_LEGACY: ['New', 'Assigned', 'In Progress'] } }, (a) => Array.isArray(a) ? a : [], () => {}, () => {});
const stale = () => { el['wo-filter'].value = 'open'; el['f-property'].value = '7'; el['f-vendor'].value = '2'; el['f-unit'].value = 'u1'; el['f-trade'].value = 'HVAC'; el['f-owner'].value = '3'; el['f-priority'].value = 'urgent'; el['f-stage'].value = 'Approved'; el['wo-search'].value = 'old search'; };
stale(); api.goToWorkOrder('WO-1');
ok(JSON.stringify(api.shown()) === '["WO-1"]', 'an invoiced job shows even when old open, property, vendor, unit, trade, owner, priority and stage filters were on; got ' + JSON.stringify(api.shown()));
ok(ids.filter(i => i.startsWith('f-')).every(i => el[i].value === ''), 'every old filter is cleared');
ok(el['wo-filter'].value === 'all' && el['wo-search'].value === 'WO-1', 'status is All and the search is the work order number');
stale(); api.goToWorkOrder('WO-3');
ok(JSON.stringify(api.shown()) === '["WO-3"]', 'a voided job is found too');
console.log(n + ' passed, 0 failed');
