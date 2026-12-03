// House-style lint (Dec 3 2026): B-149, the greppable half of context/QUALITY_BAR_v1.0.md.
// 1) a fixture per check — the defect is caught, the correct form of the same code is not;
// 2) the house-ok exemption, including the short-reason case that must NOT mute anything;
// 3) the ratchet on a throwaway folder, per file AND per check;
// 4) the real repo against scripts/house-style-baseline.json;
// 5) scripts/house-style-expect.json — every check still finds at least its minimum, and every check has a
//    fixture. (4) catches the CODE getting worse; (5) catches the LINT getting worse, which the baseline cannot
//    see: a check that silently stops matching anything always passes a baseline.
// Run: node test/house-style-lint.test.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { scan, run, report, KINDS } from '../scripts/house-style-lint.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let pass = 0, fail = 0;
const t = (name, cond, extra) => { if (cond) pass++; else { fail++; console.log('FAIL:', name, extra === undefined ? '' : JSON.stringify(extra)); } };
// Findings of ONE kind only. Several fixtures legitimately trip a second check (a hardcoded index needs a header
// lookup nearby to count), so a bare total would make the fixtures lie.
const k = (src, kind, file = 'worker.js') => scan(src, file).findings.filter((f) => f.kind === kind).length;

// 1. one fixture per check ------------------------------------------------------------------------------------------
// Every entry: `bad` must produce exactly one finding of that kind, each `good` exactly none. KINDS is checked
// against this map below, so a check cannot be added to the lint without a fixture here.
const FIXTURES = {
  'header-index-no-guard': {
    file: 'worker.js',
    bad: "function f(r){ const headers = h(); const i = headers.indexOf('ID'); return r[i]; }",
    good: [
      "function f(r){ const headers = h(); const i = headers.indexOf('ID'); if (i < 0) return null; return r[i]; }",
      "function f(r){ const headers = h(); const i = headers.indexOf('ID'); return i === -1 ? null : r[i]; }",
      "function f(r){ const list = ['a']; const i = list.indexOf('a'); return r[i]; }",
    ],
  },
  'hardcoded-column-index': {
    file: 'worker.js',
    bad: "function f(row){ const i = headers.indexOf('ID'); if (i < 0) return null; return row[3]; }",
    good: [
      'function f(row){ return row[3]; }',
      "function f(row){ const i = headers.indexOf('ID'); if (i < 0) return null; return row[i]; }",
      "function f(line){ const row = line.split(','); const i = headers.indexOf('ID'); if (i < 0) return null; return row[2]; }",
    ],
  },
  'json-parse-unguarded': {
    file: 'worker.js',
    bad: 'async function f(request){ const b = await request.json(); return b; }',
    good: [
      'async function f(request){ try { return await request.json(); } catch (e) { return {}; } }',
      'async function f(request){ return request.text(); }',
    ],
  },
  'success-without-readback': {
    file: 'worker.js',
    bad: "async function f(env){ addRow(env, 'T', {}); return json({ success: true }); }",
    good: [
      "async function f(env){ const r = await addRow(env, 'T', {}); return json({ success: true, id: r.id }); }",
      "async function f(env){ addRow(env, 'T', {}); return json({ queued: true }); }",
    ],
  },
  'ungated-send': {
    file: 'worker.js',
    bad: "async function f(env, tenant){ await sendSMS(env, tenant.Phone, 'hi'); }",
    good: [
      "async function f(env, tenant){ await smsGatedSend(env, { to: tenant.Phone, recipient_type: 'tenant' }); }",
      "async function f(env, cfg){ await sendSMS(env, cfg.admin_phone, 'hi'); }",
      "async function adminAlert(env, tenant){ await sendSMS(env, tenant.Phone, 'hi'); }",
    ],
  },
  'ensure-tab-on-live': {
    file: 'worker.js',
    bad: "async function f(env){ await ensureTab(env, 'T', ['A']); }",
    good: ["async function f(env){ await ensureColumns(env, 'T', ['A']); }"],
  },
  'nonstandard-error-shape': {
    file: 'worker.js',
    bad: "function f(){ return new Response(JSON.stringify({ error: 'x' }), { status: 500 }); }",
    good: [
      "function f(){ return json({ error: 'x' }, 500); }",
      'function f(){ return new Response(JSON.stringify({ rows: [] })); }',
    ],
  },
  'status-literal-not-ssot': {
    file: 'worker.js',
    bad: "const open = ['New', 'Assigned'];",
    good: [
      'const open = WOStatus.sets.FIELD_OPEN;',
      "const x = ['New', 'Bananas'];",
      "const one = ['New'];",
    ],
  },
  'label-wrapped-file-input': {
    file: 'page.html',
    bad: '<label>Pick a photo <input type="file" name="p"></label>',
    good: [
      '<label for="p">Pick a photo</label><input id="p" type="file" name="p">',
      '<!-- the old bug: <label><input type="file"></label> wrapping the hidden input -->',
    ],
  },
};

t('every check in KINDS has a fixture', KINDS.every((kind) => FIXTURES[kind]), KINDS.filter((kind) => !FIXTURES[kind]));
t('every fixture names a check in KINDS', Object.keys(FIXTURES).every((kind) => KINDS.includes(kind)), Object.keys(FIXTURES).filter((kind) => !KINDS.includes(kind)));

for (const [kind, fx] of Object.entries(FIXTURES)) {
  t(`${kind}: the defect is caught`, k(fx.bad, kind, fx.file) === 1, { got: k(fx.bad, kind, fx.file) });
  fx.good.forEach((src, i) => t(`${kind}: correct form #${i + 1} is not flagged`, k(src, kind, fx.file) === 0, src));
}

// A check must not fire on a file kind it does not apply to.
t('label-wrapped-file-input does not run on .js', k('<label><input type="file"></label>', 'label-wrapped-file-input', 'notes.js') === 0);

// 2. the house-ok exemption -----------------------------------------------------------------------------------------
{
  const bad = FIXTURES['header-index-no-guard'].bad;
  t('house-ok with a real reason exempts the finding',
    k(bad + '   // house-ok: this column is guaranteed by ensureColumns', 'header-index-no-guard') === 0);
  const short = scan(bad + '   // house-ok: fine', 'worker.js');
  t('house-ok with a short reason does NOT exempt, and is itself reported',
    short.findings.filter((f) => f.kind === 'header-index-no-guard').length === 1 && short.badReasons.length === 1, short);
}

// 3. the ratchet on a throwaway folder ------------------------------------------------------------------------------
{
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hsl-'));
  const base = path.join(dir, 'baseline.json');
  const tab = (n) => Array.from({ length: n }, (_, i) => `async function f${i}(env){ await ensureTab(env, 'T${i}', ['A']); }`).join('\n') + '\n';

  fs.writeFileSync(path.join(dir, 'a.js'), tab(1));
  t('--update writes the baseline per file and per check',
    run(dir, base, true).code === 0 && JSON.parse(fs.readFileSync(base, 'utf8'))['a.js']['ensure-tab-on-live'] === 1);
  t('the same tree passes', run(dir, base).code === 0);

  fs.writeFileSync(path.join(dir, 'a.js'), tab(2));
  { const r = run(dir, base); t('one more finding fails, naming the file, the line and the check',
    r.code === 1 && r.out.some((l) => /a\.js:2\s+ensure-tab-on-live/.test(l)), r.out); }

  // The reason the baseline is per check and not per file: a fix here must not pay for a regression there.
  fs.writeFileSync(path.join(dir, 'a.js'), "async function f(request){ const b = await request.json(); return b; }\n");
  { const r = run(dir, base);
    t('swapping one check for another is still a failure, not a net-zero pass',
      r.code === 1 && r.out.some((l) => /json-parse-unguarded/.test(l)), r.out); }

  fs.writeFileSync(path.join(dir, 'a.js'), tab(1));
  fs.writeFileSync(path.join(dir, 'b.html'), '<label>x <input type="file"></label>\n');
  { const r = run(dir, base); t('a brand-new file with a finding fails against baseline 0',
    r.code === 1 && r.out.some((l) => /b\.html/.test(l)), r.out); }

  fs.writeFileSync(path.join(dir, 'b.html'), '\n');
  fs.writeFileSync(path.join(dir, 'a.js'), '\n');
  { const r = run(dir, base); t('fewer than the baseline passes and says to lock it in',
    r.code === 0 && r.lower.some((x) => /a\.js ensure-tab-on-live/.test(x)), r); }

  // A file that will not parse must be named and must fail, but must not take the whole run down as exit 2.
  fs.writeFileSync(path.join(dir, 'broken.js'), 'function (((\n');
  { const r = run(dir, base);
    t('an unparseable file is named and fails, and is not a silent pass',
      r.code === 1 && r.out.some((l) => /could not parse broken\.js/.test(l)), r.out);
    t('an unparseable file does not become exit 2', r.code !== 2); }
  fs.unlinkSync(path.join(dir, 'broken.js'));

  { const r = run(dir, path.join(dir, 'missing.json'));
    t('a missing baseline is exit 2 (the lint itself broke), never a silent pass', r.code === 2, r); }

  fs.rmSync(dir, { recursive: true, force: true });
}

// 4. the real repo ---------------------------------------------------------------------------------------------------
{
  const r = run(root, path.join(root, 'scripts', 'house-style-baseline.json'));
  t('repo: no file has more findings of any check than its baseline', r.code === 0, r.out);
}

// 5. the lint's own liveness ----------------------------------------------------------------------------------------
{
  const expect = JSON.parse(fs.readFileSync(path.join(root, 'scripts', 'house-style-expect.json'), 'utf8')).checks;
  const r = run(root, path.join(root, 'scripts', 'house-style-baseline.json'));
  const real = {};
  for (const list of Object.values(r.detail)) for (const f of list) real[f.kind] = (real[f.kind] || 0) + 1;

  t('every check has an entry in house-style-expect.json', KINDS.every((kind) => expect[kind]), KINDS.filter((kind) => !expect[kind]));
  for (const kind of KINDS) {
    const e = expect[kind] || { min: 0 };
    t(`${kind}: still finds at least ${e.min} on the real tree`, (real[kind] || 0) >= e.min, { found: real[kind] || 0, min: e.min });
    // A min of 0 proves nothing about liveness, so those checks must say so and are proved by their fixture above.
    if (e.min === 0) t(`${kind}: a zero minimum is declared fixture-proved`, e.proof === 'fixture', e);
    else t(`${kind}: a non-zero minimum is declared tree-proved`, e.proof === 'tree', e);
  }
}

// 6. --report --------------------------------------------------------------------------------------------------------
{
  const r = report(root, null);
  t('--report exits 0 even with findings', r.code === 0);
  t('--report says why route attribution is unavailable', r.out.some((l) => /Route attribution unavailable/.test(l)), r.out[0]);
  t('--report prints a line for every check, including the empty ones',
    KINDS.every((kind) => r.out.some((l) => l.startsWith(kind + ':'))), KINDS.filter((kind) => !r.out.some((l) => l.startsWith(kind + ':'))));
  t('--report never drops a finding: the unattributed bucket carries them',
    r.out.some((l) => /unattributed:/.test(l)), r.out);
  const missing = report(root, path.join(root, 'does-not-exist.json'));
  t('--report with a missing routes file still works', missing.code === 0 && missing.out.some((l) => /does not exist/.test(l)));
}

console.log(`house-style-lint: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
