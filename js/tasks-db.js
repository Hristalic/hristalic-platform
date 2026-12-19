/* Hristalic: the task database and the owner's task form.
   Every practice task (and its work laptop mail and chat) can live as one row in the Supabase table "tasks",
   with the same fields for every task. The site starts with the built-in copy in catalog.js / laptop.js
   and then applies the LIVE rows from the table on top (same id = the row wins, new id = a new task).
   Learners can only read live rows; only an account listed in the table "admins" can read drafts and save.
   Table setup: docs/tasks-database.sql in this repository. */
const TDB = { rows: null, err: '', loading: false, base: null, view: 'list', draft: null, isNew: false, subject: '', q: '', msg: '', errs: [], busy: false, delAsk: false };
const TDB_LEVELS = ['Junior', 'Mid', 'Challenge'];  // Challenge = the hardest Mid tasks (extra XP); no Senior
const TDB_STATUS = [['draft', 'Draft (hidden from learners)'], ['live', 'Live (learners see it)']];
const TDB_QC = [['cols', 'Wrong number of columns', true], ['rows', 'Wrong number of rows', true], ['order', 'Right rows, wrong order', true], ['values', 'Numbers do not match', true], ['nulls', 'Empty cells (NULL) in the result', false]];
const TDB_KIND_NAME = { sql: 'SQL query (checked against the model solution)', excel: 'Excel formula (checked against one number)', number: 'Number answers (one or more boxes)' };
const TDB_CORP = ', ' + LT_CO;
const tdbKind = k => TRACKS[k].sqlEngine ? 'sql' : TRACKS[k].num ? 'number' : 'excel';
const tdbClone = o => JSON.parse(JSON.stringify(o === undefined ? null : o));
const tdbStrip = role => String(role || '').endsWith(TDB_CORP) ? String(role).slice(0, -TDB_CORP.length) : String(role || '');
const tdbInit = name => String(name || '').split(/\s+/).filter(Boolean).map(w => w[0].toUpperCase()).slice(0, 2).join('');
const tdbTaskOf = id => { for (const k in TRACKS) { const x = TRACKS[k].tasks.find(t => t && t.id === id); if (x) return [k, x]; } return [null, null]; };
const tdbLessonId = ([k, i]) => TRACKS[k] && TRACKS[k].lessons[i] ? TRACKS[k].lessons[i].id : null;
const tdbLessonRef = id => { id = newId(id); for (const k in TRACKS) { const i = TRACKS[k].lessons.findIndex(l => l.id === id); if (i >= 0) return [k, i]; } return null; };

/* One task (built-in objects) -> one table row. */
function tdbRowFrom(k, c, l, pos) {
  const lap = l ? { first: l.first, color: l.color, time: l.time, due: l.due, mail: l.mail, desc: l.desc, deliver: l.deliver, ack: l.ack, thanks: l.thanks, hello: l.hello, asks: tdbClone(l.asks), qc: tdbClone(l.hints) } : null;
  const data = { init: c.init, time: c.time, brief: c.brief, hints: tdbClone(c.hints || []), solution: c.solution || '', okMsg: c.okMsg || '',
    lessons: (TASK_HELP[c.id] || []).map(tdbLessonId).filter(Boolean), skills: [], tables: [], laptop: lap };
  for (const f of ['ordered', 'starter', 'badHint', 'expect', 'tol']) if (c[f] !== undefined) data[f] = c[f];
  if (c.fields) data.fields = tdbClone(c.fields);
  return { id: c.id, subject: k, kind: tdbKind(k), level: newLevel(c.level || (l && l.level) || 'Junior'), title: c.title, manager: c.from, manager_role: tdbStrip(c.role),
    status: 'live', position: pos, on_laptop: !!l, data };
}
/* All built-in tasks as rows, taken once before any database row is applied. */
function tdbBuiltIn() {
  if (TDB.base) return TDB.base;
  const out = []; let pos = 0;
  for (const k in TRACKS) for (const c of TRACKS[k].tasks) if (c) out.push(tdbRowFrom(k, c, LT_TASKS.find(x => x.id === c.id), (pos += 10)));
  return (TDB.base = out);
}

/* One live row -> the objects the pages use (practice task, work laptop task, "lessons that help"). */
function tdbApply(r) {
  r = { ...r, id: newId(r.id), level: newLevel(r.level) };  // rows saved before the 2026-12-18 renames
  const T = TRACKS[r.subject]; if (!T) return;
  const d = r.data || {};
  let [, c] = tdbTaskOf(r.id);
  if (!c) { c = { id: r.id }; T.moreTasks = T.moreTasks || []; T.moreTasks.push(c); T.tasks.push(c); }
  Object.assign(c, { from: r.manager, role: tdbStrip(r.manager_role),  // no company name on tasks (Hristina 2026-12-19) init: d.init || tdbInit(r.manager), time: d.time || '', title: r.title, brief: d.brief || '',
    hints: d.hints || [], solution: d.solution || '' });
  if (d.okMsg) c.okMsg = d.okMsg; else if (r.kind !== 'excel') c.okMsg = 'Correct! Compare your answer with the model solution below.'; else delete c.okMsg;
  if (r.level && r.level !== 'Junior') c.level = r.level; else delete c.level;
  for (const f of ['ordered', 'starter', 'badHint', 'expect', 'tol', 'fields']) { if (d[f] !== undefined && d[f] !== null && d[f] !== '') c[f] = d[f]; else if (f !== 'fields') delete c[f]; }
  if (d.lessons && d.lessons.length) TASK_HELP[r.id] = d.lessons.map(tdbLessonRef).filter(Boolean);
  const i = LT_TASKS.findIndex(x => x.id === r.id), L = d.laptop;
  if (r.on_laptop && L && r.kind === 'sql') {
    const lt = i >= 0 ? LT_TASKS[i] : (LT_TASKS.push({ id: r.id }), LT_TASKS[LT_TASKS.length - 1]);
    Object.assign(lt, { k: r.subject, from: r.manager, first: L.first || String(r.manager).split(' ')[0], role: r.manager_role, init: c.init, color: L.color || '#3a48c4',
      time: L.time || '', due: L.due || '', level: r.level || 'Junior', title: r.title, mail: L.mail || '', desc: L.desc || '', deliver: L.deliver || '', ack: L.ack || '',
      thanks: L.thanks || '', hello: L.hello || '', asks: L.asks || [], hints: L.qc || {} });
  } else if (i > 0) LT_TASKS.splice(i, 1);
}

/* Reads the table. Learners get the live rows; the owner also gets drafts. */
async function tdbFetch() {
  if (!sbOn() || !SB.client) return;
  tdbBuiltIn();
  const { data, error } = await SB.client.from('tasks').select('*').order('position', { ascending: true });
  if (error) { TDB.err = /PGRST205|42P01|does not exist|schema cache/i.test((error.code || '') + ' ' + error.message) ? 'missing' : error.message; TDB.rows = []; return; }
  TDB.err = ''; TDB.rows = data || [];
  for (const r of TDB.rows) if (r.status === 'live') { try { tdbApply(r); } catch (e) { console.warn('task row skipped', r.id, e); } }
}
/* After login: is this the owner? (function is_admin() in the database). */
async function tdbCheckAdmin() {
  if (!sbOn() || !SB.client || !SB.user) { if (sbOn()) ACC.admin = false; return; }
  try { const { data, error } = await SB.client.rpc('is_admin'); ACC.admin = !error && data === true; } catch (e) { ACC.admin = false; }
  if (ACC.admin) { try { await tdbFetch(); } catch (e) {} }
}

/* ---------------- The owner's pages: list and form ---------------- */
function tdbAll() {
  const rows = TDB.rows || [], ids = new Set(rows.map(r => r.id));
  return [...rows.map(r => ({ r, src: tdbBuiltIn().some(b => b.id === r.id) ? 'Built-in, in database' : 'Database only' })),
    ...tdbBuiltIn().filter(b => !ids.has(b.id)).map(b => ({ r: b, src: 'Built-in only', builtOnly: true }))];
}
function viewTaskAdmin() {
  if (TDB.view === 'form' && TDB.draft) return viewTaskForm();
  if (TDB.rows === null) { if (!TDB.loading) { TDB.loading = true; tdbFetch().catch(e => { TDB.err = e.message; TDB.rows = []; }).finally(() => { TDB.loading = false; if ((location.hash || '').slice(1) === 'admin') route(); }); } return `<div class="stack">${admTabs()}<h1>Admin: tasks</h1><p class="lede">Loading tasks…</p></div>`; }
  if (TDB.err === 'missing') return `<div class="stack">${admTabs()}<h1>Admin: tasks</h1><div class="msg info">The task table is not set up in Supabase yet. Open Supabase → <b>SQL Editor</b>, paste the script <b>docs/tasks-database.sql</b> from the GitHub repository, put your login email in its last line, and press <b>Run</b>. Then reload this page.</div></div>`;
  const all = tdbAll().filter(x => (!TDB.subject || x.r.subject === TDB.subject) && (!TDB.q || (x.r.title + ' ' + x.r.id + ' ' + x.r.manager).toLowerCase().includes(TDB.q.toLowerCase())));
  const missing = tdbBuiltIn().filter(b => !(TDB.rows || []).some(r => r.id === b.id)).length;
  const st = { draft: 'Draft', live: 'Live', archived: 'Archived' };
  const subj = `<label for="tdb-subject"><b>Subject</b> <select class="numans" id="tdb-subject"><option value="">All subjects</option>${Object.keys(TRACKS).map(k => `<option value="${k}" ${k === TDB.subject ? 'selected' : ''}>${esc(TRACKS[k].name)}</option>`).join('')}</select></label>`;
  const rows = all.map(({ r, src, builtOnly }) => [esc(TRACKS[r.subject] ? TRACKS[r.subject].name : r.subject), `<code>${esc(r.id)}</code>`, esc(r.title), esc(r.level || ''), esc(r.manager || ''), r.on_laptop ? 'Yes' : '', builtOnly ? '<span class="muted">Not copied yet</span>' : esc(st[r.status] || r.status), esc(src),
    `<button class="link-btn" data-act="tdb-edit" data-id="${esc(r.id)}">${builtOnly ? 'Copy and edit' : 'Edit'}</button>`]);
  return `<div class="stack">${admTabs()}<h1>Admin: tasks</h1>
  <p class="lede">${(TDB.rows || []).length} task${(TDB.rows || []).length === 1 ? '' : 's'} in the database. Every task has the same fields, and a task can only go <b>Live</b> when all of them are filled in. Only you can see this page.</p>
  ${TDB.err ? `<div class="msg bad">The tasks could not be loaded: ${esc(TDB.err)}</div>` : ''}${TDB.msg ? `<div class="msg ok">${esc(TDB.msg)}</div>` : ''}
  ${missing ? `<div class="card stack"><b>${missing} built-in task${missing === 1 ? ' is' : 's are'} not in the database yet</b><p class="small" style="margin:0">Copy them once, so you can edit every task here. Nothing changes for learners: the copies are the same tasks.</p><div class="row"><button class="btn" data-act="tdb-import" ${TDB.busy ? 'disabled' : ''}>${TDB.busy ? 'Copying…' : `Copy ${missing} built-in tasks into the database`}</button></div></div>` : ''}
  <div class="row" style="gap:10px;align-items:flex-end">${subj}<label for="tdb-q"><b>Search</b> <input class="numans" id="tdb-q" value="${esc(TDB.q)}" placeholder="Title, id or manager"></label>
  <button class="btn" data-act="tdb-new">+ New task</button><button class="btn ghost" data-act="tdb-csv">Download the list (CSV)</button><button class="btn ghost" data-act="tdb-reload">Refresh</button></div><div id="tdb-out" aria-live="polite"></div>
  ${rows.length ? admTable(['Subject', 'ID', 'Title', 'Level', 'Manager', 'Work laptop', 'Status', 'Source', ''], rows) : '<div class="msg info">No tasks match.</div>'}</div>`;
}
function tdbCsv() {
  const cols = ['id', 'subject', 'kind', 'level', 'title', 'manager', 'manager_role', 'status', 'on_laptop', 'position', 'lessons', 'skills', 'tables', 'updated_at'];
  const out = [cols.join(',')];
  for (const { r } of tdbAll()) out.push(cols.map(c => ['lessons', 'skills', 'tables'].includes(c) ? ((r.data || {})[c] || []).join('; ') : r[c] === undefined || r[c] === null ? '' : r[c]).map(csvCell).join(','));
  return '\ufeff' + out.join('\r\n') + '\r\n';
}
function tdbNextId(k) { const ids = new Set(tdbAll().map(x => x.r.id)); let n = 1; while (ids.has(`${k}-t${n}`)) n++; return `${k}-t${n}`; }
function tdbBlank(k) {
  const pos = Math.max(0, ...tdbAll().map(x => x.r.position || 0)) + 10;
  return { id: tdbNextId(k), subject: k, kind: tdbKind(k), level: 'Junior', title: '', manager: '', manager_role: '', status: 'draft', position: pos, on_laptop: false,
    data: { init: '', time: '', brief: '', hints: ['', '', ''], solution: '', okMsg: '', lessons: [], skills: [], tables: [], starter: tdbKind(k) === 'sql' ? '-- Write your query here\nSELECT *\nFROM orders\nLIMIT 5;' : undefined, ordered: tdbKind(k) === 'sql' ? true : undefined, fields: tdbKind(k) === 'number' ? [{ id: 'a1', label: '', a: '', tol: 0.01 }] : undefined, laptop: null } };
}
const tdbLapBlank = () => ({ first: '', color: '#3a48c4', time: '09:00', due: '', mail: '', desc: '', deliver: '', ack: '', thanks: '', hello: '', asks: [{ id: 'q1', key: true, q: '', a: '', fact: '', miss: '' }], qc: { cols: ['', ''], rows: ['', ''], order: ['', ''], values: ['', ''] } });

/* Form pieces */
const tfIn = (id, label, val, help = '', attrs = '') => `<label class="tf" for="${id}"><b>${label}</b><span class="small muted">${help}</span><input class="numans" id="${id}" value="${esc(val === undefined || val === null ? '' : val)}" ${attrs}></label>`;
const tfTa = (id, label, val, help = '', rows = 3, cls = '') => `<label class="tf" for="${id}"><b>${label}</b>${help ? `<span class="small muted">${help}</span>` : ''}<textarea class="tf-ta ${cls}" id="${id}" rows="${rows}" spellcheck="${cls ? 'false' : 'true'}">${esc(val || '')}</textarea></label>`;
const tfSel = (id, label, val, opts, help = '', attrs = '') => `<label class="tf" for="${id}"><b>${label}</b><span class="small muted">${help}</span><select class="numans" id="${id}" ${attrs}>${opts.map(([v, t]) => `<option value="${esc(v)}" ${String(v) === String(val) ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
const tfBox = (title, inner, note = '') => `<fieldset class="card stack tf-box"><legend><b>${title}</b></legend>${note ? `<p class="small muted" style="margin:0">${note}</p>` : ''}${inner}</fieldset>`;

function viewTaskForm() {
  const r = TDB.draft, d = r.data, k = r.subject, kind = r.kind, L = d.laptop;
  const bad = new Set(TDB.errs.map(e => e[0]));
  const lessonRows = (d.lessons.length ? d.lessons : []).map((id, i) => { const ref = tdbLessonRef(id) || [k, -1]; return `<div class="row tf-row">
    ${tfSel(`tf-lk-${i}`, 'Subject', ref[0], Object.keys(TRACKS).map(x => [x, TRACKS[x].name]), '', `data-act-change="tdb-redraw"`)}
    ${tfSel(`tf-li-${i}`, 'Lesson', id, [['', 'Choose a lesson…'], ...TRACKS[ref[0]].lessons.map(l => [l.id, l.title])])}
    <button class="link-btn" data-act="tdb-del-row" data-list="lessons" data-i="${i}">Remove</button></div>`; }).join('');
  const hintRows = d.hints.map((h, i) => `<div class="row tf-row">${tfIn(`tf-h-${i}`, `Hint ${i + 1}`, h)}<button class="link-btn" data-act="tdb-del-row" data-list="hints" data-i="${i}">Remove</button></div>`).join('');
  const fieldRows = (d.fields || []).map((f, i) => `<div class="row tf-row">${tfIn(`tf-fl-${i}`, 'Box label', f.label, 'What the learner sees, with the unit')}${f.o ? `<span class="small muted">Choice list kept (${f.o.length} options); answer = option number from 0</span>` : ''}${tfIn(`tf-fa-${i}`, 'Right answer', f.a, '', 'inputmode="decimal"')}${tfIn(`tf-ft-${i}`, 'Allowed difference', f.tol === undefined ? '' : f.tol, 'For example 0.01', 'inputmode="decimal"')}<button class="link-btn" data-act="tdb-del-row" data-list="fields" data-i="${i}">Remove</button></div>`).join('');
  const askRows = L ? L.asks.map((a, i) => `<div class="card stack tf-ask"><div class="row" style="justify-content:space-between"><b>Question ${i + 1}</b><label class="small"><input type="checkbox" id="tf-ak-${i}" ${a.key ? 'checked' : ''}> Needed to solve the task (counts in the score)</label></div>
    ${tfIn(`tf-aq-${i}`, 'The learner asks', a.q)}${tfTa(`tf-aa-${i}`, 'The manager answers', a.a, 'Bold the key words with &lt;b&gt;…&lt;/b&gt;', 2)}
    <div class="row tf-row">${tfIn(`tf-af-${i}`, 'Task card shows once asked', a.fact, 'Only for needed questions')}${tfIn(`tf-am-${i}`, 'Task card shows before', a.miss, 'For example: Which orders count?')}</div>
    <input type="hidden" id="tf-ai-${i}" value="${esc(a.id)}"><button class="link-btn" data-act="tdb-del-row" data-list="asks" data-i="${i}" style="align-self:flex-start">Remove this question</button></div>`).join('') : '';
  const askOpts = L ? [['', 'No question'], ...L.asks.map(a => [a.id, a.q || a.id])] : [];
  const qcRows = L ? TDB_QC.map(([key, label, req]) => { const v = L.qc[key] || ['', '']; return `<div class="row tf-row">${tfIn(`tf-qn-${key}`, label + (req ? '' : ' (optional)'), v[1], 'What Ada writes')}${tfSel(`tf-qa-${key}`, 'Question that would have helped', v[0], askOpts)}</div>`; }).join('') : '';
  const tables = Object.keys(CSV_TABLES);
  const e = TDB.errs.length ? `<div class="msg bad"><b>Fill these in before the task can go Live:</b><ul>${TDB.errs.map(x => `<li>${esc(x[1])}</li>`).join('')}</ul></div>` : '';
  return `<div class="stack tdb-form"><button class="link-btn" data-act="tdb-back" style="align-self:flex-start">← All tasks</button>
  <h1>${TDB.isNew ? 'New task' : 'Edit task'}: ${esc(r.title || r.id)}</h1>
  <p class="lede">Every task uses this same form. Save as <b>Draft</b> any time; <b>Live</b> needs every required field.</p>${e}${TDB.msg ? `<div class="msg ok">${esc(TDB.msg)}</div>` : ''}
  ${tfBox('1. Basics', `<div class="row tf-row">
    ${TDB.isNew ? tfSel('tf-subject', 'Subject', k, Object.keys(TRACKS).map(x => [x, TRACKS[x].name]), 'Decides how the answer is checked', 'data-act-change="tdb-subject"') : `<label class="tf"><b>Subject</b><span class="small muted">Fixed once created</span><span style="padding:8px 0">${esc(TRACKS[k].name)}</span></label>`}
    ${tfIn('tf-id', 'Task ID', r.id, 'Small letters, numbers and -', TDB.isNew ? '' : 'readonly')}
    ${tfSel('tf-level', 'Level', r.level, TDB_LEVELS.map(x => [x, levelName(x)]))}
    ${tfSel('tf-status', 'Status', r.status, TDB_STATUS)}
    ${tfIn('tf-position', 'Order in lists', r.position, 'Smaller comes first', 'inputmode="numeric"')}</div>
    ${tfIn('tf-title', 'Title', r.title, 'Short, like a mail subject')}
    <p class="small muted" style="margin:0">Answer type: <b>${esc(TDB_KIND_NAME[kind])}</b></p>`)}
  ${tfBox('2. Manager who gives the task', `<div class="row tf-row">${tfIn('tf-manager', 'Name', r.manager, 'First and last name')}${tfIn('tf-role', 'Role', r.manager_role, 'Job title only, no company')}${tfIn('tf-init', 'Initials', d.init, 'Empty = from the name', 'maxlength="3"')}${tfIn('tf-time', 'Sent at', d.time, 'For example Mon 09:12')}</div>`)}
  ${tfBox('3. Brief', tfTa('tf-brief', 'Full brief', d.brief, 'Everything the learner needs on the practice page. Bold key words with &lt;b&gt;…&lt;/b&gt;.', 4)
    + `<div class="stack"><b>Skills practised</b>${tfIn('tf-skills', 'Skills', (d.skills || []).join(', '), 'Comma between skills, for example GROUP BY, SUM, filtering')}</div>
    <div class="stack"><b>Data tables used</b><div class="row tf-checks">${tables.map(t => `<label class="small"><input type="checkbox" class="tf-tbl" value="${t}" ${(d.tables || []).includes(t) ? 'checked' : ''}> ${t}</label>`).join('')}</div></div>`)}
  ${tfBox('4. Answer and checking', (kind === 'sql' ? tfTa('tf-starter', 'Starter query', d.starter, 'What the box shows at the start', 4, 'sql') + tfTa('tf-solution', 'Model solution', d.solution, 'The learner\'s result must match what this query returns. It is run when you save.', 8, 'sql')
      + `<label class="small"><input type="checkbox" id="tf-ordered" ${d.ordered ? 'checked' : ''}> Row order matters (the brief asks for a sort)</label>`
      : kind === 'excel' ? tfTa('tf-solution', 'Model formula', d.solution, 'For example =SUMIFS(E2:E13,D2:D13,"Electronics")', 2, 'sql') + `<div class="row tf-row">${tfIn('tf-expect', 'Right result (number)', d.expect, 'What the formula must return', 'inputmode="decimal"')}${tfIn('tf-tol', 'Allowed difference', d.tol, 'Empty = exact', 'inputmode="decimal"')}</div>`
      : tfTa('tf-solution', 'Model solution (explained)', d.solution, 'Shown after the learner answers: the steps and the numbers', 6) + `<div class="stack"><b>Answer boxes</b>${fieldRows}<button class="link-btn" data-act="tdb-add-row" data-list="fields" style="align-self:flex-start">+ Add a box</button></div>`)
    + `<div class="stack"><b>Hints</b><span class="small muted">From a small nudge to almost the answer.</span>${hintRows}<button class="link-btn" data-act="tdb-add-row" data-list="hints" style="align-self:flex-start">+ Add a hint</button></div>
    ${tfIn('tf-okmsg', 'Message when solved', d.okMsg, 'Empty = a standard "Correct!" message')}${kind !== 'sql' ? tfIn('tf-badhint', 'Hint when the answer is wrong', d.badHint, 'Optional') : ''}`)}
  ${tfBox('5. Clue lessons (lessons that help)', `${lessonRows || '<p class="small muted" style="margin:0">No lessons linked yet.</p>'}<button class="link-btn" data-act="tdb-add-row" data-list="lessons" style="align-self:flex-start">+ Link a lesson</button>`, 'Shown with the task, and in the work laptop\'s Learn app.')}
  ${kind === 'sql' ? tfBox('6. Work laptop', `<label class="small"><input type="checkbox" id="tf-onlap" data-act-change="tdb-redraw" ${r.on_laptop ? 'checked' : ''}> Send this task on the work laptop (mail, task board, chat with the manager, Ada's QC)</label>
    ${r.on_laptop && L ? `<div class="row tf-row">${tfIn('tf-lfirst', 'Manager\'s first name', L.first, 'Used in chat and mail')}${tfIn('tf-lcolor', 'Avatar colour', L.color, '', 'type="color"')}${tfIn('tf-ltime', 'Mail time', L.time, 'For example 09:12')}${tfIn('tf-ldue', 'Due', L.due, 'For example Tue 10:00')}</div>
    ${tfTa('tf-lmail', 'Mail (short on purpose)', L.mail, 'The key details come from asking in Chat. HTML paragraphs: &lt;p&gt;…&lt;/p&gt;', 4)}
    ${tfIn('tf-ldesc', 'Task card description', L.desc)}${tfIn('tf-ldeliver', 'What to deliver', L.deliver, 'For example: a table sent to Ana by mail, through the task card.')}
    ${tfIn('tf-lack', 'Learner\'s "taken in work" reply', L.ack)}${tfIn('tf-lhello', 'Manager\'s first chat message', L.hello)}${tfIn('tf-lthanks', 'Manager\'s thank-you after the result', L.thanks)}
    <div class="stack"><b>Questions the learner can ask in Chat</b>${askRows}<button class="link-btn" data-act="tdb-add-row" data-list="asks" style="align-self:flex-start">+ Add a question</button></div>
    <div class="stack"><b>Ada's QC notes</b><span class="small muted">What Ada says when the result is wrong in each way, and which question would have helped.</span>${qcRows}</div>` : ''}`) : ''}
  <div class="row tdb-actions"><button class="btn" data-act="tdb-save" ${TDB.busy ? 'disabled' : ''}>${TDB.busy ? 'Saving…' : 'Save'}</button><button class="btn ghost" data-act="tdb-back">Cancel</button>
  ${!TDB.isNew ? `<button class="btn ghost danger" data-act="tdb-delete">${TDB.delAsk ? 'Press again to delete from the database' : 'Delete from the database'}</button>` : ''}</div><div id="tdb-out" aria-live="polite"></div></div>`;
}

/* Reads the form back into TDB.draft (also before adding or removing a row, so nothing typed is lost). */
function tdbCollect() {
  const r = TDB.draft, d = r.data, v = id => { const el = document.getElementById(id); return el ? el.value : undefined; }, has = id => !!document.getElementById(id);
  const num = s => s === undefined || String(s).trim() === '' ? '' : Number(String(s).replace(',', '.'));
  if (has('tf-subject') && TDB.isNew) r.subject = v('tf-subject');
  if (has('tf-id') && TDB.isNew) r.id = v('tf-id').trim();
  for (const [id, f] of [['tf-level', 'level'], ['tf-status', 'status'], ['tf-title', 'title'], ['tf-manager', 'manager'], ['tf-role', 'manager_role']]) if (has(id)) r[f] = v(id).trim();
  if (has('tf-position')) r.position = parseInt(v('tf-position'), 10) || 0;
  for (const [id, f] of [['tf-init', 'init'], ['tf-time', 'time'], ['tf-brief', 'brief'], ['tf-starter', 'starter'], ['tf-solution', 'solution'], ['tf-okmsg', 'okMsg'], ['tf-badhint', 'badHint']]) if (has(id)) d[f] = v(id).trim();
  if (has('tf-ordered')) d.ordered = document.getElementById('tf-ordered').checked;
  if (has('tf-expect')) d.expect = num(v('tf-expect'));
  if (has('tf-tol')) d.tol = num(v('tf-tol'));
  if (has('tf-skills')) d.skills = v('tf-skills').split(',').map(s => s.trim()).filter(Boolean);
  if (document.querySelector('.tf-tbl')) d.tables = [...document.querySelectorAll('.tf-tbl:checked')].map(x => x.value);
  d.hints = d.hints.map((h, i) => has(`tf-h-${i}`) ? v(`tf-h-${i}`).trim() : h);
  d.lessons = d.lessons.map((l, i) => has(`tf-li-${i}`) ? v(`tf-li-${i}`) : l);
  if (d.fields) d.fields = d.fields.map((f, i) => has(`tf-fl-${i}`) ? Object.assign(f, { label: v(`tf-fl-${i}`).trim(), a: num(v(`tf-fa-${i}`)), tol: num(v(`tf-ft-${i}`)) }) : f);
  if (has('tf-onlap')) { r.on_laptop = document.getElementById('tf-onlap').checked; if (r.on_laptop && !d.laptop) d.laptop = tdbLapBlank(); }
  const L = d.laptop;
  if (L && has('tf-lmail')) {
    for (const [id, f] of [['tf-lfirst', 'first'], ['tf-lcolor', 'color'], ['tf-ltime', 'time'], ['tf-ldue', 'due'], ['tf-lmail', 'mail'], ['tf-ldesc', 'desc'], ['tf-ldeliver', 'deliver'], ['tf-lack', 'ack'], ['tf-lhello', 'hello'], ['tf-lthanks', 'thanks']]) L[f] = v(id).trim();
    L.asks = L.asks.map((a, i) => has(`tf-aq-${i}`) ? { id: v(`tf-ai-${i}`), key: document.getElementById(`tf-ak-${i}`).checked, q: v(`tf-aq-${i}`).trim(), a: v(`tf-aa-${i}`).trim(), fact: v(`tf-af-${i}`).trim(), miss: v(`tf-am-${i}`).trim() } : a)
      .map(a => { if (!a.key) { delete a.fact; delete a.miss; a.key = undefined; } return JSON.parse(JSON.stringify(a)); });
    const qc = {};
    for (const [key] of TDB_QC) { const n = (v(`tf-qn-${key}`) || '').trim(), q = v(`tf-qa-${key}`) || ''; if (n || key !== 'nulls') qc[key] = [q, n]; }
    L.qc = qc;
  }
}
/* The consistency rules: what every live task must have. */
async function tdbCheck(r) {
  const d = r.data, E = [], need = (ok, f, msg) => { if (!ok) E.push([f, msg]); };
  need(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(r.id) && r.id.length <= 40, 'id', 'Task ID: small letters, numbers and - only.');
  if (TDB.isNew) need(!tdbAll().some(x => x.r.id === r.id), 'id', 'Task ID: another task already uses this ID.');
  if (r.status !== 'live') return E;
  need(r.title, 'title', 'Title');
  need(r.manager, 'manager', 'Manager\'s name');
  need(r.manager_role, 'role', 'Manager\'s role');
  need(d.brief, 'brief', 'Full brief');
  need(d.solution, 'solution', r.kind === 'excel' ? 'Model formula' : 'Model solution');
  need(d.hints.filter(Boolean).length >= 1, 'hints', 'At least 1 hint');
  if (r.kind === 'sql') {
    need(d.starter, 'starter', 'Starter query');
    if (d.solution) { try { const res = await runSql(d.solution); need(res.length && res[res.length - 1].values.length, 'solution', 'Model solution: the query runs but returns no rows.'); } catch (e) { E.push(['solution', 'Model solution: the query gives an error: ' + e.message]); } }
  }
  if (r.kind === 'excel') need(d.expect !== '' && !isNaN(d.expect), 'expect', 'Right result (a number)');
  if (r.kind === 'number') { need((d.fields || []).length, 'fields', 'At least 1 answer box'); (d.fields || []).forEach((f, i) => need(f.label && f.a !== '' && !isNaN(f.a), 'fields', `Answer box ${i + 1}: label and a number as the right answer`)); }
  if (r.on_laptop) {
    const L = d.laptop || {};
    for (const [f, n] of [['first', 'Work laptop: manager\'s first name'], ['due', 'Work laptop: due'], ['mail', 'Work laptop: mail'], ['desc', 'Work laptop: task card description'], ['deliver', 'Work laptop: what to deliver'], ['ack', 'Work laptop: "taken in work" reply'], ['hello', 'Work laptop: first chat message'], ['thanks', 'Work laptop: thank-you message']]) need(L[f], 'l' + f, n);
    const asks = L.asks || [];
    need(asks.some(a => a.key), 'asks', 'Work laptop: at least 1 question marked "needed to solve the task"');
    asks.forEach((a, i) => { need(a.q && a.a, 'asks', `Work laptop: question ${i + 1} needs the question and the answer`); if (a.key) need(a.fact && a.miss, 'asks', `Work laptop: question ${i + 1} is needed, so fill in both task card lines`); });
    for (const [key, label, req] of TDB_QC) if (req) need(L.qc && L.qc[key] && L.qc[key][1], 'qc', `Ada's QC note: ${label}`);
  }
  return E;
}
async function tdbSave() {
  tdbCollect(); const r = TDB.draft;
  if (!r.data.init) r.data.init = tdbInit(r.manager);
  if (r.data.laptop && !r.data.laptop.first && r.manager) r.data.laptop.first = r.manager.split(/\s+/)[0];
  TDB.errs = await tdbCheck(r); TDB.msg = '';
  if (TDB.errs.length) { route(); return window.scrollTo(0, 0); }
  TDB.busy = true; route();
  const row = { id: r.id, subject: r.subject, kind: r.kind, level: r.level, title: r.title, manager: r.manager, manager_role: r.manager_role, status: r.status, position: r.position, on_laptop: !!r.on_laptop && r.kind === 'sql',
    data: JSON.parse(JSON.stringify(r.data)), updated_at: new Date().toISOString() };
  if (!row.on_laptop) row.data.laptop = r.data.laptop || null;
  const { error } = await SB.client.from('tasks').upsert(row);
  TDB.busy = false;
  if (error) { TDB.errs = [['', 'The task could not be saved: ' + error.message]]; route(); return; }
  TDB.view = 'list'; TDB.draft = null; TDB.errs = []; TDB.msg = `Saved "${row.title || row.id}" as ${row.status}.${row.status === 'live' ? ' Learners see it now.' : ''}`;
  await tdbFetch(); route(); window.scrollTo(0, 0);
}
async function tdbImport() {
  const have = new Set((TDB.rows || []).map(r => r.id)), rows = tdbBuiltIn().filter(b => !have.has(b.id)).map(b => ({ ...tdbClone(b), updated_at: new Date().toISOString() }));
  TDB.busy = true; route();
  const { error } = await SB.client.from('tasks').upsert(rows, { onConflict: 'id', ignoreDuplicates: true });
  TDB.busy = false; TDB.msg = error ? '' : `Copied ${rows.length} built-in tasks into the database.`;
  if (error) TDB.err = 'The tasks could not be copied: ' + error.message;
  await tdbFetch(); route();
}
function tdbOpen(id) {
  const x = tdbAll().find(y => y.r.id === id); if (!x) return;
  TDB.draft = tdbClone(x.r); TDB.isNew = false; TDB.view = 'form'; TDB.errs = []; TDB.msg = x.builtOnly ? 'This is the built-in task. Saving puts it in the database.' : ''; TDB.delAsk = false;
  const d = TDB.draft.data; d.hints = d.hints || []; d.lessons = d.lessons || []; d.skills = d.skills || []; d.tables = d.tables || [];
  route(); window.scrollTo(0, 0);
}
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act^="tdb-"]'); if (!b || !ACC.admin) return;
  const a = b.dataset.act;
  if (a === 'tdb-new') { TDB.draft = tdbBlank(TDB.subject || 'sql'); TDB.isNew = true; TDB.view = 'form'; TDB.errs = []; TDB.msg = ''; route(); return window.scrollTo(0, 0); }
  if (a === 'tdb-edit') return tdbOpen(b.dataset.id);
  if (a === 'tdb-back') { TDB.view = 'list'; TDB.draft = null; TDB.errs = []; TDB.msg = ''; route(); return window.scrollTo(0, 0); }
  if (a === 'tdb-reload') { TDB.rows = null; TDB.msg = ''; return route(); }
  if (a === 'tdb-import') return tdbImport();
  if (a === 'tdb-csv') return offerDownload('hristalic-tasks.csv', tdbCsv(), $('#tdb-out'));
  if (a === 'tdb-save') return tdbSave();
  if (a === 'tdb-delete') {
    if (!TDB.delAsk) { tdbCollect(); TDB.delAsk = true; return route(); }
    const { error } = await SB.client.from('tasks').delete().eq('id', TDB.draft.id);
    if (error) { TDB.errs = [['', 'The task could not be deleted: ' + error.message]]; return route(); }
    TDB.msg = `Deleted "${TDB.draft.title || TDB.draft.id}" from the database.${tdbBuiltIn().some(x => x.id === TDB.draft.id) ? ' The built-in copy is used again after a reload.' : ''}`;
    TDB.view = 'list'; TDB.draft = null; TDB.delAsk = false; TDB.rows = null; route(); return;
  }
  if (a === 'tdb-add-row' || a === 'tdb-del-row') {
    tdbCollect(); const d = TDB.draft.data, list = b.dataset.list, L = d.laptop;
    const arr = list === 'asks' ? L.asks : (d[list] = d[list] || []);
    if (a === 'tdb-del-row') arr.splice(+b.dataset.i, 1);
    else if (list === 'asks') { let n = arr.length + 1; while (arr.some(x => x.id === 'q' + n)) n++; arr.push({ id: 'q' + n, key: false, q: '', a: '' }); }
    else if (list === 'fields') arr.push({ id: 'a' + (arr.length + 1), label: '', a: '', tol: 0.01 });
    else if (list === 'lessons') arr.push(TRACKS[TDB.draft.subject].lessons[0].id);
    else arr.push('');
    route();
  }
});
document.addEventListener('change', e => {
  if (!ACC.admin) return;
  if (e.target.id === 'tdb-subject') { TDB.subject = e.target.value; route(); return; }
  const act = e.target.dataset && e.target.dataset.actChange; if (!act || !TDB.draft) return;
  const m = /^tf-lk-(\d+)$/.exec(e.target.id);
  tdbCollect();
  if (m) TDB.draft.data.lessons[+m[1]] = TRACKS[e.target.value].lessons[0].id;
  if (act === 'tdb-subject') { const k = e.target.value, keep = TDB.draft; TDB.draft = tdbBlank(k); for (const f of ['title', 'level', 'status', 'manager', 'manager_role']) TDB.draft[f] = keep[f]; Object.assign(TDB.draft.data, { brief: keep.data.brief, init: keep.data.init, time: keep.data.time, hints: keep.data.hints }); }
  const y = window.scrollY; route(); window.scrollTo(0, y);
});
document.addEventListener('input', e => { if (e.target.id === 'tdb-q') { TDB.q = e.target.value; clearTimeout(TDB.qt); TDB.qt = setTimeout(() => { route(); const q = $('#tdb-q'); if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); } }, 250); } });
