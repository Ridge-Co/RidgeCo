// Warranty flag, Phase 1 (queue #249, Dec 5 2026). Runs the REAL asset block out of worker.js against an in-memory Sheets fake, plus the real
// banner renderer out of index.html. Run: node test/asset-warranty.test.mjs
import fs from 'fs';
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const t = (n, c, got) => { if (c) pass++; else { fail++; console.log('FAIL:', n, got !== undefined ? 'got ' + JSON.stringify(got).slice(0, 400) : ''); } };
function grab(name, isAsync = false, source = src) {
  const i = source.indexOf((isAsync ? 'async ' : '') + 'function ' + name + '('); if (i < 0) throw new Error('missing ' + name);
  let d = 0, j = source.indexOf('{', i);
  for (; j < source.length; j++) { if (source[j] === '{') d++; else if (source[j] === '}') { d--; if (!d) break; } }
  return source.slice(i, j + 1);
}
function line(prefix) { const i = src.indexOf(prefix); if (i < 0) throw new Error('missing ' + prefix); return src.slice(i, src.indexOf('\n', i)); }
function obj(prefix) { const i = src.indexOf(prefix); const e = src.indexOf('\n};', i) + 3; return src.slice(i, e); }
const a = src.indexOf('// ═══ ASSET-BLOCK-START'), b = src.indexOf('// ═══ ASSET-BLOCK-END');
t('asset block markers exist', a > 0 && b > a);
const block = src.slice(a, b);

function world() {
  const h = { tabs: {}, writes: [], tele: [], seq: 0, reads: [] };
  const rowsOf = tab => { if (!h.tabs[tab]) throw new Error('Sheets API error on GET /values/' + tab + ': Unable to parse range: ' + tab); const tb = h.tabs[tab]; return tb.rows.map(r => Object.fromEntries(tb.headers.map((k, i) => [k, r[i] === undefined ? '' : r[i]]))); };
  const fetchTab = async (env, tab) => { h.reads.push(tab); if (h.readFail === tab) throw new Error('Sheets API error on GET /values/' + tab + ': boom'); return rowsOf(tab); };
  const ensureTab = async (env, name, headers) => { h.writes.push('ensureTab ' + name); if (!h.tabs[name]) h.tabs[name] = { headers: headers.slice(), rows: [] }; };
  const ensureColumns = async (env, tab, cols) => { h.writes.push('ensureColumns ' + tab); };
  const addRow = async (env, tab, o) => {
    h.writes.push('addRow ' + tab); const id = String(++h.seq); const tb = h.tabs[tab];
    tb.rows.push(tb.headers.map(k => k === 'ID' ? id : k === 'Active' ? 'TRUE' : (o[k] === undefined ? '' : String(o[k]))));
    return { ok: true, status: 200, json: async () => ({ success: true, id }) };
  };
  const json = (data, status = 200) => ({ status, ok: status < 300, body: data, json: async () => data });
  const logTelemetry = async (env, r) => { h.tele.push(r); };
  const invalidateTabCache = () => {};
  const f = new Function('h', 'fetchTab', 'ensureTab', 'ensureColumns', 'addRow', 'json', 'logTelemetry', 'invalidateTabCache', `
    const fiContractorize = s => s;
    ${grab('sheetsQuotaBusyError')}
    ${grab('isMissingTabError')}
    ${grab('fiErr')}
    ${grab('fiStr')}
    ${grab('fiClean')}
    ${obj('const FI_EQUIP_KINDS')}
    ${line('const FI_EQUIP_COMMON')}
    ${grab('fiEquipFields')}
    ${grab('fiEquipMax')}
    ${grab('fiNormalizeEquipment')}
    ${block.replace(/const FI_LABEL_SYSTEM[^\n]*\n/, '')}
    return { assetSave, assetWarrantyCheck, assetWarrantyStatus, assetKindsForText, assetWarrantyInput, assetIsoDate, assetAddMonths, assetEasternToday };
  `);
  return Object.assign({ h, env: {} }, f(h, fetchTab, ensureTab, ensureColumns, addRow, json, logTelemetry, invalidateTabCache));
}
const HDR = ['ID', 'Property_ID', 'Unit_ID', 'Kind', 'Brand', 'Model', 'Serial', 'Warranty_Start', 'Warranty_Months', 'Active'];
function seed(w, assets) {
  w.h.tabs.Properties = { headers: ['ID', 'Address'], rows: [['10', 'TEST-1 Main St'], ['11', 'TEST-2 Oak St']] };
  w.h.tabs.Units = { headers: ['ID', 'Property_ID', 'Unit_Label'], rows: [['20', '10', 'A'], ['21', '11', 'B']] };
  w.h.tabs.Work_Orders = { headers: ['ID', 'Property_ID', 'Unit_ID', 'Description', 'Trade'], rows: [
    ['W1', '10', '20', 'Fridge not cooling', 'Appliance'], ['W2', '10', '20', 'Dryer will not spin', ''], ['W3', '10', '20', 'Paint the hallway', 'Painting'],
    ['W4', '10', '', 'No hay agua caliente', ''], ['W5', '11', '21', 'Nevera hace ruido', ''], ] };
  w.h.tabs.Asset_Registry = { headers: HDR, rows: assets };
}
const U = q => new URL('https://x/assets/warranty-check' + q);
const NOW = new Date('2027-01-15T15:00:00Z');   // Jan 15 2027, 10:00 Eastern

// ── 1. date math ──
{
  const w = world(); const S = (s, m, today) => w.assetWarrantyStatus({ Warranty_Start: s, Warranty_Months: m }, today);
  t('start 2026-03-04 + 12 months: active on 2027-03-03', S('2026-03-04', '12', '2027-03-03').state === 'active');
  t('...still active on the anniversary day itself (wider reminder beats a missed one)', S('2026-03-04', '12', '2027-03-04').state === 'active');
  t('...expired on 2027-03-05', S('2026-03-04', '12', '2027-03-05').state === 'expired');
  t('until is the anniversary date', S('2026-03-04', '12', '2027-01-01').until === '2027-03-04' && S('2026-03-04', '12', '2027-01-01').days_left === 62, S('2026-03-04', '12', '2027-01-01'));
  t('month end clamps: Jan 31 + 1 month = Feb 28', w.assetAddMonths('2026-01-31', 1) === '2026-02-28');
  t('month end clamps in a leap year: Jan 31 2028 + 1 = Feb 29', w.assetAddMonths('2028-01-31', 1) === '2028-02-29');
  t('leap day + 12 months = Feb 28', w.assetAddMonths('2024-02-29', 12) === '2025-02-28');
  t('120 months crosses a decade', w.assetAddMonths('2026-12-15', 120) === '2036-12-15');
  t('missing start -> unknown', S('', '12', '2027-01-01').state === 'unknown');
  t('missing months -> unknown', S('2026-03-04', '', '2027-01-01').state === 'unknown');
  t('garbage date -> unknown, never covered', S('soon', '12', '2027-01-01').state === 'unknown' && S('2026-02-30', '12', '2027-01-01').state === 'unknown');
  t('months 0, 241, 1.5, -3, "12 mo" -> unknown', ['0', '241', '1.5', '-3', '12 mo'].every(m => S('2026-03-04', m, '2027-01-01').state === 'unknown'));
  t('unreadable today -> unknown (never a false "covered")', S('2026-03-04', '12', 'xx').state === 'unknown');
  t('M/D/YYYY (a sheet formatted as a date) still reads', S('3/4/2026', '12', '2027-03-03').state === 'active');
  t('ISO datetime start reads', S('2026-03-04T00:00:00.000Z', '12', '2027-03-03').state === 'active');
  t('Eastern "today": 2027-01-16 02:00Z is still Jan 15 in New York', w.assetEasternToday(new Date('2027-01-16T02:00:00Z')) === '2027-01-15');
}
// ── 2. kind guess ──
{
  const w = world(); const K = x => w.assetKindsForText(x);
  t('fridge not cooling -> refrigerator', K('Fridge not cooling').includes('refrigerator'));
  t('no heat -> furnace', K('no heat in unit').includes('furnace'));
  t('water heater leaking -> water_heater', K('Water heater leaking').includes('water_heater') && !K('Water heater leaking').includes('washer'));
  t('dishwasher is not a washer', K('dishwasher leaks').includes('dishwasher') && !K('dishwasher leaks').includes('washer'));
  t('Spanish: nevera, estufa, calentador, lavadora, secadora', K('la nevera').includes('refrigerator') && K('la estufa').includes('range') && K('el calentador').includes('water_heater') && K('lavadora').includes('washer') && K('secadora').includes('dryer'));
  t('Spanish with accents: calefacción', K('sin calefacción').includes('furnace'));
  t('paint the hallway -> no guess', K('Paint the hallway').length === 0);
  t('empty / null -> no guess, no crash', K('').length === 0 && K(null).length === 0 && K(undefined).length === 0);
}
// ── 3. endpoint: filtering, scope, errors ──
{
  const w = world();
  seed(w, [
    ['1', '10', '20', 'refrigerator', 'GE', 'GSS25', 'AB-12 34', '2026-03-04', '24', 'TRUE'],     // covered to 2028-03-04
    ['2', '10', '20', 'dryer', 'Whirlpool', 'WED', 'ZZ9999', '2026-06-01', '12', 'TRUE'],        // covered to 2027-06-01
    ['3', '10', '20', 'range', 'GE', 'JB', 'RR1111', '2020-01-01', '12', 'TRUE'],               // expired
    ['4', '10', '20', 'washer', 'LG', 'WM', 'WW2222', '', '', 'TRUE'],                          // unknown
    ['5', '10', '', 'water_heater', 'Rheem', 'XE40', 'HH3333', '2026-10-01', '60', 'TRUE'],      // property level, covered
    ['6', '10', '20', 'microwave', 'GE', 'JVM', 'MM4444', '2026-09-01', '24', 'FALSE'],         // retired
    ['7', '11', '21', 'refrigerator', 'Frigidaire', 'FF', 'FR5555', '2026-11-01', '12', 'TRUE'], // other property
  ]);
  let r = await w.assetWarrantyCheck(w.env, U('?wo_id=W1'), NOW);
  t('fridge WO: only the covered refrigerator, matched_by kind', r.status === 200 && r.body.count === 1 && r.body.assets[0].kind === 'refrigerator' && r.body.matched_by === 'kind', r.body);
  t('brand, last 4 of the serial and the until date are returned', r.body.assets[0].brand === 'GE' && r.body.assets[0].serial_last4 === '1234' && r.body.assets[0].until === '2028-03-04', r.body.assets[0]);
  t('the full serial is never returned', !JSON.stringify(r.body).includes('AB-12') && !JSON.stringify(r.body).includes('AB1234'));
  r = await w.assetWarrantyCheck(w.env, U('?wo_id=W2'), NOW);
  t('dryer WO: the covered dryer, not the fridge', r.body.count === 1 && r.body.assets[0].kind === 'dryer', r.body);
  r = await w.assetWarrantyCheck(w.env, U('?wo_id=W3'), NOW);
  t('paint WO (no kind guess): ALL covered assets for the unit + property-level, expired/unknown/retired/other-property left out', r.body.matched_by === 'all_for_unit' && r.body.assets.map(x => x.id).sort().join() === '1,2,5', r.body);
  t('unknown_count reports the asset with no dates (unit rows only)', r.body.unknown_count === 1, r.body.unknown_count);
  r = await w.assetWarrantyCheck(w.env, U('?wo_id=W1'), new Date('2040-01-01T12:00:00Z'));
  t('everything expired -> ok, zero assets', r.status === 200 && r.body.ok && r.body.count === 0, r.body);
  r = await w.assetWarrantyCheck(w.env, U('?wo_id=W4'), NOW);
  t('unit-less WO (Spanish "agua caliente"): property-level water heater only', r.body.count === 1 && r.body.assets[0].kind === 'water_heater' && r.body.matched_by === 'kind', r.body);
  r = await w.assetWarrantyCheck(w.env, U('?wo_id=W5'), NOW);
  t('other property WO sees only its own assets', r.body.count === 1 && r.body.assets[0].id === '7', r.body);
  r = await w.assetWarrantyCheck(w.env, U('?property_id=10&unit_id=20'), NOW);
  t('property_id + unit_id works without a WO', r.status === 200 && r.body.count === 3, r.body);
  r = await w.assetWarrantyCheck(w.env, U('?wo_id=NOPE'), NOW);
  t('unknown WO -> 404 wo_not_found', r.status === 404 && r.body.error === 'wo_not_found', r.body);
  r = await w.assetWarrantyCheck(w.env, U(''), NOW);
  t('no wo_id and no property_id -> 400', r.status === 400, r.body);
  t('the check wrote NOTHING (no addRow/ensureTab/ensureColumns, no telemetry on success)', w.h.writes.length === 0 && w.h.tele.length === 0, { writes: w.h.writes, tele: w.h.tele });
  // registry tab does not exist yet -> empty, not an error
  const w2 = world(); seed(w2, []); delete w2.h.tabs.Asset_Registry;
  r = await w2.assetWarrantyCheck(w2.env, U('?wo_id=W1'), NOW);
  t('registry tab missing -> ok, zero assets (normal before the first save)', r.status === 200 && r.body.count === 0, r.body);
  // a failed read must throw (the route wrapper turns it into a typed 500 the screen shows with Retry), never return an empty "no warranty"
  const w3 = world(); seed(w3, []); w3.h.readFail = 'Asset_Registry';
  let threw = false; try { await w3.assetWarrantyCheck(w3.env, U('?wo_id=W1'), NOW); } catch (e) { threw = true; }
  t('registry read failure throws (never reported as "no warranty")', threw);
}
// ── 4. save: warranty fields ──
{
  const w = world(); seed(w, []); delete w.h.tabs.Asset_Registry;   // the first save creates the tab with the real headers
  const eq = { kind: 'refrigerator', brand: 'GE', model: 'GSS25', serial: 'AB1234' };
  let r = await w.assetSave(w.env, { property_id: '10', unit_id: '20', equipment: eq, warranty_start: '2026-03-04', warranty_months: 24 });
  t('save with warranty: ok, both columns stored and read back', r.status === 200 && r.body.row.Warranty_Start === '2026-03-04' && r.body.row.Warranty_Months === '24', r.body);
  const n = w.h.tabs.Asset_Registry.rows.length;
  for (const [label, body, code] of [
    ['start without months', { warranty_start: '2026-03-04' }, 'warranty_incomplete'],
    ['months without start', { warranty_months: 12 }, 'warranty_incomplete'],
    ['bad date', { warranty_start: '2026-13-40', warranty_months: 12 }, 'warranty_bad_date'],
    ['zero months', { warranty_start: '2026-03-04', warranty_months: 0 }, 'warranty_bad_months'],
    ['241 months', { warranty_start: '2026-03-04', warranty_months: 241 }, 'warranty_bad_months'],
    ['text months', { warranty_start: '2026-03-04', warranty_months: 'two years' }, 'warranty_bad_months'],
  ]) {
    r = await w.assetSave(w.env, Object.assign({ property_id: '10', unit_id: '20', equipment: Object.assign({}, eq, { serial: 'NEW' + label.length }) }, body));
    t('save rejects ' + label, r.status === 400 && r.body.error === code && w.h.tabs.Asset_Registry.rows.length === n, r.body);
  }
  r = await w.assetSave(w.env, { property_id: '10', unit_id: '20', equipment: { kind: 'dryer', brand: 'LG', serial: 'D1' } });
  t('save with no warranty still works and leaves both cells empty (old behaviour)', r.status === 200 && r.body.row.Warranty_Start === '' && r.body.row.Warranty_Months === '', r.body);
}
// ── 5. auth tripwires ──
{
  const p = '/assets/warranty-check';
  const pub = src.slice(src.indexOf('const PUBLIC_PATHS = ['), src.indexOf('];', src.indexOf('const PUBLIC_PATHS = [')));
  const roles = src.slice(src.indexOf('const ROLE_SCOPES = {'), src.indexOf('\n};', src.indexOf('const ROLE_SCOPES = {')));
  const prod = src.match(/const HUB_PROD_WRITE_PATHS = \[[^\]]*\]/)[0];
  t(p + ' not in PUBLIC_PATHS', !pub.includes("'" + p + "'"));
  t(p + ' not in ROLE_SCOPES (tenant/owner/vendor get 403)', !roles.includes("'" + p + "'"));
  t(p + ' not in HUB_PROD_WRITE_PATHS', !prod.includes("'" + p + "'"));
  t(p + ' is routed exactly once, as a GET block line', src.split("path === '" + p + "'").length === 2);
  t('the new code never touches Tenants / Owners / Vendors tabs or sends anything', !/fetchTab\(env, '(Tenants|Owners|Vendors)'|sendSMS|qb[A-Z]/.test(block.replace(/\/\/[^\n]*/g, '')));
}
// ── 6. banner renderer (index.html) ──
{
  const fn = html.indexOf('function warrantyBannerHtml(');
  t('index.html has warrantyBannerHtml and loadWarrantyBanner', fn > 0 && html.includes('function loadWarrantyBanner('));
  if (fn > 0) {
    const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    const R = new Function('esc', grab('warrantyBannerFmtDate', false, html) + '\n' + grab('warrantyBannerHtml', false, html) + '\nreturn warrantyBannerHtml;')(esc);
    const asset = { id: '1', kind: 'refrigerator', kind_label: 'Refrigerator', brand: 'GE', model: 'GSS25', serial_last4: '1234', until: '2027-03-04', days_left: 48 };
    t('loading: small line, no buttons', /Checking warranty/.test(R('loading', {}, 'W1')) && !/<button/.test(R('loading', {}, 'W1')));
    t('empty: renders nothing at all', R('ok', { assets: [] }, 'W1') === '');
    const b1 = R('ok', { assets: [asset] }, 'W1');
    t('covered: amber notice with brand, kind, last 4, date and the verify line', /May be under warranty/.test(b1) && /GE Refrigerator/.test(b1) && /1234/.test(b1) && /Mar 4, 2027/.test(b1) && /Verify before a paid repair/.test(b1), b1);
    t('covered: warns only, no button that blocks or commits anything', !/<button/.test(b1));
    t('covered: two assets -> two lines', (R('ok', { assets: [asset, Object.assign({}, asset, { id: '2', kind_label: 'Dryer', brand: 'LG' })] }, 'W1').match(/class="wr-line"/g) || []).length === 2);
    const be = R('error', { message: 'boom <b>' }, 'W1');
    t('error: grey "Could not check warranty" with a Retry button, message escaped, never the empty state', /Could not check warranty/.test(be) && /Retry/.test(be) && /onclick="loadWarrantyBanner\('W1',true\)"/.test(be) && !/<b>/.test(be) && be !== '', be);
    t('a hostile brand is escaped', !/<script>/.test(R('ok', { assets: [Object.assign({}, asset, { brand: '<script>x</script>' })] }, 'W1')));
    t('Retry button is at least 44px tall', /min-height:44px/.test(be));
  }
  t('openWODetail has the slot and calls loadWarrantyBanner next to fuRenderCard', /id="warranty-slot"/.test(html) && /fuRenderCard\(woId\);\s*\n\s*try \{ loadWarrantyBanner\(woId\)/.test(html));
  t('banner code only calls the admin check route (no registry write from the page)', !/\/assets\/save/.test(grab('loadWarrantyBanner', false, html)));
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
