// Agent permission hardening (queue #161, from the Dec 5 agentshield scan). Pins the three real findings so they stay fixed.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
let pass = 0, fail = 0;
const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x)); } };
const s = JSON.parse(fs.readFileSync(root + '.claude/settings.json', 'utf8'));
const allow = s.permissions.allow, deny = s.permissions.deny || [], ask = s.permissions.ask || [];
t('curl is not allowed for every address', !allow.includes('Bash(curl:*)') && !allow.some(r => /^Bash\(curl\*?:?\*?\)$/.test(r)));
t('curl is allowed for the staging Worker only', allow.filter(r => r.startsWith('Bash(curl')).every(r => r.includes('maintenance-hub-staging.brett-2f8.workers.dev')) && allow.some(r => r.startsWith('Bash(curl ')));
t('node is not allowed as a wildcard', !allow.includes('Bash(node:*)'));
t('node is allowed for syntax check, tests and repo scripts', ['Bash(node --check:*)', 'Bash(node --test:*)', 'Bash(node scripts/:*)'].every(r => allow.includes(r)));
t('force push and .env reads are denied', ['Bash(git push --force:*)', 'Bash(git push -f:*)', 'Read(.env*)'].every(r => deny.includes(r)));
t('pushing to main still asks', ask.includes('Bash(git push origin main:*)') && ask.includes('Bash(git push origin main)'));
t('no allow rule is also denied', !allow.some(r => deny.includes(r)));
console.log(`agent-permissions: ${pass} passed, ${fail} failed`); if (fail) process.exit(1);
