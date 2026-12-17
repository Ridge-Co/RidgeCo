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

//@@2@@
//@@3@@
//@@4@@
