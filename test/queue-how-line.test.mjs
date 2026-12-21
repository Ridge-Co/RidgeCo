// Build Queue "how" line (Dec 18 2026): Ops_Build_Queue.How_Line, one plain sentence (200 characters at most) on what gets built and how.
// Lifts the REAL functions out of worker.js (same pattern as queue-v3.test.mjs) and checks the page source. The browser check is
// test/manual-verify-queue-how-ui.mjs (Playwright).
import fs from 'fs';
import assert from 'node:assert';
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
const page = fs.readFileSync(new URL('../proposals.html', import.meta.url), 'utf8');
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
const ok = (c, m) => { assert.ok(c, m); n++; console.log('PASS — ' + m); };
const eq = (a, b, m) => { assert.deepStrictEqual(a, b, m); n++; console.log('PASS — ' + m); };

const CONSTS = ['OPS_QUEUE_COLS', 'QUEUE_STAGES', 'QUEUE_SHIPPED_STAGES', 'QUEUE_STAGE_FAMILY', 'QUEUE_STUCK_MS', 'QUEUE_STAGE_LOG_MAX', 'QUEUE_BULK_MAX', 'QUEUE_KINDS',
  'QUEUE_STAGE_FIELDS', 'QUEUE_STAGE_ADMIN_FIELDS', 'QUEUE_BLOCKED_ON', 'QUEUE_TOKEN_FROM', 'QUEUE_TOKEN_TO', 'QUEUE_RISK_RULES'];
const FNS = ['failTrim', 'isSnoozed', 'snoozeUntilFromDays', 'cleanPrNumber', 'prStateToBuildState', 'queueLegacyStage', 'queueStageOf', 'queueStuckInfo', 'queueLogAppend',
  'queueRiskGuard', 'queueRiskGuardText', 'queueRowText', 'queueResolveRisk', 'queueStagePlan', 'queueActorOf', 'queueSyncStageFields',
  'buildScoutQueueRow', 'buildPrQueueRow', 'failQueueItem', 'ideaMintParseBuildOn'];
const L = new Function(CONSTS.map(grabConst).join('\n') + '\n' + FNS.map(grab).join('\n') + '\nreturn { ' + CONSTS.concat(FNS).join(', ') + ' };')();

// column
ok(L.OPS_QUEUE_COLS.indexOf('How_Line') > L.OPS_QUEUE_COLS.indexOf('Filed_By') && L.OPS_QUEUE_COLS.indexOf('How_Line') < L.OPS_QUEUE_COLS.indexOf('Steps'), 'How_Line is an additive column after Filed_By (Build Queue v4 columns come after it, Dec 21 2026)');
ok(L.QUEUE_STAGE_FIELDS.includes('how') && !L.QUEUE_STAGE_ADMIN_FIELDS.includes('how'), 'the stage route takes how from any caller, like plain_impact');

// stage route: round-trip, clear, refuse > 200 with a plain error
const row = { ID: '446', Title: 'x', Status: 'proposed', Stage: 'review', Risk_Class: 'SAFE', How_Line: '' };
const HOW = 'A Hub page that fills a supply-site cart from a work order parts list through API Anything; blocked until API Anything loads.';
let p = L.queueStagePlan(row, { id: '446', how: HOW }, { admin: false, actor: 'queue', nowMs: Date.parse('2026-12-18T20:00:00Z') });
ok(p.ok !== false, 'a token can write how (' + (p.error || 'ok') + ')');
eq(p.fields && p.fields.How_Line, HOW, 'how is stored in How_Line exactly');
p = L.queueStagePlan(row, { id: '446', how: '  two   spaces\nand a line break  ' }, { admin: true, actor: 'brett' });
eq(p.fields.How_Line, 'two spaces and a line break', 'how is squeezed to one line');
p = L.queueStagePlan(Object.assign({}, row, { How_Line: HOW }), { id: '446', how: HOW }, { admin: true, actor: 'brett' });
ok(!p.fields || p.fields.How_Line === undefined, 'the same how twice writes nothing');
p = L.queueStagePlan(Object.assign({}, row, { How_Line: HOW }), { id: '446', how: '' }, { admin: true, actor: 'brett' });
eq(p.fields.How_Line, '', 'how "" clears the line');
p = L.queueStagePlan(row, { id: '446', how: 'x'.repeat(201) }, { admin: true, actor: 'brett' });
ok(p.ok === false && p.status === 400 && /201 characters; keep it to one sentence of 200 or fewer/.test(p.error), 'how over 200 characters is refused with a plain error: ' + p.error);
p = L.queueStagePlan(row, { id: '446', how: 'x'.repeat(200) }, { admin: true, actor: 'brett' });
ok(p.ok !== false && p.fields.How_Line.length === 200, 'exactly 200 characters is accepted');
p = L.queueStagePlan(row, { id: '446', how: 42 }, { admin: true, actor: 'brett' });
ok(p.ok === false && p.status === 400 && /how must be text/.test(p.error), 'how that is not text is refused');

// writers
eq(L.buildScoutQueueRow({ title: 't', how: ' Adds  a toggle. ' }, 'n', 'r').How_Line, 'Adds a toggle.', 'scout-submit rows carry how');
eq(L.buildScoutQueueRow({ title: 't' }, 'n', 'r').How_Line, '', 'a scout row without how is blank (the card says "not worked out yet")');
eq(L.buildScoutQueueRow({ title: 't', how: 'y'.repeat(300) }, 'n', 'r').How_Line.length, 200, 'scout-submit cuts a long how to 200 (and warns)');
eq(L.buildPrQueueRow({ title: 't', pr_number: 781, how: 'One shared script replaces the copied draft block.' }, 'n', 'r').How_Line, 'One shared script replaces the copied draft block.', 'PR rows carry how');
const fi = L.failQueueItem({ ID: 'F-77', Where: 'scheduler_job', Message: 'timeout', System: 'Worker', Severity: 'P1', Count: 3, First_Seen: 'a', Last_Seen: 'b' });
ok(/^Not worked out yet: the cause is unknown until Needs Attention F-77 \(Worker\) is read; the fixer finds it, fixes it and adds a test/.test(fi.how) && fi.how.length <= 200, 'failure rows say honestly the cause is not known yet: ' + fi.how);
const bo = L.ideaMintParseBuildOn(JSON.stringify({ title: 'Remember the last filter on Deliveries', why: 'People lose their place.', first_step: 'Store the filter in the URL.', how: 'The Deliveries page keeps the chosen filter in the address bar, so a reload keeps it.' }));
eq(bo.how, 'The Deliveries page keeps the chosen filter in the address bar, so a reload keeps it.', 'the build-on idea carries the model\'s how');
const bo2 = L.ideaMintParseBuildOn(JSON.stringify({ title: 'Remember the last filter on Deliveries', why: 'People lose their place.', first_step: 'Store the filter in the URL.' }));
ok(/^Not worked out yet/.test(bo2.how), 'a build-on idea with no how says "Not worked out yet"');

// source checks for the I/O paths
ok(/\{"title":"<=12 words","why":"[^"]+","first_step":"[^"]+","how":"one sentence, at most 200 characters/.test(src), 'the idea-mint prompt asks for how');
ok(/first_step: p\.first_step, how: p\.how/.test(src), 'idea mint passes how to scout-submit');
ok(/Not worked out yet: how ' \+ i\.repo \+ ' plugs into the Hub/.test(src), 'adoption ideas say how is decided after vetting');
ok(/warnings\.push\('no how line on "/.test(src) && /recheck_errors, warnings, shipped_check/.test(src), 'scout-submit warns (never rejects) when a row has no how');
ok(/How_Line: 'SAFE'/.test(src) && /How_Line must be text of 200 characters or fewer/.test(src), 'agent-write may carry How_Line, 200 characters at most');
ok((src.match(/How_Line: String\(it\.how \|\| ''\)\.replace\(\/\\s\+\/g, ' '\)\.trim\(\)\.slice\(0, 200\)/g) || []).length >= 4, 'opsApprove (new and promoted rows), scout and PR rows all store how the same way');

// page
ok(/function howLine\(x\)/.test(page) && /<span class="impact">'\+lead\+h\(pi\|\|title\)\+'<\/span>'\+howLine\(x\)/.test(page), 'the card draws the how line between the headline and #ID · title');
ok(/How: not worked out yet/.test(page) && /\.how\.none\{color:var\(--amber\)/.test(page), 'blank = amber "How: not worked out yet"');
ok(/\.how\{[^}]*-webkit-line-clamp:2[^}]*font-size:14px[^}]*color:var\(--muted\)/.test(page), 'line 2 is 14px, muted, clamped to two lines');
ok(/What gets built and how/.test(page), 'Details holds the full sentence');
ok(/'<\/b>'\+howLine\(x\)\+'<div class="sub">/.test(page), 'the snoozed list shows it');
ok(/h\(it\.impact\)\+'<\/span>':''\)\+howLine\(it\)/.test(page), 'the weekly review shows it');
console.log('queue-how-line: ' + n + ' checks passing');
