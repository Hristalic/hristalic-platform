/* ---------------- Interactive step-by-step visuals (lesson Try it) ----------------
   One engine, many visuals. A lesson turns one on with  visual: '<id>'  in content/<subject>.js (content standard);
   app.js registers every VIS in LESSON_VISUALS and shows it at the top of the Try it step, above the exercise.

   To add a visual, add VIS['<id>'] = {
     title, hint,                         text above the visual
     legend: [{ name, note, c }],         optional colour key (c = c1..c5)
     modes:  [{ key, label }],            optional tabs (e.g. INNER / LEFT); changing tab restarts
     after:  'Now try it yourself',       heading shown between the visual and the exercise
     build(mode) → { intro, lines: [{ n, c, code }], steps: [{ lines: [n…], c, label, count, say, table, note }] }
   }
   lines: the query as written; n = the badge on the line (e.g. run order), c = its colour.
   steps: what each Next step shows. lines = which badges light up; earlier ones show as done.
   Tables: visTable(head, rows, numCols, caption); a row is { c: [cells], out, hl, t: 'c1'..'c5', cur }.
   Colours: c1 blue, c2 amber, c3 green, c4 purple, c5 red (light and dark mode in css/style.css). */
const VIS = {};
const visState = {};
const visNull = '<span class="ro-null">NULL</span>';
const visEur = v => v == null ? visNull : '€' + v;
const visPlural = (x, one, many) => x + ' ' + (x === 1 ? one : many);

function visTable(head, rows, numCols = [], caption = '') {
  return `<div class="ro-tblbox">${caption ? `<b class="small">${caption}</b>` : ''}<div class="tbl-wrap"><table class="data ro-tbl"><thead><tr>${head.map((h, i) => `<th${numCols.includes(i) ? ' class="num"' : ''}>${h}</th>`).join('')}</tr></thead><tbody>
${rows.map(r => `<tr class="${[r.out ? 'ro-out' : '', r.hl ? 'ro-hl' : '', r.t ? 'ro-t ro-' + r.t : '', r.cur ? 'ro-cur' : ''].join(' ').trim()}">${r.c.map((v, i) => `<td${numCols.includes(i) ? ' class="num"' : ''}>${v == null ? visNull : v}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
}

function visHtml(id) {
  const V = VIS[id]; if (!V) return '';
  const s = visState[id] || (visState[id] = { step: 0, mode: V.modes ? V.modes[0].key : null });
  const B = V.build(s.mode), N = B.steps.length, n = Math.min(s.step, N), st = n ? B.steps[n - 1] : null;
  const lit = st ? st.lines || [] : [], seen = new Set(B.steps.slice(0, n).flatMap(x => x.lines || []));
  const legend = V.legend ? `<div class="ro-legend">${V.legend.map(g => `<span class="ro-chip ro-${g.c}${st && st.c === g.c ? ' on' : ''}"><i></i>${g.name}${g.note ? ` <span class="muted">· ${g.note}</span>` : ''}</span>`).join('')}</div>` : '';
  const modes = V.modes ? `<div class="ro-modes" role="group" aria-label="Choose one">${V.modes.map(m => `<button type="button" class="tierbtn${m.key === s.mode ? ' on' : ''}" data-act="vis-mode" data-vis="${id}" data-m="${m.key}" aria-pressed="${m.key === s.mode}">${m.label}</button>`).join('')}</div>` : '';
  const lines = B.lines.map(l => `<li class="ro-${l.c}${lit.includes(l.n) ? ' now' : seen.has(l.n) ? ' done' : ''}"${lit.includes(l.n) ? ' aria-current="step"' : ''}>${l.n != null ? `<span class="ro-num">${l.n}</span>` : '<span class="ro-num ro-blank"></span>'}<code>${esc(l.code)}</code></li>`).join('');
  return `<div class="ro" id="vis-${id}" data-vis="${id}">
  <div class="row" style="justify-content:space-between;gap:8px"><b>${V.title}</b>${V.hint ? `<span class="small muted">${V.hint}</span>` : ''}</div>
  ${modes}${legend}
  <div class="row ro-nav" style="gap:8px">
    <button class="btn ghost" data-act="vis-back" data-vis="${id}"${n > 0 ? '' : ' disabled'}>← Back</button>
    ${n < N ? `<button class="btn" data-act="vis-next" data-vis="${id}">Next step →</button>` : `<button class="btn" data-act="vis-reset" data-vis="${id}">Start over</button>`}
  </div>
  <div class="ro-grid">
    <ol class="ro-code" aria-label="The query">${lines}</ol>
    <div class="ro-out-box" aria-live="polite">${st ? `
      <div class="row" style="justify-content:space-between;gap:8px"><span class="ro-stepname ro-${st.c || 'c1'}">Step ${n} of ${N} · ${st.label}</span>${st.count ? `<span class="pill">${st.count}</span>` : ''}</div>
      <p style="margin:0">${st.say}</p>${st.table || ''}${st.note ? `<p class="small muted" style="margin:0">${st.note}</p>` : ''}`
      : `<p style="margin:0">${B.intro}</p>`}
    </div>
  </div>
</div>`;
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-act^="vis-"]'); if (!b) return;
  const id = b.dataset.vis, V = VIS[id], s = visState[id]; if (!V || !s) return;
  const act = b.dataset.act, N = V.build(s.mode).steps.length;
  if (act === 'vis-mode') { s.mode = b.dataset.m; s.step = Math.min(s.step, V.build(s.mode).steps.length); }
  else s.step = act === 'vis-next' ? Math.min(N, s.step + 1) : act === 'vis-back' ? Math.max(0, s.step - 1) : 0;
  const box = document.getElementById('vis-' + id); if (!box) return;
  box.outerHTML = visHtml(id);
  const nb = act === 'vis-mode' ? document.querySelector(`#vis-${id} [data-act="vis-mode"][data-m="${s.mode}"]`)
    : document.querySelector(`#vis-${id} [data-act="${act === 'vis-back' && s.step > 0 ? 'vis-back' : s.step >= N ? 'vis-reset' : 'vis-next'}"]`);
  if (nb) nb.focus({ preventScroll: true });
});

/* ================= Visuals ================= */

/* SQL › Order of execution. Badge = when the line runs. */
VIS.runorder = {
  title: 'Step through the query', hint: 'The number on each line is when it runs', after: 'Now fix a query yourself',
  legend: [{ name: 'Shape the data', note: 'Steps 1-4', c: 'c1' }, { name: 'Build the output', note: 'Step 5', c: 'c2' }, { name: 'Present it', note: 'Steps 6-7', c: 'c3' }],
  build() {
    const all = ORDERS.map(r => ({ id: r[0], city: r[3], amount: r[5], status: r[6] }));
    const kept = all.filter(r => r.status === 'Delivered'), groups = [];
    kept.forEach(r => { let g = groups.find(x => x.city === r.city); if (!g) groups.push(g = { city: r.city, rows: [] }); g.rows.push(r); });
    groups.forEach(g => { g.sum = g.rows.reduce((s, r) => s + r.amount, 0); });
    const having = groups.filter(g => g.sum > 450), sorted = having.slice().sort((a, b) => b.sum - a.sum);
    const orderRow = r => [r.id, esc(r.city), visEur(r.amount), esc(r.status)];
    return {
      intro: 'You write <b>SELECT</b> first, but the database runs it <b>fifth</b>. Press <b>Next step</b> to watch the query run on the orders table, one clause at a time, and see the table shrink.',
      lines: [
        { n: 5, c: 'c2', code: 'SELECT city, SUM(amount) AS revenue' }, { n: 1, c: 'c1', code: 'FROM orders' },
        { n: 2, c: 'c1', code: "WHERE status = 'Delivered'" }, { n: 3, c: 'c1', code: 'GROUP BY city' },
        { n: 4, c: 'c1', code: 'HAVING SUM(amount) > 450' }, { n: 6, c: 'c3', code: 'ORDER BY revenue DESC' }, { n: 7, c: 'c3', code: 'LIMIT 2;' }],
      steps: [
        { lines: [1], c: 'c1', label: 'Shape the data', count: visPlural(all.length, 'row', 'rows'),
          say: '<b>FROM</b> picks the table. The database starts with every order: nothing is filtered, grouped or calculated yet.',
          table: visTable(['order_id', 'city', 'amount', 'status'], all.map(r => ({ c: orderRow(r) })), [2]), note: 'Only 4 of the 7 columns are shown to keep the table small.' },
        { lines: [2], c: 'c1', label: 'Shape the data', count: visPlural(kept.length, 'row', 'rows'),
          say: `<b>WHERE</b> checks every row and drops the ones that fail the condition. ${all.length - kept.length} orders are not Delivered, so they are crossed out and never reach the next steps.`,
          table: visTable(['order_id', 'city', 'amount', 'status'], all.map(r => ({ out: r.status !== 'Delivered', c: orderRow(r) })), [2]),
          note: 'WHERE works on single rows. Groups and totals do not exist yet, so WHERE cannot use SUM.' },
        { lines: [3], c: 'c1', label: 'Shape the data', count: visPlural(groups.length, 'group', 'groups'),
          say: `<b>GROUP BY</b> puts the ${kept.length} rows into buckets, one bucket per city. From now on the database works with groups, not single orders.`,
          table: visTable(['city', 'orders in the group', 'amounts'], groups.map(g => ({ c: [esc(g.city), g.rows.map(r => r.id).join(', '), g.rows.map(r => visEur(r.amount)).join(' + ')] }))),
          note: 'Each bucket still holds its orders. The totals are worked out when a step asks for them.' },
        { lines: [4], c: 'c1', label: 'Shape the data', count: visPlural(having.length, 'group', 'groups'),
          say: `<b>HAVING</b> checks every group and drops the ones that fail. Now the buckets exist, so it can use the total: ${groups.filter(g => g.sum <= 450).map(g => esc(g.city) + ' has only ' + visEur(g.sum)).join(', ')} and is crossed out.`,
          table: visTable(['city', 'SUM(amount)'], groups.map(g => ({ out: g.sum <= 450, c: [esc(g.city), visEur(g.sum)] })), [1]),
          note: 'HAVING repeats SUM(amount) instead of using the name revenue: in the run order, SELECT has not made that name yet.' },
        { lines: [5], c: 'c2', label: 'Build the output', count: visPlural(having.length, 'row', 'rows'),
          say: '<b>SELECT</b> builds the columns you asked for: the city and the total, now named <code>revenue</code>. Calculations, AS names and window functions all happen here.',
          table: visTable(['city', 'revenue'], having.map(g => ({ c: [esc(g.city), visEur(g.sum)] })), [1]),
          note: 'This is the middle. Everything before it shaped the data; everything after it only presents it.' },
        { lines: [6], c: 'c3', label: 'Present it', count: visPlural(sorted.length, 'row', 'rows'),
          say: '<b>ORDER BY</b> sorts whatever made it this far, biggest revenue first. It can use the name <code>revenue</code>, because SELECT has already run.',
          table: visTable(['city', 'revenue'], sorted.map(g => ({ c: [esc(g.city), visEur(g.sum)] })), [1]), note: 'Sorting never adds or drops rows; it only changes their order.' },
        { lines: [7], c: 'c3', label: 'Present it', count: visPlural(Math.min(2, sorted.length), 'row', 'rows'),
          say: '<b>LIMIT</b> trims the result at the very end and keeps the first 2 rows. This is the final answer: <b>the top 2 cities by delivered revenue</b>.',
          table: visTable(['city', 'revenue'], sorted.map((g, i) => ({ out: i >= 2, hl: i < 2, c: [esc(g.city), visEur(g.sum)] })), [1]),
          note: 'LIMIT runs last, so "top 2" only makes sense after ORDER BY.' }]
    };
  }
};

/* SQL › JOIN types. Same two tiny tables as the lesson text; the tab picks the JOIN type. */
VIS.jointypes = {
  title: 'Step through a JOIN', hint: 'Numbers show the order the database works in', after: 'Now try it on the real tables',
  modes: [{ key: 'INNER', label: 'INNER JOIN' }, { key: 'LEFT', label: 'LEFT JOIN' }, { key: 'RIGHT', label: 'RIGHT JOIN' }, { key: 'FULL', label: 'FULL JOIN' }],
  legend: [{ name: 'Left table c', c: 'c1' }, { name: 'Right table o', c: 'c2' }, { name: 'Match found', c: 'c3' }, { name: 'No match', c: 'c5' }],
  build(mode) {
    const C = [['C01', 'Maria'], ['C02', 'Andrei'], ['C09', 'Nina']];
    const O = [[1001, 'C01', 420], [1002, 'C02', 85], [1005, 'C02', 45], [1013, 'C10', 60]];
    const has = (id, list, k) => list.some(r => r[k] === id);
    const matches = []; C.forEach(c => O.forEach(o => { if (o[1] === c[0]) matches.push([c[0], c[1], o[0], o[2]]); }));
    const lonelyC = C.filter(c => !has(c[0], O, 1)), lonelyO = O.filter(o => !has(o[1], C, 0));
    const keepL = mode === 'LEFT' || mode === 'FULL', keepR = mode === 'RIGHT' || mode === 'FULL';
    const extraL = lonelyC.map(c => [c[0], c[1], null, null]), extraR = lonelyO.map(o => [null, null, o[0], o[2]]);
    const final = [...matches, ...(keepL ? extraL : []), ...(keepR ? extraR : [])];
    const head = ['customer_id', 'name', 'order_id', 'amount'];
    const srcTables = tint => `<div class="ro-two">${visTable(['customer_id', 'name'], C.map(c => ({ t: tint ? (has(c[0], O, 1) ? 'c3' : 'c5') : 'c1', c: [c[0], c[1]] })), [], 'c (customers): left')}${visTable(['order_id', 'customer_id', 'amount'], O.map(o => ({ t: tint ? (has(o[1], C, 0) ? 'c3' : 'c5') : 'c2', c: [o[0], o[1], visEur(o[2])] })), [2], 'o (orders): right')}</div>`;
    const lostWhat = [!keepL && 'Nina (C09) has no order', !keepR && 'order 1013 belongs to C10, who is not in c'].filter(Boolean);
    const keptWhat = [keepL && 'Nina stays from the left table, with NULL in the order columns', keepR && 'order 1013 stays from the right table, with NULL in the customer columns'].filter(Boolean);
    const lonelyRows = [...extraL.map(r => ({ c: r, keep: keepL })), ...extraR.map(r => ({ c: r, keep: keepR }))];
    return {
      intro: `Every JOIN type finds the same matches. They differ in <b>one thing only</b>: what happens to rows that find <b>no partner</b> on the other side. Pick a type above and press <b>Next step</b>.`,
      lines: [
        { n: 3, c: 'c3', code: 'SELECT c.customer_id, c.name, o.order_id, o.amount' },
        { n: 1, c: 'c1', code: 'FROM c' },
        { n: 1, c: 'c2', code: `${mode} JOIN o` },
        { n: 2, c: 'c3', code: '  ON c.customer_id = o.customer_id;' }],
      steps: [
        { lines: [1], c: 'c1', label: 'The two tables', count: `${C.length} + ${O.length} rows`,
          say: `<b>FROM c ${mode} JOIN o</b>: c is written first, so it is the <b>left</b> table; o comes after JOIN, so it is the <b>right</b> table.`,
          table: srcTables(false), note: 'Left and right are only about where you write the table, not about which is bigger.' },
        { lines: [2], c: 'c3', label: 'Match on the key', count: visPlural(matches.length, 'match', 'matches'),
          say: `<b>ON</b> compares customer_id on both sides. Green rows find a partner; red rows find none: Nina (C09) has no orders, and order 1013 points to C10, who is not in c.`,
          table: srcTables(true), note: 'Andrei (C02) matches two orders, so he will appear twice. A JOIN makes one row per matching pair.' },
        { lines: [2], c: 'c3', label: 'Keep the matches', count: visPlural(matches.length, 'row', 'rows'),
          say: `Each matching pair becomes one row with the columns of both tables. <b>Every JOIN type keeps these rows.</b>`,
          table: visTable(head, matches.map(r => ({ t: 'c3', c: [r[0], r[1], r[2], visEur(r[3])] })), [3]) },
        { lines: [1], c: keepL || keepR ? 'c1' : 'c5', label: 'Rows with no partner', count: `${lonelyRows.filter(r => r.keep).length} kept, ${lonelyRows.filter(r => !r.keep).length} dropped`,
          say: `This is where the types differ. <b>${mode} JOIN</b>: ${[...keptWhat, ...lostWhat.map(x => x + ', so it is dropped')].join('; ')}.`,
          table: visTable(head, lonelyRows.map(r => ({ out: !r.keep, t: r.keep ? 'c5' : '', c: [r.c[0], r.c[1], r.c[2], visEur(r.c[3])] })), [3]),
          note: { INNER: 'INNER keeps only rows that match on both sides.', LEFT: 'LEFT keeps every row of the left table.', RIGHT: 'RIGHT keeps every row of the right table. FROM c RIGHT JOIN o gives the same rows as FROM o LEFT JOIN c.', FULL: 'FULL keeps everything from both sides. MySQL has no FULL JOIN: write a LEFT JOIN and a RIGHT JOIN and stack them with UNION.' }[mode] },
        { lines: [3], c: 'c3', label: 'The result', count: visPlural(final.length, 'row', 'rows'),
          say: `<b>SELECT</b> shows the four columns. ${mode} JOIN gives <b>${visPlural(final.length, 'row', 'rows')}</b>. Try the other tabs: INNER 3, LEFT 4, RIGHT 4, FULL 5.`,
          table: visTable(head, final.map(r => ({ t: r[0] == null || r[2] == null ? 'c5' : 'c3', c: [r[0], r[1], r[2], visEur(r[3])] })), [3]),
          note: 'Red rows are the ones only this type keeps; NULL means "no partner on that side".' }]
    };
  }
};

/* SQL › GROUP BY step by step. Rows get a colour per bucket, then each bucket collapses. */
VIS.gbsteps = {
  title: 'Step through GROUP BY', hint: 'Watch rows fall into buckets', after: 'Now try it yourself',
  build() {
    const all = ORDERS.map(r => ({ id: r[0], city: r[3], amount: r[5], status: r[6] }));
    const kept = all.filter(r => r.status === 'Delivered'), cities = [...new Set(kept.map(r => r.city))].sort();
    const tint = city => 'c' + (cities.indexOf(city) % 4 + 1);
    const groups = cities.map(city => { const rows = kept.filter(r => r.city === city); return { city, rows, sum: rows.reduce((s, r) => s + r.amount, 0) }; });
    const sortedKept = kept.slice().sort((a, b) => cities.indexOf(a.city) - cities.indexOf(b.city) || a.id - b.id);
    return {
      intro: '9 delivered orders go in, 4 rows come out. Press <b>Next step</b> to see where every row goes and how each total is worked out.',
      lines: [
        { n: 4, c: 'c2', code: 'SELECT city,' }, { n: 4, c: 'c2', code: '       COUNT(*) AS orders,' }, { n: 4, c: 'c2', code: '       SUM(amount) AS revenue' },
        { n: 1, c: 'c1', code: 'FROM orders' }, { n: 2, c: 'c1', code: "WHERE status = 'Delivered'" }, { n: 3, c: 'c3', code: 'GROUP BY city;' }],
      steps: [
        { lines: [1], c: 'c1', label: 'FROM', count: visPlural(all.length, 'row', 'rows'), say: '<b>FROM</b> takes every order.',
          table: visTable(['order_id', 'city', 'amount', 'status'], all.map(r => ({ c: [r.id, esc(r.city), visEur(r.amount), esc(r.status)] })), [2]) },
        { lines: [2], c: 'c1', label: 'WHERE', count: visPlural(kept.length, 'row', 'rows'),
          say: `<b>WHERE</b> drops the ${all.length - kept.length} orders that are not Delivered, before any bucket exists.`,
          table: visTable(['order_id', 'city', 'amount', 'status'], all.map(r => ({ out: r.status !== 'Delivered', c: [r.id, esc(r.city), visEur(r.amount), esc(r.status)] })), [2]) },
        { lines: [3], c: 'c3', label: 'GROUP BY: into buckets', count: visPlural(groups.length, 'bucket', 'buckets'),
          say: `<b>GROUP BY city</b> gives every different city its own bucket (a colour here) and drops each row into its city's bucket. Nothing is added up yet: all ${kept.length} rows are still there.`,
          table: visTable(['bucket', 'order_id', 'amount'], sortedKept.map(r => ({ t: tint(r.city), c: [esc(r.city), r.id, visEur(r.amount)] })), [2]) },
        { lines: [4], c: 'c2', label: 'Calculate inside each bucket', count: visPlural(groups.length, 'bucket', 'buckets'),
          say: '<b>COUNT(*)</b> counts the rows in each bucket and <b>SUM(amount)</b> adds its amounts. Every bucket is calculated on its own.',
          table: visTable(['bucket', 'COUNT(*)', 'SUM(amount)'], groups.map(g => ({ t: tint(g.city), c: [esc(g.city), `${g.rows.length} rows`, `${g.rows.map(r => r.amount).join(' + ')} = <b>${visEur(g.sum)}</b>`] }))),
          note: 'AVG would be the bucket\'s sum divided by its count: Chisinau 680 ÷ 3.' },
        { lines: [3, 4], c: 'c3', label: 'One row per bucket', count: visPlural(groups.length, 'row', 'rows'),
          say: `Each bucket collapses into <b>one result row</b>. The ${kept.length} rows became ${groups.length}.`,
          table: visTable(['city', 'orders', 'revenue'], groups.map(g => ({ t: tint(g.city), c: [esc(g.city), g.rows.length, visEur(g.sum)] })), [1, 2]),
          note: 'The result has no guaranteed order. Add ORDER BY when the order matters.' }]
    };
  }
};

/* SQL › Window functions. A window moves down the rows; every row stays. */
VIS.window = {
  title: 'Step through a window function', hint: 'Every row stays; a value is added next to it', after: 'Now try it yourself',
  modes: [{ key: 'part', label: 'City total' }, { key: 'run', label: 'Running total' }],
  legend: [{ name: 'Current row', c: 'c2' }, { name: 'Rows in its window', c: 'c1' }],
  build(mode) {
    const run = mode === 'run', col = run ? 'running_total' : 'city_total';
    const rows = ORDERS.filter(r => r[6] === 'Delivered' && (r[3] === 'Balti' || r[3] === 'Chisinau'))
      .map(r => ({ id: r[0], date: r[1], city: r[3], amount: r[5] }))
      .sort((a, b) => a.city.localeCompare(b.city) || a.date.localeCompare(b.date));
    const win = r => rows.filter(x => x.city === r.city && (!run || x.date <= r.date));
    rows.forEach(r => { r.val = win(r).reduce((s, x) => s + x.amount, 0); });
    const head = ['city', 'order_date', 'order_id', 'amount', col];
    const show = (cur, upto) => visTable(head, rows.map((r, i) => ({
      t: cur && r === cur ? 'c2' : cur && win(cur).includes(r) ? 'c1' : '', cur: cur && r === cur,
      c: [esc(r.city), r.date, r.id, visEur(r.amount), i <= upto ? `<b>${visEur(r.val)}</b>` : '<span class="muted">?</span>'] })), [3, 4]);
    const over = run ? 'OVER (PARTITION BY city ORDER BY order_date)' : 'OVER (PARTITION BY city)';
    return {
      intro: run ? '<b>Running total:</b> adding ORDER BY inside OVER makes the window grow one row at a time, so each row adds up its city\'s orders <b>so far</b>. Press <b>Next step</b>.'
        : '<b>City total:</b> PARTITION BY city makes a window of all orders of the same city, and SUM adds them up for every row. Press <b>Next step</b>.',
      lines: [
        { n: null, c: 'c2', code: 'SELECT city, order_date, order_id, amount,' },
        { n: 2, c: 'c2', code: `       SUM(amount) ${over}` },
        { n: null, c: 'c2', code: `         AS ${col}` },
        { n: 1, c: 'c1', code: 'FROM orders' },
        { n: 1, c: 'c1', code: "WHERE status = 'Delivered'" },
        { n: 1, c: 'c1', code: "  AND city IN ('Balti', 'Chisinau');" }],
      steps: [
        { lines: [1], c: 'c1', label: 'The rows', count: visPlural(rows.length, 'row', 'rows'),
          say: `FROM and WHERE run first: ${rows.length} delivered orders from Balti and Chisinau. The window function runs later, in SELECT.`, table: show(null, -1) },
        { lines: [2], c: 'c1', label: 'PARTITION BY: split into windows', count: '2 windows',
          say: `<b>PARTITION BY city</b> splits the rows into one window per city${run ? ', and <b>ORDER BY order_date</b> lines them up by date inside each window' : ''}. Unlike GROUP BY, nothing collapses: all ${rows.length} rows stay.`,
          table: visTable(head, rows.map(r => ({ t: r.city === 'Balti' ? 'c1' : 'c4', c: [esc(r.city), r.date, r.id, visEur(r.amount), '<span class="muted">?</span>'] })), [3, 4]) },
        ...rows.map((r, i) => {
          const w = win(r);
          return { lines: [2], c: 'c2', label: `Row ${i + 1}: order ${r.id}`, count: `window: ${visPlural(w.length, 'row', 'rows')}`,
            say: `For order <b>${r.id}</b> the window is ${run ? `the ${esc(r.city)} orders up to ${r.date}` : `every ${esc(r.city)} order`}: ${w.map(x => x.amount).join(' + ')} = <b>${visEur(r.val)}</b>. The value is written next to this row.`,
            table: show(r, i) };
        }),
        { lines: [2], c: 'c3', label: 'The result', count: `${rows.length} rows in, ${rows.length} out`,
          say: run ? 'Each row shows its city\'s total <b>so far</b>. The last row of each city equals the full city total: Balti 475, Chisinau 680.'
            : 'Every order keeps its own row and shows its city total next to it. Now <code>amount / city_total</code> gives each order\'s share of its city.',
          table: show(null, rows.length), note: 'GROUP BY city would return only 2 rows. A window function returns every row.' }]
    };
  }
};
