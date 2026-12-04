// Queue #56 (Dec 3 2026): the daily digest and the weekly review email are real, and "switched on but not sent" is a loud failure.
// Extract-and-stub style (like selftest-slice.test.mjs). Run: node test/digest-email.test.mjs   (SRC=path/to/worker.js to test another copy)
import fs from 'fs';
const src = fs.readFileSync(process.env.SRC || new URL('../worker.js', import.meta.url), 'utf8');
function grab(name, isAsync) {
  const i = src.indexOf((isAsync ? 'async ' : '') + 'function ' + name + '(');
  if (i < 0) throw new Error('missing ' + name);
  let d = 0, j = src.indexOf('{', src.indexOf(')', i));
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  return src.slice(i, j + 1);
}
function constLine(name) { const m = src.match(new RegExp('^const ' + name + ' = .*$', 'm')); if (!m) throw new Error('missing const ' + name); return m[0]; }
let pass = 0, fail = 0;
const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x)); } };

const make = new Function('S',
  'const { gmailSendEmail, fetchConfig, sendSMS, logTelemetry, buildDigest } = S; const env = {};\n' +
  "const FAIL_OPEN = ['open', 'acknowledged'];\n" + 'function failSevRank(s) { return s === \'P0\' ? 0 : s === \'P1\' ? 1 : 2; }\n' +
  constLine('DIGEST_SELFTEST_STALE_MS') + '\n' + constLine('DIGEST_ATTENTION_TOP') + '\n' + constLine('DIGEST_LINE_MAX') + '\n' +
  grab('_escHtml') + '\n' + grab('schedErrText') + '\n' + grab('digestSmsOk') + '\n' + grab('deliverDigestEmail', true) + '\n' +
  grab('deliverDigest', true) + '\n' + grab('deliverReview', true) + '\n' + grab('schedRunDailyDigest', true) + '\n' +
  grab('digestSelftestLines') + '\n' + grab('digestAttentionLines') + '\n' + grab('formatDigestText') + '\n' +
  'function quotaDigestLine(){return "";}\n' +
  'return { deliverDigestEmail, deliverDigest, deliverReview, schedRunDailyDigest, digestSelftestLines, digestAttentionLines, formatDigestText };');

function rig(cfg, gmail, extra) {
  const calls = { gmail: [], sms: 0 };
  const S = make(Object.assign({
    gmailSendEmail: async (e, a) => { calls.gmail.push(a); if (gmail instanceof Error) throw gmail; return gmail; },
    fetchConfig: async () => cfg,
    sendSMS: async () => { calls.sms++; return { ok: true }; },
    logTelemetry: async () => {},
    buildDigest: async () => D,
  }, extra || {}));
  return { S, calls };
}
const ON = { digest_enabled: 'TRUE', digest_email_enabled: 'TRUE', digest_email_to: 'b@example.com', weekly_review_enabled: 'TRUE' };

// 1-3 deliverDigestEmail
{
  const r = rig(ON, { sent: true });
  const o = await r.S.deliverDigestEmail({}, 'b@example.com', 'Subj', 'a <b> & c');
  t('sends once with to/subject', r.calls.gmail.length === 1 && r.calls.gmail[0].to === 'b@example.com' && r.calls.gmail[0].subject === 'Subj');
  t('html-escapes the text', r.calls.gmail[0].html.includes('a &lt;b&gt; &amp; c') && !r.calls.gmail[0].html.includes('<b>'));
  t('sent:true only when gmail says sent:true', o.sent === true);
}
{ const o = await rig(ON, new Error('boom')).S.deliverDigestEmail({}, 'x', 's', 't'); t('throw -> sent:false with error, nothing propagates', o.sent === false && /gmail send failed: boom/.test(o.error)); }
{ const o = await rig(ON, { staged: true, sent: false }).S.deliverDigestEmail({}, 'x', 's', 't'); t('staged -> sent:false', o.sent === false && /staging/.test(o.error)); }
{ const o = await rig(ON, { sent: false, skipped: true, demo_blocked: true }).S.deliverDigestEmail({}, 'x', 's', 't'); t('demo-blocked -> sent:false', o.sent === false && /demo/.test(o.error)); }
{ const o = await rig(ON, undefined).S.deliverDigestEmail({}, 'x', 's', 't'); t('no answer -> sent:false', o.sent === false); }

// 4 deliverDigest
const D = { stamp: 's', overdue: [], dueToday: [], onHold: [], urgent: [], pendingBills: [], billsTotal: 0, wins: [], pulse: { properties: 1, tenants: 1, vendors: 1, open_wos: 0 } };
{ const r = rig({ digest_enabled: 'FALSE', digest_email_enabled: 'TRUE', digest_email_to: 'b@x' }, { sent: true }); const o = await r.S.deliverDigest({}, D); t('gate off -> dormant, sender never called', o.delivered === false && /dormant/.test(o.reason) && r.calls.gmail.length === 0); }
{ const r = rig(ON, { sent: true }); const o = await r.S.deliverDigest({}, D); t('on + sent -> delivered, wanted.email', o.delivered === true && o.wanted.email === true && o.out.email.sent === true); }
{ const r = rig(ON, { staged: true, sent: false }); const o = await r.S.deliverDigest({}, D); t('on + not sent -> delivered:false, wanted.email', o.delivered === false && o.wanted.email === true); }
{ const r = rig(Object.assign({}, ON, { digest_email_to: '' }), { sent: true }); const o = await r.S.deliverDigest({}, D); t('email on, address blank -> not delivered, says why', o.delivered === false && /blank/.test(o.out.email.error) && r.calls.gmail.length === 0); }
{ const r = rig({ digest_enabled: 'TRUE' }, { sent: true }); const o = await r.S.deliverDigest({}, D); t('both channels off -> delivered:false, wanted both false', o.delivered === false && !o.wanted.email && !o.wanted.sms && r.calls.gmail.length === 0); }

// 5 deliverReview
const M = { total: 10, success_rate: 1, escalation_rate: 0, est_cost_total: 0 };
{ const o = await rig(ON, { staged: true, sent: false }).S.deliverReview({}, M, 'p', 7); t('review: email wanted + not sent -> reason error', o.delivered === false && o.reason === 'error' && /email not sent/.test(o.error)); }
{ const o = await rig(ON, { sent: true }).S.deliverReview({}, M, 'p', 7); t('review: sent -> delivered', o.delivered === true); }
{ const o = await rig({ weekly_review_enabled: 'FALSE' }, { sent: true }).S.deliverReview({}, M, 'p', 7); t('review: gate off -> dormant', o.delivered === false && /dormant/.test(o.reason)); }

// 6 schedRunDailyDigest
{ const r = rig(ON, { staged: true, sent: false }); const o = await r.S.schedRunDailyDigest({}); t('daily job: email wanted + not sent -> ok:false, no_retry, deliver_digest_email', o.ok === false && o.no_retry === true && o.errors.some(e => e.step === 'deliver_digest_email'), o); }
{ const r = rig(ON, { sent: true }); const o = await r.S.schedRunDailyDigest({}); t('daily job: sent -> ok', o.ok === true && o.detail.delivered === true && o.no_retry === false, o); }
{ const r = rig({ digest_enabled: 'TRUE' }, { sent: true }); const o = await r.S.schedRunDailyDigest({}); t('daily job: nothing wanted -> ok, not delivered', o.ok === true && o.detail.delivered === false, o); }
{ // a stubbed deliverDigest without `wanted` (scheduler.test.mjs shape) is "nothing wanted"
  const r = rig({ digest_enabled: 'TRUE' }, { sent: true }); const o = await r.S.schedRunDailyDigest({}); t('missing wanted is no error', o.errors.length === 0); }
{ const r = rig(Object.assign({}, ON, { digest_sms_enabled: 'TRUE' }), { sent: true }); const o = await r.S.schedRunDailyDigest({}); t('sms switched on but not sent (no number) -> deliver_digest_sms error', o.errors.some(e => e.step === 'deliver_digest_sms'), o); }

// 7 sections
const NOW = Date.parse('2026-12-03T12:00:00Z');
{
  const fresh = [{ Run_Date: '2026-12-03T07:00:00Z', Total_Checks: '40', Passed: '40', Failed: '0', Failures_JSON: '[]' }];
  t('self-test fresh and clean -> nothing to say', rig(ON, {}).S.digestSelftestLines(fresh, NOW).lines.length === 0);
  const bad = [{ Run_Date: '2026-12-03T07:00:00Z', Total_Checks: '40', Passed: '38', Failed: '2', Failures_JSON: JSON.stringify([{ name: 'vendor file view' }, { name: 'invoice math' }]) }];
  const l = rig(ON, {}).S.digestSelftestLines(bad, NOW).lines;
  t('self-test failures named', l.length === 1 && /2 of 40/.test(l[0]) && /vendor file view; invoice math/.test(l[0]), l);
  const old = [{ Run_Date: '2026-11-30T07:00:00Z', Total_Checks: '40', Passed: '40', Failed: '0', Failures_JSON: '[]' }];
  t('self-test older than 36h says so', /not run since 2026-11-30/.test(rig(ON, {}).S.digestSelftestLines(old, NOW).lines[0]));
  t('no rows says so', /No self-test result/.test(rig(ON, {}).S.digestSelftestLines([], NOW).lines[0]));
  const junk = [{ Run_Date: '2026-12-03T07:00:00Z', Total_Checks: '4', Failed: '1', Failures_JSON: '{not json' }];
  t('bad Failures_JSON does not throw', /could not be read/.test(rig(ON, {}).S.digestSelftestLines(junk, NOW).lines[0]));
}
{
  const rows = [
    { Severity: 'P2', Status: 'open', Where: 'a', Message: 'm2', Count: '1', First_Seen: '2026-12-01T00:00:00Z', Last_Seen: '2026-12-02T00:00:00Z' },
    { Severity: 'P0', Status: 'open', Where: 'b', Message: 'x'.repeat(200), Count: '3', First_Seen: '2026-11-30T00:00:00Z', Last_Seen: '2026-12-01T00:00:00Z' },
    { Severity: 'P1', Status: 'acknowledged', Where: 'c', Message: 'm1', Count: '2', First_Seen: '2026-11-29T00:00:00Z', Last_Seen: '2026-12-03T00:00:00Z' },
    { Severity: 'P1', Status: 'fixed', Where: 'd', Message: 'gone', Count: '1', First_Seen: '', Last_Seen: '' },
  ];
  const a = rig(ON, {}).S.digestAttentionLines(rows);
  t('counts open only, by severity', a.count === 3 && a.sev.P0 === 1 && a.sev.P1 === 1 && a.sev.P2 === 1, a);
  t('worst first', /^P0 - b/.test(a.lines[0]) && /^P1 - c/.test(a.lines[1]) && /^P2 - a/.test(a.lines[2]), a.lines);
  t('message capped at 90 chars', a.lines[0].includes('x'.repeat(90)) && !a.lines[0].includes('x'.repeat(91)));
  t('line shows count and first seen', /\(x3 since 2026-11-30\)/.test(a.lines[0]));
  const many = Array.from({ length: 20 }, (_, i) => ({ Severity: 'P2', Status: 'open', Where: 'w' + i, Message: 'm', Count: '1', First_Seen: '2026-12-01', Last_Seen: '2026-12-01T00:' + String(i).padStart(2, '0') }));
  t('top 8 only', rig(ON, {}).S.digestAttentionLines(many).lines.length === 8);
}
{
  const S = rig(ON, {}).S;
  const base = Object.assign({}, D);
  const clean = S.formatDigestText(base);
  t('empty sections omitted', !/SELF-TEST|NEEDS YOUR ATTENTION/.test(clean));
  const full = S.formatDigestText(Object.assign({}, base, { selftestLines: ['2 of 40 self-test checks failed'], attention: { count: 10, sev: { P0: 1, P1: 2, P2: 7 }, lines: ['P0 - b - m (x1 since 2026-12-01)'] } }));
  t('sections render, in order, above NEEDS YOU TODAY', /SELF-TEST[\s\S]*NEEDS YOUR ATTENTION[\s\S]*NEEDS YOU TODAY/.test(full) && /10 open \(1 P0, 2 P1, 7 P2\)/.test(full) && /and 9 more/.test(full));
  const err = S.formatDigestText(Object.assign({}, base, { selftestError: 'sheet down', attentionError: 'ledger down' }));
  t('unreadable sources are printed', /Could not read the self-test results: sheet down/.test(err) && /Could not read the failure list: ledger down/.test(err));
  t('Needs Attention link is the last line', /failures\.html$/.test(clean.trim()));
}
// 8 tripwires
t('stub text gone from worker.js', !src.includes('adapter not yet wired') && !src.includes('EMAIL_API_KEY'));
t('daily_digest wording fixed', !/texts it to the admin phone/.test(src) && !/admin_phone_set/.test(src));
t('deliverDigest keeps its digest_enabled gate; deliverReview keeps weekly_review_enabled', grab('deliverDigest', true).includes('cfg.digest_enabled') && grab('deliverReview', true).includes('weekly_review_enabled'));
console.log(`digest-email: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
