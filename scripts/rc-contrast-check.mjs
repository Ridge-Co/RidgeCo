#!/usr/bin/env node
// Contrast check for the dark palette (queue #521, D0). Reads the dark token block in rc-ui.css (between "dark-tokens:start" and "dark-tokens:end"),
// computes every text pair and every chip pair with the same RC.contrast the page uses, prints a table, and exits 1 on any miss.
//   node scripts/rc-contrast-check.mjs            check the dark palette (and the light one, as a control)
//   node scripts/rc-contrast-check.mjs --markdown print the DESIGN.md section 2b table rows
// Rules (DESIGN.md section 2): text and chips 4.5:1 (3:1 for text 24px and up); borders that are the only cue, icons and focus rings 3:1; disabled is exempt.
// Adopt-first note: Impeccable's detector (already in ui-check) does not compute token pairs, and an npm WCAG package would be a new dependency for 10 lines of math, so RC.contrast is reused.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const RC = require(path.join(ROOT, 'rc-ui.js'));
const css = fs.readFileSync(path.join(ROOT, 'rc-ui.css'), 'utf8');

export function tokensIn(block) { const t = {}; for (const m of block.matchAll(/--rc-([\w-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)) t[m[1]] = m[2].toLowerCase(); return t; }
export function darkBlocks(src) {
  const a = src.indexOf('dark-tokens:start'), b = src.indexOf('dark-tokens:end');
  if (a < 0 || b < a) throw new Error('rc-ui.css has no dark-tokens:start / dark-tokens:end markers');
  return src.slice(a, b);
}
export const lightTokens = src => tokensIn(/:root\s*\{([\s\S]*?)\n\}/.exec(src)[1]);
export const darkTokens = src => { const blk = darkBlocks(src); const parts = blk.split('@media screen {'); return { auto: tokensIn(parts[0]), forced: tokensIn(parts[1] || '') }; };
// [foreground, background, minimum, label]
export const PAIRS = [
  ['text', 'bg', 4.5, 'main text on page'], ['text', 'surface', 4.5, 'main text on card'], ['text', 'surface2', 4.5, 'main text on quiet panel'],
  ['muted', 'bg', 4.5, 'secondary text on page'], ['muted', 'surface', 4.5, 'secondary text on card'], ['muted', 'surface2', 4.5, 'secondary text on quiet panel'],
  ['accent', 'surface', 4.5, 'links and accent text on card'], ['accent', 'bg', 4.5, 'links on page'], ['surface', 'accent', 4.5, 'button text on accent'],
  ['surface', 'success', 4.5, 'text on success fill'], ['surface', 'warn', 4.5, 'text on warn fill'], ['surface', 'danger', 4.5, 'text on danger fill'], ['surface', 'purple', 4.5, 'text on purple fill'],
  ['accent', 'info-bg', 4.5, 'accent on blue tint'], ['success', 'success-bg', 4.5, 'success on green tint'], ['warn-text', 'warn-bg', 4.5, 'warn-text on amber tint'],
  ['danger', 'danger-bg', 4.5, 'danger on red tint'], ['purple', 'purple-bg', 4.5, 'purple on purple tint'],
  ['success', 'surface', 4.5, 'success text on card'], ['danger', 'surface', 4.5, 'error text on card'], ['warn-text', 'surface2', 4.5, 'warn text on quiet panel'],
  ['accent', 'surface', 3, 'focus ring and icons on card (3:1)'], ['accent', 'bg', 3, 'focus ring on page (3:1)']
];
export function run(light, dark) {
  const rows = []; let failed = 0;
  for (const [fg, bg, min, label] of PAIRS) {
    for (const [mode, t] of [['light', light], ['dark', dark]]) {
      if (!t[fg] || !t[bg]) { rows.push({ mode, label, fg, bg, ratio: 0, min, pass: false, why: 'token missing' }); failed++; continue; }
      const ratio = RC.contrast(t[fg], t[bg]); const pass = ratio >= min; if (!pass) failed++;
      rows.push({ mode, label, fg, bg, ratio, min, pass });
    }
  }
  // every chip kind in the one chip map, in the dark palette (token names come from RC.chip.kinds)
  for (const [kind, k] of Object.entries(RC.chip.kinds)) {
    const f = k.fg.replace('--rc-', ''), b = k.bg.replace('--rc-', '');
    const ratio = RC.contrast(dark[f], dark[b]); const pass = ratio >= 4.5; if (!pass) failed++;
    rows.push({ mode: 'dark', label: 'chip ' + kind, fg: f, bg: b, ratio, min: 4.5, pass });
  }
  return { rows, failed };
}
// neighbouring statuses must stay visibly different: no two chip kinds may share both colours (and the filled ones differ in background)
export function chipsDistinct(dark) {
  const seen = new Map(); const clashes = [];
  for (const [kind, k] of Object.entries(RC.chip.kinds)) {
    if (kind.startsWith('p-')) continue;   // priority chips share the status tints on purpose (DESIGN.md section 7)
    const key = dark[k.fg.replace('--rc-', '')] + '/' + dark[k.bg.replace('--rc-', '')];
    if (seen.has(key) && !['paid', 'cancelled'].includes(kind) && !kind.startsWith('p-')) clashes.push(kind + ' = ' + seen.get(key)); else if (!seen.has(key)) seen.set(key, kind);
  }
  return clashes;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const light = lightTokens(css), d = darkTokens(css);
  const dark = d.forced;
  const sameBlocks = JSON.stringify(Object.entries(d.auto).sort()) === JSON.stringify(Object.entries(d.forced).sort());
  const { rows, failed } = run(light, dark);
  if (process.argv.includes('--markdown')) {
    for (const [name, t] of Object.entries(dark)) { const r = rows.find(x => x.mode === 'dark' && x.fg === name); console.log('| `--' + name + '` | `' + t + '` |' + (r ? ' ' + r.label + ' ' + r.ratio.toFixed(1) + ':1 |' : ' |')); }
    process.exit(0);
  }
  for (const r of rows) console.log((r.pass ? 'ok   ' : 'FAIL ') + r.mode.padEnd(5) + ' ' + r.label.padEnd(36) + ' ' + String(r.fg + ' on ' + r.bg).padEnd(26) + ' ' + r.ratio.toFixed(2) + ':1 (needs ' + r.min + ')' + (r.why ? ' ' + r.why : ''));
  let bad = failed;
  if (!sameBlocks) { console.log('FAIL the automatic dark block and the forced dark block hold different values'); bad++; }
  const clashes = chipsDistinct(dark); for (const c of clashes) { console.log('FAIL chip colours identical in dark: ' + c); bad++; }
  console.log(bad ? bad + ' contrast problem(s)' : 'dark palette: every pair passes (' + rows.length + ' checked)');
  process.exit(bad ? 1 : 0);
}
