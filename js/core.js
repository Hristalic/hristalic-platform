/* Hristalic: progress, account and small helpers. */
function ordersMini() { return dataTable(['order_id','city','category','amount (€)','status'], ORDERS.map(r => [r[0], r[3], r[4], r[5], r[6]])); }
function ordersMiniCust() { return dataTable(['order_id','customer_id','city','amount (€)','status'], ORDERS.map(r => [r[0], r[2], r[3], r[5], r[6]])); }

for (const k in TRACKS) { const t = TRACKS[k]; t.tasks = [t.task, ...(t.moreTasks || [])]; }
const taskSel = {};
const curTask = k => TRACKS[k].tasks[taskSel[k] || 0];

/* ---------------- Progress (saved in this browser) ---------------- */
const KEY = 'dpp-progress-v1';
const emptyP = () => ({ lessons: {}, quiz: {}, stars: {}, logic: {}, tasks: {}, drills: {}, mine: [] });
let P = emptyP();
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) P = Object.assign(P, s); } catch (e) {}
P.drills = P.drills || {};
function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} cloudSave(); }

/* ---------------- Account ----------------
   With Claude sign-in (cloud): profile and progress live in this page's private per-user store,
   data/users/<id>/profile and data/users/<id>/progress. No passwords are ever stored.
   Without it (preview, signed out): a profile on this device only. */
const PROFILE_KEY = 'dpp-profile-v1', OUT_KEY = 'dpp-signed-out';
const ACC = { mode: 'local', ready: false, id: null, db: null, profile: null, signedIn: false, err: '', admin: false, editing: false };
ACC.profile = lsGet(PROFILE_KEY); ACC.signedIn = !lsGet(OUT_KEY);
function lsGet(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
function lsSet(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
const withTimeout = (pr, ms) => Promise.race([pr, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);
let cloudTimer = null, cloudBusy = false, cloudAgain = false;
function cloudSave() {
  if (ACC.mode !== 'cloud' || !ACC.profile) return;
  clearTimeout(cloudTimer);
  cloudTimer = setTimeout(async () => {
    if (cloudBusy) { cloudAgain = true; return; }
    cloudBusy = true;
    try { await ACC.db.doc(`data/users/${ACC.id}/progress`).set({ p: JSON.stringify(P), at: Date.now() }); ACC.err = ''; }
    catch (e) { ACC.err = 'Your latest progress could not be saved to your account. It is still saved in this browser.'; }
    cloudBusy = false;
    if (cloudAgain) { cloudAgain = false; cloudSave(); }
  }, 800);
}
async function initAccount() {
  ACC.signedIn = !lsGet(OUT_KEY);
  ACC.profile = lsGet(PROFILE_KEY);
  try {
    if (window.claude && typeof window.claude.use === 'function') {
      const [user, db] = await Promise.all([window.claude.use('user'), window.claude.use('db')]);
      const id = user ? await user.id() : null;
      try { ACC.admin = user ? !!(await user.canEdit()) : false; } catch (e) { ACC.admin = false; }
      if (db && id) {
        const [pr, pg] = await withTimeout(Promise.all([db.doc(`data/users/${id}/profile`).get(), db.doc(`data/users/${id}/progress`).get()]), 10000);
        ACC.mode = 'cloud'; ACC.db = db; ACC.id = id;
        ACC.profile = pr.exists ? pr.data() : null;
        if (pg.exists) { try { P = Object.assign(emptyP(), JSON.parse(pg.data().p)); localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} }
      }
    }
  } catch (e) { ACC.mode = 'local'; }
  ACC.ready = true;
  if (ACC.mode === 'cloud' && ACC.profile && Object.keys(P.quiz || {}).length) pushResults();
  const h = (location.hash || '#home').slice(1);
  route();
}
/* Quiz summary for the admin view: results/<id>, one document per learner.
   Rules: the learner writes and reads only their own document; only the owner (and editors) read all of them. */
let pushTimer = null;
function pushResults() {
  if (ACC.mode !== 'cloud' || !ACC.profile || !ACC.db) return;
  clearTimeout(pushTimer);
  pushTimer = setTimeout(async () => {
    try { const pr = ACC.profile; await ACC.db.doc(`results/${ACC.id}`).set({ name: pr.nickname || pr.name || '', role: pr.job || pr.role || '', email: pr.email || '', nickname: pr.nickname || '', first_name: pr.first_name || '', last_name: pr.last_name || '', birth_date: pr.birth_date || '', status: pr.status || '', job: pr.job || '', quiz: P.quiz || {}, updated: Date.now() }); } catch (e) {}
  }, 600);
}
function navAcc() {
  const ad = document.querySelector('#nav a[data-r="admin"]'); if (ad) ad.hidden = !(ACC.admin && hasAccount());
  const a = document.querySelector('#nav a[data-r="progress"]');
  if (a) a.textContent = ACC.profile && ACC.signedIn ? 'My progress' : 'Log in';
}
const isMine = k => (P.mine || []).includes(k);
/* Access: visitors without an account see only Basic lessons (first 3 where a subject has no levels).
   Tests, practice and quizzes need an account; a quiz also needs the subject in "My subjects". */
const hasAccount = () => !!(ACC.profile && ACC.profile.email && ACC.signedIn);
const lessonOpen = (t, i) => hasAccount() || (t.lessons.some(l => l.tier) ? t.lessons[i].tier === 'Basic' : i < 3);
function gateCard(title, text) {
  const old = ACC.profile && !ACC.profile.email;
  return `<div class="card stack" style="border-left:4px solid var(--accent)"><b>🔒 ${title}</b><p class="small" style="margin:0">${text}</p>
  <div class="row"><a class="btn" href="#progress">${ACC.profile && ACC.signedIn ? (old ? 'Complete my account' : 'Open my account') : 'Log in or create an account'}</a></div></div>`;
}

/* ---------------- Helpers ---------------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function shuffle(n) { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function starsHtml(n, cls = '') { return `<span class="stars ${cls}" aria-label="${n} of 3 stars">${'★'.repeat(n)}<span class="off">${'★'.repeat(3 - n)}</span></span>`; }
function starsFor(score) { return score >= 5 ? 3 : score === 4 ? 2 : score === 3 ? 1 : 0; }
/* Bonus lessons are extra: they never count towards progress or the % ring. */
const isBonus = l => l.tier === 'Bonus' || l.bonus === true;
function trackStats(k) {
  const t = TRACKS[k];
  const core = t.lessons.filter(l => !isBonus(l)), n = core.length, bonus = t.lessons.length - n;
  const lessons = core.filter(l => P.lessons[l.id]).length;
  const stars = t.levels.reduce((s, _, i) => s + (P.stars[k + '-' + i] || 0), 0);
  const logic = t.logic.filter((_, i) => P.logic[k + '-' + i]).length;
  const tasks = t.tasks.filter(x => P.tasks[x.id]).length;
  const total = n + t.levels.length * 3 + t.logic.length + t.tasks.length;
  return { lessons, n, bonus, stars, logic, tasks, pct: Math.round(100 * (lessons + stars + logic + tasks) / total) };
}
