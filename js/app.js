/* Hristalic: pages (views), level check, lessons, admin, router and actions. */
/* ---------------- SQL drills (interview-style, rewritten for Hristalic Corporation) ---------------- */
const DRILLS = [
  { id: 'd01', topic: 'Filtering & aggregation', q: 'List the employees who earn more than the company\'s average salary. Show name and salary.',
    tip: 'Compare each salary with a subquery that returns one number.', sol: `SELECT name, salary\nFROM employees\nWHERE salary > (SELECT AVG(salary) FROM employees);` },
  { id: 'd02', topic: 'Filtering & aggregation', q: 'How many employees work in each department? Show department and the count.',
    tip: 'COUNT(*) with GROUP BY.', sol: `SELECT department, COUNT(*) AS staff\nFROM employees\nGROUP BY department;` },
  { id: 'd03', topic: 'GROUP BY & HAVING', q: 'Which departments have an average salary above 3,000? Show department and average salary.',
    tip: 'Filter on an aggregate with HAVING, not WHERE.', sol: `SELECT department, AVG(salary) AS avg_salary\nFROM employees\nGROUP BY department\nHAVING AVG(salary) > 3000;` },
  { id: 'd04', topic: 'GROUP BY & HAVING', q: 'Which customers placed orders on at least 2 different days? Show customer_id and the number of days.',
    tip: 'COUNT(DISTINCT order_date) counts days, not orders.', sol: `SELECT customer_id, COUNT(DISTINCT order_date) AS order_days\nFROM orders\nGROUP BY customer_id\nHAVING COUNT(DISTINCT order_date) >= 2;` },
  { id: 'd05', topic: 'Joins', q: 'Show every employee next to their manager\'s name. The CEO has no manager but must still appear (with NULL).',
    tip: 'Join the employees table to itself. Which join keeps rows without a match?', sol: `SELECT e.name AS employee, m.name AS manager\nFROM employees e\nLEFT JOIN employees m ON e.manager_id = m.emp_id;` },
  { id: 'd06', topic: 'Joins', q: 'Revenue per product category from order_items (qty × unit_price), counting all orders. Show category and revenue.',
    tip: 'order_items has the quantities; products has the category.', sol: `SELECT p.category, SUM(oi.qty * oi.unit_price) AS revenue\nFROM order_items oi\nJOIN products p ON p.product_id = oi.product_id\nGROUP BY p.category;` },
  { id: 'd07', topic: 'Subqueries & NOT EXISTS', q: 'Which products have never been sold? Show the product name.',
    tip: 'Look for products with no row in order_items: NOT EXISTS or LEFT JOIN … IS NULL.', sol: `SELECT p.name\nFROM products p\nWHERE NOT EXISTS (SELECT 1 FROM order_items oi WHERE oi.product_id = p.product_id);` },
  { id: 'd08', topic: 'Subqueries & NOT EXISTS', q: 'Which customers have never had a Delivered order? Show the customer name.',
    tip: 'Customers can have orders that were all returned or cancelled.', sol: `SELECT c.name\nFROM customers c\nWHERE NOT EXISTS (\n  SELECT 1 FROM orders o\n  WHERE o.customer_id = c.customer_id AND o.status = 'Delivered'\n);` },
  { id: 'd09', topic: 'Ranking & Nth value', q: 'What is the second highest salary at Hristalic Corporation? Two people with the same salary count as one value. Return one number.',
    tip: 'The highest salary below the maximum. Or DENSE_RANK() = 2.', sol: `SELECT MAX(salary) AS second_highest\nFROM employees\nWHERE salary < (SELECT MAX(salary) FROM employees);` },
  { id: 'd10', topic: 'Ranking & Nth value', q: 'Top 2 salaries in each department. Show department, name and salary. If two people tie, show both.',
    tip: 'DENSE_RANK() OVER (PARTITION BY … ORDER BY … DESC), then keep rank <= 2.', sol: `SELECT department, name, salary\nFROM (\n  SELECT department, name, salary,\n         DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS rnk\n  FROM employees\n) ranked\nWHERE rnk <= 2;` },
  { id: 'd11', topic: 'Duplicates & ties', q: 'Which salaries are paid to more than one employee? Show salary and how many people get it.',
    tip: 'Group by the value and keep groups bigger than 1.', sol: `SELECT salary, COUNT(*) AS people\nFROM employees\nGROUP BY salary\nHAVING COUNT(*) > 1;` },
  { id: 'd12', topic: 'Duplicates & ties', q: 'List the employees who share their exact salary with at least one colleague. Show name and salary.',
    tip: 'Self-join on salary, but not with yourself.', sol: `SELECT DISTINCT e1.name, e1.salary\nFROM employees e1\nJOIN employees e2 ON e1.salary = e2.salary AND e1.emp_id <> e2.emp_id;` },
  { id: 'd13', topic: 'Window functions', q: 'Running total of delivered revenue by date. Show order_date, amount and running_total, oldest first.',
    tip: 'SUM(amount) OVER (ORDER BY order_date).', ordered: true, sol: `SELECT order_date, amount,\n       SUM(amount) OVER (ORDER BY order_date) AS running_total\nFROM orders\nWHERE status = 'Delivered'\nORDER BY order_date;` },
  { id: 'd14', topic: 'Window functions', q: 'Show each employee\'s name, department, salary and the average salary of their department, on the same row.',
    tip: 'AVG(salary) OVER (PARTITION BY department) keeps every row.', sol: `SELECT name, department, salary,\n       AVG(salary) OVER (PARTITION BY department) AS dept_avg\nFROM employees;` },
  { id: 'd15', topic: 'Dates', q: 'Which employees were hired in 2024 or later? Show name and hire_date.',
    tip: 'YEAR(hire_date) returns the year as a number.', sol: `SELECT name, hire_date\nFROM employees\nWHERE YEAR(hire_date) >= 2024;` },
  { id: 'd16', topic: 'Dates', q: 'For customers with more than one order, how many days passed between their first and last order? Show customer_id and days.',
    tip: 'DATEDIFF(MAX(order_date), MIN(order_date)).', sol: `SELECT customer_id,\n       DATEDIFF(MAX(order_date), MIN(order_date)) AS days\nFROM orders\nGROUP BY customer_id\nHAVING COUNT(*) > 1;` },
  { id: 'd17', topic: 'CTEs, median & mode', q: 'What is the median order amount across all 12 orders? Return one number. (MySQL has no MEDIAN function.)',
    tip: 'Number the sorted rows in a CTE, then average the middle one or two.', sol: `WITH ranked AS (\n  SELECT amount,\n         ROW_NUMBER() OVER (ORDER BY amount) AS rn,\n         COUNT(*) OVER () AS n\n  FROM orders\n)\nSELECT AVG(amount) AS median\nFROM ranked\nWHERE rn IN ((n + 1) / 2, (n + 2) / 2);` },
  { id: 'd18', topic: 'CTEs, median & mode', q: 'Which category appears most often in orders (the mode)? Show category and number of orders.',
    tip: 'Count per category, sort, keep the top one.', sol: `SELECT category, COUNT(*) AS orders\nFROM orders\nGROUP BY category\nORDER BY orders DESC\nLIMIT 1;` },
  { id: 'd19', topic: 'Strings & pivot', q: 'Show each customer\'s first name only (the text before the space).',
    tip: 'SUBSTR(text, start, length) with INSTR(text, \' \').', sol: `SELECT SUBSTR(name, 1, INSTR(name, ' ') - 1) AS first_name\nFROM customers;` },
  { id: 'd20', topic: 'Strings & pivot', q: 'Delivered revenue per city, with one column per category: city, electronics, home, fashion. Show 0 where there were no sales.',
    tip: 'SUM(CASE WHEN category = … THEN amount ELSE 0 END) for each column.', sol: `SELECT city,\n  SUM(CASE WHEN category = 'Electronics' THEN amount ELSE 0 END) AS electronics,\n  SUM(CASE WHEN category = 'Home' THEN amount ELSE 0 END) AS home,\n  SUM(CASE WHEN category = 'Fashion' THEN amount ELSE 0 END) AS fashion\nFROM orders\nWHERE status = 'Delivered'\nGROUP BY city;` }
];
const DRILL_TOPICS = [...new Set(DRILLS.map(d => d.topic))];
let drillTopic = DRILL_TOPICS[0];
function drillList() {
  return DRILLS.filter(d => d.topic === drillTopic).map(d => `<div class="card" data-drill="${d.id}">
  <div class="row" style="justify-content:space-between"><span class="eyebrow">${esc(d.topic)}</span>${P.drills[d.id] ? '<span class="pill ok">Solved</span>' : ''}</div>
  <b>${esc(d.q)}</b>
  <textarea class="sql" id="dr-${d.id}" spellcheck="false" aria-label="Your query">SELECT </textarea>
  <div class="row"><button class="btn ghost" data-act="run-sql" data-src="dr-${d.id}" data-out="dro-${d.id}">Run</button><button class="btn" data-act="check-drill" data-id="${d.id}">Check</button>
    <details><summary>Tip</summary><span class="small">${esc(d.tip)}</span></details></div>
  <div id="dro-${d.id}" aria-live="polite"></div>
  <details ${P.drills[d.id] ? '' : 'hidden'} id="drs-${d.id}"><summary>Model solution</summary><pre class="code sql-hl">${esc(d.sol)}</pre></details>
  <button class="link-btn small" data-act="show-drill" data-id="${d.id}" style="align-self:flex-start">Give up and show the solution</button>
</div>`).join('');
}
function drillSection() {
  const done = DRILLS.filter(d => P.drills[d.id]).length;
  return `<section class="stack" style="--tc:var(--sql)">
  <div class="row" style="justify-content:space-between"><div class="stack" style="gap:4px"><h2>SQL drills</h2><p class="muted">Interview-style questions on Hristalic Corporation's tables, grouped by topic. Column names don't matter; the columns and rows must.</p></div><span class="pill">${done} of ${DRILLS.length} solved</span></div>
  <div class="row"><label for="drill-topic" class="small"><b>Topic</b></label>
    <select id="drill-topic" class="numans" style="width:auto">${DRILL_TOPICS.map(tp => `<option ${tp === drillTopic ? 'selected' : ''}>${esc(tp)}</option>`).join('')}</select></div>
  <div class="grid2" id="drills">${drillList()}</div>
</section>`;
}

/* ---------------- Views ---------------- */
function subFromHash() { const q = (location.hash || '').slice(1).split('-'); const t = TRACKS[q[0]]; const n = +q[2]; return t && q[1] === 'theory' && n >= 1 && n <= t.lessons.length ? { type: 'lesson', i: n - 1 } : null; }
let view = { sub: subFromHash() }; // in-page sub-view: {type:'lesson'|'test', ...}

const CATS = {
  foundations: { name: 'Foundations', was: 'University', color: 'var(--math)', icon: 'Σ',
    blurb: 'The university subjects behind an analyst\'s work.',
    items: ['datathink', 'workplace', 'dataviz', 'privacy', 'dataeng', 'math', 'economics', 'finance', 'acct', 'marketing', 'management'], soon: [] },
  tools: { name: 'Tools', was: 'Tool', color: 'var(--sql)', icon: '{ }',
    blurb: 'Software for working with data, from first formula to dashboards and code. If you need a starting point, look at the suggested study paths in Jobs.',
    items: ['excel', 'vba', 'sql', 'sqleng', 'bigquery', 'ga4', 'looker', 'pybasics', 'python', 'powerbi', 'tableau', 'git'], soon: [] },
  jobs: { name: 'Job simulator', was: 'Job', color: 'var(--excel)', icon: '✉',
    blurb: 'Real-looking requests from managers, grouped by the job you want.',
    groups: [
      { name: 'Analytics tasks', ks: ['datathink', 'workplace', 'dataviz', 'privacy', 'sql', 'excel', 'vba', 'math'], soon: [['Data analyst onboarding week', 'Five connected tasks from your first week.']] },
      { name: 'Python, BI & data engineering tasks', ks: ['looker', 'pybasics', 'python', 'powerbi', 'tableau', 'dataeng'], soon: [] },
      { name: 'Finance & marketing tasks', ks: ['finance', 'acct', 'marketing'], soon: [] },
      { name: 'Economics tasks', ks: ['micro', 'macro', 'bizecon'], soon: [] },
      { name: 'Management tasks', ks: ['management'], soon: [['Run a sprint planning', 'Split a quarter\'s requests into two-week sprints.'], ['Handle a stakeholder conflict', 'Two managers want opposite things from your report.']] }
    ], soon: [] }
};
const GROUPS = {
  economics: { name: 'Economics', color: 'var(--econ)', tag: 't-econ', items: ['micro', 'macro', 'bizecon'],
    intro: 'Economics in three parts: how markets and firms work (micro), how the whole economy moves (macro) and how a business makes money (business economics).' }
};

/* A task ID -> [subject, index] in that subject's task list (null if unknown). */
const taskRef = id => { id = newId(id); for (const k in TRACKS) { const i = (TRACKS[k].tasks || []).findIndex(x => x.id === id); if (i >= 0) return [k, i]; } return null; };
/* Jobs: each job role lists its tasks by task ID (docs/content-structure.md). A task can belong to several roles. */
const ROLES = [
  { id: 'data-analyst', status: 'live', name: 'Data analyst', color: 'var(--sql)', what: 'Answers business questions with data: pulls numbers, checks them and explains what they mean.',
    expect: ['Turn a vague request into a clear metric, filter and period', 'Write SQL and Excel formulas without help for everyday questions', 'Check totals before sending, and say what you excluded', 'Explain the result in two sentences a manager can act on'],
    required: ['datathink', 'excel', 'sql'], recommended: ['math', 'python', 'dataviz', 'workplace', 'privacy', 'looker'], tasks: ['datathink-t1', 'workplace-t1', 'sql-t1', 'excel-t1', 'excel-t2', 'excel-t3', 'math-t1', 'git-t1', 'pybasics-t1'] },
  { id: 'bi-analyst', name: 'BI and reporting analyst', color: 'var(--lks)', what: 'Builds the dashboards and recurring reports that teams open every week.',
    expect: ['Design KPI tiles that match the business definitions', 'Compute ratios correctly at every level (ratio of sums)', 'Keep dashboards fast, tidy and refreshed on schedule', 'Know at least one of Looker Studio, Power BI or Tableau well'],
    required: ['datathink', 'dataviz', 'excel', 'sql', 'looker', 'powerbi', 'tableau'], recommended: [], tasks: ['dataviz-t1', 'dataviz-t2', 'dataviz-t3', 'looker-t1', 'powerbi-t1', 'tableau-t1', 'python-t1', 'vba-t2'] },
  { id: 'marketing-analyst', name: 'Marketing analyst', color: 'var(--mkt)', what: 'Measures campaigns, channels and customer loyalty, and tells marketing where the money works.',
    expect: ['Calculate CAC, ROAS, conversion and retention without mistakes', 'Compare campaign results with margin, not only revenue', 'Segment customers and follow them over time', 'Pull campaign and customer data with SQL'],
    required: ['datathink', 'dataviz', 'privacy', 'marketing', 'excel', 'sql', 'ga4', 'bigquery', 'looker'], recommended: [], tasks: ['privacy-t1', 'marketing-t1', 'marketing-t2', 'marketing-t3', 'ga4-t1', 'sql-t2'] },
  { id: 'operations-analyst', name: 'Operations and inventory analyst', color: 'var(--mgmt)', what: 'Keeps products in stock, stores running and deadlines realistic.',
    expect: ['Track stock availability and estimate lost sales', 'Spot slow and fast movers in the product range', 'Plan timelines and flag risks early', 'Turn store and stock data into clear priorities'],
    required: ['datathink', 'bizecon', 'management', 'excel', 'sql'], recommended: [], tasks: ['bizecon-t2', 'sql-t3', 'management-t1', 'bizecon-t3', 'vba-t3'] },
  { id: 'finance-analyst', name: 'Finance and business analyst', color: 'var(--fin)', what: 'Checks whether products, projects and investments really make money.',
    expect: ['Separate gross from net and revenue from profit', 'Use break-even, payback and NPV to judge an investment', 'Explain how prices, costs and the economy affect results', 'Build clean Excel models others can check'],
    required: ['acct', 'finance', 'bizecon', 'micro', 'macro', 'excel', 'sql'], recommended: [], tasks: ['acct-t1', 'finance-t2', 'finance-t1', 'bizecon-t1', 'micro-t1', 'macro-t1', 'vba-t1'] },
  { id: 'data-engineer', name: 'Data engineer (junior)', color: 'var(--de)', what: 'Moves and cleans data so analysts can trust it.',
    expect: ['Load, clean and validate extracts before they reach reports', 'Write Python that others can rerun', 'Know keys, grain and data types well', 'Document every rule you apply to the data'],
    required: ['datathink', 'privacy', 'dataeng', 'pybasics', 'sql', 'sqleng', 'bigquery', 'python', 'git'], recommended: [], tasks: ['dataeng-t1', 'sqleng-t1', 'bigquery-t1', 'pybasics-t1', 'python-t1', 'git-t1'] }
];
/* Study path = Required subjects first, then Recommended ones. learn = both, for pages that need the whole list. */
ROLES.forEach(r => { r.learn = [...r.required, ...r.recommended]; });

const TASK_HELP = {
  'dataviz-t1': [['dataviz', 1], ['dataviz', 11], ['dataviz', 9], ['dataviz', 4]], 'dataviz-t2': [['dataviz', 17], ['dataviz', 2]], 'dataviz-t3': [['dataviz', 12], ['dataviz', 13]],
  'sql-t1': [['sql', 12], ['sql', 23], ['sql', 28]], 'sql-t2': [['sql', 23], ['sql', 78], ['marketing', 2]], 'sql-t3': [['sql', 39], ['sql', 31], ['datathink', 9]],
  'excel-t1': [['datathink', 5], ['excel', 14], ['excel', 11]], 'math-t1': [['math', 0], ['datathink', 5]],
  'management-t1': [['management', 2], ['management', 1]],
  'marketing-t1': [['marketing', 2], ['marketing', 1]], 'marketing-t2': [['marketing', 2], ['bizecon', 0], ['looker', 1]], 'marketing-t3': [['marketing', 0], ['marketing', 2], ['sql', 23]],
  'workplace-t1': [['workplace', 2], ['workplace', 0]], 'privacy-t1': [['privacy', 0], ['privacy', 2], ['datathink', 19]], 'finance-t1': [['finance', 2], ['bizecon', 0]], 'acct-t1': [['acct', 1], ['acct', 2], ['finance', 0], ['datathink', 35]], 'finance-t2': [['finance', 0], ['finance', 1], ['datathink', 5]],
  'micro-t1': [['micro', 0], ['bizecon', 1]], 'macro-t1': [['macro', 2], ['macro', 1]],
  'bizecon-t1': [['bizecon', 0], ['bizecon', 1]], 'bizecon-t2': [['datathink', 8], ['excel', 14], ['bizecon', 2]], 'bizecon-t3': [['bizecon', 0], ['finance', 2]],
  'pybasics-t1': [['pybasics', 1], ['pybasics', 2]], 'dataeng-t1': [['datathink', 9], ['dataeng', 3], ['python', 2]], 'python-t1': [['python', 1], ['sql', 23], ['datathink', 8], ['datathink', 35]],
  'powerbi-t1': [['powerbi', 1], ['looker', 1], ['datathink', 5]], 'tableau-t1': [['tableau', 2], ['datathink', 8]],
  'sqleng-t1': [['sql', 22], ['sql', 57], ['sqleng', 0]], 'git-t1': [['git', 0], ['git', 1], ['git', 4]], 'ga4-t1': [['ga4', 2], ['ga4', 3], ['datathink', 39]],
  'bigquery-t1': [['bigquery', 1], ['bigquery', 2]], 'excel-t2': [['excel', 14]], 'excel-t3': [['excel', 14], ['excel', 38], ['excel', 39]],
  'vba-t1': [['vba', 5], ['vba', 6], ['vba', 8]], 'vba-t2': [['vba', 6], ['vba', 10], ['vba', 11]], 'vba-t3': [['vba', 6], ['vba', 17]],
  'datathink-t1': [['datathink', 8], ['sql', 23], ['looker', 1]], 'looker-t1': [['looker', 1], ['datathink', 8], ['math', 0], ['datathink', 35]]
};
const lessonLink = ([k, i]) => `<a class="track-tag ${TRACKS[k].tag}" href="#${k}-theory-${i + 1}" style="text-transform:none;letter-spacing:0">${TRACKS[k].name}: ${TRACKS[k].lessons[i].title}${P.lessons[TRACKS[k].lessons[i].id] ? ' ✓' : ''}</a>`;
function helpLinks(id, label) { const h = TASK_HELP[id]; return h ? `<div class="stack" style="gap:6px"><b class="small">${label}</b><div class="row" style="gap:6px">${h.map(lessonLink).join('')}</div></div>` : ''; }
function roleLevelUp(r) {
  const seen = new Set(), out = [];
  r.tasks.forEach(id => (TASK_HELP[id] || []).forEach(x => { const key = x.join(); if (!seen.has(key)) { seen.add(key); out.push(x); } }));
  return out;
}
const TOOL_USE = {
  excel: 'Used every day in every analyst job: quick checks, cleaning and reports managers can open.',
  sql: 'Gets the data out of the company database. Asked in almost every analyst interview.',
  looker: 'Free, shareable dashboards that update themselves. Common in small teams and marketing.',
  pybasics: 'The first step to automating your work, and the base for Python for Data.',
  python: 'Cleans and analyses data too big or messy for Excel, and automates repeated reports.',
  powerbi: 'The dashboard tool most often asked for in company job ads.',
  tableau: 'Visual analysis and dashboards, popular in larger companies and marketing teams.',
  dataeng: 'Moves and checks data so every report built on it can be trusted.'
};
function useFor(k) {
  if (catOf(k) !== 'tools') return '';
  const extra = { pybasics: [0], python: [0, 1], powerbi: [0, 4], tableau: [0, 2] }[k] || [];
  const rs = ROLES.map((r, i) => [r, i]).filter(([r, i]) => (roleLive(r) || isAdmin()) && (r.learn.includes(k) || extra.includes(i)));
  if (!rs.length) return '';
  return `<div class="card stack" style="gap:8px;padding:12px 16px">
  <div class="row" style="gap:6px"><b class="small">Useful for:</b>${rs.map(([r, i]) => `<a class="pill" href="#role${i}" data-act="open-role" data-i="${i}" style="text-decoration:none;color:var(--ink)">${esc(r.name)}</a>`).join('')}</div>
  <p class="small muted" style="margin:0">${TOOL_USE[k] || ''}</p></div>`;
}
let jobsView = 'role';
const TOOL_PATH = ['datathink', 'excel', 'sql', 'looker'];
function pathLinks(ks) { return `<div class="path">${ks.map((k, i) => `${i ? '<span class="arrow" aria-hidden="true">→</span>' : ''}<a class="track-tag ${TRACKS[k].tag}" href="#${k}-theory">${i + 1}. ${TRACKS[k].name} · ${trackStats(k).pct}%</a>`).join('')}</div>`; }
const groupOf = k => Object.keys(GROUPS).find(g => GROUPS[g].items.includes(k));
const catOf = k => { const g = groupOf(k) || k; return Object.keys(CATS).find(c => (CATS[c].items || []).includes(g)); };
function ring(pct, size = 64) {
  const r = 26, c = 2 * Math.PI * r, off = c * (1 - pct / 100);
  return `<span class="ring" style="width:${size}px;height:${size}px" role="img" aria-label="${pct}% complete">
  <svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true"><circle cx="32" cy="32" r="${r}" fill="none" stroke="var(--line)" stroke-width="7"/>
  <circle cx="32" cy="32" r="${r}" fill="none" stroke="var(--tc)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${off.toFixed(2)}" transform="rotate(-90 32 32)"/></svg>
  <b class="ring-n">${pct}%</b></span>`;
}
function groupCard(g) {
  if (!GROUPS[g].items.some(subjectLive)) { const x = GROUPS[g]; return `<div class="card track-card soon" style="--tc:${x.color}">
  <div class="row" style="justify-content:space-between;align-items:center"><span class="track-tag ${x.tag}">${x.name}</span><span class="pill">Coming soon</span></div>
  <p class="muted">${x.intro}</p>${isAdmin() ? `<div class="row"><a class="btn ghost" href="#${g}">Open (admin view)</a></div>` : ''}</div>`; }
  const x = GROUPS[g], st = x.items.map(trackStats), pct = Math.round(st.reduce((a, s) => a + s.pct, 0) / st.length);
  return `<div class="card track-card" style="--tc:${x.color}">
  <div class="row" style="justify-content:space-between;align-items:center"><span class="track-tag ${x.tag}">${x.name}</span>${ring(pct)}</div>
  <p>${x.intro}</p>
  <p class="small muted">${x.items.length} subjects: ${x.items.map(k => TRACKS[k].name).join(' · ')}</p>
  <div class="row"><a class="btn" href="#${g}">Open ${x.name}</a></div>
</div>`;
}
function viewGroup(g) {
  const x = GROUPS[g];
  return `<div class="stack" style="--tc:${x.color}">
  <a class="link-btn" href="#${catOf(x.items[0])}" style="align-self:flex-start;text-decoration:none">← ${CATS[catOf(x.items[0])].name}</a>
  <h1>${x.name}</h1><p class="lede">${x.intro}</p></div>
<section class="stack"><span class="eyebrow">Choose a part</span><div class="grid3" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">${liveFirst(x.items).map(trackCard).join('')}</div></section>`;
}
const itemLive = k => GROUPS[k] ? GROUPS[k].items.some(subjectLive) : subjectLive(k);
const liveFirst = ks => [...ks.filter(itemLive), ...ks.filter(k => !itemLive(k))];
/* Category intro video (1-3 min, plan B.18): a placeholder until the video exists. */
const introVideo = c => `<div class="card row" style="gap:12px;align-items:center;border-left:4px solid var(--tc)"><span style="font-size:28px" aria-hidden="true">▶</span><div class="stack" style="gap:2px"><b>Intro video: what ${esc(CATS[c].name)} is and why you need it</b><span class="small muted">In progress, to be added</span></div></div>`;
function trackCard(k) { const t = TRACKS[k], s = trackStats(k);
  if (!subjectLive(k)) return `
<div class="card track-card soon" style="--tc:${t.color}">
  <div class="row" style="justify-content:space-between;align-items:center"><span class="track-tag ${t.tag}">${t.name}</span><span class="pill">Coming soon</span></div>
  <p class="muted">${t.intro}</p>
  ${isAdmin() ? `<div class="row"><a class="btn ghost" href="#${k}-theory">Open (admin view)</a></div>` : ''}
</div>`;
  return `
<div class="card track-card" style="--tc:${t.color}">
  <div class="row" style="justify-content:space-between;align-items:center"><span class="track-tag ${t.tag}">${t.name}</span>${ring(s.pct)}</div>
  <p>${t.intro}</p>
  <p class="small muted">${s.lessons}/${s.n} lessons${s.bonus ? ` (+${s.bonus} bonus)` : ''} · ${s.stars}/${openTests(t).length * 3} stars · ${s.logic}/${t.logic.length} logic · ${s.tasks}/${t.tasks.length} job task${t.tasks.length > 1 ? 's' : ''}</p>
  <div class="row"><a class="btn" href="#${k}-theory">${s.pct ? 'Continue' : 'Start'} ${t.name}</a><button class="btn ghost" data-act="toggle-mine" data-k="${k}" aria-pressed="${isMine(k)}">${isMine(k) ? '✓ In my subjects' : '+ Add to my subjects'}</button></div>
</div>`; }
function soonCard([n, d]) { return `<div class="card soon"><div class="row" style="justify-content:space-between"><h3>${n}</h3><span class="pill">Coming later</span></div><p class="muted">${d}</p></div>`; }
function catCount(c) {
  if (c === 'jobs') { const all = Object.values(TRACKS).flatMap(t => t.tasks); return `${all.filter(x => P.tasks[x.id]).length} of ${all.length} tasks solved`; }
  return CATS[c].items.map(k => (TRACKS[k] || GROUPS[k]).name).join(' · ');
}

/* Home: one main action (level check), one quiet link (browse lessons), the mascot and one sample task.
   Visitors can open the sample task without an account (see DEMO_TASK). Keep this page short. */
function viewHome() {
  if (hasAccount()) return viewHomeBack(TRACKS[DEMO_TASK.k].tasks[DEMO_TASK.i]);
  return viewLanding();
}

/* Landing page: one long page with everything visible from the start, like theforage.com (Hristina 2026-12-21).
   Order: hero + welcome comic, live subjects, how it works (#how), true numbers, sample tasks, closing call, help us grow.
   The main action is choosing a job: each job has its own entry test, so there is no general level check here.
   Numbers are counted from the catalog, never typed by hand. No testimonials until real testers give quotes. */
function landingParts() {
  const liveSubs = Object.keys(TRACKS).filter(subjectLive);
  const lessons = liveSubs.reduce((n, k) => n + TRACKS[k].lessons.filter(l => !isBonus(l)).length, 0);
  const liveJobs = ROLES.filter(roleLive);
  const jobTasks = [...new Set(liveJobs.flatMap(r => r.tasks.map(newId)))].map(taskRef).filter(Boolean).filter(([k]) => subjectLive(k));
  const short = s => { s = String(s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); return s.length > 140 ? s.slice(0, 137).replace(/\s+\S*$/, '') + '…' : s; };
  const sample = jobTasks.map(([k, i]) => { const t = TRACKS[k], tk = t.tasks[i]; return `<article class="card land-task" style="--tc:${t.color}">
    <div class="brief-head"><span class="avatar">${esc(tk.init || '')}</span><div><b>${esc(tk.from || '')}</b><div class="meta">${esc(tk.role || '')}</div></div></div>
    <h3>${esc(tk.title)}</h3><p class="muted small">${esc(short(tk.brief))}</p>
    <span class="track-tag ${t.tag}" style="align-self:flex-start;margin-top:auto">Uses ${esc(t.name)}</span><button class="btn ghost" style="align-self:flex-start" data-act="open-task" data-k="${k}" data-i="${i}">Read the task</button>
  </article>`; }).join('');
  const steps = [
    ['Choose a job', 'Start with the job you want. Data analyst is open now, more jobs are coming.'],
    ['Take its entry test', 'A short interview-style test shows where you stand for that job.'],
    ['Learn what\'s missing', 'Short lessons with quizzes. Excel and SQL run right in your browser.'],
    ['Solve real tasks, level up', 'Requests from managers arrive on your work laptop. Every task moves you from Junior towards Mid.']
  ];
  return {
    hero: `<section class="land-hero">
  <div class="stack land-copy">
    <h1>Practice the real job.</h1>
    <p class="home-tagline">Take on quests. Level up for real.</p>
    <p class="lede">Get a first day at work before your first job: real requests, a team to ask and feedback on your work.</p>
    <div class="home-actions"><a class="btn btn-big" href="#jobs">Choose your job</a><a class="btn btn-big ghost" href="#learn">Browse lessons</a></div>
  </div>
  <div class="land-comic">${comicMarkup('hero')}</div>
</section>
`,
    how: `<section class="stack land-sec reveal" id="how">
  <h2>How it works</h2>
  <ol class="land-steps">${steps.map(([h, d], i) => `<li><details><summary><b class="home-n">${i + 1}</b><strong>${h}</strong><span class="land-more" aria-hidden="true"></span></summary><p>${d}</p></details></li>`).join('')}</ol>
</section>
`,
    why: `<section class="land-sec land-why reveal" aria-label="Why practice matters">
  <blockquote><p>“Knowing is not enough; we must apply.”</p><cite>Johann Wolfgang von Goethe</cite></blockquote>
  <p class="land-why-lead">Employers hire for practice and judgement, not for how much you have read. On Hristalic you train all three steps:</p>
  <div class="land-why-cards">
    <div><span class="step-n">What</span><strong>Know the tool</strong><span>What a tool or method is and what it does.</span></div>
    <div><span class="step-n">When</span><strong>Choose the right one</strong><span>Which option fits the request in front of you.</span></div>
    <div><span class="step-n">How</span><strong>Apply it well</strong><span>Check the result and explain it in the manager's words.</span></div>
  </div>
</section>`,
    inside: `<section class="stack land-sec reveal" aria-label="Inside each subject">
  <h2>Inside each subject</h2>
  <div class="land-inside">
    <div><span class="land-ic"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/></svg></span><div><strong>Learn</strong><span>A short reading, a worked example and a 3-question check.</span></div></div>
    <div><span class="land-ic"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg></span><div><strong>Test</strong><span>Three levels. Score 80% to earn 2 stars and unlock the next.</span></div></div>
    <div><span class="land-ic"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/></svg></span><div><strong>Practice</strong><span>Choose the right tool, then solve a manager's request.</span></div></div>
  </div>
</section>`,
    band: `<section class="land-band reveal" aria-label="Hristalic in numbers">
  <div class="land-nums">
    <div><b>${liveJobs.length}</b><span>job open now</span></div>
    <div><b>${liveSubs.length}</b><span>subjects open now</span></div>
    <div><b>${lessons}</b><span>lessons with quizzes</span></div>
    <div><b>${jobTasks.length}</b><span>job tasks from managers</span></div>
  </div>
</section>
`,
    open: `<div class="land-open" aria-label="Open now"><span>Open now</span>${liveJobs.map(r => `<a class="land-chip job" href="#jobs">${esc(r.name)}</a>`).join('')}${liveSubs.map(k => `<a class="land-chip" href="#${k}-theory">${esc(TRACKS[k].name)}</a>`).join('')}<span>· more jobs and subjects coming</span></div>
`,
    tasks: `${sample ? `<section class="stack land-sec reveal"><h2>Real-looking tasks</h2><p class="muted">Each task is a request from a manager at Hristalic Corporation, a fictional company with made-up data.</p><div class="land-tasks" id="land-tasks" tabindex="0" aria-label="Sample tasks, scroll sideways">${sample}</div>
<div class="land-tnav"><button type="button" class="land-arrow" data-act="land-scroll" data-d="-1" aria-label="Previous tasks">‹</button><button type="button" class="land-arrow" data-act="land-scroll" data-d="1" aria-label="Next tasks">›</button></div></section>` : ''}
`,
    close: `<section class="land-close reveal">
  <h2>Your first day starts here.</h2>
  <p>Pick a job, and your work laptop is ready with your first email.</p>
  <div class="home-actions"><a class="btn btn-big" href="#jobs">Choose your job</a><a class="btn btn-big ghost" href="#laptop">Turn on the work laptop</a></div>
</section>
`
  };
}
function viewLanding() {
  const L = landingParts();
  return `${L.hero}${L.how}${L.why}${L.inside}${L.band}${L.open}${L.tasks}${L.close}
<div class="land-grow reveal">${helpGrowCard('how-contribute')}</div>
<p class="footer-note home-note">Prototype · Hristalic Corporation is a fictional company and all data is made up · ${sbOn() ? 'With an account, your progress is saved online.' : 'Your progress is saved in this browser only.'}</p>
${homeWorkplace()}`;
}

/* Where a returning learner should continue: the last opened lesson if not finished yet, else the next unfinished
   lesson in that subject; without history, the first unfinished lesson of their first subject (or SQL). */
function continueLesson() {
  const ok = (k, i) => TRACKS[k] && TRACKS[k].lessons[i];
  const next = (k, from) => { const ls = TRACKS[k].lessons; for (let j = from; j < ls.length; j++) if (!P.lessons[ls[j].id]) return { k, i: j }; return null; };
  if (P.last && ok(P.last.k, P.last.i)) return next(P.last.k, P.last.i) || null;
  const k = (P.mine || []).find(x => TRACKS[x]) || 'sql';
  return next(k, 0);
}

/* Home for logged-in learners: Ada's greeting, Continue lesson, next task, quiet links. */
function viewHomeBack(demo) {
  const c = continueLesson(), t = c && TRACKS[c.k], l = c && t.lessons[c.i], st = c && trackStats(c.k);
  const started = !!(P.last && c && P.last.k === c.k);
  const cont = c ? `<div class="card back-main" style="--tc:${t.color}">
    <span class="eyebrow">${started ? 'Continue where you stopped' : 'Start here'}</span>
    <h2>${esc(t.name)} · Lesson ${c.i + 1}</h2>
    <p class="muted">${esc(l.title)}</p>
    <div class="back-bar" role="img" aria-label="${st.pct}% of ${esc(t.name)} done"><i style="width:${st.pct}%"></i></div>
    <span class="small muted">${st.lessons}/${st.n} lessons · ${st.pct}% of ${esc(t.name)}</span>
    <div class="row"><a class="btn btn-big" href="#${c.k}-theory-${c.i + 1}">${started ? 'Continue lesson' : 'Start lesson'} →</a></div>
  </div>` : `<div class="card back-main"><span class="eyebrow">All done here</span><h2>You finished this subject.</h2><div class="row"><a class="btn btn-big" href="#learn">Pick a new subject →</a></div></div>`;
  return `
<section class="home-hero back-hero">
  <div class="stack home-copy">
    <h1>Welcome back.</h1>
  </div>
  <div class="home-visual">
    <div class="home-guide">
      <picture><source srcset="img/mascot-happy.webp" type="image/webp"><img class="home-mascot" src="img/mascot-happy.jpg" alt="Ada, your guide at Hristalic" width="420" height="420"></picture>
      <div class="home-bubble" role="status">${homeGreeting()}</div>
    </div>
  </div>
</section>
${homeProfileBadge()}
<section class="stack" style="gap:10px" aria-label="What would you like to do today?">
  <h2 class="back-ask">What would you like to do today?</h2>
  <div class="back-pair">${cont}${homeWorkCard()}</div>
</section>
<div class="home-actions back-links"><a class="btn ghost" href="#jobs">Job simulator</a><a class="btn ghost" href="#learn">Browse lessons</a></div>
${(L => `${L.how}${L.why}${L.inside}${L.band}${L.open}${L.tasks}`)(landingParts())}
<div class="land-grow reveal">${helpGrowCard('how-contribute')}</div>
${homeWorkplace(demo)}`;
}

/* Ada's greeting on the home page: visitors are pointed to the level check (the page's one first step), logged-in learners are greeted by nickname. */
function homeGreeting() {
  const nick = hasAccount() && ACC.profile && ((ACC.profile.details && ACC.profile.details.first_name) || ACC.profile.nickname || ACC.profile.username || ACC.profile.name);
  return nick
    ? `<b>Hi, ${esc(nick)}!</b> Ready for a new quest?<span class="small muted">Thank you for helping us test Hristalic.</span>`
    : `<b>Hi, adventurer!</b> New here? Choose the job you want, and its entry test shows what to learn first.<a class="small" href="#jobs">Choose your job →</a>`;
}

/* Welcome back, right half: the work side. Shows the next open task and how many tasks are done,
   so it also reminds the learner of work they left. The full work laptop view is being built (Dec 2026). */
function homeWorkCard() {
  const all = LT_TASKS, done = all.filter(t => (ltState(t.id) || {}).status === 'done').length;
  const busy = ltOpen()[0], fresh = ltArrived().find(t => !ltState(t.id)), next = busy || fresh;
  const pct = Math.round(done / all.length * 100);
  if (!next) return `<div class="card back-main back-work"><span class="eyebrow">Your work laptop</span><h2>All tasks done.</h2><p class="muted">New tasks are on the way.</p><div class="row"><a class="btn btn-big ghost" href="#laptop">Open my work laptop →</a></div></div>`;
  return `<div class="card back-main back-work">
    <span class="eyebrow">${busy ? 'Back to work' : 'New task in your mail'}</span>
    <h2>${esc(next.title)}</h2>
    <p class="muted">${busy ? `${esc(next.first)} (${esc(next.role)}) is waiting for this task.` : `${esc(next.first)} (${esc(next.role)}) sent you a new task.`}</p>
    <div class="back-bar" role="img" aria-label="${done} of ${all.length} tasks done"><i style="width:${pct}%"></i></div>
    <span class="small muted">${done}/${all.length} tasks done</span>
    <div class="row"><a class="btn btn-big" href="#laptop">${busy ? 'Continue working' : 'Open my work laptop'} →</a></div>
  </div>`;
}

/* Workplace inbox card on the home page. Visitors: can read one sample task (DEMO_TASK); solving needs an account.
   Logged-in learners: their next open task and a door to the Job simulator ("work laptop", a full laptop view is planned). */
function homeWorkplace() {
  const logged = hasAccount(), n = logged ? ltOpen().length : 0, news = ltUnread();
  const dot = logged ? (n || news) : 1;
  const laptop = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/></svg>';
  return `<div class="wp-dock">
  <a class="wp-launch" href="#laptop" aria-label="${logged ? 'My work laptop' : 'Turn on your work laptop'}${dot ? `, ${n ? n + ' tasks in progress' : dot + ' new'}` : ''}">${laptop}<span>${logged ? 'My work laptop' : 'Turn on your work laptop'}</span>${dot ? `<b class="wp-dot">${dot}</b>` : ''}</a>
</div>`;
}

/* Learn: one menu item for Foundations (subjects) and Tools (software). */
function viewLearn() {
  const door = c => { const x = CATS[c]; return `<a class="start" href="#${c}" style="--tc:${x.color}">
  <span class="start-icon" aria-hidden="true">${x.icon}</span><span class="start-name">${x.name}</span>
  <span class="start-blurb">${c === 'foundations' ? 'The thinking behind the job: data thinking, statistics, business and how companies work.' : 'The software you will use: Excel, SQL, Power BI, Python and more.'}</span>
  <span class="small muted">${x.items.length} ${c === 'foundations' ? 'subjects' : 'tools'}</span>
  <span class="btn ghost">Open ${x.name}</span></a>`; };
  return `<div class="stack"><h1>Learn</h1><p class="lede">Pick what to learn. Not sure where to start? <a href="#jobs">Choose a job</a>, and its study path shows what to learn.</p></div>
<section class="starts learn-doors">${door('foundations')}${door('tools')}</section>`;
}

/* ---------------- Level check: rate yourself per job, then prove it ---------------- */
/* For every job: 15 key skills and 5 tools. Each item links to the lessons that teach it ([track, 0-based lesson index]).
   The optional check questions come from the quizzes of those same lessons. */
const SELF = [
  { skills: [
      ['Turn a vague request into a clear metric', 'Someone asks "how are sales?" and you can say exactly what to count, for which period and which rows to leave out.', [['datathink', 5], ['datathink', 25]]],
      ['Know the business and your client', 'You understand what the company sells and what the person asking really needs to decide.', [['datathink', 4], ['datathink', 3]]],
      ['Read a table before you count', 'You can tell what one row stands for and spot what looks odd before you calculate anything.', [['datathink', 2], ['datathink', 8]]],
      ['Filter and sort data', 'You keep only the rows that matter and put them in a useful order.', [['sql', 12], ['sql', 13], ['excel', 7]]],
      ['Totals by group', 'You can get totals, counts and averages for every city, month or product.', [['sql', 23], ['excel', 14]]],
      ['Combine data from two tables', 'You can bring columns from another table next to your rows without losing or doubling rows.', [['sql', 40], ['excel', 23], ['sql', 91]]],
      ['Decisions with conditions', 'You can label rows by rules, like "big order" when the amount is over 100.', [['sql', 31], ['excel', 11]]],
      ['Rates and shares', 'You know which total to divide by which, and why the average of percentages is usually wrong.', [['datathink', 39], ['math', 4], ['sql', 64]]],
      ['Clean messy data', 'You find and fix duplicates, empty values and the same value written in different ways.', [['datathink', 10], ['datathink', 11], ['excel', 26]]],
      ['Work with dates and periods', 'You can take the month from a date, compare periods and count days between dates.', [['sql', 51], ['excel', 28]]],
      ['Basic statistics', 'You know when to use the mean or the median, and what a big spread means.', [['math', 0], ['math', 2]]],
      ['Sales and customer metrics', 'You can calculate revenue, average order value, repeat customers and similar numbers correctly.', [['datathink', 41], ['datathink', 42]]],
      ['Check your numbers before sending', 'You compare your result with a second number and catch mistakes before your manager does.', [['sql', 107], ['excel', 37], ['datathink', 34]]],
      ['Choose the right chart', 'You pick the chart from the question: a trend, a ranking, a part of a whole.', [['dataviz', 1], ['dataviz', 6]]],
      ['Explain the result', 'You can write the answer in two sentences a manager can act on.', [['datathink', 6]]]
    ],
    tools: [
      ['excel', 'Formulas, lookups and PivotTables for everyday checks and reports.', [['excel', 14], ['excel', 23], ['excel', 32]]],
      ['sql', 'Reading, filtering, joining and totalling data from the company database.', [['sql', 23], ['sql', 40], ['sql', 61]]],
      ['bigquery', 'Running SQL on very big data in the cloud, without spending too much.', [['bigquery', 0], ['bigquery', 1]]],
      ['looker', 'Free dashboards that update themselves and can be shared.', [['looker', 0], ['looker', 1]]],
      ['git', 'Saving versions of your queries and sharing them with the team.', [['git', 0], ['git', 1]]]
    ] },
  { skills: [
      ['Define KPIs the way the business does', 'You agree with the business what each number means before you put it on a dashboard.', [['datathink', 40], ['datathink', 5]]],
      ['Sales and customer metrics', 'You can calculate revenue, average order value, repeat customers and similar numbers correctly.', [['datathink', 41], ['datathink', 42]]],
      ['Ratios at every level', 'You know that a ratio must be total divided by total, not an average of ratios.', [['math', 4], ['looker', 1]]],
      ['Know what one row means', 'You can tell the level of detail of a table (one row per order, per item, per day).', [['datathink', 8], ['datathink', 21]]],
      ['Totals by group', 'You can get totals, counts and averages for every city, month or product.', [['sql', 23], ['excel', 32]]],
      ['Combine data from two tables', 'You can join tables without losing rows or counting them twice.', [['sql', 40], ['sql', 91]]],
      ['Choose the right chart', 'You pick the chart from the question: a trend, a ranking, a part of a whole.', [['dataviz', 1], ['dataviz', 2], ['dataviz', 3]]],
      ['KPI cards and tables', 'You know when one big number or a table works better than a chart.', [['dataviz', 4], ['dataviz', 5]]],
      ['Clean chart design', 'Clear titles and labels, few colours, nothing that distracts.', [['dataviz', 6], ['dataviz', 19]]],
      ['Lay out a dashboard', 'You put the most important numbers first and keep the page easy to read.', [['dataviz', 16], ['excel', 51]]],
      ['Compare periods', 'You can show week over week, month over month and year over year changes.', [['sql', 109], ['excel', 9]]],
      ['Check data before you publish', 'You check totals and look for strange changes before a report goes out.', [['sql', 107], ['datathink', 35]]],
      ['Automate recurring reports', 'You build a report once so it refreshes by itself instead of copying it every week.', [['datathink', 46], ['excel', 52]]],
      ['Data model: facts and dimensions', 'You can connect a table of events (orders) with tables that describe them (customers, products).', [['powerbi', 0], ['excel', 46]]],
      ['Explain the result', 'You can write what the dashboard shows in two sentences a manager can act on.', [['datathink', 6]]]
    ],
    tools: [
      ['excel', 'PivotTables and report-ready sheets.', [['excel', 32], ['excel', 33], ['excel', 36]]],
      ['sql', 'Preparing clean data for the dashboards.', [['sql', 23], ['sql', 40], ['sql', 61]]],
      ['looker', 'Free, shareable dashboards.', [['looker', 0], ['looker', 2]]],
      ['powerbi', 'The dashboard tool most often asked for in job ads.', [['powerbi', 0], ['powerbi', 1], ['powerbi', 2]]],
      ['tableau', 'Visual analysis and dashboards in larger companies.', [['tableau', 0], ['tableau', 2]]]
    ] },
  { skills: [
      ['Marketing mix and segmentation', 'You know how marketing splits customers into groups and plans for each.', [['marketing', 0]]],
      ['Funnel and conversion', 'You can follow people from visit to purchase and see where they drop off.', [['marketing', 1], ['sql', 111]]],
      ['Campaign metrics: CAC, ROAS, CLV', 'You can calculate what a customer costs to win, what a campaign earns back and what a customer is worth.', [['marketing', 2]]],
      ['Margin, not only revenue', 'You know that a campaign with high sales can still lose money.', [['bizecon', 0], ['bizecon', 1]]],
      ['Customer metrics', 'New and returning customers, repeat rate, average order value.', [['datathink', 42], ['sql', 110]]],
      ['Group customers by behaviour', 'You can split customers by how recently, how often and how much they buy.', [['datathink', 43], ['sql', 114]]],
      ['Cohorts and retention', 'You can follow a group of customers over months and see how many come back.', [['sql', 112]]],
      ['A/B testing', 'You can compare two versions of a page or email fairly.', [['datathink', 36], ['datathink', 37]]],
      ['Rates and shares', 'You know which total to divide by which.', [['datathink', 39], ['math', 4]]],
      ['Personal data and GDPR', 'You know what customer data you may use, and how.', [['privacy', 0], ['privacy', 1]]],
      ['Traffic sources and UTM tags', 'You know where visitors came from and which campaign gets the credit.', [['ga4', 3]]],
      ['Website events and engagement', 'You know what an event, a session and an engaged user are.', [['ga4', 1], ['ga4', 2]]],
      ['Time zones in event data', 'You convert times before grouping by day, so nights do not fall on the wrong date.', [['datathink', 15], ['sql', 104]]],
      ['Choose the right chart', 'You pick the chart from the question: a trend, a ranking, a part of a whole.', [['dataviz', 1], ['dataviz', 3]]],
      ['Explain the result', 'You can tell marketing in two sentences where the money works.', [['datathink', 6]]]
    ],
    tools: [
      ['excel', 'Quick campaign tables and checks.', [['excel', 14], ['excel', 32]]],
      ['sql', 'Pulling campaign and customer data.', [['sql', 23], ['sql', 40], ['sql', 61]]],
      ['ga4', 'Google\'s website analytics: visits, events and traffic sources.', [['ga4', 0], ['ga4', 4]]],
      ['bigquery', 'Querying the raw GA4 data in the cloud.', [['bigquery', 0], ['bigquery', 4]]],
      ['looker', 'Free marketing dashboards.', [['looker', 0], ['looker', 1]]]
    ] },
  { skills: [
      ['Turn a vague request into a clear metric', 'You can say exactly what to count, for which period and which rows to leave out.', [['datathink', 5]]],
      ['KPIs and clear goals', 'You can set goals that are specific and measurable, and pick the numbers to follow.', [['management', 0], ['datathink', 40]]],
      ['Prioritise work', 'You decide what to do first when everything looks urgent.', [['management', 1]]],
      ['Plan a project and its timeline', 'You find which steps decide the end date and flag risks early.', [['management', 2]]],
      ['Costs, margins and break-even', 'You know how many units must sell before a product stops losing money.', [['bizecon', 0]]],
      ['Unit economics', 'You know what one order or one customer earns after costs.', [['bizecon', 2]]],
      ['The few products that matter most', 'You can find the small group of products that brings most of the sales.', [['datathink', 44], ['sql', 115]]],
      ['Spot unusual values', 'You can find numbers that are far too high or too low and decide if they are errors.', [['datathink', 45], ['sql', 117]]],
      ['Totals by group', 'You can get totals per store, product or week.', [['sql', 23], ['excel', 14]]],
      ['Combine data from two tables', 'You can bring product or store details next to your stock rows.', [['excel', 23], ['sql', 40]]],
      ['Work with dates and periods', 'You can count days between dates and compare weeks.', [['excel', 28], ['sql', 53]]],
      ['Show days with no sales', 'You can list every day, including the ones with zero sales, to see gaps in stock.', [['sql', 86]]],
      ['When a difference is worth checking', 'You know which gaps between plan and actual are normal and which need a look.', [['datathink', 35]]],
      ['Find and fix data issues', 'You have a method to find missing, double and wrong values.', [['datathink', 10], ['datathink', 13]]],
      ['Explain the result', 'You turn store and stock data into clear priorities.', [['datathink', 6]]]
    ],
    tools: [
      ['excel', 'Stock lists, lookups and weekly reports.', [['excel', 14], ['excel', 23], ['excel', 32]]],
      ['sql', 'Pulling stock and sales data.', [['sql', 23], ['sql', 40], ['sql', 53]]],
      ['vba', 'Automating the same Excel steps every week.', [['vba', 0], ['vba', 19]]],
      ['powerbi', 'Dashboards for stores and stock.', [['powerbi', 0], ['powerbi', 2]]],
      ['looker', 'Free shareable dashboards.', [['looker', 0], ['looker', 2]]]
    ] },
  { skills: [
      ['The three financial statements', 'You can read a profit and loss statement, a balance sheet and a cash flow statement.', [['finance', 0]]],
      ['Financial ratios', 'You can judge a company with margins, liquidity and debt ratios.', [['finance', 1]]],
      ['Time value of money and NPV', 'You know why money today is worth more than the same money later, and use it to judge an investment.', [['finance', 2]]],
      ['Double entry', 'You know how every transaction changes two accounts.', [['acct', 0]]],
      ['When revenue and costs count', 'You know that income and costs are recorded when they are earned or used, not when cash moves.', [['acct', 1]]],
      ['Inventory, cost of goods and depreciation', 'You know how stock and equipment become costs over time.', [['acct', 2]]],
      ['Costs, margins and break-even', 'You can separate gross from net and find the break-even point.', [['bizecon', 0]]],
      ['Pricing: markup, margin and discounts', 'You know why a 20% markup is not a 20% margin.', [['bizecon', 1]]],
      ['Unit economics', 'You know what one order or one customer earns after costs.', [['bizecon', 2]]],
      ['Supply, demand and price sensitivity', 'You know how a price change moves the amount people buy.', [['micro', 0]]],
      ['Inflation and real growth', 'You can tell real growth from growth that only comes from higher prices.', [['macro', 1]]],
      ['Interest and exchange rates', 'You know how rates and currencies change a company\'s results.', [['macro', 2]]],
      ['Percentages and change', 'You calculate growth, shares and percentage points without mistakes.', [['excel', 9], ['datathink', 39]]],
      ['What-if and forecasts', 'You can test scenarios and project numbers forward.', [['excel', 48], ['excel', 49]]],
      ['Reconcile two sources', 'You can match two lists of numbers and explain every difference.', [['sql', 108], ['excel', 37]]]
    ],
    tools: [
      ['excel', 'Clean financial models others can check.', [['excel', 14], ['excel', 23], ['excel', 48]]],
      ['sql', 'Pulling sales and cost data yourself.', [['sql', 23], ['sql', 40], ['sql', 108]]],
      ['powerbi', 'Finance dashboards.', [['powerbi', 0], ['powerbi', 1]]],
      ['vba', 'Automating month-end Excel work.', [['vba', 0], ['vba', 19]]],
      ['python', 'Handling data too big or messy for Excel.', [['python', 0], ['python', 1]]]
    ] },
  { skills: [
      ['Keys and clean data', 'You know which column identifies a row and how tables link through keys.', [['datathink', 9], ['sql', 38]]],
      ['Know what one row means', 'You can tell the level of detail of a table and keep it the same in every step.', [['datathink', 8]]],
      ['Design tables: one fact in one place', 'You know when to split data into tables and when analysts need it together.', [['datathink', 18], ['dataeng', 2]]],
      ['Where company data lives', 'You know the difference between a database, a warehouse and a data lake.', [['datathink', 20], ['dataeng', 0]]],
      ['Pipelines: extract, transform, load', 'You can describe how data moves from the source to the reports.', [['dataeng', 1]]],
      ['Data quality checks', 'You build checks that stop bad data before it reaches reports.', [['dataeng', 3], ['datathink', 10]]],
      ['Scheduling and running jobs in order', 'You know how to run steps automatically and in the right order.', [['dataeng', 4], ['datathink', 29]]],
      ['File types for data', 'You know CSV, Excel, JSON and Parquet and when each is used.', [['datathink', 22]]],
      ['Data types and conversions', 'You choose the right type for every column and convert safely.', [['sqleng', 9], ['datathink', 14]]],
      ['Create and change tables safely', 'You can create a table and change it without losing data.', [['sqleng', 1], ['sqleng', 5]]],
      ['Transactions and backups', 'You can undo a change that went wrong and keep a safe copy.', [['sqleng', 13], ['sqleng', 14]]],
      ['Fast queries', 'You know how indexes help and how to read a query plan.', [['sqleng', 15], ['sqleng', 16]]],
      ['Protect personal data', 'You handle customer data safely and follow the security basics.', [['privacy', 2], ['privacy', 5]]],
      ['Test and production environments', 'You know why changes are tried in a test copy first, and who may access what.', [['datathink', 19], ['datathink', 30]]],
      ['Code standards and teamwork', 'You write code others can read, review and rerun.', [['datathink', 32], ['datathink', 33]]]
    ],
    tools: [
      ['sql', 'Reading and checking data.', [['sql', 23], ['sql', 40], ['sql', 61]]],
      ['sqleng', 'Creating, changing and protecting tables.', [['sqleng', 1], ['sqleng', 3], ['sqleng', 13]]],
      ['python', 'Loading and cleaning data with code.', [['python', 0], ['python', 2]]],
      ['bigquery', 'A cloud warehouse: cost, partitions and big tables.', [['bigquery', 1], ['bigquery', 2]]],
      ['git', 'Versions, branches and code review.', [['git', 1], ['git', 2]]]
    ] }
];
const SC_KEY = 'hristalic-levelcheck-v1';
const SC_LEVELS = ['', 'Never used it', 'Heard of it, need a lot of help', 'Can do it with notes or examples', 'Can do it alone', 'Could teach it to someone'];
let SC = lsGet(SC_KEY) || {};
let scRun = null; // the "prove it" questions in progress: { r, qs: [{id, q, ord, pick}] }
let scEdit = {}; // roles whose answers are open for editing
function scSave() { lsSet(SC_KEY, SC); }
function scItems(r) {
  const s = SELF[r];
  return [...s.skills.map(([n, d, l], i) => ({ id: 's' + i, kind: 'Skill', n, d, l })),
    ...s.tools.map(([k, d, l], i) => ({ id: 't' + i, kind: 'Tool', k, n: TRACKS[k].name, d, l }))];
}
function scState(r) { return SC[r] || (SC[r] = { rate: {}, note: {}, proof: {}, hist: [] }); }
const scAvg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
function scShown(p) { return p && p.t ? Math.round(1 + 4 * p.c / p.t) : null; }
function scQuestions(it) {
  const qs = [];
  it.l.forEach(([k, i]) => (TRACKS[k].lessons[i].quiz || []).forEach(q => { if (!q.code && q.o) qs.push(q); }));
  return shuffle(qs.length).slice(0, 2).map(j => qs[j]);
}
const scLinks = it => `<div class="row" style="gap:6px">${it.l.map(lessonLink).join('')}${it.k ? `<a class="small" href="#${it.k}-theory">All ${esc(it.n)} lessons →</a>` : ''}</div>`;

function viewCheckPick() {
  return `<div class="stack"><span class="eyebrow">Check your level</span><h1>Do you think you know it already? Let's check your level.</h1>
<p class="lede">Choose the job you want. You will see the 15 skills and 5 tools that job needs most. Rate how sure you feel about each one from 1 to 5 and add a note for yourself if you like. At the end you can prove it with short questions and see if your feeling was too high or too low.</p></div>
<section class="grid3">${ROLES.map((r, i) => { if (!roleLive(r) && !isAdmin()) return ''; const s = SC[i], done = s && s.done; return `<div class="card" style="border-top:6px solid ${r.color}">
  <h3 style="margin:0">${esc(r.name)}</h3><p class="muted small" style="margin:0">${esc(r.what)}</p>
  ${done ? `<span class="pill ok" style="align-self:flex-start">Done ${esc(s.done)}</span>` : ''}
  <a class="btn" style="align-self:flex-start;margin-top:auto" href="#check${i}">${done ? 'See my result' : 'Check my level'} →</a></div>`; }).join('')}</section>
<p class="small muted">About 3 minutes · Your answers are saved in this browser only, so you can come back and retake it.</p>`;
}

function viewCheck(r) {
  const role = ROLES[r]; if (!role) return viewCheckPick();
  const s = scState(r), items = scItems(r);
  const head = `<a class="link-btn" href="#check" style="align-self:flex-start;text-decoration:none">← All jobs</a>`;
  if (scRun && scRun.r === r) return head + viewCheckProve(r, items);
  if (!s.done || scEdit[r]) return head + viewCheckRate(r, s, items);
  return head + viewCheckResult(r, s, items);
}

function viewCheckRate(r, s, items) {
  const prev = s.hist.length ? s.hist[s.hist.length - 1].rate : {};
  const rated = items.filter(it => s.rate[it.id]).length;
  const block = (title, list) => `<section class="stack"><h2 style="margin:0">${title}</h2>${list.map(it => `
<div class="card sc-item" data-id="${it.id}" style="gap:8px">
  <div class="row" style="justify-content:space-between;gap:8px"><b>${esc(it.n)}</b>${prev[it.id] ? `<span class="pill">Last time: ${prev[it.id]}</span>` : ''}</div>
  <p class="small muted" style="margin:0">${esc(it.d)}</p>
  <div class="sc-rate" role="radiogroup" aria-label="How sure are you: ${esc(it.n)}">${[1, 2, 3, 4, 5].map(v => `<button type="button" role="radio" aria-checked="${s.rate[it.id] === v}" class="sc-v${s.rate[it.id] === v ? ' on' : ''}" data-act="sc-rate" data-r="${r}" data-id="${it.id}" data-v="${v}" title="${SC_LEVELS[v]}">${v}</button>`).join('')}<span class="small muted sc-lbl">${s.rate[it.id] ? SC_LEVELS[s.rate[it.id]] : ''}</span></div>
  <textarea class="sc-note" data-r="${r}" data-id="${it.id}" rows="1" placeholder="My note (optional): what I already did with it, what feels hard…">${esc(s.note[it.id] || '')}</textarea>
  <div class="row small" style="gap:6px;align-items:flex-start"><b class="muted">Learn it:</b>${scLinks(it)}</div>
</div>`).join('')}</section>`;
  return `<div class="stack"><span class="eyebrow">Check your level · ${esc(ROLES[r].name)}</span><h1>How sure do you feel?</h1>
<p class="lede">There are no wrong answers here: this step is only about your own feeling. Rate each skill and tool from 1 to 5.</p>
<div class="card" style="padding:12px 16px;gap:4px">${[1, 2, 3, 4, 5].map(v => `<span class="small"><b>${v}</b> · ${SC_LEVELS[v]}</span>`).join('')}</div></div>
${block('15 key skills', items.filter(it => it.kind === 'Skill'))}
${block('5 tools', items.filter(it => it.kind === 'Tool'))}
<div class="card row sc-bar" style="justify-content:space-between;position:sticky;bottom:12px;z-index:5"><span><b id="sc-count">${rated}</b> of ${items.length} rated</span>
<button class="btn" data-act="sc-finish" data-r="${r}" ${rated < items.length ? 'disabled' : ''}>See my result →</button></div>`;
}

function scBar(v, color) { return `<span class="sc-meter" aria-hidden="true">${[1, 2, 3, 4, 5].map(x => `<i style="background:${x <= v ? color : 'var(--sunk)'}"></i>`).join('')}</span>`; }
function scVerdict(felt, shown) {
  if (shown === null) return '';
  const d = shown - felt;
  return d >= 2 ? '<span class="pill ok">You know more than you think</span>' : d <= -2 ? '<span class="pill bad">Felt more than you showed</span>' : '<span class="pill">Close to your feeling</span>';
}

function viewCheckResult(r, s, items) {
  const role = ROLES[r];
  const level = it => { const sh = scShown(s.proof[it.id]); return sh === null ? s.rate[it.id] : Math.min(s.rate[it.id], sh); };
  const strong = items.filter(it => level(it) >= 4), mid = items.filter(it => level(it) === 3), weak = items.filter(it => level(it) <= 2);
  const proved = items.filter(it => s.proof[it.id]);
  const felt = scAvg(items.map(it => s.rate[it.id])), shownAvg = proved.length ? scAvg(proved.map(it => scShown(s.proof[it.id]))) : null;
  const row = it => { const sh = scShown(s.proof[it.id]); return `<tr><td><b>${esc(it.n)}</b> <span class="small muted">${it.kind}</span>${s.note[it.id] ? `<div class="small muted">Your note: ${esc(s.note[it.id])}</div>` : ''}</td>
  <td>${scBar(s.rate[it.id], 'var(--accent)')} <span class="small">${s.rate[it.id]}</span></td>
  <td>${sh === null ? '<span class="small muted">not checked</span>' : `${scBar(sh, 'var(--star)')} <span class="small">${sh} (${s.proof[it.id].c}/${s.proof[it.id].t})</span><div>${scVerdict(s.rate[it.id], sh)}</div>`}</td></tr>`; };
  const group = (title, list, cls) => list.length ? `<div class="stack" style="gap:6px"><b>${title} <span class="pill ${cls}">${list.length}</span></b><div class="row" style="gap:6px">${list.map(it => `<span class="pill ${cls}">${esc(it.n)}</span>`).join('')}</div></div>` : '';
  const path = [...weak, ...mid].sort((a, b) => level(a) - level(b));
  const unproved = items.filter(it => !s.proof[it.id]);
  return `<div class="stack"><span class="eyebrow">Your result · ${esc(role.name)} · ${esc(s.done)}</span><h1>Your skill map</h1>
<p class="lede">Average feeling: <b>${felt.toFixed(1)} of 5</b>${shownAvg !== null ? ` · Average shown in the check: <b>${shownAvg.toFixed(1)} of 5</b> (${proved.length} items checked)` : ''}.</p></div>
<section class="card stack">${group('Strong (4 or 5)', strong, 'ok')}${group('Middle (3)', mid, '')}${group('To learn (1 or 2)', weak, 'bad')}
<p class="small muted" style="margin:0">Where you took the check, the lower of the two numbers decides the group.</p></section>
<section class="card stack" style="border-left:4px solid var(--star)">
  <h2 style="margin:0">${proved.length ? 'Prove more?' : 'Would you like to prove it?'}</h2>
  <p style="margin:0">Your feeling can be too high, or too low: many people know more than they think. Answer 2 short questions for each item you choose and you will see <b>you felt</b> next to <b>you showed</b>.</p>
  ${unproved.length || proved.length ? `<details ${proved.length ? '' : 'open'}><summary class="small">Choose what to check</summary><div class="stack" style="gap:4px;margin-top:8px">
  <div class="row small" style="gap:12px"><button class="link-btn" data-act="sc-sel" data-v="all">Select all</button><button class="link-btn" data-act="sc-sel" data-v="none">Select none</button></div>
  ${items.map(it => `<label class="small row" style="gap:8px;flex-wrap:nowrap"><input type="checkbox" class="sc-pick" value="${it.id}" ${s.proof[it.id] ? '' : 'checked'}> ${esc(it.n)} <span class="muted">· you felt ${s.rate[it.id]}${s.proof[it.id] ? ` · showed ${scShown(s.proof[it.id])}` : ''}</span></label>`).join('')}</div></details>` : ''}
  <div class="row"><button class="btn" data-act="sc-prove" data-r="${r}">Yes, check me →</button><span class="small muted">About 30 seconds per item. Questions come from the lessons linked to each item.</span></div>
</section>
<section class="stack"><h2 style="margin:0">You felt vs you showed</h2><div class="tbl-wrap"><table class="data sc-table"><thead><tr><th>Skill or tool</th><th>You felt</th><th>You showed</th></tr></thead><tbody>${items.map(row).join('')}</tbody></table></div></section>
<section class="stack"><h2 style="margin:0">Your personal study path</h2>
${path.length ? `<p class="muted" style="margin:0">Start from the top: the weakest items come first. Every item links to the lessons that teach it.</p>
<ol class="stack" style="gap:10px;padding-left:20px">${path.map(it => `<li><div class="stack" style="gap:6px"><span><b>${esc(it.n)}</b> <span class="pill ${level(it) <= 2 ? 'bad' : ''}">level ${level(it)}</span></span>${scLinks(it)}</div></li>`).join('')}</ol>`
  : `<div class="msg ok">Everything is at 4 or 5. Try the real-looking tasks in the job guideline to keep it sharp.</div>`}
<p class="small"><a href="#role${r}" data-act="open-role" data-i="${r}">Open the full guideline for ${esc(role.name)} →</a></p></section>
<div class="row"><button class="btn ghost" data-act="sc-edit" data-r="${r}">Change my answers</button><button class="btn ghost" data-act="sc-again" data-r="${r}">Start again</button><a class="btn ghost" href="#check">Check another job</a></div>`;
}

function viewCheckProve(r, items) {
  const byId = Object.fromEntries(items.map(it => [it.id, it]));
  let n = 0, last = null;
  const answered = scRun.qs.filter(x => x.pick !== undefined).length;
  const html = scRun.qs.map((x, qi) => {
    const it = byId[x.id], head = x.id !== last ? `<h3 style="margin:12px 0 0">${esc(it.n)} <span class="small muted">· you felt ${scState(r).rate[x.id]}</span></h3>` : '';
    last = x.id; n++;
    const done = x.pick !== undefined, ok = x.pick === x.q.a;
    return `${head}<div class="q card" style="gap:8px"><b>${n}. ${esc(x.q.q).replace(/\n/g, '<br>')}</b>
<div class="opts">${x.ord.map(o => `<button class="opt ${done ? (o === x.q.a ? 'right' : o === x.pick ? 'wrong' : '') : ''}" data-act="sc-ans" data-q="${qi}" data-o="${o}" ${done ? 'disabled' : ''}>${esc(x.q.o[o])}</button>`).join('')}</div>
${done ? `<div class="msg ${ok ? 'ok' : 'bad'}">${ok ? 'Correct.' : 'Not this one.'} ${esc(x.q.e || '')}</div>` : ''}</div>`;
  }).join('');
  return `<div class="stack"><span class="eyebrow">Prove it · ${esc(ROLES[r].name)}</span><h1>Show what you know</h1>
<p class="lede">Two questions per item. Take your time; you see the right answer after each one.</p></div>${html}
<div class="card row sc-bar" style="justify-content:space-between;position:sticky;bottom:12px;z-index:5"><span><b>${answered}</b> of ${scRun.qs.length} answered</span>
<span class="row" style="gap:8px"><button class="btn ghost" data-act="sc-cancel">Stop</button><button class="btn" data-act="sc-done" data-r="${r}" ${answered < scRun.qs.length ? 'disabled' : ''}>See you felt vs you showed →</button></span></div>`;
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-act^="sc-"]'); if (!b) return;
  const act = b.dataset.act, r = +b.dataset.r;
  if (act === 'sc-rate') {
    const s = scState(r), v = +b.dataset.v; s.rate[b.dataset.id] = v; scSave();
    const box = b.closest('.sc-rate');
    box.querySelectorAll('.sc-v').forEach(x => { const on = +x.dataset.v === v; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); });
    box.querySelector('.sc-lbl').textContent = SC_LEVELS[v];
    const total = scItems(r).length, rated = scItems(r).filter(it => s.rate[it.id]).length;
    $('#sc-count').textContent = rated; $('[data-act="sc-finish"]').disabled = rated < total;
    return;
  }
  if (act === 'sc-finish') { const s = scState(r); s.done = today(); scEdit[r] = false; scSave(); route(); window.scrollTo(0, 0); return; }
  if (act === 'sc-edit') { scEdit[r] = true; route(); window.scrollTo(0, 0); return; }
  if (act === 'sc-again') {
    const s = scState(r); if (s.done) s.hist.push({ date: s.done, rate: s.rate, note: s.note, proof: s.proof });
    SC[r] = { rate: {}, note: {}, proof: {}, hist: s.hist }; scEdit[r] = false; scSave(); route(); window.scrollTo(0, 0); return;
  }
  if (act === 'sc-sel') { document.querySelectorAll('.sc-pick').forEach(x => { x.checked = b.dataset.v === 'all'; }); return; }
  if (act === 'sc-prove') {
    const ids = [...document.querySelectorAll('.sc-pick')].filter(x => x.checked).map(x => x.value);
    const pick = ids.length ? ids : scItems(r).map(it => it.id);
    const items = scItems(r).filter(it => pick.includes(it.id)), qs = [];
    const need = items.flatMap(it => it.l.map(([k]) => k));
    if (!tracksLoaded(need)) {
      const label = b.textContent; b.disabled = true; b.textContent = 'Loading questions…';
      loadTracks(need).then(() => { b.disabled = false; b.textContent = label; if (b.isConnected) b.click(); },
        () => { b.disabled = false; b.textContent = 'Could not load the questions. Try again'; });
      return;
    }
    items.forEach(it => scQuestions(it).forEach(q => qs.push({ id: it.id, q, ord: shuffle(q.o.length) })));
    scRun = { r, qs }; route(); window.scrollTo(0, 0); return;
  }
  if (act === 'sc-ans') {
    const x = scRun.qs[+b.dataset.q]; if (x.pick !== undefined) return; x.pick = +b.dataset.o;
    const y = window.scrollY; route(); window.scrollTo(0, y); return;
  }
  if (act === 'sc-cancel') { scRun = null; route(); window.scrollTo(0, 0); return; }
  if (act === 'sc-done') {
    const s = scState(r), per = {};
    scRun.qs.forEach(x => { const p = per[x.id] || (per[x.id] = { c: 0, t: 0 }); p.t++; if (x.pick === x.q.a) p.c++; });
    Object.entries(per).forEach(([id, p]) => { s.proof[id] = Object.assign(p, { date: today() }); });
    scRun = null; scSave(); route(); window.scrollTo(0, 0);
  }
});
document.addEventListener('input', e => {
  const t = e.target; if (!t.classList || !t.classList.contains('sc-note')) return;
  const s = scState(+t.dataset.r); s.note[t.dataset.id] = t.value.slice(0, 500); scSave();
});

/* "Help Hristalic grow": ideas, feedback and contributions by email (Hristina 2026-12-19). On the home page bottom and on How it works. */
function helpGrowCard(id) {
  return `<section class="stack" ${id ? `id="${id}"` : ''}><span class="eyebrow">Help Hristalic grow</span>
  <div class="card stack" style="gap:8px"><h3 style="margin:0">Share an idea, feedback or a task of your own</h3><p class="muted" style="margin:0">Something unclear, missing or broken? Tell us. Work in any field? Write a lesson or a real-looking job task for learners: your name goes on what you write, and you get a contributor profile and a reference letter.</p><div class="row" style="justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap"><a class="btn ghost" href="mailto:${HL_MAIL}?subject=${encodeURIComponent('Hristalic: idea, feedback or contribution')}">Write to us</a><span class="small muted" style="margin-left:auto;text-align:right;font-style:italic">${HL_MAIL}</span></div></div>
</section>`;
}
/* Home pages: the same invitation as one slim line, so it does not compete with the main buttons (design audit 2026-12-20). */
function helpGrowLine() {
  return `<p class="help-line">Have an idea, found something broken, or want to write a task? <a href="mailto:${HL_MAIL}?subject=${encodeURIComponent('Hristalic: idea, feedback or contribution')}">Write to us</a></p>`;
}
const HL_MAIL = (window.HRISTALIC_CONFIG && HRISTALIC_CONFIG.contactEmail) || 'hristalic.team@gmail.com';
function viewCat(c, role) {
  const x = CATS[c];
  let body;
  if (c === 'jobs') {
    const taskCard = (k, i, r) => { const t = TRACKS[k], tk = t.tasks[i], ok = P.tasks[tk.id], lock = r && !ok ? taskLock(r, k) : ''; return `
<div class="card ${lock ? 'locked' : ''}">
  <div class="row" style="justify-content:space-between;flex-wrap:nowrap;gap:6px;align-items:flex-start"><span class="track-tag ${t.tag}" style="min-width:0">Uses ${t.name}</span><span class="row" style="gap:6px;flex-wrap:nowrap;flex-shrink:0">${ok ? '<span class="pill ok">Solved</span>' : ''}<span class="pill">${levelName(tk.level)}</span></span></div>
  <div class="brief-head"><span class="avatar">${tk.init}</span><div><b>${tk.from}</b><div class="meta">${tk.role}</div></div></div>
  <h3>${tk.title}</h3>
  <p class="muted small">${shortBrief(tk.brief)}</p>
  <div class="row" style="margin-top:auto">${lock ? `<span class="small muted">🔒 ${esc(lock)}</span>` : r ? (([lab, note]) => lab ? `<button class="btn" data-act="job-start" data-r="${ROLES.indexOf(r)}" data-k="${k}" data-i="${i}">${lab}</button>` : `<span class="small muted">${esc(note)}</span>`)(jobStartState(tk.id)) : `<button class="btn" data-act="open-task" data-k="${k}" data-i="${i}">${ok ? 'Review task' : 'Start task'}</button>`}</div>
</div>`; };
    const jobCard = k => TRACKS[k].tasks.map((_, i) => taskCard(k, i)).join('');
    if (role != null && ROLES[role] && !roleLive(ROLES[role]) && !isAdmin()) return `<div class="stack"><a class="link-btn" href="#jobs" style="align-self:flex-start;text-decoration:none">← Job simulator</a><h1>${ROLES[role].name}</h1>${sectionSoon('This job is coming soon', 'Start with the Data analyst job. More jobs follow.')}</div>`;
    if (role != null && ROLES[role] && view.sub && view.sub.type === 'interview' && view.sub.r === role) return viewInterview(ROLES[role], view.sub);
    if (role != null && ROLES[role]) { const r = ROLES[role]; return `<div class="stack" style="--tc:${r.color}">
  <a class="link-btn" href="#jobs" style="align-self:flex-start;text-decoration:none">← Job simulator</a>
  <h1>${r.name}</h1><p class="lede">${r.what}</p>${jobGuide()}</div>
${roleTips(r)}
<div class="card role stack" style="--tc:${r.color}">
  <div class="row" style="justify-content:space-between"><b>Study path</b><span class="pill">${r.tasks.filter(id => P.tasks[newId(id)]).length} tasks done</span></div>
  <span class="small"><b>Required</b></span>${pathLinks(r.required)}
  ${r.recommended.length ? `<span class="small"><b>Recommended</b></span>${pathLinks(r.recommended)}` : ''}
  <details><summary>What employers expect</summary><ul class="small">${r.expect.map(e => `<li>${e}</li>`).join('')}</ul></details>
  <details><summary>Lessons that raise your level for this role</summary><div class="row" style="gap:6px;margin-top:8px">${roleLevelUp(r).map(lessonLink).join('')}</div></details>
</div>
${interviewCard(r, role)}
${jobLevelCard(r, role)}
${jobTasksSection(r, role, taskCard)}`; }
    if (!isAdmin()) jobsView = 'role';  /* learners see jobs, not a list of every task (plan B.28); admins keep By subject */
    const toggle = !isAdmin() ? '' : `<div class="tabs" role="tablist">${[['role', 'By job role'], ['subject', 'By subject']].map(([v, n]) => `<a href="#jobs" role="tab" data-act="jobs-view" data-v="${v}" class="${jobsView === v ? 'on' : ''}">${n}</a>`).join('')}</div>`;
    body = jobGuide() + jobTip(['pick']) + toggle + (jobsView === 'role'
      ? `<div class="grid3" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">${[...ROLES.keys()].sort((a, b) => roleLive(ROLES[b]) - roleLive(ROLES[a])).map(ri => [ROLES[ri], ri]).map(([r, ri]) => !roleLive(r) && !isAdmin() ? `<div class="card role stack soon" style="--tc:${r.color};gap:8px"><div class="row" style="justify-content:space-between"><h3>${r.name}</h3><span class="pill">Coming soon</span></div><p class="small muted" style="margin:0">${r.what}</p></div>` : `<a class="card role stack" href="#role${ri}" style="--tc:${r.color};text-decoration:none;color:inherit;gap:8px">
  <h3>${r.name}</h3><p class="small muted" style="margin:0">${r.what}</p>
  <div class="row" style="justify-content:space-between;margin-top:auto"><span class="pill">${r.tasks.filter(id => P.tasks[newId(id)]).length} tasks done</span><b class="small" style="color:var(--accent)">Open role →</b></div></a>`).join('')}
  <div class="card role stack soon" style="gap:8px"><div class="row" style="justify-content:space-between"><h3>Your own project</h3><span class="pill">Coming soon</span></div><p class="small muted" style="margin:0">Build a project of your own with real tools, step by step, and show it to employers.</p></div></div>`
      : x.groups.map(g => `<section class="stack"><span class="eyebrow">${g.name}</span><div class="grid3">${g.ks.filter(subjectOpen).map(jobCard).join('')}${g.soon.map(soonCard).join('')}</div></section>`).join(''));
  } else body = (c === 'tools' ? `<section class="stack"><span class="eyebrow">Suggested study paths in Jobs</span><div class="row" style="gap:8px">${ROLES.map((r, i) => roleLive(r) ? `<a class="btn ghost" href="#role${i}" data-act="open-role" data-i="${i}">${esc(r.name)} →</a>` : '').join('')}</div></section>` : '') + `<section class="stack"><span class="eyebrow">Choose a subject</span><div class="grid3" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">${liveFirst(x.items).map(k => GROUPS[k] ? groupCard(k) : trackCard(k)).join('')}</div></section>`;
  return `<div class="stack" style="--tc:${x.color}">
  <a class="link-btn" href="#${c === 'jobs' ? 'home' : 'learn'}" style="align-self:flex-start;text-decoration:none">← ${c === 'jobs' ? 'Home' : 'Learn'}</a>
  <h1>${x.name}</h1><p class="lede">${x.blurb}</p></div>
${introVideo(c)}
${searchBox(c)}
<div id="cat-body" class="stack">
${body}
${x.soon.length ? `<section class="stack"><span class="eyebrow">Coming later</span><div class="grid3">${x.soon.map(soonCard).join('')}</div></section>` : ''}</div>`;
}

const strip = h => String(h || '').replace(/<[^>]+>/g, ' ');
/* Task card text: the first sentence of the brief, at most about 90 characters. */
const shortBrief = h => { const t = strip(h).replace(/\s+/g, ' ').replace(/\s+([.,!?;:])/g, '$1').trim(), m = t.match(/^.{20,}?[.!?](\s|$)/), f = m ? m[0].trim() : t; return esc(f.length > 90 ? f.slice(0, 88).replace(/\s\S*$/, '') + '…' : f); };
function searchIndex(c) {
  const out = [];
  if (c === 'jobs') {
    ROLES.forEach((r, i) => (roleLive(r) || isAdmin()) && out.push({ kind: 'Job role', title: r.name, sub: r.what, href: '#role' + i, text: r.name + ' ' + r.what + ' ' + r.expect.join(' ') }));
    if (isAdmin()) Object.keys(TRACKS).filter(subjectOpen).forEach(k => (TRACKS[k].tasks || []).forEach((tk, i) => out.push({ kind: 'Task · ' + TRACKS[k].name, title: tk.title, sub: tk.from + ', ' + tk.role, k, i, text: tk.title + ' ' + strip(tk.brief) + ' ' + TRACKS[k].name })));
    return out;
  }
  Object.keys(TRACKS).filter(k => catOf(k) === c && subjectOpen(k)).forEach(k => {
    const t = TRACKS[k];
    out.push({ kind: 'Subject', title: t.name, sub: strip(t.intro), href: '#' + k + '-theory', text: t.name + ' ' + strip(t.intro) });
    t.lessons.forEach((l, i) => out.push({ kind: t.name + ' · Lesson ' + (i + 1), title: l.title, sub: l.sum, href: '#' + k + '-theory-' + (i + 1),
      text: l.title + ' ' + l.sum + ' ' + (l.syntax || '') + ' ' + (USE[l.id] || []).join(' ') }));
  });
  return out;
}
function searchResults(c, q) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return null;
  const hits = searchIndex(c).map(it => {
    const title = it.title.toLowerCase(), all = (it.title + ' ' + it.text).toLowerCase();
    if (!words.every(w => all.includes(w))) return null;
    return { it, score: words.filter(w => title.includes(w)).length * 10 + (it.kind === 'Subject' || it.kind === 'Job role' ? 5 : 0) };
  }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 30);
  if (!hits.length) return `<p class="muted">Nothing found for "${esc(q)}". Try a shorter word, like "join", "margin" or "dashboard".</p>`;
  return `<p class="small muted">${hits.length}${hits.length === 30 ? '+' : ''} result${hits.length === 1 ? '' : 's'}</p><div class="stack" style="gap:8px">${hits.map(({ it }) => {
    const inner = `<span class="eyebrow">${esc(it.kind)}</span><b>${esc(it.title)}</b><span class="small muted">${esc(it.sub).slice(0, 140)}</span>`;
    return it.href
      ? `<a class="lesson-item" href="${it.href}" style="text-decoration:none;color:inherit"><span class="stack" style="gap:2px">${inner}</span></a>`
      : `<button class="lesson-item" data-act="open-task" data-k="${it.k}" data-i="${it.i}"><span class="stack" style="gap:2px">${inner}</span></button>`;
  }).join('')}</div>`;
}
function searchBox(c) {
  const ph = { foundations: 'Search subjects and lessons, e.g. GDPR, margin, median', tools: 'Search tools and lessons, e.g. JOIN, SUMIFS, DAX', jobs: 'Search job roles and tasks, e.g. marketing, close, dashboard' }[c] || 'Search';
  return `<div class="search" role="search"><label class="sr-only" for="cat-search">Search ${esc(CATS[c].name)}</label>
  <input id="cat-search" type="search" data-c="${c}" placeholder="${ph}" autocomplete="off" value="${esc(catQuery[c] || '')}"></div>
  <div id="cat-results" aria-live="polite"></div>`;
}
const catQuery = {};
document.addEventListener('input', e => {
  if (e.target.id !== 'cat-search') return;
  const c = e.target.dataset.c, q = e.target.value; catQuery[c] = q;
  const res = searchResults(c, q), box = document.getElementById('cat-results'), main = document.getElementById('cat-body');
  box.innerHTML = res || ''; if (main) main.style.display = res ? 'none' : '';
  const need = c === 'jobs' ? [] : Object.keys(TRACKS).filter(k => catOf(k) === c);
  if (res && !tracksLoaded(need)) loadTracks(need).then(() => {
    const el = document.getElementById('cat-search');
    if (el && el.dataset.c === c && el.value === q) el.dispatchEvent(new Event('input', { bubbles: true }));
  }, () => {});
});

function trackHeader(k, tab) {
  const t = TRACKS[k];
  const c = catOf(k), g = groupOf(k);
  return `<div class="stack" style="--tc:${t.color}">
  <a class="link-btn" href="#${g || c}" style="align-self:flex-start;text-decoration:none">← ${g ? GROUPS[g].name : CATS[c].name}</a>
  <div class="row" style="justify-content:space-between;align-items:center;gap:8px"><span class="row" style="gap:6px"><span class="track-tag ${t.tag}">${t.name}</span>${hasAccount() && subjectGrade(k) ? `<span class="pill ok" title="All lessons up to this level are done">Grade: ${subjectGrade(k)}</span>` : ''}</span>${updatedTag(subjectUpdated(k))}</div>
  <div class="row" style="justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px"><h1 style="margin:0;min-width:0;overflow-wrap:anywhere">${t.name}</h1>${(() => { const st = trackStats(k); return `<span class="row" style="gap:10px;align-items:center;flex-wrap:nowrap"><span class="small muted" style="text-align:right">${st.lessons}/${st.n} lessons${st.bonus ? ` · +${st.bonus} bonus` : ''}<br>${st.stars}/${openTests(t).length * 3} stars · ${st.tasks}/${t.tasks.length} tasks</span>${ring(st.pct, 72)}</span>`; })()}</div>
  <p class="lede">${t.intro}</p>
  ${!subjectLive(k) ? '<div class="msg info small">Admin view: this subject is coming soon and closed for learners.</div>' : ''}
  ${useFor(k)}
  <nav class="tabs" aria-label="${t.name} sections">
    ${[...(t.setup ? ['setup'] : []), ...(t.datasets ? ['data'] : []), 'theory', 'test', 'practice'].map(x => `<a href="#${k}-${x}" class="${tab === x ? 'on' : ''}">${{ setup: 'Setup', data: 'Datasets', theory: 'Theory', test: 'Knowledge test', practice: 'Practice' }[x]}</a>`).join('')}
  </nav></div>`;
}

function viewSubjectSoon(k) {
  const t = TRACKS[k], c = catOf(k), g = groupOf(k);
  return `<div class="stack" style="--tc:${t.color}"><a class="link-btn" href="#${g || c}" style="align-self:flex-start;text-decoration:none">← ${g ? GROUPS[g].name : CATS[c].name}</a>
  <h1>${t.name}</h1><p class="lede">${t.intro}</p>${sectionSoon('This subject is coming soon', 'Open now: SQL for analysis, Excel, Data thinking and Math.')}</div>`;
}
function viewTheory(k) {
  const t = TRACKS[k];
  if (view.sub && view.sub.type === 'lesson') return viewLesson(k, view.sub.i);
  return trackHeader(k, 'theory') + `<section class="stack" style="--tc:${t.color}">${t.guide || ''}${t.levelsGuide ? tierPicker(t) : ''}
  ${t.lessons.map((l, i) => `<button class="lesson-item" data-act="open-lesson" data-i="${i}" data-tier="${l.tier || ''}" data-kind="${l.kind || ''}">
    <span class="dot ${P.lessons[l.id] ? 'done' : ''}">${P.lessons[l.id] ? '✓' : l.status === 'soon' ? '…' : lessonOpen(t, i) ? i + 1 : '🔒'}</span>
    <span class="stack" style="gap:2px"><b>${l.title}${l.tier ? ` <span class="pill lv-${l.tier.split(' ')[0]}">${l.tier}</span>` : ''}${l.kind ? ` <span class="pill kind">${l.kind}</span>` : ''}${l.status === 'soon' ? ' <span class="pill">Coming soon</span>' : ''}</b><span class="small muted">${l.sum}</span>${l.before ? `<span class="small" style="color:var(--accent)">Learn first: ${TRACKS[l.before.k].name} · ${TRACKS[l.before.k].lessons[l.before.i].title}${P.lessons[TRACKS[l.before.k].lessons[l.before.i].id] ? ' ✓' : ''}</span>` : ''}</span>
  </button>`).join('')}
  <p class="small muted">${hasAccount() ? `Finish a lesson by passing its quiz. Know a level already? <a href="#${k}-test">Take its level test</a>: 2 stars or more marks all its lessons done.` : 'Without an account you can read the Basic lessons (🔒 = needs a free account). Quizzes, tests and practice need an account.'}${t.setup ? ` Want to practise on a real server too? See <a href="#${k}-setup">Setup</a>.` : ''}</p>
</section>`;
}

function tierPicker(t) {
  const n = tier => t.lessons.filter(l => l.tier === tier).length;
  return `<div class="tierpick" role="group" aria-label="Choose a level">
  <button class="tierbtn on" data-tierf=""><b>All</b><span class="small">${t.lessons.length} lessons</span></button>
  ${[...t.levelsGuide, ...(t.levelsGuide.some(g => g[0] === 'Bonus') ? [] : [['Bonus', 'Extra lessons. They do not count in your progress.']])].map(([name, d]) => `<button class="tierbtn lv-${name}" data-tierf="${name}" title="${esc(d)}"><b>${name}</b><span class="small">${n(name) ? n(name) + (n(name) === 1 ? ' lesson' : ' lessons') : '0 · none yet'}</span></button>`).join('')}</div>${kindPicker(t)}`;
}
function kindPicker(t) {
  const kinds = [...new Set(t.lessons.map(l => l.kind).filter(Boolean))];
  if (!kinds.length) return '';
  const n = k => t.lessons.filter(l => l.kind === k).length;
  return `<div class="kindpick row" role="group" aria-label="Bonus lesson type" hidden style="flex-wrap:wrap;gap:6px;margin-top:8px"><span class="small muted" style="align-self:center">Type:</span>
  <button class="pill kind kindbtn on" data-kindf="">All types</button>${kinds.map(k => `<button class="pill kind kindbtn" data-kindf="${k}">${k} · ${n(k)}</button>`).join('')}</div>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-kindf]'); if (!b) return;
  const f = b.dataset.kindf;
  document.querySelectorAll('[data-kindf]').forEach(x => x.classList.toggle('on', x === b));
  document.querySelectorAll('.lesson-item[data-tier="Bonus"]').forEach(x => { x.style.display = !f || x.dataset.kind === f ? '' : 'none'; });
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-tierf]'); if (!b) return;
  const f = b.dataset.tierf;
  document.querySelectorAll('[data-tierf]').forEach(x => x.classList.toggle('on', x === b));
  document.querySelectorAll('.lesson-item[data-tier]').forEach(x => { x.style.display = !f || x.dataset.tier === f ? '' : 'none'; });
  const kp = document.querySelector('.kindpick'); if (kp) { kp.hidden = f !== 'Bonus'; kp.querySelectorAll('[data-kindf]').forEach(x => x.classList.toggle('on', !x.dataset.kindf)); }
});

/* Lesson quiz. Two question types:
   choice: { q, o: [options, correct first], a: 0, e }
   code:   { q, code: [parts of one code example], a: index of the right part, e }  -> the learner taps a part of the code
   One try per question. Pass = at most 1 mistake. Saved per user in P.quiz[lessonId] = { first_pass, last_try } (dates only, no scores). */
const QUIZ_MAX_MISTAKES = 1;
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
/* Every date on the site is written YYYY-MM-DD (plan B.29). */
const fmtDay = s => s ? String(s).slice(0, 10) : '';
function quizState(id) {
  const r = (P.quiz || {})[id];
  if (r && r.first_pass) return { cls: 'ok', label: 'Passed', note: 'on ' + fmtDay(r.first_pass) };
  if (P.lessons[id] === 'test') return { cls: 'ok', label: 'Passed by test', note: 'you passed the level test' };
  if (P.lessons[id]) return { cls: 'ok', label: 'Passed', note: 'earlier version of the quiz' };
  if (r && r.last_try) return { cls: 'bad', label: 'Not passed', note: 'last try ' + fmtDay(r.last_try) };
  return { cls: '', label: 'Not started', note: '' };
}
function quizStatusCard(l) {
  const s = quizState(l.id), nc = l.quiz.filter(q => q.code).length;
  return `<div class="card stack">
  <div class="qstatus"><div class="stack" style="gap:4px"><b>Lesson quiz</b><span class="small muted">${l.quiz.length} questions${nc ? ` (${nc} on code)` : ''} · pass with at most ${QUIZ_MAX_MISTAKES} mistake · one try per question</span></div>
  <div class="row" style="gap:8px;align-items:center"><span class="pill ${s.cls}">${s.label}</span>${s.note ? `<span class="small muted">${s.note}</span>` : ''}</div></div>
  <div class="row"><button class="btn" data-act="quiz-start">${s.label === 'Not started' ? 'Start quiz' : s.label === 'Passed' ? 'Take it again' : 'Try again'}</button></div>
  <p class="small muted" style="margin:0">The lesson counts as done when the quiz is passed. Only the result is kept: passed or not, and the date.</p></div>`;
}
function quizBlock(qs, prefix) {
  return qs.map((qq, n) => { if (qq.code) return `<div class="q" data-q="${prefix}-${n}" data-a="${qq.a}">
  <b>${n + 1}. ${esc(qq.q)}</b><span class="small muted">Tap the part of the code.</span>
  <pre class="qcode">${qq.code.map((c, j) => { const m = c.match(/^(\n?)( *)([\s\S]*)$/); return (m[1] || (j ? ' ' : '')) + m[2] + `<span class="cpart" role="button" tabindex="0" data-act="lesson-ans" data-o="${j}">${esc(m[3])}</span>`; }).join('')}</pre>
  <div class="fb" aria-live="polite"></div></div>`;
  const ord = shuffle(qq.o.length); return `<div class="q" data-q="${prefix}-${n}" data-a="${qq.a}">
  <b>${n + 1}. ${esc(qq.q).replace(/\n/g, '<br><code>').replace(/(<code>.*)$/, '$1</code>')}</b>
  <div class="opts">${ord.map(o => `<button class="opt" data-act="lesson-ans" data-o="${o}">${esc(qq.o[o])}</button>`).join('')}</div>
  <div class="fb" aria-live="polite"></div></div>`; }).join('');
}

/* Worked examples per lesson (step 3). They live in content/<subject>.js under examples and are added here when the subject loads.
   On SQL subjects the result is calculated live on the Hristalic Corporation data. */
const EX = {};

const USE = {
  'dataviz-what': ['Deciding between a chart and a table for a request', 'Naming chart parts when you discuss a report with a colleague', 'Writing chart titles that say the message'],
  'dataviz-question': ['Every chart request from a manager', 'Planning the slides of a monthly report', 'Choosing visuals in Power BI, Tableau, Looker Studio or Excel'],
  'dataviz-bar': ['Revenue, orders or returns by city, product or channel', 'Top 10 lists in reports', 'Comparing this year and last year per item (grouped bars)'],
  'dataviz-line': ['Monthly revenue and order trends', 'Website visits per day', 'Comparing a few products or regions over time'],
  'dataviz-kpi': ['The top row of every dashboard', 'Weekly management emails', 'Tracking a target through the month'],
  'dataviz-table': ['Detail pages under a dashboard', 'Lists people search for their own row', 'Exports for finance and accounting'],
  'dataviz-design': ['Cleaning up default charts from Excel or BI tools', 'Preparing slides for managers', 'Making reports readable for colour-blind colleagues'],
  'dataviz-scatter': ['Price against units sold', 'Marketing spend against sales by channel', 'Finding unusual customers or stores (outliers)'],
  'dataviz-heatmap': ['Orders or support tickets by weekday and hour', 'Sales by product and month', 'Cohort tables of customer retention'],
  'dataviz-bullet': ['Sales against target per person or store', 'Budget used against budget', 'Delivery time against the promised time'],
  'dataviz-stacked': ['Revenue by region split into product groups', 'Share of channels in each month (100% stacked)', 'Replacing several pie charts'],
  'dataviz-waterfall': ['Explaining profit changes year on year', 'From gross to net revenue', 'Customer movements: start, new, lost, end'],
  'dataviz-hist': ['Spread of order amounts, salaries or ages', 'Checking data before you report an average', 'Delivery or response times'],
  'dataviz-box': ['Comparing couriers, stores or teams by time or amount', 'Finding outliers in a group', 'Salary bands across departments'],
  'dataviz-care': ['Answering requests for gauges and speedometers', 'Website flow analysis (Sankey)', 'Revenue and a rate in one picture'],
  'dataviz-pie': ['Simple two-part shares (phone vs computer)', 'Exploring many products by category (treemap)', 'Explaining why you replaced a pie with bars'],
  'dataviz-dashboard': ['Weekly sales and marketing dashboards', 'Management overviews', 'Self-service reports with filters'],
  'dataviz-trap-axis': ['Reviewing charts before they go to managers', 'Spotting misleading charts in the news or competitor reports', 'Setting axis limits in Excel and BI tools'],
  'dataviz-trap-3d': ['Replacing 3D charts in old reports', 'Reviewing infographics', 'Keeping charts honest in presentations'],
  'dataviz-trap-colour': ['Choosing a report colour palette', 'Making charts accessible', 'Keeping colours the same across pages'],
  'sql-intro': ['Pulling numbers for a report straight from the company database', 'Answering a manager\'s ad hoc question ("how many orders yesterday?") without waiting for IT', 'Checking whether a dashboard number is right by querying the source'],
  'sql-comment': ['A header on every saved query: purpose, who asked, date, source', 'Explaining a business rule, such as what counts as revenue', 'Switching a filter off while testing (commenting out)'],
  'sql-data': ['Opening an unknown table for the first time: what does one row mean?', 'Spotting NULLs before they break a count or a filter', 'Explaining a table to a colleague or in documentation'],
  'sql-types': ['A sum fails or a sort looks wrong: check if numbers are stored as text', 'Designing a new table or an import file', 'Comparing dates: make sure the column really is a date'],
  'sql-struct': ['Connecting to a new server: find the right database and schema', 'Writing database.table or schema.table when two tables share a name', 'Asking for access: say exactly which schema you need'],
  'sqleng-create': ['A small lookup table, such as targets per city or a holiday calendar', 'A sandbox copy to experiment on', 'Saving a cleaned result for a project'],
  'sqleng-insert': ['Loading a few manual values (targets, mappings) into a table', 'Copying results into a sandbox table', 'Building test data'],
  'sqleng-update': ['Fixing a wrong value after it is confirmed (a typo in a city name)', 'Marking rows, e.g. setting is_checked = 1 after a review', 'Filling a new column for existing rows'],
  'sqleng-delete': ['Removing test or duplicate rows from your own sandbox', 'Erasing a person\'s data after a GDPR request (with approval)', 'Clearing a staging table before a fresh load'],
  'sqleng-truncate': ['Emptying a report or staging table before reloading it', 'Resetting a practice table on your local server', 'Knowing why TRUNCATE is not allowed on business tables'],
  'sql-1': ['First look at which columns a table has: SELECT *', 'Pulling only the columns a report needs', 'Every query you will ever write starts here'],
  'sql-limit': ['First look at a big table: SELECT * … LIMIT 10', 'Top lists: the 10 biggest orders or best-selling products (ORDER BY … DESC LIMIT 10)', 'Showing results page by page in an app (LIMIT … OFFSET …)', 'Testing a heavy query on a few rows before running it on all of them'],
  'sql-as': ['Giving calculated columns readable names', 'Making result headers match what the report or Excel file expects', 'Short table aliases when a query uses several tables'],
  'sql-uniq': ['A list of the different values in a column: cities, statuses, categories', 'Removing exact copies after a file was loaded twice (DISTINCT *)', 'Checking which combinations exist, e.g. which customers ordered from which city'],
  'sql-dims': ['Planning a report: which columns to group by, which to add up', 'Spotting a wrong query that sums an ID or groups by an amount', 'Talking to BI tools, which use the same two words'],
  'sql-2': ['Showing a list in a fixed, readable order (by city, then date)', 'Finding the biggest or smallest values with ORDER BY … DESC', 'Making results stable so two runs can be compared'],
  'sql-where': ['Keeping only the period, city or status a question is about', 'Excluding test orders or internal accounts', 'Finding specific records, e.g. one customer\'s orders'],
  'sql-in': ['Filtering a few cities, categories or statuses at once', 'Excluding test accounts or cancelled orders with NOT IN', 'Checking a list of order numbers someone sent you'],
  'sql-between': ['Orders of one period (a week, a month)', 'Price or amount bands, e.g. €100 to €300', 'Finding values outside a normal range with NOT BETWEEN'],
  'sql-like': ['Finding products, customers or cities by part of a name', 'Emails at one domain, or excluding internal accounts with NOT LIKE', 'Codes that follow a pattern, like P0_'],
  'sql-ops': ['Combining rules: delivered AND (Balti OR big orders)', 'Excluding several values at once with NOT / NOT IN', 'Finding records where exactly one of two conditions is true (XOR)'],
  'sqleng-index': ['A report query on a big table is slow', 'Choosing which columns to filter on in a scheduled query', 'Talking to a database admin about performance'],
  'sql-agg': ['Headline numbers: total revenue, number of orders, average order', 'Quick checks: smallest and biggest values, number of rows', 'Comparing COUNT(*) with COUNT(column) to find missing values'],
  'sql-3': ['Any "per something" question: revenue per city, orders per day', 'Building the table behind a bar chart', 'Checking that group totals add up to the overall total'],
  'sql-gbsteps': ['Understanding why a GROUP BY total looks wrong', 'Explaining a result to a colleague step by step', 'Checking a total by hand on a small sample'],
  'sql-distinct': ['A list of the different values in a column (for a filter or a check)', 'Counting different customers or products with COUNT(DISTINCT …)', 'Seeing which combinations exist, e.g. city and status'],
  'sql-having': ['Keeping only groups above a threshold: cities with 100+ orders', 'Finding customers who ordered more than once', 'Finding duplicate keys: GROUP BY id HAVING COUNT(*) > 1'],
  'sql-hw': ['Filtering rows and groups in one report: delivered orders, cities above €450', 'Speeding up queries by filtering rows early with WHERE', 'Explaining why a condition must move from WHERE to HAVING'],
  'sql-exec': ['Reading an error like "misuse of aggregate" or "unknown column"', 'Deciding where a condition goes: WHERE or HAVING', 'Writing efficient queries that drop rows early'],
  'sql-casegroup': ['Size or price bands in a report: orders and revenue per band', 'Merging cities into regions, or products into families', 'Showing groups in a business order instead of A to Z'],
  'sql-logic': ['A simple flag: OK or Problem, paid or unpaid', 'Merging several values into one label with IN', 'Marking rows that need action'],
  'sql-if': ['A quick yes/no label: counts in revenue or not, paid or unpaid', 'Flagging rows that need action (e.g. no email, call instead)', 'A two-way split for a chart: Large vs Small orders'],
  'sql-null': ['Showing a default instead of an empty cell in a report', 'Picking the first available contact: phone, else email', 'Showing 0 instead of NULL for groups with no matching rows'],
  'sql-nullif': ['Rates and averages per group where a group can be 0 (safe division)', 'Ignoring placeholder 0 or empty-text values in totals', 'Safe division plus a 0 for the final report'],
  'sql-gbcalc': ['Grouping by bands or buckets made with CASE (order size, age group)', 'Grouping by part of a date: month, week, weekday', 'Grouping cleaned values, e.g. UPPER(TRIM(city))'],
  'sql-unionall': ['Combining tables with the same layout: two years, two shops, two systems', 'One list from customers and employees', 'Adding a TOTAL row under a grouped result'],
  'sql-union': ['A list of different values found in either of two sources', 'Comparing two lists with INTERSECT and EXCEPT', 'Knowing when NOT to use UNION: totals and counts'],
  'sql-keys': ['Checking a column is unique before joining on it', 'Understanding how tables link in a new database', 'Finding orders that point to customers that do not exist'],
  'sql-join': ['Adding names or categories from another table to your numbers', 'Building one wide table for a report', 'Checking that two systems use the same codes before combining them'],
  'sql-jointypes': ['Finding what is missing with LEFT JOIN: customers without orders, products never sold', 'Keeping every row of the main table in a report', 'Comparing two lists from different systems (FULL JOIN)', 'Every city with every month to show zero sales (CROSS JOIN)'],
  'sql-joinrel': ['Checking row counts before and after a join', 'Avoiding double-counted revenue when joining order lines', 'Reading a database diagram: which tables are 1:N or N:M'],
  'sqleng-insertsel': ['Refreshing a report table from a query every night', 'Saving a snapshot of the data for an audit', 'Archiving old rows before deleting them'],
  'sqleng-deletepart': ['Removing old cancelled or test records only', 'Deleting order lines whose order was cancelled', 'Removing the extra copies after a double import', 'Cleaning up a huge log table in batches'],
  'sql-join11': ['Building every product-size or city-month combination', 'Copying a table structure before loading a new file', 'Writing filters that are easy to switch on and off'],
  'sqleng-backup': ['Copying a table before a risky UPDATE or DELETE', 'Restoring rows deleted by mistake', 'Knowing how DBAs back up and restore whole databases'],
  'sql-dates': ['Last 7, 30 or 90 days reports', 'Deadlines: return, payment and delivery dates', 'Finding the comparison date for last month or last year'],
  'sql-datefmt': ['Dates in the format a report or country expects', 'Loading files with dates written as text', 'Avoiding wrong sorting in monthly reports'],
  'sqleng-constraints': ['Understanding what a table guarantees about its data', 'Designing your own report and lookup tables', 'Talking with engineers about data quality at the source'],
  'sqleng-cons-keys': ['Choosing the id and unique columns of a new table', 'Understanding gaps in auto-numbered ids', 'Picking the right kind of index'],
  'sqleng-cons-check': ['Stopping impossible values such as negative amounts', 'Filling in standard values automatically', 'Preventing orphan rows between tables'],
  'sqleng-inject': ['Writing safe queries in tools that take input from others', 'Understanding why applications use limited accounts', 'Recognising attack attempts in logs'],
  'sqleng-inj-1eq1': ['Spotting OR 1=1 in web or database logs', 'Explaining a data leak in a security review', 'Checking that inputs are validated'],
  'sqleng-inj-or': ['Understanding why passwords are stored as hashes', 'Spotting attacks on login forms', 'Reviewing how a small internal tool checks users'],
  'sqleng-inj-batch': ['Understanding why applications send one statement at a time', 'Spotting ; DROP or ; UPDATE in logs', 'Explaining why the web account has no DROP rights'],
  'sqleng-prepared': ['Writing safe dynamic SQL inside procedures', 'Reviewing scripts that take input from users', 'Explaining to a developer why a query is unsafe'],
  'sqleng-alter': ['Adding a column that a new report needs', 'Fixing a badly named column', 'Making a text column longer'],
  'sqleng-alterview': ['Adding a metric to a shared view', 'Fixing a definition without breaking dashboards', 'Keeping view permissions while changing it'],
  'sqleng-set': ['Correcting several columns in one UPDATE', 'Keeping script values in variables', 'Fixing encoding or time zone for your connection'],
  'sqleng-alterproc': ['Fixing a bug in a nightly procedure', 'Deploying a new version safely', 'Keeping permissions after a change'],
  'sqleng-execcall': ['Running a report procedure by hand', 'Getting a row count back from a procedure', 'Giving a colleague the right to run, not change'],
  'sql-subq': ['Comparing rows with an average or a maximum', 'Customers who did, or never did, something', 'Aggregating a result a second time'],
  'sql-calc': ['Line totals: quantity × price', 'Prices with and without VAT, discounts', 'Filtering and sorting by a calculated value'],
  'sql-divtrap': ['Percentages and rates that do not turn into 0', 'Conversion and return rates', 'Ratios where the bottom number can be 0'],
  'sql-num': ['Rounding money for reports', 'Packing and capacity calculations', 'Splitting rows into groups with MOD'],
  'sql-isnull': ['Finding customers without an email or phone', 'Data-quality checks: which rows are incomplete', 'Keeping unknown values in a filter on purpose'],
  'sql-cast': ['Turning text prices and quantities from a file into numbers', 'Turning text dates into real dates', 'Sorting codes stored as text'],
  'sql-pivot': ['Cross tables for managers: cities by categories', 'Status counts side by side', 'Monthly columns in one report row'],
  'sql-selfjoin': ['Employees with their managers', 'Repeat purchases by the same customer', 'Finding duplicate records'],
  'sql-winmore': ['Share of total without subqueries', 'Customer segments by quartile', 'First purchase date on every row'],
  'sql-topn': ['Top products per category', 'Latest order or status per customer', 'A classic interview task'],
  'sqleng-trans': ['Changes that must succeed together, like stock moves', 'Checking a risky UPDATE before saving it', 'Understanding locks and waiting queries'],
  'sqleng-upsert': ['Daily loads that can safely run twice', 'Keeping a price or status table up to date', 'Syncing a table from a file or another system'],
  'sqleng-explain': ['Finding why a report query is slow', 'Checking that an index is really used', 'Rewriting filters so they can use indexes'],
  'sqleng-func': ['One shared rule for VAT, bands or flags', 'Shorter, more readable report queries', 'Knowing when a procedure fits better'],
  'sqleng-grant': ['Read-only access for analysts', 'Separate rights for jobs and applications', 'Access reviews and leavers'],
  'sql-intersect': ['Customers in both or only one segment', 'Proving two tables hold the same rows', 'Finding rows lost in a migration'],
  'sql-recursive': ['Org charts and category trees', 'Calendars with days that have no data', 'Number series for tests and reports'],
  'sqleng-trigger': ['Audit logs of price or status changes', 'Keeping updated_at columns correct', 'Rules a CHECK cannot express'],
  'sqleng-json': ['Reading API and app event data', 'Flexible product attributes', 'Building JSON for apps'],
  'sql-median': ['Typical order value next to the average', 'Delivery time P90 targets', 'Spotting skewed data'],
  'sql-rcp-periods': ['Monthly management reports', 'Week-over-week dashboards', 'Year-over-year growth'],
  'sql-rcp-cohort': ['Are new customers coming back?', 'Comparing campaigns by customer quality', 'Retention dashboards'],
  'sql-rcp-funnel': ['Finding where buyers drop off', 'Comparing devices or traffic sources', 'Checking A/B test effects on steps'],
  'sql-rcp-checks': ['Checks before every report', 'Proving totals to finance', 'Catching broken loads early'],
  'git-1': ['Keeping SQL and notebooks with full history', 'Finding when a report definition changed', 'Working on shared code without emailing files'],
  'git-2': ['The daily pull, commit, push routine', 'Writing commit messages reviewers understand', 'Keeping data and secrets out of repos'],
  'git-3': ['Getting a report change reviewed before it goes live', 'Reviewing colleagues\' SQL', 'Working in parallel without breaking main'],
  'git-4': ['Resolving conflicts on shared SQL files', 'Undoing a bad change safely', 'Tracing where a wrong number came from'],
  'git-5': ['Setting up an analytics repository', 'Working with dbt and CI/CD', 'Your first week in a data team'],
  'ga4-1': ['Understanding web and app data', 'Talking with developers about tracking', 'Reading GA4 reports correctly'],
  'ga4-2': ['Writing a tracking plan', 'Checking that purchases are tracked correctly', 'Marking key events for marketing'],
  'ga4-3': ['Engagement and bounce analysis', 'Explaining user counts to managers', 'Comparing landing pages'],
  'ga4-4': ['Tagging campaign links with UTMs', 'Channel and campaign reports', 'Explaining attribution differences'],
  'ga4-5': ['Funnel and path analysis', 'Explaining gaps between GA4 and orders', 'Deciding when to use BigQuery'],
  'bigquery-1': ['Querying a company warehouse', 'Understanding why some queries are fast', 'Practising in the free sandbox'],
  'bigquery-2': ['Keeping query costs low', 'Checking a query before running it', 'Explaining a cloud bill'],
  'bigquery-3': ['Designing big tables', 'Making dashboards cheap and fast', 'Querying day-sharded exports'],
  'bigquery-4': ['Shorter top-N and latest-row queries', 'Working with nested app data', 'Sharing data without personal columns'],
  'bigquery-5': ['Exact web analytics from raw events', 'Joining GA4 data with orders', 'Building session and funnel tables'],
  'datathink-norm': ['Understanding why company data is split into many tables', 'Finding which table holds a fact, and which key joins it', 'Spotting a wide sheet that will cause update mistakes'],
  'datathink-star': ['Querying a data warehouse', 'Building a model in Power BI, Tableau or Looker', 'Explaining why row counts grew after a join'],
  'sql-trapfan': ['Revenue looks too high after adding a table', 'Combining order totals with item details', 'Reviewing a colleague\'s query'],
  'sql-trapmiss': ['Totals drop after a join', 'Joining data from two systems', 'Finding orders without a customer'],
  'sql-trapcheck': ['Before publishing any report that joins tables', 'Explaining why a number changed', 'Monthly report health checks'],
  'sql-rollup': ['Reports with subtotals per region', 'Finance tables with a grand total row', 'Exporting a ready table to Excel'],
  'sql-calendar': ['Daily and weekly charts without gaps', 'Correct averages per day', 'Showing cities or products with zero sales'],
  'sql-fast': ['Slow report queries', 'Cutting BigQuery costs', 'Working on a shared production server'],
  'sql-notin': ['Customers who never ordered', 'Products never sold', 'Checking lists against each other'],
  'math-ratio': ['Combining conversion rates across channels', 'Margin of several stores together', 'Average price and average per day'],
  'datathink-kpi': ['Agreeing a metric definition with a manager', 'Building a metric dictionary', 'Choosing KPIs for a dashboard'],
  'datathink-salesm': ['Monthly sales reports', 'Explaining why revenue went down', 'Comparing periods fairly'],
  'datathink-custm': ['Customer health reports', 'Retention and churn analysis', 'Evaluating loyalty programs'],
  'datathink-rfm': ['Choosing who gets a campaign', 'Win-back of customers at risk', 'Customer segments in CRM'],
  'datathink-abc': ['Stock planning', 'Choosing products for the homepage', 'Cleaning up the product range'],
  'datathink-outlier': ['Checking data before a report', 'Explaining a strange average', 'Fraud and error checks'],
  'sql-rcp-rfm': ['CRM segment lists', 'Campaign audiences', 'Customer value reports'],
  'sql-rcp-abc': ['Category management', 'Stock priorities', 'Range reviews'],
  'sql-rcp-outliers': ['Automated data checks', 'Finding typos in amounts', 'Fraud screening'],
  'sql-rcp-islands': ['Customer streaks', 'Out-of-stock periods', 'Days without orders or with site downtime'],
  'sql-explore': ['Your first day with a new database', 'Finding where a column lives', 'Checking a table before using it in a report'],
  'datathink-meta': ['Checking if a table is fresh before a report', 'Finding the official table and its owner', 'Reading types before calculating'],
  'datathink-tz': ['Matching GA4 or BigQuery numbers with the shop database', 'Month-end reports', 'Hour-of-day analysis'],
  'sql-condsum': ['Net and gross revenue side by side', 'Average, smallest and biggest order of one status or segment', 'One-query KPI tables per group'],
  'sql-condcount': ['Counting returns and cancellations per city', 'Different customers with a condition (who returned, who bought Electronics)', 'The counts behind conversion and return rates'],
  'sql-rates': ['Return and conversion rates per group', 'Each city\'s or product\'s share of total revenue', 'Comparing a group with the company rate'],
  'datathink-rates': ['Reading any percentage in a report: of what?', 'Writing the base into a metric definition', 'Explaining percent vs percentage points to a manager'],
  'sql-ymd': ['Monthly and yearly reports', 'Filtering whole months', 'Comparing the same day across months'],
  'sql-datetime': ['Reports from timestamped data', 'Orders per hour of the day', 'Correct month filters on DATETIME'],
  'sql-fmtissue': ['Importing dates from Excel or CSV files', 'Month filters that work in every month', 'Cleaning mixed formats'],
  'sql-tzissue': ['Monthly reports from UTC data', 'Matching GA4 or BigQuery with local systems', 'Explaining month-end differences'],
  'sql-dedup': ['Cleaning a file that was loaded twice', 'Keeping the latest version of a record', 'Checking a key before joining'],
  'sql-rand': ['Spot-checking random rows', 'Random A/B groups', 'Picking winners or samples fairly'],
  'datathink-bool': ['Writing any filter in Excel, SQL or a dashboard', 'IF and CASE decisions', 'Counting rows that meet a rule'],
  'sqleng-catalog': ['Checking a table before ALTER, DROP or a big UPDATE', 'Documenting a database', 'Finding missing keys and indexes when queries are slow'],
  'privacy-6': ['Checking your code before you share it or push it to Git', 'Setting up a new project or scheduled job', 'Code reviews of colleagues'],
  'sqleng-drop': ['Rebuild scripts for report and staging tables', 'Cleaning up temporary and test objects', 'Setup scripts that must run more than once'],
  'sqleng-droptable': ['Removing your own old work tables in a sandbox', 'Cleaning up after testing on your own MySQL server', 'A reviewed release script that replaces an old table (run by an engineer or administrator)'],
  'sql-keywords': ['Reading a colleague\'s query and telling keywords from table and column names', 'Understanding a syntax error message and finding the mistake', 'Translating a query from MySQL to the database your company uses by searching for the equivalent'],
  'sql-gborder': ['Ranking cities, products or sales people by revenue', 'Top 5 or bottom 5 lists for a weekly report', 'Showing groups in a fixed order (A → Z) with the best item first inside each group'],
  'sql-trapdistinct': ['Reviewing a report query where someone added DISTINCT to "remove duplicates"', 'Checking a revenue number that changed after a new JOIN', 'Explaining to a colleague why their total is too high or too low'],
  'sqleng-castdeep': ['Finding values that will not convert before changing a column type', 'Explaining slow queries caused by comparing text with numbers', 'Choosing the right column type when creating a table'],
  'sql-substr': ['Domain and user name from an email', 'A fixed part of a code or reference number', 'The piece before or after a separator with SUBSTRING_INDEX'],
  'sql-strsplit': ['Splitting full names for a mailing list', 'Building initials or short labels', 'Fixing capitals in names typed by people'],
  'sql-grpconcat': ['All products of an order in one cell', 'Which categories, cities or channels a customer used', 'Short readable lists in a report'],
  'sql-pad': ['Order and invoice codes with leading zeros', 'Codes in the exact form another system expects', 'Quick text bar charts'],
  'sql-dateshow': ['Dates in the format a report or country expects', 'Month labels for charts', 'Month start and month end for monthly reports'],
  'sql-datediff': ['Days since the last order, delivery times', 'Tenure, age and months as a customer', 'Flagging late or overdue items'],
  'sql-subqfrom': ['Averages of totals: average revenue per customer or per city', 'Filtering a grouped result before joining it to more tables', 'Comparing each row with its group average'],
  'sql-debug': ['A report total that does not match finance', 'Checking every join in a long query', 'Fixing a query a colleague wrote'],
  'sql-joinmulti': ['Reports that need names, categories and amounts from different tables', 'Customer x category or city x product analyses', 'Following a data model from one table to another'],
  'sql-joingroup': ['Revenue per category, brand or region from a lookup table', 'Lists of all customers or products with 0 where nothing happened', 'Checking that a joined total still equals the original total'],
  'sql-andor': ['Filters that mix several cities, categories or channels with a status', 'Reviewing a colleague\'s query that gives "slightly too much"', 'CASE WHEN rules with both AND and OR'],
  'sql-ties': ['Top N products, customers or stores in a report', 'Latest order or status per customer with ROW_NUMBER', 'Paging through results with LIMIT and OFFSET'],
  'sql-fakenull': ['Delivery and payment dates filled with 1900-01-01 or 9999-12-31', "Surveys and CRM fields with N/A, -, 'unknown'", 'Amounts or stock where 0 or -1 means "not counted"'],
  'sql-numtext': ['Price lists and orders from partner files and marketplaces', 'Excel exports with currency signs or decimal commas', 'Checking a CSV import before trusting its totals'],
  'sql-testdata': ['Excluding QA, test and staff accounts from sales reports', 'Checking a sudden spike before a release date', 'Building one shared "real orders" view for the team'],
  'sql-rcp-newret': ['Monthly report: new vs returning customers and their revenue', 'Checking whether a campaign brought new people or existing ones', 'The first step before cohorts and retention'],
  'sql-rcp-reconcile': ['Checking a new report against the old one before switching', 'Comparing the shop database with an accounting or ERP export', 'Daily check that a data load arrived complete'],
  'sql-rcp-buckets': ['Order size distribution for a pricing or delivery-fee decision', 'Age, salary or delivery-time ranges in HR and operations reports', 'Checking the shape of data before choosing average or median'],
  'sql-rcp-basket': ['"Customers also bought" suggestions in a web shop', 'Bundles and promotions of products that sell together', 'Shelf placement in a physical store'],
  'datathink-what': ['Opening a new dataset for the first time', 'Deciding which columns can be summed and which only grouped', 'Explaining to a manager what a table can and cannot answer'],
  'datathink-read': ['Receiving a new export or table from another team', 'The first 10 minutes of any analysis', 'Writing the "about the data" note of a report'],
  'datathink-value': ['Every reply to a request, especially "just send me the number"', 'Monthly reviews and KPI reports', 'Escalating a problem you found in the data'],
  'datathink-client': ['Starting work for a new manager or team', 'Understanding why a request matters', 'Preparing for a promotion: from doing tasks to suggesting them'],
  'datathink-findings': ['Emails and messages with results', 'Slides for monthly reviews', 'Dashboard titles and notes'],
  'workplace-1': ['Your first weeks in a new company', 'Reading an org chart or a job ad', 'Knowing whom to ask about which data'],
  'workplace-2': ['Projects with several teams', 'Knowing whom to ask and whom to inform', 'Passing your work to the next team'],
  'workplace-3': ['Taking and planning requests', 'Giving status updates without meetings', 'Agreeing deadlines and priorities'],
  'workplace-4': ['Starting a new job or internship', 'Joining a new team or project', 'Preparing for 1:1 meetings'],
  'excel-cells': ["Telling a colleague exactly where a number is: \"Summary, D40\"", "Pointing formulas at the right block of data", "Checking a report cell by cell when a total looks wrong"],
  'excel-types': ["Finding why a SUM is lower than the system total", "Checking an export before building a report on it", "Keeping IDs and phone numbers safe from losing zeros"],
  'excel-table': ["Cleaning a \"pretty\" export before analysis", "Preparing data for a PivotTable", "Keeping a monthly file where new rows are only pasted in"],
  'excel-formula': ["Adding VAT or a margin to a price", "Quick checks while reading a report", "Building a calculation that updates when the data changes"],
  'excel-rel': ["Calculating VAT or margin on every row of an export", "Building a helper column for later totals", "Filling 50,000 rows in one double-click"],
  'excel-abs': ["VAT, discount or exchange rate kept in one cell", "Share of total: each row divided by a fixed total", "Targets that every salesperson is compared with"],
  'excel-1': ["Quick totals and averages on an export", "Checking that a file has the expected number of rows", "Cross-checking a SQL or dashboard total"],
  'excel-sort': ["Finding the 10 biggest orders or customers", "Looking at one city or one status before a meeting", "Spotting odd values at the top or bottom of a column"],
  'excel-fmt': ["Making a report readable: money, percent, counts", "Explaining why a total looks 1 off", "Showing dates the way your country reads them"],
  'excel-pct': ["Month-over-month growth in a sales report", "Share of revenue by city or category", "Checking margin on a product list"],
  'excel-round': ["Invoice lines and prices in whole cents", "Boxes, pallets or staff needed (always up)", "Round numbers for a summary slide"],
  'excel-2': ["Labelling rows (Large/Small, Pass/Fail)", "Flagging rows that need attention", "Building a helper column for a later SUMIFS"],
  'excel-andor': ["Flagging key orders: big and in the main city", "Grouping several statuses as \"lost\"", "Excluding test or internal rows from a check"],
  'excel-countif': ["Revenue or order count for one city, one product, one status", "A small summary table without a PivotTable", "Counting how many rows break a rule"],
  'excel-3': ["Totals for one segment: delivered revenue in Chisinau", "Small summary tables without a pivot", "Counting rows that meet several rules"],
  'excel-text': ["Building a unique key from two columns", "Taking a prefix or code out of an ID", "Cleaning names before counting or looking them up"],
  'excel-dates': ["Days from order to delivery", "Revenue for a period: from one date to another", "Splitting dates into year and month for a summary"],
  'excel-chart': ["A slide for the weekly meeting", "Showing a trend to a manager in five seconds", "Spotting an odd month or city by eye"],
  'excel-errors': ["Fixing a report that suddenly shows errors", "Explaining to a colleague why a cell is broken", "Spotting bad data hidden in an export"],
  'excel-tables': ["Monthly files where new rows are pasted in", "Formulas others can read without decoding E2:E13", "A safe source for PivotTables and charts"],
  'excel-ifs': ["Size bands for orders or customers", "Turning scores into grades or levels", "Mapping codes to region names with SWITCH"],
  'excel-iferror': ["Lookups where some codes are missing", "Ratios for months or products with no data", "Clean reports for managers, without error codes"],
  'excel-vlookup': ["Adding product names and prices to order lines", "Matching a list of customer IDs to emails", "Reading and fixing old reports built on VLOOKUP"],
  'excel-xlookup': ["Adding customer names and cities to an order list", "Matching an export to a master list in any direction", "Chains of lookups across several tables"],
  'excel-index': ["Lookups in files that must open in old Excel", "Reading and fixing reports built by others", "Lookups by row and column in a grid"],
  'excel-bands': ["Order or customer size bands", "Discount or commission tiers by sales", "Shipping price by weight"],
  'excel-clean': ["Turning a messy CSV export into numbers you can add", "Making names and emails comparable before a lookup", "Splitting codes and emails into parts"],
  'excel-textfn': ["Dynamic titles for charts and dashboards", "Month keys for grouping", "Email or slide text built from numbers"],
  'excel-datesrep': ["Month-to-date and last-month reports", "Delivery time in working days", "Age, seniority and renewal dates"],
  'excel-unique': ["Counting distinct customers or products", "Checking an export for rows loaded twice", "Building the list of cities or categories for a summary"],
  'excel-filter': ["A live \"big orders\" or \"problem orders\" list", "Top N lists on a dashboard", "Pulling one customer's or one city's rows for a colleague"],
  'excel-sumproduct': ["Revenue from order lines (quantity × price)", "Weighted averages: price, rating, margin", "Totals with conditions on calculated values"],
  'excel-pivot': ["A summary for a meeting in one minute", "Exploring data: by city, then by category, then by month", "Checking a total by drilling into the rows behind it"],
  'excel-pivot2': ["Monthly revenue reports with growth", "Share of revenue by city or category", "Interactive reports with slicers for managers"],
  'excel-cf': ["Highlighting late, returned or cancelled orders", "Showing values above or below target", "Spotting duplicates in an ID column"],
  'excel-valid': ["Planning templates others fill in", "Forms for requests or stock counts", "Keeping category and status names consistent"],
  'excel-chart2': ["Monthly report pages with volume and rate", "Trend tables with sparklines", "Charts that update when the data does"],
  'excel-check': ["Before sending any report", "When a number \"looks wrong\" to a manager", "Handing a file to a colleague with built-in checks"],
  'excel-names': ["Rates, targets and exchange rates used across a workbook", "Formulas a manager can read", "Lists for dropdowns and lookups"],
  'excel-let': ["Long KPI formulas others must maintain", "Avoiding the same SUMIFS three times", "Building small tables in one formula"],
  'excel-lambda': ["Team-wide definitions: margin, return rate, VAT", "Long formulas that repeat across many sheets", "Cleaner workbooks for others to maintain"],
  'excel-arrays': ["Report blocks that grow with the data", "Top N lists with chosen columns", "Combining results from several sheets"],
  'excel-2key': ["Prices by product and month", "Targets by region and category", "Matching two exports on two columns"],
  'excel-pq1': ["The same messy export every week or month", "Files too large for comfortable formulas", "Cleaning that colleagues can review step by step"],
  'excel-pq2': ["Adding customer or product details to an export", "Combining monthly files from a folder", "Finding rows with broken links (Left Anti)"],
  'excel-pq3': ["Using budget files with a column per month", "Preparing data for pivots and charts", "Shrinking large data to a summary before loading"],
  'excel-model': ["Reports across several tables without lookups", "Data too large for formulas", "Preparing for Power BI"],
  'excel-dax': ["KPIs in pivots and Power BI reports", "This month vs last month", "Ratios that stay correct at every level"],
  'excel-whatif': ["Targets: what is needed to reach a goal", "Sensitivity tables for budgets", "Best, base and worst cases for a plan"],
  'excel-forecast': ["A first estimate for next month's revenue or stock", "Spotting whether growth is speeding up or slowing", "Planning with a range, not one number"],
  'excel-stats': ["Describing a typical customer or order honestly", "Finding outliers before they distort a report", "Checking whether two measures move together"],
  'excel-dash': ["Weekly sales dashboard for a manager", "A one-page summary for a meeting", "A prototype before building it in Power BI"],
  'excel-report': ["A monthly sales or KPI report", "Handing a report to a colleague during holidays", "Audit-friendly files for finance"],
  'excel-speed': ["Rescuing a slow monthly report", "Building files that stay fast as data grows", "Knowing when to move work to Power Query or SQL"],
  'excel-trap-textnum': ["Totals lower than the source system", "Pasted data from websites or PDFs", "CSV exports with symbols in amounts"],
  'excel-trap-textdate': ["Exports from systems set up in other countries", "Monthly reports where a month looks too small", "Merging files from several sources"],
  'excel-trap-zeros': ["Postcodes, phone numbers, product codes", "Lookups between files that suddenly fail", "Bank and card numbers in exports"],
  'excel-trap-spaces': ["Lookups that fail for no visible reason", "Counts per city that are too low", "Data pasted from websites"],
  'excel-trap-vlcol': ["Old reports full of VLOOKUP", "Shared source tables others edit", "Reviewing a colleague's workbook"],
  'excel-trap-hidden': ["Totals under filtered lists", "Quick checks while exploring data", "Table total rows"],
  'excel-trap-avgavg': ["Average order value from a city summary", "Company-wide rates from team rates", "Reviewing a summary someone else built"],
  'excel-trap-merged': ["Cleaning hand-made reports before analysis", "Exports with grouped rows", "Making your own reports sortable"],
  'excel-trap-float': ["Reconciliation checks that say \"Check\" for equal numbers", "MATCH on decimal values", "Differences that show tiny numbers like -1.8E-12"],
  'excel-trap-stalepivot': ["Weekly reports built on pivots", "Files where data is pasted in each month", "Reports where formulas and pivots must agree"],
  'excel-trap-pastevalues': ["Reviewing a report before sending", "Taking over a colleague's file", "Sending numbers outside the company"],
  'excel-trap-slowcol': ["Rescuing a slow workbook", "Building templates that will grow", "Formulas inside large models"],
  'vba-what': ["Reports rebuilt by hand every week", "Splitting one file into many", "Buttons that run a process for colleagues"],
  'vba-record': ["A first macro for a weekly format job", "Finding how Excel names a property", "Showing colleagues what automation looks like"],
  'vba-editor': ["Writing and testing your first macros", "Stepping through a colleague's macro to understand it", "Quick one-line checks in the Immediate window"],
  'vba-objects': ["Pointing a macro at exactly the right sheet and cells", "Reading values to check before acting", "Formatting many ranges in a few lines"],
  'vba-vars': ["Keeping totals and counts while a macro runs", "Short, readable code with a ws variable", "Catching typos early with Option Explicit"],
  'vba-if': ["Labelling or colouring rows by rules", "Skipping rows that should not be processed", "Stopping a macro when the input is wrong"],
  'vba-loops': ["Processing every row of an export", "Formatting rows by rules", "Running the same steps on every sheet"],
  'vba-lastrow': ["Macros that keep working when data grows", "Loops over every data row", "Formatting or clearing exactly the used range"],
  'vba-msgbox': ["Confirming before deleting or overwriting", "Asking which month or file to process", "Telling the user what the macro did"],
  'vba-sheets': ["One sheet or file per city, manager or client", "Combining data from another workbook", "Removing old helper sheets before sending"],
  'vba-clean': ["Fixing an export before the report steps run", "Removing test, cancelled or empty rows", "Turning text amounts into numbers"],
  'vba-debug': ["Finding why a colleague's macro breaks", "Macros other people run without seeing the code", "Checking a macro's numbers against formulas"],
  'vba-udf': ["Company-specific rules (fees, bonus bands)", "Text work that formulas make hard", "Sharing one rule across many sheets"],
  'vba-arrays': ["Macros over tens of thousands of rows", "Calculating new columns in seconds", "Building a result table before pasting it"],
  'vba-events': ["A start page that opens with the file", "Time stamps or checks when data is entered", "Buttons that run reports for non-technical colleagues"],
  'vba-forms': ["Entering orders, expenses or requests the same way", "Choosing report options before a macro runs", "Keeping people out of the raw data sheet"],
  'vba-fast': ["Macros over big exports", "Files used by many colleagues every day", "Making sure a crash leaves Excel in a normal state"],
  'vba-dict': ["Totals and counts per key on big files", "Finding duplicate IDs", "Fast lookups between two exports"],
  'vba-folder': ["Combining branch, shop or monthly files", "Archiving reports into dated folders", "Checking that all expected files arrived"],
  'vba-pivot': ["One-click monthly management reports", "Reports for each region with the same layout", "Checking pivot totals automatically"],
  'vba-export': ["Monthly PDFs for each manager or region", "Clean copies for clients without formulas", "Prepared emails a person checks and sends"],
  'vba-sql': ["Reports that pull fresh numbers from the warehouse", "Queries that depend on a month chosen in the file", "Replacing manual exports from database tools"],
  'vba-maintain': ["Handing over a macro before a holiday or a new job", "Team tools that run for years", "Passing IT security checks for macros"],
  'vba-trap-select': ["Reviewing recorded macros", "Macros run by other people", "Code with events that switch sheets"],
  'vba-trap-undo': ["Macros that delete or overwrite", "Clean-up macros on shared files", "First run of any new macro"],
  'vba-trap-loop': ["Debugging a frozen Excel", "Reviewing loops in inherited macros", "Testing new code safely"],
  'vba-trap-dates': ["Importing CSV and text exports", "Files from colleagues with other regional settings", "Checking a column after a macro wrote it"],
  'sql-cte': ['Long questions that need several steps', 'Reusing one intermediate result twice in the same query', 'Making a query readable for review'],
  'sql-joincond': ['Each customer with their orders of the last 30 days', 'Sales in the days after a campaign or price change', 'Keeping all customers while filtering only the joined orders (ON vs WHERE)'],
  'sql-joinrange': ['Revenue per fiscal week or period from a calendar table', 'Matching orders to the price list valid on that date', 'Grouping products or texts by keyword lists'],
  'sql-exists': ['Customers who did something at least once (bought, returned, complained)', 'Finding what is missing: customers without orders, products never sold', 'Scripts and procedures that are safe to run twice (DROP/CREATE IF EXISTS)'],
  'sql-anyall': ['Products more expensive than every product of a category', 'Employees earning more than someone in another team', 'Reading ANY/ALL in existing MySQL code and spotting <> ANY by mistake'],
  'sql-window': ['Showing each row next to its group total or share of total', 'Comparing a value with its group average', 'Keeping detail rows while adding summary numbers'],
  'sql-rownum': ['Top N per group: best product per category', 'Keeping the newest version of each record when there are duplicates', 'Numbered lists and paging'],
  'sql-rankfn': ['Fair leaderboards for sales people, stores or products', 'Top 3 including ties', 'Competition-style places: 1, 2, 2, 4'],
  'sql-dense': ['The Nth highest value: second-highest salary or price', 'Salary or price bands numbered without gaps', 'Everything in the top 3 price levels'],
  'sql-rank': ['Top N per group: best product per category', 'Picking exactly one row per customer (latest order)', 'Removing duplicates: keep ROW_NUMBER() = 1'],
  'sql-lag': ['Change vs previous month or previous order', 'Days between a customer\'s orders', 'Spotting sudden jumps or drops in a series'],
  'sql-running': ['Month-to-date or year-to-date totals', 'Smoothing daily numbers with a 7-day moving average', 'Tracking progress towards a target over time'],
  'sql-rx': ['Checking that values have the right shape: phone numbers, postcodes, product codes', 'Finding data that breaks a rule before it reaches a report', 'Describing a search that LIKE cannot express'],
  'sql-rxlike': ['Filtering products or customers by several possible words', 'Listing invalid emails or phones for the data owner to fix (NOT REGEXP)', 'Data quality checks in a scheduled query'],
  'sql-rxrep': ['Cleaning phone numbers, codes and IDs before joining two systems', 'Removing symbols and extra spaces from typed text', 'Reformatting names or dates for a report'],
  'sql-rxsub': ['Pulling order numbers or amounts out of free-text notes', 'Taking the domain from emails or the path from web addresses', 'Splitting a product title into brand and model'],
  'sql-rxinstr': ['Cutting text before or after a flexible marker', 'Checking that a code has its digits at the right place', 'Finding which rows contain a pattern and where'],
  'sql-str': ['Making typed values comparable: same capitals', 'Finding codes with the wrong length', 'Checking that values fit a column before an import'],
  'sql-strcut': ['First and last name from a full name', 'Prefixes and numbers from product or order codes', 'Year and month from a date stored as text'],
  'sql-strjoin': ['Readable labels: name (city)', 'Building keys from two columns', 'Lines for exports and messages'],
  'sql-strclean': ['Removing extra spaces before joins and GROUP BY', 'Unifying spellings and phone formats', 'Measuring how much an import needs cleaning'],
  'sql-special': ["Searching notes or names that contain quotes, % or _", 'Querying columns with spaces or keyword names', 'Understanding why apps must use parameters (SQL injection)'],
  'sql-encoding': ['Importing CSV or Excel files without broken letters', 'Matching Romanian city or customer names written with different letters', 'Choosing the right character set and collation for a new table'],
  'sql-invisible': ['A filter or JOIN misses rows that look identical', 'GROUP BY shows the same value several times', 'Cleaning data imported from web pages, Excel or Windows files'],
  'sql-temp': ['Splitting a heavy analysis into steps you check one by one', 'Running a slow filter or join once and reusing it in several queries', 'Freezing a snapshot of the data while you investigate a number'],
  'sql-view': ['Sharing one agreed calculation (like revenue) with the whole team', 'Giving a dashboard tool one simple name instead of a long query', 'Sharing data without personal columns such as email'],
  'sql-params': ['Monthly reports where only the dates change', 'Python scripts and apps that send values safely', 'Report filters in Power BI or Looker Studio'],
  'sqleng-proc': ['Turning a by-hand routine (clear, refresh, log) into one command', 'One report procedure that works for any month through a parameter', 'Checking that data arrived before replacing an old report'],
  'sqleng-sproc': ['A month-end refresh that the whole team runs the same way', 'Letting colleagues refresh a report without rights to change tables', 'Knowing who ran what and when, from a log table'],
  'sqleng-jobs': ['A report that must refresh every night without you', 'Loading new targets or prices once a week', 'A morning check of the job log for failed or empty runs'],
  'sql-style': ['Before sending a query for review', 'Before saving a query that a scheduled job will run', 'Rewriting an old query you inherited'],
  'math-1': ['Describing a column in a report: typical value and spread', 'Choosing median over mean when a few big values skew the data', 'Spotting unusual values far from the mean'],
  'math-2': ['Return rate for one category vs overall', 'Conversion rate at each funnel step', 'Thinking about risk: how likely is a stock-out?'],
  'math-3': ['Simple forecasts (sales vs ad spend)', 'Checking if two metrics move together', 'Warning others that correlation is not causation'],
  'math-4': ['Writing correct WHERE and IF conditions', 'Rewriting a NOT rule with De Morgan\'s laws', 'Counting overlaps between two groups'],
  'management-1': ['Turning a vague goal into a trackable KPI', 'Writing the targets on a dashboard', 'Reporting progress as % of target'],
  'management-2': ['Choosing which requests to do first', 'Scoring ideas for a roadmap with RICE', 'Saying no politely, with a reason'],
  'management-3': ['Estimating when a report or project will be ready', 'Finding which tasks cannot slip', 'Planning a month-end close'],
  'marketing-1': ['Sizing a target group for a campaign', 'Splitting results by segment', 'Understanding what marketing asks of you'],
  'marketing-2': ['Finding the step where most customers drop off', 'Reporting conversion and CTR for a campaign', 'Comparing funnels by device or channel'],
  'marketing-3': ['Judging if a campaign was worth the money', 'Comparing channels by CAC and ROAS', 'Setting a maximum spend per new customer'],
  'finance-1': ['Reading a company\'s results', 'Explaining where profit went', 'Linking your sales data to the P&L'],
  'finance-2': ['Comparing companies or years', 'Checking if a business can pay its short-term debts', 'Building a finance KPI page'],
  'finance-3': ['Deciding if an investment pays off', 'Comparing projects with different timings', 'Payback estimates for a manager'],
  'acct-1': ['Understanding finance exports and account codes', 'Checking that books balance', 'Talking to accountants in their terms'],
  'acct-2': ['Explaining why a month\'s costs differ from payments', 'Building monthly reports that match finance', 'Spreading annual costs over months'],
  'acct-3': ['Calculating gross margin correctly', 'Reconciling stock counts', 'Understanding depreciation lines in a P&L'],
  'privacy-1': ['Before using customer data for a new analysis', 'Deciding which columns you really need', 'Answering "may we use this data?"'],
  'privacy-2': ['When a customer asks for or about their data', 'When you suspect a data leak', 'Designing deletion and export processes'],
  'privacy-5': ['Reviewing whether a tool or script is safe from injection', 'Talking with developers about secure code', 'Understanding security audit findings'],
  'privacy-4': ['Recognising phishing and suspicious requests', 'Knowing what to report and how fast', 'Understanding why access is limited and logged'],
  'privacy-3': ['Sharing data with colleagues or vendors', 'Publishing reports with small groups', 'Cleaning up files after a project'],
  'micro-1': ['Predicting what a price change does to revenue', 'Choosing products for discounts', 'Reading sales after a price test'],
  'micro-2': ['Deciding whether to produce or sell one more unit', 'Understanding pricing in a competitive market', 'Spotting sunk-cost thinking'],
  'micro-3': ['Thinking about willingness to pay', 'Explaining why a discount brings new buyers', 'Designing price tiers'],
  'macro-1': ['Putting company growth in the context of the economy', 'Reading economic news', 'Comparing markets by GDP per person'],
  'macro-2': ['Checking if revenue growth is real or just prices', 'Adjusting multi-year comparisons', 'Explaining "growth" to managers'],
  'macro-3': ['Costing imports in lei', 'Explaining margin changes from exchange rates', 'Understanding effects of central bank rate changes'],
  'bizecon-1': ['How many units cover fixed costs', 'Judging a new store or product', 'Setting minimum sales targets'],
  'bizecon-2': ['Setting prices from costs', 'Checking the real margin after a discount', 'Avoiding markup/margin mix-ups'],
  'bizecon-3': ['Checking if each order makes money', 'Comparing CLV with acquisition cost', 'Finding the cost that hurts profit most'],
  'pybasics-1': ['Small calculations and quick scripts', 'Storing settings like rates and dates', 'Understanding pandas code later'],
  'pybasics-2': ['Keeping lists of values and lookups', 'Simple rules in scripts', 'Reading JSON from APIs'],
  'pybasics-3': ['Repeating a step for many files or items', 'Packaging logic into reusable functions', 'Automating a manual routine'],
  'pybasics-4': ['Before sharing or committing code', 'Reviewing a colleague\'s script', 'Setting up black/ruff in a project'],
  'dataeng-0': ['Choosing where to store a new data source', 'Keeping warehouse query costs down', 'Talking with engineers about storage'],
  'dataeng-1': ['Bringing a new source into the warehouse', 'Deciding ETL vs ELT', 'Understanding why yesterday\'s data is missing'],
  'dataeng-2': ['Designing tables for BI', 'Understanding fact and dimension tables you query', 'Fixing double counting from a wrong grain'],
  'dataeng-3': ['Adding tests to a pipeline', 'Scheduling steps in the right order', 'Stopping bad data before dashboards'],
  'dataeng-4': ['Moving a nightly SQL job into a proper scheduler', 'Making jobs safe to re-run after a failure', 'Monitoring dozens of scheduled jobs'],
  'python-1': ['Loading CSV or Excel files too big for Excel', 'Filtering rows in a reproducible way', 'First look at a new dataset'],
  'python-2': ['Per-group summaries in Python', 'Preparing data for charts', 'Repeating the same summary for many files'],
  'python-3': ['Cleaning messy exports', 'Documenting every cleaning step in code', 'Fixing types like dates stored as text'],
  'powerbi-1': ['Building a model before any chart', 'Fixing visuals that show wrong totals', 'Connecting several tables'],
  'powerbi-2': ['Reusable metrics like revenue and AOV', 'Filtered measures (delivered only)', 'Safe ratios with DIVIDE'],
  'powerbi-3': ['Picking the right chart', 'Letting users filter with slicers', 'Explaining why a card changed'],
  'tableau-1': ['A first bar chart in minutes', 'Exploring data by dragging fields', 'Explaining dimensions vs measures'],
  'tableau-2': ['New labels and ratios inside Tableau', 'Return rate and other ratios', 'Running totals in a view'],
  'tableau-3': ['Per-customer numbers in any view', 'Cohorts by first order date', 'Building a dashboard for managers'],
  'datathink-0': ['Designing an Excel file others will use', 'Understanding a new database', 'Explaining why data is split into tables'],
  'datathink-1': ['Every new request from a manager', 'Writing the definition under a KPI', 'Avoiding two different answers to one question'],
  'datathink-2': ['Before any total on a new table', 'When a number is suspiciously too big', 'Joining tables with different grains'],
  'datathink-3': ['Profiling a new extract', 'Before joining tables', 'Writing down cleaning steps'],
  'datathink-issues': ['Checking a new extract before building any report', 'Explaining to a manager why a total changed after cleaning', 'Agreeing with a data owner where an issue should be fixed'],
  'datathink-dup': ['Revenue or customer counts look too high after a new load', 'Merging customer lists from two systems', 'Deciding which version of a corrected record is right'],
  'datathink-debug': ['A total that does not match the finance report', 'A colleague says a number looks wrong', 'Checking your own work before you send it'],
  'datathink-forms': ['City, category or country reports with split groups', 'Combining files from different shops or countries', 'Converting currencies and units before adding them'],
  'datathink-missing': ['Reports with a (blank) group or averages that look odd', 'Deciding what to show when a field is often empty', 'Writing the % missing note under a report'],
  'datathink-types': ['Importing CSV and Excel files with codes, dates and decimal commas', 'Sums that ignore some rows or sorting that looks wrong', 'Keeping IDs and phone numbers intact'],
  'datathink-odd': ['Checking min and max before publishing numbers', 'Excluding test orders the same way in every report', 'Telling a real big order from a typo'],
  'datathink-orphan': ['Revenue drops after combining two tables', 'Loading customers and orders in the right order', 'Sending a list of broken keys to the data owner'],
  'datathink-files': ['Choosing the format to ask for when requesting data', 'Opening a CSV without losing zeros, digits or dates', 'Understanding what a data engineer means by Parquet or JSON'],
  'datathink-4': ['Before running UPDATE/DELETE or a heavy query', 'Asking for a sandbox to keep your own work tables', 'Publishing a new dashboard', 'Asking for access to a database'],
  'datathink-6': ['Knowing where to look for data', 'Choosing where a report should query', 'Talking to data engineers'],
  'datathink-res': ['Understanding why a query is slow', 'Talking with DBAs and engineers about performance', 'Reading a server monitor'],
  'datathink-request': ['Writing queries for big tables and cloud warehouses', 'Exploring a new table safely', 'Reducing the cost of a report'],
  'datathink-shared': ['Choosing when and where to run heavy analyses', 'Stopping a runaway query', 'Understanding timeouts and user limits'],
  'datathink-crash': ['Knowing what not to run on production', 'Reacting correctly if your query causes trouble', 'Explaining outage costs to a manager'],
  'datathink-backup': ['Asking when the last backup ran before a risky change', 'Understanding how much data can be lost after a failure', 'Talking with DBAs about restoring a deleted table'],
  'datathink-runorder': ['Requesting a scheduled report or job', 'Checking why a dashboard shows old numbers', 'Knowing whom to contact when a job fails'],
  'datathink-access': ['Requesting the right access in a new job', 'Understanding a "permission denied" error', 'Sharing data safely through views and dashboards'],
  'datathink-roles': ['Reading job ads by tasks and tools', 'Knowing whom to ask in a data team', 'Planning your own career path'],
  'datathink-7': ['Naming tables, columns, files and variables', 'Joining a team with a style guide', 'Reviewing code'],
  'datathink-8': ['Saving and sharing your queries', 'Working on a shared project', 'Getting your work reviewed'],
  'datathink-9': ['Two reports show different numbers', 'Actual vs target or budget', 'Deciding when to stop investigating'],
  'datathink-ab': ['Checking whether a website or app change really works', 'Comparing two email or ad versions', 'Explaining to managers why "it went up" is not proof'],
  'datathink-abproj': ['Planning a test with marketing or product teams', 'Estimating how many users and days a test needs', 'Writing a test result and recommendation'],
  'datathink-10': ['Choosing the level of a report', 'Combining averages or ratios from several groups', 'Counting unique customers over a longer period'],
  'datathink-11': ['A report you build by hand every week', 'Deciding if automation pays off', 'Setting up checks for scheduled reports'],
  'looker-1': ['A first shared dashboard', 'Letting viewers filter by status or date', 'Connecting Google Sheets or BigQuery'],
  'looker-2': ['New metrics like AOV in Looker Studio', 'Avoiding the average-of-ratios trap', 'Labels with CASE'],
  'looker-3': ['A one-page management dashboard', 'Period-over-period comparisons', 'Scheduled e-mail reports']
};
/* Longer "when to use it" notes per lesson: in content/<subject>.js under useMore. */
const USE_MORE = {};
function useHtml(l, full) {
  const u = USE[l.id]; if (!u) return sectionSoon('Used for: in progress, to be added');
  return `<div class="card stack" style="gap:6px;border-left:4px solid var(--tc)"><b>What it is used for and where you will use it at work</b>${USE_MORE[l.id] ? `<div class="prose">${USE_MORE[l.id]}</div><b>At work</b>` : ''}<ul style="margin:0;padding-left:1.2em">${u.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
}
function exampleHtml(k, l) {
  const ex = EX[l.id]; if (!ex) return '';
  const res = TRACKS[k].sqlEngine
    ? `<div class="ex-res" data-exsql="${esc(ex.code)}"><div class="msg info">Running…</div></div>`
    : `<pre class="code">${esc(ex.out)}</pre>`;
  return `<div class="card stack" style="gap:10px;margin-top:14px;border-left:4px solid var(--tc)">
    <span class="eyebrow">Example</span>
    <pre class="code${TRACKS[k].sqlEngine ? ' sql-hl' : ''}">${esc(ex.code)}</pre>
    <b>Result</b>${res}
    <b>What we got and why</b><div class="prose">${ex.why}</div></div>`;
}
async function fillExamples() {
  for (const el of document.querySelectorAll('[data-exsql]')) {
    try { el.innerHTML = resultTable(await runSql(el.dataset.exsql)); }
    catch (err) { el.innerHTML = `<div class="msg bad">${esc(err.message)}</div>`; }
  }
}

/* Every lesson has the same 5 sections (docs/content-structure.md). A section with no content yet
   shows a "coming soon" note instead of breaking the page. */
const STEPS = ['Explanation', 'Used for', 'Example', 'Try it', 'Quiz'];
/* Try it is optional: shown only when the lesson has one and the subject uses it (Data thinking is theory: noTry). */
const hasTry = (t, l) => !t.noTry && !(isEmpty(l.tryit) && isEmpty(l.tryq));
const isEmpty = v => v == null || (typeof v === 'string' && !v.trim()) || (Array.isArray(v) && !v.length) || (typeof v === 'object' && !Array.isArray(v) && !Object.keys(v).length);
const sectionSoon = (title, text) => `<div class="card stack" style="gap:6px;border-left:4px solid var(--tc)"><b>${title}</b>${text ? `<p class="small muted" style="margin:0">${text}</p>` : ''}</div>`;
/* Lesson building blocks (content standard, Hristina 2026-12-19). All optional; each shows only when the lesson has it.
   short: one plain sentence ("In short") · visual: name of an interactive diagram in LESSON_VISUALS · mistake: { wrong, result, fix, why }
   atWork: a real work request · beforeAfter: { before: { title, cols, rows }, after: {…}, note } · story: { kind: comic|video, title, url }
   Spec: docs/content-structure.md ("Lesson building blocks"). */
const LESSON_VISUALS = {};  // visual name → () => html, shown at the top of Try it (Hristina 2026-12-19)
if (typeof VIS !== 'undefined') for (const id in VIS) LESSON_VISUALS[id] = () => visHtml(id);  // step-by-step visuals in js/visuals.js
const lbShort = l => l.short ? `<div class="msg info" style="margin:0"><b>In short:</b> ${esc(l.short)}</div>` : '';
const lbVisual = l => l.visual && LESSON_VISUALS[l.visual] ? LESSON_VISUALS[l.visual]() + `<hr class="ro-sep"><b>${(typeof VIS !== 'undefined' && VIS[l.visual] && VIS[l.visual].after) || 'Now try it yourself'}</b>` : '';
const lbMistake = (l, sql) => { const m = l.mistake; if (!m) return ''; const code = c => `<pre class="code${sql ? ' sql-hl' : ''}">${esc(c)}</pre>`;
  return `<div class="card stack" style="gap:8px;border-left:4px solid #c0563f"><b>Common mistake</b>${m.wrong ? code(m.wrong) : ''}${m.result ? `<p class="small" style="margin:0"><b>What you get:</b> ${esc(m.result)}</p>` : ''}${m.fix ? `<b class="small">The fix</b>${code(m.fix)}` : ''}${m.why ? `<p class="small muted" style="margin:0">${esc(m.why)}</p>` : ''}</div>`; };
const lbAtWork = l => l.atWork ? `<div class="card stack" style="gap:6px;border-left:4px solid var(--tc)"><b>A request you could get at work</b><p style="margin:0">${esc(l.atWork)}</p></div>` : '';
const lbBeforeAfter = l => { const b = l.beforeAfter; if (!b || !b.before || !b.after) return ''; const one = (x, lab) => `<div class="stack" style="gap:6px;min-width:0"><b class="small">${esc(x.title || lab)}</b>${dataTable(x.cols.map(esc), x.rows)}</div>`;
  return `<div class="card stack" style="gap:8px"><b>Before → after</b><div class="grid3" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr));align-items:start">${one(b.before, 'Before')}${one(b.after, 'After')}</div>${b.note ? `<p class="small muted" style="margin:0">${esc(b.note)}</p>` : ''}</div>`; };
const lbStory = l => { const x = l.story; if (!x || !/^https:\/\//.test(x.url || '')) return '';
  return `<a class="card row" style="gap:12px;align-items:center;text-decoration:none;color:inherit" href="${esc(x.url)}" target="_blank" rel="noopener"><span style="font-size:26px" aria-hidden="true">${x.kind === 'video' ? '▶' : '💬'}</span><span class="stack" style="gap:2px"><b>${x.kind === 'video' ? 'Watch' : 'Read'} the story: ${esc(x.title || 'how it works in a company')}</b><span class="small muted">${x.kind === 'video' ? 'Short video' : 'Short comic'} about the business side</span></span></a>`; };
/* Last updated (content standard, Hristina 2026-12-19): a lesson's date comes from js/updated.js (built from git
   history by tools/build-updated.js); a subject's date is its newest lesson's date. Shown as "Updated YYYY-MM-DD". */
const lessonUpdated = id => (typeof UPDATED !== 'undefined' && UPDATED[id]) || '';
const subjectUpdated = k => (TRACKS[k].lessons || []).map(l => lessonUpdated(l.id)).sort().pop() || '';
const updatedTag = d => d ? `<span class="small muted" title="Last time this content was changed">Updated ${d}</span>` : '';
function viewLesson(k, i) {
  const t = TRACKS[k], l = t.lessons[i], steps = hasTry(t, l) ? [0, 1, 2, 3, 4] : [0, 1, 2, 4];
  let st = Math.min(4, Math.max(0, (view.sub && view.sub.step) || 0)); if (!steps.includes(st)) st = 4;
  const pos = steps.indexOf(st), prevS = steps[pos - 1], nextS = steps[pos + 1];
  if (!lessonOpen(t, i)) return `<div class="stack" style="--tc:${t.color}"><button class="link-btn" data-act="back" style="align-self:flex-start">← All ${t.name} lessons</button>
  <span class="eyebrow">Lesson ${i + 1} of ${t.lessons.length}</span><h2>${l.title}</h2>${gateCard('This lesson needs a free account', 'Without an account you can read the Basic lessons of every subject. Create an account to open all lessons, take quizzes and save your progress.')}</div>`;
  if (l.status === 'soon' && !isAdmin()) return `<div class="stack" style="--tc:${t.color}"><button class="link-btn" data-act="back" style="align-self:flex-start">← All ${t.name} lessons</button>
  <span class="eyebrow">Lesson ${i + 1} of ${t.lessons.length}</span><h2>${l.title}</h2><p class="muted">${l.sum}</p>${sectionSoon('This lesson is coming soon', 'We are still writing it. The other lessons of this subject are ready.')}</div>`;
  /* Remember the last opened lesson for the "Welcome back" home page. */
  if (!P.last || P.last.k !== k || P.last.i !== i) { P.last = { k, i, at: Date.now() }; save(); }
  const tryArea = isEmpty(l.tryit) && isEmpty(l.tryq) ? sectionSoon('Try it: in progress, to be added')
    : t.num && l.tryq.o
    ? `<p>${esc(l.tryq.q)}</p><div class="opts">${shuffle(l.tryq.o.length).map(o => `<button class="opt" data-act="try-opt" data-o="${o}">${esc(l.tryq.o[o])}</button>`).join('')}</div><div id="try-out" aria-live="polite"></div>`
    : t.num
    ? `<p>${esc(l.tryq.q)}</p><div class="ansrow"><label for="try-num">Your answer<input class="numans" id="try-num" inputmode="decimal" autocomplete="off"></label>
       <button class="btn" data-act="check-num">Check</button></div><div id="try-out" aria-live="polite"></div>`
    : t.sqlEngine
    ? `<textarea class="sql" id="try-sql" spellcheck="false" aria-label="SQL query">${esc(l.tryit)}</textarea>
       <div class="row"><button class="btn" data-act="run-sql" data-src="try-sql" data-out="try-out">Run query</button></div>
       <div id="try-out"></div>${tablesHtml()}`
    : `${l.tryNote ? `<p class="small muted">${l.tryNote}</p>` : ''}${sheetHtml()}
       <div class="fx"><label for="try-fx">fx</label><input class="formula" id="try-fx" value="${esc(l.tryit)}" spellcheck="false"></div>
       <div class="row"><button class="btn" data-act="run-fx" data-src="try-fx" data-out="try-out">Calculate</button></div>
       <div id="try-out"></div>`;
  return `<div class="stack" style="--tc:${t.color}">
  <button class="link-btn" data-act="back" style="align-self:flex-start">← All ${t.name} lessons</button>
  <div class="row" style="justify-content:space-between;align-items:baseline;gap:8px"><span class="eyebrow">Lesson ${i + 1} of ${t.lessons.length}</span>${updatedTag(lessonUpdated(l.id))}</div>
  <h2>${l.title}</h2>${l.status === 'soon' ? '<div class="msg info small">Admin view: this lesson is coming soon and closed for learners.</div>' : ''}${l.kind ? `<p style="margin:0"><span class="pill lv-Bonus">Bonus</span> <span class="pill kind">${l.kind}</span> <span class="small muted">${({'Data issue': 'the data is there, but written in a way that gives wrong answers', 'Trap': 'a query that runs without error but gives a wrong result', 'Extra function': 'an additional function for special cases; good to know when you meet it', 'Security': 'how attacks work and how to stop them', 'Recipe': 'a ready pattern for a common analysis', 'Chart trap': 'a chart that looks fine but makes readers see something that is not true'})[l.kind] || ''}</span></p>` : ''}
  <nav class="lsteps" aria-label="Lesson steps">${steps.map((j, n) => `<button class="${j === st ? 'on' : ''}" data-act="lesson-step" data-s="${j}" ${j === st ? 'aria-current="step"' : ''}>${n + 1}. ${STEPS[j]}</button>`).join('')}</nav>
  ${st === 0 && l.before ? (() => { const bt = TRACKS[l.before.k], bl = bt.lessons[l.before.i], done = P.lessons[bl.id]; return `<div class="card stack" style="--tc:${bt.color};border-left:4px solid var(--tc);gap:8px">
    <div class="row" style="justify-content:space-between"><b>Before you start</b>${done ? '<span class="pill ok">✓ Done</span>' : '<span class="pill">Recommended first</span>'}</div>
    <p class="small" style="margin:0">${l.before.why}</p>
    <div class="row"><a class="btn${done ? ' ghost' : ''}" href="#${l.before.k}-theory-${l.before.i + 1}">${done ? 'Review' : 'Repeat first'}: ${bt.name} · ${bl.title}</a></div></div>`; })() : ''}
  ${(st === 0 || st === 3) && l.ahead ? `<div class="msg info small"><b>Used here before its own lesson:</b> ${l.ahead.map(([lab, id]) => { const j = t.lessons.findIndex(x => x.id === id); return j < 0 ? esc(lab) : `<a href="#${k}-theory-${j + 1}">${esc(lab)}</a> (lesson ${j + 1})`; }).join(' · ')}. Copy the examples as they are for now; each one is explained in its own lesson.</div>` : ''}
  ${[
    lbShort(l) + (isEmpty(l.body) ? sectionSoon('Explanation: in progress, to be added') : `<div class="prose">${l.body}</div>`) + lbMistake(l, t.sqlEngine) + lbStory(l),
    useHtml(l, true) + lbAtWork(l),
    (isEmpty(l.syntax) ? sectionSoon('Example: in progress, to be added') : `<pre class="code${t.sqlEngine ? ' sql-hl' : ''}">${esc(l.syntax)}</pre>`) + lbBeforeAfter(l) + exampleHtml(k, l),
    `<div class="card">${lbVisual(l)}${tryArea}</div>`,
    `${isEmpty(l.quiz) ? sectionSoon('Quiz: in progress, to be added') : !hasAccount() ? gateCard('Quizzes need an account', 'Create a free account, then add this subject to My subjects to take its quizzes. Your results are saved to your account.')
      : !isMine(k) ? `<div class="card stack" style="border-left:4px solid var(--accent)"><b>Add ${t.name} to My subjects</b><p class="small" style="margin:0">Quizzes count towards your progress, so first add this subject to your subjects.</p><div class="row"><button class="btn" data-act="toggle-mine" data-k="${k}">+ Add to my subjects</button></div></div>`
      : view.sub.qrun ? `<div class="card stack">${quizBlock(l.quiz, l.id)}
    <div id="lesson-done"></div></div>` : quizStatusCard(l)}
  <div class="row">${i > 0 ? `<button class="btn ghost" data-act="open-lesson" data-i="${i - 1}">← Previous lesson</button>` : ''}</div>`
  ][st]}
  <div style="height:72px" aria-hidden="true"></div>
  <div class="stepbar">
    ${prevS != null ? `<button class="btn ghost" data-act="lesson-step" data-s="${prevS}" aria-label="Back to ${STEPS[prevS]}">← ${STEPS[prevS]}</button>` : ''}
    ${nextS != null ? `<button class="btn" data-act="lesson-step" data-s="${nextS}">${STEPS[nextS]} →</button>`
      : i < t.lessons.length - 1 ? `<button class="btn" data-act="open-lesson" data-i="${i + 1}">Next lesson →</button>` : `<a class="btn" href="#${k}-test">Knowledge test →</a>`}
  </div>
</div>`;
}

function viewTest(k) {
  const t = TRACKS[k];
  if (!hasAccount()) return trackHeader(k, 'test') + gateCard('Knowledge tests need an account', 'Create a free account to take the knowledge tests and collect stars.');
  if (view.sub && view.sub.type === 'test') return viewRun(k);
  return trackHeader(k, 'test') + `<section class="levels" style="--tc:${t.color}">${t.guide || ''}
  ${t.levels.length ? '' : '<div class="card"><b>Level tests</b><p class="small muted" style="margin:0">In progress, to be added.</p></div>'}
  ${t.levels.map((lv, i) => {
    const st = P.stars[testKey(k, i)] || 0, prev = t.levels[i - 1], locked = !isAdmin() && i > 0 && !prev.soon && (P.stars[testKey(k, i - 1)] || 0) < 2;
    return `<div class="level ${locked || lv.soon ? 'locked' : ''}">
      <span class="lvl-badge">${i + 1}</span>
      <div class="stack" style="gap:4px;flex:1;min-width:0"><b>${lv.name} <span class="pill lv-${lv.tier}">${lv.tier} lessons</span></b>
        ${lv.topics.length ? `<span class="small muted">Covers: ${esc(lv.topics.join(', '))}</span>` : ''}
        <span class="small muted">${lv.soon ? 'In progress, to be added' : locked ? `Earn 2 stars in the ${prev.tier} test to unlock` : lv.qs.length > TEST_SIZE ? `${TEST_SIZE} questions, drawn from ${lv.qs.length}` : lv.qs.length + ' questions'}</span></div>
      ${lv.soon ? '' : `<div class="stack" style="gap:6px;align-items:flex-end">${starsHtml(st)}
        <button class="btn ${st ? 'ghost' : ''}" data-act="start-test" data-i="${i}" ${locked ? 'disabled' : ''}>${st ? 'Retry' : 'Start'}</button></div>`}
    </div>`; }).join('')}
  <p class="small muted">One test for each lesson level. All correct = 3 stars · 80% = 2 stars · 60% = 1 star. Your best score is kept.</p>
</section>`;
}

function viewRun(k) {
  const t = TRACKS[k], s = view.sub, lv = t.levels[s.level];
  if (!s.qs) s.qs = testDraw(lv.qs, TEST_SIZE);
  const bar = `<div class="qbar">${s.qs.map((_, n) => `<span class="${s.res[n] === true ? 'ok' : s.res[n] === false ? 'bad' : n === s.n ? 'cur' : ''}"></span>`).join('')}</div>`;
  if (s.n >= s.qs.length) {
    const score = s.res.filter(Boolean).length, st = starsFor(score, s.qs.length), best = P.stars[testKey(k, s.level)] || 0;
    const next = s.level + 1 < t.levels.length && !t.levels[s.level + 1].soon && Math.max(st, best) >= 2;
    return `<div class="stack" style="--tc:${t.color};max-width:620px">
    ${bar}<div class="card" style="align-items:center;text-align:center;padding:32px">
      <span class="eyebrow">${lv.name}</span>
      ${starsHtml(st, 'big-stars')}
      <h2>${score} of ${s.qs.length} correct</h2>${s.testedOut ? `<div class="msg ok">You tested out of the ${lv.tier} level: ${s.testedOut} lesson${s.testedOut === 1 ? '' : 's'} now show "Passed by test".</div>` : ''}${subjectGrade(k) ? `<span class="pill">Grade: ${k ? TRACKS[k].name : ''} ${subjectGrade(k)}</span>` : ''}
      <p class="muted">${st === 3 ? 'Perfect. You know this level.' : st === 2 ? 'Good work. The next level is open.' : st === 1 ? 'Almost. Score 80% to unlock the next level.' : 'Review the theory lessons and try again.'}</p>
      <div class="row" style="justify-content:center">
        <button class="btn ghost" data-act="start-test" data-i="${s.level}">Try again</button>
        ${next ? `<button class="btn" data-act="start-test" data-i="${s.level + 1}">${t.levels[s.level + 1].name} →</button>` : `<button class="btn" data-act="back">Back to levels</button>`}
      </div></div></div>`;
  }
  const qq = s.qs[s.n], answered = s.res[s.n] !== undefined;
  if (!s.ord[s.n]) s.ord[s.n] = shuffle(qq.o.length);
  const qtext = esc(qq.q).split('\n');
  return `<div class="stack" style="--tc:${t.color};max-width:620px">
  <div class="row" style="justify-content:space-between"><button class="link-btn" data-act="back">✕ Quit</button><span class="small muted">${lv.name} · Question ${s.n + 1} of ${s.qs.length}</span></div>
  ${bar}
  <div class="card q">
    <h3>${qtext[0]}</h3>${qtext[1] ? `<pre class="code">${qtext[1]}</pre>` : ''}
    <div class="opts">${s.ord[s.n].map(o => `<button class="opt ${answered ? (o === qq.a ? 'right' : o === s.pick ? 'wrong' : '') : ''}" data-act="test-ans" data-o="${o}" ${answered ? 'disabled' : ''}>${esc(qq.o[o])}</button>`).join('')}</div>
    ${answered ? `<div class="msg ${s.res[s.n] ? 'ok' : 'bad'}">${s.res[s.n] ? 'Correct. ' : 'Not quite. '}${esc(qq.e)}</div>
    <div class="row"><button class="btn" data-act="test-next" autofocus>${s.n + 1 < s.qs.length ? 'Next question' : 'See my result'}</button></div>` : ''}
  </div></div>`;
}

function viewPractice(k) {
  const gate = gateCard('Practice needs an account', 'Create a free account to solve the logic situations and the job tasks.');
  /* Demo: visitors may READ the first SQL job task (the one in the home inbox); solving it needs an account (Hristina 2026-12-13). */
  if (!hasAccount()) return trackHeader(k, 'practice') + (k === DEMO_TASK.k && !taskSel[k] ? jobTaskSection(k, DEMO_TASK.i, true) : gate);
  const t = TRACKS[k];
  const logic = t.logic.map((x, i) => { const ord = shuffle(x.o.length), done = P.logic[k + '-' + i]; return `
  <div class="card q" data-q="logic-${k}-${i}" data-a="${x.a}" data-key="${k}-${i}">
    <div class="row" style="justify-content:space-between"><span class="eyebrow">Situation ${i + 1}</span>${done ? '<span class="pill ok">Solved</span>' : ''}</div>
    <b>${esc(x.s)}</b><p class="small muted">${t.logicQ ? t.logicQ : t.num ? 'Which method answers this?' : `Which ${t.sqlEngine ? 'SQL' : 'Excel'} tool gets you this result?`}</p>
    <div class="opts">${ord.map(o => `<button class="opt" data-act="logic-ans" data-o="${o}">${esc(x.o[o])}</button>`).join('')}</div>
    <div class="fb" aria-live="polite"></div></div>`; }).join('');
  return trackHeader(k, 'practice') + `<section class="stack" style="--tc:${t.color}">
  <div class="stack"><h2>Pick the right tool</h2><p class="muted">Sample situations. These will be replaced with real examples from the course author.</p></div>
  <div class="grid2">${logic}</div>
</section>
${k === 'sql' ? drillSection() : ''}
${jobTaskSection(k, taskSel[k] || 0)}`;
}


const DEMO_TASK = { k: 'sql', i: 0 };
function jobTaskSection(k, ti, demo) {
  const t = TRACKS[k], tk = t.tasks[ti], solved = P.tasks[tk.id];
  const work = demo ? '' : workHtml(k, tk);
  return `<section class="stack" id="job-task" style="--tc:${t.color}">
  <div class="row" style="justify-content:space-between"><h2>${demo ? "Try a real task" : `Job task${t.tasks.length > 1 ? "s" : ""}`}</h2>${solved ? '<span class="pill ok">Solved</span>' : demo ? '' : `<span class="pill">Task ${ti + 1} of ${t.tasks.length}</span>`}</div>
  ${!demo && t.tasks.length > 1 ? `<div class="tabs" role="tablist">${t.tasks.map((x, i) => `<a href="#${k}-practice" role="tab" data-act="pick-task" data-i="${i}" class="${i === ti ? 'on' : ''}">${i + 1}. ${esc(x.title)}${P.tasks[x.id] ? ' ✓' : ''}</a>`).join('')}</div>` : ''}
  <div class="card">
    <div class="brief-head"><span class="avatar">${tk.init}</span><div><b>${tk.from}</b><div class="meta">${tk.role} · ${tk.time}</div></div></div>
    <h3>${tk.title}</h3><span class="pill" style="align-self:flex-start">${levelName(tk.level)}</span><p>${tk.brief}</p>
    <details data-hint="${tk.id}"><summary>Need a hint?</summary><ol class="small">${tk.hints.map(h => `<li>${esc(h)}</li>`).join('')}</ol></details>
    ${helpLinks(tk.id, 'Clues: lessons that help with this task')}
  </div>
  ${demo ? gateCard('Solve this task with a free account', 'Anyone can read the task. To write your query, check your answer and save your progress, log in or create a free account. It takes a minute: just an email, a username and a password.') : `<div class="card">${work}<div id="task-out" aria-live="polite"></div>
    <details id="sol" ${solved ? '' : 'hidden'}><summary>Model solution</summary><pre class="code" style="white-space:pre-wrap">${esc(tk.solution)}</pre></details>
  </div><div id="job-fb-slot">${jobFeedbackCard(tk.id)}</div>`}
  ${demo ? '<p class="small muted">Hristalic Corporation is a fictional company and all data is made up.</p>' : '<p class="small muted">More tasks are on the way.</p>'}
</section>`;
}
function workHtml(k, tk) {
  const t = TRACKS[k];
  return t.num
    ? `${tk.table ? tk.table() : `<div class="tbl-wrap"><table class="data"><thead><tr><th>order_id</th><th>category</th><th>amount (€)</th><th>status</th></tr></thead><tbody>
       ${ORDERS.map(r => `<tr><td class="num">${r[0]}</td><td>${r[4]}</td><td class="num">${r[5]}</td><td>${r[6]}</td></tr>`).join('')}</tbody></table></div>`}
       <div class="ansrow">${tk.fields.map(f => f.o ? `<label for="task-${f.id}">${f.label}<select class="numans" id="task-${f.id}"><option value="">Choose…</option>${[...f.o.keys()].sort((a, b) => f.o[a].localeCompare(f.o[b])).map(j => `<option value="${j}">${esc(f.o[j])}</option>`).join('')}</select></label>` : `<label for="task-${f.id}">${f.label}<input class="numans" id="task-${f.id}" inputmode="decimal" autocomplete="off"></label>`).join('')}
       <button class="btn" data-act="check-task-num">Check my answer</button></div>`
    : t.sqlEngine
    ? `${tablesHtml()}<textarea class="sql" id="task-sql" spellcheck="false" aria-label="Your SQL query">${esc(tk.starter)}</textarea>
       <div class="row"><button class="btn ghost" data-act="run-sql" data-src="task-sql" data-out="task-out">Run query</button><button class="btn" data-act="check-sql">Check my answer</button></div>`
    : `${sheetHtml()}<div class="fx"><label for="task-fx">fx</label><input class="formula" id="task-fx" placeholder="=SUMIFS(…)" spellcheck="false"></div>
       <div class="row"><button class="btn" data-act="check-fx">Check my answer</button></div>`;
}

/* ---------------- Admin: quiz results of all learners ---------------- */
const ADM = { rows: null, loading: false, err: '', k: 'sql', lesson: null, tab: 'tasks' };
async function loadAdmin() {
  if (ADM.loading) return; ADM.loading = true; ADM.err = '';
  try {
    const snap = await withTimeout(ACC.db.collection('results').get(), 10000);
    ADM.rows = snap.docs.map(x => ({ id: x.id, ...x.data() }));
  } catch (e) { ADM.err = 'The results could not be loaded. Reload the page to try again.'; ADM.rows = []; }
  ADM.loading = false; if ((location.hash || '').slice(1) === 'admin') route();
}
const admName = u => ((u.first_name || u.last_name) ? `${u.first_name || ''} ${u.last_name || ''}`.trim() + (u.nickname ? ` (${u.nickname})` : '') : (u.name || 'No name') + ' · ' + String(u.id).slice(-6));
function admStatus(r) {
  if (r && r.first_pass) return 'Passed';
  if (r && r.last_try) return 'Not passed';
  return 'Not started';
}
function admRecord(u, l) {
  const r = (u.quiz || {})[l.id] || null;
  return { learner: admName(u), email: u.email || '', work_status: u.status || '', role: u.job || u.role || '', birth_date: u.birth_date || '', status: admStatus(r), first_pass: (r && r.first_pass) || '', last_fail: (r && r.last_fail) || '',
    tries_before_pass: r ? (r.tries_before_pass || 0) : '', tries_after_pass: r ? (r.tries_after_pass || 0) : '', last_try: (r && r.last_try) || '' };
}
const ADM_COLS = ['learner', 'email', 'work_status', 'role', 'birth_date', 'status', 'first_pass', 'last_fail', 'tries_before_pass', 'tries_after_pass', 'last_try'];
const ADM_HEAD = ['Learner', 'Email', 'Work status', 'Position or wanted job', 'Date of birth', 'Quiz status', 'Passed on (first)', 'Last not passed', 'Failed tries before pass', 'Tries after pass', 'Last try'];
function viewAdmin() {
  if (!ACC.ready) return `<div class="stack"><h1>Admin</h1><p class="lede">Checking your account…</p></div>`;
  if (sbOn() && ACC.admin && hasAccount()) return ADM.tab === 'progress' ? viewProgressAdmin() : ADM.tab === 'values' ? viewRefAdmin() : viewTaskAdmin();
  if (!ACC.admin || ACC.mode !== 'cloud' || !hasAccount()) return `<div class="stack"><h1>Admin</h1><div class="msg info">Only the platform owner can open this page, logged in to their platform account.</div></div>`;
  if (!ADM.rows) { loadAdmin(); return `<div class="stack"><h1>Admin</h1><p class="lede">Loading learners' results…</p></div>`; }
  const t = TRACKS[ADM.k], users = ADM.rows, lessons = t.lessons;
  const pick = `<label for="adm-k"><b>Subject</b> <select class="numans" id="adm-k" data-act="adm-k">${Object.keys(TRACKS).map(k => `<option value="${k}" ${k === ADM.k ? 'selected' : ''}>${esc(TRACKS[k].name)}</option>`).join('')}</select></label>`;
  const head = `<div class="stack"><h1>Admin: quiz results</h1>
  <p class="lede">${users.length} learner${users.length === 1 ? '' : 's'} with a profile. Only you can see this page.</p>
  ${ADM.err ? `<div class="msg bad">${esc(ADM.err)}</div>` : ''}
  <div class="row" style="gap:10px;align-items:flex-end">${pick}<button class="btn ghost" data-act="adm-reload">Refresh</button></div>`;
  if (ADM.lesson !== null && lessons[ADM.lesson]) {
    const l = lessons[ADM.lesson], recs = users.map(u => admRecord(u, l)).sort((a, b) => ['Passed', 'Not passed', 'Not started'].indexOf(a.status) - ['Passed', 'Not passed', 'Not started'].indexOf(b.status));
    return head + `<button class="link-btn" data-act="adm-lesson" data-i="-1" style="align-self:flex-start">← All ${esc(t.name)} lessons</button>
    <h2 style="margin:0">Lesson ${ADM.lesson + 1}: ${esc(l.title)}</h2>
    <div class="row"><button class="btn" data-act="adm-dl" data-scope="lesson">Download this lesson (CSV)</button></div><div id="adm-out" aria-live="polite"></div>
    ${recs.length ? admTable(ADM_HEAD, recs.map(r => ADM_COLS.map(c => esc(String(r[c]))))) : '<div class="msg info">No learners yet.</div>'}</div>`;
  }
  const rows = lessons.map((l, i) => { const st = users.map(u => admStatus((u.quiz || {})[l.id])); return [String(i + 1), `<button class="link-btn" data-act="adm-lesson" data-i="${i}">${esc(l.title)}</button>`, l.tier ? esc(l.tier) : '', String(st.filter(s => s === 'Passed').length), String(st.filter(s => s === 'Not passed').length), String(st.filter(s => s === 'Not started').length)]; });
  return head + `<div class="row"><button class="btn" data-act="adm-dl" data-scope="track">Download ${esc(t.name)} results (CSV)</button></div><div id="adm-out" aria-live="polite"></div>
  <p class="small muted" style="margin:0">Open a lesson to see each learner's status, dates and number of tries. The CSV files open in Excel.</p>
  ${admTable(['#', 'Lesson', 'Level', 'Passed', 'Not passed', 'Not started'], rows)}</div>`;
}
const admTable = (cols, rows) => `<div class="tbl-wrap"><table class="data"><thead><tr>${cols.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const csvCell = v => /[",\n;]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v);
function admCsv(scope) {
  const t = TRACKS[ADM.k], ls = scope === 'lesson' ? [[ADM.lesson, t.lessons[ADM.lesson]]] : t.lessons.map((l, i) => [i, l]);
  const head = ['subject', 'lesson_no', 'lesson', ...ADM_COLS];
  const out = [head.join(',')];
  for (const [i, l] of ls) for (const u of ADM.rows) {
    const r = admRecord(u, l); if (scope !== 'lesson' && r.status === 'Not started') continue;
    out.push([t.name, i + 1, l.title, ...ADM_COLS.map(c => r[c])].map(csvCell).join(','));
  }
  return '﻿' + out.join('\r\n') + '\r\n';
}
const STATUS_OPTS = ['Employed', 'Not employed', 'On a pause', 'Prefer not to say'];
const pfComplete = (p, edit) => !!(edit && p && p.email && p.nickname && p.first_name && p.last_name && p.status);
function pfCheck() {
  const g = id => ($(id) ? $(id).value.trim() : ''), btn = document.querySelector('[data-act="save-profile"]'); if (!btn) return;
  btn.disabled = !(g('#pf-email') && g('#pf-nick') && g('#pf-first') && g('#pf-last') && g('#pf-status') && $('#pf-ok').checked);
}
document.addEventListener('input', e => { if (e.target.closest && e.target.closest('.pf')) { e.target.classList.remove('bad-field'); const er = e.target.parentElement.querySelector('.ferr'); if (er) er.remove(); pfCheck(); } });
function accountForm(p, edit) {
  p = p || {}; const v = x => esc(p[x] || '');
  const st = p.status || '', job = p.job || '', inList = ROLES.some(r => r.name === job);
  const showText = st === 'Employed' || ((st === 'Not employed' || st === 'On a pause') && job && !inList);
  return `<div class="card stack pf" style="max-width:560px">
  <label for="pf-email"><b>Email</b><span class="req" aria-hidden="true">*</span><input id="pf-email" type="email" required aria-required="true" maxlength="120" autocomplete="email" value="${v('email')}"></label>
  <label for="pf-nick"><b>Nickname</b><span class="req" aria-hidden="true">*</span> <span class="small muted">unique, 3 to 20 letters or digits, shown to others (for example in competitions later)</span><input id="pf-nick" required aria-required="true" maxlength="20" autocomplete="nickname" value="${v('nickname') || v('name')}"></label>
  <div class="row" style="gap:12px;flex-wrap:wrap"><label for="pf-first" style="flex:1 1 200px"><b>First name</b><span class="req" aria-hidden="true">*</span><input id="pf-first" required aria-required="true" maxlength="60" autocomplete="given-name" value="${v('first_name')}"></label>
  <label for="pf-last" style="flex:1 1 200px"><b>Last name</b><span class="req" aria-hidden="true">*</span><input id="pf-last" required aria-required="true" maxlength="60" autocomplete="family-name" value="${v('last_name')}"></label></div>
  <p class="small muted" style="margin:-4px 0 0">Write your name as in your ID document: it is used on certificates.</p>
  <label for="pf-by"><b>Date of birth</b> <span class="small muted">optional</span>${birthPicker('pf', p.birth_date)}</label>
  <label for="pf-status"><b>Work status</b><span class="req" aria-hidden="true">*</span><select id="pf-status" required aria-required="true"><option value="" ${st ? '' : 'selected'}>Choose…</option>${STATUS_OPTS.map(o => `<option ${o === st ? 'selected' : ''}>${o}</option>`).join('')}</select></label>
  <label for="pf-jobsel" id="pf-jobsel-w" ${st === 'Not employed' || st === 'On a pause' ? '' : 'hidden'}><b>The job you want</b> <span class="small muted">optional</span><select id="pf-jobsel"><option value="">Not now</option>${ROLES.map(r => `<option ${r.name === job ? 'selected' : ''}>${esc(r.name)}</option>`).join('')}<option value="__other" ${job && !inList ? 'selected' : ''}>Other: type it</option></select></label>
  <label for="pf-job" id="pf-job-w" ${showText ? '' : 'hidden'}><b id="pf-job-l">${st === 'Employed' ? 'Your current position' : 'Type the job you want'}</b> <span class="small muted">optional</span><input id="pf-job" maxlength="80" value="${showText ? esc(job) : ''}"></label>
  <label class="row" style="gap:8px;align-items:flex-start;flex-wrap:nowrap"><input type="checkbox" id="pf-ok" required aria-required="true" ${edit ? 'checked' : ''} style="margin-top:4px"><span class="small"><span class="req" aria-hidden="true">*</span> I agree that Hristalic keeps these details to run my account, show my progress and prepare certificates. Only I and the platform owner can see them (my nickname is visible to other learners). I can change or delete them at any time under My progress.</span></label>
  <p class="small muted" style="margin:0"><span class="req">*</span> Required. Fields marked optional can be left empty.</p>
  <p class="small muted" style="margin:0">Your account uses your Claude sign-in, so there is no password yet. The email is not checked yet: please type it correctly.</p>
  <div class="row"><button class="btn" data-act="save-profile" ${pfComplete(p, edit) ? '' : 'disabled'}>${edit ? 'Save my details' : 'Create my account'}</button>${edit ? '<button class="btn ghost" data-act="edit-cancel">Cancel</button>' : ''}</div>
  <div id="pf-out" aria-live="polite"></div></div>`;
}
/* Blocks that are planned but not built yet: shown greyed out, cannot be clicked or typed in. */
function plannedBlock(title, text, inner) {
  return `<div class="planned" aria-disabled="true"><div class="planned-tag">🚧 Planned: coming soon</div>
  <div class="card stack" style="max-width:560px"><h3 style="margin:0">${title}</h3><p class="small muted" style="margin:0">${text}</p></div>
  <div inert>${inner}</div></div>`;
}
/* Full profile on the live site (Supabase): who the learner is, their work and their goal.
   Saved in progress.profile.details. Used on sign-up and in "Edit my details". */
const PD_STATUS = ['Student', 'Employed', 'Looking for a job', 'On a pause', 'Prefer not to say'];
const PD_EXP = ['No work experience yet', 'Under 1 year', '1 to 3 years', '3 to 5 years', 'More than 5 years'];
const PD_EDU = ['High school', 'Studying at university', "Bachelor's degree", "Master's degree or higher", 'Courses or self-taught'];
const PD_GOAL = ['Find my first job', 'Switch to a new career', 'Grow to the next level (for example junior to mid)', 'Learn skills for my current job', 'Just exploring'];
const PD_HEARD = ['A friend or colleague', 'LinkedIn', 'Instagram or TikTok', 'Facebook', 'A course or university', 'Google search', 'Other'];
const PD_LEVEL = ['None yet', 'Basic', 'Comfortable', 'Advanced'];
const PD_TIME = ['Under 2 hours', '2 to 5 hours', 'More than 5 hours'];
const PD_REQ = ['first_name', 'last_name', 'status', 'experience', 'goal'];
/* How much of the profile is filled in, in %. Job title and industry count only for people who are employed.
   The news opt-in is a choice, not a detail, so it does not count. */
function pdPercent(d) {
  d = d || {};
  const keys = ['first_name', 'last_name', 'birth_date', 'country', 'city', 'status', 'wanted_job', 'experience', 'education', 'linkedin', 'goal', 'heard', 'sql_level', 'excel_level', 'weekly_time'];
  if (d.status === 'Employed') keys.push('job_title', 'industry');
  return Math.round(keys.filter(k => d[k]).length / keys.length * 100);
}
/* Home page badge "Complete your profile". Closing it hides it until the next login: the close is saved
   together with this login's time, and logging out clears it. */
const PBADGE_KEY = 'hristalic-profile-badge-closed';
const pbadgeId = () => SB.user ? SB.user.id + '|' + (SB.user.last_sign_in_at || '') : '';
function homeProfileBadge() {
  if (!sbOn() || !SB.user || !ACC.profile) return '';
  const pct = pdPercent(ACC.profile.details);
  if (pct >= 100) return '';
  try { if (localStorage.getItem(PBADGE_KEY) === pbadgeId()) return ''; } catch (e) {}
  return `<div class="card profile-badge" role="region" aria-label="Complete your profile">
    <button type="button" class="pb-close" data-act="pbadge-close" aria-label="Close" title="Close until my next login">×</button>
    <div class="pb-row">
      <div class="pb-ring" style="--p:${pct}" role="img" aria-label="Profile ${pct}% complete"><span>${pct}%</span></div>
      <div class="pb-text"><b>Complete your profile · ${pct}% done</b>
        <span class="small muted">Tell us about your work, goal and skills, so Hristalic can suggest the right practice for you.</span></div>
      <button type="button" class="btn" data-act="pbadge-open">Complete my profile →</button>
    </div>
  </div>`;
}
const pdComplete = d => !!d && PD_REQ.every(k => d[k]);
function pdSelect(id, opts, val, first) {
  return `<select id="${id}"><option value="">${first || 'Choose…'}</option>${opts.map(o => `<option ${o === val ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
}
function profileFields(d, full) {
  d = d || {}; const v = k => esc(d[k] || ''), req = '<span class="req" aria-hidden="true">*</span>', opt = '<span class="small muted">optional</span>';
  return `<h3 class="pd-h">About you</h3>
  <div class="row pd-2"><label for="pd-first"><b>First name</b>${req}<input id="pd-first" maxlength="60" autocomplete="given-name" value="${v('first_name')}"></label>
  <label for="pd-last"><b>Last name</b>${req}<input id="pd-last" maxlength="60" autocomplete="family-name" value="${v('last_name')}"></label></div>
  <p class="small muted" style="margin:-4px 0 0">Write your name as in your ID document: it is used on certificates. Only you and the Hristalic team see it.</p>
  <label for="pd-by"><b>Date of birth</b> ${opt}${birthPicker('pd', d.birth_date)}</label>
  <div class="row pd-2"><label for="pd-country"><b>Country</b> ${opt}${refCombo('pd-country', 'country', d, 'country', { ph: 'Start typing, for example Moldova', max: 60 })}</label>
  <label for="pd-city"><b>City</b> ${opt}${refCombo('pd-city', 'city', d, 'city', { parent: 'pd-country', ph: 'Start typing your city', max: 60 })}</label></div>
  <h3 class="pd-h">Your work</h3>
  <label for="pd-status"><b>Work status</b>${req}${pdSelect('pd-status', PD_STATUS, d.status)}</label>
  <div class="row pd-2" id="pd-cur" ${d.status === 'Employed' ? '' : 'hidden'}><label for="pd-title"><b>Current job title</b> ${opt}${refCombo('pd-title', 'profession', d, 'job_title', { ph: 'for example Accountant' })}</label>
  <label for="pd-industry"><b>Industry</b> ${opt}${refCombo('pd-industry', 'industry', d, 'industry', { ph: 'for example Banking, Retail, IT', max: 60 })}</label></div>
  <label for="pd-want"><b>The job you want</b> ${opt}${refCombo('pd-want', 'profession', d, 'wanted_job', { ph: 'for example Data analyst' })}</label>
  <p class="small muted" style="margin:-4px 0 0">Job title, industry, the job you want and city: not in the list? Type it, we add it after a check.</p>
  <label for="pd-exp"><b>Work experience in your field</b>${req}${pdSelect('pd-exp', PD_EXP, d.experience)}</label>
  <label for="pd-edu"><b>Education</b> ${opt}${pdSelect('pd-edu', PD_EDU, d.education)}</label>
  <label for="pd-linkedin"><b>LinkedIn profile link</b> ${opt}<input id="pd-linkedin" type="url" maxlength="200" placeholder="https://www.linkedin.com/in/…" value="${v('linkedin')}"></label>
  <h3 class="pd-h">Your goal</h3>
  <label for="pd-goal"><b>What do you want from Hristalic?</b>${req}${pdSelect('pd-goal', PD_GOAL, d.goal)}</label>
  <label for="pd-heard"><b>How did you hear about us?</b> ${opt}${pdSelect('pd-heard', PD_HEARD, d.heard)}</label>
  ${full ? `<h3 class="pd-h">Your learning</h3>
  <div class="row pd-2"><label for="pd-sql"><b>Your SQL level</b> ${opt}${pdSelect('pd-sql', PD_LEVEL, d.sql_level)}</label>
  <label for="pd-excel"><b>Your Excel level</b> ${opt}${pdSelect('pd-excel', PD_LEVEL, d.excel_level)}</label></div>
  <label for="pd-time"><b>Time for practice each week</b> ${opt}${pdSelect('pd-time', PD_TIME, d.weekly_time)}</label>` : ''}
  <label class="row" style="gap:8px;align-items:flex-start;flex-wrap:nowrap"><input type="checkbox" id="pd-news" ${d.news_optin ? 'checked' : ''} style="margin-top:4px"><span class="small">Send me occasional news about Hristalic (new subjects, tasks and features). Optional: you can turn it off at any time in Edit my details.</span></label>`;
}
/* Reads the profile fields of a form. Returns { details, errs: [[selector, message]] }. */
function readProfileFields() {
  const g = (id, n) => ($(id) ? $(id).value.trim().slice(0, n || 80) : '');
  const status = g('#pd-status'), birth = birthValue('pd');
  const [country, country_code] = refComboValue('pd-country'), [city, city_code] = refComboValue('pd-city'), [want, want_code] = refComboValue('pd-want');
  const [title, title_code] = status === 'Employed' ? refComboValue('pd-title') : ['', ''], [industry, industry_code] = status === 'Employed' ? refComboValue('pd-industry') : ['', ''];
  const d = { first_name: g('#pd-first', 60), last_name: g('#pd-last', 60), birth_date: birth || '', country: country.slice(0, 60), country_code, city: city.slice(0, 60), city_code: country_code ? city_code : '',
    status, job_title: title, job_title_code: title_code, industry: industry.slice(0, 60), industry_code,
    wanted_job: want, wanted_job_code: want_code, experience: g('#pd-exp'), education: g('#pd-edu'), linkedin: g('#pd-linkedin', 200),
    goal: g('#pd-goal'), heard: g('#pd-heard'), sql_level: g('#pd-sql'), excel_level: g('#pd-excel'), weekly_time: g('#pd-time'),
    news_optin: !!($('#pd-news') && $('#pd-news').checked), updated: new Date().toISOString() };
  const errs = [['#pd-first', !d.first_name && 'Type your first name.'], ['#pd-last', !d.last_name && 'Type your last name.'],
    ['#pd-by', birth === null && 'Choose year, month and day, or leave all three empty.'],
    ['#pd-country', d.country && !d.country_code && 'Choose a country from the list.'],
    ['#pd-status', !d.status && 'Choose your work status (or "Prefer not to say").'],
    ['#pd-exp', !d.experience && 'Choose your work experience.'],
    ['#pd-linkedin', d.linkedin && !/^https?:\/\/([a-z0-9-]+\.)*linkedin\.com\/\S*$/i.test(d.linkedin) && 'Paste a LinkedIn link, for example https://www.linkedin.com/in/your-name, or leave it empty.'],
    ['#pd-goal', !d.goal && 'Choose what you want from Hristalic.']].filter(x => x[1]);
  for (const k of Object.keys(d)) if (d[k] === '') delete d[k];
  const prev = (ACC.profile && ACC.profile.details) || {};
  if (d.news_optin) d.news_optin_at = (prev.news_optin && prev.news_optin_at) || new Date().toISOString(); else delete d.news_optin;
  return { details: d, errs };
}
/* Marks fields with errors in red, under each field. */
function markFieldErrors(form, errs) {
  form.querySelectorAll('.ferr').forEach(x => x.remove()); form.querySelectorAll('.bad-field').forEach(x => x.classList.remove('bad-field'));
  for (const [id, m] of errs) { const el = form.querySelector(id); if (!el) continue; el.classList.add('bad-field'); const sp = document.createElement('span'); sp.className = 'ferr'; sp.textContent = m; (el.closest('.birth, .combo') || el).insertAdjacentElement('afterend', sp); }
  if (errs.length) { const f = form.querySelector(errs[0][0]); if (f) f.focus(); }
}
document.addEventListener('change', e => {
  if (e.target.id === 'pd-status') $('#pd-cur').hidden = e.target.value !== 'Employed';
});
function sbEditView() {
  const d = ACC.profile.details;
  return `<div class="stack"><h1>${pdComplete(d) ? 'My details' : 'Complete your profile'}</h1><p class="lede">${pdComplete(d) ? 'Change your details and press Save.' : 'Tell us a bit about you and your work, so Hristalic can suggest the right practice. Your progress is kept.'}</p></div>
<form class="card stack pf" style="max-width:560px" data-form="sb-profile" novalidate>
  ${profileFields(d, true)}
  <p class="small muted" style="margin:0"><span class="req">*</span> Required. Fields marked optional can be left empty.</p>
  <div class="row"><button class="btn" type="submit">Save my details</button><button type="button" class="btn ghost" data-act="edit-cancel">Cancel</button></div>
  <div id="sb-out" aria-live="polite"></div>
</form>`;
}
/* Password box with an eye button that shows or hides what was typed. */
const EYE_ON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_OFF = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.5 10.5 0 0 1 12 19c-7 0-11-7-11-7a19.8 19.8 0 0 1 5.06-5.94M9.9 4.24A9.6 9.6 0 0 1 12 4c7 0 11 7 11 7a19.9 19.9 0 0 1-2.16 3.19"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
const pwInput = attrs => `<span class="pw-wrap"><input type="password" ${attrs}><button type="button" class="pw-eye" data-pw-eye aria-label="Show password" aria-pressed="false" title="Show password">${EYE_ON}</button></span>`;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-pw-eye]'); if (!b) return;
  const inp = b.parentElement.querySelector('input'), show = inp.type === 'password';
  inp.type = show ? 'text' : 'password'; b.innerHTML = show ? EYE_OFF : EYE_ON;
  const t = show ? 'Hide password' : 'Show password'; b.setAttribute('aria-label', t); b.title = t; b.setAttribute('aria-pressed', String(show));
});
const sbNotice = () => { if (!SB.notice) return ''; const [k, m] = [SB.notice.slice(0, SB.notice.indexOf(':')), SB.notice.slice(SB.notice.indexOf(':') + 1)]; SB.notice = ''; return `<div class="msg ${k === 'ok' ? 'ok' : 'bad'}">${esc(m)}</div>`; };
const PW_HINT = 'at least 9 characters, with at least 1 symbol such as ! ? # or %';
const pwOk = p => p.length >= 9 && /[^A-Za-z0-9]/.test(p);
function sbSetPasswordView() {
  return `<div class="stack"><h1>Choose a new password</h1><p class="lede">Type a new password for your Hristalic account.</p></div>
<form class="card stack pf" style="max-width:560px" data-form="sb-newpass" novalidate>
  <label for="np-pass"><b>New password</b> <span class="small muted">${PW_HINT}</span>${pwInput('id="np-pass" name="password" autocomplete="new-password" maxlength="72" required autofocus')}</label>
  <label for="np-pass2"><b>Repeat the new password</b>${pwInput('id="np-pass2" autocomplete="new-password" maxlength="72" required')}</label>
  <div class="row"><button class="btn" type="submit">Save my new password</button></div>
  <div id="sb-out" aria-live="polite"></div>
</form>`;
}
function sbAuthView() {
  const down = SB.down || !SB.client ? '<div class="msg bad">Online accounts cannot be reached right now. Check your internet connection and reload the page.</div>' : '';
  const note = sbNotice();
  if (ACC.authMode === 'reset') return `<div class="stack"><h1>Forgot your password?</h1><p class="lede">Type the email of your account. We send you a link to choose a new password.</p></div>${down}
<form class="card stack pf" style="max-width:560px" data-form="sb-reset" novalidate>
  <label for="rs-email"><b>Email</b><input id="rs-email" name="email" type="email" autocomplete="email" maxlength="120" required autofocus></label>
  <div class="row"><button class="btn" type="submit" ${down ? 'disabled' : ''}>Send me a reset link</button></div>
  <div id="sb-out" aria-live="polite"></div>
  <p class="small muted" style="margin:0">Remembered it? <button type="button" class="link-btn" data-act="show-login">Back to Log in</button></p>
</form>`;
  if (!ACC.creating) return `<div class="stack"><h1>Log in</h1><p class="lede">Log in to open every lesson, take quizzes and tests, solve practice tasks and keep your progress on any device.</p></div>${down}${note}
<form class="card stack pf" style="max-width:560px" data-form="sb-login" novalidate>
  <label for="li-user"><b>Email</b><input id="li-user" name="username" type="email" autocomplete="email" maxlength="120" autocapitalize="off" spellcheck="false" required autofocus></label>
  <label for="li-pass"><b>Password</b>${pwInput('id="li-pass" name="password" autocomplete="current-password" maxlength="72" required')}</label>
  <div class="row" style="justify-content:space-between"><button class="btn" type="submit" ${down ? 'disabled' : ''}>Log in</button><button type="button" class="link-btn" data-act="show-reset">Forgot your password?</button></div>
  <div id="sb-out" aria-live="polite"></div>
  <p class="small muted" style="margin:0">New here? <button type="button" class="link-btn" data-act="show-create">Create your account</button></p>
</form>`;
  return `<div class="stack"><h1>Create your account</h1><p class="lede">With an account you open every lesson, take quizzes and tests, solve practice tasks and your progress is saved online.</p>
  <p class="small muted" style="margin:0">Already have an account? <button class="link-btn" data-act="show-login">Log in</button></p></div>${down}
<form class="card stack pf" style="max-width:560px" data-form="sb-signup" novalidate>
  <h3 class="pd-h">Login details</h3>
  <label for="su-email"><b>Email</b><span class="req" aria-hidden="true">*</span> <span class="small muted">to log in and to reset your password if you forget it. Never shown to others.</span><input id="su-email" name="email" type="email" autocomplete="email" maxlength="120" required autofocus></label>
  <label for="su-user"><b>Username</b><span class="req" aria-hidden="true">*</span> <span class="small muted">3 to 20 letters, digits, dots, dashes or underscores, no spaces. Others may see it later (for example in competitions), so don't use your full name.</span><input id="su-user" name="username" autocomplete="nickname" maxlength="20" autocapitalize="off" spellcheck="false" required></label>
  <label for="su-pass"><b>Password</b><span class="req" aria-hidden="true">*</span> <span class="small muted">${PW_HINT}</span>${pwInput('id="su-pass" name="password" autocomplete="new-password" maxlength="72" required')}</label>
  <label for="su-pass2"><b>Repeat the password</b><span class="req" aria-hidden="true">*</span>${pwInput('id="su-pass2" autocomplete="new-password" maxlength="72" required')}</label>
  ${profileFields(null)}
  <p class="small muted" style="margin:0"><span class="req">*</span> Required. Fields marked optional can be left empty. You can change everything later under My progress.</p>
  <label class="row" style="gap:8px;align-items:flex-start;flex-wrap:nowrap"><input type="checkbox" id="su-ok" style="margin-top:4px"><span class="small"><span class="req" aria-hidden="true">*</span> I agree that Hristalic keeps my email, username, profile details and progress to run my account, as described in the <a href="#privacy" target="_blank" rel="noopener">privacy policy</a>. I accept the <a href="#terms" target="_blank" rel="noopener">terms of use</a>. I can download my data or delete my account at any time under My progress.</span></label>
  <div class="row"><button class="btn" type="submit" ${down ? 'disabled' : ''}>Create my account</button></div>
  <div id="sb-out" aria-live="polite"></div>
</form>`;
}
async function sbSubmit(form) {
  const out = form.querySelector('#sb-out'), btn = form.querySelector('button[type=submit]'), kind = form.dataset.form;
  const err = m => { out.innerHTML = `<div class="msg bad">${esc(m)}</div>`; };
  const busy = m => { btn.disabled = true; out.innerHTML = `<div class="msg info">${m}</div>`; };
  const fail = e => { btn.disabled = false; err(e.message || 'Something went wrong. Try again in a moment.'); };
  if (kind === 'sb-reset') {
    const email = form.email.value.trim();
    if (!EMAIL_RE.test(email)) return err('Type a valid email address, for example name@mail.com.');
    busy('Sending…');
    try {
      await sbSendReset(email); out.innerHTML = `<div class="msg ok">If an account uses ${esc(email)}, a reset link is on its way. Check your inbox and the spam folder.</div>`;
    } catch (e) { fail(e); }
    return;
  }
  if (kind === 'sb-newpass' || kind === 'sb-changepass') {
    const pass = form.password.value;
    if (!pwOk(pass)) return err('Password: ' + PW_HINT + '.');
    if (pass !== form.querySelector('[id$="pass2"]').value) return err('The two passwords are not the same.');
    busy('Saving…');
    try { await sbSetPassword(pass); SB.notice = 'ok:Your new password is saved.'; ACC.authMode = ''; route(); window.scrollTo(0, 0); } catch (e) { fail(e); }
    return;
  }
  if (kind === 'sb-profile') {
    const { details, errs } = readProfileFields();
    markFieldErrors(form, errs);
    if (errs.length) return err(`Please fix the ${errs.length === 1 ? 'field' : errs.length + ' fields'} marked in red.`);
    const old = ACC.profile.details || {};
    details.consent = old.consent || new Date().toISOString();
    busy('Saving…');
    try { await refSuggestNew(details); await sbSaveDetails(details); ACC.editing = false; SB.notice = 'ok:Your details are saved.'; route(); window.scrollTo(0, 0); } catch (e) { fail(e); }
    return;
  }
  const user = form.username.value.trim(), pass = form.password.value;
  if (kind === 'sb-signup') {
    const email = form.email.value.trim();
    if (!EMAIL_RE.test(email)) return err('Type a valid email address, for example name@mail.com.');
    if (!USERNAME_RE.test(user)) return err('Username: 3 to 20 letters, digits, dots, dashes or underscores, no spaces.');
    if (!pwOk(pass)) return err('Password: ' + PW_HINT + '.');
    if (pass !== $('#su-pass2').value) return err('The two passwords are not the same.');
    const { details, errs } = readProfileFields();
    markFieldErrors(form, errs);
    if (errs.length) return err(`Please fix the ${errs.length === 1 ? 'field' : errs.length + ' fields'} marked in red.`);
    if (!$('#su-ok').checked) return err('Tick the box to agree, so we can keep your progress.');
    details.consent = new Date().toISOString();
    busy('Creating your account…');
    try {
      const r = await sbSignUp(email, user, pass, details);
      if (r === 'confirm') { form.outerHTML = `<div class="card stack" style="max-width:560px"><h3 style="margin:0">📬 Check your email</h3><p style="margin:0">We sent a confirmation link to <b>${esc(email)}</b>. Click it to finish creating your account, then log in. Check the spam folder too.</p></div>`; return; }
      route(); window.scrollTo(0, 0);
    } catch (e) { fail(e); }
    return;
  }
  if (!EMAIL_RE.test(user)) return err('Type the email of your account, for example name@mail.com.');
  if (!pass) return err('Type your password.');
  busy('Logging in…');
  try { await sbLogIn(user, pass); route(); window.scrollTo(0, 0); } catch (e) { fail(e); }
}
document.addEventListener('submit', e => { const f = e.target.closest('form[data-form^="sb-"]'); if (f) { e.preventDefault(); sbSubmit(f); } });
function sbAccountBox() {
  const pr = ACC.profile;
  return `<details class="card stack" style="max-width:560px"><summary><b>My account</b> <span class="small muted">· ${esc(pr.username)}</span></summary>
  <div class="stack" style="margin-top:10px">${pr.email ? `<p style="margin:0">Email: <b>${esc(pr.email)}</b></p>` : ''}
  <details><summary class="small">Change my password</summary>
  <form class="stack pf" data-form="sb-changepass" novalidate style="margin-top:8px">
    <label for="cp-pass"><b>New password</b> <span class="small muted">${PW_HINT}</span>${pwInput('id="cp-pass" name="password" autocomplete="new-password" maxlength="72"')}</label>
    <label for="cp-pass2"><b>Repeat the new password</b>${pwInput('id="cp-pass2" autocomplete="new-password" maxlength="72"')}</label>
    <div class="row"><button class="btn" type="submit">Save my new password</button></div><div id="sb-out" aria-live="polite"></div>
  </form></details></div></details>`;
}
function viewProgress() {
  if (!ACC.ready) return `<div class="stack"><h1>My progress</h1><p class="lede">Checking your account…</p></div>`;
  if (sbOn() && SB.recovery) return sbSetPasswordView();
  if (sbOn() && !SB.user) return sbAuthView();
  if (sbOn() && ACC.editing) return sbEditView();
  const where = sbOn() ? 'Your progress is saved to your account and follows you to other devices.' : ACC.mode === 'cloud' ? 'Your profile uses your Claude sign-in, so there is no separate password. Your progress is saved to your account and follows you to other devices.' : 'This profile is saved in this browser only. Progress on other devices will not appear here.';
  if (!ACC.profile && !ACC.creating) return `<div class="stack"><h1>Log in</h1><p class="lede">Log in to open every lesson, take quizzes and tests, solve practice tasks and keep your progress.</p></div>
<div class="card stack pf" style="max-width:560px">
  <p style="margin:0">Hristalic uses your Claude sign-in, so there is no separate password yet. Press Log in and we look for your account.</p>
  <div class="row"><button class="btn" data-act="login">Log in</button></div>
  <div id="login-out" aria-live="polite"></div>
  <p class="small muted" style="margin:0">New here? <button class="link-btn" data-act="show-create">Create your account</button></p>
</div>`;
  if (!ACC.profile) return `<div class="stack"><h1>Create your account</h1>${ACC.noAccount ? '<div class="msg info">We did not find an account for your sign-in. Create one below: it takes a minute.</div>' : '<p class="lede">With an account you open every lesson, take quizzes and tests, solve practice tasks and keep your progress.</p>'}
  <p class="small muted" style="margin:0">Already have an account? <button class="link-btn" data-act="show-login">Log in</button></p></div>${accountForm(null, false)}`;
  if (!sbOn() && ACC.signedIn && (!ACC.profile.email || ACC.editing)) return `<div class="stack"><h1>${ACC.profile.email ? 'My details' : 'Complete your account'}</h1>${ACC.profile.email ? '' : '<p class="lede">We now ask a few more details. Your progress is kept.</p>'}</div>${accountForm(ACC.profile, !!ACC.profile.email)}`;
  if (!ACC.signedIn) return `<div class="stack"><h1>Sign in</h1><p class="lede">Welcome back, <b>${esc(ACC.profile.name)}</b>. Sign in to see your progress.</p></div>
<div class="row"><button class="btn" data-act="sign-in">Log in as ${esc(ACC.profile.name)}</button></div><p class="small muted">${where}</p>`;
  const block = k => { const t = TRACKS[k], s = trackStats(k); return `
<div class="card track-card" style="--tc:${t.color}">
  <div class="row" style="justify-content:space-between;align-items:center"><span class="track-tag ${t.tag}">${t.name}</span>${ring(s.pct)}</div>
  <div class="tbl-wrap"><table class="data"><tbody>
    <tr><td>Grade</td><td class="num">${subjectGrade(k) || 'Not yet'}</td></tr>
    <tr><td>Theory lessons</td><td class="num">${s.lessons} / ${s.n}</td></tr>${s.bonus ? `<tr><td class="muted">Bonus lessons (not counted)</td><td class="num muted">${t.lessons.filter(l => isBonus(l) && P.lessons[l.id]).length} / ${s.bonus}</td></tr>` : ''}
    ${openTests(t).map(lv => `<tr><td>${lv.name}</td><td class="num">${starsHtml(P.stars[k + '-' + lv.tier] || 0)}</td></tr>`).join('')}
    <tr><td>Logic exercises</td><td class="num">${s.logic} / ${t.logic.length}</td></tr>
    <tr><td>Job tasks</td><td class="num">${s.tasks} / ${t.tasks.length}</td></tr>
    ${k === 'sql' ? `<tr><td>SQL drills</td><td class="num">${DRILLS.filter(d => P.drills[d.id]).length} / ${DRILLS.length}</td></tr>` : ''}
  </tbody></table></div>
  <div class="row"><a class="btn ghost" href="#${k}-theory">Open ${t.name}</a><button class="btn ghost" data-act="toggle-mine" data-k="${k}">Remove</button></div>
</div>`; };
  const keys = (P.mine || []).filter(k => TRACKS[k]), total = keys.reduce((a, k) => a + trackStats(k).stars, 0);
  const dd = sbOn() ? ACC.profile.details || {} : null;
  const role = dd ? (dd.status === 'Employed' && dd.job_title ? ` · working as <b>${esc(dd.job_title)}</b>${dd.wanted_job ? `, aiming for <b>${esc(dd.wanted_job)}</b>` : ''}` : dd.wanted_job ? ` · aiming for <b>${esc(dd.wanted_job)}</b>` : '')
    : ACC.profile.job ? ` · ${ACC.profile.status === 'Employed' ? 'working as' : 'aiming for'} <b>${esc(ACC.profile.job)}</b>` : '';
  const hiName = dd && dd.first_name ? dd.first_name : ACC.profile.name;
  const pdp = dd ? pdPercent(dd) : 100;
  const completeBox = dd && pdp < 100 ? `<div class="card stack" style="max-width:560px"><h3 style="margin:0">Complete your profile · ${pdp}% done</h3><div class="back-bar" role="img" aria-label="Profile ${pdp}% complete"><i style="width:${pdp}%"></i></div><p class="small muted" style="margin:0">Add the missing details. It takes a minute and helps Hristalic suggest the right practice for you.</p><div class="row"><button class="btn" data-act="edit-profile">Complete my profile</button></div></div>` : '';
  return `<div class="stack"><div class="row" style="justify-content:space-between"><h1>My progress</h1><button class="btn ghost" data-act="sign-out">Log out</button></div>
  <p class="lede">Hi <b>${esc(hiName)}</b>${role}. ${keys.length ? `You have ${total} of ${keys.reduce((a, k) => a + openTests(TRACKS[k]).length * 3, 0)} stars in your ${keys.length} subject${keys.length > 1 ? 's' : ''}.` : ''}</p>
  ${ACC.err ? `<div class="msg bad">${esc(ACC.err)}</div>` : ''}${sbOn() ? sbNotice() : ''}</div>
${completeBox}${sbOn() ? sbAccountBox() : ''}
${keys.length ? `<div class="grid3">${keys.map(block).join('')}</div>` : `<div class="card stack"><h3>You haven't collected any subjects yet</h3><p class="muted">Open <a href="#foundations">Foundations</a> or <a href="#tools">Tools</a> and press <b>+ Add to my subjects</b> on the ones you study. Only those appear here.</p></div>`}
<p class="small muted">Add more from <a href="#foundations">Foundations</a>, <a href="#economics">Economics</a> or <a href="#tools">Tools</a>. ${where}</p>
<div class="row"><button class="btn ghost" data-act="edit-profile">Edit my details</button><button class="btn ghost" data-act="reset-ask">Reset my progress</button><span id="reset-box"></span>${sbOn() ? '<button class="btn ghost" data-act="dl-mydata">Download my data</button><span id="mydata-out"></span>' : ''}<button class="btn ghost" data-act="delete-profile-ask">${sbOn() ? 'Delete my account' : 'Delete my profile'}</button><span id="del-box"></span></div>
`;
}

/* ---------------- Router ---------------- */
function routeNeeds(h) {
  const [k] = h.split('-');
  return TRACKS[k] ? [k] : h === 'admin' ? [ADM.k] : [];
}
function route() {
  const h = (location.hash || '#home').slice(1);
  const [k, tab] = h.split('-');
  const app = $('#app');
  const need = routeNeeds(h);
  if (!tracksLoaded(need)) {
    const nm = need.map(x => TRACKS[x].name).join(', ');
    app.innerHTML = `<div class="card"><p class="muted" style="margin:0">Loading ${esc(nm)}…</p></div>`;
    loadTracks(need).then(() => { if ((location.hash || '#home').slice(1) === h) route(); }, () => {
      if ((location.hash || '#home').slice(1) !== h) return;
      app.innerHTML = `<div class="msg bad">Could not load ${esc(nm)}. Check your internet connection, then <button class="btn ghost" data-reload>try again</button></div>`;
    });
    return;
  }
  let html, nav = 'home';
  if (TRACKS[k] && (['theory', 'test', 'practice'].includes(tab) || (tab === 'setup' && TRACKS[k].setup) || (tab === 'data' && TRACKS[k].datasets))) {
    nav = catOf(k); html = !subjectOpen(k) ? viewSubjectSoon(k) : tab === 'setup' ? TRACKS[k].setup(k) : tab === 'data' ? TRACKS[k].datasets(k) : tab === 'theory' ? viewTheory(k) : tab === 'test' ? viewTest(k) : viewPractice(k);
  } else if (h === 'learn') { nav = 'learn'; html = viewLearn(); }
  else if (CATS[h]) { nav = h; html = viewCat(h); }
  else if (GROUPS[h]) { nav = catOf(GROUPS[h].items[0]); html = viewGroup(h); }
  else if (h === 'progress') { nav = 'progress'; html = viewProgress(); }
  else if (h === 'admin') { nav = 'admin'; html = viewAdmin(); }
  else if (h === 'how' || h === 'how-contribute') { nav = 'home'; html = viewLanding(); setTimeout(() => { const e = document.getElementById(h); if (e) e.scrollIntoView({ block: 'start' }); history.replaceState(null, '', location.pathname + location.search + '#home'); }, 50); } // the address goes back to #home, so a refresh starts at the top
  else if (h === 'privacy') { nav = ''; html = viewPrivacy(); }
  else if (h === 'terms') { nav = ''; html = viewTerms(); }
  else if (h === 'check') { nav = 'home'; html = viewCheckPick(); }
  else if (/^check\d+$/.test(h)) { nav = 'home'; html = viewCheck(+h.slice(5)); }
  else if (/^role\d+$/.test(h)) { nav = 'jobs'; html = viewCat('jobs', +h.slice(4)); }
  else if (h === 'laptop') { nav = 'jobs'; html = viewLaptop(); }
  else html = viewHome();
  if (nav === 'foundations' || nav === 'tools') nav = 'learn';
  app.innerHTML = html;
  if (h === 'laptop') ltMount(); else document.body.classList.remove('lt-on');
  /* Work laptop button: on phones it starts as a round icon so it never covers the page's buttons (design audit 2026-12-20);
     on wider screens it shows its full text for 4 seconds, then shrinks (the shrink only shows on narrow screens). */
  const dk = app.querySelector('.wp-dock');
  if (dk) { if (matchMedia('(max-width: 760px)').matches) dk.classList.add('wp-compact', 'wp-instant'); else setTimeout(() => dk.classList.add('wp-compact'), 4000); }
  if (app.querySelector('[data-exsql]')) fillExamples();
  const cs = app.querySelector('#cat-search'); if (cs && cs.value) cs.dispatchEvent(new Event('input', { bubbles: true }));
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.r === nav));
  navAcc();
  /* On phones the menu, subject tabs and lesson steps scroll sideways: keep the current one in view. */
  document.querySelectorAll('#nav a.on, #app .tabs a.on, #app .lsteps button.on').forEach(el => {
    const p = el.parentElement; if (p.scrollWidth <= p.clientWidth) return;
    p.scrollLeft = el.offsetLeft - p.offsetLeft - (p.clientWidth - el.offsetWidth) / 2;
  });
  const af = app.querySelector('[autofocus]'); if (af) af.focus();
  if (scrollToRole !== null) { const el = document.getElementById('role-' + scrollToRole); scrollToRole = null; if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 0); }
  if (scrollToTask) { scrollToTask = false; const el = $('#job-task'); if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 0); }
}
let scrollToTask = false, scrollToRole = null;
document.addEventListener('click', e => { if (e.target.closest('[data-reload]')) route(); });
function go(sub) { view.sub = sub; route(); window.scrollTo(0, 0); }
window.addEventListener('hashchange', () => { view.sub = subFromHash(); window.scrollTo(0, 0); route(); });
/* Top menu and logo: always lead to the start of that page, even when it is already open
   (for example from the Create account form back to Log in, or from inside a lesson back to the list). */
document.addEventListener('click', e => {
  const a = e.target.closest('#nav a[href^="#"], a.brand[href^="#"], nav.tabs a[href^="#"]'); if (!a) return;
  ACC.creating = false; ACC.noAccount = false; ACC.editing = false; ADM.lesson = null;
  if (a.getAttribute('href') === (location.hash || '#home')) { e.preventDefault(); view.sub = null; window.scrollTo(0, 0); route(); }
}, true);

/* ---------------- Actions ---------------- */
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('cpart')) { e.preventDefault(); e.target.click(); } });
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const act = b.dataset.act, [k] = (location.hash || '#home').slice(1).split('-'), t = TRACKS[k];
  if (act === 'land-scroll') { const el = document.getElementById('land-tasks'), c = el && el.querySelector('.land-task'); if (el && c) el.scrollBy({ left: (+b.dataset.d) * (c.offsetWidth + 16), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); return; }
  if (act === 'open-task') { scrollToTask = true; taskSel[b.dataset.k] = +b.dataset.i || 0; location.hash = b.dataset.k + '-practice'; return; }
  if (act === 'open-role') { e.preventDefault(); location.hash = 'role' + b.dataset.i; return; }
  if (act === 'jobs-view') { e.preventDefault(); jobsView = b.dataset.v; route(); return; }
  if (act === 'pick-task') { e.preventDefault(); taskSel[k] = +b.dataset.i; scrollToTask = true; route(); return; }
  if (act === 'check-drill' || act === 'show-drill') {
    const d = DRILLS.find(x => x.id === b.dataset.id), out = document.getElementById('dro-' + d.id), sol = document.getElementById('drs-' + d.id);
    if (act === 'show-drill') { sol.hidden = false; sol.open = true; return; }
    try {
      const [mine, exp] = [await runSql(document.getElementById('dr-' + d.id).value), await runSql(d.sol)];
      const okD = sameResult(mine, exp, d.ordered); lpRecord('drill', d.id, 'sql', '', okD, null, null, { topic: d.topic });
      if (okD) { P.drills[d.id] = true; save(); out.innerHTML = `<div class="msg ok">Correct!</div>${resultTable(mine)}`; sol.hidden = false; }
      else out.innerHTML = `<div class="msg bad">Not yet. Expected ${exp.length ? exp[exp.length - 1].values.length : 0} row(s) with ${exp.length ? exp[exp.length - 1].columns.length : 0} column(s)${d.ordered ? ', in the right order' : ''}.</div>${mine.length ? resultTable(mine) : ''}`;
    } catch (err) { lpRecord('drill', d.id, 'sql', '', false, null, null, { topic: d.topic, error: true }); out.innerHTML = `<div class="msg bad">${esc(err.message)}</div>`; }
    return;
  }
  if (act === 'open-lesson') return go({ type: 'lesson', i: +b.dataset.i });
  if (act === 'lesson-step') return go({ type: 'lesson', i: view.sub.i, step: +b.dataset.s });
  if (interviewAct(act, b) || jobAct(act, b)) return;
  if (act === 'back') return go(null);
  if (act === 'start-test') return go({ type: 'test', level: +b.dataset.i, n: 0, res: [], ord: [], qs: testDraw(t.levels[+b.dataset.i].qs, TEST_SIZE) });
  if (act === 'test-ans') {
    const s = view.sub, qq = s.qs[s.n], o = +b.dataset.o;
    s.pick = o; s.res[s.n] = o === qq.a; return route();
  }
  if (act === 'test-next') {
    const s = view.sub; s.n++; s.pick = null;
    if (s.n >= s.qs.length) { const lvT = t.levels[s.level], sc = s.res.filter(Boolean).length, st = starsFor(sc, s.qs.length), key = testKey(k, s.level); lpRecord('level_test', key, k, lvT.tier, st > 0, sc, s.qs.length, { stars: st }); if (st > (P.stars[key] || 0)) { P.stars[key] = st; save(); } if (st >= 2) { s.testedOut = testOut(k, lvT.tier); if (s.testedOut) save(); } }
    return route();
  }
  if (act === 'adm-reload') { ADM.rows = null; return route(); }
  if (act === 'adm-lesson') { ADM.lesson = +b.dataset.i < 0 ? null : +b.dataset.i; route(); return window.scrollTo(0, 0); }
  if (act === 'adm-dl') { const sc = b.dataset.scope, t = TRACKS[ADM.k]; const fn = (sc === 'lesson' ? `${ADM.k}-lesson-${ADM.lesson + 1}` : `${ADM.k}-all-lessons`) + '-results.csv'; offerDownload(fn, admCsv(sc), $('#adm-out')); return; }
  if (act === 'quiz-start') { view.sub.qrun = true; return route(); }
  if (act === 'quiz-status') { view.sub.qrun = false; route(); return window.scrollTo(0, 0); }
  if (act === 'lesson-ans') {
    const box = b.closest('.q'); if (box.dataset.done) return;
    const a = +box.dataset.a, o = +b.dataset.o, fb = box.querySelector('.fb'), l = t.lessons[view.sub.i], qq = l.quiz[+box.dataset.q.split('-').pop()];
    box.dataset.done = o === a ? 'ok' : 'bad';
    box.querySelectorAll('[data-act="lesson-ans"]').forEach(x => { x.disabled = true; x.classList.add('done'); x.removeAttribute('tabindex'); if (+x.dataset.o === a) x.classList.add('right'); });
    if (o !== a) b.classList.add('wrong');
    fb.innerHTML = o === a ? `<div class="msg ok">Correct. ${esc(qq.e)}</div>` : `<div class="msg bad">Not this one. ${esc(qq.e)}</div>`;
    const boxes = [...document.querySelectorAll('.q[data-q]')];
    if (boxes.every(x => x.dataset.done)) {
      const mistakes = boxes.filter(x => x.dataset.done === 'bad').length, pass = mistakes <= QUIZ_MAX_MISTAKES;
      P.quiz = P.quiz || {}; const r = P.quiz[l.id] || {};
      const dd = today(), hadPass = !!r.first_pass;
      r.tries_before_pass = r.tries_before_pass || 0; r.tries_after_pass = r.tries_after_pass || 0;
      if (hadPass) r.tries_after_pass++; else if (!pass) r.tries_before_pass++;
      if (pass && !hadPass) r.first_pass = dd;
      if (!pass) r.last_fail = dd;
      r.last_try = dd;
      P.quiz[l.id] = r; if (pass) P.lessons[l.id] = true; save(); pushResults();
      lpRecord('lesson', l.id, k, l.tier || '', pass, boxes.length - mistakes, boxes.length);
      $('#lesson-done').innerHTML = (pass ? `<div class="msg ok"><b>Passed.</b> Lesson complete.</div>` : `<div class="msg bad"><b>Not passed.</b> More than ${QUIZ_MAX_MISTAKES} mistake. Read the explanations above and try again.</div>`)
        + `<div class="row" style="margin-top:10px"><button class="btn${pass ? ' ghost' : ''}" data-act="quiz-start">Try again</button><button class="btn ghost" data-act="quiz-status">Back to quiz status</button></div>`;
    }
    return;
  }
  if (act === 'logic-ans') {
    const box = b.closest('.q'), a = +box.dataset.a, o = +b.dataset.o, fb = box.querySelector('.fb');
    const qq = t.logic[+box.dataset.key.split('-')[1]];
    if (o === a) {
      box.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (+x.dataset.o === a) x.classList.add('right'); });
      box.dataset.ok = '1'; fb.innerHTML = `<div class="msg ok">Correct. ${esc(qq.e)}</div>`;
      P.logic[box.dataset.key] = true; save(); lpRecord('logic', box.dataset.key, k, '', true);
    } else { lpRecord('logic', box.dataset.key, k, '', false); b.classList.add('wrong'); b.disabled = true; fb.innerHTML = '<div class="msg bad">Not this one. Try another option.</div>'; }
    return;
  }
  if (act === 'run-sql') {
    const out = document.getElementById(b.dataset.out), sql = document.getElementById(b.dataset.src).value;
    out.innerHTML = '<div class="msg info">Running…</div>';
    try { out.innerHTML = resultTable(await runSql(sql)); } catch (err) { out.innerHTML = `<div class="msg bad">${esc(err.message)}</div>`; }
    return;
  }
  if (act === 'check-sql') {
    const out = $('#task-out'), tk = curTask(k), sql = $('#task-sql').value;
    try {
      const [mine, exp] = [await runSql(sql), await runSql(tk.solution)];
      const okT = sameResult(mine, exp, tk.ordered); lpRecord('task', tk.id, k, tk.level || 'Junior', okT); jobOnCheck(tk.id, okT);
      if (okT) { P.tasks[tk.id] = true; save(); out.innerHTML = `<div class="msg ok">${esc(tk.okMsg)}</div>${resultTable(mine)}`; $('#sol').hidden = false; }
      else out.innerHTML = `<div class="msg bad">Not yet. Your result doesn't match what was asked for. Check the filter, the grouping, the sort order and the number of rows.</div>${mine.length ? resultTable(mine) : ''}`;
    } catch (err) { lpRecord('task', tk.id, k, tk.level || 'Junior', false, null, null, { error: true }); out.innerHTML = `<div class="msg bad">${esc(err.message)}</div>`; }
    return;
  }
  if (act === 'xl-sheet') {
    const bk = b.closest('.xl-book'); bk.querySelectorAll('.xl-tab').forEach(x => x.setAttribute('aria-selected', x === b ? 'true' : 'false'));
    bk.querySelectorAll('.xl-pane').forEach(p => p.hidden = p.dataset.s !== b.dataset.s); return;
  }
  if (act === 'run-fx') {
    const out = document.getElementById(b.dataset.out);
    try { const src = document.getElementById(b.dataset.src).value; out.innerHTML = xlResultHtml(evalFormula(src), src); }
    catch (err) { out.innerHTML = `<div class="msg bad">${esc(err.message)}</div>`; }
    return;
  }
  if (act === 'check-fx') {
    const out = $('#task-out'), tk = curTask(k);
    try {
      const v = xlNumber(evalFormula($('#task-fx').value));
      const okX = Math.abs(v - tk.expect) < (tk.tol || 0.005); lpRecord('task', tk.id, k, tk.level || 'Junior', okX); jobOnCheck(tk.id, okX);
      if (okX) { P.tasks[tk.id] = true; save(); out.innerHTML = `<div class="msg ok">${tk.okMsg ? esc(tk.okMsg) : `Correct! €${fmtNum(v)}. The dashboard's €1,920 included the €280 return. Ion can reuse your formula next month.`}</div>`; $('#sol').hidden = false; }
      else out.innerHTML = `<div class="msg bad">Your formula gives ${fmtNum(v)}. ${tk.badHint ? esc(tk.badHint) : "That's not the delivered Electronics total yet. Check both conditions."}</div>`;
    } catch (err) { out.innerHTML = `<div class="msg bad">${esc(err.message)}</div>`; }
    return;
  }
  if (act === 'try-opt') {
    const l = t.lessons[view.sub.i], o = +b.dataset.o, ok = o === l.tryq.a;
    if (ok) document.querySelectorAll('[data-act="try-opt"]').forEach(x => { x.disabled = true; }); else b.disabled = true;
    b.classList.add(ok ? 'right' : 'wrong');
    $('#try-out').innerHTML = ok ? `<div class="msg ok">Correct. ${esc(l.tryq.e)}</div>` : '<div class="msg bad">Not quite. Think about the kind of question, and try another answer.</div>';
    return;
  }
  if (act === 'check-num') {
    const l = t.lessons[view.sub.i], v = parseNum($('#try-num').value), out = $('#try-out');
    if (isNaN(v)) { out.innerHTML = '<div class="msg bad">Type a number, for example 12.5</div>'; return; }
    out.innerHTML = numOk($('#try-num').value, l.tryq.a, l.tryq.tol) ? `<div class="msg ok">Correct. ${esc(l.tryq.e)}</div>` : '<div class="msg bad">Not quite. Check your steps and try again.</div>';
    return;
  }
  if (act === 'check-task-num') {
    const tk = curTask(k), out = $('#task-out');
    const res = tk.fields.map(f => { const raw = $('#task-' + f.id).value; if (f.o) return { f, v: raw === '' ? NaN : +raw, ok: raw !== '' && +raw === f.a }; const v = parseNum(raw); return { f, v, ok: numOk(raw, f.a, f.tol) }; });
    const okN = res.every(r => r.ok); lpRecord('task', tk.id, k, tk.level || 'Junior', okN, res.filter(r => r.ok).length, res.length); jobOnCheck(tk.id, okN);
    if (okN) { P.tasks[tk.id] = true; save(); out.innerHTML = `<div class="msg ok">${esc(tk.okMsg)}</div>`; $('#sol').hidden = false; }
    else out.innerHTML = `<div class="msg bad">${res.map(r => `${r.f.label}: ${isNaN(r.v) ? 'missing' : r.ok ? 'correct' : 'not yet'}`).join(' · ')}. ${esc(tk.badHint)}</div>`;
    return;
  }
  if (act === 'reset-ask') { $('#reset-box').innerHTML = '<span class="small">Delete all stars and solved tasks? </span><button class="btn" data-act="reset-yes">Yes, reset</button>'; return; }
  if (act === 'reset-yes') { const mine = P.mine; P = emptyP(); P.mine = mine; save(); lpReset(); route(); }
  if (act === 'dl-csv') { const t = b.dataset.t; if (CSV_TABLES[t]) offerDownload(t + '.csv', csvOf(CSV_TABLES[t]), $('#dl-out-' + t)); return; }
  if (act === 'dl-setup') {
    const out = $('#dl-out');
    if (b.dataset.f === 'zip') return offerDownload('shopline_mysql.zip', setupZip(), out);
    return offerDownload('orders.csv', csvOf(CSV_TABLES.orders), out);
  }
  if (act === 'toggle-mine' && !hasAccount()) { location.hash = '#progress'; return; }
  if (act === 'toggle-mine') { const kk = b.dataset.k; P.mine = isMine(kk) ? P.mine.filter(x => x !== kk) : [...(P.mine || []), kk]; save(); route(); return; }
  if (act === 'sign-out' && sbOn()) { b.disabled = true; await sbLogOut(); location.hash = '#progress'; route(); return; }
  if (act === 'sign-out') { ACC.signedIn = false; lsSet(OUT_KEY, true); route(); return; }
  if (act === 'sign-in') { ACC.signedIn = true; lsSet(OUT_KEY, null); route(); return; }
  if (act === 'show-reset') { ACC.authMode = 'reset'; route(); return window.scrollTo(0, 0); }
  if (act === 'show-create') { ACC.authMode = ''; }
  if (act === 'show-create') { ACC.creating = true; ACC.noAccount = false; route(); return window.scrollTo(0, 0); }
  if (act === 'show-login') { ACC.authMode = ''; }
  if (act === 'show-login') { ACC.creating = false; ACC.noAccount = false; route(); return window.scrollTo(0, 0); }
  if (act === 'login') {
    const out = $('#login-out'); b.disabled = true; out.innerHTML = '<div class="msg info">Looking for your account…</div>';
    let prof = null;
    try { if (ACC.mode === 'cloud') { const pr = await withTimeout(ACC.db.doc(`data/users/${ACC.id}/profile`).get(), 10000); prof = pr.exists ? pr.data() : null; } else prof = lsGet(PROFILE_KEY); }
    catch (e) { b.disabled = false; out.innerHTML = '<div class="msg bad">Your account could not be checked. Try again in a moment.</div>'; return; }
    if (prof) { ACC.profile = prof; ACC.signedIn = true; lsSet(OUT_KEY, null); pushResults(); route(); return; }
    ACC.creating = true; ACC.noAccount = true; route(); return window.scrollTo(0, 0);
  }
  if (act === 'pbadge-close') { try { localStorage.setItem(PBADGE_KEY, pbadgeId()); } catch (e) {} const el = document.querySelector('.profile-badge'); if (el) el.remove(); return; }
  if (act === 'pbadge-open') { ACC.editing = true; if ((location.hash || '').slice(1) === 'progress') route(); else location.hash = '#progress'; return window.scrollTo(0, 0); }
  if (act === 'edit-profile') { ACC.editing = true; route(); return window.scrollTo(0, 0); }
  if (act === 'edit-cancel') { ACC.editing = false; route(); return; }
  if (act === 'save-profile') {
    const g = id => $(id).value.trim(), out = $('#pf-out');
    const email = g('#pf-email').slice(0, 120), nickname = g('#pf-nick').slice(0, 20), first_name = g('#pf-first').slice(0, 60), last_name = g('#pf-last').slice(0, 60);
    const birth_date = birthValue('pf'), status = $('#pf-status').value, js = $('#pf-jobsel').value;
    const job = status === 'Employed' ? g('#pf-job').slice(0, 80) : (status === 'Not employed' || status === 'On a pause') ? (js === '__other' ? g('#pf-job').slice(0, 80) : js) : '';
    const errs = [['#pf-email', !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && 'Type a valid email address, for example name@mail.com.'],
      ['#pf-nick', !/^[A-Za-z0-9_.-]{3,20}$/.test(nickname) && '3 to 20 letters, digits, dots, dashes or underscores, no spaces.'],
      ['#pf-first', !first_name && 'Type your first name.'], ['#pf-last', !last_name && 'Type your last name.'],
      ['#pf-by', birth_date === null && 'Choose year, month and day, or leave all three empty.'],
      ['#pf-status', !status && 'Choose your work status (or "Prefer not to say").'],
      ['#pf-ok', !$('#pf-ok').checked && 'Tick the box to agree.']].filter(x => x[1]);
    document.querySelectorAll('.pf .ferr').forEach(x => x.remove()); document.querySelectorAll('.pf .bad-field').forEach(x => x.classList.remove('bad-field'));
    if (errs.length) {
      for (const [id, m] of errs) { const el = $(id); el.classList.add('bad-field'); const sp = document.createElement('span'); sp.className = 'ferr'; sp.textContent = m; (id === '#pf-ok' ? el.parentElement : el.closest('.birth') || el).insertAdjacentElement('afterend', sp); }
      out.innerHTML = `<div class="msg bad">Please fix the ${errs.length === 1 ? 'field' : errs.length + ' fields'} marked in red.</div>`; $(errs[0][0]).focus(); return;
    }
    const prof = { ...(ACC.profile || {}), email, nickname, name: nickname, first_name, last_name, birth_date, status, job, role: job, consent: (ACC.profile && ACC.profile.consent) || today(), created: (ACC.profile && ACC.profile.created) || Date.now(), updated: Date.now() };
    b.disabled = true;
    if (ACC.mode === 'cloud') {
      const nick = nickname.toLowerCase();
      try {
        const snap = await withTimeout(ACC.db.collection('nicknames').where('nick', '==', nick).get(), 10000);
        if (snap.docs.some(x => x.id !== ACC.id)) { b.disabled = false; out.innerHTML = '<div class="msg bad">This nickname is taken. Choose another one.</div>'; return; }
        await ACC.db.doc(`nicknames/${ACC.id}`).set({ nick, at: Date.now() });
      } catch (e) { b.disabled = false; out.innerHTML = '<div class="msg bad">The nickname could not be checked. Try again in a moment.</div>'; return; }
    }
    try {
      if (ACC.mode === 'cloud') {
        await ACC.db.doc(`data/users/${ACC.id}/profile`).set(prof);
        await ACC.db.doc(`data/users/${ACC.id}/progress`).set({ p: JSON.stringify(P), at: Date.now() });
      } else lsSet(PROFILE_KEY, prof);
      ACC.profile = prof; ACC.signedIn = true; ACC.editing = false; lsSet(OUT_KEY, null); pushResults(); route();
    } catch (err) {
      ACC.mode = 'local'; lsSet(PROFILE_KEY, prof); ACC.profile = prof; ACC.signedIn = true; ACC.editing = false; lsSet(OUT_KEY, null);
      ACC.err = 'Your account could not be saved online (you may only have view access to this page), so it is saved in this browser only.';
      route();
    }
    return;
  }
  if (act === 'dl-mydata' && sbOn()) {
    b.disabled = true; const tries = await lpMyRows(); b.disabled = false;
    const data = JSON.stringify({ exported: new Date().toISOString(), username: ACC.profile.username, email: ACC.profile.email || null, profile: ACC.profile.details || null, account_created: SB.user && SB.user.created_at, progress: P, tries }, null, 2);
    offerDownload(`hristalic-${ACC.profile.username}-data.json`, data, $('#mydata-out')); return;
  }
  if (act === 'delete-profile-ask' && sbOn()) { $('#del-box').innerHTML = '<span class="small">Delete your account and all your saved progress? This cannot be undone. </span><button class="btn" data-act="delete-profile">Yes, delete</button>'; return; }
  if (act === 'delete-profile' && sbOn()) {
    b.disabled = true;
    try { await sbDeleteAccount(); route(); } catch (e) { b.disabled = false; $('#del-box').innerHTML = `<span class="small" style="color:var(--bad)">${esc(e.message)}</span>`; }
    return;
  }
  if (act === 'delete-profile-ask') { $('#del-box').innerHTML = '<span class="small">Delete your account details? Your progress stays in this browser. </span><button class="btn" data-act="delete-profile">Yes, delete</button>'; return; }
  if (act === 'delete-profile') {
    try { if (ACC.mode === 'cloud') { await ACC.db.doc(`data/users/${ACC.id}/profile`).delete(); await ACC.db.doc(`data/users/${ACC.id}/progress`).delete(); try { await ACC.db.doc(`results/${ACC.id}`).delete(); await ACC.db.doc(`nicknames/${ACC.id}`).delete(); } catch (e) {} } else lsSet(PROFILE_KEY, null); } catch (e) {}
    ACC.profile = null; route(); return;
  }
});
document.addEventListener('change', e => {
  if (e.target.id === 'pf-ok') { pfCheck(); return; }
  if (e.target.id === 'pf-status' || e.target.id === 'pf-jobsel') {
    const st = $('#pf-status').value, want = st === 'Not employed' || st === 'On a pause', other = $('#pf-jobsel').value === '__other';
    $('#pf-jobsel-w').hidden = !want; $('#pf-job-w').hidden = !(st === 'Employed' || (want && other));
    $('#pf-job-l').textContent = st === 'Employed' ? 'Your current position' : 'Type the job you want'; e.target.classList.remove('bad-field'); pfCheck(); return;
  }
  if (e.target.id === 'adm-k') { ADM.k = e.target.value; ADM.lesson = null; route(); return; }
  if (e.target.id === 'drill-topic') { drillTopic = e.target.value; $('#drills').innerHTML = drillList(); }
});
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && e.target.matches('textarea.sql')) {
    const btn = e.target.parentElement.querySelector('[data-act="run-sql"]'); if (btn) btn.click();
  }
  if (e.key === 'Enter' && e.target.matches('input.numans')) {
    const btn = e.target.closest('.card').querySelector('[data-act="check-num"],[data-act="check-task-num"]'); if (btn) btn.click();
  }
  if (e.key === 'Enter' && e.target.matches('input.formula')) {
    const btn = e.target.closest('.card').querySelector('[data-act="run-fx"],[data-act="check-fx"]'); if (btn) btn.click();
  }
});
route();
initAccount();

/* Top bar hides while scrolling down (more room for reading, mostly on phones) and comes back
   when scrolling up, at the top of the page, or when the top edge of the screen is tapped. */
(() => {
  const bar = document.querySelector('.topbar'); if (!bar) return;
  let lastY = window.scrollY, ticking = false;
  const update = () => {
    const y = window.scrollY, d = y - lastY;
    if (y < 80 || d < -6) bar.classList.remove('bar-hidden');
    else if (d > 6 && !bar.contains(document.activeElement)) bar.classList.add('bar-hidden');
    if (Math.abs(d) > 6) lastY = y;
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  document.addEventListener('click', e => { if (e.clientY < 48 && bar.classList.contains('bar-hidden')) bar.classList.remove('bar-hidden'); });
  bar.addEventListener('focusin', () => bar.classList.remove('bar-hidden'));
  window.addEventListener('hashchange', () => bar.classList.remove('bar-hidden'));
})();
