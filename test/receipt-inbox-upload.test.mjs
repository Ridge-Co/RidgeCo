// queue #461 (Dec 30 2026): "Drop many receipts" on the Receipt Reconciler page.
// Run: node test/receipt-inbox-upload.test.mjs
// Extracts the REAL helper, checker and route function from worker.js and runs them against fakes for Drive and the settings read.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const here = dirname(fileURLToPath(import.meta.url));
const src = readFileSync(join(here, '..', 'worker.js'), 'utf8');
const page = readFileSync(join(here, '..', 'receipt-reconciler.html'), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; } else { fail++; console.log('  FAIL: ' + m); } };

function slice(kind, name) {
  const start = src.indexOf(`${kind}function ${name}(`);
  if (start === -1) throw new Error(name + ' not found');
  let i = src.indexOf('{', start), d = 0;
  for (; i < src.length; i++) { if (src[i] === '{') d++; else if (src[i] === '}') { d--; if (d === 0) { i++; break; } } }
  return src.slice(start, i);
}
const maxLine = src.match(/^const RECEIPT_INBOX_MAX_BYTES = .*$/m)[0];

function world({ cfg = {}, cfgThrows = false, driveStatus = 200, location = 'https://upload.example/session1', driveThrows = false, envFolder } = {}) {
  const reports = [], calls = [];
  const deps = {
    RECEIPT_RECON_FOLDER_ID_DEFAULT: 'DEFAULTFOLDER',
    json: (o, status = 200) => ({ ...o, __status: status }),
    fetchConfig: async () => { if (cfgThrows) throw new Error('sheets down'); return cfg; },
    getAccessToken: async () => 'tok',
    softFail: async (env, where, err, opts) => { reports.push({ where, msg: String(err && err.message || err), opts }); },
    schedErrText: (e) => String(e && e.message || e),
    fetch: async (url, init) => {
      calls.push({ url, init });
      if (driveThrows) throw new Error('network down');
      return { status: driveStatus, headers: { get: (h) => (h === 'Location' ? location : null) }, text: async () => 'drive says no' };
    },
  };
  const names = Object.keys(deps);
  const code = `${maxLine}\n${slice('', 'receiptReconInboxFolder')}\n${slice('', 'receiptInboxUploadCheck')}\nreturn { receiptReconInboxFolder, receiptInboxUploadCheck, run: ${slice('async ', 'receiptReconInboxUploadSession')} };`;
  const m = new Function(...names, code)(...names.map(n => deps[n]));
  return { ...m, reports, calls, env: envFolder ? { RECEIPT_RECON_FOLDER_ID: envFolder } : {} };
}

// 1. The file check
{
  const w = world();
  const c = (b) => w.receiptInboxUploadCheck(b);
  ok(c({ file_name: 'a.pdf', mime_type: 'application/pdf' }).ok, 'pdf passes');
  ok(c({ file_name: 'a.jpg', mime_type: 'image/jpeg' }).ok, 'jpeg passes');
  ok(c({ file_name: 'IMG_1.HEIC', mime_type: '' }).mime === 'image/heic', 'blank type is worked out from .HEIC');
  ok(c({ file_name: 'scan.pdf', mime_type: 'application/octet-stream' }).mime === 'application/pdf', 'octet-stream is worked out from .pdf');
  ok(!c({ file_name: 'notes.docx', mime_type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }).ok, 'a Word file is refused');
  ok(!c({ file_name: 'x.zip', mime_type: '' }).ok, 'a zip with no type is refused');
  ok(/only photos/.test(c({ file_name: 'x.zip', mime_type: '' }).error), 'the refusal names the file and says why');
  ok(!c({ file_name: '', mime_type: 'image/png' }).ok, 'a blank name is refused');
  ok(c({ file_name: 'big.pdf', mime_type: 'application/pdf', size: 20 * 1024 * 1024 }).ok, 'exactly 20 MB passes');
  ok(!c({ file_name: 'big.pdf', mime_type: 'application/pdf', size: 20 * 1024 * 1024 + 1 }).ok, 'over 20 MB is refused');
  ok(/20 MB/.test(c({ file_name: 'big.pdf', mime_type: 'application/pdf', size: 99e6 }).error), 'the size refusal says 20 MB');
  ok(c({ file_name: '../../etc/a.png', mime_type: 'image/png' }).name === '.._.._etc_a.png', 'slashes in the name are replaced');
  ok(c({ file_name: 'a'.repeat(300) + '.png', mime_type: 'image/png' }).name.length === 150, 'long names are clipped to 150');
}

// 2. Same folder as the scan: the 3-way order, and the SAME expression text as receiptReconScan
{
  const w = world();
  ok(w.receiptReconInboxFolder({ receipt_recon_folder_id: 'CFG' }, { RECEIPT_RECON_FOLDER_ID: 'ENV' }) === 'CFG', 'Config key wins');
  ok(w.receiptReconInboxFolder({}, { RECEIPT_RECON_FOLDER_ID: 'ENV' }) === 'ENV', 'env var is second');
  ok(w.receiptReconInboxFolder({}, {}) === 'DEFAULTFOLDER', 'default folder is last');
  ok(w.receiptReconInboxFolder(null, undefined) === 'DEFAULTFOLDER', 'no config and no env still gives the default');
  const scanLine = src.match(/const folder = (cfg\.receipt_recon_folder_id \|\| env\.RECEIPT_RECON_FOLDER_ID \|\| RECEIPT_RECON_FOLDER_ID_DEFAULT);/);
  ok(!!scanLine, 'receiptReconScan still picks its folder with the 3-way line');
  const helperBody = slice('', 'receiptReconInboxFolder');
  ok(scanLine && helperBody.replace(/\(cfg &&\s*cfg\./, 'cfg.').replace(/\(env &&\s*env\./, 'env.').includes('cfg.receipt_recon_folder_id') && helperBody.indexOf('receipt_recon_folder_id') < helperBody.indexOf('RECEIPT_RECON_FOLDER_ID)') && helperBody.indexOf('RECEIPT_RECON_FOLDER_ID)') < helperBody.indexOf('RECEIPT_RECON_FOLDER_ID_DEFAULT'), 'the helper keeps the scan\'s order: Config, env var, default');
}

// 3. The route function against fake Drive
for (const [label, opts, expectFolder] of [
  ['Config folder', { cfg: { receipt_recon_folder_id: 'CFGF' } }, 'CFGF'],
  ['env folder', { envFolder: 'ENVF' }, 'ENVF'],
  ['default folder', {}, 'DEFAULTFOLDER'],
]) {
  const w = world(opts);
  const r = await w.run(w.env, { file_name: 'r1.jpg', mime_type: 'image/jpeg', size: 1000, origin: 'https://ridge-co.github.io' });
  ok(r.ok === true && r.success === true && r.upload_url === 'https://upload.example/session1', label + ': returns the Drive upload URL');
  ok(w.calls.length === 1, label + ': exactly one Drive call');
  const sent = JSON.parse(w.calls[0].init.body);
  ok(sent.parents.length === 1 && sent.parents[0] === expectFolder && r.folder_id === expectFolder, label + ': the file goes into ' + expectFolder + ' and nowhere else');
  ok(sent.name === 'r1.jpg', label + ': the original file name is kept');
  ok(/supportsAllDrives=true/.test(w.calls[0].url) && /uploadType=resumable/.test(w.calls[0].url), label + ': resumable, shared-drive aware');
  ok(w.calls[0].init.headers['X-Upload-Content-Type'] === 'image/jpeg', label + ': content type passed to Drive');
  ok(w.reports.length === 0, label + ': nothing reported on success');
}
{ // refusals never reach Drive
  const w = world();
  const r = await w.run(w.env, { file_name: 'a.docx', mime_type: 'application/msword' });
  ok(r.__status === 400 && r.ok === false && w.calls.length === 0, 'a refused type is a 400 and never calls Drive');
}
{ // Drive gives no Location: loud, with Drive's status
  const w = world({ location: null, driveStatus: 403 });
  const r = await w.run(w.env, { file_name: 'a.pdf', mime_type: 'application/pdf' });
  ok(r.__status === 502 && r.ok === false && r.status === 403 && /403/.test(r.error) && r.detail === 'drive says no', 'no upload URL: 502 with the Drive status and detail, never a quiet ok');
  ok(w.reports.length === 1 && w.reports[0].where === 'receiptReconInboxUploadSession:drive' && w.reports[0].opts.severity === 'P2', 'no upload URL: filed in the failure ledger');
  ok(!r.upload_url, 'no upload URL is returned');
}
{ // Drive throws
  const w = world({ driveThrows: true });
  const r = await w.run(w.env, { file_name: 'a.pdf', mime_type: 'application/pdf' });
  ok(r.__status === 502 && r.ok === false && /network down/.test(r.error), 'a Drive exception is a 502 that says why');
  ok(w.reports.length === 1, 'a Drive exception is filed in the failure ledger');
}
{ // Settings unreadable: fail closed, never guess a folder
  const w = world({ cfgThrows: true });
  const r = await w.run(w.env, { file_name: 'a.pdf', mime_type: 'application/pdf' });
  ok(r.__status === 500 && r.ok === false && w.calls.length === 0, 'settings unreadable: 500 and no upload (the folder is a setting; a guessed folder could be one the scan does not read)');
  ok(w.reports.length === 1 && w.reports[0].where === 'receiptReconInboxUploadSession:config', 'settings unreadable: filed in the failure ledger');
}

// 4. Route wiring and access
{
  const line = src.split('\n').find(l => l.includes("path === '/receipt-recon/inbox-upload-session'"));
  ok(!!line, 'the route exists');
  const lines = src.split('\n');
  const iRoute = lines.findIndex(l => l.includes("path === '/receipt-recon/inbox-upload-session'"));
  const iStmt = lines.findIndex(l => l.includes("path === '/receipt-recon/import-statement'"));
  ok(iRoute === iStmt + 1, 'the route sits in the admin router block, right after import-statement');
  ok(/^ {8}if \(path === /.test(line), 'same indentation as the other admin-block routes');
  for (const n of ['PUBLIC_PATHS', 'HUB_PROD_WRITE_PATHS', 'HUB_TEST_WRITE_PATHS']) {
    const i = src.indexOf('const ' + n + ' = ');
    if (i < 0) continue;
    ok(!/inbox-upload-session/.test(src.slice(i, src.indexOf(';\n', i))), 'route is not in ' + n);
  }
  const rs = src.indexOf('const ROLE_SCOPES = {');
  ok(rs > 0 && !/inbox-upload-session/.test(src.slice(rs, src.indexOf('\n};', rs))), 'route is not in ROLE_SCOPES (owner, vendor, tenant sessions cannot use it)');
  ok(src.split("inbox-upload-session'").length - 1 === 1, 'the route path is registered exactly once');
}

// 5. The page
{
  ok(/<input type="file" id="drop-files" multiple accept="image\/\*,\.pdf,application\/pdf"/.test(page), 'page: multi-file picker for images and PDFs');
  ok(!/capture\s*=\s*["']/i.test(page.slice(page.indexOf('id="drop-files"'), page.indexOf('id="drop-files"') + 300)), 'page: no capture attribute (breaks gallery multi-select)');
  ok(/for="drop-files"[^>]*>Drop many receipts</.test(page), 'page: a visible "Drop many receipts" button');
  ok(/min-height:44px/.test(page.match(/<label class="btn secondary" for="drop-files"[^>]*>/)[0]), 'page: 44px touch target');
  const js = page.slice(page.indexOf('async function dropRun'), page.indexOf('// ── Statement importer'));
  ok(js.includes("'/receipt-recon/inbox-upload-session'"), 'page: uses the new route, not /create-upload-session');
  ok(!/create-upload-session/.test(js), 'page: never the WO upload route');
  ok(/for \(let i = 0; i < files\.length; i\+\+\)/.test(js) && !/Promise\.all|files\.map\(async/.test(js), 'page: files go up one at a time');
  ok(/Uploading '\+\(i\+1\)\+' of '\+files\.length/.test(js), 'page: shows "Uploading N of M"');
  ok(/!put\.ok/.test(js) && /fileData\.id/.test(js), 'page: a refused or unfinished PUT counts as a failure');
  ok(/failed\.push\(\{ file:f, why:e\.message \}\)/.test(js) && /hubReportFailure\('dropMany'/.test(js), 'page: a failure is kept with its reason and reported');
  ok(/if \(okN\)\{\s*await scanNow\(\);/.test(js), 'page: runs the existing scanNow loop once after the uploads');
  ok(/beforeunload/.test(js) && /removeEventListener\('beforeunload'/.test(js), 'page: leave warning while uploads are in flight, removed afterwards');
  ok(/Retry these/.test(page) && /function dropRetry/.test(page), 'page: failed files list with Retry');
  ok(new RegExp('DROP_MAX_BYTES = 20 \\* 1024 \\* 1024').test(page) && /RECEIPT_INBOX_MAX_BYTES = 20 \* 1024 \* 1024/.test(src), 'page and Worker agree on the 20 MB limit');
  ok(!/catch\s*\(\w*\)\s*\{\s*\}/.test(js), 'page: no empty catch');
}

console.log(`receipt-inbox-upload: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
