/* Hristalic: Jobs (plan B.19). "Take the role": a short job interview places the learner before the workplace opens.
   For every Required subject of the role the hiring manager asks "Have you worked with it?".
   Yes → 10 random questions: 5 from its Basic test and 5 from its Advanced test (4 or 5 of the Basic ones right = ready; 4 or 5 of the Advanced ones right is noted as Advanced). No → skipped, with a note to learn it.
   Tasks that use a subject the learner does not know yet stay locked, as a goal: they open after the interview says yes,
   or after 2 stars in that subject's Basic test. Saved in the progress bundle: P.jobs[roleId].interview. */
const JOB_MANAGERS = { 'data-analyst': { name: 'Mira Vale', init: 'MV', role: 'Head of Analytics', img: 'mira' } };
/* A manager's face: her portrait (img/<img>-<mood>.webp, .jpg fallback) or, without one, her initials. */
function mgrFace(m, mood, size) {
  size = size || 34;
  if (!m.img) return `<span class="avatar">${esc(m.init)}</span>`;
  const f = `img/${m.img}-${mood || 'neutral'}`;
  return `<picture class="mgr-face" style="width:${size}px;height:${size}px"><source srcset="${f}.webp" type="image/webp"><img src="${f}.jpg" alt="${esc(m.name)}" width="${size}" height="${size}"></picture>`;
}
const jobOf = r => { const j = (P.jobs = P.jobs || {})[r.id]; if (j) { jobXpScale(j); return j; } return (P.jobs[r.id] = { xp10: 1 }); };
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
  const iv = interviewDone(r) && P.jobs[r.id].interview, m = JOB_MANAGERS[r.id] || { name: 'The hiring manager', init: 'HR', role: 'Hiring' };
  if (!iv) return `<div class="card stack" style="--tc:${r.color}">
  <div class="brief-head">${mgrFace(m, 'neutral', 56)}<div><b>${esc(m.name)}</b><div class="meta">${esc(m.role)}${m.img ? ` · ${esc(LT_CO)}` : ''}</div></div></div>
  <h3>Take the role: your job interview</h3>
  <p class="muted" style="margin:0">Before you start work, ${esc(m.name.split(' ')[0])} asks which tools you know. Say yes and answer 10 short questions (5 Basic, 5 Advanced), or say no and learn it first. It takes about 5 minutes and you can retake it any time.</p>
  <div class="row">${hasAccount() ? `<button class="btn" data-act="iv-start" data-r="${ri}">Start the interview</button>` : `<a class="btn" href="#account">Create a free account to start</a>`}</div>
</div>`;
  const rows = r.required.map(k => { const x = iv.tools[k] || {}, ok = toolKnown(r, k);
    return `<li><b>${esc(TRACKS[k].name)}</b>: ${ok ? `<span class="pill ok">Ready</span>${x.said === 'yes' ? ` <span class="small muted">${x.score} of ${x.max} in the interview${x.advanced ? ', strong at Advanced' : ''}</span>` : ' <span class="small muted">Basic test passed</span>'}` : `<span class="pill">To learn</span> <a href="#${k}-theory">Start with the Basic lessons →</a>`}</li>`; }).join('');
  return `<div class="card stack" style="--tc:${r.color}">
  <div class="row" style="justify-content:space-between"><b>Your job interview</b><span class="small muted">${esc(iv.date)}</span></div>
  <p class="small" style="margin:0">You start as <span class="pill">Junior · New</span> ${esc(r.name)}. Tasks that use a tool you still have to learn stay locked until you know it.</p>
  <ul class="small" style="margin:0">${rows}</ul>
  <div class="row"><a class="btn" href="#laptop">Go to your workplace →</a><button class="btn ghost" data-act="iv-start" data-r="${ri}">Retake the interview</button></div>
</div>`;
}

function viewInterview(r, s) {
  const m = JOB_MANAGERS[r.id] || { name: 'The hiring manager', init: 'HR', role: 'Hiring' };
  const leave = `<a class="link-btn" href="#role${s.r}" data-act="iv-quit" style="align-self:flex-start;text-decoration:none">✕ Leave the interview</a>`;
  const head = `${leave}
  <div class="brief-head">${mgrFace(m, s.step === 'done' ? 'happy' : 'neutral', 44)}<div><b>${esc(m.name)}</b><div class="meta">${esc(m.role)}</div></div></div>`;
  const tools = r.required;
  if (s.step === 'intro') return `<div class="stack" style="--tc:${r.color};max-width:620px">${leave}${jobTip(['interview'])}
  ${mgrIntro(r, m)}</div>`;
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
  if (act === 'iv-quit') { go(null); return true; }  // re-render: the link's hash is the same page, so no hashchange fires
  if (act === 'iv-next') s.step = 'ask';
  if (act === 'iv-no') { s.tools[tools[s.ti]] = { said: 'no', ok: false }; nextTool(); }
  if (act === 'iv-yes') { const T = TRACKS[tools[s.ti]], pick = tier => { const lv = T.levels.find(x => x.tier === tier); return testDraw(lv ? lv.qs : [], 5).map(q => ({ ...q, tier })); };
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
const JOB_DAYS = { Junior: 2, Mid: 3, Challenge: 5 };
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
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') + ' 17:00';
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
  const tk0 = jobTaken(r); if (!tk0[tk.id]) { tk0[tk.id] = jobNewAttempt(tk, 1); jobPush(r, tk.id); }
  if (isLtTask(tk.id)) { s.arrived[tk.id] = 1; LT.mail = 'in-' + tk.id; } else LT.mail = 'job-' + tk.id;
  if (!isLtTask(tk.id) && !guideSeen().mail) { guideSeen().mail = 1; LT.tip = JOB_TIPS.find(x => x[0] === 'mail')[2]; }  // Ada's tip for the first task mail (plan B.27)
  s.read[LT.mail] = 1; LT.app = 'mail'; LT.folder = 'in'; LT.taskOpen = null; save();
  if (location.hash === '#laptop' && typeof ltRender === 'function') ltRender(); else location.hash = 'laptop';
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
  if (m.id.startsWith('offer-')) return jobOfferBody(m, head);
  const t = m.t, tk = TRACKS[t.k].tasks[t.i], solved = P.tasks[t.id], sheetTask = t.k === 'excel' && typeof tk.expect === 'number', sh = (jobRec(t.id)[1] || {}).sheet;
  if (m.id.startsWith('job-')) return head(esc(t.from), `${esc(t.role)} · ${m.time}`) + `<p>Hi!</p>${/<p/.test(tk.brief) ? tk.brief : `<p>${tk.brief}</p>`}
    <p><b>Due:</b> ${esc(t.due)} · <b>Level:</b> ${esc(levelName(t.level))}</p>
    ${t.level === 'Junior' && tk.hints && tk.hints.length ? `<p><b>Some tips from me:</b></p><ul>${tk.hints.map(h => `<li>${esc(h)}</li>`).join('')}</ul>` : ''}
    ${helpLinks(t.id, t.level === 'Junior' ? 'Lessons that help' : 'Clues: lessons that help')}
    <p>Thanks!<br>${esc(t.first)}</p>
    ${sheetTask ? `<div class="lt-attach">📎 orders_october.xlsx · the company data <button class="lbtn sm ${solved ? 'ghost' : 'gold'}" data-a="sh-att" data-k="${t.id}">Open in Spellsheet</button></div>` : ''}
    <div class="lt-mact">${solved ? '<span class="lpill ok">✓ Done</span>' : '<span class="lpill">In progress</span>'}<button class="lbtn ${sheetTask ? 'ghost' : ''}" data-act="open-task" data-k="${t.k}" data-i="${t.i}">${solved ? 'Review my work' : sheetTask ? 'Or answer on the Practice page' : 'Open the work file →'}</button></div>`;
  if (m.id.startsWith('jobres-')) return head('To: ' + esc(t.from), m.time || 'sent') + `<p>Hi ${esc(t.first)},</p><p>Here is the result you asked for. I checked it before sending.</p><p>Best regards</p>${sh ? `<div class="lt-attach">📎 ${esc(sh.book)}.xlsx · answer in ${esc(sh.cell)}</div><pre class="code">${esc(sh.formula)}</pre>` : ''}`;
  if (m.id.startsWith('jobok-')) return head(esc(t.from), `${esc(t.role)} · ${m.time}`) + `<p>Thank you, this is exactly what I needed. Great work!</p><p>${esc(t.first)}</p><div class="lt-mact"><span class="lpill ok">✓ Task approved</span></div>${jobFeedbackCard(t.id)}`;
  return '';
}
function jobAct(act, b) {
  if (guideAct(act, b) || jobAct2(act, b)) return true;
  if (act !== 'job-start') return false;
  jobStart(+b.dataset.r, b.dataset.k, +b.dataset.i); return true;
}

/* ---------- Tracking, XP, job level, feedback, recurring tasks (plan B.20, B.21) ----------
   Each started role task keeps one attempt record in P.jobs[<role id>].taken[<task id>]:
   { at, due, takenAt, dueAt, repeat, secs (active time, only while the task is open and the page is visible), tries,
     hints, done, doneAt, xp, onTime, fb: { clarity, difficulty, comment } }. A copy goes to Supabase task_attempts. */
const JOB_XP = { Junior: 10, Mid: 25, Challenge: 40 };
const JOB_XP_REPEAT = { Junior: 5, Mid: 10, Challenge: 20 };  // a repeat of a recurring task: fixed whole numbers (Hristina 2026-12-19)  // Hristina 2026-12-19: all XP numbers split by 10
/* Job levels (Hristina 2026-12-19): five steps, no Senior on the platform. About 10, 15, 25 and 35 tasks per step,
   so each step takes more work than the last; the Mid steps also need Mid tasks done (Mid and Challenge tasks both
   count). After the top level, about 50 more tasks earn the "Role mastered" badge. [name, XP needed, Mid tasks done] */
const JOB_LEVELS = [['Junior · New', 0, 0], ['Junior · Experienced', 100, 0], ['Mid · Starter', 250, 3], ['Mid · Experienced', 900, 15], ['Mid · Progressive', 1800, 30]];
const JOB_MASTER = [3000, 80];
let JOB_INFO_OPEN = false, JOB_INFO_TAB = 'xp';  // the ⓘ pop-up next to "Your job level" and its tab
/* The ⓘ panel: what each task pays and what each level needs. */
function jobXpInfo(r, lv) {
  const mid = jobMidDone(r), cur = JOB_LEVELS.findIndex(l => l[0] === lv);
  const tab = (k, l) => `<button class="btn ${JOB_INFO_TAB === k ? '' : 'ghost'} sm" role="tab" aria-selected="${JOB_INFO_TAB === k}" data-act="job-xptab" data-v="${k}" style="padding:4px 10px">${l}</button>`;
  const xp = `<ul class="small" style="margin:0 0 6px">
    <li>Junior task: <b>${JOB_XP.Junior} XP</b> (repeat ${JOB_XP_REPEAT.Junior})</li>
    <li>Mid task: <b>${JOB_XP.Mid} XP</b> (repeat ${JOB_XP_REPEAT.Mid})</li>
    <li>Mid · Challenge task: <b>${JOB_XP.Challenge} XP</b> (repeat ${JOB_XP_REPEAT.Challenge})</li>
  </ul>
  <span class="small muted">A repeat is a recurring task (same request, new period) done again. XP comes only from tasks.</span>
  <b style="display:block;margin-top:8px">What each level needs</b>
  <ul class="small" style="margin:6px 0">
    ${JOB_LEVELS.map((l, n) => `<li${n === cur ? ' style="font-weight:600"' : ''}>${esc(l[0])}: ${n === 0 ? 'start, after the job interview' : `${l[1].toLocaleString('en')} XP${l[2] ? ` + ${l[2]} Mid tasks done` : ''}`}${n === cur ? ' · you are here' : n < cur ? ' ✓' : ''}</li>`).join('')}
    <li>🏅 Role mastered badge: ${JOB_MASTER[0].toLocaleString('en')} XP + ${JOB_MASTER[1]} Mid tasks done</li>
  </ul>
  <span class="small muted">Mid and Mid · Challenge tasks both count as Mid tasks (you have ${mid}). When you reach a level, you are asked if you want to grow. Levels never go down.</span>`;
  const mean = `<ul class="small" style="margin:0">
    <li><b>Junior</b>: you do clear tasks with guidance and tips.</li>
    <li><b>Mid</b>: you work on your own, on less clear asks and harder data.</li>
    <li><b>Why no Senior?</b> Senior comes from years of real work: leading projects, making decisions, guiding others. Practice can't fully prove that, so Hristalic stops at Mid · Progressive.</li>
  </ul>`;
  return `<div id="job-xpinfo" role="dialog" aria-label="XP and job levels" style="position:absolute;top:44px;right:12px;z-index:20;width:min(440px,calc(100% - 24px));background:var(--surface,#fff);border:1px solid var(--line,#ddd);border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.18);padding:14px 16px;max-height:70vh;overflow:auto">
  <button class="link-btn" data-act="job-xpinfo" aria-label="Close" style="position:absolute;top:10px;right:12px;font-size:1.1em;text-decoration:none">✕</button>
  <div class="row" role="tablist" style="gap:6px;margin:0 28px 12px 0">${tab('xp', 'XP and levels')}${tab('mean', 'What levels mean')}</div>
  ${JOB_INFO_TAB === 'mean' ? mean : xp}</div>`;
}
  // XP and Mid tasks done for the "Role mastered" badge
const JOB_REFRESH_DAYS = 30;  // Mid levels show "needs a refresh" after this many days without a finished task
function jobNewAttempt(tk, repeat) {
  const lv = tk.level || 'Junior', d = new Date(); let n = JOB_DAYS[lv] || 2;
  while (n > 0) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) n--; } d.setHours(17, 0, 0, 0);
  return { at: ltNow().slice(4), due: jobDue(lv), takenAt: new Date().toISOString(), dueAt: d.toISOString(), repeat, level: lv, secs: 0, tries: 0, hints: 0 };
}
/* The role and attempt record of a task, if it was started from a role. */
function jobRec(id) {
  for (const r of ROLES) { const x = r.id && P.jobs && P.jobs[r.id] && P.jobs[r.id].taken && P.jobs[r.id].taken[id]; if (x) { jobXpScale(P.jobs[r.id]); return [r, x]; } }
  return [null, null];
}
/* XP saved before 2026-12-19 was 10x bigger: shrink it once per role (flag xp10). */
function jobXpScale(j) {
  if (!j || j.xp10) return;
  for (const id in j.taken || {}) { const x = j.taken[id]; if (x.xp) x.xp = Math.round(x.xp / 10); if (x.pastXp) x.pastXp = Math.round(x.pastXp / 10); }
  j.xp10 = 1; if (j.taken && Object.keys(j.taken).length && typeof save === 'function') save();
}
const jobXp = r => { jobXpScale(P.jobs && P.jobs[r.id]); const t = (P.jobs && P.jobs[r.id] && P.jobs[r.id].taken) || {}; let n = 0; for (const id in t) n += (t[id].xp || 0) + (t[id].pastXp || 0); return n; };
const jobMidDone = r => Object.values((P.jobs && P.jobs[r.id] && P.jobs[r.id].taken) || {}).filter(x => x.done && (x.level === 'Mid' || x.level === 'Challenge')).length;
const jobLastDone = r => Object.values((P.jobs && P.jobs[r.id] && P.jobs[r.id].taken) || {}).map(x => x.doneAt || x.lastDoneAt || '').sort().pop() || '';
const jobStale = r => jobLevel(r).startsWith('Mid') && (!jobLastDone(r) || Date.now() - new Date(jobLastDone(r)).getTime() > JOB_REFRESH_DAYS * 864e5);
const jobLevel = r => { const lv = P.jobs && P.jobs[r.id] && P.jobs[r.id].level; return JOB_LEVELS.some(l => l[0] === lv) ? lv : JOB_LEVELS[0][0]; };
/* The next level the learner can grow to now, or null. */
function jobCanGrow(r) {
  const i = JOB_LEVELS.findIndex(l => l[0] === jobLevel(r)), nx = JOB_LEVELS[i + 1];
  return nx && jobXp(r) >= nx[1] && jobMidDone(r) >= nx[2] ? nx[0] : null;
}
function jobLevelCard(r, ri) {
  if (!interviewDone(r)) return '';
  const lv = jobLevel(r), xp = jobXp(r), i = JOB_LEVELS.findIndex(l => l[0] === lv), nx = JOB_LEVELS[i + 1], grow = jobCanGrow(r), j = jobOf(r);
  const pct = nx ? Math.min(100, Math.round(100 * xp / nx[1])) : 100;
  const stale = jobStale(r);
  return `<div class="card stack" style="--tc:${r.color};position:relative">
  <div class="row" style="justify-content:space-between"><b>Your job level: <span class="pill">${esc(lv)}</span> ${esc(r.name)}${stale ? ' <span class="pill" title="No task finished in the last 30 days">Needs a refresh</span>' : ''}</b><span class="small row" style="gap:8px;align-items:center"><b>${xp.toLocaleString('en')} XP</b> <button class="link-btn" data-act="job-xpinfo" aria-expanded="${JOB_INFO_OPEN ? 'true' : 'false'}" aria-controls="job-xpinfo" title="How XP and job levels work" style="font-size:1.25em;text-decoration:none">ⓘ</button></span></div>
  ${JOB_INFO_OPEN ? jobXpInfo(r, lv) : ''}
  <div class="row" style="gap:4px">${JOB_LEVELS.map((l, n) => `<span class="small ${n <= i ? '' : 'muted'}" style="flex:1;min-width:90px;border-top:4px solid ${n <= i ? 'var(--tc)' : 'var(--line,#ddd)'};padding-top:4px">${esc(l[0])}</span>`).join('')}</div>
  ${nx ? `<div class="bar" style="height:8px;border-radius:99px;background:var(--line,#ddd);overflow:hidden"><i style="display:block;height:100%;width:${pct}%;background:var(--tc)"></i></div>
`
  : xp >= JOB_MASTER[0] && jobMidDone(r) >= JOB_MASTER[1] ? `<div class="msg ok"><b>🏅 Role mastered.</b> You reached the top level and finished ${jobMidDone(r)} Mid tasks. Well done!</div>`
  : `<span class="small muted">You reached the top level for this role on Hristalic. Next goal: the <b>Role mastered</b> badge at ${JOB_MASTER[0].toLocaleString('en')} XP and ${JOB_MASTER[1]} Mid tasks done (${jobMidDone(r)} so far).</span>`}
  ${stale ? `<span class="small">You haven't finished a task in ${JOB_REFRESH_DAYS} days. Finish one task to keep your level fresh. Your level and XP stay.</span>` : ''}
  ${grow && j.snooze !== grow ? `<div class="msg ok"><b>Would you like to grow to ${esc(grow)}?</b> You have what it needs. <div class="row" style="margin-top:8px"><button class="btn" data-act="job-grow" data-r="${ri}" data-v="${esc(grow)}">Yes, I'm ready</button><button class="btn ghost" data-act="job-snooze" data-r="${ri}" data-v="${esc(grow)}">Not now</button></div></div>` : ''}
</div>`;
}
/* Called after every check of a task's answer on the Practice page (and when a laptop task is approved). */
function jobOnCheck(id, ok) {
  const [r, x] = jobRec(id); if (!r || x.done) return;
  x.tries = (x.tries || 0) + 1;
  if (ok) {
    x.done = ltNow().slice(4); x.doneAt = new Date().toISOString(); x.onTime = !x.dueAt || x.doneAt <= x.dueAt;
    x.xp = x.repeat > 1 ? (JOB_XP_REPEAT[x.level] || JOB_XP_REPEAT.Junior) : (JOB_XP[x.level] || JOB_XP.Junior);
  }
  save(); jobPush(r, id);
  if (ok) { const slot = document.getElementById('job-fb-slot'); if (slot) slot.innerHTML = jobFeedbackCard(id); }
}
/* Ada's automatic feedback, from what was tracked. */
function jobAda(x) {
  const m = Math.max(1, Math.round((x.secs || 0) / 60)), out = [];
  out.push(x.tries <= 1 ? 'Right on the first try. Well done!' : `Solved after ${x.tries} tries. Check your work once more before you send it next time.`);
  out.push(`You worked on it for about ${m} minute${m === 1 ? '' : 's'}${x.hints ? ` and opened the hints ${x.hints} time${x.hints === 1 ? '' : 's'}` : ' without hints'}.`);
  out.push(x.onTime ? 'Delivered before the deadline.' : 'Delivered after the deadline: tell the manager early when you need more time.');
  return out;
}
function jobFeedbackCard(id) {
  const [r, x] = jobRec(id); if (!r || !x.done) return '';
  const tk = taskRef(id) && TRACKS[taskRef(id)[0]].tasks[taskRef(id)[1]], rec = TASK_FB[id] || {};
  const scale = (key, q, lo, hi) => `<div class="stack" style="gap:6px"><span class="small"><b>${q}</b> <span class="muted">(1 = ${lo}, 5 = ${hi})</span></span><div class="row" style="gap:6px">${[1, 2, 3, 4, 5].map(n => `<button class="btn ${rec[key] === n || (x.fb && x.fb[key] === n) ? '' : 'ghost'}" data-act="job-fb-pick" data-id="${id}" data-key="${key}" data-v="${n}" ${x.fb ? 'disabled' : ''} aria-label="${n}">${n}</button>`).join('')}</div></div>`;
  return `<div class="card stack" id="job-fb" data-id="${esc(id)}">${jobTip(['feedback'])}
  <div class="row" style="gap:10px;align-items:flex-start"><img src="img/mascot-happy.webp" alt="" width="44" height="44" style="border-radius:50%"><div class="stack" style="gap:4px"><b>Ada's feedback · +${x.xp} XP</b>${jobAda(x).map(t => `<span class="small">${esc(t)}</span>`).join('')}</div></div>
  ${x.fb ? `<p class="small muted" style="margin:0">Thanks for your feedback: clarity ${x.fb.clarity}/5, difficulty ${x.fb.difficulty}/5.</p>` : `<b>Your feedback on this task</b>
  ${scale('clarity', 'How clear was the task?', 'very unclear', 'very clear')}
  ${scale('difficulty', 'How hard was it?', 'very easy', 'very hard')}
  <label class="small" for="job-fb-c"><b>Anything to add?</b> <span class="muted">(optional)</span></label><textarea id="job-fb-c" rows="2" maxlength="1000" style="width:100%"></textarea>
  <div class="row"><button class="btn" data-act="job-fb-send" data-id="${id}" ${rec.clarity && rec.difficulty ? '' : 'disabled'}>Send feedback</button></div>`}
  ${tk && (tk.recurring || tk.task_type === 'recurring') ? `<div class="row"><button class="btn ghost" data-act="job-repeat" data-id="${id}">Do it again for the next period (half XP)</button></div>` : ''}
</div>`;
}
const TASK_FB = {};
/* Supabase copy of one attempt (if the task_attempts table exists; errors are ignored). */
async function jobPush(r, id) {
  if (typeof sbOn !== 'function' || !sbOn() || !SB.user || JOB_DB_OFF) return;
  const x = r && P.jobs[r.id].taken[id]; if (!x) return;
  const row = { task_id: id, role_id: r.id, repeat_no: x.repeat || 1, level: x.level, status: x.done ? 'done' : 'progress', taken_at: x.takenAt, deadline_at: x.dueAt || null,
    submitted_at: x.doneAt || null, active_seconds: Math.round(x.secs || 0), tries: x.tries || 0, hints_opened: x.hints || 0, xp: x.xp || 0, on_time: x.done ? !!x.onTime : null,
    ada_feedback: x.done ? { notes: jobAda(x) } : {}, clarity: x.fb ? x.fb.clarity : null, difficulty: x.fb ? x.fb.difficulty : null, comment: x.fb && x.fb.comment ? x.fb.comment : null, updated_at: new Date().toISOString() };
  try { const { error } = await SB.client.from('task_attempts').upsert(row, { onConflict: 'user_id,task_id,repeat_no' }); if (error && (error.code === '42P01' || error.code === 'PGRST205')) JOB_DB_OFF = true; } catch (e) {}
}
let JOB_DB_OFF = false;

/* Active time: every 5 seconds, while the page is visible, the task open on the Practice page (or the laptop task being read) gets 5 seconds. */
let jobTickN = 0;
setInterval(() => {
  if (typeof document === 'undefined' || document.visibilityState !== 'visible' || typeof P === 'undefined') return;
  const h = (location.hash || '').slice(1); let id = null;
  const m = h.match(/^([a-z0-9]+)-practice$/);
  if (m && TRACKS[m[1]] && typeof taskSel !== 'undefined') { const tk = TRACKS[m[1]].tasks[taskSel[m[1]] || 0]; id = tk && tk.id; }
  else if (h === 'laptop' && typeof LT !== 'undefined') id = LT.taskOpen || (LT.app === 'sheets' && typeof shTasks === 'function' && shBook() && (shTasks().find(t => t.id === (SH.task || shBook().task)) || shTasks()[0] || {}).id) || (LT.mail && LT.mail.replace(/^(in|job)-/, '')) || LT.forTask || null;
  const [r, x] = id ? jobRec(id) : [null, null]; if (!r || x.done) return;
  x.secs = (x.secs || 0) + 5;
  if (++jobTickN % 12 === 0) { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} }  // keep the browser copy fresh each minute
  if (jobTickN % 60 === 0) save();  // and the account copy every 5 minutes
}, 5000);
/* Hints opened on the Practice page. */
document.addEventListener('toggle', e => { const d = e.target; if (!d.dataset || !d.dataset.hint || !d.open) return; const [r, x] = jobRec(d.dataset.hint); if (r && !x.done) { x.hints = (x.hints || 0) + 1; save(); } }, true);

function jobAct2(act, b) {
  const ri = +b.dataset.r, id = b.dataset.id;
  if (act === 'job-grow') { const r = ROLES[ri]; if (jobCanGrow(r) === b.dataset.v) { jobOf(r).level = b.dataset.v; save(); } route(); return true; }
  if (act === 'job-xptab') { JOB_INFO_TAB = b.dataset.v === 'mean' ? 'mean' : 'xp'; route(); return true; }
  if (act === 'job-xpinfo') { JOB_INFO_OPEN = !JOB_INFO_OPEN; route(); return true; }
  if (act === 'job-snooze') { jobOf(ROLES[ri]).snooze = b.dataset.v; save(); route(); return true; }
  if (act === 'job-fb-pick') { const f = TASK_FB[id] = TASK_FB[id] || {}; f[b.dataset.key] = +b.dataset.v; const box = document.getElementById('job-fb'); if (box) box.outerHTML = jobFeedbackCard(id); return true; }
  if (act === 'job-fb-send') { const [r, x] = jobRec(id), f = TASK_FB[id] || {}; if (!r || !f.clarity || !f.difficulty) return true;
    const c = document.getElementById('job-fb-c'); x.fb = { clarity: f.clarity, difficulty: f.difficulty, comment: c ? c.value.trim().slice(0, 1000) : '' }; save(); jobPush(r, id);
    const box = document.getElementById('job-fb'); if (box) box.outerHTML = jobFeedbackCard(id); return true; }
  if (act === 'job-repeat') { const [r, x] = jobRec(id); if (!r || !x.done) return true; const ref = taskRef(id), tk = TRACKS[ref[0]].tasks[ref[1]];
    const nx = jobNewAttempt(tk, (x.repeat || 1) + 1); nx.pastXp = (x.pastXp || 0) + (x.xp || 0); nx.lastDoneAt = x.doneAt; P.jobs[r.id].taken[id] = nx; delete P.tasks[id]; save(); jobPush(r, id); route(); return true; }
  return false;
}

/* ---------- Role page without the full task list (plan B.28, Hristina 2026-12-19) ----------
   Like at a real job, the learner doesn't pick from a catalogue: the page shows the tasks in progress, 3 new tasks
   picked for the job level and the tools the learner knows, and a short summary of finished work. The offers also
   arrive as manager mails on the work laptop. Locked tasks are counted in one line. The full list is in Admin → tasks. */
const JOB_OFFERS = 3;
const roleTaskRefs = r => r.tasks.map(taskRef).filter(x => x && subjectOpen(x[0])).map(([k, i]) => ({ k, i, tk: TRACKS[k].tasks[i] }));
function jobOffers(r) {
  if (!interviewDone(r) && !isAdmin()) return [];
  const mid = jobLevel(r).startsWith('Mid'), rank = x => { const l = x.tk.level || 'Junior'; return mid ? (l === 'Junior' ? 1 : 0) : (l === 'Junior' ? 0 : l === 'Mid' ? 1 : 2); };
  return roleTaskRefs(r).map((x, pos) => ({ ...x, pos })).filter(x => !P.tasks[x.tk.id] && !jobIsOpen(x.tk.id) && !taskLock(r, x.k))
    .sort((a, b) => rank(a) - rank(b) || a.pos - b.pos).slice(0, JOB_OFFERS);
}
/* "3 more tasks open when you learn Excel Basic", one line per locked tool. */
function jobLockedLines(r) {
  if (!interviewDone(r)) return [];
  const by = {}; roleTaskRefs(r).forEach(x => { if (!P.tasks[x.tk.id] && taskLock(r, x.k)) by[x.k] = (by[x.k] || 0) + 1; });
  return Object.entries(by).map(([k, n]) => `🔒 ${n} more task${n === 1 ? '' : 's'} open${n === 1 ? 's' : ''} when you know ${TRACKS[k].name}: learn its Basic level, or earn 2 stars in its Basic test.`);
}
function jobTasksSection(r, ri, card) {
  // No tasks before the interview (her rule): only a short note. Admins still see everything.
  if (!hasAccount() || (!interviewDone(r) && !isAdmin())) return `<section class="stack"><span class="eyebrow">Your tasks</span><p class="small muted" style="margin:0">${hasAccount() ? 'Your tasks appear here after the job interview. Mira sends the first ones to your work laptop.' : 'Create a free account and take the job interview: then your tasks appear here.'}</p></section>`;
  const all = roleTaskRefs(r), open = all.filter(x => jobIsOpen(x.tk.id) && !P.tasks[x.tk.id]), done = all.filter(x => P.tasks[x.tk.id]), offers = jobOffers(r), locked = jobLockedLines(r);
  const xp = jobXp(r);
  return `<section class="stack"><div class="row" style="justify-content:space-between"><span class="eyebrow">In progress</span><span class="small muted">${jobOpenIds().length} of ${JOB_MAX_OPEN}</span></div>
  ${open.length ? `<div class="grid3">${open.map(x => card(x.k, x.i, r)).join('')}</div>` : `<p class="small muted" style="margin:0">No tasks in progress. Start one of the new tasks below.</p>`}</section>
  <section class="stack"><span class="eyebrow">New for you</span>
  ${offers.length ? `<div class="grid3">${offers.map(x => card(x.k, x.i, r)).join('')}</div><span class="small muted">Picked for your level (${esc(jobLevel(r))}) and the tools you know. They are also in your work laptop's inbox. When you finish a task, a new one comes.</span>` : `<p class="small muted" style="margin:0">No new tasks right now. More tasks are on the way.</p>`}
  ${locked.map(l => `<span class="small muted">${esc(l)}</span>`).join('')}</section>
  ${done.length ? `<section class="stack"><span class="eyebrow">Completed</span><div class="card"><div class="row" style="justify-content:space-between"><b>${done.length} task${done.length === 1 ? '' : 's'} done · ${xp.toLocaleString('en')} XP</b></div>
  <details><summary class="small">See my finished tasks</summary><ul class="small" style="margin:8px 0 0">${done.map(x => `<li>${esc(x.tk.title)} <span class="muted">· ${esc(levelName(x.tk.level))}</span> <button class="link-btn" data-act="open-task" data-k="${x.k}" data-i="${x.i}">Review</button></li>`).join('')}</ul></details></div></section>` : ''}`;
}
/* Offer mails on the laptop: one per new task of every role the learner works in. */
function jobOfferMails() {
  const out = [];
  if (!hasAccount()) return out;
  for (const r of ROLES) {
    if (!r.id || !roleLive(r) || !interviewDone(r)) continue;
    for (const x of jobOffers(r)) {
      if (isLtTask(x.tk.id) && typeof ltArrived === 'function' && ltArrived().some(t => t.id === x.tk.id)) continue;  // its own laptop mail is already in the inbox
      const t = { id: x.tk.id, k: x.k, i: x.i, job: true, offer: true, ri: ROLES.indexOf(r), from: x.tk.from, first: String(x.tk.from).split(' ')[0], role: x.tk.role, init: x.tk.init, color: TRACKS[x.k].color, title: x.tk.title, level: x.tk.level || 'Junior' };
      out.push({ id: 'offer-' + x.tk.id, t, from: x.tk.from, time: 'New', subj: 'New task: ' + x.tk.title, prev: strip(x.tk.brief).replace(/\s+/g, ' ').trim() });
    }
  }
  return out;
}
function jobOfferBody(m, head) {
  const t = m.t, tk = TRACKS[t.k].tasks[t.i], [lab, note] = jobStartState(t.id);
  return head(esc(t.from), `${esc(t.role)} · new task`) + `<p>Hi!</p><p>I have a new task for you: <b>${esc(tk.title)}</b>.</p><p>${shortBrief(tk.brief)}</p>
    <p><b>Level:</b> ${esc(levelName(t.level))} · <b>Deadline:</b> ${JOB_DAYS[t.level] || 2} working days from when you take it.</p><p>Can you take it?<br>${esc(t.first)}</p>
    <div class="lt-mact">${lab ? `<button class="lbtn" data-act="job-start" data-r="${t.ri}" data-k="${t.k}" data-i="${t.i}">Take this task</button>` : `<span class="small muted">${esc(note)}</span>`}</div>`;
}
/* Escape closes the XP info pop-up. */
document.addEventListener('keydown', e => { if (e.key === 'Escape' && JOB_INFO_OPEN) { JOB_INFO_OPEN = false; route(); } });

/* ---------- Introductions in Jobs (plan B.27, Hristina 2026-12-19) ----------
   (1) Mira Vale, Head of Analytics, introduces herself on the first screen of the job interview, before any question.
   (2) Ada, the guide, explains Jobs step by step, the way she shows each laptop app on the first visit: one short tip
   on each new Jobs screen, shown once, with a "Got it" button. "How Jobs work" opens the whole guide again.
   Seen tips are saved in the progress bundle: P.guide.jobs[<tip key>] = 1. */
const JOB_ADA = 'img/mascot-happy';
/* Mira's introduction: who she is, what her team does, what the interview checks, and that "No" is fine. */
function mgrIntro(r, m) {
  const tools = r.required.map(k => `<b>${esc(TRACKS[k].name)}</b>`), list = tools.length > 1 ? tools.slice(0, -1).join(', ') + ' and ' + tools[tools.length - 1] : tools.join('');
  return `<div class="card stack mgr-intro">
  <div class="row" style="gap:16px;align-items:center;flex-wrap:nowrap">${mgrFace(m, 'neutral', 96)}<div class="stack" style="gap:2px"><b style="font-size:1.15rem">${esc(m.name)}</b><span class="small muted">${esc(m.role)} · ${esc(LT_CO)}</span></div></div>
  <p style="margin:0">Hi, and thanks for coming in! I'm ${esc(m.name.split(' ')[0])}, ${esc(m.role)} at ${esc(LT_CO)}. You applied for the <b>${esc(r.name)}</b> role on my team.</p>
  <p style="margin:0"><b>What we do:</b> our ${esc(r.name)} team turns the company's data into answers. Managers from Sales, Marketing and Finance ask us questions, like why sales dropped in one city. We find the numbers, check that they are right, and explain what they mean so the managers can decide what to do next.</p>
  <p style="margin:0"><b>What this interview checks:</b> which tools you have already worked with: ${list}. For each one I'll ask, "Have you worked with it?" If you say yes, I'll ask 10 quick questions: 5 basic and 5 more advanced. It takes about 5 minutes, and you can retake it any time.</p>
  <p style="margin:0"><b>Saying "No" is completely fine.</b> It doesn't count against you. It only shows what you'll learn first, and I'll keep those tasks for you until you're ready.</p>
  <div class="row"><button class="btn" data-act="iv-next">Let's start</button></div></div>`;
}
/* Ada's tips, in the order a learner meets them. [key, where it shows, text] */
const JOB_TIPS = [
  ['pick', 'Choose a job', 'Welcome to <b>Jobs</b>! Here you practise a real job, step by step. Choose a job to open its page. Data analyst is open now, and more jobs are coming.'],
  ['role', 'The role page', 'This is the role page. The <b>Study path</b> shows what this job needs: the <b>Required</b> subjects first, then the <b>Recommended</b> ones. To get work, take the short <b>job interview</b> below.'],
  ['interview', 'The job interview', 'Mira leads the team you are joining. Answer honestly: the interview only decides which tasks you get first. You can leave and retake it any time.'],
  ['tasks', 'Task cards and locks', 'Your work lives here. <b>New for you</b> shows 3 tasks picked for your level and the tools you know. A 🔒 line means more tasks open when you learn a tool.'],
  ['start', 'Start task and the laptop mail', 'Press <b>Start task</b> and the task arrives as a mail on your <b>work laptop</b>, with the brief and the deadline. You can have up to <b>5 tasks in progress</b> at once, so finish one before you take the next.'],
  ['level', 'XP and job levels', 'Every finished task gives <b>XP</b>. XP and finished Mid tasks grow your <b>job level</b>, from Junior · New to Mid · Progressive. Press <b>ⓘ</b> to see what each level needs. Levels never go down.'],
  ['mail', 'The task mail on the laptop', 'This is your task mail. Read the brief and the deadline, then press <b>Open the work file</b>. When your answer is right, the manager gets your result and replies.'],
  ['feedback', 'Feedback', 'Task done! Here is my short feedback: how many tries, how long, and if it was on time. Please rate how clear and how hard the task was: it helps us make the tasks better.'],
  ['mastered', 'Role mastered', `You reached the top level for this role! Keep going for the <b>Role mastered</b> badge: ${JOB_MASTER[0].toLocaleString('en')} XP and ${JOB_MASTER[1]} Mid tasks done.`],
];
let JOB_GUIDE_OPEN = false;
const guideSeen = () => ((P.guide = P.guide || {}).jobs = P.guide.jobs || {});
/* The first unseen tip among these keys, as Ada's tip card (or '' when all were seen). */
function jobTip(keys) {
  const seen = guideSeen(), todo = keys.filter(k => !seen[k]), k = todo[0], t = k && JOB_TIPS.find(x => x[0] === k);
  if (!t) return '';
  return `<div class="ada-tip" role="status">${adaFace(46)}<div class="stack" style="gap:4px;min-width:0"><span class="small"><b>Ada</b> <span class="muted">· your guide${todo.length > 1 ? ` · tip 1 of ${todo.length}` : ''}</span></span><p style="margin:0">${t[2]}</p>
  <div class="row" style="gap:10px"><button class="btn sm" data-act="jt-ok" data-v="${k}">Got it</button></div></div></div>`;
}
const adaFace = size => `<picture class="mgr-face" style="width:${size}px;height:${size}px"><source srcset="${JOB_ADA}.webp" type="image/webp"><img src="${JOB_ADA}.jpg" alt="Ada" width="${size}" height="${size}"></picture>`;
/* "How Jobs work": a small button, and the whole guide when it is open. */
function jobGuide() {
  const btn = `<button class="link-btn small" data-act="jt-guide" aria-expanded="${JOB_GUIDE_OPEN}" style="align-self:flex-start">❔ How Jobs work</button>`;
  if (!JOB_GUIDE_OPEN) return btn;
  return `${btn}<div class="card stack job-guide" role="region" aria-label="How Jobs work">
  <div class="row" style="gap:12px;align-items:center;flex-wrap:nowrap">${adaFace(52)}<div class="stack" style="gap:2px"><b>How Jobs work</b><span class="small muted">Ada's guide, step by step</span></div>
    <button class="link-btn" data-act="jt-guide" aria-label="Close" style="margin-left:auto;font-size:1.1em;text-decoration:none">✕</button></div>
  <ol class="small" style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:8px">${JOB_TIPS.map(t => `<li><b>${esc(t[1])}.</b> ${t[2]}</li>`).join('')}</ol>
  <div class="row"><button class="btn ghost sm" data-act="jt-reset">Show the tips again on each screen</button></div></div>`;
}
/* Tip actions. Returns true when it handled the click. */
function guideAct(act, b) {
  if (act === 'jt-ok') { guideSeen()[b.dataset.v] = 1; save(); }
  else if (act === 'jt-guide') JOB_GUIDE_OPEN = !JOB_GUIDE_OPEN;
  else if (act === 'jt-reset') { P.guide.jobs = {}; JOB_GUIDE_OPEN = false; save(); }
  else return false;
  const fb = b.closest && b.closest('#job-fb');
  if (fb && act === 'jt-ok') { const id = fb.dataset.id; fb.outerHTML = jobFeedbackCard(id); return true; }  // the feedback card can sit on the laptop or the Practice page
  route(); return true;
}
/* The tips for the role page, after the job interview. */
function roleTips(r) {
  if (!interviewDone(r)) return jobTip(['role']);
  const top = jobLevel(r) === JOB_LEVELS[JOB_LEVELS.length - 1][0];
  return jobTip(['tasks', 'start', 'level', ...(top ? ['mastered'] : [])]);
}
