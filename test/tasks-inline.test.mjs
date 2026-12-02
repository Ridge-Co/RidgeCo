// worker.js carries an inlined copy of tasks-store.js (it cannot import: tests copy its text elsewhere). This fails if the copy drifts.
import fs from 'fs';
import { apply } from '../scripts/inline-tasks-store.mjs';
const w = fs.readFileSync('worker.js', 'utf8'), s = fs.readFileSync('tasks-store.js', 'utf8');
if (apply(w, s) !== w) { console.log('FAIL: worker.js inline copy of tasks-store.js is out of date; run node scripts/inline-tasks-store.mjs'); process.exit(1); }
console.log('tasks-inline: ok');
