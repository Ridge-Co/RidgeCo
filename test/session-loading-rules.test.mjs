// Session loading rules (queue #426, Dec 28 2026). Pins the two loading rules the Dec 14 2026 harness audit shipped (PR #736),
// so the old token-heavy wording cannot quietly come back:
//   1. FEATURE_LOG and CREDENTIALS_MAP are NOT read every session (FEATURE_LOG is about 900 KB, roughly 230k tokens).
//   2. A checkpoint happens at a phase boundary or when context is really heavy, never on a turn count.
// It reads only: SESSION_EFFICIENCY_PROTOCOL_v1.0.md (Rule 1 and Rule 3), the CLAUDE.md "load context" block and the
// CURRENT.md ALWAYS-LOAD table. If a heading is renamed the test fails loudly (it never passes on nothing).
// When it goes red: reword the edit so the rule still holds. Loosening or deleting this test needs Brett's yes.
// Run: node test/session-loading-rules.test.mjs
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
let pass = 0, fail = 0;
const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x)); } };

// text between two markers (from the first marker up to, not including, the next one); '' when the first marker is missing
const sec = (txt, from, to) => { const i = txt.indexOf(from); if (i < 0) return ''; const j = txt.indexOf(to, i + from.length); return txt.slice(i, j < 0 ? undefined : j); };

// All checks on the four sections, as a function so the planted-regression checks below can run it on broken copies.
function check(sep, claude, current) {
  const out = [];
  const add = (name, ok, extra) => out.push([name, !!ok, extra]);
  const r1 = sec(sep, '## Rule 1', '## Rule 2');
  const r3 = sec(sep, '## Rule 3', '## Rule 4');
  const load = sec(claude, '## MANDATORY: load context before writing code', '\n## ');
  const i0 = current.indexOf('## ALWAYS-LOAD set');
  const tbl = i0 < 0 ? '' : current.slice(i0, (current.indexOf('\n\n', current.indexOf('|', i0)) + 1 || undefined));
  add('SEP Rule 1 section found and not empty', r1.length > 200);
  add('SEP Rule 3 section found and not empty', r3.length > 200);
  add('CLAUDE.md "load context" block found and not empty', load.length > 200);
  add('CURRENT.md ALWAYS-LOAD table found and not empty', tbl.length > 100 && /\|\s*File\s*\|/.test(tbl));

  const always = (r1.match(/Minimal always-set[\s\S]*?(?=\*\*Grep-only)/) || [''])[0];
  add('Rule 1: the read-every-session list is found', always.length > 0);
  add('Rule 1: the read-every-session list does not name FEATURE_LOG or CREDENTIALS_MAP', always.length > 0 && !/FEATURE_LOG|CREDENTIALS_MAP/.test(always));
  add('Rule 1: FEATURE_LOG is grep-only', /\*\*Grep-only\*\*[\s\S]{0,80}FEATURE_LOG/.test(r1));
  add('Rule 1: CREDENTIALS_MAP is on demand only', /On demand:\*\*\s*`[^`]*CREDENTIALS_MAP\.md`,?\s*only when/.test(r1));

  // Rule 3: no live turn-count trigger. The dated history parenthetical ("(Dec 14 2026: the old ...") may mention the old rule.
  const r3live = r3.replace(/\(Dec 14 2026: the old[\s\S]*?cheaply\):?/, '');
  add('Rule 3: the dated history sentence was found (so the strip below is real)', r3live.length < r3.length);
  add('Rule 3: names a phase boundary and real context weight as the checkpoint', /phase boundary/.test(r3) && /genuinely heavy|real context weight|heavy/.test(r3));
  add('Rule 3: says not to checkpoint on a turn count', /Do not checkpoint on a\s+turn count/.test(r3));
  add('Rule 3: no live "N-M turns" trigger', !/\b\d+\s*[–-]\s*\d+\s*turns\b/.test(r3live), (r3live.match(/.{30}\b\d+\s*[–-]\s*\d+\s*turns\b.{10}/) || [])[0]);

  add('CLAUDE.md: says "Read only its ALWAYS-LOAD set"', /Read only its ALWAYS-LOAD set/.test(load));
  add('CLAUDE.md: FEATURE_LOG is "never read it whole"', /FEATURE_LOG[^)]{0,80}never read it whole/.test(load));
  add('CLAUDE.md: the pre-Dec-14 "Read every file it lists" is gone', !/Read every file it lists/i.test(load));

  const fl = tbl.split('\n').find(l => /^\|\s*`?FEATURE_LOG\.md`?\s*\|/.test(l)) || '';
  add('CURRENT.md ALWAYS-LOAD: FEATURE_LOG row found', fl.length > 0);
  add('CURRENT.md ALWAYS-LOAD: FEATURE_LOG row says grep and "do not read whole"', /grep/i.test(fl) && /do not read whole/i.test(fl), fl);
  return out;
}

const sep = fs.readFileSync(root + 'context/SESSION_EFFICIENCY_PROTOCOL_v1.0.md', 'utf8');
const claude = fs.readFileSync(root + 'CLAUDE.md', 'utf8');
const current = fs.readFileSync(root + 'context/CURRENT.md', 'utf8');

for (const [n, ok, x] of check(sep, claude, current)) t(n, ok, x);

// Planted regressions: each broken copy must make the check go red (proves the test can fail, not only pass).
const redNames = (s, c, cur) => check(s, c, cur).filter(r => !r[1]).map(r => r[0]);
const plants = [
  ['FEATURE_LOG added to the read-every-session list', () => [sep.replace('`CURRENT.md`, `Brett_Context_Document`', '`CURRENT.md`, `FEATURE_LOG`, `Brett_Context_Document`'), claude, current], /read-every-session list does not name/],
  ['CREDENTIALS_MAP added to the read-every-session list', () => [sep.replace('and the private `00_INDEX.md`', 'the private `00_INDEX.md` and `CREDENTIALS_MAP`'), claude, current], /read-every-session list does not name/],
  ['a turn-count checkpoint rule restored', () => [sep.replace('Self-monitor context weight.', 'Self-monitor context weight and checkpoint every ~15-20 turns.'), claude, current], /no live "N-M turns" trigger/],
  ['"Read every file it lists" restored in CLAUDE.md', () => [sep, claude.replace('Read only its ALWAYS-LOAD set;', 'Read every file it lists;'), current], /Read every file it lists|ALWAYS-LOAD set"/],
  ['FEATURE_LOG row in CURRENT.md loses "do not read whole"', () => [sep, claude, current.replace('do not read whole', 'read it')], /FEATURE_LOG row says grep/],
  ['a renamed Rule 1 heading fails loudly', () => [sep.replace('## Rule 1', '## Rule One'), claude, current], /Rule 1 section found/],
  ['a renamed CURRENT.md table heading fails loudly', () => [sep, claude, current.replace('## ALWAYS-LOAD set', '## Always load')], /ALWAYS-LOAD table found/],
];
for (const [name, mk, want] of plants) {
  const [s, c, cur] = mk();
  const changed = s !== sep || c !== claude || cur !== current;
  t(`planted "${name}": the copy really differs`, changed);
  const red = redNames(s, c, cur);
  t(`planted "${name}": goes red on the right check`, red.some(n => want.test(n)), red);
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
