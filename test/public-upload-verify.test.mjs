// Queue #393 (Dec 31 2026): the PUBLIC upload-log door (/wo/shared/log-attachment) asks Drive before it logs or shares a file, and never takes a
// file link or folder link from the caller. The real functions are cut out of worker.js and run against a fake Drive.
// Run: node test/public-upload-verify.test.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = fs.readFileSync(path.join(root, 'worker.js'), 'utf8');
let pass = 0, fail = 0;
const t = (name, cond, extra) => { if (cond) pass++; else { fail++; console.log('FAIL:', name, extra === undefined ? '' : JSON.stringify(extra)); } };
function fnSrc(name) {
  const m = new RegExp('(?:async\\s+)?function\\s+' + name + '\\s*\\(').exec(src); if (!m) throw new Error('missing ' + name);
  const open = src.indexOf('{', src.indexOf(')', m.index)); let d = 0;
  for (let i = open; i < src.length; i++) { if (src[i] === '{') d++; else if (src[i] === '}') { d--; if (d === 0) return src.slice(m.index, i + 1); } }
  throw new Error('unbalanced ' + name);
}
const lineSrc = (start) => { const i = src.indexOf(start); if (i < 0) throw new Error('missing ' + start); return src.slice(i, src.indexOf('\n', i)); };

const HOUR = 3600 * 1000, now = Date.now();
const iso = (ms) => new Date(ms).toISOString();
const GOOD = '2027-01-01_WO-WO-1151_before_101010-ab12.jpg';
function drive() {
  const F = {};
  const add = (id, o) => { F[id] = Object.assign({ id, name: id, parents: [], createdTime: iso(now - HOUR), mimeType: 'image/jpeg', trashed: false, webViewLink: 'https://drive.google.com/file/d/' + id + '/view' }, o); };
  add('PROPFOLDER01', { name: '1 Main St', mimeType: 'application/vnd.google-apps.folder', webViewLink: 'https://drive.google.com/drive/folders/PROPFOLDER01' });
  add('WOFOLDER0001', { name: 'WO-1151', parents: ['PROPFOLDER01'], mimeType: 'application/vnd.google-apps.folder', webViewLink: 'https://drive.google.com/drive/folders/WOFOLDER0001' });
  add('BEFOREFOLDER', { name: 'Before Photos', parents: ['WOFOLDER0001'], mimeType: 'application/vnd.google-apps.folder' });
  add('AFTERFOLDER1', { name: 'After + Receipts', parents: ['WOFOLDER0001'], mimeType: 'application/vnd.google-apps.folder' });
  add('INTERNALROOT', { name: '_Internal — Vendor Bills', parents: ['PROPFOLDER01'], mimeType: 'application/vnd.google-apps.folder' });
  add('INTERNALWO01', { name: 'WO-1151', parents: ['INTERNALROOT'], mimeType: 'application/vnd.google-apps.folder', webViewLink: 'https://drive.google.com/drive/folders/INTERNALWO01' });
  add('OTHERWOFOLDR', { name: 'WO-2222', parents: ['PROPFOLDER01'], mimeType: 'application/vnd.google-apps.folder' });
  add('GOODFILE0001', { name: GOOD, parents: ['BEFOREFOLDER'] });
  add('FLATFILE0001', { name: '2027-01-01_WO-WO-1151_report_101010-ab12.pdf', parents: ['WOFOLDER0001'], mimeType: 'application/pdf' });
  add('FOREIGNFILE1', { name: 'Invoice.pdf', parents: ['PROPFOLDER01'], mimeType: 'application/pdf' });
  add('OTHERWOFILE1', { name: '2027-01-01_WO-WO-2222_before_101010-ab12.jpg', parents: ['OTHERWOFOLDR'] });
  add('INTERNALFILE', { name: GOOD, parents: ['INTERNALWO01'] });
  add('OLDFILE00001', { name: GOOD, parents: ['BEFOREFOLDER'], createdTime: iso(now - 30 * HOUR) });
  add('TRASHEDFILE1', { name: GOOD, parents: ['BEFOREFOLDER'], trashed: true });
  add('FIXFILE00001', { name: 'FixCheck-7-kitchen.jpg', parents: ['WOFOLDER0001'] });
  add('FIXFILE00002', { name: 'FixCheck-8-kitchen.jpg', parents: ['WOFOLDER0001'] });
  add('FIXPDF000001', { name: 'FixCheck-7-kitchen.pdf', parents: ['WOFOLDER0001'], mimeType: 'application/pdf' });
  return F;
}
let F = drive(), calls = [], driveFail = null;
globalThis.fetch = async (url) => {
  calls.push(String(url));
  if (driveFail) return new Response('boom', { status: driveFail });
  const m = /\/drive\/v3\/files\/([^?]+)/.exec(String(url)); const f = m && F[decodeURIComponent(m[1])];
  return f ? new Response(JSON.stringify(f), { status: 200 }) : new Response('{"error":"not found"}', { status: 404 });
};
const telemetry = [], soft = [], logged = [];
let wos = [{ ID: 'WO-1151', Drive_Folder_URL: '' }];
const api = new Function('fetch', 'getAccessToken', 'logTelemetry', 'softFail', 'json', 'woShareAuth', 'fetchTab', 'findWO', 'logAttachment',
  [lineSrc('const PUBLIC_UPLOAD_MAX_AGE_MS'), fnSrc('publicUploadVerifyFile'), fnSrc('publicUploadRefused'), lineSrc('const PUBLIC_UPLOAD_REFUSED_MSG'), fnSrc('woSharedLogAttachment'), 'return { publicUploadVerifyFile, woSharedLogAttachment };'].join('\n'))(
  (...a) => globalThis.fetch(...a), async () => 'tok', async (_e, r) => { telemetry.push(r); }, async (_e, w, e) => { soft.push(w); return { ok: false }; },
  (d, s = 200) => ({ status: s, _d: d }), async (_e, st, wo) => (st === 'ok' ? { wo: 'WO-1151', vid: 'V1' } : null), async () => wos.map(w => Object.assign({}, w)),
  (rows, id) => rows.find(r => r.ID === id), async (_e, o) => { logged.push(o); return { status: 200, _d: { success: true } }; });
const V = (o) => api.publicUploadVerifyFile({}, Object.assign({ woId: 'WO-1151', kind: 'shared', fileType: 'before' }, o));
const door = (b) => api.woSharedLogAttachment({}, Object.assign({ st: 'ok', wo: 'WO-1151', file_type: 'before', file_name: 'p.jpg', mime_type: 'image/jpeg' }, b));
const reset = () => { F = drive(); calls = []; driveFail = null; telemetry.length = 0; soft.length = 0; logged.length = 0; wos = [{ ID: 'WO-1151', Drive_Folder_URL: '' }]; };

// a. a file this link really uploaded is accepted; the link and folder come from Drive
{ reset(); const v = await V({ fileId: 'GOODFILE0001' });
  t('a. a good file in WO-1151/Before Photos is accepted', v.ok === true && v.id === 'GOODFILE0001' && v.name === GOOD, v);
  t('a. its link and folder come from Drive', v.fileUrl === 'https://drive.google.com/file/d/GOODFILE0001/view' && v.woFolderId === 'WOFOLDER0001' && v.woFolderUrl === 'https://drive.google.com/drive/folders/WOFOLDER0001', v);
  const f = await V({ fileId: 'FLATFILE0001', fileType: 'report' }); t('a. a file flat in the WO folder (report) is accepted', f.ok === true, f);
  const ph = await V({ fileId: 'GOODFILE0001', fileType: 'photo' }); t('a. a "photo" door also accepts a "video" name but this before-name is not a photo name', ph.ok === false, ph);
}
// b/c/d/e/f/g. refusals
{ reset(); for (const [label, args, why] of [
  ['c. a name this link never creates (Invoice.pdf)', { fileId: 'FOREIGNFILE1', fileType: 'report' }, /file name/],
  ['d. a standard-named file for a DIFFERENT work order', { fileId: 'OTHERWOFILE1' }, /file name/],
  ['e. a file under _Internal — Vendor Bills/<WO>', { fileId: 'INTERNALFILE' }, /internal vendor bills/],
  ['f. a file older than 24 hours', { fileId: 'OLDFILE00001' }, /24 hours/],
  ['g. a type mismatch (posted "after", named "before")', { fileId: 'GOODFILE0001', fileType: 'after' }, /file name/],
  ['trashed file', { fileId: 'TRASHEDFILE1' }, /trash/],
  ['a folder id', { fileId: 'WOFOLDER0001' }, /folder|file name/],
  ['an id that is not a Drive id', { fileId: '../../etc/passwd' }, /not a Drive id/],
  ['an empty id', { fileId: '' }, /not a Drive id/],
  ['a Drive 404', { fileId: 'NOSUCHFILE001' }, /Drive check failed/],
]) { const v = await V(args); t(label + ' is refused with a reason', v.ok === false && why.test(v.reason), v); } }
{ reset(); const before = calls.length; await V({ fileId: '../bad' }); t('an id that is not a Drive id never reaches Drive', calls.length === before); }
// h. Drive down: refused, no throw
{ reset(); driveFail = 503; let threw = false, v; try { v = await V({ fileId: 'GOODFILE0001' }); } catch (_) { threw = true; } t('h. Drive down: refused, never throws', !threw && v && v.ok === false && /Drive check failed/.test(v.reason), v); }
// fix door rules
{ reset(); const ok1 = await V({ kind: 'fix', fileId: 'FIXFILE00001', fixRowId: '7' }); t('k. fix door: the right follow-up row and an image is accepted', ok1.ok === true, ok1);
  const other = await V({ kind: 'fix', fileId: 'FIXFILE00002', fixRowId: '7' }); t('k. fix door: FixCheck-<other row>- is refused', other.ok === false, other);
  const pdf = await V({ kind: 'fix', fileId: 'FIXPDF000001', fixRowId: '7' }); t('k. fix door: a non-image is refused', pdf.ok === false && /image/.test(pdf.reason), pdf); }

// the public door itself
{ reset(); const r = await door({ file_id: 'GOODFILE0001', file_url: 'https://evil.example/x', wo_folder_id: 'EVIL', wo_folder_url: 'https://evil.example/folder', drive_name: 'evil.jpg' });
  const l = logged[0] || {};
  t('b. a good file is logged', r.status === 200 && logged.length === 1, r);
  t('b. the file link, folder link and drive name come from Drive; the posted foreign ones never reach logAttachment', l.file_url === 'https://drive.google.com/file/d/GOODFILE0001/view' && l.wo_folder_url === 'https://drive.google.com/drive/folders/WOFOLDER0001' && l.wo_folder_id === 'WOFOLDER0001' && l.drive_name === GOOD && !JSON.stringify(l).includes('evil'), l);
  t('i. a job with no folder link yet gets the verified one', !!l.wo_folder_url);
  reset(); wos = [{ ID: 'WO-1151', Drive_Folder_URL: 'https://drive.google.com/drive/folders/EXISTING' }];
  await door({ file_id: 'GOODFILE0001', wo_folder_url: 'https://evil.example/folder' });
  t('i. a job that already has a folder link keeps it (nothing passed to overwrite it)', logged.length === 1 && logged[0].wo_folder_url === '' && logged[0].wo_folder_id === '', logged[0]);
  reset(); const bad = await door({ file_id: 'FOREIGNFILE1', file_type: 'report', wo_folder_url: 'https://evil.example/folder' });
  t('c. a refused file: 403, nothing logged or shared', bad.status === 403 && bad._d.error === 'file_not_from_this_link' && logged.length === 0, bad);
  t('c. the refusal message is English and Spanish', /could not be added/.test(bad._d.message) && /No se pudo agregar/.test(bad._d.message), bad._d);
  t('c. one public_upload_refused telemetry row names the work order, the file and the reason', telemetry.length === 1 && telemetry[0].Job_Type === 'public_upload_refused' && /wo=WO-1151/.test(telemetry[0].Notes) && /file=FOREIGNFILE1/.test(telemetry[0].Notes) && /file name/.test(telemetry[0].Notes), telemetry);
  reset(); driveFail = 500; const down = await door({ file_id: 'GOODFILE0001' }); t('h. Drive down at the door: 403, nothing logged, one telemetry row, no throw', down.status === 403 && logged.length === 0 && telemetry.length === 1, down);
  const noauth = await door({ st: 'bad', file_id: 'GOODFILE0001' }); t('the share-token check still comes first (401)', noauth.status === 401);
  const badType = await door({ file_type: 'invoice', file_id: 'GOODFILE0001' }); t('the file-type allow-list still refuses first (400)', badType.status === 400);
}
// j. the session door no longer honours a client folder; the doors keep their pinned shapes
{ const ses = fnSrc('woSharedUploadSession'), lg = fnSrc('woSharedLogAttachment');
  t('j. woSharedUploadSession passes no client folder_id or folder_url', !/body\.folder_id|body\.folder_url/.test(ses), ses.match(/folder_\w+/g));
  t('the log door never reads body.file_url, body.wo_folder_* or body.drive_name', !/body\.(file_url|wo_folder_id|wo_folder_url|drive_name)/.test(lg));
  t('the log door calls publicUploadVerifyFile before logAttachment', lg.indexOf('publicUploadVerifyFile') > 0 && lg.indexOf('publicUploadVerifyFile') < lg.indexOf('logAttachment'));
  const fx = fnSrc('fixLogAttachment');
  t('the fix door verifies with Drive and never reads body.file_url or body.wo_folder_*', /publicUploadVerifyFile/.test(fx) && !/body\.(file_url|wo_folder_id|wo_folder_url)/.test(fx));
  t('logAttachment itself is untouched (it still writes body.file_url and shares by file id)', /Drive_URL:body\.file_url\|\|''/.test(fnSrc('logAttachment')) && /driveShareAnyone\(tok, body\.file_id\)/.test(fnSrc('logAttachment')));
  t('wo.html shows a refusal instead of a green check', /if\(r&&r\.error\) throw new Error\(r\.message\|\|r\.error\)/.test(fs.readFileSync(path.join(root, 'wo.html'), 'utf8')));
}
console.log(`public-upload-verify: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
