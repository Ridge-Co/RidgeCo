// Queue #383 Phase 1: propertyMergedLeftovers (PURE, read-only) + adminMergedPropertyLeftovers. Real functions from worker.js against fake sheet data.
import fs from 'fs';
const src = fs.readFileSync('worker.js', 'utf8');
function grab(name) {
  let i = src.indexOf('async function ' + name + '('); if (i < 0) i = src.indexOf('function ' + name + '('); if (i < 0) throw new Error('missing ' + name);
  let d = 0, j = src.indexOf(') {', i) + 2; for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  return src.slice(i, j + 1);
}
function grabBlock(name) { const i = src.indexOf('const ' + name + ' = '); if (i < 0) throw new Error('missing const ' + name); const j = src.indexOf('\n];', i); return src.slice(i, j + 3); }
function grabLine(name) { const m = new RegExp('const ' + name + ' = [^\\n]*\\n').exec(src); if (!m) throw new Error('missing ' + name); return m[0]; }
let pass = 0, fail = 0; const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x).slice(0, 400)); } };

const code = [grabBlock('PROPERTY_REF_REGISTRY'), grabBlock('PROPERTY_REF_IGNORE'), grabLine('PROPERTY_REF_COL_RE'), grabLine('ppStr'),
  grab('propertyRefTargets'), grab('propertyRefTargetsCell'), grab('propertyMergedLeftovers'), grab('adminMergedPropertyLeftovers'), grab('idColIndex'), grab('demoTrue'), grab('demoIsDemoRow')].join('\n')
  + '\nreturn { propertyMergedLeftovers, adminMergedPropertyLeftovers };';
const mk = (stubs = {}) => new Function('propertyMergeLoad', 'ppFail', 'json', code)(stubs.load || (async () => { throw new Error('no load'); }), stubs.fail || (async () => {}), (d, s = 200) => new Response(JSON.stringify(d), { status: s }));
const { propertyMergedLeftovers: sweep } = mk();

const PH = ['ID', 'Address', 'City', 'Active', 'Duplicate_Of', 'Duplicate_Marked_Date', 'Merge_Log', 'Access_Code'];
const prop = (id, addr, o = {}) => [id, addr, 'Baltimore', o.active || 'TRUE', o.dup || '', '', o.log || '', o.code || ''];
const log = at => JSON.stringify({ merged_into: 'x', at, moved: {} });
function base() {
  return {
    headersByTab: { Properties: PH, WO_Templates: ['ID', 'Name', 'Targets', 'Last_Skips'], Work_Orders: ['WO_ID', 'ID', 'Property_ID', 'Recurring_Template_ID', 'Recurring_Due', 'Status', 'Created_Date', 'Notes'], Units: ['ID', 'Property_ID'], Master_Keys: ['ID', 'Property_IDs'], Recurring_Templates: ['ID', 'Property_ID', 'Property_IDs'] },
    rowsByTab: {
      Properties: [PH, prop('1', '12 Main St'), prop('2', '12 Main Street', { active: 'FALSE', dup: '1', log: log('2026-11-01T12:00:00Z'), code: 'LOCKBOX-9999' }), prop('3', '5 Oak Ave'), prop('4', '5 Oak Avenue', { active: 'FALSE', dup: '3', log: log('2026-12-10T12:00:00Z') }), prop('5', '9 Pine', { dup: '1' })],
      WO_Templates: [['ID', 'Name', 'Targets', 'Last_Skips'], ['T1', 'Gutters code LOCKBOX-9999', JSON.stringify([{ p: '2', u: 'U7' }, { p: '1', u: '' }]), '{}'], ['T2', 'Other', JSON.stringify([{ p: '1', u: '' }]), '{}']],
      Work_Orders: [['WO_ID', 'ID', 'Property_ID', 'Recurring_Template_ID', 'Recurring_Due', 'Status', 'Created_Date', 'Notes'], ['WO-10', '', '2', 'T1', '2026-12-01', 'Open', '2026-12-01T10:00:00Z', 'secret note'], ['WO-11', '', '2', '', '', 'Done', '2026-10-01T10:00:00Z', ''], ['WO-12', '', '1', 'T2', '', 'Open', '2026-12-02T10:00:00Z', '']],
      Units: [['ID', 'Property_ID'], ['U1', '1'], ['U2', '4']],
      Master_Keys: [['ID', 'Property_IDs'], ['K1', '1, 2'], ['K2', '3']],
      Recurring_Templates: [['ID', 'Property_ID', 'Property_IDs'], ['R1', '1', '']],
    },
  };
}
const reportOf = (o) => sweep(o);
{
  const r = reportOf(base());
  const p2 = r.with_leftovers.find(x => x.id === '2');
  t('merged property 2 is listed with its keeper', p2 && p2.keeper_id === '1' && p2.keeper_address === '12 Main St' && p2.keeper_active === true && p2.merged_at === '2026-11-01T12:00:00Z', p2);
  t('counts per tab and column', p2 && p2.total_refs === 4 && p2.tabs.find(x => x.tab === 'WO_Templates').count === 1 && p2.tabs.find(x => x.tab === 'Work_Orders').count === 2 && p2.tabs.find(x => x.tab === 'Master_Keys').count === 1, p2 && p2.tabs);
  t('template T1 listed with its unit, ids only', p2.templates.length === 1 && p2.templates[0].template_id === 'T1' && p2.templates[0].targets_on_merged === 1 && p2.templates[0].units[0] === 'U7', p2.templates);
  t('only recurring work orders count as posted; flagged after_merge', p2.posted_wos_total === 1 && p2.posted_wos[0].wo_id === 'WO-10' && p2.posted_wos[0].after_merge === true && p2.posted_wos[0].recurring_template_id === 'T1', p2.posted_wos);
  const p4 = r.with_leftovers.find(x => x.id === '4');
  t('property 4 (merged Dec 10) still has a unit pointing at it', p4 && p4.total_refs === 1 && p4.tabs[0].tab === 'Units', p4);
  t('merged_total counts both', r.merged_total === 2 && r.clean_count === 0, r);
  t('marked-only property 5 is reported, never repaired', r.marked_only.length === 1 && r.marked_only[0].id === '5' && r.marked_only[0].duplicate_of === '1', r.marked_only);
  t('the keeper and normal properties are not listed as merged', !r.with_leftovers.some(x => x.id === '1' || x.id === '3'));
  const all = JSON.stringify(r);
  t('REDACTION: no access value, template name, note text or free text anywhere', !/LOCKBOX|9999|Gutters|secret note|Access_Code/.test(all), all.slice(0, 300));
  t('unknown column Recurring_Templates.Property_IDs is reported with 0 values', r.unknown_columns.some(u => u.tab === 'Recurring_Templates' && u.col === 'Property_IDs' && u.nonblank_cells === 0 && u.merged_hits === 0), r.unknown_columns);
}
{ // nothing referenced -> clean
  const b = base(); b.rowsByTab.WO_Templates = [b.rowsByTab.WO_Templates[0]]; b.rowsByTab.Work_Orders = [b.rowsByTab.Work_Orders[0]]; b.rowsByTab.Units = [['ID', 'Property_ID']]; b.rowsByTab.Master_Keys = [['ID', 'Property_IDs']];
  const r = reportOf(b);
  t('no references -> empty list, both counted clean', r.with_leftovers.length === 0 && r.clean_count === 2 && r.merged_total === 2, r);
}
{ // multi-hop keeper, loop, missing keeper, demo skip, bad log
  const b = base();
  b.rowsByTab.Properties = [PH, prop('1', 'A'), prop('2', 'B', { dup: '3', log: log('2026-11-01T00:00:00Z') }), prop('3', 'C', { dup: '1', log: log('2026-11-02T00:00:00Z') }),
    prop('6', 'L1', { dup: '7', log: log('2026-11-03T00:00:00Z') }), prop('7', 'L2', { dup: '6', log: log('2026-11-03T00:00:00Z') }), prop('8', 'Gone', { dup: '99', log: '{not json' })];
  b.rowsByTab.Work_Orders = [b.rowsByTab.Work_Orders[0]]; b.rowsByTab.WO_Templates = [b.rowsByTab.WO_Templates[0]]; b.rowsByTab.Master_Keys = [['ID', 'Property_IDs']];
  b.rowsByTab.Units = [['ID', 'Property_ID'], ['U1', '2'], ['U2', '6'], ['U3', '8']];
  const r = reportOf(b); const g = id => r.with_leftovers.find(x => x.id === id);
  t('multi-hop: 2 -> 3 -> 1 resolves to keeper 1', g('2') && g('2').keeper_id === '1' && g('2').problems.length === 0, g('2'));
  t('a loop is a problem entry, not a crash', g('6') && g('6').keeper_id === '' && g('6').problems.some(p => /leads back to itself/.test(p)), g('6'));
  t('a missing keeper and an unreadable log are problems', g('8') && g('8').problems.some(p => /not on the Properties tab/.test(p)) && g('8').problems.some(p => /not readable/.test(p)), g('8'));
}
{ // demo rows skipped
  const b = base(); const dh = PH.concat(['Is_Demo']);
  const withDemo = rows => rows.map((r, i) => i === 0 ? dh : r.concat([i === 2 ? 'TRUE' : '']));
  b.headersByTab.Properties = dh; b.rowsByTab.Properties = withDemo(b.rowsByTab.Properties);
  const r = reportOf(b);
  t('a merged row marked Is_Demo is skipped', !r.with_leftovers.some(x => x.id === '2') && r.merged_total === 1, r);
}
{ // unreadable Targets JSON that names a merged id is a hit with a problem (fail closed), not a miss
  const b = base(); b.rowsByTab.WO_Templates = [['ID', 'Name', 'Targets', 'Last_Skips'], ['T9', 'x', '[{"p":"2","u":"U1"', '']];
  const r = reportOf(b); const p2 = r.with_leftovers.find(x => x.id === '2');
  t('unreadable Targets naming the merged id counts and says so', p2 && p2.tabs.some(x => x.tab === 'WO_Templates') && p2.problems.some(p => /not readable JSON/.test(p)), p2);
}
{ // empty Properties tab is an error
  let threw = false; try { sweep({ headersByTab: {}, rowsByTab: { Properties: [] } }); } catch (e) { threw = /empty/.test(e.message); }
  t('an empty Properties tab throws (the handler turns that into a 500)', threw);
}
// handler: read error is a 500 + P2, never an empty list; success writes nothing
{
  const fails = []; const api = mk({ load: async () => { throw new Error('sheet boom'); }, fail: async (...a) => { fails.push(a); } });
  const res = await api.adminMergedPropertyLeftovers({}); const j = await res.json();
  t('read error -> 500, not an empty list', res.status === 500 && j.success === false && !('with_leftovers' in j) && /does NOT mean there are none/.test(j.error), j);
  t('read error files a P2 failure naming the check', fails.length === 1 && fails[0][1] === 'merged_property_leftovers' && fails[0][4] === 'P2', fails);
  const b = base(); const ok = mk({ load: async () => ({ headersByTab: b.headersByTab, rowsByTab: b.rowsByTab }) });
  const r2 = await (await ok.adminMergedPropertyLeftovers({})).json();
  t('success answer carries the report and a checked_at time', r2.success === true && r2.merged_total === 2 && /^\d{4}-/.test(r2.checked_at), r2);
}
// static: read-only
const body = grab('propertyMergedLeftovers') + grab('adminMergedPropertyLeftovers');
t('the report code never writes (no addRow, updateRow, ensureColumns, ensureTab, ppWriteCells)', !/(addRow|updateRow|ensureColumns|ensureTab|ppWriteCells|sheetsRequest\(env, '(PUT|POST))/.test(body));
t('GET route exists and is not public', /path === '\/admin\/merged-property-leftovers'\) return await adminMergedPropertyLeftovers\(env\)/.test(src) && !/PUBLIC_PATHS[\s\S]{0,5000}merged-property-leftovers/.test(src.slice(src.indexOf('const PUBLIC_PATHS'), src.indexOf('const PUBLIC_PATHS') + 6000)));
t('no repair route and nothing added to the write allow-lists', !/merged-property-leftovers\/repair/.test(src) && !/HUB_(PROD|TEST)_WRITE_PATHS[\s\S]{0,3000}merged-property-leftovers/.test(src));
const idx = fs.readFileSync('index.html', 'utf8');
t('Dev Log panel: section, empty text, Could not check + Try again', /Merged properties still referenced/.test(idx) && /Nothing points at a merged property/.test(idx) && /Could not check/.test(idx));
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
