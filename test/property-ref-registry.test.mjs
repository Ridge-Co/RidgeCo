// Dec 15 2026 (P0 of Tracked Service Items, brief 3D + 10b.4): guard so a later phase cannot add a tab that holds a property ID and forget
// to tell the merge about it. Scans worker.js for header constants (const X_HEADERS / X_COLS = [...], multi-line arrays included). Every
// constant that contains a column matching PROPERTY_REF_COL_RE must be mapped to its tab in TAB_OF below, and every such (tab, column)
// must be in PROPERTY_REF_REGISTRY (moved by a merge) or PROPERTY_REF_IGNORE (holds a different list's IDs, with the reason).
// P1 adds SERVICE_ITEMS_HEADERS / SERVICE_QUEUE_HEADERS: map them here AND register their Property_ID, or this test fails. That is the point.
import fs from 'fs';
import assert from 'node:assert';
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');

// Explicit table: header constant -> sheet tab. An unmapped constant with a property-ID column fails the test.
const TAB_OF = {
  RECEIPT_RULES_HEADERS: 'Receipt_Rules', SCOPES_HEADERS: 'Scopes', INTAKE_COLS: 'Intake_Queue', NOTIF_QUEUE_COLS: 'Notification_Queue',
  MSG_QUEUE_COLS: 'Message_Queue', PM_ENROLL_COLS: 'PM_Enrollments', RECEIPTS_QUEUE_HEADERS: 'Receipts_Queue', FU_COLS: 'WO_Followups',
  TRASH_VISIT_HEADERS: 'Trash_Visits', TRASH_SKIP_HEADERS: 'Trash_Skips', DELIVERY_HEADERS: 'Deliveries', INSP_UNIT_HEADERS: 'Insp_Units',
  INSP_BOOKING_HEADERS: 'Insp_Bookings', FI_INSP_HEADERS: 'FI_Inspections', ASSET_HEADERS: 'Asset_Registry',
  RECALL_HEADERS: 'Asset_Recalls', PLATE_READS_HEADERS: 'Plate_Reads', PLATE_MISSING_HEADERS: 'Plate_Missing',
};

// The real registry, ignore list and column pattern, evaluated from worker.js (never copied).
function constSrc(text, name) {
  const i = text.indexOf('const ' + name + ' =');
  if (i < 0) throw new Error('missing const ' + name);
  let d = 0, j = text.indexOf('=', i) + 1;
  for (; j < text.length; j++) { const c = text[j]; if ('([{'.includes(c)) d++; else if (')]}'.includes(c)) d--; else if (c === ';' && d === 0) break; }
  return text.slice(i, j + 1);
}
function loadRegistry(text) {
  const code = ['PROPERTY_REF_REGISTRY', 'PROPERTY_REF_IGNORE'].map(nm => constSrc(text, nm)).join('\n') + '\n' + text.slice(text.indexOf('const PROPERTY_REF_COL_RE ='), text.indexOf('\n', text.indexOf('const PROPERTY_REF_COL_RE =')));
  return new Function(code + '\nreturn { PROPERTY_REF_REGISTRY, PROPERTY_REF_IGNORE, PROPERTY_REF_COL_RE };')();
}
// Header constants: the first [...] after "const NAME_(HEADERS|COLS) =", brackets balanced, so multi-line arrays work.
function headerConsts(text) {
  const out = []; const re = /\bconst\s+([A-Z0-9_]+_(?:HEADERS|COLS))\s*=\s*\[/g; let m;
  while ((m = re.exec(text))) {
    let d = 0, j = m.index + m[0].length - 1;
    for (; j < text.length; j++) { if (text[j] === '[') d++; else if (text[j] === ']') { d--; if (!d) break; } }
    const body = text.slice(m.index + m[0].length, j);
    out.push({ name: m[1], cols: [...body.matchAll(/['"]([^'"]+)['"]/g)].map(x => x[1]) });
  }
  return out;
}
// Returns the list of problems (empty = pass).
function check(text) {
  const { PROPERTY_REF_REGISTRY: REG, PROPERTY_REF_IGNORE: IGN, PROPERTY_REF_COL_RE: RE } = loadRegistry(text);
  const problems = [];
  for (const h of headerConsts(text)) {
    const refCols = h.cols.filter(c => RE.test(c));
    if (!refCols.length) continue;
    const tab = TAB_OF[h.name];
    if (!tab) { problems.push(h.name + ' has ' + refCols.join(', ') + ' but is not mapped to a tab in TAB_OF (test/property-ref-registry.test.mjs)'); continue; }
    for (const col of refCols) {
      if (REG.some(r => r.tab === tab && r.col === col)) continue;
      if (IGN.some(r => r.tab === tab && r.col === col && r.why)) continue;
      problems.push(tab + '.' + col + ' (' + h.name + ') is in neither PROPERTY_REF_REGISTRY nor PROPERTY_REF_IGNORE: a merge would refuse or leave rows behind');
    }
  }
  return problems;
}
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };

// 1. the real worker.js passes
{
  const p = check(src);
  ok(p.length === 0, 'every property-ID column in a header constant is registered or ignored:\n  ' + p.join('\n  '));
  const found = headerConsts(src).filter(h => h.cols.some(c => /(^|_)Property_?IDs?$/i.test(c))).map(h => h.name);
  ok(found.includes('INSP_BOOKING_HEADERS'), 'multi-line array found (INSP_BOOKING_HEADERS spans lines)');
  ok(found.length >= 15, 'scanner finds the known header constants (' + found.length + ')');
  for (const name of Object.keys(TAB_OF)) ok(found.includes(name), 'TAB_OF entry still exists in worker.js: ' + name);
}
// 2. deleting ONE registry entry makes the guard fail (proves it bites)
{
  const line = "{ tab: 'Asset_Registry', col: 'Property_ID' }, ";
  ok(src.includes(line), 'registry entry present to mutate');
  const p = check(src.replace(line, ''));
  ok(p.length === 1 && /Asset_Registry\.Property_ID/.test(p[0]), 'removing Asset_Registry from the registry fails the guard: ' + JSON.stringify(p));
  const p2 = check(src.replace("{ tab: 'Insp_Bookings', col: 'Hub_Property_ID' },", ''));
  ok(p2.some(x => /Insp_Bookings\.Hub_Property_ID/.test(x)), 'removing Insp_Bookings.Hub_Property_ID fails the guard');
}
// 3. a new, unmapped header constant with a Property_ID fails (what P1's SERVICE_ITEMS_HEADERS must handle)
{
  const p = check(src + "\nconst SERVICE_ITEMS_HEADERS = ['ID',\n  'Property_ID', 'Name'];\n");
  ok(p.length === 1 && /SERVICE_ITEMS_HEADERS/.test(p[0]) && /not mapped/.test(p[0]), 'an unmapped constant with Property_ID fails: ' + JSON.stringify(p));
  ok(check(src + "\nconst WIDGET_COLS = ['ID', 'Name'];\n").length === 0, 'a constant with no property-ID column needs no mapping');
}
// 4. an ignore entry with no reason does not count
{
  const mutated = src.replace("{ tab: 'Trash_Visits', col: 'Property_ID', why: 'holds Trash_Properties IDs (a separate list)' },", "{ tab: 'Trash_Visits', col: 'Property_ID', why: '' },");
  ok(mutated !== src && check(mutated).some(x => /Trash_Visits\.Property_ID/.test(x)), 'an ignore entry must say why');
}
console.log('# property-ref-registry: ' + n + ' passed, 0 failed');
