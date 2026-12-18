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
