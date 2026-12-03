// Buildium link-only "New work order: <address>" notice -> stub WO + admin text (B-103; re-cut of PR #221, Dec 2 2026).
// Runs the REAL intakeEmail / intakeNotice / intakeAnalyze from worker.js against an in-memory sheet. The admin text is
// a recording stub: no text is ever sent. Run: node test/buildium-notice-intake.test.mjs   (SRC=path to test another worker.js)
import fs from 'fs';
const src = fs.readFileSync(process.env.SRC || 'worker.js', 'utf8');
function grab(name, kind = 'function') {
  const needle = kind === 'const' ? ('const ' + name + ' =') : (kind === 'async' ? ('async function ' + name + '(') : ('function ' + name + '('));
  const i = src.indexOf(needle);
  if (i < 0) throw new Error('missing ' + name);
  let d = 0, j = src.indexOf('{', i);
  if (kind === 'const' && src[i + needle.length + 1] !== '{') { j = src.indexOf(';', i); return src.slice(i, j + 1); }
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  return src.slice(i, j + 1) + (kind === 'const' ? ';' : '');
}
let pass = 0, fail = 0;
const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x)); } };

const parts = [
  grab('QB_ADDR_WORDS', 'const'), grab('INTAKE_MAX_BODY', 'const'), grab('INTAKE_TAB', 'const'), grab('INTAKE_COLS', 'const'),
  grab('INTAKE_STUB_DESC', 'const'), grab('INTAKE_STUB_NOTE', 'const'), grab('INTAKE_STUB_REF', 'const'), grab('INTAKE_PAIR_WINDOW_MS', 'const'), grab('INTAKE_WO_DEAD', 'const'), grab('INTAKE_REASON_TEXT', 'const'),
  grab('qbNormAddress'), grab('intakeFlatten'), grab('intakeBetween'), grab('intakeParseContacts'), grab('parseBuildiumEmail'), grab('parseBuildiumNotice'),
  grab('intakeNormLocation'), grab('intakeMatchProperty'), grab('intakeResolveUnit'), grab('intakeMatchTenant'), grab('intakeNear'), grab('intakePairCandidates'),
  grab('intakeAnalyze', 'async'), grab('intakeEmail', 'async'), grab('intakeNotice', 'async'),
];
const factory = new Function('W', parts.join('\n') + '\nconst {fetchTab,fetchTabs,intakeEnsureTab,intakeAppendRow,updateRow,intakeSmsAdmin,intakeTelemetry,ensureColumns,createWorkOrder,updateWOFields,sheetsRequest,triageIntakeSafe,json,normalizePhone,formatUnitLabel,intakeSenderOk}=W;\nreturn { intakeEmail };');

function world(opts = {}) {
  const db = { Properties: [{ ID: '42', Address: '525 S Catherine St', City: 'Baltimore', Type: 'house', Active: 'TRUE' }, { ID: '9', Address: '10 Main St', City: 'Baltimore', Type: 'multi', Unit_Count: '2', Active: 'TRUE' }],
    Units: [{ ID: '7', Property_ID: '42', Unit_Label: '1', Active: 'TRUE' }, { ID: '91', Property_ID: '9', Unit_Label: 'A' }, { ID: '92', Property_ID: '9', Unit_Label: 'B' }],
    Tenants: [], Work_Orders: [], Intake_Queue: [] };
  const log = { sms: [], triage: [], tel: [], created: [] };
  let nextWO = 1000, nextQ = 1;
  const W = {
    fetchTab: async (_e, tab) => db[tab].map(r => ({ ...r })),
    fetchTabs: async (_e, tabs) => tabs.map(x => db[x].map(r => ({ ...r }))),
    intakeEnsureTab: async () => {}, ensureColumns: async () => {},
    intakeAppendRow: async (_e, row) => { const id = String(nextQ++); db.Intake_Queue.push({ ID: id, ...row }); return id; },
    updateRow: async (_e, tab, id, f) => { const r = db[tab].find(x => String(x.ID) === String(id)); if (!r) return { status: 404 }; Object.assign(r, f); return { status: 200 }; },
    updateWOFields: async (_e, id, f) => { if (opts.dropWrites) return; Object.assign(db.Work_Orders.find(x => x.ID === id), f); },
    createWorkOrder: async (_e, b) => { const id = 'WO-' + (nextWO++); db.Work_Orders.push({ ID: id, Status: 'New', Priority: b.priority, Description: b.description, Owner_WO_Ref: b.owner_wo_ref, Notes: b.notes, Property_ID: b.property_id, Unit_ID: b.unit_id, WO_Contact_Name: '', Tenant_ID: '' }); log.created.push(b); return { status: 200, json: async () => ({ success: true, id }) }; },
    sheetsRequest: async () => { const cols = ['ID', 'Owner_WO_Ref', 'Source', 'Intake_Message_ID', 'Description', 'Notes', 'WO_Contact_Name', 'Tenant_ID']; return { values: [cols, ...db.Work_Orders.map(w => cols.map(c => w[c] || ''))] }; },
    intakeSmsAdmin: async (_e, message, woId) => { log.sms.push({ message, woId }); return opts.smsStatus || 'sent'; },   // recording stub: nothing is ever sent
    intakeTelemetry: async (_e, _t, ok, notes) => { log.tel.push({ ok, notes }); return true; },
    triageIntakeSafe: async (_e, id, wo) => { log.triage.push({ id, wo }); return {}; },
    json: (o, s = 200) => ({ status: s, body: o, json: async () => o }),
    normalizePhone: s => s, formatUnitLabel: s => 'Unit ' + s, intakeSenderOk: () => true,
  };
  return { db, log, run: factory(W).intakeEmail };
}

const URL1 = 'https://mark91.managebuilding.com/vendor/requests/12bdb3ae-633a-4374-977c-753bcf70f13b?token=%24B1%24SECRETTOKEN';
const noticeBody = (link = URL1) => 'Phoenix Estate Rentals, LLC\n\nYou have a new work order from Phoenix Estate Rentals, LLC for 525 South Catherine Street.\n\nReview the details in the link below.\n' + (link ? '\nBUILDIUM_LINK: ' + link : '');
const nBody = (id, o = {}) => ({ subject: 'New work order: ' + (o.addr || '525 South Catherine Street'), body: noticeBody(o.link), from: 'donotreply@managebuilding.com', message_id: id, received_at: o.at || '2026-10-12T18:14:52.000Z' });
const DETAIL = '| # Work order from Phoenix Estate Rentals, LLC | 10/12/2026 2:15 PM |\n| # Work order #967927-1: Kitchen faucet leaking |\n| Location 525 South Catherine Street - 1 Baltimore, MD 21231 |\n| Job description Faucet drips all day |';
const dBody = (id, at = '2026-10-12T18:14:58.000Z') => ({ subject: 'Phoenix Estate Rentals, LLC: Work order 967927', body: DETAIL, from: 'donotreply@managebuilding.com', message_id: id, received_at: at });

// 1. a lone notice -> one stub, one text with the link, no wo_id (so the tokenised link never reaches WO_Audit), no triage
{
  const w = world(); const r = await w.run({}, nBody('m1'));
  t('notice: success + created stub', r.body.success && r.body.created && r.body.stub && r.body.link_found, r.body);
  t('notice: exactly one WO, Owner_WO_Ref pending', w.db.Work_Orders.length === 1 && w.db.Work_Orders[0].Owner_WO_Ref === 'Buildium (number pending)');
  t('notice: stub Source stamped "Buildium notice"', w.db.Work_Orders[0].Source === 'Buildium notice' && w.db.Work_Orders[0].Intake_Message_ID === 'm1');
  t('notice: one admin text, carries the link, has NO wo_id', w.log.sms.length === 1 && w.log.sms[0].message.includes(URL1) && w.log.sms[0].woId === '', w.log.sms);
  t('notice: stub is not triaged (boilerplate words)', w.log.triage.length === 0 && !w.log.created[0].__triage);
  t('notice: queue row Kind=notice, token redacted in stored body', w.db.Intake_Queue[0].Kind === 'notice' && !w.db.Intake_Queue[0].Raw_Body.includes('SECRETTOKEN') && !w.db.Intake_Queue[0].Parsed_JSON.includes('SECRETTOKEN'));
}
// 2. notice, then the detailed email 6s later -> fills the stub, no twin, triage on the real words, "details arrived" text
{
  const w = world(); await w.run({}, nBody('m1')); const r = await w.run({}, dBody('d1'));
  t('detail after notice: filled the stub, did not create', r.body.success && r.body.filled_stub === true && r.body.created === false && r.body.wo_id === 'WO-1000', r.body);
  t('detail after notice: still ONE work order, now carrying the Buildium ref + real description', w.db.Work_Orders.length === 1 && w.db.Work_Orders[0].Owner_WO_Ref === 'Buildium #967927-1' && w.db.Work_Orders[0].Description.startsWith('Kitchen faucet leaking'), w.db.Work_Orders);
  t('detail after notice: triage ran once on the real description', w.log.triage.length === 1 && w.log.triage[0].id === 'WO-1000' && /Kitchen faucet/.test(w.log.triage[0].wo.description), w.log.triage);
  t('detail after notice: rows paired both ways', w.db.Intake_Queue[0].Pair_ID === '2' && w.db.Intake_Queue[1].Pair_ID === '1', w.db.Intake_Queue.map(q => q.Pair_ID));
  t('detail after notice: second text is the "details arrived" one with a wo_id', w.log.sms.length === 2 && /Details arrived/.test(w.log.sms[1].message) && w.log.sms[1].woId === 'WO-1000');
}
// 3. detailed email first, then the notice -> notice is Covered: no stub, one info text
{
  const w = world(); await w.run({}, dBody('d1')); const before = w.db.Work_Orders.length;
  const r = await w.run({}, nBody('m1', { at: '2026-10-12T18:15:20.000Z' }));
  t('notice after detail: covered, no new WO', r.body.covered === true && w.db.Work_Orders.length === before && before === 1, r.body);
  t('notice after detail: row Status Covered, text has no wo_id', w.db.Intake_Queue[1].Status === 'Covered' && w.log.sms[1].woId === '');
  t('detail-first path still triages (queue #142 unchanged)', w.log.created[0].__triage === true);
}
// 4. the same request re-sent as a new email id dedupes on the GUID
{
  const w = world(); await w.run({}, nBody('m1')); const r = await w.run({}, nBody('m2'));
  t('re-sent notice (same request GUID) is a duplicate, no 2nd WO, no 2nd text', r.body.duplicate === true && w.db.Work_Orders.length === 1 && w.log.sms.length === 1, r.body);
}
// 5. two notices for different jobs on one property are NOT merged; each detail pairs 1:1
{
  const w = world(); await w.run({}, nBody('m1')); await w.run({}, nBody('m2', { link: URL1.replace('12bdb3ae', '99999999'), at: '2026-10-12T18:14:55.000Z' }));
  t('two different requests make two stubs', w.db.Work_Orders.length === 2);
  await w.run({}, dBody('d1'));
  t('first detail fills only the OLDEST stub', w.db.Work_Orders[0].Owner_WO_Ref === 'Buildium #967927-1' && w.db.Work_Orders[1].Owner_WO_Ref === 'Buildium (number pending)', w.db.Work_Orders.map(x => x.Owner_WO_Ref));
}
// 6. window miss: a detail 40 min later is its own WO, never fills the stub
{
  const w = world(); await w.run({}, nBody('m1')); await w.run({}, dBody('d1', '2026-10-12T18:55:00.000Z'));
  t('detail outside the 3 minute window creates its own WO', w.db.Work_Orders.length === 2 && w.db.Work_Orders[0].Owner_WO_Ref === 'Buildium (number pending)');
}
// 7. parks: unknown address, multi-unit property -> no WO, one alert text (with link), queue row Parked
for (const [label, addr] of [['unknown property', '1 Nowhere Rd'], ['multi-unit (no unit in a notice)', '10 Main St']]) {
  const w = world(); const r = await w.run({}, nBody('p1', { addr }));
  t('park: ' + label + ' -> no WO, parked row, alert text with link', r.body.parked === true && w.db.Work_Orders.length === 0 && w.db.Intake_Queue[0].Status === 'Parked' && w.log.sms.length === 1 && w.log.sms[0].message.includes(URL1) && w.log.tel[0].ok === false, r.body);
}
// 8. no link in the email: stub is still made and the response says so (Apps Script then emails Brett)
{
  const w = world(); const r = await w.run({}, nBody('m1', { link: '' }));
  t('no link: stub created, link_found false, text tells Brett to open the email', r.body.created && r.body.link_found === false && /open the Buildium email/.test(w.log.sms[0].message), r.body);
}
// 9. a failed text is reported (sms_sent false + failure telemetry), never swallowed; the stub still exists
{
  const w = world({ smsStatus: 'FAILED: Config admin_phone not set' }); const r = await w.run({}, nBody('m1'));
  t('failed text: sms_sent false, status passed through, telemetry Success=FALSE', r.body.created && r.body.sms_sent === false && /FAILED/.test(r.body.sms_status) && w.log.tel[0].ok === false, r.body);
}
// 10. a write that does not land throws -> 500 + an Error row, no text claiming success
{
  const w2 = world({ dropWrites: true });   // the provenance write silently does nothing
  const r = await w2.run({}, nBody('m1'));
  t('unverified stub write: 500, stage verify, Error queue row, no success text', r.status === 500 && r.body.stage === 'verify' && w2.db.Intake_Queue.some(q => q.Status === 'Error') && !w2.log.sms.some(x => /Hub WO/.test(x.message)), { s: r.status, b: r.body });
}
// 11. wiring that is not a pure function
const gs = fs.readFileSync('apps-script/buildium-intake/BuildiumIntake.gs', 'utf8');
t('Apps Script no longer filters the notice out of its Gmail search', !/-subject:"New work order"/.test(gs) && /isNotice_\(/.test(gs));
t('Apps Script appends the Buildium link for notices', /BUILDIUM_LINK: /.test(gs));
t('Intake_Queue columns include Kind and Pair_ID (so a pairing is never lost)', /INTAKE_COLS = \[[^\]]*'Kind','Pair_ID'\]/.test(src));
t('HUB_TEST_TOKEN guard covers notices (a notice may only make a stub on a TEST- property)', /async function intakeNoticeTestGuard/.test(src) && (src.match(/intakeNoticeTestGuard\(env/g) || []).length >= 2);
t('retry refuses a Covered row as well as a Created one', /row\.Status === 'Created' \|\| row\.Status === 'Covered'/.test(src));
console.log(`buildium-notice-intake: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
