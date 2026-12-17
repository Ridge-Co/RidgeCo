// Dec 16 2026 - Decision Inbox D-49: staging gets its own Google service account, so a staging check stops using up production's per-account
// Sheets read quota (ledger F-1792537353924-mans on Dec 15 was the vendor invoice v2 staging check). GOOGLE_SA_KEY only accepted a bare PEM; the file
// Google downloads is JSON with the key's line breaks written as \n, which failed with a bare atob error. Runs the REAL saKeyPem + importPrivateKey.
// Run: node test/sa-key-whole-file.test.mjs
import fs from 'fs';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const w = fs.readFileSync(root + 'worker.js', 'utf8');
let pass = 0, fail = 0; const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : String(x)); } };
function fnSrc(name, kw) {
  const i = w.indexOf((kw || 'function ') + name + '('); if (i < 0) throw new Error('missing ' + name);
  return w.slice(i, w.indexOf('\n}\n', i) + 2);   // top-level functions end at a closing brace in column 0 (strings here contain braces)
}
const mod = new Function('crypto', 'atob', fnSrc('saKeyPem') + '\n' + fnSrc('importPrivateKey', 'async function ') + '\nreturn { saKeyPem, importPrivateKey };')(globalThis.crypto, globalThis.atob);
const { privateKey: pem } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048, privateKeyEncoding: { type: 'pkcs8', format: 'pem' }, publicKeyEncoding: { type: 'spki', format: 'pem' } });
const keyFile = JSON.stringify({ type: 'service_account', project_id: 'p', private_key: pem, client_email: 'x@p.iam.gserviceaccount.com' }, null, 2);
const escaped = JSON.stringify(pem).slice(1, -1);   // what you get copying the private_key value out of the file: \n written out
const ok = async (v) => { try { await mod.importPrivateKey(v); return true; } catch (e) { return e; } };
t('a plain PEM (production today) still signs in, unchanged', (await ok(pem)) === true && mod.saKeyPem(pem) === pem.trim());
t('the WHOLE key file Google downloads now works', (await ok(keyFile)) === true);
t('a key copied out of the file with \\n written out now works', (await ok(escaped)) === true);
t('... and old code would have failed on it (proves the bug)', await (async () => { try { const b = escaped.replace(/-----BEGIN PRIVATE KEY-----/, '').replace(/-----END PRIVATE KEY-----/, '').replace(/\s/g, ''); atob(b); return false; } catch (e) { return true; } })());
const bad = await ok('{"type":"service_account"');
t('a cut-off key file says so in plain words', bad instanceof Error && /not valid JSON/.test(bad.message), bad);
const noKey = await ok('{"type":"service_account"}');
t('a JSON file without a private key says so', noKey instanceof Error && /no private_key/.test(noKey.message), noKey);
console.log(`sa-key-whole-file: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
