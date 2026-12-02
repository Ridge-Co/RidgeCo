// Local stand-in for the Hub for the Tasks browser test: serves the static pages and answers /tasks/* with the REAL TasksStore on node:sqlite.
// The emailed code is kept in memory and read from /_test/code (the real Worker mails it). Invented data only. Usage: node tasks-e2e-server.mjs <port>
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { TasksStore } from '../../tasks-store.js'; import { makeState } from '../_tasks-sql-shim.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), PORT = Number(process.argv[2] || 8799);
const store = new TasksStore(makeState(), {}); let lastCode = '';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x'), cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': 'GET,POST,OPTIONS' };
  if (req.method === 'OPTIONS') { res.writeHead(204, cors); return res.end(); }
  if (url.pathname === '/_test/code') { res.writeHead(200, cors); return res.end(lastCode); }
  if (url.pathname.startsWith('/tasks/')) {
    const chunks = []; for await (const c of req) chunks.push(c);
    const h = {}; for (const k of ['content-type', 'x-tasks-session', 'x-tasks-device']) if (req.headers[k]) h[k] = req.headers[k]; h['x-tasks-ip'] = req.socket.remoteAddress || 'local';
    const r = await store.fetch(new Request('https://tasks.internal' + url.pathname + url.search, { method: req.method, headers: h, body: req.method === 'POST' ? Buffer.concat(chunks).toString() : undefined }));
    let text = await r.text(); try { const j = JSON.parse(text); if (j.mail) { lastCode = j.mail.code; text = JSON.stringify({ ok: true, emailed: true }); } } catch (e) { /* not JSON */ }
    res.writeHead(r.status, { ...cors, 'content-type': 'application/json' }); return res.end(text);
  }
  let f = path.join(ROOT, url.pathname === '/' ? 'tasks.html' : decodeURIComponent(url.pathname));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404, cors); return res.end('not found'); }
  res.writeHead(200, { ...cors, 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); res.end(fs.readFileSync(f));
}).listen(PORT, () => console.log('ready ' + PORT));
