/* ---------------- Sheets: a spreadsheet app on the work laptop (plan B.23, Dec 2026) ----------------
   Workbooks live in P.laptop.books (they sync with the account): { id, name, created, src, sheets: [{ name, cells, dateCols }] }.
   cells maps "A1" to what the learner typed: a number, a text, or a formula that starts with "=".
   Formulas use the practice formula engine (js/excel-engine.js) through XL_BOOK, so every function the Excel lessons
   teach works here. Sources: a blank workbook, the company data (the mail attachment of an Excel task), a saved SQL
   result, the current Database result, or an upload. Ada checks the answer cell of an Excel task. Charts come next. */
const SH_MAX_ROWS = 1000, SH_MAX_COLS = 40, SH_MAX_SHEETS = 8;
const SH = { book: null, sheet: 0, sel: 'A1', msg: '', newOpen: false };
const shBooks = () => (ltS().books = ltS().books || []);
const shBook = () => shBooks().find(b => b.id === SH.book) || null;
const shSplit = ref => { const m = /^([A-Z]{1,3})(\d+)$/.exec(ref); return m ? [+m[2], colNum(m[1])] : [1, 1]; };
const shRef = (r, c) => colName(c) + r;
const shNum = v => typeof v === 'string' && /^\s*-?\d+(\.\d+)?\s*$/.test(v) ? +v : v;

/* ---- calculation ---- */
let shCache = {}, shBusy = new Set();
function shLive(book) {
  const sheets = {};
  book.sheets.forEach(s => {
    const used = shUsed(s);
    const o = {
      name: s.name, dateCols: s.dateCols || [], nrows: Math.max(used[0], 1),
      get: (r, c) => shValue(book, s, shRef(r, c)),
      get head() { return Array.from({ length: used[1] }, (_, i) => o.get(1, i + 1)); },
      get rows() { return Array.from({ length: Math.max(0, used[0] - 1) }, (_, r) => Array.from({ length: used[1] }, (_, i) => o.get(r + 2, i + 1))); }
    };
    sheets[s.name] = o;
  });
  return sheets;
}
function shUsed(s) { let r = 0, c = 0; for (const k in s.cells) { const [rr, cc] = shSplit(k); if (rr > r) r = rr; if (cc > c) c = cc; } return [r, c]; }
/* The value of one cell. Formulas are calculated once per render (cache), and a formula that points back to itself is caught. */
function shValue(book, s, ref) {
  const raw = s.cells[ref];
  if (raw === undefined || raw === null || raw === '') return null;
  if (typeof raw !== 'string' || raw[0] !== '=') return shNum(raw);
  const key = s.name + '!' + ref;
  if (key in shCache) return shCache[key];
  if (shBusy.has(key)) return E('#REF!', 'Circular reference: this formula points back to its own cell.');
  shBusy.add(key);
  const prev = XL_BOOK; XL_BOOK = { sheets: prev && prev.sheets || shLive(book), cur: s.name };
  let v;
  try { v = xlEval(xlParse(raw.slice(1)), null); if (v && v.lambda) v = E('#CALC!', 'A LAMBDA needs its values in brackets.'); if (isArr(v)) v = v.rows[0] ? v.rows[0][0] ?? null : null; }
  catch (e) { v = E(e instanceof XlSyntax ? '#NAME?' : '#VALUE!', e.message); }
  finally { XL_BOOK = prev; shBusy.delete(key); }
  shCache[key] = v; return v;
}
function shCalc(book) { shCache = {}; shBusy = new Set(); XL_BOOK = { sheets: shLive(book), cur: book.sheets[0].name }; }
function shDone() { XL_BOOK = null; }
function shShow(v, s, ref) {
  if (v === null) return '';
  if (isErr(v)) return v.c;
  if (typeof v === 'boolean') return v ? 'TRUE' : 'FALSE';
  if (typeof v === 'number') {
    const c = shSplit(ref)[1] - 1, raw = s.cells[ref];
    if (Number.isInteger(v) && v > 36000 && v < 60000 && ((s.dateCols || []).includes(c) || (typeof raw === 'string' && raw[0] === '=' && xlDateish(raw)))) return serialIso(v);
    return xlGen(v);
  }
  return String(v);
}

/* ---- making workbooks ---- */
function shNew(name, sheets, src) {
  const s = ltS(); if (typeof ltFileCount === 'function' && ltFileCount() >= LT_MAX_FILES) { SH.msg = `<div class="msg bad">You have ${LT_MAX_FILES} files, the limit. Delete one in Files first.</div>`; return null; }
  const b = { id: 'b' + Date.now().toString(36), name: ltFileName(name), created: ltNow(), src: src || 'blank', sheets };
  shBooks().push(b); save(); SH.book = b.id; SH.sheet = 0; SH.sel = 'A1'; SH.msg = ''; SH.newOpen = false; return b;
}
function shFromTable(name, head, rows, dateCols) {
  const cells = {};
  head.slice(0, SH_MAX_COLS).forEach((h, i) => cells[shRef(1, i + 1)] = String(h));
  rows.slice(0, SH_MAX_ROWS - 1).forEach((r, ri) => r.slice(0, SH_MAX_COLS).forEach((v, i) => { if (v !== null && v !== undefined && v !== '') cells[shRef(ri + 2, i + 1)] = typeof v === 'number' ? v : String(v); }));
  return { name: name.slice(0, 31), cells, dateCols: dateCols || [] };
}
const shCompany = () => Object.entries(XL_SHEETS).map(([n, sh]) => shFromTable(n, sh.head, sh.rows, sh.dateCols));
function shOpenData(taskId) {
  const ex = taskId && shBooks().find(b => b.task === taskId);
  if (ex) { SH.book = ex.id; SH.sheet = 0; SH.sel = 'H2'; return ex; }
  const b = shNew('orders_october', shCompany(), 'company'); if (b && taskId) { b.task = taskId; SH.sel = 'H2'; save(); }
  return b;
}

/* ---- view ---- */
function shView() {
  const b = shBook();
  return b ? shBookView(b) : shListView();
}
function shListView() {
  const s = ltS(), books = shBooks(), up = ltUploads();
  const row = b => `<div class="lt-file"><span class="lt-fic">XLS</span><span class="lt-fname"><b>${esc(b.name)}.xlsx</b><small>${b.sheets.length} sheet${b.sheets.length > 1 ? 's' : ''} · ${esc(b.created)}</small></span><span class="lt-facts"><button class="lbtn sm" data-a="sh-open" data-k="${b.id}">Open</button><button class="lbtn sm ghost" data-a="sh-dl" data-k="${b.id}">Excel</button>${ltDelBtn('sh-del', b.id, b.name)}</span></div>`;
  const pick = (a, k, name, meta) => `<button class="lt-pick" data-a="${a}" data-k="${esc(k)}"><b>${name}</b><small>${meta}</small></button>`;
  return `<div class="lt-files sh-list">
    <div class="lt-upbox"><b>Sheets</b><span class="small muted">Your spreadsheets at ${LT_CO}. Formulas work like in Excel. Start from the company data, a saved SQL result, an upload or a blank sheet.</span>
      <button class="lbtn sm" data-a="sh-new-toggle">+ New workbook</button></div>
    ${SH.newOpen ? `<div class="lt-picks sh-new">
      ${pick('sh-new-blank', '', 'Blank workbook', 'An empty sheet')}
      ${pick('sh-new-data', '', 'Company data', 'Orders, Products, Customers and more, the data of the Excel tasks')}
      ${(s.files || []).slice().reverse().map(f => pick('sh-new-saved', f.id, esc(f.name), `${f.rows} rows · saved SQL result`)).join('')}
      ${Object.entries(up).map(([t, d]) => pick('sh-new-up', t, esc(t), `${d.rows.length} rows · from ${esc(d.name)}`)).join('')}
      <button class="lbtn sm ghost" data-a="sh-new-toggle">Cancel</button></div>` : ''}
    <div id="sh-msg">${SH.msg || ''}</div>
    ${ltMeter()}
    <h3>My workbooks</h3>
    ${books.length ? books.slice().reverse().map(row).join('') : '<p class="small muted">No workbooks yet. Press <b>+ New workbook</b>, or open the attachment of an Excel task mail.</p>'}
  </div>`;
}
function shBookView(b) {
  const s = b.sheets[SH.sheet] || b.sheets[0];
  shCalc(b);
  try {
    const used = shUsed(s), [sr, sc] = shSplit(SH.sel);
    const nr = Math.min(SH_MAX_ROWS, Math.max(used[0] + 10, sr + 5, 30)), nc = Math.min(SH_MAX_COLS, Math.max(used[1] + 3, sc + 2, 10));
    const raw = s.cells[SH.sel], v = shValue(b, s, SH.sel);
    const info = isErr(v) ? `<span class="sh-err"><b>${esc(v.c)}</b> ${esc(v.why || XL_ERR_HELP[v.c] || '')}</span>`
      : typeof raw === 'string' && raw[0] === '=' ? `<span class="muted">= ${esc(shShow(v, s, SH.sel))}${shManyNote(b, s, raw)}</span>` : '';
    let grid = `<thead><tr><th class="rh"></th>${Array.from({ length: nc }, (_, i) => `<th class="${i + 1 === sc ? 'on' : ''}">${colName(i + 1)}</th>`).join('')}</tr></thead><tbody>`;
    for (let r = 1; r <= nr; r++) {
      grid += `<tr><td class="rh ${r === sr ? 'on' : ''}">${r}</td>`;
      for (let c = 1; c <= nc; c++) {
        const ref = shRef(r, c), x = s.cells[ref] === undefined ? null : shValue(b, s, ref);
        const cls = [ref === SH.sel ? 'sel' : '', typeof x === 'number' ? 'num' : '', isErr(x) ? 'err' : '', typeof s.cells[ref] === 'string' && s.cells[ref][0] === '=' ? 'fx' : ''].filter(Boolean).join(' ');
        grid += `<td data-a="sh-cell" data-k="${ref}" class="${cls}"${isErr(x) ? ` title="${esc(x.why || XL_ERR_HELP[x.c] || '')}"` : ''}>${esc(shShow(x, s, ref))}</td>`;
      }
      grid += '</tr>';
    }
    grid += '</tbody>';
    return `<div class="sh">
      <div class="sh-bar"><button class="lbtn sm ghost" data-a="sh-list">← Workbooks</button>
        <label class="sr-only" for="sh-name">Workbook name</label><input id="sh-name" class="sh-name" value="${esc(b.name)}" maxlength="40"><span class="small muted">.xlsx · saved</span>
        <span style="flex:1"></span><button class="lbtn sm ghost" data-a="sh-dl" data-k="${b.id}">Download Excel</button></div>
      ${shTaskBar(b)}
      <div class="sh-fx"><span class="sh-ref">${SH.sel}</span><span class="sh-fxi">fx</span><input id="sh-fx" spellcheck="false" autocomplete="off" aria-label="Contents of cell ${SH.sel}" value="${esc(raw === undefined ? '' : String(raw))}" placeholder="Type a value, or a formula like =SUM(E2:E13)"></div>
      <div class="sh-info small">${info}</div>
      <div class="sh-grid" id="sh-grid" tabindex="0" aria-label="Sheet ${esc(s.name)}. Arrow keys move, type to edit, Enter saves."><table class="sh-t">${grid}</table></div>
      <div class="sh-tabs" role="tablist">${b.sheets.map((x, i) => `<button role="tab" aria-selected="${i === SH.sheet}" class="${i === SH.sheet ? 'on' : ''}" data-a="sh-tab" data-k="${i}">${esc(x.name)}</button>`).join('')}${b.sheets.length < SH_MAX_SHEETS ? '<button data-a="sh-add" title="Add a sheet" aria-label="Add a sheet">+</button>' : ''}</div>
      <div id="sh-msg">${SH.msg || ''}</div>
    </div>`;
  } finally { shDone(); }
}
function shManyNote(b, s, raw) {
  let v; const prev = XL_BOOK; XL_BOOK = { sheets: prev.sheets, cur: s.name };
  try { v = xlEval(xlParse(raw.slice(1)), null); } catch (e) { v = null; } finally { XL_BOOK = prev; }
  return isArr(v) && (v.h > 1 || v.w > 1) ? ` · this formula returns ${v.h * v.w} values; the cell shows the first one. For one number, wrap it in SUM, COUNT or another function.` : '';
}
/* Excel tasks in progress that can be answered in a cell of this workbook. */
function shTasks() {
  const out = [];
  for (const r of ROLES) {
    const taken = (P.jobs && r.id && P.jobs[r.id] && P.jobs[r.id].taken) || {};
    for (const id in taken) { const ref = taskRef(id); if (!ref || P.tasks[id]) continue; const tk = TRACKS[ref[0]].tasks[ref[1]]; if (ref[0] === 'excel' && typeof tk.expect === 'number') out.push(tk); }
  }
  return out;
}
function shTaskBar(b) {
  const list = shTasks(); if (!list.length) return '';
  const cur = list.find(t => t.id === (SH.task || b.task)) || list[0];
  return `<div class="sh-task"><img src="${LT_ADA}" alt=""><label for="sh-task" class="small">Answer for</label><select id="sh-task" class="numans">${list.map(t => `<option value="${t.id}" ${t.id === cur.id ? 'selected' : ''}>${esc(t.title)} (${esc(String(t.from).split(' ')[0])})</option>`).join('')}</select>
    <button class="lbtn sm gold" data-a="sh-check">Ada, check cell ${SH.sel}</button></div>`;
}

/* ---- actions ---- */
function shCommit(val) {
  const b = shBook(); if (!b) return; const s = b.sheets[SH.sheet];
  val = String(val);
  if (val.trim() === '') delete s.cells[SH.sel]; else s.cells[SH.sel] = val[0] === '=' ? val.trim() : /^\s*-?\d+(\.\d+)?\s*$/.test(val) ? +val : val;
  save();
}
function shMove(dr, dc) { const [r, c] = shSplit(SH.sel); SH.sel = shRef(Math.max(1, Math.min(SH_MAX_ROWS, r + dr)), Math.max(1, Math.min(SH_MAX_COLS, c + dc))); }
async function shAct(a, k) {
  const s = ltS(), b = shBook();
  SH.msg = '';
  if (a === 'sh-list') { SH.book = null; }
  else if (a === 'sh-open') { SH.book = k; SH.sheet = 0; SH.sel = 'A1'; LT.app = 'sheets'; LT.taskOpen = null; LT.tip = null; }
  else if (a === 'sh-new-toggle') SH.newOpen = !SH.newOpen;
  else if (a === 'sh-new-blank') shNew('Book' + (shBooks().length + 1), [{ name: 'Sheet1', cells: {}, dateCols: [] }], 'blank');
  else if (a === 'sh-new-data') shOpenData(null);
  else if (a === 'sh-new-saved') { const f = (s.files || []).find(x => x.id === k); if (f) { try { const r = ltLast(await ltRunSql(f.sql)); shNew(f.name, [shFromTable(f.name, r.columns, r.values)], 'sql'); } catch (e) { SH.msg = `<div class="msg bad">${esc(e.message)}</div>`; } } }
  else if (a === 'sh-new-up') { const d = ltUploads()[k]; if (d) shNew(k, [shFromTable(k, d.cols, d.rows)], 'upload'); }
  else if (a === 'sh-from-db') { const r = ltLast(LT.res); if (r.columns.length) { const el = document.getElementById('lt-fname'), nm = ltFileName(el && el.value); if (shNew(nm, [shFromTable(nm, r.columns, r.values)], 'sql')) { LT.app = 'sheets'; LT.tip = s.tips.sheets ? null : LT_TIPS.sheets; s.tips.sheets = 1; } else { LT.dlmsg = SH.msg; SH.msg = ''; } } }
  else if (a === 'sh-att') { if (shOpenData(k)) { LT.app = 'sheets'; LT.taskOpen = null; LT.tip = s.tips.sheets ? 'The attachment is open. Click an empty cell, write your formula, and press <b>Ada, check</b> when it looks right.' : LT_TIPS.sheets; s.tips.sheets = 1; save(); } }
  else if (a === 'sh-del') { LT.confirmDel = null; s.books = shBooks().filter(x => x.id !== k); if (SH.book === k) SH.book = null; save(); }
  else if (a === 'sh-dl') { const bk = shBooks().find(x => x.id === k); if (bk) { const out = { innerHTML: '' }; await offerDownload(bk.name + '.xlsx', shXlsx(bk), out); if (LT.app === 'files') LT.flash = out.innerHTML; else SH.msg = out.innerHTML; } }
  else if (a === 'sh-tab') { SH.sheet = +k; SH.sel = 'A1'; }
  else if (a === 'sh-add' && b) { let n = b.sheets.length + 1; while (b.sheets.some(x => x.name === 'Sheet' + n)) n++; b.sheets.push({ name: 'Sheet' + n, cells: {}, dateCols: [] }); SH.sheet = b.sheets.length - 1; SH.sel = 'A1'; save(); }
  else if (a === 'sh-cell') { SH.sel = k; LT.focus = matchMedia('(pointer: coarse)').matches ? '#sh-fx' : '#sh-grid'; }
  else if (a === 'sh-check' && b) shCheck(b);
  else if (a === 'sh-mail') { LT.app = 'mail'; LT.folder = 'in'; LT.mail = k; s.read[k] = 1; LT.tip = null; save(); }
  ltRender();
}
function shCheck(b) {
  const sel = document.getElementById('sh-task'), id = sel ? sel.value : null, ref = id && taskRef(id); if (!ref) return;
  const tk = TRACKS[ref[0]].tasks[ref[1]], s = b.sheets[SH.sheet], raw = s.cells[SH.sel], first = String(tk.from).split(' ')[0];
  SH.task = id;
  const ada = (cls, m) => { SH.msg = `<div class="sh-ada msg ${cls}"><img src="${LT_ADA}" alt=""><span><b>Ada:</b> ${m}</span></div>`; };
  if (raw === undefined) return ada('info', `Cell ${SH.sel} is empty. Click the cell with your answer first.`);
  if (typeof raw !== 'string' || raw[0] !== '=') { lpRecord('task', id, 'excel', tk.level || 'Junior', false); jobOnCheck(id, false); return ada('bad', `${SH.sel} holds a typed number. ${esc(first)} needs a <b>formula</b>, so the number updates when the data changes next month.`); }
  shCalc(b); let v; try { v = shValue(b, s, SH.sel); } finally { shDone(); }
  let n; try { n = xlNumber(v); } catch (e) { lpRecord('task', id, 'excel', tk.level || 'Junior', false); jobOnCheck(id, false); return ada('bad', esc(e.message)); }
  const ok = Math.abs(n - tk.expect) < (tk.tol || 0.005);
  lpRecord('task', id, 'excel', tk.level || 'Junior', ok);
  if (ok) {
    P.tasks[id] = true; const [, x] = jobRec(id); if (x) x.sheet = { book: b.name, cell: s.name + '!' + SH.sel, formula: raw };
    save(); jobOnCheck(id, true);
    ada('ok', `${tk.okMsg ? esc(tk.okMsg) : `Correct! ${fmtNum(n)}.`} I sent your workbook to ${esc(first)}. <button class="lbtn sm ghost" data-a="sh-mail" data-k="jobok-${id}">Read the reply</button>`);
    LT.tip = `Task complete! 🎉 ${esc(first)} replied by mail. Open the reply to see my feedback and rate the task.`;
  } else { jobOnCheck(id, false); ada('bad', `Your formula gives ${fmtNum(n)}. ${tk.badHint ? esc(tk.badHint) : 'That is not the number yet. Read the mail again and check every condition.'}`); }
}

/* ---- keyboard: arrows move, typing starts editing, Enter saves and moves down, Esc cancels ---- */
const shOn = () => LT.app === 'sheets' && !!shBook() && document.getElementById('sh-grid');
document.addEventListener('keydown', e => {
  if (!shOn()) return;
  const t = e.target;
  if (t.id === 'sh-fx') {
    if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); shCommit(t.value); shMove(e.key === 'Tab' ? 0 : e.shiftKey ? -1 : 1, e.key === 'Tab' ? (e.shiftKey ? -1 : 1) : 0); LT.focus = '#sh-grid'; ltRender(); }
    else if (e.key === 'Escape') { e.preventDefault(); LT.focus = '#sh-grid'; ltRender(); }
    return;
  }
  if (t.id !== 'sh-grid' && t !== document.body) return;
  const mv = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1], Enter: [1, 0], Tab: [0, e.shiftKey ? -1 : 1] }[e.key];
  if (mv) { e.preventDefault(); shMove(...mv); LT.focus = '#sh-grid'; ltRender(); shScroll(); return; }
  if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); shCommit(''); LT.focus = '#sh-grid'; ltRender(); return; }
  if (e.key === 'F2') { e.preventDefault(); const fx = document.getElementById('sh-fx'); fx.focus(); fx.setSelectionRange(fx.value.length, fx.value.length); return; }
  if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); const fx = document.getElementById('sh-fx'); fx.value = e.key; fx.focus(); }
});
function shScroll() { const c = document.querySelector('#sh-grid td.sel'); if (c) c.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
/* While a formula is being typed, clicking a cell adds its address to the formula (like in Excel). */
document.addEventListener('mousedown', e => {
  const td = e.target.closest && e.target.closest('#sh-grid td[data-k]'), fx = document.getElementById('sh-fx');
  if (!td || !fx || document.activeElement !== fx || !fx.value.startsWith('=') || !/[=(,+\-*/^&<>:]\s*$/.test(fx.value.slice(0, fx.selectionStart))) return;
  e.preventDefault(); e.stopPropagation();
  const p = fx.selectionStart, ref = td.dataset.k; fx.value = fx.value.slice(0, p) + ref + fx.value.slice(fx.selectionEnd); fx.setSelectionRange(p + ref.length, p + ref.length);
}, true);
document.addEventListener('click', e => { const td = e.target.closest && e.target.closest('#sh-grid td[data-k]'); if (td && document.activeElement && document.activeElement.id === 'sh-fx' && document.activeElement.value.startsWith('=')) e.stopImmediatePropagation(); }, true);
document.addEventListener('dblclick', e => { const td = e.target.closest && e.target.closest('#sh-grid td[data-k]'); if (!td) return; const fx = document.getElementById('sh-fx'); if (fx) { fx.focus(); fx.setSelectionRange(fx.value.length, fx.value.length); } });
document.addEventListener('change', e => { if (e.target.id === 'sh-name') { const b = shBook(); if (b) { b.name = ltFileName(e.target.value); save(); } } if (e.target.id === 'sh-task') SH.task = e.target.value; });

/* ---- download as a real .xlsx: values AND formulas, one sheet per tab, dates as dates ---- */
function shXlsx(b) {
  const x = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '');
  shCalc(b);
  const sheetXml = s => {
    const byRow = {};
    for (const ref in s.cells) { const [r] = shSplit(ref); (byRow[r] = byRow[r] || []).push(ref); }
    const rows = Object.keys(byRow).map(Number).sort((a, c) => a - c).map(r => `<row r="${r}">${byRow[r].sort((a, c) => shSplit(a)[1] - shSplit(c)[1]).map(ref => {
      const raw = s.cells[ref], col = shSplit(ref)[1] - 1, date = (s.dateCols || []).includes(col) && r > 1;
      if (typeof raw === 'string' && raw[0] === '=') {
        const v = shValue(b, s, ref), cached = typeof v === 'number' ? `<v>${v}</v>` : typeof v === 'boolean' ? `<v>${v ? 1 : 0}</v>` : '';
        return `<c r="${ref}"${typeof v === 'string' ? ' t="str"' : typeof v === 'boolean' ? ' t="b"' : ''}${xlDateish(raw) && typeof v === 'number' ? ' s="2"' : ''}><f>${x(raw.slice(1))}</f>${typeof v === 'string' ? `<v>${x(v)}</v>` : cached}</c>`;
      }
      const v = shNum(raw);
      return typeof v === 'number' ? `<c r="${ref}"${date ? ' s="2"' : ''}><v>${v}</v></c>` : `<c r="${ref}" t="inlineStr"${r === 1 ? ' s="1"' : ''}><is><t xml:space="preserve">${x(v)}</t></is></c>`;
    }).join('')}</row>`).join('');
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>${rows}</sheetData></worksheet>`;
  };
  try {
    const n = b.sheets.length, safe = nm => x(nm.slice(0, 31).replace(/[\\/?*[\]:]/g, ' '));
    return new Blob([zipStore([
      ['[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>${b.sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`],
      ['_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
      ['xl/workbook.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${b.sheets.map((s, i) => `<sheet name="${safe(s.name)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets><calcPr fullCalcOnLoad="1"/></workbook>`],
      ['xl/_rels/workbook.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${b.sheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('')}<Relationship Id="rId${n + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
      ['xl/styles.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="3"><xf/><xf fontId="1" applyFont="1"/><xf numFmtId="14" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'],
      ...b.sheets.map((s, i) => [`xl/worksheets/sheet${i + 1}.xml`, sheetXml(s)])
    ])], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  } finally { shDone(); }
}
