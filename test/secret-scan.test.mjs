// Repo-wide secret scan (queue #375). Fixtures are BUILT by concatenation so this file never holds a literal token.
// Run: node test/secret-scan.test.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { scan, run, redactValue, PATTERNS } from '../scripts/secret-scan.mjs';
let pass = 0, fail = 0;
const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x)); } };

const A = (n, ch = 'A') => ch.repeat(n);
const fixtures = {
  'GitHub token': 'gh' + 'p_' + A(36),
  'GitHub token (fine-grained)': 'github' + '_pat_' + A(70),
  'Anthropic key': 'sk-' + 'ant-' + A(50),
  'OpenAI-style key': 'sk-' + 'proj-' + A(50),
  'Google API key': 'AI' + 'za' + A(35),
  'AWS access key': 'AK' + 'IA' + A(16),
  'Slack token': 'xo' + 'xb-' + A(24),
  'Twilio API key SID': 'S' + 'K' + A(32, 'a'),
  'private key body': '-----BEGIN ' + 'PRIVATE KEY-----\n' + A(220, 'Q') + '\n-----END PRIVATE KEY-----',
};
const kindOf = (name) => name.replace(/ \(fine-grained\)$/, '');

for (const [name, val] of Object.entries(fixtures)) {
  const r = scan('const x = "' + val + '";\n');
  t(`${name}: found`, r.findings.length === 1 && r.findings[0].kind === kindOf(name), r.findings);
  t(`${name}: reported on line 1`, r.findings[0] && r.findings[0].line === 1);
  t(`${name}: shown value is 4 characters plus a length, never the value`, r.findings[0] && r.findings[0].shown.startsWith(val.slice(0, 4) + '…(') && !r.findings[0].shown.includes(val.slice(0, 12)), r.findings[0]);
}
t('every pattern kind has a positive case', PATTERNS.every(([k]) => Object.keys(fixtures).some(n => kindOf(n) === k)));

// negatives
t('short ghp_ text (as in failure-ledger tests) is not a token', scan('const s = "ghp_abc123";').findings.length === 0);
t('a PEM format check with no body is not a key', scan("if (!/-----BEGIN [A-Z ]*PRIVATE KEY-----/.test(k)) throw new Error('bad');\nconst pem = '-----BEGIN PRIVATE KEY-----\\nQUJD\\n-----END PRIVATE KEY-----';").findings.length === 0);
t('the Anthropic prefix is not double counted as OpenAI-style', scan('x = "' + fixtures['Anthropic key'] + '"').findings.length === 1);
t('plain prose and a 40 character hash are fine', scan('commit 121054d and sha ' + A(40, 'b') + ' are fine').findings.length === 0);
t('a base64 photo run is fine', scan('data:image/png;base64,' + A(400, 'Z')).findings.length === 0);

// exemptions
const tok = fixtures['GitHub token'];
t('secret-scan-ok with 3+ words exempts the line', scan('x = "' + tok + '"; // secret-scan-ok: documented fake value\n').findings.length === 0);
const two = scan('x = "' + tok + '"; // secret-scan-ok: fake value\n');
t('secret-scan-ok with 2 words is itself a finding and does not exempt', two.findings.length === 1 && two.badReasons.length === 1, two);
t('an exemption on another line does not cover this one', scan('// secret-scan-ok: unrelated other line\nx = "' + tok + '";').findings.length === 1);

// the output never holds a run of 20 fixture characters
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'secret-scan-'));
try {
  fs.mkdirSync(path.join(tmp, 'sub'));
  fs.writeFileSync(path.join(tmp, 'sub', 'note.md'), 'line one\nthe key is ' + fixtures['Anthropic key'] + '\n');
  fs.writeFileSync(path.join(tmp, 'clean.js'), 'export const ok = 1;\n');
  fs.mkdirSync(path.join(tmp, 'node_modules'));
  fs.writeFileSync(path.join(tmp, 'node_modules', 'skip.js'), 'x = "' + tok + '"');
  fs.mkdirSync(path.join(tmp, 'context', 'index-out'), { recursive: true });
  fs.writeFileSync(path.join(tmp, 'context', 'index-out', 'skip.json'), '"' + tok + '"');
  fs.writeFileSync(path.join(tmp, 'blob.json'), Buffer.concat([Buffer.from([0, 1, 2]), Buffer.from(tok)]));
  const r = run(tmp);
  const out = r.lines.join('\n');
  t('a planted token in a temp copy exits 1', r.code === 1, r);
  t('it names the file and line and the kind', out.includes('Anthropic key in sub/note.md:2'), out);
  t('skipped folders and binary files are not scanned', !out.includes('skip') && !out.includes('blob.json'), out);
  t('output never holds a run of 20 characters of the fixture', !out.includes(A(20)) && !out.includes(fixtures['Anthropic key'].slice(0, 24)), out);
  t('redactValue prints 4 characters and the length', redactValue('abcdefghij') === 'abcd…(10 chars)');
  fs.rmSync(path.join(tmp, 'sub'), { recursive: true });
  const ok = run(tmp);
  t('a clean copy exits 0 with the summary line', ok.code === 0 && /^secret-scan: 0 findings in \d+ files$/.test(ok.lines[0]), ok);
} finally { fs.rmSync(tmp, { recursive: true, force: true }); }

// an unreadable root is exit 2, never a silent pass
const missing = run(path.join(os.tmpdir(), 'secret-scan-does-not-exist-' + Date.now()));
t('an unreadable root exits 2', missing.code === 2 && /scanner itself broke/.test(missing.lines[0]), missing);

// the real repo
const real = run();
t('the real repo has 0 findings', real.code === 0, real.lines.slice(0, 5));
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
