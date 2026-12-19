#!/usr/bin/env node
/* Hristalic content check (plan task B.13).
   Lists every subject, lesson and task that misses a main detail or breaks the ID scheme.
   Run from the repository root:  node tools/check-content.js
   The structure it checks is written in docs/content-structure.md. */
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const ctx = { console, document: {}, window: {}, location: { hash: '' }, localStorage: { getItem: () => null, setItem() {} },
  viewSetupSql() {}, viewDatasets() {}, ordersMini: () => '', addEventListener() {} };
vm.createContext(ctx);
vm.runInContext(read('js/test-bank.js').replace(/^const /gm, 'var '), ctx);
vm.runInContext(read('js/catalog.js').replace(/^const /gm, 'var '), ctx);
vm.runInContext(read('js/updated.js').replace(/^const /gm, 'var '), ctx);
// USE ("Used for") and CATS (Foundations / Tools) live in app.js: take just those two objects.
const app = read('js/app.js');
const grab = name => { const s = app.indexOf('const ' + name + ' = {'); if (s < 0) return {}; let d = 0, i = app.indexOf('{', s);
  for (let j = i; j < app.length; j++) { if (app[j] === '{') d++; else if (app[j] === '}' && --d === 0) return vm.runInContext('(' + app.slice(i, j + 1) + ')', ctx); } };
const USE = grab('USE'), CATS = grab('CATS'), GROUPS = grab('GROUPS'), TASK_HELP = grab('TASK_HELP');
const grabArr = name => { const s = app.indexOf('const ' + name + ' = ['); if (s < 0) return []; const e = app.indexOf('\n];', s); return vm.runInContext('(' + app.slice(app.indexOf('[', s), e + 2) + ')', ctx); };
const ROLES = grabArr('ROLES');
ctx.EX = {}; ctx.USE_MORE = {};
for (const k of Object.keys(ctx.TRACKS)) if (fs.existsSync(path.join(root, 'content', k + '.js'))) vm.runInContext(read('content/' + k + '.js'), ctx);
const T = ctx.TRACKS;

const LEVELS = ['Basic', 'Advanced', 'Expert', 'Bonus'], TASK_LEVELS = ['Junior', 'Mid', 'Challenge'];
const STATUS = ['live', 'soon'];
const ALIASES = ctx.ID_ALIASES || {};
const problems = [];
const bad = (where, what) => problems.push([where, what]);
const empty = v => v == null || (typeof v === 'string' && !v.trim()) || (Array.isArray(v) && !v.length);

// Subjects: each in exactly one category
const inCat = {};
for (const [c, x] of Object.entries(CATS)) (x.items || []).forEach(k => (GROUPS[k] ? GROUPS[k].items : [k]).forEach(s => (inCat[s] = inCat[s] || []).push(c)));
const allIds = new Set();
for (const [k, t] of Object.entries(T)) {
  if (!/^[a-z0-9]+$/.test(k)) bad(k, 'subject ID must be lowercase letters and digits');
  const cat = t.category || (inCat[k] || []).find(c => c === 'foundations' || c === 'tools');
  if (!cat) bad(k, 'subject has no category (Foundations or Tools)');
  ['name', 'intro'].forEach(f => empty(t[f]) && bad(k, 'subject has no ' + f));
  if (t.status && !['live', 'soon'].includes(t.status)) bad(k, 'subject status must be live or soon (leave out = soon)');
  if (empty(t.levels)) bad(k, 'subject has no level tests');
  for (const l of t.lessons || []) {
    const w = k + ' › ' + l.id;
    if (allIds.has(l.id)) bad(w, 'lesson ID used twice'); allIds.add(l.id);
    if (!l.id.startsWith(k + '-')) bad(w, 'lesson ID should start with "' + k + '-"');
    if (!/^[a-z0-9]+(-[a-z0-9]+)+$/.test(l.id)) bad(w, 'lesson ID: lowercase words joined by "-"');
    ['title', 'sum'].forEach(f => empty(l[f]) && bad(w, 'missing ' + (f === 'sum' ? 'summary' : f)));
    if (!/^\d{4}-\d{2}-\d{2}$/.test((ctx.UPDATED || {})[l.id] || '')) bad(w, 'no last updated date: run node tools/build-updated.js');
    if (!LEVELS.includes(l.tier)) bad(w, 'level is "' + (l.tier || '') + '" (use ' + LEVELS.join(', ') + ')');
    if (l.status && !STATUS.includes(l.status)) bad(w, 'status must be live or soon');
    if (l.status !== 'soon') {
      if (empty(l.body)) bad(w, 'missing section: Explanation');
      if (empty(USE[l.id])) bad(w, 'missing section: Used for');
      if (empty(l.syntax)) bad(w, 'missing section: Syntax');
      if (empty(l.quiz)) bad(w, 'missing section: Quiz');
    }
  }
  const tasks = [t.task, ...(t.moreTasks || [])].filter(Boolean);
  tasks.forEach((x, i) => {
    const w = k + ' › ' + x.id;
    if (allIds.has(x.id)) bad(w, 'task ID used twice'); allIds.add(x.id);
    if (!new RegExp('^' + k + '-t\\d+$').test(x.id)) bad(w, 'task ID should be "' + k + '-t<number>"');
    ['title', 'brief', 'from', 'role', 'solution'].forEach(f => empty(x[f]) && bad(w, 'task missing ' + f));
    const lv = x.level || 'Junior';
    if (!TASK_LEVELS.includes(lv)) bad(w, 'task level is "' + lv + '" (use ' + TASK_LEVELS.join(', ') + ')');
  });
}
// Jobs: every role has the main details, lists real tasks, and every task belongs to at least one role and links to lessons
const taskIds = new Set(Object.values(T).flatMap(t => [t.task, ...(t.moreTasks || [])].filter(Boolean).map(x => x.id)));
const inRole = new Set();
for (const r of ROLES) {
  const w = 'job › ' + (r.id || r.name);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(r.id || '')) bad(w, 'job role ID: lowercase words joined by "-"');
  ['name', 'what', 'expect', 'required', 'tasks'].forEach(f => empty(r[f]) && bad(w, 'job role missing ' + f));
  if (!Array.isArray(r.recommended)) bad(w, 'job role missing recommended (use [] for none)');
  [...(r.required || []), ...(r.recommended || [])].forEach(k => T[k] || bad(w, 'study path names unknown subject "' + k + '"'));
  (r.tasks || []).forEach(id => { if (!taskIds.has(id)) bad(w, 'lists unknown task "' + id + '"'); inRole.add(id); });
}
for (const id of taskIds) {
  if (!inRole.has(id)) bad('task › ' + id, 'task is in no job role');
  if (empty(TASK_HELP[id])) bad('task › ' + id, 'task links to no lessons');
}
// Prerequisites and links must point to real lessons
for (const [k, t] of Object.entries(T)) for (const l of t.lessons || []) {
  const refs = [...(l.before ? [].concat(l.before).map(b => Array.isArray(b) ? b[1] : (b && b.id) || b) : []), ...(l.ahead || []).map(a => a[1])];
  refs.filter(r => typeof r === 'string' && /^[a-z0-9]+-/.test(r) && !allIds.has(r) && !ALIASES[r]).forEach(r => bad(k + ' › ' + l.id, 'links to unknown lesson "' + r + '"'));
}

const by = {};
problems.forEach(([w, what]) => (by[what.replace(/"[^"]*"/g, '"…"')] = by[what.replace(/"[^"]*"/g, '"…"')] || []).push(w));
// Lesson building blocks (optional, Hristina 2026-12-19): check their shape when present, and count how many live lessons have each.
const BLOCKS = { short: 'In short', visual: 'Interactive visual', beforeAfter: 'Before → after table', mistake: 'Common mistake', atWork: 'Request at work', story: 'Business story (comic/video)' };
const have = Object.fromEntries(Object.keys(BLOCKS).map(b => [b, 0])); let liveLessons = 0;
const tbl = x => x && Array.isArray(x.cols) && x.cols.length && Array.isArray(x.rows) && x.rows.every(r => Array.isArray(r) && r.length === x.cols.length);
for (const [k, t] of Object.entries(T)) for (const l of t.lessons || []) {
  const w = k + ' › ' + l.id; const live = l.status !== 'soon' && t.status === 'live'; if (live) liveLessons++;
  for (const b of Object.keys(BLOCKS)) if (live && (l[b] != null || (b === 'visual' && l.runOrder))) have[b]++;
  if (l.short != null && (typeof l.short !== 'string' || l.short.length > 200 || /</.test(l.short))) bad(w, 'In short: one plain sentence, under 200 characters, no HTML');
  if (l.atWork != null && (typeof l.atWork !== 'string' || /</.test(l.atWork))) bad(w, 'Request at work: plain text');
  if (l.mistake != null && !(l.mistake.wrong && l.mistake.fix)) bad(w, 'Common mistake needs wrong and fix (result and why recommended)');
  if (l.beforeAfter != null && !(tbl(l.beforeAfter.before) && tbl(l.beforeAfter.after))) bad(w, 'Before → after needs before and after tables { cols, rows } with matching row lengths');
  if (l.story != null && !(['comic', 'video'].includes(l.story.kind) && /^https:\/\//.test(l.story.url || ''))) bad(w, 'Business story needs kind comic or video and an https url');
  if (l.visual != null && !/^[a-z0-9-]+$/.test(l.visual)) bad(w, 'Interactive visual: a name like "runorder" (registered in LESSON_VISUALS)');
}
if (process.argv.includes('--blocks')) { console.log(`Lesson building blocks (optional) in ${liveLessons} live lessons:`); for (const b in BLOCKS) console.log(`  ${String(have[b]).padStart(4)}  ${BLOCKS[b]}`); }
if (!problems.length) { console.log('Content check: everything follows the structure.'); process.exit(0); }
console.log('Content check: ' + problems.length + ' problems\n');
const full = process.argv.includes('--all');
for (const [what, ws] of Object.entries(by).sort((a, b) => b[1].length - a[1].length))
  console.log(`${String(ws.length).padStart(4)}  ${what}\n      ${(full ? ws : ws.slice(0, 6)).join(', ')}${!full && ws.length > 6 ? ', …' : ''}`);
process.exit(1);
