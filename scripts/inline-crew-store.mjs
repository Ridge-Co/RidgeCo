// Same idea as scripts/inline-tasks-store.mjs: worker.js must stay one file with no imports, so crew-store.js (the readable, directly testable source) is
// inlined into worker.js between two markers, wrapped in a function so its private names cannot collide with worker.js names.
// Usage: node scripts/inline-crew-store.mjs          (rewrites the block in worker.js)
//        node scripts/inline-crew-store.mjs --check  (exit 1 if worker.js is out of date; test/crew-inline.test.mjs runs this)
import fs from 'fs';
const BEGIN = '// ===== BEGIN crew-store.js (inlined by scripts/inline-crew-store.mjs; edit crew-store.js, never this block) =====';
const END = '// ===== END crew-store.js =====';
export function inlinedBlock(src) {
  const body = src.replace(/^export (async function|class|function|const) /gm, '$1 ');
  return BEGIN + '\nconst { CrewStore: __CrewStoreImpl, crewVisitPlan, crewSummary, crewSha256 } = (() => {\n' + body + '\nreturn { CrewStore, crewVisitPlan, crewSummary, crewSha256 };\n})();\nexport class CrewStore extends __CrewStoreImpl {}\n' + END;
}
export function apply(worker, src) {
  const block = inlinedBlock(src), a = worker.indexOf(BEGIN), b = worker.indexOf(END);
  if (a >= 0 && b > a) return worker.slice(0, a) + block + worker.slice(b + END.length);
  return worker.replace(/\n*$/, '\n') + '\n' + block + '\n';
}
if (process.argv[1] && process.argv[1].endsWith('inline-crew-store.mjs')) {
  const w = fs.readFileSync('worker.js', 'utf8'), s = fs.readFileSync('crew-store.js', 'utf8'), next = apply(w, s);
  if (process.argv.includes('--check')) { if (next !== w) { console.error('worker.js is out of date with crew-store.js: run node scripts/inline-crew-store.mjs'); process.exit(1); } console.log('inline block up to date'); }
  else { fs.writeFileSync('worker.js', next); console.log('inlined crew-store.js into worker.js'); }
}
