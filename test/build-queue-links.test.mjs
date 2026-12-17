// Build Queue rename (queue v3, Dec 17 2026): the page file stays proposals.html (bookmarks, home-screen shortcuts and links keep working);
// only the visible name changes. Every link to it must say "Build Queue", and the file must exist.
import fs from 'node:fs';
let n = 0, bad = 0;
const ok = (c, m) => { n++; if (!c) { bad++; console.log('FAIL — ' + m); } else console.log('PASS — ' + m); };
const root = new URL('../', import.meta.url);
const pages = fs.readdirSync(root).filter(f => f.endsWith('.html'));
ok(fs.existsSync(new URL('proposals.html', root)), 'proposals.html still exists');
let links = 0; const wrong = [];
for (const f of pages) {
  const src = fs.readFileSync(new URL(f, root), 'utf8');
  // <option value="proposals.html">Label</option>
  for (const m of src.matchAll(/<option\s+value="proposals\.html"[^>]*>([^<]*)<\/option>/g)) { links++; if (!/Build Queue/.test(m[1])) wrong.push(f + ': option "' + m[1] + '"'); }
  // <a href="proposals.html" ...>Label</a> (label may hold entities and simple tags)
  for (const m of src.matchAll(/<a\b[^>]*href="proposals\.html[^"]*"[^>]*>([\s\S]*?)<\/a>/g)) { links++; if (!/Build Queue/.test(m[1])) wrong.push(f + ': link "' + m[1].slice(0, 50) + '"'); }
  // <button onclick="window.open('proposals.html',...)">Label</button>
  for (const m of src.matchAll(/window\.open\('proposals\.html'[^>]*>([^<]*)<\/button>/g)) { links++; if (!/Build Queue/.test(m[1])) wrong.push(f + ': button "' + m[1] + '"'); }
}
ok(links >= 26, 'found the links to proposals.html (' + links + ': 24 nav dropdowns, the Hub tool button, the Command Center link)');
ok(wrong.length === 0, 'every link to proposals.html is labelled Build Queue ' + JSON.stringify(wrong));
const labelOnly = [];
for (const f of pages) {
  const src = fs.readFileSync(new URL(f, root), 'utf8');
  for (const m of src.matchAll(/<option\s+value="proposals\.html"[^>]*>\s*Proposals\s*<\/option>/g)) labelOnly.push(f);
}
ok(labelOnly.length === 0, 'no dropdown option still reads just "Proposals" for that page');
const idx = fs.readFileSync(new URL('index.html', root), 'utf8');
ok(/data-tool="proposals"[^>]*>.*?💡 Build Queue/.test(idx) && !/💡 Proposals/.test(idx), 'the Hub tool button reads "💡 Build Queue"');
const cc = fs.readFileSync(new URL('command-center.html', root), 'utf8');
ok(/Open the Build Queue →/.test(cc) && !/Open full proposals/.test(cc), 'Command Center says "Open the Build Queue →"');
// the Signed proposals page is a different page and keeps its name
const signed = pages.filter(f => /<option value="signed-proposals\.html">Signed proposals → QB<\/option>/.test(fs.readFileSync(new URL(f, root), 'utf8')));
ok(signed.length >= 20, 'the "Signed proposals → QB" links were not touched (' + signed.length + ' pages)');
ok(fs.existsSync(new URL('signed-proposals.html', root)), 'signed-proposals.html still exists');
const page = fs.readFileSync(new URL('proposals.html', root), 'utf8');
ok(/<title>BrettOS — Build Queue<\/title>/.test(page) && /<h1>Build Queue<\/h1>/.test(page), 'the page itself is titled Build Queue');
ok(!/May overlap|Looks already built/i.test(page), 'no "May overlap" or "Looks already built" text in the page');
ok(/DEFAULT_SNOOZE=21/.test(page), 'snooze defaults to 21 days');
console.log('build-queue-links: ' + (n - bad) + '/' + n + ' passing');
if (bad) process.exit(1);
