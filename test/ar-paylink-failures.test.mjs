// Queue #324 (Dec 2026): when a customer taps pay on the AR report and QuickBooks cannot look up the invoice or send the payment link, Brett's failure
// log now says so (P1, with QuickBooks' real reason), and AR_Reminders gets a 'failed: <reason>' row. arRemind logs failed sends too.
// Runs the REAL arReportPayLink / arRemind / arReminderLog from worker.js with fault-injected QuickBooks and Sheets stubs (no network, no Sheet).
import fs from 'fs';
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const t = (n, c, got) => { if (c) pass++; else { fail++; console.log('FAIL:', n, got !== undefined ? 'got ' + JSON.stringify(got).slice(0, 400) : ''); } };
function grab(name, isAsync) {
  const needle = (isAsync ? 'async ' : '') + 'function ' + name + '(';
  const i = src.indexOf(needle); if (i < 0) throw new Error('missing ' + name);
  let d = 0, j = src.indexOf('{', src.indexOf(')', i));
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  return src.slice(i, j + 1);
}
const consts = /const AR_REMINDER_TAB\s*= 'AR_Reminders';\s*\nconst AR_REMINDER_COLS = \[[^\]]*\];/.exec(src)[0];

const CUSTOMER_MSG = { lookup: 'Could not look up that invoice right now. Please try again shortly.', send: 'Could not send a payment link right now — please contact Ridge Co directly.', noEmail: 'No email on file for this invoice — please contact Ridge Co.' };

// One fresh world per case: records every failure row, every AR_Reminders row, every outbound QuickBooks call.
function world(cfg) {
  cfg = cfg || {};
  const w = { fails: [], rows: [], calls: [], colCalls: 0, tabCalls: 0 };
  const stub = {
    json: (o, status) => ({ status: status || 200, body: o }),
    softFail: async (env, where, err, opts) => { w.fails.push({ where, message: String((err && err.message) || err), severity: opts && opts.severity, ref: opts && opts.ref, source: opts && opts.source, context: opts && opts.context }); return { ok: false }; },
    addRow: async (env, tab, row) => { if (cfg.addRowFails) throw new Error('Sheets write failed: 503'); w.rows.push({ tab, row }); },
    ensureColumns: async (env, tab) => { w.colCalls++; if (cfg.columnsFail) throw new Error('Sheets header read failed'); },
    ensureTab: async () => { w.tabCalls++; },
    qbAccessToken: async () => 'tok',
    qbBase: () => 'https://qb.test',
    arReportLinkAuth: async () => ({ ownerId: 'O1', owner: { QBO_Customer_ID: '100', Billing_Email: cfg.ownerEmail || '' } }),
    qbListEntities: async () => [{ id: '100', parent_id: '' }],
    qbApi: async (env, path) => {
      w.calls.push('GET ' + path);
      if (cfg.lookupThrows) throw new Error('QuickBooks 503 service unavailable');
      if (cfg.lookupFault) return { Fault: { Error: [{ Message: 'Token expired' }] } };
      const id = decodeURIComponent(path.split('?')[0].split('/')[1]);
      return { Invoice: Object.assign({ Id: id, DocNumber: 'D' + id, Balance: 125, CustomerRef: { value: '100', name: 'Pat Owner' }, BillEmail: cfg.noEmail ? undefined : { Address: 'pat@example.test' } }, cfg.invoice || {}) };
    },
    fetch: async (url, init) => {
      w.calls.push(init.method + ' ' + url);
      if (cfg.fetchThrows) throw new Error('network down');
      const r = cfg.sendReply || { ok: true, status: 200, json: { Invoice: { Id: '9', EmailStatus: 'EmailSent' } } };
      return { ok: r.ok, status: r.status, json: async () => { if (r.unreadable) throw new Error('bad json'); return r.json; } };
    },
    env: { QB_REALM_ID: 'R1' },
  };
  const fn = new Function(...Object.keys(stub), consts + '\n' + grab('arReminderLog', true) + '\n' + grab('arReportPayLink', true) + '\n' + grab('arRemind', true) + '\nreturn { arReminderLog, arReportPayLink, arRemind };')(...Object.values(stub));
  return Object.assign(w, fn, { env: stub.env });
}
const pay = (w, id) => w.arReportPayLink(w.env, { t: 'link', invoice_id: id || '55' });
const rem = (w, ids, extra) => w.arRemind(w.env, Object.assign({ invoice_ids: ids || ['55'] }, extra || {}));
const ledger = (w) => w.rows.filter(r => r.tab === 'AR_Reminders').map(r => r.row);

// ── happy path ──
{
  const w = world();
  const r = await pay(w);
  t('happy: answer is {ok, sent_to_email, email} as before', r.status === 200 && r.body.ok === true && r.body.sent_to_email === true && r.body.email === 'pat@example.test', r);
  t('happy: no failure row', w.fails.length === 0, w.fails);
  const l = ledger(w);
  t('happy: one AR_Reminders row, Result sent, By ar-report-paylink', l.length === 1 && l[0].Result === 'sent' && l[0].By === 'ar-report-paylink' && l[0].Invoice_ID === '55' && l[0].Customer === 'Pat Owner' && l[0].Amount === '125.00' && l[0].Email === 'pat@example.test' && l[0].Doc === 'D55', l);
}
// ── lookup failure ──
for (const [why, cfg] of [['QuickBooks throws', { lookupThrows: true }], ['QuickBooks answers a Fault', { lookupFault: true }]]) {
  const w = world(cfg);
  const r = await pay(w, '77');
  t('lookup (' + why + '): 502 with the unchanged customer message', r.status === 502 && r.body.error === 'lookup_failed' && r.body.message === CUSTOMER_MSG.lookup, r);
  t('lookup (' + why + '): exactly one P1 failure row naming the invoice id and QuickBooks as the source', w.fails.length === 1 && w.fails[0].where === 'arReportPayLink:lookup' && w.fails[0].severity === 'P1' && w.fails[0].ref === '77' && w.fails[0].source === 'quickbooks', w.fails);
  t('lookup (' + why + '): the failure carries the real reason', cfg.lookupFault ? /Token expired/.test(w.fails[0].message) : /503 service unavailable/.test(w.fails[0].message), w.fails[0]);
  t('lookup (' + why + '): nothing was sent to QuickBooks', !w.calls.some(c => c.startsWith('POST')), w.calls);
}
// ── send failures ──
const SENDS = [
  ['HTTP 500', { sendReply: { ok: false, status: 500, json: { Fault: { Error: [{ Message: 'Business validation error' }] } } } }, /HTTP 500.*Business validation error/],
  ['a Fault inside a 200', { sendReply: { ok: true, status: 200, json: { Fault: { Error: [{ Message: 'Email address invalid' }] } } } }, /Email address invalid/],
  ['no Invoice in the answer', { sendReply: { ok: true, status: 200, json: { time: 'x' } } }, /send not confirmed/],
  ['an unreadable answer', { sendReply: { ok: true, status: 200, unreadable: true } }, /send not confirmed/],
  ['EmailStatus NeedToSend in a 200', { sendReply: { ok: true, status: 200, json: { Invoice: { Id: '9', EmailStatus: 'NeedToSend' } } } }, /EmailStatus=NeedToSend/],
  ['a network error', { fetchThrows: true }, /network down/],
];
for (const [why, cfg, re] of SENDS) {
  const w = world(cfg);
  const r = await pay(w, '88');
  t('send (' + why + '): 502 send_failed with the unchanged customer message, never sent_to_email', r.status === 502 && r.body.error === 'send_failed' && r.body.message === CUSTOMER_MSG.send && !('sent_to_email' in r.body), r);
  t('send (' + why + '): exactly one P1 failure row with the reason and the invoice id', w.fails.length === 1 && w.fails[0].where === 'arReportPayLink:send' && w.fails[0].severity === 'P1' && w.fails[0].ref === '88' && re.test(w.fails[0].message), w.fails);
  const l = ledger(w);
  t('send (' + why + '): one AR_Reminders row whose Result starts with failed', l.length === 1 && /^failed: /.test(l[0].Result) && re.test(l[0].Result) && l[0].By === 'ar-report-paylink' && l[0].Invoice_ID === '88', l);
}
// ── no email ──
{
  const w = world({ noEmail: true });
  const r = await pay(w);
  t('no email: 400 with the unchanged message', r.status === 400 && r.body.error === 'no_email' && r.body.message === CUSTOMER_MSG.noEmail, r);
  t('no email: one P2 failure row, no send attempted, no ledger row', w.fails.length === 1 && w.fails[0].severity === 'P2' && w.fails[0].where === 'arReportPayLink:noEmail' && !w.calls.some(c => c.startsWith('POST')) && ledger(w).length === 0, { f: w.fails, c: w.calls });
}
// ── already paid and hosted pay link stay as they were ──
{
  const w = world({ invoice: { Balance: 0 } });
  const r = await pay(w);
  t('already paid: unchanged answer, nothing logged, no send', r.status === 200 && r.body.paid === true && w.fails.length === 0 && ledger(w).length === 0 && !w.calls.some(c => c.startsWith('POST')), r);
  const w2 = world({ invoice: { InvoiceLink: 'https://pay.example.test/x' } });
  const r2 = await pay(w2);
  t('hosted pay link: redirect as before, nothing logged', r2.status === 200 && r2.body.redirect === 'https://pay.example.test/x' && w2.fails.length === 0 && ledger(w2).length === 0, r2);
}
// ── a failing AR_Reminders write never changes the customer's answer ──
{
  const w = world({ addRowFails: true });
  const r = await pay(w);
  t('log write fails on a good send: the customer still gets sent_to_email', r.status === 200 && r.body.sent_to_email === true, r);
  t('log write fails: exactly one P1 failure row says so', w.fails.length === 1 && w.fails[0].where === 'arReminderLog' && w.fails[0].severity === 'P1' && w.fails[0].source === 'write', w.fails);
  const w2 = world({ addRowFails: true, fetchThrows: true });
  const r2 = await pay(w2);
  t('log write fails on a failed send: still the unchanged send_failed answer', r2.status === 502 && r2.body.message === CUSTOMER_MSG.send, r2);
  t('...with BOTH the send failure and the log failure in the failure log', w2.fails.map(f => f.where).sort().join() === 'arReminderLog,arReportPayLink:send', w2.fails);
  const w3 = world({ columnsFail: true });
  const r3 = await pay(w3);
  t('ensureColumns failing is reported (P1) and does not change the answer', r3.status === 200 && w3.fails.some(f => f.where === 'arReminderLog'), w3.fails);
}
// ── arRemind (Command Center reminders) ──
{
  const w = world();
  const r = await rem(w, ['1', '2']);
  const l = ledger(w);
  t('arRemind: two good sends, two sent rows, By command-center, unchanged counts', r.body.sent === 2 && l.length === 2 && l.every(x => x.Result === 'sent' && x.By === 'command-center'), { b: r.body, l });
  const w2 = world({ sendReply: { ok: true, status: 200, json: { Invoice: { Id: '9', EmailStatus: 'NeedToSend' } } } });
  const r2 = await rem(w2, ['3'], { by: 'brett' });
  const l2 = ledger(w2);
  t('arRemind: a failed send still answers sent:false with the reason (as before)', r2.body.items[0].sent === false && /EmailStatus=NeedToSend/.test(r2.body.items[0].reason) && r2.body.sent === 0, r2.body);
  t('arRemind: ...and now ALSO writes an AR_Reminders row whose Result starts with failed', l2.length === 1 && /^failed: .*NeedToSend/.test(l2[0].Result) && l2[0].By === 'brett' && l2[0].Invoice_ID === '3', l2);
  const w3 = world();
  const r3 = await rem(w3, ['4'], { preview: true });
  t('arRemind preview writes nothing and sends nothing', r3.body.preview === true && ledger(w3).length === 0 && !w3.calls.some(c => c.startsWith('POST')), { b: r3.body, c: w3.calls });
  const w4 = world({ addRowFails: true });
  const r4 = await rem(w4, ['5']);
  t('arRemind: a failing log write is a P1 row and never changes the answer', r4.body.sent === 1 && w4.fails.length === 1 && w4.fails[0].where === 'arReminderLog', { b: r4.body, f: w4.fails });
}
// ── the house rules, read from the code ──
{
  const fnSrc = grab('arReminderLog', true) + grab('arReportPayLink', true) + grab('arRemind', true);
  t('no ensureTab in the AR reminder / pay-link code', !/ensureTab\(/.test(fnSrc));
  t('no swallowing catch in the code this change touches (every catch reports or answers)', !/catch\s*\(\w*\)\s*\{\s*\}/.test(fnSrc));
  t('the customer-facing strings are exactly the old ones', Object.values(CUSTOMER_MSG).every(m => src.includes(m)));
  t('the customer-chain check still comes BEFORE any QuickBooks send in arReportPayLink', (() => { const f = grab('arReportPayLink', true); return f.indexOf("'not_authorized'") > 0 && f.indexOf("'not_authorized'") < f.indexOf('/send?minorversion'); })());
}
console.log('ar-paylink-failures: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
