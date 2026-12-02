// Tasks dark mode and colour helpers (Dec 1 2026): the pure parts of tasks-theme.js and tasks-app.js. All data invented.
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const theme = require('../tasks-theme.js'), app = require('../tasks-app.js');
let pass = 0, fail = 0; const t = (n, c) => { if (c) pass++; else { fail++; console.log('FAIL:', n); } };
// dark from 7pm to 6am Eastern
t('6:59pm is light', theme.isNight(18) === false); t('7pm is dark', theme.isNight(19) === true); t('11pm is dark', theme.isNight(23) === true);
t('midnight is dark', theme.isNight(0) === true); t('5am is dark', theme.isNight(5) === true); t('6am is light', theme.isNight(6) === false); t('noon is light', theme.isNight(12) === false);
t('auto follows the clock', theme.wantDark('auto', 20) === true && theme.wantDark('auto', 9) === false);
t('forced light beats the clock', theme.wantDark('light', 23) === false); t('forced dark beats the clock', theme.wantDark('dark', 9) === true);
t('unknown preference acts as auto', theme.wantDark('whatever', 21) === true && theme.wantDark(undefined, 10) === false);
// Eastern hour (winter = UTC-5, summer = UTC-4)
t('00:30 UTC in December is 7:30pm Eastern (dark)', theme.etHour(new Date('2026-12-02T00:30:00Z')) === 19);
t('23:30 UTC in December is 6:30pm Eastern (light)', theme.etHour(new Date('2026-12-01T23:30:00Z')) === 18);
t('midnight Eastern is hour 0, not 24', theme.etHour(new Date('2026-12-01T05:00:00Z')) === 0);
t('summer: 23:30 UTC is 7:30pm Eastern', theme.etHour(new Date('2026-07-01T23:30:00Z')) === 19);
// colours
t('safeColor accepts #rrggbb only', app.safeColor('#F97316') === '#f97316' && app.safeColor('red') === '' && app.safeColor('#fff') === '' && app.safeColor('#f97316;x') === '' && app.safeColor(null) === '');
t('orange gets dark text, red gets white text', app.textOn('#f97316') === '#111827' && app.textOn('#dc2626') === '#ffffff');
t('white gets dark text, black gets white text', app.textOn('#ffffff') === '#111827' && app.textOn('#000000') === '#ffffff');
t('chipStyle empty for a bad colour', app.chipStyle('nope') === '' && app.chipStyle('#dc2626').includes('background:#dc2626'));
console.log(`tasks-theme: ${pass} passed, ${fail} failed`); if (fail) process.exit(1);
