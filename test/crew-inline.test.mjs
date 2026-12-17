// worker.js carries an inlined copy of crew-store.js (it cannot import: tests copy its text elsewhere). This fails if the copy drifts.
import fs from 'fs';
import { apply } from '../scripts/inline-crew-store.mjs';
const w = fs.readFileSync('worker.js', 'utf8'), s = fs.readFileSync('crew-store.js', 'utf8');
if (apply(w, s) !== w) { console.log('FAIL: worker.js inline copy of crew-store.js is out of date; run node scripts/inline-crew-store.mjs'); process.exit(1); }
console.log('crew-inline: ok');
