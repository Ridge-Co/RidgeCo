// Per-owner approval limit / NTE, Phase 1 (queue #133). Runs the REAL worker functions and pins where NTE_ may appear.
import fs from 'fs';
import assert from 'node:assert';
const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const worker = read('worker.js'), html = read('index.html');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; }; const eq = (a, b, m) => { assert.deepStrictEqual(a, b, m); n++; };
const grab = (re) => { const m = worker.match(re); assert.ok(m, 'could not find ' + re); return m[0]; };
const src = [/function money2\([\s\S]*?\n\}\n/, /function nteParse\([\s\S]*?\n\}\n/, /function nteDecision\([\s\S]*?\n\}\n/, /async function ownerUpdateWithNte\([\s\S]*?\n\}\n/].map(grab).join('');
const json = (b, s = 200) => ({ body: b, status: s, clone() { return this; }, async json() { return b; } });
function mk(owners, opts = {}) {
  const calls = { rows: [], soft: [], tele: [], plain: [] };
  const fetchTab = async () => owners;
  const updateRow = async (env, tab, id, f) => { calls.plain.push([id, f]); Object.assign(owners.find(o => String(o.ID) === String(id)), f); return json({ success: true }); };
  const updateRowVerified = async (env, tab, id, f) => { if (opts.fail) throw new Error('did not keep: NTE_Amount'); calls.rows.push([id, f]); Object.assign(owners.find(o => String(o.ID) === String(id)), f); return {}; };
  const softFail = async (e, w) => { calls.soft.push(w); }; const logTelemetry = async (e, r) => { calls.tele.push(r); };
  const lib = new Function('json', 'fetchTab', 'updateRow', 'updateRowVerified', 'softFail', 'logTelemetry', src + '; return { nteParse, nteDecision, ownerUpdateWithNte };')(json, fetchTab, updateRow, updateRowVerified, softFail, logTelemetry);
  return { ...lib, calls };
}
const { nteParse, nteDecision } = mk([]);
// parse
eq(nteParse(''), '', 'blank'); eq(nteParse(null), '', 'null'); eq(nteParse('$1,250.5'), 1250.5, 'dollar and commas'); eq(nteParse('0'), 0, 'zero is a real limit');
for (const bad of ['abc', '-5', '1e3', '12.3.4']) ok(Number.isNaN(nteParse(bad)), 'refuse ' + bad);
// decision matrix
eq(nteDecision({ nte: '', amount: 300 }).state, 'no_limit', 'blank = no limit'); eq(nteDecision({ nte: undefined, amount: 300 }).state, 'no_limit', 'undefined');
eq(nteDecision({ nte: 500, amount: 500 }).state, 'under', 'equal is under'); eq(nteDecision({ nte: 500, amount: 500.01 }).state, 'over', 'a cent over');
eq(nteDecision({ nte: '500', amount: 499.99 }).state, 'under', 'cents under'); eq(nteDecision({ nte: 0, amount: 10 }).state, 'over', 'limit 0 is a real limit');
eq(nteDecision({ nte: 500, amount: 0 }).state, 'no_amount', 'zero amount'); eq(nteDecision({ nte: 500, amount: '' }).state, 'no_amount', 'blank amount'); eq(nteDecision({ nte: 500, amount: 'x' }).state, 'no_amount', 'non-numeric amount');
eq(nteDecision({ nte: 'abc', amount: 10 }).state, 'no_limit', 'junk limit never blocks');
// save path
{ const o = [{ ID: '1', NTE_Amount: '' }]; const m = mk(o); const r = await m.ownerUpdateWithNte({}, { id: '1', fields: { Phone: '1', NTE_Amount: '$500' } });
  eq(r.body.success, true, 'saved'); eq(o[0].NTE_Amount, '500', 'normalised'); ok(o[0].NTE_Updated_At && o[0].NTE_Updated_By, 'who and when stamped'); eq(m.calls.plain[0][1], { Phone: '1' }, 'other fields go through plain');
  ok(/old=blank new=500/.test(m.calls.tele[0].Notes), 'history logged with old and new'); }
{ const o = [{ ID: '1', NTE_Amount: '500' }]; const m = mk(o); const r = await m.ownerUpdateWithNte({}, { id: '1', fields: { NTE_Amount: '500' } }); eq(r.body.success, true, 'unchanged ok'); eq(m.calls.rows.length, 0, 'no write when unchanged'); eq(m.calls.tele.length, 0, 'no history when unchanged'); }
{ const o = [{ ID: '1', NTE_Amount: '500' }]; const m = mk(o); await m.ownerUpdateWithNte({}, { id: '1', fields: { NTE_Amount: '' } }); eq(o[0].NTE_Amount, '', 'cleared'); ok(/new=blank/.test(m.calls.tele[0].Notes), 'clear is logged'); }
{ const o = [{ ID: '1' }]; const m = mk(o); const r = await m.ownerUpdateWithNte({}, { id: '1', fields: { NTE_Amount: 'five' } }); eq(r.status, 400, 'junk refused'); eq(m.calls.rows.length, 0, 'nothing written'); }
{ const o = [{ ID: '1' }]; const m = mk(o, { fail: true }); const r = await m.ownerUpdateWithNte({}, { id: '1', fields: { NTE_Amount: '300' } }); eq(r.status, 500, 'failed write is loud'); eq(m.calls.soft, ['ownerUpdateWithNte'], 'reported to the failure ledger'); }
{ const m = mk([{ ID: '1' }]); const r = await m.ownerUpdateWithNte({}, { id: '9', fields: { NTE_Amount: '300' } }); eq(r.status, 404, 'unknown owner'); }
{ const m = mk([{ ID: '1', Phone: 'a' }]); await m.ownerUpdateWithNte({}, { id: '1', fields: { Phone: 'b' } }); eq(m.calls.plain.length, 1, 'no NTE key = exactly the old updateRow path'); }
// where NTE may appear (admin only)
ok(/ensureColumns\(env, 'Owners', OWNER_BILLING_COLS\.concat\(\['Monthly_Summary'\], OWNER_NTE_COLS\)\); return await withContactCollisions\(env, await ownerUpdateWithNte/.test(worker), '/owner/update creates the columns and uses the history path');
const lines = worker.split('\n'); const hits = lines.map((l, i) => [i, l]).filter(([, l]) => /NTE_/.test(l) && !/^\s*(\/\/|\*)/.test(l)).map(([i]) => i);
const allowed = (i) => { const near = lines.slice(Math.max(0, i - 80), i + 1).join('\n'); return /OWNER_NTE_COLS|nteParse|ownerUpdateWithNte|owner_nte_changed/.test(near); };
ok(hits.every(allowed), 'NTE_ appears in worker.js only in the owner limit code');
ok(!/NTE_|nteDecision|ownerUpdateWithNte/.test(worker.slice(worker.indexOf('function enrichWO('), worker.indexOf('function stripExternalMoney('))), 'enrichWO / work order views never mention the limit');
const ownerUpdate = /async function ownerUpdateWithNte[\s\S]*?\n\}\n/.exec(worker)[0]; ok(!/Max_Price/.test(ownerUpdate) && !/Max_Price/.test(grab(/function nteDecision\([\s\S]*?\n\}\n/)), 'never mixed with the vendor-side Max_Price');
ok(!/\.catch\(\(\) *=> *\{\}\)|catch *\(_\) *\{\}/.test(ownerUpdate), 'no swallowing catch');
// portals
for (const f of ['vendor.html', 'tenant.html', 'owner.html', 'wo.html']) { let t = ''; try { t = read(f); } catch (e) { continue; } ok(!/NTE_Amount|nte-chip|nteDecision/.test(t), f + ' never shows the limit'); }
// screen
ok(/id="eo-nte"/.test(html) && /NTE_Amount: document\.getElementById\('eo-nte'\)/.test(html), 'owner edit modal has the field and saves it');
ok(/font-size:16px/.test(html.match(/<input[^>]*id="eo-nte"[^>]*>/)[0]), '16px input');
ok(/nteChipHTML\(woId, current\)/.test(html), 'estimate panel shows the chip');
ok(/Owner limit unknown/.test(html) && /approval is not blocked/.test(html), 'fails open and says so');
ok(!/nteDecisionJS[\s\S]{0,400}approveEstimateUI/.test(html), 'Phase 1 does not gate Approve');
console.log('owner-nte: ' + n + ' checks passed');
