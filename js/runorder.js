/* ---------------- Run order stepper (SQL › Order of execution, Try it) ----------------
   Shows one query with every line numbered by when it runs. "Next step" lights up the
   next clause and shows the orders table after that step, so the learner sees it shrink:
   12 rows → 9 rows → 4 groups → 3 groups → 3 rows → sorted → 2 rows.
   The tables are worked out from ORDERS (js/data.js), so they always match the practice data.
   Lessons turn it on with  runOrder: true  in content/sql.js; app.js places runOrderHtml(). */
const RO_GROUPS = {
  shape: { name: 'Shape the data', steps: 'Steps 1-4' },
  build: { name: 'Build the output', steps: 'Step 5' },
  present: { name: 'Present it', steps: 'Steps 6-7' }
};
/* Lines in the order they are written; run = when the database runs them. */
const RO_LINES = [
  { run: 5, g: 'build', code: 'SELECT city, SUM(amount) AS revenue' },
  { run: 1, g: 'shape', code: 'FROM orders' },
  { run: 2, g: 'shape', code: "WHERE status = 'Delivered'" },
  { run: 3, g: 'shape', code: 'GROUP BY city' },
  { run: 4, g: 'shape', code: 'HAVING SUM(amount) > 450' },
  { run: 6, g: 'present', code: 'ORDER BY revenue DESC' },
  { run: 7, g: 'present', code: 'LIMIT 2;' }
];
let roStep = 0;

function roData() {
  const all = ORDERS.map(r => ({ id: r[0], city: r[3], amount: r[5], status: r[6] }));
  const kept = all.filter(r => r.status === 'Delivered');
  const groups = [];
  kept.forEach(r => { let g = groups.find(x => x.city === r.city); if (!g) groups.push(g = { city: r.city, rows: [] }); g.rows.push(r); });
  groups.forEach(g => { g.sum = g.rows.reduce((s, r) => s + r.amount, 0); });
  const having = groups.filter(g => g.sum > 450);
  const sorted = having.slice().sort((a, b) => b.sum - a.sum);
  return { all, kept, groups, having, sorted };
}

function roTable(head, rows, numCols) {
  return `<div class="tbl-wrap"><table class="data ro-tbl"><thead><tr>${head.map((h, i) => `<th${numCols.includes(i) ? ' class="num"' : ''}>${h}</th>`).join('')}</tr></thead><tbody>
${rows.map(r => `<tr${r.out ? ' class="ro-out"' : r.hl ? ' class="ro-hl"' : ''}>${r.c.map((v, i) => `<td${numCols.includes(i) ? ' class="num"' : ''}>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

/* What each step says and shows. */
function roStepView(n) {
  const d = roData(), money = v => '€' + v;
  const plural = (x, one, many) => x + ' ' + (x === 1 ? one : many);
  switch (n) {
    case 1: return {
      count: plural(d.all.length, 'row', 'rows'),
      say: '<b>FROM</b> picks the table. The database starts with every order: nothing is filtered, grouped or calculated yet.',
      table: roTable(['order_id', 'city', 'amount', 'status'], d.all.map(r => ({ c: [r.id, esc(r.city), money(r.amount), esc(r.status)] })), [2]),
      note: 'Only 4 of the 7 columns are shown to keep the table small.'
    };
    case 2: return {
      count: plural(d.kept.length, 'row', 'rows'),
      say: `<b>WHERE</b> checks every row and drops the ones that fail the condition. ${d.all.length - d.kept.length} orders are not Delivered, so they are crossed out and never reach the next steps.`,
      table: roTable(['order_id', 'city', 'amount', 'status'], d.all.map(r => ({ out: r.status !== 'Delivered', c: [r.id, esc(r.city), money(r.amount), esc(r.status)] })), [2]),
      note: 'WHERE works on single rows. Groups and totals do not exist yet, so WHERE cannot use SUM.'
    };
    case 3: return {
      count: plural(d.groups.length, 'group', 'groups'),
      say: `<b>GROUP BY</b> puts the ${d.kept.length} rows into buckets, one bucket per city. From now on the database works with groups, not single orders.`,
      table: roTable(['city', 'orders in the group', 'amounts'], d.groups.map(g => ({ c: [esc(g.city), g.rows.map(r => r.id).join(', '), g.rows.map(r => money(r.amount)).join(' + ')] })), []),
      note: 'Each bucket still holds its orders. The totals are worked out when a step asks for them.'
    };
    case 4: return {
      count: plural(d.having.length, 'group', 'groups'),
      say: `<b>HAVING</b> checks every group and drops the ones that fail. Now the buckets exist, so it can use the total: ${d.groups.filter(g => g.sum <= 450).map(g => esc(g.city) + ' has only ' + money(g.sum)).join(', ')} and is crossed out.`,
      table: roTable(['city', 'SUM(amount)'], d.groups.map(g => ({ out: g.sum <= 450, c: [esc(g.city), money(g.sum)] })), [1]),
      note: 'HAVING repeats SUM(amount) instead of using the name revenue: in the run order, SELECT has not made that name yet.'
    };
    case 5: return {
      count: plural(d.having.length, 'row', 'rows'),
      say: '<b>SELECT</b> builds the columns you asked for: the city and the total, now named <code>revenue</code>. Calculations, AS names and window functions all happen here.',
      table: roTable(['city', 'revenue'], d.having.map(g => ({ c: [esc(g.city), money(g.sum)] })), [1]),
      note: 'This is the middle. Everything before it shaped the data; everything after it only presents it.'
    };
    case 6: return {
      count: plural(d.sorted.length, 'row', 'rows'),
      say: '<b>ORDER BY</b> sorts whatever made it this far, biggest revenue first. It can use the name <code>revenue</code>, because SELECT has already run.',
      table: roTable(['city', 'revenue'], d.sorted.map(g => ({ c: [esc(g.city), money(g.sum)] })), [1]),
      note: 'Sorting never adds or drops rows; it only changes their order.'
    };
    case 7: return {
      count: plural(Math.min(2, d.sorted.length), 'row', 'rows'),
      say: '<b>LIMIT</b> trims the result at the very end and keeps the first 2 rows. This is the final answer: <b>the top 2 cities by delivered revenue</b>.',
      table: roTable(['city', 'revenue'], d.sorted.map((g, i) => ({ out: i >= 2, hl: i < 2, c: [esc(g.city), money(g.sum)] })), [1]),
      note: 'LIMIT runs last, so "top 2" only makes sense after ORDER BY.'
    };
  }
  return null;
}

function runOrderHtml() {
  const n = roStep, v = roStepView(n), cur = RO_LINES.find(l => l.run === n);
  const legend = Object.keys(RO_GROUPS).map(g => `<span class="ro-chip ro-${g}${cur && cur.g === g ? ' on' : ''}"><i></i>${RO_GROUPS[g].name} <span class="muted">· ${RO_GROUPS[g].steps}</span></span>`).join('');
  const lines = RO_LINES.map(l => `<li class="ro-${l.g}${l.run === n ? ' now' : l.run < n ? ' done' : ''}"${l.run === n ? ' aria-current="step"' : ''}><span class="ro-num" title="Runs as step ${l.run}">${l.run}</span><code>${esc(l.code)}</code></li>`).join('');
  return `<div class="ro" id="ro">
  <div class="row" style="justify-content:space-between;gap:8px"><b>Step through the query</b><span class="small muted">The number on each line is when it runs</span></div>
  <div class="ro-legend">${legend}</div>
  <div class="ro-grid">
    <ol class="ro-code" aria-label="The query, in the order it is written">${lines}</ol>
    <div class="ro-out-box" aria-live="polite">${v ? `
      <div class="row" style="justify-content:space-between;gap:8px"><span class="ro-stepname ro-${cur.g}">Step ${n} of 7 · ${esc(RO_GROUPS[cur.g].name)}</span><span class="pill">${v.count}</span></div>
      <p style="margin:0">${v.say}</p>${v.table}<p class="small muted" style="margin:0">${v.note}</p>`
      : `<p style="margin:0">You write <b>SELECT</b> first, but the database runs it <b>fifth</b>. Press <b>Next step</b> to watch the query run on the orders table, one clause at a time, and see the table shrink.</p>`}
    </div>
  </div>
  <div class="row" style="gap:8px">
    ${n > 0 ? '<button class="btn ghost" data-act="ro-back">← Back</button>' : ''}
    ${n < 7 ? `<button class="btn" data-act="ro-next">${n === 0 ? 'Start: step 1' : 'Next step →'}</button>` : '<button class="btn" data-act="ro-reset">Start over</button>'}
  </div>
</div>`;
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-act^="ro-"]'); if (!b) return;
  const act = b.dataset.act;
  roStep = act === 'ro-next' ? Math.min(7, roStep + 1) : act === 'ro-back' ? Math.max(0, roStep - 1) : 0;
  const box = document.getElementById('ro'); if (!box) return;
  box.outerHTML = runOrderHtml();
  const nb = document.querySelector(`#ro [data-act="${roStep === 7 ? 'ro-reset' : act === 'ro-back' && roStep > 0 ? 'ro-back' : 'ro-next'}"]`) || document.querySelector('#ro .btn');
  if (nb) nb.focus({ preventScroll: true });
});
