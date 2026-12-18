/* ---------------- Work laptop (Job simulator, MVP Dec 2026) ----------------
   A laptop-style screen at #laptop: Mail, Tasks, Database, Chat, Learn. Managers send tasks by mail; taking one
   sends an automatic "taken in work" reply and creates its card on the task board. Ada (the guide) shows each app
   once and does QC. After QC the learner sends the result by mail and the task is approved (written reviews: V.2).
   Progress lives in P.laptop (and P.tasks[id] = true when a task is complete). Company name on the laptop:
   "Hristalic Corporation" (Hristina 2026-12-13). Data and SQL engine: js/data.js + js/sql-engine.js. */
const LT_ADA = 'img/mascot-happy.webp';
const LT_CO = 'Hristalic Corporation';
const LT_I = {
  mail: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  tasks: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="10" rx="1.5"/><rect x="17" y="4" width="4" height="7" rx="1.5"/></svg>',
  db: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/></svg>',
  chat: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/></svg>',
  learn: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6c3-1.5 6-1.5 9 .5 3-2 6-2 9-.5v13c-3-1.5-6-1.5-9 .5-3-2-6-2-9-.5z"/><path d="M12 6.5v13"/></svg>',
  sheets: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9.5h18M3 15h18M9 4v16M15 4v16"/></svg>',
  files: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
  power: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v8M6.3 6.6a8 8 0 1 0 11.4 0"/></svg>'
};
const LT_APPS = [['mail', 'Mail'], ['tasks', 'Tasks'], ['db', 'Database'], ['sheets', 'Spellsheet'], ['chat', 'Chat'], ['files', 'Files'], ['learn', 'Learn']];

/* Tasks on the laptop. The mail brief is short on purpose: the key details come from asking the manager in Chat.
   key: true = needed to solve the task (scored). fact = what the card shows once asked; miss = what is still unknown.
   hints = Ada's QC notes; each says what to check and, when the learner never asked, which question would have helped. */
const LT_TASKS = [
  { id: 'sql-t1', k: 'sql', from: 'Ana Rotaru', first: 'Ana', role: 'Head of Sales', init: 'AR', color: '#3a48c4', time: '09:12', due: 'Tue 10:00', level: 'Junior',
    title: 'Top cities for the October review',
    mail: `<p>Hi!</p><p>For tomorrow's sales review I need our <b>top 3 cities by revenue in October</b>. Can you pull that from the database?</p><p>Thanks!<br>Ana</p>`,
    desc: 'Top 3 cities by revenue in October, for Ana\'s sales review on Tuesday. Use the company database.',
    deliver: 'a table sent to Ana by mail, through the task card.',
    ack: 'I will send you the top 3 cities by revenue for October by Tuesday 10:00.',
    thanks: 'Got it, thank you! This is exactly what I needed for the review. Chisinau leading is no surprise, but I\'ll ask the team about Cahul.',
    hello: 'Hi! Did you get my mail about the top cities? Ask me anything before you start.',
    asks: [
      { id: 'status', key: true, fact: 'Only Delivered orders count', miss: 'Which orders count?', q: 'Which orders should count? All of them?', a: 'Only <b>Delivered</b> orders. Returned and cancelled ones are not real revenue for us.' },
      { id: 'cols', key: true, fact: 'City and revenue, one row per city', miss: 'What should the result show?', q: 'What should the result show?', a: 'Just the <b>city</b> and its <b>revenue</b>, one row per city.' },
      { id: 'sort', key: true, fact: 'Biggest revenue first', miss: 'In what order?', q: 'In what order do you want the cities?', a: '<b>Biggest revenue first</b>, please. I read it top down in the meeting.' },
      { id: 'vat', q: 'Should I add VAT to the amounts?', a: 'No, the amount column is already the final price the customer paid. Use it as it is.' },
      { id: 'when', q: 'Can I send it next week?', a: 'Sorry, I need it before the review tomorrow at 10:00.' },
      { id: 'month', q: 'Which dates count as October?', a: 'October 1 to 31. All the orders in the database are from October, so you don\'t need a date filter this time.' }
    ],
    hints: { cols: ['cols', 'Ana needs two columns: the city and its revenue.'], rows: ['', 'Ana asked for the <b>top 3</b> cities.'], order: ['sort', 'Ana wants the biggest revenue first.'], values: ['status', 'Check which orders you counted: Ana said only Delivered orders count.'] } },
  { id: 'sql-t2', k: 'sql', from: 'Diana Munteanu', first: 'Diana', role: 'Analytics Lead', init: 'DM', color: '#6b3fb8', time: '10:02', due: 'Wed 12:00', level: 'Challenge',
    title: 'Customer summary for the CRM team',
    mail: `<p>Hi!</p><p>The CRM team wants to send personal offers. Can you prepare a <b>customer summary</b> for them: who buys from us, how much, and what they like?</p><p>Thanks,<br>Diana</p>`,
    desc: 'A summary per customer for the CRM team\'s personal offers: what they bought, how much, and their favourite category.',
    deliver: 'a table sent to Diana by mail, through the task card.',
    ack: 'I will send you the customer summary by Wednesday 12:00.',
    thanks: 'Perfect, thank you! I\'m passing it to the CRM team right away. The favourite category is exactly what they needed.',
    hello: 'Hi! Thanks for taking the CRM summary. Ask me what you need to know.',
    asks: [
      { id: 'who', key: true, fact: 'Every customer with at least one Delivered order', miss: 'Which customers?', q: 'Which customers should be in the summary?', a: 'Every customer with <b>at least one Delivered order</b>. People who only returned or cancelled are out.' },
      { id: 'status', key: true, fact: 'Only Delivered orders count, everywhere', miss: 'Which orders count?', q: 'Which orders should I count?', a: '<b>Only Delivered</b> orders, for every number in the table.' },
      { id: 'cols', key: true, fact: 'Name, delivered orders, total spend, favourite category', miss: 'Which columns?', q: 'What columns do you need?', a: 'The customer\'s <b>name</b>, <b>number of delivered orders</b>, <b>total delivered spend</b> and their <b>favourite category</b>.' },
      { id: 'fav', key: true, fact: 'Favourite = category with the most spend; tie: first A to Z', miss: 'What is a favourite category?', q: 'How do I pick the favourite category?', a: 'The category where they <b>spent the most</b> on delivered orders. If two are tied, take the one <b>first in the alphabet</b>.' },
      { id: 'sort', key: true, fact: 'Highest spend first', miss: 'In what order?', q: 'In what order should the customers be?', a: '<b>Highest spend first.</b>' },
      { id: 'xls', q: 'Should I send it as an Excel file?', a: 'A table in the mail is fine, the CRM team copies it themselves.' },
      { id: 'when', q: 'When do you need it?', a: 'By Wednesday at noon.' }
    ],
    hints: { cols: ['cols', 'Diana needs four columns: name, delivered orders, total spend and favourite category.'], rows: ['who', 'Check which customers are in: only those with at least one Delivered order.'], order: ['sort', 'Diana wants the highest spend first.'], values: ['fav', 'Check the counts, the spend and the favourite category (most spend; a tie goes to the first A to Z), using Delivered orders only.'] } },
  { id: 'sql-t3', k: 'sql', from: 'Ion Bivol', first: 'Ion', role: 'Category Manager', init: 'IB', color: '#b4521d', time: '11:47', due: 'Thu 15:00', level: 'Mid',
    title: 'Electronics range review',
    mail: `<p>Hi!</p><p>For the range review I need a <b>sales overview of our Electronics products</b>. Can you put it together from the database?</p><p>Thanks,<br>Ion</p>`,
    desc: 'A sales overview of the Electronics products for Ion\'s range review.',
    deliver: 'a table sent to Ion by mail, through the task card.',
    ack: 'I will send you the Electronics overview by Thursday 15:00.',
    thanks: 'Thank you! The smart watch leads, but it also has the only return. That\'s a good discussion point for the review.',
    hello: 'Hi! Ask me anything about the range review before you start.',
    asks: [
      { id: 'all', key: true, fact: 'Every Electronics product, also the ones that never sold', miss: 'Which products?', q: 'Should products that never sold be included?', a: 'Yes, <b>every Electronics product in the catalogue</b>, also the ones that never sold.' },
      { id: 'cols', key: true, fact: 'Name, units sold, units returned, revenue', miss: 'Which columns?', q: 'What should the table show?', a: 'The <b>product name</b>, <b>units sold</b>, <b>units returned</b> and <b>revenue</b>.' },
      { id: 'status', key: true, fact: 'Sold = Delivered, returned = Returned; revenue from delivered units', miss: 'What counts as sold and returned?', q: 'What counts as sold and as returned?', a: 'Sold = units in <b>Delivered</b> orders. Returned = units in orders with status <b>Returned</b>. Revenue only from delivered units.' },
      { id: 'zero', key: true, fact: 'Show 0, not empty', miss: 'What if a product has nothing?', q: 'What do I show for a product with no sales?', a: 'Show <b>0</b>, not an empty cell.' },
      { id: 'sort', key: true, fact: 'Revenue highest first, then name A to Z', miss: 'In what order?', q: 'In what order should the products be?', a: '<b>Revenue highest first</b>, then by <b>product name A to Z</b>.' },
      { id: 'brand', q: 'Do you need it by brand too?', a: 'No, product level is enough.' }
    ],
    hints: { cols: ['cols', 'Ion needs four columns: product name, units sold, units returned and revenue.'], rows: ['all', 'Every Electronics product must be in, also the ones that never sold.'], order: ['sort', 'Ion wants revenue highest first, then product name A to Z.'], values: ['status', 'Check the counts: sold = Delivered, returned = Returned, revenue only from delivered units.'], nulls: ['zero', 'Some cells are empty (NULL). Ion wants 0 there.'] } }
];
const ltTask = id => LT_TASKS.find(t => t.id === id);
const ltSol = t => TRACKS[t.k].tasks.find(x => x.id === t.id);

/* ---------- state ---------- */
const LT = { app: null, mail: null, folder: 'in', person: null, talking: false, tip: null, query: "-- Write your query here\nSELECT *\nFROM orders\nLIMIT 5;", res: null, out: '', schema: '', focus: null };
function ltS() {
  if (!P.laptop) P.laptop = { on: false, tasks: {}, read: {}, tips: {}, ada: [] };
  return P.laptop;
}
const ltState = id => ltS().tasks[id];
const ltOpen = () => LT_TASKS.filter(t => { const s = ltState(t.id); return s && s.status !== 'done'; });
/* Mails that have arrived: the first task at once; the harder ones after the first task is complete (or solved before in Practice). */
function ltArrived() {
  const s = ltS(), firstDone = (ltState('sql-t1') || {}).status === 'done' || P.tasks['sql-t1'];
  return LT_TASKS.filter((t, i) => i === 0 || firstDone || s.tasks[t.id] || (s.arrived && s.arrived[t.id]));
}
function ltMails() {
  const s = ltS(), out = [{ id: 'ada', from: 'Ada', ada: true, time: '09:02', subj: `Welcome to ${LT_CO}! How your laptop works`, prev: 'Everything you need for your work is on this laptop…' }];
  ltArrived().forEach(t => {
    out.push({ id: 'in-' + t.id, t, from: t.from, time: t.time, subj: t.title, prev: t.mail.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() });
    const st = s.tasks[t.id];
    if (st) out.push({ id: 'ack-' + t.id, t, sent: true, time: st.tAck || t.time, subj: 'Re: ' + t.title, prev: 'Thanks! I have taken this task in work…' });
    if (st && st.status === 'done') {
      out.push({ id: 'res-' + t.id, t, sent: true, time: st.tSent || '', subj: 'Re: ' + t.title, prev: 'Here is the result…' });
      out.push({ id: 'ok-' + t.id, t, from: t.from, time: st.tOk || '', subj: 'Re: ' + t.title, prev: t.thanks });
    }
  });
  return out.concat(typeof jobMails === 'function' ? jobMails() : [], typeof jobOfferMails === 'function' ? jobOfferMails() : []);
}
const ltUnread = () => ltMails().filter(m => !m.sent && !ltS().read[m.id]).length;
const ltHi = () => { const h = new Date().getHours(); return h < 5 ? 'Good evening!' : h < 12 ? 'Good morning!' : h < 18 ? 'Good afternoon!' : 'Good evening!'; };
const ltNow = () => { const d = new Date(); return `${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()]} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
const ltKeyAsked = (t, st) => t.asks.filter(a => a.key && st && st.asked.includes(a.id)).length;
const ltKeys = t => t.asks.filter(a => a.key).length;

/* ---------- view ---------- */
function viewLaptop() { return '<div class="lt" id="lt"></div>'; }
function ltMount() { document.body.classList.add('lt-on'); const s = ltS(); if (s.draft && !LT.drafted) { LT.query = s.draft; LT.drafted = true; } ltRender(); }
function ltRender() {
  const root = document.getElementById('lt'); if (!root) return;
  const s = ltS();
  const top = `<div class="lt-note"><a href="#home">← Back to Hristalic</a><span class="muted lt-long">Work laptop · practice tasks from ${LT_CO}, a fictional company</span></div>`;
  let screen;
  if (!s.on) {
    screen = `<div class="lt-boot"><div class="lt-clock">${ltNow().slice(4)}</div><span class="lt-sub">${LT_CO} office</span>
      <img class="lt-bav" src="${LT_ADA}" alt="Ada"><h1>${ltHi()}</h1>
      <p>This is your work laptop at ${LT_CO}. Ada will show you around on your first day.</p>
      <button class="lbtn gold" data-a="boot">Start my work day</button></div>`;
  } else {
    const badge = { mail: ltUnread(), tasks: ltOpen().length, chat: ltOpen().filter(t => !ltState(t.id).asked.length).length };
    const app = LT.app;
    screen = `<div class="lt-sbar"><span class="lbrand"><img src="img/badge-64.png" alt="">${LT_CO}<span class="lt-long" style="font-weight:400;opacity:.7">· Work laptop</span></span>
      <span class="lt-sp"></span><span class="lt-long">${ltNow()}</span>
      <button data-a="ada-help" title="Ask Ada"><img class="lt-amini" src="${LT_ADA}" alt=""><span class="lt-long">Help</span></button>
      <button data-a="off" title="Turn off the laptop">${LT_I.power}<span class="lt-long">Turn off</span></button></div>
    <div class="lt-desk"><nav class="lt-dock" aria-label="Apps"><button class="lt-app lt-homebtn ${app ? '' : 'on'}" data-a="close" title="Desktop"><span class="ic"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5"/></svg></span>Desktop</button>${LT_APPS.map(([k, n]) => `<button class="lt-app ${app === k ? 'on' : ''}" data-a="app" data-k="${k}"><span class="ic">${LT_I[k]}</span>${n}${badge[k] ? `<span class="badge">${badge[k]}</span>` : ''}</button>`).join('')}</nav>
    <div class="lt-work">${app ? `<section class="lt-win" aria-label="${LT_APPS.find(a => a[0] === app)[1]}"><div class="lt-wbar"><span class="lt-dots"><button class="x" data-a="close" title="Close" aria-label="Close window"></button><i></i><i></i></span><b>${LT_APPS.find(a => a[0] === app)[1]}</b><span class="meta">${ltMeta(badge)}</span><button class="lt-close" data-a="close" title="Close and go to the desktop" aria-label="Close ${LT_APPS.find(a => a[0] === app)[1]}">✕<span class="lt-long"> Close</span></button></div>
    <div class="lt-wbody">${LT_VIEW[app]()}</div></section>` : ltHome(badge)}</div></div>
    ${LT.tip ? `<div class="lt-tip" role="status"><img src="${LT_ADA}" alt=""><div><span class="nm">Ada</span><p>${LT.tip}</p><button class="lbtn sm gold" data-a="tip-ok">Got it</button></div></div>` : ''}`;
  }
  if (LT.busy) screen += `<div class="lt-load ${LT.busy}" role="status" aria-live="polite"><img src="img/badge-64.png" alt="" width="56" height="56">
    <b>${LT.busy === 'on' ? 'Starting your work laptop…' : 'Shutting down…'}</b><span>${LT.busy === 'on' ? `Connecting to ${LT_CO}` : 'Saving your work'}</span><div class="lt-lbar"><i></i></div></div>`;
  root.innerHTML = `${top}<div class="lt-laptop"><div class="lt-bezel"><div class="lt-screen">${screen}</div></div><div class="lt-deck"></div></div>`;
  const m = root.querySelector('.lt-msgs'); if (m) m.scrollTop = m.scrollHeight;
  if (LT.focus) { const el = root.querySelector(LT.focus); LT.focus = null; if (el) el.focus(); }
}
function ltMeta(badge) {
  return { mail: `${badge.mail} unread`, tasks: `${badge.tasks} task${badge.tasks === 1 ? '' : 's'} in progress`, db: 'Company database · MySQL', sheets: 'Spreadsheets · formulas like Excel', files: 'Saved results and uploads', chat: `${LT_CO} team`, learn: 'Lessons for your tasks' }[LT.app];
}
function ltHome(badge) {
  return `<div class="lt-home"><div class="lt-hello"><b>${hasAccount() ? `Hi, ${esc((ACC.profile && (ACC.profile.nickname || ACC.profile.name)) || 'there')}!` : ltHi()}</b><span>${ltNow()} · ${LT_CO}</span></div>
  <div class="lt-short">${LT_APPS.map(([k, n]) => `<button class="sc" data-a="app" data-k="${k}"><span class="ic">${LT_I[k]}${badge[k] ? `<span class="badge">${badge[k]}</span>` : ''}</span>${n}</button>`).join('')}</div></div>`;
}
const LT_TIPS = {
  mail: 'This is your <b>Mail</b>. Managers send their tasks here, and you send your results back from here too. Start with my welcome message.',
  tasks: 'Your <b>Task board</b>. A task moves from <b>In progress</b> to <b>QC</b> (I check it), then <b>Ready to send</b>, then <b>Complete</b>.',
  db: 'The <b>Database</b>. The tables are on the left. Write SQL, press <b>Run</b> (or Ctrl+Enter), and attach your query to the task when it looks right.',
  chat: 'The <b>Team chat</b>. Briefs are often short, so real analysts ask questions first. Pick your questions for the manager: asking the key ones earns points.',
  sheets: '<b>Spellsheet</b> is your spreadsheet. Click a cell and type a value or a formula like <code>=SUM(E2:E13)</code>, then press Enter. Arrow keys move. While you type a formula, click a cell to add its address.',
  files: '<b>Files</b> keeps your saved results and uploads. Download them as CSV or Excel, or upload your own CSV or Excel file to query it in the Database.',
  learn: '<b>Learn</b> shows only the lessons that help with your current tasks.'
};
function ltOpenApp(k) { const s = ltS(); LT.app = k; if (!s.tips[k]) { s.tips[k] = 1; LT.tip = LT_TIPS[k]; save(); } else LT.tip = null; }
const ltAv = (t, me) => me ? '<span class="lt-av" style="background:var(--forest)">Me</span>' : t ? `<span class="lt-av" style="background:${t.color}">${t.init}</span>` : `<img class="lt-av ada" src="${LT_ADA}" alt="">`;

const LT_VIEW = {
  files() { return ltFilesView(); },
  sheets() { return shView(); },
  mail() {
    const all = ltMails(), list = all.filter(m => (LT.folder === 'sent') === !!m.sent), cur = all.find(m => m.id === LT.mail), s = ltS();
    return `<div class="lt-mail ${cur ? 'reading' : ''}"><div class="lt-mlist"><div class="lt-fold"><button class="${LT.folder === 'in' ? 'on' : ''}" data-a="folder" data-k="in">Inbox</button><button class="${LT.folder === 'sent' ? 'on' : ''}" data-a="folder" data-k="sent">Sent</button></div>
      ${list.length ? list.slice().reverse().map(m => `<button class="lt-mrow ${!m.sent && !s.read[m.id] ? 'unread' : ''} ${m.id === LT.mail ? 'on' : ''}" data-a="mail" data-k="${m.id}">${ltAv(m.t, m.sent)}<div style="min-width:0;flex:1"><div class="who"><span>${m.sent ? 'To: ' + esc(m.t.from) : esc(m.from)}</span><span>${m.time}</span></div><div class="subj">${esc(m.subj)}</div><div class="prev">${esc(m.prev)}</div></div></button>`).join('') : '<div class="lt-empty small">Nothing here yet.</div>'}
    </div><div class="lt-mread">${cur ? `<button class="lt-back" data-a="mail-back">← ${LT.folder === 'sent' ? 'Sent' : 'Inbox'}</button>` + ltMailBody(cur) : '<div class="lt-empty">Pick a message to read it.</div>'}</div></div>`;
  },
  tasks() {
    const cols = [['progress', 'In progress'], ['qc', 'QC'], ['ready', 'Ready to send'], ['done', 'Complete']];
    const empty = { progress: 'No tasks yet. Take one from a manager\'s mail.', qc: 'Ada checks your result here.', ready: 'Passed QC. Send it to the manager.', done: 'Approved work.' };
    const taken = LT_TASKS.filter(t => ltState(t.id));
    return `<div class="lt-board">${cols.map(([k, n]) => { const here = taken.filter(t => ltState(t.id).status === k); return `<div class="lt-col"><h3>${n}<span>${here.length}</span></h3>${here.length ? here.map(ltCard).join('') : `<div class="hint">${empty[k]}</div>`}</div>`; }).join('')}</div>${LT.taskOpen && ltState(LT.taskOpen) ? ltTaskModal(ltTask(LT.taskOpen)) : ''}`;
  },
  db() {
    const open = ltOpen().filter(t => ltState(t.id).status === 'progress');
    const pick = open.length ? `<div class="lt-taskbar"><label for="lt-for">Attach to</label><select id="lt-for" class="numans">${open.map(t => `<option value="${t.id}" ${LT.forTask === t.id ? 'selected' : ''}>${esc(t.title)} (${esc(t.first)})</option>`).join('')}</select></div>` : '';
    return `<div class="lt-db"><aside class="lt-schema" id="lt-schema"><h4>Tables</h4>${ltSchema()}</aside><div class="lt-editor">${pick}
      <textarea class="lt-sql sql" id="lt-q" spellcheck="false" aria-label="SQL query">${esc(LT.query)}</textarea>
      ${ltHistHtml()}
      <div class="row"><button class="lbtn" data-a="run">▶ Run</button><span class="small muted lt-long">Ctrl+Enter</span><span style="flex:1"></span>
      ${open.length ? `<button class="lbtn gold" data-a="attach" ${LT.res ? '' : 'disabled title="Run your query first"'}>Attach to task</button>` : ''}</div>
      <div id="lt-out">${LT.out || '<p class="small muted">Results appear here.</p>'}</div>
      ${LT.res && ltLast(LT.res).columns.length ? `<div class="lt-save"><label for="lt-fname" class="small muted">File name</label><input id="lt-fname" class="lt-fname-in" value="${esc(LT.fname || 'result_' + ltNow().slice(4).replace(':', ''))}" maxlength="40">
        <button class="lbtn sm ghost" data-a="save-file">Save to Files</button><button class="lbtn sm ghost" data-a="sh-from-db">Open in Spellsheet</button>${ltMeter(1)}<button class="lbtn sm ghost" data-a="dl-csv">Download CSV</button><button class="lbtn sm ghost" data-a="dl-xlsx">Download Excel</button></div>` : ''}
      <div id="lt-dlout">${LT.dlmsg || ''}</div></div></div>`;
  },
  chat() {
    const people = LT_TASKS.filter(t => ltState(t.id));
    if (!LT.person) LT.person = (ltOpen()[0] || {}).id || 'ada';
    const t = ltTask(LT.person), th = t ? ltThread(t) : ltAdaThread();
    return `<div class="lt-chat ${LT.talking ? 'talking' : ''}"><div class="lt-people">
      ${people.map(p => `<button class="lt-person ${LT.person === p.id ? 'on' : ''}" data-a="person" data-k="${p.id}">${ltAv(p)}<span><b>${esc(p.from)}</b><small>${esc(p.role)} · ${esc(p.title)}</small></span></button>`).join('')}
      <button class="lt-person ${LT.person === 'ada' ? 'on' : ''}" data-a="person" data-k="ada">${ltAv()}<span><b>Ada</b><small>Your guide</small></span></button>
      ${people.length ? '' : '<p class="small muted" style="padding:12px">Managers appear here when you take one of their tasks.</p>'}
    </div><div class="lt-conv"><div class="lt-msgs"><button class="lt-back" data-a="chat-back">← Chats</button>${th.msgs}</div>${th.asks}</div></div>`;
  },
  learn() {
    const cur = ltOpen(), list = cur.length ? cur : [ltArrived().find(t => !ltState(t.id)) || LT_TASKS[0]];
    return `<div class="lt-learn">${list.map(t => { const ls = (TASK_HELP[t.id] || []).filter(([k, i]) => TRACKS[k] && TRACKS[k].lessons[i]).sort((a, b) => !!P.lessons[TRACKS[a[0]].lessons[a[1]].id] - !!P.lessons[TRACKS[b[0]].lessons[b[1]].id]);
      return `<span class="lpill gold">${cur.length ? 'For your current task' : 'For your next task'}</span><h2>${esc(t.title)}</h2>
      ${ls.map(([k, i], n) => { const l = TRACKS[k].lessons[i], done = P.lessons[l.id]; return `<a class="lt-lesson" href="#${k}-theory-${i + 1}" style="--tc:${TRACKS[k].color}"><span class="n">${done ? '✓' : n + 1}</span><span><b>${esc(l.title)}</b><small>${esc(TRACKS[k].name)}${done ? ' · done' : ''}</small></span><span class="go">Open lesson →</span></a>`; }).join('')}`; }).join('<hr>')}
      <p class="small muted">The lessons open on the Hristalic site. Come back with "My work laptop".</p></div>`;
  }
};
function ltMailBody(m) {
  const s = ltS(), t = m.t, st = t && s.tasks[t.id];
  const head = (who, meta) => `<h2>${esc(m.subj)}</h2><div class="lt-mhead">${ltAv(m.sent ? null : t, m.sent)}<div><b>${who}</b> <span class="meta">· ${meta}</span></div></div>`;
  if (m.id === 'ada') return head('Ada', `your guide at ${LT_CO} · ${m.time}`) + `
    <p>Hi, and welcome to the team! I'm Ada. I'll guide you on your first days and check your work before it goes to a manager.</p>
    <p>Everything you need is on this laptop:</p>
    <div class="lt-applist">
      <div><span class="ic">${LT_I.mail}</span><span><b>Mail</b><br>Managers send tasks here. You reply with your results.</span></div>
      <div><span class="ic">${LT_I.tasks}</span><span><b>Tasks</b><br>Your task board: In progress, QC, Ready to send, Complete.</span></div>
      <div><span class="ic">${LT_I.db}</span><span><b>Database</b><br>The company's tables. Write and run your SQL here.</span></div>
      <div><span class="ic">${LT_I.sheets}</span><span><b>Spellsheet</b><br>Spreadsheets with formulas, for the Excel tasks.</span></div>
      <div><span class="ic">${LT_I.chat}</span><span><b>Chat</b><br>Ask the manager for details before you start.</span></div>
      <div><span class="ic">${LT_I.files}</span><span><b>Files</b><br>Save and download results, upload your own CSV or Excel.</span></div>
      <div><span class="ic">${LT_I.learn}</span><span><b>Learn</b><br>The lessons that help with your current task.</span></div>
    </div>
    <p>${esc(LT_TASKS[0].first)} from Sales has already sent you your first task. Open her mail and press <b>Take this task</b>.</p><p>Good luck! I'm in the <b>Help</b> button at the top if you get stuck.<br>Ada</p>`;
  const ack = `<p>Hi ${esc(t.first)},</p><p>Thanks! I have taken this task in work. ${esc(t.ack)}</p><p>Best regards</p>`;
  if (m.id.startsWith('in-')) return head(esc(t.from), `${esc(t.role)} · ${m.time}`) + t.mail +
    (st ? `<div class="lt-auto"><span class="meta">Your reply · sent automatically · ${st.tAck}</span>${ack}</div>` : '') +
    `<div class="lt-mact">${st ? `<span class="lpill ok">✓ On your task board</span><button class="lbtn sm ghost" data-a="app" data-k="tasks">Open task board</button>`
      : hasAccount() ? `<button class="lbtn" data-a="take" data-k="${t.id}">Take this task</button><span class="small muted">Due ${t.due} · SQL · ${levelName(t.level)}</span>`
      : `<a class="lbtn" href="#progress">Log in to take this task</a><span class="small muted">A free account saves your work.</span>`}</div>`;
  if (t && t.job) return jobMailBody(m, head);
  if (m.id.startsWith('ack-')) return head('To: ' + esc(t.from), `${m.time} · sent automatically when you took the task`) + ack;
  if (m.id.startsWith('res-')) return head('To: ' + esc(t.from), m.time) + `<p>Hi ${esc(t.first)},</p><p>Here is the result you asked for. The table is below.</p><p>Best regards</p><div class="lt-attach">📎 result.csv · ${st.rows} rows</div>${ltAttList(st).map(a => `<div class="lt-attach">📎 ${esc(a.name)} · ${esc(a.meta)} ${ltAttOpen(a)}</div>`).join('')}<pre class="code sql-hl" style="white-space:pre-wrap">${esc(st.sql)}</pre>`;
  if (m.id.startsWith('ok-')) return head(esc(t.from), `${esc(t.role)} · ${m.time}`) + `<p>${esc(t.thanks)}</p><p>${esc(t.first)}</p><div class="lt-mact"><span class="lpill ok">✓ Task approved</span></div>${typeof jobFeedbackCard === 'function' ? jobFeedbackCard(t.id) : ''}`;
  return '';
}
/* Board card: only who asked, the title, the deadline and a short status. Everything else opens in a pop-up. */
function ltCard(t) {
  const st = ltState(t.id), k = st.status;
  const flag = k === 'qc' ? '<span class="lt-cflag"><span class="lt-spin"></span>Ada is checking…</span>'
    : st.comments.length && k === 'progress' ? `<span class="lt-cflag warn">💬 ${st.comments.length} comment${st.comments.length > 1 ? 's' : ''} from Ada</span>`
    : k === 'ready' ? '<span class="lt-cflag ok">✓ Passed QC</span>' : k === 'done' ? '<span class="lt-cflag ok">✓ Approved</span>' : '';
  return `<button class="tcard tmini" style="--tc:${t.color}" data-a="task-open" data-k="${t.id}" title="Open the task"><span class="meta">${ltAv(t)}${esc(t.from)}</span>
    <h4>${esc(t.title)}</h4><span class="meta">Due ${t.due}</span>${flag}<span class="tmore">Open task →</span></button>`;
}
/* Task attachments: saved results or uploads from Files (max 3 per task). They go out with the result mail. */
const LT_MAX_ATT = 3;
function ltAttList(st) {
  const s = ltS(), up = ltUploads();
  st.att = (st.att || []).filter(a => a.kind === 'saved' ? (s.files || []).some(f => f.id === a.ref) : a.kind === 'book' ? (s.books || []).some(b => b.id === a.ref) : !!up[a.ref]);
  return st.att.map(a => { if (a.kind === 'book') { const b = s.books.find(x => x.id === a.ref); return { ...a, name: b.name + '.xlsx', meta: `${b.sheets.length} sheet${b.sheets.length > 1 ? 's' : ''} · workbook` }; } if (a.kind === 'saved') { const f = s.files.find(x => x.id === a.ref); return { ...a, name: f.name, meta: f.rows + ' rows · saved result' }; } const d = up[a.ref]; return { ...a, name: a.ref, meta: `${d.rows.length} rows · from ${d.name}` }; });
}
const ltAttOpen = a => a.kind === 'book' ? `<button class="lbtn sm ghost" data-a="sh-open" data-k="${esc(a.ref)}">Open</button>` : a.kind === 'saved' ? `<button class="lbtn sm ghost" data-a="f-open" data-k="${esc(a.ref)}">Open</button>` : `<button class="lbtn sm ghost" data-a="u-query" data-k="${esc(a.ref)}">Open</button>`;
function ltAttHtml(t, st) {
  const list = ltAttList(st), edit = st.status !== 'done', full = list.length >= LT_MAX_ATT;
  const rows = list.map(a => `<div class="lt-att"><span class="lt-fic sm">${a.kind === 'saved' ? 'SQL' : a.kind === 'book' ? 'XLS' : 'CSV'}</span><span class="lt-fname"><b>${esc(a.name)}</b><small>${esc(a.meta)}</small></span>${ltAttOpen(a)}${edit ? `<button class="lt-del" data-a="att-del" data-k="${t.id}|${esc(a.kind)}|${esc(a.ref)}" title="Remove from the task (the file stays in Files)" aria-label="Remove ${esc(a.name)}">✕</button>` : ''}</div>`).join('');
  let pick = '';
  if (edit && LT.attPick === t.id) {
    const s = ltS(), has = (k, r) => list.some(a => a.kind === k && a.ref === r);
    const opts = [...(s.files || []).slice().reverse().filter(f => !has('saved', f.id)).map(f => `<button class="lt-pick" data-a="att-add" data-k="${t.id}|saved|${f.id}"><b>${esc(f.name)}</b><small>${f.rows} rows · saved result</small></button>`),
      ...(s.books || []).slice().reverse().filter(b => !has('book', b.id)).map(b => `<button class="lt-pick" data-a="att-add" data-k="${t.id}|book|${b.id}"><b>${esc(b.name)}.xlsx</b><small>workbook from Spellsheet</small></button>`),
      ...Object.entries(ltUploads()).filter(([k]) => !has('upload', k)).map(([k, d]) => `<button class="lt-pick" data-a="att-add" data-k="${t.id}|upload|${k}"><b>${esc(k)}</b><small>${d.rows.length} rows · upload</small></button>`)];
    pick = `<div class="lt-picks">${opts.length ? opts.join('') : '<p class="small muted">No files yet. Save a result in Database, make a workbook in Spellsheet, or upload one below.</p>'}<button class="lbtn sm ghost" data-a="att-pick" data-k="">Cancel</button></div>`;
  }
  return `<section class="lt-atts"><b class="small">Attachments (${list.length} of ${LT_MAX_ATT})</b>${rows || (edit ? '<p class="small muted">Share files with ' + esc(t.first) + ' together with your result.</p>' : '')}
    ${edit && !full ? `<div class="lt-attbtns"><button class="lbtn sm ghost" data-a="att-pick" data-k="${t.id}">📁 From Files</button><label class="lbtn sm ghost" for="lt-att-up">⬆ Upload from computer</label><input type="file" id="lt-att-up" data-k="${t.id}" accept=".csv,.xlsx,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" hidden></div>` : ''}
    ${pick}<div id="lt-attout">${LT.attMsg || ''}</div></section>`;
}
/* Full task in a pop-up over the board: description, details, notes, comments, actions */
function ltTaskModal(t) {
  const st = ltState(t.id), k = st.status;
  const det = t.asks.filter(a => a.key).map(a => st.asked.includes(a.id) ? `<span class="y">✓ ${esc(a.fact)}</span>` : `<span class="n">○ ${esc(a.miss)} <i>Ask ${esc(t.first)}</i></span>`).join('');
  let acts = '';
  if (k === 'progress') acts = `<button class="lbtn sm ghost" data-a="ask-open" data-k="${t.id}">Ask ${esc(t.first)}</button><button class="lbtn sm ghost" data-a="db-open" data-k="${t.id}">Open Database</button>
    <button class="lbtn sm" data-a="qc" data-k="${t.id}" ${st.sql ? '' : 'disabled title="Attach a query from the Database first"'}>Send to QC</button>`;
  if (k === 'qc') acts = `<div class="lt-checking"><span class="lt-spin"></span>Ada is checking your result…</div>`;
  if (k === 'ready') acts = `<button class="lbtn sm gold" data-a="send" data-k="${t.id}">Send result to ${esc(t.first)}</button>`;
  const stName = { progress: 'In progress', qc: 'QC', ready: 'Ready to send', done: 'Complete' }[k];
  return `<div class="lt-modal-bg"><div class="lt-modal tcard" style="--tc:${t.color}" role="dialog" aria-modal="true" aria-label="${esc(t.title)}">
    <div class="lt-mhead"><div class="meta">${ltAv(t)}${esc(t.from)}<span class="lpill">SQL · ${t.level}</span><span class="lpill">${stName}</span></div><button class="lt-close" data-a="task-close" aria-label="Close task">✕<span class="lt-long"> Close</span></button></div>
    <h4>${esc(t.title)}</h4><div class="meta">Due ${t.due}</div>
    <div class="lt-mbody">
      <section class="desc"><b>Description · from ${esc(t.first)}'s mail</b><p>${esc(t.desc)}</p><p><b>Deliver:</b> ${esc(t.deliver)}</p></section>
      ${k !== 'done' ? `<div class="det"><b>Details from ${esc(t.first)} (${ltKeyAsked(t, st)} of ${ltKeys(t)})</b>${det}</div>` : ''}
      ${st.sql ? `<div class="small muted">📎 Query attached (${st.rows} rows)</div><pre class="code sql-hl lt-mq">${esc(st.sql)}</pre>` : ''}
      ${ltAttHtml(t, st)}
      <label class="small muted" for="lt-notes-${t.id}">My notes</label><textarea class="lt-notes" id="lt-notes-${t.id}" data-notes="${t.id}" placeholder="Your plan or reminders…">${esc(st.notes || '')}</textarea>
      ${st.comments.length || k === 'done' ? '<b class="small">Comments</b>' : ''}
      ${st.comments.map(c => `<div class="lt-com ${c.ok ? 'ok' : ''}"><img src="${LT_ADA}" alt=""><span><b>Ada</b> ${c.t}</span></div>`).join('')}
      ${k === 'done' ? `<div class="lt-com ok">${ltAv(t)}<span><b>${esc(t.first)}</b> ${esc(t.thanks.split('!')[0])}!</span></div>` : ''}
    </div>
    <div class="acts">${acts}</div></div></div>`;
}
const LT_TYPING = name => `<div class="lt-b them lt-typing" aria-label="${esc(name)} is typing"><span></span><span></span><span></span></div>`;
function ltThread(t) {
  const st = ltState(t.id);
  const msgs = [`<div class="lt-b them">${esc(t.hello)}</div>`];
  st.asked.forEach(id => { const a = t.asks.find(x => x.id === id); msgs.push(`<div class="lt-b me">${esc(a.q)}</div>`, LT.typing === t.id + ':' + id ? LT_TYPING(t.first) : `<div class="lt-b them">${a.a}</div>`); });
  const left = t.asks.filter(a => !st.asked.includes(a.id)), n = ltKeyAsked(t, st), all = ltKeys(t);
  const score = st.asked.length ? `<div class="lt-score"><img src="${LT_ADA}" alt=""><span><b>Key details: ${n} of ${all}.</b> ${n === all ? 'Great, you have everything you need.' : 'Some important details are still missing.'}</span></div>` : '';
  return { msgs: msgs.join(''), asks: st.status === 'done' ? '' : `<div class="lt-asks">${score}<p>${left.length ? `Pick a question to ask ${esc(t.first)}:` : 'You asked everything.'}</p><div class="lt-chips">${left.map(a => `<button class="lt-chip" data-a="ask" data-k="${a.id}" ${LT.typing ? 'disabled' : ''}>${esc(a.q)}</button>`).join('')}</div></div>` };
}
const LT_ADA_Q = [
  ['Where do I find the tables?', 'Open <b>Database</b>. The tables are listed on the left: click one to see its columns.'],
  ['How does QC work?', 'When you press <b>Send to QC</b>, I run your query and compare the result with what the manager asked for. If something is off, I leave a hint on the task card.'],
  ['I\'m stuck', 'Try <b>Learn</b>: it shows the lessons for your task. And check you asked the manager all the key questions in Chat.'],
  ['Is my work saved?', 'Yes. With your account, your tasks, notes and answers are saved, so you can turn off the laptop and come back later.']
];
function ltAdaThread() {
  const s = ltS(), msgs = ['<div class="lt-b them">Hi! I\'m here if you need help. Pick a question below.</div>'];
  s.ada.forEach((i, n) => LT_ADA_Q[i] && msgs.push(`<div class="lt-b me">${esc(LT_ADA_Q[i][0])}</div>`, LT.typing === 'ada:' + n ? LT_TYPING('Ada') : `<div class="lt-b them">${LT_ADA_Q[i][1]}</div>`));
  return { msgs: msgs.join(''), asks: `<div class="lt-asks"><div class="lt-chips">${LT_ADA_Q.map((q, i) => `<button class="lt-chip" data-a="ada-q" data-k="${i}" ${LT.typing ? 'disabled' : ''}>${esc(q[0])}</button>`).join('')}</div></div>` };
}
function ltHistHtml() {
  const h = ltS().hist || [];
  if (!h.length) return '';
  return `<details class="lt-hist" ${LT.histOpen ? 'open' : ''}><summary data-a="hist-toggle">History · last ${h.length} quer${h.length === 1 ? 'y' : 'ies'}</summary>
    <ul>${h.map((x, i) => `<li><button class="lt-hrow" data-a="hist-use" data-k="${i}" title="Put this query back in the editor"><code class="sql-hl">${esc(x.sql.replace(/\s+/g, ' ').slice(0, 110))}${x.sql.length > 110 ? '…' : ''}</code><small>${esc(x.t)} · ${x.err ? 'error' : x.rows + ' rows'}</small></button></li>`).join('')}</ul>
    <button class="lt-del" data-a="hist-clear">Clear history</button></details>`;
}
function ltSchema() {
  if (LT.schema) return LT.schema;
  ltRunSql("SELECT m.name AS t, p.name AS c, LOWER(p.type) AS ty FROM sqlite_master m JOIN pragma_table_info(m.name) p WHERE m.type='table' ORDER BY m.name, p.cid").then(r => {
    const g = {}; (r[0] ? r[0].values : []).forEach(([t, c, ty]) => (g[t] = g[t] || []).push(`${esc(c)} <span style="opacity:.6">${esc(ty)}</span>`));
    LT.schema = Object.keys(g).map(t => `<details ${t === 'orders' && innerWidth > 760 ? 'open' : ''}><summary>${esc(t)}</summary><ul>${g[t].map(c => `<li>${c}</li>`).join('')}</ul></details>`).join('');
    const el = document.getElementById('lt-schema'); if (el) el.innerHTML = '<h4>Tables</h4>' + LT.schema;
  }).catch(e => { const el = document.getElementById('lt-schema'); if (el) el.innerHTML = `<p class="small muted">${esc(e.message)}</p>`; });
  return '<p class="small muted">Loading…</p>';
}

/* ---------- QC: Ada compares the attached result with the model solution ---------- */
async function ltQC(t) {
  const st = ltState(t.id), sol = ltSol(t), last = r => r[r.length - 1];
  const fail = (key, msg) => { const asked = !key || st.asked.includes(key), q = key && t.asks.find(a => a.id === key);
    st.comments.push({ t: msg + (asked ? '' : ` Tip: ask ${esc(t.first)} in Chat: "${esc(q.q)}"`) }); st.status = 'progress'; lpRecord('laptop_task', t.id, 'sql', t.level || 'Junior', false); st.sql = ''; st.rows = 0;
    LT.tip = 'I left a note on your task card. Fix the query in the Database and attach it again.'; };
  let mine, exp;
  try { [mine, exp] = [await runSql(st.sql), await runSql(sol.solution)]; } catch (e) { return fail('', 'Your query gives an error: ' + esc(e.message)); }
  if (sameResult(mine, exp, sol.ordered)) {
    const n = ltKeyAsked(t, st), all = ltKeys(t);
    st.comments.push({ ok: true, t: `QC passed! ${n === all ? 'And great questions to ' + esc(t.first) + '.' : `You asked ${n} of ${all} key questions: next time ask first, it saves time.`} It's ready to send.` });
    st.status = 'ready'; lpRecord('laptop_task', t.id, 'sql', t.level || 'Junior', true, n, all, { key_questions: n }); LT.tip = `QC passed! Now send your result to ${esc(t.first)} from the task card.`; return;
  }
  const H = t.hints;
  if (!mine.length) return fail('', 'Your query returns no rows.');
  const m = last(mine), e = last(exp);
  if (m.columns.length !== e.columns.length) return fail(H.cols[0], `Your result has ${m.columns.length} columns. ${H.cols[1]}`);
  if (m.values.length !== e.values.length) return fail(H.rows[0], `Your result has ${m.values.length} rows, the right answer has ${e.values.length}. ${H.rows[1]}`);
  if (H.nulls && m.values.some(r => r.some(v => v === null))) return fail(H.nulls[0], H.nulls[1]);
  if (sol.ordered && sameResult(mine, exp, false)) return fail(H.order[0], `The right rows, but in the wrong order. ${H.order[1]}`);
  if (sol.ordered && !/order\s+by/i.test(st.sql)) return fail(H.order[0], `Your result isn't sorted, so LIMIT keeps random rows. ${H.order[1]}`);
  fail(H.values[0], `The numbers don't match yet. ${H.values[1]} The Learn app has the lessons for this task.`);
}

/* ---------- actions ---------- */
const LT_FILE_ACTS = ['ren-ask', 'ren-cancel', 'ren-save', 'del-ask', 'del-cancel', 'dl-set', 'f-open', 'f-csv', 'f-xlsx', 'f-del', 'u-del', 'u-query', 'save-file', 'dl-csv', 'dl-xlsx'];
/* "is typing…" dots for a short, realistic moment (about 0.8–1.8 s, longer answers take a bit longer) */
async function ltType(key, answer) {
  LT.typing = key; ltRender();
  const ms = matchMedia('(prefers-reduced-motion: reduce)').matches ? 200 : Math.min(1800, 700 + String(answer).replace(/<[^>]+>/g, '').length * 9);
  await new Promise(r => setTimeout(r, ms)); LT.typing = null;
}
async function ltAct(a, k, b) {
  const s = ltS();
  if (a.startsWith('sh-')) return shAct(a, k);
  if (LT_FILE_ACTS.includes(a)) { if (await ltFilesAct(a, k) === true) { ltRender(); LT.dlmsg = ''; } return; }
  if (LT.busy) return;
  const wait = ms => new Promise(r => setTimeout(r, matchMedia('(prefers-reduced-motion: reduce)').matches ? 150 : ms));
  if (a === 'boot') { LT.busy = 'on'; ltRender(); await wait(1600); LT.busy = null; }
  if (a === 'off') { LT.busy = 'off'; LT.tip = null; ltRender(); await wait(1300); LT.busy = null; }
  if (a === 'boot') { s.on = true; LT.app = null; save(); LT.tip = s.tips.desk ? null : 'Welcome to your desktop! These are your work apps. Start with <b>Mail</b>: I sent you a welcome message.'; s.tips.desk = 1; }
  else if (a === 'off') { s.on = false; LT.app = null; LT.tip = null; save(); }
  else if (a === 'app') { ltOpenApp(k); LT.taskOpen = null; }
  else if (a === 'close') { LT.app = null; LT.tip = null; LT.taskOpen = null; }
  else if (a === 'tip-ok') LT.tip = null;
  else if (a === 'ada-help') { LT.app = 'chat'; LT.person = 'ada'; LT.talking = true; LT.tip = null; }
  else if (a === 'folder') { LT.folder = k; LT.mail = null; }
  else if (a === 'mail') { LT.mail = k; if (!s.read[k]) { s.read[k] = 1; save(); } }
  else if (a === 'mail-back') LT.mail = null;
  else if (a === 'take') {
    if (!hasAccount() || s.tasks[k]) return;
    s.tasks[k] = { status: 'progress', asked: [], notes: '', sql: '', rows: 0, comments: [], tAck: ltNow().slice(4) }; save();
    LT.tip = `Task taken! I sent ${esc(ltTask(k).first)} an automatic reply, and the task is on your <b>Task board</b> with its description. Before you write SQL, open <b>Chat</b> and ask for the details.`;
  }
  else if (a === 'person') { LT.person = k; LT.talking = true; }
  else if (a === 'chat-back') LT.talking = false;
  else if (a === 'task-open') { LT.taskOpen = k; LT.attPick = null; LT.attMsg = ''; }
  else if (a === 'att-pick') { LT.attPick = k || null; LT.attMsg = ''; }
  else if (a === 'att-add' || a === 'att-del') {
    const [id, kind, ref] = k.split('|'), st = ltState(id); if (!st) return;
    st.att = (st.att || []).filter(x => !(x.kind === kind && x.ref === ref));
    if (a === 'att-add') { if (ltAttList(st).length >= LT_MAX_ATT) { LT.attMsg = `<div class="msg bad">A task can have ${LT_MAX_ATT} attachments.</div>`; } else st.att.push({ kind, ref }); LT.attPick = null; }
    LT.attMsg = a === 'att-add' && !LT.attMsg ? '' : LT.attMsg; save();
  }
  else if (a === 'task-close') LT.taskOpen = null;
  else if (a === 'ask-open') { LT.taskOpen = null; ltOpenApp('chat'); LT.person = k; LT.talking = true; }
  else if (a === 'db-open') { LT.taskOpen = null; ltOpenApp('db'); LT.forTask = k; }
  else if (a === 'ask') { const t = ltTask(LT.person), st = ltState(t.id); if (LT.typing || st.asked.includes(k)) return; st.asked.push(k); save();
    await ltType(t.id + ':' + k, t.asks.find(x => x.id === k).a);
    if (t.asks.find(x => x.id === k).key && ltKeyAsked(t, st) === ltKeys(t)) LT.tip = 'You have all the key details. Now open the <b>Database</b> and write your query.'; }
  else if (a === 'hist-toggle') { LT.histOpen = !LT.histOpen; }
  else if (a === 'hist-use') { const x = (s.hist || [])[+k]; if (x) { LT.query = x.sql; s.draft = x.sql; save(); LT.histOpen = false; LT.focus = '#lt-q'; } }
  else if (a === 'hist-clear') { s.hist = []; save(); LT.histOpen = false; }
  else if (a === 'ada-q') { if (LT.typing) return; s.ada.push(+k); save(); await ltType('ada:' + (s.ada.length - 1), LT_ADA_Q[+k][1]); }
  else if (a === 'run') {
    LT.query = document.getElementById('lt-q').value;
    LT.dlmsg = ''; LT.fname = '';
    let rows = 0, err = false;
    try { const r = await ltRunSql(LT.query); LT.res = r; LT.out = resultTable(r); rows = ltLast(r).values.length; } catch (e) { LT.res = null; LT.out = `<div class="msg bad">${esc(e.message)}</div>`; err = true; }
    const q = LT.query.trim();
    if (q) { s.hist = (s.hist || []).filter(x => x.sql.trim() !== q); s.hist.unshift({ sql: LT.query.slice(0, 4000), t: ltNow(), rows, err }); s.hist = s.hist.slice(0, 20); }
    s.draft = LT.query.slice(0, 8000); save();
  }
  else if (a === 'attach') {
    const sel = document.getElementById('lt-for'), id = sel ? sel.value : null, st = id && ltState(id); if (!st) return;
    LT.query = document.getElementById('lt-q').value;
    st.sql = LT.query; st.rows = LT.res.length ? LT.res[LT.res.length - 1].values.length : 0; save();
    LT.app = 'tasks'; LT.tip = 'Query attached to the task card. When you think it\'s right, press <b>Send to QC</b>.';
  }
  else if (a === 'qc') { const t = ltTask(k), st = ltState(k); st.status = 'qc'; LT.tip = null; ltRender(); await new Promise(r => setTimeout(r, 1200)); await ltQC(t); save(); }
  else if (a === 'send') {
    const t = ltTask(k), st = ltState(k); st.status = 'done'; st.tSent = ltNow().slice(4); st.tOk = st.tSent; P.tasks[k] = true; save(); if (typeof jobOnCheck === 'function') jobOnCheck(k, true);
    LT.app = 'mail'; LT.folder = 'in'; LT.mail = 'ok-' + k;
    s.read['ok-' + k] = 1; save();
    const next = LT_TASKS.find(x => !s.tasks[x.id]);
    LT.tip = `Sent! ${esc(t.first)} approved your work. Task complete! 🎉${next ? ` A new task from ${esc(next.first)} is in your inbox.` : ''}`;
  }
  ltRender();
}
document.addEventListener('click', e => {
  if (!e.target.closest('#lt')) return;
  if (e.target.classList.contains('lt-modal-bg')) return ltAct('task-close');
  const b = e.target.closest('[data-a]'); if (b && !b.disabled) { e.preventDefault(); ltAct(b.dataset.a, b.dataset.k, b); }
});
document.addEventListener('input', e => { const id = e.target.dataset && e.target.dataset.notes; if (id && ltState(id)) { ltState(id).notes = e.target.value; save(); } });
let ltDraftT = null;
document.addEventListener('input', e => { if (e.target.id !== 'lt-q') return; LT.query = e.target.value; clearTimeout(ltDraftT); ltDraftT = setTimeout(() => { ltS().draft = LT.query.slice(0, 8000); save(); }, 700); });
document.addEventListener('change', e => { if (e.target.id === 'lt-for') LT.forTask = e.target.value; });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && LT.taskOpen && document.querySelector('#lt .lt-modal')) ltAct('task-close'); });
document.addEventListener('keydown', e => { if (e.target.id === 'lt-ren' && (e.key === 'Enter' || e.key === 'Escape')) { e.preventDefault(); ltAct(e.key === 'Enter' ? 'ren-save' : 'ren-cancel', e.target.dataset.k); } });
document.addEventListener('keydown', e => { if (e.target.id === 'lt-q' && (e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); ltAct('run'); } });

/* ---------------- Files: save results, download CSV / Excel, upload CSV / Excel (Dec 2026) ----------------
   Saved results keep only the query (re-run on open), so they are tiny and sync with the account.
   Uploads are READ as data only (never run), CSV or .xlsx up to 2 MB, and stay in THIS browser (localStorage);
   each becomes a table my_<name> in the Database app. Downloads escape cells starting with = + - @ (CSV injection). */
const LT_MAX_FILES = 15; /* saved results + uploads together (Hristina 2026-12-13) */
const ltFileCount = () => (ltS().files || []).length + Object.keys(ltUploads()).length + (ltS().books || []).length;
const LT_UP_KEY = 'hl-laptop-uploads', LT_MAX = 2 * 1024 * 1024, LT_MAX_ROWS = 5000, LT_MAX_COLS = 50;
const ltUploads = () => lsGet(LT_UP_KEY) || {};
function ltSetUploads(u) { try { localStorage.setItem(LT_UP_KEY, JSON.stringify(u)); return true; } catch (e) { return false; } }
/* Same as runSql, plus the learner's uploaded tables */
async function ltRunSql(sql) {
  const db = await freshDb();
  try {
    for (const [t, d] of Object.entries(ltUploads())) {
      db.run(`CREATE TABLE ${t} (${d.cols.map((c, i) => `${c} ${d.types[i]}`).join(', ')})`);
      const st = db.prepare(`INSERT INTO ${t} VALUES (${d.cols.map(() => '?').join(',')})`);
      d.rows.forEach(r => st.run(r)); st.free();
    }
    return db.exec(mysqlToSite(sql));
  } finally { db.close(); }
}
const ltLast = r => r && r.length ? r[r.length - 1] : { columns: [], values: [] };
const ltSafeCell = v => v === null || v === undefined ? '' : typeof v === 'string' && /^[=+\-@\t\r]/.test(v) ? "'" + v : v;
function ltCsv(res) {
  const q = v => { v = String(ltSafeCell(v)); return /[",\n;]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
  const r = ltLast(res); return '﻿' + [r.columns, ...r.values].map(row => row.map(q).join(',')).join('\r\n');
}
function ltXlsx(res, sheet) {
  const r = ltLast(res), x = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '');
  const col = n => { let s = ''; n++; while (n) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; };
  const cell = (v, ri, ci, head) => { const ref = col(ci) + (ri + 1); if (v === null || v === undefined) return '';
    return typeof v === 'number' ? `<c r="${ref}"><v>${v}</v></c>` : `<c r="${ref}" t="inlineStr"${head ? ' s="1"' : ''}><is><t xml:space="preserve">${x(ltSafeCell(v))}</t></is></c>`; };
  const rows = [r.columns, ...r.values].map((row, ri) => `<row r="${ri + 1}">${row.map((v, ci) => cell(v, ri, ci, ri === 0)).join('')}</row>`).join('');
  return new Blob([zipStore([
    ['[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'],
    ['_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
    ['xl/workbook.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${x(sheet.slice(0, 31).replace(/[\\/?*[\]:]/g, ' '))}" sheetId="1" r:id="rId1"/></sheets></workbook>`],
    ['xl/_rels/workbook.xml.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
    ['xl/styles.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="2"><xf/><xf fontId="1" applyFont="1"/></cellXfs></styleSheet>'],
    ['xl/worksheets/sheet1.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetData>${rows}</sheetData></worksheet>`]
  ])], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}
const ltFileName = s => (String(s || 'result').trim().replace(/[^\w\- ]+/g, '').replace(/\s+/g, '_').slice(0, 40) || 'result');
async function ltDownload(res, name, kind, out) {
  if (!res || !ltLast(res).columns.length) { out.innerHTML = '<div class="msg info">Run a query that returns a table first.</div>'; return; }
  const f = ltFileName(name) + (kind === 'xlsx' ? '.xlsx' : '.csv');
  await offerDownload(f, kind === 'xlsx' ? ltXlsx(res, ltFileName(name)) : new Blob([ltCsv(res)], { type: 'text/csv;charset=utf-8' }), out);
}

/* ---- reading uploads (data only) ---- */
function ltParseCsv(text) {
  text = text.replace(/^﻿/, '');
  const first = text.split(/\r?\n/, 1)[0], sep = (first.match(/;/g) || []).length > (first.match(/,/g) || []).length ? ';' : (first.includes('\t') && !first.includes(',') ? '\t' : ',');
  const rows = []; let row = [], cur = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; continue; }
    if (c === '"') q = true; else if (c === sep) { row.push(cur); cur = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cur); rows.push(row); row = []; cur = ''; if (rows.length > LT_MAX_ROWS + 1) break; }
    else cur += c;
  }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  return rows.filter(r => r.some(v => v !== ''));
}
async function ltUnzip(buf) {
  const v = new DataView(buf), u8 = new Uint8Array(buf), dec = new TextDecoder();
  let eocd = -1; for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 66000); i--) if (v.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) throw new Error('This is not a valid Excel file.');
  const n = v.getUint16(eocd + 10, true); let p = v.getUint32(eocd + 16, true), total = 0; const files = {};
  for (let k = 0; k < n; k++) {
    if (v.getUint32(p, true) !== 0x02014b50) throw new Error('This is not a valid Excel file.');
    const method = v.getUint16(p + 10, true), csize = v.getUint32(p + 20, true), usize = v.getUint32(p + 24, true), nl = v.getUint16(p + 28, true), el = v.getUint16(p + 30, true), cl = v.getUint16(p + 32, true), lo = v.getUint32(p + 42, true);
    const name = dec.decode(u8.subarray(p + 46, p + 46 + nl)); p += 46 + nl + el + cl;
    total += usize; if (total > 30 * 1024 * 1024) throw new Error('The file unpacks to more than 30 MB, so it was not opened.');
    if (!/^(xl\/workbook\.xml|xl\/_rels\/workbook\.xml\.rels|xl\/sharedStrings\.xml|xl\/worksheets\/sheet\d+\.xml)$/.test(name)) continue;
    const start = lo + 30 + v.getUint16(lo + 26, true) + v.getUint16(lo + 28, true), data = u8.subarray(start, start + csize);
    if (method === 0) files[name] = dec.decode(data);
    else if (method === 8) { if (!window.DecompressionStream) throw new Error('Your browser cannot open Excel files. Save it as CSV and upload that.'); files[name] = await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text(); }
  }
  return files;
}
async function ltParseXlsx(buf) {
  const f = await ltUnzip(buf), dp = new DOMParser(), X = s => dp.parseFromString(s, 'application/xml');
  if (!f['xl/workbook.xml']) throw new Error('This is not a valid Excel file.');
  const wb = X(f['xl/workbook.xml']), sh = wb.getElementsByTagName('sheet')[0], rid = sh && (sh.getAttribute('r:id') || sh.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id'));
  let path = 'xl/worksheets/sheet1.xml';
  if (f['xl/_rels/workbook.xml.rels'] && rid) { const rel = [...X(f['xl/_rels/workbook.xml.rels']).getElementsByTagName('Relationship')].find(r => r.getAttribute('Id') === rid); if (rel) path = 'xl/' + rel.getAttribute('Target').replace(/^\/?xl\//, '').replace(/^\//, ''); }
  if (!f[path]) throw new Error('The first sheet could not be read.');
  const ss = f['xl/sharedStrings.xml'] ? [...X(f['xl/sharedStrings.xml']).getElementsByTagName('si')].map(si => [...si.getElementsByTagName('t')].map(t => t.textContent).join('')) : [];
  const colIdx = ref => { const m = /^[A-Z]+/.exec(ref || ''); if (!m) return -1; let n = 0; for (const ch of m[0]) n = n * 26 + ch.charCodeAt(0) - 64; return n - 1; };
  const out = [];
  for (const row of X(f[path]).getElementsByTagName('row')) {
    const r = []; let i = 0;
    for (const c of row.getElementsByTagName('c')) {
      const ci = colIdx(c.getAttribute('r')); if (ci >= 0) i = ci; if (i >= LT_MAX_COLS) break;
      const t = c.getAttribute('t'), vEl = c.getElementsByTagName('v')[0], v = vEl ? vEl.textContent : '';
      r[i++] = t === 's' ? (ss[+v] || '') : t === 'inlineStr' ? [...c.getElementsByTagName('t')].map(x => x.textContent).join('') : t === 'b' ? (v === '1' ? 'TRUE' : 'FALSE') : v;
    }
    out.push([...r].map(x => x === undefined ? '' : x)); if (out.length > LT_MAX_ROWS + 1) break;
  }
  return out.filter(r => r.some(v => v !== ''));
}
async function ltUpload(file, out, quiet) {
  const say = (cls, m) => { out.innerHTML = `<div class="msg ${cls}">${m}</div>`; };
  if (!file) return;
  if (file.size > LT_MAX) return say('bad', `${esc(file.name)} is ${(file.size / 1048576).toFixed(1)} MB. The limit is 2 MB.`);
  const ext = (file.name.split('.').pop() || '').toLowerCase();
  if (!['csv', 'xlsx'].includes(ext)) return say('bad', 'Only CSV and Excel (.xlsx) files can be uploaded. Files with macros (.xlsm), programs and archives are not accepted.');
  const buf = await file.arrayBuffer(), head = new Uint8Array(buf.slice(0, 4));
  const isZip = head[0] === 0x50 && head[1] === 0x4b && head[2] === 3 && head[3] === 4;
  let rows;
  try {
    if (ext === 'xlsx') { if (!isZip) return say('bad', 'This file is called .xlsx but it is not an Excel file.'); rows = await ltParseXlsx(buf); }
    else {
      if (isZip || new Uint8Array(buf).subarray(0, 4096).includes(0)) return say('bad', 'This file is called .csv but it is not a text table.');
      let text; try { text = new TextDecoder('utf-8', { fatal: true }).decode(buf); } catch (e) { text = new TextDecoder('windows-1252').decode(buf); }
      rows = ltParseCsv(text);
    }
  } catch (e) { return say('bad', esc(e.message || 'The file could not be read.')); }
  if (rows.length < 2) return say('bad', 'The file needs a header row and at least one data row.');
  if (rows.length - 1 > LT_MAX_ROWS) return say('bad', `The file has more than ${LT_MAX_ROWS} rows. Upload a smaller part of it.`);
  const width = Math.min(LT_MAX_COLS, Math.max(...rows.map(r => r.length))), seen = {};
  const cols = [...Array(width).keys()].map(i => { let c = String(rows[0][i] || '').trim().toLowerCase().replace(/[^a-z0-9_]+/g, '_').replace(/^_+|_+$/g, '') || 'col_' + (i + 1); if (/^\d/.test(c)) c = 'c_' + c; if (HL_KW.has(c)) c += '_'; while (seen[c]) c += '_' + (i + 1); seen[c] = 1; return c; });
  const body = rows.slice(1).map(r => cols.map((_, i) => { const v = r[i] === undefined ? '' : String(r[i]).trim(); return v === '' ? null : v; }));
  const num = v => /^-?\d+(\.\d+)?$/.test(v);
  const types = cols.map((_, i) => body.every(r => r[i] === null || num(r[i])) ? 'REAL' : 'TEXT');
  body.forEach(r => types.forEach((ty, i) => { if (ty === 'REAL' && r[i] !== null) r[i] = +r[i]; }));
  let t = 'my_' + (file.name.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9_]+/g, '_').replace(/^_+|_+$/g, '').replace(/^my_/, '').slice(0, 30) || 'upload');
  const up = ltUploads(); if (!up[t] && ltFileCount() >= LT_MAX_FILES) return say('bad', `You have ${LT_MAX_FILES} files, the limit. Delete one in Files to upload a new one.`);
  up[t] = { name: file.name, cols, types, rows: body, size: file.size, created: new Date().toISOString().slice(0, 16).replace('T', ' ') };
  if (!ltSetUploads(up)) return say('bad', 'Your browser has no space left for this file. Delete an older upload and try again.');
  LT.schema = ''; LT.flash = `<div class="msg ok">${esc(file.name)} is now the table <b>${t}</b> (${body.length} rows, ${cols.length} columns). Query it in the Database app: <code>SELECT * FROM ${t};</code></div>`;
  if (!quiet) ltRender();
  return t;
}
const ltDelBtn = (a, k, name) => LT.confirmDel === k
  ? `<span class="lt-confirm">Delete?</span><button class="lbtn sm danger" data-a="${a}" data-k="${k}">Yes, delete</button><button class="lbtn sm ghost" data-a="del-cancel">Cancel</button>`
  : `<button class="lbtn sm ghost lt-delbtn" data-a="del-ask" data-k="${k}" aria-label="Delete ${esc(name)}">Delete</button>`;
/* "X of 15 files" meter, shown in Files and next to Save to Files */
function ltMeter(short) {
  const n = ltFileCount(), full = n >= LT_MAX_FILES, pct = Math.round(n / LT_MAX_FILES * 100);
  if (short) return `<span class="lt-meter-s${full ? ' full' : ''}" title="Saved results, uploads and workbooks together">${n}/${LT_MAX_FILES} files</span>`;
  return `<div class="lt-meter${full ? ' full' : ''}"><div class="lt-meter-top"><b>Storage</b><span>${n} of ${LT_MAX_FILES} files used${full ? ' · delete a file to save or upload a new one' : ` · ${LT_MAX_FILES - n} left`}</span></div><div class="lt-meter-bar"><i style="width:${pct}%"></i></div><small>Saved results, uploads and workbooks count together.</small></div>`;
}
const ltRenRow = (ic, k, cur, prefix) => `<div class="lt-file lt-ren"><span class="lt-fic">${ic}</span><span class="lt-fname"><label class="small muted" for="lt-ren">New name for this saved result</label><input id="lt-ren" class="lt-in" maxlength="40" value="${esc(cur)}" data-k="${esc(k)}"><small id="lt-renmsg"></small></span><span class="lt-facts"><button class="lbtn sm" data-a="ren-save" data-k="${esc(k)}">Save name</button><button class="lbtn sm ghost" data-a="ren-cancel">Cancel</button></span></div>`;
function ltFilesView() {
  const s = ltS(), saved = s.files || [], up = ltUploads();
  const row = (ic, name, meta, acts) => `<div class="lt-file"><span class="lt-fic">${ic}</span><span class="lt-fname"><b>${name}</b><small>${meta}</small></span><span class="lt-facts">${acts}</span></div>`;
  return `<div class="lt-files">
    <div class="lt-upbox"><b>Upload your own data</b><span class="small muted">CSV or Excel (.xlsx), up to 2 MB. The file is only read as a table, never run, and stays in this browser. It becomes a table you can query in Database.</span>
      <label class="lbtn sm" for="lt-up">Choose a file…</label><input type="file" id="lt-up" accept=".csv,.xlsx,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" hidden></div>
    <div id="lt-fout">${LT.flash || ''}</div>
    ${ltMeter()}
    <h3>Company data</h3>
    ${row('ZIP', 'Hristalic Corporation dataset', 'MySQL script + CSV files of all tables, for Excel or your own MySQL', `<button class="lbtn sm ghost" data-a="dl-set">Download</button>`)}
    <h3>Saved results</h3>
    ${saved.length ? saved.slice().reverse().map(f => LT.renaming === f.id ? ltRenRow('SQL', f.id, f.name) : row('SQL', esc(f.name), `${f.rows} rows · saved ${esc(f.created)}`, `<button class="lbtn sm ghost" data-a="ren-ask" data-k="${f.id}">Rename</button><button class="lbtn sm ghost" data-a="f-open" data-k="${f.id}">Open</button><button class="lbtn sm ghost" data-a="f-csv" data-k="${f.id}">CSV</button><button class="lbtn sm ghost" data-a="f-xlsx" data-k="${f.id}">Excel</button>${ltDelBtn('f-del', f.id, f.name)}`)).join('') : '<p class="small muted">Nothing yet. In Database, run a query and press <b>Save to Files</b>.</p>'}
    <h3>Workbooks</h3>
    ${(s.books || []).length ? s.books.slice().reverse().map(b => row('XLS', esc(b.name) + '.xlsx', `${b.sheets.length} sheet${b.sheets.length > 1 ? 's' : ''} · made in Spellsheet ${esc(b.created)}`, `<button class="lbtn sm ghost" data-a="sh-open" data-k="${b.id}">Open in Spellsheet</button><button class="lbtn sm ghost" data-a="sh-dl" data-k="${b.id}">Excel</button>${ltDelBtn('sh-del', b.id, b.name)}`)).join('') : '<p class="small muted">No workbooks yet. Make one in <b>Spellsheet</b>.</p>'}
    <h3>My uploads <span class="small muted">(this browser only)</span></h3>
    ${Object.keys(up).length ? Object.entries(up).map(([t, d]) => row(/\.xlsx$/i.test(d.name) ? 'XLS' : 'CSV', esc(t), `from ${esc(d.name)} · ${d.rows.length} rows · ${d.cols.length} columns`, `<button class="lbtn sm ghost" data-a="u-query" data-k="${t}">Query it</button>${ltDelBtn('u-del', t, t)}`)).join('') : '<p class="small muted">No uploads yet.</p>'}
  </div>`;
}
async function ltFilesAct(a, k) {
  const s = ltS(), out = () => document.getElementById('lt-fout') || document.getElementById('lt-dlout') || { innerHTML: '' };
  const f = (s.files || []).find(x => x.id === k);
  if (a === 'dl-set') return offerDownload('hristalic_corporation_data.zip', setupZip(), out());
  if (a === 'f-open' && f) { LT.query = f.sql; LT.app = 'db'; LT.tip = null; try { LT.res = await ltRunSql(f.sql); LT.out = resultTable(LT.res); } catch (e) { LT.res = null; LT.out = `<div class="msg bad">${esc(e.message)}</div>`; } return true; }
  if ((a === 'f-csv' || a === 'f-xlsx') && f) { try { await ltDownload(await ltRunSql(f.sql), f.name, a === 'f-xlsx' ? 'xlsx' : 'csv', out()); } catch (e) { out().innerHTML = `<div class="msg bad">${esc(e.message)}</div>`; } return; }
  if (a === 'ren-ask') { LT.renaming = k; LT.confirmDel = null; LT.focus = '#lt-ren'; return true; }
  if (a === 'ren-cancel') { LT.renaming = null; return true; }
  if (a === 'ren-save') {
    const el = document.getElementById('lt-ren'), msg = document.getElementById('lt-renmsg'), raw = el ? el.value : '';
    if (f) { f.name = ltFileName(raw); save(); LT.renaming = null; LT.flash = `<div class="msg ok">Renamed to <b>${esc(f.name)}</b>.</div>`; return true; }
    LT.renaming = null; return true;
  }
  if (a === 'del-ask') { LT.confirmDel = k; return true; }
  if (a === 'del-cancel') { LT.confirmDel = null; return true; }
  if (a === 'f-del' && f) { LT.confirmDel = null; s.files = s.files.filter(x => x.id !== k); save(); return true; }
  if (a === 'u-del') { LT.confirmDel = null; const up = ltUploads(); delete up[k]; ltSetUploads(up); LT.schema = ''; LT.flash = ''; return true; }
  if (a === 'u-query') { LT.query = `SELECT *\nFROM ${k}\nLIMIT 20;`; LT.app = 'db'; LT.tip = null; return true; }
  if (a === 'save-file') {
    if (!LT.res || !ltLast(LT.res).columns.length) { out().innerHTML = '<div class="msg info">Run a query that returns a table first.</div>'; return; }
    const el = document.getElementById('lt-fname'), name = ltFileName(el && el.value);
    s.files = s.files || []; if (ltFileCount() >= LT_MAX_FILES) { LT.dlmsg = `<div class="msg bad">You have ${LT_MAX_FILES} files, the limit. Delete one in <b>Files</b> to save a new one.</div>`; return true; }
    s.files.push({ id: 'f' + Date.now().toString(36), name, sql: document.getElementById('lt-q').value, rows: ltLast(LT.res).values.length, created: ltNow() }); save();
    LT.dlmsg = `<div class="msg ok">Saved to Files as <b>${esc(name)}</b>.</div>`; return true;
  }
  if (a === 'dl-csv' || a === 'dl-xlsx') { const el = document.getElementById('lt-fname'); return ltDownload(LT.res, el && el.value, a === 'dl-xlsx' ? 'xlsx' : 'csv', out()); }
}
document.addEventListener('input', e => { if (e.target.id === 'lt-fname') LT.fname = e.target.value; });
document.addEventListener('change', async e => {
  if (e.target.id !== 'lt-att-up') return;
  const id = e.target.dataset.k, st = ltState(id), file = e.target.files[0], box = document.getElementById('lt-attout') || { innerHTML: '' };
  if (!st || !file) return;
  const t = await ltUpload(file, box, true); e.target.value = '';
  if (!t) { LT.attMsg = box.innerHTML; return; }
  st.att = (st.att || []).filter(x => !(x.kind === 'upload' && x.ref === t)); st.att.push({ kind: 'upload', ref: t }); save();
  LT.flash = ''; LT.attMsg = `<div class="msg ok">${esc(file.name)} is attached (also kept in Files as <b>${t}</b>).</div>`; ltRender();
});
document.addEventListener('change', e => { if (e.target.id === 'lt-up') { const fo = document.getElementById('lt-fout'); LT.flash = ''; ltUpload(e.target.files[0], fo).finally(() => { e.target.value = ''; }); } });
