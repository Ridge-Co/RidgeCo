// Test double for the Durable Object SQL API (state.storage.sql.exec) on top of node:sqlite. Invented data only.
import { DatabaseSync } from 'node:sqlite';
export function makeState() {
  const db = new DatabaseSync(':memory:'); let depth = 0;
  const sql = { exec(q, ...p) { const st = db.prepare(q); const rows = st.all(...p.map(v => (v === undefined ? null : v))); return Object.assign(rows[Symbol.iterator] ? rows : [], { toArray: () => rows }); } };
  const storage = { sql, transactionSync(fn) { const sp = 'sp' + (depth++); db.exec('SAVEPOINT ' + sp); try { const r = fn(); db.exec('RELEASE ' + sp); return r; } catch (e) { db.exec('ROLLBACK TO ' + sp); db.exec('RELEASE ' + sp); throw e; } finally { depth--; } } };
  return { storage, db };
}
