// Job label on estimates (Dec 18 2026, Brett): one property can have several open proposals (500 S Streeper St: Electrical and Drywall/Painting)
// and every message read the same. Tests the REAL helpers and the REAL send / view / template code lifted out of worker.js, with Sheets, Gmail and
// Twilio stubbed. Nothing here reaches the network.
import fs from 'node:fs';
import assert from 'node:assert';
import { JOB_LABEL_SRC } from './_job-label-src.mjs';
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
const creator = fs.readFileSync(new URL('../scope-creator.html', import.meta.url), 'utf8');
const proposalPage = fs.readFileSync(new URL('../scope-proposal.html', import.meta.url), 'utf8');
function grab(name, from = src) {
  let i = from.indexOf('async function ' + name + '(');
  if (i < 0) i = from.indexOf('function ' + name + '(');
  if (i < 0) throw new Error('missing ' + name);
  let d = 0, j = from.indexOf('{', from.indexOf(')', from.indexOf('(', i)));
  for (; j < from.length; j++) { if (from[j] === '{') d++; else if (from[j] === '}') { d--; if (!d) break; } }
  return from.slice(i, j + 1);
}
const grabConst = (name) => { const i = src.indexOf('const ' + name + ' = '); if (i < 0) throw new Error('missing const ' + name); let d = 0, j = i; for (; j < src.length; j++) { const c = src[j]; if ('[({'.includes(c)) d++; else if ('])}'.includes(c)) d--; else if (c === ';' && d === 0) break; } return src.slice(i, j + 1); };
let n = 0;
const ok = (c, m) => { assert.ok(c, m); n++; console.log('PASS — ' + m); };
const eq = (a, b, m) => { assert.deepStrictEqual(a, b, m); n++; console.log('PASS — ' + m); };
const H = new Function(JOB_LABEL_SRC + '\nreturn { scopeJobLabel, scopeJobLabelProblem, scopeJobLabelWithWo, scopeJobLabelFull, scopeJobToken, scopeInvoiceHead, scopeTradeTidy };')();
const items = (...trades) => trades.map((t, i) => ({ id: 'li' + i, trade: t, description: 'x' }));

// ── the label builder ──
eq(H.scopeJobLabel(items(), null), 'Repair', '0 trades, no work order -> "Repair"');
eq(H.scopeJobLabel(items(), { Trade: 'electrical' }), 'Electrical', '0 trades -> the work order trade, tidied');
eq(H.scopeJobLabel(items('electrical'), null), 'Electrical', '1 trade -> "Electrical" (casing tidied)');
eq(H.scopeJobLabel(items('drywall', 'Painting', 'DRYWALL'), null), 'Drywall & Painting', '2 trades, repeats dropped -> "Drywall & Painting"');
eq(H.scopeJobLabel(items('Drywall/Painting'), null), 'Drywall & Painting', 'one item "Drywall/Painting" counts as two trades');
eq(H.scopeJobLabel(items('Plumbing', 'hvac', 'Electrical'), null), 'Plumbing, HVAC & Electrical', '3 trades -> "A, B & C" (HVAC stays upper case)');
eq(H.scopeJobLabel(items('Plumbing', 'HVAC', 'Electrical', 'Roofing', 'Painting'), null), 'Plumbing, HVAC & more', '5 trades -> "A, B & more"');
eq(H.scopeJobLabel(items('pest control'), null), 'Pest Control', 'multi-word trade tidied');
eq(H.scopeJobLabel(items('', '  '), { Trade: '' }), 'Repair', 'blank trades and blank work order trade -> "Repair"');
eq(H.scopeJobLabel('{not json', null), 'Repair', 'unreadable items -> "Repair", never a throw');
eq(H.scopeJobLabel(JSON.stringify(items('Electrical')), null), 'Electrical', 'items as stored JSON text work too');
const longL = H.scopeJobLabel(items('Waterproofing And Foundation Repair', 'Landscaping'), null);
ok(longL.length <= 40, 'a long pair is cut to 40 characters: "' + longL + '"');
eq(H.scopeJobLabelWithWo('Electrical', 'WO-1253'), 'Electrical (WO-1253)', 'the work order number is added after');
eq(H.scopeJobLabelWithWo('Electrical (WO-1253)', 'WO-1253'), 'Electrical (WO-1253)', 'never added twice');
eq(H.scopeJobLabelWithWo('Electrical', '1253'), 'Electrical (WO-1253)', 'a bare number becomes WO-1253');
eq(H.scopeJobLabelWithWo('Electrical', ''), 'Electrical', 'no work order, no suffix');
const forty = 'A'.repeat(40);
ok(!H.scopeJobLabelProblem(forty) && H.scopeJobLabelWithWo(forty, 'WO-1253').length === 50, 'the 40-character limit is on the trade part; the suffix is added after');

// ── refusals (never trust the page) ──
for (const [bad, why] of [['Lockbox 4411', /access code/], ['$450 fix', /price or a dollar amount/], ['450 dollars', /price or a dollar amount/], ['Markup review', /"Markup"/], ['Vendor job', /"Vendor"/],
  ['Cost check', /"Cost"/], ['Profit run', /"Profit"/], ['Margin', /"Margin"/], ['door code 1234', /access code/], ['<b>x</b>', /letters, numbers/], ['x'.repeat(41), /41 characters/]]) {
  const p = H.scopeJobLabelProblem(bad);
  ok(why.test(p), 'refused: "' + bad.slice(0, 20) + '" -> ' + p);
}
for (const good of ['Electrical', 'Drywall & Painting', 'Plumbing, HVAC & more', 'Roof (front porch)', "Owner's kitchen", 'Unit 2 Plumbing']) ok(!H.scopeJobLabelProblem(good), 'allowed: "' + good + '"');
ok(/empty/.test(H.scopeJobLabelProblem('  ')), 'blank is "empty" for the checker (the send then uses the suggestion)');

// ── what each reader gets ──
eq(H.scopeJobLabelFull({ Job_Label: 'Electrical', WO_ID: 'WO-1253' }), 'Electrical (WO-1253)', 'owner sees "Electrical (WO-1253)"');
eq(H.scopeJobLabelFull({ Job_Label: 'vendor quote 650', WO_ID: 'WO-9', Proposal_Items_JSON: JSON.stringify(items('Drywall')) }), 'Drywall (WO-9)', 'a stored label that fails the check is never used; the suggestion is');
eq(H.scopeJobToken({ ID: '7', Job_Label: 'Electrical' }), 'Electrical proposal #7', 'office/vendor {Job} = "Electrical proposal #7"');
eq(H.scopeJobToken({ ID: '7', WO_ID: 'WO-1234', Proposal_Items_JSON: JSON.stringify(items('Plumbing')) }), 'Plumbing work order WO-1234', '{Job} with a work order = "Plumbing work order WO-1234"');
eq(H.scopeJobToken({ ID: '7' }), 'proposal #7', 'no trade anywhere -> plain "proposal #7" (never "Repair proposal")');
eq(H.scopeInvoiceHead('Electrical', { Job_Label_Sent: 'Electrical', WO_ID: 'WO-1253', Title: 'x' }), 'Electrical (WO-1253)', 'invoice line head = the label the owner was sent');
eq(H.scopeInvoiceHead('Electrical', { Job_Label: 'Electrical', WO_ID: 'WO-1253', Title: 'Fix panel' }), 'Electrical — Fix panel', 'a label typed but never sent does not change invoice wording');
eq(H.scopeInvoiceHead('General', { Title: 'vendor quote 650 for fence', WO_ID: 'WO-1200' }), 'General — WO WO-1200', 'an old title with vendor / price words never reaches an invoice (replaced by the WO reference)');
eq(H.scopeInvoiceHead('General', { Title: 'Markup check', WO_ID: '' }), 'General — scope of work', 'no WO: "scope of work"');
eq(H.scopeJobLabelFull({ Job_Label: 'Plumbing', Job_Label_Sent: 'Electrical', WO_ID: 'WO-1253' }), 'Electrical (WO-1253)', 'after sending, the page keeps the label the owner was sent even if the field is edited');
eq(H.scopeJobToken({ ID: '7', Job_Label: 'Plumbing', Job_Label_Sent: 'Electrical' }), 'Electrical proposal #7', 'texts keep the sent label too');
eq(H.scopeJobLabelFull({ Proposal_Items_JSON: JSON.stringify(items('vendor stuff')) }), 'Repair', 'a suggestion from an odd item trade that fails the check becomes "Repair"');
eq(H.scopeInvoiceHead('General', { Title: 'Fix fence', WO_ID: 'WO-1200' }), 'General — Fix fence', 'a proposal sent before labels keeps "<trade> — <title>" (repair never rewrites a label onto it)');

// ── templates ──
const defsSrc = src.slice(src.indexOf('const DEFAULT_MESSAGE_TEMPLATES = ['), src.indexOf('async function ensureMessageTemplates'));
const DEFS = new Function(defsSrc.slice(0, defsSrc.lastIndexOf('];') + 2).replace('const DEFAULT_MESSAGE_TEMPLATES', 'var D') + '\nreturn D;')();
const def = (t) => DEFS.find(d => d.Message_Type === t).Body;
ok(/Your \{Job\} estimate for \{Address\}/.test(def('owner_proposal_ready')), 'owner text default carries {Job}');
for (const t of ['vendor_estimate_approved', 'vendor_estimate_approved_deposit', 'vendor_estimate_declined', 'vendor_estimate_needs_info']) ok(/work order \{WO\}\{TradeNote\} at \{Location\}/.test(def(t)), t + ' says "work order {WO}{TradeNote} at {Location}"');
for (const t of ['admin_proposal_signed', 'admin_deposit_paid', 'vendor_proposal_signed', 'vendor_deposit_paid']) ok(/\{Job\}/.test(def(t)), t + ' still uses {Job} (now "Electrical proposal #7")');
ok(/TradeNote: \(c\.wo && scopeTradeTidy\(c\.wo\.Trade\)\) \? ' \(' \+ scopeTradeTidy\(c\.wo\.Trade\) \+ '\)' : ''/.test(src), 'vendor texts get " (Electrical)" from the work order trade, or nothing when it has none');
const P = new Function('DEFAULT_MESSAGE_TEMPLATES', grabConst('JOB_LABEL_OLD_TEMPLATE_BODIES') + '\n' + grab('jobLabelTemplatePlan') + '\nreturn { jobLabelTemplatePlan, JOB_LABEL_OLD_TEMPLATE_BODIES };')(DEFS);
const OLD = P.JOB_LABEL_OLD_TEMPLATE_BODIES;
let live = Object.keys(OLD).map((t, i) => ({ ID: 'T' + i, Message_Type: t, Channel: 'sms', Body: OLD[t] }));
live[1].Body = 'Hi {FirstName}! Brett edited this: estimate for work order {WO} at {Location} approved, deposit coming.';
let plan = P.jobLabelTemplatePlan(live);
eq(plan.update.length, 4, 'four rows still hold the old default exactly -> updated');
eq(plan.edited.map(e => e.type), ['vendor_estimate_approved_deposit'], 'the row Brett edited is left alone and reported');
eq(plan.edited[0].suggested, 'Hi {FirstName}! Brett edited this: estimate for work order {WO}{TradeNote} at {Location} approved, deposit coming.', 'with a suggested wording that keeps his text');
live = live.map(r => { const u = plan.update.find(x => x.id === r.ID); return u ? Object.assign({}, r, { Body: u.to }) : r; });
plan = P.jobLabelTemplatePlan(live);
ok(plan.update.length === 0 && plan.edited.length === 1 && plan.unchanged.length === 4, 'run twice: the second run changes nothing');
live[1].Body = 'Custom {TradeNote} wording';
ok(P.jobLabelTemplatePlan(live).edited.length === 0, 'a row Brett already gave the label is not reported');
ok(/if \(path === '\/message-templates\/job-label-migrate'\) return await jobLabelTemplateMigrate\(env, body\);/.test(src), 'the migration is an admin route (report first, apply:true to write)');

// ── the send, end to end with stubs ──
const SEND = ['scopeProposalResolveRecipient', 'buildScopeProposalEmailHtml', 'proposalOwnerSms', 'scopeProposalSend'].map(f => grab(f)).join('\n');
function runSend({ scope, body, wo }) {
  const w = { emails: [], sms: [], log: [], updates: [] };
  const stubs = {
    PROPOSAL_RESEND_GUARD_MS: 60000, PROPOSAL_SEND_LOG_TAB: 'Proposal_Send_Log', PROPOSAL_SEND_LOG_COLS: [], SCOPE_SMS_QUIET_WINDOW: { start: 20, end: 8 }, PORTAL_BASE: 'https://x',
    scopeFind: async () => scope,
    fetchTabs: async () => [[{ ID: 'P1', Owner_ID: 'O1', Address: '500 S Streeper St' }], [{ ID: 'O1', Email: 'o@example.com', First_Name: 'Pat', Phone: '4105551234' }]],
    fetchTab: async (e, tab) => tab === 'Work_Orders' ? (wo ? [wo] : []) : [],
    findWO: (rows, id) => (rows || []).find(r => r.ID === id) || null,
    qbPropertyDisplayName: (p) => p.Address, qbOwnerDisplayName: () => 'Pat Owner',
    scopeProposalLinkToken: async () => 'tok', gmailSendEmail: async (e, m) => { w.emails.push(m); return { sent: true }; },
    ensureTab: async () => {}, ensureColumns: async () => {}, addRow: async (e, t, r) => { w.log.push(r); }, updateRow: async (e, t, id, f) => { w.updates.push(f); },
    fetchConfig: async () => ({ ASSISTANT_NAME: 'Riley' }), normalizePhone: (p) => p,
    sendTemplatedSms: async (e, o) => { w.sms.push(o); return { sent: true }; }, proposalStampSms: async () => {}, logTelemetry: async () => {},
    softFail: async () => {}, json: (o, s) => Object.assign({ _status: s || 200 }, o),
  };
  const fn = new Function(...Object.keys(stubs), JOB_LABEL_SRC + SEND + '\nreturn scopeProposalSend;')(...Object.values(stubs));
  return fn({ WORKER_BASE_URL: 'https://w' }, body).then(r => ({ r, w }));
}
const scopeBase = { ID: '7', Property_ID: 'P1', WO_ID: 'WO-1253', Proposal_Text: 'x', Proposal_Items_JSON: JSON.stringify(items('Electrical')), Send_Count: '0', Sent_Date: '', Title: 'lockbox 4411 vendor quote' };
{
  const { r, w } = await runSend({ scope: Object.assign({}, scopeBase), body: { scope_id: '7' } });
  ok(r.success, 'send succeeds');
  eq(w.emails[0].subject, 'Ridge Co — your Electrical (WO-1253) estimate for 500 S Streeper St', 'email subject carries the label');
  ok(/Ridge Co — Electrical \(WO-1253\) estimate for 500 S Streeper St/.test(w.emails[0].html) && /Your <strong>Electrical \(WO-1253\)<\/strong> estimate/.test(w.emails[0].html), 'email heading and first line carry the label');
  ok(!/lockbox|4411|vendor quote/i.test(w.emails[0].html + w.emails[0].subject), 'the internal Scope title never reaches the email');
  eq(w.sms[0].type, 'owner_proposal_ready', 'the owner heads-up text goes');
  eq(w.sms[0].tokens.Job, 'Electrical (WO-1253)', 'the owner text gets {Job} = the label');
  eq(w.log[0].Job_Label, 'Electrical (WO-1253)', 'Proposal_Send_Log records the label');
  eq(w.updates[0].Job_Label, 'Electrical', 'the label sent is stored on the scope (trade part)');
  eq(w.updates[0].Job_Label_Sent, 'Electrical', 'and stamped as the label the owner was sent');
}
{
  const { r, w } = await runSend({ scope: Object.assign({}, scopeBase, { Proposal_Items_JSON: JSON.stringify(items('drywall', 'painting')) }), body: { scope_id: '7', job_label: 'Drywall & Painting' } });
  ok(r.success && /your Drywall & Painting \(WO-1253\) estimate/.test(w.emails[0].subject), 'an edited label from the page is used');
  ok(/Drywall &amp; Painting \(WO-1253\)/.test(w.emails[0].html), 'the label is escaped in the email HTML');
}
for (const bad of ['Lockbox 4411', '$450', 'Markup']) {
  const { r, w } = await runSend({ scope: Object.assign({}, scopeBase), body: { scope_id: '7', job_label: bad } });
  ok(r._status === 400 && /Nothing was sent/.test(r.error) && !w.emails.length && !w.sms.length && !w.log.length, 'refused "' + bad + '": plain message, no email, no text, no log row');
}
{
  const { r, w } = await runSend({ scope: Object.assign({}, scopeBase, { Job_Label: 'vendor cost 650' }), body: { scope_id: '7' } });
  ok(r._status === 400 && !w.emails.length, 'a bad label already stored on the scope is refused too (the page is never trusted)');
}
{
  const { r, w } = await runSend({ scope: Object.assign({}, scopeBase, { Proposal_Items_JSON: '[]', Line_Items: '[]' }), body: { scope_id: '7', job_label: '' }, wo: { ID: 'WO-1253', Trade: 'plumbing' } });
  ok(r.success && /your Plumbing \(WO-1253\) estimate/.test(w.emails[0].subject), 'blank label and no item trades -> the work order trade');
}
{
  const { r, w } = await runSend({ scope: Object.assign({}, scopeBase, { Sent_Date: new Date(Date.now() - 5000).toISOString(), Send_Count: '1' }), body: { scope_id: '7' } });
  ok(r._status === 409 && r.code === 'just_sent' && !w.emails.length, 'the double-send guard still refuses a second tap (nothing sent)');
}

// ── the customer proposal page ──
const VIEW = grab('scopeProposalView');
async function runView(s, wo) {
  const stubs = {
    scopeProposalLinkAuth: async () => ({ s }), proposalRecordHit: async () => {}, scopeAddr: async () => '500 S Streeper St', scopeProposalPhotos: async () => [],
    scopeParsePaymentSchedule: () => [], scopeValidatePaymentSchedule: (m) => ({ schedule: m }), scopeMaxUpfrontPct: async () => 50, scopeComputeMilestoneAmounts: () => [], scopeDefaultPaymentSchedule: () => [],
    scopeSigTab: async () => {}, paymentMilestonesTab: async () => {}, fetchTab: async (e, t) => t === 'Work_Orders' ? (wo ? [wo] : []) : [],
    findWO: (rows, id) => (rows || []).find(r => r.ID === id) || null, softFail: async () => {},
    parseJsonCell: (v, d) => { try { return JSON.parse(v || ''); } catch (e) { return d; } }, json: (o) => o,
  };
  return new Function(...Object.keys(stubs), JOB_LABEL_SRC + VIEW + '\nreturn scopeProposalView;')(...Object.values(stubs))({}, { searchParams: { get: (k) => k === 't' ? 'tok' : null } }, 'ua');
}
{
  const out = await runView({ ID: '7', Property_ID: 'P1', WO_ID: 'WO-1253', Title: 'lockbox 4411 vendor quote', Proposal_Items_JSON: JSON.stringify(items('Electrical')) });
  eq(out.title, 'Electrical (WO-1253)', 'the proposal page title is the job label');
  ok(!/lockbox|4411|vendor/i.test(JSON.stringify(out.title)), 'an internal title holding "lockbox 4411" or "vendor quote" never shows on the page');
  const out2 = await runView({ ID: '8', Property_ID: 'P1', WO_ID: 'WO-9', Title: 'vendor quote', Proposal_Items_JSON: JSON.stringify([{ id: 'a', description: 'x' }]) }, { ID: 'WO-9', Trade: 'roofing' });
  eq(out2.title, 'Roofing (WO-9)', 'no label and no item trades: the page reads the work order trade');
  const out3 = await runView({ ID: '9', Property_ID: 'P1', Job_Label: 'Drywall & Painting', Title: 'vendor quote 900', Proposal_Items_JSON: '[]' });
  eq(out3.title, 'Drywall & Painting', 'a stored label shows as is (no work order, no suffix)');
}
ok(/d\.title/.test(proposalPage), 'scope-proposal.html still renders d.title under the address');

// ── Scope Creator field mirrors the Worker ──
const pageFns = new Function(['var JOB_LABEL_ACRONYMS=' + creator.match(/var JOB_LABEL_ACRONYMS=(\[[^\]]*\]);/)[1] + ';', grab('jobTradeTidy', creator), grab('jobLabelSuggest', creator), grab('jobLabelProblem', creator)].join('\n') + '\nreturn { jobLabelSuggest, jobLabelProblem };')();
for (const set of [['electrical'], ['drywall', 'Painting', 'DRYWALL'], ['Drywall/Painting'], ['Plumbing', 'hvac', 'Electrical'], ['Plumbing', 'HVAC', 'Electrical', 'Roofing', 'Painting'], ['Waterproofing And Foundation Repair', 'Landscaping']]) {
  eq(pageFns.jobLabelSuggest(items(...set)), H.scopeJobLabel(items(...set), null), 'page suggestion = Worker suggestion for ' + JSON.stringify(set));
}
eq(pageFns.jobLabelSuggest(items()), '', 'no item trades: the page leaves the field blank (the Worker then uses the work order trade)');
for (const bad of ['$450', 'Markup', 'vendor cost', '<b>', 'x'.repeat(41)]) ok(pageFns.jobLabelProblem(bad) && H.scopeJobLabelProblem(bad), 'page and Worker both refuse "' + bad.slice(0, 12) + '"');
ok(/<label for="job-label"[^>]*>Job label \(the owner sees this\)<\/label>/.test(creator) && /id="job-label" type="text" maxlength="40"/.test(creator), 'Scope Creator has the "Job label (the owner sees this)" field, 40 characters max');
ok(/font-size:16px;min-height:44px/.test(creator), 'the field is 16px text, 44px tall (DESIGN.md)');
ok(/post\('\/scope\/proposal\/send',\{ scope_id:s\.ID, override_quiet_hours: !!\(ov&&ov\.checked\), job_label:_jl \}\)/.test(creator), 'Send sends the label in the field');
ok(/fields\.Job_Label = jl;/.test(src) && /if \(why\) return json\(\{ error: why, code: 'job_label' \}, 400\);/.test(src), '/scope/update saves the label only when it passes the check');
console.log('job-label: ' + n + ' checks passing');
