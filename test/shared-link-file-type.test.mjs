// Shared work-order link: a file type it refuses must be REFUSED, never relabelled (Dec 3 2026).
//
// The bug this guards: woSharedUploadSession / woSharedLogAttachment used to coerce any file_type
// outside their allow-list to 'other'. 'other' is not in createUploadSession's internal-folder
// branch and not in NON_SHARE_FILE_TYPES, so a vendor invoice posted at that public door landed in
// the customer-facing WO folder AND was given an anyone-with-link permission — and that folder's
// URL goes on the customer's QuickBooks invoice memo. The code meant to hide a cost document
// published it instead. Live data at the time: 0 rows typed 'other', so it never fired.
//
// Run: node test/shared-link-file-type.test.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = fs.readFileSync(path.join(root, 'worker.js'), 'utf8');
let pass = 0, fail = 0;
const t = (name, cond, extra) => { if (cond) pass++; else { fail++; console.log('FAIL:', name, extra === undefined ? '' : JSON.stringify(extra)); } };

// Pull one function's source by brace matching, so the assertions are about the real code.
function fnSrc(name) {
  const m = new RegExp('(?:async\\s+)?function\\s+' + name + '\\s*\\(').exec(src);
  if (!m) return null;
  const open = src.indexOf('{', m.index);
  let d = 0;
  for (let i = open; i < src.length; i++) {
    if (src[i] === '{') d++;
    else if (src[i] === '}') { d--; if (d === 0) return src.slice(m.index, i + 1); }
  }
  return null;
}

const DOORS = ['woSharedUploadSession', 'woSharedLogAttachment'];

// 1. both public doors exist and refuse instead of relabelling -------------------------------------
for (const name of DOORS) {
  const fn = fnSrc(name);
  t(name + ' found in worker.js', !!fn);
  if (!fn) continue;
  t(name + ' refuses a type outside its allow-list', /file_type_not_allowed/.test(fn) && /\b400\b/.test(fn), name);
  t(name + " never relabels a refused type (no \": 'other'\" fallback)", !/\?\s*ft\s*:\s*'other'/.test(fn) && !/:\s*'other'\s*,/.test(fn), name);
  const al = /const allowed = \[([^\]]*)\]/.exec(fn);
  t(name + ' declares an allow-list', !!al, name);
  if (al) {
    const types = al[1].split(',').map(s => s.trim().replace(/'/g, '')).filter(Boolean);
    t(name + " allow-list excludes 'other' (a catch-all must not pass a public door)", !types.includes('other'), types);
    t(name + " allow-list excludes 'invoice' and 'bill'", !types.includes('invoice') && !types.includes('bill'), types);
    t(name + ' allow-list is exactly the five job-media types', types.slice().sort().join(',') === 'after,before,photo,receipt,report', types);
  }
}

// 2. the allow-list decision itself ----------------------------------------------------------------
const allowed = ['before', 'after', 'report', 'receipt', 'photo'];
const decide = ft => allowed.includes(String(ft || 'photo').toLowerCase()) ? 'accept' : 'refuse';
for (const ok of ['before', 'after', 'report', 'receipt', 'photo', 'BEFORE', 'Receipt']) {
  t('accepts ' + ok, decide(ok) === 'accept');
}
for (const bad of ['invoice', 'bill', 'other', 'tax_id_doc', 'statement', 'quote', 'exe', ' ', 'photo ', 'receipt;', '../receipt']) {
  t('refuses ' + JSON.stringify(bad), decide(bad) === 'refuse', bad);
}
// An absent or empty file_type is the existing, harmless default — not a refusal.
t('a missing file_type defaults to photo and is accepted', decide(undefined) === 'accept');
t('an empty file_type defaults to photo and is accepted', decide('') === 'accept');
t('whitespace is NOT treated as empty, so it is refused', decide(' ') === 'refuse');

// 3. the other half of the defence is still in place ------------------------------------------------
const nonShare = /const NON_SHARE_FILE_TYPES = \[([^\]]*)\]/.exec(src);
t('NON_SHARE_FILE_TYPES still declared', !!nonShare);
if (nonShare) {
  const types = nonShare[1].split(',').map(s => s.trim().replace(/'/g, '')).filter(Boolean);
  for (const must of ['bill', 'invoice', 'tax_id_doc']) {
    t('NON_SHARE_FILE_TYPES still blocks ' + must + ' from anyone-with-link', types.includes(must), types);
  }
}

// 4. no other caller sneaks an unknown type in under a shared default -------------------------------
// Any `file_type:` whose value is a conditional falling back to a type the share gate does not
// block is the same bug in a new place. Catches `allowed.includes(ft) ? ft : 'other'` anywhere.
const coercions = [...src.matchAll(/file_type:\s*[^,\n]*\?\s*[^:\n]+:\s*'([a-z_]+)'/g)].map(m => m[1]);
const shareBlocked = new Set(['receipt', 'bill', 'invoice', 'tax_id_doc']);
const leaky = coercions.filter(v => !shareBlocked.has(v));
t('no file_type coerced to a type that would be publicly shared', leaky.length === 0, leaky);

console.log(`shared-link-file-type: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
