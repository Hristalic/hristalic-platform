/* Hristalic: Jobs (plan B.19). "Take the role": a short job interview places the learner before the workplace opens.
   For every Required subject of the role the hiring manager asks "Have you worked with it?".
   Yes → 10 random questions: 5 from its Basic test and 5 from its Advanced test (4 or 5 of the Basic ones right = ready; 4 or 5 of the Advanced ones right is noted as Advanced). No → skipped, with a note to learn it.
   Tasks that use a subject the learner does not know yet stay locked, as a goal: they open after the interview says yes,
   or after 2 stars in that subject's Basic test. Saved in the progress bundle: P.jobs[roleId].interview. */
const JOB_MANAGERS = { 'data-analyst': { name: 'Mira Vale', init: 'MV', role: 'Head of Analytics, Hristalic Corporation' } };
const jobOf = r => (P.jobs = P.jobs || {})[r.id] || (P.jobs[r.id] = {});
const interviewDone = r => !!(P.jobs && P.jobs[r.id] && P.jobs[r.id].interview);
const basicTestKey = k => { const t = TRACKS[k], lv = t && t.levels.find(x => x.tier === 'Basic'); return lv ? k + '-Basic' : null; };
function toolKnown(r, k) {
  if (!r.required.includes(k)) return true;
  const iv = P.jobs && P.jobs[r.id] && P.jobs[r.id].interview, key = basicTestKey(k);
  return !!(iv && iv.tools[k] && iv.tools[k].ok) || (key && (P.stars[key] || 0) >= 2);
}
/* Why a role task is locked, or '' when it is open. */
function taskLock(r, k) {
  if (isAdmin()) return '';
  if (!interviewDone(r)) return 'Take the job interview first';
  if (!toolKnown(r, k)) return `Learn the Basic level of ${TRACKS[k].name} to unlock (or earn 2 stars in its Basic test)`;
  return '';
}

function interviewCard(r, ri) {
  const iv = interviewDone(r) && P.jobs[r.id].interview, m = JOB_MANAGERS[r.id] || { name: 'The hiring manager', init: 'HR', role: 'Hristalic Corporation' };
  if (!iv) return `<div class="card stack" style="--tc:${r.color}">
  <div class="brief-head"><span class="avatar">${m.init}</span><div><b>${esc(m.name)}</b><div class="meta">${esc(m.role)}</div></div></div>
  <h3>Take the role: your job interview</h3>
  <p class="muted" style="margin:0">Before you start work, ${esc(m.name.split(' ')[0])} asks which tools you know. Say yes and answer 10 short questions (5 Basic, 5 Advanced), or say no and learn it first. It takes about 5 minutes and you can retake it any time.</p>
  <div class="row">${hasAccount() ? `<button class="btn" data-act="iv-start" data-r="${ri}">Start the interview</button>` : `<a class="btn" href="#account">Create a free account to start</a>`}</div>
</div>`;
  const rows = r.required.map(k => { const x = iv.tools[k] || {}, ok = toolKnown(r, k);
    return `<li><b>${esc(TRACKS[k].name)}</b>: ${ok ? `<span class="pill ok">Ready</span>${x.said === 'yes' ? ` <span class="small muted">${x.score} of ${x.max} in the interview${x.advanced ? ', strong at Advanced' : ''}</span>` : ' <span class="small muted">Basic test passed</span>'}` : `<span class="pill">To learn</span> <a href="#${k}-theory">Start with the Basic lessons →</a>`}</li>`; }).join('');
  return `<div class="card stack" style="--tc:${r.color}">
  <div class="row" style="justify-content:space-between"><b>Your job interview</b><span class="small muted">${esc(iv.date)}</span></div>
  <p class="small" style="margin:0">You start as <span class="pill">Junior</span> ${esc(r.name)}. Tasks that use a tool you still have to learn stay locked until you know it.</p>
  <ul class="small" style="margin:0">${rows}</ul>
  <div class="row"><a class="btn" href="#laptop">Go to your workplace →</a><button class="btn ghost" data-act="iv-start" data-r="${ri}">Retake the interview</button></div>
</div>`;
}

function viewInterview(r, s) {
  const m = JOB_MANAGERS[r.id] || { name: 'The hiring manager', init: 'HR', role: 'Hristalic Corporation' };
  const head = `<a class="link-btn" href="#role${s.r}" data-act="iv-quit" style="align-self:flex-start;text-decoration:none">✕ Leave the interview</a>
  <div class="brief-head"><span class="avatar">${m.init}</span><div><b>${esc(m.name)}</b><div class="meta">${esc(m.role)}</div></div></div>`;
  const tools = r.required;
  if (s.step === 'intro') return `<div class="stack" style="--tc:${r.color};max-width:620px">${head}
  <div class="card stack"><p style="margin:0">Hi, thanks for coming in! You applied for the <b>${esc(r.name)}</b> role. I'd like to know which tools you have worked with, so we can give you the right tasks from day one. For each tool, just tell me honestly. If you say yes, I'll ask 10 quick questions: 5 basic and 5 more advanced.</p>
  <div class="row"><button class="btn" data-act="iv-next">Let's start</button></div></div></div>`;
  if (s.step === 'done') {
    const known = tools.filter(k => s.tools[k] && s.tools[k].ok), learn = tools.filter(k => !known.includes(k));
    return `<div class="stack" style="--tc:${r.color};max-width:620px">${head}
  <div class="card stack"><p style="margin:0">Thank you! ${known.length === tools.length ? `You know everything this role needs to start. Welcome to the team as a <b>Junior ${esc(r.name)}</b>!` : `Welcome to the team as a <b>Junior ${esc(r.name)}</b>! ${known.length ? `You can start right away with tasks in ${known.map(k => esc(TRACKS[k].name)).join(' and ')}. ` : ''}Before you get tasks in ${learn.map(k => esc(TRACKS[k].name)).join(' and ')}, please go through the Basic lessons. I'll keep those tasks for you.`}</p>
  <ul class="small" style="margin:0">${tools.map(k => { const x = s.tools[k]; return `<li><b>${esc(TRACKS[k].name)}</b>: ${x.said === 'no' ? 'not yet, to learn' : `Basic ${x.basic} of ${x.basicMax}${x.advMax ? `, Advanced ${x.adv} of ${x.advMax}` : ''}${x.ok ? (x.advanced ? ', ready, strong at Advanced too' : ', ready') : ', review the Basic lessons'}`}</li>`; }).join('')}</ul>
  <div class="row"><button class="btn" data-act="iv-finish">See my role</button></div></div></div>`;
  }
  const k = tools[s.ti], t = TRACKS[k];
  if (s.step === 'ask') return `<div class="stack" style="--tc:${r.color};max-width:620px">${head}
  <span class="small muted">Tool ${s.ti + 1} of ${tools.length}</span>
  <div class="card stack"><p style="margin:0"><b>Have you worked with ${esc(t.name)}?</b></p><p class="small muted" style="margin:0">${strip(t.intro).slice(0, 160)}…</p>
  <div class="row"><button class="btn" data-act="iv-yes">Yes, I have</button><button class="btn ghost" data-act="iv-no">Not yet</button></div></div></div>`;
  const qq = s.qs[s.n], answered = s.res[s.n] !== undefined;
  return `<div class="stack" style="--tc:${r.color};max-width:620px">${head}
  <span class="small muted">${esc(t.name)} · Question ${s.n + 1} of ${s.qs.length} · ${qq.tier}</span>
  <div class="card q"><h3>${esc(qq.q).split('\n')[0]}</h3>
    <div class="opts">${s.ord[s.n].map(o => `<button class="opt ${answered ? (o === qq.a ? 'right' : o === s.pick ? 'wrong' : '') : ''}" data-act="iv-ans" data-o="${o}" ${answered ? 'disabled' : ''}>${esc(qq.o[o])}</button>`).join('')}</div>
    ${answered ? `<div class="msg ${s.res[s.n] ? 'ok' : 'bad'}">${s.res[s.n] ? 'Correct. ' : 'Not quite. '}${esc(qq.e)}</div><div class="row"><button class="btn" data-act="iv-qnext" autofocus>Next</button></div>` : ''}
  </div></div>`;
}

/* Interview actions. Returns true when it handled the click. */
function interviewAct(act, b) {
  if (!act.startsWith('iv-')) return false;
  if (act === 'iv-start') { go({ type: 'interview', r: +b.dataset.r, step: 'intro', ti: 0, tools: {} }); return true; }
  const s = view.sub; if (!s || s.type !== 'interview') return true;
  const r = ROLES[s.r], tools = r.required;
  const nextTool = () => { s.ti++; s.step = s.ti < tools.length ? 'ask' : 'done'; };
  if (act === 'iv-quit') { view.sub = null; return true; }
  if (act === 'iv-next') s.step = 'ask';
  if (act === 'iv-no') { s.tools[tools[s.ti]] = { said: 'no', ok: false }; nextTool(); }
  if (act === 'iv-yes') { const T = TRACKS[tools[s.ti]], pick = tier => { const lv = T.levels.find(x => x.tier === tier), pool = lv ? lv.qs : []; return shuffle(pool.length).slice(0, 5).map(i => ({ ...pool[i], tier })); };
    s.qs = [...pick('Basic'), ...pick('Advanced')]; s.ord = s.qs.map(q => shuffle(q.o.length)); s.res = []; s.n = 0; s.pick = null; s.step = 'quiz';
    if (!s.qs.length) { s.tools[tools[s.ti]] = { said: 'yes', score: 0, max: 0, ok: true }; nextTool(); } }
  if (act === 'iv-ans') { const o = +b.dataset.o; s.pick = o; s.res[s.n] = o === s.qs[s.n].a; }
  if (act === 'iv-qnext') { s.n++; s.pick = null;
    if (s.n >= s.qs.length) { const cnt = tier => { const ix = s.qs.map((q, i) => q.tier === tier ? i : -1).filter(i => i >= 0); return [ix.filter(i => s.res[i]).length, ix.length]; };
      const [b, bn] = cnt('Basic'), [a, an] = cnt('Advanced');
      s.tools[tools[s.ti]] = { said: 'yes', score: b + a, max: bn + an, basic: b, basicMax: bn, adv: a, advMax: an, ok: bn ? b >= Math.ceil(bn * 0.8) : true, advanced: an ? a >= Math.ceil(an * 0.8) : false }; nextTool(); } }
  if (act === 'iv-finish') { jobOf(r).interview = { date: new Date().toISOString().slice(0, 10), tools: s.tools }; save(); view.sub = null; }
  route(); window.scrollTo(0, 0); return true;
}

/* ---------- Workplace tasks (plan B.19, B.20) ----------
   "Start task" on a role page sends the task as a mail to the work laptop. Tasks built for the laptop (LT_TASKS) use their
   own mail, chat and QC. Every other task arrives as a mail with the full brief, the deadline, the clue lessons and,
   for Junior tasks, the manager's tips; "Open the work file" opens it on the subject's Practice page.
   At most JOB_MAX_OPEN tasks can be in progress at once. Saved in P.jobs[<role id>].taken[<task id>] = { at, due }. */
const JOB_MAX_OPEN = 5;
const JOB_DAYS = { Junior: 2, Mid: 3, Senior: 5 };
const jobTaken = r => { const j = jobOf(r); return j.taken || (j.taken = {}); };
const isLtTask = id => typeof ltTask === 'function' && !!ltTask(id);
/* All tasks in progress: role tasks taken and not solved, plus laptop tasks not complete. */
function jobOpenIds() {
  const ids = new Set();
  for (const r of ROLES) if (r.id && P.jobs && P.jobs[r.id]) for (const id in P.jobs[r.id].taken || {}) if (!P.tasks[id] && !isLtTask(id)) ids.add(id);
  const lt = (P.laptop && P.laptop.tasks) || {};
  for (const id in lt) if (lt[id].status !== 'done') ids.add(id);
  return [...ids];
}
const jobIsOpen = id => jobOpenIds().includes(id);
function jobDue(level) {
  const d = new Date(); let n = JOB_DAYS[level] || 2;
  while (n > 0) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) n--; }
  return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()] + ' 17:00';
}
/* What the Start button on a role task card shows: '' (no button), or [label, disabled note]. */
function jobStartState(id) {
  if (P.tasks[id]) return ['Review task', ''];
  if (jobIsOpen(id)) return ['Continue task', ''];
  if (!isAdmin() && jobOpenIds().length >= JOB_MAX_OPEN) return ['', `You have ${JOB_MAX_OPEN} tasks in progress. Finish one before you start another.`];
  return ['Start task', ''];
}
function jobStart(ri, k, i) {
  const r = ROLES[ri], tk = TRACKS[k].tasks[i]; if (!r || !tk || !hasAccount()) return;
  if (taskLock(r, k) && !P.tasks[tk.id]) return;
  const [label] = jobStartState(tk.id); if (!label) return;
  const s = ltS(); s.on = true; s.arrived = s.arrived || {};
  if (isLtTask(tk.id)) { s.arrived[tk.id] = 1; LT.mail = 'in-' + tk.id; }
  else { const tk0 = jobTaken(r); if (!tk0[tk.id]) tk0[tk.id] = { at: ltNow().slice(4), due: jobDue(tk.level || 'Junior') }; LT.mail = 'job-' + tk.id; }
  s.read[LT.mail] = 1; LT.app = 'mail'; LT.folder = 'in'; LT.taskOpen = null; save();
  location.hash = 'laptop';
}
/* Mails for role tasks that are not laptop tasks. */
function jobMails() {
  const out = [];
  for (const r of ROLES) {
    const taken = (P.jobs && r.id && P.jobs[r.id] && P.jobs[r.id].taken) || {};
    for (const id in taken) {
      if (isLtTask(id)) continue;
      const ref = taskRef(id); if (!ref) continue;
      const [k, i] = ref, tk = TRACKS[k].tasks[i], x = taken[id];
      const t = { id, k, i, job: true, from: tk.from, first: String(tk.from).split(' ')[0], role: tk.role, init: tk.init, color: TRACKS[k].color, title: tk.title, due: x.due, level: tk.level || 'Junior' };
      out.push({ id: 'job-' + id, t, from: tk.from, time: x.at, subj: tk.title, prev: strip(tk.brief).replace(/\s+/g, ' ').trim() });
      if (P.tasks[id]) {
        if (!x.done) x.done = ltNow().slice(4);
        out.push({ id: 'jobres-' + id, t, sent: true, time: x.done || '', subj: 'Re: ' + tk.title, prev: 'Here is the result…' });
        out.push({ id: 'jobok-' + id, t, from: tk.from, time: x.done || '', subj: 'Re: ' + tk.title, prev: 'Thank you, this is what I needed.' });
      }
    }
  }
  return out;
}
function jobMailBody(m, head) {
  const t = m.t, tk = TRACKS[t.k].tasks[t.i], solved = P.tasks[t.id];
  if (m.id.startsWith('job-')) return head(esc(t.from), `${esc(t.role)} · ${m.time}`) + `<p>Hi!</p>${/<p/.test(tk.brief) ? tk.brief : `<p>${tk.brief}</p>`}
    <p><b>Due:</b> ${esc(t.due)} · <b>Level:</b> ${esc(t.level)}</p>
    ${t.level === 'Junior' && tk.hints && tk.hints.length ? `<p><b>Some tips from me:</b></p><ul>${tk.hints.map(h => `<li>${esc(h)}</li>`).join('')}</ul>` : ''}
    ${helpLinks(t.id, t.level === 'Junior' ? 'Lessons that help' : 'Clues: lessons that help')}
    <p>Thanks!<br>${esc(t.first)}</p>
    <div class="lt-mact">${solved ? '<span class="lpill ok">✓ Done</span>' : '<span class="lpill">In progress</span>'}<button class="lbtn" data-act="open-task" data-k="${t.k}" data-i="${t.i}">${solved ? 'Review my work' : 'Open the work file →'}</button></div>`;
  if (m.id.startsWith('jobres-')) return head('To: ' + esc(t.from), m.time || 'sent') + `<p>Hi ${esc(t.first)},</p><p>Here is the result you asked for. I checked it before sending.</p><p>Best regards</p>`;
  if (m.id.startsWith('jobok-')) return head(esc(t.from), `${esc(t.role)} · ${m.time}`) + `<p>Thank you, this is exactly what I needed. Great work!</p><p>${esc(t.first)}</p><div class="lt-mact"><span class="lpill ok">✓ Task approved</span></div>`;
  return '';
}
function jobAct(act, b) {
  if (act !== 'job-start') return false;
  jobStart(+b.dataset.r, b.dataset.k, +b.dataset.i); return true;
}
