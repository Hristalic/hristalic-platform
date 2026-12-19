/* Hristalic: the learner progress table and the owner's progress numbers.
   Every try at a lesson quiz, level test, logic question, practice task, work laptop task or drill is saved
   as one row per learner per item in the Supabase table "learner_progress" (the kind of item is in item_type).
   This sits next to the existing per-person progress bundle (table "progress"), which still drives what
   learners see. This table is for counting: who finished what, and which items people fail most.
   Only logged-in learners on the public site write rows. Table setup: docs/learner-progress.sql. */
const LP = { queue: [], busy: false, off: false };
const LP_QKEY = 'hristalic-lp-queue';
const LP_TYPES = { lesson: 'Lesson quiz', level_test: 'Level test', logic: 'Logic question', task: 'Practice task', laptop_task: 'Work laptop task', drill: 'Drill' };
try { LP.queue = JSON.parse(localStorage.getItem(LP_QKEY)) || []; } catch (e) { LP.queue = []; }

/* One try at an item. passed: true or false. Never blocks the page; a failed save waits in this browser
   and is sent with the next try or the next login. */
function lpRecord(type, item, subject, level, passed, score, max, details) {
  if (!sbOn() || !SB.user || !item) return;
  LP.queue.push({ u: SB.user.id, a: { p_type: type, p_item: String(item), p_subject: subject || '', p_level: level || '', p_passed: !!passed,
    p_score: score === undefined || score === null || isNaN(score) ? null : +score, p_max: max === undefined || max === null ? null : +max, p_details: details || {} } });
  if (LP.queue.length > 200) LP.queue = LP.queue.slice(-200);
  lpFlush();
}
async function lpFlush() {
  if (LP.busy || LP.off || !sbOn() || !SB.user) return;
  LP.busy = true;
  try {
    while (LP.queue.length) {
      const x = LP.queue[0];
      if (x.u !== SB.user.id) { LP.queue.shift(); continue; }   // tries from another account on this browser are dropped
      const { error } = await withTimeout(SB.client.rpc('record_progress', x.a), 10000);
      if (error) { if (error.code === 'PGRST202' || error.code === '42P01') LP.off = true; break; }   // table not set up yet: stop quietly
      LP.queue.shift();
    }
  } catch (e) {}
  try { localStorage.setItem(LP_QKEY, JSON.stringify(LP.queue)); } catch (e) {}
  LP.busy = false;
}

/* Small helpers that know where each kind of item lives. */
const lpLessonOf = id => { for (const k in TRACKS) { const l = TRACKS[k].lessons.find(x => x.id === id); if (l) return [k, l]; } return [null, null]; };
const lpTaskOf = id => { for (const k in TRACKS) { const x = TRACKS[k].tasks.find(t => t && t.id === id); if (x) return [k, x]; } return [null, null]; };
function lpTitle(type, id, subject) {
  const t = TRACKS[subject];
  if (type === 'lesson') { const [, l] = lpLessonOf(id); return l ? l.title : id; }
  if (type === 'level_test') { const lv = String(id).split('-').pop(); return /^\d+$/.test(lv) ? `Topic test ${+lv + 1}` : lv + ' test'; }
  if (type === 'logic') { const i = +String(id).split('-').pop(); const q = t && t.logic[i]; return q ? String(q.s || q.q || id).replace(/<[^>]+>/g, '').replace(/^"|"$/g, '') : id; }
  if (type === 'task' || type === 'laptop_task') { const [, x] = lpTaskOf(id); return x && x.title ? x.title : id; }
  if (type === 'drill') { const d = typeof DRILLS !== 'undefined' && DRILLS.find(x => x.id === id); return d ? String(d.q || d.title || id).replace(/<[^>]+>/g, '') : id; }
  return id;
}

/* The first time someone logs in on this browser after this table exists, what they already finished
   (saved in their progress bundle) is copied in once. Rows that exist already are left as they are. */
async function lpBackfill() {
  if (!sbOn() || !SB.user || LP.off) return;
  const flag = 'hristalic-lp-bf-' + SB.user.id;
  try { if (localStorage.getItem(flag)) return; } catch (e) {}
  const rows = [], when = d => d ? new Date(d + 'T12:00:00Z').toISOString() : null, add = r => rows.push(Object.assign({ status: 'passed', attempts: 1, fails_before_pass: 0, details: { from: 'earlier progress' } }, r));
  for (const id in P.quiz || {}) {
    const q = P.quiz[id], [k, l] = lpLessonOf(id); if (!k || !q || !q.last_try) continue;
    const passed = !!q.first_pass, fb = q.tries_before_pass || 0;
    add({ item_type: 'lesson', item_id: id, subject: k, level: l.tier || null, status: passed ? 'passed' : 'failed', attempts: fb + (passed ? 1 : 0) + (q.tries_after_pass || 0) || 1, fails_before_pass: fb,
      first_passed_at: when(q.first_pass), last_attempt_at: when(q.last_try) || new Date().toISOString(), first_attempt_at: when(q.first_pass || q.last_try) || new Date().toISOString() });
  }
  for (const key in P.stars || {}) {
    const st = P.stars[key], i = key.lastIndexOf('-'), k = key.slice(0, i), t = TRACKS[k]; if (!t || !st) continue;
    add({ item_type: 'level_test', item_id: key, subject: k, level: key.slice(i + 1), details: { stars: st, from: 'earlier progress' } });
  }
  for (const key in P.logic || {}) { const k = key.slice(0, key.lastIndexOf('-')); if (TRACKS[k] && P.logic[key]) add({ item_type: 'logic', item_id: key, subject: k }); }
  for (const id in P.tasks || {}) { const [k, x] = lpTaskOf(id); if (k && P.tasks[id]) add({ item_type: 'task', item_id: id, subject: k, level: x.level || 'Junior' }); }
  for (const id in P.drills || {}) if (P.drills[id]) add({ item_type: 'drill', item_id: id, subject: 'sql' });
  const lt = (P.laptop && P.laptop.tasks) || {};
  for (const id in lt) { if (!['ready', 'done'].includes(lt[id].status)) continue; const [k, x] = lpTaskOf(id); add({ item_type: 'laptop_task', item_id: id, subject: k || 'sql', level: (x && x.level) || 'Junior', details: { sent: lt[id].status === 'done', from: 'earlier progress' } }); }
  try {
    for (let i = 0; i < rows.length; i += 200) {
      const { error } = await withTimeout(SB.client.from('learner_progress').upsert(rows.slice(i, i + 200), { onConflict: 'user_id,item_type,item_id', ignoreDuplicates: true }), 15000);
      if (error) { if (error.code === '42P01' || error.code === 'PGRST205') LP.off = true; return; }
    }
    localStorage.setItem(flag, '1');
  } catch (e) {}
}
/* "Reset my progress" also clears this learner's rows. */
async function lpReset() {
  if (!sbOn() || !SB.user) return;
  LP.queue = LP.queue.filter(x => x.u !== SB.user.id);
  try { localStorage.setItem(LP_QKEY, JSON.stringify(LP.queue)); } catch (e) {}
  try { await SB.client.from('learner_progress').delete().eq('user_id', SB.user.id); } catch (e) {}
}
/* For "Download my data". */
async function lpMyRows() {
  if (!sbOn() || !SB.user) return [];
  try { const { data, error } = await withTimeout(SB.client.from('learner_progress').select('*').eq('user_id', SB.user.id), 10000); return error ? [] : data || []; } catch (e) { return []; }
}

/* ---------------- The owner's page: Admin → Learner progress ---------------- */
const LPA = { items: null, levels: null, err: '', loading: false, subject: '', type: '', sort: 'fail' };
async function lpaLoad() {
  if (LPA.loading) return; LPA.loading = true; LPA.err = '';
  try {
    const [a, b] = await withTimeout(Promise.all([SB.client.from('progress_by_item').select('*'), SB.client.from('progress_by_level').select('*')]), 15000);
    if (a.error || b.error) { const e = a.error || b.error; LPA.err = e.code === '42P01' || e.code === 'PGRST205' ? 'missing' : e.message; LPA.items = []; LPA.levels = []; }
    else { LPA.items = a.data || []; LPA.levels = b.data || []; }
  } catch (e) { LPA.err = 'The numbers could not be loaded. Press Refresh to try again.'; LPA.items = []; LPA.levels = []; }
  LPA.loading = false; if ((location.hash || '').slice(1) === 'admin') route();
}
const admTabs = () => `<div class="row" role="tablist" aria-label="Admin pages" style="gap:6px">${[['tasks', 'Tasks'], ['progress', 'Learner progress'], ['values', 'New values']].map(([v, n]) => `<button class="btn${ADM.tab === v ? '' : ' ghost'}" role="tab" aria-selected="${ADM.tab === v}" data-act="adm-tab" data-v="${v}">${n}</button>`).join('')}</div>`;
/* Per subject and level: lessons in that level, learners who started it, and learners who passed all its lessons. */
function lpaLevelRows() {
  const out = [], by = {};
  for (const r of LPA.levels || []) if (r.item_type === 'lesson') { const key = r.subject + '|' + r.level; (by[key] = by[key] || []).push(r); }
  for (const k in TRACKS) {
    if (LPA.subject && k !== LPA.subject) continue;
    const core = TRACKS[k].lessons.filter(l => !isBonus(l)), tiers = [...new Set(core.map(l => l.tier || ''))];
    for (const tier of tiers) {
      const n = core.filter(l => (l.tier || '') === tier).length, rs = by[k + '|' + tier] || [];
      if (!rs.length) continue;
      out.push({ subject: k, level: tier || 'All lessons', n, started: rs.length, finished: rs.filter(r => r.passed >= n).length });
    }
  }
  return out;
}
function viewProgressAdmin() {
  if (LPA.items === null) { lpaLoad(); return `<div class="stack">${admTabs()}<h1>Admin: learner progress</h1><p class="lede">Loading the numbers…</p></div>`; }
  if (LPA.err === 'missing') return `<div class="stack">${admTabs()}<h1>Admin: learner progress</h1><div class="msg info">The progress table is not set up in Supabase yet. Open Supabase → <b>SQL Editor</b>, paste the script <b>docs/learner-progress.sql</b> from the GitHub repository and press <b>Run</b>. Then press Refresh.</div><div class="row"><button class="btn ghost" data-act="lpa-reload">Refresh</button></div></div>`;
  const users = new Set((LPA.levels || []).map(r => r.user_id)), week = Date.now() - 7 * 864e5;
  const active = new Set((LPA.levels || []).filter(r => new Date(r.last_activity).getTime() >= week).map(r => r.user_id));
  const items = (LPA.items || []).filter(r => (!LPA.subject || r.subject === LPA.subject) && (!LPA.type || r.item_type === LPA.type));
  const rate = r => r.learners ? Math.round(100 * r.passed / r.learners) : 0;
  const sorts = { fail: (a, b) => b.not_passed - a.not_passed || b.fails_before_pass - a.fails_before_pass, rate: (a, b) => rate(a) - rate(b) || b.learners - a.learners, popular: (a, b) => b.learners - a.learners, recent: (a, b) => String(b.last_activity).localeCompare(String(a.last_activity)) };
  items.sort(sorts[LPA.sort] || sorts.fail);
  const subj = `<label for="lpa-subject"><b>Subject</b> <select class="numans" id="lpa-subject"><option value="">All subjects</option>${Object.keys(TRACKS).map(k => `<option value="${k}" ${k === LPA.subject ? 'selected' : ''}>${esc(TRACKS[k].name)}</option>`).join('')}</select></label>`;
  const type = `<label for="lpa-type"><b>Type</b> <select class="numans" id="lpa-type"><option value="">All types</option>${Object.keys(LP_TYPES).map(k => `<option value="${k}" ${k === LPA.type ? 'selected' : ''}>${LP_TYPES[k]}</option>`).join('')}</select></label>`;
  const sort = `<label for="lpa-sort"><b>Sort</b> <select class="numans" id="lpa-sort">${[['fail', 'Most not passed first'], ['rate', 'Lowest pass rate first'], ['popular', 'Most learners first'], ['recent', 'Latest activity first']].map(([v, n]) => `<option value="${v}" ${v === LPA.sort ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`;
  const day = d => d ? String(d).slice(0, 10) : '';
  const rows = items.map(r => [esc(LP_TYPES[r.item_type] || r.item_type), esc(TRACKS[r.subject] ? TRACKS[r.subject].name : r.subject), esc(lpTitle(r.item_type, r.item_id, r.subject)), esc(r.level || ''), String(r.learners), String(r.passed), String(r.not_passed), rate(r) + '%', String(r.fails_before_pass), String(r.avg_attempts), day(r.last_activity)]);
  const lv = lpaLevelRows().map(r => [esc(TRACKS[r.subject].name), esc(r.level), String(r.n), String(r.started), String(r.finished)]);
  return `<div class="stack">${admTabs()}<h1>Admin: learner progress</h1>
  <p class="lede">Every try at a lesson quiz, level test, logic question, practice task, work laptop task or drill by logged-in learners. Only you can see this page.</p>
  ${LPA.err ? `<div class="msg bad">${esc(LPA.err)}</div>` : ''}
  <div class="row" style="gap:10px"><div class="card"><b style="font-size:1.6em">${users.size}</b><div class="small muted">learners with any activity</div></div><div class="card"><b style="font-size:1.6em">${active.size}</b><div class="small muted">active in the last 7 days</div></div><div class="card"><b style="font-size:1.6em">${(LPA.items || []).reduce((s, r) => s + r.passed, 0)}</b><div class="small muted">items passed in total</div></div></div>
  <div class="row" style="gap:10px;align-items:flex-end">${subj}${type}${sort}<button class="btn ghost" data-act="lpa-csv">Download (CSV)</button><button class="btn ghost" data-act="lpa-reload">Refresh</button></div><div id="lpa-out" aria-live="polite"></div>
  <h2 style="margin:0">Finished a level</h2>
  <p class="small muted" style="margin:0">Lessons count as finished when the learner passed the lesson quiz. Bonus lessons are left out.</p>
  ${lv.length ? admTable(['Subject', 'Level', 'Lessons in level', 'Learners who started', 'Learners who passed all'], lv) : '<div class="msg info">No lesson quizzes taken yet.</div>'}
  <h2 style="margin:0">Each lesson, test and task</h2>
  <p class="small muted" style="margin:0"><b>Not passed</b> = tried but not passed yet. <b>Failed tries</b> = wrong tries before passing, by all learners together.</p>
  ${rows.length ? admTable(['Type', 'Subject', 'Item', 'Level', 'Learners', 'Passed', 'Not passed', 'Pass rate', 'Failed tries', 'Avg tries', 'Last try'], rows) : '<div class="msg info">No activity yet.</div>'}</div>`;
}
function lpaCsv() {
  const cols = ['item_type', 'subject', 'item_id', 'item', 'level', 'learners', 'passed', 'not_passed', 'fails_before_pass', 'avg_attempts', 'last_activity'];
  const out = [cols.join(',')];
  for (const r of LPA.items || []) out.push(cols.map(c => c === 'item' ? lpTitle(r.item_type, r.item_id, r.subject) : r[c] === null || r[c] === undefined ? '' : r[c]).map(csvCell).join(','));
  return '\ufeff' + out.join('\r\n') + '\r\n';
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act^="lpa-"],[data-act="adm-tab"]'); if (!b || !ACC.admin) return;
  const act = b.dataset.act;
  if (act === 'adm-tab') { ADM.tab = b.dataset.v; if (ADM.tab === 'progress') LPA.items = null; if (ADM.tab === 'values') REFA.rows = null; route(); return; }
  if (act === 'lpa-reload') { LPA.items = null; route(); return; }
  if (act === 'lpa-csv') offerDownload(`hristalic-learner-progress-${new Date().toISOString().slice(0, 10)}.csv`, lpaCsv(), $('#lpa-out'));
});
document.addEventListener('change', e => {
  if (!ACC.admin) return;
  const f = { 'lpa-subject': 'subject', 'lpa-type': 'type', 'lpa-sort': 'sort' }[e.target.id];
  if (f) { LPA[f] = e.target.value; route(); }
});
