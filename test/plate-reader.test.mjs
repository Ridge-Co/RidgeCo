// Plate photos -> reader -> equipment registry (Dec 21 2026, brief claude/plate-reader-to-registry-brief-dec21.md).
// Runs the REAL plate block, the REAL asset block (assetSave / assetReadNameplate) and the REAL FI normalizer out of worker.js against an in-memory
// Sheets + Drive + AI fake. Run: node test/plate-reader.test.mjs
import fs from 'fs';
import { aiCreditGuardPrelude } from './_ai-credit-guard.mjs';
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const t = (n, c, got) => { if (c) pass++; else { fail++; console.log('FAIL:', n, got !== undefined ? 'got ' + JSON.stringify(got).slice(0, 600) : ''); } };
function grab(name, isAsync = false) {
  const i = src.indexOf((isAsync ? 'async ' : '') + 'function ' + name + '('); if (i < 0) throw new Error('missing ' + name);
  let d = 0, j = src.indexOf('{', src.indexOf(')', i));
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  return src.slice(i, j + 1);
}
function line(prefix) { const i = src.indexOf(prefix); if (i < 0) throw new Error('missing ' + prefix); return src.slice(i, src.indexOf('\n', i)); }
function obj(prefix) { const i = src.indexOf(prefix); const e = src.indexOf('\n};', i) + 3; return src.slice(i, e); }
const between = (a, b) => { const i = src.indexOf(a), j = src.indexOf(b); if (i < 0 || j < i) throw new Error('markers ' + a); return src.slice(i, j); };
const assetBlock = between('// ═══ ASSET-BLOCK-START', '// ═══ ASSET-BLOCK-END');
const plateBlock = between('// ═══ PLATE-BLOCK-START', '// ═══ PLATE-BLOCK-END');
t('plate block markers exist', plateBlock.length > 1000);

const enc = s => Buffer.from(s, 'utf8');
const JPEG = id => Buffer.concat([Buffer.from([0xFF, 0xD8, 0xFF]), enc('|' + id + '|')]);
const idOfB64 = b64 => { const m = /\|([^|]+)\|/.exec(Buffer.from(b64, 'base64').toString('latin1')); return m ? m[1] : '?'; };

function world(opts = {}) {
  const h = { sub: 0, tabs: {}, tele: [], soft: [], ai: [], fetches: [], seq: 100, cfg: Object.assign({}, opts.cfg || {}), drive: {}, pre: {}, read: {}, aiPaused: false, testWO: true };
  const T = n => (h.tabs[n] = h.tabs[n] || { headers: [], rows: [] });
  const missing = tab => { const e = new Error('Sheets API error on GET /values/' + tab + ': Unable to parse range: ' + tab); return e; };
  const rowsOf = tab => { if (!h.tabs[tab]) throw missing(tab); const tb = h.tabs[tab]; return tb.rows.map(r => { const o = {}; tb.headers.forEach((k, i) => { o[k] = r[i] === undefined ? '' : r[i]; }); return o; }); };
  const colIdx = letters => { let n = 0; for (const ch of letters) n = n * 26 + (ch.charCodeAt(0) - 64); return n - 1; };
  const sheetsRequest = async (env, method, path, body) => {
    h.sub++;
    let m;
    if (method === 'GET' && (m = /^\/values\/([^:?]+)$/.exec(path))) { const tab = decodeURIComponent(m[1]); if (!h.tabs[tab]) throw missing(tab); return { values: [h.tabs[tab].headers.slice()].concat(h.tabs[tab].rows.map(r => r.slice())) }; }
    if (method === 'POST' && (m = /^\/values\/([^:?]+):append/.exec(path))) { const tb = T(decodeURIComponent(m[1])); for (const r of body.values) tb.rows.push(r.slice()); return {}; }
    if (method === 'POST' && path === '/values:batchUpdate') { for (const d of body.data) { const mm = /^([^!]+)!([A-Z]+)(\d+)$/.exec(d.range); const tb = T(mm[1]); const ri = +mm[3] - 2, ci = colIdx(mm[2]); while (tb.rows[ri].length <= ci) tb.rows[ri].push(''); tb.rows[ri][ci] = d.values[0][0]; } return {}; }
    throw new Error('unexpected sheetsRequest ' + method + ' ' + path);
  };
  const fetchTab = async (env, tab) => { h.sub++; return rowsOf(tab); };
  const fetchTabs = async (env, tabs) => tabs.map(rowsOf);
  const ensureTab = async (env, name, headers) => { if (!h.tabs[name]) h.tabs[name] = { headers: headers.slice(), rows: [] }; };
  const ensureColumns = async (env, tab, cols) => { if (!h.tabs[tab]) throw missing(tab); const tb = T(tab); for (const c of cols) if (!tb.headers.includes(c)) tb.headers.push(c); };
  const addRow = async (env, tab, o) => { h.sub += 2; const id = String(++h.seq); const tb = T(tab); tb.rows.push(tb.headers.map(k => k === 'ID' ? id : k === 'Active' && o[k] === undefined ? 'TRUE' : (o[k] === undefined ? '' : String(o[k])))); return { ok: true, status: 200, json: async () => ({ success: true, id }) }; };
  const updateRowVerified = async (env, tab, id, fields) => { h.sub += 3; const tb = T(tab); const ic = tb.headers.indexOf('ID'); const r = tb.rows.find(x => String(x[ic]) === String(id)); if (!r) throw new Error('nf ' + tab + ' ' + id); for (const [k, v] of Object.entries(fields)) { const ci = tb.headers.indexOf(k); if (ci < 0) throw new Error('no col ' + k); while (r.length <= ci) r.push(''); r[ci] = String(v); } return {}; };
  const json = (data, status = 200) => ({ status, ok: status < 300, body: data, json: async () => data });
  const logTelemetry = async (env, r) => { h.sub++; h.tele.push(r); };
  const fetchImpl = async (url, init) => {
    h.fetches.push(url); h.sub++;
    let m;
    if ((m = /\/drive\/v3\/files\/([^?]+)\?fields=/.exec(url))) { const d = h.drive[decodeURIComponent(m[1])]; if (!d) return { ok: false, status: 404, json: async () => ({}) }; return { ok: true, status: 200, json: async () => ({ mimeType: d.mime, size: String(d.size || 1000), thumbnailLink: d.thumb === false ? undefined : 'https://lh3.googleusercontent.com/drive-storage/' + decodeURIComponent(m[1]) + '=s220' }) }; }
    if ((m = /\/drive\/v3\/files\/([^?]+)\?alt=media/.exec(url))) { const id = decodeURIComponent(m[1]); return { ok: true, status: 200, arrayBuffer: async () => JPEG(id) }; }
    if ((m = /drive-storage\/(.+)=s1600$/.exec(url))) { const id = m[1]; const d = h.drive[id]; if (d && d.thumbFail) return { ok: false, status: 403 }; return { ok: true, status: 200, arrayBuffer: async () => JPEG(id) }; }
    throw new Error('unexpected fetch ' + url);
  };
  const f = new Function('h', 'sheetsRequest', 'fetchTab', 'fetchTabs', 'ensureTab', 'ensureColumns', 'addRow', 'updateRowVerified', 'json', 'logTelemetry', 'fetch', `
    const fiContractorize = s => s;
    const invalidateTabCache = () => {};
    const WOStatus = { inSet: (k, st) => k === 'DONE_THROUGH_PAID' && ['Complete', 'Pending Invoice', 'Invoiced', 'Paid'].includes(st) };
    const fetchConfig = async () => { h.sub++; return h.cfg; };
    const getAccessToken = async () => 'tok';
    const softFail = async (env, where, e) => { h.soft.push(where + ': ' + (e && e.message)); return { ok: false }; };
    const isTestWO = async (env, id) => h.testWO && /^TEST-/.test(String(id));
    const parseJsonCell = (raw, d) => { try { return JSON.parse(raw); } catch (e) { return d; } };
    const fiJoinRow = o => o.__doc;
    const fiFindInspection = async (env, id) => ({ row: (h.fi && h.fi.id === id) ? { o: h.fi.row } : null });
    const fiReadFresh = async (env, tab) => ({ rows: (h.fiPhotos || []).map(o => ({ o })) });
    const schedStep = async (name, fn, errors) => { const r = await fn(); const b = await r.json(); if (!r.ok) errors.push({ step: name, error: 'x' }); return b; };
    ${aiCreditGuardPrelude()}
    const routeAI = async (env, job) => {
      const id = job.media ? (${'' /* decode the photo id hidden in the fake JPEG */}(b64 => { const m = /\\|([^|]+)\\|/.exec(Buffer.from(b64, 'base64').toString('latin1')); return m ? m[1] : '?'; })(job.media.source.data)) : '?';
      h.sub++; h.ai.push({ type: job.type, tier: job.tier, id, noEscalate: !!job.noEscalate, prompt: job.prompt });
      if (job.type === 'plate_prefilter') { const a = h.pre[id]; if (a instanceof Error) throw a; return { result: JSON.stringify(a || { label: false, kind: 'unknown' }), model_used: 'gemini-test' }; }
      if (h.aiPaused) throw new AiCreditPausedError('credit out', { tier: 'REASON', job: job.type });
      const a = h.read[id]; if (a instanceof Error) throw a;
      return { result: JSON.stringify(a || { readable: false }), model_used: 'claude-test' };
    };
    ${grab('sheetsQuotaBusyError')}
    ${grab('isMissingTabError')}
    ${grab('idColIndex')}
    ${grab('col')}
    ${grab('findWO')}
    ${grab('bytesToB64')}
    ${grab('parseChecklistItems')}
    ${grab('fiWoReadJson', true)}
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
    ${assetBlock}
    ${plateBlock.replace("(typeof __sheetsFetchCount === 'number' ? __sheetsFetchCount : 0)", 'h.sub')}   // the fake counts every outbound call (Sheets, Drive, AI) in h.sub
    ${grab('updateWOFields', true)}
    return { plateReadRoute, plateDrain, plateEnqueueSafe, plateExpectedFromChecklist, plateDecide, plateJudge, plateResolveUnit, plateReview, plateReviewSave, plateReviewReplacement, plateAssetDeactivate, plateDecisions, plateBackfill, plateWoRoute, updateWOFields, schedRunPlateDrain, assetSave, ASSET_HEADERS, PLATE_READS_HEADERS };
  `);
  const L = f(h, sheetsRequest, fetchTab, fetchTabs, ensureTab, ensureColumns, addRow, updateRowVerified, json, logTelemetry, fetchImpl);
  return Object.assign({ h, env: {}, rowsOf }, L);
}
const body = async r => (r && typeof r.json === 'function') ? await r.json() : r;
const WO_1308_CHECKLIST = [{ t: 'Check for and eliminate slow drains in tub/shower and bathroom vanity. Check under sink for leaks.' }, { t: 'REFRIGERATOR: Pull unit forward and vacuum rear/bottom coils & floor area.' }, { t: 'PHOTO REQUIRED: Refrigerator model plaque.' }, { t: 'DISHWASHER: Remove, scrub, and purge main filter basin. Clear spray arm nozzles and run cycle.' }, { t: 'PHOTO REQUIRED: Dishwasher model plaque.' }, { t: 'WASHING MACHINE PHOTO REQUIRED: Washer model plaque.' }, { t: 'CLOTHES DRYER PHOTO REQUIRED: Dryer model plaque.' }, { t: 'Check HVAC Filter and record Size. Photo of filter size.' }, { t: 'Photo of Furnace and Model info plaque from Furnace' }];
function seed(w, o = {}) {
  const { h } = w;
  h.tabs.Properties = { headers: ['ID', 'Address'], rows: [['10', 'TEST-1 Main St'], ['11', 'TEST-2 Oak St (2 units)']] };
  h.tabs.Units = { headers: ['ID', 'Property_ID', 'Unit_Label', 'Active'], rows: [['30', '11', 'A', 'TRUE'], ['31', '11', 'B', 'TRUE']] };
  h.tabs.Work_Orders = { headers: ['Vendor_Needs_Access', 'ID', 'Property_ID', 'Unit_ID', 'Status', 'Checklist', 'Completed_Date'], rows: [] };
  h.tabs.Attachments = { headers: ['ID', 'WO_ID', 'File_Type', 'Drive_File_ID', 'File_Name', 'Mime_Type', 'Active'], rows: [] };
  h.tabs.Asset_Registry = { headers: w.ASSET_HEADERS.slice(), rows: [] };
}
function addWO(w, id, prop, unit, checklist, status = 'Complete', done = '2026-12-22') { w.h.tabs.Work_Orders.rows.push(['', id, prop, unit, status, JSON.stringify(checklist || []), status === 'In Progress' ? '' : done]); }
let attSeq = 1;
function addPhoto(w, wo, fileId, o = {}) {
  w.h.tabs.Attachments.rows.push([String(attSeq++), wo, o.folder || 'after', fileId, o.name || fileId + '.jpg', o.mime === undefined ? 'image/jpeg' : o.mime, 'TRUE']);
  w.h.drive[fileId] = { mime: o.driveMime || (o.mime || 'image/jpeg'), size: o.size || 2000, thumb: o.thumb, thumbFail: o.thumbFail };
}
const plate = (kind, model, serial, extra = {}) => Object.assign({ readable: true, kind, brand: 'Acme', model, serial }, extra);
const reads = w => w.rowsOf('Plate_Reads');
const assets = w => w.rowsOf('Asset_Registry');
const reasonCalls = w => w.h.ai.filter(a => a.type === 'fi_read_label');
async function runAll(w, ref, extra) { let r, n = 0; do { r = await body(await w.plateReadRoute(w.env, Object.assign({ wo_id: ref }, extra || {}))); n++; } while (r.more && n < 10); return r; }

// ── 1. checklist -> expected plates (the real WO-1308 lines) ──
{
  const w = world(); seed(w);
  const ex = w.plateExpectedFromChecklist(WO_1308_CHECKLIST);
  const flat = ex.map(e => e.kinds.join('/'));
  t('WO-1308 lines expect fridge, dishwasher, washer, dryer, filter, furnace (and nothing for "vacuum the coils" / "purge filter basin")', JSON.stringify(flat) === JSON.stringify(['refrigerator', 'dishwasher', 'washer', 'dryer', 'hvac_filter', 'furnace']), flat);
  t('"Electrical panel photo" expects electrical_panel', w.plateExpectedFromChecklist([{ t: 'Electrical panel photo' }])[0].kinds[0] === 'electrical_panel');
}
// ── 2. dishwasher plate in a range slot -> dishwasher row, range missing; toilet never reaches REASON; prompt is blind ──
{
  const w = world(); seed(w);
  addWO(w, 'TEST-WO-1', '10', '', [{ t: 'PHOTO REQUIRED: Range model plaque.' }, { t: 'PHOTO REQUIRED: Refrigerator model plaque.' }]);
  addPhoto(w, 'TEST-WO-1', 'toilet'); addPhoto(w, 'TEST-WO-1', 'dw'); addPhoto(w, 'TEST-WO-1', 'fr');
  w.h.pre = { toilet: { label: false, kind: 'unknown' }, dw: { label: true, kind: 'dishwasher' }, fr: { label: true, kind: 'refrigerator' } };
  w.h.read = { dw: plate('dishwasher', 'DW-100', 'S1'), fr: plate('refrigerator', 'FR-9', 'S2') };
  const r = await runAll(w, 'TEST-WO-1');
  const a = assets(w);
  t('two registry rows saved (dishwasher + fridge)', a.length === 2 && a.some(x => x.Kind === 'dishwasher') && a.some(x => x.Kind === 'refrigerator'), a);
  const dw = a.find(x => x.Kind === 'dishwasher');
  t('dishwasher row marked Kind_Corrected_From range, linked back, auto-check, source wo_photo_ocr', dw && dw.Kind_Corrected_From === 'range' && dw.Source_WO_ID === 'TEST-WO-1' && dw.Photo_Drive_File_ID === 'dw' && dw.Confirmed_By === 'auto-check' && dw.Source === 'wo_photo_ocr' && /pre=dishwasher read=dishwasher/.test(dw.Read_Confidence), dw);
  t('result: 1 saved, 1 corrected, toilet under not-a-plate, range listed missing', r.result.groups.saved.length === 1 && r.result.groups.corrected.length === 1 && r.result.groups.not_plate.length === 1 && r.result.missing.length === 1 && /Range/.test(r.result.missing[0].label), r.result);
  t('toilet photo never reached the paid reader', !reasonCalls(w).some(c => c.id === 'toilet') && reasonCalls(w).length === 2);
  t('the paid reader got NO kind hint (blind)', reasonCalls(w).every(c => !/^This is a /.test(c.prompt)));
  t('the pre-filter is CHEAP with noEscalate', w.h.ai.filter(a => a.type === 'plate_prefilter').every(a => a.tier === 'CHEAP' && a.noEscalate));
  t('Plate_Missing has the range row (persists per unit)', w.rowsOf('Plate_Missing').some(m => m.Kinds === 'range' && m.Status === 'open' && m.Property_ID === '10'));
  t('queue row done', w.rowsOf('Plate_Read_Queue').find(q => q.WO_ID === 'TEST-WO-1').Status === 'done');
  // ── 3. re-run creates zero new rows and makes no AI calls ──
  const nA = assets(w).length, nR = reads(w).length, nAI = w.h.ai.length;
  const r2 = await runAll(w, 'TEST-WO-1');
  t('re-run: no new registry rows, no new read rows, no AI calls', assets(w).length === nA && reads(w).length === nR && w.h.ai.length === nAI, { a: assets(w).length, r: reads(w).length, ai: w.h.ai.length });
  // ── 4. one tap sends a dropped photo to the reader ──
  w.h.read.toilet = { readable: false };
  const r3 = await body(await w.plateReadRoute(w.env, { wo_id: 'TEST-WO-1', file_ids: ['toilet'] }));
  t('forced photo went to the reader and is held (only one reader named a kind)', reasonCalls(w).some(c => c.id === 'toilet') && r3.result.groups.held.some(x => x.file_id === 'toilet'), r3.result.groups);
  // ── 5. a later job with the range plate fills the missing row ──
  addWO(w, 'TEST-WO-2', '10', '', []);
  addPhoto(w, 'TEST-WO-2', 'rg'); w.h.pre.rg = { label: true, kind: 'range' }; w.h.read.rg = plate('range', 'RG-1', 'S9');
  await runAll(w, 'TEST-WO-2');
  t('missing range closed as filled by the later job', w.rowsOf('Plate_Missing').find(m => m.Kinds === 'range').Status === 'filled');
}
// ── 6. duplicates: same serial -> already on file + Last_Seen; different serial same kind -> new row + replacement, old row still active ──
{
  const w = world(); seed(w);
  w.h.tabs.Asset_Registry.rows.push(w.ASSET_HEADERS.map(k => ({ ID: '1', Property_ID: '10', Unit_ID: '', Kind: 'refrigerator', Brand: 'Acme', Model: 'FR-9', Serial: 'S2', Active: 'TRUE', Source: 'manual' })[k] || ''));
  addWO(w, 'TEST-WO-3', '10', '', []); addPhoto(w, 'TEST-WO-3', 'same'); addPhoto(w, 'TEST-WO-3', 'dw2');
  w.h.pre = { same: { label: true, kind: 'refrigerator' }, dw2: { label: true, kind: 'refrigerator' } };
  w.h.read = { same: plate('refrigerator', 'FR-9', 'S2'), dw2: plate('refrigerator', 'FR-10', 'NEW1') };
  const r = await runAll(w, 'TEST-WO-3');
  const a = assets(w);
  t('same serial: already on file, Last_Seen stamped, no new row for it', r.result.groups.already.length === 1 && a.find(x => x.ID === '1').Last_Seen_WO_ID === 'TEST-WO-3', r.result.groups);
  t('different serial: new row saved, the old row is still active', a.length === 2 && a.find(x => x.ID === '1').Active === 'TRUE' && a.some(x => x.Serial === 'NEW1'));
  const rp = reads(w).find(x => x.Drive_File_ID === 'dw2');
  t('different serial: replacement question opened naming the old row', rp.Review_Kind === 'replacement' && rp.Review_Status === 'open' && rp.Replaces_Asset_IDs === '1', rp);
  const rv = await body(await w.plateReview(w.env));
  t('review screen lists the replacement with the old row', rv.replacements.length === 1 && rv.replacements[0].old[0].id === '1');
  const dc = await body(await w.plateDecisions(w.env));
  t('decisions feed has the replacement card', dc.cards.some(c => /^plate-replace:/.test(c.key)));
  await w.plateReviewReplacement(w.env, { read_id: rp.ID, answer: 'yes' });
  t('Brett says yes: old row deactivated with a reason (never deleted)', assets(w).find(x => x.ID === '1').Active === 'FALSE' && /replaced by asset/.test(assets(w).find(x => x.ID === '1').Deactivated_Reason) && assets(w).length === 2);
  // undo of an auto-saved row
  const auto = assets(w).find(x => x.Serial === 'NEW1');
  const u0 = await body(await w.plateAssetDeactivate(w.env, { asset_id: auto.ID, reason: '' }));
  const u1 = await body(await w.plateAssetDeactivate(w.env, { asset_id: auto.ID, reason: 'wrong appliance' }));
  t('undo needs a reason, then deactivates (row kept) with telemetry', u0.ok === false && u1.ok === true && assets(w).find(x => x.ID === auto.ID).Active === 'FALSE' && w.h.tele.some(x => /deactivated/.test(x.Notes)));
  const u2 = await body(await w.plateAssetDeactivate(w.env, { asset_id: '1', reason: 'x' }));
  t('undo refuses a row that was not saved from a plate photo', u2.ok === false && u2.error === 'not_auto');
}
// ── 7. multi-unit property with no unit -> held "which unit?", nothing saved; Brett fixes it from the review list ──
{
  const w = world(); seed(w);
  addWO(w, 'TEST-WO-4', '11', '', []); addPhoto(w, 'TEST-WO-4', 'm1');
  w.h.pre = { m1: { label: true, kind: 'washer' } }; w.h.read = { m1: plate('washer', 'WA-1', 'S5') };
  const r = await runAll(w, 'TEST-WO-4');
  t('multi-unit, no unit: held which_unit, nothing saved', assets(w).length === 0 && r.result.groups.held.length === 1 && r.result.groups.held[0].reason === 'which_unit', r.result.groups);
  const rv = await body(await w.plateReview(w.env));
  t('review shows it with the two units to pick from', rv.held.length === 1 && rv.held[0].units.length === 2);
  const s0 = await body(await w.plateReviewSave(w.env, { read_id: rv.held[0].read_id, kind: 'washer', brand: 'Acme', model: 'WA-1', serial: 'S5' }));
  t('saving without a unit is refused', s0.ok === false && s0.error === 'which_unit');
  const s1 = await body(await w.plateReviewSave(w.env, { read_id: rv.held[0].read_id, kind: 'washer', unit_id: '31', brand: 'Acme', model: 'WA-1', serial: 'S5' }));
  t('Brett picks unit B: saved to unit 31, Confirmed_By admin', s1.ok === true && assets(w).length === 1 && assets(w)[0].Unit_ID === '31' && assets(w)[0].Confirmed_By === 'admin', assets(w));
  t('dispatch decisions card for held plates goes away once fixed', !((await body(await w.plateDecisions(w.env))).cards.some(c => /^plate-held/.test(c.key))));
}
// ── 8. kinds disagree / no model+serial -> held ──
{
  const w = world(); seed(w);
  addWO(w, 'TEST-WO-5', '10', '', []); addPhoto(w, 'TEST-WO-5', 'k1'); addPhoto(w, 'TEST-WO-5', 'k2');
  w.h.pre = { k1: { label: true, kind: 'range' }, k2: { label: true, kind: 'dryer' } };
  w.h.read = { k1: plate('dishwasher', 'D1', 'S1'), k2: plate('dryer', '', '') };
  const r = await runAll(w, 'TEST-WO-5');
  const held = r.result.groups.held.map(x => x.reason).sort();
  t('pre-filter vs reader disagree -> held; blank model+serial -> held; nothing saved', assets(w).length === 0 && JSON.stringify(held) === JSON.stringify(['kinds_disagree', 'no_model_serial']), held);
  const hd = r.result.groups.held.find(x => x.reason === 'kinds_disagree');
  t('held row shows both answers', hd.pre_kind === 'range' && hd.kind === 'dishwasher');
}
// ── 9. HEIC: read through Drive's JPEG preview; preview missing -> "can't read this photo type yet" (visible, counted) ──
{
  const w = world(); seed(w);
  addWO(w, 'TEST-WO-6', '10', '', []); addPhoto(w, 'TEST-WO-6', 'h1', { mime: 'image/heic', name: '1000359191.heic' }); addPhoto(w, 'TEST-WO-6', 'h2', { mime: 'image/heic', name: 'x.heic', thumb: false });
  w.h.pre = { h1: { label: true, kind: 'furnace' } }; w.h.read = { h1: plate('furnace', 'F-80', 'S7') };
  const r = await runAll(w, 'TEST-WO-6');
  t('HEIC read via the Drive preview (=s1600) as a JPEG and saved', assets(w).some(a => a.Kind === 'furnace') && w.h.fetches.some(u => /h1=s1600$/.test(u)) && !w.h.fetches.some(u => /h1\?alt=media/.test(u)), w.h.fetches);
  t('HEIC with no preview: held as "can\'t read this photo type yet", counted', r.result.groups.held.some(x => x.file_id === 'h2' && /photo type|preview/.test(x.reason)), r.result.groups.held);
}
{
  const w = world(); seed(w); addWO(w, 'TEST-WO-17', '10', '', []); addPhoto(w, 'TEST-WO-17', 'gone'); delete w.h.drive.gone;
  const r = await runAll(w, 'TEST-WO-17');
  t('Drive 404 (a file the Hub cannot open): shown once as cannot open, not retried, queue done', r.result.groups.held.some(x => x.file_id === 'gone' && /will not open/.test(x.reason)) && w.rowsOf('Plate_Read_Queue').find(q => q.WO_ID === 'TEST-WO-17').Status === 'done', r.result);
}
// ── 10. filter size: fills the ONE HVAC row's blank Filter_Size; two HVAC rows -> held ──
{
  const w = world(); seed(w);
  const row = o => w.ASSET_HEADERS.map(k => (Object.assign({ Active: 'TRUE', Property_ID: '10', Unit_ID: '' }, o))[k] || '');
  w.h.tabs.Asset_Registry.rows.push(row({ ID: '5', Kind: 'furnace', Brand: 'B', Model: 'F', Serial: 'S' }));
  addWO(w, 'TEST-WO-7', '10', '', [{ t: 'Check HVAC Filter and record Size. Photo of filter size.' }]); addPhoto(w, 'TEST-WO-7', 'fl');
  w.h.pre = { fl: { label: true, kind: 'hvac_filter' } }; w.h.read = { fl: { readable: true, kind: 'other', filter_size: '16x25x1' } };
  const r = await runAll(w, 'TEST-WO-7');
  t('filter size written onto the single furnace row; no new row; nothing missing', assets(w).length === 1 && assets(w)[0].Filter_Size === '16x25x1' && r.result.groups.saved.length === 1 && r.result.missing.length === 0, { a: assets(w), g: r.result.groups });
  w.h.tabs.Asset_Registry.rows.push(row({ ID: '6', Kind: 'central_ac', Brand: 'B', Model: 'A', Serial: 'S2' }));
  addWO(w, 'TEST-WO-8', '10', '', []); addPhoto(w, 'TEST-WO-8', 'fl2'); w.h.pre.fl2 = { label: true, kind: 'hvac_filter' }; w.h.read.fl2 = { readable: true, kind: 'other', filter_size: '20x20x1' };
  const r2 = await runAll(w, 'TEST-WO-8');
  const w9 = world(); seed(w9); addWO(w9, 'TEST-WO-18', '10', '', [{ t: 'Check HVAC Filter and record Size. Photo of filter size.' }]); addPhoto(w9, 'TEST-WO-18', 'fl9');
  w9.h.pre = { fl9: { label: true, kind: 'hvac_filter' } }; w9.h.read = { fl9: { readable: true, kind: 'other', filter_size: '16x20x1' } };
  const r9 = await runAll(w9, 'TEST-WO-18');
  t('filter read but held (no HVAC row): held, and NOT also listed as "no photo found"', r9.result.groups.held.some(x => x.reason === 'no_hvac_row') && r9.result.missing.length === 0, r9.result);
  t('two HVAC rows: filter held, nothing overwritten', r2.result.groups.held.some(x => x.reason === 'several_hvac_rows') && assets(w).find(a => a.ID === '5').Filter_Size === '16x25x1');
}
// ── 11. AI paused: visible message, nothing saved, telemetry row; queue stays queued (no attempt counted) ──
{
  const w = world(); seed(w);
  addWO(w, 'TEST-WO-9', '10', '', []); addPhoto(w, 'TEST-WO-9', 'p1');
  w.h.pre = { p1: { label: true, kind: 'dryer' } }; w.h.aiPaused = true;
  const r = await body(await w.plateReadRoute(w.env, { wo_id: 'TEST-WO-9' }));
  t('AI paused: message says so, nothing saved', r.paused === true && /paused/i.test(r.message) && assets(w).length === 0, r);
  t('AI paused: telemetry row written', w.h.tele.some(x => x.Success === 'FALSE' && /ai_credit_paused/.test(x.Notes)));
  const q = w.rowsOf('Plate_Read_Queue').find(x => x.WO_ID === 'TEST-WO-9');
  t('AI paused: queue row still queued, no attempt counted', q.Status === 'queued' && q.Attempts === '0', q);
  w.h.aiPaused = false; w.h.read.p1 = plate('dryer', 'DR-1', 'S1');
  await runAll(w, 'TEST-WO-9');
  t('when AI is back the same photo finishes (pre-filter answer reused)', assets(w).length === 1 && w.h.ai.filter(a => a.type === 'plate_prefilter' && a.id === 'p1').length === 1);
}
// ── 12. daily cap: over the cap -> deferred, decisions wait, message says tomorrow; drain picks it up ──
{
  const w = world({ cfg: { plate_read_daily_cap: '1' } }); seed(w);
  addWO(w, 'TEST-WO-10', '10', '', [{ t: 'PHOTO REQUIRED: Range model plaque.' }]); addPhoto(w, 'TEST-WO-10', 'c1'); addPhoto(w, 'TEST-WO-10', 'c2');
  w.h.pre = { c1: { label: true, kind: 'dishwasher' }, c2: { label: true, kind: 'range' } }; w.h.read = { c1: plate('dishwasher', 'D', 'S1'), c2: plate('range', 'R', 'S2') };
  const r = await body(await w.plateReadRoute(w.env, { wo_id: 'TEST-WO-10' }));
  t('cap 1: one paid read, the second deferred with a "continues tomorrow" message', reasonCalls(w).length === 1 && r.capped && /tomorrow/.test(r.message) && r.result.groups.pending.length === 2 && r.result.groups.pending.some(x => x.outcome === 'deferred'), r);
  t('nothing saved yet (no wrong-slot decision while the range plate waits)', assets(w).length === 0);
  w.h.cfg.plate_read_daily_cap = '5';
  let d; for (let i = 0; i < 5; i++) { d = await body(await w.plateDrain(w.env, {})); if (w.rowsOf('Plate_Read_Queue').find(q => q.WO_ID === 'TEST-WO-10').Status !== 'queued') break; }
  t('drain finishes it: dishwasher saved plain (range plate found), queue done', assets(w).length === 2 && !assets(w).some(a => a.Kind_Corrected_From) && w.rowsOf('Plate_Read_Queue').find(q => q.WO_ID === 'TEST-WO-10').Status === 'done', { a: assets(w), d });
}
// ── 13. enqueue: the drain queues every WO that reached Complete (or later) since plate_read_since, once; older jobs are left to the backfill ──
{
  const w = world({ cfg: { plate_read_auto: 'FALSE' } }); seed(w);
  addWO(w, 'TEST-WO-11', '10', '', [], 'Complete', '2026-12-22'); addWO(w, 'TEST-WO-12', '10', '', [], 'Invoiced', '2026-12-23'); addWO(w, 'TEST-WO-13', '10', '', [], 'Paid', '2026-11-01'); addWO(w, 'TEST-WO-14b', '10', '', [], 'In Progress');
  const off = await body(await w.plateDrain(w.env, {}));
  t('switch off: the drain does nothing', /off/.test(off.skipped || '') && !w.h.tabs.Plate_Read_Queue);
  w.h.cfg.plate_read_auto = '';
  const d1 = await body(await w.plateDrain(w.env, {}));
  const qids = () => w.rowsOf('Plate_Read_Queue').map(q => q.WO_ID).sort();
  t('drain queues the Complete and the Invoiced job (both since the start date), not the old Paid one or the open one', JSON.stringify(qids()) === JSON.stringify(['TEST-WO-11', 'TEST-WO-12']) && d1.newly_queued === 2, { q: qids(), d1 });
  w.h.tabs.Work_Orders.rows.find(r => r[1] === 'TEST-WO-11')[4] = 'Invoiced';
  await w.plateDrain(w.env, {});
  t('a later status never re-queues (one row per WO, ever)', w.rowsOf('Plate_Read_Queue').filter(q => q.WO_ID === 'TEST-WO-11').length === 1);
  const src0 = w.updateWOFields.toString();
  t('the status save itself makes no plate call (no extra outbound calls on money paths)', !/plate/i.test(src0));
}
{
  const w = world(); seed(w); delete w.h.tabs.Asset_Registry; addWO(w, 'TEST-WO-15', '10', '', []);
  await w.plateDrain(w.env, {});
  t('no registry tab yet (staging, Dec 21): the drain still queues and the registry tab is created', w.rowsOf('Plate_Read_Queue').some(q => q.WO_ID === 'TEST-WO-15') && !!w.h.tabs.Asset_Registry && w.h.soft.length === 0, w.h.soft);
}
{
  // Cloudflare refuses a request past ~50 outbound calls (staging, Dec 21). 12 plate photos must finish over several calls, each under the limit.
  const w = world(); seed(w);
  addWO(w, 'TEST-WO-16', '10', '', []);
  const kinds = ['refrigerator', 'dishwasher', 'washer', 'dryer', 'microwave', 'range', 'water_heater', 'furnace', 'boiler', 'central_ac', 'heat_pump', 'electrical_panel'];
  kinds.forEach((k, i) => { addPhoto(w, 'TEST-WO-16', 'big' + i); w.h.pre['big' + i] = { label: true, kind: k }; w.h.read['big' + i] = plate(k, 'M' + i, 'S' + i); });
  let calls = 0, worst = 0, r;
  do { const before = w.h.sub; r = await body(await w.plateReadRoute(w.env, { wo_id: 'TEST-WO-16' })); worst = Math.max(worst, w.h.sub - before); calls++; } while (r.more && calls < 20);
  t('12 plates: done over several calls, every call under 50 outbound calls, all 12 saved', !r.more && calls > 1 && worst < 50 && assets(w).length === 12, { calls, worst, n: assets(w).length });
}
// ── 14. drain: 3 failures -> failed and shown; empty queue is cheap; scheduler wrapper ──
{
  const w = world(); seed(w);
  addWO(w, 'TEST-WO-14', '10', '', []); addPhoto(w, 'TEST-WO-14', 'bad');
  w.h.pre = { bad: new Error('gemini 500') };
  await w.plateEnqueueSafe(w.env, 'TEST-WO-14');
  for (let i = 0; i < 3; i++) await body(await w.plateDrain(w.env, {}));
  const q = w.rowsOf('Plate_Read_Queue').find(x => x.WO_ID === 'TEST-WO-14');
  t('3 failed tries: photo failed, queue row failed with the error', q.Status === 'failed' && /pre-filter|could not be read/.test(q.Last_Error) && reads(w).find(r => r.Drive_File_ID === 'bad').Outcome === 'failed', q);
  t('failed job is a decisions card', (await body(await w.plateDecisions(w.env))).cards.some(c => /^plate-failed/.test(c.key)));
  const before = w.h.ai.length; const s = await w.schedRunPlateDrain(w.env);
  t('scheduler wrapper returns {ok, errors} and does no AI work on an empty queue', s.ok === true && Array.isArray(s.errors) && w.h.ai.length === before, s);
}
// ── 15. staging token: only TEST- work orders ──
{
  const w = world(); seed(w); addWO(w, 'WO-1308', '10', '', []);
  const r = await body(await w.plateReadRoute(w.env, { wo_id: 'WO-1308' }, true));
  t('staging token refused on a real WO', r.ok === false && r.error === 'test_only');
}
// ── 16. inspection equipment card: the card is the slot (photo-bound); wrong plate is corrected ──
{
  const w = world(); seed(w);
  w.h.fi = { id: 'TEST-FI1', row: { Property_ID: '10', __doc: JSON.stringify({ areas: [{ name: 'Kitchen', equipment: [{ kind: 'range', photo_ids: ['ph1'] }] }] }) } };
  w.h.fiPhotos = [{ ID: 'ph1', Inspection_ID: 'TEST-FI1', Drive_File_ID: 'fi-dw', Mime: 'image/jpeg', Active: 'TRUE' }];
  w.h.drive['fi-dw'] = { mime: 'image/jpeg', size: 1000 };
  w.h.pre = { 'fi-dw': { label: true, kind: 'dishwasher' } }; w.h.read = { 'fi-dw': plate('dishwasher', 'D9', 'S9') };
  const r = await runAll(w, 'FI:TEST-FI1');
  const a = assets(w)[0];
  t('inspection: dishwasher saved from the range card, source inspection_ocr, linked to the inspection', a && a.Kind === 'dishwasher' && a.Kind_Corrected_From === 'range' && a.Source === 'inspection_ocr' && a.Source_Inspection_ID === 'TEST-FI1', a);
  t('inspection: range listed missing', r.result.missing.some(m => m.kinds === 'range'));
}
// ── 17. pure judge / decide ──
{
  const w = world();
  t('judge: agree + model = confident', w.plateJudge({ kind: 'washer' }, { found: true, equipment: { kind: 'washer', model: 'X' } }).confident === true);
  t('judge: unknown pre-filter kind = not confident', w.plateJudge({ kind: 'unknown' }, { found: true, equipment: { kind: 'washer', model: 'X' } }).confident === false);
  const d = w.plateDecide([{ id: 'a', kind: 'dishwasher' }, { id: 'b', kind: 'hvac_filter' }], [{ key: 'L1', kinds: ['range'], label: 'Range plate' }], []);
  t('decide: a filter is never a "correction" for an appliance slot', d.decisions.get('a').outcome === 'corrected' && d.decisions.get('b').outcome === 'saved');
  const d2 = w.plateDecide([{ id: 'w', kind: 'washer' }, { id: 'd', kind: 'dryer' }], [{ key: 'L1', kinds: ['range'] }, { key: 'L2', kinds: ['furnace'] }], []);
  t('decide: two extra plates and two open slots = no guessed correction, both saved, both slots missing', d2.decisions.get('w').outcome === 'saved' && d2.decisions.get('d').outcome === 'saved' && d2.missing.length === 2);
  t('unit: multi-unit without unit -> held; single unit -> that unit; none -> property level', w.plateResolveUnit('11', '', [{ ID: '1', Property_ID: '11' }, { ID: '2', Property_ID: '11' }]).held === 'which_unit' && w.plateResolveUnit('9', '', [{ ID: '7', Property_ID: '9' }]).unit_id === '7' && w.plateResolveUnit('8', '', []).unit_id === '');
}
// ── 18. backfill: preview pre-filters only (no paid reads) and needs confirm to apply ──
{
  const w = world(); seed(w);
  addWO(w, 'TEST-WO-20', '10', '', []); w.h.tabs.Work_Orders.headers.push('Completed_Date'); w.h.tabs.Work_Orders.rows.forEach(r => r.push(new Date().toISOString().slice(0, 10)));
  addPhoto(w, 'TEST-WO-20', 'b1'); addPhoto(w, 'TEST-WO-20', 'b2');
  w.h.pre = { b1: { label: true, kind: 'washer' }, b2: { label: false, kind: 'unknown' } };
  const p = await body(await w.plateBackfill(w.env, { mode: 'preview' }));
  t('preview: photo count, 1 candidate, cost estimate, no paid reads', p.photos === 2 && p.candidates === 1 && p.est_cost_usd > 0 && reasonCalls(w).length === 0, p);
  const a0 = await body(await w.plateBackfill(w.env, { mode: 'apply' }));
  const a1 = await body(await w.plateBackfill(w.env, { mode: 'apply', confirm: true }));
  t('apply without confirm refused; with confirm queues the job', a0.ok === false && a1.queued === 1);
}
// ── 19. wiring / static checks ──
{
  t('drain sweeps completed jobs into the queue', /const newly = await plateSweepCompleted\(env, cfg\)/.test(src));
  t('fiPublish queues the inspection', /plateEnqueueSafe\(env, 'FI:' \+ id\)/.test(src));
  t('SCHED_JOBS has plate_read_drain (interval) and the Apps Script JOBS row exists; crons stay empty', /\{ name: 'plate_read_drain',\s+kind: 'interval'/.test(src) && /name: 'plate_read_drain',\s+run: 'hub'/.test(fs.readFileSync(new URL('../apps-script/hub-scheduler/HubScheduler.gs', import.meta.url), 'utf8')) && /crons\s*=\s*\[\]/.test(fs.readFileSync(new URL('../wrangler.toml', import.meta.url), 'utf8')));
  t('routeAI honours noEscalate; Gemini gets the image', /tier === 'CHEAP' && !job\.noEscalate/.test(src) && /inline_data: \{ mime_type: job\.media\.source\.media_type/.test(src));
  t('no /plates route is public or in a portal scope', !/\/plates/.test(line('const PUBLIC_PATHS')) && !/\/plates/.test(obj('const ROLE_SCOPES')));
  const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8'), pjs = fs.readFileSync(new URL('../plate-reader.js', import.meta.url), 'utf8');
  t('Hub: plate-reader.js loaded, card mounted from loadWarrantyBanner (not openWODetail), review list on the outlook page', /<script src="plate-reader\.js" defer><\/script>/.test(html) && /if \(!isRetry\) plateSlotMount\(slot, woId\)/.test(html) && /<div id="plate-review"><\/div>/.test(html) && /name === 'asset-outlook' && window\.plateReviewLoad/.test(html));
  t('plate-reader.js: no browser pop-ups, no text under 13px, only admin /plates routes, no money words', !/\b(alert|confirm|prompt)\(/.test(pjs) && !/font-size:(1[0-2]|[0-9])px/.test(pjs) && !/'\/(?!plates)[a-z]/.test(pjs.replace(/'\/view|'\/plates[^']*'/g, '')) && !/\b(cost|price|markup|profit|invoice)\b/i.test(pjs));
  t('no cost or price column in the plate tabs', ![...plateBlock.matchAll(/HEADERS = \[([^\]]*)\]/g)].some(m => /cost|price|amount|charge|markup/i.test(m[1])));
}
console.log(`# plate-reader: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
