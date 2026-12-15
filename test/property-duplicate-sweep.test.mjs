// Dec 15 2026 (P0 of Tracked Service Items, brief section 4 "Done looks like" 1-6): the duplicate property sweep now uses the SAME view of the
// sheet as the merge (propertyMergeLoad + the pure propertyMergePlan), drops the lockbox code, fails loudly on a read error, remembers
// "not a duplicate" answers, lists hidden-but-not-merged rows, and the old /admin/merge-property path is retired (410 + telemetry).
// Pulls the REAL functions out of worker.js (same extraction pattern as test/property-toggles.test.mjs); only Sheets I/O is faked.
import fs from 'fs';
import assert from 'node:assert';
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
function grab(name) {
  const re = new RegExp('(?:async )?function ' + name + '\\(');
  const m = re.exec(src); if (!m) throw new Error('missing ' + name);
  const i = m.index; let d = 0, j = src.indexOf('{', src.indexOf(')', i));
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  return src.slice(i, j + 1);
}
// A const ends at the first line end where (), [] and {} are balanced (handles multi-line arrays/objects and trailing comments).
function grabConst(name) {
  const i = src.indexOf('const ' + name + ' =');
  if (i < 0) throw new Error('missing const ' + name);
  let d = 0, inStr = null, inRe = false;
  for (let j = i; j < src.length; j++) {
    const c = src[j];
    if (inStr) { if (c === '\\') { j++; continue; } if (c === inStr) inStr = null; continue; }
    if (c === '"' || c === "'" || c === '`') { inStr = c; continue; }
    if (c === '/' && src[j + 1] === '/' ) { const e = src.indexOf('\n', j); if (d === 0) return src.slice(i, j); j = e - 1; continue; }
    if (c === '/' && /[=(,:]\s*$/.test(src.slice(Math.max(i, j - 4), j))) { inRe = true; for (j++; j < src.length; j++) { if (src[j] === '\\') { j++; continue; } if (src[j] === '/') break; } continue; }
    if ('([{'.includes(c)) d++; else if (')]}'.includes(c)) d--;
    else if (c === '\n' && d === 0) return src.slice(i, j);
  }
  throw new Error('const never ends ' + name);
}
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; }; const eq = (a, b, m) => { assert.deepStrictEqual(a, b, m); n++; };

const CONSTS = ['PROPERTY_DUP_COLS', 'PROPERTY_MERGE_SKIP_FIELDS', 'PROPERTY_MERGE_BLOCK_IF_DIFFERENT', 'PROPERTY_REF_REGISTRY', 'PROPERTY_REF_IGNORE', 'PROPERTY_REF_COL_RE',
  'QB_ADDR_WORDS', 'DUP_PROPERTY_IGNORE_KEY', 'PROPERTY_SWEEP_HIDE_RE', 'PROPERTY_SWEEP_TEXT_RE', 'PROPERTY_MERGE_RETIRED_MSG', 'ppStr', 'ppIdx', 'ppRawObj', 'ppMergeView'];
const FNS = ['propertyMergeFieldPlan', 'propertyRefTargets', 'propertyRefTargetsCell', 'propertyRefCellHits', 'propertyRefCellRepoint', 'propertyMergePlan', 'qbNormAddress', 'demoTrue', 'demoIsDemoRow', 'idColIndex',
  'dupIgnorePairs', 'dupPairKey', 'propertySweepRedact', 'propertySweepKeeper', 'propertyDuplicateSweep', 'adminDuplicateProperties', 'adminMergePropertyRetired',
  'propertyMergeTwinWarnings', 'adminDuplicatePropertiesIgnore', 'propertyMergeWrites', 'propertyMergeHandler'];
function build(stubs) {
  const code = CONSTS.map(grabConst).join(';\n') + ';\n' + FNS.map(grab).join('\n');
  const names = Object.keys(stubs);
  return new Function('stubs', 'const { ' + names.join(', ') + ' } = stubs;\n' + code + '\nreturn { ' + CONSTS.concat(FNS).join(', ') + ' };')(stubs);
}
const rec = { fails: [], telemetry: [] };
const baseStubs = () => ({
  json: (x, status) => ({ status: status || 200, body: x }),
  ppFail: async (env, where, ref, message, severity) => { rec.fails.push({ where, ref, message, severity }); },
  logTelemetry: async (env, r) => { rec.telemetry.push(r); },
  propertyMergeLoad: async () => { throw new Error('not stubbed'); },
  sheetsRequest: async () => { throw new Error('not stubbed'); }, setConfigKey: async () => { throw new Error('not stubbed'); }, fetchTab: async () => [],
  ppAudit: async () => {}, fuSha256: async s => 'H' + String(s).length, ensureColumns: async () => { throw new Error('must not write'); },
  updateRowVerified: async () => { throw new Error('must not write'); }, ppWriteCells: async () => { throw new Error('must not write'); }, invalidateTabCache: () => {}, etTodayISO: () => '2026-12-15',
});
const W = build(baseStubs());

// ── fixture: headers + rows exactly as propertyMergeLoad returns them ──
const PH = ['ID', 'Address', 'Unit', 'City', 'Type', 'Unit_Count', 'Owner_ID', 'QBO_Customer_ID', 'Lockbox_Code', 'Active', 'Duplicate_Of', 'Merge_Log'];
function world(extra) {
  const rowsByTab = Object.assign({
    Properties: [PH,
      ['2', '928 N Calvert St', '', 'Baltimore', 'multi', '3', '24', '', '4321', 'FALSE', '', ''],
      ['11', '928 North Calvert Street', '', 'Baltimore', 'multi', '3', '24', 'QB77', '9876', 'TRUE', '', ''],
      ['20', '5 Main St', '', 'Baltimore', 'house', '1', '7', '', '', 'TRUE', '', ''],
      ['21', '5 Main St', '', 'Towson', 'house', '1', '7', '', '', 'TRUE', '', ''],
      ['DP1A', '1200 Fakeview Lane', '', 'Demoville', 'house', '1', 'DO1', '', '', 'TRUE', '', ''],
      ['DP2A', '1200 Fakeview Lane', '', 'Demoville', 'house', '1', 'DO2', '', '', 'TRUE', '', ''],
      ['30', '77 Old Rd', '', 'Baltimore', 'house', '1', '7', '', '', 'FALSE', '31', ''],
      ['31', '77 Old Road', '', 'Baltimore', 'house', '1', '7', '', '', 'TRUE', '', ''],
      ['40', '9 Gone St', '', 'Baltimore', 'house', '1', '7', '', '', 'FALSE', '41', '{"merged_into":"41"}'],
      ['41', '9 Gone St', '', 'Baltimore', 'house', '1', '7', '', '', 'TRUE', '', '']],
    Work_Orders: [['ID', 'Property_ID', 'Property_Address', 'Status'], ['W1', '2', '928 N Calvert St', 'Done'], ['W2', '2', '928 N Calvert St', 'Done'], ['W3', '11', '928 North Calvert Street', 'Open'], ['W4', '30', '77 Old Rd', 'Open']],
    Units: [['ID', 'Property_ID', 'Unit_Label', 'Active'], ['u1', '11', '1F', 'TRUE'], ['u2', '11', '2F', 'TRUE']],
    Asset_Registry: [['ID', 'Property_ID', 'Kind'], ['a1', '2', 'Furnace']],
    PM_Enrollments: [['ID', 'Plan_ID', 'Property_ID'], ['e1', 'p1', '2']],
    Receipt_Rules: [['ID', 'Match_Vendor', 'Property_ID'], ['r1', 'Ace', '2']],
    Insp_Bookings: [['ID', 'Customer_ID', 'Hub_Property_ID'], ['b1', 'c1', '2']],
  }, extra || {});
  const headersByTab = {}; for (const t of Object.keys(rowsByTab)) headersByTab[t] = rowsByTab[t][0];
  return { headersByTab, rowsByTab };
}

// 1. two spellings of 928 N Calvert, same city -> one group, both IDs, a keeper and a reason. Different cities -> no group.
{
  const r = W.propertyDuplicateSweep(Object.assign(world(), { ignore: new Set() }));
  const calvert = r.duplicates.find(d => d.rows.some(x => x.id === '2'));
  ok(calvert, 'Done 1: 928 N Calvert St / 928 North Calvert Street grouped');
  eq(calvert.rows.map(x => x.id).sort(), ['11', '2'], 'Done 1: both IDs in the group');
  eq(calvert.proposed_keeper, '11', 'Done 1: keeper proposed (the active, QuickBooks-linked row)');
  ok(calvert.keeper_reason && typeof calvert.keeper_reason === 'string', 'Done 1: keeper reason given: ' + calvert.keeper_reason);
  eq(calvert.plans.length, 1, 'one plan per non-keeper'); eq([calvert.plans[0].from_id, calvert.plans[0].to_id], ['2', '11'], 'plan moves 2 into 11');
  ok(!r.duplicates.some(d => d.rows.some(x => x.id === '20' || x.id === '21')), 'Done 1: same street in two different cities is not a group');
  ok(!r.duplicates.some(d => d.rows.some(x => /^DP/.test(x.id))), 'demo rows never reported');
  ok(!r.duplicates.some(d => d.rows.some(x => x.id === '40')), 'already merged rows (Merge_Log filled) are not reported again');
  eq(Object.keys(calvert).filter(k => ['address', 'rows', 'proposed_keeper', 'keeper_reason', 'plans'].includes(k)).length, 5, 'Hub keys kept and new keys added');
  ok(calvert.rows.every(x => 'id' in x && 'refs' in x && 'total_refs' in x), 'rows[].id / refs / total_refs kept for the Hub');
  eq(r.scan_error, '', 'scan_error empty on success');
}
// keeper rule order: active > QuickBooks > most refs > lower id
{
  const K = W.propertySweepKeeper;
  eq(K([{ id: '5', active: true, qb_linked: 'no', total_refs: 1 }, { id: '3', active: false, qb_linked: 'yes', total_refs: 9 }]).id, '5', 'an active row beats a hidden one');
  eq(K([{ id: '5', active: true, qb_linked: 'no', total_refs: 9 }, { id: '6', active: true, qb_linked: 'yes', total_refs: 0 }]).id, '6', 'QuickBooks-linked beats more refs');
  eq(K([{ id: '5', active: true, qb_linked: 'no', total_refs: 1 }, { id: '6', active: true, qb_linked: 'no', total_refs: 4 }]).id, '6', 'more refs wins');
  const t = K([{ id: '12', active: true, qb_linked: 'no', total_refs: 1 }, { id: '9', active: true, qb_linked: 'no', total_refs: 1 }]);
  eq(t.id, '9', 'tie -> lower ID (numeric, 9 < 12)'); ok(/lower ID/.test(t.reason), 'tie reason says lower ID');
}
// 2. Asset_Registry, PM_Enrollments, Receipt_Rules (and Insp_Bookings.Hub_Property_ID) count in the sweep AND move in the plan, with no unknown-column block.
{
  const r = W.propertyDuplicateSweep(Object.assign(world(), { ignore: new Set() }));
  const g = r.duplicates.find(d => d.rows.some(x => x.id === '2')), row2 = g.rows.find(x => x.id === '2'), plan = g.plans[0];
  for (const tab of ['Asset_Registry', 'PM_Enrollments', 'Receipt_Rules', 'Insp_Bookings']) {
    eq(row2.refs[tab], 1, 'Done 2: ' + tab + ' counted in the sweep');
    eq((plan.tabs.find(t => t.tab === tab) || {}).count, 1, 'Done 2: ' + tab + ' row moves in the plan');
  }
  eq(row2.unknown_columns, [], 'Done 2: no unknown columns for the registered tabs');
  ok(!plan.blocks.some(b => /does not know how to move/.test(b)), 'Done 2: no unknown-column block');
  eq(row2.total_refs, 6, 'two work orders + four newly registered tabs');
  eq(plan.total_rows_to_move, 6, 'sweep counts equal the plan total');
  ok(plan.ok, 'plan for 2 -> 11 is clean: ' + JSON.stringify(plan.blocks));
}
// 3. an unregistered Foo_Tab.Property_ID that mentions the duplicate -> unknown_columns AND a block in that group's plan
{
  const r = W.propertyDuplicateSweep(Object.assign(world({ Foo_Tab: [['ID', 'Property_ID'], ['f1', '2'], ['f2', '99']] }), { ignore: new Set() }));
  const g = r.duplicates.find(d => d.rows.some(x => x.id === '2'));
  eq(g.rows.find(x => x.id === '2').unknown_columns, [{ tab: 'Foo_Tab', col: 'Property_ID', count: 1 }], 'Done 3: unknown column reported on the row');
  ok(g.plans[0].blocks.some(b => /Foo_Tab\.Property_ID/.test(b)), 'Done 3: and blocks the merge');
  eq(g.plans[0].ok, false, 'Done 3: plan not ok');
}
// 4. no lockbox key anywhere in the output, and no access-code value either (C7)
{
  const r = W.propertyDuplicateSweep(Object.assign(world(), { ignore: new Set() }));
  const s = JSON.stringify(r);
  const keys = []; (function walk(o) { if (o && typeof o === 'object') for (const k of Object.keys(o)) { keys.push(k); walk(o[k]); } })(r);
  ok(!keys.some(k => /lockbox/i.test(k)), 'Done 4: no lockbox key in the sweep output');
  ok(!s.includes('4321') && !s.includes('9876'), 'Done 4: no lockbox code value either (the conflict picker values are hidden)');
  ok(!s.includes('QB77'), 'QuickBooks id shown as yes/no only');
  const c = r.duplicates.find(d => d.rows.some(x => x.id === '2'));
  eq(c.rows.find(x => x.id === '11').qb_linked, 'yes', 'qb_linked yes'); eq(c.rows.find(x => x.id === '2').qb_linked, 'no', 'qb_linked no');
  ok(c.plans[0].conflicts.some(x => x.col === 'Lockbox_Code' && /hidden/.test(x.from)), 'Lockbox conflict still listed so Brett knows a pick is coming, value hidden');
}
// 10b.1 hidden but never merged; 10b.5 "not a duplicate" pairs skipped
{
  const r = W.propertyDuplicateSweep(Object.assign(world(), { ignore: W.dupIgnorePairs('2+11') }));
  ok(!r.duplicates.some(d => d.rows.some(x => x.id === '2')), '10b.5: a remembered "not a duplicate" pair is skipped');
  eq(r.ignored_groups.map(g => g.ids.slice().sort()), [['11', '2']], '10b.5: and listed as ignored so it can be undone');
  const h = r.hidden_unmerged.find(x => x.id === '30');
  ok(h, '10b.1: hidden-but-not-merged row listed'); eq(h.duplicate_of, '31', 'with what it was marked a duplicate of');
  eq(h.refs.Work_Orders, 1, '10b.1: with its reference counts'); eq(h.plan.to_id, '31', 'and a plan into that property');
  ok(!r.hidden_unmerged.some(x => x.id === '40'), 'a merged row is not "hidden unmerged"');
  ok(!r.duplicates.some(d => d.rows.some(x => x.id === '30')), 'a marked row is listed once (hidden_unmerged), not also as an address group');
  eq(W.dupIgnorePairs('11+2, 5+7;x+x,bad'), new Set(['11+2', '5+7']), 'pair parsing: sorted keys, junk ignored');
}
// 5. scan read throws -> 500 with error (never duplicates: []), ppFail called
{
  rec.fails.length = 0;
  const W2 = build(Object.assign(baseStubs(), { propertyMergeLoad: async () => { throw new Error('Sheets API error: 429 quota'); } }));
  const out = await W2.adminDuplicateProperties({});
  eq(out.status, 500, 'Done 5: 500 on a read error');
  ok(out.body.error && /does NOT mean there are none/.test(out.body.error), 'Done 5: plain error that says it is not "no duplicates"');
  ok(!('duplicates' in out.body), 'Done 5: no duplicates: [] on a read error');
  eq(rec.fails.length, 1, 'Done 5: ppFail called'); eq(rec.fails[0].severity, 'P2', 'P2');
  // an empty Properties read is a failure too, not "no duplicates"
  rec.fails.length = 0;
  const W3 = build(Object.assign(baseStubs(), { propertyMergeLoad: async () => ({ headersByTab: {}, rowsByTab: { Properties: [] } }) }));
  const e = await W3.adminDuplicateProperties({});
  eq(e.status, 500, 'empty Properties tab -> 500, not an empty list'); eq(rec.fails.length, 1, 'and reported');
  // success path: Config read in the same load, ignore key honoured
  const W4 = build(Object.assign(baseStubs(), { propertyMergeLoad: async (env, extra) => { eq(extra, ['Config'], 'Config fetched in the same batch'); const w = world(); w.rowsByTab.Config = [['Key', 'Value'], ['DUP_PROPERTY_IGNORE', '11+2']]; return w; } }));
  const s = await W4.adminDuplicateProperties({});
  eq(s.status, 200, 'success 200'); eq(s.body.success, true, 'success flag');
  ok(!s.body.duplicates.some(d => d.rows.some(x => x.id === '2')), 'Config DUP_PROPERTY_IGNORE honoured end to end');
}
// 6. POST /admin/merge-property -> 410 with the message, FAILED telemetry row; the router points at the retired handler
{
  rec.telemetry.length = 0;
  const out = await W.adminMergePropertyRetired({}, { from_id: '2', to_id: '11', apply: true });
  eq(out.status, 410, 'Done 6: 410');
  eq(out.body.error, "This merge tool was retired because it could hide a property before everything moved. Use the property's Cleanup tab (Merge into another property).", 'Done 6: exact message');
  eq(rec.telemetry.length, 1, 'Done 6: telemetry row written');
  eq([rec.telemetry[0].Job_Type, rec.telemetry[0].Success], ['property_merge_old_path', 'FALSE'], 'Done 6: FAILED property_merge_old_path row');
  ok(/path === '\/admin\/merge-property'\)\s+return await adminMergePropertyRetired\(/.test(src), 'Done 6: router sends the old path to the retired handler');
  ok(!/async function adminMergeProperty\(/.test(src), 'the old merge function is gone');
  ok(/path === '\/admin\/merge-owner'\)\s+return await adminMergeOwner\(/.test(src), '/admin/merge-owner untouched');
  // telemetry failing must not turn the refusal into a success
  const W5 = build(Object.assign(baseStubs(), { logTelemetry: async () => { throw new Error('down'); } }));
  eq((await W5.adminMergePropertyRetired({}, {})).status, 410, 'still 410 when telemetry is down');
}
// 9 (static part). index.html: no "Do it" merge, the sweep opens the Cleanup tab with the keeper pre-picked AFTER openPropertyDetail, lockbox not read.
{
  const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const a = html.indexOf('function checkDuplicateProperties()'), b = html.indexOf('function runAdminTool(');
  const tool = html.slice(html.indexOf('function dupSweepRowHtml('), b);
  ok(a > 0 && tool.length > 0, 'sweep UI present');
  ok(!/\/admin\/merge-property/.test(html.replace(/\/\/.*$/gm, '')), 'Hub never calls the retired merge path');
  ok(!/function mergeProperty\(/.test(html), 'old mergeProperty (with its "Do it" button) removed');
  ok(!/r\.lockbox|r\.qb_id/.test(tool), '10b.3: UI no longer reads r.lockbox / r.qb_id');
  const om = html.slice(html.indexOf('function dupSweepOpenMerge('), html.indexOf('function dupSweepNotDuplicate('));
  ok(om.indexOf("openPropertyDetail(fromId, 'cleanup')") >= 0 && om.indexOf("openPropertyDetail(fromId, 'cleanup')") < om.indexOf('PD.pick.merge = String(toId)'), '10b.6: open on cleanup first, then set PD.pick.merge');
  ok(/pdMergePreview\(\)/.test(om), 'then runs the same preview the Cleanup tab uses');
  ok(/return pdLoad\(\);/.test(html.slice(html.indexOf('function openPropertyDetail('), html.indexOf('function pdLoad('))), 'openPropertyDetail returns its load so the pre-pick waits for the data');
  ok(/does not mean there are no duplicates/.test(tool) && /Try again/.test(tool), 'B32: a failed sweep shows an error with retry, never "no duplicates"');
  ok(!/confirm\(|alert\(|prompt\(/.test(tool), 'no browser pop-ups in the new UI');
}
// ── validator fixes (Dec 15 2026) ──
// V1. a merge INTO an inactive property is blocked (hidden_unmerged plan and the Cleanup-tab preview/apply use the same plan)
{
  const w = world(); w.rowsByTab.Properties = w.rowsByTab.Properties.map(r => r[0] === '31' ? r.slice(0, 9).concat(['FALSE', '', '']) : r);
  const r = W.propertyDuplicateSweep(Object.assign(w, { ignore: new Set() }));
  const h = r.hidden_unmerged.find(x => x.id === '30');
  ok(h.plan.blocks.some(b => /merging into is turned off/.test(b)), 'V1: hidden_unmerged plan into an inactive property shows a block');
  eq(h.plan.ok, false, 'V1: and is not ok');
  const WH = build(Object.assign(baseStubs(), { propertyMergeLoad: async () => w }));
  const pv = await WH.propertyMergeHandler({}, { from_id: '30', to_id: '31' }, false);
  ok(pv.body.blocks.some(b => /turned off/.test(b)), 'V1: Cleanup-tab preview shows the same block');
  const ap = await WH.propertyMergeHandler({}, { from_id: '30', to_id: '31', token: pv.body.token, confirm: true, resolutions: {} }, true);
  eq(ap.status, 409, 'V1: apply refuses (409) and writes nothing'); ok(/turned off/.test(ap.body.error), 'V1: with the plain reason');
  const ok2 = W.propertyDuplicateSweep(Object.assign(world(), { ignore: new Set() })).hidden_unmerged.find(x => x.id === '30');
  ok(!ok2.plan.blocks.some(b => /turned off/.test(b)), 'V1: an active target is not blocked');
}
// V2. wider access-code hiding, and free-text columns never echoed
{
  const v = W.propertySweepRedact({ auto: [{ col: 'Key_Code', value: '1111' }, { col: 'Notes', value: 'tenant gate 2222' }, { col: 'Type', value: 'multi' }],
    conflicts: [['Keycode', '3'], ['Gate_Combo', '4'], ['Keypad_Info', '5'], ['Lockbox', '6'], ['Door_Code', '7'], ['Alarm_Code', '8'], ['Code', '9'], ['Access_Notes', '10'], ['Known_Issues', 'leak 555'], ['Parking_Notes', 'spot 12'], ['Description', 'x 13'], ['City', 'Balt']].map(([col, x]) => ({ col, from: 'A' + x, to: 'B' + x })) });
  const s = JSON.stringify(v);
  for (const x of ['1111', '2222', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8', 'A9', 'A10', 'leak 555', 'spot 12', 'x 13']) ok(!s.includes(x), 'V2: value not echoed: ' + x);
  ok(v.conflicts.find(c => c.col === 'Known_Issues').from === 'differs' && v.conflicts.find(c => c.col === 'Parking_Notes').to === 'differs', 'V2: Notes-like conflicts say "differs"');
  eq(v.conflicts.find(c => c.col === 'City'), { col: 'City', from: 'ABalt', to: 'BBalt' }, 'V2: ordinary columns still shown');
  eq(v.auto.find(a => a.col === 'Type').value, 'multi', 'V2: ordinary auto values still shown');
  ok(!W.PROPERTY_SWEEP_HIDE_RE.test('Zip') && !W.PROPERTY_SWEEP_HIDE_RE.test('Postal_Codex'), 'V2: does not hide unrelated columns');
}
// V3. "not a duplicate": only real property IDs, no separators, and two saves both survive
{
  let cfg = '';
  const fake = { sheetsRequest: async (e, m, p) => { if (m === 'GET' && p === '/values/Config') return { values: [['Key', 'Value']].concat(cfg ? [['DUP_PROPERTY_IGNORE', cfg]] : []) }; throw new Error('unexpected'); },
    setConfigKey: async (e, b) => { cfg = b.value; return { status: 200 }; }, fetchTab: async () => [{ ID: '2' }, { ID: '11' }, { ID: '5' }, { ID: '7' }] };
  const WI = build(Object.assign(baseStubs(), fake));
  eq((await WI.adminDuplicatePropertiesIgnore({}, { ids: ['2', '99'] })).status, 404, 'V3: an ID that is not a property is refused');
  eq((await WI.adminDuplicatePropertiesIgnore({}, { ids: ['2', '1,1'] })).status, 400, 'V3: comma refused');
  eq((await WI.adminDuplicatePropertiesIgnore({}, { ids: ['2+3', '11'] })).status, 400, 'V3: plus sign refused');
  eq(cfg, '', 'V3: nothing written for refused calls');
  eq((await WI.adminDuplicatePropertiesIgnore({}, { ids: ['2', '11'] })).body.ok, true, 'V3: first save');
  cfg = cfg + ',5+7';   // another save landed in between
  eq((await WI.adminDuplicatePropertiesIgnore({}, { ids: ['11', '2'], undo: true })).body.ok, true, 'V3: undo');
  eq(cfg, '5+7', 'V3: the other save survives an undo of this pair');
  await WI.adminDuplicatePropertiesIgnore({}, { ids: ['2', '11'] });
  eq(W.dupIgnorePairs(cfg), new Set(['11+2', '5+7']), 'V3: saves merge with what is there, never overwrite it');
  // someone overwrote between write and read-back -> visible failure, not a fake success
  rec.fails.length = 0;
  const WR = build(Object.assign(baseStubs(), fake, { setConfigKey: async () => { cfg = ''; return { status: 200 }; } }));
  const lost = await WR.adminDuplicatePropertiesIgnore({}, { ids: ['5', '7'] });
  eq(lost.status, 500, 'V3: a save that did not stick is a 500'); eq(rec.fails.length, 1, 'V3: and reported');
}
// V4. ppFail itself throwing still gives the plain 500
{
  const WF = build(Object.assign(baseStubs(), { propertyMergeLoad: async () => { throw new Error('Sheets down'); }, ppFail: async () => { throw new Error('ledger down too'); } }));
  const out = await WF.adminDuplicateProperties({});
  eq(out.status, 500, 'V4: still 500 when the failure log is down'); ok(/does NOT mean there are none/.test(out.body.error), 'V4: same plain message');
}
// V5. twin warnings (not blocks) for the same maintenance plan or the same equipment in the same unit
{
  const w = world({ PM_Enrollments: [['ID', 'Plan_ID', 'Property_ID', 'Status'], ['e1', 'p1', '2', 'Active'], ['e2', 'p1', '11', 'Active'], ['e3', 'p2', '2', 'Active']],
    Asset_Registry: [['ID', 'Property_ID', 'Unit_ID', 'Kind', 'Active'], ['a1', '2', '', 'Furnace', 'TRUE'], ['a2', '11', '', 'furnace', 'TRUE'], ['a3', '2', '', 'Water heater', 'TRUE'], ['a4', '11', 'u1', 'Water heater', 'TRUE']] });
  const plan = W.propertyDuplicateSweep(Object.assign(w, { ignore: new Set() })).duplicates.find(d => d.rows.some(x => x.id === '2')).plans[0];
  ok(plan.warnings.some(x => /maintenance plan p1/.test(x) && !/p2/.test(x)), 'V5: same plan on both -> warning naming that plan only');
  ok(plan.warnings.some(x => /same equipment: Furnace/.test(x) && !/Water heater/.test(x)), 'V5: same kind in the same place -> warning; different unit is not a twin');
  ok(plan.ok, 'V5: warnings do not block');
  const quiet = W.propertyDuplicateSweep(Object.assign(world(), { ignore: new Set() })).duplicates.find(d => d.rows.some(x => x.id === '2')).plans[0];
  ok(!quiet.warnings.some(x => /check for a twin/.test(x)), 'V5: no twin warning when only one side has them');
}
// V6. WO_Templates.Targets (JSON [{p,u}]) is a property reference: counted, re-pointed in place, deduped; unreadable cells fail closed (found on staging Dec 15 2026)
{
  eq(W.propertyRefCellRepoint('[{"p":"2","u":""},{"p":"5","u":"9"}]', 'targets', '2', '11'), '[{"p":"11","u":""},{"p":"5","u":"9"}]', 'V6: p re-pointed, units and others kept');
  eq(W.propertyRefCellRepoint('[{"p":"2","u":""},{"p":"11","u":""}]', 'targets', '2', '11'), '[{"p":"11","u":""}]', 'V6: no duplicate target after the move');
  ok(W.propertyRefCellHits('[{"p":"2","u":""}]', 'targets', '2') && !W.propertyRefCellHits('[{"p":"22","u":""}]', 'targets', '2') && !W.propertyRefCellHits('', 'targets', '2'), 'V6: whole-id match only');
  ok(W.propertyRefCellHits('[{"p":"2",', 'targets', '2'), 'V6: an unreadable cell that mentions the id counts as a hit');
  eq(W.propertyRefCellRepoint('[{"p":"2",', 'targets', '2', '11'), '[{"p":"2",', 'V6: and is left unchanged, so the post-move re-scan stops the merge');
  const w = world({ WO_Templates: [['ID', 'Name', 'Targets'], ['t1', 'Winterize', '[{"p":"2","u":""},{"p":"11","u":""}]'], ['t2', 'HVAC', '[]']] });
  const g = W.propertyDuplicateSweep(Object.assign(w, { ignore: new Set() })).duplicates.find(d => d.rows.some(x => x.id === '2'));
  eq(g.rows.find(x => x.id === '2').refs.WO_Templates, 1, 'V6: sweep counts the template');
  eq((g.plans[0].tabs.find(t => t.tab === 'WO_Templates') || {}).count, 1, 'V6: plan moves the template target');
}
console.log('# property-duplicate-sweep: ' + n + ' passed, 0 failed');
