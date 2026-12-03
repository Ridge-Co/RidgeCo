#!/usr/bin/env node
// House-style lint (Dec 3 2026) — B-149 in context/BACKLOG.md:310, named by context/QUALITY_BAR_v1.0.md:80-83 as
// "the automatable subset of this rubric". Built in the shape of scripts/silent-failure-lint.mjs. Free, no AI, no
// network. The point: a script checks the greppable half of the quality bar across the whole repo in seconds, so the
// expensive review only does what a script cannot.
//
// Check wording is kept in step with .opencodereview/rule.json, which outside-review.yml already runs on every PR,
// so the lint and the PR reviewer say the same thing about the same defect.
//
// WHAT IT CHECKS (the `kind` of each finding). Counts are what the real tree held when this shipped:
//   header-index-no-guard      19  a headers indexOf/findIndex result used without a -1 guard. The rule-6 bug:
//                                  a missing column silently reads r[-1] = undefined, so the handler answers
//                                  "no match" instead of "that column is gone".
//   ungated-send                4  an SMS to a tenant, vendor or owner sent through sendSMS instead of
//                                  smsGatedSend. sendSMS checks only the global TWILIO_ENABLED flag; smsGatedSend
//                                  checks per-property, per-owner, per-tenant and per-vendor toggles, opt-outs,
//                                  moved-out tenants and Silent work orders. Sends to Brett are deliberate and
//                                  excluded (see ADMIN_RECIPIENT).
//   ensure-tab-on-live         59  every ensureTab() call site. The lint cannot tell which tabs are live, so ALL
//                                  of them are baselined and the value is purely the ratchet: a NEW one fails.
//                                  The 59 already there are not claimed to be bugs.
//   nonstandard-error-shape     3  an error response hand-built with new Response(JSON.stringify(...)) instead of
//                                  the json() helper at worker.js:47520.
//   hardcoded-column-index      0  numeric row indexing (r[3]) inside a function that also looks columns up by
//                                  header name. Ratchet only on this tree.
//   json-parse-unguarded        0  request.json() / req.json() outside a try. An empty POST body must not 500.
//   success-without-readback    0  a sheet write inside a handler that returns success:true, where the write's
//                                  promise is neither awaited, returned, nor .then/.catch-chained — so the
//                                  response claims success before the write settles.
//   status-literal-not-ssot     0  an array of two or more WO status strings written out by hand instead of using
//                                  a WOStatus.sets group. wo-status.js and the generated WO_STATUS_SSOT block in
//                                  worker.js are the definitions and are skipped.
//   label-wrapped-file-input    0  *.html only: a <label> wrapping an <input type="file">. HTML comments are
//                                  stripped first — the one match on the real tree was prose inside a comment
//                                  describing the bug after it had been fixed.
//
// DELIBERATELY NOT CHECKED. Recorded here so nobody adds them later as bad regexes:
//   route-not-classified / auth-helper-missing — a route in neither ROLE_SCOPES nor PUBLIC_PATHS. Admin routes are
//     *deliberately* in neither, and worker.js says so at lines 630, 983 and 1020. Taken literally this baselines
//     several hundred false positives. auth-helper-missing reduces to the same check: there is no single auth
//     helper, only the cascade in the fetch handler, so "missing the helper" has nothing to point at.
//   wo-by-position — measured: 8 candidates, 8 false positives (wos[0] is a raw values header row, WO_BID_COLUMNS[1]
//     indexes a column-name constant, and words[0] / workLines[0] merely match /wo/i in the variable name). It has
//     no decidable definition distinct from header-index-no-guard and hardcoded-column-index, which cover the same
//     rule-6 defect precisely.
//   qb-trade-map-bypass — a hardcoded QuickBooks trade or item id instead of QB_TRADE_MAP. Not decidable from
//     source text: the map's values are bare id strings, indistinguishable from any other id literal.
//   success-without-readback in its broad form ("returns success:true and never re-reads") — measured at 156 with a
//     high false-positive rate: most are a status stamp whose failure is separately softFailed. The crisp form
//     above is what ships.
//   btoa/atob on non-Latin-1 text, tap-target size, stale-async request-id guards — not decidable from source text.
//   swallowed failures of any kind — scripts/silent-failure-lint.mjs owns that axis, with its own baseline.
//
// EXEMPTION: a finding is allowed when any line of its reported span carries
//   // house-ok: <a reason of 3 or more words>
// A shorter reason is itself a finding, so the exemption cannot be used as a silent mute.
//
// RATCHET: scripts/house-style-baseline.json holds today's count PER FILE AND PER CHECK:
//   { "worker.js": { "header-index-no-guard": 19, ... } }
// Per file alone would let a fix to one check pay for a regression in another and net to zero. A count going UP
// fails (exit 1) and every finding of that kind in that file is listed, so the new one is easy to spot. Counts
// going DOWN are good: run with --update to lower the baseline in the same PR. Never raise a baseline to turn a red
// check green — fix the code, or mark it house-ok with a real reason.
//
// scripts/house-style-expect.json is the other half of the ratchet, and guards the lint against ITSELF: each check
// records the minimum it must still find on the real tree, plus whether that minimum is provable from the tree or
// only from a fixture. A check that silently stops matching anything is this lint's main failure mode, and a
// minimum of 0 cannot catch it — so every check, zero-count ones included, is also proved live by a planted
// fixture in test/house-style-lint.test.mjs.
//
// Usage:  node scripts/house-style-lint.mjs                  check (0 pass, 1 new finding or unparseable file, 2 the lint itself broke)
//         node scripts/house-style-lint.mjs --update          rewrite the baseline to today's counts (only after reading the diff)
//         node scripts/house-style-lint.mjs --report          print every finding grouped by check, and by route where known; always exits 0
//         node scripts/house-style-lint.mjs --report --routes <path/to/routes.json>
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseUnits, walk, gitBlobSha } from './wa-lib.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASELINE = path.join(ROOT, 'scripts', 'house-style-baseline.json');
const EXPECT = path.join(ROOT, 'scripts', 'house-style-expect.json');

const HOUSE_OK = /\/\/\s*house-ok:\s*(.*)$/;
// A send to Brett himself is never gated — sendSMS says so at worker.js:21449: "a repeat alert must always reach him."
const ADMIN_RECIPIENT = /admin|brett|digest|own|alert/i;
const ADMIN_FUNCTION = /admin|alert|watchdog|digest|notify|failure|health/i;
const SHEET_WRITE = /^(addRow|updateRow|appendRow|batchUpdate)$/;
const WO_STATUSES = ['New', 'Estimate Requested', 'Assigned', 'Accepted', 'In Progress', 'On Hold',
  'Complete', 'Pending Invoice', 'Invoiced', 'Paid', 'Declined', 'Cancelled'];
// The status SSOT's own definitions are not violations of it.
const STATUS_SSOT_FILES = new Set(['wo-status.js']);

export const KINDS = [
  'header-index-no-guard', 'hardcoded-column-index', 'json-parse-unguarded', 'success-without-readback',
  'ungated-send', 'ensure-tab-on-live', 'nonstandard-error-shape', 'status-literal-not-ssot',
  'label-wrapped-file-input',
];

// PURE. One file's text in, { findings: [{kind, line}], badReasons: [line], parseError } out.
// `file` decides which checks apply (label-wrapped-file-input is HTML-only) and which regions are definitions.
export function scan(text, file = 'worker.js') {
  const findings = [];
  const lines = text.split('\n');
  const lineAt = (idx) => text.slice(0, idx).split('\n').length;
  const add = (kind, idx, endIdx) => {
    const start = lineAt(idx), end = endIdx == null ? start : lineAt(endIdx);
    for (let l = start; l <= end; l++) {
      const m = HOUSE_OK.exec(lines[l - 1] || '');
      if (m && m[1].trim().split(/\s+/).filter(Boolean).length >= 3) return;
    }
    findings.push({ kind, line: start });
  };

  // ---- HTML-only, on the raw text. Comments are blanked (not removed) so line numbers survive.
  if (/\.html?$/i.test(file)) {
    const noComments = text.replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, ' '));
    const re = /<label\b[^>]*>([\s\S]{0,1500}?)<\/label\s*>/gi;
    let m;
    while ((m = re.exec(noComments))) {
      if (/<input\b[^>]*type\s*=\s*["']?file/i.test(m[1])) add('label-wrapped-file-input', m.index, m.index + m[0].length);
    }
  }

  // ---- The AST checks. parseUnits handles <script> blocks in HTML and throws on a parse error.
  let units;
  try { units = parseUnits(file, text); }
  catch (e) { return { findings, badReasons: badReasonLines(lines), parseError: String((e && e.message) || e) }; }

  const ssotEnd = file === 'worker.js' ? text.indexOf('/* WO_STATUS_SSOT:END */') : -1;

  for (const u of units) {
    const abs = (n) => u.base + n.start;
    const absEnd = (n) => u.base + n.end;
    const src = (n) => text.slice(abs(n), absEnd(n));

    // One pass to collect what the checks need to ask questions about: function extents, try blocks, and the
    // variables that hold a regex match or a split (so numeric indexing on them is not a column index).
    const fns = [], tryBlocks = [], derivedVars = new Set();
    walk(u.ast, (n) => {
      if (/Function/.test(n.type)) fns.push(n);
      if (n.type === 'TryStatement') tryBlocks.push(n.block);
      if (n.type === 'VariableDeclarator' && n.id.type === 'Identifier' && n.init
        && /\.(exec|match|split)\s*\(/.test(src(n.init))) derivedVars.add(n.id.name);
      return true;
    });
    const innerFn = (n) => {
      let best = null;
      for (const fn of fns) {
        if (fn.start <= n.start && fn.end >= n.end && (!best || (fn.end - fn.start) < (best.end - best.start))) best = fn;
      }
      return best;
    };
    const fnName = (fn) => (fn && fn.id && fn.id.name) || '';
    const fnBody = (fn) => (fn ? text.slice(u.base + fn.start, u.base + fn.end) : '');
    const inTry = (n) => tryBlocks.some((b) => b.start <= n.start && b.end >= n.end);

    walk(u.ast, (n) => {
      // header-index-no-guard
      if (n.type === 'VariableDeclarator' && n.id.type === 'Identifier' && n.init
        && n.init.type === 'CallExpression' && n.init.callee.type === 'MemberExpression'
        && /^(indexOf|findIndex)$/.test(n.init.callee.property.name || '')
        && /head|hdr|cols?\b|HEADERS/i.test(src(n.init.callee.object))) {
        const v = n.id.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const guard = new RegExp(`${v}\\s*(?:<\\s*0|>=\\s*0|>\\s*-\\s*1|!==?\\s*-\\s*1|===?\\s*-\\s*1)`
          + `|(?:-\\s*1|0)\\s*(?:<|<=|===?|!==?)\\s*${v}`);
        if (!guard.test(fnBody(innerFn(n)))) add('header-index-no-guard', abs(n), absEnd(n));
      }

      // hardcoded-column-index
      if (n.type === 'MemberExpression' && n.computed && n.property.type === 'Literal'
        && typeof n.property.value === 'number' && n.object.type === 'Identifier'
        && /^(r|row|rec)$/.test(n.object.name) && !derivedVars.has(n.object.name)
        && /\.indexOf\(\s*['"]/.test(fnBody(innerFn(n)))) add('hardcoded-column-index', abs(n), absEnd(n));

      // json-parse-unguarded
      if (n.type === 'CallExpression' && n.callee.type === 'MemberExpression'
        && n.callee.property.name === 'json' && n.callee.object.type === 'Identifier'
        && /^(request|req)$/.test(n.callee.object.name) && !inTry(n)) add('json-parse-unguarded', abs(n), absEnd(n));

      // success-without-readback: a fire-and-forget sheet write in a handler that reports success
      if (n.type === 'ExpressionStatement' && n.expression.type === 'CallExpression'
        && n.expression.callee.type === 'Identifier' && SHEET_WRITE.test(n.expression.callee.name)
        && /success\s*:\s*true|ok\s*:\s*true/.test(fnBody(innerFn(n)))) add('success-without-readback', abs(n), absEnd(n));

      // ungated-send. Only fires where a gate actually exists: smsGatedSend gates tenants, vendors and owners, so
      // the recipient must be identifiably one of those — by the expression that names the phone, or by an explicit
      // recipient_type in the options. Anything else (Brett, an emergency contact, a Message_Queue row already
      // gated when it was queued) has no toggle to bypass and is not a finding. Measured: the broader form that
      // flagged every non-admin send found 12, of which 6 were false positives.
      if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && /^(sendSMS|sendSMSRaw)$/.test(n.callee.name)) {
        const fn = innerFn(n), name = fnName(fn);
        const to = n.arguments[1] ? src(n.arguments[1]) : '';
        const opts = n.arguments[3] ? src(n.arguments[3]) : '';
        const gatedAudience = /\b(tenant|vendor|owner)\b/i.test(to)
          || /recipient_type\s*:\s*['"](tenant|vendor|owner)['"]/i.test(opts)
          || /tenant|vendor|owner/i.test(name);
        if (gatedAudience && !/^(smsGatedSend|sendSMS)$/.test(name) && !ADMIN_FUNCTION.test(name) && !ADMIN_RECIPIENT.test(to))
          add('ungated-send', abs(n), absEnd(n));
      }

      // ensure-tab-on-live
      if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && n.callee.name === 'ensureTab')
        add('ensure-tab-on-live', abs(n), absEnd(n));

      // nonstandard-error-shape
      if (n.type === 'NewExpression' && n.callee.type === 'Identifier' && n.callee.name === 'Response'
        && n.arguments[0] && n.arguments[0].type === 'CallExpression'
        && n.arguments[0].callee.type === 'MemberExpression'
        && n.arguments[0].callee.object.name === 'JSON' && n.arguments[0].callee.property.name === 'stringify') {
        const whole = src(n);
        if (/\berror\s*:/.test(whole) || /status\s*:\s*[45]\d\d/.test(whole)) add('nonstandard-error-shape', abs(n), absEnd(n));
      }

      // status-literal-not-ssot
      if (n.type === 'ArrayExpression' && n.elements.length >= 2 && !STATUS_SSOT_FILES.has(file) && abs(n) > ssotEnd) {
        const strings = n.elements.filter((e) => e && e.type === 'Literal' && typeof e.value === 'string').map((e) => e.value);
        const statuses = strings.filter((v) => WO_STATUSES.includes(v));
        if (statuses.length >= 2 && statuses.length === strings.length && strings.length === n.elements.length)
          add('status-literal-not-ssot', abs(n), absEnd(n));
      }
      return true;
    });
  }

  findings.sort((a, b) => a.line - b.line || a.kind.localeCompare(b.kind));
  return { findings, badReasons: badReasonLines(lines), parseError: null };
}

function badReasonLines(lines) {
  const out = [];
  lines.forEach((l, i) => {
    const m = HOUSE_OK.exec(l);
    if (m && m[1].trim().split(/\s+/).filter(Boolean).length < 3) out.push(i + 1);
  });
  return out;
}

export function sourceFiles(root = ROOT) {
  return fs.readdirSync(root).filter((f) => /\.(js|html)$/.test(f) && fs.statSync(path.join(root, f)).isFile()).sort();
}

// Counts shaped like the baseline: { file: { kind: n } }, kinds with 0 omitted.
function countsFor(detail) {
  const counts = {};
  for (const [f, list] of Object.entries(detail)) {
    const per = {};
    for (const d of list) per[d.kind] = (per[d.kind] || 0) + 1;
    if (Object.keys(per).length) counts[f] = per;
  }
  return counts;
}

export function run(root = ROOT, baselinePath = BASELINE, update = false) {
  const detail = {}, badReasons = [], unparseable = [];
  for (const f of sourceFiles(root)) {
    const r = scan(fs.readFileSync(path.join(root, f), 'utf8'), f);
    detail[f] = r.findings;
    for (const l of r.badReasons) badReasons.push(`${f}:${l}`);
    if (r.parseError) unparseable.push(`${f}: ${r.parseError}`);
  }
  const counts = countsFor(detail);
  const total = Object.values(counts).reduce((a, per) => a + Object.values(per).reduce((x, y) => x + y, 0), 0);

  if (update) {
    fs.writeFileSync(baselinePath, JSON.stringify(counts, null, 2) + '\n');
    return { code: 0, out: [`Baseline written: ${total} house-style findings in ${Object.keys(counts).length} files.`], counts, detail };
  }

  let base;
  try { base = JSON.parse(fs.readFileSync(baselinePath, 'utf8')); }
  catch (e) {
    return { code: 2, out: [`house-style-lint: cannot read ${path.relative(root, baselinePath)} (${e.message}). Nothing was checked.`], counts, detail };
  }

  const out = [];
  let code = 0;
  for (const f of Object.keys(detail)) {
    const per = counts[f] || {};
    for (const kind of new Set([...Object.keys(per), ...Object.keys(base[f] || {})])) {
      const have = per[kind] || 0, allowed = (base[f] || {})[kind] || 0;
      if (have <= allowed) continue;
      code = 1;
      out.push(kind === 'ensure-tab-on-live'
        ? `NEW ${kind} in ${f}: ${have} found, baseline ${allowed}. The baselined ones are not bugs — this check exists only to catch a NEW ensureTab on a tab that may already hold data. Use ensureColumns to add a column to a live tab. All of them in this file:`
        : `NEW ${kind} in ${f}: ${have} found, baseline ${allowed}. Fix it, or add "// house-ok: <3+ word reason>" on the line if it is genuinely correct here. All of them in this file:`);
      for (const d of detail[f]) if (d.kind === kind) out.push(`  ${f}:${d.line}  ${d.kind}`);
    }
  }
  // A file the lint cannot parse is named and fails, but never takes CI down for every other file.
  for (const u of unparseable) { code = 1; out.push(`house-style-lint: could not parse ${u} — that file was NOT checked.`); }
  for (const b of badReasons) { code = 1; out.push(`house-ok without a real reason (needs 3 or more words): ${b}`); }

  const lower = [];
  for (const [f, per] of Object.entries(base)) {
    for (const [kind, n] of Object.entries(per)) if (((counts[f] || {})[kind] || 0) < n) lower.push(`${f} ${kind}`);
  }
  if (code === 0) {
    out.push(`house-style-lint: pass. ${total} known house-style findings, none new.`);
    if (lower.length) out.push(`Fewer than the baseline in: ${lower.join(', ')}. Run with --update to lock the lower count in.`);
  }
  return { code, out, counts, detail, lower, unparseable };
}

// --report. Route attribution is best-effort and never guesses: routes.json line numbers belong to the commit the
// index was built from, so if worker.js has moved on, nothing is attributed. No network, no git fetch.
export function report(root = ROOT, routesPath = null) {
  const { detail } = run(root, BASELINE, false);
  const out = [];
  let routes = null, why = '';
  if (!routesPath) why = 'no --routes given';
  else if (!fs.existsSync(routesPath)) why = `${routesPath} does not exist`;
  else {
    try {
      const parsed = JSON.parse(fs.readFileSync(routesPath, 'utf8'));
      const list = Array.isArray(parsed) ? parsed : (parsed.routes || []);
      const usable = list.filter((r) => r && r.path && Number(r.start) > 0 && Number(r.end) > 0);
      if (!usable.length) why = `${routesPath} carries no route line spans`;
      else routes = usable;
    } catch (e) { why = `${routesPath} is not readable JSON (${e.message})`; }
  }
  if (routes) {
    const stale = indexIsStale(root, routesPath);
    if (stale) { out.push(`Route attribution skipped: ${stale} Everything is printed as unattributed.`); routes = null; }
  }
  if (!routes) out.push(`Route attribution unavailable (${why || 'index stale'}): every finding is printed as unattributed.`);

  const byKind = {};
  for (const [f, list] of Object.entries(detail)) {
    for (const d of list) {
      const hit = routes && f === 'worker.js' ? routes.find((r) => Number(r.start) <= d.line && Number(r.end) >= d.line) : null;
      const bucket = (byKind[d.kind] = byKind[d.kind] || {});
      const key = hit ? hit.path : 'unattributed';
      (bucket[key] = bucket[key] || []).push(`${f}:${d.line}`);
    }
  }
  for (const kind of KINDS) {
    const bucket = byKind[kind];
    const n = bucket ? Object.values(bucket).reduce((a, b) => a + b.length, 0) : 0;
    out.push('');
    out.push(`${kind}: ${n}`);
    for (const key of Object.keys(bucket || {}).sort()) out.push(`  ${key}: ${bucket[key].join(', ')}`);
  }
  return { code: 0, out };
}

// Returns a reason string if worker.js no longer matches the sha the index was built from, else ''.
function indexIsStale(root, routesPath) {
  try {
    const sources = path.join(path.dirname(routesPath), 'sources.json');
    if (!fs.existsSync(sources)) return '';
    const want = (JSON.parse(fs.readFileSync(sources, 'utf8')).files || {})['worker.js'];
    if (!want || !want.sha) return '';
    const have = gitBlobSha(fs.readFileSync(path.join(root, 'worker.js')));
    return have === want.sha ? '' : `worker.js has changed since the index was built (${have.slice(0, 8)} vs ${String(want.sha).slice(0, 8)}), so routes.json line numbers no longer line up.`;
  } catch (e) { return ''; }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  let r;
  try {
    if (process.argv.includes('--report')) {
      const i = process.argv.indexOf('--routes');
      r = report(ROOT, i > -1 ? process.argv[i + 1] : null);
    } else {
      r = run(ROOT, BASELINE, process.argv.includes('--update'));
    }
  } catch (e) {
    console.error('house-style-lint: the lint itself failed:', (e && e.stack) || e);
    process.exit(2);
  }
  for (const l of r.out) (r.code ? console.error : console.log)(l);
  process.exit(r.code);
}

export { EXPECT, BASELINE };
