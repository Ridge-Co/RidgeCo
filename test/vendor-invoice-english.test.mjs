// Vendor invoice text in English (Dec 20 2026, Brett: WO-1308 Oscar Padilla — Spanish "what I did" reached the invoice).
// Real worker.js / page functions extracted and run against stubs; the WO-1308 rows are the real production text.
import fs from 'fs';
import assert from 'node:assert';
import { aiCreditGuardPrelude } from './_ai-credit-guard.mjs';
globalThis.parseJsonCell = globalThis.parseJsonCell || ((c, fb) => { if (c === undefined || c === null || String(c).trim() === '') return fb; try { return JSON.parse(c); } catch (e) { return fb; } });
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const vhtml = fs.readFileSync(new URL('../vendor.html', import.meta.url), 'utf8');
const vinv = fs.readFileSync(new URL('../vendor-invoice.js', import.meta.url), 'utf8');
const hinv = fs.readFileSync(new URL('../hub-invoice-v2.js', import.meta.url), 'utf8');
function grabFrom(text, name) {
  let i = text.indexOf('function ' + name + '(');
  if (i < 0) throw new Error('missing ' + name);
  if (text.slice(i - 6, i) === 'async ') i -= 6;
  let d = 0, j = text.indexOf('{', text.indexOf(')', i));
  for (; j < text.length; j++) { if (text[j] === '{') d++; else if (text[j] === '}') { d--; if (!d) break; } }
  return text.slice(i, j + 1);
}
const grab = n => grabFrom(src, n);
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };

const ES1 = 'Cabio de toilet chekeo de todo filtro general y desugue que no aiga nada entapiado';
const ES2 = 'Cambio de toilet y chequeo de todo general filtros y desagues';
const DICT = {
  [ES1]: 'Replaced toilet; checked all filters and drains to make sure nothing is clogged',
  [ES2]: 'Replaced toilet and general check of all filters and drains',
  [ES1 + '\n' + ES2]: 'Replaced toilet; checked all filters and drains to make sure nothing is clogged\nReplaced toilet and general check of all filters and drains',
  'Pintar la sala': 'Paint the living room',
  'Arreglé la trampa en Y': 'Fixed Y-trap',
  'Cambié la llave para José': "Replaced faucet in José's unit",
};
let calls = [], mode = 'ok';
globalThis.fetch = async (url, init) => {
  const body = JSON.parse(init.body);
  calls.push(body);
  if (mode === 'throw') throw new Error('down');
  if (mode === 'echo') { const p = body.messages[0].content; return { json: async () => ({ content: [{ text: p.slice(p.indexOf('[')) }] }) }; }
  const prompt = body.messages[0].content;
  const arr = JSON.parse(prompt.slice(prompt.indexOf('[')));
  return { json: async () => ({ content: [{ text: JSON.stringify(arr.map(t => DICT[t] || t)) }] }) };
};
let writes = [], softs = [], writeFails = false;
globalThis.updateRowVerified = async (env, tab, id, fields) => { if (writeFails) throw new Error('quota'); writes.push({ tab, id, fields }); };
globalThis.softFail = async (env, where, err, opts) => { softs.push({ where, msg: String(err && err.message), opts }); };

const H = new Function(
  aiCreditGuardPrelude() + ['plausiblyNonEnglish', 'englishOnly', 'translateBatchToEnglish', 'vendorOriginalText', 'tagSpanishEnglish', 'englishForInvoiceTexts',
    'invoiceTextEnglishOnWrite', 'invoiceTextEnglishForWO', 'invoiceInputsEnglish', 'invoiceEnglishWarnings', 'findRecentDuplicate', 'isTrueish', 'laborEntryText', 'looksLikeAccessDetail',
    'sanitizeCustomerText', 'parseChecklistItems', 'clPastTense', 'checklistItemPastTense', 'workDoneFromChecklist', 'workDoneBlock', 'buildLaborDescription'].map(grab).join('\n') +
  '\nreturn { plausiblyNonEnglish, englishOnly, vendorOriginalText, englishForInvoiceTexts, invoiceTextEnglishOnWrite, invoiceTextEnglishForWO, invoiceInputsEnglish, invoiceEnglishWarnings, findRecentDuplicate, buildLaborDescription };'
)();
const env = { ANTHROPIC_API_KEY: 'k' };
const reset = () => { calls = []; writes = []; softs = []; mode = 'ok'; writeFails = false; H.englishForInvoiceTexts._cache = null; };
globalThis.json = (o, status) => ({ status: status || 200, body: o });
let TABS = {};
globalThis.fetchTabs = async (e, names) => names.map(n => TABS[n] || []);
globalThis.fetchTab = async (e, n) => TABS[n] || [];

// ── detection ──
{
  ok(H.plausiblyNonEnglish(ES1) && H.plausiblyNonEnglish(ES2), 'WO-1308 misspelled Spanish reads as Spanish');
  ok(!H.plausiblyNonEnglish('Replaced toilet and checked drains'), 'English is not sent for translation');
  ok(!H.plausiblyNonEnglish('Revised the todo list, nothing new'), 'everyday English words are not on the list');
}

// ── on write ──
{
  reset();
  const b = await H.invoiceTextEnglishOnWrite(env, '/time-entry/add', { wo_id: 'WO-1308', invoice_description: ES1, notes: 'nota privada de algo' });
  ok(b.invoice_description === '[ES] ' + ES1 + '\n[EN] ' + DICT[ES1], 'time entry: Spanish saved with English beside it');
  ok(b.notes === 'nota privada de algo', 'private notes are not touched');
  ok(calls.length === 1 && calls[0].temperature === 0, 'one model call, temperature 0');
  ok(H.englishOnly(b.invoice_description) === DICT[ES1], 'invoice builders read the English half');
  const again = await H.invoiceTextEnglishOnWrite(env, '/time-entry/add', { invoice_description: ES1 });
  ok(again.invoice_description === b.invoice_description && calls.length === 1, 'double tap: same stored text, no second call');

  reset();
  const eng = await H.invoiceTextEnglishOnWrite(env, '/vendor-bill/add', { Invoice_Description: 'Replaced toilet', Truck_Desc: 'wax ring' });
  ok(eng.Invoice_Description === 'Replaced toilet' && eng.Truck_Desc === 'wax ring' && calls.length === 0, 'English bill: unchanged, no cost');

  reset();
  const edit = await H.invoiceTextEnglishOnWrite(env, '/vendor-bill/replace', { Invoice_Description: '[ES] Pintar la sala\n[EN] old english' });
  ok(edit.Invoice_Description === '[ES] Pintar la sala\n[EN] Paint the living room', 'an edit of tagged text starts from the vendor\'s words (never double-tagged)');
  reset();
  const lone = await H.invoiceTextEnglishOnWrite(env, '/vendor-bill/replace', { Invoice_Description: '[ES] Pintar la sala' });
  ok(lone.Invoice_Description === '[ES] Pintar la sala\n[EN] Paint the living room', 'a stray "[ES]" with the [EN] line deleted is not doubled');

  reset(); mode = 'throw';
  const failed = await H.invoiceTextEnglishOnWrite(env, '/vendor-bill/add', { Invoice_Description: ES2 });
  ok(failed.Invoice_Description === ES2, 'translation down: the vendor\'s text is still saved');
  ok(softs.length === 1 && softs[0].opts.severity === 'P2', 'translation down: reported to the failure ledger');

  reset(); mode = 'echo';
  const echoed = await H.invoiceTextEnglishOnWrite(env, '/vendor-bill/add', { Invoice_Description: ES2 });
  ok(echoed.Invoice_Description === ES2 && softs.length === 1 && !H.englishForInvoiceTexts._cache.size, 'model echoes Spanish: counted as a miss, reported, never cached');

  reset();
  const short = await H.invoiceTextEnglishOnWrite(env, '/vendor-bill/add', { Invoice_Description: 'Arreglé la trampa en Y', Truck_Desc: 'Cambié la llave para José' });
  ok(short.Invoice_Description.endsWith('[EN] Fixed Y-trap') && short.Truck_Desc.endsWith("[EN] Replaced faucet in José's unit") && softs.length === 0, 'short English and accented names in the answer are accepted (not counted as Spanish)');

  reset();
  const other = await H.invoiceTextEnglishOnWrite(env, '/status', { note: ES1 });
  ok(other.note === ES1 && calls.length === 0, 'other routes are untouched');
}

// ── duplicate guard compares the vendor's own words ──
{
  const now = new Date().toISOString();
  TABS = { Time_Entries: [{ ID: '1', WO_ID: 'W', Active: 'TRUE', Created_Date: now, Invoice_Description: '[ES] ' + ES1 + '\n[EN] some English' }] };
  ok(!!(await H.findRecentDuplicate(env, 'Time_Entries', { WO_ID: 'W', Invoice_Description: '[ES] ' + ES1 + '\n[EN] other English' }, 30)), 'double tap with a different translation is still a duplicate');
  ok(!!(await H.findRecentDuplicate(env, 'Time_Entries', { WO_ID: 'W', Invoice_Description: ES1 }, 30)), 'one tap translated, one not: still a duplicate');
  ok(!(await H.findRecentDuplicate(env, 'Time_Entries', { WO_ID: 'W', Invoice_Description: ES2 }, 30)), 'different words are not a duplicate');
}

// ── the WO-1308 line: English, no repeats (real separate translations, not a hand-made join) ──
{
  reset();
  const bill = { ID: '159', Invoice_Description: ES1 + '\n' + ES2 };
  const ents = [
    { ID: '90', Bill_ID: '159', Active: 'TRUE', Role: 'vendor', Start_DateTime: '2026-12-18T13:00', Invoice_Description: ES1 },
    { ID: '91', Bill_ID: '159', Active: 'TRUE', Role: 'vendor', Start_DateTime: '', Created_Date: '2026-12-19T03:46:57Z', Invoice_Description: ES2 },
    { ID: '95', Bill_ID: '200', Active: 'TRUE', Role: 'vendor', Invoice_Description: 'Pintar la sala' },
  ];
  const r = await H.invoiceInputsEnglish(env, bill, ents, { persist: true, receipts: [{ ID: 'r1', Amount: 5, Description: 'Codo de cobre para el bano' }] });
  const d = H.buildLaborDescription(r.billRow, r.timeEntries, { Checklist: '' });
  ok(d === DICT[ES1 + '\n' + ES2], 'WO-1308 labor line is the English description, once (visits already in it are not repeated)');
  ok(!H.plausiblyNonEnglish(d), 'no Spanish on the line');
  ok(writes.length === 3 && writes.every(w => w.fields[Object.keys(w.fields)[0]].startsWith('[ES] ')) && !writes.some(w => w.id === '95'), 'persist: bill 159 and entries 90/91 saved as [ES]/[EN]; an entry of another bill is not written');
  ok(r.receipts[0].Description !== 'Codo de cobre para el bano' || r.missed === 1, 'Brett\'s own receipts are translated or counted as a miss');
  // same rows after they were saved tagged
  const tagged = H.buildLaborDescription({ ID: '159', Invoice_Description: '[ES] ' + ES1 + '\n' + ES2 + '\n[EN] ' + DICT[ES1 + '\n' + ES2] },
    [{ Bill_ID: '159', Active: 'TRUE', Start_DateTime: '2026-12-18T13:00', Invoice_Description: '[ES] ' + ES1 + '\n[EN] ' + DICT[ES1] }], {});
  ok(tagged === DICT[ES1 + '\n' + ES2], 'tagged rows: same single English line');
  const d2 = H.buildLaborDescription({ ID: '7', Invoice_Description: 'Replaced toilet and hung the bathroom door' }, [{ Bill_ID: '7', Active: 'TRUE', Start_DateTime: '2026-12-01T09:00', Invoice_Description: 'Replaced toilet' }], {});
  ok(d2 === 'Replaced toilet and hung the bathroom door; 2026-12-01 — Replaced toilet', 'a short visit that is only part of a line still prints');

  reset();
  await H.invoiceInputsEnglish(env, { ID: '1', Invoice_Description: ES1 }, [], {});
  ok(writes.length === 0, 'without persist (drift sweep / repair) nothing is written');
  reset(); writeFails = true;
  const r3 = await H.invoiceInputsEnglish(env, { ID: '1', Invoice_Description: ES1 }, [], { persist: true });
  ok(r3.billRow.Invoice_Description === DICT[ES1] && softs.some(s => s.where === 'invoiceInputsEnglish:persist'), 'save failed: invoice still English, failure reported');
  reset(); mode = 'throw';
  const r4 = await H.invoiceInputsEnglish(env, { ID: '1', Invoice_Description: ES1 }, [], { persist: true });
  const w4 = []; H.invoiceEnglishWarnings(r4, w4);
  ok(r4.missed === 1 && r4.billRow.Invoice_Description === ES1 && w4.length === 1 && w4[0].startsWith('⚠'), 'translation down: the preview says so before anything is sent');
  const w5 = []; H.invoiceEnglishWarnings({ missed: 0, persisted: 2 }, w5);
  ok(w5.length === 1 && w5[0].startsWith('🌐'), 'preview says what it translated');
}

// ── /invoice-text/english (the builder calls it when a job opens) ──
{
  reset();
  TABS = {
    Vendor_Bills: [{ ID: '159', WO_ID: 'WO-1308', Active: 'TRUE', Invoice_Description: ES1 + '\n' + ES2, Truck_Desc: '' }, { ID: '150', WO_ID: 'WO-1308', Active: 'TRUE', Invoice_Description: 'Pintar la sala' }],
    Time_Entries: [{ ID: '90', WO_ID: 'WO-1308', Active: 'TRUE', Bill_ID: '159', Invoice_Description: ES1 }, { ID: '91', WO_ID: 'WO-1308', Active: 'TRUE', Bill_ID: '159', Invoice_Description: '[ES] ' + ES2 + '\n[EN] x' }, { ID: '80', WO_ID: 'WO-1308', Active: 'FALSE', Invoice_Description: ES2 }],
    Invoice_Review: [{ ID: '9', WO_ID: 'WO-1308', Bill_ID: '150', QB_Invoice_ID: '777', Active: 'TRUE' }],
  };
  const res = await H.invoiceTextEnglishForWO(env, { wo_id: 'WO-1308' });
  ok(res.body.ok && res.body.translated === 2, 'translates the unsent bill and its untagged entry');
  ok(!writes.some(w => w.id === '150') && !writes.some(w => w.id === '80') && !writes.some(w => w.id === '91'), 'leaves the sent bill, voided entries and already-tagged text alone');
  reset(); mode = 'throw';
  const bad = await H.invoiceTextEnglishForWO(env, { wo_id: 'WO-1308' });
  ok(!bad.body.ok && bad.body.failed === 2 && /could not be translated/.test(bad.body.error) && softs.length === 1, 'translation down: says so and reports it');
  ok((await H.invoiceTextEnglishForWO(env, {})).status === 400, 'wo_id required');
}

// ── wiring ──
{
  ok(/path === '\/time-entry\/add'\)\s+return await addTimeEntry\(env, await invoiceTextEnglishOnWrite\(env, path, body\)\)/.test(src), 'route /time-entry/add translates first');
  ok(/path === '\/vendor-bill\/add'\)\s+return await addVendorBill\(env, await invoiceTextEnglishOnWrite\(env, path, body\)\)/.test(src), 'route /vendor-bill/add translates first');
  ok(/path === '\/vendor-bill\/replace'\)\s+return await invoiceV2Replace\(env, await invoiceTextEnglishOnWrite\(env, path, body\)\)/.test(src), 'route /vendor-bill/replace translates first');
  ok(/path === '\/invoice-text\/english'\)\s+return await invoiceTextEnglishForWO\(env, body\)/.test(src) && /path === '\/invoice-text\/english'\) return !!_b\.wo_id && await isTestWO/.test(src), 'admin route + staging only on TEST- work orders');
  const send = grab('qbSendInvoice');
  ok(send.includes('invoiceInputsEnglish(env, billRow, woTimeEntries, { persist: true, receipts: ownReceipts })') && send.includes('_inEn.receipts, _inEn.timeEntries'), 'single send/preview: English saved, own receipts translated');
  ok(send.indexOf('invoiceEnglishWarnings(_inEn, warnings)') > 0 && send.indexOf('qbApi(') > send.indexOf('invoiceEnglishWarnings('), 'single send: the warning is in the preview, before QuickBooks');
  const comb = grab('qbSendCombinedInvoice');
  ok(comb.includes("invoiceEnglishWarnings(_inEn, warnings, 'Bill '") && (comb.match(/_inEn\.receipts, _inEn\.timeEntries/g) || []).length === 2, 'combined send: same');
  ok(grab('qbSendStandaloneInvoice').includes("englishOnly(billRow.Invoice_Description || '')"), 'standalone bill invoice reads the English half');
  ok(!/persist/.test(grab('qbRepairInvoice')), 'repair path never writes rows');
}

// ── pages ──
{
  ok(/fetch\(WORKER \+ '\/vendor-bill\/add'/.test(vhtml), 'old (pinned) bill window still submits through /vendor-bill/add, which starts again from the [ES] half');
  const own = new Function(grabFrom(vinv, 'ownText') + '; return ownText;')();
  ok(own('[ES] a b\n[EN] x') === 'a b' && own('plain') === 'plain' && own(undefined) === '', 'vendor-invoice.js ownText');
  ok(vinv.includes('what: ownText(e.Invoice_Description)') && vinv.includes('description: editing ? ownText(editing.Invoice_Description)') && vinv.includes('desc: editing ? ownText(editing.Truck_Desc)'), 'v2 Job Log, invoice edit and truck stock show the vendor\'s words');
  ok(html.includes("var invDesc = renderVendorText(e.Invoice_Description || '');"), 'Hub time list: English first, original under it');
  ok(hinv.includes('window.renderVendorText(bill.Invoice_Description)') && hinv.includes('englishHalf('), 'Hub v2 review card shows English');
  ok(grabFrom(html, 'loadVendorBillForInvoice').includes('invEnsureEnglish(k, woId)') && grabFrom(html, 'invEnsureEnglish').includes("api('POST', '/invoice-text/english'"), 'invoice builder asks for English when a job opens');
  const memo = new Function('safeArray', 'enOnly', grabFrom(html, 'invComposeMemo') + '; return invComposeMemo;')(a => Array.isArray(a) ? a : [], s => { const t = String(s == null ? '' : s), m = t.match(/\[EN\]\s*([\s\S]*)$/); return (m && m[1].trim()) ? m[1].trim() : t.replace(/^\[ES\]\s*/, ''); });
  const m1 = memo('159', [{ Billed_Bill_ID: '159', Active: 'TRUE', Start_DateTime: '2026-12-18T13:00', Invoice_Description: '[ES] ' + ES1 + '\n[EN] ' + DICT[ES1] }], { Invoice_Description: '[ES] ' + ES1 + '\n' + ES2 + '\n[EN] ' + DICT[ES1 + '\n' + ES2] }, {});
  ok(m1 === DICT[ES1 + '\n' + ES2], 'Hub memo box: English, no repeated sentences');
}
console.log('vendor-invoice-english: ' + n + '/' + n + ' passing');
