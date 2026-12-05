// Seed the appliance registry from deliveries (queue #264, Dec 4 2026). Runs the REAL asset block (incl. the seed code) and the REAL delivery helpers out of
// worker.js against an in-memory Sheets fake. Run: node test/asset-seed-delivery.test.mjs
import fs from 'fs';
import { aiCreditGuardPrelude } from './_ai-credit-guard.mjs';
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const t = (n, c, got) => { if (c) pass++; else { fail++; console.log('FAIL:', n, got !== undefined ? 'got ' + JSON.stringify(got).slice(0, 500) : ''); } };
function grab(name, isAsync = false) {
  const i = src.indexOf((isAsync ? 'async ' : '') + 'function ' + name + '('); if (i < 0) throw new Error('missing ' + name);
  let d = 0, j = src.indexOf('{', i);
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  return src.slice(i, j + 1);
}
function line(prefix) { const i = src.indexOf(prefix); if (i < 0) throw new Error('missing ' + prefix); return src.slice(i, src.indexOf('\n', i)); }
function obj(prefix) { const i = src.indexOf(prefix); const e = src.indexOf('\n};', i) + 3; return src.slice(i, e); }
const a = src.indexOf('// ═══ ASSET-BLOCK-START'), b = src.indexOf('// ═══ ASSET-BLOCK-END');
t('asset block markers exist', a > 0 && b > a);
const block = src.slice(a, b);

function world(o) {
  const h = { tabs: {}, writes: [], tele: [], failures: [], seq: 100, staging: !!(o && o.staging), cfg: {} };
  const T = n => (h.tabs[n] = h.tabs[n] || { headers: [], rows: [] });
  const rowsOf = tab => { if (!h.tabs[tab]) throw new Error('Sheets API error on GET /values/' + tab + ': Unable to parse range: ' + tab); const tb = h.tabs[tab]; return tb.rows.map(r => { const x = {}; tb.headers.forEach((k, i) => x[k] = r[i] === undefined ? '' : String(r[i])); return x; }); };
  const fetchTab = async (env, tab) => { if (h.readFail === tab) throw new Error('Sheets API error on GET /values/' + tab + ': boom'); return rowsOf(tab); };
  const ensureTab = async (env, name, headers) => { h.writes.push('ensureTab ' + name); if (!h.tabs[name]) h.tabs[name] = { headers: headers.slice(), rows: [] }; };
  const ensureColumns = async (env, tab, cols) => { h.writes.push('ensureColumns ' + tab); const tb = T(tab); for (const c of cols) if (!tb.headers.includes(c)) tb.headers.push(c); };
  const addRow = async (env, tab, o) => {
    h.writes.push('addRow ' + tab); if (h.addFail) return { ok: false, status: 500, json: async () => ({ error: 'x' }) };
    const id = String(++h.seq); const tb = T(tab);
    if (h.addSilentDrop) return { ok: true, status: 200, json: async () => ({ success: true, id }) };
    tb.rows.push(tb.headers.map(k => k === 'ID' ? id : k === 'Active' ? 'TRUE' : (h.addCorrupt && k === 'Model') ? 'WRONG' : (o[k] === undefined ? '' : String(o[k]))));
    return { ok: true, status: 200, json: async () => ({ success: true, id }) };
  };
  const updateRow = async (env, tab, id, fields) => {
    h.writes.push('updateRow ' + tab + ' ' + id);
    const tb = h.tabs[tab]; const r = tb.rows.find(x => String(x[tb.headers.indexOf('ID')]) === String(id));
    if (!r) return { ok: false, status: 404, clone() { return this; }, json: async () => ({ error: 'not found' }) };
    for (const [k, v] of Object.entries(fields)) { const i = tb.headers.indexOf(k); if (i >= 0) r[i] = v; }
    return { ok: true, status: 200, clone() { return this; }, json: async () => ({ success: true }) };
  };
  const updateRowVerified = async (env, tab, id, fields) => { if (h.noteFail) throw new Error('note write refused'); await updateRow(env, tab, id, fields); return (rowsOf(tab)).find(r => String(r.ID) === String(id)); };
  const json = (data, status = 200) => ({ status, ok: status < 300, body: data, json: async () => data });
  const logTelemetry = async (env, r) => { h.tele.push(r); };
  const reportFailure = async (env, f) => { if (h.reportFail) throw new Error('report down'); h.failures.push(f); return { ok: true }; };
  const fetchConfig = async () => h.cfg;
  const isStaging = () => h.staging;
  const invalidateTabCache = () => {};
  const f = new Function('h', 'fetchTab', 'ensureTab', 'ensureColumns', 'addRow', 'updateRow', 'updateRowVerified', 'json', 'logTelemetry', 'reportFailure', 'fetchConfig', 'isStaging', 'invalidateTabCache', `
    const fiContractorize = s => s;
    const routeAI = async () => { throw new Error('no AI in the seed'); };
    ${aiCreditGuardPrelude()}
    ${grab('sheetsQuotaBusyError')}
    ${grab('isMissingTabError')}
    ${grab('fiErr')}
    ${grab('fiStr')}
    ${grab('fiClean')}
    ${grab('fiExtractJson')}
    ${obj('const FI_EQUIP_KINDS')}
    ${line('const FI_EQUIP_COMMON')}
    ${grab('fiEquipFields')}
    ${grab('fiEquipMax')}
    ${grab('fiNormalizeEquipment')}
    ${line('const FI_LABEL_SYSTEM')}
    ${obj('const DEP = {')}
    ${grab('deliveryEtDate')}
    ${grab('deliveryNoteAppend')}
    ${block}
    return { assetFromDelivery, assetSeedFromDelivery, assetSeedForDelivery, assetSeedFromDeliveries, assetSave, assetList, deliveryUpdateSeeding, assetRoute, ASSET_HEADERS, DEP };
  `);
  const w = Object.assign({ h, env: {} }, f(h, fetchTab, ensureTab, ensureColumns, addRow, updateRow, updateRowVerified, json, logTelemetry, reportFailure, fetchConfig, isStaging, invalidateTabCache));
  h.tabs.Properties = { headers: ['ID', 'Address'], rows: [['10', 'TEST-1 Main St'], ['11', 'TEST-2 Oak St']] };
  h.tabs.Units = { headers: ['ID', 'Property_ID', 'Unit_Label'], rows: [['20', '10', 'A'], ['21', '11', 'B']] };
  h.tabs.Deliveries = { headers: ['ID', 'Order_Number', 'Store', 'Item_Type', 'New_Make_Model', 'Property_ID', 'Unit_ID', 'Expected_Date', 'Status', 'Active', 'Delivery_Notes', 'Last_Event_At'], rows: [] };
  return w;
}
let did = 0;
const addDelivery = (w, o) => { const d = Object.assign({ ID: String(++did), Order_Number: 'H100' + did, Store: 'Home Depot', Item_Type: 'Refrigerator', New_Make_Model: 'Whirlpool WRF535SWHZ', Property_ID: '10', Unit_ID: '20', Expected_Date: '2026-12-03', Status: 'Delivered', Active: 'TRUE', Delivery_Notes: '', Last_Event_At: '2026-12-03T15:00:00Z' }, o || {}); const tb = w.h.tabs.Deliveries; tb.rows.push(tb.headers.map(k => d[k] === undefined ? '' : d[k])); return d; };
const delRow = (w, id) => { const tb = w.h.tabs.Deliveries; const r = tb.rows.find(x => String(x[0]) === String(id)); const o = {}; tb.headers.forEach((k, i) => o[k] = r[i]); return o; };
const assets = w => (w.h.tabs.Asset_Registry ? w.h.tabs.Asset_Registry.rows.map(r => { const o = {}; w.h.tabs.Asset_Registry.headers.forEach((k, i) => o[k] = r[i]); return o; }) : []);

// ── 1. the pure mapper ──
{
  const w = world();
  const M = (o) => w.assetFromDelivery(Object.assign({ ID: '7', Item_Type: 'Refrigerator', New_Make_Model: 'Whirlpool WRF535SWHZ', Property_ID: '10', Unit_ID: '20', Expected_Date: '2026-12-03', Store: 'Lowes', Order_Number: 'A1' }, o), { brands: w.DEP.brands, caseSensitive: w.DEP.caseSensitiveBrands, fallbackDate: '2026-12-01' });
  const labels = { Refrigerator: 'refrigerator', Range: 'range', Dishwasher: 'dishwasher', Washer: 'washer', Dryer: 'dryer', Microwave: 'microwave', 'Water heater': 'water_heater' };
  for (const [lbl, kind] of Object.entries(labels)) t('mapper: ' + lbl + ' -> ' + kind, M({ Item_Type: lbl }).ok && M({ Item_Type: lbl }).eq.kind === kind, M({ Item_Type: lbl }));
  t('mapper: Other (freezer) is skipped, not seeded as other', M({ Item_Type: 'Other' }).ok === false && /not an appliance kind/.test(M({ Item_Type: 'Other' }).reason));
  t('mapper: blank item type is skipped', M({ Item_Type: '' }).ok === false);
  t('mapper: every kind it can emit exists in FI_EQUIP_KINDS (none falls to other)', Object.values(labels).every(k => M({ Item_Type: Object.keys(labels).find(x => labels[x] === k) }).eq.kind === k));
  const r = M({});
  t('mapper: brand and model split, source and date', r.eq.brand === 'Whirlpool' && r.eq.model === 'WRF535SWHZ' && r.source === 'delivery:7' && r.date === '2026-12-03', r);
  t('mapper: notes carry store + order only (no names, phones, addresses)', r.eq.notes === 'Lowes order A1', r.eq);
  for (const br of w.DEP.brands) { const x = M({ New_Make_Model: br + ' XY123456' }); t('mapper: brand "' + br + '" splits off', x.ok && x.eq.brand === br && x.eq.model === 'XY123456', x); }
  t('mapper: longest brand wins (Signature Kitchen, not a shorter prefix)', M({ New_Make_Model: 'Signature Kitchen DLEX1234' }).eq.brand === 'Signature Kitchen');
  t('mapper: a brand is only a brand at a word boundary (GEN123 is not GE)', M({ New_Make_Model: 'GENX1234' }).eq.brand === undefined && M({ New_Make_Model: 'GENX1234' }).eq.model === 'GENX1234');
  t('mapper: case-sensitive brands (ge456 is not GE)', M({ New_Make_Model: 'ge JB655' }).eq.brand === undefined && M({ New_Make_Model: 'GE JB655' }).eq.brand === 'GE');
  t('mapper: model-only string keeps the whole string as model', M({ New_Make_Model: 'XQ-998877' }).eq.model === 'XQ-998877' && M({ New_Make_Model: 'XQ-998877' }).eq.brand === undefined);
  t('mapper: brand only is fine (model blank)', M({ New_Make_Model: 'Samsung' }).ok && M({ New_Make_Model: 'Samsung' }).eq.brand === 'Samsung');
  t('mapper: blank / whitespace make-model is skipped', M({ New_Make_Model: '   ' }).ok === false && /make\/model/.test(M({ New_Make_Model: '' }).reason));
  t('mapper: no property is skipped', M({ Property_ID: '' }).ok === false && /no property/.test(M({ Property_ID: '' }).reason));
  t('mapper: missing Expected_Date falls back, a junk date gives blank', M({ Expected_Date: '' }).date === '2026-12-01' && w.assetFromDelivery({ ID: '1', Item_Type: 'Dryer', New_Make_Model: 'Maytag X1', Property_ID: '1', Expected_Date: 'soon' }, { brands: [], fallbackDate: '' }).date === '');
}

// ── 2. seed -> already -> note ──
{
  const w = world(); const d = addDelivery(w);
  const r = await w.assetSeedForDelivery(w.env, d.ID);
  const rows = assets(w);
  t('seed: status seeded with the new asset id', r.status === 'seeded' && r.asset_id === rows[0].ID, r);
  t('seed: exactly ONE registry row with the right fields', rows.length === 1 && rows[0].Kind === 'refrigerator' && rows[0].Brand === 'Whirlpool' && rows[0].Model === 'WRF535SWHZ' && rows[0].Property_ID === '10' && rows[0].Unit_ID === '20', rows);
  t('seed: unconfirmed (Confirmed_By / Confirmed_At blank), Source delivery:<id>, Warranty_Start = delivery date', rows[0].Confirmed_By === '' && rows[0].Confirmed_At === '' && rows[0].Source === 'delivery:' + d.ID && rows[0].Warranty_Start === '2026-12-03', rows[0]);
  t('seed: Delivery_Notes gains exactly one "Registry: seeded <id>" line', delRow(w, d.ID).Delivery_Notes.split('\n').filter(l => /Registry: seeded /.test(l)).length === 1 && new RegExp('Registry: seeded ' + rows[0].ID).test(delRow(w, d.ID).Delivery_Notes), delRow(w, d.ID).Delivery_Notes);
  t('seed: telemetry row, success', w.h.tele.some(x => x.Skill_Or_Endpoint === '/assets/seed-from-deliveries' && x.Success === 'TRUE'), w.h.tele);
  const writesBefore = w.h.writes.length, notesBefore = delRow(w, d.ID).Delivery_Notes;
  const r2 = await w.assetSeedForDelivery(w.env, d.ID);
  t('same delivery again: already, no second row, no write, note unchanged', r2.status === 'already' && assets(w).length === 1 && w.h.writes.length === writesBefore && delRow(w, d.ID).Delivery_Notes === notesBefore, { r2, extra: w.h.writes.slice(writesBefore) });
  t('Deliveries header row and Asset_Registry columns are untouched', w.h.tabs.Asset_Registry.headers.join() === w.ASSET_HEADERS.join() && w.h.tabs.Deliveries.headers.length === 12);
}
// ── 3. link, replace flag, skips, switch ──
{
  const w = world(); const d1 = addDelivery(w); await w.assetSeedForDelivery(w.env, d1.ID);
  const d2 = addDelivery(w, { Order_Number: 'H-OTHER' });   // same unit, same kind, same brand+model
  const r = await w.assetSeedForDelivery(w.env, d2.ID);
  t('same kind + brand + model already in the unit: linked, no twin', r.status === 'linked' && assets(w).length === 1 && /Registry: linked to asset /.test(delRow(w, d2.ID).Delivery_Notes), { r, notes: delRow(w, d2.ID).Delivery_Notes });
  const d3 = addDelivery(w, { New_Make_Model: 'Samsung RF28R7351SR' });
  const r3 = await w.assetSeedForDelivery(w.env, d3.ID); const rows = assets(w);
  t('different brand, same kind: new row, OLD row stays active, new Notes says may replace', r3.status === 'seeded' && rows.length === 2 && rows[0].Active === 'TRUE' && new RegExp('may replace asset ' + rows[0].ID).test(rows[1].Notes), rows);
  for (const [name, o, re] of [['Other item', { Item_Type: 'Other' }, /item type is not an appliance kind/], ['no make/model', { New_Make_Model: '' }, /no make\/model/], ['no property', { Property_ID: '', Unit_ID: '' }, /no property on the delivery/], ['unknown property', { Property_ID: '99', Unit_ID: '' }, /property 99 not found/], ['unit of another property', { Property_ID: '10', Unit_ID: '21' }, /does not belong/]]) {
    const dd = addDelivery(w, o); const n0 = assets(w).length; const rr = await w.assetSeedForDelivery(w.env, dd.ID);
    t('skip (' + name + '): nothing created, reason recorded in the note', rr.status === 'skipped' && assets(w).length === n0 && re.test(delRow(w, dd.ID).Delivery_Notes), { rr, notes: delRow(w, dd.ID).Delivery_Notes });
  }
  const dn = addDelivery(w, { Status: 'Scheduled' }); const rn = await w.assetSeedForDelivery(w.env, dn.ID);
  t('a delivery that is not Delivered is never seeded', rn.status === 'skipped' && /not Delivered/.test(rn.reason) && delRow(w, dn.ID).Delivery_Notes === '');
  w.h.cfg.asset_seed_from_delivery = 'FALSE';
  const ds = addDelivery(w, { New_Make_Model: 'Frigidaire FFHT1832TS' }); const n1 = assets(w).length;
  const rs = await w.assetSeedForDelivery(w.env, ds.ID);
  t('switch off: nothing created, the note says "switch off"', rs.status === 'skipped' && assets(w).length === n1 && /Registry: skipped: switch off/.test(delRow(w, ds.ID).Delivery_Notes), delRow(w, ds.ID).Delivery_Notes);
  w.h.cfg.asset_seed_from_delivery = 'true';
  const rs2 = await w.assetSeedForDelivery(w.env, ds.ID);
  t('switch back on (any value but FALSE): seeds', rs2.status === 'seeded');
}
// ── 4. failures never throw and are reported ──
for (const [name, set, check] of [
  ['registry write refused', h => { h.addFail = true; }, null],
  ['write says ok but stores nothing', h => { h.addSilentDrop = true; }, null],
  ['row reads back different (corrupt)', h => { h.addCorrupt = true; }, null],
  ['Properties read fails', h => { h.readFail = 'Properties'; }, null],
]) {
  const w = world(); const d = addDelivery(w); set(w.h);
  let r, threw = false; try { r = await w.assetSeedForDelivery(w.env, d.ID); } catch (e) { threw = true; }
  t('failure (' + name + '): does not throw, status failed, a warning for the caller', !threw && r.status === 'failed' && /^registry:/.test(r.warning), r);
  t('failure (' + name + '): P2 Needs Attention report naming the delivery', w.h.failures.length === 1 && w.h.failures[0].severity === 'P2' && w.h.failures[0].where === 'asset_seed_from_delivery' && /delivery 1/.test(w.h.failures[0].ref), w.h.failures);
  t('failure (' + name + '): telemetry row Success FALSE', w.h.tele.some(x => x.Success === 'FALSE' && x.Skill_Or_Endpoint === '/assets/seed-from-deliveries'), w.h.tele);
  t('failure (' + name + '): the delivery row says "Registry: failed" and its status is untouched', /Registry: failed/.test(delRow(w, d.ID).Delivery_Notes) && delRow(w, d.ID).Status === 'Delivered', delRow(w, d.ID));
  t('failure (' + name + '): never "seeded" in the note', !/Registry: seeded/.test(delRow(w, d.ID).Delivery_Notes));
}
{
  const w = world(); const d = addDelivery(w); w.h.addFail = true; w.h.reportFail = true; w.h.noteFail = true;
  let r, threw = false; try { r = await w.assetSeedForDelivery(w.env, d.ID); } catch (e) { threw = true; }
  t('even when the report and the note write ALSO fail: no throw, the warning says so', !threw && r.status === 'failed' && /failure report itself failed/.test(r.warning) && /note not saved/.test(r.warning), r);
}
{
  const w = world(); const d = addDelivery(w); w.h.readFail = 'Deliveries';
  const r = await w.assetSeedForDelivery(w.env, d.ID);
  t('Deliveries unreadable: failed + reported, no throw', r.status === 'failed' && w.h.failures.length === 1, r);
}
// ── 5. back-fill route ──
{
  const w = world();
  const ds = [addDelivery(w), addDelivery(w, { New_Make_Model: 'Samsung RF28R7351SR', Item_Type: 'Refrigerator', Unit_ID: '' }), addDelivery(w, { Item_Type: 'Other' }), addDelivery(w, { Status: 'Scheduled' }), addDelivery(w, { Active: 'FALSE' })];
  const w0 = w.h.writes.length;
  const p = (await w.assetSeedFromDeliveries(w.env, { preview_only: true })).body;
  t('preview: lists delivered+active rows with what would happen', p.preview_only === true && p.delivered_rows === 3 && p.would_seed === 2 && p.results.map(x => x.would).join() === 'seed,seed,skip: item type is not an appliance kind', p);
  t('preview: writes NOTHING (no addRow, no updateRow, no ensureTab)', w.h.writes.length === w0, w.h.writes.slice(w0));
  const ap = (await w.assetSeedFromDeliveries(w.env, { limit: 1 })).body;
  t('apply with limit 1: seeds one, reports the other as over the limit', ap.applied === 1 && assets(w).length === 1 && ap.results.some(x => /over the limit/.test(x.would || '')), ap);
  const ap2 = (await w.assetSeedFromDeliveries(w.env, {})).body;
  t('apply again: seeds the rest, never the first one twice', assets(w).length === 2 && ap2.applied === 1, ap2);
  const n = assets(w).length, wr = w.h.writes.length, notes = ds.map(d => delRow(w, d.ID).Delivery_Notes).join('|');
  const ap3 = (await w.assetSeedFromDeliveries(w.env, {})).body;
  t('apply a third time is idempotent: no rows, no writes, notes unchanged', assets(w).length === n && w.h.writes.length === wr && ds.map(d => delRow(w, d.ID).Delivery_Notes).join('|') === notes && ap3.applied === 0, { ap3, extra: w.h.writes.slice(wr) });
  t('the skipped Other delivery got its reason in the note exactly once', (delRow(w, ds[2].ID).Delivery_Notes.match(/Registry: skipped/g) || []).length === 1);
}
{
  const w = world({ staging: true }); addDelivery(w, { Order_Number: 'H555' }); const dT = addDelivery(w, { Order_Number: 'TEST-9001', New_Make_Model: 'Samsung RF28R7351SR' });
  const ap = (await w.assetSeedFromDeliveries(w.env, {})).body;
  t('staging apply only touches TEST- orders', assets(w).length === 1 && assets(w)[0].Source === 'delivery:' + dT.ID && ap.results.some(x => /staging only touches TEST-/.test(x.would || '')), ap);
}
// ── 6. manual save path keeps the updateRow response and seeds on the Delivered transition only ──
{
  const w = world(); const d = addDelivery(w, { Status: 'Scheduled' });
  const res = await w.deliveryUpdateSeeding(w.env, { id: d.ID, fields: { Status: 'Delivered', Delivery_Notes: 'x' } });
  t('manual save to Delivered: response is the plain updateRow response', res.ok === true && (await res.clone().json()).success === true);
  t('manual save to Delivered: one registry row', assets(w).length === 1 && /Registry: seeded/.test(delRow(w, d.ID).Delivery_Notes), assets(w));
  const n = assets(w).length, wr = w.h.writes.length;
  await w.deliveryUpdateSeeding(w.env, { id: d.ID, fields: { Status: 'Delivered', Delivery_Notes: 'again' } });
  t('re-saving an already Delivered delivery: no seed attempt', assets(w).length === n && w.h.writes.slice(wr).every(x => /^updateRow Deliveries/.test(x)), w.h.writes.slice(wr));
  const d2 = addDelivery(w, { Status: 'Scheduled' }); const wr2 = w.h.writes.length;
  await w.deliveryUpdateSeeding(w.env, { id: d2.ID, fields: { Expected_Date: '2026-12-09' } });
  t('a save that does not set Delivered never touches the registry', w.h.writes.slice(wr2).length === 1 && /^updateRow Deliveries/.test(w.h.writes[wr2]));
  const bad = await w.deliveryUpdateSeeding(w.env, { id: '9999', fields: { Status: 'Delivered' } });
  t('a failed save (no such row) returns its own response and seeds nothing', bad.ok === false && assets(w).length === n);
  const w2 = world(); const d3 = addDelivery(w2, { Status: 'Scheduled' }); w2.h.addFail = true;
  const r3 = await w2.deliveryUpdateSeeding(w2.env, { id: d3.ID, fields: { Status: 'Delivered' } });
  t('registry failure on the manual path: the save still succeeds and is reported', r3.ok === true && delRow(w2, d3.ID).Status === 'Delivered' && w2.h.failures.length === 1);
}
// ── 7. tripwires (source) ──
{
  const grabSet = (re) => { const m = re.exec(src); return m ? m[0] : ''; };
  const publicPaths = grabSet(/const PUBLIC_PATHS = [\s\S]*?\];?\n/), roleScopes = grabSet(/const ROLE_SCOPES = [\s\S]*?\n\};?\n/);
  const hubWrite = (src.match(/HUB_(?:PROD|TEST)_WRITE_PATHS = [\s\S]*?\];?\n/g) || []).join('\n');
  t('tripwire: /assets/seed-from-deliveries is admin-only (absent from PUBLIC_PATHS, ROLE_SCOPES, HUB_*_WRITE_PATHS)', publicPaths && roleScopes && !/seed-from-deliveries/.test(publicPaths + roleScopes + hubWrite), { p: !!publicPaths, r: !!roleScopes });
  t('tripwire: the route is registered once, through assetRoute', (src.match(/path === '\/assets\/seed-from-deliveries'/g) || []).length === 1 && /'\/assets\/seed-from-deliveries'\) +return await assetRoute\(env, 'seed-from-deliveries'/.test(src));
  const hook = src.slice(src.indexOf('// Queue #264: a delivery that just became Delivered'), src.indexOf("// ── Brett's text (one per event"));
  t('tripwire: the intake hook only runs on a real Delivered transition (not stale, not a lost claim) and sits inside try/catch', /newStatus === 'Delivered' && statusChanged && !stale && !lostClaim/.test(hook) && /try \{[^]*assetSeedForDelivery[^]*\}\s*catch/.test(hook), hook.slice(0, 200));
  t('tripwire: the intake hook is after the dry-run return (dry_run never seeds)', src.indexOf('if (dry) {\n      const cal') > 0 && src.indexOf('if (dry) {\n      const cal') < src.indexOf('// Queue #264: a delivery that just became Delivered'));
  t('tripwire: the manual call site is inside try/catch', /try \{ await assetSeedForDelivery\(env, body\.id, \{\}\); \} catch/.test(src));
  t('tripwire: the /delivery/update route goes through the wrapper', /path === '\/delivery\/update'\)\s+return await deliveryUpdateSeeding\(env, body\)/.test(src));
  t('tripwire: DELIVERY_HEADERS has no registry column', !/DELIVERY_HEADERS = \[[^\]]*Asset/.test(src));
  t('tripwire: exactly one ensureTab(ASSET_TAB) call site (shared helper)', (src.match(/ensureTab\(env, ASSET_TAB/g) || []).length === 1);
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
