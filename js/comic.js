/* Welcome comic: a short animated comic that shows what Hristalic does in about 40 seconds (Hristina 2026-12-20).
   Shown at the top of the landing page (mode 'hero': starts by itself, loops, no controls except a small pause button); modes 'modal' (pop-up) and 'inline' stay available.
   Words are HTML overlays, never drawn into the images, so text can change without redrawing.
   To add a drawn panel: save it as img/comic/panel-N.webp (square, 800 px) and set img on that panel below.
   Panels without an image show a soft placeholder with the scene description. */
const COMIC = [
  { img: 'img/comic/panel-1.webp', o: '45% 35%', think: true, text: "I've learned so much…\nbut what should I do next?", scene: 'Evening at a cozy desk. The learner looks out of the window, unsure.' },
  { img: 'img/comic/panel-2.webp', o: '75% 65%', text: '1 new message.', scene: 'The laptop glows. An envelope icon pops up.' },
  { img: 'img/comic/panel-3.webp', o: '45% 45%', who: 'Ada', top: true, text: "Welcome aboard! We're glad you're here.", scene: "The welcome email, with Ada's photo." },
  { img: 'img/comic/panel-4.webp', o: '50% 40%', who: 'Ada', text: "When you're ready, please see my first request.", scene: 'The learner smiles. A glowing task card rises from the screen.' },
  { img: 'img/comic/panel-5.webp', o: '50% 40%', text: 'Real tasks. A team to ask. Feedback on your work.', scene: 'The learner works. A teammate replies in chat, a checklist fills with ticks.' },
  { img: 'img/comic/panel-6.webp', o: '50% 40%', text: 'Every task you finish moves you up.', scene: 'The work badge changes from Junior to Mid.', badge: true, tags: [['Junior', 68, 37], ['Mid', 87, 37]] },
  { img: 'img/comic/panel-7.webp', o: '50% 40%', text: 'Ready for the real job.', scene: 'Morning light. The learner stands confident at an open office door.', cta: true, d: 8 }
];
const COMIC_SECS = 5.5;

function comicMarkup(mode) {
  const st = COMIC_ST[mode];
  const hero = mode === 'hero';
  const words = p => p.think
    ? `<div class="cm-think"><span>${esc(p.text)}</span><i></i><i></i></div>`
    : p.who
    ? `<div class="cm-say"><img src="img/comic/ada.webp" alt="" width="48" height="48"><div class="cm-box"><small>${esc(p.who)}</small>${esc(p.text)}</div></div>`
    : `<div class="cm-box">${esc(p.text)}</div>`;
  const panels = COMIC.map((p, i) => `<section class="cm-panel${i === st.cur ? ' on' : ''}" style="--o:${p.o};--d:${(p.d || COMIC_SECS) + 0.5}s" aria-label="Panel ${i + 1} of ${COMIC.length}">
  <div class="cm-frame">${p.img ? `<img class="cm-art" src="${p.img}" alt="${esc(p.scene)}"${i ? ' loading="lazy"' : ''}>` : `<div class="cm-ph"${p.badge ? ' style="place-content:start center;padding-top:7%"' : ''}><b>Picture coming soon</b><p>${esc(p.scene)}</p></div>`}
  ${p.img && p.tags ? p.tags.map(([t, x, y]) => `<span class="cm-tag" style="left:${x}%;top:${y}%">${esc(t)}</span>`).join('') : ''}
  ${p.badge && !p.img ? '<div class="cm-badge" aria-hidden="true"><span class="jr">Junior</span><span class="mid">Mid</span></div>' : ''}</div>
  <div class="cm-cap${p.top ? ' top' : ''}${p.think ? ' think' : ''}">${words(p)}${p.cta && !hero ? `<a class="btn btn-big cm-cta" href="#laptop" data-comic="close">Open your first email</a>` : ''}</div>
</section>`).join('');
  return `<div class="cm${st.started ? ' started' : ''}" data-mode="${mode}">
  <div class="cm-stage">${panels}
    ${mode === 'inline' ? '<button class="cm-start" type="button" data-comic="play"><span aria-hidden="true">▶</span> Play · 40 s</button>' : ''}
    ${hero ? `<button type="button" class="cm-mini" data-comic="toggle" aria-label="${st.playing ? 'Pause the animation' : 'Play the animation'}">${st.playing ? '❚❚' : '▶'}</button>` : ''}
  </div>
  ${hero ? '' : `<div class="cm-bar">
    <button type="button" data-comic="prev" aria-label="Previous picture">‹</button>
    <button type="button" data-comic="toggle" class="cm-toggle">${st.playing ? 'Pause' : 'Play'}</button>
    <button type="button" data-comic="next" aria-label="Next picture">›</button>
    <button type="button" data-comic="skip">Skip</button>
    <span class="cm-dots">${COMIC.map((_, i) => `<button type="button" data-comic="go" data-i="${i}" aria-label="Picture ${i + 1}" aria-current="${i === st.cur}"></button>`).join('')}</span>
  </div>`}
</div>`;
}

/* Player state lives here, not in the page, because the app may redraw the page while the comic plays. */
const COMIC_ST = { hero: { cur: 0, playing: false, started: false, timer: null }, inline: { cur: 0, playing: false, started: false, timer: null }, modal: { cur: 0, playing: false, started: false, timer: null } };
const comicRoot = mode => document.querySelector(`.cm[data-mode="${mode}"]`);
function comicPaint(mode) {
  const st = COMIC_ST[mode], root = comicRoot(mode); if (!root) return;
  root.classList.toggle('started', st.started);
  root.querySelectorAll('.cm-panel').forEach((s, k) => s.classList.toggle('on', k === st.cur));
  root.querySelectorAll('.cm-dots button').forEach((d, k) => d.setAttribute('aria-current', k === st.cur ? 'true' : 'false'));
  const tg = root.querySelector('.cm-toggle'); if (tg) tg.textContent = st.playing ? 'Pause' : 'Play';
  const mini = root.querySelector('.cm-mini'); if (mini) { mini.textContent = st.playing ? '❚❚' : '▶'; mini.setAttribute('aria-label', st.playing ? 'Pause the animation' : 'Play the animation'); }
}
function comicShow(mode, i) {
  const st = COMIC_ST[mode];
  st.cur = Math.max(0, Math.min(COMIC.length - 1, i));
  const root = comicRoot(mode), on = root && root.querySelectorAll('.cm-panel')[st.cur];
  if (on) { on.classList.remove('on'); void on.offsetWidth; } // restart the zoom and caption
  clearTimeout(st.timer);
  if (st.cur === COMIC.length - 1 && mode !== 'hero') st.playing = false;
  else if (st.playing && st.cur === COMIC.length - 1) st.timer = setTimeout(() => comicRoot(mode) ? comicShow(mode, 0) : comicStop(mode), (COMIC[st.cur].d || COMIC_SECS) * 1000); // the landing animation loops
  else if (st.playing) st.timer = setTimeout(() => comicRoot(mode) ? comicShow(mode, st.cur + 1) : comicStop(mode), (COMIC[st.cur].d || COMIC_SECS) * 1000);
  comicPaint(mode);
}
function comicPlay(mode) { const st = COMIC_ST[mode]; st.started = true; st.playing = true; comicShow(mode, st.cur === COMIC.length - 1 ? 0 : st.cur); }
function comicPause(mode) { const st = COMIC_ST[mode]; st.playing = false; clearTimeout(st.timer); comicPaint(mode); }
function comicGo(mode, i) { const st = COMIC_ST[mode]; st.started = true; st.playing = false; comicShow(mode, i); }
function comicStop(mode) { const st = COMIC_ST[mode]; st.playing = false; clearTimeout(st.timer); }

let comicLastFocus = null;
function comicOpen() {
  if (document.querySelector('.cm-modal')) return;
  comicLastFocus = document.activeElement;
  Object.assign(COMIC_ST.modal, { cur: 0, playing: false, started: false });
  const m = document.createElement('div');
  m.className = 'cm-modal';
  m.innerHTML = `<div class="cm-dialog" role="dialog" aria-modal="true" aria-label="How Hristalic works">
  <button type="button" class="cm-close" data-comic="close" aria-label="Close">✕</button>${comicMarkup('modal')}</div>`;
  document.body.appendChild(m);
  document.body.classList.add('cm-lock');
  comicPlay('modal');
  m.querySelector('.cm-close').focus();
}
function comicClose() {
  const m = document.querySelector('.cm-modal'); if (!m) return;
  comicStop('modal');
  m.remove(); document.body.classList.remove('cm-lock');
  if (comicLastFocus && comicLastFocus.focus) comicLastFocus.focus();
}

document.addEventListener('click', e => {
  if (e.target.classList && e.target.classList.contains('cm-modal')) return comicClose();
  const b = e.target.closest && e.target.closest('[data-comic]'); if (!b) return;
  const a = b.dataset.comic;
  if (a === 'open') return comicOpen();
  if (a === 'close') return comicClose();
  const root = b.closest('.cm'); if (!root) return;
  const md = root.dataset.mode, st = COMIC_ST[md];
  if (a === 'play') comicPlay(md);
  else if (a === 'toggle') st.playing ? comicPause(md) : comicPlay(md);
  else if (a === 'prev') comicGo(md, st.cur - 1);
  else if (a === 'next') comicGo(md, st.cur + 1);
  else if (a === 'skip') comicGo(md, COMIC.length - 1);
  else if (a === 'go') comicGo(md, +b.dataset.i);
});
document.addEventListener('keydown', e => {
  const m = document.querySelector('.cm-modal'); if (!m) return;
  if (e.key === 'Escape') comicClose();
  else if (e.key === 'ArrowRight') comicGo('modal', COMIC_ST.modal.cur + 1);
  else if (e.key === 'ArrowLeft') comicGo('modal', COMIC_ST.modal.cur - 1);
  else if (e.key === 'Tab') { // keep focus inside the pop-up
    const f = [...m.querySelectorAll('button,a[href]')], first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
addEventListener('hashchange', () => {
  comicClose();
  for (const md of ['hero', 'inline']) if (!comicRoot(md)) { comicStop(md); Object.assign(COMIC_ST[md], { cur: 0, started: false }); }
});
/* The landing page comic starts by itself (no sound) the first time it appears, unless the visitor prefers less motion. */
let comicHeroAuto = false;
new MutationObserver(() => {
  if (comicHeroAuto || !comicRoot('hero')) return;
  comicHeroAuto = true;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setTimeout(() => comicRoot('hero') && !COMIC_ST.hero.started && comicPlay('hero'), 600);
}).observe(document.documentElement, { childList: true, subtree: true });

/* Landing sections marked .reveal fade up once as they come into view (see style.css).
   The app sometimes redraws the page; a section already shown once stays shown, so nothing flickers. */
const revealSeen = new Set(), revealKey = el => el.className.replace(/\s*(reveal|shown)\b/g, '') + '#' + (el.id || '');
const revealIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('shown'); revealSeen.add(revealKey(e.target)); revealIO.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }) : null;
new MutationObserver(() => document.querySelectorAll('.reveal:not([data-rv])').forEach(el => {
  el.dataset.rv = '1';
  if (!revealIO || revealSeen.has(revealKey(el))) el.classList.add('shown'); else revealIO.observe(el);
})).observe(document.documentElement, { childList: true, subtree: true });
