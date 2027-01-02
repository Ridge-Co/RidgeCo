#!/usr/bin/env node
// Repo-wide secret scan (queue #375, Jan 2 2027). The only committed-credential check before this read worker.js alone
// (test/bug-class-tripwires.test.mjs). This one reads every text file in the repo: agent configs, skills, prompts, context
// notes, scripts, workflows, pages. Free, no AI, no network, no download.
//
// Ridge-Co/RidgeCo is PUBLIC and its CI log is public, so a finding names the file, the line and the kind of key and NEVER
// prints the matched value: only its first 4 characters and its length.
// A line is exempt only when it carries   secret-scan-ok: <a reason of 3 or more words>   (a shorter reason is itself a finding).
// A real finding is never exempted to get green: the value is rotated by Brett.
//
// Usage:  node scripts/secret-scan.mjs [root]   (exit 0 pass, 1 finding, 2 the scanner itself broke)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const SKIP_DIRS = new Set(['.git', 'node_modules']);
export const SKIP_PREFIXES = ['context/index-out/'];
export const MAX_BYTES = 5 * 1024 * 1024;
export const TEXT_EXT = new Set(['.js', '.mjs', '.cjs', '.html', '.css', '.md', '.json', '.yml', '.yaml', '.gs', '.py', '.sh', '.toml', '.txt', '.webmanifest', '.svg']);

export const PATTERNS = [
  ['GitHub token', /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{60,})/g],
  ['Anthropic key', /\bsk-ant-[A-Za-z0-9_-]{40,}/g],
  ['OpenAI-style key', /\bsk-(?!ant-)(?:proj-)?[A-Za-z0-9_-]{40,}/g],
  ['Google API key', /\bAIza[0-9A-Za-z_-]{35}\b/g],
  ['AWS access key', /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/g],
  ['Slack token', /\bxox[baprs]-[A-Za-z0-9-]{20,}/g],
  ['Twilio API key SID', /\bSK[0-9a-f]{32}\b/g],
  // the 200+ character body rule keeps format-check strings and tiny test fixtures out
  ['private key body', /-----BEGIN [A-Z ]*PRIVATE KEY-----(?:\\n|\s)+[A-Za-z0-9+/=\s\\n]{200,}/g],
];
const OK = /secret-scan-ok:\s*(.*)$/;

// never print the value: first 4 characters and the length only
export function redactValue(v) { return v.slice(0, 4) + '…(' + v.length + ' chars)'; }

// PURE. Returns { findings: [{kind, line, shown}], badReasons: [line] } for one file's text.
export function scan(text) {
  const lines = text.split('\n');
  const findings = [];
  const badReasons = [];
  const seen = new Set();
  const lineOf = (idx) => text.slice(0, idx).split('\n').length;
  const okState = (from, to) => {
    let good = false;
    for (let l = from; l <= to; l++) {
      const s = OK.exec(lines[l - 1] || '');
      if (!s) continue;
      if (s[1].trim().split(/\s+/).filter(Boolean).length >= 3) good = true;
      else badReasons.push(l);
    }
    return good;
  };
  for (const [kind, re] of PATTERNS) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(text))) {
      const start = lineOf(m.index), end = lineOf(m.index + m[0].length);
      const key = kind + ':' + m.index;
      if (seen.has(key)) continue;
      seen.add(key);
      if (okState(start, end)) continue;
      findings.push({ kind, line: start, shown: redactValue(m[0]) });
    }
  }
  return { findings, badReasons: [...new Set(badReasons)] };
}

function isText(rel, buf) {
  const ext = path.extname(rel).toLowerCase();
  const dot = path.basename(rel).startsWith('.');
  if (!TEXT_EXT.has(ext) && !dot) return false;
  return !buf.subarray(0, 8192).includes(0);
}

// Walks the tree. Throws on anything unreadable (a scanner that cannot read must never pass quietly).
export function walk(root) {
  const out = [];
  const rec = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, e.name);
      const rel = path.relative(root, full).split(path.sep).join('/');
      if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name) && !SKIP_PREFIXES.some(p => (rel + '/').startsWith(p))) rec(full); continue; }
      if (!e.isFile()) continue;
      if (SKIP_PREFIXES.some(p => rel.startsWith(p))) continue;
      out.push([rel, full]);
    }
  };
  rec(root);
  return out;
}

// Returns { code, lines, files }. code 0 pass, 1 finding, 2 the scanner itself broke.
export function run(root = HERE) {
  const lines = [];
  let files = 0, code = 0;
  try {
    for (const [rel, full] of walk(root)) {
      const st = fs.statSync(full);
      if (st.size > MAX_BYTES) continue;
      const buf = fs.readFileSync(full);
      if (!isText(rel, buf)) continue;
      files++;
      const { findings, badReasons } = scan(buf.toString('utf8'));
      for (const f of findings) { code = 1; lines.push(`secret-scan: ${f.kind} in ${rel}:${f.line} (${f.shown})`); }
      for (const l of badReasons) { code = 1; lines.push(`secret-scan: secret-scan-ok without a real reason (needs 3 or more words) in ${rel}:${l}`); }
    }
  } catch (e) {
    return { code: 2, lines: ['secret-scan: the scanner itself broke: ' + (e && e.message ? e.message : String(e))], files };
  }
  if (!code) lines.push(`secret-scan: 0 findings in ${files} files`);
  else lines.push('secret-scan: a finding is never exempted to get green: rotate the value, then remove it from the file');
  return { code, lines, files };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const r = run(process.argv[2] ? path.resolve(process.argv[2]) : HERE);
  console.log(r.lines.join('\n'));
  process.exit(r.code);
}
