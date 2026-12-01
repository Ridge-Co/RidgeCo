// Queue #109 (Nov 28 2026): static checks on the review page intake.html and the Hub tile. Pins what the brief's SCREENS section promises:
// loading / empty / error states (a failed load is never an empty list), ONE primary button per card, every write goes through RC.button
// (disabled on the first line, restored on success and failure), no native dialogs, no label-wrapped file input, the OFF banner, the
// admin token handling, the tile on the Hub and the row on the Action Center, and nothing wired to a portal page.
import fs from 'fs';
const root = new URL('../', import.meta.url);
const read = (f) => fs.readFileSync(new URL(f, root), 'utf8');
let pass = 0, fail = 0;
const t = (n, c, got) => { if (c) pass++; else { fail++; console.log('FAIL:', n, got !== undefined ? JSON.stringify(got).slice(0, 300) : ''); } };
const p = read('intake.html'), idx = read('index.html'), ac = read('action-center.html');

t('loads the shared parts at the version the files declare', /rc-ui\.css\?v=1/.test(p) && /rc-ui\.js\?v=1/.test(p) && /data-rc-ui-guard/.test(p));
t('the three states: loading, empty, and an error with Retry', /RC\.loading\(/.test(p) && /RC\.empty\(/.test(p) && /RC\.error\(\$\('body'\), \{[^}]*onRetry: load/.test(p));
t('a failed load is reported and shown as an error, never as an empty list', /catch \(e\) \{\s*report\('load', e\);\s*RC\.error/.test(p));
t('banner when text intake is switched OFF', /Text intake is switched OFF\. Tenant texts are not being turned into drafts\./.test(p) && /!DATA\.enabled/.test(p));
t('empty wording', /No texts waiting/.test(p) && /New tenant texts will show up here\./.test(p));
t('exactly one primary "Create work order" per waiting card', (p.match(/label: 'Create work order', kind: 'primary', big: true/g) || []).length === 1);
t('every write button is an RC.button (disabled first, restored after)', (p.match(/RC\.button\(/g) || []).length >= 7 && !/<button[^>]*onclick=/.test(p) && !/addEventListener\('click', async/.test(p.replace(/\$\('tokgo'\)/g, '')));
t('every write goes through act(), which shows and reports a failure', (p.match(/\bact\('\/sms-intake\//g) || []).length >= 6 && /report\(path, e\); toast\('Not saved: '/.test(p));
t('dismiss needs a reason', /Pick a reason first/.test(p) && /Why\? \(required\)/.test(p));
t('"Create quietly (text no one)" and the who-will-be-told readout are there', /Create quietly \(text no one\)/.test(p) && /r\.notify\.tenant/.test(p));
t('tabs: Waiting / Parked / Done, and a search box', /'Waiting \('/.test(p) && /'Parked \('/.test(p) && /'Done'/.test(p) && /type="search"/.test(p));
t('Restore on dismissed rows and Retry photos', /label: 'Restore'/.test(p) && /label: 'Retry photos'/.test(p));
t('no native alert / confirm / prompt', !/\b(alert|confirm|prompt)\s*\(/.test(p.replace(/rcToast|RC\.confirm/g, '')));
t('no file input at all, no capture=', !/type="file"|capture=/.test(p));
t('no blocked zoom, no tiny type, no nowrap chip', !/user-scalable=no|maximum-scale/.test(p) && !/font-size:\s*(1[0-2])px/.test(p) && !/white-space:\s*nowrap/.test(p.replace(/\.rq-bar[^}]*\}/, '')));
t('desktop rules: 700px and 1100px', /min-width: 700px/.test(p) && /min-width: 1100px/.test(p));
t('uses the token names, not new raw colors', !/#[0-9a-fA-F]{3,6}\b/.test(p.replace(/<script data-rc-ui-guard>[\s\S]*?<\/script>/, '')));
t('photos come through the admin proxy with the token, never a public link', /\/sms-intake\/media\?id=/.test(p) && /'X-Auth-Token': TOKEN/.test(p));
t('uses textContent / attributes (no innerHTML of tenant words)', !/innerHTML/.test(p));
t('token box when there is no token; staging switch', /id="tokbox"/.test(p) && /mh_auth_staging/.test(p));
t('no portal page links to it', ['tenant.html', 'owner.html', 'vendor.html', 'wo.html', 'submit.html'].every(f => !/intake\.html/.test(read(f))));
t('Hub: the tile opens intake.html and shows a count only when N > 0', /data-tool="requests-to-review"/.test(idx) && /window\.open\('intake\.html'/.test(idx) && /n > 0 \? ' \(' \+ n \+ '\)' : ''/.test(idx));
t('Hub: a failed count is a visible warning and reported, not hidden', /(\\u26A0|⚠)/.test(idx.slice(idx.indexOf('rq-tile-count') + 600)) && /requests-to-review count/.test(idx));
t('Action Center jump menu lists it', /<option value="intake\.html">/.test(ac));
console.log(`sms-intake-ui: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
