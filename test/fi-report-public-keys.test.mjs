// Queue #396 (Dec 2026): the PUBLIC field-inspection report answer (GET /fi/report?r=<token>) returns a named allow-list for the report header,
// never client_email, report_token or internal ids. This file lists the EXACT keys of the public answer, so a new column or a new field cannot go public by default.
// Runs the REAL FI block from worker.js against the in-memory fake (test/_fi-world.mjs).
import fs from 'fs';
import { world } from './_fi-world.mjs';
let pass = 0, fail = 0;
const t = (n, c, got) => { if (c) pass++; else { fail++; console.log('FAIL:', n, got !== undefined ? 'got ' + JSON.stringify(got).slice(0, 400) : ''); } };

const HEADER_KEYS = ['address', 'date', 'inspector', 'issue_count', 'client_name', 'owner_name', 'photo_count', 'published_at', 'status', 'type'].sort();
const TOP_KEYS = ['ok', 'preview', 'inspection', 'doc', 'brand', 'brand_fallback', 'wo_number', 'wo_lookup_failed', 'photo_ids', 'photo_full', 'rollup'].sort();
const PLANTED_EMAIL = 'partner.staff.planted@example-partner.test';
const anon = { headers: { get: () => '' } }, adm = { headers: { get: k => (k === 'X-Auth-Token' ? 'sek' : '') } };
const mkDoc = () => ({ v: 1, property: { id: '12', address: '122 S Gilmor St, Baltimore, MD 21223' }, owner: { id: 'O1', name: 'Premier Property Management LLC' }, overall: { condition: 'fair', notes: 'ok' },
  areas: [{ id: 'a1', name: 'Kitchen', condition: 'poor', issues: [{ id: 'i1', title: 'Leak under sink', trade: 'plumbing', severity: 'urgent', recommended_fix: 'Replace trap' }] }] });

{
  const w = world(), ID = 'fi_test_0396';
  let r = await w.fiSave(w.env, { id: ID, base_rev: 0, doc: mkDoc(), meta: { client_name: 'Pat Partner', client_email: PLANTED_EMAIL, inspector: 'Brett', inspection_date: '2026-12-01' } });
  t('save ok', r.status === 200 && r.body.ok, r);
  const tok = r.body.report_token;
  const p = await w.fiPublish(w.env, { id: ID, rev: r.body.rev, ack_warnings: true });
  t('publish ok', p.status === 200, p);
  // plant a value in a column nobody lists on the public answer (a future column would look like this)
  const row = w.h.tabs.FI_Inspections.rows[0], hd = w.h.tabs.FI_Inspections.headers;
  t('the planted email really is in the sheet row', row[hd.indexOf('Client_Email')] === PLANTED_EMAIL, row);
  const url = new URL('https://x/fi/report?r=' + tok);
  for (const [who, req] of [['anonymous', anon], ['admin preview', adm]]) {
    const rep = await w.fiReport(w.env, req, url);
    t(who + ': report ok', rep.status === 200 && rep.body.ok === true, rep);
    t(who + ': header has EXACTLY the allow-listed keys', JSON.stringify(Object.keys(rep.body.inspection).sort()) === JSON.stringify(HEADER_KEYS), Object.keys(rep.body.inspection).sort());
    t(who + ': top-level answer has exactly the known keys', JSON.stringify(Object.keys(rep.body).sort()) === JSON.stringify(TOP_KEYS), Object.keys(rep.body).sort());
    for (const k of ['client_email', 'report_token', 'brand_id', 'property_id', 'id', 'updated_at', 'rev', 'published_rev']) t(who + ': header has no ' + k, !(k in rep.body.inspection), rep.body.inspection);
    const json = JSON.stringify(rep.body);
    t(who + ': the partner email value appears nowhere in the answer', !json.includes(PLANTED_EMAIL) && !/example-partner/.test(json));
    t(who + ': the report token is not echoed back', !json.includes(tok));
    // the fields the public pages print are still there and correct (inspection-report.html, inspection-photos.html)
    const h = rep.body.inspection;
    t(who + ': page fields intact (client name, inspector, date, owner, address, status)', h.client_name === 'Pat Partner' && h.inspector === 'Brett' && h.date === '2026-12-01' && h.owner_name === '' + h.owner_name && h.address && h.status === 'published', h);
    // doc tripwire (Phase 1 does not allow-list the doc; it proves the known internal parts stay out)
    for (const k of ['booking', 'dictation_log', 'voice_notes', 'photo_meta', 'wo_groups']) t(who + ': doc has no ' + k, !(k in rep.body.doc));
    for (const a of rep.body.doc.areas || []) for (const i of a.issues || []) for (const k of ['wo_id', 'wo_group', 'flag_send', 'sent']) t(who + ': issue has no ' + k, !(k in i), i);
  }
  // the ADMIN single read keeps the full header on purpose (so nobody "fixes" the wrong function later)
  const g = await w.fiGetInspection(w.env, new URL('https://x/fi/inspection?id=' + ID));
  t('admin single read still includes client_email and report_token', g.body.inspection.client_email === PLANTED_EMAIL && g.body.inspection.report_token === tok, g.body.inspection);
  const l = await w.fiList(w.env);
  t('admin list still includes client_email', l.body.inspections.length === 1 && l.body.inspections[0].client_email === PLANTED_EMAIL, l.body.inspections);
}
// The allow-list function exists exactly once and the public route uses it, not the admin header.
{
  const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
  t('fiReport returns fiReportHeaderOut', /async function fiReport\(env, request, url\)[\s\S]*?inspection: fiReportHeaderOut\(insp\.o\)/.test(src));
  t('fiReport no longer returns the admin header', !/inspection: Object\.assign\(fiInspHeaderOut\(insp\.o\)/.test(src));
}
console.log('fi-report-public-keys: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
