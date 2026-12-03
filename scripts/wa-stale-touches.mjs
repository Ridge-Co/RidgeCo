#!/usr/bin/env node
// Work awareness phase 2a: which touches/<pr>.json files on the pr-touches branch belong to PRs that are no longer open?
//   node scripts/wa-stale-touches.mjs --files <list.txt> --open <open-prs.json> [--must-include <pr number>]
//   list.txt      one path per line (git ls-tree output of the pr-touches branch); anything that is not touches/<number>.json is ignored
//   open-prs.json JSON array of objects with a "number" (the open PRs, fetched AFTER the list so a PR opened in between is never pruned)
//   --must-include refuses to answer (exit 1) when that PR is not in the open list: a truncated or empty API answer must never prune everything
// Prints one stale path per line (nothing when none). Exit 1 with a message on any problem (never silent).
import fs from 'node:fs';

export function staleTouches(paths, openNumbers) {
  const open = new Set([...openNumbers].map(String));
  const out = [];
  for (const p of paths) { const m = /^touches\/(\d+)\.json$/.exec(p.trim()); if (m && !open.has(m[1])) out.push(p.trim()); }
  return out.sort();
}

if (process.argv[1] && process.argv[1].endsWith('wa-stale-touches.mjs')) {
  const argv = process.argv.slice(2);
  const opt = n => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : undefined; };
  const die = m => { console.error('wa-stale-touches FAILED: ' + m); process.exit(1); };
  if (!opt('--files') || !opt('--open')) die('usage: --files <list.txt> --open <open-prs.json> [--must-include <n>]');
  let paths, open;
  try { paths = fs.readFileSync(opt('--files'), 'utf8').split('\n').filter(Boolean); } catch (e) { die('cannot read --files: ' + e.message); }
  try { open = JSON.parse(fs.readFileSync(opt('--open'), 'utf8')); } catch (e) { die('cannot read --open: ' + e.message); }
  if (!Array.isArray(open) || !open.every(o => o && Number.isInteger(o.number))) die('--open must be an array of {number}');
  const must = opt('--must-include');
  if (must !== undefined && !open.some(o => String(o.number) === String(must))) die(`PR ${must} is not in the open list (${open.length} open PRs): refusing to prune anything`);
  for (const p of staleTouches(paths, open.map(o => o.number))) console.log(p);
}
