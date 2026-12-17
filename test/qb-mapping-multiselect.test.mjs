// QuickBooks Mapping: multi-select, in-place create, collapsed "linked" groups (Dec 4 2026).
// The pure row rules are run directly out of index.html; the wiring is pinned by source checks.
// (The real-browser pass with a mocked Worker is recorded in context/notes/20261204-qb-mapping-multiselect.md.)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const hub = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const grab = (name) => {
  const m = new RegExp('function ' + name + '\\([^)]*\\) \\{[\\s\\S]*?\\n\\}\\n').exec(hub);
  assert.ok(m, name + ' must exist in index.html');
  return m[0];
};
const names = ['safeArray', 'qbMapSlices', 'qbRowById', 'qbRowDone', 'qbClaimedElsewhere', 'qbLinkCandidate', 'qbCanCreate', 'qbPatchLinked', 'qbCreateEligible'];
const make = (map) => new Function('_qbMap', '_qbSel', names.map(grab).join('\n') + '\nreturn { ' + names.join(', ') + ' };')(map, { owner: {}, vendor: {}, property: { p1: true }, unit: {} });

const base = () => ({
  owners: [{ id: 'o1', qb_id: '100' }],
  vendors: [],
  properties: [
    { id: 'p1', owner_id: 'o1', parent_qb_id: '100', qb_id: '' },
    { id: 'p2', owner_id: 'o1', parent_qb_id: '100', qb_id: '201', qb_name: 'Two' },
    { id: 'p3', owner_id: 'o1', parent_qb_id: '100', qb_id: '202', misparented: true },
    { id: 'p4', owner_id: 'o1', parent_qb_id: '', qb_id: '' },
  ],
  units: [{ id: 'u1', property_id: 'p1', parent_qb_id: '', qb_id: '' }, { id: 'u2', property_id: 'p2', parent_qb_id: '', qb_id: '300' }],
  qb_customers: [{ id: '100', name: 'Owner' }],
  qb_vendors: [],
});

test('a row is "done" (collapsed) only when it shows the plain green tick', () => {
  const f = make(base());
  assert.equal(f.qbRowDone('property', { qb_id: '201' }), true);
  assert.equal(f.qbRowDone('property', { qb_id: '' }), false);
  assert.equal(f.qbRowDone('property', { qb_id: '202', stale: true }), false, 'stale stays visible');
  assert.equal(f.qbRowDone('property', { qb_id: '202', misparented: true }), false, 'wrong parent stays visible');
  assert.equal(f.qbRowDone('unit', { qb_id: '300', parent_qb_id: '' }), false, 'unit linked while its property is not stays visible');
  assert.equal(f.qbRowDone('unit', { qb_id: '300', parent_qb_id: '201' }), true);
  assert.equal(f.qbRowDone('owner', { qb_id: '100' }), true);
});

test('Link applies only a single clear, unclaimed suggestion', () => {
  const m = base();
  m.properties[0].suggest = { id: '900', name: 'X', confidence: 'strong' };
  m.properties.push({ id: 'p5', qb_id: '', suggest: { id: '901', confidence: 'ambiguous', candidates: [{}, {}] } });
  m.properties.push({ id: 'p6', qb_id: '', suggest: { id: '201', name: 'Two', confidence: 'exact' } });   // 201 already held by p2
  const f = make(m);
  assert.equal(f.qbLinkCandidate('property', m.properties[0]).id, '900');
  assert.equal(f.qbLinkCandidate('property', m.properties[4]), null, 'ambiguous is never bulk-linked');
  assert.equal(f.qbLinkCandidate('property', m.properties[5]), null, 'a QuickBooks id another row holds is refused');
  assert.equal(f.qbLinkCandidate('property', m.properties[1]), null, 'already linked');
});

test('Create needs a linked parent, but counts a ticked parent that will be created first', () => {
  const f = make(base());
  assert.equal(f.qbCanCreate('property', { qb_id: '', parent_qb_id: '100' }), true);
  assert.equal(f.qbCanCreate('property', { qb_id: '', parent_qb_id: '' }), false);
  assert.equal(f.qbCanCreate('owner', { qb_id: '', parent_qb_id: '100' }), false, 'owners are never created from here');
  const u1 = { kind: 'unit', id: 'u1', row: { id: 'u1', property_id: 'p1', parent_qb_id: '', qb_id: '' } };
  assert.equal(f.qbCreateEligible(u1), true, 'p1 is ticked and creatable, so its unit can follow');
  const u2 = { kind: 'unit', id: 'u9', row: { id: 'u9', property_id: 'p4', parent_qb_id: '', qb_id: '' } };
  assert.equal(f.qbCreateEligible(u2), false, 'p4 is not ticked and has no linked owner');
});

test('qbPatchLinked links in place, adds the new customer to the dropdown list and re-parents the units', () => {
  const m = base();
  const f = make(m);
  assert.equal(f.qbPatchLinked('property', 'p1', '777', '1 Main St', '100'), true);
  assert.equal(m.properties[0].qb_id, '777');
  assert.equal(m.properties[0].qb_name, '1 Main St');
  assert.ok(m.qb_customers.some((c) => c.id === '777'), 'dropdown gets the new customer so the select shows it');
  assert.equal(m.units[0].parent_qb_id, '777', 'its unit can now be created under it');
  assert.equal(f.qbPatchLinked('property', 'nope', '1', 'x', ''), false);
});

test('wiring: no full-screen reload on create, scroll kept, collapsed groups, in-page confirm', () => {
  const create = grab('qbCreateSub');
  assert.ok(!/loadQBMapping\(/.test(create), 'Create must not reload and blank the screen');
  assert.ok(/_qbBusy\[key\]/.test(create), 'double-tap guard');
  const render = /function renderQBMapping\(\) \{[\s\S]*?\n\}\n/.exec(hub)[0];
  assert.ok(/scrollTop/.test(render), 'renderQBMapping keeps the scroll position');
  assert.ok(/qbRowsHtml\(/.test(render) && /<details data-qbgroup/.test(hub), 'finished rows are folded into a collapsed group');
  assert.ok(/function loadQBMapping\(refresh, quiet\)/.test(hub) && /quiet && _qbMap/.test(hub), 'quiet reload does not blank the screen');
  const run = /function qbBulkRun\(mode\) \{[\s\S]*?\n\}\n/.exec(hub)[0] + grab('qbBulkGo');
  assert.ok(!/\bconfirm\(/.test(run), 'bulk confirm is in the page, not a browser pop-up');
  assert.ok(/qb-bulk-result/.test(hub) && /did not go through/.test(hub), 'failures stay on screen as a list');
});
