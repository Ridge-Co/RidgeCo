// Build Queue v3, PR A (Dec 17 2026): new columns, the new /ops-queue-stage fields, the freshPr rule, the SAFE default and the narrowed diff guard.
// Pulls the REAL functions out of worker.js. The risk guard is also run against REAL past diffs of this repo (test/fixtures/queue-v3/*.diff,
// cut with `git show -U0` from merged PRs): money / QuickBooks / text-send PRs must stay GATED, display-only and docs-only PRs must be SAFE.
import fs from 'fs';
import assert from 'node:assert';
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
function grab(name) {
  const i = src.indexOf('function ' + name + '(');
  if (i < 0) throw new Error('missing ' + name);
  let d = 0, j = src.indexOf('{', src.indexOf(')', i));
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  const start = src.slice(i - 6, i) === 'async ' ? i - 6 : i;
  return src.slice(start, j + 1);
}
function grabConst(name) {
  const i = src.indexOf('const ' + name + ' = ');
  if (i < 0) throw new Error('missing const ' + name);
  let d = 0, j = i;
  for (; j < src.length; j++) { const c = src[j]; if ('[({'.includes(c)) d++; else if ('])}'.includes(c)) d--; else if (c === ';' && d === 0) break; }
  return src.slice(i, j + 1);
}
let n = 0;
const ok = (c, m) => { assert.ok(c, m); n++; };
const eq = (a, b, m) => { assert.deepStrictEqual(a, b, m); n++; };

const CONSTS = ['OPS_QUEUE_COLS', 'QUEUE_STAGES', 'QUEUE_SHIPPED_STAGES', 'QUEUE_STAGE_FAMILY', 'QUEUE_STUCK_MS', 'QUEUE_STAGE_LOG_MAX', 'QUEUE_BULK_MAX', 'QUEUE_KINDS',
  'QUEUE_STAGE_FIELDS', 'QUEUE_STAGE_ADMIN_FIELDS', 'QUEUE_BLOCKED_ON', 'QUEUE_TOKEN_FROM', 'QUEUE_TOKEN_TO', 'QUEUE_RISK_RULES'];
const FNS = ['isSnoozed', 'snoozeUntilFromDays', 'cleanPrNumber', 'prStateToBuildState', 'queueLegacyStage', 'queueStageOf', 'queueStuckInfo', 'queueLogAppend',
  'queueRiskGuard', 'queueRiskGuardText', 'queueRowText', 'queueResolveRisk', 'queueStagePlan', 'queueActorOf', 'queueSyncStageFields', 'queueDeployVerdict'];
const L = new Function(CONSTS.map(grabConst).join('\n') + '\n' + FNS.map(grab).join('\n') + '\nreturn { ' + CONSTS.concat(FNS).join(', ') + ' };')();

// ── 1. columns ────────────────────────────────────────────────────────────────────────────────────────────
for (const c of ['Kind', 'Plain_Impact', 'Merge_Requested_At', 'Merge_Result', 'PR_Verdict', 'Overlap_Verdict']) ok(L.OPS_QUEUE_COLS.includes(c), 'OPS_QUEUE_COLS has ' + c);
eq(L.OPS_QUEUE_COLS.length, new Set(L.OPS_QUEUE_COLS).size, 'no duplicate columns');
ok(!L.QUEUE_STAGES.includes('merge_requested'), 'no new stage was added (queue_sync would undo it)');
eq(L.QUEUE_KINDS, ['proposal', 'brief', 'plan', 'pr', 'switch_on', 'branch'], 'the six kinds');
// GET /ops-queue returns whole rows, so new columns come back with no code change
ok(/rows = v\.slice\(1\)\.map\(r => \{ const o = \{\}; hs\.forEach/.test(grab('opsQueueRead')), 'opsQueueRead returns every sheet column');

// ── 2. /ops-queue-stage fields ───────────────────────────────────────────────────────────────────────────
const NOW = Date.parse('2026-12-17T15:00:00Z'), H = 3600000;
const row = (o) => Object.assign({ ID: '1', Title: 'T', Status: 'greenlit' }, o || {});
const plan = (r, req, admin = true) => L.queueStagePlan(r, req, { admin, actor: admin ? 'Brett' : 'queue token', nowMs: NOW });
const PR = row({ Status: 'done', Build_State: 'pr_open', Stage: 'pr_open', PR_Number: '752', Risk_Class: 'GATED' });
let p = plan(PR, { id: '1', merge_requested: true });
ok(p.ok && p.fields.Merge_Requested_At === '2026-12-17T15:00:00.000Z' && p.fields.Stage === undefined, 'merge_requested:true on pr_open with a PR number sets Merge_Requested_At and nothing about the stage');
p = plan(row({ Status: 'done', Build_State: 'pr_open', Stage: 'pr_open', PR_Number: '752', Merge_Requested_At: 'x', Merge_Result: 'needs check' }), { id: '1', merge_requested: false });
ok(p.ok && p.fields.Merge_Requested_At === '' && p.fields.Merge_Result === undefined, 'merge_requested:false clears the tap');
p = plan(row({ Stage: 'review', Status: 'proposed' }), { id: '1', merge_requested: true });
ok(!p.ok && p.status === 409 && /PR is open/.test(p.error), 'merge cannot be requested on a row that is not pr_open');
p = plan(row({ Status: 'done', Build_State: 'pr_open', Stage: 'pr_open' }), { id: '1', merge_requested: true });
ok(!p.ok && p.status === 409, 'merge cannot be requested without a PR number');
p = plan(PR, { id: '1', merge_requested: 'yes' });
ok(!p.ok && p.status === 400, 'merge_requested must be a boolean');
p = plan(PR, { id: '1', merge_requested: true }, false);
ok(!p.ok && p.status === 403 && /merge/.test(p.error), 'a token cannot set merge_requested (queue v3 C: it may only clear a tap)');
p = plan(PR, { id: '1', merge_requested: true, merge_result: 'old' });
ok(p.ok && p.fields.Merge_Result === 'old', 'a new tap clears Merge_Result unless the caller sends one');
p = plan(row({ Status: 'done', Build_State: 'pr_open', Stage: 'pr_open', PR_Number: '752', Merge_Result: 'needs check' }), { id: '1', merge_requested: true });
ok(p.ok && p.fields.Merge_Result === '', 'a new tap starts with a clean Merge_Result');
// moving away from pr_open spends the tap
p = plan(row({ Status: 'done', Build_State: 'pr_open', Stage: 'pr_open', PR_Number: '752', Merge_Requested_At: 'x', Risk_Class: 'SAFE' }), { id: '1', stage: 'merged' });
ok(p.ok && p.fields.Merge_Requested_At === '', 'moving to merged clears Merge_Requested_At');
p = plan(row({ Status: 'done', Build_State: 'pr_open', Stage: 'pr_open', PR_Number: '752', Merge_Requested_At: 'x' }), { id: '1', stage: 'snoozed', snooze_days: 21 });
ok(p.ok && p.fields.Merge_Requested_At === '', 'snoozing clears Merge_Requested_At');
// token-settable fields
for (const [k, v, cell] of [['merge_result', 'branch is behind main', 'Merge_Result'], ['overlap_verdict', 'Combined into #12: same page', 'Overlap_Verdict'], ['plain_impact', 'Brett sees every PR in one list', 'Plain_Impact'], ['kind', 'brief', 'Kind'], ['pr_verdict', { verdict: 'ready', reason: 'checks green, main unchanged', head: 'abc123', files: ['a.js'], main_shas: { 'a.js': 'def456' }, at: '2026-12-17T15:00:00Z' }, 'PR_Verdict']]) {
  p = plan(row(), { id: '1', [k]: v }, false);
  ok(p.ok && p.fields[cell] === (typeof v === 'object' ? JSON.stringify(Object.assign({}, v, { by: 'queue token' })) : v), 'a token can set ' + k + ' (queue v3 C: pr_verdict also carries who wrote it)');
  p = plan(row(), { id: '1', [k]: v }, true);
  ok(p.ok && p.fields[cell] !== undefined, 'Brett can set ' + k + ' too');
}
p = plan(row(), { id: '1', kind: 'nonsense' }); ok(!p.ok && p.status === 400, 'unknown kind is 400');
p = plan(row({ Kind: 'pr' }), { id: '1', kind: '' }); ok(p.ok && p.fields.Kind === '', 'blank kind (= proposal) is allowed');
const PV = { verdict: 'needs_update', reason: 'main changed a file this PR touches', head: 'abc', files: ['worker.js'], main_shas: { 'worker.js': 'def' }, at: '2026-12-17T15:00:00Z' };
for (const [bad, why] of [[{ verdict: 'green' }, 'unknown verdict'], [Object.assign({}, PV, { reason: '' }), 'blank reason'], [Object.assign({}, PV, { head: 5 }), 'head not text'], [Object.assign({}, PV, { files: 'a' }), 'files not a list'],
  [Object.assign({}, PV, { main_shas: null }), 'no main_shas'], [Object.assign({}, PV, { at: 'yesterday' }), 'bad date'], [[PV], 'a list, not an object']]) {
  p = plan(row(), { id: '1', pr_verdict: bad }); ok(!p.ok && p.status === 400 && /pr_verdict/.test(p.error), 'pr_verdict shape: refused (' + why + ')');
}
for (const v of ['ready', 'needs_update', 'conflicts', 'replaced', 'needs_check']) { p = plan(row(), { id: '1', pr_verdict: Object.assign({}, PV, { verdict: v }) }, false); ok(p.ok, 'pr_verdict shape: ' + v + ' is accepted'); }
p = plan(row({ PR_Verdict: '{}' }), { id: '1', pr_verdict: '' }); ok(p.ok && p.fields.PR_Verdict === '', 'pr_verdict can be cleared with blank');
p = plan(row(), { id: '1', pr_verdict: 'not json' }); ok(!p.ok && p.status === 400, 'pr_verdict must be valid JSON');
p = plan(row(), { id: '1', pr_verdict: '{"a":"' + 'x'.repeat(4100) + '"}' }); ok(!p.ok && p.status === 400, 'pr_verdict over 4000 characters is refused');
p = plan(row(), { id: '1', plain_impact: 5 }); ok(!p.ok && p.status === 400, 'plain_impact must be text');
p = plan(row(), { id: '1', bogus: 1 }); ok(!p.ok && p.status === 400 && /unknown field/.test(p.error), 'unknown fields are still 400');
p = plan(null, { id: '1', kind: 'pr' }); ok(!p.ok && p.status === 404, 'unknown id is still 404');
// sync leaves the tap alone, except when the PR merges
const prRow = row({ Status: 'done', Build_State: 'pr_open', Stage: 'pr_open', PR_Number: '752', Merge_Requested_At: 'x', Merge_Result: 'needs check' });
let f = L.queueSyncStageFields(prRow, 'pr_open', { state: 'open' }, '752', NOW);
ok(f.Merge_Requested_At === undefined && f.Merge_Result === undefined, 'queue_sync on an open PR does not touch Merge_Requested_At / Merge_Result');
f = L.queueSyncStageFields(prRow, 'live', { merged_at: '2026-12-17T14:00:00Z' }, '752', NOW);
ok(f.Stage === 'merged' && f.Merge_Requested_At === '' && f.Merge_Result === undefined, 'queue_sync clears Merge_Requested_At when the PR merges, leaves Merge_Result');
f = L.queueSyncStageFields(row({ Status: 'done', Build_State: 'pr_open', Stage: 'pr_open', PR_Number: '752' }), 'live', { merged_at: '2026-12-17T14:00:00Z' }, '752', NOW);
ok(f.Stage === 'merged' && f.Merge_Requested_At === undefined, 'a merge with no tap writes no extra cell');
ok(/Merge_Requested_At: ''/.test(grab('queueDeployStep')), 'the merged -> live step clears Merge_Requested_At too');

// ── 3. freshPr: a Kind=pr row keeps its PR number ────────────────────────────────────────────────────────
const prKind = row({ Kind: 'pr', Status: 'done', Build_State: 'pr_open', Stage: 'pr_open', PR_Number: '752', Risk_Class: 'GATED' });
p = plan(prKind, { id: '1', stage: 'snoozed', snooze_days: 21 });
ok(p.ok && p.fields.PR_Number === undefined, 'Kind=pr: snooze keeps PR_Number');
p = plan(prKind, { id: '1', stage: 'review' });
ok(p.ok && p.fields.PR_Number === undefined, 'Kind=pr: send back keeps PR_Number');
p = plan(Object.assign({}, prKind, { Stage: 'snoozed' }), { id: '1', stage: 'approved' });
ok(p.ok && p.fields.PR_Number === undefined, 'Kind=pr: re-approve keeps PR_Number');
p = plan(Object.assign({}, prKind, { Kind: '' }), { id: '1', stage: 'review' });
ok(p.ok && p.fields.PR_Number === '', 'a normal row still clears PR_Number when sent back (a rebuild starts clean)');

// ── 4. risk default ──────────────────────────────────────────────────────────────────────────────────────
eq(L.queueResolveRisk('', {}), { risk: 'SAFE', reason: 'default safe' }, 'blank -> SAFE, reason "default safe"');
eq(L.queueResolveRisk('AUTO', { Title: 'Fix the invoice total' }), { risk: 'SAFE', reason: 'default safe' }, 'AUTO -> SAFE whatever the wording');
eq(L.queueResolveRisk('GATED', {}).risk, 'GATED', 'explicit GATED stays GATED');
eq(L.queueResolveRisk('SAFE', {}).risk, 'SAFE', 'explicit SAFE stays SAFE');
eq(L.queueResolveRisk('safe-ish', {}).risk, 'GATED', 'a misspelt label stays GATED');
p = plan(row({ Status: 'proposed', Title: 'TEST-Fix the invoice total' }), { id: '1', stage: 'approved' });
ok(p.ok && p.fields.Risk_Class === 'SAFE' && p.risk === 'SAFE', 'approving with no risk stores SAFE');
p = plan(row({ Status: 'proposed' }), { id: '1', stage: 'approved', risk_class: 'GATED' });
ok(p.fields.Risk_Class === 'GATED', 'approving with an explicit GATED stores GATED');
ok(/queueResolveRisk\(body\.risk_class\)/.test(grab('opsQueueUpdate')), 'opsQueueUpdate resolves AUTO the same way');

// ── 4b. the narrowed diff guard, unit lines ─────────────────────────────────────────────────────────────
const g = (inp) => L.queueRiskGuard(inp);
const patch = (lines) => '@@ -1,3 +1,4 @@\n context line\n' + lines.join('\n') + '\n another context line';
const w = (lines, filename = 'worker.js') => g({ files: [{ filename, patch: patch(lines) }], label: 'SAFE' });
// still GATED
for (const [line, key] of [['+  const total = money2(a * b);', 'money'], ['+  subtotal += line.qty * line.rate;', 'money'], ['+  const r = await qbCreateInvoice(env, x);', 'quickbooks'], ['+  Line: [{ DetailType: "SalesItemLineDetail", Amount: x }],', 'money'],
  ['+  await qbPayBills(env, ids);', 'quickbooks'], ['+  const instant_fee = 10;', 'money'], ['+  await createRefund(env, id);', 'money'], ['+  await sendSms(env, to, msg);', 'sms'], ['+  await gmailSendEmail(env, o);', 'sms'],
  ['+  await addRow(env, \'Message_Queue\', row);', 'sms'], ['+  const s = await verifySessionToken(t, k);', 'auth'], ['+  if (pin === row.PIN) go();', 'auth'], ['+  row.Phone = normalizePhone(v);', 'contacts'], ['+  vendor.email = body.email;', 'contacts']]) {
  const v = w([line]);
  ok(v.risk === 'GATED' && v.reasons.some(x => x.rule === key), 'GATED (' + key + '): ' + line.slice(0, 50));
}
// no longer GATED: plain mentions
for (const line of ['+  // the invoice total is shown here', '+  /* QuickBooks sync note */', '+ * sends an SMS to the owner', '+  const label = "Invoice amount due";', '+  showToast("Enter your PIN to continue");', '+  const note = "text the vendor via QuickBooks";', '+  const id = invoice.ID;']) {
  const v = w([line]);
  ok(v.risk === 'SAFE', 'SAFE (plain mention): ' + line.slice(0, 50));
}
let v = w(['+    <div class="inv-row">Invoice total and amount due</div>', '+    <button>Send text to the tenant</button>', '+    <td>Paid by QuickBooks</td>'], 'index.html');
ok(v.risk === 'SAFE', 'SAFE: HTML text and labels that only mention money words');
v = w(['+      var total = a + b;'], 'index.html');
ok(v.risk === 'GATED', 'GATED: money math inside an HTML page script');
ok(g({ files: ['context/notes/x.md', 'test/a.test.mjs'], label: 'SAFE' }).risk === 'SAFE', 'notes and tests never gate');
ok(g({ files: [{ filename: 'context/notes/x.md', patch: patch(['+  await qbCreateInvoice(env, x);']) }], label: 'SAFE' }).risk === 'SAFE', 'markdown / context patches are not read as code');
ok(g({ files: ['test-login.js'], label: 'SAFE' }).risk === 'GATED' && g({ files: ['.github/workflows/x.yml'], label: 'SAFE' }).risk === 'GATED', 'sign-in files and workflows still gate by path');
ok(g({ files: [{ filename: 'worker.js', patch_missing: true }], label: 'SAFE' }).risk === 'GATED' && g({ files: [] }).risk === 'GATED' && g({ files: ['a.js'], truncated: true }).risk === 'GATED', 'still fails closed: unreadable, empty, truncated');
eq(g({ files: ['proposals.html'], label: 'GATED' }).risk, 'GATED', 'an explicit GATED label can never be loosened by the guard');

// ── 4c. REAL past diffs ──────────────────────────────────────────────────────────────────────────────────
const FX = new URL('./fixtures/queue-v3/', import.meta.url);
const real = (sha) => g({ diff: fs.readFileSync(new URL(sha + '.diff', FX), 'utf8'), label: 'SAFE' });
for (const [sha, what] of [['a723b87c', 'W-9 BillPayment query (QuickBooks)'], ['05c3b759', 'Repairable Invoices (raise a sent invoice)'], ['e12d8741', 'daily digest and Ops Review emails (send path)']]) {
  const r = real(sha);
  ok(r.risk === 'GATED' && r.forced, 'real PR ' + sha + ' (' + what + ') is GATED: ' + r.reason.slice(0, 80));
}
for (const [sha, what] of [['8e1594e5', 'staging banner CSS on fix-check.html'], ['cc976d5f', 'Tasks sync no longer redraws while typing'], ['f21f2453', 'queue sync failure wording'], ['fc63f171', 'Who To Pay bank label'], ['3c389ba8', 'auto-update waits while work is in progress']]) {
  const r = real(sha);
  ok(r.risk === 'SAFE' && !r.forced, 'real PR ' + sha + ' (' + what + ') is SAFE' + (r.reason ? ': ' + r.reason : ''));
}
const docsSha = fs.readdirSync(FX).map(x => x.replace('.diff', '')).find(x => !['a723b87c', '05c3b759', 'e12d8741', '8e1594e5', 'cc976d5f', 'f21f2453', 'fc63f171', '3c389ba8'].includes(x));
ok(docsSha && real(docsSha).risk === 'SAFE', 'a real docs-only PR full of invoice / QuickBooks wording is SAFE');

// ── 7. round 2 (independent review): send paths, money, files, access, fail-closed, reasons ────────────
const gw = (lines, filename = 'worker.js') => g({ files: [{ filename, patch: patch(lines) }], label: 'SAFE' });
// B1: a call to ANY function whose name has send / notify / sms / email in it is GATED
const senderNames = Array.from(new Set((src.match(/(?:async\s+)?function\s+\w*(?:send|notify|sms|email)\w*\s*\(/gi) || []).map(x => /function\s+(\w+)/.exec(x)[1])));
ok(senderNames.length > 60, 'found the real sender functions in worker.js (' + senderNames.length + ')');
for (const name of senderNames.concat(['notifyVendorTemplated', 'sendTemplatedSms', 'sendPinMessage', 'welcomeSend', 'scopeProposalSend', 'arReportSend', 'ownerSummarySend', 'woShareSend', 'sendCustomMessage', 'mqSendQueuedRow'])) {
  const v = gw(['+  await ' + name + '(env, x);']);
  if (!(v.risk === 'GATED' && v.reasons.some(x => x.rule === 'sms'))) assert.fail('a call to ' + name + ' read SAFE');
}
n++;
for (const [line, key, what] of [['+  await sendText(env, tenant.Phone, msg);', 'sms', 'unknown sender'], ['+  await gmailSend(env, to, subj, html);', 'sms', 'gmailSend'], ["+  await fetch('https://api.resend.com/emails', { method: 'POST', body });", 'sms', 'resend fetch'],
  ['+  await addRow(env, MSG_TAB, { To: phone, Body: msg });', 'sms', 'queue insert by constant'], ['+  /* note */ await sendSms(env, to, msg);', 'sms', 'code after a block comment'], ['+  const s = `${await sendSms(env, to, msg)}`;', 'sms', 'call inside a template string']]) {
  const v = gw([line]); ok(v.risk === 'GATED' && v.reasons.some(x => x.rule === key), 'GATED (' + what + ')');
}
ok(gw(['+  const x = 1; // sendSms(env, to, msg)']).risk === 'SAFE', 'a trailing comment that names a sender is still SAFE');
v = real('9b479516'); ok(v.risk === 'GATED' && /notifyVendorTemplated/.test(v.plain) && /ensureColumns/.test(v.plain), 'real PR #695 (scope return to work order) is GATED, and says why in plain words: ' + v.plain.slice(0, 90));
// B2: money
for (const line of ['-const MARKUP_RATE = 0.30;\n+const MARKUP_RATE = 0.35;', '-  const CARD_FEE_PCT = 0.03;\n+  const CARD_FEE_PCT = 0.05;', '+  const lineTotal = qty * unitPrice;', '+    Amount: Math.round(hours * rate * 100) / 100,', '+  line.Amount = hours * rate;',
  '+  const customerPrice = vendorCost * 1.35;', '+  const LABOR_RATE = 95;', "+  await updateRow(env, 'Invoices', id, { Status: 'paid' });", "+  await updateRow(env, 'Vendor_Bills', id, { Amount: amt });", '-  return Math.round(x * 100) / 100;\n+  return Math.floor(x * 100) / 100;']) {
  v = gw(line.split('\n')); ok(v.risk === 'GATED' && v.reasons.some(x => x.rule === 'money'), 'GATED (money): ' + line.replace(/\n/g, ' | ').slice(0, 60));
}
v = gw(['+  <td>${(qty*price).toFixed(2)}</td>'], 'vendor.html'); ok(v.risk === 'GATED', 'GATED (money): inline price math inside an HTML template');
v = gw(['+  const total = hours * rate + materials;'], 'vendor.html'); ok(v.risk === 'GATED', 'GATED (money): money math in an HTML script');
for (const line of ['+  <div class="total-row">Total due</div>', '+  // total = qty * price', '+  const label = "Rate: " + "per hour";', '+  .price-tag { margin: 0 auto; color: red; }', '+  const generated = feedback.separate;']) {
  v = gw([line], 'vendor.html'); ok(v.risk === 'SAFE', 'SAFE (money word in a label, comment or style): ' + line.slice(0, 50));
}
// B3: files
for (const [file, body] of [['context/sheet-ops/pending.json', '+{"ops":[]}'], ['context/sheet-ops/run_ops.py', '+print(1)'], ['.github/scripts/x.sh', '+echo 1'], ['context/job.yml', '+a: 1'], ['.github/workflows/y.yml', '+a: 1']]) {
  v = g({ files: [{ filename: file, patch: '@@\n' + body }], label: 'SAFE' }); ok(v.risk === 'GATED' && v.forced, 'GATED (runs on its own or against the live Sheet): ' + file);
}
ok(g({ files: [{ filename: 'src/test/handler.js', patch: patch(['+  await sendSms(env, to, msg);']) }] }).risk === 'GATED', 'a nested test/ folder is not skipped');
ok(g({ files: [{ filename: 'docs/a.md', patch: patch(['+  await sendSms(env, to, msg);']) }, { filename: 'test/x.test.mjs', patch: patch(['+  await sendSms(env, to, msg);']) }] }).risk === 'SAFE', '.md anywhere and root test/*.test.mjs are skipped');
// B4: access widening and schema
for (const [line, what] of [["+  '/wo/new-route',", 'a bare route string'], ["+  if (path === '/wo/push-to-scope') return handle(req);", 'a new route dispatch'], ['+  const c = row.Lockbox_Code;', 'lockbox'], ['+  x.access_code = y;', 'access code'], ['+  const d = row.Door_Code;', 'door code'],
  ['+  const k = gate_code;', 'gate code'], ['+  const k = KEY_CODE;', 'key code'], ["+  await ensureColumns(env, 'Tenants', ['X']);", 'ensureColumns'], ["+const NEW_COLS = ['a'];", 'a *_COLS list']]) {
  v = gw([line]); ok(v.risk === 'GATED', 'GATED (' + what + ')');
}
ok(gw(['+  if (e.keyCode === 13) go();']).risk === 'SAFE', 'a keyboard keyCode check is not an access code');
// B5: fail closed
for (const f of ['run.py', 'x.sh', 'a.yml', 'b.gs', 'c.html', 'd.json', 'e.js']) ok(g({ files: [f], label: 'SAFE' }).risk === 'GATED', 'a code file listed with no diff is GATED: ' + f);
ok(g({ files: ['notes.md'], label: 'SAFE' }).risk === 'SAFE', 'a .md listed with no diff is fine');
ok(g({ files: [{ filename: 'x.py', patch_missing: true }] }).reasons.some(x => x.rule === 'unreadable'), 'py / sh / yml diffs left out by GitHub are unreadable');
ok(/css\|py\|sh/.test(grab('opsQueueRiskCheck')), 'risk-check marks py / sh / yml diffs that GitHub left out');
// S2: Risk_Reason
ok(L.OPS_QUEUE_COLS.includes('Risk_Reason'), 'OPS_QUEUE_COLS has Risk_Reason');
ok(/Risk_Reason/.test(grab('opsQueueRiskCheck')) && /\.plain/.test(grab('opsQueueRiskCheck')), 'risk-check writes Risk_Class GATED and Risk_Reason (plain words) to a queue row when given its id');
v = gw(['+  await notifyVendorTemplated(env, a, b, c);']); ok(v.plain === 'sends a text or email (notifyVendorTemplated)', 'plain reason names the sender: ' + v.plain);
// S3: a PR closed without merging cannot keep a merge request
f = L.queueSyncStageFields(prRow, 'pr_closed', { state: 'closed' }, '752', NOW);
ok(f.Merge_Requested_At === '' && f.Stage === 'blocked', 'queue_sync: PR closed without merging clears Merge_Requested_At');
f = L.queueSyncStageFields(row({ Status: 'held', Build_State: 'held', Stage: 'blocked', Blocked_Reason: 'closed', PR_Number: '752', Merge_Requested_At: 'x' }), 'pr_closed', { state: 'closed' }, '752', NOW);
ok(f.Merge_Requested_At === '', 'queue_sync: an already-blocked row still clears a stale merge request');
// NIT: only Brett's own approval defaults SAFE
const blank = row({ Status: 'proposed', Stage: 'approved' });
p = plan(Object.assign({}, blank, { Status: 'greenlit' }), { id: '1', stage: 'queued' }, false);
ok(p.ok && p.fields.Risk_Class === 'GATED', 'a token moving a blank-risk row to queued stores GATED');
p = plan(Object.assign({}, blank, { Status: 'greenlit' }), { id: '1', stage: 'queued' }, true);
ok(p.ok && p.fields.Risk_Class === 'SAFE', "Brett's own approval of a blank-risk row stores SAFE");

// ── 8. round 3: config switch-on, contact writes, router bypass, neutral money math, raw-string sends, scripts, Risk_Checked_At ────────
const bad3 = [
  ['config: setConfigKey', 'worker.js', "+  await setConfigKey(env, 'VENDOR_AUTO_TEXT_ENABLED', 'TRUE');", 'config'],
  ['config: setConfig', 'worker.js', "+  await setConfig(env, 'VENDOR_AUTO_TEXT_ENABLED', 'TRUE');", 'config'],
  ['config: Config tab write', 'worker.js', "+  await updateRow(env, 'Config', 'STR_DIGEST_ENABLED', { Value: 'TRUE' });", 'config'],
  ['contacts: spread into Tenants', 'worker.js', "+  await updateRow(env, 'Tenants', id, { ...body });", 'contacts'],
  ['contacts: A1 range on Owners', 'worker.js', "+  await sheetsUpdate(env, 'Owners!D' + r, [[newEmail]]);", 'contacts'],
  ['contacts: Vendors append', 'worker.js', "+  await appendRow(env, 'Vendors', row);", 'contacts'],
  ['contacts: Owner_Users write', 'worker.js', "+  await updateRow(env, 'Owner_Users', id, patch);", 'contacts'],
  ['contacts: E-mail key', 'worker.js', "+  const patch = { 'E-mail': body.e };", 'contacts'],
  ['auth: header admin', 'worker.js', "+  if (request.headers.get('X-Admin') === '1') admin = true;", 'auth'],
  ['auth: query bypass', 'worker.js', "+  if (url.searchParams.get('debug')) return await handleAdmin(request, env);", 'auth'],
  ['money: discount', 'worker.js', '+  const discounted = base - base * 0.1;', 'money'],
  ['money: qty * unit', 'worker.js', '+  sum += it.qty * it.unit;', 'money'],
  ['money: hours toFixed', 'vendor.html', '+  el.textContent = (hours * 85).toFixed(2);', 'money'],
  ['money: price - base*0.1', 'worker.js', '+  const price = base - base * 0.1;', 'money'],
  ['money: labor_rate key', 'worker.js', '+    labor_rate: 95,', 'money'],
  ['sms: raw /sms/send in .gs', 'apps-script/delivery-intake/Code.gs', "+  UrlFetchApp.fetch(HUB + '/sms/send', opts);", 'sms'],
  ['sms: raw /notify in sw.js', 'sw.js', "+self.addEventListener('push', e => fetch('/sms/send'));", 'sms'],
  ['sms: Message_Queue string', 'worker.js', "+  rows.push({ Tab: 'Message_Queue', To: phone, Body: msg });", 'sms'],
  ['sms: queue constant MSG_QUEUE_TAB', 'worker.js', "+  await addRow(env, MSG_QUEUE_TAB, { To: to, Body: b, Status: 'pending' });", 'sms'],
  ['sms: queue constant MQ_TAB', 'worker.js', '+  await addRow(env, MQ_TAB, { To: to, Body: b });', 'sms'],
  ['sms: bracket call', 'worker.js', "+  await globalThis['send' + 'SMS'](env, to, msg);", 'sms'],
  ['script: scripts/*.py', 'scripts/fix.py', '+requests.post(url, json=payload)', 'script'],
  ['script: .sh', 'tools/run.sh', '+curl -X POST $URL', 'script'],
];
for (const [what, file, line, rule] of bad3) { const v = gw([line], file); ok(v.risk === 'GATED' && v.reasons.some(x => x.rule === rule), 'GATED (' + rule + '): ' + what + ' -> ' + v.plain.slice(0, 70)); }
for (const [what, file, line] of [['css', 'rc-ui.css', '-  color: #333;\n+  color: #222;'], ['label', 'index.html', '-<button class="btn">Save</button>\n+<button class="btn">Save changes</button>'], ['sort', 'tasks-app.js', '+  list.sort((a, b) => a.title.localeCompare(b.title));'],
  ['layout', 'proposals.html', '+  .layout{display:grid;grid-template-columns:1fr 420px}'], ['layout math in worker', 'worker.js', '+  const half = width / 2; const pad = 12 * 3;'], ['time math', 'worker.js', '+  const ms = days * 24 * 3600 * 1000;'],
  ['reading a header', 'worker.js', "+  const ct = request.headers.get('content-type') || '';"], ['reading a query value', 'worker.js', "+  const id = url.searchParams.get('id');"], ['reading Tenants', 'worker.js', "+  const rows = await fetchTab(env, 'Tenants');"], ['reading Config', 'worker.js', "+  const cfg = await getConfigKey(env, 'X');"]]) {
  const v = gw(line.split('\n'), file); ok(v.risk === 'SAFE', 'SAFE: ' + what + (v.plain ? ' (' + v.plain + ')' : ''));
}
ok(g({ files: [{ filename: 'test/fixtures/queue-v3/evil.diff', patch: patch(['+await sendSMS(env,to,m);']) }] }).risk === 'GATED', 'a fixture-looking file that is not a sha-named diff is not skipped');
// token cannot set the guard-written columns; Risk_Checked_At has no stage field at all
p = plan(row(), { id: '1', risk_reason: 'fine' }, false); ok(!p.ok && p.status === 400, 'a token cannot set risk_reason');
p = plan(row(), { id: '1', risk_reason: 'sends a text or email (notifyVendorTemplated)' }, true); ok(p.ok && p.fields.Risk_Reason === 'sends a text or email (notifyVendorTemplated)', 'Brett (admin) can set risk_reason');
p = plan(row(), { id: '1', risk_checked_at: '2026-12-17T15:00:00Z' }, true); ok(!p.ok && p.status === 400, 'nobody can set Risk_Checked_At through the stage route (only risk-check on the Hub\'s own read)');
ok(L.OPS_QUEUE_COLS.includes('Risk_Checked_At'), 'OPS_QUEUE_COLS has Risk_Checked_At');
ok(/risk_checked/.test(grab('opsQueueRead')), 'GET /ops-queue returns risk_checked');

// ── 9. round 4: portal money, raw secret writes, stale risk checks ────────
for (const [what, file, line] of [['owner.html Customer_Total', 'owner.html', '+  <td>${esc(item.Customer_Total)}</td>'], ['vendor page Vendor_Cost', 'vendor.html', '+  row.innerHTML = fmt(job.Vendor_Cost);'], ['tenant page Balance', 'tenant.html', '+  el.textContent = data.balance;'],
  ['crew folder Amount', 'crew/gina.html', '+  const a = rec.Amount;'], ['portal js Markup', 'vendor-portal.js', '+  show(x.Markup);'], ['owner page Profit', 'owner-portal.html', '+  <span>${p.Profit}</span>']]) {
  const v = gw([line], file); ok(v.risk === 'GATED' && v.reasons.some(x => x.rule === 'portal'), 'GATED (money on a portal page): ' + what);
}
for (const [what, file, line] of [['label text', 'owner.html', '+  <p>Total due on the next page</p>'], ['css margin', 'vendor.html', '+  .card { margin: 0 auto; }'], ['non-portal page', 'proposals.html', '+  const a = item.Customer_Total;'], ['no money field', 'tenant.html', '+  el.textContent = data.unit;']]) {
  const v = gw([line], file); ok(!v.reasons.some(x => x.rule === 'portal'), 'portal rule leaves alone: ' + what);
}
for (const [what, line] of [['KV put admin_token', "+  await env.KV.put('admin_token', newTok);"], ['setConfig session key', "+  await setConfigKey(env, 'session_secret', v);"], ['KV put pin', "+  await env.HUB_KV.put(`pin_${id}`, p);"], ['KV put password', "+  await env.AUTH_KV.put('password', p);"]]) {
  const v = gw([line]); ok(v.risk === 'GATED' && v.reasons.some(x => x.rule === 'auth' || x.rule === 'config'), 'GATED (secret write): ' + what);
}
ok(gw(["+  await env.CACHE.put('shipping_rates', j);"]).reasons.every(x => x.rule !== 'auth'), 'a cache put with "shipping" in the key is not a secret write');
// stale checks
const stale = { Risk_Checked_At: '2026-12-17T15:00:00Z', Risk_Checked_Head: 'sha700' };
p = plan(row(Object.assign({ PR_Number: '700', Status: 'done', Build_State: 'pr_open', Stage: 'pr_open' }, stale)), { id: '1', pr_number: 701 }, true);
ok(p.ok && p.fields.PR_Number === '701' && p.fields.Risk_Checked_At === '' && p.fields.Risk_Checked_Head === '', 'changing PR_Number through /ops-queue-stage clears the risk check');
ok(/Risk_Checked_Head/.test(grab('opsQueueUpdate')) && /Risk_Checked_Head/.test(grab('opsQueueSync')) && /Risk_Checked_Head/.test(src.slice(src.indexOf('async function opsQueueStatus'), src.indexOf('async function opsQueueStatus') + 6000)), 'queue-update, status report and sync clear the risk check when PR_Number changes');
ok(L.OPS_QUEUE_COLS.includes('Risk_Checked_Head'), 'OPS_QUEUE_COLS has Risk_Checked_Head');
ok(!L.QUEUE_STAGE_FIELDS.concat(L.QUEUE_STAGE_ADMIN_FIELDS).some(f => /risk_checked/.test(f)), 'no stage field can set Risk_Checked_At or Risk_Checked_Head');

// ── 6. renamed wording ────────────────────────────────────────────────────────────────────────────────────
ok(!/open the Proposals page|on the Proposals page may|until then the Proposals page|rows on the Proposals page \(/.test(src), 'worker.js messages say Build Queue page, not Proposals page');
ok(!/Proposals page/.test(fs.readFileSync(new URL('../apps-script/hub-scheduler/HubScheduler.gs', import.meta.url), 'utf8')), 'HubScheduler.gs descriptions say Build Queue page');

console.log('queue-v3: ' + n + ' checks passed');
