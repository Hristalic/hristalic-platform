/* ---------------- SQL engine ---------------- */
let SQLlib = null;
/* MySQL text functions that SQLite lacks (or treats differently), so lessons run as in MySQL */
function addText(db) {
  const f = (n, fn) => { Object.defineProperty(fn, 'length', { value: -1 }); db.create_function(n, fn); };
  const S = v => String(v), chars = v => Array.from(S(v));
  f('if', (c, a, b) => (c != null && Number(c) !== 0 && c !== '' ? a : b));
  f('left', (t, n) => t == null || n == null ? null : chars(t).slice(0, Math.max(0, n)).join(''));
  f('right', (t, n) => t == null || n == null ? null : (n <= 0 ? '' : chars(t).slice(-n).join('')));
  f('char_length', t => t == null ? null : chars(t).length);
  f('locate', (part, t, pos) => { if (part == null || t == null) return null; const c = chars(t), st = (pos || 1) - 1; const i = c.slice(st).join('').indexOf(S(part)); return i < 0 ? 0 : Array.from(c.slice(st).join('').slice(0, i)).length + st + 1; });
  f('substring_index', (t, d, n) => { if (t == null || d == null || n == null) return null; const parts = S(t).split(S(d)); return n > 0 ? parts.slice(0, n).join(S(d)) : n < 0 ? parts.slice(n).join(S(d)) : ''; });
  f('lpad', (t, n, p) => { if (t == null || n == null || p == null) return null; let c = chars(t); if (c.length >= n) return c.slice(0, n).join(''); const pc = chars(p); if (!pc.length) return null; const fill = []; while (fill.length < n - c.length) fill.push(pc[fill.length % pc.length]); return fill.join('') + c.join(''); });
  f('rpad', (t, n, p) => { if (t == null || n == null || p == null) return null; let c = chars(t); if (c.length >= n) return c.slice(0, n).join(''); const pc = chars(p); if (!pc.length) return null; const fill = []; while (fill.length < n - c.length) fill.push(pc[fill.length % pc.length]); return c.join('') + fill.join(''); });
  f('repeat', (t, n) => t == null || n == null ? null : S(t).repeat(Math.max(0, n)));
  f('reverse', t => t == null ? null : chars(t).reverse().join(''));
  f('concat', (...a) => a.some(v => v == null) ? null : a.map(S).join(''));
  f('mod', (a, b) => a == null || b == null || +b === 0 ? null : a % b);
  f('greatest', (...a) => a.some(v => v == null) ? null : a.reduce((m, v) => (v > m ? v : m)));
  f('mysql_str', v => v == null ? null : String(v));
  f('least', (...a) => a.some(v => v == null) ? null : a.reduce((m, v) => (v < m ? v : m)));
  const ymd = t => { if (t == null) return null; const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(t)); if (!m) return null; const y = +m[1], mo = +m[2], dd = +m[3]; const dt = new Date(Date.UTC(y, mo - 1, dd)); return dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === dd ? [y, mo, dd] : null; };
  f('year', t => { const p = ymd(t); return p ? p[0] : null; });
  f('month', t => { const p = ymd(t); return p ? p[1] : null; });
  f('day', t => { const p = ymd(t); return p ? p[2] : null; });
  f('dayofmonth', t => { const p = ymd(t); return p ? p[2] : null; });
  f('quarter', t => { const p = ymd(t); return p ? Math.ceil(p[1] / 3) : null; });
  /* MySQL date functions, so the Try it can use MySQL syntax */
  const P2 = n => String(n).padStart(2, '0');
  const dt = t => { if (t == null) return null; const m = /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2})(?::(\d{2}))?)?/.exec(String(t)); if (!m || !ymd(t)) return null; return { y: +m[1], mo: +m[2], d: +m[3], h: +(m[4] || 0), mi: +(m[5] || 0), s: +(m[6] || 0), time: m[4] != null }; };
  const out = (x, time) => `${x.getUTCFullYear()}-${P2(x.getUTCMonth() + 1)}-${P2(x.getUTCDate())}` + (time ? ` ${P2(x.getUTCHours())}:${P2(x.getUTCMinutes())}:${P2(x.getUTCSeconds())}` : '');
  const toD = p => new Date(Date.UTC(p.y, p.mo - 1, p.d, p.h, p.mi, p.s));
  const MN = ['January','February','March','April','May','June','July','August','September','October','November','December'], DN = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  f('mysql_add', (t, n, u) => { const p = dt(t); if (!p || n == null) return null; n = +n; u = String(u).toUpperCase(); const x = toD(p);
    if (u === 'DAY') x.setUTCDate(x.getUTCDate() + n); else if (u === 'WEEK') x.setUTCDate(x.getUTCDate() + 7 * n);
    else if (u === 'HOUR') x.setUTCHours(x.getUTCHours() + n); else if (u === 'MINUTE') x.setUTCMinutes(x.getUTCMinutes() + n);
    else { const k = u === 'YEAR' ? 12 * n : n, day = p.d; x.setUTCDate(1); x.setUTCMonth(x.getUTCMonth() + k); const last = new Date(Date.UTC(x.getUTCFullYear(), x.getUTCMonth() + 1, 0)).getUTCDate(); x.setUTCDate(Math.min(day, last)); }
    return out(x, p.time || u === 'HOUR' || u === 'MINUTE'); });
  f('curdate', () => out(new Date(Date.now() - new Date().getTimezoneOffset() * 60000), false));
  f('now', () => out(new Date(Date.now() - new Date().getTimezoneOffset() * 60000), true));
  f('datediff', (a, b) => { const p = dt(a), q = dt(b); if (!p || !q) return null; return Math.round((Date.UTC(p.y, p.mo - 1, p.d) - Date.UTC(q.y, q.mo - 1, q.d)) / 864e5); });
  f('last_day', t => { const p = dt(t); return p ? out(new Date(Date.UTC(p.y, p.mo, 0)), false) : null; });
  f('hour', t => { const p = dt(t); if (p) return p.h; const m = /^(\d{1,2}):/.exec(String(t)); return m ? +m[1] : null; });
  f('minute', t => { const p = dt(t); if (p) return p.mi; const m = /^\d{1,2}:(\d{2})/.exec(String(t)); return m ? +m[1] : null; });
  f('dayofweek', t => { const p = dt(t); return p ? toD(p).getUTCDay() + 1 : null; });
  f('dayname', t => { const p = dt(t); return p ? DN[toD(p).getUTCDay()] : null; });
  f('monthname', t => { const p = dt(t); return p ? MN[p.mo - 1] : null; });
  f('date_format', (t, fm) => { const p = dt(t); if (!p || fm == null) return null; const x = toD(p);
    const c = { Y: p.y, y: P2(p.y % 100), m: P2(p.mo), c: p.mo, d: P2(p.d), e: p.d, H: P2(p.h), i: P2(p.mi), s: P2(p.s), M: MN[p.mo - 1], b: MN[p.mo - 1].slice(0, 3), W: DN[x.getUTCDay()], a: DN[x.getUTCDay()].slice(0, 3), '%': '%' };
    return String(fm).replace(/%(.)/g, (a, k) => (k in c ? String(c[k]) : k)); });
  f('str_to_date', (s, fm) => { if (s == null || fm == null) return null; const keys = []; let re = '^';
    for (const part of String(fm).split(/(%.)/)) { if (/^%.$/.test(part)) { const k = part[1]; keys.push(k); re += k === 'Y' ? '(\\d{4})' : k === 'b' ? '([A-Za-z]{3})' : k === 'M' ? '([A-Za-z]+)' : '(\\d{1,2})'; } else re += part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
    const m = new RegExp(re + '$').exec(String(s).trim()); if (!m) return null; const v = { y: 0, mo: 0, d: 0, h: 0, mi: 0, s: 0 }; let time = false;
    keys.forEach((k, i) => { const x = m[i + 1]; if (k === 'Y') v.y = +x; else if (k === 'y') v.y = 2000 + +x; else if (k === 'm' || k === 'c') v.mo = +x; else if (k === 'd' || k === 'e') v.d = +x;
      else if (k === 'b' || k === 'M') v.mo = MN.findIndex(n => n.toLowerCase().startsWith(x.toLowerCase().slice(0, 3))) + 1; else if (k === 'H') { v.h = +x; time = true; } else if (k === 'i') { v.mi = +x; time = true; } else if (k === 's') { v.s = +x; time = true; } });
    const r = `${v.y}-${P2(v.mo)}-${P2(v.d)}`; if (!ymd(r)) return null; return time ? `${r} ${P2(v.h)}:${P2(v.mi)}:${P2(v.s)}` : r; });
  f('timestampdiff', (u, a, b) => { const p = dt(a), q = dt(b); if (!p || !q) return null; u = String(u).toUpperCase(); const ms = toD(q) - toD(p);
    if (u === 'DAY') return Math.trunc(ms / 864e5); if (u === 'HOUR') return Math.trunc(ms / 36e5); if (u === 'MINUTE') return Math.trunc(ms / 6e4); if (u === 'WEEK') return Math.trunc(ms / 6048e5);
    let mo = (q.y - p.y) * 12 + (q.mo - p.mo); const rest = [q.d, q.h, q.mi, q.s] < [p.d, p.h, p.mi, p.s]; const later = ((q.d - p.d) * 864e5 + (q.h - p.h) * 36e5 + (q.mi - p.mi) * 6e4 + (q.s - p.s) * 1e3);
    if (mo > 0 && later < 0) mo--; else if (mo < 0 && later > 0) mo++; return u === 'YEAR' ? Math.trunc(mo / 12) : u === 'QUARTER' ? Math.trunc(mo / 3) : mo; });
  f('week', t => { const p = dt(t); if (!p) return null; const j1 = new Date(Date.UTC(p.y, 0, 1)), doy0 = Math.round((toD({ ...p, h: 0, mi: 0, s: 0 }) - j1) / 864e5), fs = (7 - j1.getUTCDay()) % 7; return doy0 < fs ? 0 : Math.floor((doy0 - fs) / 7) + 1; });
  const tzOff = (z, at) => { z = String(z).trim(); const m = /^([+-])(\d{1,2}):(\d{2})$/.exec(z); if (m) return (m[1] === '-' ? -1 : 1) * (+m[2] * 60 + +m[3]); if (/^(UTC|GMT|SYSTEM)$/i.test(z)) return 0;
    try { const p = new Intl.DateTimeFormat('en-GB', { timeZone: z, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(at).reduce((o, x) => (o[x.type] = x.value, o), {});
      return Math.round((Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute) - Math.floor(at / 6e4) * 6e4) / 6e4); } catch (e) { return null; } };
  f('convert_tz', (t, a, b) => { const p = dt(t); if (!p || a == null || b == null) return null; const local = toD(p); const oa = tzOff(a, local); if (oa == null) return null; const utc = new Date(local - oa * 6e4); const ob = tzOff(b, utc); if (ob == null) return null; return out(new Date(+utc + ob * 6e4), true); });
  f('rand', () => Math.random());
  f('truncate', (x, d) => { if (x == null) return null; const k = Math.pow(10, d || 0); return Math.trunc(x * k) / k; });
}
function addRegex(db) {
  const posix = { digit: '\\d', alpha: '\\p{L}', alnum: '\\p{L}\\p{N}', space: '\\s', upper: '\\p{Lu}', lower: '\\p{Ll}', punct: '\\p{P}', cntrl: '\\p{Cc}' };
  const mk = (pat, mt) => {
    let f = 'i'; mt = mt == null ? '' : String(mt);
    for (const c of mt) { if (c === 'c') f = f.replace('i', ''); if (c === 'i' && !f.includes('i')) f += 'i'; if (c === 'm' && !f.includes('m')) f += 'm'; }
    const src = String(pat).replace(/\[:(\w+):\]/g, (m, n) => posix[n] || m);
    try { return new RegExp(src, f + 'u'); } catch (e) { return new RegExp(src, f); }
  };
  const any = fn => { Object.defineProperty(fn, 'length', { value: -1 }); return fn; };
  const nul = v => v === null || v === undefined;
  const all = (v, re, pos) => [...String(v).slice(pos - 1).matchAll(new RegExp(re.source, re.flags + 'g'))];
  db.create_function('regexp', any((pt, v) => nul(pt) || nul(v) ? null : (mk(pt).test(String(v)) ? 1 : 0)));
  db.create_function('regexp_like', any((v, pt, mt) => nul(pt) || nul(v) ? null : (mk(pt, mt).test(String(v)) ? 1 : 0)));
  db.create_function('regexp_replace', any((v, pt, r, pos = 1, occ = 0, mt) => {
    if (nul(pt) || nul(v)) return null;
    const re = mk(pt, mt), str = String(v), head = str.slice(0, pos - 1); let n = 0;
    return head + str.slice(pos - 1).replace(new RegExp(re.source, re.flags + 'g'), (...m) => { n++; return occ && n !== occ ? m[0] : m[0].replace(re, String(r == null ? '' : r)); });
  }));
  db.create_function('regexp_substr', any((v, pt, pos = 1, occ = 1, mt) => {
    if (nul(pt) || nul(v)) return null; const m = all(v, mk(pt, mt), pos)[occ - 1]; return m ? m[0] : null;
  }));
  db.create_function('regexp_instr', any((v, pt, pos = 1, occ = 1, ret = 0, mt) => {
    if (nul(pt) || nul(v)) return null; const m = all(v, mk(pt, mt), pos)[occ - 1];
    return m ? pos + m.index + (ret ? m[0].length : 0) : 0;
  }));
}
async function freshDb() {
  if (!SQLlib) {
    if (!window.initSqlJs) throw new Error('The SQL engine could not load. Check your connection and reload the page.');
    SQLlib = await initSqlJs({});
  }
  const db = new SQLlib.Database(); addRegex(db); addText(db); db.run(SCHEMA); return db;
}
function mysqlToSite(sql) {
  const ST = "(^|;)((?:\\s|--[^\\n]*\\n|#[^\\n]*\\n)*)";
  const TB = "(SELECT 'shopline' AS table_schema, name AS table_name, CASE type WHEN 'view' THEN 'VIEW' ELSE 'BASE TABLE' END AS table_type FROM sqlite_master WHERE type IN ('table', 'view') AND name NOT LIKE 'sqlite_%')";
  const CO = "(SELECT 'shopline' AS table_schema, m.name AS table_name, p.name AS column_name, p.cid + 1 AS ordinal_position, LOWER(p.type) AS data_type, CASE p.\"notnull\" WHEN 1 THEN 'NO' ELSE 'YES' END AS is_nullable, p.dflt_value AS column_default, CASE WHEN p.pk > 0 THEN 'PRI' ELSE '' END AS column_key FROM sqlite_master m JOIN pragma_table_info(m.name) p WHERE m.type IN ('table', 'view') AND m.name NOT LIKE 'sqlite_%')";
  const DESC = (m, a, b, t) => `${a}${b}SELECT name AS Field, LOWER(type) AS Type, CASE "notnull" WHEN 1 THEN 'NO' ELSE 'YES' END AS "Null", CASE WHEN pk > 0 THEN 'PRI' ELSE '' END AS "Key", dflt_value AS "Default" FROM pragma_table_info('${t}')`;
  sql = sql.replace(/\bCONVERT\(\s*((?:[^(),']|'[^']*'|\([^()]*\))+?)\s*,\s*(SIGNED|UNSIGNED|CHAR|DATE|DATETIME|TIME|DECIMAL(?:\(\s*\d+\s*,\s*\d+\s*\))?)\s*\)/gi, (m, e, t) => `CAST(${e} AS ${t})`)
    .replace(/\bCAST\(\s*((?:[^(),']|'[^']*'|\([^()]*\))+?)\s+AS\s+DECIMAL\(\s*\d+\s*,\s*(\d+)\s*\)\s*\)/gi, (m, e, sc) => `CAST(printf('%.${sc}f', ${e}) AS REAL)`)
    .replace(/\bCAST\(\s*((?:[^(),']|'[^']*'|\([^()]*\))+?)\s+AS\s+(DATE|DATETIME|SIGNED|UNSIGNED)(?:\s+INTEGER)?\s*\)/gi, (m, e, t) => { t = t.toUpperCase(); return t === 'DATE' ? `date(${e})` : t === 'DATETIME' ? `datetime(${e})` : `CAST(round(${e}) AS INTEGER)`; })
    .replace(/\bTRIM\(\s*(BOTH|LEADING|TRAILING)\s+('(?:[^']|'')*')\s+FROM\s+((?:[^()']|'[^']*'|\([^()]*\))+?)\s*\)/gi, (m, w, c, e) => `${({BOTH: 'trim', LEADING: 'ltrim', TRAILING: 'rtrim'})[w.toUpperCase()]}(${e}, ${c})`);
  sql = sql.replace(/GROUP_CONCAT\(\s*(DISTINCT\s+)?((?:[^()']|'[^']*'|\((?:[^()']|'[^']*')*\))+?)(\s+ORDER\s+BY\s+[\w.]+(?:\s+(?:ASC|DESC))?)?(?:\s+SEPARATOR\s+('(?:[^']|'')*'))?\s*\)/gi,
    (m, dist, e, ord, sep) => dist ? (sep ? `replace(group_concat(DISTINCT mysql_str(${e})${ord || ''}), ',', ${sep})` : `group_concat(DISTINCT mysql_str(${e})${ord || ''})`) : `group_concat(mysql_str(${e}), ${sep || "','"}${ord || ''})`);
  sql = sql
    .replace(new RegExp(ST + 'SHOW\\s+(?:FULL\\s+)?TABLES\\b', 'gi'), (m, a, b) => `${a}${b}SELECT name AS Tables_in_shopline FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name`)
    .replace(new RegExp(ST + '(?:DESCRIBE|DESC)\\s+`?(\\w+)`?\\s*(?=;|$)', 'gi'), DESC)
    .replace(new RegExp(ST + 'SHOW\\s+COLUMNS\\s+FROM\\s+`?(\\w+)`?', 'gi'), DESC)
    .replace(new RegExp(ST + 'SHOW\\s+CREATE\\s+TABLE\\s+`?(\\w+)`?', 'gi'), (m, a, b, t) => `${a}${b}SELECT name AS "Table", sql AS "Create Table" FROM sqlite_master WHERE type = 'table' AND name = '${t}'`)
    .replace(new RegExp(ST + 'USE\\s+\\w+\\s*(?=;|$)', 'gi'), (m, a, b) => `${a}${b}SELECT 'shopline' AS database_in_use`)
    .replace(/\bDROP\s+TEMPORARY\s+TABLE\b/gi, 'DROP TABLE')
    .replace(/\bCHAR\(\s*(0x[0-9a-f]+|\d+)\s+USING\s+utf8mb4\s*\)/gi, (m, n) => { let h = BigInt(n).toString(16); if (h.length % 2) h = '0' + h; const bytes = new Uint8Array(h.match(/../g).map(x => parseInt(x, 16))); const cps = Array.from(new TextDecoder().decode(bytes)).map(c => c.codePointAt(0)); return `char(${cps.join(', ')})`; })
    .replace(new RegExp(ST + 'TRUNCATE\\s+(?:TABLE\\s+)?(\\w+)', 'gi'), (m, a, b, t) => `${a}${b}DELETE FROM ${t}`)
    .replace(new RegExp(ST + 'EXPLAIN\\s+(?!QUERY\\b)(?:ANALYZE\\s+)?', 'gi'), (m, a, b) => `${a}${b}EXPLAIN QUERY PLAN `)
    .replace(/\bON\s+DUPLICATE\s+KEY\s+UPDATE\b([^;]*)/gi, (m, rest) => 'ON CONFLICT DO UPDATE SET' + rest.replace(/\bVALUES\(\s*(\w+)\s*\)/gi, 'excluded.$1'))
    .replace(/\binformation_schema\.tables\b/gi, TB)
    .replace(/\binformation_schema\.columns\b/gi, CO);
  const U = '(DAY|WEEK|MONTH|YEAR|HOUR|MINUTE)S?', X = "('[^']*'|[\\w.]+(?:\\([^()]*\\))?)";
  return sql
    .replace(/\bTIMESTAMPDIFF\(\s*(\w+)\s*,/gi, (m, u) => `timestampdiff('${u}',`)
    .replace(new RegExp(`\\b(DATE_ADD|DATE_SUB)\\(\\s*${X}\\s*,\\s*INTERVAL\\s+(-?[\\w.]+)\\s+${U}\\s*\\)`, 'gi'), (m, f, x, n, u) => `mysql_add(${x}, ${/sub/i.test(f) ? '-' : ''}(${n}), '${u}')`)
    .replace(new RegExp(`${X}\\s*([+-])\\s*INTERVAL\\s+([\\w.]+)\\s+${U}\\b`, 'gi'), (m, x, op, n, u) => `mysql_add(${x}, ${op === '-' ? '-' : ''}(${n}), '${u}')`);
}
async function runSql(sql) { const db = await freshDb(); try { return db.exec(mysqlToSite(sql)); } finally { db.close(); } }
function resultTable(res) {
  if (!res.length) return '<div class="msg info">The query ran but returned no rows.</div>';
  const r = res[res.length - 1];
  return `<div class="tbl-wrap"><table class="data"><thead><tr>${r.columns.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${
    r.values.map(row => `<tr>${row.map(v => `<td class="${typeof v === 'number' ? 'num' : ''}">${v === null ? '<span class="muted">NULL</span>' : esc(v)}</td>`).join('')}</tr>`).join('')
  }</tbody></table></div><p class="small muted">${r.values.length} row${r.values.length === 1 ? '' : 's'}</p>`;
}
function sameResult(a, b, ordered) {
  if (!a.length || !b.length) return false;
  const x = a[a.length - 1].values, y = b[b.length - 1].values;
  if (x.length !== y.length || (x[0] || []).length !== (y[0] || []).length) return false;
  const norm = rows => rows.map(r => r.map(v => typeof v === 'number' ? Math.round(v * 100) / 100 : String(v).trim().toLowerCase()).join('|'));
  let nx = norm(x), ny = norm(y);
  if (!ordered) { nx.sort(); ny.sort(); }
  return nx.every((v, i) => v === ny[i]);
}
