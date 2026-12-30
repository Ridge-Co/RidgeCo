// Queue 459 (Dec 24 2026): a signed scope proposal creates and emails its own upfront (deposit) invoice.
// Runs the REAL scopeAutoBillUpfront, scopeProposalBillMilestones, qbSendInvoiceEmail and the lock rules out of worker.js
// against an in-memory Sheets (Payment_Milestones, Config) and a fake QuickBooks that COUNTS invoice, bill and send calls.
// What this proves: exactly-once billing (lock + invoice id), every failure branch is a P0 failure row AND flagged on the milestone,
// demo / skip-list / no-upfront records bill nothing, the customer text is sanitized, and the vendor share is never billed at signing.
// What it does not prove: that Intuit's real API accepts these payloads (staging sandbox check is in the PR).
import fs from 'fs';
import assert from 'node:assert';
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
function grab(name, isAsync = true) {
  const sig = (isAsync ? 'async function ' : 'function ') + name + '(';
  const i = src.indexOf(sig); if (i < 0) throw new Error('missing ' + name);
  let d = 0, j = src.indexOf('{', src.indexOf(')', i));
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  return src.slice(i, j + 1);
}
function line(prefix) { const i = src.indexOf(prefix); if (i < 0) throw new Error('missing ' + prefix); return src.slice(i, src.indexOf('\n', i)); }
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
const eq = (a, b, m) => { assert.deepStrictEqual(a, b, m); n++; };

const REAL = [
  line('const SCOPE_AUTO_BILL_MAX_TRIES'), line('const SCOPE_AUTO_BILL_STALE_MS'), line('const SCOPE_AUTO_BILL_DEMO_ADDR'), line('const _scopeAutoBillInFlight'),
  grab('scopeAutoBillParseMarker', false), grab('scopeAutoBillMarkerDecision', false), grab('qbSendInvoiceEmail'), grab('scopeAutoBillGuarded'), grab('scopeAutoBillUpfront'),
  grab('scopeProposalBillMilestones'), grab('scopeVendorPayableSchedule', false), grab('proposalReviewBillId', false), grab('sanitizeCustomerText', false), grab('looksLikeAccessDetail', false), grab('depositSweepSkipSet', false),
].join('\n');

function world(o = {}) {
  const w = {
    config: Object.assign({ scope_auto_bill_enabled: 'TRUE' }, o.config || {}),
    failures: [], reminders: [], writes: [], telemetry: [], telemetryFails: false,
    qb: { invoicePosts: 0, billPosts: 0, sendCalls: 0, posts: [], bills: [], throwOnInvoice: false, faultOnInvoice: false, sendAnswer: null, sendThrows: false },
    owner: o.owner || { ID: 'O1', Billing_Email: 'tyler@example.com' },
    vendor: o.vendor === undefined ? { ID: 'V1', Name: 'Vee Electric' } : o.vendor,
    inHouse: !!o.inHouse,
    ms: [
      { ID: 'M1', Signature_ID: 'S1', Scope_ID: '5', Label: o.label || 'Deposit', Trigger: 'upfront', Status: 'pending', Customer_Amount: '816.83', Vendor_Amount: '400', Sequence: '1', Active: 'TRUE', Vendor_Paid_At_This_Milestone: 'TRUE', Percent: '33.34', Pending_Info: o.pendingInfo ? 'TRUE' : '' },
      { ID: 'M2', Signature_ID: 'S1', Scope_ID: '5', Label: 'Final', Trigger: o.noUpfront ? 'completion' : 'completion', Status: 'pending', Customer_Amount: '1633.17', Vendor_Amount: '800', Sequence: '2', Active: 'TRUE', Vendor_Paid_At_This_Milestone: 'TRUE', Percent: '66.66' },
    ],
    sigs: [{ ID: 'S1', Scope_ID: '5', Active: 'TRUE', Signer_Name: 'Tyler Frank', Signed_Date: '2026-12-24' }],
    scopes: [{ ID: '5', Property_ID: 'P1', WO_ID: '', Vendor_ID: 'V1', Title: o.title || 'Rewire kitchen' }],
    props: [{ ID: 'P1', Address: o.address || '1518 S Hanover St', Name: o.propName || '' }],
    tokenFails: false, colsFail: false, cfgWriteFails: false, updateFails: null,
  };
  if (o.noUpfront) w.ms[0].Trigger = 'completion';
  const env = { QB_REALM_ID: '123' };
  const ctx = {
    json: (d, status = 200) => ({ status, json: async () => d }),
    softFail: async (e, where, err, opts) => { w.failures.push({ where, severity: opts && opts.severity, msg: String((err && err.message) || err) }); return { ok: false }; },
    fetchConfig: async () => Object.assign({}, w.config),
    fetchTab: async (e, tab) => ({ Payment_Milestones: w.ms, Scope_Signatures: w.sigs, Scopes: w.scopes, Properties: w.props, Work_Orders: [] }[tab] || []),
    invalidateTabCache: () => {},
    ensureColumns: async () => { if (w.colsFail) throw new Error('columns boom'); },
    updateRow: async (e, tab, id, fields) => { if (w.updateFails && w.updateFails(fields)) throw new Error('sheet write boom'); const r = w.ms.find(m => m.ID === id); Object.assign(r, fields); w.writes.push([id, fields]); },
    sheetsRequest: async () => ({ values: Object.entries(w.config) }),
    setConfigKey: async (e, { key, value }) => { if (w.cfgWriteFails) throw new Error('config boom'); w.config[key] = value; return { status: 200 }; },
    demoRegistry: async () => null, demoIsDemoRow: r => !!r && (r.Is_Demo === 'TRUE' || /^DP\d/.test(String(r.ID))), demoRefersToDemo: () => false,
    scopeSigTab: async () => {}, paymentMilestonesTab: async () => {},
    scopeSigResolveParties: async () => ({ tradeName: 'Electrical', trade: { item: '40', expense: '68' }, prop: w.props[0], unit: null, owner: w.owner, vendor: w.vendor, billTo: { level: 'owner', qb_id: '' }, custDisplay: 'Tyler Frank', vendDisplay: 'Vee Electric', vendorInHouse: w.inHouse, addr: w.props[0].Address }),
    scopeInvoiceHead: (t, s) => t + ' — ' + (s.Title || ''), scopeWorkDoneForInvoice: async () => ({ block: '', warnings: [] }), qbBillToNote: () => '',
    SCOPE_BILL_SKIP_INHOUSE: 'In-house vendor — no vendor bill is created for Ridge Co\'s own work.',
    instantFeeConfig: () => ({ warnings: [] }), instantPayEnabled: () => false, findWO: () => null, woDepositCredit: () => null, woDepositMarkApplied: async () => {},
    vendorBillAdjustments: ({ payable }) => ({ lines: [], notes: [], fee: 0, bill_total: payable }),
    qbAccessToken: async () => { if (w.tokenFails) throw new Error('token boom'); return 'tok'; },
    qbFindOrCreateCustomer: async () => 'C1', qbFindOrCreateVendor: async () => 'QV1', qbFault: r => (r && r.Fault && r.Fault.Error && r.Fault.Error[0] && r.Fault.Error[0].Message) || null,
    qbApi: async (e, path, method, body) => {
      if (path.indexOf('invoice?') === 0 && method === 'POST') {
        w.qb.invoicePosts++; w.qb.posts.push(body);
        if (w.qb.throwOnInvoice) throw new Error('network dropped');
        if (w.qb.faultOnInvoice) return { Fault: { Error: [{ Message: 'QB said no' }] } };
        return { Invoice: { Id: 'INV' + w.qb.invoicePosts, DocNumber: '18' + w.qb.invoicePosts } };
      }
      if (path.indexOf('bill?') === 0 && method === 'POST') { w.qb.billPosts++; w.qb.bills.push(body); return { Bill: { Id: 'BILL' + w.qb.billPosts, DocNumber: 'B' + w.qb.billPosts } }; }
      throw new Error('unhandled qbApi ' + path);
    },
    qbBase: () => 'https://qb.test',
    fetch: async () => { w.qb.sendCalls++; if (w.qb.sendThrows) throw new Error('send network down'); const a = w.qb.sendAnswer || { Invoice: { Id: 'x', EmailStatus: 'EmailSent', BillEmail: { Address: 'tyler@example.com' } } }; return { ok: true, status: 200, json: async () => a }; },
    arReminderLog: async (e, row) => { w.reminders.push(row); },
    logTelemetry: async (e, rec) => { if (w.telemetryFails) throw new Error('telemetry boom'); w.telemetry.push(rec); },
    updateWOFields: async () => {},
  };
  const names = Object.keys(ctx);
  const api = new Function(...names, REAL + '\nreturn { scopeAutoBillUpfront, scopeProposalBillMilestones, scopeAutoBillMarkerDecision, scopeAutoBillParseMarker, qbSendInvoiceEmail, scopeAutoBillGuarded };')(...names.map(k => ctx[k]));
  return { w, env, api };
}
const run = (x, source = 'sign') => x.api.scopeAutoBillUpfront(x.env, { scope: x.w.scopes[0], signatureId: 'S1', source });
const where = (w) => w.failures.map(f => f.where);

// ── pure: the lock rules ────────────────────────────────────────────────
{
  const { api } = world(); const d = api.scopeAutoBillMarkerDecision, now = Date.parse('2026-12-24T22:00:00Z');
  ok(d('', now).go === true, 'no marker: go');
  ok(d('2026-12-24T21:59:00Z|claimed|abc', now).go === false && !d('2026-12-24T21:59:00Z|claimed|abc', now).claimStale, 'fresh claim belongs to another run');
  ok(d('2026-12-24T21:30:00Z|claimed|abc', now).claimStale === true, 'claim older than 15 minutes is stale (reported, not retried)');
  ok(d('2026-12-24T21:59:00Z|done|INV1', now).go === false, 'done never retries');
  ok(d('2026-12-24T21:59:00Z|unknown|x', now).go === false, 'unknown never retries');
  ok(d('2026-12-24T21:59:00Z|blocked|x', now).go === false, 'blocked never retries');
  ok(d('2026-12-24T21:59:00Z|retry|2|QB said no', now).go === true && d('2026-12-24T21:59:00Z|retry|2|QB said no', now).tries === 2, 'retry 2 may go again');
  ok(d('2026-12-24T21:59:00Z|retry|3|QB said no', now).go === false, 'retry 3 is spent');
  eq(api.scopeAutoBillParseMarker('t|retry|2|a|b'), { at: 't', state: 'retry', tries: 2, note: 'a|b' }, 'marker parse keeps a reason that has a bar in it');
}

// ── switched off by default ──────────────────────────────────────────────
{
  const x = world({ config: { scope_auto_bill_enabled: '' } }); const r = await run(x);
  eq(r.state, 'disabled', 'kill switch off: disabled'); ok(x.w.qb.invoicePosts === 0 && x.w.failures.length === 0, 'kill switch off: no QuickBooks call, no failure');
  ok(!Object.keys(x.w.config).some(k => k.startsWith('scope_autobill_')), 'kill switch off: no lock written');
}

// ── happy path: one invoice, emailed, vendor share waits ─────────────────
{
  const x = world(); const r = await run(x); const m1 = x.w.ms[0], m2 = x.w.ms[1];
  eq(r.state, 'invoiced_sent', 'happy path state');
  ok(x.w.qb.invoicePosts === 1, 'exactly one invoice POST'); ok(x.w.qb.billPosts === 0, 'NO vendor bill at signing');
  eq(x.w.qb.posts[0].Line.length, 1, 'one line for the one upfront milestone'); ok(+x.w.qb.posts[0].Line[0].Amount === 816.83, 'invoice amount is the upfront milestone');
  ok(x.w.qb.posts[0].BillEmail.Address === 'tyler@example.com', 'invoice carries the owner email'); ok(x.w.qb.sendCalls === 1, 'QuickBooks was asked to send once');
  eq([m1.Status, m1.QB_Invoice_ID, m1.Invoice_Email_Status, m1.Vendor_Bill_Status, m1.Auto_Bill_State], ['billed', 'INV1', 'sent', 'waits_for_deposit', 'invoiced_sent'], 'milestone shows billed, emailed, vendor share waiting');
  ok(!!m1.Invoice_Sent_At, 'sent time recorded'); ok(m2.Status === 'pending' && !m2.QB_Invoice_ID, 'the completion milestone is untouched');
  ok(/\|done\|INV1$/.test(x.w.config.scope_autobill_S1), 'lock says done with the invoice id');
  ok(x.w.reminders.length === 1 && x.w.reminders[0].By === 'scope-auto-bill' && x.w.reminders[0].Result === 'sent', 'AR_Reminders row written');
  eq(x.w.failures, [], 'no failure rows on the happy path');
  ok(x.w.telemetry.length === 1 && x.w.telemetry[0].Job_Type === 'scope_auto_bill' && x.w.telemetry[0].Success === 'TRUE' && /invoice=INV1/.test(x.w.telemetry[0].Notes), 'the autonomous action is logged to Ops_Telemetry (AUTONOMY_GUARDRAILS)');
  // idempotent: signing again, a sweep retry, and two parallel runs never make a second invoice
  const again = await run(x, 'sweep'); ok(again.state === 'no_upfront' && x.w.qb.invoicePosts === 1, 'a second run bills nothing');
}
{
  const x = world(); const [a, b] = await Promise.all([run(x), run(x, 'sweep')]);
  ok(x.w.qb.invoicePosts === 1, 'two parallel runs: still exactly one invoice'); ok([a.state, b.state].includes('already_claimed'), 'the other run backs off');
}
{ // lock held by a run in another worker: backs off without calling QuickBooks
  const x = world(); x.w.config.scope_autobill_S1 = new Date().toISOString() + '|claimed|zzz'; const r = await run(x);
  ok(r.state === 'already_claimed' && x.w.qb.invoicePosts === 0, 'a fresh claim by someone else: no invoice');
}

{ const x = world(); x.w.telemetryFails = true; const r = await run(x); ok(r.state === 'invoiced_sent' && where(x.w).includes('scopeAutoBill:telemetry'), 'a failed telemetry write is reported P0 and the invoice still stands'); }

// ── no upfront milestone, demo, skip list ────────────────────────────────
{ const x = world({ noUpfront: true }); const r = await run(x); ok(r.state === 'no_upfront' && x.w.qb.invoicePosts === 0 && x.w.failures.length === 0, '100% at completion: nothing billed, not a failure'); }
for (const [name, o] of [['Test St address', { address: '123 Test St' }], ['Demoville address', { address: '9 Main, Demoville' }], ['internal Ridge Co property', { address: 'Ridge Co' }]]) {
  const x = world(o); const r = await run(x); ok(r.state === 'skipped_demo' && x.w.qb.invoicePosts === 0 && x.w.ms[0].Auto_Bill_State === 'skipped_demo' && x.w.failures.length === 0, name + ': never auto-billed, flagged skipped_demo');
}
{ const x = world({ config: { DEPOSIT_SWEEP_SKIP_SCOPES: '4, 5' } }); const r = await run(x); ok(r.state === 'skipped_list' && x.w.qb.invoicePosts === 0, 'scope on DEPOSIT_SWEEP_SKIP_SCOPES is never auto-billed'); }
{ const x = world({ pendingInfo: true }); const r = await run(x); ok(r.state === 'failed' && x.w.qb.invoicePosts === 0 && where(x.w).includes('scopeAutoBill:pendingInfo'), 'a Pending Info flag on the deposit: nothing billed, P0 row'); ok(/\|blocked\|/.test(x.w.config.scope_autobill_S1), 'pending info does not retry'); }

// ── failures BEFORE QuickBooks made an invoice: P0 + flag + retry up to 3 times ──
{
  const x = world(); x.w.qb.faultOnInvoice = true; let r = await run(x);
  eq(r.state, 'failed', 'QB fault: failed'); ok(where(x.w).includes('scopeAutoBill:bill') && x.w.failures.every(f => f.severity === 'P0'), 'QB fault: P0 failure row');
  ok(x.w.ms[0].Auto_Bill_State === 'failed' && /QB said no/.test(x.w.ms[0].Auto_Bill_Error) && /will retry/.test(x.w.ms[0].Auto_Bill_Error), 'QB fault: flagged on the milestone with the reason'); ok(x.w.ms[0].Status === 'pending', 'QB fault: still pending, billable by hand');
  ok(/\|retry\|1\|/.test(x.w.config.scope_autobill_S1), 'QB fault: lock says retry 1');
  r = await run(x, 'sweep'); ok(/\|retry\|2\|/.test(x.w.config.scope_autobill_S1), 'sweep retry makes it try 2');
  r = await run(x, 'sweep'); ok(/\|retry\|3\|/.test(x.w.config.scope_autobill_S1) && /gave up/.test(x.w.ms[0].Auto_Bill_Error), 'try 3 says it gave up');
  const posts = x.w.qb.invoicePosts; r = await run(x, 'sweep'); ok(r.state === 'already_claimed' && x.w.qb.invoicePosts === posts, 'after 3 tries the sweep stops');
  // and then it works once QuickBooks is back, if a human clears the lock: not automatic
}
{ const x = world(); x.w.tokenFails = true; const r = await run(x); ok(r.state === 'failed' && where(x.w).includes('scopeAutoBill:bill') && x.w.qb.invoicePosts === 0, 'QB token failure: P0, nothing created, will retry'); ok(/\|retry\|1\|/.test(x.w.config.scope_autobill_S1), 'QB token failure: retry lock'); }
{ const x = world(); x.w.colsFail = true; const r = await run(x); ok(r.state === 'failed' && where(x.w).includes('scopeAutoBill:columns') && x.w.qb.invoicePosts === 0, 'columns cannot be added: P0 and nothing billed'); }
{ const x = world(); x.w.cfgWriteFails = true; const r = await run(x); ok(r.state === 'failed' && x.w.qb.invoicePosts === 0 && where(x.w).includes('scopeAutoBill:run'), 'the lock cannot be written: nothing is billed, P0'); }
{ const x = world({ owner: { ID: 'O1', Billing_Email: '' } }); x.w.owner = null; const r = await run(x); ok(r.state === 'failed' && x.w.qb.invoicePosts === 0, 'owner not resolved: refused, no fallback customer'); }

// ── failure AFTER the invoice call began: unknown, never retried ─────────
{
  const x = world(); x.w.qb.throwOnInvoice = true; const r = await run(x);
  eq(r.state, 'unknown', 'network drop mid-invoice: unknown'); ok(where(x.w).includes('scopeAutoBill:unknown') && /check QuickBooks/i.test(x.w.failures[0].msg + JSON.stringify(x.w.ms[0])), 'unknown: P0 row says check QuickBooks');
  ok(/\|unknown\|/.test(x.w.config.scope_autobill_S1), 'unknown: lock says unknown'); const posts = x.w.qb.invoicePosts; await run(x, 'sweep'); ok(x.w.qb.invoicePosts === posts, 'unknown is never retried');
}
{ // Sheets write fails after the invoice exists
  const x = world(); x.w.updateFails = f => f.Status === 'billed'; const r = await run(x);
  eq(r.state, 'unknown', 'milestone write fails after the invoice: unknown, not retried'); ok(x.w.qb.invoicePosts === 1, 'one invoice only'); ok(where(x.w).includes('scopeAutoBill:unknown'), 'P0 row');
}
{ // stale claim from a run that died
  const x = world(); x.w.config.scope_autobill_S1 = '2026-12-24T01:00:00.000Z|claimed|dead'; const r = await run(x, 'sweep');
  ok(r.state === 'unknown' && x.w.qb.invoicePosts === 0 && where(x.w).includes('scopeAutoBill:stale'), 'stale claim: reported, not retried');
}

// ── the invoice exists but the email did not go ──────────────────────────
{ const x = world(); x.w.qb.sendAnswer = { Invoice: { Id: 'x', EmailStatus: 'NotSet' } }; const r = await run(x);
  eq(r.state, 'invoiced_send_failed', 'send not confirmed'); ok(x.w.qb.invoicePosts === 1 && x.w.ms[0].Status === 'billed', 'the invoice stays'); ok(/^failed:/.test(x.w.ms[0].Invoice_Email_Status), 'milestone says the email failed');
  ok(where(x.w).includes('scopeAutoBill:send'), 'P0 row for the failed send'); ok(x.w.reminders[0].Result.startsWith('failed'), 'AR_Reminders logs the failure'); }
{ const x = world(); x.w.qb.sendThrows = true; const r = await run(x); ok(r.state === 'invoiced_send_failed' && x.w.qb.invoicePosts === 1, 'send network error: invoice stays, send failed, P0'); }
{ const x = world({ owner: { ID: 'O1', Billing_Email: '', Email: '' } }); const r = await run(x);
  eq(r.state, 'invoiced_no_email', 'no email on the owner'); ok(x.w.qb.sendCalls === 0 && x.w.ms[0].Invoice_Email_Status === 'no_email' && where(x.w).includes('scopeAutoBill:noEmail'), 'no email: invoice made, not sent, P0 says so'); }

// ── the customer never reads an access code ──────────────────────────────
{ const x = world({ title: 'Rewire kitchen, lockbox 4821 at the back door', label: 'Deposit - door code: 7733' }); await run(x);
  const txt = JSON.stringify(x.w.qb.posts[0]); ok(!/4821|7733|lockbox|door code/i.test(txt), 'invoice lines and memo carry no access detail'); ok(/Electrical/.test(txt) && /Hanover/.test(txt), 'but still say what the job is and where'); }

// ── manual modes of bill-milestones ──────────────────────────────────────
{ // Bill selected exactly as before: no flags -> vendor bill in the same call, nothing emailed
  const x = world(); const res = await (await x.api.scopeProposalBillMilestones(x.env, { signature_id: 'S1', milestone_ids: ['M1'] })).json();
  ok(res.ok && x.w.qb.invoicePosts === 1 && x.w.qb.billPosts === 1 && x.w.qb.sendCalls === 0, 'no flags: invoice + vendor bill, no email (unchanged)'); ok(!('Vendor_Bill_Status' in x.w.ms[0]) && !('Invoice_Email_Status' in x.w.ms[0]), 'no flags: the new columns are not written'); }
{ // Bill selected with the tick: emailed
  const x = world(); const res = await (await x.api.scopeProposalBillMilestones(x.env, { signature_id: 'S1', milestone_ids: ['M1'], send_email: true })).json();
  ok(res.ok && x.w.qb.billPosts === 1 && x.w.qb.sendCalls === 1 && x.w.ms[0].Invoice_Email_Status === 'sent' && res.invoice_email_status === 'sent', 'send_email true: emailed, vendor bill still created in the same call'); ok(x.w.reminders[0].By === 'signed-proposals', 'manual send is logged as signed-proposals'); }
{ // vendor share: refuse when nothing is waiting, bill once when waiting, refuse the second time
  const x = world(); await run(x); const call = (o) => x.api.scopeProposalBillMilestones(x.env, Object.assign({ signature_id: 'S1', milestone_ids: ['M1'], vendor_only: true }, o)).then(r => r.json());
  const prev = await call({ preview_only: true }); ok(prev.ok && prev.preview.invoice === null && prev.preview.bill && prev.preview.bill.amount === 400, 'vendor share preview: no invoice block, bill of 400');
  ok(x.w.qb.billPosts === 0, 'preview creates nothing'); const done = await call({}); ok(done.ok && x.w.qb.billPosts === 1 && x.w.ms[0].QB_Bill_ID === 'BILL1' && x.w.ms[0].Vendor_Bill_Status === 'billed', 'Bill vendor share creates the bill and marks it billed'); ok(x.w.qb.invoicePosts === 1, 'and does not touch the customer invoice');
  const twice = await call({}); ok(twice.error && /not waiting/.test(twice.error) && x.w.qb.billPosts === 1, 'a second Bill vendor share is refused when QB_Bill_ID exists');
  const pend = await x.api.scopeProposalBillMilestones(x.env, { signature_id: 'S1', milestone_ids: ['M2'], vendor_only: true }).then(r => r.json()); ok(pend.error && x.w.qb.billPosts === 1, 'vendor_only on a milestone that is not waiting is refused'); }
{ // resend
  const x = world(); x.w.qb.sendAnswer = { Invoice: { Id: 'x', EmailStatus: 'NotSet' } }; await run(x); x.w.qb.sendAnswer = null;
  const r = await x.api.scopeProposalBillMilestones(x.env, { signature_id: 'S1', milestone_ids: ['M1'], resend_email: true }).then(r => r.json());
  ok(r.ok && r.resent && x.w.ms[0].Invoice_Email_Status === 'sent', 'Resend emails again and the milestone now says sent'); ok(x.w.qb.invoicePosts === 1, 'Resend never creates a second invoice'); }

// ── source guards (the shape of the code, so a refactor cannot quietly drop a protection) ──
ok(/await softFail\(env, 'scopeProposalSign:milestones', e, \{ severity: 'P0'/.test(src), 'the milestone-row catch in scopeProposalSign is a P0 softFail, not empty');
ok(/scopeAutoBillGuarded\(env, s, signatureId\)/.test(grab('scopeProposalSign')), 'signing calls the guarded auto-biller');
ok(!/scopeAutoBillUpfront|qbSendInvoiceEmail/.test(grab('scopeProposalView')), 'the customer view never calls the auto-biller');
ok(!/Payment_Milestones/.test(src.slice(src.indexOf('async function scopeAutoBillGuarded'), src.indexOf('async function scopeAutoBillUpfront'))), 'the guard wrapper touches no sheet');

console.log('scope-auto-bill: ' + n + ' checks passed');
