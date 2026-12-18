/* ---------------- Excel formula engine (practice sheet) ----------------
   A real formula parser: operators, nested functions, cell and range references,
   several sheets (Orders, Products, Customers, OrderItems), arrays that spill, LET and LAMBDA. */
const XL_EPOCH = Date.UTC(1899, 11, 30);
const toSerial = s => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s)); return m ? (Date.UTC(+m[1], +m[2] - 1, +m[3]) - XL_EPOCH) / 864e5 : null; };
const fromSerial = n => { const d = new Date(XL_EPOCH + Math.floor(n) * 864e5); return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), w: d.getUTCDay() }; };
const serialIso = n => { const t = fromSerial(n); return `${t.y}-${String(t.m).padStart(2, '0')}-${String(t.d).padStart(2, '0')}`; };
const CUST_CITY = { C01: 'Chisinau', C02: 'Balti', C03: 'Chisinau', C04: 'Cahul', C05: 'Chisinau', C06: 'Orhei', C07: 'Balti', C08: 'Chisinau' };
const XL_SHEETS = {
  Orders: { head: ['OrderID', 'Date', 'City', 'Category', 'Amount', 'Status', 'CustomerID'], dateCols: [1],
    rows: ORDERS.map(r => [r[0], toSerial(r[1]), r[3], r[4], r[5], r[6], r[2]]) },
  Products: { head: ['ProductID', 'Name', 'Category', 'Price'], dateCols: [], rows: PRODUCTS.map(r => r.slice()) },
  Customers: { head: ['CustomerID', 'Name', 'Email', 'City'], dateCols: [], rows: CUSTOMERS.map(r => [r[0], r[1], r[2], CUST_CITY[r[0]] || null]) },
  OrderItems: { head: ['OrderID', 'ProductID', 'Qty', 'UnitPrice'], dateCols: [], rows: ORDER_ITEMS.map(r => r.slice()) },
  Import: { head: ['Row', 'OrderRef', 'OrderDate', 'Email', 'Amount', 'DeliveredOn'], dateCols: [], rows: ORDERS_IMPORT.map(r => r.slice()) },
  Raw: { head: ['Row', 'OrderID', 'Date', 'CustomerID', 'Amount', 'Status', 'LoadedAt'], dateCols: [], rows: ORDERS_RAW.map(r => r.slice()) }
};
const XL_NAMES = { VAT_rate: '0.2', Target: '2500', Amounts: 'Orders!E2:E13', Cities: 'Orders!C2:C13', ProductTable: 'Products!A2:D15', Margin: 'LAMBDA(price, cost, (price-cost)/price)' }; // named ranges on the practice sheet
const SHEET_HEAD = XL_SHEETS.Orders.head, SHEET_ROWS = XL_SHEETS.Orders.rows;
class XErr { constructor(c, why) { this.c = c; this.why = why || ''; } toString() { return this.c; } }
class XArr { constructor(rows) { this.rows = rows; } get h() { return this.rows.length; } get w() { return this.rows[0] ? this.rows[0].length : 0; } }
const isErr = v => v instanceof XErr, isArr = v => v instanceof XArr;
const E = (c, why) => new XErr(c, why);
class XlSyntax extends Error {}

/* --- tokenizer --- */
function xlTokens(src) {
  const t = []; let i = 0;
  const REF = /^(?:('(?:[^']|'')+'|[A-Za-z_][A-Za-z0-9_]*)!)?(\$?[A-Za-z]{1,3}\$?\d+(?::\$?[A-Za-z]{1,3}\$?\d+)?|\$?[A-Za-z]{1,3}:\$?[A-Za-z]{1,3})(?![A-Za-z0-9_(.\[])/;
  while (i < src.length) {
    const s = src.slice(i), ch = src[i];
    if (/\s/.test(ch)) { i++; continue; }
    let m;
    if ((m = /^\d+(\.\d+)?([eE][+-]?\d+)?|^\.\d+/.exec(s))) { t.push({ k: 'num', v: +m[0] }); i += m[0].length; continue; }
    if (ch === '"') { let j = i + 1, v = ''; for (;;) { if (j >= src.length) throw new XlSyntax('A text value is missing its closing double quote "'); if (src[j] === '"') { if (src[j + 1] === '"') { v += '"'; j += 2; continue; } break; } v += src[j++]; } t.push({ k: 'str', v }); i = j + 1; continue; }
    if ((m = /^#(N\/A|DIV\/0!|VALUE!|REF!|NAME\?|NUM!|NULL!|SPILL!|CALC!)/i.exec(s))) { t.push({ k: 'err', v: m[0].toUpperCase() }); i += m[0].length; continue; }
    if ((m = REF.exec(s))) { let sh = m[1] || null; if (sh && sh[0] === "'") sh = sh.slice(1, -1).replace(/''/g, "'"); t.push({ k: 'ref', sheet: sh, v: m[2].replace(/\$/g, '').toUpperCase() }); i += m[0].length; continue; }
    if ((m = /^[A-Za-z_\\][A-Za-z0-9_.]*/.exec(s))) {
      let name = m[0]; i += name.length;
      if (src[i] === '[') { const j = src.indexOf(']', i); if (j < 0) throw new XlSyntax('A [ is missing its ]'); t.push({ k: 'tref', table: name, col: src.slice(i + 1, j) }); i = j + 1; continue; }
      t.push({ k: 'name', v: name.replace(/^_xlfn\./i, '') }); continue;
    }
    if ((m = /^(<=|>=|<>)/.exec(s))) { t.push({ k: 'op', v: m[0] }); i += 2; continue; }
    if ('+-*/^&=<>%(),;{}:'.includes(ch)) { t.push({ k: 'op', v: ch }); i++; continue; }
    throw new XlSyntax(`Excel cannot read the character "${ch}" here.`);
  }
  return t;
}
/* --- parser. Precedence from low to high: comparison, &, + -, * /, ^, %, unary minus --- */
function xlParse(src) {
  const T = xlTokens(src); let p = 0;
  const peek = () => T[p], isOp = v => T[p] && T[p].k === 'op' && T[p].v === v;
  const need = v => { if (!isOp(v)) throw new XlSyntax(v === ')' ? 'A bracket ( is not closed. Count the ( and ) in your formula.' : `Expected "${v}" here.`); p++; };
  const bin = (next, ops) => () => { let l = next(); while (T[p] && T[p].k === 'op' && ops.includes(T[p].v)) { const op = T[p++].v; l = { t: 'bin', op, l, r: next() }; } return l; };
  const cmp = () => bin(cat, ['=', '<>', '<', '>', '<=', '>='])();
  const cat = () => bin(add, ['&'])();
  const add = () => bin(mul, ['+', '-'])();
  const mul = () => bin(pow, ['*', '/'])();
  const pow = () => bin(pct, ['^'])();
  const pct = () => { let e = neg(); while (isOp('%')) { p++; e = { t: 'pct', e }; } return e; };
  const neg = () => { if (isOp('-')) { p++; return { t: 'neg', e: neg() }; } if (isOp('+')) { p++; return neg(); } return post(); };
  const args = () => { const a = []; need('('); if (isOp(')')) { p++; return a; } for (;;) { if (isOp(',') || isOp(';')) a.push({ t: 'blank' }); else a.push(cmp()); if (isOp(',') || isOp(';')) { p++; if (isOp(')')) { a.push({ t: 'blank' }); p++; return a; } continue; } need(')'); return a; } };
  const post = () => { let e = prim(); while (isOp('(')) e = { t: 'invoke', f: e, a: args() }; return e; };
  const prim = () => {
    const k = peek(); if (!k) throw new XlSyntax('The formula ends too early. Something is missing after the last sign.');
    if (k.k === 'num') { p++; return { t: 'lit', v: k.v }; }
    if (k.k === 'str') { p++; return { t: 'lit', v: k.v }; }
    if (k.k === 'err') { p++; return { t: 'lit', v: E(k.v) }; }
    if (k.k === 'ref') { p++; return { t: 'ref', sheet: k.sheet, v: k.v }; }
    if (k.k === 'tref') { p++; return { t: 'tref', table: k.table, col: k.col }; }
    if (k.k === 'name') {
      p++; const u = k.v.toUpperCase();
      if (isOp('(')) return { t: 'call', fn: u, raw: k.v, a: args() };
      if (u === 'TRUE' || u === 'FALSE') return { t: 'lit', v: u === 'TRUE' };
      return { t: 'name', v: k.v };
    }
    if (k.v === '(') { p++; const e = cmp(); need(')'); return e; }
    if (k.v === '{') { p++; const rows = [[]]; for (;;) { let neg = false; if (isOp('-')) { p++; neg = true; } const x = T[p++]; if (!x || !['num', 'str'].includes(x.k) && !(x.k === 'name' && /^(TRUE|FALSE)$/i.test(x.v))) throw new XlSyntax('Inside { } write only numbers or "text", separated by commas.'); rows[rows.length - 1].push(x.k === 'name' ? x.v.toUpperCase() === 'TRUE' : neg ? -x.v : x.v); if (isOp(',')) { p++; continue; } if (isOp(';')) { p++; rows.push([]); continue; } need('}'); break; } return { t: 'lit', v: new XArr(rows) }; }
    throw new XlSyntax(`"${k.v}" is in a place where Excel expects a value.`);
  };
  const e = cmp();
  if (p < T.length) throw new XlSyntax(isOp(')') ? 'There is one ) too many.' : `Excel did not expect "${T[p].v || T[p].k}" here. Is a comma or an operator missing?`);
  return e;
}
/* --- references --- */
const colNum = s => [...s].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0);
const colName = n => { let s = ''; while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; };
/* XL_BOOK: set by the laptop Spellsheet app (js/sheets.js) while it calculates a learner's workbook. Then refs read that
   workbook: { sheets: { name: sheet }, cur: name of the sheet the formula is on }. Its sheets have get(r, c) and nrows. */
let XL_BOOK = null;
function xlSheet(name) {
  if (XL_BOOK) {
    if (!name) return XL_BOOK.sheets[XL_BOOK.cur];
    const b = Object.keys(XL_BOOK.sheets).find(x => x.toLowerCase() === name.toLowerCase());
    if (!b) throw new XlSyntax(`There is no sheet called "${name}" in this workbook. Its sheets are ${Object.keys(XL_BOOK.sheets).join(', ')}.`);
    return XL_BOOK.sheets[b];
  }
  if (!name) return XL_SHEETS.Orders;
  const k = Object.keys(XL_SHEETS).find(x => x.toLowerCase() === name.toLowerCase());
  if (!k) throw new XlSyntax(`There is no sheet called "${name}". The sheets are ${Object.keys(XL_SHEETS).join(', ')}.`);
  return XL_SHEETS[k];
}
const xlCell = (sh, r, c) => sh.get ? sh.get(r, c) : r === 1 ? (sh.head[c - 1] ?? null) : sh.rows[r - 2] ? (sh.rows[r - 2][c - 1] ?? null) : null;
function xlRef(node) {
  const sh = xlSheet(node.sheet), v = node.v; let m;
  if ((m = /^([A-Z]{1,3})(\d+)$/.exec(v))) return xlCell(sh, +m[2], colNum(m[1]));
  let c1, r1, c2, r2;
  if ((m = /^([A-Z]{1,3})(\d+):([A-Z]{1,3})(\d+)$/.exec(v))) { c1 = colNum(m[1]); r1 = +m[2]; c2 = colNum(m[3]); r2 = +m[4]; }
  else if ((m = /^([A-Z]{1,3}):([A-Z]{1,3})$/.exec(v))) { c1 = colNum(m[1]); c2 = colNum(m[2]); r1 = 1; r2 = sh.get ? sh.nrows : sh.rows.length + 1; }
  if (c1 > c2) [c1, c2] = [c2, c1]; if (r1 > r2) [r1, r2] = [r2, r1];
  if (r2 - r1 > 5000 || c2 - c1 > 50) throw new XlSyntax('This range is too big for the practice sheet. Use the rows that hold data, like E2:E13.');
  const rows = []; for (let r = r1; r <= r2; r++) { const row = []; for (let c = c1; c <= c2; c++) row.push(xlCell(sh, r, c)); rows.push(row); }
  return new XArr(rows);
}
function xlTref(node) {
  const sh = xlSheet(node.table), col = node.col.replace(/^#?data\]?,?\[?/i, '').trim();
  if (col.startsWith('@')) throw new XlSyntax('[@Column] means "this row". Type it in a cell of the table in real Excel. Here, use the full column, like Orders[Amount].');
  const c = sh.head.findIndex(h => h.toLowerCase() === col.toLowerCase());
  if (c < 0) throw new XlSyntax(`The table ${node.table} has no column "${col}". Its columns are ${sh.head.join(', ')}.`);
  return new XArr(sh.rows.map(r => [r[c] ?? null]));
}
/* --- coercion --- */
function toNum(v) {
  if (isErr(v)) return v; if (v === null || v === '') return 0; if (typeof v === 'number') return v; if (typeof v === 'boolean') return v ? 1 : 0;
  const s = String(v).trim(), d = toSerial(s); if (d !== null) return d;
  const pc = /^(-?\d*\.?\d+)%$/.exec(s); if (pc) return +pc[1] / 100;
  if (/^-?\d*\.?\d+([eE][+-]?\d+)?$/.test(s)) return +s;
  return E('#VALUE!', `"${s}" is text, so Excel cannot use it in a calculation.`);
}
function toStr(v) {
  if (v === null) return ''; if (typeof v === 'boolean') return v ? 'TRUE' : 'FALSE';
  if (typeof v === 'number') return String(+v.toPrecision(15)); return String(v);
}
function toBool(v) {
  if (isErr(v)) return v; if (typeof v === 'boolean') return v; if (v === null) return false; if (typeof v === 'number') return v !== 0;
  const s = String(v).toUpperCase(); if (s === 'TRUE') return true; if (s === 'FALSE') return false;
  return E('#VALUE!', `"${v}" is text, not TRUE or FALSE.`);
}
const scal = v => isArr(v) ? (v.rows[0] ? v.rows[0][0] : null) : v;
const flat = v => isArr(v) ? v.rows.flat() : [v];
/* apply f element by element when any argument is an array (Excel's array behaviour) */
function lift(args, f) {
  const arrs = args.filter(isArr);
  if (!arrs.length) return f(...args);
  const h = Math.max(...arrs.map(a => a.h)), w = Math.max(...arrs.map(a => a.w));
  const at = (a, r, c) => { if (!isArr(a)) return a; const rr = a.h === 1 ? 0 : r, cc = a.w === 1 ? 0 : c; return rr < a.h && cc < a.w ? a.rows[rr][cc] : E('#N/A', 'The two ranges are not the same size.'); };
  const rows = []; for (let r = 0; r < h; r++) { const row = []; for (let c = 0; c < w; c++) row.push(f(...args.map(a => at(a, r, c)))); rows.push(row); }
  return new XArr(rows);
}
function compare(a, b) {
  const rank = v => v === null ? 0 : typeof v === 'number' ? 1 : typeof v === 'string' ? 2 : 3;
  if (a === null) a = typeof b === 'string' ? '' : typeof b === 'boolean' ? false : 0;
  if (b === null) b = typeof a === 'string' ? '' : typeof a === 'boolean' ? false : 0;
  if (rank(a) !== rank(b)) return rank(a) - rank(b);
  if (typeof a === 'string') { const x = a.toLowerCase(), y = b.toLowerCase(); return x < y ? -1 : x > y ? 1 : 0; }
  return a < b ? -1 : a > b ? 1 : 0;
}
function binop(op, a, b) {
  return lift([a, b], (x, y) => {
    if (isErr(x)) return x; if (isErr(y)) return y;
    if (op === '&') return toStr(x) + toStr(y);
    if (['=', '<>', '<', '>', '<=', '>='].includes(op)) { const c = compare(x, y); return { '=': c === 0, '<>': c !== 0, '<': c < 0, '>': c > 0, '<=': c <= 0, '>=': c >= 0 }[op]; }
    const nx = toNum(x), ny = toNum(y); if (isErr(nx)) return nx; if (isErr(ny)) return ny;
    if (op === '+') return nx + ny; if (op === '-') return nx - ny; if (op === '*') return nx * ny;
    if (op === '/') return ny === 0 ? E('#DIV/0!', 'The formula divides by zero (or by an empty cell).') : nx / ny;
    if (op === '^') { const r = Math.pow(nx, ny); return isFinite(r) ? r : E('#NUM!'); }
  });
}
/* --- criteria for COUNTIF, SUMIFS, ... ("Delivered", ">300", "<>Cancelled", "C*", ">="&DATE(2026,10,15)) --- */
function critFn(crit) {
  if (isErr(crit)) return () => false;
  if (typeof crit === 'number' || typeof crit === 'boolean') return v => v !== null && compare(v, crit) === 0;
  let s = toStr(crit), op = '=', m = /^(>=|<=|<>|>|<|=)(.*)$/s.exec(s); if (m) { op = m[1]; s = m[2]; }
  const n = s.trim() !== '' && !isNaN(+s) ? +s : toSerial(s.trim());
  if (n !== null && n !== undefined && !isNaN(n)) return v => { if (typeof v !== 'number') return op === '<>'; return { '=': v === n, '<>': v !== n, '>': v > n, '<': v < n, '>=': v >= n, '<=': v <= n }[op]; };
  if (op === '=' || op === '<>') {
    const re = new RegExp('^' + s.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/~\*/g, '\u0001').replace(/~\?/g, '\u0002').replace(/\*/g, '.*').replace(/\?/g, '.').replace(/\u0001/g, '\\*').replace(/\u0002/g, '\\?') + '$', 'is');
    const hit = v => s === '' ? (v === null || v === '') : typeof v === 'string' && re.test(v);
    return op === '=' ? hit : v => !hit(v);
  }
  return v => typeof v === 'string' && { '>': compare(v, s) > 0, '<': compare(v, s) < 0, '>=': compare(v, s) >= 0, '<=': compare(v, s) <= 0 }[op];
}
/* --- helpers for statistics --- */
function numsOf(args, strict) {
  const out = [];
  for (const a of args) {
    if (isArr(a)) { for (const v of flat(a)) { if (isErr(v)) return v; if (typeof v === 'number') out.push(v); } }
    else if (a !== undefined && a !== null) { const n = toNum(a); if (isErr(n)) return strict ? n : E('#VALUE!', `"${a}" is not a number.`); out.push(n); }
  }
  return out;
}
const sumA = a => a.reduce((x, y) => x + y, 0);
const need = (args, n, fn, hint) => { if (args.length < n) throw new XlSyntax(`${fn} needs at least ${n} argument${n > 1 ? 's' : ''}${hint ? ': ' + hint : ''}.`); };
function roundTo(x, d, mode) {
  const f = Math.pow(10, d), y = x * f, eps = 1e-9 * Math.max(1, Math.abs(y));
  const r = mode === 'up' ? Math.sign(y) * Math.ceil(Math.abs(y) - eps) : mode === 'down' ? Math.sign(y) * Math.floor(Math.abs(y) + eps) : Math.sign(y) * Math.round(Math.abs(y) + eps);
  return r / f;
}
function quant(a, p) { const s = [...a].sort((x, y) => x - y), h = (s.length - 1) * p, lo = Math.floor(h); return s[lo] + (s[Math.min(lo + 1, s.length - 1)] - s[lo]) * (h - lo); }
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
function xlText(v, fmt) {
  if (isErr(v)) return v; fmt = String(fmt);
  if (/[yd]|m{3,}|(^|[^0#.,])m{1,2}([^0#]|$)/i.test(fmt) && !/[0#]/.test(fmt)) {
    const n = toNum(v); if (isErr(n)) return n; const t = fromSerial(n);
    return fmt.replace(/yyyy|yy|mmmm|mmm|mm|m|dddd|ddd|dd|d/gi, k => {
      const K = k.toLowerCase();
      return K === 'yyyy' ? t.y : K === 'yy' ? String(t.y).slice(2) : K === 'mmmm' ? MONTHS[t.m - 1] : K === 'mmm' ? MONTHS[t.m - 1].slice(0, 3) : K === 'mm' ? String(t.m).padStart(2, '0') : K === 'm' ? t.m
        : K === 'dddd' ? DAYS[t.w] : K === 'ddd' ? DAYS[t.w].slice(0, 3) : K === 'dd' ? String(t.d).padStart(2, '0') : t.d;
    });
  }
  const n = typeof v === 'string' && isNaN(+v) ? null : toNum(v); if (n === null) return v; if (isErr(n)) return n;
  const m = /^([^0#]*)([#,0]*0?)(\.(0+|#+))?(%?)(.*)$/.exec(fmt); if (!m) return toStr(n);
  const x = m[5] ? n * 100 : n, dec = m[4] ? m[4].length : 0;
  let s = Math.abs(x).toFixed(dec); const z = (m[2].match(/0/g) || []).length, ip = s.split('.')[0]; if (ip.length < z) s = '0'.repeat(z - ip.length) + s; if (m[2].includes(',')) { const [i, f] = s.split('.'); s = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : ''); }
  return m[1].replace(/"/g, '') + (x < 0 ? '-' : '') + s + m[5] + m[6].replace(/"/g, '');
}
function lookupIdx(key, list, mode) { // mode 0 exact (wildcards for text), 1 next smaller (sorted asc), -1 next larger
  if (mode === 0) { const f = typeof key === 'string' && /[*?]/.test(key) ? critFn(key) : v => compare(v, key) === 0 && v !== null; return list.findIndex(f); }
  const ex = list.findIndex(v => v !== null && compare(v, key) === 0); if (ex >= 0) return ex;
  let best = -1;
  list.forEach((v, i) => { if (v === null || typeof v !== typeof key) return; const c = compare(v, key);
    if (mode === 1 && c < 0 && (best < 0 || compare(v, list[best]) > 0)) best = i;
    if (mode === -1 && c > 0 && (best < 0 || compare(v, list[best]) < 0)) best = i; });
  return best;
}
const NA = what => E('#N/A', `${what} was not found in the lookup range.`);
const asArr = v => isArr(v) ? v : new XArr([[v]]);
const col = (a, i) => a.rows.map(r => r[i]);
const vec = a => a.h === 1 ? a.rows[0] : col(a, 0);

/* --- functions: each gets evaluated arguments --- */
const XF = {
  SUM: a => { const n = numsOf(a); return isErr(n) ? n : sumA(n); },
  AVERAGE: a => { const n = numsOf(a); return isErr(n) ? n : n.length ? sumA(n) / n.length : E('#DIV/0!', 'There are no numbers to average.'); },
  COUNT: a => a.reduce((s, x) => s + flat(x).filter(v => typeof v === 'number').length, 0),
  COUNTA: a => a.reduce((s, x) => s + flat(x).filter(v => v !== null && v !== '').length, 0),
  COUNTBLANK: a => flat(a[0]).filter(v => v === null || v === '').length,
  MIN: a => { const n = numsOf(a); return isErr(n) ? n : n.length ? Math.min(...n) : 0; },
  MAX: a => { const n = numsOf(a); return isErr(n) ? n : n.length ? Math.max(...n) : 0; },
  MEDIAN: a => { const n = numsOf(a); return isErr(n) ? n : n.length ? quant(n, .5) : E('#NUM!'); },
  'MODE.SNGL': a => { const n = numsOf(a); if (isErr(n)) return n; const c = {}; let best = null; for (const x of n) { c[x] = (c[x] || 0) + 1; if (c[x] > 1 && (best === null || c[x] > c[best])) best = x; } return best === null ? E('#N/A', 'No value appears twice.') : best; },
  PRODUCT: a => { const n = numsOf(a); return isErr(n) ? n : n.reduce((x, y) => x * y, 1); },
  'STDEV.S': a => { const n = numsOf(a); if (isErr(n)) return n; if (n.length < 2) return E('#DIV/0!'); const m = sumA(n) / n.length; return Math.sqrt(sumA(n.map(x => (x - m) ** 2)) / (n.length - 1)); },
  'STDEV.P': a => { const n = numsOf(a); if (isErr(n)) return n; if (!n.length) return E('#DIV/0!'); const m = sumA(n) / n.length; return Math.sqrt(sumA(n.map(x => (x - m) ** 2)) / n.length); },
  'VAR.S': a => { const s = XF['STDEV.S'](a); return isErr(s) ? s : s * s; },
  'PERCENTILE.INC': a => { const n = numsOf([a[0]]), p = toNum(a[1]); if (isErr(n)) return n; if (isErr(p)) return p; return p < 0 || p > 1 ? E('#NUM!', 'The percentile must be between 0 and 1.') : quant(n, p); },
  'QUARTILE.INC': a => { const n = numsOf([a[0]]), q = Math.floor(toNum(a[1])); if (isErr(n)) return n; return q < 0 || q > 4 ? E('#NUM!', 'The quart must be 0, 1, 2, 3 or 4.') : quant(n, q / 4); },
  LARGE: a => { const n = numsOf([a[0]]).sort((x, y) => y - x), k = toNum(a[1]); return isErr(k) ? k : n[k - 1] ?? E('#NUM!', `There are fewer than ${k} numbers.`); },
  SMALL: a => { const n = numsOf([a[0]]).sort((x, y) => x - y), k = toNum(a[1]); return isErr(k) ? k : n[k - 1] ?? E('#NUM!', `There are fewer than ${k} numbers.`); },
  'RANK.EQ': a => lift([a[0]], x => { const n = numsOf([a[1]]), desc = !a[2] || toNum(a[2]) === 0; const v = toNum(x); if (isErr(v)) return v; if (!n.includes(v)) return NA('The number'); return 1 + n.filter(y => desc ? y > v : y < v).length; }),
  CORREL: a => { const x = flat(a[0]), y = flat(a[1]); if (x.length !== y.length) return E('#N/A', 'Both ranges must be the same size.'); const p = x.map((v, i) => [v, y[i]]).filter(([u, w]) => typeof u === 'number' && typeof w === 'number'); const mx = sumA(p.map(q => q[0])) / p.length, my = sumA(p.map(q => q[1])) / p.length; const sxy = sumA(p.map(([u, w]) => (u - mx) * (w - my))), sx = Math.sqrt(sumA(p.map(([u]) => (u - mx) ** 2))), sy = Math.sqrt(sumA(p.map(([, w]) => (w - my) ** 2))); return sx && sy ? sxy / (sx * sy) : E('#DIV/0!'); },
  'FORECAST.LINEAR': a => lift([a[0]], x0 => { const y = flat(a[1]), x = flat(a[2]); const p = x.map((v, i) => [v, y[i]]).filter(([u, w]) => typeof u === 'number' && typeof w === 'number'); const mx = sumA(p.map(q => q[0])) / p.length, my = sumA(p.map(q => q[1])) / p.length; const b = sumA(p.map(([u, w]) => (u - mx) * (w - my))) / sumA(p.map(([u]) => (u - mx) ** 2)); const xv = toNum(x0); return isErr(xv) ? xv : isFinite(b) ? my + b * (xv - mx) : E('#DIV/0!'); }),
  SUMPRODUCT: a => { const arrs = a.map(asArr); if (arrs.some(x => x.h !== arrs[0].h || x.w !== arrs[0].w)) return E('#VALUE!', 'All arrays in SUMPRODUCT must be the same size.'); let s = 0; for (let r = 0; r < arrs[0].h; r++) for (let c = 0; c < arrs[0].w; c++) { let p = 1; for (const x of arrs) { const v = x.rows[r][c]; if (isErr(v)) return v; p *= typeof v === 'number' ? v : typeof v === 'boolean' ? 0 : 0; } s += p; } return s; },
  ROUND: a => lift([a[0], a[1] ?? 0], (x, d) => { x = toNum(x); d = toNum(d); return isErr(x) ? x : isErr(d) ? d : roundTo(x, Math.trunc(d)); }),
  ROUNDUP: a => lift([a[0], a[1] ?? 0], (x, d) => { x = toNum(x); d = toNum(d); return isErr(x) ? x : isErr(d) ? d : roundTo(x, Math.trunc(d), 'up'); }),
  ROUNDDOWN: a => lift([a[0], a[1] ?? 0], (x, d) => { x = toNum(x); d = toNum(d); return isErr(x) ? x : isErr(d) ? d : roundTo(x, Math.trunc(d), 'down'); }),
  INT: a => lift([a[0]], x => { x = toNum(x); return isErr(x) ? x : Math.floor(x); }),
  ABS: a => lift([a[0]], x => { x = toNum(x); return isErr(x) ? x : Math.abs(x); }),
  SQRT: a => lift([a[0]], x => { x = toNum(x); return isErr(x) ? x : x < 0 ? E('#NUM!') : Math.sqrt(x); }),
  POWER: a => binop('^', a[0], a[1]),
  MOD: a => lift([a[0], a[1]], (x, y) => { x = toNum(x); y = toNum(y); return isErr(x) ? x : isErr(y) ? y : y === 0 ? E('#DIV/0!') : x - y * Math.floor(x / y); }),
  SIGN: a => lift([a[0]], x => { x = toNum(x); return isErr(x) ? x : Math.sign(x); }),
  AND: a => { let r = true; for (const v of a.flatMap(flat)) { if (v === null) continue; const b = toBool(v); if (isErr(b)) return b; r = r && b; } return r; },
  OR: a => { let r = false; for (const v of a.flatMap(flat)) { if (v === null) continue; const b = toBool(v); if (isErr(b)) return b; r = r || b; } return r; },
  XOR: a => { let r = false; for (const v of a.flatMap(flat)) { if (v === null) continue; const b = toBool(v); if (isErr(b)) return b; r = r !== b; } return r; },
  NOT: a => lift([a[0]], x => { const b = toBool(x); return isErr(b) ? b : !b; }),
  ISNUMBER: a => lift([a[0]], x => typeof x === 'number'), ISTEXT: a => lift([a[0]], x => typeof x === 'string'),
  ISBLANK: a => lift([a[0]], x => x === null), ISERROR: a => lift([a[0]], x => isErr(x)), ISNA: a => lift([a[0]], x => isErr(x) && x.c === '#N/A'),
  ISEVEN: a => lift([a[0]], x => { x = toNum(x); return isErr(x) ? x : Math.trunc(x) % 2 === 0; }), ISODD: a => lift([a[0]], x => { x = toNum(x); return isErr(x) ? x : Math.abs(Math.trunc(x) % 2) === 1; }),
  NA: () => E('#N/A'),
  /* text */
  LEN: a => lift([a[0]], x => isErr(x) ? x : toStr(x).length),
  LEFT: a => lift([a[0], a[1] ?? 1], (x, n) => { if (isErr(x)) return x; n = toNum(n); return isErr(n) ? n : n < 0 ? E('#VALUE!') : toStr(x).slice(0, n); }),
  RIGHT: a => lift([a[0], a[1] ?? 1], (x, n) => { if (isErr(x)) return x; n = toNum(n); return isErr(n) ? n : n < 0 ? E('#VALUE!') : n === 0 ? '' : toStr(x).slice(-n); }),
  MID: a => lift([a[0], a[1], a[2]], (x, s, n) => { if (isErr(x)) return x; s = toNum(s); n = toNum(n); return isErr(s) ? s : isErr(n) ? n : s < 1 || n < 0 ? E('#VALUE!', 'The start must be 1 or more.') : toStr(x).substr(s - 1, n); }),
  TRIM: a => lift([a[0]], x => isErr(x) ? x : toStr(x).trim().replace(/ {2,}/g, ' ')),
  CLEAN: a => lift([a[0]], x => isErr(x) ? x : toStr(x).replace(/[\x00-\x1f]/g, '')),
  UPPER: a => lift([a[0]], x => isErr(x) ? x : toStr(x).toUpperCase()), LOWER: a => lift([a[0]], x => isErr(x) ? x : toStr(x).toLowerCase()),
  PROPER: a => lift([a[0]], x => isErr(x) ? x : toStr(x).toLowerCase().replace(/(^|[^a-z])([a-z])/g, (m, p, c) => p + c.toUpperCase())),
  CONCAT: a => { const v = a.flatMap(flat); const e = v.find(isErr); return e || v.map(toStr).join(''); },
  CONCATENATE: a => a.reduce((s, x) => binop('&', s, x), ''),
  TEXTJOIN: a => { const d = toStr(a[0]), skip = toBool(a[1]); const v = a.slice(2).flatMap(flat); const e = v.find(isErr); return e || v.filter(x => !(skip && (x === null || x === ''))).map(toStr).join(d); },
  SUBSTITUTE: a => lift([a[0], a[1], a[2], a[3] ?? null], (x, o, n, k) => { if (isErr(x)) return x; x = toStr(x); o = toStr(o); n = toStr(n); if (!o) return x; if (k === null) return x.split(o).join(n); let i = -1; for (let j = 0; j < toNum(k); j++) { i = x.indexOf(o, i + 1); if (i < 0) return x; } return x.slice(0, i) + n + x.slice(i + o.length); }),
  REPLACE: a => lift([a[0], a[1], a[2], a[3]], (x, s, n, t) => { x = toStr(x); return x.slice(0, toNum(s) - 1) + toStr(t) + x.slice(toNum(s) - 1 + toNum(n)); }),
  FIND: a => lift([a[0], a[1], a[2] ?? 1], (f, x, s) => { const i = toStr(x).indexOf(toStr(f), toNum(s) - 1); return i < 0 ? E('#VALUE!', `"${toStr(f)}" was not found in the text.`) : i + 1; }),
  SEARCH: a => lift([a[0], a[1], a[2] ?? 1], (f, x, s) => { const i = toStr(x).toLowerCase().indexOf(toStr(f).toLowerCase(), toNum(s) - 1); return i < 0 ? E('#VALUE!', `"${toStr(f)}" was not found in the text.`) : i + 1; }),
  EXACT: a => lift([a[0], a[1]], (x, y) => toStr(x) === toStr(y)),
  REPT: a => lift([a[0], a[1]], (x, n) => toStr(x).repeat(Math.max(0, toNum(n)))),
  VALUE: a => lift([a[0]], x => { if (typeof x === 'number') return x; const s = toStr(x).trim().replace(/,/g, ''); const n = toNum(s); return n; }),
  TEXT: a => lift([a[0], a[1]], (x, f) => xlText(x, f)),
  TEXTBEFORE: a => lift([a[0], a[1]], (x, d) => { x = toStr(x); const i = x.indexOf(toStr(d)); return i < 0 ? NA('The delimiter') : x.slice(0, i); }),
  TEXTAFTER: a => lift([a[0], a[1]], (x, d) => { x = toStr(x); d = toStr(d); const i = x.indexOf(d); return i < 0 ? NA('The delimiter') : x.slice(i + d.length); }),
  TEXTSPLIT: a => { const s = toStr(scal(a[0])), d = toStr(scal(a[1])); return new XArr([s.split(d)]); },
  /* dates */
  DATE: a => lift([a[0], a[1], a[2]], (y, m, d) => { y = toNum(y); m = toNum(m); d = toNum(d); if ([y, m, d].some(isErr)) return [y, m, d].find(isErr); return (Date.UTC(y, m - 1, d) - XL_EPOCH) / 864e5; }),
  TODAY: () => { const n = new Date(); return (Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) - XL_EPOCH) / 864e5; },
  YEAR: a => lift([a[0]], x => { x = toNum(x); return isErr(x) ? x : fromSerial(x).y; }),
  MONTH: a => lift([a[0]], x => { x = toNum(x); return isErr(x) ? x : fromSerial(x).m; }),
  DAY: a => lift([a[0]], x => { x = toNum(x); return isErr(x) ? x : fromSerial(x).d; }),
  WEEKDAY: a => lift([a[0], a[1] ?? 1], (x, t) => { x = toNum(x); if (isErr(x)) return x; const w = fromSerial(x).w; t = toNum(t); return t === 2 ? (w + 6) % 7 + 1 : t === 3 ? (w + 6) % 7 : w + 1; }),
  WEEKNUM: a => lift([a[0]], x => { x = toNum(x); const t = fromSerial(x), jan1 = (Date.UTC(t.y, 0, 1) - XL_EPOCH) / 864e5; return Math.floor((x - jan1 + fromSerial(jan1).w) / 7) + 1; }),
  EOMONTH: a => lift([a[0], a[1]], (x, k) => { x = toNum(x); k = toNum(k); if (isErr(x)) return x; const t = fromSerial(x); return (Date.UTC(t.y, t.m + Math.trunc(k), 0) - XL_EPOCH) / 864e5; }),
  EDATE: a => lift([a[0], a[1]], (x, k) => { x = toNum(x); k = toNum(k); if (isErr(x)) return x; const t = fromSerial(x), last = new Date(Date.UTC(t.y, t.m - 1 + k + 1, 0)).getUTCDate(); return (Date.UTC(t.y, t.m - 1 + Math.trunc(k), Math.min(t.d, last)) - XL_EPOCH) / 864e5; }),
  DAYS: a => lift([a[0], a[1]], (e, s) => { e = toNum(e); s = toNum(s); return isErr(e) ? e : isErr(s) ? s : e - s; }),
  NETWORKDAYS: a => lift([a[0], a[1]], (s, e) => { s = toNum(s); e = toNum(e); if (isErr(s)) return s; if (isErr(e)) return e; const hol = a[2] !== undefined ? flat(a[2]).map(toNum) : []; const sg = s <= e ? 1 : -1; let n = 0; for (let d = Math.min(s, e); d <= Math.max(s, e); d++) { const w = fromSerial(d).w; if (w && w < 6 && !hol.includes(d)) n++; } return n * sg; }),
  WORKDAY: a => lift([a[0], a[1]], (s, k) => { s = toNum(s); k = toNum(k); let d = s, left = Math.abs(k), st = k < 0 ? -1 : 1; while (left > 0) { d += st; const w = fromSerial(d).w; if (w && w < 6) left--; } return d; }),
  DATEDIF: a => lift([a[0], a[1], a[2]], (s, e, u) => { s = toNum(s); e = toNum(e); if (isErr(s)) return s; if (isErr(e)) return e; if (s > e) return E('#NUM!', 'The start date is after the end date.'); const A = fromSerial(s), B = fromSerial(e); u = toStr(u).toUpperCase(); let m = (B.y - A.y) * 12 + B.m - A.m - (B.d < A.d ? 1 : 0); return u === 'D' ? e - s : u === 'M' ? m : u === 'Y' ? Math.floor(m / 12) : u === 'YM' ? m % 12 : E('#NUM!', 'Use "D", "M", "Y" or "YM".'); }),
  /* lookups */
  VLOOKUP: a => { need(a, 3, 'VLOOKUP', 'what to find, where, which column'); const t = asArr(a[1]), c = toNum(a[2]), approx = a[3] === undefined || a[3] === null ? true : toBool(a[3]); if (isErr(c)) return c; if (c < 1 || c > t.w) return E('#REF!', `The table has ${t.w} column${t.w > 1 ? 's' : ''}, so column ${c} does not exist.`); return lift([a[0]], k => { const i = lookupIdx(k, col(t, 0), approx ? 1 : 0); return i < 0 ? NA(`"${toStr(k)}"`) : t.rows[i][c - 1]; }); },
  HLOOKUP: a => { const t = asArr(a[1]), r = toNum(a[2]), approx = a[3] === undefined ? true : toBool(a[3]); if (r < 1 || r > t.h) return E('#REF!'); return lift([a[0]], k => { const i = lookupIdx(k, t.rows[0], approx ? 1 : 0); return i < 0 ? NA(`"${toStr(k)}"`) : t.rows[r - 1][i]; }); },
  XLOOKUP: a => { need(a, 3, 'XLOOKUP', 'what to find, where to look, what to return'); const L = asArr(a[1]), R = asArr(a[2]), list = vec(L), byRow = L.h === 1 && L.w > 1; const mm = a[4] === undefined || a[4] === null ? 0 : toNum(a[4]), rev = a[5] !== undefined && a[5] !== null && toNum(a[5]) < 0;
    if ((byRow ? R.w : R.h) !== list.length) return E('#VALUE!', 'The lookup range and the return range must have the same number of rows.');
    const one = k => { let i; if (rev) { const r = [...list].reverse(); i = lookupIdx(k, r, mm === 0 || mm === 2 ? 0 : -mm); if (i >= 0) i = list.length - 1 - i; } else i = lookupIdx(k, list, mm === 2 ? 0 : mm === 0 ? 0 : -mm); if (i < 0 && mm === 0 && typeof k === 'string' && /[*?]/.test(k)) i = -1; if (i < 0) return a[3] !== undefined && a[3] !== null ? a[3] : NA(`"${toStr(k)}"`); return byRow ? new XArr(R.rows.map(r => [r[i]])) : new XArr([R.rows[i]]); };
    if (isArr(a[0])) return lift([a[0]], k => scal(one(k))); const r = one(a[0]); return isArr(r) && r.h === 1 && r.w === 1 ? r.rows[0][0] : r; },
  MATCH: a => { const list = vec(asArr(a[1])), mt = a[2] === undefined || a[2] === null ? 1 : toNum(a[2]); return lift([a[0]], k => { const i = lookupIdx(k, list, mt === 0 ? 0 : mt > 0 ? 1 : -1); return i < 0 ? NA(`"${toStr(k)}"`) : i + 1; }); },
  XMATCH: a => { const list = vec(asArr(a[1])), mm = a[2] === undefined || a[2] === null ? 0 : toNum(a[2]); return lift([a[0]], k => { const i = lookupIdx(k, list, mm === 0 || mm === 2 ? 0 : -mm); return i < 0 ? NA(`"${toStr(k)}"`) : i + 1; }); },
  INDEX: a => { const t = asArr(a[0]); let r = a[1] === undefined || a[1] === null ? 0 : toNum(a[1]), c = a[2] === undefined || a[2] === null ? 0 : toNum(a[2]); if (isErr(r)) return r; if (isErr(c)) return c;
    if (t.h === 1 && a[2] === undefined) { c = r; r = 1; }
    if (r > t.h || c > t.w || r < 0 || c < 0) return E('#REF!', `The range has ${t.h} rows and ${t.w} columns.`);
    if (r && c) return t.rows[r - 1][c - 1] ?? 0; if (r) return new XArr([t.rows[r - 1]]); if (c) return new XArr(t.rows.map(x => [x[c - 1]])); return t; },
  CHOOSE: a => lift([a[0]], i => { i = toNum(i); return isErr(i) ? i : a[i] === undefined || i < 1 ? E('#VALUE!', `There is no choice number ${i}.`) : a[i]; }),
  ROWS: a => asArr(a[0]).h, COLUMNS: a => asArr(a[0]).w,
  TRANSPOSE: a => { const t = asArr(a[0]); return new XArr(t.rows[0].map((_, c) => t.rows.map(r => r[c]))); },
  UNIQUE: a => { const t = asArr(a[0]), once = a[2] !== undefined && toBool(a[2]) === true; const key = r => r.map(v => toStr(v).toLowerCase()).join('\u0001'); const cnt = {}; t.rows.forEach(r => cnt[key(r)] = (cnt[key(r)] || 0) + 1); const seen = new Set(), out = []; for (const r of t.rows) { const k = key(r); if (seen.has(k)) continue; seen.add(k); if (!once || cnt[k] === 1) out.push(r); } return out.length ? new XArr(out) : E('#CALC!', 'Nothing is left.'); },
  FILTER: a => { need(a, 2, 'FILTER', 'the data and a condition'); const t = asArr(a[0]), inc = asArr(a[1]); if (inc.h !== t.h && !(inc.h === 1 && inc.w === t.w)) return E('#VALUE!', 'The condition must have one value for each row of the data.');
    const keep = (inc.h === t.h ? col(inc, 0) : null); const ok = v => { if (isErr(v)) return v; const b = typeof v === 'boolean' ? v : typeof v === 'number' ? v !== 0 : false; return b; };
    let out; if (keep) out = t.rows.filter((_, i) => ok(keep[i]) === true); else out = t.rows.map(r => r.filter((_, i) => ok(inc.rows[0][i]) === true));
    if (!out.length || !out[0].length) return a[2] !== undefined ? a[2] : E('#CALC!', 'No row matches the condition. Add a third argument, like "None", to show a message instead.'); return new XArr(out); },
  SORT: a => { const t = asArr(a[0]), c = a[1] === undefined || a[1] === null ? 1 : toNum(a[1]), o = a[2] === undefined || a[2] === null ? 1 : toNum(a[2]); if (c > t.w) return E('#VALUE!'); return new XArr([...t.rows].sort((x, y) => o * compare(x[c - 1], y[c - 1]))); },
  SORTBY: a => { const t = asArr(a[0]), keys = []; for (let i = 1; i < a.length; i += 2) keys.push([vec(asArr(a[i])), a[i + 1] === undefined ? 1 : toNum(a[i + 1])]); const idx = t.rows.map((_, i) => i); idx.sort((x, y) => { for (const [k, o] of keys) { const c = compare(k[x], k[y]); if (c) return o * c; } return x - y; }); return new XArr(idx.map(i => t.rows[i])); },
  SEQUENCE: a => { const r = toNum(a[0]), c = a[1] === undefined || a[1] === null ? 1 : toNum(a[1]), s = a[2] === undefined || a[2] === null ? 1 : toNum(a[2]), st = a[3] === undefined || a[3] === null ? 1 : toNum(a[3]); if (r * c > 5000) return E('#NUM!', 'Too many values for the practice sheet.'); const rows = []; for (let i = 0; i < r; i++) { const row = []; for (let j = 0; j < c; j++) row.push(s + (i * c + j) * st); rows.push(row); } return new XArr(rows); },
  TAKE: a => { const t = asArr(a[0]), r = a[1] === undefined || a[1] === null ? t.h : toNum(a[1]), c = a[2] === undefined || a[2] === null ? t.w : toNum(a[2]); const rs = r >= 0 ? t.rows.slice(0, r) : t.rows.slice(r); return new XArr(rs.map(x => c >= 0 ? x.slice(0, c) : x.slice(c))); },
  DROP: a => { const t = asArr(a[0]), r = a[1] === undefined || a[1] === null ? 0 : toNum(a[1]), c = a[2] === undefined || a[2] === null ? 0 : toNum(a[2]); const rs = r >= 0 ? t.rows.slice(r) : t.rows.slice(0, r); const out = rs.map(x => c >= 0 ? x.slice(c) : x.slice(0, c)); return out.length && out[0].length ? new XArr(out) : E('#CALC!', 'Nothing is left.'); },
  CHOOSECOLS: a => { const t = asArr(a[0]), cs = a.slice(1).flatMap(flat).map(toNum); if (cs.some(c => Math.abs(c) > t.w || c === 0)) return E('#VALUE!', `The data has ${t.w} columns.`); return new XArr(t.rows.map(r => cs.map(c => r[c > 0 ? c - 1 : t.w + c]))); },
  CHOOSEROWS: a => { const t = asArr(a[0]), rs = a.slice(1).flatMap(flat).map(toNum); if (rs.some(r => Math.abs(r) > t.h || r === 0)) return E('#VALUE!', `The data has ${t.h} rows.`); return new XArr(rs.map(r => t.rows[r > 0 ? r - 1 : t.h + r])); },
  VSTACK: a => { const ts = a.map(asArr), w = Math.max(...ts.map(t => t.w)); return new XArr(ts.flatMap(t => t.rows.map(r => r.concat(Array(w - r.length).fill(E('#N/A')))))); },
  HSTACK: a => { const ts = a.map(asArr), h = Math.max(...ts.map(t => t.h)); return new XArr(Array.from({ length: h }, (_, i) => ts.flatMap(t => t.rows[i] || Array(t.w).fill(E('#N/A'))))); },
  /* conditional totals */
  COUNTIF: a => { need(a, 2, 'COUNTIF', 'a range and a condition'); const v = flat(a[0]); return lift([a[1]], c => { const f = critFn(c); return v.filter(f).length; }); },
  SUMIF: a => { need(a, 2, 'SUMIF', 'a range and a condition'); const r = flat(a[0]), s = a[2] !== undefined ? flat(a[2]) : r; if (s.length !== r.length) return E('#VALUE!', 'The ranges must be the same size.'); return lift([a[1]], c => { const f = critFn(c); return r.reduce((t, v, i) => t + (f(v) && typeof s[i] === 'number' ? s[i] : 0), 0); }); },
  AVERAGEIF: a => { const r = flat(a[0]), s = a[2] !== undefined ? flat(a[2]) : r; return lift([a[1]], c => { const f = critFn(c); const n = s.filter((v, i) => f(r[i]) && typeof v === 'number'); return n.length ? sumA(n) / n.length : E('#DIV/0!', 'No row matches the condition.'); }); },
  COUNTIFS: a => ifs(a, 0, 'COUNTIFS', ok => ok.filter(Boolean).length),
  SUMIFS: a => ifs(a, 1, 'SUMIFS', (ok, s) => sumA(s.filter((v, i) => ok[i] && typeof v === 'number'))),
  AVERAGEIFS: a => ifs(a, 1, 'AVERAGEIFS', (ok, s) => { const n = s.filter((v, i) => ok[i] && typeof v === 'number'); return n.length ? sumA(n) / n.length : E('#DIV/0!', 'No row matches all the conditions.'); }),
  MAXIFS: a => ifs(a, 1, 'MAXIFS', (ok, s) => { const n = s.filter((v, i) => ok[i] && typeof v === 'number'); return n.length ? Math.max(...n) : 0; }),
  MINIFS: a => ifs(a, 1, 'MINIFS', (ok, s) => { const n = s.filter((v, i) => ok[i] && typeof v === 'number'); return n.length ? Math.min(...n) : 0; }),
  SUBTOTAL: a => { const f = toNum(a[0]) % 100, m = { 1: 'AVERAGE', 2: 'COUNT', 3: 'COUNTA', 4: 'MAX', 5: 'MIN', 6: 'PRODUCT', 7: 'STDEV.S', 9: 'SUM' }[f]; return m ? XF[m](a.slice(1)) : E('#VALUE!', 'Use 9 for SUM, 1 for AVERAGE, 2 for COUNT.'); }
};
function ifs(a, start, fn, done) {
  if ((a.length - start) % 2 || a.length - start < 2) throw new XlSyntax(`${fn} needs ${start ? 'the range to add up, then ' : ''}pairs of range and condition.`);
  const pairs = []; for (let i = start; i < a.length; i += 2) pairs.push([flat(a[i]), a[i + 1]]);
  const n = pairs[0][0].length, s = start ? flat(a[0]) : null;
  if (pairs.some(p => p[0].length !== n) || (s && s.length !== n)) return E('#VALUE!', 'All ranges must be the same size, like E2:E13 and C2:C13.');
  return lift(pairs.map(p => p[1]), (...cs) => { const fs = cs.map(critFn); const ok = Array.from({ length: n }, (_, r) => pairs.every((p, j) => fs[j](p[0][r]))); return done(ok, s); });
}
XF.TREND = a => XF['FORECAST.LINEAR']([a[2], a[0], a[1]]);
XF.SLOPE = a => { const y = flat(a[0]), x = flat(a[1]); const p = x.map((v, i) => [v, y[i]]).filter(([u, w]) => typeof u === 'number' && typeof w === 'number'); const mx = sumA(p.map(q => q[0])) / p.length, my = sumA(p.map(q => q[1])) / p.length; const b = sumA(p.map(([u, w]) => (u - mx) * (w - my))) / sumA(p.map(([u]) => (u - mx) ** 2)); return isFinite(b) ? b : E('#DIV/0!'); };
XF.INTERCEPT = a => { const b = XF.SLOPE(a); if (isErr(b)) return b; const y = numsOf([a[0]]), x = numsOf([a[1]]); return sumA(y) / y.length - b * sumA(x) / x.length; };
Object.assign(XF, { STDEV: XF['STDEV.S'], VAR: XF['VAR.S'], PERCENTILE: XF['PERCENTILE.INC'], QUARTILE: XF['QUARTILE.INC'], RANK: XF['RANK.EQ'], FORECAST: XF['FORECAST.LINEAR'], MODE: XF['MODE.SNGL'] });
const XL_ERR_OK = new Set(['ISERROR', 'ISNA', 'ISNUMBER', 'ISTEXT', 'ISBLANK', 'COUNT', 'COUNTA', 'ISEVEN', 'ISODD']);
const XL_LAZY = ['IF', 'IFS', 'IFERROR', 'IFNA', 'SWITCH', 'LET', 'LAMBDA'];
const XL_KNOWN = () => [...Object.keys(XF), ...XL_LAZY].sort();
/* --- evaluator --- */
function xlEval(n, env) {
  switch (n.t) {
    case 'lit': return n.v;
    case 'blank': return null;
    case 'ref': return xlRef(n);
    case 'tref': return xlTref(n);
    case 'name': {
      const k = n.v.toLowerCase();
      if (env && k in env) return env[k];
      const nm = Object.keys(XL_NAMES).find(x => x.toLowerCase() === k); if (nm) return xlEval(xlParse(XL_NAMES[nm]), null);
      return E('#NAME?', `Excel does not know the name "${n.v}". Text needs double quotes, like "${n.v}".`);
    }
    case 'neg': { const v = xlEval(n.e, env); return lift([v], x => { const y = toNum(x); return isErr(y) ? y : -y; }); }
    case 'pct': { const v = xlEval(n.e, env); return lift([v], x => { const y = toNum(x); return isErr(y) ? y : y / 100; }); }
    case 'bin': return binop(n.op, xlEval(n.l, env), xlEval(n.r, env));
    case 'invoke': { const f = xlEval(n.f, env); if (!f || !f.lambda) return E('#VALUE!', 'Only a LAMBDA can be called with ( ) after it.'); return callLambda(f, n.a.map(x => xlEval(x, env))); }
    case 'call': return xlCall(n, env);
  }
}
function callLambda(f, args) {
  if (args.length !== f.params.length) return E('#VALUE!', `This LAMBDA needs ${f.params.length} value${f.params.length > 1 ? 's' : ''}.`);
  const env = Object.assign({}, f.env); f.params.forEach((p, i) => env[p] = args[i]); return xlEval(f.body, env);
}
function xlCall(n, env) {
  const fn = n.fn, a = n.a, ev = x => xlEval(x, env);
  if (env && fn.toLowerCase() in env) { const f = env[fn.toLowerCase()]; if (f && f.lambda) return callLambda(f, a.map(ev)); }
  const nm = Object.keys(XL_NAMES).find(x => x.toLowerCase() === fn.toLowerCase()); if (nm) { const f = xlEval(xlParse(XL_NAMES[nm]), null); if (f && f.lambda) return callLambda(f, a.map(ev)); }
  switch (fn) {
    case 'IF': {
      need(a, 2, 'IF', 'a test and the value when it is true'); const c = ev(a[0]);
      const t = () => ev(a[1]), f = () => a[2] ? ev(a[2]) : false;
      if (isArr(c)) { const tv = t(), fv = f(); return lift([c, tv, fv], (x, y, z) => { const b = toBool(x); return isErr(b) ? b : b ? y : z; }); }
      const b = toBool(c); return isErr(b) ? b : b ? t() : f();
    }
    case 'IFS': { if (a.length % 2) throw new XlSyntax('IFS needs pairs: a test, then its value.'); for (let i = 0; i < a.length; i += 2) { const b = toBool(scal(ev(a[i]))); if (isErr(b)) return b; if (b) return ev(a[i + 1]); } return E('#N/A', 'No test in IFS was true. Add TRUE, "Other" as the last pair.'); }
    case 'IFERROR': case 'IFNA': { need(a, 2, fn, 'a value and what to show instead of an error'); const v = ev(a[0]); const bad = x => isErr(x) && (fn === 'IFERROR' || x.c === '#N/A'); if (isArr(v)) { const alt = ev(a[1]); return lift([v], x => bad(x) ? scal(alt) : x); } return bad(v) ? ev(a[1]) : v; }
    case 'SWITCH': { const v = ev(a[0]); for (let i = 1; i + 1 < a.length; i += 2) { if (compare(scal(v), scal(ev(a[i]))) === 0) return ev(a[i + 1]); } return a.length % 2 === 0 ? ev(a[a.length - 1]) : E('#N/A', 'No value matched. Add a default value at the end.'); }
    case 'LET': {
      if (a.length < 3 || a.length % 2 === 0) throw new XlSyntax('LET needs pairs of name and value, then the final calculation.');
      const e2 = Object.assign({}, env || {});
      for (let i = 0; i + 1 < a.length; i += 2) { if (a[i].t !== 'name') throw new XlSyntax('In LET, each name must be a plain word like total or rate, without quotes.'); e2[a[i].v.toLowerCase()] = xlEval(a[i + 1], e2); }
      return xlEval(a[a.length - 1], e2);
    }
    case 'LAMBDA': {
      if (!a.length) throw new XlSyntax('LAMBDA needs at least the calculation.');
      const ps = a.slice(0, -1); if (ps.some(p => p.t !== 'name')) throw new XlSyntax('In LAMBDA, the inputs must be plain names like x or price.');
      return { lambda: true, params: ps.map(p => p.v.toLowerCase()), body: a[a.length - 1], env: Object.assign({}, env || {}) };
    }
  }
  const f = XF[fn];
  if (!f) {
    const close = XL_KNOWN().find(k => k.replace(/\..*/, '') === fn.replace(/\..*/, ''));
    return E('#NAME?', fn === 'AVG' ? 'Excel has no AVG. In Excel it is AVERAGE.' : close ? `Did you mean ${close}?` : `"${n.raw}" is not a function the practice sheet knows. Check the spelling.`);
  }
  const vals = a.map(ev);
  if (!XL_ERR_OK.has(fn)) { const e = vals.find(isErr); if (e) return e; }
  for (const v of vals) if (v && v.lambda) return E('#VALUE!', 'A LAMBDA needs its values in brackets right after it, like LAMBDA(x, x*2)(5).');
  return f(vals);
}
/* --- public API --- */
function evalFormula(src) {
  src = String(src || '').trim(); if (!src.startsWith('=')) throw new Error('A formula starts with = (for example =SUM(E2:E13)).');
  let ast; try { ast = xlParse(src.slice(1)); } catch (e) { throw new Error(e instanceof XlSyntax ? e.message : 'Excel cannot read this formula. Check brackets, commas and quotes.'); }
  let v; try { v = xlEval(ast, null); } catch (e) { if (e instanceof XlSyntax) throw new Error(e.message); throw e; }
  if (v && v.lambda) return E('#CALC!', 'This is a LAMBDA without values. Add them in brackets at the end, like LAMBDA(x, x*2)(5).');
  if (isArr(v) && v.h === 1 && v.w === 1) v = v.rows[0][0];
  return v;
}
/* does a formula touch a date (a date column or a date function)? Used only to show results as dates */
function xlDateish(src) {
  let ast; try { ast = xlParse(String(src || '').replace(/^\s*=/, '')); } catch (e) { return false; }
  const walk = n => { if (!n || typeof n !== 'object') return false;
    if (n.t === 'call' && /^(DATE|TODAY|EOMONTH|EDATE|WORKDAY)$/.test(n.fn)) return true;
    if (n.t === 'ref') { let sh; try { sh = xlSheet(n.sheet); } catch (e) { return false; } const m = /^([A-Z]{1,3})\d*(?::([A-Z]{1,3})\d*)?$/.exec(n.v); if (!m) return false; const a = colNum(m[1]), b = colNum(m[2] || m[1]); return sh.dateCols.some(c => c + 1 >= Math.min(a, b) && c + 1 <= Math.max(a, b)); }
    if (n.t === 'tref') return /^date$/i.test(n.col);
    return ['l', 'r', 'e', 'f'].some(k => walk(n[k])) || (n.a || []).some(walk); };
  return walk(ast);
}
const xlGen = v => String(+v.toFixed(Math.abs(v) >= 1e6 ? 2 : 9)); // like Excel's General format: no thousands separator
function xlShowScalar(v, src) {
  if (v === null) return '0';
  if (isErr(v)) return v.c;
  if (typeof v === 'boolean') return v ? 'TRUE' : 'FALSE';
  if (typeof v === 'number') { if (Number.isInteger(v) && v > 36000 && v < 60000 && xlDateish(src)) return serialIso(v); return xlGen(v); }
  return String(v);
}
const XL_ERR_HELP = { '#DIV/0!': 'The formula divides by zero or by an empty cell.', '#N/A': 'A lookup did not find the value.', '#VALUE!': 'A value has the wrong type, often text where a number is needed.', '#NAME?': 'Excel does not recognise a function or name. Check the spelling, and put text in double quotes.', '#REF!': 'The formula points to a cell or column that does not exist.', '#NUM!': 'A number is not valid for this calculation.', '#CALC!': 'The calculation gave an empty result.' };
function xlResultHtml(v, src) {
  if (isErr(v)) return `<div class="msg bad">Result: <b class="mono">${esc(v.c)}</b>. ${esc(v.why || XL_ERR_HELP[v.c] || '')}</div>`;
  if (isArr(v)) {
    const dcol = c => xlDateish(src) && v.rows.every(r => typeof r[c] !== 'number' || Number.isInteger(r[c]) && r[c] > 36000 && r[c] < 60000) && v.rows.some(r => typeof r[c] === 'number');
    const dc = (v.rows[0] || []).map((_, c) => dcol(c)), max = 60;
    const cell = (x, c) => isErr(x) ? x.c : x === null ? '' : dc[c] && typeof x === 'number' ? serialIso(x) : xlShowScalar(x, '');
    return `<div class="msg ok">The result spills into ${v.h} row${v.h > 1 ? 's' : ''} and ${v.w} column${v.w > 1 ? 's' : ''}:</div><div class="tbl-wrap"><table class="data sheet"><tbody>${v.rows.slice(0, max).map(r => `<tr>${r.map((x, c) => `<td class="${typeof x === 'number' ? 'num' : ''}">${esc(cell(x, c))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${v.h > max ? `<p class="small muted">Showing the first ${max} rows.</p>` : ''}`;
  }
  const shown = xlShowScalar(v, src), isD = typeof v === 'number' && shown !== xlGen(v);
  return `<div class="msg ok">Result: <b class="mono">${esc(shown)}</b>${isD ? ` <span class="small muted">(Excel stores this date as the number ${v})</span>` : ''}</div>`;
}
function xlNumber(v) { if (isErr(v)) throw new Error(`${v.c}: ${v.why || XL_ERR_HELP[v.c] || ''}`); if (isArr(v)) throw new Error('This formula returns a list of values. The task needs one number.'); const n = toNum(v); if (isErr(n)) throw new Error('The result is text, not a number.'); return n; }
function parseNum(s) {
  s = String(s).trim().replace(/[€\s]/g, '');
  const pct = s.endsWith('%'); if (pct) s = s.slice(0, -1);
  s = s.includes('.') || /^-?\d{1,3}(,\d{3})+$/.test(s) ? s.replace(/,/g, '') : s.replace(',', '.');
  if (!/^-?\d*\.?\d+$/.test(s)) return NaN;
  return pct ? +s / 100 : +s;
}
function numOk(str, a, tol) {
  const v = parseNum(str); if (isNaN(v)) return false;
  return Math.abs(v - a) <= tol || (/%\s*$/.test(str) && Math.abs(v * 100 - a) <= tol);
}
function fmtNum(n) { return Number.isInteger(n) ? n.toLocaleString('en-US') : n.toLocaleString('en-US', { maximumFractionDigits: 2 }); }
function sheetGrid(name) {
  const sh = XL_SHEETS[name], w = sh.head.length, show = (v, c) => v === null ? '' : sh.dateCols.includes(c) && typeof v === 'number' ? serialIso(v) : v;
  return `<div class="tbl-wrap"><table class="data sheet"><thead><tr><th class="rh"></th>${sh.head.map((_, c) => `<th>${colName(c + 1)}</th>`).join('')}</tr></thead><tbody>
<tr class="hdr"><td class="rh">1</td>${sh.head.map(h => `<td>${h}</td>`).join('')}</tr>
${sh.rows.map((r, i) => `<tr><td class="rh">${i + 2}</td>${Array.from({ length: w }, (_, j) => `<td class="${typeof r[j] === 'number' && !sh.dateCols.includes(j) ? 'num' : ''}">${esc(show(r[j] ?? null, j))}</td>`).join('')}</tr>`).join('')}
</tbody></table></div>`;
}
function sheetHtml() {
  const names = Object.keys(XL_SHEETS);
  return `<div class="xl-book"><div class="xl-tabs" role="tablist" aria-label="Sheets">${names.map((n, i) => `<button type="button" role="tab" class="xl-tab" data-act="xl-sheet" data-s="${n}" aria-selected="${i ? 'false' : 'true'}">${n}</button>`).join('')}</div>
${names.map((n, i) => `<div class="xl-pane" data-s="${n}" ${i ? 'hidden' : ''}>${sheetGrid(n)}</div>`).join('')}
<p class="small muted" style="margin:6px 0 0">Formulas read the Orders sheet unless you name another sheet, like <code>Products!A2:D15</code>.</p></div>`;
}
function dataTable(cols, rows) {
  return `<div class="tbl-wrap"><table class="data"><thead><tr>${cols.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>
${rows.map(r => `<tr>${r.map(v => `<td class="${typeof v === 'number' ? 'num' : ''}">${v === null ? '<span class="muted">NULL</span>' : esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function tablesHtml() {
  return `<details><summary>See the tables: orders, customers, products, order_items, employees</summary>
<div class="stack" style="margin-top:10px">
<p class="small muted"><b>orders</b>: one row per order · <b>order_items</b>: the products in each order · <b>products</b>: the catalogue · <b>customers</b> · <b>employees</b>: Hristalic Corporation staff, with manager_id pointing to another employee.</p>
<b class="small">orders</b>${dataTable(['order_id','order_date','customer_id','city','category','amount','status'], ORDERS)}
<b class="small">customers</b>${dataTable(['customer_id','name','email'], CUSTOMERS)}
<b class="small">products</b>${dataTable(['product_id','name','category','price'], PRODUCTS)}
<b class="small">order_items</b>${dataTable(['order_id','product_id','qty','unit_price'], ORDER_ITEMS)}
<b class="small">employees</b>${dataTable(['emp_id','name','department','manager_id','salary','hire_date'], EMPLOYEES)}
</div></details>`;
}
