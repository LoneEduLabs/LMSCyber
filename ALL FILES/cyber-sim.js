/* =====================================================================================================================
   cyber-sim.js  —  DATA-DRIVEN 3D SCENE LABS  (CYBER LAB-1 and CYBER LAB-2, Week 11 onward)
   ---------------------------------------------------------------------------------------------------------------------
   HOW TO ADD A NEW CYBER LAB-1 / LAB-2 PART  (JSON only — no HTML or JavaScript change)
     1. cyber-data.js -> "worksheets" -> "scenes" -> add   "myPart": { ...scene... }
     2. cyber-data.js -> "worksheets" -> "labs"   -> add a lab (or a part name to an existing lab's "parts": ["myPart"])
     The rubric table, the mission panel, the 3D room, the red hotspot after 3 different wrong tries and the progress bar
     are all built from the scene.  Open cyber-data.js and copy any scene in "scenes" as a template.

   SCENE
     title, q, guide (a key of worksheets.guides), icon, tag (label at the bottom of the room),
     h3 (headline of the instructions panel), story (one or two sentences, shown under the headline),
     env   { w, d, floor:'#hex', wall:'#hex', pat:'tile'|'carpet'|'wood'|'grid'|'dark', night:true|false, win:true|false }
     cam   { yaw, pitch, dist, tgt:[x,y,z] }   (optional: the room is framed automatically)
     props [ { id, t:'type', x, z, y, r:rotationDegrees, s:scale, c:'#colour', label:'Name', txt:['screen line',...], hidden:true, ... } ]
     links [ { id, a:'propId', b:'propId', c:'#colour', pk:packets } ]               (cables / tunnels with moving data)
     missions [ MISSION, ... ]            8-10 per part; each one is one row of the rubric
   PROP TYPES   desk pc monitor wall rack server db router fw switch wifi cloud laptop phone tablet door reader card printer
                person pump bed cabinet safe camera sign doc letter box cyl shield lock bug board table chair plant folder
                tunnel (see PROPS below; add your own with CyberApp.sim.prop('name', fn))
   MISSION   { t:'rubric title', sec:'guide section id', say:'instruction (HTML ok, **bold**)', k:TYPE, ...type fields..., ok:'success text',
               focus:'propId', zoom:1.4, pre:[FX], fx:[FX], hint:'help text', on:'propId' }
       on   : the student must FIRST click this object in the 3D room; its action then opens in the mission panel.
     k = 'pick'   on:[ids] need:n                                  click object(s) in the room
         'seq'    on:[ids in order]                                click objects in the right order
         'drag'   from:'id' to:'id'                                drag one object onto another
         'choose' q, opts:[...], ans:index|[indexes], why, bad:{index:'text'}
         'form'   fields:[{id,l,opts:[...],ans:index}|{id,l,text:true,accept:['x','y']}], btn
         'sort'   buckets:[{l,c}], items:[{txt,o:'propId',b:bucketIndex,why}]   (o = the object the student clicks first)
         'order'  items:[... in the right order ...], ofx:[FX per item]
         'cmd'    cmds:[{accept:['regex'],out:['line'],fx:[FX]}], prompt:'C:\\>', screen:'propId'
   FX  (what happens to the objects when a mission or an answer is right)
       { o:'propId', do:'unlock|lock|open|close|screen|led|color|badge|glow|hide|show|move|label|shake|pulse|spin|pack', v:value, c:'#colour' }
   ===================================================================================================================== */
(function () {
  'use strict';
  const CA = window.CyberApp; if (!CA) return;
  const SIM = CA.sim = CA.sim || {};
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rich = s => String(s == null ? '' : s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const rnd = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const THREE_URL = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  let T = null;   /* THREE */

  function loadThree(cb, fail) {
    if (window.THREE) { T = window.THREE; return cb(); }
    if (SIM._q) { SIM._q.push([cb, fail]); return; }
    SIM._q = [[cb, fail]];
    const s = document.createElement('script'); s.src = SIM.threeUrl || THREE_URL;
    s.onload = () => { T = window.THREE; const q = SIM._q; SIM._q = null; q.forEach(x => x[0]()); };
    s.onerror = () => { const q = SIM._q; SIM._q = null; q.forEach(x => x[1] && x[1]()); };
    document.head.appendChild(s);
  }

  /* ------------------------------------------------------------------ CSS ------------------------------------------------------------------ */
  const CSS = `
.cw-sc3{position:relative;width:100%;height:100%;min-height:260px;overflow:hidden;background:radial-gradient(120% 90% at 50% 20%,#1b2538 0%,#0c111b 72%);border-radius:15px;touch-action:none;user-select:none}
.cw-sc3 canvas{display:block;width:100%;height:100%;outline:0}
.cw-sc3 .tag3d{position:absolute;left:16px;bottom:12px;font:800 15px/1 'Courier New',monospace;letter-spacing:.14em;color:#e0f2fe;background:rgba(2,6,23,.72);border:1px solid rgba(125,211,252,.5);border-radius:6px;padding:7px 11px;pointer-events:none;text-shadow:0 0 8px rgba(56,189,248,.8)}
.cw-sc3 .sc-hint{position:absolute;right:14px;bottom:12px;font:600 11px system-ui,sans-serif;color:#94a3b8;background:rgba(2,6,23,.55);border-radius:6px;padding:5px 9px;pointer-events:none}
.cw-sc3 .sc-load{position:absolute;inset:0;display:grid;place-items:center;color:#cbd5e1;font:700 15px system-ui,sans-serif;text-align:center;padding:20px}
.cw-sc3 .sc-name{position:absolute;pointer-events:none;transform:translate(-50%,-100%);font:700 12px system-ui,sans-serif;color:#fff;background:rgba(15,23,42,.88);border:1px solid rgba(125,211,252,.55);border-radius:6px;padding:3px 8px;white-space:nowrap;display:none;z-index:3}
.cw-sc3 .sc-anchor{position:absolute;width:6px;height:6px;margin:-3px 0 0 -3px;pointer-events:none;visibility:hidden}
.sm-p{font:14px/1.35 system-ui,-apple-system,'Segoe UI',sans-serif;color:#0f172a;background:#fff;padding:0}
.sm-say{font-size:14.5px;line-height:1.32;margin:0 0 5px;color:#0f172a}
.sm-say b{color:#0b3a75}
.sm-sel{display:inline-flex;align-items:center;gap:6px;background:#e0f2fe;border:1.5px solid #0284c7;color:#075985;border-radius:999px;padding:2px 10px;font-weight:800;font-size:12.5px;margin:0 0 5px}
.sm-q{font-weight:800;margin:3px 0 5px;font-size:14.5px}
.sm-opts{display:grid;gap:4px}
.sm-opt{text-align:left;border:1.5px solid #cbd5e1;background:#f8fafc;border-radius:8px;padding:5px 9px;font:600 13.5px/1.25 system-ui,sans-serif;color:#0f172a;cursor:pointer;transition:.12s}
.sm-opt:hover:not(:disabled){border-color:#0284c7;background:#e0f2fe}
.sm-opt:disabled{opacity:.45;cursor:default;text-decoration:line-through}
.sm-opt.good{border-color:#16a34a;background:#dcfce7;opacity:1;text-decoration:none}
.sm-form{display:grid;gap:5px;margin:3px 0}
.sm-form label{display:grid;grid-template-columns:44% 1fr;gap:8px;align-items:center;font-weight:700;font-size:13px}
.sm-form select,.sm-form input{font:600 13px system-ui,sans-serif;padding:4px 6px;border:1.5px solid #cbd5e1;border-radius:7px;background:#fff;color:#0f172a;min-width:0}
.sm-form .err{border-color:#dc2626;background:#fef2f2}
.sm-btn{border:0;border-radius:8px;background:#8b0000;color:#fff;font:800 13.5px system-ui,sans-serif;padding:6px 14px;cursor:pointer}
.sm-btn:hover{filter:brightness(1.12)}
.sm-btn.gry{background:#e2e8f0;color:#0f172a}
.sm-bk{display:flex;flex-wrap:wrap;gap:5px;margin:4px 0}
.sm-bk button{flex:1 1 90px;border:2px solid var(--c,#64748b);background:#fff;color:#0f172a;border-radius:8px;font:800 13px system-ui,sans-serif;padding:6px 6px;cursor:pointer}
.sm-bk button:hover{background:var(--c,#64748b);color:#fff}
.sm-card{border:1.5px dashed #94a3b8;background:#f1f5f9;border-radius:9px;padding:6px 9px;font-weight:700;font-size:14px;margin:3px 0}
.sm-card small{display:block;font-weight:600;color:#475569;font-size:12.5px}
.sm-prog{display:flex;gap:4px;flex-wrap:wrap;margin:3px 0}
.sm-prog i{font-style:normal;font-weight:800;font-size:12px;border-radius:999px;padding:1px 8px;background:#e2e8f0;color:#334155}
.sm-prog i.ok{background:#16a34a;color:#fff}
.sm-ord{display:grid;gap:4px;margin:3px 0}
.sm-out{margin:4px 0 0;padding-left:20px;font-weight:700;font-size:13px;color:#15803d}
.sm-tm{background:#020617;color:#e2e8f0;border-radius:8px;padding:6px 8px;font:600 12.5px/1.35 'Courier New',monospace;max-height:132px;overflow:auto}
.sm-tm .o{white-space:pre-wrap}.sm-tm .g{color:#4ade80}.sm-tm .r{color:#f87171}.sm-tm .y{color:#fbbf24}.sm-tm .c{color:#67e8f9}
.sm-tm .in{display:flex;gap:6px;align-items:center}.sm-tm .in input{flex:1;background:transparent;border:0;outline:0;color:#fef08a;font:inherit;min-width:0}
.sm-fb{margin-top:5px;font-size:13px;line-height:1.3;border-radius:8px;padding:0}
.sm-fb.good{background:#dcfce7;border:1.5px solid #16a34a;color:#14532d;padding:5px 9px}
.sm-fb.bad{background:#fee2e2;border:1.5px solid #dc2626;color:#7f1d1d;padding:5px 9px}
.sm-fb.info{background:#e0f2fe;border:1.5px solid #0284c7;color:#075985;padding:5px 9px}
.sm-next{margin-top:5px}
.sm-end{text-align:center;padding:6px 0;font-weight:800;color:#15803d;font-size:15px}
`;
  function ensureCss() { if (!document.getElementById('cyber-sim-css')) { const s = document.createElement('style'); s.id = 'cyber-sim-css'; s.textContent = CSS; document.head.appendChild(s); } }

  /* ------------------------------------------------------------------ small 3D helpers ------------------------------------------------------------------ */
  const MAT = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .62, metalness: .06 }, o || {}));
  const mesh = (g, m) => { const x = new T.Mesh(g, m); x.castShadow = true; x.receiveShadow = true; return x; };
  const B = (w, h, d, c, o) => mesh(new T.BoxGeometry(w, h, d), MAT(c, o));
  const CY = (rt, rb, h, c, o, seg) => mesh(new T.CylinderGeometry(rt, rb, h, seg || 28), MAT(c, o));
  const SP = (r, c, o) => mesh(new T.SphereGeometry(r, 24, 18), MAT(c, o));
  const put = (m, x, y, z) => { m.position.set(x || 0, y || 0, z || 0); return m; };
  function RB(w, h, d, r, c, o) {   /* rounded box (front face is the +z side) */
    const s = new T.Shape(), x = -w / 2, y = -h / 2; r = Math.min(r, w / 2 - .001, h / 2 - .001);
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
    const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: Math.min(.03, d / 4), bevelSize: Math.min(.03, r / 2), bevelSegments: 2, curveSegments: 6 }); g.translate(0, 0, -d / 2);
    return mesh(g, MAT(c, o));
  }
  const col = c => new T.Color(c);
  function ctex(w, h, draw) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const cx = cv.getContext('2d'); draw(cx, w, h); const t = new T.CanvasTexture(cv); t.anisotropy = 4; if (T.sRGBEncoding) t.encoding = T.sRGBEncoding; return t; }
  function rr(cx, x, y, w, h, r) { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); }

  /* a text sprite: used for labels, badges and names */
  function sprite(text, o) {
    o = o || {}; const fs = o.fs || 46, pad = 22, font = `800 ${fs}px system-ui,'Segoe UI',Arial,sans-serif`;
    const m = document.createElement('canvas').getContext('2d'); m.font = font; const lines = String(text).split('\n'), tw = Math.max(...lines.map(l => m.measureText(l).width));
    const W = Math.ceil(tw + pad * 2 + (o.icon ? fs : 0)), H = Math.ceil(fs * 1.25 * lines.length + pad * .9);
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const cx = cv.getContext('2d'); cx.font = font; cx.textBaseline = 'middle';
    cx.fillStyle = o.bg || 'rgba(15,23,42,.92)'; rr(cx, 3, 3, W - 6, H - 6, 18); cx.fill();
    cx.lineWidth = 5; cx.strokeStyle = o.bd || 'rgba(125,211,252,.9)'; rr(cx, 3, 3, W - 6, H - 6, 18); cx.stroke();
    cx.fillStyle = o.fg || '#fff'; lines.forEach((l, i) => cx.fillText(l, pad + (o.icon ? fs * .5 : 0), pad * .45 + fs * .65 + i * fs * 1.25));
    const t = new T.CanvasTexture(cv); t.anisotropy = 4; if (T.sRGBEncoding) t.encoding = T.sRGBEncoding;
    const s = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false }));
    const k = (o.size || .0105); s.scale.set(W * k, H * k, 1); s.renderOrder = 20; s.userData.wh = [W * k, H * k]; return s;
  }

  /* screens (monitors, phones, wall displays): a canvas that is redrawn when a mission changes the text */
  function qrDraw(cx, x, y, s, seed) {
    const N = 25, u = s / N, r = rnd(seed || 7); cx.fillStyle = '#fff'; cx.fillRect(x - u, y - u, s + 2 * u, s + 2 * u); cx.fillStyle = '#0f172a';
    const fin = (i, j) => { cx.fillRect(x + i * u, y + j * u, 7 * u, 7 * u); cx.fillStyle = '#fff'; cx.fillRect(x + (i + 1) * u, y + (j + 1) * u, 5 * u, 5 * u); cx.fillStyle = '#0f172a'; cx.fillRect(x + (i + 2) * u, y + (j + 2) * u, 3 * u, 3 * u); };
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const inF = (i < 8 && j < 8) || (i > N - 9 && j < 8) || (i < 8 && j > N - 9); if (!inF && r() > .5) cx.fillRect(x + i * u, y + j * u, u, u); }
    cx.fillStyle = '#0f172a'; fin(0, 0); fin(N - 7, 0); fin(0, N - 7);
  }
  const TOK = { r: '#f87171', g: '#4ade80', y: '#fbbf24', b: '#7dd3fc', w: '#ffffff', m: '#94a3b8' };
  function drawScreen(S) {
    const cx = S.cx, W = S.cv.width, H = S.cv.height, th = S.theme || {};
    cx.clearRect(0, 0, W, H);
    if (S.kind === 'phone') {   /* portrait phone: app name, big code or QR code, timer bar */
      cx.fillStyle = th.bg || '#0f172a'; cx.fillRect(0, 0, W, H);
      cx.fillStyle = th.bar || '#2563eb'; cx.fillRect(0, 0, W, 64); cx.fillStyle = '#fff'; cx.font = '800 30px system-ui,sans-serif'; cx.textAlign = 'center'; cx.fillText(S.title || 'Authenticator', W / 2, 42);
      let y = 96;
      if (S.qr) { qrDraw(cx, W / 2 - 100, y, 200, S.seed); y += 236; }
      (S.lines || []).forEach(l => { const m = /^#([rgybwm]) /.exec(l), c = m ? TOK[m[1]] : '#e2e8f0', t = m ? l.slice(3) : l, big = /^\d[\d ]{4,}$/.test(t.trim()); cx.fillStyle = c; cx.font = big ? '800 72px "Courier New",monospace' : '700 28px system-ui,sans-serif'; cx.fillText(t, W / 2, y + (big ? 56 : 24)); y += big ? 96 : 40; });
      cx.textAlign = 'left'; if (S.timer) { cx.fillStyle = '#334155'; rr(cx, 28, H - 54, W - 56, 18, 9); cx.fill(); cx.fillStyle = '#22c55e'; rr(cx, 28, H - 54, (W - 56) * .62, 18, 9); cx.fill(); }
    } else {
      cx.fillStyle = th.bg || '#0b1220'; cx.fillRect(0, 0, W, H);
      cx.fillStyle = th.bar || '#1e3a8a'; cx.fillRect(0, 0, W, 54); cx.fillStyle = '#fff'; cx.font = '800 30px system-ui,sans-serif'; cx.textBaseline = 'middle'; cx.fillText(S.title || '', 18, 28);
      cx.fillStyle = 'rgba(255,255,255,.35)'; [0, 1, 2].forEach(i => { cx.beginPath(); cx.arc(W - 24 - i * 22, 27, 6, 0, 7); cx.fill(); });
      const ls = S.lines || [], n = Math.max(4, ls.length), fs = Math.min(36, Math.floor((H - 80) / (n * 1.42))); cx.font = `700 ${fs}px "Courier New",monospace`; cx.textBaseline = 'top';
      ls.forEach((l, i) => { const m = /^#([rgybwm]) /.exec(l), c = m ? TOK[m[1]] : '#cbd5e1', t = m ? l.slice(3) : l; cx.fillStyle = c; cx.fillText(t, 20, 74 + i * fs * 1.42); });
      if (S.bar2) { cx.fillStyle = '#1e293b'; cx.fillRect(18, H - 34, W - 36, 14); cx.fillStyle = S.bar2c || '#22c55e'; cx.fillRect(18, H - 34, (W - 36) * S.bar2, 14); }
    }
    S.tex.needsUpdate = true;
  }
  function screenMesh(w, h, o) {
    o = o || {}; const phone = o.kind === 'phone', cw = phone ? 320 : 640, ch = phone ? 560 : Math.round(640 * h / w);
    const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch; const tex = new T.CanvasTexture(cv); tex.anisotropy = 4; if (T.sRGBEncoding) tex.encoding = T.sRGBEncoding;
    const S = { cv, cx: cv.getContext('2d'), tex, lines: o.txt || [], title: o.title || '', kind: o.kind, theme: o.theme, qr: o.qr, seed: o.seed, timer: o.timer };
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tex })); m.userData.screen = S; drawScreen(S); return { mesh: m, S };
  }

  /* ------------------------------------------------------------------ PROP LIBRARY ------------------------------------------------------------------ */
  /* every builder gets (o, ctx) and returns { g:group, top:heightForLabels, leds:[{mesh,on,off}], screen:S, door:pivot, ... } */
  const PROPS = {};
  SIM.prop = (name, fn) => { PROPS[name] = fn; };
  const SKIN = ['#f2c9a0', '#e0ac7e', '#c68a5e', '#8d5a3b', '#f5d5b5'];
  const led = (c, x, y, z, r) => { const m = SP(r || .05, c, { emissive: col(c), emissiveIntensity: 1.6, roughness: .3 }); m.castShadow = false; return put(m, x, y, z); };

  PROPS.table = o => { const g = new T.Group(), w = o.w || 3, d = o.d || 1.6, c = o.c || '#a16207'; g.add(put(B(w, .12, d, c), 0, .82, 0)); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => g.add(put(B(.12, .8, .12, '#475569'), a * (w / 2 - .12), .4, b * (d / 2 - .12)))); return { g, top: 1.0 }; };
  PROPS.desk = o => { const r = PROPS.table(Object.assign({ w: 3.4, d: 1.7, c: o.c || '#b9824f' }, o)); r.g.add(put(B(.9, .5, 1.3, '#8a5a2b'), 1.2, .5, 0)); r.top = 1.0; return r; };
  PROPS.chair = o => { const g = new T.Group(), c = o.c || '#334155'; g.add(put(RB(.8, .14, .8, .05, c), 0, .55, 0)); g.add(put(RB(.8, .9, .12, .05, c), 0, 1.05, -.38)); g.add(put(CY(.07, .07, .5, '#94a3b8'), 0, .28, 0)); g.add(put(CY(.4, .4, .06, '#1f2937'), 0, .05, 0)); return { g, top: 1.5 }; };
  PROPS.plant = o => { const g = new T.Group(); g.add(put(CY(.35, .28, .55, '#92400e'), 0, .28, 0)); [0, 1, 2, 3, 4, 5].forEach(i => { const l = SP(.34, i % 2 ? '#16a34a' : '#22c55e'); l.scale.set(1, 1.5, 1); put(l, Math.cos(i) * .28, .95 + (i % 3) * .2, Math.sin(i) * .28); g.add(l); }); return { g, top: 1.9 }; };
  PROPS.box = o => { const g = new T.Group(), w = o.w || 1.2, h = o.h || 1, d = o.d || 1.2; const m = B(w, h, d, o.c || '#64748b'); g.add(put(m, 0, h / 2, 0)); return { g, top: h + .15, main: m }; };
  PROPS.cyl = o => { const g = new T.Group(), r = o.r0 || .6, h = o.h || 1; const m = CY(r, r, h, o.c || '#64748b'); g.add(put(m, 0, h / 2, 0)); return { g, top: h + .15, main: m }; };

  PROPS.pc = o => {   /* desk + monitor + keyboard; the monitor screen shows o.txt */
    const g = new T.Group(); const t = PROPS.desk(o); g.add(t.g);
    const mw = o.mw || 1.7, mh = mw * .6, scr = screenMesh(mw - .12, mh - .12, { txt: o.txt, title: o.stitle || o.label || '', theme: o.theme });
    const mon = new T.Group(); mon.add(RB(mw, mh, .1, .06, '#111827')); scr.mesh.position.z = .09; mon.add(scr.mesh); mon.position.set(-.2, .92 + mh / 2 + .22, -.35); g.add(mon);
    g.add(put(B(.14, .22, .12, '#334155'), -.2, 1.0, -.35)); g.add(put(B(.55, .06, .3, '#475569'), -.2, .9, -.35));
    g.add(put(B(.9, .04, .32, '#1f2937'), -.2, .87, .35)); g.add(put(B(.18, .05, .28, '#e5e7eb'), .5, .87, .35));
    return { g, top: .92 + mh + .5, screen: scr.S };
  };
  PROPS.monitor = o => {   /* freestanding / wall display */
    const g = new T.Group(), w = o.w || 2.6, h = w * .58, scr = screenMesh(w - .14, h - .14, { txt: o.txt, title: o.stitle || o.label || '', theme: o.theme });
    const fr = RB(w, h, .14, .07, '#0f172a'); fr.position.y = o.y0 == null ? 1.4 + h / 2 : o.y0 + h / 2; g.add(fr); scr.mesh.position.set(0, fr.position.y, .115); g.add(scr.mesh);
    if (!o.wall) { g.add(put(B(.12, 1.4, .12, '#334155'), 0, .7, -.05)); g.add(put(CY(.5, .55, .08, '#1f2937'), 0, .04, -.05)); }
    return { g, top: fr.position.y + h / 2 + .25, screen: scr.S };
  };
  PROPS.wall = PROPS.videowall = o => { const w = o.w || 6, h = o.h || 2.8, g = new T.Group(); const scr = screenMesh(w - .2, h - .2, { txt: o.txt, title: o.stitle || o.label || '', theme: o.theme }); const fr = RB(w, h, .2, .08, '#0b1220'); fr.position.y = (o.y0 || 1.2) + h / 2; g.add(fr); scr.mesh.position.set(0, fr.position.y, .145); g.add(scr.mesh); return { g, top: fr.position.y + h / 2 + .25, screen: scr.S }; };
  PROPS.rack = o => {
    const g = new T.Group(), leds = [], c = o.c || '#1f2937'; g.add(put(B(1.2, 3.3, 1.1, c, { metalness: .4, roughness: .45 }), 0, 1.65, 0));
    for (let i = 0; i < 7; i++) { const y = .45 + i * .43; g.add(put(B(1.04, .3, .06, i % 3 === 0 ? '#334155' : '#0f172a'), 0, y, .56)); [0, 1, 2].forEach(k => { const L = led(k === 0 ? '#22c55e' : (k === 1 ? '#38bdf8' : '#f59e0b'), -.38 + k * .12, y, .6, .03); g.add(L); leds.push({ mesh: L, on: k === 0 ? '#22c55e' : (k === 1 ? '#38bdf8' : '#f59e0b'), off: '#14532d', blink: i * 3 + k }); }); g.add(put(B(.5, .04, .04, '#64748b'), .2, y, .6)); }
    return { g, top: 3.7, leds };
  };
  PROPS.server = o => { const g = new T.Group(), c = o.c || '#1f2937', m = B(.9, 1.9, 1.1, c, { metalness: .35, roughness: .45 }); g.add(put(m, 0, .95, 0)); const L = led('#22c55e', .25, 1.6, .56, .05); g.add(L); for (let i = 0; i < 4; i++) g.add(put(B(.7, .06, .04, '#475569'), 0, .5 + i * .22, .56)); return { g, top: 2.3, leds: [{ mesh: L, on: '#22c55e', off: '#14532d', blink: 1 }], main: m }; };
  PROPS.db = o => { const g = new T.Group(), c = o.c || '#2563eb'; for (let i = 0; i < 3; i++) g.add(put(CY(.8, .8, .5, c, { metalness: .3, roughness: .4 }), 0, .3 + i * .56, 0)); g.add(put(CY(.82, .82, .05, '#93c5fd'), 0, 1.62, 0)); return { g, top: 2.0, main: g.children[0] }; };
  PROPS.router = o => { const g = new T.Group(), leds = []; const m = RB(1.5, .28, .9, .08, o.c || '#e2e8f0'); g.add(put(m, 0, .3, 0)); [-.55, .55].forEach(x => g.add(put(CY(.04, .04, .9, '#1f2937'), x, .85, -.25))); for (let i = 0; i < 4; i++) { const L = led(i < 3 ? '#22c55e' : '#f59e0b', -.45 + i * .2, .33, .46, .035); g.add(L); leds.push({ mesh: L, on: i < 3 ? '#22c55e' : '#f59e0b', off: '#14532d', blink: i }); } return { g, top: 1.5, leds, main: m }; };
  PROPS.switch = o => { const g = new T.Group(), leds = []; g.add(put(B(1.9, .26, .8, o.c || '#0f766e', { metalness: .3 }), 0, .25, 0)); for (let i = 0; i < 8; i++) { g.add(put(B(.12, .1, .05, '#0f172a'), -.7 + i * .2, .27, .41)); const L = led('#22c55e', -.7 + i * .2, .36, .41, .025); g.add(L); leds.push({ mesh: L, on: '#22c55e', off: '#14532d', blink: i }); } return { g, top: .9, leds }; };
  PROPS.fw = o => {   /* firewall: a brick wall with a flame */
    const g = new T.Group(); const c = o.c || '#b91c1c'; for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) g.add(put(B(.62, .3, .5, (r + i) % 2 ? c : '#dc2626'), -.95 + i * .64 + (r % 2 ? .3 : 0), .2 + r * .32, 0));
    const f = new T.Mesh(new T.ConeGeometry(.35, .8, 16), new T.MeshBasicMaterial({ color: '#fb923c' })); f.position.set(0, 1.75, 0); g.add(f); const f2 = new T.Mesh(new T.ConeGeometry(.2, .5, 16), new T.MeshBasicMaterial({ color: '#fde047' })); f2.position.set(0, 1.65, .02); g.add(f2); return { g, top: 2.4, flame: [f, f2], main: g.children[0] };
  };
  PROPS.wifi = o => { const g = new T.Group(); g.add(put(CY(.14, .2, .5, '#334155'), 0, .25, 0)); g.add(put(SP(.3, o.c || '#0ea5e9', { emissive: col(o.c || '#0ea5e9'), emissiveIntensity: .5 }), 0, .8, 0)); const rings = []; [0.55, .85, 1.15].forEach((r, i) => { const m = new T.Mesh(new T.TorusGeometry(r, .035, 8, 40, Math.PI), new T.MeshBasicMaterial({ color: o.c || '#38bdf8', transparent: true, opacity: .8 - i * .15 })); m.position.set(0, .8, 0); m.rotation.z = Math.PI / 2 * 0 + Math.PI / 2 - Math.PI / 2; m.rotation.x = Math.PI / 2; g.add(m); rings.push(m); }); return { g, top: 2.2, rings }; };
  PROPS.cloud = o => { const g = new T.Group(), c = o.c || '#e0f2fe'; [[0, 0, 0, .8], [.7, -.1, 0, .6], [-.7, -.1, 0, .6], [.3, .3, .2, .55], [-.3, .35, .1, .5]].forEach(a => g.add(put(SP(a[3], c, { roughness: .9 }), a[0], 1.4 + a[1], a[2]))); return { g, top: 2.7 }; };
  PROPS.laptop = o => { const g = new T.Group(); g.add(put(B(1.05, .06, .72, '#cbd5e1', { metalness: .5 }), 0, .04, 0)); const lid = new T.Group(); lid.add(put(B(1.05, .7, .05, '#cbd5e1', { metalness: .5 }), 0, .35, 0)); const scr = screenMesh(.95, .6, { txt: o.txt, title: o.stitle || '', theme: o.theme }); scr.mesh.position.set(0, .35, .03); lid.add(scr.mesh); lid.position.set(0, .07, -.34); lid.rotation.x = -.28; g.add(lid); return { g, top: 1.15, screen: scr.S }; };
  PROPS.phone = o => {   /* the phone: its screen is drawn with the big code (and a QR code) so students can read it */
    const g = new T.Group(), sc = o.s || 1; const body = RB(.62, 1.15, .07, .09, '#0f172a'); body.position.y = .62; g.add(body);
    const scr = screenMesh(.54, .98, { kind: 'phone', txt: o.txt, title: o.stitle || 'Authenticator', qr: o.qr, seed: o.seed, timer: o.timer !== false, theme: o.theme }); scr.mesh.position.set(0, .62, .068); g.add(scr.mesh);
    g.add(put(B(.04, .96, .04, '#475569'), .34, .62, -.02)); const st = CY(.05, .05, .02, '#0f172a'); g.add(put(st, 0, 0, 0)); g.rotation.x = -.22; const w = new T.Group(); w.add(g); g.position.y = .05; w.add(put(B(.5, .06, .4, '#94a3b8'), 0, .03, .1)); g.position.z = .12; return { g: w, top: 1.75, screen: scr.S };
  };
  PROPS.tablet = o => { const g = new T.Group(); const body = RB(.95, .66, .06, .07, '#0f172a'); const scr = screenMesh(.86, .56, { txt: o.txt, title: o.stitle || '', theme: o.theme }); scr.mesh.position.z = .06; const t = new T.Group(); t.add(body); t.add(scr.mesh); t.position.y = .5; t.rotation.x = -.35; g.add(t); g.add(put(B(.5, .06, .3, '#94a3b8'), 0, .03, .1)); return { g, top: 1.2, screen: scr.S }; };
  PROPS.printer = o => { const g = new T.Group(), m = RB(1.25, .6, .9, .08, o.c || '#f1f5f9'); g.add(put(m, 0, .5, 0)); g.add(put(B(.9, .04, .5, '#fff'), 0, .85, 0)); g.add(put(B(.7, .06, .08, '#0f172a'), 0, .5, .46)); g.add(put(led('#22c55e', .5, .62, .46, .035), 0, 0, 0)); return { g, top: 1.3, main: m }; };
  PROPS.camera = o => { const g = new T.Group(); g.add(put(CY(.05, .05, .6, '#475569'), 0, 1.7, 0)); const h = new T.Group(); h.add(put(CY(.2, .2, .7, '#e5e7eb'), 0, 0, 0)); h.children[0].rotation.x = Math.PI / 2; h.add(put(CY(.14, .14, .05, '#0f172a'), 0, 0, .36)); h.children[1].rotation.x = Math.PI / 2; const L = led('#ef4444', .12, .16, .3, .04); h.add(L); h.position.set(0, 2.05, .2); h.rotation.x = .3; g.add(h); return { g, top: 2.7, leds: [{ mesh: L, on: '#ef4444', off: '#450a0a', blink: 2 }] }; };
  PROPS.reader = o => { const g = new T.Group(); g.add(put(RB(.45, .75, .12, .06, '#1f2937'), 0, 1.3, 0)); const L = led('#ef4444', 0, 1.55, .08, .06); g.add(L); g.add(put(B(.28, .22, .03, '#38bdf8', { emissive: col('#0369a1'), emissiveIntensity: .8 }), 0, 1.25, .07)); g.add(put(B(.06, .5, .06, '#475569'), 0, .6, 0)); return { g, top: 1.95, leds: [{ mesh: L, on: '#ef4444', off: '#ef4444', blink: 0, name: 'lock' }] }; };
  PROPS.door = o => {   /* door frame + a door that can open; the lock light turns green when it is unlocked */
    const g = new T.Group(), w = o.w || 1.8, h = 3.1; g.add(put(B(.2, h + .2, .3, '#475569'), -w / 2 - .1, (h + .2) / 2, 0)); g.add(put(B(.2, h + .2, .3, '#475569'), w / 2 + .1, (h + .2) / 2, 0)); g.add(put(B(w + .4, .2, .3, '#475569'), 0, h + .1, 0));
    const piv = new T.Group(); piv.position.set(-w / 2, 0, 0); const slab = B(w, h, .14, o.c || '#8b5e3c'); slab.position.set(w / 2, h / 2, 0); piv.add(slab); piv.add(put(CY(.06, .06, .3, '#e5e7eb'), w - .2, h * .5, .12)); piv.children[1].rotation.x = Math.PI / 2; g.add(piv);
    const L = led('#ef4444', w / 2 + .45, 2.1, .1, .07); g.add(L); g.add(put(RB(.28, .55, .08, .04, '#111827'), w / 2 + .45, 1.8, .06));
    return { g, top: h + .55, door: piv, leds: [{ mesh: L, on: '#ef4444', off: '#ef4444', blink: 0, name: 'lock' }], doorW: w, main: slab };
  };
  PROPS.card = o => { const g = new T.Group(), m = RB(.85, .54, .04, .05, o.c || '#2563eb'); m.rotation.x = -Math.PI / 2; g.add(put(m, 0, .35, 0)); g.add(put(B(.18, .13, .02, '#fde047', { metalness: .6 }), -.22, .38, .05 * 0 + .0)); g.children[1].rotation.x = -Math.PI / 2; g.children[1].position.set(-.25, .39, -.02); return { g, top: .9, main: m }; };
  PROPS.person = o => {
    const g = new T.Group(), R = rnd((o.id || 'p').split('').reduce((a, c) => a + c.charCodeAt(0), 3)), skin = o.skin || SKIN[Math.floor(R() * SKIN.length)], cloth = o.c || '#2563eb', st = o.style || 'suit';
    const hijab = st === 'hijab', ghutra = st === 'ghutra', hood = st === 'hood', coat = st === 'coat', nurse = st === 'nurse';
    const bodyC = coat ? '#f8fafc' : (nurse ? '#14b8a6' : cloth), legC = hood ? '#1f2937' : '#1e293b';
    const parts = new T.Group(); g.add(parts);
    [-.17, .17].forEach(x => parts.add(put(B(.24, .85, .26, legC), x, .43, 0))); parts.add(put(RB(.78, 1.0, .46, .16, bodyC), 0, 1.35, 0));
    if (st === 'suit') { parts.add(put(B(.12, .55, .04, '#fff'), 0, 1.5, .24)); parts.add(put(B(.07, .45, .05, '#b91c1c'), 0, 1.48, .26)); }
    [-.5, .5].forEach(x => { const a = CY(.1, .09, .8, bodyC); a.position.set(x, 1.35, 0); a.rotation.z = x < 0 ? .1 : -.1; parts.add(a); parts.add(put(SP(.1, skin), x * 1.06, .92, 0)); });
    const head = new T.Group(); head.position.y = 2.1; head.add(SP(.32, skin)); [-.11, .11].forEach(x => head.add(put(SP(.04, '#111827'), x, .04, .29)));
    const hc = o.hair || '#1f2937';
    if (hijab) { const h = SP(.37, o.hc || '#7c3aed'); h.scale.set(1, 1.08, 1); h.position.set(0, -.03, -.03); head.add(h); head.add(put(SP(.24, skin), 0, .02, .17)); [-.11, .11].forEach(x => head.add(put(SP(.035, '#111827'), x, .04, .31))); }
    else if (ghutra) { const h = SP(.36, '#f8fafc'); h.scale.set(1, .85, 1); h.position.set(0, .1, -.02); head.add(h); head.add(put(CY(.37, .37, .05, '#111827'), 0, .27, 0)); head.add(put(B(.62, .5, .2, '#f8fafc'), 0, -.15, -.2)); }
    else if (hood) { const h = SP(.4, '#111827'); h.scale.set(1, 1.05, 1.05); h.position.set(0, .0, -.06); head.add(h); head.add(put(SP(.22, '#020617'), 0, 0, .2)); head.add(put(SP(.05, '#ef4444', { emissive: col('#ef4444'), emissiveIntensity: 1 }), -.09, .03, .34)); head.add(put(SP(.05, '#ef4444', { emissive: col('#ef4444'), emissiveIntensity: 1 }), .09, .03, .34)); }
    else { const h = SP(.34, hc); h.scale.set(1, .7, 1); h.position.set(0, .13, -.04); head.add(h); }
    if (o.hat) { head.add(put(CY(.5, .5, .06, o.hat), 0, .3, 0)); head.add(put(CY(.3, .34, .3, o.hat), 0, .46, 0)); }
    parts.add(head);
    if (o.badge !== false && (coat || nurse)) parts.add(put(B(.18, .12, .02, '#ef4444'), .2, 1.7, .24));
    return { g, top: 3.0, idle: parts, main: parts };
  };
  PROPS.bed = o => { const g = new T.Group(); g.add(put(B(1.5, .3, 2.6, '#94a3b8'), 0, .45, 0)); g.add(put(B(1.4, .22, 2.4, '#f8fafc'), 0, .72, 0)); g.add(put(RB(1.1, .15, .6, .07, '#bae6fd'), 0, .88, -.8)); g.add(put(B(1.5, .7, .1, '#64748b'), 0, .95, -1.3)); return { g, top: 1.7 }; };
  PROPS.pump = o => {   /* infusion pump on a stand */
    const g = new T.Group(); g.add(put(CY(.04, .04, 2.6, '#cbd5e1'), 0, 1.3, 0)); g.add(put(CY(.5, .5, .05, '#475569'), 0, .03, 0)); const body = RB(.8, .9, .45, .08, o.c || '#e2e8f0'); g.add(put(body, 0, 1.6, .1));
    const scr = screenMesh(.62, .34, { txt: o.txt || ['#y OS: 2009', '#r No updates'], title: 'PUMP', theme: { bar: '#7f1d1d', bg: '#1c0a0a' } }); scr.mesh.position.set(0, 1.78, .375); g.add(scr.mesh);
    const bag = RB(.3, .5, .1, .06, '#bae6fd', { transparent: true, opacity: .85 }); g.add(put(bag, 0, 2.55, 0)); const L = led('#22c55e', .28, 1.4, .34, .04); g.add(L);
    return { g, top: 3.0, screen: scr.S, leds: [{ mesh: L, on: '#22c55e', off: '#14532d', blink: 3 }], main: body };
  };
  PROPS.cabinet = o => { const g = new T.Group(); g.add(put(B(1.3, 1.9, .8, o.c || '#64748b'), 0, .95, 0)); for (let i = 0; i < 3; i++) { g.add(put(B(1.1, .5, .04, '#94a3b8'), 0, .35 + i * .6, .42)); g.add(put(B(.3, .05, .05, '#e5e7eb'), 0, .42 + i * .6, .46)); } return { g, top: 2.3 }; };
  PROPS.safe = o => { const g = new T.Group(); g.add(put(B(1.5, 1.7, 1.1, '#334155', { metalness: .6, roughness: .35 }), 0, .85, 0)); g.add(put(CY(.3, .3, .1, '#fbbf24', { metalness: .8 }), 0, .95, .58)); g.children[1].rotation.x = Math.PI / 2; const L = led('#ef4444', .5, 1.4, .58, .05); g.add(L); return { g, top: 2.1, leds: [{ mesh: L, on: '#ef4444', off: '#ef4444', blink: 0, name: 'lock' }] }; };
  PROPS.sign = o => { const g = new T.Group(); const w = o.w || 3, h = o.h || .9; const t = ctex(512, Math.round(512 * h / w), (cx, W, H) => { cx.fillStyle = o.c || '#0f172a'; rr(cx, 0, 0, W, H, 24); cx.fill(); cx.strokeStyle = o.bd || '#38bdf8'; cx.lineWidth = 8; rr(cx, 4, 4, W - 8, H - 8, 22); cx.stroke(); cx.fillStyle = '#fff'; let fs = Math.round(H * .46); cx.font = `800 ${fs}px system-ui,sans-serif`; const tt = o.txt0 || o.label || ''; while (fs > 12 && cx.measureText(tt).width > W - 44) { fs -= 2; cx.font = `800 ${fs}px system-ui,sans-serif`; } cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(o.txt0 || o.label || '', W / 2, H / 2 + 3); });
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, transparent: true })); m.position.y = o.y0 || 3; g.add(m); return { g, top: (o.y0 || 3) + h / 2 + .1, nolabel: true, main: m }; };
  PROPS.doc = o => { const g = new T.Group(), w = o.w || .9, h = o.h || 1.2; const TW = o.txt ? 512 : 256; const t = ctex(TW, Math.round(TW * h / w), (cx, W, H) => { cx.fillStyle = '#fff'; cx.fillRect(0, 0, W, H); cx.fillStyle = o.hc || '#2563eb'; cx.fillRect(0, 0, W, o.txt ? 14 : 34);
      if (o.txt) { /* readable text on the paper: lines split by \n, first line bold; font auto-fits */
        const raw = String(o.txt).split('\n'); let fs = Math.round(W / 11), lines, lh;
        for (; fs >= 14; fs -= 2) { lines = []; raw.forEach((ln, k) => { cx.font = (k === 0 ? '800 ' : '600 ') + fs + 'px system-ui,sans-serif'; let cur = ''; ln.split(' ').forEach(wd => { const tt = cur ? cur + ' ' + wd : wd; if (cx.measureText(tt).width > W - 40 && cur) { lines.push([cur, k]); cur = wd; } else cur = tt; }); lines.push([cur, k]); }); lh = fs * 1.28; if (lines.length * lh < H - 50) break; }
        cx.textBaseline = 'top'; cx.textAlign = 'left'; lines.forEach(([tt, k], i) => { cx.font = (k === 0 ? '800 ' : '600 ') + fs + 'px system-ui,sans-serif'; cx.fillStyle = k === 0 ? (o.hc || '#1d4ed8') : '#111827'; cx.fillText(tt, 20, 30 + i * lh); });
      } else { cx.fillStyle = '#94a3b8'; for (let i = 0; i < 9; i++) cx.fillRect(18, 56 + i * 24, (i % 3 === 2 ? .5 : .9) * (W - 36), 8); }
      if (o.icon) { cx.font = '60px serif'; cx.fillText(o.icon, W - 78, H - 18); } });
    const m = new T.Mesh(new T.BoxGeometry(w, h, .04), [MAT('#e5e7eb'), MAT('#e5e7eb'), MAT('#e5e7eb'), MAT('#e5e7eb'), new T.MeshStandardMaterial({ map: t, roughness: .8 }), MAT('#e5e7eb')]); m.castShadow = true; m.position.y = o.y0 == null ? h / 2 + .05 : o.y0; if (o.flat) { m.rotation.x = -Math.PI / 2; m.position.y = .06; } g.add(m); return { g, top: h + .3, main: m }; };
  PROPS.letter = o => PROPS.doc(Object.assign({ w: 1.5, h: 2, hc: '#0f766e', icon: '✍️' }, o));
  PROPS.folder = o => { const g = new T.Group(); g.add(put(B(1.1, .12, .8, o.c || '#f59e0b'), 0, .08, 0)); g.add(put(B(.5, .1, .14, o.c || '#f59e0b'), -.3, .16, -.4)); return { g, top: .6, main: g.children[0] }; };
  PROPS.shield = o => { const g = new T.Group(); const s = new T.Shape(); s.moveTo(0, .9); s.lineTo(.7, .65); s.lineTo(.7, .1); s.quadraticCurveTo(.7, -.5, 0, -.8); s.quadraticCurveTo(-.7, -.5, -.7, .1); s.lineTo(-.7, .65); s.closePath(); const m = mesh(new T.ExtrudeGeometry(s, { depth: .15, bevelEnabled: true, bevelSize: .04, bevelThickness: .04, bevelSegments: 2 }), MAT(o.c || '#16a34a', { metalness: .3 })); m.position.set(0, 1.2, 0); g.add(m); return { g, top: 2.4, main: m }; };
  PROPS.lock = o => { const g = new T.Group(); g.add(put(B(.7, .55, .3, o.c || '#fbbf24', { metalness: .6, roughness: .35 }), 0, .45, 0)); const sh = new T.Mesh(new T.TorusGeometry(.22, .06, 10, 24, Math.PI), MAT('#cbd5e1', { metalness: .8 })); sh.position.set(0, .72, 0); g.add(sh); return { g, top: 1.3, main: g.children[0] }; };
  PROPS.bug = o => { const g = new T.Group(); const b = SP(.4, o.c || '#dc2626', { emissive: col('#7f1d1d'), emissiveIntensity: .6 }); b.position.y = .6; b.scale.set(1.2, 1, 1.4); g.add(b); for (let i = 0; i < 6; i++) { const l = CY(.03, .03, .7, '#7f1d1d'); l.position.set(i % 2 ? .5 : -.5, .45, -.4 + Math.floor(i / 2) * .4); l.rotation.z = i % 2 ? -1 : 1; g.add(l); } g.add(put(SP(.07, '#fde047', { emissive: col('#fde047'), emissiveIntensity: 1 }), -.15, .8, .5)); g.add(put(SP(.07, '#fde047', { emissive: col('#fde047'), emissiveIntensity: 1 }), .15, .8, .5)); return { g, top: 1.5, idle: g, main: b }; };
  PROPS.board = o => { const g = new T.Group(), w = o.w || 3.4, h = o.h || 2; const scr = screenMesh(w - .1, h - .1, { txt: o.txt, title: o.stitle || o.label || '', theme: o.theme || { bg: '#0f1a2b', bar: '#0f766e' } }); const fr = B(w, h, .1, '#94a3b8'); fr.position.y = 1.2 + h / 2; g.add(fr); scr.mesh.position.set(0, fr.position.y, .07); g.add(scr.mesh); g.add(put(B(.08, 1.2, .08, '#64748b'), -w / 2 + .2, .6, -.05)); g.add(put(B(.08, 1.2, .08, '#64748b'), w / 2 - .2, .6, -.05)); return { g, top: 1.2 + h + .25, screen: scr.S }; };
  PROPS.tunnel = o => { const g = new T.Group(); return { g, top: 1, tunnel: true }; };   /* drawn by links with t:'tunnel' */
  PROPS.building = o => { const g = new T.Group(), w = o.w || 3, h = o.h || 3.4; g.add(put(B(w, h, w * .8, o.c || '#e2e8f0'), 0, h / 2, 0)); for (let r = 0; r < Math.floor(h / .9); r++) for (let i = 0; i < 3; i++) g.add(put(B(.5, .45, .05, '#38bdf8', { emissive: col('#0c4a6e'), emissiveIntensity: .5 }), -w / 3 + i * (w / 3), .8 + r * .85, w * .4 + .03)); g.add(put(B(w + .3, .2, w * .8 + .3, '#94a3b8'), 0, h + .1, 0)); return { g, top: h + .6 }; };
  PROPS.bank = o => { const g = new T.Group(), w = o.w || 3.6; g.add(put(B(w, .3, 2.2, '#cbd5e1'), 0, .15, 0)); for (let i = 0; i < 5; i++) g.add(put(CY(.16, .16, 2, '#f8fafc'), -w / 2 + .4 + i * (w - .8) / 4, 1.3, .6)); const roof = new T.Mesh(new T.ConeGeometry(w * .62, .9, 4), MAT('#94a3b8')); roof.rotation.y = Math.PI / 4; roof.scale.z = .6; roof.position.set(0, 2.75, .2); roof.castShadow = true; g.add(roof); g.add(put(B(w - .4, 1.9, 1.4, '#e2e8f0'), 0, 1.25, -.35)); return { g, top: 3.6 }; };
  PROPS.home = o => { const g = new T.Group(); g.add(put(B(2.2, 1.4, 1.8, o.c || '#fde68a'), 0, .7, 0)); const roof = new T.Mesh(new T.ConeGeometry(1.8, .95, 4), MAT('#b45309')); roof.rotation.y = Math.PI / 4; roof.position.y = 1.85; roof.castShadow = true; g.add(roof); g.add(put(B(.5, .8, .05, '#78350f'), 0, .4, .93)); g.add(put(B(.45, .4, .05, '#7dd3fc', { emissive: col('#075985'), emissiveIntensity: .4 }), .65, .9, .93)); return { g, top: 2.6 }; };
  PROPS.globe = o => { const g = new T.Group(); const s = SP(.9, o.c || '#2563eb', { roughness: .5 }); s.position.y = 1.4; g.add(s); [0, 1, 2].forEach(i => { const r = new T.Mesh(new T.TorusGeometry(.92, .015, 6, 48), new T.MeshBasicMaterial({ color: '#93c5fd' })); r.position.y = 1.4; r.rotation.set(i * 1.05, i * .6, 0); g.add(r); }); g.add(put(CY(.1, .3, .5, '#475569'), 0, .25, 0)); return { g, top: 2.7, spin: s }; };
  PROPS.cone = o => { const g = new T.Group(); const c = new T.Mesh(new T.ConeGeometry(.45, 1, 20), MAT(o.c || '#f97316')); c.position.y = .5; c.castShadow = true; g.add(c); return { g, top: 1.3, main: c }; };
  PROPS.pad = o => { const g = new T.Group(); const m = CY(o.r0 || .9, o.r0 || .9, .08, o.c || '#334155'); m.position.y = .05; g.add(m); return { g, top: .5, main: m }; };
  PROPS.hat = o => { const g = new T.Group(), c = o.c || '#f8fafc'; g.add(put(CY(.2, .2, .1, '#475569'), 0, .05, 0)); g.add(put(CY(.2, .2, .5, '#475569'), 0, .35, 0)); g.add(put(CY(.8, .8, .08, c), 0, .8, 0)); g.add(put(CY(.45, .5, .55, c), 0, 1.15, 0)); g.add(put(CY(.5, .5, .1, '#111827'), 0, 1.0, 0)); return { g, top: 1.9, main: g.children[2] }; };
  PROPS.tower = o => PROPS.server(o);
  PROPS.gate = o => { const g = new T.Group(), w = o.w || 3; g.add(put(B(.25, 2.4, .5, '#475569'), -w / 2, 1.2, 0)); g.add(put(B(.25, 2.4, .5, '#475569'), w / 2, 1.2, 0)); g.add(put(B(w, .22, .5, '#475569'), 0, 2.4, 0)); const bar = B(w - .3, .12, .12, '#f59e0b'); bar.position.y = 1.0; g.add(bar); const L = led('#ef4444', w / 2, 2.0, .3, .08); g.add(L); return { g, top: 3, leds: [{ mesh: L, on: '#ef4444', off: '#ef4444', blink: 0, name: 'lock' }], gateBar: bar, gateW: w }; };

  /* ------------------------------------------------------------------ the scene runtime ------------------------------------------------------------------ */
  function createStage(host, scene, api) {
    const W0 = Math.max(260, host.clientWidth), H0 = Math.max(220, host.clientHeight);
    const renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); renderer.setSize(W0, H0, false);
    if (T.sRGBEncoding) renderer.outputEncoding = T.sRGBEncoding; renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
    const night = !(scene.env && scene.env.light);   /* every room is dark (dark grey-blue, not pure black) with a grid floor */
    host.insertBefore(renderer.domElement, host.firstChild);
    const sc = new T.Scene(); sc.background = col(night ? '#0b101a' : '#0e1e38'); sc.fog = new T.Fog(night ? '#0b101a' : '#0e1e38', 38, 80);
    const cam = new T.PerspectiveCamera(36, W0 / H0, .5, 200);
    sc.add(new T.HemisphereLight(night ? '#9bb4ff' : '#ffffff', night ? '#2a3550' : '#8b97a8', night ? .8 : .88));
    const sun = new T.DirectionalLight(night ? '#a5b4fc' : '#fff7e8', night ? .55 : .85); sun.position.set(9, 18, 12); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 16, bottom: -16, near: 1, far: 60 }); sun.shadow.bias = -.0006; sc.add(sun);
    const fill = new T.PointLight(night ? '#38bdf8' : '#ffffff', night ? .55 : .3, 60); fill.position.set(-8, 6, 8); sc.add(fill);

    const E = Object.assign({ floor: '#d9dee7', wall: '#c9d3e3', pat: 'tile', win: false, night: false, wz: -6.6 }, scene.env || {});
    if (night) {   /* dark palette: keep the hue of the scene's colours but make them dark; the floor always has grid lines */
      const dk = (c, l, sMin) => { const k = col(c), h = {}; k.getHSL(h); k.setHSL(h.h, Math.max(Math.min(h.s, .5), sMin), l); return '#' + k.getHexString(); };
      E.floor = dk(E.floor, .105, .22); E.wall = dk(E.wall, .15, .28); E.pat = 'grid';
    }
    { /* the room is as big as the objects need: x from the leftmost to the rightmost prop, z from the back wall to the front prop */
      let x0 = 1e9, x1 = -1e9, z1 = -1e9; (scene.props || []).forEach(p => { x0 = Math.min(x0, p.x || 0); x1 = Math.max(x1, p.x || 0); z1 = Math.max(z1, p.z || 0); });
      if (x0 > x1) { x0 = -6; x1 = 6; z1 = 3; }
      E.w = Math.max(13, (x1 - x0) + 3.6); E.cx = (x0 + x1) / 2; E.d = Math.max(9, z1 - E.wz + 2.5); E.cz = E.wz + E.d / 2;
    }
    /* floor */
    const ftex = ctex(512, 512, (cx, W, H) => {
      const base = col(E.floor); cx.fillStyle = '#' + base.getHexString(); cx.fillRect(0, 0, W, H); const r = rnd(5);
      if (E.pat === 'carpet') { for (let i = 0; i < 4000; i++) { cx.fillStyle = `rgba(${r() > .5 ? 255 : 0},${r() > .5 ? 255 : 0},${r() > .5 ? 255 : 0},.035)`; cx.fillRect(r() * W, r() * H, 3, 3); } }
      else if (E.pat === 'wood') { for (let i = 0; i < 8; i++) { cx.fillStyle = `rgba(0,0,0,${.03 + r() * .06})`; cx.fillRect(0, i * 64, W, 64); cx.fillStyle = 'rgba(0,0,0,.25)'; cx.fillRect(0, i * 64, W, 2); } }
      else if (E.pat === 'dark' || E.pat === 'grid') { cx.strokeStyle = 'rgba(120,170,255,.12)'; cx.lineWidth = 2; for (let i = 0; i <= 8; i++) { cx.beginPath(); cx.moveTo(i * 64, 0); cx.lineTo(i * 64, H); cx.moveTo(0, i * 64); cx.lineTo(W, i * 64); cx.stroke(); } cx.strokeStyle = 'rgba(130,185,255,.42)'; cx.lineWidth = 4; for (let i = 0; i <= 4; i++) { cx.beginPath(); cx.moveTo(i * 128, 0); cx.lineTo(i * 128, H); cx.moveTo(0, i * 128); cx.lineTo(W, i * 128); cx.stroke(); } }
      else { cx.strokeStyle = 'rgba(0,0,0,.14)'; cx.lineWidth = 3; for (let i = 0; i <= 4; i++) { cx.beginPath(); cx.moveTo(i * 128, 0); cx.lineTo(i * 128, H); cx.moveTo(0, i * 128); cx.lineTo(W, i * 128); cx.stroke(); } for (let i = 0; i < 16; i++) { cx.fillStyle = `rgba(255,255,255,${r() * .07})`; cx.fillRect((i % 4) * 128, Math.floor(i / 4) * 128, 128, 128); } }
    }); ftex.wrapS = ftex.wrapT = T.RepeatWrapping; ftex.repeat.set(E.w / 4, E.d / 4);
    const floor = new T.Mesh(new T.PlaneGeometry(E.w, E.d), new T.MeshStandardMaterial({ map: ftex, roughness: E.pat === 'wood' ? .5 : .8, metalness: .02 })); floor.rotation.x = -Math.PI / 2; floor.position.set(E.cx, 0, E.cz); floor.receiveShadow = true; sc.add(floor);
    const base = new T.Mesh(new T.BoxGeometry(E.w + 1.2, .5, E.d + 1.2), MAT(night ? '#0b1220' : '#94a3b8')); base.position.set(E.cx, -.26, E.cz); base.receiveShadow = true; sc.add(base);
    const wallM = () => new T.MeshStandardMaterial({ color: col(E.wall), roughness: .9 });
    const back = new T.Mesh(new T.PlaneGeometry(E.w, 7), wallM()); back.position.set(E.cx, 3.5, E.wz - .25); back.receiveShadow = true; sc.add(back);
    const left = new T.Mesh(new T.PlaneGeometry(E.d, 7), wallM()); left.rotation.y = Math.PI / 2; left.position.set(E.cx - E.w / 2, 3.5, E.cz); left.receiveShadow = true; sc.add(left);
    sc.add(put(B(E.w, .22, .12, night ? '#1e293b' : '#e2e8f0'), E.cx, .11, E.wz - .19)); sc.add(put(B(.12, .22, E.d, night ? '#1e293b' : '#e2e8f0'), E.cx - E.w / 2 + .06, .11, E.cz));
    sc.add(put(B(E.w, .18, .1, E.accent || (night ? '#0ea5e9' : '#8b0000')), E.cx, 5.2, E.wz - .2));
    if (E.win) { const n = Math.max(2, Math.round(E.w / 7)); for (let i = 0; i < n; i++) { const x = E.cx - E.w / 2 + (i + .5) * E.w / n, z = E.wz - .22; const w = new T.Mesh(new T.PlaneGeometry(3.0, 1.5), new T.MeshBasicMaterial({ color: night ? '#12264a' : '#9bd4ff' })); w.position.set(x, 4.35, z + .03); sc.add(w); sc.add(put(B(3.2, .1, .1, '#e2e8f0'), x, 5.05, z + .05)); sc.add(put(B(3.2, .1, .1, '#e2e8f0'), x, 3.65, z + .05)); sc.add(put(B(.1, 1.5, .1, '#e2e8f0'), x, 4.35, z + .05)); } }

    /* props */
    const objs = {}, order = [], anim = [], tweens = [], packets = [];
    const group = new T.Group(); sc.add(group);
    const R = rnd(11);
    (scene.props || []).forEach(o => {
      const fn = PROPS[o.t]; if (!fn) { console.warn('[cyber-sim] unknown prop type ' + o.t); return; }
      const r = fn(o) || { g: new T.Group() }; const g = r.g; g.position.set(o.x || 0, o.y || 0, o.z || 0); g.rotation.y = (o.r || 0) * Math.PI / 180; g.scale.setScalar(o.s || 1);
      group.add(g);
      const O = { id: o.id, o, g, r, label: o.label, top: r.top || 2, screen: r.screen, leds: r.leds || [], hidden: !!o.hidden, hit: [], locked: !!o.locked, base: new Map(), spr: null, bdg: null, ring: null };
      g.traverse(m => { if (m.isMesh) { O.hit.push(m); m.userData.oid = o.id; if (m.material && m.material.emissive) O.base.set(m, m.material.emissive.clone()); } });
      { /* an invisible box around the object: thin things (a camera on a pole, a gate) are easy to click, and the red hotspot has a centre to aim at */
        const sp0 = g.position.clone(), sr0 = g.rotation.clone(), ss0 = g.scale.clone(); g.position.set(0, 0, 0); g.rotation.set(0, 0, 0); g.scale.set(1, 1, 1); g.updateMatrixWorld(true);
        const bb = new T.Box3().setFromObject(g), sz = new T.Vector3(), ct = new T.Vector3(); bb.getSize(sz); bb.getCenter(ct);
        g.position.copy(sp0); g.rotation.copy(sr0); g.scale.copy(ss0); g.updateMatrixWorld(true);
        if (isFinite(sz.x) && sz.x > 0 && o.pick !== false) { const px = new T.Mesh(new T.BoxGeometry(Math.max(.5, sz.x + .2), Math.max(.5, sz.y + .1), Math.max(.5, sz.z + .2)), new T.MeshBasicMaterial({ visible: false })); px.position.copy(ct); px.userData.oid = o.id; px.userData.proxy = true; g.add(px); O.hit.push(px); O.px = px; }
      }
      if (o.label && !r.nolabel && o.nolabel !== true) { const sp = sprite(o.label, { fs: 40, size: .0085 * (o.ls || 1) }); sp.position.set(0, (r.top || 2) * (o.s || 1) + .15 + (o.ly || 0) * 0, 0); g.add(sp); O.spr = sp; sp.userData.keep = true; sp.userData.oid = o.id; O.hit.push(sp); }
      if (o.id) objs[o.id] = O; order.push(O); if (o.hidden) g.visible = false;
      if (r.door) { O.doorOpen = 0; O.pivot = r.door; }
      if (o.lockedLight === false) O.leds.forEach(l => l.name === 'lock' && (l.on = l.off = '#22c55e'));
      if (o.open) { O.doorOpen = 1; if (O.pivot) O.pivot.rotation.y = -1.7; O.leds.forEach(l => l.name === 'lock' && (l.on = l.off = '#22c55e')); }
      if (o.badge) setBadge(O, o.badge, o.bc);
      if (o.bob || r.idle) anim.push(O);
    });
    /* links: cables and tunnels with moving packets */
    const links = {};
    (scene.links || []).forEach(l => {
      const A = objs[l.a], Bo = objs[l.b]; if (!A || !Bo) return;
      const pa = new T.Vector3(); A.g.getWorldPosition(pa); pa.y += (l.ya == null ? .9 : l.ya); const pb = new T.Vector3(); Bo.g.getWorldPosition(pb); pb.y += (l.yb == null ? .9 : l.yb);
      const mid = pa.clone().lerp(pb, .5); mid.y += l.arc == null ? .9 : l.arc; const curve = new T.CatmullRomCurve3([pa, mid, pb]);
      const tube = new T.Mesh(new T.TubeGeometry(curve, 32, l.t === 'tunnel' ? .38 : .06, 10, false), l.t === 'tunnel' ? new T.MeshStandardMaterial({ color: col(l.c || '#22c55e'), transparent: true, opacity: .32, roughness: .2, emissive: col(l.c || '#22c55e'), emissiveIntensity: .35 }) : MAT(l.c || '#94a3b8'));
      sc.add(tube); const L = { id: l.id, tube, curve, c: l.c || '#38bdf8', pk: [], speed: l.speed || .22 };
      const n = l.pk == null ? 3 : l.pk; for (let i = 0; i < n; i++) { const p = new T.Mesh(new T.SphereGeometry(.11, 12, 10), new T.MeshBasicMaterial({ color: col(l.pc || '#7dd3fc') })); p.userData.t = i / n; sc.add(p); L.pk.push(p); }
      if (l.hidden) { tube.visible = false; L.pk.forEach(p => { p.visible = false; }); }
      if (l.id) links[l.id] = L; packets.push(L);
    });

    function setBadge(O, text, c) {
      if (O.bdg) { O.g.remove(O.bdg); O.bdg.material.map.dispose(); O.bdg = null; }
      if (!text) return;
      const s = sprite(text, { fs: 40, bg: c || '#16a34a', bd: '#ffffff', fg: '#fff', size: .0085 }); s.position.set(0, ((O.r.top || 2) * (O.o.s || 1)) + (O.spr ? .95 : .35), 0); O.g.add(s); O.bdg = s;
    }
    function ringFor(O, c) {
      if (O.ring) { O.g.remove(O.ring); O.ring = null; } if (!c) return;
      const rr0 = new T.Mesh(new T.RingGeometry(.9 * (O.o.rs || 1), 1.1 * (O.o.rs || 1), 40), new T.MeshBasicMaterial({ color: col(c), transparent: true, opacity: .9, side: T.DoubleSide })); rr0.rotation.x = -Math.PI / 2; rr0.position.y = .06; O.g.add(rr0); O.ring = rr0;
    }

    /* camera: orbit around a target; drag = turn, wheel = zoom; focus() glides to an object */
    const C = Object.assign({}, scene.cam || {});
    const box = new T.Box3(); order.forEach(O => { if (!O.hidden || O.o.frame) box.expandByObject(O.g); }); box.expandByObject(floor); box.expandByObject(back);
    const bs = new T.Vector3(); box.getSize(bs); const bc = new T.Vector3(); box.getCenter(bc);
    const orb = { yaw: C.yaw == null ? .14 : C.yaw, pitch: C.pitch == null ? .9 : C.pitch, dist: 0, tx: bc.x, ty: 1.4, tz: bc.z };
    const corners = []; [box.min.x, box.max.x].forEach(x => [0, Math.min(box.max.y, 5)].forEach(y => [box.min.z, box.max.z].forEach(z => corners.push(new T.Vector3(x, y, z)))));
    const home = { tx: orb.tx, ty: orb.ty, tz: orb.tz, k: 1 }; let zoomK = 1; const yaw0 = orb.yaw, pitch0 = orb.pitch; let baseDist = 30;
    function placeCam() {
      orb.dist = baseDist * zoomK; const cp = Math.cos(orb.pitch);
      cam.position.set(orb.tx + Math.sin(orb.yaw) * cp * orb.dist, orb.ty + Math.sin(orb.pitch) * orb.dist, orb.tz + Math.cos(orb.yaw) * cp * orb.dist); cam.lookAt(orb.tx, orb.ty, orb.tz);
    }
    /* frame the whole room: the distance and the target are adjusted until the room's corners just fill the window */
    function fitDist() {
      let d = 30, ty = 1.4, tx = bc.x, tz = bc.z; const keep = { tx: orb.tx, ty: orb.ty, tz: orb.tz, y: orb.yaw, p: orb.pitch }; orb.yaw = yaw0; orb.pitch = pitch0; cam.aspect = host.clientWidth / Math.max(1, host.clientHeight); cam.updateProjectionMatrix();
      for (let it = 0; it < 5; it++) {
        orb.tx = tx; orb.ty = ty; orb.tz = tz; const sd = baseDist; baseDist = d; const z0 = zoomK; zoomK = 1; placeCam(); cam.updateMatrixWorld(); baseDist = sd; zoomK = z0;
        let x0 = 9, x1 = -9, y0 = 9, y1 = -9; corners.forEach(c => { const v = c.clone().project(cam); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); });
        const k = Math.max((x1 - x0) / 2 / .97, (y1 - y0) / 2 / .94); d *= k; ty += ((y0 + y1) / 2) * d * Math.tan(cam.fov * Math.PI / 360) * .9 * (Math.cos(pitch0) > .2 ? 1 : 0.6);
        const cxn = (x0 + x1) / 2; tx += cxn * d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect * Math.cos(yaw0) * .9; tz -= cxn * d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect * Math.sin(yaw0) * .9;
      }
      orb.tx = keep.tx; orb.ty = keep.ty; orb.tz = keep.tz; orb.yaw = keep.y; orb.pitch = keep.p; return { d, tx, ty, tz };
    }
    function reframe() { const f = fitDist(); baseDist = C.dist || f.d; home.tx = f.tx; home.ty = f.ty; home.tz = f.tz; if (!reframe.moved) { orb.tx = f.tx; orb.ty = f.ty; orb.tz = f.tz; } }
    reframe();
    placeCam();
    const tw = (dur, fn, done) => tweens.push({ t0: performance.now(), dur, fn, done });
    function focus(id, zoom) {
      let tx, ty, tz, k; reframe.moved = !!(id && objs[id]);
      if (focus.lbl && focus.lbl.spr) focus.lbl.spr.visible = true; focus.lbl = null;
      { const O = id && objs[id], Q = O && O.o; if (Q && Q.txt && /^(doc|letter|phone|tablet)$/.test(Q.t)) {   /* things the student must READ (papers, phones) are zoomed right in and their name tag steps aside */
          const want = Q.t === 'phone' ? 3.3 : 2.9; if (!(zoom >= want)) zoom = want; if (O.spr) { O.spr.visible = false; focus.lbl = O; } } }
      if (id && objs[id]) { const p = centerOf(objs[id]); tx = p.x; ty = Math.max(.8, p.y); tz = p.z; k = zoom ? 1 / zoom : .8; }
      else { tx = home.tx; ty = home.ty; tz = home.tz; k = 1; }
      const s = { tx: orb.tx, ty: orb.ty, tz: orb.tz, k: zoomK, yaw: orb.yaw, pitch: orb.pitch };
      const goalYaw = id && objs[id] ? Math.max(-.5, Math.min(.5, orb.yaw * .6)) : yaw0, goalPitch = id && objs[id] ? Math.max(.4, orb.pitch) : pitch0;
      tw(850, p => { const e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; orb.tx = s.tx + (tx - s.tx) * e; orb.ty = s.ty + (ty - s.ty) * e; orb.tz = s.tz + (tz - s.tz) * e; zoomK = s.k + (k - s.k) * e; orb.yaw = s.yaw + (goalYaw - s.yaw) * e; orb.pitch = s.pitch + (goalPitch - s.pitch) * e; });
    }

    /* picking */
    const ray = new T.Raycaster(), mouse = new T.Vector2(); let hover = null, selected = null, picker = null, dragSpec = null, drag = null;
    const nameTip = document.createElement('div'); nameTip.className = 'sc-name'; host.appendChild(nameTip);
    const el = renderer.domElement;
    function pointerOid(ev) {
      const r = el.getBoundingClientRect(); mouse.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(mouse, cam);
      const meshes = []; order.forEach(O => { if (O.g.visible && O.o.pick !== false) O.hit.forEach(m => meshes.push(m)); });
      const hits = ray.intersectObjects(meshes, false); if (!hits.length) return null; const real = hits.find(h => !h.object.userData.proxy && !h.object.isSprite) || hits.find(h => h.object.isSprite) || hits[0]; return real.object.userData.oid;   /* a real surface wins over a label, a label over the invisible click box */
    }
    function glowObj(O, on) { if (!O) return; O.base.forEach((e0, m) => { if (m.material && m.material.emissive) { m.material.emissive.copy(on ? col('#2b6cb0') : e0); m.material.emissiveIntensity = on ? .7 : (m.material.userData.ei || m.material.emissiveIntensity); } }); }
    let down = null;
    el.addEventListener('pointerdown', ev => {
      down = { x: ev.clientX, y: ev.clientY, yaw: orb.yaw, pitch: orb.pitch, moved: false, oid: pointerOid(ev) };
      if (dragSpec && down.oid === dragSpec.from) { drag = { oid: down.oid }; down.drag = true; }
      el.setPointerCapture(ev.pointerId);
    });
    el.addEventListener('pointermove', ev => {
      if (down) {
        const dx = ev.clientX - down.x, dy = ev.clientY - down.y; if (Math.abs(dx) + Math.abs(dy) > 5) down.moved = true;
        if (down.drag && down.moved) { const O = objs[drag.oid]; const r = el.getBoundingClientRect(); mouse.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(mouse, cam); const pl = new T.Plane(new T.Vector3(0, 1, 0), -1.3), pt = new T.Vector3(); if (ray.ray.intersectPlane(pl, pt)) { if (!O.home) O.home = O.g.position.clone(); O.g.position.set(pt.x, 1.3, pt.z); } el.style.cursor = 'grabbing'; }
        else if (down.moved) { orb.yaw = Math.max(yaw0 - .7, Math.min(yaw0 + .7, down.yaw - dx * .006)); orb.pitch = Math.max(.25, Math.min(1.2, down.pitch + dy * .005)); }
      } else {
        const id = pointerOid(ev); if (id !== hover) { glowObj(objs[hover], false); hover = id; if (id && (objs[id].label || objs[id].o.hov)) { glowObj(objs[id], true); el.style.cursor = 'pointer'; } else el.style.cursor = 'grab'; }
        const O = hover && objs[hover]; if (O && (O.label)) { nameTip.style.display = 'block'; nameTip.textContent = O.label; const r = el.getBoundingClientRect(); nameTip.style.left = (ev.clientX - r.left) + 'px'; nameTip.style.top = (ev.clientY - r.top - 12) + 'px'; } else nameTip.style.display = 'none';
      }
    });
    el.addEventListener('pointerup', ev => {
      const d = down; down = null; el.style.cursor = 'grab'; if (!d) return;
      if (d.drag) { const O = objs[drag.oid]; let tgt = null; if (O) { O.g.visible = false; tgt = pointerOid(ev); O.g.visible = true; } const spec = dragSpec; drag = null;
        if (d.moved) { if (O && O.home) { const h0 = O.home.clone(); if (tgt === spec.to) { O.home = null; spec.drop(tgt, O); if (!spec.keep) tw(380, p => O.g.position.lerp(h0, p)); } else { O.home = null; tw(260, p => O.g.position.lerp(h0, p)); spec.miss(tgt); } } return; } }
      if (d.moved) return;
      const id = pointerOid(ev); if (picker) picker(id, ev);
    });
    el.addEventListener('wheel', ev => { ev.preventDefault(); zoomK = Math.max(.35, Math.min(1.35, zoomK * (ev.deltaY > 0 ? 1.08 : .92))); }, { passive: false });
    el.style.cursor = 'grab';

    /* hotspot anchor: an invisible element that follows an object on the screen (Cybi's red dot is drawn on it) */
    const anchor = document.createElement('div'); anchor.className = 'sc-anchor'; host.appendChild(anchor); let anchorId = null;
    const centerOf = O => { const p = new T.Vector3(); if (O.px) O.px.getWorldPosition(p); else { O.g.getWorldPosition(p); p.y += Math.max(.5, (O.r.top || 2) * (O.o.s || 1) * .45); } return p; };
    function anchorFor(id) { anchorId = id; place(); return anchor; }
    function place() {
      if (!anchorId || !objs[anchorId]) { anchor.style.visibility = 'hidden'; return; }
      const O = objs[anchorId], p = centerOf(O); p.project(cam);
      anchor.style.left = ((p.x * .5 + .5) * host.clientWidth) + 'px'; anchor.style.top = ((-p.y * .5 + .5) * host.clientHeight) + 'px'; anchor.style.visibility = 'visible';
    }

    /* effects */
    function setLed(O, color, name) { O.leds.forEach(l => { if (name && l.name !== name) return; l.on = l.off = color; l.mesh.material.color.set(color); l.mesh.material.emissive.set(color); }); }
    function fx(f, quick) {
      if (!f) return; if (Array.isArray(f)) { f.forEach(x => fx(x, quick)); return; }
      const O = objs[f.o], L = links[f.o]; const a = f.do;
      if (L) { if (a === 'color') { L.c = f.v; L.tube.material.color.set(f.v); if (L.tube.material.emissive) L.tube.material.emissive.set(f.v); L.pk.forEach(p => p.material.color.set(f.v)); } else if (a === 'hide') { L.tube.visible = false; L.pk.forEach(p => p.visible = false); } else if (a === 'show') { L.tube.visible = true; L.pk.forEach(p => p.visible = true); } return; }
      if (!O) { if (a === 'focus') focus(f.v, f.zoom); return; }
      switch (a) {
        case 'screen': if (O.screen) { O.screen.lines = f.v || []; if (f.title != null) O.screen.title = f.title; if (f.theme) O.screen.theme = f.theme; if (f.qr != null) O.screen.qr = f.qr; if (f.bar2 != null) { O.screen.bar2 = f.bar2; O.screen.bar2c = f.c; } drawScreen(O.screen); } break;
        case 'led': setLed(O, f.v || '#22c55e', f.name); break;
        case 'unlock': setLed(O, '#22c55e', 'lock'); if (O.pivot) { const s = O.pivot.rotation.y; if (quick) O.pivot.rotation.y = -1.7; else tw(900, p => { O.pivot.rotation.y = s + (-1.7 - s) * p; }); } if (O.r.gateBar) { if (quick) O.r.gateBar.position.y = 2.1; else tw(700, p => { O.r.gateBar.position.y = 1 + 1.1 * p; }); } break;
        case 'lock': setLed(O, '#ef4444', 'lock'); if (O.pivot) { const s = O.pivot.rotation.y; if (quick) O.pivot.rotation.y = 0; else tw(700, p => { O.pivot.rotation.y = s * (1 - p); }); } if (O.r.gateBar) O.r.gateBar.position.y = 1; break;
        case 'open': if (O.pivot) { const s = O.pivot.rotation.y; if (quick) O.pivot.rotation.y = -1.7; else tw(900, p => { O.pivot.rotation.y = s + (-1.7 - s) * p; }); } break;
        case 'close': if (O.pivot) { const s = O.pivot.rotation.y; if (quick) O.pivot.rotation.y = 0; else tw(700, p => { O.pivot.rotation.y = s * (1 - p); }); } break;
        case 'color': { const c = col(f.v); (O.r.main ? [O.r.main] : []).forEach(m => m.traverse && m.traverse(x => { if (x.isMesh && x.material && x.material.color && !x.userData.screen) x.material.color.copy(c); })); if (!O.r.main) O.g.traverse(x => { if (x.isMesh && x.material && x.material.color && !x.userData.screen && x.material.type === 'MeshStandardMaterial') x.material.color.lerp(c, .65); }); break; }
        case 'badge': setBadge(O, f.v, f.c); break;
        case 'ring': ringFor(O, f.v); break;
        case 'label': if (O.spr) { O.g.remove(O.spr); } if (f.v) { const sp = sprite(f.v, { fs: 40, size: .0085 }); sp.position.set(0, (O.r.top || 2) * (O.o.s || 1) + .15, 0); O.g.add(sp); O.spr = sp; O.label = f.v; } break;
        case 'hide': if (quick) O.g.visible = false; else tw(350, p => { O.g.scale.setScalar((O.o.s || 1) * (1 - p) + .001); }, () => { O.g.visible = false; O.g.scale.setScalar(O.o.s || 1); }); break;
        case 'show': O.g.visible = true; if (!quick) { O.g.scale.setScalar(.01); tw(450, p => O.g.scale.setScalar((O.o.s || 1) * (.01 + .99 * (1 - Math.pow(1 - p, 3))))); } break;
        case 'move': { const s = O.g.position.clone(), tx = f.v[0], tz = f.v[1], ty = f.v[2] == null ? s.y : f.v[2]; if (quick) O.g.position.set(tx, ty, tz); else tw(900, p => O.g.position.set(s.x + (tx - s.x) * p, s.y + (ty - s.y) * p, s.z + (tz - s.z) * p)); break; }
        case 'rot': { const s = O.g.rotation.y, t = f.v * Math.PI / 180; if (quick) O.g.rotation.y = t; else tw(600, p => { O.g.rotation.y = s + (t - s) * p; }); break; }
        case 'shake': if (!quick) { const x0 = O.g.position.x; tw(500, p => { O.g.position.x = x0 + Math.sin(p * 30) * .12 * (1 - p); }, () => { O.g.position.x = x0; }); } break;
        case 'pulse': O.pulse = performance.now() + (f.v || 2500); break;
        case 'spin': O.spin = f.v == null ? 1 : f.v; break;
        case 'glow': O.glowCol = f.v || null; break;
        case 'flame': if (O.r.flame) O.r.flame.forEach(m => m.material.color.set(f.v)); break;
      }
    }
    function resize() { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); reframe(); }
    const ro = new ResizeObserver(resize); ro.observe(host);

    let raf = 0, alive = true, tNow = 0;
    function frame(now) {
      if (!alive) return; raf = requestAnimationFrame(frame); if (!host.clientWidth || document.hidden) return; tNow = now;
      for (let i = tweens.length - 1; i >= 0; i--) { const tw0 = tweens[i], p = Math.min(1, (now - tw0.t0) / tw0.dur); tw0.fn(p); if (p >= 1) { tweens.splice(i, 1); if (tw0.done) tw0.done(); } }
      order.forEach((O, i) => {
        if (!O.g.visible) return;
        O.leds.forEach(l => { const on = (Math.sin(now / 260 + (l.blink || 0) * 1.7) > -.35); const c = on ? l.on : l.off; if (l.on !== l.off) { l.mesh.material.color.set(c); l.mesh.material.emissive.set(c); } else if (l.name === 'lock') { l.mesh.material.emissiveIntensity = 1.2 + Math.sin(now / 300) * .5; } });
        if (O.r.idle && O.o.t === 'person') O.r.idle.position.y = Math.sin(now / 700 + i) * .025; else if (O.r.idle) O.g.rotation.y = (O.o.r || 0) * Math.PI / 180 + Math.sin(now / 500 + i) * .15;
        if (O.r.spin) O.r.spin.rotation.y += .01; if (O.spin) O.g.rotation.y += .02 * O.spin;
        if (O.r.flame) O.r.flame.forEach((m, k) => { m.scale.y = 1 + Math.sin(now / 120 + k) * .18; });
        if (O.r.rings) O.r.rings.forEach((m, k) => { m.material.opacity = .25 + (.6 + Math.sin(now / 320 - k * .9) * .4) * .55; });
        if (O.ring) O.ring.material.opacity = .55 + Math.sin(now / 220) * .4;
        if (O.pulse && now < O.pulse) { const k = 1 + Math.sin(now / 90) * .05; O.g.scale.setScalar((O.o.s || 1) * k); } else if (O.pulse) { O.pulse = 0; O.g.scale.setScalar(O.o.s || 1); }
        if (O.glowCol) { const e = (Math.sin(now / 240) + 1) / 2; O.base.forEach((e0, m) => { if (m.material && m.material.emissive) { m.material.emissive.copy(col(O.glowCol)); m.material.emissiveIntensity = .25 + e * .8; } }); }
      });
      packets.forEach(L => { if (!L.tube.visible) return; L.pk.forEach(p => { p.userData.t = (p.userData.t + .0035 * (L.speed / .22)) % 1; p.position.copy(L.curve.getPoint(p.userData.t)); }); });
      placeCam(); place(); renderer.render(sc, cam);
    }
    raf = requestAnimationFrame(frame);

    function dispose() {
      alive = false; cancelAnimationFrame(raf); ro.disconnect();
      sc.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); } });
      renderer.dispose(); try { renderer.forceContextLoss(); } catch (_) {} if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
      nameTip.remove(); anchor.remove();
    }
    return {
      objs, links, fx, focus, anchorFor, dispose, resize,
      setPicker(f) { picker = f; }, setDrag(spec) { dragSpec = spec; },
      select(id) { if (selected && objs[selected]) ringFor(objs[selected], null); selected = id; if (id && objs[id]) ringFor(objs[id], '#38bdf8'); },
      pick(x, y) { return pointerOid({ clientX: x, clientY: y }); },
      screen(id) { const O = objs[id]; if (!O) return null; const p = centerOf(O); p.project(cam); const r = el.getBoundingClientRect(); return { x: r.left + (p.x * .5 + .5) * r.width, y: r.top + (-p.y * .5 + .5) * r.height }; },
      label: id => objs[id] ? (objs[id].label || id) : id,
      world: (id) => { const p = new T.Vector3(); if (objs[id]) objs[id].g.getWorldPosition(p); return p; },
      glow(id, on) { glowObj(objs[id], on); }
    };
  }

  SIM.createStage = createStage; SIM.drawScreen = drawScreen; SIM._ensureThree = loadThree; SIM._ensureCss = ensureCss; SIM._rich = rich; SIM._esc = esc;
  SIM.loadThree = loadThree;
})();

/* =====================================================================================================================
   MISSION LAYER — turns a scene's "missions" into the panel UI, the clicks in the 3D room and the effects on the objects
   ===================================================================================================================== */
(function () {
  'use strict';
  const CA = window.CyberApp; if (!CA || !CA.sim) return; const SIM = CA.sim;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = SIM._esc, rich = SIM._rich;
  const rnd = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const plain = s => String(s == null ? '' : s).replace(/<[^>]+>/g, '').replace(/\*\*/g, '');
  const norm = s => String(s).toLowerCase().replace(/\s+/g, ' ').trim();

  function mount(scene, body, api) {
    SIM._ensureCss();
    const M0 = scene.missions || [];
    body.innerHTML = `<div class="cw-card"><h3>${esc(scene.icon || '')} ${rich(scene.h3 || scene.title)}</h3><div class="sub">${rich(scene.story || '')}</div>
      <div class="cw-sc3"><div class="sc-load">Loading the 3D room…</div><span class="tag3d">${esc(scene.tag || scene.title)}</span><span class="sc-hint">Drag to turn · scroll to zoom · click an object</span></div><div class="pane"></div></div>`;
    const host = $('.cw-sc3', body), pane = $('.pane', body);
    let stage = null, alive = true, k = -1, M = null, spotFn = null, timer = 0, finished = false, wrongKey = '';
    const R = {
      guide(i) { const m = M0[i]; return m ? rich(m.say) : ''; },
      hotspot() { try { return spotFn ? spotFn() : null; } catch (_) { return null; } },
      cleanup() { alive = false; clearTimeout(timer); if (stage) { stage.dispose(); stage = null; } }
    };

    const fbEl = () => $('.sm-fb', pane);
    function fb(kind, html) { const e = fbEl(); if (!e) return; e.className = 'sm-fb ' + kind; e.innerHTML = html; }
    function bad(msg, sig) {
      if (finished) return; api.mistake(msg, sig == null ? msg : sig); fb('bad', '✖ ' + msg);
      if (M && M.shake && stage) stage.fx({ o: M.shake, do: 'shake' });
    }
    function good(msg, quickNext) {
      if (finished) return; finished = true; const m = M, i = k; if (CA.hotspot) CA.hotspot.clear();
      api.award(10); if (stage) { stage.fx(m.fx); stage.select(null); stage.setPicker(null); stage.setDrag(null); }
      const txt = String(msg || m.ok || 'Correct.').replace(/^✅\s*/, ''); api.done(i); api.result('good', '✅ ' + txt);
      if (!alive) return;
      const e = fbEl(); if (e) { e.className = 'sm-fb good'; e.innerHTML = '✅ ' + txt + (i < M0.length - 1 ? `<div class="sm-next"><button type="button" class="sm-btn">Next mission ▶</button></div>` : ''); const nb = $('.sm-next button', pane); if (nb) nb.addEventListener('click', () => { clearTimeout(timer); start(i + 1); }); }
      spotFn = nb => ($('.sm-next button', pane) || null);
      timer = setTimeout(() => { if (alive && k === i) start(i + 1); }, quickNext ? 900 : 4200);
    }
    const objName = id => stage ? stage.label(id) : id;
    const isLabeled = id => !!(id && stage && stage.objs[id] && stage.objs[id].label);
    const sayHtml = (m, extra) => `<div class="sm-say">${rich(m.say)}${extra || ''}</div>`;

    /* ---------- the interactions ---------- */
    const UI = {
      pick(m, body0) {
        const ids = [].concat(m.on), need = m.need || ids.length, found = new Set(); body0.innerHTML = '<div class="sm-prog"></div>';
        const paint = () => { $('.sm-prog', body0).innerHTML = `<i class="${found.size >= need ? 'ok' : ''}">Found ${found.size} / ${need}</i>`; };
        paint(); spotFn = () => { const id = ids.find(x => !found.has(x)); return id ? stage.anchorFor(id) : null; };
        stage.setPicker(id => {
          if (!id || finished) return; const O = stage.objs[id];
          if (ids.includes(id)) { if (found.has(id)) return; found.add(id); stage.fx({ o: id, do: 'badge', v: (m.mark || '✓'), c: '#16a34a' }); (m.pfx && m.pfx[id] ? stage.fx(m.pfx[id]) : 0); fb('info', (m.found && m.found[id]) || `✔ <b>${esc(objName(id))}</b>`); paint(); if (found.size >= need) good(m.ok); }
          else if (isLabeled(id)) bad((m.no && m.no[id]) || m.nope || `<b>${esc(objName(id))}</b> is not what this mission asks for. ${m.hint || 'Read the instruction again.'}`, id);
        });
      },
      seq(m, body0) {
        const ids = [].concat(m.on); let n = 0; body0.innerHTML = `<div class="sm-prog">${ids.map((x, i) => `<i data-i="${i}">${i + 1}</i>`).join('')}</div>`;
        spotFn = () => n < ids.length ? stage.anchorFor(ids[n]) : null;
        stage.setPicker(id => {
          if (!id || finished) return; if (ids[n] === id) { stage.fx({ o: id, do: 'badge', v: String(n + 1), c: '#16a34a' }); (m.sfx && m.sfx[n] ? stage.fx(m.sfx[n]) : 0); $(`[data-i="${n}"]`, body0).classList.add('ok'); n++; if (n >= ids.length) good(m.ok); else fb('info', `✔ Step ${n} of ${ids.length}${m.steps && m.steps[n - 1] ? ' — ' + rich(m.steps[n - 1]) : ''}`); }
          else if (isLabeled(id)) { if (ids.includes(id)) bad(m.late || 'That one comes later. What must happen <b>first</b>?', 'o' + id + n); else bad(`<b>${esc(objName(id))}</b> is not part of this order.`, id); }
        });
      },
      drag(m, body0) {
        body0.innerHTML = `<div class="sm-card">🖱️ Press <b>${esc(objName(m.from))}</b>, hold, and drag it onto <b>${esc(objName(m.to))}</b>.</div>`;
        let missed = false; spotFn = () => stage.anchorFor(missed ? m.to : m.from);   /* after a wrong drop the red dot shows where to drop it */
        stage.setPicker(id => { if (id === m.from) fb('info', 'Hold the mouse button on it and <b>drag</b> it — do not just click.'); });
        stage.setDrag({ from: m.from, to: m.to, keep: !!m.keep, drop() { good(m.ok); }, miss(t) { missed = true; if (isLabeled(t)) bad(m.nope || `That is not the right place. Drop it on <b>${esc(objName(m.to))}</b>.`, 'drop' + t); else fb('info', `Drop it right on <b>${esc(objName(m.to))}</b>.`); } });
      },
      choose(m, body0) {
        body0.innerHTML = `<div class="sm-q">${rich(m.q || '')}</div><div class="sm-opts">${m.opts.map((o, j) => `<button type="button" class="sm-opt" data-j="${j}">${rich(o)}</button>`).join('')}</div>`;
        const ans = [].concat(m.ans), got = new Set();
        spotFn = () => $(`.sm-opt[data-j="${ans.find(a => !got.has(a))}"]`, body0);
        $$('.sm-opt', body0).forEach(b => b.addEventListener('click', () => {
          if (finished) return; const j = +b.dataset.j;
          if (ans.includes(j)) { got.add(j); b.classList.add('good'); b.disabled = true; if (m.ofx && m.ofx[j]) stage.fx(m.ofx[j]); if (got.size >= ans.length) good(m.ok); else fb('info', '✔ Right — choose the other correct answer too.'); }
          else { b.disabled = true; bad((m.bad && (m.bad[j] || m.bad.all)) || m.nope || 'Not quite. Read the guide section again and think about the example.', 'o' + j); }
        }));
      },
      form(m, body0) {
        body0.innerHTML = `${m.q ? `<div class="sm-q">${rich(m.q)}</div>` : ''}<div class="sm-form">${m.fields.map(f => `<label>${rich(f.l)}${f.text ? `<input type="text" data-f="${f.id}" autocomplete="off" placeholder="${esc(f.ph || '')}">` : `<select data-f="${f.id}"><option value="">— choose —</option>${f.opts.map((o, j) => `<option value="${j}">${esc(plain(o))}</option>`).join('')}</select>`}</label>`).join('')}</div><div><button type="button" class="sm-btn">${esc(m.btn || 'Confirm ✓')}</button></div>`;
        const bad0 = () => m.fields.filter(f => { const e = $(`[data-f="${f.id}"]`, body0), v = e.value; return f.text ? !f.accept.some(a => norm(a) === norm(v)) : v !== String(f.ans); });
        spotFn = () => { const f = bad0()[0] || m.fields[0], e = $(`[data-f="${f.id}"]`, body0); return e; };
        $('.sm-btn', body0).addEventListener('click', () => {
          if (finished) return; const b = bad0(); $$('[data-f]', body0).forEach(e => e.classList.remove('err'));
          m.fields.forEach(f => { const e = $(`[data-f="${f.id}"]`, body0); if (f.fx && !b.includes(f) && e.value !== '') stage.fx(f.fx); });
          if (b.length) { b.forEach(f => $(`[data-f="${f.id}"]`, body0).classList.add('err')); bad(b.map(f => f.hint || `Check “${plain(f.l)}”.`).join(' '), b.map(f => f.id + ':' + $(`[data-f="${f.id}"]`, body0).value).join('|')); }
          else good(m.ok);
        });
      },
      sort(m, body0) {
        const items = m.items.map((x, i) => Object.assign({ i }, x)); const left = new Set(items.map(x => x.i)); let cur = null;
        const pickMode = items.every(x => x.o) && m.pickFirst !== false;
        const bk = () => `<div class="sm-bk">${m.buckets.map((b, j) => `<button type="button" data-b="${j}" style="--c:${b.c || '#475569'}">${rich(b.l)}</button>`).join('')}</div>`;
        const cardHtml = it => `<div class="sm-card">${it.o ? `<span class="sm-sel">🔎 ${esc(objName(it.o))}</span>` : ''}<div>${rich(it.txt || '')}</div></div>${bk()}`;
        const paint = () => {
          if (!left.size) return;
          if (pickMode && !cur) { stage.select(null); stage.focus(null); body0.innerHTML = `<div class="sm-prog"><i>${items.length - left.size} / ${items.length} sorted</i></div><div class="sm-card"><small>${esc(m.pickText || 'Click one of the objects in the room to decide where it goes.')}</small></div>`; spotFn = () => { const it = items.find(x => left.has(x.i)); return it ? stage.anchorFor(it.o) : null; }; return; }
          if (!cur) cur = items.find(x => left.has(x.i));
          if (!pickMode) stage.focus(cur.o || m.focus, m.zoom);
          body0.innerHTML = `<div class="sm-prog"><i>${items.length - left.size} / ${items.length} sorted</i></div>` + cardHtml(cur);
          spotFn = () => $(`[data-b="${cur.b}"]`, body0);
          $$('[data-b]', body0).forEach(bt => bt.addEventListener('click', () => {
            if (finished) return; const j = +bt.dataset.b;
            if (j === cur.b) { const it = cur; left.delete(it.i); cur = null; if (it.o) stage.fx({ o: it.o, do: 'badge', v: plain(m.buckets[j].l), c: m.buckets[j].c || '#475569' }); stage.fx(it.fx); api.award(2); if (!left.size) { good(m.ok || ('✔ ' + (it.why || ''))); } else { fb('info', '✔ ' + (it.why ? rich(it.why) : 'Right.')); paint(); } }
            else bad(cur.no || `Not that box. ${cur.why ? 'Hint: think about —' : ''} ${m.hint || 'Read the guide again.'}`, 'i' + cur.i + 'b' + j);
          }));
        };
        paint();
        if (pickMode) stage.setPicker(id => { if (!id || finished || cur) return; const it = items.find(x => x.o === id && left.has(x.i)); if (it) { cur = it; stage.select(id); stage.focus(id, m.zoom || 1.2); paint(); } else if (isLabeled(id)) fb('info', `<b>${esc(objName(id))}</b> is not on the list or is already sorted.`); });
      },
      order(m, body0) {
        const R2 = rnd(m.items.join('').length + 3), pool = m.items.map((t, i) => ({ t, i })); for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(R2() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
        if (pool.every((p, i) => p.i === i)) pool.reverse(); let n = 0;
        body0.innerHTML = `<div class="sm-ord">${pool.map(p => `<button type="button" class="sm-opt" data-i="${p.i}">${rich(p.t)}</button>`).join('')}</div><ol class="sm-out"></ol>`;
        spotFn = () => $(`.sm-opt[data-i="${n}"]`, body0);
        $$('.sm-opt', body0).forEach(b => b.addEventListener('click', () => {
          if (finished) return; const i = +b.dataset.i;
          if (i === n) { b.style.display = 'none'; $('.sm-out', body0).insertAdjacentHTML('beforeend', `<li>${rich(m.items[i])}</li>`); if (m.ofx && m.ofx[i]) stage.fx(m.ofx[i]); n++; api.award(2); if (n >= m.items.length) good(m.ok); else fb('info', `✔ Step ${n} of ${m.items.length} is right.`); }
          else bad(m.nope || 'That does not come next. What must happen <b>first</b>?', 'n' + n + 'i' + i);
        }));
      },
      cmd(m, body0) {
        const cmds = m.cmds; let ci = 0; const prompt = m.prompt || 'C:\\>';
        body0.innerHTML = `<div class="sm-card" style="margin-top:0">${rich(m.q || 'Type the command and press Enter.')}</div><div class="sm-tm"><div class="o"></div><div class="in"><span class="y">${esc(prompt)}</span><input type="text" autocomplete="off" spellcheck="false" aria-label="command"></div></div>`;
        const out = $('.o', body0), inp = $('input', body0), hist = [];
        const echo = (t, c) => { const d = document.createElement('div'); d.className = c || ''; d.textContent = t; out.appendChild(d); const tm = $('.sm-tm', body0); tm.scrollTop = tm.scrollHeight; };
        spotFn = () => inp;
        const mirror = () => { if (m.screen && stage) stage.fx({ o: m.screen, do: 'screen', v: hist.slice(-9) }); };
        inp.addEventListener('keydown', e => {
          if (e.key !== 'Enter' || finished) return; const v = inp.value.trim(); if (!v) return; inp.value = ''; echo(prompt + ' ' + v, 'c'); hist.push('#b ' + prompt + v);
          const c = cmds[ci], ok = c.accept.some(a => { try { return new RegExp('^' + a + '$', 'i').test(v.replace(/\s+/g, ' ')); } catch (_) { return norm(a) === norm(v); } });
          if (ok) { (c.out || []).forEach(l => { echo(l.replace(/^#[rgybwm] /, ''), /^#r /.test(l) ? 'r' : /^#g /.test(l) ? 'g' : /^#y /.test(l) ? 'y' : ''); hist.push(l.startsWith('#') ? l : '#g ' + l); }); stage.fx(c.fx); mirror(); ci++; if (ci >= cmds.length) good(m.ok); else { fb('info', '✔ ' + (c.say ? rich(c.say) : 'Right.') + ' Next command.'); } }
          else { echo(`'${v}' is not the command asked for.`, 'r'); hist.push('#r ? ' + v); mirror(); bad((c.hint || m.hint || 'Check the command in the instruction.'), 'c' + v.toLowerCase()); }
        });
        setTimeout(() => { if (alive) inp.focus(); }, 60);
      }
    };

    /* start mission i */
    function start(i) {
      clearTimeout(timer); finished = false; spotFn = null; if (CA.hotspot) CA.hotspot.clear();
      if (!alive || !stage) return;
      if (i >= M0.length || api.isDone(i)) { const nx = M0.findIndex((_, j) => !api.isDone(j)); if (nx < 0) { k = M0.length; M = null; pane.innerHTML = `<div class="sm-p"><div class="sm-end">🎉 All missions of this part are done.</div><div class="sm-fb"></div></div>`; stage.focus(null); stage.select(null); stage.setPicker(null); stage.setDrag(null); return; } i = nx; }
      k = i; M = M0[i]; stage.setPicker(null); stage.setDrag(null); stage.select(null);
      pane.innerHTML = `<div class="sm-p">${sayHtml(M)}<div class="sm-body"></div><div class="sm-fb"></div></div>`;
      stage.fx(M.pre);
      const first = (M.on && typeof M.on === 'string' && !['pick', 'seq'].includes(M.k)) ? M.on : null;
      const fid = M.focus === undefined ? (M.k === 'drag' ? null : (first ? null : null)) : M.focus; stage.focus(fid, M.zoom);   /* the room stays whole until the student has found the object; focus is then on it */
      const b = $('.sm-body', pane);
      if (first) {   /* the student selects the object in the room first, then its action opens here */
        b.innerHTML = `<div class="sm-card"><small>👆 First click the <b>${esc(objName(first))}</b> in the 3D room.</small></div>`; spotFn = () => stage.anchorFor(first);
        stage.setPicker(id => {
          if (!id || finished) return;
          if (id === first) { stage.setPicker(null); stage.select(first); const sel = `<span class="sm-sel">🔎 ${esc(objName(first))} selected</span>`; b.innerHTML = sel + '<div class="sm-sub"></div>'; (UI[M.k] || UI.choose)(M, $('.sm-sub', b)); stage.focus(first, M.zoom || 1.5); }
          else if (isLabeled(id)) bad((M.no && M.no[id]) || `That is the <b>${esc(objName(id))}</b>. ${M.hint || 'Read the instruction again.'}`, id);
        });
      } else (UI[M.k] || UI.choose)(M, b);
    }

    function ready() {
      if (!alive) return; const done = M0.map((_, i) => api.isDone(i));
      M0.forEach((m, i) => { if (done[i]) { stage.fx(m.pre, true); stage.fx(m.fx, true); } });
      start(0);
    }
    SIM.loadThree(() => {
      if (!alive) return; host.querySelector('.sc-load').remove();
      try { stage = SIM.createStage(host, scene, api); } catch (e) { console.error('[cyber-sim]', e); host.insertAdjacentHTML('afterbegin', '<div class="sc-load">The 3D room could not start in this browser (WebGL is needed).</div>'); return; }
      ready(); try { window.__sim = { stage, scene, start, state: () => ({ k, M, finished }) }; } catch (_) {}
    }, () => { const l = host.querySelector('.sc-load'); if (l) l.textContent = 'The 3D library could not be loaded. Check the internet connection and reload the page.'; });
    return R;
  }
  SIM.mount = mount;

  /* dev helper: warns about ids that missions use but the scene does not define */
  SIM.lint = function (name, S) {
    const ids = new Set((S.props || []).map(p => p.id)); (S.links || []).forEach(l => ids.add(l.id)); const w = m => console.warn('[cyber-sim] ' + name + ': ' + m);
    (S.props || []).forEach(p => { if (!p.id) w('a prop has no id: ' + p.t); });
    const chk = (id, where) => { if (id && !ids.has(id)) w(where + ' uses unknown object "' + id + '"'); };
    const chkFx = (f, where) => [].concat(f || []).forEach(x => chk(x.o, where));
    (S.missions || []).forEach((m, i) => { const at = 'mission ' + (i + 1); [].concat(m.on || []).forEach(x => chk(x, at)); chk(m.from, at); chk(m.to, at); chk(m.focus, at); chk(m.screen, at); chkFx(m.pre, at); chkFx(m.fx, at); (m.items || []).forEach(x => { chk(x.o, at); chkFx(x.fx, at); }); (m.cmds || []).forEach(c => chkFx(c.fx, at)); if (!m.t) w(at + ' has no rubric title (t)'); if (!m.say) w(at + ' has no instruction (say)'); if (!m.k) w(at + ' has no type (k)'); });
    const n = (S.missions || []).length; if (n < 8 || n > 10) w('has ' + n + ' missions (8-10 recommended)');
  };

  /* register every scene in worksheets.scenes as a PART (the lab list refers to it by name) */
  SIM.register = function (PARTS, GUIDES, scenes) {
    Object.keys(scenes || {}).forEach(name => {
      const S = scenes[name]; if (!S || !S.missions) return;
      if (!GUIDES[S.guide]) console.warn('[cyber-sim] ' + name + ': guide "' + S.guide + '" not found');
      try { SIM.lint(name, S); } catch (_) {}
      PARTS[name] = { title: S.title, q: S.q, guide: S.guide, scene: true, steps: S.missions.map(m => ({ t: m.t, sec: m.sec })), mount: (b, api) => SIM.mount(S, b, api) };
    });
  };
})();
