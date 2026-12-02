#!/usr/bin/env node
// Work awareness phase 1: prints just the code you ask for, with the same parser and the same line ranges as the index.
//   node scripts/slice.mjs worker.js scopeReturnToWO hubTestWriteAllowed     named functions (top-level name or Qualified.name)
//   node scripts/slice.mjs worker.js _hubWorkerCore.fetch                     a method
//   node scripts/slice.mjs worker.js:1331-1340                                an exact line range (also worker.js:10-20 worker.js:50-60)
//   node scripts/slice.mjs worker.js --route /scope/return-to-wo              only that route's branch of the router (also: <name> --route ... for another big function, e.g. hubTestWriteAllowed)
// Each slice is preceded by one header line:  // ==== file:start-end  name (kind) ====   then exactly the source lines start..end.
// An unknown name or route prints a clear message on stderr and exits 2 (it never prints nothing and exits 0).
import fs from 'node:fs';
import path from 'node:path';
import { REPO_ROOT, indexFile, enrich, routeTests, sliceLines } from './wa-lib.mjs';

const argv = process.argv.slice(2);
const routes = [];
const pos = [];
for (let i = 0; i < argv.length; i++) { if (argv[i] === '--route') { if (!argv[i + 1]) die('--route needs a path, e.g. --route /scope/return-to-wo'); routes.push(argv[++i]); } else pos.push(argv[i]); }
function die(msg) { console.error('slice: ' + msg); process.exit(2); }
if (!pos.length) die('usage: node scripts/slice.mjs <file> <name>... | <file>:<start>-<end> | <file> [<name>] --route /path');

const abs = f => (fs.existsSync(f) ? f : path.join(REPO_ROOT, f));
const out = [];
let bad = 0;
const emit = (file, s, e, label, text) => {
  const body = sliceLines(text, s, e);
  out.push(`// ==== ${file}:${s}-${e}  ${label} ====\n${body}`);
};

const rangeArgs = pos.filter(a => /^.+:\d+-\d+$/.test(a));
if (rangeArgs.length) {
  for (const a of rangeArgs) {
    const m = /^(.+):(\d+)-(\d+)$/.exec(a);
    const f = m[1], s = +m[2], e = +m[3];
    if (!fs.existsSync(abs(f))) { console.error(`slice: file not found: ${f}`); bad++; continue; }
    const text = fs.readFileSync(abs(f), 'utf8');
    const n = text.split('\n').length;
    if (s < 1 || e < s || s > n) { console.error(`slice: bad range ${s}-${e} for ${f} (${n} lines)`); bad++; continue; }
    emit(f, s, Math.min(e, n), 'lines', text);
  }
} else {
  const file = pos[0];
  if (!fs.existsSync(abs(file))) die(`file not found: ${file}`);
  const names = pos.slice(1);
  let idx;
  try { idx = indexFile(file); } catch (e) { die(e.message); }
  const rel = idx.file;
  if (!names.length && !routes.length) die('give at least one function name, a file:start-end, or --route /path');
  const same = (r, q) => r.qualified === q || r.name === q;
  if (routes.length) {
    const targets = names.length ? names.flatMap(q => { const hit = idx.recs.filter(r => same(r, q)); if (!hit.length) { console.error(`slice: no function named "${q}" in ${rel}`); bad++; } return hit; })
      : idx.recs.filter(r => r.qualified === '_hubWorkerCore.fetch');
    for (const route of routes) {
      let found = 0;
      for (const r of targets) {
        const ifs = enrich(r, idx.consts, true);
        for (const x of routeTests(r, ifs, idx.starts, new Set(), false)) {
          if (x.route !== route) continue;
          found++;
          emit(rel, x.start_line, x.end_line, `route ${route} in ${r.qualified}`, idx.text);
        }
      }
      if (!found) { console.error(`slice: route "${route}" not found in ${names.length ? names.join(', ') : 'the router (_hubWorkerCore.fetch); name another big function to search it, e.g. hubTestWriteAllowed'} in ${rel}`); bad++; }
    }
  } else {
    for (const q of names) {
      let hit = idx.recs.filter(r => r.qualified === q);
      if (!hit.length) hit = idx.recs.filter(r => r.name === q);
      if (!hit.length) {
        const low = q.toLowerCase();
        const near = [...new Set(idx.recs.filter(r => r.qualified.toLowerCase().includes(low) || low.includes(r.name.toLowerCase())).map(r => r.qualified))].slice(0, 6);
        console.error(`slice: no function named "${q}" in ${rel}.` + (near.length ? ` Similar: ${near.join(', ')}` : ' No similar names.') + ' (grep the name in the index code/*.md)');
        bad++; continue;
      }
      for (const r of hit) {
        const n = r.end_line - r.start_line + 1;
        if (n > 300) console.error(`slice: note: ${r.qualified} is ${n} lines; use --route /path to print only one router branch`);
        emit(rel, r.start_line, r.end_line, `${r.qualified} (${r.kind})`, idx.text);
      }
    }
  }
}
if (out.length) process.stdout.write(out.join('\n\n') + '\n');
if (bad) process.exit(2);
if (!out.length) die('nothing matched');
