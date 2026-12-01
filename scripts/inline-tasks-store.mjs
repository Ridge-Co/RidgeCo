// worker.js must stay a single file with no imports (several tests copy its text elsewhere and import it). So tasks-store.js (the readable, directly
// testable source) is inlined into worker.js between two markers, wrapped in a function so its private names cannot collide with worker.js names.
// Usage: node scripts/inline-tasks-store.mjs          (rewrites the block in worker.js)
//        node scripts/inline-tasks-store.mjs --check  (exit 1 if worker.js is out of date; test/tasks-inline.test.mjs runs this)
import fs from 'fs';
const BEGIN = '// ===== BEGIN tasks-store.js (inlined by scripts/inline-tasks-store.mjs; edit tasks-store.js, never this block) =====';
const END = '// ===== END tasks-store.js =====';
export function inlinedBlock(src) {
  const body = src.replace(/^export (class|function|const) /gm, '$1 ');
  return BEGIN + '\nconst { TasksStore: __TasksStoreImpl } = (() => {\n' + body + '\nreturn { TasksStore };\n})();\nexport class TasksStore extends __TasksStoreImpl {}\n' + END;
}
export function apply(worker, src) {
  const block = inlinedBlock(src), a = worker.indexOf(BEGIN), b = worker.indexOf(END);
  if (a >= 0 && b > a) return worker.slice(0, a) + block + worker.slice(b + END.length);
  return worker.replace(/\n*$/, '\n') + '\n' + block + '\n';
}
if (process.argv[1] && process.argv[1].endsWith('inline-tasks-store.mjs')) {
  const w = fs.readFileSync('worker.js', 'utf8'), s = fs.readFileSync('tasks-store.js', 'utf8'), next = apply(w, s);
  if (process.argv.includes('--check')) { if (next !== w) { console.error('worker.js is out of date with tasks-store.js: run node scripts/inline-tasks-store.mjs'); process.exit(1); } console.log('inline block up to date'); }
  else { fs.writeFileSync('worker.js', next); console.log('inlined tasks-store.js into worker.js'); }
}
