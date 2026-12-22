// queue #302: tasksBridgeSilentMessage (worker.js) words the Tasks bridge alarm: "stopped running" vs "runs but fails". Minutes and counts only.
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
function grab(name) {
  const i = src.indexOf('function ' + name + '(');
  if (i < 0) throw new Error('missing ' + name);
  let d = 0, j = src.indexOf('{', src.indexOf(')', i));
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  return src.slice(i, j + 1);
}
const { tasksBridgeSilentMessage: msg } = new Function(grab('tasksBridgeSilentMessage') + '\nreturn { tasksBridgeSilentMessage };')();
let pass = 0, fail = 0; const t = (n, c) => { if (c) pass++; else { fail++; console.log('FAIL:', n); } };
const stopped = msg({ minutes_silent: 67, bridge_ran_min_ago: 66, bridge_errors: 0, pending_to_google: 4 });
t('stopped wording names the Apps Script trigger and the minutes', /last reported 66 minutes ago/.test(stopped) && /tasks-sync Apps Script trigger/.test(stopped) && /67 minutes/.test(stopped));
const never = msg({ minutes_silent: 90, bridge_ran_min_ago: null });
t('never-reported wording says so', /has never reported/.test(never) && /Apps Script trigger/.test(never));
const fails = msg({ minutes_silent: 67, bridge_ran_min_ago: 3, bridge_errors: 2, pending_to_google: 14 });
t('runs-but-fails wording has the counts and points at Sync health', /reported 3 minutes ago with 2 error\(s\) and 14 change\(s\) waiting/.test(fails) && /runs but fails/.test(fails) && /Sync health/.test(fails));
const unread = msg({ minutes_silent: 61, bridge_ran_min_ago: 5, bridge_errors: 0, bridge_errors_unreadable: true, pending_to_google: 0 });
t('unreadable errors are said, not hidden', /errors it could not read/.test(unread));
t('every wording keeps R-1 (no text) and stays under 300 characters', [stopped, never, fails, unread].every(m => /No text is sent \(standing rule R-1\)/.test(m) && m.length < 300));
console.log(`tasks-bridge-alarm-message: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
