// Work awareness (phase 1) shared library: the ONE parser and the ONE definition of "a function's line range".
// build-index.mjs, slice.mjs and pr-touches.mjs all import this file, so the index, the slices and the PR touches can never disagree.
// Plain node, no dependencies beyond the vendored acorn. No AI anywhere in here.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { Parser } from './vendor/acorn.mjs';

export const REPO_ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

// ---------- small helpers ----------
export function lineStarts(text) {
  const a = [0];
  for (let i = text.indexOf('\n'); i !== -1; i = text.indexOf('\n', i + 1)) a.push(i + 1);
  return a;
}
// 1-based line of a character offset (binary search over the line-start table)
export function lineOf(starts, off) {
  let lo = 0, hi = starts.length - 1;
  while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (starts[mid] <= off) lo = mid; else hi = mid - 1; }
  return lo + 1;
}
export function gitBlobSha(buf) {
  const b = Buffer.isBuffer(buf) ? buf : Buffer.from(buf);
  return crypto.createHash('sha1').update('blob ' + b.length + '\0').update(b).digest('hex');
}
export function sliceLines(text, s, e) { return text.split('\n').slice(s - 1, e).join('\n'); }

// ---------- parsing ----------
const PARSE_OPTS = { ecmaVersion: 'latest', allowHashBang: true };
export function fileKind(file) {
  const f = file.replace(/\\/g, '/');
  if (/\.html?$/i.test(f)) return 'html';
  if (/\.(gs)$/i.test(f)) return 'script';
  if (/\.(mjs)$/i.test(f)) return 'module';
  if (/\.(js)$/i.test(f)) return f === 'worker.js' || f.endsWith('/worker.js') ? 'module' : 'js';
  return null;
}
// Parses one chunk of JS. 'js' tries script then module. Throws on failure (callers decide what that means).
function parseJs(code, kind) {
  if (kind === 'module') return { ast: Parser.parse(code, { ...PARSE_OPTS, sourceType: 'module' }), sourceType: 'module' };
  if (kind === 'script') return { ast: Parser.parse(code, { ...PARSE_OPTS, sourceType: 'script' }), sourceType: 'script' };
  try { return { ast: Parser.parse(code, { ...PARSE_OPTS, sourceType: 'script' }), sourceType: 'script' }; }
  catch (e1) {
    try { return { ast: Parser.parse(code, { ...PARSE_OPTS, sourceType: 'module' }), sourceType: 'module' }; }
    catch (e2) { throw e1; }
  }
}
// Returns units [{ast, base (char offset of the code inside the file text), block (0 for non-html, 1.. for html), sourceType}]
export function parseUnits(file, text) {
  const kind = fileKind(file);
  if (!kind) throw new Error('not a parseable file kind: ' + file);
  const starts = lineStarts(text);
  const wrap = (e, off) => {
    const m = String(e && e.message || e);
    const loc = e && e.loc ? ` (line ${lineOf(starts, off) + e.loc.line - 1 - (off ? 0 : 0)}:${e.loc.column})` : '';
    return new Error(`${file}: parse error: ${m.replace(/\s*\(\d+:\d+\)\s*$/, '')}${loc}`);
  };
  if (kind !== 'html') {
    try { const r = parseJs(text, kind); return [{ ast: r.ast, base: 0, block: 0, sourceType: r.sourceType }]; }
    catch (e) { throw wrap(e, 0); }
  }
  const units = [];
  const re = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi;
  let m, n = 0;
  while ((m = re.exec(text))) {
    const attrs = m[1] || '';
    if (/\bsrc\s*=/i.test(attrs)) continue;
    const tm = /\btype\s*=\s*["']?([^"'\s>]+)/i.exec(attrs);
    const type = tm ? tm[1].toLowerCase() : '';
    if (type && !/^(module|text\/javascript|application\/javascript|text\/ecmascript)$/.test(type)) continue;
    const base = m.index + m[0].indexOf('>') + 1;
    const code = m[2];
    if (!code.trim()) continue;
    n++;
    try {
      const r = parseJs(code, type === 'module' ? 'module' : 'script');
      units.push({ ast: r.ast, base, block: n, sourceType: r.sourceType });
    } catch (e) {
      throw wrap(e, base);
    }
  }
  return units;
}

// ---------- AST walking ----------
function children(node, out) {
  for (const k in node) {
    if (k === 'type' || k === 'start' || k === 'end') continue;
    const v = node[k];
    if (v && typeof v === 'object') {
      if (Array.isArray(v)) { for (let i = 0; i < v.length; i++) { const c = v[i]; if (c && typeof c.type === 'string') out.push(c); } }
      else if (typeof v.type === 'string') out.push(v);
    }
  }
}
// Pre-order, iterative (deep string-concat chains would overflow a recursive walk). visit(node) may return false to skip children.
export function walk(root, visit) {
  const stack = [root], buf = [];
  while (stack.length) {
    const n = stack.pop();
    if (visit(n) === false) continue;
    buf.length = 0; children(n, buf);
    for (let i = buf.length - 1; i >= 0; i--) stack.push(buf[i]);
  }
}
const isFn = n => n && (n.type === 'FunctionExpression' || n.type === 'ArrowFunctionExpression' || n.type === 'FunctionDeclaration');
function keyName(p) {
  if (p.computed) return null;
  if (p.key.type === 'Identifier') return p.key.name;
  if (p.key.type === 'Literal') return String(p.key.value);
  if (p.key.type === 'PrivateIdentifier') return '#' + p.key.name;
  return null;
}

// ---------- function inventory ----------
// One entry per indexed function-like thing, with the node range (statement range where a function is the value of a const).
// {name, qualified, kind, async, block, node (range-bearing node), fnNode (the function itself), start, end}
export function inventory(file, text, units) {
  const starts = lineStarts(text);
  const recs = [];
  const consts = new Map();     // top-level const NAME = 'literal' | ['a','b'] -> strings
  let prefix = '';
  const add = (unit, name, qualified, kind, rangeNode, fnNode, extra) => {
    if (prefix) qualified = prefix + '.' + qualified;
    const s = unit.base + rangeNode.start, e = unit.base + rangeNode.end;
    recs.push({ name, qualified, kind, async: !!(fnNode && fnNode.async), block: unit.block, fnNode, unit,
      start: s, end: e, start_line: lineOf(starts, s), end_line: lineOf(starts, Math.max(s, e - 1)), ...(extra || {}) });
  };
  const lhsText = (n, unit) => (n.type === 'Identifier' || n.type === 'MemberExpression') ? text.slice(unit.base + n.start, unit.base + n.end).replace(/\s+/g, '') : null;
  const strOf = n => (n && n.type === 'Literal' && typeof n.value === 'string') ? n.value : (n && n.type === 'TemplateLiteral' && !n.expressions.length ? n.quasis[0].value.cooked : null);

  // the CallExpression when `expr` is an immediately-invoked function (also behind await / ! / void / .then(...) chains), else null
  const iifeOf = (expr) => {
    let ex = expr;
    while (ex && (ex.type === 'AwaitExpression' || ex.type === 'UnaryExpression')) ex = ex.argument;
    let c = ex;
    while (c && c.type === 'CallExpression' && c.callee.type === 'MemberExpression') c = c.callee.object;   // (async()=>{})().catch(...)
    return (c && c.type === 'CallExpression' && isFn(c.callee)) ? c : null;
  };
  // functions defined inside an IIFE (and inside function arguments of the IIFE, the UMD `(function(root, factory){})(this, function(){})` shape) count as top level
  const descend = (unit, c, depth, pfx) => {
    if (depth >= 3) return;
    const saved = prefix; prefix = pfx;
    for (const f of [c.callee, ...c.arguments.filter(isFn)]) {
      if (f.body && f.body.type === 'BlockStatement') for (const s2 of f.body.body) topStmt(unit, s2, depth + 1);
    }
    prefix = saved;
  };
  const topStmt = (unit, st, depth) => {
    if (!st) return;
    switch (st.type) {
      case 'ExportNamedDeclaration': case 'ExportDefaultDeclaration':
        if (st.declaration) topStmt(unit, st.declaration, depth); return;
      case 'FunctionDeclaration':
        if (st.id) add(unit, st.id.name, st.id.name, 'function', st, st); return;
      case 'ClassDeclaration':
        if (!st.id) return;
        for (const el of st.body.body) {
          if (el.type === 'MethodDefinition' || (el.type === 'PropertyDefinition' && isFn(el.value))) {
            const k = keyName(el); if (!k) continue;
            add(unit, k, st.id.name + '.' + k, 'class-method', el, el.type === 'MethodDefinition' ? el.value : el.value);
          }
        }
        return;
      case 'VariableDeclaration':
        for (const d of st.declarations) {
          if (!d.init) continue;
          if (d.id.type !== 'Identifier') { const c0 = iifeOf(d.init); if (c0) descend(unit, c0, depth, prefix); continue; }
          const nm = d.id.name, init = d.init;
          const range = st.declarations.length === 1 ? st : d;
          if (st.kind === 'const') {
            const s = strOf(init);
            if (s !== null) consts.set(nm, [s]);
            else if (init.type === 'ArrayExpression' && init.elements.length && init.elements.every(x => strOf(x) !== null)) consts.set(nm, init.elements.map(strOf));
          }
          if (isFn(init)) add(unit, nm, nm, init.type === 'ArrowFunctionExpression' ? 'arrow' : 'function-expr', range, init);
          else if (init.type === 'ObjectExpression') {
            for (const p of init.properties) {
              if (p.type !== 'Property') continue;
              const k = keyName(p); if (!k) continue;
              if (isFn(p.value)) add(unit, k, nm + '.' + k, 'method', p, p.value);
            }
          } else { const c1 = iifeOf(init); if (c1) descend(unit, c1, depth, (prefix ? prefix + '.' : '') + nm); }
        }
        return;
      case 'ExpressionStatement': {
        let ex = st.expression;
        if (ex.type === 'AssignmentExpression' && ex.operator === '=') {
          const l = lhsText(ex.left, unit);
          if (l && isFn(ex.right)) { add(unit, l.split('.').pop(), l, ex.right.type === 'ArrowFunctionExpression' ? 'arrow' : 'function-expr', st, ex.right); return; }
          if (l && ex.right.type === 'ObjectExpression') {
            for (const p of ex.right.properties) { if (p.type !== 'Property') continue; const k = keyName(p); if (k && isFn(p.value)) add(unit, k, l + '.' + k, 'method', p, p.value); }
            return;
          }
        }
        const c2 = iifeOf(ex);
        if (c2) { descend(unit, c2, depth, prefix); return; }
        // top-level callback registration, e.g. self.addEventListener('push', function(){...}): one record per function argument
        if (ex.type === 'CallExpression') {
          const cal = lhsText(ex.callee, unit);
          if (cal) ex.arguments.forEach((a, i) => { if (isFn(a)) {
            const lbl = ex.arguments.find(x => strOf(x) !== null);
            add(unit, cal + (lbl ? `('${strOf(lbl)}')` : '#' + i), cal + (lbl ? `('${strOf(lbl)}')` : '#' + i), 'callback', st, a);
          } });
        }
        return;
      }
      default: return;
    }
  };
  for (const u of units) for (const st of u.ast.body) topStmt(u, st, 0);
  return { recs, consts, starts };
}

// ---------- the enrichment walk: calls, tabs, route tests ----------
const TAB_RE = /^[A-Za-z][A-Za-z0-9]*(?:_[A-Za-z0-9]+)*$/;
const TAB_FNS = new Set(['fetchTab', 'fetchTabs', 'ensureColumns', 'updateRow', 'addRow', 'appendRow']);
const WRAPPERS = new Set(['json', 'jsonResponse', 'jsonRes', 'respond', 'ok', 'err', 'corsJson', 'errJson', 'withCors', 'cors', 'jsonOk', 'jsonErr', 'safeJson', 'Response']);

function isPathEq(n) {
  if (n.type !== 'BinaryExpression' || (n.operator !== '===' && n.operator !== '==')) return null;
  const lit = x => x.type === 'Literal' && typeof x.value === 'string';
  if (n.left.type === 'Identifier' && n.left.name === 'path' && lit(n.right)) return n.right.value;
  if (n.right.type === 'Identifier' && n.right.name === 'path' && lit(n.left)) return n.left.value;
  return null;
}

// Fills rec.calls (Set), rec.tabsExplicit (Set), rec.tabCand (Set), rec.pathTests [{route, node(if), testNode}] by walking the record's node.
export function enrich(rec, consts, wantRoutes) {
  const calls = new Set(), explicit = new Set(), cand = new Set();
  const pathTests = [];            // path-equality tests found inside an if(...) test
  const ifBranches = [];
  const resolve = (n) => {
    if (!n) return [];
    if (n.type === 'Literal' && typeof n.value === 'string') return [n.value];
    if (n.type === 'Identifier' && consts.has(n.name)) return consts.get(n.name);
    if (n.type === 'ArrayExpression') return n.elements.flatMap(resolve);
    if (n.type === 'TemplateLiteral') {
      const q0 = n.quasis[0].value.cooked || '';
      const m = /^\/values\/([A-Za-z0-9_]*)/.exec(q0);
      if (m && q0 === '/values/' && n.expressions[0] && n.expressions[0].type === 'Identifier') return resolve(n.expressions[0]);
      if (m && m[1]) return [m[1]];
    }
    return [];
  };
  const root = rec.fnNode;
  let routerIfs = [];
  walk(rec.fnNode, (n) => {
    if (n.type === 'CallExpression') {
      const c = n.callee;
      if (c.type === 'Identifier') {
        calls.add(c.name);
        if (TAB_FNS.has(c.name)) { for (const s of resolve(n.arguments[1])) if (TAB_RE.test(s)) explicit.add(s); } // tab name is always argument 1 (env first); wider windows picked up column names (queue #319)
        else if (c.name === 'sheetsRequest') { for (const s of resolve(n.arguments[2])) if (TAB_RE.test(s)) explicit.add(s); }
        for (const a of n.arguments.slice(0, 3)) for (const s of resolve(a)) if (TAB_RE.test(s)) cand.add(s);
      }
    }
    if (wantRoutes && n.type === 'IfStatement') routerIfs.push(n);
    return true;
  });
  rec.calls = calls; rec.tabsExplicit = explicit; rec.tabCand = cand;
  return routerIfs;
}

// For a (large) function: every `path === '/x'` test, with the branch (the if statement's consequent, or the whole if when it is a bare statement).
// handlerOf(consequentNode) -> function name or null. Returns {routes:[{route,line..}], allTests:Set(start offsets)}
export function routeTests(rec, ifs, starts, topNames, withHandlers) {
  const routes = [];
  const seen = new Set();
  const base = rec.unit.base;
  const toLine = off => lineOf(starts, base + off);
  const ifStart = n => toLine(n.start);
  for (const ifn of ifs) {
    const found = [];
    walk(ifn.test, (t) => { const r = isPathEq(t); if (r !== null) { found.push({ route: r, t }); } return true; });
    if (!found.length) continue;
    const branchEnd = ifn.consequent.end;
    const entry = { start_line: ifStart(ifn), end_line: lineOf(starts, Math.max(base + ifn.start, base + branchEnd - 1)) };
    let handler = null;
    if (withHandlers) handler = handlerOf(ifn.consequent, topNames);
    for (const f of found) {
      seen.add(f.t.start);
      routes.push({ route: f.route, line: toLine(f.t.start), ...entry, handler: handler || '<inline>' });
    }
  }
  // path tests that sit outside any if(...) test (ternaries, const flags): recorded, never dropped
  walk(rec.fnNode, (t) => {
    const r = isPathEq(t);
    if (r !== null && !seen.has(t.start)) routes.push({ route: r, line: toLine(t.start), start_line: toLine(t.start), end_line: toLine(t.start), handler: '<inline>', not_in_if: true });
    return true;
  });
  routes.sort((a, b) => a.line - b.line);
  return routes;
}
function handlerOf(cons, topNames) {
  let found = null;
  const fromExpr = (expr) => {
    walk(expr, (n) => {
      if (found) return false;
      if (n.type === 'CallExpression' && n.callee.type === 'Identifier') {
        const nm = n.callee.name;
        if (topNames.has(nm) && !WRAPPERS.has(nm)) { found = nm; return false; }
      }
      return true;
    });
  };
  walk(cons, (n) => {
    if (found) return false;
    if (n.type === 'ReturnStatement' && n.argument) { fromExpr(n.argument); return false; }
    return true;
  });
  if (!found) walk(cons, (n) => {
    if (found) return false;
    if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && topNames.has(n.callee.name) && !WRAPPERS.has(n.callee.name)) { found = n.callee.name; return false; }
    return true;
  });
  return found;
}

// ---------- one file -> records ----------
// opts.quick: skip the enrichment walk (used by slice and pr-touches, which only need names + ranges)
export function indexText(file, text, opts = {}) {
  const units = parseUnits(file, text);
  const inv = inventory(file, text, units);
  return { file, text, units, ...inv, sourceType: units[0] ? units[0].sourceType : null };
}
export function indexFile(file, opts = {}) {
  const abs = fs.existsSync(file) ? file : path.join(REPO_ROOT, file);
  const text = fs.readFileSync(abs, 'utf8');
  const rel = path.relative(REPO_ROOT, path.resolve(abs)).replace(/\\/g, '/');
  return indexText(rel.startsWith('..') ? file : rel, text, opts);
}
