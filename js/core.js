/* Hristalic: progress, account and small helpers. */
function ordersMini() { return dataTable(['order_id','city','category','amount (€)','status'], ORDERS.map(r => [r[0], r[3], r[4], r[5], r[6]])); }
function ordersMiniCust() { return dataTable(['order_id','customer_id','city','amount (€)','status'], ORDERS.map(r => [r[0], r[2], r[3], r[5], r[6]])); }

for (const k in TRACKS) { const t = TRACKS[k]; t.tasks = [t.task, ...(t.moreTasks || [])]; }
const taskSel = {};
const curTask = k => TRACKS[k].tasks[taskSel[k] || 0];

/* ---------------- Progress (saved in this browser) ---------------- */
const KEY = 'dpp-progress-v1';
const emptyP = () => ({ lessons: {}, quiz: {}, stars: {}, logic: {}, tasks: {}, drills: {}, mine: [], jobs: {} });
let P = emptyP();
/* Moves progress saved under an old lesson or task ID (see ID_ALIASES in catalog.js) to the new ID. */
function migrateIds(p) {
  for (const f of ['lessons', 'quiz', 'tasks']) {
    const o = p[f]; if (!o) continue;
    for (const id of Object.keys(o)) { const n = newId(id); if (n !== id) { if (!(n in o)) o[n] = o[id]; delete o[id]; } }
  }
  /* Old test stars were saved per topic test ('sql-0'); tests now follow the lesson levels ('sql-Basic').
     A level test keeps the lowest stars of the old topic tests it joins, and only if all of them were taken. */
  const st = p.stars || {};
  for (const k in TRACKS) {
    const old = Object.keys(st).filter(x => x.startsWith(k + '-') && /^\d+$/.test(x.slice(k.length + 1))); if (!old.length) continue;
    for (const lv of TRACKS[k].levels) {
      const vals = lv.parts.map(i => st[k + '-' + i] || 0), key = k + '-' + lv.tier;
      if (vals.length && vals.every(v => v > 0) && !(st[key] >= Math.min(...vals))) st[key] = Math.min(...vals);
    }
    old.forEach(x => delete st[x]);
  }
  return p;
}
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) P = migrateIds(Object.assign(P, s)); } catch (e) {}
P.drills = P.drills || {};
function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} cloudSave(); sbSave(); }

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
        if (pg.exists) { try { P = migrateIds(Object.assign(emptyP(), JSON.parse(pg.data().p))); localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} }
      }
    }
  } catch (e) { ACC.mode = 'local'; }
  if (ACC.mode === 'local' && !(window.claude && typeof window.claude.use === 'function')) {
    try { await sbInit(); } catch (e) { SB.down = true; }
    /* Tasks from the task database (live rows win over the built-in copy). Never blocks the page for long. */
    if (SB.client) { try { await withTimeout(SB.user ? tdbCheckAdmin().then(() => ACC.admin ? 0 : tdbFetch()) : tdbFetch(), 5000); } catch (e) {} }
  }
  ACC.ready = true;
  if (ACC.mode === 'cloud' && ACC.profile && Object.keys(P.quiz || {}).length) pushResults();
  const h = (location.hash || '#home').slice(1);
  route();
}
/* ---------------- Online accounts on the public website (Supabase) ----------------
   Used when the page is not opened inside Claude (for example on GitHub Pages) and js/config.js has keys.
   New accounts sign up with an email, a username and a password (the email is used to log in and to
   reset a forgotten password). The username is only a display name and must be unique. Progress is one row per person in the table "progress"
   (row level security: each person reads and changes only their own row). */
const SB = { client: null, user: null, down: false, recovery: false, notice: '' };
/* Links in emails (confirm, reset password) come back with #access_token=… or #error=… in the address. */
const AUTH_HASH = /access_token=|error_description=|error_code=/.test(location.hash) ? location.hash : '';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const sbSiteUrl = () => location.origin + location.pathname;
const sbIsRealEmail = e => !!e && !String(e).toLowerCase().endsWith('@' + window.HRISTALIC_CONFIG.userDomain);
const sbOn = () => ACC.mode === 'supa';
const USERNAME_RE = /^[A-Za-z0-9_.-]{3,20}$/;
function loadScript(src) {
  return new Promise((ok, bad) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => bad(new Error('load ' + src)); document.head.appendChild(s); });
}
async function sbInit() {
  const c = window.HRISTALIC_CONFIG;
  if (!c || !c.supabaseUrl || !c.supabaseKey) return;
  ACC.mode = 'supa'; ACC.profile = null; ACC.signedIn = false;
  if (!window.supabase) await withTimeout(loadScript(c.supabaseJs), 15000);
  SB.client = window.supabase.createClient(c.supabaseUrl, c.supabaseKey, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'hristalic-auth' } });
  SB.client.auth.onAuthStateChange((ev, session) => {
    if (ev === 'PASSWORD_RECOVERY') { SB.recovery = true; if ((location.hash || '').slice(1) !== 'progress') location.hash = '#progress'; else setTimeout(route, 0); }
    if (ev === 'USER_UPDATED' && session && SB.user) { SB.user = session.user; }
  });
  const { data } = await SB.client.auth.getSession();
  if (AUTH_HASH) {
    const q = new URLSearchParams(AUTH_HASH.slice(1));
    if (q.get('error_description')) SB.notice = 'bad:' + (q.get('error_code') === 'otp_expired' ? 'This link has expired or was already used. Ask for a new one.' : q.get('error_description').replace(/\+/g, ' '));
    else if (q.get('type') === 'recovery') SB.recovery = true;
    else if (q.get('type') === 'signup') SB.notice = 'ok:Your email is confirmed. Welcome to Hristalic!';
    else if (q.get('type') === 'email_change') SB.notice = 'ok:Your email address is saved.';
    history.replaceState(null, '', location.pathname + location.search + '#progress');
  }
  if (data && data.session) { try { await sbAfterLogin(data.session.user); } catch (e) { ACC.err = 'Your online progress could not be loaded. Your progress is still saved in this browser.'; } }
}
const sbName = u => (u.user_metadata && u.user_metadata.username) || String(u.email || '').split('@')[0];
/* Joins two progress objects: nothing done in either one is lost. Used when someone logs in for the
   first time on a browser where they already practised without an account. */
function mergeP(a, b) {
  const r = emptyP(); a = migrateIds(a || {}); b = migrateIds(b || {});
  for (const f of ['lessons', 'logic', 'tasks', 'drills']) r[f] = Object.assign({}, a[f], b[f]);
  r.stars = Object.assign({}, a.stars); for (const k in b.stars || {}) r.stars[k] = Math.max(r.stars[k] || 0, b.stars[k] || 0);
  r.quiz = Object.assign({}, b.quiz);
  for (const k in a.quiz || {}) { const x = a.quiz[k], y = r.quiz[k]; r.quiz[k] = !y ? x : { ...y, ...x, first_pass: [x.first_pass, y.first_pass].filter(Boolean).sort()[0] || x.first_pass, last_try: [x.last_try, y.last_try].filter(Boolean).sort().pop() || x.last_try }; }
  r.mine = [...new Set([...(a.mine || []), ...(b.mine || [])])];
  /* Jobs: per role keep both sides' data; the newer interview wins. */
  r.jobs = Object.assign({}, b.jobs);
  for (const id in a.jobs || {}) { const x = a.jobs[id], y = r.jobs[id]; r.jobs[id] = !y ? x : { ...y, ...x, interview: [x.interview, y.interview].filter(Boolean).sort((m, n) => m.date < n.date ? 1 : -1)[0] }; }
  for (const k in a) if (!(k in r)) r[k] = a[k];
  for (const k in b) if (!(k in r)) r[k] = b[k];
  return r;
}
async function sbAfterLogin(user) {
  const { data, error } = await withTimeout(SB.client.from('progress').select('progress, profile').eq('user_id', user.id).maybeSingle(), 15000);
  if (error) throw error;
  SB.user = user; ACC.id = user.id; ACC.signedIn = true; ACC.creating = false;
  const name = sbName(user);
  /* Profile details (name, work, goal) live in progress.profile.details. Right after sign-up they are
     only in the account's metadata (no row exists yet while the email waits for confirmation). */
  const details = (data && data.profile && data.profile.details) || (user.user_metadata && user.user_metadata.details) || null;
  ACC.profile = { name, nickname: name, username: name, email: sbIsRealEmail(user.email) ? user.email : '', details };
  P = mergeP(data ? data.progress : null, P);
  try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {}
  await sbPush();
  /* Profile values typed with "Other" at sign-up get their code now (plan B.29). */
  refLoad();
  try { if (await refSuggestNew(ACC.profile.details)) await sbPush(); } catch (e) {}
  lpBackfill().then(lpFlush, () => {});
  if (ACC.ready) tdbCheckAdmin().then(() => { navAcc(); if ((location.hash || '').slice(1) === 'admin') route(); }, () => {});
}
async function sbPush() {
  if (!sbOn() || !SB.user) return;
  const { error } = await SB.client.from('progress').upsert({ user_id: SB.user.id, profile: sbProfileRow(), progress: P, updated_at: new Date().toISOString() });
  ACC.err = !error ? '' : error.code === '23505' ? 'This username was taken by someone else in the meantime. Write to us (see the privacy policy) and we will help.' : 'Your latest progress could not be saved to your account. It is still saved in this browser.';
}
function sbProfileRow() {
  const r = { username: ACC.profile.username };
  if (ACC.profile.details) r.details = ACC.profile.details;
  return r;
}
/* Saves edited profile details to the account. Throws when the save fails. */
async function sbSaveDetails(details) {
  const old = ACC.profile.details;
  ACC.profile.details = details;
  await sbPush();
  if (ACC.err) { ACC.profile.details = old; const m = ACC.err; ACC.err = ''; throw new Error(m.replace('Your latest progress', 'Your details')); }
  try { await SB.client.auth.updateUser({ data: { details } }); } catch (e) {}
}
let sbTimer = null;
function sbSave() { if (!sbOn() || !SB.user) return; clearTimeout(sbTimer); sbTimer = setTimeout(() => sbPush().catch(() => {}), 800); }
async function sbUsernameTaken(username) {
  const { data, error } = await SB.client.rpc('username_taken', { name: username });
  if (error) throw new Error('The username could not be checked. Try again in a moment.');
  return !!data;
}
/* Sign up with email + username + password. When Supabase asks to confirm the email, no session comes
   back: the person gets a link by email and logs in after clicking it. */
async function sbSignUp(email, username, password, details) {
  if (await sbUsernameTaken(username)) throw new Error('This username is taken. Choose another one.');
  const { data, error } = await SB.client.auth.signUp({ email, password, options: { data: { username, details }, emailRedirectTo: sbSiteUrl() } });
  if (error) {
    if (error.code === 'user_already_exists' || error.code === 'email_exists' || /already registered|already exists/i.test(error.message)) throw new Error('An account with this email already exists. Log in, or use "Forgot your password?".');
    if (error.code === 'weak_password') throw new Error('This password is too weak. Use at least 9 characters with at least 1 symbol.');
    if (error.code === 'email_address_invalid') throw new Error('This email address is not valid. Check it and try again.');
    if (error.code === 'over_email_send_rate_limit') throw new Error('Too many emails were sent just now. Wait a few minutes and try again.');
    throw new Error('Your account could not be created: ' + error.message);
  }
  if (!data.session) return 'confirm';
  await sbAfterLogin(data.user);
  return 'in';
}
/* Log in with the account's email. */
async function sbLogIn(email, password) {
  const { data, error } = await SB.client.auth.signInWithPassword({ email, password });
  if (error) {
    if (error.code === 'email_not_confirmed') throw new Error('Please confirm your email first: click the link we sent you. Check the spam folder too.');
    if (error.code === 'invalid_credentials' || /invalid login/i.test(error.message)) throw new Error('Wrong email or password.');
    throw new Error('You could not be logged in: ' + error.message);
  }
  await sbAfterLogin(data.user);
}
async function sbSendReset(email) {
  const { error } = await SB.client.auth.resetPasswordForEmail(email, { redirectTo: sbSiteUrl() });
  if (error && error.code === 'over_email_send_rate_limit') throw new Error('Too many emails were sent just now. Wait a few minutes and try again.');
  if (error) throw new Error('The email could not be sent: ' + error.message);
}
async function sbSetPassword(password) {
  const { data, error } = await SB.client.auth.updateUser({ password });
  if (error) throw new Error(error.code === 'weak_password' ? 'This password is too weak. Use at least 9 characters with at least 1 symbol.' : error.code === 'same_password' ? 'The new password must be different from the old one.' : 'The password could not be changed: ' + error.message);
  SB.recovery = false;
  if (!SB.user && data.user) await sbAfterLogin(data.user);
}
/* Logging out also clears this browser's copy of the progress, so the next person on this
   computer does not see it (it stays safe in the account). */
async function sbLogOut() {
  clearTimeout(sbTimer); try { await sbPush(); } catch (e) {}
  try { await SB.client.auth.signOut(); } catch (e) {}
  SB.user = null; ACC.profile = null; ACC.signedIn = false; ACC.id = null; ACC.err = ''; ACC.editing = false; ACC.admin = false; TDB.rows = null; TDB.view = 'list'; TDB.draft = null; LPA.items = null; ADM.tab = 'tasks';
  P = emptyP(); try { localStorage.removeItem(KEY); localStorage.removeItem('hristalic-profile-badge-closed'); } catch (e) {}
}
async function sbDeleteAccount() {
  const { error } = await SB.client.rpc('delete_my_account');
  if (error) throw new Error('Your account could not be deleted. Try again in a moment.');
  try { await SB.client.auth.signOut({ scope: 'local' }); } catch (e) {}
  SB.user = null; ACC.profile = null; ACC.signedIn = false; ACC.id = null;
  P = emptyP(); try { localStorage.removeItem(KEY); } catch (e) {}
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
/* Access: visitors without an account see only Basic lessons (first 3 where a subject has no level picker).
   Tests, practice and quizzes need an account; a quiz also needs the subject in "My subjects". */
const hasAccount = () => sbOn() ? !!SB.user : !!(ACC.profile && ACC.profile.email && ACC.signedIn);
/* Status (docs/content-structure.md): only subjects marked status 'live' are open; "coming soon" subjects,
   lessons and job roles are grey and closed for learners. The admin (owner) can open everything to check it. */
const isAdmin = () => !!ACC.admin && hasAccount();
const subjectLive = k => !!TRACKS[k] && TRACKS[k].status === 'live';
const subjectOpen = k => subjectLive(k) || isAdmin();
const roleLive = r => !!r && r.status === 'live';
const lessonOpen = (t, i) => (t.lessons[i].status !== 'soon' || isAdmin()) && (hasAccount() || (t.levelsGuide ? t.lessons[i].tier === 'Basic' : i < 3));
function gateCard(title, text) {
  const old = !sbOn() && ACC.profile && !ACC.profile.email;
  return `<div class="card stack" style="border-left:4px solid var(--accent)"><b>🔒 ${title}</b><p class="small" style="margin:0">${text}</p>
  <div class="row"><a class="btn" href="#progress">${ACC.profile && ACC.signedIn ? (old ? 'Complete my account' : 'Open my account') : 'Log in or create an account'}</a></div></div>`;
}

/* ---------------- Helpers ---------------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function shuffle(n) { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function starsHtml(n, cls = '') { return `<span class="stars ${cls}" aria-label="${n} of 3 stars">${'★'.repeat(n)}<span class="off">${'★'.repeat(3 - n)}</span></span>`; }
/* Stars for a level test: all correct = 3, at least 80% = 2, at least 60% = 1 (5 questions: 5 / 4 / 3). */
function starsFor(score, total = 5) { const r = score / total; return r >= 1 ? 3 : r >= 0.8 ? 2 : r >= 0.6 ? 1 : 0; }
const openTests = t => t.levels.filter(lv => !lv.soon);
/* Test out of a level (plan B.24): passing a level test with 2+ stars marks every lesson of that level done with
   P.lessons[id] = 'test' ("Passed by test"). Lessons passed by their own quiz stay true. */
function testOut(k, tier) {
  const t = TRACKS[k]; let n = 0;
  for (const l of t.lessons) if (l.tier === tier && !isBonus(l) && !P.lessons[l.id]) { P.lessons[l.id] = 'test'; n++; }
  return n;
}
/* Grade per subject: the highest lesson level whose lessons, and all lower levels' lessons, are done. */
function subjectGrade(k) {
  const t = TRACKS[k]; let g = '';
  for (const lv of ['Basic', 'Advanced', 'Expert']) {
    const ls = t.lessons.filter(l => l.tier === lv && !isBonus(l)); if (!ls.length) continue;
    if (ls.every(l => P.lessons[l.id])) g = lv; else break;
  }
  return g;
}
/* Bonus lessons are extra, and "Coming soon" lessons (status: 'soon') are not written yet:
   neither counts towards progress or the % ring. */
const isBonus = l => l.tier === 'Bonus' || l.bonus === true || l.status === 'soon';
function trackStats(k) {
  const t = TRACKS[k];
  const core = t.lessons.filter(l => !isBonus(l)), n = core.length, bonus = t.lessons.length - n;
  const lessons = core.filter(l => P.lessons[l.id]).length;
  const stars = openTests(t).reduce((s, lv) => s + (P.stars[k + '-' + lv.tier] || 0), 0);
  const logic = t.logic.filter((_, i) => P.logic[k + '-' + i]).length;
  const tasks = t.tasks.filter(x => P.tasks[x.id]).length;
  const total = n + openTests(t).length * 3 + t.logic.length + t.tasks.length;
  return { lessons, n, bonus, stars, logic, tasks, pct: Math.round(100 * (lessons + stars + logic + tasks) / total) };
}
