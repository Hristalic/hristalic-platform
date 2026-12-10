/* ---------- SQL colouring: keywords, functions, tables/columns, text, numbers, comments ---------- */
const HL_KW = new Set(('select from where and or not xor in is null as on join left right full inner outer cross natural using group by order having limit offset top distinct ' +
  'union all intersect except minus case when then else end with recursive insert into values update set delete create table view index drop alter add column modify rename to ' +
  'primary key foreign references between like exists any some asc desc over partition rows range preceding following unbounded current row true false if replace temporary temp ' +
  'procedure begin commit rollback start transaction explain query plan describe desc show tables columns databases use database truncate grant revoke call exec execute declare ' +
  'return returns function trigger constraint unique default check regexp rlike rollup cube grouping sets interval div escape window qualify fetch first next only ' +
  'integer int bigint smallint text real varchar char decimal numeric float double date datetime timestamp time boolean bool signed unsigned json blob auto_increment').split(' '));
const HL_NOTFN = new Set('in exists values as over using on and or not any all some from join select where with into key table unique check references then else when by union except intersect recursive is like between having returns procedure function view index'.split(' '));
function hlSql(src) {
  const re = /(--[^\n]*|#[^\n]*)|(\/\*[\s\S]*?(?:\*\/|$))|('(?:[^'\\]|\\.|'')*'?)|("(?:[^"\\]|\\.)*"?)|(`[^`]*`?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)|([\s\S])/g;
  let out = '', m;
  while ((m = re.exec(src))) {
    const t = esc(m[0]);
    if (m[1] || m[2]) out += `<span class="hl-com">${t}</span>`;
    else if (m[3]) out += `<span class="hl-str">${t}</span>`;
    else if (m[4] || m[5]) out += `<span class="hl-id">${t}</span>`;
    else if (m[6]) out += `<span class="hl-num">${t}</span>`;
    else if (m[7]) {
      const w = m[7].toLowerCase(), nx = /^\s*\(/.test(src.slice(re.lastIndex));
      if (nx && !HL_NOTFN.has(w)) out += `<span class="hl-fn">${t}</span>`;
      else if (HL_KW.has(w)) out += `<span class="hl-kw">${t}</span>`;
      else out += `<span class="hl-id">${t}</span>`;
    } else out += t;
  }
  return out;
}
const HL_LEGEND = '<div class="hl-legend" aria-hidden="true"><span class="hl-kw">Keyword</span><span class="hl-fn">Function</span><span class="hl-id">Table / column</span><span class="hl-str">Text</span><span class="hl-num">Number</span><span class="hl-com">Comment</span></div>';
function hlSync(ta) {
  const layer = ta.previousElementSibling; if (!layer || !layer.classList.contains('hl-layer')) return;
  layer.innerHTML = hlSql(ta.value) + '\n';
  ta.style.height = 'auto'; ta.style.height = Math.max(110, ta.scrollHeight + 2) + 'px';
}
function hlEnhance(root) {
  for (const ta of root.querySelectorAll('textarea.sql:not([data-hl])')) {
    ta.dataset.hl = '1';
    const wrap = document.createElement('div'); wrap.className = 'hl-wrap';
    ta.parentNode.insertBefore(wrap, ta);
    const layer = document.createElement('pre'); layer.className = 'hl-layer'; layer.setAttribute('aria-hidden', 'true');
    wrap.appendChild(layer); wrap.appendChild(ta);
    wrap.insertAdjacentHTML('afterend', HL_LEGEND);
    hlSync(ta);
  }
  for (const pre of root.querySelectorAll('pre.sql-hl:not([data-hl]), code.sql-hl:not([data-hl])')) { pre.dataset.hl = '1'; pre.innerHTML = hlSql(pre.textContent); }
}
document.addEventListener('input', e => { if (e.target.matches && e.target.matches('textarea.sql[data-hl]')) hlSync(e.target); });
window.addEventListener('resize', () => document.querySelectorAll('textarea.sql[data-hl]').forEach(hlSync));
new MutationObserver(() => hlEnhance(document)).observe(document.body, { childList: true, subtree: true });
hlEnhance(document);
