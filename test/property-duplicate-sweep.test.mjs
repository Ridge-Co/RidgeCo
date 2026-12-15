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
const FNS = ['propertyMergeFieldPlan', 'propertyRefTargets', 'propertyRefCellHits', 'propertyRefCellRepoint', 'propertyMergePlan', 'qbNormAddress', 'demoTrue', 'demoIsDemoRow', 'idColIndex',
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
console.log('# property-duplicate-sweep: ' + n + ' passed, 0 failed');
