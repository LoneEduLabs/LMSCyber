/* =====================================================================================================================
   CYBER LABS — SHARED DATA MODULE  (cyber-db.js)          loaded on EVERY page through cyber-data.js -> "extensions"
   ---------------------------------------------------------------------------------------------------------------------
   ONE module records what every lab does and sends it to the Google Sheet database (backend/Code.gs).
   A lab does NOT need its own saving code. The tracker reads what every lab already exposes:
       - CyberApp.stepsPanel({steps})      the steps list (done / not done)      -> StepLog
       - CyberApp.student                  SID, name, grade                       -> Students
       - Cybi.stats()                      mistakes + hints                       -> Sessions / StepLog
       - 'lab:loaded' / 'lab:open' events  which lab is running                   -> Sessions
       - jsPDF .save()                     PDF / certificate downloaded           -> Events
   Anything extra is 1 line in the lab:
       CyberApp.track.answer({ qid, q_type, question, student_answer, correct_answer, is_correct, points, max_points, needs_marking })
       CyberApp.track.provide('kind', () => objectToStore)       work product (PBL plan, role-play entries ...)
       CyberApp.track.metrics(() => ({ quiz_score: 3, quiz_max: 5 }))
       CyberApp.track.event('type', { detail: 'text' })
   Settings: cyber-data.js -> "db": { "enabled": true, "url": "<Apps Script /exec URL>", "key": "", "flushSeconds": 20 }
   Nothing is lost when the internet is off: everything waits in this browser (localStorage "cybi-dbq") and is sent later.

   WEEK + BUTTON: a lab belongs to the week card and the button the student pressed (URL ?wk=10&slot=CS-TEST added by Cyberindex), whatever lab
   they pick inside it. The master table (2 rows, fixed at the bottom of every lab) shows the live state of every button of that week.

   SECTIONS   1 helpers · 2 lab catalogue · 3 tracker (CyberApp.track) · 3b master table · 4 sync queue · 5 reports API · 6 Reports screen (module "reports")
   ===================================================================================================================== */
(function () {
'use strict';
if (typeof CyberApp === 'undefined' || CyberApp.track) return;
const App = CyberApp, D = App.data || {};
const CFG = Object.assign({ enabled: true, url: '', key: '', flushSeconds: 20, idleSeconds: 60, maxQueue: 700 }, D.db || {});
if (!CFG.url) CFG.url = (D.book && D.book.weekLock && D.book.weekLock.url) || '';
const APP_VERSION = '2.1';
const LS = { get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (_) {} }, del(k) { try { localStorage.removeItem(k); } catch (_) {} } };
const plain = h => String(h == null ? '' : h).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const iso = t => new Date(t || Date.now()).toISOString();
const rid = () => 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const weekOf = s => { const m = /(\d+)/.exec(String(s || '')); return m ? +m[1] : 0; };
let IS_INDEX = false, IS_LAB = false;                 /* set in the 'db' feature: CyberApp.page / .name are only known once the page has started */
const EMBED = window.parent && window.parent !== window;
/* WEEK + BUTTON the student pressed on the weeks page (Cyberindex adds ?wk=10&slot=CS-TEST to the lab's address) */
const LAUNCH = (() => { const w = App.params && App.params.get('wk'); if (w === null || w === undefined || w === '' || isNaN(+w)) return null; return { week: +w, slot: String(App.params.get('slot') || '').slice(0, 30) }; })();
/* name of a week button, same rules as the weeks page: AI weeks, flowchart weeks, command-lab weeks, CMD / role-play weeks */
/* a flowchart key -> the week button it belongs to: Week1..6-Flowchart = LAB-3 of week n+1; a flowchart with a "week" field (Week10..16) = the HW button of that week */
function flowInfo(key) {
  const m = /^Week(\d+)-Flowchart$/i.exec(String(key || '')); if (!m) return null; const f = (D.flowcharts || {})[key] || {};
  return f.week ? { id: 'FLOW-HW-' + f.week, week: +f.week, slot: 'HW' } : { id: 'FLOW-' + (+m[1] + 1), week: +m[1] + 1, slot: 'LAB-3' };
}
function unitLabel(week, slot) {
  const B = D.book || {}, w = +week || 0, inR = r => Array.isArray(r) && w >= r[0] && w <= r[1];
  if (/^PROJECT-/.test(slot)) { const P = B.projects || {}, p = slot === 'PROJECT-Q2' ? P.project2 : P.project; return (p && p.title) || slot; }
  if ((B.aiWeeks || []).map(String).indexOf(String(w)) >= 0) return 'AI LAB';
  if (inR(B.flowchartHwWeeks) && slot === 'HW' && (D.flowcharts || {})['Week' + w + '-Flowchart']) return B.flowchartHwButton || 'HW-CYBER FLOWCHART';
  if (inR(B.flowchartWeeks) && slot === 'LAB-3') return B.flowchartButton || 'FLOWCHART';
  if (inR(B.commandLabWeeks)) return (B.commandSlotLabels || {})[slot] || slot;
  if (B.cmdFromWeek && w >= B.cmdFromWeek) { if (slot === 'LAB-3') return 'CMD-LAB-3'; if (slot === 'CS-TEST') return 'ROLE-PLAY'; }
  const sl = (B.slots || []).filter(x => x.key === slot)[0];
  return (sl && (sl.show || sl.key)) || slot || 'LAB';
}
const shortLabel = l => String(l || '').replace(/^WK-\d+-/i, '');

/* =====================================================================================================================
   2. LAB CATALOGUE — every lab and its steps, built from cyber-data.js (+ the worksheets module when it is on the page)
   ===================================================================================================================== */
const cwGet = () => { try { return window.CyberWorksheets || (window.parent && window.parent !== window && window.parent.CyberWorksheets) || null; } catch (_) { return null; } };   /* the worksheets steps live in the weeks page when the dashboard is opened inside it */
function buildCatalog() {
  const out = [], seen = {};
  const add = o => { if (o && o.lab_id && !seen[o.lab_id]) { seen[o.lab_id] = 1; out.push(o); } };
  (D.commandLabs || []).forEach(l => {
    const m = /^WK-(\d+)-L(\d+)/i.exec(l.id || ''), ct = l.cyberTest || {};
    add({ lab_id: l.id, module: 'command', week: m ? +m[1] : 0, slot: m ? 'LAB-' + m[2] : '', title: plain(l.title), topic: 'Cyber Command Center',
      steps: ((l.offense && l.offense.steps) || []).map(s => 'Offense: ' + plain(s.action)).concat(((l.defense && l.defense.steps) || []).map(s => 'Defense: ' + plain(s.action)), ['Cyber Test']),
      quiz_max: (ct.mcqs || []).length + (ct.matching || []).length });
  });
  Object.keys(D.flowcharts || {}).forEach(k => {
    const fi = flowInfo(k) || { id: 'FLOW-0', week: 0, slot: 'LAB-3' }, w = fi.week, f = D.flowcharts[k];
    add({ lab_id: fi.id, module: 'flowchart', week: w, slot: fi.slot, title: plain(f.flowchartTitle || k), topic: 'Flowchart Tool',
      steps: (f.steps || []).map((x, i) => String(x.title || '').split('>>')[0].trim() || 'Step ' + (i + 1)) });
  });
  const sim = (D.roleplay && D.roleplay.simulation) || {};
  (sim.roles || []).forEach(r => add({ lab_id: 'ROLE-' + r.role_id, module: 'roleplay', week: weekOf(r.week_label), slot: 'ROLE-PLAY', title: plain(r.role_name), topic: plain(r.organization || r.org_label || ''),
    steps: (r.steps || []).slice(0, 7).map(x => plain(x['Station Name']) + ' — ' + plain(x.Task)) }));
  ((D.cmdLab && D.cmdLab.labs) || []).forEach(l => add({ lab_id: l.id, module: 'cmdlab', week: 0, slot: 'CMD-LAB', title: plain(l.title), topic: plain(l.topic),
    steps: (l.steps || []).filter(x => x.type !== 'end').map((x, i) => x.title || plain(x.instruction) || 'Step ' + (i + 1)) }));
  const W = cwGet();
  ((D.worksheets && D.worksheets.labs) || []).forEach(l => add({ lab_id: l.id, module: 'worksheets', week: +l.week || 0, slot: l.slot || '', title: plain(l.title), topic: plain(l.topic),
    steps: W && W.PARTS ? (l.parts || []).reduce((a, p) => a.concat(((W.PARTS[p] && W.PARTS[p].steps) || []).map(s => plain((W.PARTS[p].title || p) + ' — ' + s.t))), []) : [] }));
  add({ lab_id: 'PBL-Q1', module: 'pbl', week: 0, slot: 'PROJECT', title: 'Quarter 1 Project', topic: 'PBL', steps: [] });
  return out;
}

/* =====================================================================================================================
   3. TRACKER — CyberApp.track
   ===================================================================================================================== */
const T = {
  cfg: CFG,
  catalog: buildCatalog,
  sources: [],           /* step lists: [{id, fn}]                */
  counters: [],          /* [{id, fn}] -> { mistakes, hints }      */
  metricFns: [],         /* fn() -> { quiz_score, quiz_max, ... } */
  providers: {},         /* kind -> fn() -> object               */
  S: null,               /* the running session                  */
  loaded: null,          /* lab told by 'lab:loaded' / 'lab:open'  */
  lastInput: Date.now(), lastTick: Date.now(),
  files: 0, started: false
};
App.track = T;

/* ---- registration (called by labs) ---- */
T.source = function (fn, id) { id = id || 'src' + T.sources.length; T.sources = T.sources.filter(s => s.id !== id); if (typeof fn === 'function') T.sources.push({ id, fn }); };
T.countersFrom = function (fn, id) { id = id || 'cnt'; T.counters = T.counters.filter(s => s.id !== id); if (typeof fn === 'function') T.counters.push({ id, fn }); };
T.metrics = function (fn, id) { id = id || 'm' + T.metricFns.length; T.metricFns = T.metricFns.filter(m => m.id !== id); if (typeof fn === 'function') T.metricFns.push({ id, fn }); };
T.provide = function (kind, fn) { T.providers[kind] = fn; };
(App._stepSrc || []).forEach((fn, i) => T.source(fn, 'panel' + i));   /* panels made before this file loaded */

/* ---- helpers on the running session ---- */
const student = () => App.student.get();
const ready = () => App.student.complete();
function stepList() {
  for (const s of T.sources) { let l = []; try { l = s.fn() || []; } catch (_) {} if (l.length) return l; }
  return [];
}
function counts() {
  let m = 0, h = 0, any = false;
  T.counters.forEach(c => { try { const x = c.fn() || {}; m += +x.mistakes || 0; h += +x.hints || 0; any = true; } catch (_) {} });
  if (!any && window.Cybi && Cybi.stats) { try { const x = Cybi.stats(); m = x.mistakes || 0; h = x.hints || 0; } catch (_) {} }
  return { m, h };
}
function metricsNow() {
  const o = {};
  T.metricFns.forEach(m => { try { Object.assign(o, m.fn() || {}); } catch (_) {} });
  return o;
}

/* ---- which lab is running? ---- */
const ADAPT = {
  command: () => T.loaded,
  flowchart: () => T.loaded && Object.assign({}, T.loaded, { id: flowInfo(T.loaded.id) ? flowInfo(T.loaded.id).id : T.loaded.id }),
  roleplay: () => { const r = window.__rp && __rp.role && __rp.role(); return r ? { id: 'ROLE-' + r.role_id, title: plain(r.role_name), module: 'roleplay', week: weekOf(r.week_label) } : null; },
  cmdlab: () => { const l = window.__rl && __rl.lab && __rl.lab(); return l ? { id: l.id, title: plain(l.title), module: 'cmdlab', week: 0 } : null; },
  pbl: () => ({ id: 'PBL-Q1', title: 'Quarter 1 Project', module: 'pbl', week: 0 }),
  worksheets: () => T.loaded && T.loaded.module === 'worksheets' ? T.loaded : null
};
const resolveLab = () => { const f = ADAPT[App.page === 'index' ? 'worksheets' : App.name]; try { return f ? f() : null; } catch (_) { return null; } };

/* ---- session lifecycle ---- */
function begin(lab) {
  const st = student(), cat = T.catalogIndex[lab.id] || {};
  /* the lab is stored under the week card + button that opened it; the lab's own week/slot (cat_week / cat_slot) only fills the catalogue */
  const L = lab.launch || LAUNCH, week = L ? L.week : (lab.week || cat.week || 0);
  const slot = L && L.slot ? L.slot : (lab.module === 'roleplay' || cat.module === 'roleplay' ? 'CS-TEST' : cat.slot || '');
  T.S = { id: rid(), labId: lab.id, title: lab.title || cat.title || lab.id, module: lab.module || App.name, week, slot, cat_week: cat.week || lab.week || 0, cat_slot: cat.slot || '', topic: cat.topic || '',
    sid: st.sid, name: st.name, grade: st.grade, startedAt: Date.now(), lastActive: Date.now(), activeSec: 0,
    steps: [], mistakes: 0, hints: 0, base: counts(), prev: counts(), completed: false, completedAt: 0, dirty: true, files: 0, events: 0, answers: {},
    shotReady: (lab.module || App.name) === 'worksheets' ? (T._simAt && Date.now() - T._simAt < 90000 ? Date.now() + 1800 : 0) : Date.now() + 3000, beforeDone: false, afterDue: 0, afterShot: '', afterNew: false, afterAt: 0 };
  shotWarm();
  event('lab_open', { detail: T.S.title });
  queueSession(); publish(T.S);
  if (IS_LAB) { Bar.want = { week, slot }; ownBar(); }
}
function end(why) {
  const S = T.S; if (!S) return;
  if (!S.completed) S.status = 'abandoned';
  event(why || 'lab_close', { detail: S.completed ? 'completed' : 'left at ' + S.steps.filter(x => x.ok).length + '/' + S.steps.length });
  pushAfter(S); queueSession(true); publish(S, true); T.S = null; flushSoon(300);
}
function sessionItem(S) {
  const done = S.steps.filter(x => x.ok).length, m = metricsNow();
  const extra = Object.assign({}, m); delete extra.quiz_score; delete extra.quiz_max;
  const it = { t: 'session', session_id: S.id, lab_id: S.labId, lab_title: S.title, module: S.module, week: S.week, status: S.completed ? 'completed' : (S.status || 'in_progress'),
    started_at: iso(S.startedAt), last_active: iso(S.lastActive), completed_at: S.completed ? iso(S.completedAt) : '', active_seconds: Math.round(S.activeSec),
    steps_done: done, steps_total: S.steps.length, mistakes: S.mistakes, hints: S.hints, quiz_score: +m.quiz_score || 0, quiz_max: +m.quiz_max || 0, files_saved: S.files,
    extra_json: Object.keys(extra).length ? JSON.stringify(extra) : '', app_version: APP_VERSION, client: (navigator.userAgent || '').replace(/^Mozilla\/5\.0 /, '').slice(0, 110) };
  if (S.steps.length) it.steps = S.steps.map(x => x.title);          /* always sent: queued snapshots replace each other, and the server learns the lab's steps from it */
  it.slot = S.slot; it.topic = S.topic; it.cat_week = S.cat_week; it.cat_slot = S.cat_slot; it.unit_label = unitLabel(S.week, S.slot);
  return it;
}
function queueSession(final) {
  const S = T.S; if (!S) return;
  const it = sessionItem(S);
  push('session|' + S.id, it, S);
  S.dirty = false;
}
function queueStep(S, i) {
  const x = S.steps[i];
  push('step|' + S.id + '|' + x.key, { t: 'step', session_id: S.id, lab_id: S.labId, step_no: i + 1, step_key: x.key, step_title: x.title, status: x.ok ? 'done' : 'open',
    first_seen_at: iso(x.firstSeen), done_at: x.ok ? iso(x.doneAt) : '', seconds_on_step: Math.round(x.secs), mistakes: x.mistakes, hints: x.hints }, S);
}

function tick() {
  const now = Date.now(), dt = Math.min(5000, now - T.lastTick); T.lastTick = now;
  /* 1. which lab? */
  const lab = resolveLab(), S = T.S;
  if (IS_LAB && lab && lab.id && !Bar.want) { Bar.want = { week: LAUNCH ? LAUNCH.week : lab.week || 0, slot: LAUNCH && LAUNCH.slot ? LAUNCH.slot : lab.module === 'roleplay' ? 'CS-TEST' : (T.catalogIndex[lab.id] || {}).slot || '' }; ownBar(); }
  if (lab && lab.id && ready()) {
    if (!S || S.labId !== lab.id) { if (S) end('lab_switch'); begin(lab); }
  } else if (S && !lab) { end('lab_close'); }
  if (S && !ready()) { /* student cleared their details: stop */ }
  const cur = T.S; if (!cur) return;
  const st = student(); if (st.sid !== cur.sid) { end('student_changed'); return; }
  /* 2. active time */
  const active = !document.hidden && now - T.lastInput < CFG.idleSeconds * 1000;
  if (active) { cur.activeSec += dt / 1000; cur.lastActive = now; }
  const busy = !document.hidden && now - T.lastInput < 8000;       /* the current column of the master table flashes while the student is doing something */
  if (Bar.owner) Bar.setAct(busy);
  else if (EMBED && T.busy !== busy) { T.busy = busy; postParent({ type: 'cyberlab-active', on: busy }); }
  /* 3. steps */
  const list = stepList();
  if (list.length) {
    if (cur.steps.length !== list.length) {                          /* first sight, or the list grew */
      list.forEach((x, i) => { if (!cur.steps[i]) cur.steps[i] = { key: 's' + String(i + 1).padStart(2, '0'), title: plain(x.t).slice(0, 160) || 'Step ' + (i + 1), ok: false, firstSeen: i === 0 ? now : 0, doneAt: 0, secs: 0, mistakes: 0, hints: 0 }; });
      cur.steps.length = list.length; cur.dirty = true;
    }
    list.forEach((x, i) => {
      const s = cur.steps[i]; if (!s) return;
      if (x.t && plain(x.t).slice(0, 160) !== s.title && !s.ok) s.title = plain(x.t).slice(0, 160);
      if (!!x.ok && !s.ok) {
        s.ok = true; s.doneAt = now; if (!s.firstSeen) s.firstSeen = now; cur.dirty = true;
        const nx = cur.steps[i + 1]; if (nx && !nx.firstSeen) nx.firstSeen = now;
        queueStep(cur, i); flushSoon(8000); cur.afterDue = now + 2600;
      }
    });
    const open = cur.steps.findIndex(s => !s.ok), at = open < 0 ? cur.steps.length - 1 : open;
    if (open >= 0 && !cur.steps[open].firstSeen) cur.steps[open].firstSeen = now;
    if (active && cur.steps[at] && !cur.steps[at].ok) cur.steps[at].secs += dt / 1000;
    /* 4. mistakes + hints -> the step the student is on */
    const c = counts(), dm = c.m - cur.prev.m, dh = c.h - cur.prev.h;
    if (dm > 0 || dh > 0) {
      const s = cur.steps[at]; if (s) { s.mistakes += Math.max(0, dm); s.hints += Math.max(0, dh); queueStep(cur, at); }
      cur.mistakes += Math.max(0, dm); cur.hints += Math.max(0, dh); cur.dirty = true;
    }
    cur.prev = c;
    /* 5. finished? */
    if (!cur.completed && cur.steps.length && cur.steps.every(s => s.ok)) {
      cur.completed = true; cur.completedAt = now; cur.dirty = true;
      event('lab_complete', { detail: Math.round(cur.activeSec) + ' s active' });
      queueSession(); flushSoon(2500); cur.afterDue = now + 2200;
    }
  }
  publish(cur); shotTick(cur, now);                                                    /* master table: live state of this unit */
  /* 6. work products, every ~8 s */
  T.n = (T.n || 0) + 1; if (T.n % 8 === 0) snapshotProviders(cur);
  if (cur.dirty && now - (cur.lastQueued || 0) > 5000) { cur.lastQueued = now; queueSession(); }
}
function snapshotProviders(S) {
  Object.keys(T.providers).forEach(kind => {
    let data; try { data = T.providers[kind](); } catch (_) { return; }
    if (data == null) return;
    let json; try { json = JSON.stringify(data, (k, v) => typeof v === 'string' && v.length > 3000 ? (v.indexOf('data:') === 0 ? '[image]' : v.slice(0, 3000)) : v); } catch (_) { return; }
    if (!json || json === '{}' || json === '[]' || json === S['art_' + kind]) return;
    S['art_' + kind] = json; push('artifact|' + S.id + '|' + kind, { t: 'artifact', session_id: S.id, lab_id: S.labId, kind, data: json }, S);
  });
}

/* ---- lab screenshots for the portfolio: "before" = the simulation as it opens, "after" = its latest state (taken after each finished step, sent when the lab is finished / left) ----
   The page is drawn by the browser itself (SVG foreignObject), so 3D CSS, sidebars and the mission panel come out exactly as the student sees them. Needs no library. */
const Shot = { cache: new Map(), busy: false, on: CFG.shots !== false, W: 960, MAX: 172000 };
function shotFetch(url, as) {
  const k = as + '|' + url; if (Shot.cache.has(k)) return Shot.cache.get(k);
  const p = (async () => { try {
    const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 6000), r = await fetch(url, { signal: ctl.signal, credentials: 'omit' }); clearTimeout(tm); if (!r.ok) return '';
    if (as === 'text') return await r.text();
    const b = await r.blob(); if (b.size > 3.5e6) return '';
    return await new Promise(res => { const f = new FileReader(); f.onload = () => res(String(f.result)); f.onerror = () => res(''); f.readAsDataURL(b); });
  } catch (_) { return ''; } })();
  Shot.cache.set(k, p); return p;
}
const shotAbs = (u, base) => { try { return new URL(u, base || document.baseURI).href; } catch (_) { return ''; } };
/* css text with every url(...) turned into a data URL (the image drawn from the SVG cannot load anything from the web) */
async function shotCss(css, base, fontsOnly) {
  const urls = new Set(); css.replace(/url\(\s*(['"]?)(?!data:|#)([^)'"]+)\1\s*\)/g, (m, q, u) => { urls.add(u); return m; });
  const map = {}; await Promise.all([...urls].map(async u => { const a = shotAbs(u, base); map[u] = a ? await shotFetch(a, 'data') : ''; }));
  return css.replace(/url\(\s*(['"]?)(?!data:|#)([^)'"]+)\1\s*\)/g, (m, q, u) => map[u] ? 'url("' + map[u] + '")' : 'none');
}
async function shotSheets() {                               /* all style rules of the page + its linked sheets (icon + web fonts), ready for the SVG */
  let out = '';
  for (const sh of Array.from(document.styleSheets)) {
    let css = '', base = sh.href || document.baseURI;
    try { css = Array.from(sh.cssRules).map(r => r.cssText).join('\n'); } catch (_) { css = ''; }
    if (!css && sh.href) { const t = await shotFetch(sh.href, 'text'); if (t) css = t.replace(/\/\*[\s\S]*?\*\//g, ''); }       /* a cross-origin sheet (Font Awesome, Google Fonts) is read as text (they allow it) */
    if (!css) continue;
    if (sh.href && /fonts\.googleapis|font-awesome|fontawesome/i.test(sh.href)) {                    /* keep the latin fonts only: much smaller */
      css = css.replace(/@font-face\s*\{[^}]*\}/g, b => { const ur = /unicode-range:\s*([^;}]+)/i.exec(b); return !ur || /U\+0000|U\+0020|U\+F0|U\+E0|U\+F/i.test(ur[1]) ? b : ''; });
    }
    out += await shotCss(css, base) + '\n';
  }
  return out;
}
/* a copy of every picture stays in this browser (IndexedDB), so the portfolio works on the same computer even before the new Apps Script is deployed */
let _sdP = null;
const sdOpen = () => _sdP || (_sdP = new Promise(res => { try { const r = indexedDB.open('cybi-shots', 1); r.onupgradeneeded = () => r.result.createObjectStore('s', { keyPath: 'k' }); r.onsuccess = () => res(r.result); r.onerror = () => res(null); r.onblocked = () => res(null); } catch (_) { res(null); } }));
async function sdPut(S, kind, data) { const db = await sdOpen(); if (!db) return; try { db.transaction('s', 'readwrite').objectStore('s').put({ k: S.sid + '|' + S.id + '|' + kind, sid: S.sid, session_id: S.id, lab_id: S.labId, week: S.week, slot: S.slot, kind, taken_at: new Date().toISOString(), data }); } catch (_) {} }
T.localShots = async sid => { const db = await sdOpen(); if (!db) return []; return new Promise(res => { const out = []; try { const q = db.transaction('s').objectStore('s').openCursor(); q.onsuccess = e => { const c = e.target.result; if (c) { if (c.value.sid === sid) out.push(c.value); c.continue(); } else res(out); }; q.onerror = () => res(out); } catch (_) { res(out); } }); };
/* second way to take the picture when the browser refuses the first: html2canvas (loaded from cdnjs when needed; flat pages only, no 3D) */
let _h2c = null;
const shotH2C = () => _h2c || (_h2c = new Promise(res => { if (window.html2canvas) return res(window.html2canvas); const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js'; s.onload = () => res(window.html2canvas || null); s.onerror = () => res(null); document.head.appendChild(s); setTimeout(() => res(window.html2canvas || null), 12000); }));
async function shotTake2() {
  const h = await shotH2C(); if (!h) return null;
  const W = innerWidth, H = innerHeight, cv = await h(document.documentElement, { logging: false, useCORS: true, backgroundColor: '#0B1220', width: W, height: H, windowWidth: W, windowHeight: H, x: scrollX, y: scrollY, scale: Math.min(1, Shot.W / W) });
  for (let q = 0.62; q > 0.3; q -= 0.08) { const o = cv.toDataURL('image/jpeg', q); if (o.length <= Shot.MAX) return { data: o, w: cv.width, h: cv.height }; }
  return null;
}
let _shotSheetsP = null;
const shotWarm = () => { if (!Shot.on) return; if (!_shotSheetsP) _shotSheetsP = shotSheets().catch(() => ''); return _shotSheetsP; };
async function shotTake() {
  const W = innerWidth, H = innerHeight; if (W < 300 || H < 200) return null;
  const root = document.documentElement, clone = root.cloneNode(true);
  /* live state that a clone does not carry */
  const lv = root.querySelectorAll('input,textarea,select'), cv = clone.querySelectorAll('input,textarea,select');
  lv.forEach((e, i) => { const c = cv[i]; if (!c) return; try {
    if (e.tagName === 'TEXTAREA') c.textContent = e.value;
    else if (e.tagName === 'SELECT') Array.from(c.options).forEach((o, j) => { if (e.options[j] && e.options[j].selected) o.setAttribute('selected', ''); else o.removeAttribute('selected'); });
    else if (e.type === 'checkbox' || e.type === 'radio') { if (e.checked) c.setAttribute('checked', ''); else c.removeAttribute('checked'); }
    else c.setAttribute('value', e.value);
  } catch (_) {} });
  const lc = root.querySelectorAll('canvas'), cc = clone.querySelectorAll('canvas');
  lc.forEach((e, i) => { const c = cc[i]; if (!c) return; try { const im = document.createElement('img'); im.src = e.toDataURL('image/png'); im.className = c.className; im.setAttribute('style', c.getAttribute('style') || ''); if (e.width) im.setAttribute('width', e.width); if (e.height) im.setAttribute('height', e.height); c.replaceWith(im); } catch (_) {} });
  clone.querySelectorAll('script,iframe,noscript,link,style,video,audio,object,embed,base').forEach(n => n.remove());
  const imgs = Array.from(clone.querySelectorAll('img[src]'));
  await Promise.all(imgs.map(async im => { const s = im.getAttribute('src') || ''; im.removeAttribute('srcset'); im.removeAttribute('loading'); if (/^data:/.test(s)) return; const d = await shotFetch(shotAbs(s), 'data'); if (d) im.setAttribute('src', d); else im.removeAttribute('src'); }));
  const sty = Array.from(clone.querySelectorAll('[style*="url("]')); await Promise.all(sty.map(async n => { n.setAttribute('style', await shotCss(n.getAttribute('style') || '', document.baseURI)); }));
  let css = (await shotWarm()) || '';
  css = css.replace(/:root\b/g, 'html:not(.zz)').split(':not(svg *)').join(':not(.zz2)');      /* inside an SVG image :root is the <svg>, and every element has an svg ancestor */
  const st = document.createElement('style'); st.textContent = css + '\n*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}';
  (clone.querySelector('head') || clone).appendChild(st);
  clone.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><foreignObject x="0" y="0" width="${W}" height="${H}">${new XMLSerializer().serializeToString(clone)}</foreignObject></svg>`;
  const draw = url => new Promise((res, rej) => { const im = new Image(), tm = setTimeout(() => rej(new Error('timeout')), 9000); im.decoding = 'sync'; im.onload = () => { clearTimeout(tm); res(im); }; im.onerror = () => { clearTimeout(tm); rej(new Error('img')); }; im.src = url; });
  const cw0 = Math.min(Shot.W, W), ch0 = Math.round(H * cw0 / W);
  const paint = im => { for (let k = 0, sc = 1; k < 2; k++, sc *= 0.8) {
      const cw = Math.round(cw0 * sc), ch = Math.round(ch0 * sc), c = document.createElement('canvas'); c.width = cw; c.height = ch;
      const g = c.getContext('2d'); g.fillStyle = '#0B1220'; g.fillRect(0, 0, cw, ch); g.drawImage(im, 0, 0, cw, ch);
      for (let q = 0.62; q > 0.3; q -= 0.08) { const o = c.toDataURL('image/jpeg', q); if (o.length <= Shot.MAX) return { data: o, w: cw, h: ch }; } }
    return null; };
  let url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' })), im;
  try { im = await draw(url); try { return paint(im); } catch (_) { URL.revokeObjectURL(url); url = ''; im = await draw('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)); return paint(im); } }
  finally { if (url) URL.revokeObjectURL(url); }
}
function pushShot(S, kind, data) { push('shot|' + S.id + '|' + kind, { t: 'shot', session_id: S.id, lab_id: S.labId, week: S.week, slot: S.slot, kind, data }, S); flushSoon(4000); }
function pushAfter(S) { if (S && S.afterShot && S.afterNew) { S.afterNew = false; S.afterAt = Date.now(); pushShot(S, 'after', S.afterShot); } }
async function shotRun(S, kind) {
  Shot.busy = true;
  try {
    let r = null; try { r = await shotTake(); } catch (e) { Shot.err = 'native: ' + String(e && e.message || e); console.warn('[shots] the page picture failed, trying html2canvas:', Shot.err); }
    if (!r) { try { r = await shotTake2(); } catch (e) { Shot.err = (Shot.err || '') + ' | h2c: ' + String(e && e.message || e); } }
    if (!r) { Shot.fail = (Shot.fail || 0) + 1; console.warn('[shots] no picture could be taken: ' + (Shot.err || 'unknown')); return; }
    Shot.n = (Shot.n || 0) + 1; Shot.err = '';
    sdPut(S, kind, r.data);
    if (kind === 'before') pushShot(S, 'before', r.data); else { S.afterShot = r.data; S.afterNew = true; if (S.completed || T.S !== S) pushAfter(S); }
  } catch (e) { Shot.err = String(e && e.message || e); console.warn('[shots]', Shot.err); }
  finally { Shot.busy = false; }
}
const shotBlocked = () => Array.from(document.querySelectorAll('.ag-gate,#briefOk')).some(e => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden');   /* the welcome / scenario "LOAD CYBER LAB" screens are not the simulation */
function shotTick(S, now) {
  if (!Shot.on || Shot.busy || document.hidden) return;
  if (shotBlocked()) S.unb = 0; else if (!S.unb) S.unb = now;
  if (!S.beforeDone && S.shotReady && S.unb && now >= S.shotReady && now - S.unb >= 1500) { S.beforeDone = true; shotRun(S, 'before'); return; }
  if (S.afterDue && now >= S.afterDue) { S.afterDue = 0; shotRun(S, 'after'); return; }
  if (S.afterNew && !S.completed && now - (S.afterAt || 0) > 60000) pushAfter(S);
}
/* a lab says "the simulation is on screen now" (worksheets: after the student pressed Start); every other lab is ready 3 s after it opens */
T.simReady = function () { const S = T.S; if (S) { if (!S.shotReady) S.shotReady = Date.now() + 1800; } else T._simAt = Date.now(); };   /* the lab can be on screen a moment before its session starts */
T.shot = kind => { const S = T.S; if (S && Shot.on) return shotRun(S, kind === 'before' ? 'before' : 'after'); };
T.shotStatus = () => ({ on: Shot.on, busy: Shot.busy, taken: Shot.n || 0, failed: Shot.fail || 0, err: Shot.err || '' });

/* ---- calls a lab can make ---- */
function event(type, o) {
  const S = T.S; if (!S || S.events > 80 && type === 'mistake') return;
  S.events++;
  push('event|' + S.id + '|' + S.events + '|' + type, { t: 'event', ts: iso(), session_id: S.id, lab_id: S.labId, type, step_key: (S.steps.find(s => !s.ok) || {}).key || '', detail: plain((o && o.detail) || '').slice(0, 300) }, S);
}
T.event = event;
T.answer = function (a) {
  const S = T.S; if (!S) return;
  const key = String(a.qid || 'q'); S.answers[key] = 1;
  push('answer|' + S.id + '|' + key, { t: 'answer', session_id: S.id, lab_id: S.labId, qid: key, q_type: a.q_type || 'other', question: plain(a.question), student_answer: plain(a.student_answer),
    correct_answer: plain(a.correct_answer), is_correct: a.is_correct === undefined ? null : !!a.is_correct, points: +a.points || 0, max_points: +a.max_points || 0, needs_marking: !!a.needs_marking, answered_at: iso() }, S);
  flushSoon(10000);
};
T.file = function (name) {
  const S = T.S; if (!S) return; S.files++; S.dirty = true;
  event(/certificate/i.test(name) ? 'cert_saved' : 'pdf_saved', { detail: name }); queueSession(); flushSoon(3000);
};
T.session = () => T.S && { id: T.S.id, lab: T.S.labId, steps: T.S.steps.map(s => ({ t: s.title, ok: s.ok, m: s.mistakes, h: s.hints })), mistakes: T.S.mistakes, hints: T.S.hints, completed: T.S.completed, seconds: Math.round(T.S.activeSec) };

/* =====================================================================================================================
   3b. MASTER TABLE — 2 rows (heading + this student's live status), fixed at the bottom of every lab.
       One column per button of the week card the student chose. It updates every second while the student works.
       Who draws it:  the weeks page (Cyberindex) draws it under the lab frame and the lab pages send their status to it
                      (postMessage 'cyberlab-status'); a lab page opened on its own draws it itself.
   ===================================================================================================================== */
const UK = 'cybi-units', CK = 'cybi-unitcat', BAR_GAP = 0, PDF_POINTS = 4;   /* page bottom margin = table row height + BAR_GAP (px); the table lies over that margin */
const U = { sid: '', map: {}, synced: {} };          /* this student's units: 'week|slot' -> { week, slot, label, best, live, opened } */
const ukey = (w, sl) => (+w || 0) + '|' + (sl || '');
function unitsLoad(sid) {
  if (U.sid === sid) return;
  U.sid = sid; U.map = {};
  try { const m = (JSON.parse(LS.get(UK) || '{}') || {})[sid] || {}; Object.keys(m).forEach(k => { U.map[k] = { week: m[k].week, slot: m[k].slot, label: m[k].label, best: m[k].best || null, live: null, opened: !!m[k].opened, pdf: !!m[k].pdf }; }); } catch (_) {}
}
function unitsSave() {
  if (!U.sid) return;
  try {
    const all = JSON.parse(LS.get(UK) || '{}') || {}, m = {};
    Object.keys(U.map).forEach(k => { const u = U.map[k]; m[k] = { week: u.week, slot: u.slot, label: u.label, best: u.best, opened: u.opened, pdf: !!u.pdf }; });
    delete all[U.sid]; all[U.sid] = m; const ks = Object.keys(all); if (ks.length > 40) delete all[ks[0]];
    LS.set(UK, JSON.stringify(all));
  } catch (_) {}
}
const bestOf = (a, b) => !a ? b : !b ? a : (b.status === 'completed' && a.status !== 'completed') ? b : (a.status === 'completed' && b.status !== 'completed') ? a : (b.pct > a.pct ? b : a);
function unitGet(week, slot, create) {
  const k = ukey(week, slot); let u = U.map[k];
  if (!u && create) u = U.map[k] = { week: +week || 0, slot: slot || '', label: unitLabel(week, slot), best: null, live: null, opened: false, pdf: false };
  return u;
}
function snap(S) {
  const done = S.steps.filter(x => x.ok).length, total = S.steps.length;
  return { done, total, pct: total ? Math.round(done / total * 100) : 0, status: S.completed ? 'completed' : 'in_progress', mis: S.mistakes, hints: S.hints, lab: S.labId, title: S.title, files: S.files || 0 };
}
/* What did the student just do, judged against the steps (the lab's rubric)? -> what the little agent "writes" into the table.
   done = a step was completed · mis = a mistake on the step the student is on · hint = a hint was used · complete = the whole lab · start = lab opened / resumed */
function editOf(S, sn) {
  const p = S.edPrev || { seen: false, pct: 0, mis: 0, hints: 0, ok: [], completed: false };
  const ok = S.steps.map(x => !!x.ok), cut = (t, n) => { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1) + '…' : t; };
  const fresh = ok.map((v, i) => v && !p.ok[i] ? i : -1).filter(i => i >= 0), at = ok.findIndex(v => !v), cur = at >= 0 ? S.steps[at] : null;
  let ev = null;
  if (!p.seen) ev = { kind: 'start', text: sn.done ? 'Resumed · ' + sn.done + '/' + sn.total + ' steps already done' : 'Lab opened · ' + (sn.total || '?') + ' steps to complete' };
  else if (sn.status === 'completed' && !p.completed) ev = { kind: 'complete', text: 'Lab complete · ' + sn.done + '/' + sn.total + ' steps · ' + sn.mis + ' mistake' + (sn.mis === 1 ? '' : 's') + ' · ' + sn.hints + ' hint' + (sn.hints === 1 ? '' : 's') };
  else if (fresh.length) ev = { kind: 'done', text: (fresh.length > 1 ? fresh.length + ' steps done' : 'Step ' + (fresh[0] + 1) + ' done') + ' · ' + cut(S.steps[fresh[fresh.length - 1]].title, 34) + ' · ' + sn.done + '/' + sn.total };
  else if (sn.mis > p.mis) ev = { kind: 'mis', text: 'Mistake' + (cur ? ' on step ' + (at + 1) + ' · ' + cut(cur.title, 30) : '') + ' · ' + sn.mis + ' so far' };
  else if (sn.hints > p.hints) ev = { kind: 'hint', text: 'Hint used' + (cur ? ' on step ' + (at + 1) : '') + ' · ' + sn.hints + ' so far' };
  else if (sn.files > 0 && !p.files) ev = { kind: 'done', text: 'Work saved · ' + sn.files + ' file' + (sn.files === 1 ? '' : 's') };
  if (ev) ev.from = p.pct;
  S.edPrev = { seen: true, pct: sn.pct, mis: sn.mis, hints: sn.hints, ok, completed: sn.status === 'completed', files: sn.files };
  return ev;
}
/* called every second by the tracker: only does work when something changed */
function publish(S, ended) {
  if (!S) return;
  const sn = snap(S), sig = [sn.done, sn.total, sn.status, sn.mis, sn.hints, sn.files, ended ? 1 : 0].join('|');
  if (S.sig === sig) return; S.sig = sig;
  unitsLoad(S.sid);
  const u = unitGet(S.week, S.slot, true);
  const ev = ended ? null : editOf(S, sn);
  u.best = bestOf(u.best, sn); u.live = ended ? null : sn; u.opened = true; if (sn.files > 0) u.pdf = true; unitsSave();
  if (Bar.owner) { if (ev) Bar.edit(ev, u.week, u.slot); Bar.render(); }
  else if (EMBED) postParent({ type: 'cyberlab-status', sid: S.sid, unit: { week: u.week, slot: u.slot, label: u.label, best: u.best, live: u.live, opened: true, pdf: !!u.pdf, ed: ev } });
}
const postParent = m => { try { window.parent.postMessage(m, '*'); } catch (_) {} };

function barColumns(week) {
  let cat = [];
  if (App.units) cat = App.units(); else { try { cat = JSON.parse(LS.get(CK) || '[]') || []; } catch (_) {} }
  cat = cat.filter(c => +c.week === +week).map(c => ({ week: +c.week, slot: c.slot, label: shortLabel(c.label), available: c.available !== false }));
  if (!cat.length && !App.units) cat = (D.book && D.book.slots || []).map(x => ({ week: +week, slot: x.key, label: unitLabel(week, x.key), available: true }));
  Object.keys(U.map).forEach(k => { const u = U.map[k]; if (+u.week === +week && !cat.some(c => c.slot === u.slot)) cat.push({ week: u.week, slot: u.slot, label: u.label, available: true }); });
  if (Bar.slot && !cat.some(c => c.slot === Bar.slot)) cat.push({ week: +week, slot: Bar.slot, label: unitLabel(week, Bar.slot), available: true });
  return cat;
}
/* the agent: a round white head, dark visor, two cyan eyes (no arms) */
const ED_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="10" r="8" fill="#f1f5f9"/><rect x="3.5" y="6.5" width="11" height="6.5" rx="3.2" fill="#0f172a"/><circle cx="7" cy="9.8" r="1.35" fill="#22d3ee"/><circle cx="11.4" cy="9.8" r="1.35" fill="#22d3ee"/><line x1="9" y1="2" x2="9" y2="0.2" stroke="#94a3b8" stroke-width="1.2"/><circle cx="9" cy=".6" r="1" fill="#f87171"/></svg>';
const Bar = {
  owner: IS_INDEX, on: false, act: false, ro: null, week: 0, slot: '', el: null, want: null, ed: null, edT: 0, bub: null,
  /* the little agent "edits" the table live: it writes the new step count into the current lab's cell (typed, with a pen), the underline grows,
     and a short note says what it just recorded (step done / mistake / hint / lab complete) */
  edit(ev, week, slot) {
    if (!ev || +week !== this.week || slot !== this.slot) return;
    this.ed = { kind: ev.kind, text: ev.text, from: +ev.from || 0, until: Date.now() + (ev.kind === 'complete' ? 4200 : 3000) };
    clearTimeout(this.edT); this.edT = setTimeout(() => { if (this.ed && Date.now() >= this.ed.until - 50) { this.ed = null; this.render(); this.note(null); } }, this.ed.until - Date.now() + 60);
    setTimeout(() => this.note(this.ed), 40);
  },
  note(e) {   /* the note bubble above the current cell (fixed to the page: the table itself clips anything that sticks out) */
    let b = this.bub;
    if (!e) { if (b) b.classList.remove('on'); return; }
    if (!b) { b = this.bub = document.createElement('div'); b.id = 'cybi-ed-b'; b.setAttribute('role', 'status'); document.body.appendChild(b); }
    const cell = this.el && this.el.querySelector('td.now'); if (!cell) return;
    const r = cell.getBoundingClientRect(), bar = this.el.getBoundingClientRect();
    b.className = 'k-' + e.kind; b.innerHTML = '<i class="ed-ag">' + ED_SVG + '</i><span>' + esc(e.text) + '</span>';
    b.style.bottom = (innerHeight - bar.top + 8) + 'px'; b.style.maxWidth = Math.min(560, innerWidth - 16) + 'px';
    b.style.left = '0px'; b.classList.add('on'); const w = b.offsetWidth;
    b.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px';
    b.style.setProperty('--ax', Math.max(14, Math.min(w - 14, r.left + r.width / 2 - parseFloat(b.style.left))) + 'px');
  },
  show(week, slot) {
    this.week = +week || 0; this.slot = slot || ''; this.on = true;
    if (!this.el) {
      this.el = document.createElement('div'); this.el.id = 'cybi-mt'; this.el.setAttribute('role', 'status'); this.el.setAttribute('aria-label', 'Live lab progress of this week');
      document.body.appendChild(this.el);
      if (!IS_INDEX && !document.getElementById('cybi-mt-font')) { const l = document.createElement('link'); l.id = 'cybi-mt-font'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Oswald:wght@500;600&display=swap'; document.head.appendChild(l); }   /* the weeks page already loads Oswald */
      App.css('cybi-mt-css', `#cybi-mt{position:fixed;left:0;right:0;bottom:0;z-index:2147483000;background:#000;color:#e2e8f0;font:500 12px/17px 'Oswald','Arial Narrow',system-ui,sans-serif;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;text-shadow:0 1px 2px rgba(0,0,0,.55)}
#cybi-mt::-webkit-scrollbar{display:none;height:0}
#cybi-mt *{font-family:'Oswald','Arial Narrow',system-ui,sans-serif}
#cybi-mt table{width:100%;border-collapse:collapse;table-layout:auto;background:transparent}
#cybi-mt tr,#cybi-mt td{background:transparent}
#cybi-mt td{position:relative;padding:0 10px 4px;text-align:center;vertical-align:middle;line-height:17px;white-space:nowrap;border-right:1px solid rgba(148,163,184,.28)}
#cybi-mt td:last-child{border-right:0}
#cybi-mt td b{display:inline;font-size:11px;letter-spacing:.06em;font-weight:600;color:#cbd5e1;margin-right:6px}
#cybi-mt td span{display:inline;font-size:12.5px;font-weight:500}
#cybi-mt td::after{content:"";position:absolute;left:8px;right:8px;bottom:1px;height:2px;border-radius:2px;background:rgba(148,163,184,.22)}
#cybi-mt td.ip::after{background:linear-gradient(90deg,#f87171 calc(var(--p) * 1%),rgba(148,163,184,.22) 0)}
#cybi-mt td.ok::after{background:#22c55e}
#cybi-mt td.mt-w::after,#cybi-mt td.mt-t::after,#cybi-mt td.mt-p::after{display:none}
#cybi-mt td.mt-w b{color:#fff;margin:0}
#cybi-mt td.mt-p b{color:#fde68a}#cybi-mt td.mt-p span{color:#fde68a;font-weight:600}
#cybi-mt td.mt-t b{color:#fde68a}#cybi-mt td.mt-t span{color:#fde68a}
#cybi-mt td.ok b,#cybi-mt td.ok span{color:#4ade80}                                  /* finished lab: green */
#cybi-mt td.ns b,#cybi-mt td.ns span,#cybi-mt td.ip b,#cybi-mt td.ip span,#cybi-mt td.op b,#cybi-mt td.op span{color:#f87171}   /* not finished: red */
#cybi-mt td.na b,#cybi-mt td.na span{color:#64748b}
#cybi-mt td.now{background:#dc2626}                                                    /* the lab the student is working in: red background */
#cybi-mt td.now b,#cybi-mt td.now span{color:#fff}                                     /* ... with white text */
#cybi-mt td.now::after{background:rgba(255,255,255,.35)}
#cybi-mt td.now.ip::after{background:linear-gradient(90deg,#fff calc(var(--p) * 1%),rgba(255,255,255,.35) 0)}
#cybi-mt td.now.ok::after{background:#fff}
#cybi-mt td.now b::before{content:"▶ "}
#cybi-mt td.now.act{animation:mtflash 1.3s ease-in-out infinite}
/* ---- the little agent editing the live table ---- */
@property --p{syntax:'<number>';inherits:false;initial-value:0}
#cybi-mt .ed-ag{display:none;width:15px;height:15px;margin:0 5px 0 0;vertical-align:-3px;position:relative}
#cybi-mt td.now .ed-ag{display:inline-block}
#cybi-mt td.now .ed-ag+b::before{content:none}
.ed-ag svg{width:15px;height:15px;display:block;overflow:visible}

#cybi-mt td.now.act .ed-ag svg{animation:edbob .6s ease-in-out infinite alternate}            /* scribbling a little while the student is active */
#cybi-mt td.now.ed .ed-ag{animation:edhop .5s ease-out}
#cybi-mt td.now.ed .ed-ag svg{animation:edbob .28s ease-in-out infinite alternate}             /* writing fast while it records a change */
#cybi-mt td.now.ed .ed-t{display:inline-block;overflow:hidden;white-space:nowrap;vertical-align:top;clip-path:inset(0 100% 0 0);animation:edtype .9s steps(var(--n,4),end) .15s forwards;position:relative}
#cybi-mt td.now.ed .ed-t::after{content:"";position:absolute;right:0;top:2px;bottom:2px;width:1.5px;background:#fde68a;animation:edcaret .45s steps(1) infinite}
#cybi-mt td.now.ed.ip.k-done{animation:edok 1.1s ease-out,edpct 1s ease-out .15s both}#cybi-mt td.now.ed.ip.k-mis{animation:edbad .7s ease-in-out,edpct 1s ease-out .15s both}#cybi-mt td.now.ed.ip.k-hint{animation:edhint 1s ease-out,edpct 1s ease-out .15s both}#cybi-mt td.now.ed.ip.k-start,#cybi-mt td.now.ed.ip.k-complete{animation:edpct 1s ease-out .15s both}   /* the underline grows from the old to the new percentage */
#cybi-mt td.now.ed.k-done{animation:edok 1.1s ease-out}
#cybi-mt td.now.ed.k-complete{animation:edok 1.6s ease-out}
#cybi-mt td.now.ed.k-mis{animation:edbad .7s ease-in-out}
#cybi-mt td.now.ed.k-mis .ed-t{text-decoration:line-through;text-decoration-color:#f87171;animation:edtype .9s steps(var(--n,4),end) .15s forwards,edunstrike 0s 1.1s forwards}
#cybi-mt td.now.ed.k-hint{animation:edhint 1s ease-out}
@keyframes edtype{to{clip-path:inset(0 0 0 0)}}
@keyframes edunstrike{to{text-decoration:none}}
@keyframes edcaret{50%{opacity:0}}
@keyframes edpct{from{--p:var(--p0)}}
@keyframes edbob{from{transform:translateY(0)}to{transform:translateY(-1.3px)}}
@keyframes edhop{0%{transform:translateY(5px) scale(.6);opacity:0}70%{transform:translateY(-2px) scale(1.1);opacity:1}100%{transform:none}}
@keyframes edok{0%{background:#14532d}100%{background:#dc2626}}
@keyframes edbad{0%,100%{transform:none}20%,60%{transform:translateX(-2px)}40%,80%{transform:translateX(2px)}}
@keyframes edhint{0%{background:#78350f}100%{background:#dc2626}}
#cybi-ed-b{position:fixed;z-index:2147483001;width:max-content;display:flex;align-items:center;gap:7px;padding:5px 11px 5px 8px;border-radius:9px;background:#0f172a;border:1px solid rgba(74,222,128,.5);color:#e2e8f0;font:500 12.5px/1.25 'Oswald','Arial Narrow',system-ui,sans-serif;letter-spacing:.02em;box-shadow:0 8px 22px rgba(0,0,0,.45);opacity:0;transform:translateY(6px);pointer-events:none;transition:opacity .22s,transform .22s;white-space:nowrap}
#cybi-ed-b.on{opacity:1;transform:none}
#cybi-ed-b::after{content:"";position:absolute;left:var(--ax,50%);bottom:-5px;width:8px;height:8px;margin-left:-4px;background:#0f172a;border-right:1px solid rgba(74,222,128,.5);border-bottom:1px solid rgba(74,222,128,.5);transform:rotate(45deg)}
#cybi-ed-b .ed-ag{display:inline-block;flex:none;width:17px;height:17px}#cybi-ed-b .ed-ag svg{width:17px;height:17px}
#cybi-ed-b.on .ed-ag svg{animation:edbob .28s ease-in-out infinite alternate}
#cybi-ed-b.k-done,#cybi-ed-b.k-complete{border-color:rgba(74,222,128,.7)}#cybi-ed-b.k-done span::before{content:"✓ ";color:#4ade80}#cybi-ed-b.k-complete span::before{content:"🎉 "}
#cybi-ed-b.k-mis{border-color:rgba(248,113,113,.8)}#cybi-ed-b.k-mis span::before{content:"✗ ";color:#f87171}
#cybi-ed-b.k-hint{border-color:rgba(251,191,36,.8)}#cybi-ed-b.k-hint span::before{content:"💡 "}
#cybi-ed-b.k-start{border-color:rgba(56,189,248,.7)}
@media (prefers-reduced-motion:reduce){#cybi-mt td.now .ed-ag,#cybi-mt td.now.ed,#cybi-mt td.now.ed *,#cybi-ed-b *{animation:none!important}#cybi-mt td.now.ed .ed-t{clip-path:none}}                        /* ... flashing a little while the student is active */
@keyframes mtflash{0%,100%{background:#dc2626}50%{background:#b91c1c}}
@media (prefers-reduced-motion:reduce){#cybi-mt td.now.act{animation:none}}
html.mt-on:not(.cwa-on) .book{visibility:hidden}   /* the weeks book behind the lab must not show through the transparent table */
html.mt-on .ai-frame,html.mt-on .cy-lab-frame{bottom:var(--mt-h,0px)}
html.mt-on.cwa-on{--cwa-bot:calc(14px + var(--mt-h,0px))}
html.mt-on.cwa-on #cwaFrame{bottom:var(--mt-h,0px)}
html.mt-on.cwa-on .cw-left .cw-lnav{bottom:calc(4px + var(--mt-h,0px))}
html.mt-on.cwa-on .cw-right{bottom:calc(4px + var(--mt-h,0px))!important}
html.mt-on .toast{margin-bottom:var(--mt-h,0px)}
html.mt-lab body{padding-bottom:var(--mt-h,0px);box-sizing:border-box}`);
      addEventListener('resize', () => Bar.fit());
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => Bar.fit());
      if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', () => Bar.fit());
    }
    document.documentElement.classList.add('mt-on'); if (!IS_INDEX) document.documentElement.classList.add('mt-lab');
    this.render(); syncWeek(this.week);
  },
  hide() {
    this.on = false; Object.keys(U.map).forEach(k => { U.map[k].live = null; });
    if (this.ro) { this.ro.disconnect(); this.ro = null; }
    this.act = false;
    if (this.el) { this.el.remove(); this.el = null; }
    document.documentElement.classList.remove('mt-on', 'mt-lab'); document.documentElement.style.removeProperty('--mt-h');
  },
  fit() {   /* bottom margin of the page = the real height of the table row (+ BAR_GAP); measured again when the font loads or the table changes size */
    const t = this.el && this.el.firstChild; if (!t) return;
    const h = Math.ceil(t.getBoundingClientRect().height); this.el.style.height = h + 'px';
    document.documentElement.style.setProperty('--mt-h', (h + BAR_GAP) + 'px');
  },   /* bottom margin of the page = table + BAR_GAP */
  render() {
    if (!this.on || !this.el) return;
    const me = student(), who = me.sid && me.name;
    if (who) unitsLoad(me.sid);
    const cols = barColumns(this.week);
    let done = 0, avail = 0;
    const cells = cols.map(c => {
      const isNow = c.slot === this.slot, ed = isNow && this.ed && Date.now() < this.ed.until ? this.ed : null;
      const now = isNow ? ' now' + (this.act ? ' act' : '') + (ed ? ' ed k-' + ed.kind : '') : '';
      const lab = (isNow ? `<i class="ed-ag" aria-hidden="true">${ED_SVG}</i>` : '') + `<b>${esc(c.label)}</b>`;
      const sp = t => ed ? `<span class="ed-t" style="--n:${String(t).length}">${esc(t)}</span>` : `<span>${esc(t)}</span>`;
      if (c.available === false) return `<td class="na${now}" title="Not available yet">${lab}<span>n/a</span></td>`;
      avail++;
      const u = who ? U.map[ukey(c.week, c.slot)] : null, sn = u && (u.live || u.best);
      if (u && u.best && u.best.status === 'completed') done++;
      if (!who) return `<td class="ns${now}">${lab}<span>—</span></td>`;
      if (!sn) return `<td class="ns${now}">${lab}<span>Not started</span></td>`;
      if (sn.status === 'completed') return `<td class="ok${now}">${lab}${sp('✓ ' + sn.done + '/' + sn.total)}</td>`;
      if (!sn.total && !sn.done) return `<td class="op${now}">${lab}${sp(u.live ? 'Starting…' : 'Opened')}</td>`;
      return `<td class="ip${now}" style="--p:${sn.pct};--p0:${ed ? ed.from : sn.pct}">${lab}${sp(sn.done + '/' + sn.total)}</td>`;
    }).join('');
    const wk = this.week ? 'WEEK ' + this.week : 'PROJECTS';
    const first = who ? `${esc(me.sid)} - ${wk}` : `${wk} · Enter your details`;
    /* PDF column: only a reminder for the student to upload the PDF of every lab of this week = the number of labs of the week */
    const pdfCell = `<td class="mt-p" title="Remember to upload the PDF of each of the ${cols.length} labs of this week"><b>PDF UPLOAD</b><span>${cols.length}</span></td>`;
    this.el.innerHTML = `<table><tbody><tr><td class="mt-w" title="${esc(me.name || '')}"><b>${first}</b></td>${cells}${pdfCell}<td class="mt-t"><b>WEEK TOTAL</b><span>${who ? done + '/' + avail + ' done' : '—'}</span></td></tr></tbody></table>`;
    this.fit();
    if (this.ed && Date.now() < this.ed.until && this.bub && this.bub.classList.contains('on')) this.note(this.ed);
    if (window.ResizeObserver) { if (!this.ro) this.ro = new ResizeObserver(() => Bar.fit()); this.ro.disconnect(); this.ro.observe(this.el.firstChild); }
  },
  setAct(on) { on = !!on; if (this.act === on) return; this.act = on; if (this.on && this.el) { const n = this.el.querySelector('td.now'); if (n) n.classList.toggle('act', on); } }
};
/* a lab page opened on its own draws the table itself — unless the weeks page (its parent) answers that it already does */
let parentBar = false, helloAt = 0;
function ownBar() {
  if (!IS_LAB || parentBar || Bar.owner || !Bar.want) return;
  if (EMBED && Date.now() - helloAt < 1700) { clearTimeout(ownBar.t); ownBar.t = setTimeout(ownBar, 1750 - (Date.now() - helloAt)); return; }
  Bar.owner = true; Bar.show(Bar.want.week, Bar.want.slot);
}
/* the student's state of this week from the database (so a new device / a cleared browser still shows the truth) */
function syncWeek(week) {
  const me = student(); if (!CFG.url || !CFG.enabled || !me.sid || !me.name) return;
  const k = me.sid + '|' + week; if (U.synced[k] && Date.now() - U.synced[k] < 120000) return; U.synced[k] = Date.now();
  T.api({ action: 'myWeek', sid: me.sid, name: me.name, week }).then(r => {
    unitsLoad(me.sid);
    (r.units || []).forEach(x => { if (x.status === 'not_started') return; const u = unitGet(week, x.slot, true); if (x.label && !u.label) u.label = x.label;
      u.best = bestOf(u.best, { done: x.done, total: x.total, pct: x.pct, status: x.status === 'completed' ? 'completed' : 'in_progress', mis: x.mis, hints: x.hints, lab: x.lab, title: x.title }); u.opened = true; if (x.pdf) u.pdf = true; });
    unitsSave(); Bar.render();
  }).catch(() => {});
}
function barMessages() {
  addEventListener('message', e => {
    const d = e.data; if (!d || typeof d !== 'object') return;
    if (IS_INDEX) {
      if (!Array.prototype.some.call(document.querySelectorAll('iframe'), f => f.contentWindow === e.source)) return;
      if (d.type === 'cyberlab-bar-hello') { try { e.source.postMessage({ type: 'cyberlab-bar-ack' }, '*'); } catch (_) {} }
      else if (d.type === 'cyberlab-active') Bar.setAct(!!d.on);
      else if (d.type === 'cyberlab-status' && d.unit && d.sid) {
        unitsLoad(String(d.sid)); const x = d.unit, u = unitGet(x.week, x.slot, true);
        if (x.label) u.label = x.label; u.best = bestOf(u.best, x.best); u.live = x.live || null; u.opened = true; if (x.pdf) u.pdf = true; unitsSave(); if (x.ed) Bar.edit(x.ed, x.week, x.slot); Bar.render();
      }
      else if (d.type === 'cyberlab-fs') {                   /* a lab asked for full screen: give it to the whole weeks page, so the master table stays visible */
        const de = document.documentElement, f = de.requestFullscreen || de.webkitRequestFullscreen;
        if (f && !document.fullscreenElement && !document.webkitFullscreenElement) { try { const r = f.call(de); if (r && r.catch) r.catch(() => {}); } catch (_) {} }
      }
    } else if (IS_LAB && d.type === 'cyberlab-bar-ack' && e.source === window.parent) {
      parentBar = true; if (Bar.owner) { Bar.hide(); Bar.owner = false; }
      if (T.S) { T.S.sig = ''; publish(T.S); }
    }
  });
}

/* =====================================================================================================================
   4. SYNC QUEUE — nothing is lost offline; items with the same key replace each other (always the newest state is sent)
   ===================================================================================================================== */
const QK = 'cybi-dbq';
let Q = [];                       /* [{k, v, ver, who:{sid,name,grade}}] */
try { Q = JSON.parse(LS.get(QK) || '[]'); if (!Array.isArray(Q)) Q = []; } catch (_) { Q = []; }
let ver = 0, flushing = false, backoff = 0, timer = null, nextAt = 0, lastOk = 0, lastErr = '';
function persist() { LS.set(QK, JSON.stringify(Q.filter(x => x.v.t !== 'shot').slice(-CFG.maxQueue))); }   /* screenshots stay in memory only (too big for localStorage) */
function push(k, v, S) {
  if (!CFG.enabled) return;
  const who = { sid: (S && S.sid) || student().sid, name: (S && S.name) || student().name, grade: (S && S.grade) || student().grade };
  if (!who.sid) return;
  const i = Q.findIndex(x => x.k === k), item = { k, v, ver: ++ver, who };
  if (i >= 0) Q[i] = item; else Q.push(item);
  if (Q.length > CFG.maxQueue) { const drop = Q.findIndex(x => x.v.t === 'event'); Q.splice(drop >= 0 ? drop : 0, 1); }
  persist(); schedule();
}
function schedule() { if (timer || !CFG.url) return; const j = CFG.flushSeconds * 1000 * (0.75 + Math.random() * 0.5); timer = setTimeout(() => { timer = null; flush(); }, Math.max(j, nextAt - Date.now())); }
function flushSoon(ms) { if (!CFG.url) return; clearTimeout(timer); timer = setTimeout(() => { timer = null; flush(); }, Math.max(ms, nextAt - Date.now())); }
async function post(body, beacon) {
  const txt = JSON.stringify(body);
  if (beacon && navigator.sendBeacon) { try { return navigator.sendBeacon(CFG.url, new Blob([txt], { type: 'text/plain;charset=utf-8' })) ? { ok: true, beacon: true } : { ok: false }; } catch (_) {} }
  try {
    const r = await fetch(CFG.url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: txt, redirect: 'follow', keepalive: txt.length < 60000 });
    return await r.json();
  } catch (e) {
    /* A TypeError is either "no network" or "sent, but this page may not read the answer" (CORS on a file:// page). A script-tag ping tells them apart:
       the ping works -> the server is reachable, so the data arrived (do not send twice); it fails -> keep everything queued. */
    if (e instanceof TypeError && navigator.onLine !== false) { try { const p = await jsonp({ action: 'ping' }); if (p && p.ok) return { ok: true, unconfirmed: true }; } catch (_) {} }
    throw e;
  }
}
async function flush(beacon) {
  if (!CFG.url || !CFG.enabled || flushing || !Q.length) return;
  if (!beacon && navigator.onLine === false) { schedule(); return; }
  flushing = true;
  try {
    /* normal items first; a screenshot travels alone (it is large) and never by sendBeacon */
    const normal = Q.filter(x => x.v.t !== 'shot'); if (beacon && !normal.length) { flushing = false; return; }
    const pick = normal.length ? normal : Q, first = pick[0].who, batch = pick[0].v.t === 'shot' ? [pick[0]] : pick.filter(x => x.who.sid === first.sid).slice(0, 150);
    const res = await post({ action: 'ingest', v: 2, key: CFG.key, student: first, items: batch.map(x => x.v) }, beacon);
    if (res && res.beacon) { lastErr = ''; flushing = false; return; }   /* sendBeacon only means "queued by the browser": keep the items, the next normal flush re-sends them (the server ignores duplicates) */
    if (res && res.ok) {
      const rej = new Set(res.rejected || []);
      batch.forEach((b, i) => { const j = Q.findIndex(x => x.k === b.k); if (j >= 0 && (Q[j].ver === b.ver || rej.has(i))) Q.splice(j, 1); });
      backoff = 0; lastOk = Date.now(); lastErr = ''; persist();
    } else { throw new Error((res && res.error) || 'rejected'); }
  } catch (e) {
    lastErr = String(e && e.message || e); backoff = Math.min(300, (backoff || 5) * 2); nextAt = Date.now() + backoff * 1000;
  }
  flushing = false;
  if (Q.length) schedule();
}
T.flush = () => flush(false);
T.status = () => ({ queued: Q.length, lastOk, lastErr, url: !!CFG.url, enabled: CFG.enabled, session: T.S ? T.S.id : null });

/* =====================================================================================================================
   5. REPORTS API (used by the Reports screen)
   ===================================================================================================================== */
function jsonp(body) {
  return new Promise((res, rej) => {
    const cb = '__cl' + Date.now() + Math.floor(Math.random() * 999), s = document.createElement('script');
    const done = () => { try { delete window[cb]; } catch (_) { window[cb] = undefined; } s.remove(); };
    window[cb] = d => { done(); res(d); }; s.onerror = () => { done(); rej(new Error('offline')); };
    s.src = CFG.url + (CFG.url.indexOf('?') < 0 ? '?' : '&') + 'q=' + encodeURIComponent(JSON.stringify(body)) + '&callback=' + cb + '&t=' + Date.now();
    setTimeout(() => { if (window[cb]) { done(); rej(new Error('timeout')); } }, 45000);
    document.head.appendChild(s);
  });
}
T.api = async function (body) {
  if (!CFG.url) throw new Error('The database is not connected yet (cyber-data.js -> "db" -> "url").');
  let res;
  try {
    const r = await fetch(CFG.url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), redirect: 'follow' });
    res = await r.json();
  } catch (e) {
    if (JSON.stringify(body).length < 1800) res = await jsonp(body); else throw new Error('Cannot reach the database. Check the internet.');
  }
  if (!res || !res.ok) { const err = new Error((res && res.error) || 'Request failed'); err.code = res && res.error; throw err; }
  return res;
};

/* SID CHECK for the start screen of every lab: the student types only the SID, the Roster tab of the Google Sheet answers with SID, name, grade and school (CyberApp.verifySid in cyber-app.js uses this) */
App.lookupStudent = async function (sid) { const r = await T.api({ action: 'lookup', sid: String(sid || '').trim() }); return r.student; };

/* =====================================================================================================================
   FEATURE: db — start the tracker on every page
   ===================================================================================================================== */
App.feature('db', function (ctx) {
  if (!CFG.enabled) return;
  IS_INDEX = ctx.page === 'index'; IS_LAB = ctx.page === 'lab' && App.name !== 'reports'; Bar.owner = IS_INDEX;
  T.catalogIndex = {}; try { buildCatalog().forEach(c => T.catalogIndex[c.lab_id] = c); } catch (_) {}
  ['pointerdown', 'keydown', 'input', 'wheel', 'touchstart'].forEach(e => addEventListener(e, () => { T.lastInput = Date.now(); }, { capture: true, passive: true }));
  /* which lab */
  ctx.on('lab:loaded', e => { const id = String(e.id); let m = /^WK-(\d+)/i.exec(id), w = m ? +m[1] : 0; if (!m && flowInfo(id)) w = flowInfo(id).week;
    T.loaded = { id, title: plain((e.lab && (e.lab.title || e.lab.flowchartTitle)) || id), module: e.module, week: w }; });
  ctx.on('lab:open', e => {
    if (e.module === 'worksheets') T.loaded = { id: e.id, title: plain(e.label), module: 'worksheets', week: +e.week || 0, launch: { week: +e.week || 0, slot: e.slot || '' } };
    if (IS_INDEX && e.week !== undefined) {                 /* the weeks page: show the master table for the week card that was selected */
      try { LS.set(CK, JSON.stringify(App.units ? App.units() : [])); } catch (_) {}
      if (e.module === 'ai') { const me = student(); if (me.sid) unitsLoad(me.sid); const u = unitGet(e.week, e.slot, true); u.opened = true; u.best = bestOf(u.best, { done: 0, total: 0, pct: 0, status: 'opened' }); unitsSave(); }
      Bar.show(e.week, e.slot);
    }
  });
  ctx.on('lab:close', e => { if (e.module === 'worksheets') { T.loaded = null; T.source(null, 'ws'); T.countersFrom(null, 'ws'); T.metrics(null, 'ws'); } if (IS_INDEX) Bar.hide(); });
  ctx.on('student:change', () => { setTimeout(tick, 50); setTimeout(() => Bar.render(), 60); });
  barMessages();
  if (IS_LAB && EMBED) {                                   /* a lab frame must not take the screen over (it would hide the master table): its full-screen request goes to the weeks page */
    ['requestFullscreen', 'webkitRequestFullscreen'].forEach(n => { const orig = Element.prototype[n]; if (!orig) return;
      Element.prototype[n] = function () { if (parentBar && (this === document.documentElement || this === document.body)) { postParent({ type: 'cyberlab-fs' }); return Promise.resolve(); } return orig.apply(this, arguments); }; });
  }
  if (IS_LAB) {                                            /* a lab inside the weeks page: ask the page to draw the master table; alone: draw it here */
    if (LAUNCH) Bar.want = { week: LAUNCH.week, slot: LAUNCH.slot };
    if (EMBED) { helloAt = Date.now(); postParent({ type: 'cyberlab-bar-hello' }); }
    setTimeout(ownBar, EMBED ? 1800 : 400);
  }
  /* pdf / certificate downloads */
  const patch = () => {   /* jsPDF defines save() per document, so wrap the constructor: every new document reports its own save() */
    const L = window.jspdf; if (!L || !L.jsPDF || L.jsPDF.__cyber) return;
    const Orig = L.jsPDF;
    function Wrapped() { const d = new (Function.prototype.bind.apply(Orig, [null].concat([].slice.call(arguments))))(); const sv = d.save;
      if (typeof sv === 'function') d.save = function (n) { try { T.file(String(n || 'file.pdf')); } catch (_) {} return sv.apply(this, arguments); }; return d; }
    Wrapped.prototype = Orig.prototype; Object.keys(Orig).forEach(k => { try { Wrapped[k] = Orig[k]; } catch (_) {} }); Wrapped.API = Orig.API; Wrapped.__cyber = 1;
    try { L.jsPDF = Wrapped; } catch (_) {}
  };
  /* work products + quiz metrics of the lab pages */
  if (App.name === 'pbl') { T.provide('pbl_plan', () => window.__pblPlan && __pblPlan()); T.provide('pbl_design', () => window.__pblDesign && __pblDesign()); }
  if (App.name === 'roleplay') T.provide('roleplay_entries', () => window.__rp && __rp.entries && __rp.entries());
  if (App.name === 'command') T.metrics(() => { const S = window.__ccc && __ccc(); return S && S.quiz ? { quiz_score: S.quiz.score, quiz_max: S.quiz.points } : {}; });
  /* wrap Cybi.mistake once, to keep the message that explains the mistake */
  const wrapCybi = () => { if (window.Cybi && !Cybi.__tracked && Cybi.mistake) { Cybi.__tracked = 1; const m = Cybi.mistake; Cybi.mistake = function (msg) { try { event('mistake', { detail: msg }); } catch (_) {} return m.apply(this, arguments); }; } };
  setInterval(() => { patch(); wrapCybi(); tick(); }, 1000);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (T.S) { pushAfter(T.S); queueSession(); } flush(true); } });
  addEventListener('pagehide', () => { if (T.S && !T.S.completed) T.S.status = 'abandoned'; if (T.S) { pushAfter(T.S); queueSession(); } flush(true); });
  addEventListener('online', () => flushSoon(1500));
  if (Q.length) flushSoon(4000);
  /* the weeks page: the MY DASHBOARD card opens the dashboard */
  if (ctx.page === 'index') wireDashCard();
  window.CyberDB = { track: T, status: T.status, flush: T.flush };
});

/* ---- the MY DASHBOARD card of the weeks page (Cyberindex.html: <div class="fc wk dash-card">) opens Cyberlab.html?m=reports full screen, like a lab ---- */
function wireDashCard() {
  document.querySelectorAll('.dash-card').forEach(c => {
    if (c.__dash) return; c.__dash = 1;
    c.addEventListener('click', e => { e.stopPropagation(); App.openReports(); });
    c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); App.openReports(); } });
  });
}
App.openReports = function () {
  if (document.querySelector('.ai-frame.rp-frame')) return;
  const wrap = document.createElement('div'); wrap.className = 'ai-frame rp-frame';
  wrap.innerHTML = `<iframe src="${esc(App.url('reports'))}" title="Reports" allowfullscreen></iframe>`;   /* the EXIT button is in the report's own top bar */
  const close = () => { wrap.remove(); removeEventListener('message', onMsg); };
  const onMsg = e => { if (e.data && e.data.type === 'cyberlab-exit') close(); };
  addEventListener('message', onMsg);
  document.body.appendChild(wrap);
};

/* =====================================================================================================================
   6. REPORTS SCREEN — module "reports"  (Cyberlab.html?m=reports · HTML + CSS: Cyberlab.html -> tpl-reports)
   ===================================================================================================================== */
App.module('reports', { page: 'lab', run: function () {
const root = document.getElementById('rp-root'); if (!root) return;
{ const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&display=swap'; document.head.appendChild(l); }
const $ = (s, r) => (r || root).querySelector(s), $$ = (s, r) => [...(r || root).querySelectorAll(s)];
const EMBED = window.parent && window.parent !== window;
const TEACHER_LOGIN = false;   /* teacher login is hidden (the code below stays): set to true to bring the Teacher / Student login screen back */
const dashMode = () => !TEACHER_LOGIN;                 /* the dashboard (verify box -> student or teacher dashboard) is the screen; the old login screens are used only when TEACHER_LOGIN is true */
const st = { wk: 0, cur: 0, locked: {}, mode: 'login', tab: 'teacher', token: LS.get('cybi-rtok') || '', teacher: null, school: '', class: null, student: null, rows: [], grade: '', q: '', sort: { k: 'name', d: 1 }, lab: null, busy: false, open: {}, att: {} };
if (TEACHER_LOGIN) { try { st.teacher = JSON.parse(sessionStorage.getItem('cybi-rteach') || 'null'); st.token = sessionStorage.getItem('cybi-rtok') || ''; } catch (_) {} }
st.t = { grade: '', sec: '', school: '', q: '', only: 'all', sort: { k: 'name', d: 1 } }; st.tview = 'class';
const fmtD = t => { if (!t) return '—'; const d = new Date(t); return isNaN(d) ? '—' : d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) + ' ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); };
const fmtM = m => { m = Math.round(+m || 0); return m >= 60 ? Math.floor(m / 60) + 'h ' + (m % 60) + 'm' : m + 'm'; };
const fmtS = s => { s = Math.round(+s || 0); return s >= 3600 ? Math.floor(s / 3600) + 'h ' + Math.floor(s % 3600 / 60) + 'm' : s >= 60 ? Math.floor(s / 60) + 'm ' + (s % 60) + 's' : s + 's'; };
const short = g => App.student.short(g || '') || '—';
const ago = t => { if (!t) return 'never'; const d = (Date.now() - new Date(t)) / 864e5; return d < 1 ? 'today' : d < 2 ? 'yesterday' : Math.floor(d) + ' days ago'; };
const bar = p => `<span class="rp-bar"><i style="width:${Math.max(0, Math.min(100, p || 0))}%" class="${p >= 100 ? 'ok' : ''}"></i></span>`;
const heat = p => p === undefined || p === null ? '<td class="hc na">·</td>' : `<td class="hc" style="--p:${p}">${p}</td>`;
const api = (b) => T.api(Object.assign({ token: st.token }, b)).catch(e => { if (/log in again/i.test(e.message)) { logout(true); } throw e; });
function toast(m, bad) { const t = $('#rp-toast'); t.textContent = m; t.className = 'show' + (bad ? ' bad' : ''); clearTimeout(toast.t); toast.t = setTimeout(() => t.className = '', 3200); }
function busy(on, msg) { st.busy = on; $('#rp-busy').classList.toggle('on', on); $('#rp-busy b').textContent = msg || 'Loading…'; }

/* ---------------- login ---------------- */
function viewLogin(err) {
  const me = App.student.get();
  $('#rp-main').innerHTML = `<div class="rp-login"><div class="rp-lc"><h1>📊 Reports</h1>
    <div class="rp-tabs"><button data-t="teacher" class="${st.tab === 'teacher' ? 'on' : ''}">Teacher</button><button data-t="student" class="${st.tab === 'student' ? 'on' : ''}">Student · my progress</button></div>
    ${st.tab === 'teacher' ? `<label>Teacher name<input id="lg-user" autocomplete="username" value="${esc(st.lastUser || LS.get('cybi-rteachname') || '')}"></label><label>PIN<input id="lg-pin" type="password" autocomplete="current-password"></label>`
      : `<label>SID<input id="lg-sid" value="${esc(st.lastSid || me.sid)}"></label><label>Full name (as saved in the app)<input id="lg-name" value="${esc(st.lastSname || me.name)}"></label>`}
    <div class="rp-err">${esc(err || '')}</div><button class="rp-go" id="lg-go">${st.tab === 'teacher' ? 'Log in' : 'Show my progress'}</button>
    ${CFG.url ? '' : '<p class="rp-warn">⚠ The database is not connected yet. Put the Apps Script URL in <b>cyber-data.js → "db" → "url"</b>.</p>'}</div></div>`;
  $$('.rp-tabs button').forEach(b => b.onclick = () => { st.tab = b.dataset.t; viewLogin(); });
  const go = async () => {
    try {
      busy(true, 'Checking…');
      if (st.tab === 'teacher') {
        const user = $('#lg-user').value.trim(), pin = $('#lg-pin').value; st.lastUser = user;
        const r = await T.api({ action: 'login', user, pin });
        st.token = r.token; st.teacher = r.teacher; st.school = r.school; LS.set('cybi-rteachname', user);
        try { sessionStorage.setItem('cybi-rtok', r.token); sessionStorage.setItem('cybi-rteach', JSON.stringify(r.teacher)); } catch (_) {}
        await loadClass();
      } else {
        const sid = $('#lg-sid').value.trim(), name = $('#lg-name').value.trim(); st.lastSid = sid; st.lastSname = name;
        const r = await T.api({ action: 'myReport', sid, name }); st.me = { sid, name }; st.student = r; st.mode = 'student'; render();
      }
    } catch (e) { viewLogin(e.message); } finally { busy(false); }
  };
  $('#lg-go').onclick = go; root.querySelectorAll('input').forEach(i => i.onkeydown = e => { if (e.key === 'Enter') go(); });
  topbar();
}
function logout(silent) {
  if (dashMode()) { st.token = ''; st.teacher = null; st.class = null; st.student = null; return showVerify(silent ? 'Your session ended. Please verify again.' : ''); }
  st.token = ''; st.teacher = null; st.class = null; st.student = null; st.mode = 'login';
  try { sessionStorage.removeItem('cybi-rtok'); sessionStorage.removeItem('cybi-rteach'); } catch (_) {}
  viewLogin(silent ? 'Please log in again.' : '');
}

/* ---------------- top bar ---------------- */
function topbar() {
  if (dashMode()) return dashTop();
  const t = st.teacher;
  $('#rp-top').innerHTML = `<div class="rp-brand"><img src="${App.img('logo.png')}" alt="" onerror="this.remove()"><div><b>Student Reports</b><small>${esc(st.school || (D.book && D.book.title) || 'Elective Cybersecurity')}</small></div></div>
    <div class="rp-sp"></div>
    ${t && st.mode !== 'login' ? `<button class="rp-b" data-a="class">👥 Class list</button><button class="rp-b" data-a="labs">🧪 Lab analytics</button>` : ''}
    ${t && t.role === 'admin' ? `<button class="rp-b" data-a="sync" title="Send the list of all labs and their steps to the database">⟳ Sync lab catalogue</button>` : ''}
    ${t ? `<span class="rp-who">👤 ${esc(t.name)}</span><button class="rp-b ghost" data-a="logout">Log out</button>` : st.mode === 'student' ? `<button class="rp-b ghost" data-a="logout">Close</button>` : ''}
`;
  $$('#rp-top [data-a]').forEach(b => b.onclick = async () => {
    const a = b.dataset.a;
    if (a === 'class') { st.student = null; await loadClass(); }
    else if (a === 'labs') viewLabs();
    else if (a === 'logout') logout();
    else if (a === 'sync') syncCatalog();
  });
}
async function syncCatalog() {
  try { busy(true, 'Syncing…'); const labs = buildCatalog().filter(l => l.steps.length || l.module === 'pbl');
    let units = []; try { units = (JSON.parse(LS.get(CK) || '[]') || []).map(u => ({ week: u.week, slot: u.slot, label: shortLabel(u.label), module: u.module, title: u.title, available: u.available !== false })); } catch (_) {}
    const r = await api({ action: 'catalog', units, labs: labs.map(l => ({ lab_id: l.lab_id, module: l.module, week: l.week, slot: l.slot, title: l.title, topic: l.topic, steps: l.steps, quiz_max: l.quiz_max || 0 })) });
    toast('Catalogue synced: ' + r.saved + ' labs, ' + (r.units || 0) + ' week buttons' + (units.length ? '.' : ' (open the weeks page once on this computer to sync the buttons).')); } catch (e) { toast(e.message, true); } finally { busy(false); }
}

/* ---------------- class list ---------------- */
async function loadClass() {
  busy(true, 'Loading students…');
  try { st.class = await api({ action: 'classReport', grade: st.grade || undefined }); st.mode = 'class'; st.student = null; render(); }
  catch (e) { if (st.mode !== 'login') toast(e.message, true); else viewLogin(e.message); } finally { busy(false); }
}
function viewClass() {
  const C = st.class, weeks = [...new Set((C.units || []).map(u => +u.week).filter(Boolean))].sort((a, b) => a - b);
  let rows = C.students.filter(s => (!st.q || (s.name + ' ' + s.sid).toLowerCase().includes(st.q.toLowerCase())));
  const k = st.sort.k, d = st.sort.d; rows = rows.slice().sort((a, b) => { const x = a[k], y = b[k]; return (typeof x === 'number' ? x - y : String(x || '').localeCompare(String(y || ''))) * d; });
  const sum = (f) => rows.reduce((a, s) => a + f(s), 0), n = rows.length || 1;
  const week = C.currentWeek || 0;
  const active7 = rows.filter(s => s.lastActive && Date.now() - new Date(s.lastActive) < 7 * 864e5).length;
  const th = (key, label, cls) => `<th class="${cls || ''} ${st.sort.k === key ? 'sorted' : ''}" data-k="${key}">${label}${st.sort.k === key ? (st.sort.d > 0 ? ' ▲' : ' ▼') : ''}</th>`;
  $('#rp-main').innerHTML = `<div class="rp-pad">
    <div class="rp-kpis"><div class="k"><b>${rows.length}</b><span>students</span></div><div class="k"><b>${Math.round(sum(s => s.avgCompletion) / n)}%</b><span>average completion</span></div>
      <div class="k"><b>${sum(s => s.labsCompleted)}</b><span>labs completed</span></div><div class="k"><b>${active7}</b><span>active in 7 days</span></div>
      <div class="k"><b>${Math.round(sum(s => s.mistakes) / n)}</b><span>mistakes per student</span></div></div>
    <div class="rp-bar2"><select id="rp-grade"><option value="">All classes (${Object.values(C.grades).reduce((a, b) => a + b, 0)})</option>${Object.keys(C.grades).sort().map(g => `<option value="${esc(g)}" ${g === st.grade ? 'selected' : ''}>${esc(short(g))} · ${C.grades[g]}</option>`).join('')}</select>
      <input id="rp-q" placeholder="Search name or SID…" value="${esc(st.q)}"><div class="rp-sp"></div><button class="rp-b" id="rp-csv">⬇ CSV</button></div>
    ${rows.length ? `<div class="rp-tw"><table class="rp-t"><thead><tr>${th('name', 'Student')}${th('class_short', 'Class')}${th('labsCompleted', 'Done', 'n')}${th('avgCompletion', 'Avg %', 'n')}${th('points', 'Points', 'n')}${th('mistakes', 'Mistakes', 'n')}${th('hints', 'Hints', 'n')}${th('minutes', 'Time', 'n')}${th('lastActive', 'Last active')}${weeks.map(w => `<th class="hc ${week === w ? 'cur' : ''}" title="Week ${w}">W${w}</th>`).join('')}</tr></thead><tbody>
      ${rows.map(s => `<tr data-sid="${esc(s.sid)}"><td><b>${esc(s.name || '—')}</b><small>${esc(s.sid)}</small></td><td>${esc(s.class_short || short(s.grade))}</td><td class="n">${s.labsCompleted}<small>/${s.labsStarted}</small></td><td class="n">${s.avgCompletion}</td><td class="n">${s.points}</td><td class="n">${s.mistakes}</td><td class="n">${s.hints}</td><td class="n">${fmtM(s.minutes)}</td><td>${ago(s.lastActive)}</td>${weeks.map(w => heat(s.weeks[w])).join('')}</tr>`).join('')}</tbody></table></div>`
      : `<div class="rp-empty">No students yet.<br><small>They appear here as soon as a student opens a lab with their details entered.</small></div>`}
    <p class="rp-note">W-columns = average completion of the buttons of that week (a button not started counts 0). Click a student for the full report.</p></div>`;
  $('#rp-grade').onchange = e => { st.grade = e.target.value; loadClass(); };
  $('#rp-q').oninput = e => { st.q = e.target.value; const p = e.target.selectionStart; viewClass(); const i = $('#rp-q'); i.focus(); i.setSelectionRange(p, p); };
  $$('.rp-t th[data-k]').forEach(h => h.onclick = () => { st.sort = { k: h.dataset.k, d: st.sort.k === h.dataset.k ? -st.sort.d : 1 }; viewClass(); });
  $$('.rp-t tbody tr').forEach(r => r.onclick = () => openStudent(r.dataset.sid));
  $('#rp-csv').onclick = () => csv(rows, weeks);
}
function csv(rows, weeks) {
  const head = ['SID', 'Name', 'Class', 'Labs completed', 'Labs started', 'Avg completion %', 'Points', 'Mistakes', 'Hints', 'Minutes', 'Last active'].concat(weeks.map(w => 'Week ' + w + ' %'));
  const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""').replace(/^([=+\-@])/, "'$1") + '"';
  const lines = [head.map(q).join(',')].concat(rows.map(s => [s.sid, s.name, s.grade, s.labsCompleted, s.labsStarted, s.avgCompletion, s.points, s.mistakes, s.hints, s.minutes, s.lastActive].concat(weeks.map(w => s.weeks[w] === undefined ? '' : s.weeks[w])).map(q).join(',')));
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + lines.join('\n')], { type: 'text/csv' })); a.download = 'cyber-class-report-' + new Date().toISOString().slice(0, 10) + '.csv'; a.click();
}

/* ---------------- one student ---------------- */
const chip = s => `<span class="chip ${s}">${{ completed: '✓ Completed', in_progress: '◔ In progress', not_started: 'Not started', abandoned: 'Left early' }[s] || s}</span>`;
function viewStudent() {
  const R = st.student, S = R.student, t = R.totals, teacher = !!st.teacher;
  const pct = t.labsInCatalog ? Math.round(t.completed / t.labsInCatalog * 100) : 0;
  const byWeek = {}; R.units.forEach(u => (byWeek[u.week || 0] = byWeek[u.week || 0] || []).push(u));
  const weeks = Object.keys(byWeek).map(Number).sort((a, b) => a - b);
  const needMark = R.answers.filter(a => a.needs_marking === true || a.needs_marking === 'TRUE').length;
  $('#rp-main').innerHTML = `<div class="rp-pad" id="rp-print">
    <div class="rp-sh"><div><h2>${esc(S.name || S.sid)}</h2><p>SID <b>${esc(S.sid)}</b> · ${esc(short(S.grade))} · last active ${esc(ago(S.lastSeen))} (${esc(fmtD(S.lastSeen))})</p></div>
      <div class="rp-sp"></div>${teacher ? '<button class="rp-b" data-a="back">← Class list</button>' : ''}<button class="rp-b pri" data-a="pdf">⬇ PDF report</button></div>
    <div class="rp-kpis"><div class="k"><b>${t.completed}<small>/${t.labsInCatalog || t.started}</small></b><span>labs completed</span></div><div class="k"><b>${t.points}<small>/${t.maxPoints}</small></b><span>points (best attempts)</span></div>
      <div class="k"><b>${t.started}</b><span>labs started</span></div><div class="k"><b>${t.mistakes}</b><span>mistakes</span></div><div class="k"><b>${t.hints}</b><span>hints used</span></div><div class="k"><b>${fmtM(t.minutes)}</b><span>active time</span></div></div>
    ${needMark && teacher ? `<div class="rp-alert">✎ ${needMark} short answer${needMark > 1 ? 's' : ''} waiting for your marks — open the lab to mark.</div>` : ''}
    ${weeks.map(w => `<h3 class="rp-wk">${w ? 'Week ' + w : 'Projects & other labs'}</h3>${byWeek[w].map(u => unitRow(u, teacher)).join('')}`).join('') || '<div class="rp-empty">This student has not opened a lab yet.</div>'}
    ${teacher && R.events.length ? `<details class="rp-ev"><summary>Recent activity (${R.events.length})</summary><table class="rp-t"><tbody>${R.events.slice().reverse().map(e => `<tr><td>${fmtD(e.ts)}</td><td>${esc(e.lab_id)}</td><td>${esc(e.type)}</td><td>${esc(e.detail)}</td></tr>`).join('')}</tbody></table></details>` : ''}
  </div>`;
  const back = $('[data-a=back]'); if (back) back.onclick = () => { st.student = null; st.mode = 'class'; render(); };
  $('[data-a=pdf]').onclick = () => pdf();
  $$('.rp-lab > .hd').forEach(h => h.onclick = () => { const id = h.parentNode.dataset.id; st.open[id] = !st.open[id]; viewStudent(); });
  $$('[data-att]').forEach(s => s.onchange = () => { st.att[s.dataset.unit] = s.value; viewStudent(); });
  $$('[data-art]').forEach(b => b.onclick = e => { e.stopPropagation(); showArtifact(b.dataset.art, b.dataset.kind); });
  $$('[data-mark]').forEach(b => b.onclick = async () => {
    const k = b.dataset.mark, pts = $('[data-pts="' + k + '"]').value, cm = $('[data-cm="' + k + '"]').value;
    try { busy(true, 'Saving…'); await api({ action: 'mark', key: k, teacher_points: pts, comment: cm }); const a = st.student.answers.find(x => x.key === k); Object.assign(a, { teacher_points: +pts, teacher_comment: cm, marked_by: st.teacher.name, needs_marking: false }); toast('Marks saved.'); viewStudent(); }
    catch (e) { toast(e.message, true); } finally { busy(false); }
  });
}
function unitRow(u, teacher) {
  /* one row = one button of a week card. Whatever lab the student picked inside it is listed here (attempts of all of them). */
  const R = st.student, ids = {}; (u.session_ids || []).forEach(i => ids[i] = 1);
  const sessions = R.sessions.filter(s => ids[s.session_id]).sort((a, b) => String(a.started_at).localeCompare(String(b.started_at)));
  const sel = st.att[u.unit_id] || (u.best && u.best.session_id), cur = sessions.find(s => s.session_id === sel) || u.best;
  const b = u.best, open = !!st.open[u.unit_id], id = u.unit_id;
  const steps = cur ? R.steps.filter(x => x.session_id === cur.session_id).sort((x, y) => x.step_no - y.step_no) : [];
  const ans = cur ? R.answers.filter(x => x.session_id === cur.session_id) : [];
  const arts = cur ? R.artifacts.filter(x => x.session_id === cur.session_id) : [];
  const labsTxt = (u.labs || []).map(l => esc(l.title || l.lab_id) + (l.status === 'completed' ? ' ✓' : ' ' + ((l.best && l.best.completion_pct) || 0) + '%')).join(' · ');
  const attTxt = s => `#${s.attempt_no || 1} · ${esc(s.lab_title || s.lab_id)} · ${fmtD(s.started_at)} · ${s.completion_pct}%`;
  return `<div class="rp-lab ${open ? 'open' : ''} s-${u.status}" data-id="${esc(id)}"><div class="hd"><span class="tw">${open ? '▾' : '▸'}</span><div class="tt"><b>${esc(shortLabel(u.label))}</b><small>${b ? esc(b.lab_title || b.lab_id) + ((u.labs || []).length > 1 ? ' · +' + (u.labs.length - 1) + ' more' : '') : 'Not started'}</small></div>${chip(u.status)}
      <div class="pg">${bar(b ? b.completion_pct : 0)}<small>${b ? b.completion_pct : 0}%</small></div><div class="mt"><b>${b ? b.points : 0}<small>/${b ? b.max_points : 0}</small></b><small>points</small></div>
      <div class="mt"><b>${u.mistakes || 0}</b><small>mistakes</small></div><div class="mt"><b>${u.seconds ? fmtS(u.seconds) : '—'}</b><small>time</small></div><div class="mt"><b>${u.attempts || 0}</b><small>attempt${u.attempts === 1 ? '' : 's'}</small></div></div>
    ${open && cur ? `<div class="bd">
      <div class="rp-att">${(u.labs || []).length > 1 ? `<div>Labs opened from this button: ${labsTxt}</div>` : ''}${sessions.length > 1 ? `Attempt <select data-att data-unit="${esc(id)}">${sessions.map(s => `<option value="${esc(s.session_id)}" ${s.session_id === cur.session_id ? 'selected' : ''}>${attTxt(s)}</option>`).join('')}</select>` : `Attempt #${cur.attempt_no || 1} · ${esc(cur.lab_title || cur.lab_id)}`}
        · started ${fmtD(cur.started_at)} · ${cur.status === 'completed' ? 'finished ' + fmtD(cur.completed_at) : 'last active ' + fmtD(cur.last_active)} · hints ${cur.hints} · files saved ${cur.files_saved || 0}${+cur.quiz_max ? ` · <b>quiz ${cur.quiz_score}/${cur.quiz_max}</b>` : ''}</div>
      ${steps.length ? `<table class="rp-t sm"><thead><tr><th class="n">#</th><th>Step</th><th>Status</th><th class="n">Mistakes</th><th class="n">Hints</th><th class="n">Time</th></tr></thead><tbody>${steps.map(x => `<tr class="${x.mistakes >= 3 ? 'hot' : ''}"><td class="n">${x.step_no}</td><td>${esc(x.step_title)}</td><td>${x.status === 'done' ? '<span class="ok">✓ done</span>' : '<span class="no">not done</span>'}</td><td class="n">${x.mistakes}</td><td class="n">${x.hints}</td><td class="n">${x.status === 'done' ? fmtS(x.seconds_on_step) : '—'}</td></tr>`).join('')}</tbody></table>` : '<p class="rp-note">No step details were recorded for this attempt.</p>'}
      ${ans.length ? `<h4>Quiz & written answers</h4><table class="rp-t sm"><thead><tr><th>Question</th><th>Student answer</th><th>Correct answer</th><th class="n">Pts</th>${teacher ? '<th>Teacher marks</th>' : ''}</tr></thead><tbody>${ans.map(a => `<tr><td>${esc(a.question)}</td><td class="${a.is_correct === 'yes' ? 'ok' : a.is_correct === 'no' ? 'no' : ''}">${esc(a.student_answer) || '<i>no answer</i>'}</td><td>${esc(a.correct_answer) || (a.q_type === 'short' ? '<i>teacher marks</i>' : '')}</td><td class="n">${a.is_correct === 'yes' ? a.points : a.is_correct === 'no' ? 0 : '—'}</td>
        ${teacher ? `<td>${a.q_type === 'short' || a.needs_marking === true ? `<div class="mk"><input type="number" min="0" step="0.5" data-pts="${esc(a.key)}" value="${a.teacher_points === '' || a.teacher_points == null ? '' : a.teacher_points}" placeholder="pts"><input data-cm="${esc(a.key)}" value="${esc(a.teacher_comment || '')}" placeholder="comment"><button data-mark="${esc(a.key)}">Save</button></div>${a.marked_by ? `<small>marked by ${esc(a.marked_by)}</small>` : ''}` : ''}</td>` : ''}</tr>`).join('')}</tbody></table>` : ''}
      ${teacher && arts.length ? `<h4>Work saved</h4><div class="rp-arts">${arts.map(a => `<button class="rp-b" data-art="${esc(a.key)}" data-kind="${esc(a.kind)}">📄 ${esc(a.kind)} <small>${Math.round(a.size / 1024 * 10) / 10} KB</small></button>`).join('')}</div>` : ''}
    </div>` : ''}</div>`;
}
async function showArtifact(key, kind) {
  try {
    busy(true, 'Opening…'); const r = await api({ action: 'artifact', key }); let data = r.data; try { data = JSON.parse(data); } catch (_) {}
    const flat = []; const walk = (o, p) => { if (o && typeof o === 'object') Object.keys(o).forEach(k => walk(o[k], p ? p + ' › ' + k : k)); else if (o !== '' && o != null && o !== false) flat.push([p, String(o)]); }; walk(data, '');
    const m = $('#rp-modal'); m.innerHTML = `<div class="box"><div class="mh"><b>${esc(kind)}</b><button class="rp-b" id="rp-mx">Close</button></div><table class="rp-t sm"><tbody>${flat.map(([k, v]) => `<tr><td style="width:34%"><small>${esc(k)}</small></td><td>${esc(v)}</td></tr>`).join('') || '<tr><td>Empty</td></tr>'}</tbody></table></div>`;
    m.classList.add('on'); $('#rp-mx').onclick = () => m.classList.remove('on'); m.onclick = e => { if (e.target === m) m.classList.remove('on'); };
  } catch (e) { toast(e.message, true); } finally { busy(false); }
}

/* ---------------- lab analytics ---------------- */
function viewLabs() {
  const labs = (st.class && st.class.catalog) || [];
  st.mode = 'labs';
  $('#rp-main').innerHTML = `<div class="rp-pad"><div class="rp-bar2"><b>Lab analytics</b><select id="la-lab"><option value="">Choose a lab…</option>${labs.map(l => `<option value="${esc(l.lab_id)}" ${l.lab_id === st.lab ? 'selected' : ''}>W${l.week || '–'} · ${esc(l.title)} (${esc(l.lab_id)})</option>`).join('')}</select></div><div id="la-out"><div class="rp-empty">Pick a lab to see where students make mistakes and how long each step takes.</div></div></div>`;
  $('#la-lab').onchange = async e => {
    st.lab = e.target.value; if (!st.lab) return;
    try { busy(true, 'Calculating…'); const r = await api({ action: 'labReport', lab_id: st.lab }); const mx = Math.max(1, ...r.steps.map(s => s.mistakes));
      $('#la-out').innerHTML = `<div class="rp-kpis"><div class="k"><b>${r.students}</b><span>students</span></div><div class="k"><b>${r.attempts}</b><span>attempts</span></div><div class="k"><b>${r.attempts ? Math.round(r.completed / r.attempts * 100) : 0}%</b><span>attempts completed</span></div><div class="k"><b>${r.avgMistakes}</b><span>mistakes / attempt</span></div><div class="k"><b>${r.avgMinutes}m</b><span>average time</span></div></div>
      <h4>Steps — where do students struggle?</h4>${r.steps.length ? `<table class="rp-t sm"><thead><tr><th class="n">#</th><th>Step</th><th class="n">Reached</th><th class="n">Done</th><th>Mistakes (all students)</th><th class="n">Hints</th><th class="n">Avg time</th></tr></thead><tbody>${r.steps.map(s => `<tr><td class="n">${s.step_no}</td><td>${esc(s.title)}</td><td class="n">${s.reached}</td><td class="n">${s.done}</td><td><span class="rp-bar red"><i style="width:${s.mistakes / mx * 100}%"></i></span> ${s.mistakes}</td><td class="n">${s.hints}</td><td class="n">${fmtS(s.avgSeconds)}</td></tr>`).join('')}</tbody></table>` : '<p class="rp-note">No step data yet.</p>'}
      ${r.questions.length ? `<h4>Quiz questions — % correct</h4><table class="rp-t sm"><tbody>${r.questions.map(q => `<tr><td>${esc(q.question)}</td><td class="n">${q.type === 'short' ? 'written' : q.n ? Math.round(q.correct / q.n * 100) + '%' : '—'}</td><td class="n">${q.n} answers</td></tr>`).join('')}</tbody></table>` : ''}`;
    } catch (er) { toast(er.message, true); } finally { busy(false); }
  };
  topbar();
}

/* ---------------- PDF (jsPDF + autoTable are loaded in Cyberlab.html) ---------------- */
function pdf(week) {
  const J = window.jspdf && jspdf.jsPDF; if (!J) { toast('The PDF library is not loaded (internet needed).', true); return; }
  let R = st.student;
  if (week) {                                              /* report of one week: the totals are those of that week */
    const us = R.units.filter(u => +u.week === +week), k = wkStats(week);
    R = Object.assign({}, R, { units: us, totals: { completed: k.done, labsInCatalog: us.length, started: k.done + k.prog, points: k.points, maxPoints: k.max, mistakes: k.mis, hints: k.hints, minutes: Math.round(k.sec / 60) } });
  }
  const S = R.student, t = R.totals, doc = new J({ unit: 'mm', format: 'a4' }), W = 210, M = 14;
  const hasAT = typeof doc.autoTable === 'function';
  doc.setFillColor(15, 23, 42); doc.rect(0, 0, W, 26, 'F'); doc.setTextColor(255); doc.setFont('helvetica', 'bold'); doc.setFontSize(15); doc.text(String(R.title || 'Student Lab Report') + (week ? '  -  WEEK ' + week : ''), M, 12);
  doc.setFontSize(9); doc.setFont('helvetica', 'normal'); doc.text(String(R.school || ''), M, 19); doc.text('Generated ' + new Date().toLocaleString('en-GB'), W - M, 19, { align: 'right' });
  doc.setTextColor(15, 23, 42); doc.setFontSize(13); doc.setFont('helvetica', 'bold'); doc.text(String(S.name || S.sid), M, 36);
  doc.setFontSize(9.5); doc.setFont('helvetica', 'normal'); doc.text('SID ' + S.sid + '   |   ' + short(S.grade) + '   |   last active ' + fmtD(S.lastSeen), M, 42);
  const kp = [['Labs completed', t.completed + ' / ' + (t.labsInCatalog || t.started)], ['Points', t.points + ' / ' + t.maxPoints], ['Mistakes', t.mistakes], ['Hints', t.hints], ['Active time', fmtM(t.minutes)]];
  kp.forEach((k, i) => { const x = M + i * 36; doc.setDrawColor(203, 213, 225); doc.roundedRect(x, 47, 34, 15, 2, 2); doc.setFontSize(7.5); doc.setTextColor(100, 116, 139); doc.text(k[0], x + 2.5, 52); doc.setFontSize(11); doc.setFont('helvetica', 'bold'); doc.setTextColor(15, 23, 42); doc.text(String(k[1]), x + 2.5, 59); doc.setFont('helvetica', 'normal'); });
  let y = 70;
  if (hasAT) {
    doc.autoTable({ startY: y, head: [['Wk', 'Button · lab', 'Status', '%', 'Points', 'Mistakes', 'Hints', 'Time', 'Tries']], theme: 'grid', styles: { fontSize: 8, cellPadding: 1.6 }, headStyles: { fillColor: [15, 23, 42] },
      body: R.units.map(u => { const b = u.best; return [u.week || '–', shortLabel(u.label) + (b ? ' · ' + (b.lab_title || b.lab_id) : ''), { completed: 'Completed', in_progress: 'In progress', not_started: 'Not started' }[u.status], b ? b.completion_pct : 0, b ? b.points + '/' + b.max_points : '–', b ? b.mistakes : '–', b ? b.hints : '–', u.seconds ? fmtS(u.seconds) : '–', u.attempts]; }),
      columnStyles: { 1: { cellWidth: 70 } }, margin: { left: M, right: M } });
    y = doc.lastAutoTable.finalY + 8;
    R.units.filter(l => l.best).forEach(l => {
      const steps = R.steps.filter(x => x.session_id === l.best.session_id).sort((a, b) => a.step_no - b.step_no), ans = R.answers.filter(x => x.session_id === l.best.session_id);
      if (!steps.length && !ans.length) return;
      if (y > 250) { doc.addPage(); y = 16; }
      doc.setFont('helvetica', 'bold'); doc.setFontSize(10); doc.text((l.week ? 'Week ' + l.week + ' · ' : '') + shortLabel(l.label) + ' — ' + (l.best.lab_title || l.best.lab_id), M, y); y += 2;
      if (steps.length) { doc.autoTable({ startY: y, head: [['#', 'Step', 'Done', 'Mistakes', 'Hints', 'Time']], theme: 'striped', styles: { fontSize: 7.5, cellPadding: 1.2 }, headStyles: { fillColor: [3, 105, 161] }, margin: { left: M, right: M },
        body: steps.map(x => [x.step_no, x.step_title, x.status === 'done' ? 'yes' : 'no', x.mistakes, x.hints, x.status === 'done' ? fmtS(x.seconds_on_step) : '–']), columnStyles: { 1: { cellWidth: 100 } } }); y = doc.lastAutoTable.finalY + 3; }
      if (ans.length) { doc.autoTable({ startY: y, head: [['Question', 'Answer', 'Result', 'Marks']], theme: 'striped', styles: { fontSize: 7.5, cellPadding: 1.2 }, headStyles: { fillColor: [21, 128, 61] }, margin: { left: M, right: M },
        body: ans.map(a => [a.question, a.student_answer, a.is_correct === 'yes' ? 'correct' : a.is_correct === 'no' ? 'wrong' : 'teacher', a.teacher_points !== '' && a.teacher_points != null ? a.teacher_points : a.is_correct === 'yes' ? a.points : '–']), columnStyles: { 0: { cellWidth: 70 }, 1: { cellWidth: 70 } } }); y = doc.lastAutoTable.finalY + 3; }
      y += 5;
    });
  } else { doc.setFontSize(9); doc.text('The table library is not loaded; open the report with internet access to get the full PDF.', M, y); }
  const n = doc.getNumberOfPages(); for (let i = 1; i <= n; i++) { doc.setPage(i); doc.setFontSize(7.5); doc.setTextColor(100, 116, 139); doc.text('Page ' + i + ' / ' + n, W - M, 291, { align: 'right' }); doc.text('Teacher signature: ____________________', M, 291); }
  doc.save('Lab_Report_' + (week ? 'Week' + week + '_' : '') + String(S.sid).replace(/[^A-Za-z0-9]+/g, '_') + '_' + String(S.name || '').replace(/[^A-Za-z0-9]+/g, '_') + '.pdf');
}

function render() {
  root.classList.toggle('dash', dashMode()); topbar(); if (!st.rc) rcStop();
  if (dashMode()) { sidebar(); if (st.rc && st.student) { viewReportCard(); return; } if (st.pf) { viewPortfolio(); return; } if (st.rcPick && st.teacher && st.tview !== 'student') { viewRcPick(); return; } if (st.teacher && st.tview !== 'student') viewTeacher(); else viewDash(); return; }
  if (st.mode === 'class') viewClass(); else if (st.mode === 'student') viewStudent(); else if (st.mode === 'labs') viewLabs(); else viewLogin();
}

/* =====================================================================================================================
   DASHBOARD (students): the report of the student whose SID + name is already entered in the app — no login.
   left: ALL WEEKS · top: SID / name / section / week / PDF / Exit · main: the selected week (chart + one row per button)
   ===================================================================================================================== */
const WK_ICON = ['🛡️', '🔐', '🧠', '🌐', '📡', '🔍', '🧬', '🤖', '🦠', '⌨️', '🎭', '🔥', '🧩', '🚀', '🎯'];
const wkHue = w => (w * 47 + 150) % 360;
const wkNorm = x => String(x || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const lockOf = w => st.locked[wkNorm('WEEK ' + w)] || null;
function labIds(us) {                                   /* completed (green) and missing (red) lab buttons of the week */
  const done = us.filter(u => u.status === 'completed'), miss = us.filter(u => u.status !== 'completed');
  const chip = (u, ok) => `<span class="li ${ok ? 'ok' : 'no'}" title="${esc(u.best ? (u.best.lab_title || u.best.lab_id) + ' · ' + u.best.lab_id : 'Not completed yet')}">${ok ? '✓ ' : ''}${esc(shortLabel(u.label))}</span>`;
  return `<div class="lids"><span class="lg2"><b>COMPLETED</b>${done.length ? done.map(u => chip(u, true)).join('') : '<em>none yet</em>'}</span><span class="lg2"><b>MISSING</b>${miss.length ? miss.map(u => chip(u, false)).join('') : '<em class="g">all done ✓</em>'}</span></div>`;
}
const unitsOfWeek = w => ((st.student && st.student.units) || []).filter(u => +u.week === +w);
const wkStats = w => {
  const us = unitsOfWeek(w), o = { n: us.length, done: 0, prog: 0, none: 0, pct: 0, points: 0, max: 0, mis: 0, hints: 0, sec: 0 };
  us.forEach(u => { if (u.status === 'completed') o.done++; else if (u.status === 'not_started') o.none++; else o.prog++;
    const b = u.best; o.pct += b ? +b.completion_pct || 0 : 0; if (b) { o.points += +b.points || 0; o.max += +b.max_points || 0; o.hints += +b.hints || 0; } o.mis += +u.mistakes || 0; o.sec += +u.seconds || 0; });
  o.pct = o.n ? Math.round(o.pct / o.n) : 0; return o;
};
function allWeeks() {
  const set = {}; ((st.student && st.student.units) || []).forEach(u => { if (+u.week) set[+u.week] = 1; });
  try { (JSON.parse(LS.get(CK) || '[]') || []).forEach(u => { if (+u.week) set[+u.week] = 1; }); } catch (_) {}
  try { buildCatalog().forEach(l => { if (+l.week) set[+l.week] = 1; }); } catch (_) {}
  if (st.class) (st.class.units || []).forEach(u => { if (+u.week) set[+u.week] = 1; });
  if (st.cur) set[st.cur] = 1;
  const mx = Math.max(0, ...Object.keys(set).map(Number)); for (let i = 1; i <= mx; i++) set[i] = 1;
  return Object.keys(set).map(Number).sort((a, b) => a - b);
}
function exitReports() {
  if (EMBED) { try { window.parent.postMessage({ type: 'cyberlab-exit' }, '*'); } catch (_) {} }
  else if (history.length > 1) history.back(); else window.close();
}
const gLevel = x => x.grade_level || App.gradeParts(x.grade).level.replace(/^CYBERSECURITY-GRADE-/, 'GRADE ');
const gSec = x => x.section || App.gradeParts(x.grade).section;
function dashTop() {
  if (st.mode === 'verify') { $('#rp-top').innerHTML = `<div class="rp-title"><img src="${App.img('logo.png')}" alt="" onerror="this.remove()"><b>MY PERFORMANCE DASHBOARD</b></div><div class="rp-sp"></div><button class="rp-b gr x" data-a="exit">✕ EXIT</button>`; $('#rp-top [data-a=exit]').onclick = exitReports; return; }
  const f = (k, v) => `<div class="tf"><small>${k}</small><b>${esc(v || '—')}</b></div>`;
  const wkTxt = st.wk ? 'WEEK ' + st.wk : '';
  if (st.teacher && st.tview !== 'student') {                       /* teacher: class view */
    const C = st.class, lv = [...new Set(C.students.map(gLevel).filter(Boolean))].sort(), tg = st.t.grade;
    const sc = [...new Set(C.students.filter(x => !tg || gLevel(x) === tg).map(gSec).filter(Boolean))].sort(), schools = [...new Set(C.students.map(x => x.school).filter(Boolean))].sort();
    const f2 = (k, v) => `<div class="tf"><small>${k}</small><b title="${esc(v || '')}">${esc(v || '—')}</b></div>`;
    $('#rp-top').className = 'ttop';
    $('#rp-top').innerHTML = `<div class="rp-title tl"><img src="${App.img('logo.png')}" alt="School logo" onerror="this.remove()"></div>
      <div class="tr1">${f2('TEACHER ID', st.teacher.id)}${f2('NAME', st.teacher.name)}<div class="rp-sp"></div>${pfTopBtns(true)}<button class="rp-b gr x" data-a="exit">✕ EXIT</button></div>
      <div class="tr2"><div class="tf"><select id="tf-g" title="Grade"><option value="">ALL GRADES</option>${lv.map(x => `<option${x === tg ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select></div>
        <div class="tf"><select id="tf-s" title="Section"><option value="">ALL SECTIONS</option>${sc.map(x => `<option value="${esc(x)}"${x === st.t.sec ? ' selected' : ''}>SECTION ${esc(x)}</option>`).join('')}</select></div>${schools.length > 1 ? `<div class="tf"><select id="tf-sc" title="School"><option value="">BOYS + GIRLS</option>${schools.map(x => `<option value="${esc(x)}"${x === st.t.school ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select></div>` : ''}</div>`;
    $('#tf-g').onchange = e => { st.t.grade = e.target.value; st.t.sec = ''; render(); };
    $('#tf-s').onchange = e => { st.t.sec = e.target.value; render(); };
    if ($('#tf-sc')) $('#tf-sc').onchange = e => { st.t.school = e.target.value; render(); };
    if ($('#rp-top [data-a=cpdf]')) $('#rp-top [data-a=cpdf]').onclick = () => pdfClass(st.wk, false);
    pfTopWire(); $('#rp-top [data-a=exit]').onclick = exitReports; return;
  }
  const R = st.student, me = App.student.get(), S = (R && R.student) || me || {};
  $('#rp-top').className = '';
  $('#rp-top').innerHTML = `<div class="rp-title"><img src="${App.img('logo.png')}" alt="" onerror="this.remove()"></div>
    ${f('STUDENT SID', S.sid)}${f('STUDENT NAME', S.name)}${f('SECTION', S.grade ? short(S.grade) : '')}${f('WEEK', topWeek(wkTxt))}
    <div class="rp-sp"></div>${st.teacher && !st.pf ? '<button class="rp-b gr" data-a="back">← CLASS LIST</button>' : ''}${pfTopBtns(false)}<button class="rp-b gr x" data-a="exit">✕ EXIT</button>`;
  if ($('#rp-top [data-a=pdf]')) $('#rp-top [data-a=pdf]').onclick = () => pdf(st.wk);
  pfTopWire();
  $('#rp-top [data-a=exit]').onclick = exitReports;
  const bk = $('#rp-top [data-a=back]'); if (bk) bk.onclick = () => { st.tview = 'class'; st.student = null; st.open = {}; st.att = {}; render(); };
}
const topWeek = wkTxt => st.rc ? 'REPORT CARD' : st.pf ? (st.pfWeek ? 'WEEK ' + st.pfWeek : 'PORTFOLIO') : wkTxt;
function pfTopBtns(cls) {
  const R = st.pf ? st.pfRep : st.student;
  if (cls && st.rcPick) return '<button class="rp-b gr" data-a="rcpx">← CLASS LIST</button>';
  if (!cls) {            /* student view: REPORT CARD · PORTFOLIO · (what this page can do) · DASHBOARD  - all always visible, the open page is lit */
    const S0 = st.student, dis = S0 && S0.units ? '' : ' disabled', on = c => c ? ' on' : '', dash = !st.rc && !st.pf, T = st.teacher;
    const ctx = st.rc ? '<button class="rp-b gr" data-a="rcp">🖨 PRINT</button>'
      : st.pf && st.pfWeek ? '<button class="rp-b gr" data-a="pfw">← PORTFOLIO</button><button class="rp-b gr" data-a="pfpdf">⬇ DOWNLOAD PDF</button>'
      : st.pf ? '' : `<button class="rp-b gr" data-a="pdf"${dis}>⬇ PDF</button>`;
    return `<button class="rp-b gr${on(st.rc)}" data-a="rc"${dis}>🎓 ${T ? 'REPORT CARD' : 'MY REPORT CARD'}</button><button class="rp-b gr${on(st.pf)}" data-a="pf"${dis}>📁 ${T ? 'PORTFOLIO' : 'MY PORTFOLIO'}</button>${ctx}<button class="rp-b gr${on(dash)}" data-a="dash">← DASHBOARD</button>`;
  }
  if (st.rc) return '<button class="rp-b gr" data-a="rcp">🖨 PRINT</button><button class="rp-b gr" data-a="rcx">← DASHBOARD</button>';
  if (st.pf && st.pfWeek) return '<button class="rp-b gr" data-a="pfw">← PORTFOLIO</button><button class="rp-b gr" data-a="pfpdf">⬇ DOWNLOAD PDF</button>';
  if (st.pf) return '<button class="rp-b gr" data-a="pfx">' + (cls ? '← CLASS LIST' : st.teacher ? '← STUDENT' : '← DASHBOARD') + '</button>';
  return cls ? '<button class="rp-b gr" data-a="rcc" title="Report card of one of your students">🎓 REPORT CARD</button><button class="rp-b gr" data-a="pf" title="Portfolio of one of your students">📁 PORTFOLIO</button>' : '<button class="rp-b gr" data-a="rc"' + (R && R.units ? '' : ' disabled') + '>🎓 ' + (st.teacher ? 'REPORT CARD' : 'MY REPORT CARD') + '</button><button class="rp-b gr" data-a="pf"' + (R && R.units ? '' : ' disabled') + '>📁 ' + (st.teacher ? 'PORTFOLIO' : 'MY PORTFOLIO') + '</button>';
}
function pfTopWire() {
  const b = a => $('#rp-top [data-a=' + a + ']');
  if (b('rc')) b('rc').onclick = () => { if (!st.rc) rcEnter(); }; if (b('dash')) b('dash').onclick = () => { st.rc = false; st.pf = false; st.pfWeek = 0; st.rcPick = false; render(); }; if (b('rcx')) b('rcx').onclick = rcExit; if (b('rcp')) b('rcp').onclick = () => window.print(); if (b('rcc')) b('rcc').onclick = () => { st.pf = false; st.rcPick = true; render(); }; if (b('rcpx')) b('rcpx').onclick = () => { st.rcPick = false; render(); }; if (b('pf')) b('pf').onclick = () => { if (!st.pf) pfEnter(); else if (st.pfWeek) { st.pfWeek = 0; render(); } }; if (b('pfx')) b('pfx').onclick = pfExit; if (b('pfw')) b('pfw').onclick = () => { st.pfWeek = 0; render(); }; if (b('pfpdf')) b('pfpdf').onclick = pfPdf;
}
/* teacher: what the server says this ID may see (so a wrong access text or an old Apps Script is visible at once) */
function accessNote() {
  const C = st.class; if (!st.teacher || !C) return '';
  /* only a problem is shown (old Apps Script); the normal "ID · boys · girls · grades" caption is gone */
  if (!C.server || !(C.access && C.access.src === 'teachers')) return '<div class="sba bad">Apps Script is OLD: paste Code.gs 2.9.0 and deploy it as a NEW VERSION.</div>';
  return '';
}
function pfSidebar() {
  const side = $('#rp-side'), R = st.pfRep;
  side.innerHTML = `<h3>PORTFOLIO WEEKS</h3><div class="wl">${pfWeeks().map(w => {
    const k = R ? pfStat(R, w) : { state: 'none', att: 0, n: 0, done: 0 }, sub = !R ? 'choose a student' : k.att ? k.done + '/' + k.n + ' done' : 'no labs yet';
    return `<button type="button" class="wb ${w === st.pfWeek ? 'on' : ''} s-${k.state}" data-w="${w}" style="--h:${wkHue(w)}"><span class="ic">${WK_ICON[(w - 1) % WK_ICON.length]}</span><span class="tx"><b>WEEK ${w}</b><small>${esc(sub)}</small></span>${w === st.cur ? '<em>NOW</em>' : ''}</button>`;
  }).join('')}</div><div class="sbl"><img src="${App.img('logo.png')}" alt="School logo" onerror="this.remove()"></div>${accessNote()}`;
  $$('#rp-side .wb').forEach(b => b.onclick = () => pfOpen(+b.dataset.w));
}
function sidebar() {
  const side = $('#rp-side'); if (!side) return;
  if (st.pf) return pfSidebar();
  const teach = st.teacher && st.tview !== 'student', rows = teach ? filteredStudents() : null;
  side.innerHTML = `<h3>ALL WEEKS</h3><div class="wl">${allWeeks().map(w => {
    let state, sub, tip;
    if (teach) { const k = classWeek(w, rows); state = !k.n || !k.us ? 'none' : k.all === k.n ? 'done' : k.started ? 'prog' : 'none'; sub = k.us ? k.all + '/' + k.n + ' students done' : 'no labs'; tip = sub; }
    else { const k = wkStats(w); state = !k.n ? 'none' : k.done === k.n ? 'done' : k.done || k.prog ? 'prog' : 'none'; sub = k.n ? k.done + '/' + k.n + ' done' : 'not started'; tip = k.n ? k.done + ' of ' + k.n + ' labs completed' : 'No lab opened yet'; }
    return `<button type="button" class="wb ${w === st.wk ? 'on' : ''} s-${state}" data-w="${w}" style="--h:${wkHue(w)}" title="${esc(tip)}">
      <span class="ic">${WK_ICON[(w - 1) % WK_ICON.length]}</span><span class="tx"><b>WEEK ${w}</b><small>${esc(sub)}</small></span>${lockOf(w) ? '<i class="lk" title="Locked">🔒</i>' : ''}${w === st.cur ? '<em>NOW</em>' : ''}</button>`;
  }).join('')}</div><div class="sbl"><img src="${App.img('logo.png')}" alt="School logo" onerror="this.remove()"></div>${accessNote()}`;
  $$('#rp-side .wb').forEach(b => b.onclick = () => { st.rc = false; st.wk = +b.dataset.w; st.open = {}; st.att = {}; render(); });
}
/* ---- charts of the selected week (inline SVG / CSS bars: no library) ---- */
const C_DONE = '#15803D', C_PROG = '#D97706', C_NONE = '#CBD5E1', C_MIS = '#7C3AED', C_HINT = '#0284C7';
function donut(k, title, unit) {
  const R = 54, CIRC = 2 * Math.PI * R, parts = [[k.done, C_DONE, 'Completed'], [k.prog, C_PROG, 'In progress'], [k.none, C_NONE, 'Not started']].filter(x => x[0] > 0), tot = k.n || 1;
  let off = 0; const gap = parts.length > 1 ? 3 : 0;
  const arcs = parts.map(x => { const len = x[0] / tot * CIRC, seg = `<circle cx="70" cy="70" r="${R}" fill="none" stroke="${x[1]}" stroke-width="16" stroke-dasharray="${Math.max(0.5, len - gap)} ${CIRC}" stroke-dashoffset="${-off}" transform="rotate(-90 70 70)"><title>${x[2]}: ${x[0]}</title></circle>`; off += len; return seg; }).join('');
  return `<div class="ch"><h5>${title || 'Labs of this week'}</h5><div class="dn"><svg viewBox="0 0 140 140" role="img" aria-label="${k.done} of ${k.n} completed"><circle cx="70" cy="70" r="${R}" fill="none" stroke="#EEF2F7" stroke-width="16"/>${arcs}
    <text x="70" y="68" text-anchor="middle" class="dv">${k.pct}%</text><text x="70" y="85" text-anchor="middle" class="dl">average</text></svg>
    <ul class="lg"><li><i style="background:${C_DONE}"></i>Completed <b>${k.done}</b></li><li><i style="background:${C_PROG}"></i>In progress <b>${k.prog}</b></li><li><i style="background:${C_NONE}"></i>Not started <b>${k.none}</b></li></ul></div></div>`;
}
function progressBars(us) {
  return `<div class="ch"><h5>Completion per lab button</h5><div class="hb">${us.map(u => { const b = u.best, p = b ? Math.round(+b.completion_pct || 0) : 0, c = u.status === 'completed' ? C_DONE : u.status === 'not_started' ? C_NONE : C_PROG;
    return `<div class="r" title="${esc(shortLabel(u.label))}: ${p}%"><span class="n">${esc(shortLabel(u.label))}</span><span class="t"><i style="width:${Math.max(p, p ? 2 : 0)}%;background:${c}"></i></span><b>${p}%</b></div>`; }).join('')}</div></div>`;
}
function miniBars(us) {
  const mx = Math.max(1, ...us.map(u => Math.max(+u.mistakes || 0, (u.best && +u.best.hints) || 0)));
  return `<div class="ch"><h5>Mistakes &amp; hints per lab</h5><div class="hb two">${us.map(u => { const m = +u.mistakes || 0, h = (u.best && +u.best.hints) || 0;
    return `<div class="r2"><span class="n">${esc(shortLabel(u.label))}</span><span class="pair"><span class="t" title="Mistakes: ${m}"><i style="width:${m / mx * 100}%;background:${C_MIS}"></i><b>${m}</b></span><span class="t" title="Hints: ${h}"><i style="width:${h / mx * 100}%;background:${C_HINT}"></i><b>${h}</b></span></span></div>`; }).join('')}</div>
    <ul class="lg row"><li><i style="background:${C_MIS}"></i>Mistakes</li><li><i style="background:${C_HINT}"></i>Hints</li></ul></div>`;
}
function viewDash() {
  const R = st.student, main = $('#rp-main');
  if (!R) return;
  const w = st.wk, us = unitsOfWeek(w), k = wkStats(w), lk = lockOf(w);
  main.innerHTML = `<div class="dp">
    <div class="dh"><h2>${w ? 'WEEK ' + w : 'Projects'}${w === st.cur ? ' <em>CURRENT WEEK</em>' : ''}${lk ? ' <em class="lkb" title="' + esc(lk.note || '') + '">🔒 LOCKED</em>' : ''}</h2>
      <div class="kp"><div><b>${k.done}<small>/${k.n}</small></b><span>completed</span></div><div><b>${k.points}<small>/${k.max}</small></b><span>points</span></div><div><b>${k.mis}</b><span>mistakes</span></div><div><b>${k.hints}</b><span>hints</span></div><div><b>${fmtM(k.sec / 60)}</b><span>active time</span></div></div>${us.length ? labIds(us) : ''}</div>
    ${lk ? `<div class="lknote">🔒 <b>WEEK ${w} is locked</b> — ${esc(lk.note || 'its labs are closed by your teacher for now.')}</div>` : ''}
    ${us.length ? `<div class="cg">${donut(k)}${progressBars(us)}${miniBars(us)}</div><div class="ul">${us.map(u => unitRow(u, !!st.teacher)).join('')}</div>`
      : `<div class="rp-empty">No lab of <b>WEEK ${w}</b> has been opened yet.<br><small>Open the week card, press a lab button and your progress appears here.</small></div>`}
    ${st.note ? `<p class="rp-note">${esc(st.note)}</p>` : ''}</div>`;
  wireUnits(); fitDash();
}
/* no vertical scrolling in the main panel: the page gets denser step by step until everything fits (an opened lab row may still scroll) */
function fitDash() {
  const main = $('#rp-main'), dp = main && main.querySelector('.dp'); if (!dp) return;
  dp.classList.remove('d1', 'd2', 'd3');
  if (Object.keys(st.open || {}).some(k => st.open[k])) return;      /* an opened lab: the charts keep their size, the panel scrolls */
  for (const c of ['d1', 'd2', 'd3']) { if (main.scrollHeight <= main.clientHeight + 1) break; dp.classList.add(c); }
}
addEventListener('resize', () => { if (st.mode === 'student' && dashMode()) fitDash(); });
function wireUnits() {
  $$('.rp-lab > .hd').forEach(h => h.onclick = () => { const id = h.parentNode.dataset.id; st.open[id] = !st.open[id]; render(); });
  $$('[data-att]').forEach(x => x.onchange = () => { st.att[x.dataset.unit] = x.value; render(); });
  $$('[data-art]').forEach(b => b.onclick = e => { e.stopPropagation(); showArtifact(b.dataset.art, b.dataset.kind); });
  $$('[data-mark]').forEach(b => b.onclick = async () => {                 /* teacher marks a written answer */
    const k = b.dataset.mark, pts = $('[data-pts="' + k + '"]').value, cm = $('[data-cm="' + k + '"]').value;
    try { busy(true, 'Saving…'); await api({ action: 'mark', key: k, teacher_points: pts, comment: cm }); const a = st.student.answers.find(x => x.key === k); Object.assign(a, { teacher_points: +pts, teacher_comment: cm, marked_by: st.teacher.name, needs_marking: false }); toast('Marks saved.'); render(); }
    catch (e) { toast(e.message, true); } finally { busy(false); }
  });
}
function emptyReport(me) { return { ok: true, student: { sid: me.sid, name: me.name, grade: me.grade }, units: [], sessions: [], steps: [], answers: [], artifacts: [], events: [], totals: { started: 0, completed: 0, points: 0, maxPoints: 0, mistakes: 0, hints: 0, minutes: 0, labsInCatalog: 0 } }; }
function pickWeek() {
  const ws = allWeeks(); if (st.wk && ws.indexOf(st.wk) >= 0) return;
  const act = ws.filter(w => unitsOfWeek(w).some(u => u.status !== 'not_started'));
  st.wk = (st.cur && ws.indexOf(st.cur) >= 0) ? st.cur : act.length ? act[act.length - 1] : ws[0] || 0;
}
/* ---------------- verify box: SID (and the password when the SID is a teacher's) ---------------- */
function showVerify(msg) {
  st.mode = 'verify'; st.student = null; st.rc = false; st.pf = false; st.pfRep = null; st.pfWeek = 0; root.classList.add('dash', 'vf'); busy(false);
  $('#rp-side').innerHTML = ''; $('#rp-main').innerHTML = ''; topbar();
  const box = $('#rp-vf'); let step = 'sid', teacherId = '', studentId = '';
  box.innerHTML = `<form class="vf-card" novalidate autocomplete="off"><h2>MY PERFORMANCE DASHBOARD</h2><p class="vf-t">Enter your <b>SID</b> and press <b>Verify</b>.</p>
    <label>SID<input name="sid" maxlength="24" placeholder="e.g. S12345" autocomplete="off"></label>
    <label class="vf-nm" hidden>Full name<input name="name" maxlength="60" placeholder="Your full name" autocomplete="off"></label>
    <label class="vf-pw" hidden>Password<input name="pw" type="password" maxlength="60" autocomplete="current-password"></label>
    <div class="vf-err" role="alert">${esc(msg || '')}</div>
    <div class="vf-b"><button type="submit" class="vf-go">Verify</button><button type="button" class="vf-x">Cancel</button></div></form>`;
  const f = box.querySelector('form'), q = n => f.querySelector('[name=' + n + ']'), err = f.querySelector('.vf-err'), go = f.querySelector('.vf-go');
  f.querySelector('.vf-x').onclick = exitReports; setTimeout(() => q('sid').focus(), 60);
  f.querySelectorAll('input').forEach(i => i.addEventListener('input', () => { err.textContent = ''; i.classList.remove('bad'); }));
  const fail = (m, el) => { err.textContent = m; if (el) { el.classList.add('bad'); el.focus(); } go.disabled = false; busy(false); };
  const done = () => { box.innerHTML = ''; root.classList.remove('vf'); };
  f.addEventListener('submit', async e => {
    e.preventDefault(); if (go.disabled) return; go.disabled = true;
    try {
      if (step === 'sid') {
        const sid = q('sid').value.trim(); if (!/^[A-Za-z0-9_.\-]{2,24}$/.test(sid)) return fail(sid ? 'That does not look like a valid SID (letters and numbers only).' : 'Please enter your SID.', q('sid'));
        busy(true, 'Verifying…'); let kind = 'student', vr = null;
        if (CFG.url) { try { vr = await T.api({ action: 'verify', sid }); kind = vr.kind; } catch (er) { if (!/Wrong ID/i.test(er.message)) return fail(er.message); } }
        if (kind === 'staff' && vr && vr.token) {        /* a teacher / admin listed in the Roster tab: the ID alone opens the dashboard of his / her own classes */
          st.token = vr.token; st.teacher = vr.teacher; done(); await loadTeacher(); return;
        }
        if (kind === 'teacher') { step = 'pw'; teacherId = sid; q('sid').readOnly = true; f.querySelector('.vf-pw').hidden = false; f.querySelector('.vf-t').innerHTML = `Teacher <b>${esc(sid.toUpperCase())}</b>: enter your password.`; go.textContent = 'Log in'; go.disabled = false; busy(false); q('pw').focus(); return; }
        const me = App.student.get();
        if (!me.sid || !me.name) {            /* nothing typed in a lab yet: the SID alone is enough - the registered name comes from the student list (Roster) */
          let reg = null;
          if (CFG.url) { try { reg = await App.lookupStudent(sid); } catch (er) { busy(false); return fail(/wrong sid|bad sid|not in the student list|list is empty/i.test(er.message) ? 'This SID is not in the student list. Check it and try again.' : er.message, q('sid')); } }
          done(); await loadStudent(reg && reg.sid ? { sid: reg.sid, name: reg.name, grade: reg.grade } : { sid, name: '', grade: me.grade || '' }); return;
        }
        if (me.sid.toLowerCase() !== sid.toLowerCase()) return fail('This SID does not match the student details entered on this computer. To see another student, restart the page and enter that student’s details first.', q('sid'));
        done(); await loadStudent(me);
      } else if (step === 'name') {
        const nm = q('name').value.trim().replace(/\s+/g, ' '); if (nm.length < 2) return fail('Please enter your full name.', q('name'));
        busy(true, 'Verifying…');
        let useSid = studentId;               /* the sheet keeps the SID exactly as registered, so also try the capital-letter form */
        if (CFG.url) {
          const tries = [studentId, studentId.toUpperCase(), studentId.toLowerCase()].filter((v, i, a) => a.indexOf(v) === i); let hit = false, last = null;
          for (const t of tries) { try { await T.api({ action: 'myReport', sid: t, name: nm }); useSid = t; hit = true; break; } catch (er) { last = er; if (!/wrong sid/i.test(er.message)) { hit = true; break; } } }
          if (!hit) { busy(false); return fail('The SID and name do not match a registered student. Check the spelling and try again.', q('name')); }
        }
        done(); await loadStudent({ sid: useSid, name: nm, grade: App.student.get().grade });
      } else {
        const pw = q('pw').value; if (!pw) return fail('Please enter your password.', q('pw'));
        busy(true, 'Logging in…');
        let r; try { r = await T.api({ action: 'login', user: teacherId, pin: pw }); } catch (er) { q('pw').value = ''; return fail(er.message, q('pw')); }
        st.token = r.token; st.teacher = r.teacher; done(); await loadTeacher();
      }
    } catch (er) { fail(er.message); }
  });
}
async function loadLocks() { try { const ws = await T.api({ action: 'weeks', grade: 'CYBER' }); st.locked = {}; (ws.locked || []).forEach(x => { st.locked[wkNorm(x.id)] = { note: x.note || '' }; }); if (!st.cur) st.cur = +ws.currentWeek || 0; } catch (_) {} }
async function loadStudent(me) {
  busy(true, 'Loading your report…'); topbar();
  try {
    const r = await T.api({ action: 'myReport', sid: me.sid, name: me.name });
    st.student = r; st.cur = +r.currentWeek || 0; st.note = ''; await loadLocks();
  } catch (e) {
    if (/not found|wrong sid/i.test(e.message)) { st.student = emptyReport(me); st.note = 'No lab activity of ' + me.sid + ' has reached the database yet. Do a step in any lab and it will appear here.'; }
    else {
      busy(false); st.mode = 'student'; topbar();
      $('#rp-main').innerHTML = `<div class="rp-empty big">⚠<br><b>${esc(/off/.test(e.message) ? 'Student reports are switched off by your teacher.' : e.message)}</b><br><small>${esc(CFG.url ? 'Check the internet and try again.' : 'The database is not connected yet (cyber-data.js → "db" → "url").')}</small><br><button class="rp-b pri" id="rp-retry">Try again</button></div>`;
      $('#rp-retry').onclick = () => loadStudent(me); return;
    }
  }
  busy(false); st.mode = 'student'; st.tview = 'student'; pickWeek(); render();
}
async function loadTeacher() {
  busy(true, 'Loading all students…');
  try { st.class = await api({ action: 'classReport' }); st.cur = +st.class.currentWeek || 0; await loadLocks(); }
  catch (e) { busy(false); if (st.mode !== 'verify') showVerify(e.message); return; }
  busy(false); st.mode = 'class'; st.tview = 'class'; st.student = null; st.t = { grade: '', sec: '', school: '', q: '', only: 'all', sort: { k: 'name', d: 1 } }; st.wk = 0; pickWeek(); render();
}
async function openStudent(sid) {
  busy(true, 'Loading student…');
  try { st.student = await api({ action: 'studentReport', sid }); st.mode = 'student'; st.tview = 'student'; st.open = {}; st.att = {}; st.note = ''; render(); } catch (e) { toast(e.message, true); } finally { busy(false); }
}

/* ---------------- TEACHER DASHBOARD: every student of the selected week ---------------- */
const lvlOfRow = x => gLevel(x), secOfRow = x => gSec(x);
function filteredStudents() {
  const C = st.class; if (!C) return [];
  return C.students.filter(s => (!st.t.grade || gLevel(s) === st.t.grade) && (!st.t.sec || gSec(s) === st.t.sec) && (!st.t.school || s.school === st.t.school));
}
const weekUnits = w => ((st.class && st.class.units) || []).filter(u => +u.week === +w);
/* one student, one week: the status of each lab button + week totals */
function studentWeek(s, us) {
  const o = { cells: [], done: 0, pct: 0, pts: 0, mis: 0, hints: 0, sec: 0 };
  us.forEach(u => { const e = s.units && s.units[u.unit_id]; o.cells.push(e ? { pct: +e[0] || 0, st: e[1] } : null); if (e) { if (e[1] === 'c') o.done++; o.pct += +e[0] || 0; o.pts += +e[2] || 0; o.mis += +e[3] || 0; o.hints += +e[4] || 0; o.sec += +e[5] || 0; } });
  o.pct = us.length ? Math.round(o.pct / us.length) : 0;
  o.status = us.length && o.done === us.length ? 'done' : o.cells.some(Boolean) ? 'prog' : 'none';
  return o;
}
function classWeek(w, rows) {
  const us = weekUnits(w), k = { us: us.length, n: rows.length, all: 0, started: 0, none: 0, prog: 0, pct: 0, mis: 0, perLab: us.map(() => 0) };
  rows.forEach(s => { const x = studentWeek(s, us); k.pct += x.pct; k.mis += x.mis; if (x.status === 'done') k.all++; else if (x.status === 'prog') k.prog++; else k.none++; if (x.status !== 'none') k.started++; x.cells.forEach((c, i) => { if (c && c.st === 'c') k.perLab[i]++; }); });
  k.pct = k.n ? Math.round(k.pct / k.n) : 0; return k;
}
function classRows(w) {
  const us = weekUnits(w), q = st.t.q.trim().toLowerCase();
  let rows = filteredStudents().map(s => Object.assign({}, s, { wk: studentWeek(s, us) }));
  if (q) rows = rows.filter(s => (s.name + ' ' + s.sid).toLowerCase().includes(q));
  if (st.t.only === 'missing') rows = rows.filter(s => s.wk.status !== 'done'); else if (st.t.only === 'done') rows = rows.filter(s => s.wk.status === 'done'); else if (st.t.only === 'none') rows = rows.filter(s => s.wk.status === 'none');
  const k = st.t.sort.k, d = st.t.sort.d, val = s => k === 'name' ? String(s.name || '').toLowerCase() : k === 'cls' ? short(s.grade) : k === 'sid' ? String(s.sid) : k === 'last' ? String(s.lastActive || '') : k.charAt(0) === 'u' ? (s.wk.cells[+k.slice(1)] ? s.wk.cells[+k.slice(1)].pct : -1) : k === 'pct' ? s.wk.pct : k === 'pts' ? s.wk.pts : k === 'mis' ? s.wk.mis : k === 'hints' ? s.wk.hints : k === 'time' ? s.wk.sec : 0;
  rows.sort((a, b) => { const x = val(a), y = val(b); return (typeof x === 'number' ? x - y : String(x).localeCompare(String(y))) * d || String(a.name).localeCompare(String(b.name)); });
  return { rows, us };
}
function viewTeacher() {
  const C = st.class, w = st.wk, lk = lockOf(w);
  if (!C) return;
  const all = filteredStudents(), k = classWeek(w, all), { rows, us } = classRows(w);
  const scope = [st.t.grade || 'ALL GRADES', st.t.sec ? 'SECTION ' + st.t.sec : 'ALL SECTIONS'].join(' · ');
  const th = (key, label, cls, tip) => `<th class="${cls || ''} ${st.t.sort.k === key ? 'sorted' : ''}" data-k="${key}" ${tip ? 'title="' + esc(tip) + '"' : ''}>${label}${st.t.sort.k === key ? (st.t.sort.d > 0 ? ' ▲' : ' ▼') : ''}</th>`;
  const rate = (i) => k.n ? Math.round(k.perLab[i] / k.n * 100) : 0;
  const byCls = {}; all.forEach(s => { const c = short(s.grade), x = studentWeek(s, us); (byCls[c] = byCls[c] || { n: 0, p: 0 }); byCls[c].n++; byCls[c].p += x.pct; });
  const clsRows = Object.keys(byCls).sort().map(c => ({ c, p: Math.round(byCls[c].p / byCls[c].n), n: byCls[c].n }));
  const chartsHtml = () => us.length && k.n ? `<div class="cg">${donut({ done: k.all, prog: k.prog, none: k.none, n: k.n, pct: k.pct }, 'Students — this week', 'students')}
      <div class="ch"><h5>% of students who completed each lab</h5><div class="hb">${us.map((u, i) => { const r = rate(i); return `<div class="r" title="${esc(shortLabel(u.label))}: ${k.perLab[i]} of ${k.n}"><span class="n">${esc(shortLabel(u.label))}</span><span class="t"><i style="width:${Math.max(r, r ? 2 : 0)}%;background:${r >= 75 ? C_DONE : r >= 40 ? C_PROG : '#DC2626'}"></i></span><b>${r}%</b></div>`; }).join('')}</div></div>
      <div class="ch"><h5>Average completion by class</h5><div class="hb">${clsRows.map(c => `<div class="r" title="${esc(c.c)}: ${c.p}% · ${c.n} students"><span class="n">${esc(c.c)} <small>(${c.n})</small></span><span class="t"><i style="width:${Math.max(c.p, c.p ? 2 : 0)}%;background:${C_HINT}"></i></span><b>${c.p}%</b></div>`).join('')}</div></div></div>` : '<div class="rp-empty">No data to chart yet.</div>';
  const active7 = all.filter(s => s.lastActive && Date.now() - new Date(s.lastActive) < 7 * 864e5).length;
  const FIRST = 16, canTog = rows.length > FIRST, exp = !!st.t.exp || !canTog, shown = exp ? rows : rows.slice(0, FIRST), ncols = 2 + us.length + 6;
  $('#rp-main').innerHTML = `<div class="dp tch ${exp ? 'exp' : 'col'}">
    <div class="dh"><h2>WEEK ${w}${lk ? ' <em class="lkb" title="' + esc(lk.note || '') + '">🔒 LOCKED</em>' : ''}<small class="sc">${esc(scope)}</small></h2><div class="rp-sp"></div><div class="tbt"><button class="rp-b" data-d="csvw">⬇ CSV · this week</button><button class="rp-b" data-d="csva">⬇ CSV · all weeks</button><button class="rp-b" data-d="pdfc">⬇ Class PDF</button><button class="rp-b pri" data-d="pdfs">⬇ Student cards PDF</button></div></div>
    ${lk ? `<div class="lknote">🔒 <b>WEEK ${w} is locked</b> — ${esc(lk.note || 'students cannot open its labs.')}</div>` : ''}
    <div class="tbar"><input id="tq" placeholder="Search name / SID" value="${esc(st.t.q)}">
      <select id="tonly"><option value="all"${st.t.only === 'all' ? ' selected' : ''}>All students</option><option value="missing"${st.t.only === 'missing' ? ' selected' : ''}>Not finished this week</option><option value="none"${st.t.only === 'none' ? ' selected' : ''}>Not started this week</option><option value="done"${st.t.only === 'done' ? ' selected' : ''}>Finished this week</option></select>
      <span class="cnt">${rows.length} of ${all.length}</span><div class="rp-sp"></div>${us.length ? `<span class="lg2">${us.map((u, i) => { const r = rate(i); return `<span class="li ${r >= 75 ? 'ok' : r >= 40 ? 'mid' : 'no'}" title="${k.perLab[i]} of ${k.n} students completed it">${r >= 75 ? '✓ ' : ''}${esc(shortLabel(u.label))} · ${k.perLab[i]}/${k.n}</span>`; }).join('')}</span>` : ''}</div>
    <div class="tw2">${all.length ? `<table class="rp-t"><thead><tr>${th('name', 'Student', 'nm')}${th('cls', 'Class', 'cl')}${us.map((u, i) => th('u' + i, esc(shortLabel(u.label)), 'lc', u.label)).join('')}${th('pct', 'Week %', 'n')}${th('pts', 'Points', 'n')}${th('mis', 'Mistakes', 'n')}${th('hints', 'Hints', 'n')}${th('time', 'Time', 'n')}${th('last', 'Last active')}</tr></thead><tbody>
      ${shown.map(s => `<tr data-sid="${esc(s.sid)}" class="${s.wk.status === 'none' ? 'ns' : ''}"><td class="nm" title="${esc(s.name || '')} · ${esc(s.sid)}"><b>${esc(s.name || '—')}</b><small>${esc(s.sid)}</small></td><td class="cl">${esc(short(s.grade))}</td>${s.wk.cells.map(c => !c ? '<td class="lc n" title="Not started"><i class="bx">✕</i></td>' : c.st === 'c' ? '<td class="lc c" title="Completed"><i class="bx">✓</i></td>' : `<td class="lc p" title="In progress"><i class="bx">${Math.round(c.pct)}%</i></td>`).join('')}<td class="n">${s.wk.pct}%</td><td class="n">${s.wk.pts}</td><td class="n">${s.wk.mis}</td><td class="n">${s.wk.hints}</td><td class="n">${fmtM(s.wk.sec / 60)}</td><td>${ago(s.lastActive)}</td></tr>`).join('')}</tbody>${canTog ? `<tfoot><tr class="tg"><td colspan="${ncols}"><button class="tgb" data-d="tog" title="${exp ? 'Show only the first ' + FIRST + ' students and the charts' : 'Show all ' + rows.length + ' students'}">${exp ? '−' : '+'}</button><span>${exp ? 'SHOW FEWER' : 'SHOW ALL ' + rows.length + ' STUDENTS'}</span></td></tr></tfoot>` : ''}</table>`
      : '<div class="rp-empty">No students match.<br><small>Students appear here as soon as they start a lab with their details entered.</small></div>'}</div>${exp ? '' : `<div class="tchart">${chartsHtml()}</div>`}</div>`;
  $$('#rp-main .rp-t th[data-k]').forEach(h => h.onclick = () => { st.t.sort = { k: h.dataset.k, d: st.t.sort.k === h.dataset.k ? -st.t.sort.d : 1 }; viewTeacher(); });
  $$('#rp-main .rp-t tbody tr').forEach(r => r.onclick = () => openStudent(r.dataset.sid));
  $('#tq').oninput = e => { st.t.q = e.target.value; const p = e.target.selectionStart; viewTeacher(); const i = $('#tq'); i.focus(); i.setSelectionRange(p, p); };
  $('#tonly').onchange = e => { st.t.only = e.target.value; viewTeacher(); };
  if ($('[data-d=tog]')) $('[data-d=tog]').onclick = () => { st.t.exp = !exp; viewTeacher(); const tw = $('.tw2'); if (tw) tw.scrollTop = 0; };
  $('[data-d=csvw]').onclick = () => csvWeek(rows, us, w); $('[data-d=csva]').onclick = () => csvAll(rows);
  $('[data-d=pdfc]').onclick = () => pdfClass(w, false); $('[data-d=pdfs]').onclick = () => pdfClass(w, true);
  fitTeacher();
}
/* the student table scrolls inside itself: the charts give way when the screen is small */
function fitTeacher() { /* the table has all the free height; nothing to shrink */ }
addEventListener('resize', () => { if (st.teacher && st.tview !== 'student' && st.class) fitTeacher(); });
const dlCsv = (name, lines) => { const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""').replace(/^([=+\-@])/, "'$1") + '"'; const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + lines.map(r => r.map(q).join(',')).join('\n')], { type: 'text/csv' })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); };
const fileTag = () => [st.t.grade ? st.t.grade.replace(/\s+/g, '') : 'AllGrades', st.t.sec ? 'Sec' + st.t.sec : ''].filter(Boolean).join('_');
function csvWeek(rows, us, w) {
  const head = ['SID', 'Name', 'Grade', 'Section', 'Class'].concat(us.map(u => shortLabel(u.label) + ' (status)'), us.map(u => shortLabel(u.label) + ' %'), ['Labs completed', 'Labs in week', 'Week %', 'Points', 'Mistakes', 'Hints', 'Minutes', 'Last active']);
  const lines = [head].concat(rows.map(s => [s.sid, s.name, gLevel(s), gSec(s), short(s.grade)].concat(s.wk.cells.map(c => !c ? 'not started' : c.st === 'c' ? 'completed' : 'in progress'), s.wk.cells.map(c => c ? Math.round(c.pct) : 0), [s.wk.done, us.length, s.wk.pct, s.wk.pts, s.wk.mis, s.wk.hints, Math.round(s.wk.sec / 60), s.lastActive || ''])));
  dlCsv('Class_Week' + w + '_' + fileTag() + '_' + new Date().toISOString().slice(0, 10) + '.csv', lines);
}
function csvAll(rows) {
  const weeks = allWeeks().filter(w => weekUnits(w).length);
  const lines = [['SID', 'Name', 'Grade', 'Section', 'Class', 'Labs completed', 'Labs started', 'Avg completion %', 'Points', 'Mistakes', 'Hints', 'Minutes', 'Last active'].concat(weeks.map(w => 'Week ' + w + ' %'))]
    .concat(rows.map(s => [s.sid, s.name, gLevel(s), gSec(s), short(s.grade), s.labsCompleted, s.labsStarted, s.avgCompletion, s.points, s.mistakes, s.hints, s.minutes, s.lastActive || ''].concat(weeks.map(w => s.weeks && s.weeks[w] !== undefined ? s.weeks[w] : ''))));
  dlCsv('Class_AllWeeks_' + fileTag() + '_' + new Date().toISOString().slice(0, 10) + '.csv', lines);
}
/* class PDF (one table, all students) or student cards (one page per student) for the selected week */
function pdfClass(w, cards) {
  const J = window.jspdf && jspdf.jsPDF; if (!J) { toast('The PDF library is not loaded (internet needed).', true); return; }
  const { rows, us } = classRows(w), C = st.class; if (!rows.length) { toast('No students in the list.', true); return; }
  const doc = new J({ unit: 'mm', format: 'a4', orientation: cards ? 'portrait' : 'landscape' }), W = cards ? 210 : 297, H = cards ? 297 : 210, M = 12;
  if (typeof doc.autoTable !== 'function') { toast('The table library is not loaded (internet needed).', true); return; }
  const scope = [st.t.grade || 'All grades', st.t.sec ? 'Section ' + st.t.sec : 'All sections'].join(' · '), stat = c => !c ? 'Not started' : c.st === 'c' ? 'Completed' : 'In progress ' + Math.round(c.pct) + '%';
  const band = (title) => { doc.setFillColor(15, 23, 42); doc.rect(0, 0, W, 22, 'F'); doc.setTextColor(255); doc.setFont('helvetica', 'bold'); doc.setFontSize(14); doc.text(title, M, 10); doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); doc.text((C.school || '') + '   |   ' + scope + '   |   Generated ' + new Date().toLocaleString('en-GB'), M, 17); doc.setTextColor(15, 23, 42); };
  if (!cards) {
    band('Class Report  -  WEEK ' + w);
    doc.autoTable({ startY: 27, theme: 'grid', styles: { fontSize: 7.5, cellPadding: 1.3 }, headStyles: { fillColor: [15, 23, 42] }, margin: { left: M, right: M },
      head: [['Student', 'SID', 'Class'].concat(us.map(u => shortLabel(u.label)), ['Week %', 'Pts', 'Mistakes', 'Hints', 'Time'])],
      body: rows.map(s => [s.name, s.sid, short(s.grade)].concat(s.wk.cells.map(c => !c ? '-' : c.st === 'c' ? 'Done' : Math.round(c.pct) + '%'), [s.wk.pct + '%', s.wk.pts, s.wk.mis, s.wk.hints, fmtM(s.wk.sec / 60)])),
      didParseCell: d => { if (d.section === 'body' && d.column.index >= 3 && d.column.index < 3 + us.length) { const t = d.cell.raw; d.cell.styles.fillColor = t === 'Done' ? [220, 252, 231] : t === '-' ? [254, 226, 226] : [254, 243, 199]; } } });
  } else {
    rows.forEach((s, i) => {
      if (i) doc.addPage(); band('Student Report Card  -  WEEK ' + w);
      doc.setFontSize(15); doc.setFont('helvetica', 'bold'); doc.text(String(s.name || s.sid), M, 34); doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5);
      doc.text('SID ' + s.sid + '   |   ' + short(s.grade) + '   |   last active ' + (s.lastActive ? fmtD(s.lastActive) : 'never'), M, 40);
      const kp = [['Labs completed', s.wk.done + ' / ' + us.length], ['Week completion', s.wk.pct + '%'], ['Points', s.wk.pts], ['Mistakes', s.wk.mis], ['Hints', s.wk.hints], ['Active time', fmtM(s.wk.sec / 60)]];
      kp.forEach((k, j) => { const x = M + j * 31; doc.setDrawColor(203, 213, 225); doc.roundedRect(x, 45, 29, 14, 2, 2); doc.setFontSize(7); doc.setTextColor(100, 116, 139); doc.text(k[0], x + 2, 50); doc.setFontSize(10.5); doc.setFont('helvetica', 'bold'); doc.setTextColor(15, 23, 42); doc.text(String(k[1]), x + 2, 56.5); doc.setFont('helvetica', 'normal'); });
      doc.autoTable({ startY: 66, theme: 'grid', styles: { fontSize: 9, cellPadding: 2 }, headStyles: { fillColor: [15, 23, 42] }, margin: { left: M, right: M }, head: [['Lab button', 'Status']], body: us.map((u, j) => [shortLabel(u.label), stat(s.wk.cells[j])]),
        didParseCell: d => { if (d.section === 'body' && d.column.index === 1) { const t = d.cell.raw; d.cell.styles.fillColor = t === 'Completed' ? [220, 252, 231] : t === 'Not started' ? [254, 226, 226] : [254, 243, 199]; } } });
      doc.setFontSize(7.5); doc.setTextColor(100, 116, 139); doc.text('Teacher signature: ____________________', M, H - 8);
    });
  }
  const n = doc.getNumberOfPages(); for (let i = 1; i <= n; i++) { doc.setPage(i); doc.setFontSize(7.5); doc.setTextColor(100, 116, 139); doc.text('Page ' + i + ' / ' + n, W - M, H - 8, { align: 'right' }); }
  doc.save((cards ? 'Student_Cards_Week' : 'Class_Report_Week') + w + '_' + fileTag() + '.pdf');
}


/* =====================================================================================================================
   PORTFOLIO — "MY PORTFOLIO" (student) / "STUDENT PORTFOLIO" (teacher)
   One card per week from WEEK 10 on (later weeks appear by themselves). A card opens the week's portfolio: a resume-style HTML report built ONLY from
   the stored records (sessions + rubric steps): page 1 = title, student details and the certificate of completed labs, then one page per lab the student
   attempted (details, rubric steps with points as executed, work evidence). Labs that were not attempted are left out. The PDF button draws the same pages.
   ===================================================================================================================== */
const PF_FROM = 10;
const pfWeeks = () => { const mx = Math.max(21, ...allWeeks()), a = []; for (let w = PF_FROM; w <= mx; w++) a.push(w); return a; };
let _pfCat = null;
const pfCat = id => { if (!_pfCat) { try { _pfCat = buildCatalog(); } catch (_) { _pfCat = []; } } return _pfCat.find(l => l.lab_id === id) || null; };
function pfParts(labId) {                                  /* the steps of a lab as the app knows them (worksheets: Part A / Part B …) */
  const W = cwGet(), wl = ((D.worksheets && D.worksheets.labs) || []).find(l => l.id === labId);
  if (wl && W && W.PARTS) return (wl.parts || []).map(p => W.PARTS[p] ? { title: plain(W.PARTS[p].title || p), steps: (W.PARTS[p].steps || []).map(x => plain(x.t)) } : null).filter(Boolean);
  const c = pfCat(labId); return c && c.steps && c.steps.length ? [{ title: '', steps: c.steps.map(plain) }] : [];
}
const abbr = l => { const s = shortLabel(l).toUpperCase(); let m; if ((m = /^CYBER-LAB-(\d)/.exec(s))) return 'CYBER ' + m[1]; if ((m = /^CMD-LAB-(\d)/.exec(s))) return 'CMD ' + m[1]; if (/ROLE/.test(s)) return 'ROLE'; if (/FLOW/.test(s)) return 'FLOW'; return s.replace(/^HW-/, '').slice(0, 7); };
function pfEntries(R, w) {                                 /* the labs of this week that the student really worked on (not-started buttons are left out) */
  const out = [];
  ((R && R.units) || []).filter(u => +u.week === +w && u.status !== 'not_started').forEach(u => {
    const labs = u.labs && u.labs.length ? u.labs : (u.best ? [{ lab_id: u.best.lab_id, title: u.best.lab_title, best: u.best, status: u.status, attempts: u.attempts }] : []);
    labs.forEach(l => { if (l.best) out.push({ u, l, s: l.best }); });
  });
  return out;
}
function pfLab(R, e) {
  const s = e.s, rows = (R.steps || []).filter(x => x.session_id === s.session_id), by = {}; rows.forEach(x => { by[+x.step_no] = x; });
  const total = Math.max(+s.steps_total || 0, 0, ...Object.keys(by).map(Number));
  const parts = pfParts(e.l.lab_id), cnt = parts.reduce((a, p) => a + p.steps.length, 0), useCat = total > 0 && cnt === total;
  const mk = no => { const r = by[no]; return { no, title: r && r.step_title ? plain(r.step_title) : '', done: !!(r && r.status === 'done'), at: (r && r.done_at) || '', secs: r ? +r.seconds_on_step || 0 : 0, mis: r ? +r.mistakes || 0 : 0, hints: r ? +r.hints || 0 : 0 }; };
  const strip = (t, pre) => pre && t.indexOf(pre + ' — ') === 0 ? t.slice(pre.length + 3) : t;
  const names = pfCatSteps(R, e.l.lab_id);                                          /* "Part — step" for every step of the lab (catalogue, or the names saved in the Labs sheet) */
  let groups, k = 0;
  if (useCat) groups = parts.map((p, i) => ({ title: parts.length > 1 ? 'PART ' + String.fromCharCode(65 + i) + ' · ' + p.title : '', rows: p.steps.map(t => { const r = mk(++k); r.title = r.title ? strip(r.title, p.title) : t; return r; }) }));
  else {
    const rows = Array.from({ length: total }, (_, i) => { const r = mk(i + 1); if (!r.title) r.title = names[i] || 'Step ' + (i + 1); return r; });
    const sp = t => { const i = t.indexOf(' — '); return i > 0 ? [t.slice(0, i), t.slice(i + 3)] : ['', t]; };
    if (total > 0 && rows.every(r => r.title.indexOf(' — ') > 0) && new Set(rows.map(r => sp(r.title)[0])).size > 1) {   /* one group per part, like the lab itself */
      groups = []; rows.forEach(r => { const [pre, rest] = sp(r.title); let g = groups[groups.length - 1]; if (!g || g.pre !== pre) { g = { pre, title: 'PART ' + String.fromCharCode(65 + groups.length) + ' · ' + pre, rows: [] }; groups.push(g); } r.title = rest; g.rows.push(r); });
    } else groups = [{ title: '', rows }];
  }
  const all = groups.reduce((a, g) => a.concat(g.rows), []), done = all.filter(r => r.done).length;
  const completed = e.l.status === 'completed' || s.status === 'completed';
  return { sess: s.session_id, unit: shortLabel(e.u.label), unitAbbr: abbr(e.u.label), labId: e.l.lab_id, title: plain(s.lab_title || e.l.title || e.l.lab_id), module: s.module || '', topic: (pfCat(e.l.lab_id) || {}).topic || '',
    status: completed ? 'completed' : 'in_progress', attempts: +e.l.attempts || 1, started: s.started_at, ended: s.completed_at || s.last_active, secs: +s.active_seconds || 0,
    done, total: all.length, pct: all.length ? Math.round(done / all.length * 100) : 0, mis: +s.mistakes || 0, hints: +s.hints || 0, acc: +s.accuracy_pct || 0, quiz: +s.quiz_max ? (+s.quiz_score || 0) + ' / ' + s.quiz_max : '', groups, all };
}
function pfCatSteps(R, labId) {                              /* every step name of a lab, as "Part — step": catalogue first, else the names the Labs sheet saved */
  const c = pfCat(labId); if (c && c.steps && c.steps.length) return c.steps.map(plain);
  const ls = R && R.labSteps && R.labSteps[labId]; return Array.isArray(ls) ? ls.map(plain) : [];
}
function pfModel(R, w) {
  const S = (R && R.student) || {}, labs = pfEntries(R, w).map(e => pfLab(R, e)); labs.forEach(l => { l.shots = pfShotsFor(w, l, l.sess); });
  const shc = st.pfShots && S.sid && st.pfShots[S.sid + '|' + w], shotErr = shc ? shc.err : '';
  const sum = f => labs.reduce((a, l) => a + f(l), 0);
  return { week: w, school: (R && R.school) || (D.book && D.book.school) || 'Al-Rowad International Schools', course: 'Elective Cybersecurity',
    student: { name: S.name || '', sid: S.sid || '', grade: S.grade ? short(S.grade) : '', gradeFull: S.grade || '' }, generated: new Date(), labs, shotErr,
    totals: { attempted: labs.length, completed: labs.filter(l => l.status === 'completed').length, done: sum(l => l.done), total: sum(l => l.total), mis: sum(l => l.mis), hints: sum(l => l.hints), secs: sum(l => l.secs) } };
}
const pfStat = (R, w) => { const L = pfEntries(R, w), us = ((R && R.units) || []).filter(u => +u.week === +w), done = us.filter(u => u.status === 'completed').length, att = us.filter(u => u.status !== 'not_started').length;
  let pts = 0, max = 0, last = ''; us.forEach(u => { if (u.best) { pts += +u.best.points || 0; max += +u.best.max_points || 0; } if (String(u.lastActive || '') > last) last = String(u.lastActive || ''); });
  return { n: us.length, att, done, labs: L.length, pts, max, last, state: !att ? 'none' : done === us.length && us.length ? 'done' : 'prog', us }; };

/* =====================================================================================================================
   REPORT CARD (weeks in book.reportWeeks, now 11-17): one locked page, calculated live from the labs of the student
   CLASSWORK 6.0 = every lab button except HW · HOMEWORK 4.0 = the HW buttons · PROJECT-PBL 10.0 and EXAMINATION: a dash for now.
   Each mark is split equally over the weeks that have labs of that kind and then equally over the labs of the week; a lab gives its
   full share when it is COMPLETED (all steps finished - mistakes, hints and tries do not matter), otherwise nothing. Nothing is stored:
   add or delete a lab and the next refresh recalculates every number.
   ===================================================================================================================== */
const RC_RANGE = (() => { const r = (D.book && D.book.reportWeeks) || [11, 17], a = +r[0] || 11, b = +r[1] || a; return [Math.min(a, b), Math.max(a, b)]; })();   /* cyber-data.js -> book.reportWeeks */
const RC_WEEKS = Array.from({ length: RC_RANGE[1] - RC_RANGE[0] + 1 }, (_, i) => RC_RANGE[0] + i), RC_TXT = RC_RANGE[0] + ' – ' + RC_RANGE[1], RC_MAX = { cw: 6, hw: 4, pbl: 10 };
const rcF = n => (Math.round(n * 100) / 100).toFixed(2);
function rcModel(R) {
  const units = ((R && R.units) || []).filter(u => u.inCatalog !== false && String(u.slot || '').indexOf('PROJECT') !== 0);
  const weeks = RC_WEEKS.map(w => { const us = units.filter(u => +u.week === w); return { w, cw: us.filter(u => u.slot !== 'HW'), hw: us.filter(u => u.slot === 'HW') }; });
  const out = { weeks, cw: { max: 0, got: 0, n: 0, done: 0 }, hw: { max: 0, got: 0, n: 0, done: 0 } };
  ['cw', 'hw'].forEach(k => {
    const act = weeks.filter(x => x[k].length), per = act.length ? RC_MAX[k] / act.length : 0; out[k].max = act.length ? RC_MAX[k] : 0;
    weeks.forEach(x => { const n = x[k].length, each = n ? per / n : 0; x[k + 'Max'] = n ? per : 0; x[k + 'Items'] = x[k].map(u => ({ u, mark: each, done: u.status === 'completed' })); x[k + 'Got'] = x[k + 'Items'].reduce((a, i) => a + (i.done ? i.mark : 0), 0);
      out[k].got += x[k + 'Got']; out[k].n += n; out[k].done += x[k + 'Items'].filter(i => i.done).length; });
  });
  return out;
}
function viewReportCard() {
  const R = st.student, main = $('#rp-main'); if (!R || !main) return;
  const m = rcModel(R), S = R.student || {}, school = R.school || (D.book && D.book.school) || 'Al-Rowad International Schools';
  const cell = (x, k) => x[k].length ? `<td>${rcF(x[k + 'Got'])}</td>` : '<td class="rc-na">—</td>';
  const dash = '<td class="rc-na">—</td>', weeks = m.weeks;
  const row = (ic, name, w, cells, got) => `<tr><th><span class="rc-ri">${ic}</span><b>${name}</b></th><td class="rc-mk">${w}</td>${cells}<td class="rc-ob">${got}</td></tr>`;
  const allMax = m.cw.max + m.hw.max, allGot = m.cw.got + m.hw.got, now = new Date(st.rcAt || Date.now());
  const fld = (k, v) => `<div class="rc-f"><label>${k}:</label><span>${esc(v || '')}</span></div>`;
  /* four plain column charts: one column per week (outline = marks of the week, light blue = marks obtained) */
  const chart = (name, k) => { const cols = weeks.map(x => { const n = (x[k] || []).length, mx = n ? x[k + 'Max'] : 0, got = n ? x[k + 'Got'] : 0, p = mx ? Math.min(100, got / mx * 100) : 0;
      return `<div class="rc-cc">${n ? `<div class="rc-cb"><i style="height:${p}%"></i></div><em>${rcF(got)}</em>` : '<div class="rc-cb off"></div><em>—</em>'}<span>W${x.w}</span></div>`; }).join('');
    return `<div class="rc-ch"><h4>${name}</h4><div class="rc-cs">${cols}</div></div>`; };
  main.innerHTML = `<div class="rc"><div class="rc-in">
    <aside class="rc-l0"><img src="${esc(App.img('logo.png'))}" alt="" onerror="this.remove()"><h1>Report Card</h1><p>${esc((D.book && D.book.title) || 'Elective Cybersecurity')} · Weeks ${RC_TXT}</p>
      <div class="rc-mid"><div class="rc-fs">${fld('STUDENT NAME', S.name)}${fld('SID', S.sid)}${fld('LEVEL &amp; SECTION', S.grade ? short(S.grade) : '')}${fld('SCHOOL', school)}${fld('UPDATED', now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' + now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }))}</div><div class="rc-lk">🔒 Locked · calculated live from your labs</div></div>
      <img class="rc-lb" src="${esc(App.img('logo.png'))}" alt="" onerror="this.remove()"></aside>
    <section class="rc-r0"><table class="rc-t0"><colgroup><col style="width:22%"><col style="width:9%">${weeks.map(() => '<col>').join('')}<col style="width:12%"></colgroup><thead><tr><th>COMPONENTS</th><th class="rc-mk">MARKS</th>${weeks.map(x => `<th>WEEK ${x.w}</th>`).join('')}<th class="rc-ob">OBTAINED</th></tr></thead><tbody>
      ${row('📘', 'CLASSWORK', rcF(RC_MAX.cw), weeks.map(x => cell(x, 'cw')).join(''), rcF(m.cw.got))}
      ${row('🏠', 'HOMEWORK', rcF(RC_MAX.hw), weeks.map(x => cell(x, 'hw')).join(''), rcF(m.hw.got))}
      ${row('🧩', 'PROJECT-PBL', rcF(RC_MAX.pbl), weeks.map(() => dash).join(''), '—')}
      ${row('📝', 'EXAMINATION', '—', weeks.map(() => dash).join(''), '—')}
      </tbody><tfoot><tr><th><span class="rc-ri">🏆</span><b>CW + HW</b></th><td class="rc-mk">${rcF(allMax || RC_MAX.cw + RC_MAX.hw)}</td>${weeks.map(x => `<td>${rcF(x.cwGot + x.hwGot)}</td>`).join('')}<td class="rc-ob">${rcF(allGot)}</td></tr></tfoot></table>
      <div class="rc-chs">${chart('CLASSWORK', 'cw')}${chart('HOMEWORK', 'hw')}${chart('PROJECT-PBL', 'pbl')}${chart('EXAMINATION', 'exam')}</div></section>
  </div></div>`;
  rcFit(); rcStart();
}
function rcFit() {
  const main = $('#rp-main'), rc = main && main.querySelector('.rc'), inn = rc && rc.querySelector('.rc-in'); if (!rc) return;
  let fs = Math.max(7, Math.min(20, Math.min(main.clientHeight / 50, main.clientWidth / 70))); rc.style.fontSize = fs + 'px';
  for (let i = 0; i < 60 && (inn.offsetHeight > rc.clientHeight + 1 || inn.scrollWidth > rc.clientWidth + 1) && fs > 5.5; i++) { fs -= 0.25; rc.style.fontSize = fs + 'px'; }
}
addEventListener('resize', () => { if (st.rc) rcFit(); });
let rcTimer = 0;
function rcStart() { if (!rcTimer) rcTimer = setInterval(rcRefresh, 15000); }
function rcStop() { if (rcTimer) { clearInterval(rcTimer); rcTimer = 0; } }
async function rcRefresh() {                                  /* live: fetch the report again and recalculate */
  if (!st.rc || document.hidden || !st.student || !st.student.student) return;
  const S = st.student.student;
  try { const r = st.teacher ? await api({ action: 'studentReport', sid: S.sid }) : await T.api({ action: 'myReport', sid: S.sid, name: S.name }); if (!st.rc) return; st.student = r; st.rcAt = Date.now(); viewReportCard(); } catch (_) {}
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && st.rc) rcRefresh(); });
function rcEnter() { if (!st.student) return; st.pf = false; st.pfWeek = 0; st.rc = true; st.rcAt = Date.now(); render(); rcRefresh(); }
function rcExit() { st.rc = false; render(); }

/* ---------------- the week cards ---------------- */
function pfCards(R) {
  return `<div class="pfg">${pfWeeks().map(w => {
    const k = R ? pfStat(R, w) : { n: 0, att: 0, done: 0, pts: 0, max: 0, last: '', state: 'none', us: [] }, ic = WK_ICON[(w - 1) % WK_ICON.length];
    const txt = { done: 'Completed', prog: 'In progress', none: R ? 'Not started' : 'Choose a student' }[k.state];
    const big = k.n ? k.done + '<small>/' + k.n + '</small>' : '—';
    const dt = k.last ? new Date(k.last).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }).toUpperCase() : (w === st.cur ? 'THIS WEEK' : 'NO LABS YET');
    const days = k.us.length ? k.us.map(u => `<button type="button" class="dbtn" data-w="${w}" data-u="${esc(u.unit_id)}" title="${esc(shortLabel(u.label) + ' · ' + { completed: 'completed', in_progress: 'in progress', not_started: 'not attempted' }[u.status])}"><span class="day">${esc(abbr(u.label))}</span><span class="icw">${u.status === 'completed' ? '✅' : u.status === 'in_progress' ? '🟡' : '⚪'}</span></button>`).join('')
      : `<button type="button" class="dbtn" disabled><span class="day">${R ? 'NO LABS ATTEMPTED YET' : 'SELECT A STUDENT ABOVE'}</span></button>`;
    return `<div class="pfc s-${k.state}${R && k.att ? ' go' : ''}" data-w="${w}" tabindex="0" role="button" aria-label="Week ${w} portfolio"><section class="info-section"><div class="background-design"><div class="circle"></div><div class="circle"></div><div class="circle"></div></div>
      <div class="left-side"><div class="weather"><div class="wi">${ic}</div><div>${txt}</div></div><div class="temperature">${big}</div><div class="range">${k.max ? k.pts + ' / ' + k.max + ' pts' : k.att ? k.att + ' attempted' : 'labs done'}</div></div>
      <div class="right-side"><div><div class="hour">WEEK ${w}</div><div class="date">${esc(dt)}</div></div><div class="city">PORTFOLIO${w === st.cur ? ' · NOW' : ''}</div></div></section>
      <section class="days-section">${days}</section></div>`;
  }).join('')}</div>`;
}
function viewPortfolio() {
  const main = $('#rp-main'), R = st.pfRep;
  if (st.pfWeek && R) { const m = pfModel(R, st.pfWeek); main.innerHTML = `<div class="pfp">${pfHtml(m)}</div>`; main.scrollTop = 0; return; }
  const teach = st.teacher && st.tview !== 'student';
  let pick = '';
  if (teach) {
    const q = (st.pfQ || '').toLowerCase(), list = filteredStudents().filter(s => !q || (s.name + ' ' + s.sid).toLowerCase().includes(q)).sort((a, b) => String(a.name).localeCompare(String(b.name)));
    pick = `<div class="pfpick"><label>FIND A STUDENT<input id="pf-q" placeholder="Name or SID…" value="${esc(st.pfQ || '')}"></label>
      <label>STUDENT<select id="pf-stu"><option value="">— choose a student (${list.length}) —</option>${list.map(s => `<option value="${esc(s.sid)}"${R && R.student && R.student.sid === s.sid ? ' selected' : ''}>${esc(s.name || '—')} · ${esc(s.sid)} · ${esc(short(s.grade))}</option>`).join('')}</select></label></div>`;
  }
  const who = R && R.student ? `${esc(R.student.name)} · SID ${esc(R.student.sid)} · ${esc(short(R.student.grade))}` : '';
  main.innerHTML = `<div class="dp pfdash pfmode"><div class="dh"><h2>${teach ? 'STUDENT PORTFOLIO' : 'MY PORTFOLIO'}</h2>${who ? `<span class="pfwho">${who}</span>` : ''}</div>
    <p class="pfhint">${R ? 'Open a week to see the portfolio page: completed labs, rubric steps with points, and work evidence. Only labs that were attempted are included.' : 'Choose a student to load the PORTFOLIO WEEKS cards.'}</p>${pick}${pfCards(R)}</div>`;
  $$('.pfc', main).forEach(c => { const open = () => pfOpen(+c.dataset.w); c.onclick = open; c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } }; });
  $$('.dbtn[data-u]', main).forEach(b => b.onclick = e => { e.stopPropagation(); pfOpen(+b.dataset.w, b.dataset.u); });
  const sel = $('#pf-stu', main); if (sel) sel.onchange = () => { if (sel.value) pfLoad(sel.value); else { st.pfRep = null; render(); } };
  fitPf();
  const q = $('#pf-q', main); if (q) q.oninput = () => { st.pfQ = q.value; const p = q.selectionStart; render(); const i = $('#pf-q'); if (i) { i.focus(); i.setSelectionRange(p, p); } };
}
/* the WEEK cards of the portfolio always fit the free width and height of the main panel (no scrolling): the cards are scaled, the number of columns is the best fit */
function fitPf() {
  const g = $('#rp-main .pfg'); if (!g) return;
  const n = g.children.length, c = Math.min(4, n || 1);                /* 4 cards in a row; the rows share the free height equally (CSS grid), no scrolling */
  g.style.setProperty('--c', c); g.style.setProperty('--r', Math.max(1, Math.ceil(n / c)));
}
addEventListener('resize', () => { if (st.pf && !st.pfWeek) fitPf(); });
async function pfLoad(sid) {
  busy(true, 'Loading portfolio…');
  try { st.pfRep = await api({ action: 'studentReport', sid }); st.pfWeek = 0; render(); } catch (e) { toast(e.message, true); } finally { busy(false); }
}
/* teacher: STUDENT REPORT CARD - choose one of the students of his / her classes, the report card opens like the student's own */
function viewRcPick() {
  const main = $('#rp-main'), q = (st.rcQ || '').toLowerCase(), list = filteredStudents().filter(s => !q || (s.name + ' ' + s.sid).toLowerCase().includes(q)).sort((a, b) => String(a.name).localeCompare(String(b.name)));
  main.innerHTML = `<div class="dp pfdash"><div class="dh"><h2>STUDENT REPORT CARD</h2></div>
    <p class="pfhint">Choose a student to open the REPORT CARD (weeks ${RC_TXT}), calculated live from the labs.</p>
    <div class="pfpick"><label>FIND A STUDENT<input id="rc-q" placeholder="Name or SID…" value="${esc(st.rcQ || '')}"></label>
      <label>STUDENT<select id="rc-stu"><option value="">— choose a student (${list.length}) —</option>${list.map(s => `<option value="${esc(s.sid)}">${esc(s.name || '—')} · ${esc(s.sid)} · ${esc(short(s.grade))}</option>`).join('')}</select></label></div></div>`;
  const sel = $('#rc-stu', main); sel.onchange = async () => { if (!sel.value) return; st.rcPick = false; await openStudent(sel.value); if (st.student && st.student.student) rcEnter(); else { st.rcPick = true; render(); } };
  const qi = $('#rc-q', main); qi.oninput = () => { st.rcQ = qi.value; const p = qi.selectionStart; render(); const i = $('#rc-q'); if (i) { i.focus(); i.setSelectionRange(p, p); } };
}
async function pfOpen(w, unit) {
  const R = st.pfRep; if (!R) { toast('Choose a student first.', true); return; }
  if (!pfEntries(R, w).length) { toast('No lab of WEEK ' + w + ' has been attempted yet, so there is no portfolio page for it.', true); return; }
  busy(true, 'Opening the portfolio…'); try { await pfLoadShots(w); } finally { busy(false); }
  st.pfWeek = w; render();
  if (unit) { const t = $('[data-unit="' + unit + '"]'); if (t) t.scrollIntoView(); }
}
function pfEnter() { st.rc = false; st.rcPick = false; st.pf = true; st.pfWeek = 0; st.pfRep = st.teacher && st.tview !== 'student' ? (st.pfRep || null) : st.student; render(); }
function pfExit() { st.pf = false; st.pfWeek = 0; render(); }

/* ---------------- the portfolio page (HTML) ---------------- */
const pfD = t => { if (!t) return '—'; const d = new Date(t); return isNaN(d) ? '—' : d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }); };
const pfDT = t => { if (!t) return '—'; const d = new Date(t); return isNaN(d) ? '—' : fmtD(t); };
/* the certificate page: the picture images/portfoliocert.png is linked (not embedded) as the page background; the text sits in the clear middle of it */
const pfGrade = g => { const m = /GRADE-(\d+)(?:-([A-Za-z]+))?\s*$/i.exec(String(g || '')); return m ? 'Grade ' + m[1] + (m[2] ? '-' + m[2].toUpperCase() : '') : String(g || ''); };
const pfCertText = (m, done) => (done.length ? 'for successfully completing the Cybersecurity practical labs listed below in Week ' + m.week + ' of the ' + m.course + ' course, showing hands-on skill, careful work and a professional approach to cyber defence.'
  : 'for taking part in the Cybersecurity practical labs listed below in Week ' + m.week + ' of the ' + m.course + ' course. Keep practising to complete every lab.');
function pfCertHtml(m, done, part) {
  const T = m.totals, nm = String(m.student.name || ''), fs = nm.length > 34 ? 28 : nm.length > 26 ? 34 : nm.length > 20 ? 40 : 46;
  const li = (l, ok) => `<li><i class="${ok ? '' : 'p'}">${ok ? '✅' : '🟡'}</i><span><b>${esc(l.unit)}</b> — ${esc(l.title)}</span><small>${l.done} / ${l.total} steps</small></li>`;
  const many = done.length + part.length > 5 ? ' tight' : '';
  return `<article class="sheet cert${many}"><img class="pf-bg" src="${esc(App.img('portfoliocert.png'))}" alt="" onerror="this.style.display='none'">
    <div class="cert-in">
      <div class="cert-t"><h1>CERTIFICATE</h1><h2>OF PRACTICAL ACHIEVEMENT</h2><div class="cert-orn"><u></u><i></i><i class="g"></i><i></i><u></u></div></div>
      <p class="cert-pre">This certificate is proudly presented to</p>
      <div class="cert-name" style="font-size:${fs}px">${esc(nm)}</div>
      <div class="cert-id"><span>SID <b>${esc(m.student.sid)}</b></span>${m.student.gradeFull || m.student.grade ? `<span>${esc(pfGrade(m.student.gradeFull || m.student.grade))}</span>` : ''}<span>${esc(m.school)}</span></div>
      <p class="cert-body">${esc(pfCertText(m, done))}</p>
      <div class="cert-labs"><h4>${done.length ? 'COMPLETED LABS' : 'PRACTISED LABS'}</h4><ul>${done.length ? done.map(l => li(l, true)).join('') : part.length ? '' : '<li class="none">No lab has been completed yet in this week.</li>'}</ul>
        ${done.length && part.length ? '<h4>ALSO PRACTISED (IN PROGRESS)</h4>' : ''}${part.length ? `<ul>${part.map(l => li(l, false)).join('')}</ul>` : ''}</div>
      <p class="cert-sum"><b>${T.completed}</b> of <b>${T.attempted}</b> labs completed &nbsp;·&nbsp; <b>${T.done} / ${T.total}</b> rubric points</p>
      <div class="cert-sig"><div><span></span>Teacher signature</div><div><span>${esc(pfD(m.generated))}</span>Date issued</div></div>
    </div></article>`;
}
const PF_PAL = ['#2563EB', '#7C3AED', '#0D9488', '#EA580C', '#DB2777', '#16A34A', '#4F46E5'];
const pfIcon = (e, c) => `<span class="ib" style="--c:${c}">${e}</span>`;
const pfH = (e, c, t) => `<h3 class="pf-h">${pfIcon(e, c)}<span>${t}</span></h3>`;
function pfHtml(m) {
  const hd = `<img class="pf-hd" src="${esc(App.img('Hgheader.png'))}" alt="Al-Rowad International Schools" onerror="this.style.display='none'">`, n = m.labs.length + 2;
  const foot = i => `<div class="pf-foot"><span>${esc(m.student.name)} · SID ${esc(m.student.sid)} · Week ${m.week} Portfolio</span><span>Page ${i} of ${n}</span></div>`;
  const done = m.labs.filter(l => l.status === 'completed'), part = m.labs.filter(l => l.status !== 'completed'), T = m.totals;
  const ini = String(m.student.name || '?').trim().split(/\s+/).slice(0, 2).map(x => x.charAt(0).toUpperCase()).join('') || '?', pts = T.total ? Math.round(T.done * 100 / T.total) : 0;
  const card = (e, c, k, v) => `<div class="pc">${pfIcon(e, c)}<div><small>${k}</small><b>${v}</b></div></div>`;
  const kp = (e, c, v, k) => `<div class="kt" style="--c:${c}">${pfIcon(e, c)}<b>${v}</b><span>${k}</span></div>`;
  const cover = `<article class="sheet cv">${hd}<div class="pf-body">
    <div class="pf-hero"><div class="av">${esc(ini)}</div>
      <div class="hi"><small>🛡️ ${esc(m.course)} · WEEK ${m.week}</small><h1>CYBERSECURITY PRACTICAL PORTFOLIO</h1><p>Record of the practical labs completed by <b>${esc(m.student.name)}</b></p>
        <div class="chips"><span>🆔 ${esc(m.student.sid)}</span>${m.student.grade ? `<span>🎓 ${esc(m.student.grade)}</span>` : ''}<span>🏫 ${esc(m.school)}</span><span>📅 Week ${m.week}</span></div></div>
      <div class="ring" style="--p:${pts}"><div><b>${pts}%</b><span>rubric score</span></div></div></div>
    ${pfH('👤', '#2563EB', 'Student details')}
    <div class="pf-cards">${card('🧑‍🎓', '#2563EB', 'Student name', esc(m.student.name))}${card('🆔', '#7C3AED', 'Student ID (SID)', esc(m.student.sid))}${card('🎓', '#0D9488', 'Grade · Section', esc(m.student.grade || '—'))}
      ${card('🏫', '#EA580C', 'School', esc(m.school))}${card('📘', '#DB2777', 'Course', esc(m.course))}${card('📅', '#16A34A', 'Portfolio week', 'Week ' + m.week)}</div>
    ${pfH('📊', '#7C3AED', 'Performance at a glance')}
    <div class="pf-kpi">${kp('🧪', '#2563EB', T.attempted, 'labs attempted')}${kp('🏆', '#16A34A', T.completed, 'labs completed')}${kp('🎯', '#7C3AED', T.done + '<small> / ' + T.total + '</small>', 'rubric points')}${kp('⚠️', '#DC2626', T.mis, 'mistakes')}${kp('💡', '#D97706', T.hints, 'hints used')}${kp('⏱️', '#0D9488', esc(fmtM(T.secs / 60)), 'active time')}</div>
    ${m.labs.length ? `${pfH('📚', '#EA580C', 'Contents of this portfolio')}<table class="pf-t ct"><thead><tr><th class="n">#</th><th>Lab</th><th>Status</th><th class="p">Rubric points</th><th class="bar">Progress</th></tr></thead><tbody>${m.labs.map((l, i) => { const c = PF_PAL[i % PF_PAL.length]; return `<tr class="${l.status === 'completed' ? 'ok' : ''}" style="--ac:${c}"><td class="n"><span class="no">${i + 1}</span></td><td><b>🧪 ${esc(l.unit)}</b> — ${esc(l.title)}</td><td><span class="st ${l.status}">${l.status === 'completed' ? '✅ COMPLETED' : '🟡 IN PROGRESS'}</span></td><td class="p">${l.done} / ${l.total}</td><td class="bar"><div class="bw"><span class="pb"><u style="width:${l.pct}%"></u></span><b>${l.pct}%</b></div></td></tr>`; }).join('')}</tbody></table>` : ''}
    </div>${foot(2)}</article>`;
  const cert = pfCertHtml(m, done, part);
  const fig = (l, k) => { const s = l.shots[k], lab = k === 'before' ? 'BEFORE' : 'AFTER', ic = k === 'before' ? '📷' : '🖼️', sub = k === 'before' ? 'Lab opened · nothing done yet' : (l.status === 'completed' ? 'Lab finished · ' : 'Latest state · ') + l.done + ' / ' + l.total + ' steps';
    return `<figure class="pf-fig${s ? '' : ' none'}"><figcaption><b>${ic} ${lab}</b><span>${esc(sub)}</span></figcaption>${s ? `<img src="${s.data}" alt="${lab} screenshot of ${esc(l.title)}"><em>${esc(pfDT(s.at))}</em>` : `<div class="ph">📭 No screenshot was saved for this lab${m.shotErr ? '<br><small>The server did not return pictures (' + esc(m.shotErr) + '). Deploy the new Apps Script (Code.gs 2.4.0).</small>' : ''}</div>`}</figure>`; };
  const sheets = m.labs.map((l, i) => {
    const c = PF_PAL[i % PF_PAL.length], rub = l.groups.map(g => `${g.title ? `<tr class="gh"><td colspan="5">📂 ${esc(g.title)}</td></tr>` : ''}${g.rows.map(r => `<tr class="${r.done ? 'ok' : 'no'}"><td class="n">${r.no}</td><td>${esc(r.title)}</td><td class="p">${r.done ? 1 : 0} / 1</td><td class="at">${r.done && r.at ? esc(pfDT(r.at)) : ''}</td><td class="r">${r.done ? '✅ Done' : '❌ Not done'}</td></tr>`).join('')}`).join('');
    const sc = (e, k, v, col) => `<div class="sc">${pfIcon(e, col)}<div><small>${k}</small><b>${v}</b></div></div>`;
    return `<article class="sheet lab" data-unit="${esc(l.labId)}" style="--ac:${c}">${hd}<div class="pf-body">
      <div class="pf-band"><span class="bi">🧪</span><div class="bt"><span class="chip2">${esc(l.unit)}</span><h2 class="pf-lt">${esc(l.title)}</h2><p class="pf-ls">Week ${m.week}${l.topic ? ' · ' + esc(l.topic) : ''}${l.attempts > 1 ? ' · best of ' + l.attempts + ' attempts' : ''}</p></div>
        <span class="st ${l.status}">${l.status === 'completed' ? '✅ COMPLETED' : '🟡 IN PROGRESS'}</span></div>
      <div class="pf-stats">${sc('🕒', 'Started', esc(pfDT(l.started)), '#2563EB')}${sc(l.status === 'completed' ? '🏁' : '📍', l.status === 'completed' ? 'Completed' : 'Last active', esc(pfDT(l.ended)), '#16A34A')}${sc('⏱️', 'Active time', esc(fmtM(l.secs / 60)), '#0D9488')}${sc('🎯', 'Rubric points', l.done + ' / ' + l.total, '#7C3AED')}
        ${sc('📈', 'Completion', l.pct + '%', '#16A34A')}${sc('🎯', 'Accuracy', l.acc + '%', '#0284C7')}${sc('⚠️', 'Mistakes · Hints', l.mis + ' · ' + l.hints, '#DC2626')}${sc(l.quiz ? '📝' : '🔁', l.quiz ? 'Quiz' : 'Attempts', esc(l.quiz || l.attempts), '#D97706')}</div>
      ${pfH('📸', '#DB2777', 'Lab screenshots')}
      <div class="pf-shots">${fig(l, 'before')}${fig(l, 'after')}</div>
      ${pfH('✅', '#16A34A', 'Rubric steps and points')}
      <table class="pf-t rb"><thead><tr><th class="n">#</th><th>Rubric step</th><th class="p">Points</th><th class="at">Done at</th><th class="r">Result</th></tr></thead><tbody>${rub}</tbody>
        <tfoot><tr><td></td><td>🏆 Total</td><td class="p">${l.done} / ${l.total}</td><td></td><td class="r">${l.pct}%</td></tr></tfoot></table>
      ${pfH('🧾', '#0D9488', 'Work evidence')}
      <div class="pf-ev"><div class="bars"><div><span>🎯 Rubric completion</span><i><u style="width:${l.pct}%"></u></i><b>${l.pct}%</b></div><div><span>🔍 Accuracy</span><i><u class="b" style="width:${Math.min(100, l.acc)}%"></u></i><b>${l.acc}%</b></div></div>
        <div class="tiles">${l.all.map(r => `<i class="${r.done ? 'ok' : ''}" title="${esc(r.title)}">${r.no}</i>`).join('')}</div>
        </div>
      </div>${foot(i + 3)}</article>`;
  }).join('');
  return cert + cover + sheets;
}

/* ---------------- the screenshots of a week (saved by the labs while the student works: Shots sheet) ---------------- */
async function pfLoadShots(w) {
  const R = st.pfRep, sid = R && R.student && R.student.sid; if (!sid) return;
  st.pfShots = st.pfShots || {}; const k = sid + '|' + w, c = st.pfShots[k]; if (c && Date.now() - c.at < 90000) return;
  let list = [], err = '';
  try { const r = st.teacher ? await api({ action: 'shots', sid, week: w }) : await T.api({ action: 'myShots', sid, name: R.student.name, week: w }); list = (r && r.shots) || []; }
  catch (e) { err = String(e.message || e); }
  try {                                                         /* the copies kept in this browser (same computer): fill whatever the server does not have */
    const by = {}; list.forEach(x => { by[x.session_id + '|' + x.kind] = x; });
    ((await T.localShots(sid)) || []).filter(x => +x.week === +w).forEach(x => { const o = by[x.session_id + '|' + x.kind]; if (!o || String(x.taken_at) > String(o.taken_at)) by[x.session_id + '|' + x.kind] = x; });
    list = Object.keys(by).map(q => by[q]);
  } catch (_) {}
  st.pfShots[k] = { at: Date.now(), list, err };
}
function pfShotsFor(w, l, sessionId) {                                     /* {before, after}: the shots of the best session, else the newest of the same lab */
  const R = st.pfRep, c = st.pfShots && R && R.student && st.pfShots[R.student.sid + '|' + w], list = (c && c.list) || [], out = {};
  ['before', 'after'].forEach(k => {
    const of = list.filter(x => x.kind === k && x.data), own = of.filter(x => x.session_id === sessionId), pool = own.length ? own : of.filter(x => x.lab_id === l.labId);
    pool.sort((a, b) => String(b.taken_at).localeCompare(String(a.taken_at)));
    if (pool[0]) out[k] = { data: pool[0].data, at: pool[0].taken_at };
  });
  return out;
}
const pfImgSize = d => new Promise(res => { const im = new Image(); im.onload = () => res({ w: im.naturalWidth || 16, h: im.naturalHeight || 9 }); im.onerror = () => res({ w: 16, h: 9 }); im.src = d; });

/* ---------------- the PDF (same pages, drawn with jsPDF) ---------------- */
function pfLogo(file) {
  return new Promise(res => { const im = new Image(), t = setTimeout(() => res(null), 4000); im.onload = () => { clearTimeout(t); try { const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; c.getContext('2d').drawImage(im, 0, 0); res({ d: c.toDataURL('image/png'), r: im.naturalWidth / im.naturalHeight }); } catch (_) { res(null); } }; im.onerror = () => { clearTimeout(t); res(null); }; im.src = App.img(file || 'logo.png'); });
}
function pfBg(file) {                                          /* the linked picture -> a JPEG of A4 size for the PDF page background (null when it cannot be read) */
  return new Promise(res => { const im = new Image(), t = setTimeout(() => res(null), 10000);
    im.onload = () => { clearTimeout(t); try { const k = Math.min(1, 1240 / im.naturalWidth), c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k); const g = c.getContext('2d'); g.fillStyle = '#EAF4FD'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); res({ d: c.toDataURL('image/jpeg', 0.88) }); } catch (_) { res(null); } };
    im.onerror = () => { clearTimeout(t); res(null); }; im.src = App.img(file); });
}
async function pfPdf() {
  const R = st.pfRep, w = st.pfWeek; if (!R || !w) return;
  const J = window.jspdf && jspdf.jsPDF; if (!J) { toast('The PDF library is not loaded (internet needed).', true); return; }
  const doc = new J({ unit: 'mm', format: 'a4' }); if (typeof doc.autoTable !== 'function') { toast('The table library is not loaded (internet needed).', true); return; }
  busy(true, 'Making the PDF…');
  try {
    await pfLoadShots(w);
    const m = pfModel(R, w), hd = await pfLogo('Hgheader.png'), bg = await pfBg('portfoliocert.png'), W = 210, H = 297, M = 10, CW = W - 2 * M;
    await Promise.all(m.labs.map(l => Promise.all(['before', 'after'].map(async k => { const s = l.shots[k]; if (s) Object.assign(s, await pfImgSize(s.data)); }))));
    const NAVY = [11, 37, 64], GRN = [21, 128, 61], DGRN = [20, 83, 45], RED = [185, 28, 28], MUT = [100, 116, 139], INK = [31, 41, 55], LINE = [216, 224, 232], TINT = [244, 247, 250];
    const cl = t => String(t == null ? '' : t).replace(/<[^>]+>/g, '').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/→/g, '->').replace(/·/g, '|').replace(/[^\x20-\x7E]/g, '');
    const font = (sz, st2, c) => { doc.setFont('helvetica', st2); doc.setFontSize(sz); doc.setTextColor(c[0], c[1], c[2]); };
    const ct = (t, x, y, cs) => doc.text(t, x - (String(t).length - 1) * cs / 2, y, { align: 'center', charSpace: cs });   /* centred text with letter spacing (jsPDF centres it without the spacing) */
    const hline = (y, c) => { doc.setDrawColor((c || LINE)[0], (c || LINE)[1], (c || LINE)[2]); doc.setLineWidth(0.3); doc.line(M, y, W - M, y); };
    const heading = (t, y, ic, col) => { doc.setFillColor(227, 248, 232); doc.rect(M, y - 5, CW, 8, 'F'); doc.setDrawColor(134, 209, 154); doc.setLineWidth(0.5); doc.line(M, y + 3, W - M, y + 3); if (ic) ico(ic, M + 4.2, y - 1, 3.2, col || GRN); else { doc.setFillColor(GRN[0], GRN[1], GRN[2]); doc.rect(M, y - 3.6, 1.4, 4.6, 'F'); } font(9, 'bold', NAVY); doc.text(cl(t).toUpperCase(), M + (ic ? 10 : 4), y, { charSpace: 0.7 }); return y + 10; };
    const kv = (cols, y, items, box) => { const cw = CW / cols, rows = Math.ceil(items.length / cols);
      if (box) { doc.setFillColor(TINT[0], TINT[1], TINT[2]); doc.setDrawColor(LINE[0], LINE[1], LINE[2]); doc.setLineWidth(0.25); doc.rect(M, y - 5, CW, rows * 13 + 1.5, 'FD'); }
      items.forEach((it, i) => { const x = M + (i % cols) * cw + (box ? 3 : 0), yy = y + Math.floor(i / cols) * 13; font(7, 'bold', MUT); doc.text(cl(it[0]).toUpperCase(), x, yy, { charSpace: 0.3 }); font(10.5, 'bold', INK); doc.text(doc.splitTextToSize(cl(it[1]) || '-', cw - 5)[0] || '-', x, yy + 5.2); }); return y + rows * 13; };
    const HH = hd ? W / hd.r : 0;
    const PGBG = [213, 247, 221], pgbg = () => { doc.setFillColor(PGBG[0], PGBG[1], PGBG[2]); doc.rect(0, 0, W, H, 'F'); };
    const head = () => { if (hd) doc.addImage(hd.d, 'PNG', 0, 0, W, HH); };
    const TOP = HH + 9;
    const tbl = (o) => doc.autoTable(Object.assign({ theme: 'plain', margin: { left: M, right: M, top: TOP, bottom: 22 }, willDrawPage: () => { const pn = doc.internal.getCurrentPageInfo().pageNumber; if (pn !== o.__p0) pgbg(); }, didDrawPage: () => { const pn = doc.internal.getCurrentPageInfo().pageNumber; if (pn !== o.__p0) head(); } }, o));
    const T0 = m.totals, PAL = [[37, 99, 235], [124, 58, 237], [13, 148, 136], [234, 88, 12], [219, 39, 119], [22, 163, 74], [79, 70, 229]];
    const mixc = (a, b, t) => Array.isArray(b) ? a.map((v, i) => Math.round(v + (b[i] - v) * t)) : (b >= 0 ? a.map(v => Math.round(v + (255 - v) * b)) : a.map(v => Math.round(v * (1 + b))));
    const fillc = c => doc.setFillColor(c[0], c[1], c[2]), drawc = c => doc.setDrawColor(c[0], c[1], c[2]);
    /* little coloured icons drawn as vector shapes (the PDF fonts have no emoji): a round badge with a white symbol */
    const ico = (k, cx, cy, r, col, sym) => { const u = r / 10, X = a => cx + a * u, Y = a => cy + a * u, W2 = sym || [255, 255, 255];
      const poly = (pts, st2) => { const v = []; for (let i = 1; i < pts.length; i++) v.push([(pts[i][0] - pts[i - 1][0]) * u, (pts[i][1] - pts[i - 1][1]) * u]); doc.lines(v, X(pts[0][0]), Y(pts[0][1]), [1, 1], st2 || 'F', true); };
      const ln = (x1, y1, x2, y2, w) => { doc.setLineWidth(Math.max(0.2, w * u)); doc.line(X(x1), Y(y1), X(x2), Y(y2)); };
      fillc(col); doc.circle(cx, cy, r, 'F'); fillc(W2); drawc(W2); doc.setLineCap('round'); doc.setLineJoin('round');
      if (k === 'check') { ln(-4.2, 0.4, -1.2, 3.4, 2); ln(-1.2, 3.4, 4.4, -3.2, 2); }
      else if (k === 'cross') { ln(-3.6, -3.6, 3.6, 3.6, 2); ln(3.6, -3.6, -3.6, 3.6, 2); }
      else if (k === 'dot') { doc.circle(cx, cy, 3.1 * u, 'F'); }
      else if (k === 'user') { doc.circle(X(0), Y(-2.6), 2.8 * u, 'F'); doc.ellipse(X(0), Y(5.6), 5 * u, 3.4 * u, 'F'); }
      else if (k === 'id') { doc.roundedRect(X(-5.6), Y(-3.8), 11.2 * u, 7.6 * u, 1 * u, 1 * u, 'F'); fillc(col); doc.circle(X(-2.6), Y(-0.6), 1.3 * u, 'F'); doc.rect(X(0), Y(-1.7), 3.8 * u, 0.9 * u, 'F'); doc.rect(X(0), Y(0.4), 3.8 * u, 0.9 * u, 'F'); doc.rect(X(-4), Y(1.6), 3 * u, 0.8 * u, 'F'); }
      else if (k === 'cap') { poly([[-7, -1.2], [0, -5], [7, -1.2], [0, 2.6]]); doc.rect(X(-3.4), Y(2), 6.8 * u, 3 * u, 'F'); fillc(col); doc.rect(X(-0.9), Y(2.4), 1.8 * u, 1.2 * u, 'F'); }
      else if (k === 'school') { poly([[-6.4, -0.6], [0, -5.8], [6.4, -0.6]]); doc.rect(X(-4.8), Y(-0.6), 9.6 * u, 6 * u, 'F'); fillc(col); doc.rect(X(-1), Y(2), 2 * u, 3.4 * u, 'F'); }
      else if (k === 'book') { doc.roundedRect(X(-4.6), Y(-5.2), 9.2 * u, 10.4 * u, 0.8 * u, 0.8 * u, 'F'); fillc(col); doc.rect(X(-2.8), Y(-3), 5.6 * u, 0.9 * u, 'F'); doc.rect(X(-2.8), Y(-0.8), 5.6 * u, 0.9 * u, 'F'); doc.rect(X(-2.8), Y(1.4), 3.4 * u, 0.9 * u, 'F'); }
      else if (k === 'cal') { doc.roundedRect(X(-5.2), Y(-4.4), 10.4 * u, 9.6 * u, 1 * u, 1 * u, 'F'); fillc(col); doc.rect(X(-5.2), Y(-1.8), 10.4 * u, 0.8 * u, 'F'); [[-3, 0.5], [0, 0.5], [3, 0.5], [-3, 3], [0, 3]].forEach(p2 => doc.rect(X(p2[0] - 0.9), Y(p2[1]), 1.8 * u, 1.6 * u, 'F')); }
      else if (k === 'flask') { poly([[-1.8, -5.4], [1.8, -5.4], [1.8, -1.2], [5.4, 5], [-5.4, 5], [-1.8, -1.2]]); doc.rect(X(-3), Y(-6.2), 6 * u, 1.3 * u, 'F'); fillc(col); poly([[-3.2, 2.2], [3.2, 2.2], [4.2, 4], [-4.2, 4]]); }
      else if (k === 'trophy') { poly([[-4.4, -5], [4.4, -5], [3.4, 0.6], [-3.4, 0.6]]); doc.rect(X(-0.9), Y(0.4), 1.8 * u, 3.4 * u, 'F'); doc.rect(X(-3.2), Y(3.6), 6.4 * u, 1.8 * u, 'F'); doc.setLineWidth(0.9 * u); doc.circle(X(-5), Y(-2.6), 1.8 * u, 'S'); doc.circle(X(5), Y(-2.6), 1.8 * u, 'S'); }
      else if (k === 'target') { doc.setLineWidth(1.4 * u); doc.circle(cx, cy, 5 * u, 'S'); doc.circle(cx, cy, 2.2 * u, 'F'); }
      else if (k === 'warn') { poly([[0, -5.8], [6, 4.8], [-6, 4.8]]); fillc(col); doc.rect(X(-0.8), Y(-2.2), 1.6 * u, 4 * u, 'F'); doc.circle(X(0), Y(3.3), 0.95 * u, 'F'); }
      else if (k === 'bulb') { doc.circle(X(0), Y(-1.4), 4 * u, 'F'); doc.rect(X(-1.9), Y(2.2), 3.8 * u, 1.3 * u, 'F'); doc.rect(X(-1.3), Y(4), 2.6 * u, 1 * u, 'F'); }
      else if (k === 'clock') { doc.setLineWidth(1.4 * u); doc.circle(cx, cy, 5 * u, 'S'); ln(0, 0, 0, -3.2, 1.4); ln(0, 0, 2.8, 1.2, 1.4); }
      else if (k === 'cam') { doc.roundedRect(X(-5.4), Y(-3), 10.8 * u, 8 * u, 1.2 * u, 1.2 * u, 'F'); doc.rect(X(-2.2), Y(-4.8), 4.4 * u, 2 * u, 'F'); fillc(col); doc.circle(X(0), Y(1), 2.6 * u, 'F'); fillc(W2); doc.circle(X(0), Y(1), 1.2 * u, 'F'); }
      else if (k === 'img') { doc.roundedRect(X(-5.4), Y(-4.4), 10.8 * u, 8.8 * u, 1 * u, 1 * u, 'F'); fillc(col); poly([[-4.4, 3.4], [-1.2, -1], [1, 1.6], [2.6, -0.4], [4.4, 3.4]]); doc.circle(X(2.6), Y(-2.2), 1 * u, 'F'); }
      else if (k === 'chart') { doc.rect(X(-5), Y(0.4), 2.8 * u, 4.6 * u, 'F'); doc.rect(X(-1.4), Y(-2.6), 2.8 * u, 7.6 * u, 'F'); doc.rect(X(2.2), Y(-5.2), 2.8 * u, 10.2 * u, 'F'); }
      else if (k === 'magn') { doc.setLineWidth(1.5 * u); doc.circle(X(-1), Y(-1), 3.6 * u, 'S'); ln(1.6, 1.6, 5, 5, 1.8); }
      else if (k === 'flag') { ln(-3.6, -5, -3.6, 5.4, 1.4); poly([[-3, -4.6], [4.8, -2.4], [-3, 0.2]]); }
      else if (k === 'pin') { doc.circle(X(0), Y(-1.8), 3.8 * u, 'F'); poly([[-3.2, 0.6], [3.2, 0.6], [0, 5.8]]); fillc(col); doc.circle(X(0), Y(-1.8), 1.4 * u, 'F'); }
      else if (k === 'repeat') { doc.setLineWidth(1.5 * u); doc.circle(cx, cy, 4 * u, 'S'); fillc(col); doc.rect(X(0.4), Y(-6), 6 * u, 4.4 * u, 'F'); fillc(W2); poly([[1.2, -6.2], [5.6, -3.6], [1.2, -1.2]]); }
      else if (k === 'quiz') { doc.roundedRect(X(-4.6), Y(-5.2), 9.2 * u, 10.4 * u, 0.8 * u, 0.8 * u, 'F'); fillc(col); doc.circle(X(-2.4), Y(-2.6), 0.9 * u, 'F'); doc.rect(X(-0.6), Y(-3.1), 3.6 * u, 1 * u, 'F'); doc.circle(X(-2.4), Y(0.4), 0.9 * u, 'F'); doc.rect(X(-0.6), Y(-0.1), 3.6 * u, 1 * u, 'F'); doc.circle(X(-2.4), Y(3.4), 0.9 * u, 'F'); doc.rect(X(-0.6), Y(2.9), 3.6 * u, 1 * u, 'F'); }
      else if (k === 'doc') { doc.roundedRect(X(-4.4), Y(-5.4), 8.8 * u, 10.8 * u, 0.8 * u, 0.8 * u, 'F'); fillc(col); doc.rect(X(-2.6), Y(-3.2), 5.2 * u, 0.9 * u, 'F'); doc.rect(X(-2.6), Y(-1), 5.2 * u, 0.9 * u, 'F'); doc.rect(X(-2.6), Y(1.2), 3.2 * u, 0.9 * u, 'F'); }
      doc.setLineCap('butt'); doc.setLineJoin('miter'); };
    const done = m.labs.filter(l => l.status === 'completed'), part = m.labs.filter(l => l.status !== 'completed');
    /* ---- the certificate page: images/portfoliocert.png (linked) is the page background ---- */
    const certPg = 1, CX = W / 2, GOLD = [184, 137, 43], BLUE = [46, 109, 164];
    if (bg) doc.addImage(bg.d, 'JPEG', 0, 0, W, H);
    else { doc.setFillColor(234, 244, 253); doc.rect(0, 0, W, H, 'F'); doc.setDrawColor(BLUE[0], BLUE[1], BLUE[2]); doc.setLineWidth(1); doc.rect(8, 8, W - 16, H - 16); doc.setLineWidth(0.3); doc.rect(11, 11, W - 22, H - 22); font(11, 'bold', NAVY); doc.text('AL-ROWAD INTERNATIONAL SCHOOLS', CX, 24, { align: 'center', charSpace: 1.5 }); }
    const diamond = (cx, cy, r, c) => { doc.setFillColor(c[0], c[1], c[2]); doc.lines([[r, r], [-r, r], [-r, -r], [r, -r]], cx, cy - r, [1, 1], 'F', true); };
    font(40, 'bold', NAVY); ct('CERTIFICATE', CX, 58, 3.2);
    font(10.5, 'bold', GRN); ct('OF PRACTICAL ACHIEVEMENT', CX, 67, 2.7);
    doc.setDrawColor(BLUE[0], BLUE[1], BLUE[2]); doc.setLineWidth(0.25); doc.line(CX - 45, 73.5, CX - 9, 73.5); doc.line(CX + 9, 73.5, CX + 45, 73.5); diamond(CX - 5, 73.5, 1.3, BLUE); diamond(CX, 73.5, 1.8, GOLD); diamond(CX + 5, 73.5, 1.3, BLUE);
    doc.setFont('times', 'italic'); doc.setFontSize(13); doc.setTextColor(71, 85, 105); doc.text('This certificate is proudly presented to', CX, 87, { align: 'center' });
    const nm = cl(m.student.name) || '-', nfs = nm.length > 34 ? 20 : nm.length > 26 ? 24 : nm.length > 20 ? 28 : 33;
    doc.setFont('times', 'bolditalic'); doc.setFontSize(nfs); doc.setTextColor(NAVY[0], NAVY[1], NAVY[2]); const nmL = doc.splitTextToSize(nm, 150); doc.text(nmL, CX, 103, { align: 'center', lineHeightFactor: 1.15 });
    const nw = Math.min(150, Math.max(...nmL.map(x => doc.getTextWidth(x)))) + 12, ny = 103 + (nmL.length - 1) * nfs * 0.45 + 3.6; doc.setDrawColor(GOLD[0], GOLD[1], GOLD[2]); doc.setLineWidth(0.5); doc.line(CX - nw / 2, ny, CX + nw / 2, ny);
    font(8.6, 'bold', [51, 65, 85]); ct(cl(['SID ' + m.student.sid, pfGrade(m.student.gradeFull || m.student.grade), m.school].filter(Boolean).join('   |   ')).toUpperCase(), CX, ny + 9.5, 0.7);
    doc.setFont('times', 'normal'); doc.setFontSize(11.6); doc.setTextColor(30, 41, 59); const bl = doc.splitTextToSize(cl(pfCertText(m, done)), 142); let cy = ny + 21; doc.text(bl, CX, cy, { align: 'center', lineHeightFactor: 1.55 }); cy += bl.length * 6.5 + 2;
    const items = done.map(l => ({ l, ok: true })).concat(part.map(l => ({ l, ok: false }))), rowH = items.length > 5 ? 6.3 : 7.4, heads = (done.length && part.length) ? 2 : 1, ph = 5 + heads * 7 + Math.max(items.length, 1) * rowH + 3, px = CX - 74, pw = 148;
    try { doc.setGState(new doc.GState({ opacity: 0.8 })); } catch (_) {}
    doc.setFillColor(255, 255, 255); doc.setDrawColor(190, 214, 235); doc.setLineWidth(0.25); doc.roundedRect(px, cy, pw, ph, 3, 3, 'FD');
    try { doc.setGState(new doc.GState({ opacity: 1 })); } catch (_) {}
    let ly = cy + 7; const head2 = t => { font(7, 'bold', GRN); ct(t, CX, ly, 1.7); ly += 5.2; };
    const row = (it) => { ico(it.ok ? 'check' : 'dot', px + 6, ly - 1.1, 1.9, it.ok ? GRN : [217, 119, 6]);
      font(9.3, 'bold', INK); doc.text(doc.splitTextToSize(cl(it.l.unit + ' - ' + it.l.title), pw - 48)[0], px + 10, ly); font(8, 'normal', MUT); doc.text(it.l.done + ' / ' + it.l.total + ' steps', px + pw - 6, ly, { align: 'right' });
      doc.setDrawColor(200, 218, 234); doc.setLineWidth(0.15); doc.line(px + 5, ly + 2.1, px + pw - 5, ly + 2.1); ly += rowH; };
    if (!items.length) { font(9, 'italic', MUT); doc.text('No lab has been completed yet in this week.', CX, ly + 1, { align: 'center' }); }
    if (done.length) { head2('COMPLETED LABS'); done.forEach(l => row({ l, ok: true })); }
    if (part.length) { if (done.length) { ly += 1; head2('ALSO PRACTISED (IN PROGRESS)'); } else head2('PRACTISED LABS'); part.forEach(l => row({ l, ok: false })); }
    const T2 = m.totals, sy2 = cy + ph + 8; font(9, 'normal', [51, 65, 85]); doc.text(cl(T2.completed + ' of ' + T2.attempted + ' labs completed   |   ' + T2.done + ' / ' + T2.total + ' rubric points'), CX, sy2, { align: 'center' });
    const sigY = Math.min(sy2 + 28, 240); doc.setDrawColor(NAVY[0], NAVY[1], NAVY[2]); doc.setLineWidth(0.3); doc.line(35, sigY, 86, sigY); doc.line(100, sigY, 151, sigY);
    font(10, 'bold', NAVY); doc.text(cl(pfD(m.generated)), 125.5, sigY - 2, { align: 'center' });
    font(6.8, 'bold', [71, 85, 105]); ct('TEACHER SIGNATURE', 60.5, sigY + 4.6, 1); ct('DATE ISSUED', 125.5, sigY + 4.6, 1);
    /* ---- page 2: the dashboard cover ---- */
    doc.addPage(); pgbg(); head();
    const hy = HH - 0.2, hh = 34.2, ptsP = T0.total ? Math.round(T0.done * 100 / T0.total) : 0, ini = String(m.student.name || '?').trim().split(/\s+/).slice(0, 2).map(x => x.charAt(0).toUpperCase()).join('') || '?';
    const LG1 = [213, 247, 221], LG2 = [190, 238, 203], LGL = [134, 209, 154];
    for (let k = 0; k < 60; k++) { const t = k / 59; fillc(mixc(LG1, LG2, (1 - Math.abs(2 * t - 1)) * 0.9)); doc.rect(k * W / 60, hy, W / 60 + 0.4, hh, 'F'); }
    doc.saveGraphicsState(); doc.rect(0, hy, W, hh, null); doc.clip(); doc.discardPath(); try { doc.setGState(new doc.GState({ opacity: 0.4 })); } catch (_) {} fillc([255, 255, 255]); doc.circle(W - M - 4, hy - 3, 24, 'F'); doc.circle(M + 4, hy + hh + 8, 20, 'F'); try { doc.setGState(new doc.GState({ opacity: 1 })); } catch (_) {} doc.restoreGraphicsState();
    fillc([245, 158, 11]); doc.circle(M + 16, hy + hh / 2, 11.5, 'F'); doc.setDrawColor(255, 255, 255); doc.setLineWidth(0.8); doc.circle(M + 16, hy + hh / 2, 11.5, 'S'); font(16, 'bold', [255, 255, 255]); doc.text(cl(ini), M + 16, hy + hh / 2 + 2.7, { align: 'center' });
    const tx = M + 33; font(7.2, 'bold', GRN); doc.text(cl(m.course + '  |  WEEK ' + m.week).toUpperCase(), tx, hy + 7.6, { charSpace: 1 });
    font(14.5, 'bold', NAVY); doc.text('CYBERSECURITY PRACTICAL PORTFOLIO', tx, hy + 14.8, { charSpace: 0.2 });
    font(8.6, 'normal', [71, 85, 105]); doc.text(doc.splitTextToSize(cl('Record of the practical labs completed by ' + m.student.name), CW - 66)[0], tx, hy + 20.8);
    let cx2 = tx; [['id', m.student.sid], ['cap', m.student.grade], ['school', String(m.school).replace(/International Schools/i, 'Intl. Schools')], ['cal', 'Week ' + m.week]].filter(c => c[1]).forEach(c => {
      const t = cl(c[1]), tw2 = (font(7.4, 'bold', NAVY), doc.getTextWidth(t)) + 11; fillc([255, 255, 255]); drawc(LGL); doc.setLineWidth(0.3); doc.roundedRect(cx2, hy + 24, tw2, 6.4, 3.2, 3.2, 'FD');
      ico(c[0], cx2 + 3.6, hy + 27.2, 2.2, GRN); font(7.4, 'bold', NAVY); doc.text(t, cx2 + 7, hy + 29.2); cx2 += tw2 + 2.2; });
    const rx = W - M - 16, ry = hy + hh / 2; doc.setDrawColor(255, 255, 255); doc.setLineWidth(2.8); doc.circle(rx, ry, 10.5, 'S');
    if (ptsP > 0) { doc.setDrawColor(GRN[0], GRN[1], GRN[2]); doc.setLineWidth(2.8); doc.setLineCap('round'); const a1 = -Math.PI / 2, a2 = a1 + Math.PI * 2 * Math.min(ptsP, 99.6) / 100, stp = Math.max(2, Math.ceil((a2 - a1) / 0.12)); let px0 = rx + 10.5 * Math.cos(a1), py0 = ry + 10.5 * Math.sin(a1); for (let k = 1; k <= stp; k++) { const a = a1 + (a2 - a1) * k / stp, px1 = rx + 10.5 * Math.cos(a), py1 = ry + 10.5 * Math.sin(a); doc.line(px0, py0, px1, py1); px0 = px1; py0 = py1; } doc.setLineCap('butt'); }
    font(11.5, 'bold', NAVY); doc.text(ptsP + '%', rx, ry + 1.2, { align: 'center' }); font(4.4, 'bold', GRN); doc.text('RUBRIC SCORE', rx, ry + 5, { align: 'center', charSpace: 0.2 });
    let y = heading('Student details', hy + hh + 9, 'user', [37, 99, 235]);
    const wts = [1.45, 1, 1.05, 1.45, 1.25, 1.05], wu = (CW - 5 * 2) / wts.reduce((p0, q) => p0 + q, 0); let sx = M; [['Student name', m.student.name, 'user', [37, 99, 235]], ['Student ID (SID)', m.student.sid, 'id', [124, 58, 237]], ['Grade | Section', m.student.grade, 'cap', [13, 148, 136]], ['School', m.school, 'school', [234, 88, 12]], ['Course', m.course, 'book', [219, 39, 119]], ['Portfolio week', 'Week ' + m.week, 'cal', [22, 163, 74]]].forEach((c, i) => {
      const cw6 = wts[i] * wu, x = sx, yy = y - 2; sx += cw6 + 2; fillc([255, 255, 255]); drawc(LINE); doc.setLineWidth(0.25); doc.roundedRect(x, yy, cw6, 17, 2.2, 2.2, 'FD'); ico(c[2], x + 4.2, yy + 4.4, 2.5, c[3]);
      font(4.3, 'bold', MUT); doc.text(cl(c[0]).toUpperCase(), x + 8, yy + 5.4, { charSpace: 0.05 });
      let vs = 7.6, ls; do { font(vs, 'bold', INK); ls = doc.splitTextToSize(cl(c[1]) || '-', cw6 - 4); vs -= 0.3; } while (ls.length > 2 && vs > 5.6); doc.text(ls.slice(0, 2), x + 2.2, yy + 10.4, { lineHeightFactor: 1.1 }); });
    y += 17 + 6.5; y = heading('Performance at a glance', y, 'chart', [124, 58, 237]);
    const kw = (CW - 5 * 2.4) / 6; [[T0.attempted, 'labs attempted', 'flask', [37, 99, 235]], [T0.completed, 'labs completed', 'trophy', [22, 163, 74]], [T0.done + ' / ' + T0.total, 'rubric points', 'target', [124, 58, 237]], [T0.mis, 'mistakes', 'warn', [220, 38, 38]], [T0.hints, 'hints used', 'bulb', [217, 119, 6]], [fmtM(T0.secs / 60), 'active time', 'clock', [13, 148, 136]]].forEach((k, i) => {
      const x = M + i * (kw + 2.4), yy = y - 2; fillc(mixc(k[3], 0.9)); drawc(mixc(k[3], 0.6)); doc.setLineWidth(0.25); doc.roundedRect(x, yy, kw, 15, 2.2, 2.2, 'FD'); fillc(k[3]); doc.roundedRect(x, yy, kw, 1.4, 0.7, 0.7, 'F'); ico(k[2], x + 6.2, yy + 7, 3.2, k[3]);
      font(11.5, 'bold', NAVY); doc.text(cl(k[0]), x + 11.5, yy + 8.4); font(5.2, 'bold', MUT); doc.text(cl(k[1]).toUpperCase(), x + kw / 2, yy + 13, { align: 'center', charSpace: 0.15 }); });
    y += 21; if (m.labs.length) { y = heading('Contents of this portfolio', y, 'book', [234, 88, 12]);
      tbl({ __p0: doc.internal.getCurrentPageInfo().pageNumber, startY: y, head: [['#', 'Lab', 'Status', 'Rubric points', 'Progress']], body: m.labs.map((l, i) => [String(i + 1), cl(l.unit + ' - ' + l.title), l.status === 'completed' ? 'Completed' : 'In progress', l.done + ' / ' + l.total, l.pct + '%']),
        styles: { fontSize: 8.8, cellPadding: { top: 2.4, bottom: 2.4, left: 2, right: 2 }, textColor: INK, lineColor: LINE, lineWidth: { bottom: 0.2 }, valign: 'middle' }, headStyles: { fontStyle: 'bold', textColor: [255, 255, 255], fillColor: NAVY, lineWidth: 0 }, columnStyles: { 0: { cellWidth: 11, halign: 'center', textColor: [255, 255, 255] }, 2: { cellWidth: 33, cellPadding: { top: 2.4, bottom: 2.4, left: 8, right: 2 } }, 3: { cellWidth: 26, halign: 'center' }, 4: { cellWidth: 46, halign: 'right' } },
        didParseCell: d => { if (d.section === 'body') { if (d.column.index === 2) { d.cell.styles.textColor = d.cell.raw === 'Completed' ? GRN : [180, 100, 10]; d.cell.styles.fontStyle = 'bold'; } if (d.column.index === 1) d.cell.styles.fontStyle = 'bold'; } },
        didDrawCell: d => { if (d.section !== 'body') return; const l = m.labs[d.row.index], c = PAL[d.row.index % PAL.length], cy2 = d.cell.y + d.cell.height / 2;
          if (d.column.index === 0) { fillc(c); doc.circle(d.cell.x + d.cell.width / 2, cy2, 3.3, 'F'); font(8, 'bold', [255, 255, 255]); doc.text(String(d.row.index + 1), d.cell.x + d.cell.width / 2, cy2 + 1.1, { align: 'center' }); }
          if (d.column.index === 2) ico(l.status === 'completed' ? 'check' : 'dot', d.cell.x + 4.2, cy2, 2.3, l.status === 'completed' ? GRN : [217, 119, 6]);
          if (d.column.index === 4) { const bx = d.cell.x + 2, bw2 = d.cell.width - 16; fillc([226, 232, 240]); doc.roundedRect(bx, cy2 - 1.5, bw2, 3, 1.5, 1.5, 'F'); if (l.pct > 0) { fillc(c); doc.roundedRect(bx, cy2 - 1.5, Math.max(3, bw2 * Math.min(100, l.pct) / 100), 3, 1.5, 1.5, 'F'); } } } }); }
    /* ---- one page (or two) per lab ---- */
    m.labs.forEach((l, li) => {
      const AC = PAL[li % PAL.length], AD = mixc(AC, -0.45);
      doc.addPage(); pgbg(); head(); let y = HH - 0.2; const bh = 24.2;
      for (let k = 0; k < 60; k++) { const t = k / 59; fillc(mixc([213, 247, 221], [190, 238, 203], (1 - Math.abs(2 * t - 1)) * 0.9)); doc.rect(k * W / 60, y, W / 60 + 0.4, bh, 'F'); }
      fillc([255, 255, 255]); drawc([134, 209, 154]); doc.setLineWidth(0.4); doc.roundedRect(M + 1, y + 5, 14, 14, 3.4, 3.4, 'FD'); ico('flask', M + 8, y + 12, 5.2, AC);
      const chipT = cl(l.unit).toUpperCase(); font(7, 'bold', [255, 255, 255]); const cw0 = doc.getTextWidth(chipT) + 7 + chipT.length * 0.4; fillc(GRN); doc.roundedRect(M + 20, y + 4.2, cw0, 5.2, 2.6, 2.6, 'F'); font(7, 'bold', [255, 255, 255]); doc.text(chipT, M + 20 + 3.5, y + 7.9, { charSpace: 0.4 });
      font(14.5, 'bold', NAVY); doc.text(doc.splitTextToSize(cl(l.title), CW - 66)[0], M + 20, y + 15.6);
      font(8, 'normal', [71, 85, 105]); doc.text(doc.splitTextToSize(cl('Week ' + m.week + (l.topic ? '  |  ' + l.topic : '') + (l.attempts > 1 ? '  |  best of ' + l.attempts + ' attempts' : '')), CW - 66)[0], M + 20, y + 20.6);
      const okk = l.status === 'completed', stT = okk ? 'COMPLETED' : 'IN PROGRESS'; font(7.4, 'bold', okk ? DGRN : [146, 64, 14]); const sw = doc.getTextWidth(stT) + 14 + stT.length * 0.5; fillc(okk ? [220, 252, 231] : [254, 243, 199]); drawc(okk ? [134, 209, 154] : [245, 200, 100]); doc.setLineWidth(0.3); doc.roundedRect(W - M - sw, y + 8.5, sw, 7, 3.5, 3.5, 'FD');
      ico(okk ? 'check' : 'dot', W - M - sw + 4.2, y + 12, 2.3, okk ? GRN : [217, 119, 6]); font(7.4, 'bold', okk ? DGRN : [146, 64, 14]); doc.text(stT, W - M - sw + 8, y + 14, { charSpace: 0.5 });
      y += bh + 5;
      const sw8 = (CW - 7 * 1.6) / 8; [['clock', 'Started', pfDT(l.started), [37, 99, 235]], [okk ? 'flag' : 'pin', okk ? 'Completed' : 'Last active', pfDT(l.ended), [22, 163, 74]], ['clock', 'Active time', fmtM(l.secs / 60), [13, 148, 136]], ['target', 'Rubric points', l.done + ' / ' + l.total, [124, 58, 237]], ['chart', 'Completion', l.pct + '%', [22, 163, 74]], ['magn', 'Accuracy', l.acc + '%', [2, 132, 199]], ['warn', 'Mistakes | Hints', l.mis + ' | ' + l.hints, [220, 38, 38]], [l.quiz ? 'quiz' : 'repeat', l.quiz ? 'Quiz' : 'Attempts', String(l.quiz || l.attempts), [217, 119, 6]]].forEach((c, i) => {
        const x = M + i * (sw8 + 1.6); fillc([255, 255, 255]); drawc(LINE); doc.setLineWidth(0.25); doc.rect(x, y, sw8, 25, 'FD'); fillc(AC); doc.rect(x, y, sw8, 1.3, 'F');
        ico(c[0], x + sw8 / 2, y + 8, 3.7, c[3]); font(4.9, 'bold', MUT); doc.text(cl(c[1]).toUpperCase(), x + sw8 / 2, y + 15.2, { align: 'center', charSpace: 0.1 });
        const v = cl(c[2]) || '-', mm = /^(\d{1,2} \w{3}) (\d{1,2}:\d{2})$/.exec(v); font(8, 'bold', INK);
        if (mm) { doc.text(mm[1], x + sw8 / 2, y + 19.6, { align: 'center' }); doc.text(mm[2], x + sw8 / 2, y + 23, { align: 'center' }); } else doc.text(doc.splitTextToSize(v, sw8 - 1)[0] || '-', x + sw8 / 2, y + 21.4, { align: 'center' }); });
      y += 25 + 6;
      /* ---- screenshots: right under the KPIs, from the left edge of the page to the right edge, never stretched ---- */
      const hw = W / 2, shs = ['before', 'after'].map(k => l.shots[k]), ref = shs.find(Boolean), ih = k => { const s2 = l.shots[k] || ref; return s2 ? Math.min(hw * s2.h / s2.w, 70) : 40; };
      const none = !ref, sh = none ? 14 : Math.max(ih('before'), ih('after'));
      if (y + 9 + 6 + sh + 4 > H - 16) { doc.addPage(); pgbg(); head(); y = TOP + 3; }
      y = heading('Lab screenshots', y, 'cam', [219, 39, 119]) - 4;
      if (none) { fillc(TINT); drawc(LINE); doc.setLineWidth(0.3); doc.rect(0, y, W, sh, 'FD'); font(8.5, 'italic', MUT); doc.text('No before / after screenshot was saved for this lab.', W / 2, y + sh / 2 + 1.2, { align: 'center' }); y += sh + 5; }
      else { ['before', 'after'].forEach((k, i) => {
        const x = i * hw, s2 = l.shots[k], h2 = ih(k), iw = s2 ? Math.min(hw, h2 * s2.w / s2.h) : hw;
        fillc(mixc(AC, 0.88)); doc.rect(x, y, hw, 6.4, 'F'); ico(k === 'before' ? 'cam' : 'img', x + M + 2.2, y + 3.2, 2.2, AC); font(7.5, 'bold', AC); doc.text(k.toUpperCase(), x + M + 6, y + 4.3, { charSpace: 0.6 });
        font(7, 'normal', MUT); doc.text(cl(k === 'before' ? 'Lab opened | nothing done yet' : (l.status === 'completed' ? 'Lab finished | ' : 'Latest state | ') + l.done + ' / ' + l.total + ' steps'), x + M + 24, y + 4.3);
        if (s2) { doc.addImage(s2.data, 'JPEG', x, y + 6.4, iw, h2); font(6.3, 'normal', MUT); doc.text(cl(pfDT(s2.at)), x + hw - 3, y + 4.3, { align: 'right' }); }
        else { fillc(TINT); doc.rect(x, y + 6.4, hw, h2, 'F'); font(8, 'italic', MUT); doc.text('No screenshot was saved for this lab', x + hw / 2, y + 6.4 + h2 / 2, { align: 'center' }); } });
        y += 6.4 + sh + 6; }
      y = heading('Rubric steps and points', y, 'check', [22, 163, 74]);
      const body = []; l.groups.forEach(g => { if (g.title) body.push([{ content: cl(g.title), colSpan: 5, styles: { fontStyle: 'bold', fillColor: mixc(AC, 0.86), textColor: NAVY } }]); g.rows.forEach(r => body.push([r.no, cl(r.title), (r.done ? 1 : 0) + ' / 1', r.done && r.at ? cl(pfDT(r.at)) : '', r.done ? 'Done' : 'Not done'])); });
      tbl({ __p0: doc.internal.getCurrentPageInfo().pageNumber, startY: y, head: [['#', 'Rubric step', 'Points', 'Done at', 'Result']], body, foot: [['', 'Total', l.done + ' / ' + l.total, '', l.pct + '%']],
        styles: { fontSize: 8, cellPadding: { top: 0.55, bottom: 0.55, left: 2, right: 2 }, textColor: INK, lineColor: LINE, lineWidth: { bottom: 0.15 }, valign: 'middle' }, headStyles: { fontStyle: 'bold', textColor: [255, 255, 255], fillColor: NAVY, lineWidth: 0 }, footStyles: { fontStyle: 'bold', textColor: NAVY, fillColor: mixc(AC, 0.84), lineWidth: 0 },
        columnStyles: { 0: { cellWidth: 9, halign: 'center' }, 2: { cellWidth: 16, halign: 'center' }, 3: { cellWidth: 28, halign: 'center', textColor: MUT }, 4: { cellWidth: 26, cellPadding: { top: 0.55, bottom: 0.55, left: 8, right: 2 } } },
        didParseCell: d => { if (d.section === 'body' && d.column.index === 4) { const t = String(d.cell.raw); if (t === 'Done') { d.cell.styles.textColor = GRN; d.cell.styles.fontStyle = 'bold'; } else if (t === 'Not done') { d.cell.styles.textColor = RED; d.cell.styles.fontStyle = 'bold'; } }
          if (d.section === 'body' && String(d.row.raw[4]) === 'Not done') d.cell.styles.fillColor = [255, 247, 247]; },
        didDrawCell: d => { if (d.section === 'body' && d.column.index === 4 && d.row.raw.length === 5) { const t = String(d.cell.raw), cy2 = d.cell.y + d.cell.height / 2; if (t === 'Done') ico('check', d.cell.x + 4.2, cy2, 2.1, GRN); else if (t === 'Not done') ico('cross', d.cell.x + 4.2, cy2, 2.1, RED); } } });
      y = doc.lastAutoTable.finalY + 8;
      /* ---- work evidence (bars + tiles stay on this page when they fit) ---- */
      if (y > H - 38) { doc.addPage(); pgbg(); head(); y = TOP + 3; }
      y = heading('Work evidence', y, 'doc', [13, 148, 136]);
      const bw = (CW - 8) / 2, bar = (label, p, c, x, ic) => { ico(ic, x + 2.2, y + 1.8, 2.1, c); font(8.5, 'normal', INK); doc.text(label, x + 6, y + 3); fillc([226, 232, 240]); doc.roundedRect(x + 36, y, bw - 50, 3.6, 1.8, 1.8, 'F'); if (p > 0) { fillc(c); doc.roundedRect(x + 36, y, Math.max(3.6, (bw - 50) * Math.min(100, p) / 100), 3.6, 1.8, 1.8, 'F'); } font(8.5, 'bold', INK); doc.text(p + '%', x + bw, y + 3, { align: 'right' }); };
      bar('Rubric completion', l.pct, GRN, M, 'target'); bar('Accuracy', l.acc, [2, 132, 199], M + bw + 8, 'magn'); y += 9;
      const tw = 6.2, per = Math.floor(CW / (tw + 1.2)); l.all.forEach((r, i) => { const x = M + (i % per) * (tw + 1.2), yy = y + Math.floor(i / per) * (tw + 1.2); fillc(r.done ? GRN : [226, 232, 240]); doc.roundedRect(x, yy, tw, tw, 1.2, 1.2, 'F'); font(7, 'bold', r.done ? [255, 255, 255] : MUT); doc.text(String(r.no), x + tw / 2, yy + tw / 2 + 1.1, { align: 'center' }); });
    });
    const n = doc.getNumberOfPages(); for (let i = 1; i <= n; i++) { if (i === certPg) continue; doc.setPage(i); hline(H - 14, LINE); font(7.5, 'normal', MUT); doc.text(cl(m.student.name + '  |  SID ' + m.student.sid + '  |  Week ' + m.week + ' Portfolio'), M, H - 9); doc.text('Page ' + i + ' of ' + n, W - M, H - 9, { align: 'right' }); }
    doc.save('Portfolio_Week' + w + '_' + String(m.student.sid).replace(/[^A-Za-z0-9]+/g, '_') + '_' + String(m.student.name || '').replace(/[^A-Za-z0-9]+/g, '_') + '.pdf');
    toast('Your portfolio PDF was downloaded.');
  } catch (e) { toast('Could not make the PDF: ' + e.message, true); } finally { busy(false); }
}

/* start: the verify box first */
if (TEACHER_LOGIN) { if (st.token && st.teacher) loadClass().then(() => { if (st.mode === 'login') viewLogin(); }); else viewLogin(); }
else showVerify();
} });

})();
