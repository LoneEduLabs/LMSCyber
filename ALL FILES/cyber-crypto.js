/* =====================================================================================================================
   cyber-crypto.js  —  CRYPTO WORKBENCH: the 2D cryptography tool used as PART 2 of the CYBER LAB-1 / LAB-2 (Week 15 on)
   ---------------------------------------------------------------------------------------------------------------------
   Loaded from cyber-data.js -> "extensions" AFTER cyber-sim.js.  A scene in worksheets.scenes with  "kind": "crypto"
   is drawn as this 2D workbench instead of a 3D room.  Everything else is the same as a 3D part: rubric table,
   instructions panel, score, mistakes, hints, red hotspot, database, portfolio and report card.

   CRYPTO SCENE
     kind:"crypto", title, q, guide, icon, tag, h3, story,
     tools  : ["caesar","brute","keyspace","sym","kdf","pairs","rsa","hash","sign","cert"]   (toolbox, in this order)
     certs  : [ { id, url, cn, issuer, chain:[...], from:'YYYY-MM-DD', to:'YYYY-MM-DD', sig:true|false } ]  (tool "cert")
     today  : 'YYYY-MM-DD'   (tool "cert": the date the browser uses for the expiry check)
     missions [ MISSION, ... ]   8-10 per part; each one is one row of the rubric

   MISSION  { t:'rubric title', sec:'guide section id', say:'instruction (**bold** ok)', ok:'success text', hint:'help' ,
              tool:'caesar'                       the tool to open (its card glows in the toolbox; adds step 1 "Open ...")
              set :{ 'caesar.input':'KHOOR' }     values put into the tool when the mission starts
              need:[ ['caesar.key', 3, 'Turn the inner ring to key **3**'], ... ]   GUIDED STEPS, ticked live
                      value: number | 'text' (not case sensitive) | true/false | {min,max} | {any:[...]} | {has:'text'} | {ne:x}
              and ONE of (optional — without them the mission is done when every step is ticked):
              ask :[ { l:'Ciphertext', accept:['KHOOR'], ph:'type here' } ]           typed answers (button CHECK)
              q, opts:[...], ans:index|[indexes], bad:{index:'why'}                    multiple choice
              k:'order', items:[...in the right order...]                              put steps in order
              k:'sort',  buckets:[{l,c}], items:[{txt,b:bucketIndex,why}]              sort cards into boxes }
   STATE PATHS  (use them in need / set)
     tool                              the open tool
     caesar.mode 'enc'|'dec' · caesar.key 0-25 · caesar.input · caesar.output
     brute.input · brute.pick (key of the row the student marked) · brute.text (that row's text)
     keyspace.kind 'pin'|'pw'|'bits' · keyspace.len · keyspace.set 10|26|52|62|94 · keyspace.algo 'caesar'|'des'|'aes128'|'aes192'|'aes256'
     keyspace.speed · keyspace.combos · keyspace.time
     sym.mode 'block'|'stream' · sym.key · sym.msg · sym.sent · sym.cipher · sym.rkey · sym.out · sym.ok · sym.blocks · sym.bytes
     kdf.pwA · kdf.saltA · kdf.pwB · kdf.saltB · kdf.rounds · kdf.keyA · kdf.keyB · kdf.done · kdf.same
     pairs.n · pairs.sym · pairs.asym
     rsa.p · rsa.q · rsa.n · rsa.phi · rsa.e · rsa.d · rsa.m · rsa.encWith · rsa.c · rsa.decWith · rsa.out · rsa.good
     hash.a · hash.b · hash.ha · hash.hb · hash.match · hash.diff
     sign.msg · sign.skey · sign.signed · sign.tamper · sign.okey · sign.result 'VALID'|'INVALID'
     cert.sel · cert.<id>.sig · cert.<id>.dom · cert.<id>.exp (true when checked) · cert.<id>.v 'trust'|'block'
   ===================================================================================================================== */
(function () {
  'use strict';
  const CA = window.CyberApp; if (!CA || !CA.sim) return;
  const SIM = CA.sim, CR = CA.crypto = CA.crypto || {};
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rich = s => String(s == null ? '' : s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const plain = s => String(s == null ? '' : s).replace(/<[^>]+>/g, '').replace(/\*\*/g, '');
  const norm = v => String(v == null ? '' : v).toUpperCase().replace(/[\s ]+/g, ' ').trim();
  const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  /* ------------------------------------------------------------------ SHA-256 (real, synchronous) ------------------------------------------------------------------ */
  const K = new Uint32Array(64), H0 = new Uint32Array(8);
  { const pr = []; for (let n = 2; pr.length < 64; n++) { if (pr.every(p => n % p)) pr.push(n); }
    const frac = x => (x - Math.floor(x)) * 4294967296 >>> 0;
    pr.forEach((p, i) => { K[i] = frac(Math.cbrt(p)); if (i < 8) H0[i] = frac(Math.sqrt(p)); }); }
  const ror = (x, n) => (x >>> n) | (x << (32 - n));
  const W = new Uint32Array(64);
  function sha256b(bytes) {
    const l = bytes.length, nb = ((l + 9 + 63) >> 6) << 6, m = new Uint8Array(nb); m.set(bytes); m[l] = 0x80;
    const dv = new DataView(m.buffer), bl = l * 8; dv.setUint32(nb - 4, bl >>> 0); dv.setUint32(nb - 8, Math.floor(bl / 4294967296));
    let h0 = H0[0], h1 = H0[1], h2 = H0[2], h3 = H0[3], h4 = H0[4], h5 = H0[5], h6 = H0[6], h7 = H0[7];
    for (let o = 0; o < nb; o += 64) {
      for (let i = 0; i < 16; i++) W[i] = dv.getUint32(o + i * 4);
      for (let i = 16; i < 64; i++) { const a = W[i - 15], b = W[i - 2]; W[i] = (W[i - 16] + (ror(a, 7) ^ ror(a, 18) ^ (a >>> 3)) + W[i - 7] + (ror(b, 17) ^ ror(b, 19) ^ (b >>> 10))) | 0; }
      let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (let i = 0; i < 64; i++) {
        const t1 = (h + (ror(e, 6) ^ ror(e, 11) ^ ror(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + W[i]) | 0, t2 = ((ror(a, 2) ^ ror(a, 13) ^ ror(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      h0 = (h0 + a) | 0; h1 = (h1 + b) | 0; h2 = (h2 + c) | 0; h3 = (h3 + d) | 0; h4 = (h4 + e) | 0; h5 = (h5 + f) | 0; h6 = (h6 + g) | 0; h7 = (h7 + h) | 0;
    }
    const out = new Uint8Array(32), ov = new DataView(out.buffer); [h0, h1, h2, h3, h4, h5, h6, h7].forEach((x, i) => ov.setUint32(i * 4, x >>> 0)); return out;
  }
  const TE = new TextEncoder(), TD = new TextDecoder('utf-8', { fatal: false });
  const hex = b => [...b].map(x => x.toString(16).padStart(2, '0')).join('');
  const sha256 = s => hex(sha256b(TE.encode(String(s))));
  CR.sha256 = sha256;

  /* ------------------------------------------------------------------ the small ciphers ------------------------------------------------------------------ */
  const caesar = (t, k) => String(t || '').toUpperCase().replace(/[A-Z]/g, c => ABC[((ABC.indexOf(c) + k) % 26 + 26) % 26]);
  function keystream(key, n) { const out = new Uint8Array(n); for (let i = 0, blk = 0; i < n; blk++) { const h = sha256b(TE.encode(key + '|' + blk)); for (let j = 0; j < 32 && i < n; j++) out[i++] = h[j]; } return out; }
  function symEnc(msg, key) { const b = TE.encode(String(msg)), k = keystream(String(key), b.length); return hex(b.map((x, i) => x ^ k[i])).toUpperCase(); }
  function symDec(hx, key) {
    const h = String(hx || '').replace(/[^0-9a-f]/gi, ''), b = new Uint8Array(h.length >> 1); for (let i = 0; i < b.length; i++) b[i] = parseInt(h.substr(i * 2, 2), 16);
    const k = keystream(String(key), b.length); return TD.decode(b.map((x, i) => x ^ k[i])).replace(/[\u0000-\u001f\u007f-\u009f�]/g, '▒');
  }
  function kdf(pw, salt, rounds) { let b = sha256b(TE.encode(String(salt) + String(pw))); for (let r = 1; r < rounds; r++) b = sha256b(b); return hex(b).toUpperCase(); }
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  function modinv(e, m) { let [a, b, x, y] = [e, m, 1, 0]; while (b) { const q = Math.floor(a / b); [a, b] = [b, a - q * b]; [x, y] = [y, x - q * y]; } return a === 1 ? ((x % m) + m) % m : 0; }
  function modpow(b, e, m) { let r = 1n, B = BigInt(b) % BigInt(m), E = BigInt(e); const M = BigInt(m); if (M === 1n) return 0; while (E > 0n) { if (E & 1n) r = r * B % M; B = B * B % M; E >>= 1n; } return Number(r); }
  function fmtBig(x) {
    if (!isFinite(x)) return '∞'; if (x < 1e6) return Math.round(x).toLocaleString('en-US');
    if (x < 1e15) return Math.round(x).toLocaleString('en-US');
    const e = Math.floor(Math.log10(x)), m = x / Math.pow(10, e); return m.toFixed(2) + ' × 10^' + e;
  }
  function fmtTime(s) {
    if (s < 1) return 'less than 1 second';
    const U = [['year', 31557600], ['day', 86400], ['hour', 3600], ['minute', 60], ['second', 1]];
    for (const [n, v] of U) if (s >= v) { const q = s / v; if (n === 'year' && q >= 1e6) return fmtBig(q) + ' years'; const r = q >= 100 ? Math.round(q).toLocaleString('en-US') : (Math.round(q * 10) / 10).toString(); return r + ' ' + n + (r === '1' ? '' : 's'); }
    return s + ' seconds';
  }
  CR.fmtTime = fmtTime;

  /* ------------------------------------------------------------------ CSS ------------------------------------------------------------------ */
  const CSS = `
.cw-sc3.cr-wb{display:flex;gap:0;background:radial-gradient(130% 100% at 60% 0%,#14213a 0%,#0a0f1a 70%);user-select:text;-webkit-user-select:text;touch-action:auto;color:#e2e8f0;font:14px/1.4 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}
.cr-wb .cr-box{flex:none;width:150px;padding:12px 8px 52px 10px;display:flex;flex-direction:column;gap:7px;border-right:1px solid rgba(125,211,252,.18);background:rgba(2,6,23,.45);overflow:auto}
.cr-wb .cr-box h5{margin:0 0 2px;font:800 11px/1 'Courier New',monospace;letter-spacing:.16em;color:#7dd3fc}
.cr-tc{position:relative;display:flex;align-items:center;gap:7px;text-align:left;border:1.5px solid rgba(148,163,184,.35);background:rgba(15,23,42,.85);color:#e2e8f0;border-radius:10px;padding:7px 8px;cursor:pointer;font:700 12.5px/1.15 system-ui,sans-serif;transition:.15s}
.cr-tc i{font-style:normal;font-size:20px;flex:none}
.cr-tc small{display:block;font:500 10.5px/1.2 system-ui,sans-serif;color:#94a3b8;margin-top:2px}
.cr-tc:hover{border-color:#38bdf8;background:rgba(14,40,70,.9)}
.cr-tc.on{border-color:#22d3ee;background:linear-gradient(135deg,#0e7490,#1e3a8a);box-shadow:0 0 0 2px rgba(34,211,238,.25)}
.cr-tc.need{animation:crGlow 1.3s ease-in-out infinite;border-color:#facc15}
.cr-tc.need::after{content:'USE ME';position:absolute;right:-4px;top:-8px;background:#facc15;color:#422006;font:800 9px/1 system-ui;letter-spacing:.06em;padding:3px 5px;border-radius:5px}
@keyframes crGlow{0%,100%{box-shadow:0 0 0 2px rgba(250,204,21,.35),0 0 8px rgba(250,204,21,.4)}50%{box-shadow:0 0 0 4px rgba(250,204,21,.6),0 0 22px rgba(250,204,21,.8)}}
.cr-wb .cr-main{flex:1;min-width:0;overflow:auto;padding:14px 18px 56px}
.cr-wb .tag3d{left:auto;right:16px}
.cr-empty{height:100%;display:grid;place-items:center;text-align:center;color:#94a3b8;font:600 16px/1.5 system-ui}
.cr-empty b{color:#facc15}
.cr-h{display:flex;align-items:center;gap:10px;margin:0 0 10px}
.cr-h i{font-style:normal;font-size:26px}
.cr-h b{font:800 19px/1.1 'Courier New',monospace;letter-spacing:.08em;color:#f0f9ff;text-shadow:0 0 10px rgba(56,189,248,.6)}
.cr-h small{display:block;font:500 12.5px system-ui;color:#94a3b8;letter-spacing:0;text-shadow:none;margin-top:3px}
.cr-row{display:flex;gap:12px;flex-wrap:wrap;align-items:stretch}
.cr-col{flex:1 1 260px;min-width:0;display:flex;flex-direction:column;gap:10px}
.cr-pan{background:rgba(15,23,42,.88);border:1.5px solid rgba(125,211,252,.28);border-radius:12px;padding:10px 12px}
.cr-pan>h6{margin:0 0 7px;font:800 11.5px/1 'Courier New',monospace;letter-spacing:.14em;color:#7dd3fc;display:flex;justify-content:space-between;gap:8px}
.cr-pan>h6 em{font-style:normal;color:#fbbf24;letter-spacing:.04em}
.cr-pan.red{border-color:rgba(248,113,113,.5)}.cr-pan.red>h6{color:#fca5a5}
.cr-pan.grn{border-color:rgba(74,222,128,.5)}.cr-pan.grn>h6{color:#86efac}
.cr-pan.yel{border-color:rgba(250,204,21,.5)}.cr-pan.yel>h6{color:#fde047}
.cr-lbl{display:block;font:700 11.5px system-ui;color:#cbd5e1;margin:6px 0 3px;letter-spacing:.03em}
.cr-in,.cr-sel,.cr-ta{width:100%;box-sizing:border-box;background:#020617;border:1.5px solid #334155;color:#fef08a;border-radius:8px;padding:7px 9px;font:700 15px/1.3 'Courier New',monospace;outline:0;letter-spacing:.04em}
.cr-ta{min-height:54px;resize:vertical}
.cr-in:focus,.cr-sel:focus,.cr-ta:focus{border-color:#22d3ee;box-shadow:0 0 0 3px rgba(34,211,238,.2)}
.cr-sel{color:#e2e8f0;font:700 13.5px system-ui;cursor:pointer}
.cr-out{min-height:40px;background:#04121f;border:1.5px dashed #0e7490;color:#67e8f9;border-radius:8px;padding:7px 9px;font:800 16px/1.35 'Courier New',monospace;letter-spacing:.06em;word-break:break-all}
.cr-out.sm{font-size:12.5px;letter-spacing:.02em}
.cr-out.ok{border-color:#16a34a;color:#86efac;background:#03170c}
.cr-out.bad{border-color:#dc2626;color:#fca5a5;background:#1c0606}
.cr-seg{display:inline-flex;border:1.5px solid #334155;border-radius:9px;overflow:hidden}
.cr-seg button{border:0;background:#0f172a;color:#cbd5e1;font:800 12.5px system-ui;letter-spacing:.06em;padding:7px 12px;cursor:pointer}
.cr-seg button+button{border-left:1.5px solid #334155}
.cr-seg button.on{background:linear-gradient(135deg,#0891b2,#2563eb);color:#fff}
.cr-btn{border:0;border-radius:9px;background:linear-gradient(135deg,#0891b2,#2563eb);color:#fff;font:800 13px system-ui;letter-spacing:.05em;padding:8px 14px;cursor:pointer;box-shadow:0 2px 0 #1e3a8a}
.cr-btn:hover{filter:brightness(1.12)}.cr-btn:active{transform:translateY(1px)}
.cr-btn.red{background:linear-gradient(135deg,#dc2626,#991b1b);box-shadow:0 2px 0 #7f1d1d}
.cr-btn.grn{background:linear-gradient(135deg,#16a34a,#15803d);box-shadow:0 2px 0 #14532d}
.cr-btn.gry{background:#334155;box-shadow:0 2px 0 #1e293b}
.cr-step{display:inline-flex;align-items:center;gap:6px}
.cr-step button{width:32px;height:32px;border-radius:8px;border:1.5px solid #334155;background:#0f172a;color:#e2e8f0;font:800 18px/1 system-ui;cursor:pointer}
.cr-step b{min-width:42px;text-align:center;font:800 22px 'Courier New',monospace;color:#facc15}
.cr-strip{display:grid;grid-template-columns:repeat(26,1fr);gap:1px;font:800 11.5px/1.7 'Courier New',monospace;text-align:center;margin-top:6px}
.cr-strip span{background:#0b1324;color:#94a3b8;border-radius:2px}.cr-strip span.c{background:#0c2a3a;color:#67e8f9}
.cr-strip span.hl{background:#facc15;color:#1f1300}
.cr-wheel{display:block;margin:0 auto;max-width:100%}
.cr-wheel .inner{transition:transform .5s cubic-bezier(.3,.7,.3,1)}
.cr-tbl{width:100%;border-collapse:collapse;font:700 13px/1.25 'Courier New',monospace}
.cr-tbl td,.cr-tbl th{padding:3px 7px;border-bottom:1px solid rgba(148,163,184,.15);text-align:left}
.cr-tbl th{color:#7dd3fc;font:800 11px system-ui;letter-spacing:.08em}
.cr-tbl tr.rw{cursor:pointer}.cr-tbl tr.rw:hover td{background:rgba(56,189,248,.12)}
.cr-tbl tr.pk td{background:#14532d;color:#bbf7d0}
.cr-tbl td.k{color:#facc15;width:46px}
.cr-bars{display:grid;gap:5px;margin-top:6px}
.cr-bar{display:grid;grid-template-columns:92px 1fr 88px;gap:8px;align-items:center;font:700 12px system-ui;color:#cbd5e1}
.cr-bar i{display:block;height:14px;border-radius:7px;background:linear-gradient(90deg,#22d3ee,#a78bfa);min-width:3px}
.cr-bar.me i{background:linear-gradient(90deg,#facc15,#f97316)}
.cr-bar em{font-style:normal;color:#94a3b8;font-size:11px;text-align:right}
.cr-net{display:flex;align-items:center;justify-content:center;gap:10px;padding:8px;border:1.5px dashed #475569;border-radius:10px;font:700 12.5px system-ui;color:#fca5a5;background:rgba(127,29,29,.15)}
.cr-net .ct{font:800 12.5px 'Courier New',monospace;color:#fecaca;word-break:break-all}
.cr-blocks{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}
.cr-blocks span{font:800 11.5px 'Courier New',monospace;padding:4px 6px;border-radius:6px;background:#1e3a8a;color:#dbeafe;border:1px solid #3b82f6;white-space:pre}
.cr-blocks span:nth-child(2n){background:#4c1d95;border-color:#8b5cf6}
.cr-bits{font:700 12px/1.5 'Courier New',monospace;color:#86efac;word-break:break-all;max-height:84px;overflow:hidden}
.cr-key{display:flex;gap:10px;flex-wrap:wrap}
.cr-key>div{flex:1 1 150px;border-radius:10px;padding:8px 10px;font:800 14px 'Courier New',monospace}
.cr-key .pub{background:#052e16;border:1.5px solid #22c55e;color:#bbf7d0}
.cr-key .prv{background:#2a0a0a;border:1.5px solid #ef4444;color:#fecaca}
.cr-key small{display:block;font:700 10.5px system-ui;letter-spacing:.1em;opacity:.85;margin-bottom:2px}
.cr-calc{font:700 12.5px/1.6 'Courier New',monospace;color:#cbd5e1}
.cr-calc b{color:#facc15}
.cr-net2{position:relative;height:190px}
.cr-net2 svg{width:100%;height:100%}
.cr-big{font:800 30px/1 'Courier New',monospace;color:#facc15}
.cr-mini{font:600 12px/1.35 system-ui;color:#94a3b8}
.cr-cert{background:#f8fafc;color:#0f172a;border-radius:10px;padding:10px 12px;font:600 13px/1.45 system-ui;border:3px double #94a3b8}
.cr-cert b{color:#1e3a8a}
.cr-cert .chain{font:700 12px system-ui;color:#475569}
.cr-url{display:flex;align-items:center;gap:8px;background:#e2e8f0;color:#0f172a;border-radius:20px;padding:6px 12px;font:700 14px system-ui;margin-bottom:8px}
.cr-url.ok{background:#dcfce7}.cr-url.bad{background:#fee2e2}
.cr-sites{display:flex;flex-direction:column;gap:6px}
.cr-site{text-align:left;border:1.5px solid #334155;background:#0f172a;color:#e2e8f0;border-radius:9px;padding:7px 10px;font:700 13px system-ui;cursor:pointer}
.cr-site.on{border-color:#22d3ee;background:#0c4a6e}
.cr-site em{font-style:normal;float:right;font-size:12px}
.cr-chk{display:grid;gap:6px;margin-top:8px}
.cr-chk button{display:flex;justify-content:space-between;align-items:center;border:1.5px solid #334155;background:#0f172a;color:#e2e8f0;border-radius:9px;padding:7px 10px;font:700 13px system-ui;cursor:pointer;text-align:left}
.cr-chk button.ok{border-color:#16a34a;background:#052e16;color:#bbf7d0}
.cr-chk button.bad{border-color:#dc2626;background:#2a0a0a;color:#fecaca}
.cr-flag{font:800 13px system-ui;padding:6px 10px;border-radius:8px;display:inline-block}
.cr-flag.ok{background:#14532d;color:#bbf7d0}.cr-flag.bad{background:#7f1d1d;color:#fecaca}
/* mission panel extras (left sidebar) */
.cr-list{list-style:none;margin:2px 0 6px;padding:0;display:grid;gap:3px}
.cr-list li{display:flex;gap:7px;align-items:flex-start;font:600 13.5px/1.3 system-ui,sans-serif;color:#0f172a;padding:3px 7px;border-radius:7px;background:#f1f5f9;border:1px solid #e2e8f0}
.cr-list li i{flex:none;width:19px;height:19px;border-radius:50%;display:grid;place-items:center;font:800 11px system-ui;font-style:normal;background:#e2e8f0;color:#475569;margin-top:1px}
.cr-list li.ok{background:#dcfce7;border-color:#86efac}.cr-list li.ok i{background:#16a34a;color:#fff}
.cr-list li.now{border-color:#0284c7;background:#e0f2fe}
.cr-ask{display:grid;gap:5px;margin:4px 0}
.cr-ask label{display:grid;grid-template-columns:42% 1fr;gap:8px;align-items:center;font:700 13px system-ui;color:#0f172a}
.cr-ask input{font:700 14px 'Courier New',monospace;padding:5px 7px;border:1.5px solid #cbd5e1;border-radius:7px;min-width:0;text-transform:none}
.cr-ask input.err{border-color:#dc2626;background:#fef2f2}
.cr-ask input.okk{border-color:#16a34a;background:#f0fdf4}
.cr-wait{font:600 12.5px system-ui;color:#64748b;margin:3px 0}
.cr-check{border:0;border-radius:8px;background:linear-gradient(135deg,#0369a1,#1d4ed8);color:#fff;font:800 13.5px system-ui;padding:7px 16px;cursor:pointer;box-shadow:0 2px 0 #1e3a8a;margin-top:2px}
.cr-check:hover{filter:brightness(1.12)}
.cr-list li span{color:#0f172a}
.cr-pane .sm-opt{background:#f8fafc;border:1.5px solid #cbd5e1}
.cr-pane .sm-opt:hover:not(:disabled){background:#e0f2fe;border-color:#0284c7}
.cr-pane .sm-opt.good{background:#dcfce7;border-color:#16a34a}
.cr-pane .sm-fb.good{background:#dcfce7;color:#14532d}.cr-pane .sm-fb.bad{background:#fee2e2;color:#7f1d1d}.cr-pane .sm-fb.info{background:#e0f2fe;color:#075985}
.cr-pane .sm-card{background:#f1f5f9}
.cr-pane .sm-bk button{background:#fff;color:#0f172a}
.cr-pane .sm-next .sm-btn{background:#8b0000;color:#fff}
`;
  /* the lab page clears backgrounds, shadows and colours of everything in its main panel (cyber-app.js, ACTIVITY APP LAYOUT).
     The workbench needs its colours, so every rule is repeated with a stronger selector and !important on paint properties. */
  function strong(css) {
    const P = 'html.cwa-on body .cw-root.cw-right .cw-stage .cw-fit:not(#cr-x) ', out = [];
    css.replace(/@keyframes[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '').replace(/([^{}]+)\{([^{}]*)\}/g, (m, sel, dec) => {
      sel = sel.trim(); if (!sel || /^[\d%,\s]+$/.test(sel) || sel[0] === '@') return '';
      const d = dec.split(';').map(x => x.trim()).filter(Boolean).filter(x => /^(background|background-color|background-image|box-shadow|text-shadow|color|border-color|-webkit-text-fill-color)\s*:/.test(x)).map(x => /!important/.test(x) ? x : x + '!important');
      if (d.length) out.push(sel.split(',').map(s => P + s.trim()).join(',') + '{' + d.join(';') + '}'); return '';
    });
    return out.join('\n');
  }
  function ensureCss() { if (!document.getElementById('cyber-crypto-css')) { const s = document.createElement('style'); s.id = 'cyber-crypto-css'; s.textContent = CSS + '\n/* strong copies */\n' + strong(CSS); document.head.appendChild(s); } }

  /* ------------------------------------------------------------------ default state ------------------------------------------------------------------ */
  function newState() {
    return {
      tool: '',
      caesar: { mode: 'enc', key: 0, input: '', output: '' },
      brute: { input: '', pick: 0, text: '' },
      keyspace: { kind: 'pin', len: 4, set: 62, algo: 'aes128', speed: 1e9, combos: 10000, time: '' },
      sym: { mode: 'block', key: '', msg: '', sent: false, cipher: '', rkey: '', out: '', ok: false, opened: false, blocks: 0, bytes: 0 },
      kdf: { pwA: '', saltA: '', pwB: '', saltB: '', rounds: 1, keyA: '', keyB: '', done: false, same: false },
      pairs: { n: 2, sym: 1, asym: 2 },
      rsa: { p: 0, q: 0, n: 0, phi: 0, e: 0, d: 0, m: '', encWith: '', c: '', decWith: '', out: '', good: false },
      hash: { a: '', b: '', ha: '', hb: '', match: false, diff: 0 },
      sign: { msg: '', skey: '', signed: false, sig: '', tamper: false, okey: '', result: '' },
      cert: { sel: '' }
    };
  }
  const getP = (S, p) => String(p).split('.').reduce((o, k) => (o == null ? undefined : o[k]), S);
  function setP(S, p, v) { const ks = String(p).split('.'); let o = S; for (let i = 0; i < ks.length - 1; i++) { if (o[ks[i]] == null || typeof o[ks[i]] !== 'object') o[ks[i]] = {}; o = o[ks[i]]; } o[ks[ks.length - 1]] = v; }
  function match(v, want) {
    if (want && typeof want === 'object' && !Array.isArray(want)) {
      if ('any' in want) return want.any.some(w => match(v, w));
      if ('has' in want) return norm(v).indexOf(norm(want.has)) >= 0;
      if ('ne' in want) return !match(v, want.ne);
      if ('min' in want || 'max' in want) { const n = +v; return isFinite(n) && v !== '' && (want.min == null || n >= want.min) && (want.max == null || n <= want.max); }
      return false;
    }
    if (typeof want === 'boolean') return !!v === want;
    if (typeof want === 'number') return v !== '' && v != null && +v === want;
    return norm(v) === norm(want);
  }

  /* ------------------------------------------------------------------ TOOLS ------------------------------------------------------------------ */
  const T = {};
  CR.tools = T;
  const seg = (path, cur, opts) => `<span class="cr-seg" data-c="${path}">${opts.map(([v, l]) => `<button type="button" data-c="${path}" data-v="${esc(v)}" class="${String(cur) === String(v) ? 'on' : ''}">${esc(l)}</button>`).join('')}</span>`;
  const head = (ic, t, s) => `<div class="cr-h"><i>${ic}</i><div><b>${esc(t)}</b><small>${esc(s)}</small></div></div>`;
  /* wire inputs with data-bind="path" (text / number / select) and buttons with data-c + data-v */
  function wire(el, ctx) {
    $$('[data-bind]', el).forEach(inp => {
      const p = inp.dataset.bind, num = inp.dataset.num === '1', up = inp.dataset.up === '1';
      const v0 = getP(ctx.S, p); if (inp.type === 'checkbox') inp.checked = !!v0; else inp.value = v0 == null ? '' : v0;
      inp.addEventListener(inp.tagName === 'SELECT' || inp.type === 'checkbox' || inp.type === 'range' ? 'change' : 'input', () => {
        let v = inp.type === 'checkbox' ? inp.checked : inp.value; if (num) v = v === '' ? '' : +v; if (up && typeof v === 'string') { const s0 = inp.selectionStart; v = v.toUpperCase(); inp.value = v; try { inp.setSelectionRange(s0, s0); } catch (_) {} }
        ctx.set(p, v);
      });
      if (inp.type === 'range') inp.addEventListener('input', () => ctx.set(p, +inp.value));
    });
    $$('button[data-c][data-v]', el).forEach(b => b.addEventListener('click', () => { const raw = b.dataset.v, v = /^-?\d+(\.\d+)?$/.test(raw) ? +raw : raw; ctx.set(b.dataset.c, v); }));
  }
  const segPaint = (el, path, v) => $$(`button[data-c="${path}"]`, el).forEach(b => b.classList.toggle('on', String(b.dataset.v) === String(v)));

  /* ---------- 1. CAESAR WHEEL ---------- */
  T.caesar = {
    name: 'CAESAR WHEEL', icon: '🎡', sub: 'shift letters by a key',
    calc(S) { const c = S.caesar; c.key = ((+c.key || 0) % 26 + 26) % 26; c.output = c.mode === 'dec' ? caesar(c.input, -c.key) : caesar(c.input, c.key); },
    html(S) {
      const R1 = 128, R2 = 96, cx = 150, cy = 150, ring = (r, cls, fill) => ABC.split('').map((ch, i) => { const a = (i / 26) * 2 * Math.PI - Math.PI / 2, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a); return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" fill="${fill}" font-size="${cls === 'o' ? 17 : 15}" font-weight="800" text-anchor="middle" dominant-baseline="central" transform="rotate(${(i / 26 * 360).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})" font-family="Courier New,monospace">${ch}</text>`; }).join('');
      return head('🎡', 'CAESAR CIPHER WHEEL', 'Outer ring = plaintext · inner ring = ciphertext · turning the inner ring sets the key') +
        `<div class="cr-row"><div class="cr-col" style="flex:0 1 300px;align-items:center"><svg class="cr-wheel" viewBox="0 0 300 300" width="290" height="290" data-c="caesar.key">
          <circle cx="150" cy="150" r="146" fill="#0b1730" stroke="#38bdf8" stroke-width="3"/><circle cx="150" cy="150" r="112" fill="#111827" stroke="#a78bfa" stroke-width="2"/>
          ${ring(R1, 'o', '#e0f2fe')}<g class="inner" style="transform-origin:150px 150px">${ring(R2, 'i', '#facc15')}<circle cx="150" cy="150" r="78" fill="#0f172a" stroke="#475569"/></g>
          <path d="M150 4 l-9 14 h18z" fill="#22d3ee"/><text x="150" y="140" text-anchor="middle" fill="#94a3b8" font-size="12" font-weight="700" font-family="system-ui">KEY</text><text class="kv" x="150" y="170" text-anchor="middle" fill="#facc15" font-size="34" font-weight="800" font-family="Courier New">0</text></svg>
          <div class="cr-step" data-c="caesar.key"><button type="button" data-k="-1" title="turn back">−</button><b class="kb">0</b><button type="button" data-k="1" title="turn forward">+</button></div>
          <input type="range" min="0" max="25" step="1" data-bind="caesar.key" data-num="1" style="width:240px"></div>
         <div class="cr-col"><div class="cr-pan"><h6>MODE</h6>${seg('caesar.mode', S.caesar.mode, [['enc', '🔒 ENCRYPT'], ['dec', '🔓 DECRYPT']])}</div>
          <div class="cr-pan"><h6><span class="lin">PLAINTEXT (INPUT)</span><em>letters only change</em></h6><textarea class="cr-ta" data-bind="caesar.input" data-c="caesar.input" data-up="1" placeholder="type here…" spellcheck="false"></textarea>
          <span class="cr-lbl lout">CIPHERTEXT (OUTPUT)</span><div class="cr-out" data-o="caesar.output"></div></div>
          <div class="cr-pan"><h6>LETTER MAP <em class="mapk"></em></h6><div class="cr-strip s1"></div><div class="cr-strip s2"></div></div></div></div>`;
    },
    mount(el, ctx) { $$('.cr-step button', el).forEach(b => b.addEventListener('click', () => ctx.set('caesar.key', ((ctx.S.caesar.key + +b.dataset.k) % 26 + 26) % 26))); },
    update(el, S) {
      const c = S.caesar, k = c.key; $('.inner', el).style.transform = `rotate(${-k * 360 / 26}deg)`; $('.kv', el).textContent = k; $('.kb', el).textContent = k;
      const rg = $('input[type=range]', el); if (rg && +rg.value !== k) rg.value = k; segPaint(el, 'caesar.mode', c.mode);
      $('.lin', el).textContent = c.mode === 'dec' ? 'CIPHERTEXT (INPUT)' : 'PLAINTEXT (INPUT)'; $('.lout', el).textContent = c.mode === 'dec' ? 'PLAINTEXT (OUTPUT)' : 'CIPHERTEXT (OUTPUT)';
      $('[data-o="caesar.output"]', el).textContent = c.output || '—';
      const used = new Set(String(c.mode === 'dec' ? c.output : c.input).toUpperCase().replace(/[^A-Z]/g, ''));
      $('.s1', el).innerHTML = ABC.split('').map(ch => `<span class="${used.has(ch) ? 'hl' : ''}">${ch}</span>`).join('');
      $('.s2', el).innerHTML = ABC.split('').map(ch => `<span class="c">${caesar(ch, k)}</span>`).join('');
      $('.mapk', el).textContent = `A → ${caesar('A', k)}  (key ${k})`;
    }
  };

  /* ---------- 2. BRUTE FORCE ---------- */
  T.brute = {
    name: 'BRUTE FORCE', icon: '🔓', sub: 'try every Caesar key',
    calc(S) { const b = S.brute; b.text = b.pick ? caesar(b.input, -b.pick) : ''; },
    html() {
      return head('🔓', 'BRUTE-FORCE ATTACK', 'Paste the intercepted ciphertext · the tool tries all 25 keys · click the row that makes sense') +
        `<div class="cr-pan red"><h6>INTERCEPTED CIPHERTEXT</h6><input class="cr-in" data-bind="brute.input" data-c="brute.input" data-up="1" placeholder="e.g. KHOOR" spellcheck="false"></div>
        <div class="cr-row" style="margin-top:10px"><div class="cr-col" style="flex:2 1 320px"><div class="cr-pan" style="max-height:none"><h6>ALL 25 KEYS <em class="cnt"></em></h6><table class="cr-tbl" data-c="brute.pick"><thead><tr><th>KEY</th><th>DECRYPTED TEXT</th></tr></thead><tbody></tbody></table></div></div>
        <div class="cr-col" style="flex:1 1 180px"><div class="cr-pan yel"><h6>YOUR PICK</h6><div class="cr-big bpk">—</div><div class="cr-out pt" style="margin-top:6px">—</div><p class="cr-mini">A brute-force attack works because the Caesar cipher has only <b style="color:#facc15">25 keys</b>.</p></div></div></div>`;
    },
    mount(el, ctx) { $('tbody', el).addEventListener('click', e => { const tr = e.target.closest('tr[data-k]'); if (tr) ctx.set('brute.pick', +tr.dataset.k); }); },
    update(el, S) {
      const b = S.brute, has = /[A-Z]/i.test(b.input);
      $('tbody', el).innerHTML = has ? Array.from({ length: 25 }, (_, i) => i + 1).map(k => `<tr class="rw${b.pick === k ? ' pk' : ''}" data-k="${k}" data-c="brute.row" data-v="${k}"><td class="k">${k}</td><td>${esc(caesar(b.input, -k))}</td></tr>`).join('') : '<tr><td colspan="2" style="color:#94a3b8">Type or paste the ciphertext above.</td></tr>';
      $('.cnt', el).textContent = has ? '25 tried' : ''; $('.bpk', el).textContent = b.pick ? 'KEY ' + b.pick : '—'; $('.pt', el).textContent = b.text || '—';
    }
  };

  /* ---------- 3. KEY STRENGTH ---------- */
  const ALGOS = { caesar: ['Caesar', 25, '25 keys'], des: ['DES', Math.pow(2, 56), '56-bit'], tdes: ['3DES', Math.pow(2, 112), '112-bit'], aes128: ['AES-128', Math.pow(2, 128), '128-bit'], aes192: ['AES-192', Math.pow(2, 192), '192-bit'], aes256: ['AES-256', Math.pow(2, 256), '256-bit'] };
  const SETS = [[10, 'digits 0-9 (10)'], [26, 'lowercase a-z (26)'], [52, 'upper + lower letters (52)'], [62, 'letters + digits (62)'], [94, 'all keyboard symbols (94)']];
  T.keyspace = {
    name: 'KEY STRENGTH', icon: '📏', sub: 'combinations & crack time',
    calc(S) { const k = S.keyspace; k.len = Math.max(1, Math.min(40, +k.len || 1)); k.combos = k.kind === 'pin' ? Math.pow(10, k.len) : k.kind === 'pw' ? Math.pow(+k.set || 10, k.len) : (ALGOS[k.algo] || ALGOS.aes128)[1]; k.time = fmtTime(k.combos / (+k.speed || 1e9)); },
    html(S) {
      return head('📏', 'KEY STRENGTH CALCULATOR', 'More possible keys = a brute-force attack takes far longer') +
        `<div class="cr-row"><div class="cr-col"><div class="cr-pan"><h6>WHAT ARE YOU MEASURING?</h6>${seg('keyspace.kind', S.keyspace.kind, [['pin', '🔢 PIN'], ['pw', '🔑 PASSWORD'], ['bits', '🧮 CIPHER KEY']])}
          <div class="kp"><span class="cr-lbl">LENGTH (characters / digits)</span><div class="cr-step" data-c="keyspace.len"><button type="button" data-k="-1">−</button><b class="kl">4</b><button type="button" data-k="1">+</button></div></div>
          <div class="ks"><span class="cr-lbl">CHARACTER SET</span><select class="cr-sel" data-bind="keyspace.set" data-num="1" data-c="keyspace.set">${SETS.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select></div>
          <div class="ka"><span class="cr-lbl">ALGORITHM</span>${seg('keyspace.algo', S.keyspace.algo, Object.keys(ALGOS).map(k => [k, ALGOS[k][0]]))}</div>
          <span class="cr-lbl">ATTACKER SPEED</span><select class="cr-sel" data-bind="keyspace.speed" data-num="1" data-c="keyspace.speed"><option value="1000">1 thousand guesses / second</option><option value="1000000">1 million guesses / second</option><option value="1000000000">1 billion guesses / second</option><option value="1000000000000">1 trillion guesses / second</option></select></div></div>
         <div class="cr-col"><div class="cr-pan yel"><h6>POSSIBLE KEYS</h6><div class="cr-big kc" data-o="keyspace.combos">—</div><div class="cr-calc kf"></div></div>
          <div class="cr-pan red"><h6>TIME TO TRY THEM ALL</h6><div class="cr-big kt" style="font-size:24px" data-o="keyspace.time">—</div></div>
          <div class="cr-pan"><h6>COMPARE (log scale)</h6><div class="cr-bars"></div></div></div></div>`;
    },
    mount(el, ctx) { $$('.cr-step button', el).forEach(b => b.addEventListener('click', () => ctx.set('keyspace.len', Math.max(1, Math.min(40, ctx.S.keyspace.len + +b.dataset.k))))); },
    update(el, S) {
      const k = S.keyspace; segPaint(el, 'keyspace.kind', k.kind); segPaint(el, 'keyspace.algo', k.algo);
      $('.kp', el).style.display = k.kind === 'bits' ? 'none' : ''; $('.ks', el).style.display = k.kind === 'pw' ? '' : 'none'; $('.ka', el).style.display = k.kind === 'bits' ? '' : 'none';
      $('.kl', el).textContent = k.len; $('.kc', el).textContent = fmtBig(k.combos); $('.kt', el).textContent = k.time;
      $('.kf', el).innerHTML = k.kind === 'pin' ? `10 <b>^</b> ${k.len} = ${fmtBig(k.combos)}` : k.kind === 'pw' ? `${k.set} <b>^</b> ${k.len} = ${fmtBig(k.combos)}` : `${ALGOS[k.algo][0]} · ${ALGOS[k.algo][2]}${k.algo === 'caesar' ? '' : ' → 2 ^ ' + ALGOS[k.algo][2].replace(/\D/g, '')}`;
      const items = [['Caesar', 25], ['4-digit PIN', 1e4], ['8-digit PIN', 1e8], ['DES 56-bit', Math.pow(2, 56)], ['AES-128', Math.pow(2, 128)], ['AES-256', Math.pow(2, 256)]], mx = Math.log10(Math.pow(2, 256));
      const me = ['YOUR KEY', k.combos]; $('.cr-bars', el).innerHTML = items.concat([me]).map(([n, v]) => `<div class="cr-bar${n === 'YOUR KEY' ? ' me' : ''}"><span>${n}</span><i style="width:${Math.max(1, Math.log10(Math.max(v, 1)) / mx * 100).toFixed(1)}%"></i><em>${fmtBig(v)}</em></div>`).join('');
    }
  };

  /* ---------- 4. SYMMETRIC LOCK (AES / ChaCha20 demo) ---------- */
  T.sym = {
    name: 'SYMMETRIC LOCK', icon: '🔐', sub: 'one shared secret key',
    calc(S) { const s = S.sym; s.bytes = TE.encode(String(s.msg || '')).length; s.blocks = s.bytes ? Math.ceil(s.bytes / 16) : 0; s.ok = !!(s.opened && s.sent && s.rkey !== '' && s.rkey === s.key); },
    html(S) {
      return head('🔐', 'SYMMETRIC ENCRYPTION', 'The SAME secret key locks and unlocks · demo of AES (block) and ChaCha20 (stream)') +
        `<div class="cr-pan" style="margin-bottom:10px"><h6>CIPHER TYPE <em class="alg"></em></h6>${seg('sym.mode', S.sym.mode, [['block', '🧱 BLOCK · AES-GCM'], ['stream', '🌊 STREAM · ChaCha20']])}<div class="cr-mini md" style="margin-top:6px"></div><div class="vis"></div></div>
        <div class="cr-row"><div class="cr-col"><div class="cr-pan grn"><h6>SENDER</h6><span class="cr-lbl">SHARED SECRET KEY</span><input class="cr-in" data-bind="sym.key" data-c="sym.key" placeholder="the secret key" spellcheck="false">
          <span class="cr-lbl">MESSAGE (PLAINTEXT)</span><textarea class="cr-ta" data-bind="sym.msg" data-c="sym.msg" placeholder="type the message" spellcheck="false"></textarea>
          <div style="margin-top:8px"><button type="button" class="cr-btn grn" data-c="sym.sent">🔒 ENCRYPT &amp; SEND</button></div></div></div>
         <div class="cr-col" style="flex:0 1 200px;justify-content:center"><div class="cr-net" style="flex-direction:column"><span>📡 NETWORK · 🕵️ HACKER SEES:</span><span class="ct" data-o="sym.cipher">nothing sent yet</span></div></div>
         <div class="cr-col"><div class="cr-pan yel"><h6>RECEIVER</h6><span class="cr-lbl">KEY USED TO DECRYPT</span><input class="cr-in" data-bind="sym.rkey" data-c="sym.rkey" placeholder="type the key" spellcheck="false">
          <div style="margin-top:8px"><button type="button" class="cr-btn" data-c="sym.opened">🔓 DECRYPT</button></div><span class="cr-lbl">RESULT</span><div class="cr-out sm" data-o="sym.out">—</div></div></div></div>`;
    },
    mount(el, ctx) {
      $('button[data-c="sym.sent"]', el).addEventListener('click', () => { const s = ctx.S.sym; if (!s.key || !s.msg) { ctx.info('Type a <b>secret key</b> and a <b>message</b> first.'); return; } s.cipher = symEnc(s.msg, s.key); s.sentKey = s.key; s.sentMsg = s.msg; s.out = ''; s.opened = false; ctx.set('sym.sent', true); });
      $('button[data-c="sym.opened"]', el).addEventListener('click', () => { const s = ctx.S.sym; if (!s.sent) { ctx.info('Nothing has arrived yet. The sender must click <b>ENCRYPT &amp; SEND</b> first.'); return; } s.out = symDec(s.cipher, s.rkey); ctx.set('sym.opened', true); });
    },
    onSet(S, p) { const s = S.sym; if (p === 'sym.key' || p === 'sym.msg') { if (s.sent && (s.key !== s.sentKey || s.msg !== s.sentMsg)) { s.sent = false; s.cipher = ''; s.out = ''; s.opened = false; } } if (p === 'sym.rkey') { s.opened = false; s.out = ''; } },
    update(el, S) {
      const s = S.sym; segPaint(el, 'sym.mode', s.mode);
      $('.alg', el).textContent = s.mode === 'block' ? 'AES · 128-bit blocks' : 'ChaCha20 · key stream';
      $('.md', el).innerHTML = s.mode === 'block' ? `Block cipher: the message is cut into fixed <b style="color:#facc15">128-bit (16-byte)</b> blocks and each block is locked. Message: <b style="color:#facc15">${s.bytes}</b> bytes → <b style="color:#facc15">${s.blocks}</b> block(s).` : 'Stream cipher: the data is locked <b style="color:#facc15">bit by bit</b> with a key stream, as it arrives — good for live calls.';
      const b = TE.encode(String(s.msg || ''));
      $('.vis', el).innerHTML = s.mode === 'block' ? `<div class="cr-blocks">${Array.from({ length: s.blocks }, (_, i) => `<span>B${i + 1}: ${esc(String(s.msg).slice(i * 16, i * 16 + 16)).replace(/ /g, '·')}</span>`).join('') || '<span>no data</span>'}</div>` : `<div class="cr-bits">${[...b].slice(0, 24).map(x => x.toString(2).padStart(8, '0')).join(' ') || '…'}</div>`;
      $('[data-o="sym.cipher"]', el).textContent = s.sent ? s.cipher.replace(/(.{2})/g, '$1 ').trim() : 'nothing sent yet';
      const o = $('[data-o="sym.out"]', el); o.textContent = s.opened ? (s.out || '—') : '—'; o.className = 'cr-out sm' + (s.opened ? (s.ok ? ' ok' : ' bad') : '');
      if (s.opened && !s.ok) o.textContent = s.out + '   ✖ wrong key → unreadable';
    }
  };

  /* ---------- 5. PASSWORD → KEY (KDF + salt) ---------- */
  T.kdf = {
    name: 'PASSWORD → KEY', icon: '🧂', sub: 'PBKDF2 · salt · rounds',
    calc(S) { const k = S.kdf; k.same = !!(k.done && k.keyA && k.keyA === k.keyB); },
    html() {
      const user = (u, nm) => `<div class="cr-pan${u === 'A' ? ' grn' : ' yel'}"><h6>USER ${u} · ${nm}</h6><span class="cr-lbl">PASSWORD</span><input class="cr-in" data-bind="kdf.pw${u}" data-c="kdf.pw${u}" placeholder="password" spellcheck="false">
        <span class="cr-lbl">SALT (random data)</span><div style="display:flex;gap:6px"><input class="cr-in" data-bind="kdf.salt${u}" data-c="kdf.salt${u}" placeholder="empty = no salt" spellcheck="false"><button type="button" class="cr-btn gry" data-r="${u}" data-c="kdf.rnd${u}" title="make a random salt">🎲</button></div>
        <span class="cr-lbl">DERIVED KEY (256-bit)</span><div class="cr-out sm" data-o="kdf.key${u}">—</div></div>`;
      return head('🧂', 'PASSWORD-BASED KEY DERIVATION', 'A KDF (like PBKDF2) hashes password + salt many times to make the encryption key') +
        `<div class="cr-pan" style="margin-bottom:10px"><h6>ROUNDS (how many times the password is hashed)</h6><select class="cr-sel" data-bind="kdf.rounds" data-num="1" data-c="kdf.rounds" style="max-width:280px"><option value="1">1 round</option><option value="1000">1,000 rounds</option><option value="100000">100,000 rounds</option></select>
         <button type="button" class="cr-btn" data-c="kdf.done" style="margin-left:8px">⚙️ DERIVE KEYS</button> <span class="cr-mini tm"></span></div>
        <div class="cr-row"><div class="cr-col">${user('A', 'Ravi')}</div><div class="cr-col">${user('B', 'Mona')}</div></div>
        <div class="cr-pan" style="margin-top:10px"><h6>COMPARE</h6><span class="cr-flag cmp">—</span></div>`;
    },
    mount(el, ctx) {
      $$('button[data-r]', el).forEach(b => b.addEventListener('click', () => { const r = new Uint8Array(4); crypto.getRandomValues(r); const v = hex(r).toUpperCase(); const inp = $(`[data-bind="kdf.salt${b.dataset.r}"]`, el); inp.value = v; ctx.set('kdf.salt' + b.dataset.r, v); }));
      $('button[data-c="kdf.done"]', el).addEventListener('click', () => {
        const k = ctx.S.kdf; if (!k.pwA && !k.pwB) { ctx.info('Type a <b>password</b> for at least one user first.'); return; }
        const tm = $('.tm', el); tm.textContent = '⏳ hashing ' + (+k.rounds).toLocaleString('en-US') + ' times…';
        setTimeout(() => { const t0 = performance.now(); k.keyA = k.pwA ? kdf(k.pwA, k.saltA, +k.rounds) : ''; k.keyB = k.pwB ? kdf(k.pwB, k.saltB, +k.rounds) : ''; k.dPw = [k.pwA, k.saltA, k.pwB, k.saltB, k.rounds].join('|'); tm.textContent = '✔ done in ' + Math.round(performance.now() - t0) + ' ms'; ctx.set('kdf.done', true); }, 30);
      });
    },
    onSet(S, p) { const k = S.kdf; if (/^kdf\.(pw|salt|rounds)/.test(p) && k.done && k.dPw !== [k.pwA, k.saltA, k.pwB, k.saltB, k.rounds].join('|')) { k.done = false; k.keyA = k.keyB = ''; } },
    update(el, S) {
      const k = S.kdf; ['A', 'B'].forEach(u => { $(`[data-o="kdf.key${u}"]`, el).textContent = k['key' + u] || '—'; const si = $(`[data-bind="kdf.salt${u}"]`, el); if (si.value !== k['salt' + u]) si.value = k['salt' + u] || ''; });
      const c = $('.cmp', el); if (!k.done || !k.keyA || !k.keyB) { c.className = 'cr-flag cmp'; c.textContent = 'Derive both keys to compare them.'; }
      else { c.className = 'cr-flag cmp ' + (k.same ? 'bad' : 'ok'); c.textContent = k.same ? '⚠ SAME KEY — cracking one password cracks both' : '✔ DIFFERENT KEYS'; }
    }
  };

  /* ---------- 6. KEY COUNTER (key distribution) ---------- */
  T.pairs = {
    name: 'KEY COUNTER', icon: '🔑', sub: 'keys needed for a group',
    calc(S) { const p = S.pairs; p.n = Math.max(2, Math.min(200, +p.n || 2)); p.sym = p.n * (p.n - 1) / 2; p.asym = p.n; },
    html() {
      return head('🔑', 'KEY DISTRIBUTION COUNTER', 'Symmetric: every PAIR of users needs its own secret key') +
        `<div class="cr-row"><div class="cr-col"><div class="cr-pan"><h6>NUMBER OF USERS</h6><div class="cr-step" data-c="pairs.n"><button type="button" data-k="-1">−</button><b class="pn">2</b><button type="button" data-k="1">+</button></div>
          <input type="range" min="2" max="100" data-bind="pairs.n" data-num="1" style="width:100%;margin-top:8px"></div>
          <div class="cr-pan yel"><h6>SYMMETRIC KEYS NEEDED</h6><div class="cr-big ps" data-o="pairs.sym">1</div><div class="cr-calc pf"></div></div>
          <div class="cr-pan grn"><h6>PUBLIC-KEY PAIRS NEEDED</h6><div class="cr-big pa" data-o="pairs.asym">2</div><div class="cr-mini">One key pair per user (public + private).</div></div></div>
         <div class="cr-col"><div class="cr-pan"><h6>EVERY LINE = ONE SECRET KEY <em class="pm"></em></h6><div class="cr-net2"><svg viewBox="0 0 300 200"></svg></div></div></div></div>`;
    },
    mount(el, ctx) { $$('.cr-step button', el).forEach(b => b.addEventListener('click', () => ctx.set('pairs.n', Math.max(2, Math.min(100, ctx.S.pairs.n + +b.dataset.k))))); },
    update(el, S) {
      const p = S.pairs; $('.pn', el).textContent = p.n; $('.ps', el).textContent = p.sym.toLocaleString('en-US'); $('.pa', el).textContent = p.asym; const rg = $('input[type=range]', el); if (+rg.value !== p.n) rg.value = p.n;
      $('.pf', el).innerHTML = `${p.n} × (${p.n} − 1) ÷ 2 = <b>${p.sym.toLocaleString('en-US')}</b>`;
      const n = Math.min(p.n, 14), pts = Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI - Math.PI / 2; return [150 + 80 * Math.cos(a), 100 + 80 * Math.sin(a)]; });
      let s = ''; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) s += `<line x1="${pts[i][0].toFixed(1)}" y1="${pts[i][1].toFixed(1)}" x2="${pts[j][0].toFixed(1)}" y2="${pts[j][1].toFixed(1)}" stroke="#facc15" stroke-opacity=".55" stroke-width="1.3"/>`;
      pts.forEach((q, i) => { s += `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="9" fill="#0e7490" stroke="#67e8f9" stroke-width="2"/><text x="${q[0].toFixed(1)}" y="${(q[1] + 4).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" font-family="system-ui">${i + 1}</text>`; });
      $('svg', el).innerHTML = s; $('.pm', el).textContent = p.n > 14 ? 'showing 14 of ' + p.n + ' users' : '';
    }
  };

  /* ---------- 7. RSA KEY PAIR ---------- */
  const PRIMES = [3, 5, 7, 11, 13, 17, 19, 23, 29];
  T.rsa = {
    name: 'RSA KEY PAIR', icon: '🗝️', sub: 'public & private key',
    calc(S) {
      const r = S.rsa; r.p = +r.p || 0; r.q = +r.q || 0;
      if (r.p && r.q && r.p !== r.q) { r.n = r.p * r.q; r.phi = (r.p - 1) * (r.q - 1); if (r.e && gcd(+r.e, r.phi) !== 1) r.e = 0; r.e = +r.e || 0; r.d = r.e ? modinv(r.e, r.phi) : 0; } else { r.n = r.phi = r.d = 0; r.e = +r.e || 0; }
      r.good = !!(r.c !== '' && r.out !== '' && r.encWith === 'public' && r.decWith === 'private' && +r.out === +r.m);
    },
    html() {
      const po = PRIMES.map(x => `<option value="${x}">${x}</option>`).join('');
      return head('🗝️', 'RSA — PUBLIC KEY CRYPTOGRAPHY', 'Sara makes a key pair · Omar locks with Sara\'s PUBLIC key · only Sara\'s PRIVATE key unlocks') +
        `<div class="cr-row"><div class="cr-col"><div class="cr-pan"><h6>① SARA MAKES HER KEY PAIR</h6>
          <div style="display:flex;gap:8px"><div style="flex:1"><span class="cr-lbl">PRIME p</span><select class="cr-sel" data-bind="rsa.p" data-num="1" data-c="rsa.p"><option value="">—</option>${po}</select></div><div style="flex:1"><span class="cr-lbl">PRIME q</span><select class="cr-sel" data-bind="rsa.q" data-num="1" data-c="rsa.q"><option value="">—</option>${po}</select></div></div>
          <div class="cr-calc cn" style="margin-top:6px"></div><span class="cr-lbl">PUBLIC EXPONENT e</span><select class="cr-sel ee" data-bind="rsa.e" data-num="1" data-c="rsa.e"></select>
          <div class="cr-key" style="margin-top:8px"><div class="pub"><small>🌍 PUBLIC KEY (share it)</small><span class="kpub">—</span></div><div class="prv"><small>🔒 PRIVATE KEY (keep secret)</small><span class="kprv">—</span></div></div></div></div>
         <div class="cr-col"><div class="cr-pan grn"><h6>② OMAR ENCRYPTS A NUMBER</h6><span class="cr-lbl">MESSAGE m (a number smaller than n)</span><input class="cr-in" data-bind="rsa.m" data-num="1" data-c="rsa.m" type="number" min="2" placeholder="e.g. 9">
          <span class="cr-lbl">ENCRYPT WITH</span><select class="cr-sel" data-bind="rsa.encWith" data-c="rsa.encWith"><option value="">— choose a key —</option><option value="public">Sara's PUBLIC key</option><option value="private">Sara's PRIVATE key</option></select>
          <div style="margin-top:8px"><button type="button" class="cr-btn grn" data-c="rsa.c">🔒 ENCRYPT</button> <span class="cr-calc ce"></span></div></div>
          <div class="cr-net"><span>🕵️ HACKER SEES:</span><span class="ct cc">—</span></div>
          <div class="cr-pan yel"><h6>③ SARA DECRYPTS</h6><span class="cr-lbl">DECRYPT WITH</span><select class="cr-sel" data-bind="rsa.decWith" data-c="rsa.decWith"><option value="">— choose a key —</option><option value="private">Sara's PRIVATE key</option><option value="public">Sara's PUBLIC key</option></select>
          <div style="margin-top:8px"><button type="button" class="cr-btn" data-c="rsa.out">🔓 DECRYPT</button> <span class="cr-calc cd"></span></div><span class="cr-lbl">RESULT</span><div class="cr-out" data-o="rsa.out">—</div></div></div></div>`;
    },
    mount(el, ctx) {
      $('button[data-c="rsa.c"]', el).addEventListener('click', () => { const r = ctx.S.rsa; if (!r.n || !r.e) { ctx.info('Make the key pair first: choose <b>p</b>, <b>q</b> and <b>e</b>.'); return; } if (!(+r.m >= 2 && +r.m < r.n)) { ctx.info(`Type a message number from <b>2</b> to <b>${r.n - 1}</b>.`); return; } if (!r.encWith) { ctx.info('Choose the key to encrypt with.'); return; } r.out = ''; r.decWith = r.decWith || ''; ctx.set('rsa.c', modpow(+r.m, r.encWith === 'public' ? r.e : r.d, r.n)); });
      $('button[data-c="rsa.out"]', el).addEventListener('click', () => { const r = ctx.S.rsa; if (r.c === '') { ctx.info('Nothing to decrypt yet: Omar must <b>ENCRYPT</b> first.'); return; } if (!r.decWith) { ctx.info('Choose the key to decrypt with.'); return; } ctx.set('rsa.out', modpow(+r.c, r.decWith === 'private' ? r.d : r.e, r.n)); });
    },
    onSet(S, p) { const r = S.rsa; if (/^rsa\.(p|q|e|m|encWith)$/.test(p)) { r.c = ''; r.out = ''; } if (p === 'rsa.decWith') r.out = ''; },
    update(el, S) {
      const r = S.rsa; $('.cn', el).innerHTML = r.n ? `n = p × q = <b>${r.n}</b> &nbsp; φ = (p−1)(q−1) = <b>${r.phi}</b>` : (r.p && r.p === r.q ? '<span style="color:#fca5a5">p and q must be two different primes</span>' : 'choose two different primes');
      const es = $('.ee', el), opts = r.phi ? [3, 5, 7, 11, 13, 17, 19, 23].filter(e => e < r.phi && gcd(e, r.phi) === 1) : [];
      const want = '<option value="">—</option>' + opts.map(e => `<option value="${e}">${e}</option>`).join(''); if (es.dataset.h !== want) { es.innerHTML = want; es.dataset.h = want; } es.value = r.e || '';
      $('.kpub', el).textContent = r.e && r.n ? `(e = ${r.e}, n = ${r.n})` : '—'; $('.kprv', el).textContent = r.d && r.n ? `(d = ${r.d}, n = ${r.n})` : '—';
      const pi = $('[data-bind="rsa.p"]', el), qi = $('[data-bind="rsa.q"]', el); if (+pi.value !== r.p) pi.value = r.p || ''; if (+qi.value !== r.q) qi.value = r.q || '';
      $('.ce', el).innerHTML = r.c !== '' ? `c = ${r.m}<sup>${r.encWith === 'public' ? r.e : r.d}</sup> mod ${r.n} = <b>${r.c}</b>` : '';
      $('.cc', el).textContent = r.c !== '' ? String(r.c) : '—';
      $('.cd', el).innerHTML = r.out !== '' ? `m = ${r.c}<sup>${r.decWith === 'private' ? r.d : r.e}</sup> mod ${r.n} = <b>${r.out}</b>` : '';
      const o = $('[data-o="rsa.out"]', el); o.textContent = r.out !== '' ? String(r.out) + (+r.out === +r.m ? '  ✔ the original message' : '  ✖ not the message') : '—'; o.className = 'cr-out' + (r.out !== '' ? (+r.out === +r.m ? ' ok' : ' bad') : '');
    }
  };

  /* ---------- 8. SHA-256 HASH ---------- */
  T.hash = {
    name: 'SHA-256 HASH', icon: '🧮', sub: 'fingerprint of data',
    calc(S) { const h = S.hash; h.ha = h.a !== '' ? sha256(h.a) : ''; h.hb = h.b !== '' ? sha256(h.b) : ''; h.match = !!(h.ha && h.ha === h.hb); h.diff = h.ha && h.hb ? [...h.ha].filter((c, i) => c !== h.hb[i]).length : 0; },
    html() {
      return head('🧮', 'SHA-256 HASH CALCULATOR', 'Any data → a fixed 256-bit (64 hex characters) hash · one-way · a tiny change gives a new hash') +
        `<div class="cr-row"><div class="cr-col"><div class="cr-pan grn"><h6>DATA A <em class="la"></em></h6><textarea class="cr-ta" data-bind="hash.a" data-c="hash.a" placeholder="type or paste data" spellcheck="false" style="text-transform:none"></textarea><span class="cr-lbl">SHA-256 OF A</span><div class="cr-out sm" data-o="hash.ha">—</div></div></div>
         <div class="cr-col"><div class="cr-pan yel"><h6>DATA B <em class="lb"></em></h6><textarea class="cr-ta" data-bind="hash.b" data-c="hash.b" placeholder="type or paste data" spellcheck="false" style="text-transform:none"></textarea><span class="cr-lbl">SHA-256 OF B</span><div class="cr-out sm" data-o="hash.hb">—</div></div></div></div>
        <div class="cr-pan" style="margin-top:10px"><h6>COMPARE</h6><span class="cr-flag hm">—</span> <span class="cr-mini hd"></span></div>`;
    },
    update(el, S) {
      const h = S.hash; $('[data-o="hash.ha"]', el).textContent = h.ha || '—'; $('[data-o="hash.hb"]', el).textContent = h.hb || '—';
      $('.la', el).textContent = h.a !== '' ? h.a.length + ' characters in' : ''; $('.lb', el).textContent = h.b !== '' ? h.b.length + ' characters in' : '';
      const m = $('.hm', el); if (!h.ha || !h.hb) { m.className = 'cr-flag hm'; m.textContent = 'Type data in A and B to compare.'; $('.hd', el).textContent = ''; }
      else { m.className = 'cr-flag hm ' + (h.match ? 'ok' : 'bad'); m.textContent = h.match ? '✔ MATCH — the data is identical' : '✖ MISMATCH — the data was changed'; $('.hd', el).textContent = h.match ? '' : `${h.diff} of 64 hex characters are different`; }
      ['a', 'b'].forEach(k => { const t = $(`[data-bind="hash.${k}"]`, el); if (t.value !== h[k]) t.value = h[k]; });
    }
  };

  /* ---------- 9. DIGITAL SIGNATURE ---------- */
  const SKEYS = [['ali-private', "Ali's PRIVATE key"], ['ali-public', "Ali's PUBLIC key"], ['bank-public', "Bank's PUBLIC key"]];
  const h16 = s => sha256(s).slice(0, 16).toUpperCase();
  const tamperMsg = m => { const s = String(m || ''); return /\d/.test(s) ? s.replace(/\d+/, d => String(+d * 10 + 9)) : s + ' (changed)'; };
  T.sign = {
    name: 'DIGITAL SIGNATURE', icon: '✍️', sub: 'sign & verify a file',
    calc(S) { const g = S.sign; g.recv = g.signed ? (g.tamper ? tamperMsg(g.sentMsg) : g.sentMsg) : ''; },
    html() {
      const ko = SKEYS.map(([v, l]) => `<option value="${v}">${l}</option>`).join('');
      return head('✍️', 'DIGITAL SIGNATURE', 'Sign = lock the HASH with the sender\'s PRIVATE key · Verify = open it with the sender\'s PUBLIC key and compare hashes') +
        `<div class="cr-row"><div class="cr-col"><div class="cr-pan grn"><h6>ALI (SENDER)</h6><span class="cr-lbl">INVOICE</span><textarea class="cr-ta" data-bind="sign.msg" data-c="sign.msg" placeholder="e.g. Invoice 1042: pay 500 SAR" spellcheck="false" style="text-transform:none"></textarea>
          <span class="cr-lbl">HASH OF THE INVOICE (SHA-256, first 64 bits)</span><div class="cr-out sm gh">—</div>
          <span class="cr-lbl">SIGN WITH</span><select class="cr-sel" data-bind="sign.skey" data-c="sign.skey"><option value="">— choose a key —</option>${ko}</select>
          <div style="margin-top:8px"><button type="button" class="cr-btn grn" data-c="sign.signed">✍️ SIGN &amp; SEND</button></div><span class="cr-lbl">SIGNATURE</span><div class="cr-out sm gs">—</div></div></div>
         <div class="cr-col" style="flex:0 1 190px;justify-content:center"><div class="cr-net" style="flex-direction:column;color:#fde68a"><span>📡 NETWORK</span><label style="display:flex;gap:6px;align-items:center;color:#fca5a5;cursor:pointer"><input type="checkbox" data-bind="sign.tamper" data-c="sign.tamper"> 🕵️ attacker changes the invoice</label></div></div>
         <div class="cr-col"><div class="cr-pan yel"><h6>BANK (RECEIVER)</h6><span class="cr-lbl">INVOICE RECEIVED</span><div class="cr-out sm gr" style="color:#fef08a">—</div>
          <span class="cr-lbl">OPEN THE SIGNATURE WITH</span><select class="cr-sel" data-bind="sign.okey" data-c="sign.okey"><option value="">— choose a key —</option>${ko}</select>
          <div style="margin-top:8px"><button type="button" class="cr-btn" data-c="sign.result">🔍 VERIFY</button></div>
          <div class="cr-calc gv" style="margin-top:6px"></div><span class="cr-flag gres" style="margin-top:6px">—</span></div></div></div>`;
    },
    mount(el, ctx) {
      $('button[data-c="sign.signed"]', el).addEventListener('click', () => { const g = ctx.S.sign; if (!g.msg) { ctx.info('Write the <b>invoice</b> first.'); return; } if (!g.skey) { ctx.info('Choose the key Ali signs with.'); return; } g.sentMsg = g.msg; g.sentKey = g.skey; g.hash = h16(g.msg); g.sig = h16(g.hash + '#' + g.skey); g.result = ''; ctx.set('sign.signed', true); });
      $('button[data-c="sign.result"]', el).addEventListener('click', () => { const g = ctx.S.sign; if (!g.signed) { ctx.info('Nothing has arrived: Ali must <b>SIGN &amp; SEND</b> first.'); return; } if (!g.okey) { ctx.info('Choose the key the bank uses to open the signature.'); return; }
        g.opened = (g.sentKey === 'ali-private' && g.okey === 'ali-public') ? g.hash : h16(g.sig + '@' + g.okey); g.rehash = h16(g.recv); ctx.set('sign.result', g.opened === g.rehash ? 'VALID' : 'INVALID'); });
    },
    onSet(S, p) { const g = S.sign; if (p === 'sign.msg' || p === 'sign.skey') { if (g.signed && (g.msg !== g.sentMsg || g.skey !== g.sentKey)) { g.signed = false; g.sig = ''; } g.result = ''; } if (p === 'sign.okey' || p === 'sign.tamper') g.result = ''; },
    update(el, S) {
      const g = S.sign; $('.gh', el).textContent = g.msg ? h16(g.msg) : '—'; $('.gs', el).textContent = g.signed ? g.sig : '—'; $('.gr', el).textContent = g.signed ? g.recv : '—';
      const v = $('.gv', el), r = $('.gres', el);
      if (g.result) { v.innerHTML = `opened signature → <b>${g.opened}</b><br>hash of received invoice → <b>${g.rehash}</b>`; r.className = 'cr-flag gres ' + (g.result === 'VALID' ? 'ok' : 'bad'); r.textContent = g.result === 'VALID' ? '✔ VALID — genuine and unchanged' : '✖ INVALID — hashes do not match'; }
      else { v.innerHTML = ''; r.className = 'cr-flag gres'; r.textContent = '—'; }
      const cb = $('[data-bind="sign.tamper"]', el); if (cb.checked !== !!g.tamper) cb.checked = !!g.tamper;
    }
  };

  /* ---------- 10. CERTIFICATE CHECK ---------- */
  T.cert = {
    name: 'CERTIFICATE CHECK', icon: '📜', sub: 'can the browser trust it?',
    calc() {},
    html(S, cfg) {
      return head('📜', 'BROWSER CERTIFICATE CHECK', 'Before the padlock appears the browser checks: CA signature · domain name · expiry date') +
        `<div class="cr-row"><div class="cr-col" style="flex:0 1 230px"><div class="cr-pan"><h6>WEBSITES</h6><div class="cr-sites">${(cfg.certs || []).map(c => `<button type="button" class="cr-site" data-c="cert.sel" data-v="${esc(c.id)}">${esc(c.url)}<em></em></button>`).join('')}</div><p class="cr-mini">Today: <b style="color:#facc15">${esc(cfg.today || '')}</b></p></div></div>
         <div class="cr-col"><div class="cr-pan cbox"></div></div></div>`;
    },
    mount(el, ctx, cfg) {
      el.addEventListener('click', e => {
        const b = e.target.closest('[data-chk]'); if (b) { const id = ctx.S.cert.sel; if (id) ctx.set(`cert.${id}.${b.dataset.chk}`, true); return; }
        const v = e.target.closest('[data-vd]'); if (v) { const id = ctx.S.cert.sel; if (!id) return; const c = ctx.S.cert[id] || {}; if (!(c.sig && c.dom && c.exp)) { ctx.info('Run all <b>three checks</b> before you decide.'); return; } ctx.set(`cert.${id}.v`, v.dataset.vd); }
      });
    },
    update(el, S, cfg) {
      const sel = S.cert.sel, C = (cfg.certs || []).find(c => c.id === sel), st = (sel && S.cert[sel]) || {};
      $$('.cr-site', el).forEach(b => { const id = b.dataset.v, s = S.cert[id] || {}; b.classList.toggle('on', id === sel); $('em', b).textContent = s.v === 'trust' ? '🔒' : s.v === 'block' ? '⛔' : ''; });
      const box = $('.cbox', el); if (!C) { box.innerHTML = '<h6>CERTIFICATE</h6><div class="cr-mini">Click a website on the left to open its certificate.</div>'; return; }
      const host = String(C.url).replace(/^https?:\/\//, '').split('/')[0], ok = { sig: C.sig !== false, dom: String(C.cn).toLowerCase() === host.toLowerCase() || (String(C.cn).startsWith('*.') && host.endsWith(C.cn.slice(1))), exp: (!cfg.today || (C.from <= cfg.today && cfg.today <= C.to)) };
      const row = (k, l, okT, badT) => `<button type="button" data-chk="${k}" data-c="cert.${C.id}.${k}" class="${st[k] ? (ok[k] ? 'ok' : 'bad') : ''}"><span>${l}</span><b>${st[k] ? (ok[k] ? '✔ ' + okT : '✖ ' + badT) : 'CHECK ▸'}</b></button>`;
      box.innerHTML = `<h6>CERTIFICATE (X.509)</h6><div class="cr-url ${st.v === 'trust' ? 'ok' : st.v === 'block' ? 'bad' : ''}">${st.v === 'trust' ? '🔒' : st.v === 'block' ? '⚠️' : '🌐'} ${esc(C.url)}</div>
        <div class="cr-cert">Issued to (domain): <b>${esc(C.cn)}</b><br>Issued by (CA): <b>${esc(C.issuer)}</b><br>Valid from <b>${esc(C.from)}</b> to <b>${esc(C.to)}</b><br>Public key: <b>RSA 2048-bit</b><div class="chain">Chain of trust: ${(C.chain || []).map(esc).join(' → ')}</div></div>
        <div class="cr-chk">${row('sig', '1 · CA signature', 'signed by a trusted CA', 'signature NOT trusted')}${row('dom', '2 · Domain name', 'matches the address', 'does NOT match the address')}${row('exp', '3 · Expiry date', 'valid today', 'EXPIRED or not yet valid')}</div>
        <div style="display:flex;gap:8px;margin-top:10px"><button type="button" class="cr-btn grn" data-vd="trust" data-c="cert.${C.id}.v" data-v="trust">🔒 TRUST · show padlock</button><button type="button" class="cr-btn red" data-vd="block" data-c="cert.${C.id}.v" data-v="block">⛔ BLOCK · show warning</button></div>`;
    }
  };

  /* ------------------------------------------------------------------ MOUNT: the workbench + missions ------------------------------------------------------------------ */
  function mount(scene, body, api) {
    SIM._ensureCss(); ensureCss();
    const M0 = scene.missions || [], tools = (scene.tools || Object.keys(T)).filter(t => T[t]), cfg = scene;
    body.innerHTML = `<div class="cw-card"><h3>${esc(scene.icon || '')} ${rich(scene.h3 || scene.title)}</h3><div class="sub">${rich(scene.story || '')}</div>
      <div class="cw-sc3 cr-wb"><div class="cr-box"><h5>TOOLBOX</h5>${tools.map(t => `<button type="button" class="cr-tc" data-tool="${t}"><i>${T[t].icon}</i><span>${esc(T[t].name)}<small>${esc(T[t].sub)}</small></span></button>`).join('')}</div>
      <div class="cr-main"><div class="cr-empty"><div>👈 Open a tool from the <b>TOOLBOX</b>.<br>A glowing tool is the one your mission needs.</div></div></div><span class="tag3d">${esc(scene.tag || scene.title)}</span></div><div class="pane"></div></div>`;
    const wb = $('.cr-wb', body), main = $('.cr-main', wb), pane = $('.pane', body);
    const S = newState(); let alive = true, k = -1, M = null, finished = false, timer = 0, spotFn = null;
    const ctx = {
      S,
      set(p, v) { setP(S, p, v); const t = String(p).split('.')[0]; if (T[t]) { if (T[t].onSet) T[t].onSet(S, p); T[t].calc(S, cfg); } paintTool(); refresh(); },
      info(html) { fb('info', html); }
    };
    tools.forEach(t => T[t].calc(S, cfg));
    function openTool(t) {
      if (!T[t]) return; S.tool = t; $$('.cr-tc', wb).forEach(b => b.classList.toggle('on', b.dataset.tool === t));
      T[t].calc(S, cfg); main.innerHTML = `<div class="cr-tool" data-t="${t}">${T[t].html(S, cfg)}</div>`; const el = main.firstChild;
      wire(el, ctx); if (T[t].mount) T[t].mount(el, ctx, cfg); paintTool(); refresh();
    }
    function paintTool() { const el = main.firstChild; if (el && el.dataset && el.dataset.t && T[el.dataset.t]) { try { T[el.dataset.t].update(el, S, cfg); } catch (e) { console.error('[cyber-crypto]', e); } } }
    $$('.cr-tc', wb).forEach(b => b.addEventListener('click', () => { if (S.tool !== b.dataset.tool) openTool(b.dataset.tool); }));

    const fbEl = () => $('.sm-fb', pane);
    function fb(kind, html) { const e = fbEl(); if (!e) return; e.className = 'sm-fb ' + kind; e.innerHTML = html; }
    function bad(msg, sig) { if (finished) return; api.mistake(msg, sig == null ? msg : sig); fb('bad', '✖ ' + msg); }
    function good(msg) {
      if (finished) return; finished = true; const i = k; if (CA.hotspot) CA.hotspot.clear();
      api.award(10); const txt = String(msg || M.ok || 'Correct.').replace(/^✅\s*/, ''); api.done(i); api.result('good', '✅ ' + txt);
      if (!alive) return;
      const e = fbEl(); if (e) { e.className = 'sm-fb good'; e.innerHTML = '✅ ' + rich(txt) + (i < M0.length - 1 ? `<div class="sm-next"><button type="button" class="sm-btn">Next mission ▶</button></div>` : ''); const nb = $('.sm-next button', pane); if (nb) nb.addEventListener('click', () => { clearTimeout(timer); start(i + 1); }); }
      spotFn = () => $('.sm-next button', pane); $$('.cr-tc', wb).forEach(b => b.classList.remove('need'));
      timer = setTimeout(() => { if (alive && k === i) start(i + 1); }, 4200);
    }
    /* the guided steps of a mission: [{lbl, ok, path, v}] */
    function checklist(m) {
      const L = []; if (m.tool) L.push({ lbl: `Open **${T[m.tool] ? T[m.tool].name : m.tool}** in the TOOLBOX (it glows).`, ok: S.tool === m.tool, tool: m.tool });
      (m.need || []).forEach(n => L.push({ lbl: n[2] || `Set ${n[0]}`, ok: match(getP(S, n[0]), n[1]), path: n[0], v: n[1] })); return L;
    }
    const needMet = m => checklist(m).every(x => x.ok);
    const hasQ = m => !!(m.ask || m.opts || m.k === 'order' || m.k === 'sort');
    function paintList() {
      if (!M) return; const ul = $('.cr-list', pane); if (!ul) return; const L = checklist(M), first = L.findIndex(x => !x.ok);
      ul.innerHTML = L.map((x, i) => `<li class="${x.ok ? 'ok' : ''}${i === first ? ' now' : ''}"><i>${x.ok ? '✓' : i + 1}</i><span>${rich(x.lbl)}</span></li>`).join('');
      const w = $('.cr-wait', pane); if (w) w.style.display = first < 0 ? 'none' : '';
      $$('.cr-tc', wb).forEach(b => b.classList.toggle('need', !finished && M.tool === b.dataset.tool && S.tool !== M.tool));
    }
    function refresh() { if (!M || finished) return; paintList(); if (!hasQ(M) && needMet(M)) good(M.ok); }
    function target(x) {
      if (x.tool) return $(`.cr-tc[data-tool="${x.tool}"]`, wb);
      const p = x.path, v = x.v; let e = null;
      if (v != null && typeof v !== 'object') e = $(`[data-c="${p}"][data-v="${esc(String(v))}"]`, main);
      if (!e && /^cert\.([^.]+)\./.test(p)) { const id = p.split('.')[1]; if (S.cert.sel !== id) e = $(`[data-c="cert.sel"][data-v="${esc(id)}"]`, main); }
      if (!e && p === 'brute.pick' && v != null) e = $(`tr[data-v="${v}"]`, main);
      return e || $(`[data-c="${p}"]`, main) || $(`[data-bind="${p}"]`, main);
    }

    const UI = {
      ask(m, b) {
        b.innerHTML = `${m.q ? `<div class="sm-q">${rich(m.q)}</div>` : ''}<div class="cr-ask">${m.ask.map((f, i) => `<label>${rich(f.l)}<input type="text" data-a="${i}" autocomplete="off" spellcheck="false" placeholder="${esc(f.ph || 'type your answer')}"></label>`).join('')}</div><div><button type="button" class="sm-btn cr-check">${esc(m.btn || 'CHECK ✓')}</button></div>`;
        const ok = (f, v) => [].concat(f.accept).some(a => norm(a).replace(/[,\s]/g, '') === norm(v).replace(/[,\s]/g, ''));
        const wrong = () => m.ask.map((f, i) => [f, $(`[data-a="${i}"]`, b)]).filter(([f, e]) => !ok(f, e.value));
        spotFn = () => { const L = checklist(m).find(x => !x.ok); if (L) return target(L); const w = wrong()[0]; return w ? w[1] : $('.sm-btn', b); };
        const go = () => {
          if (finished) return; if (!needMet(m)) { fb('info', '👆 First finish the <b>tool steps</b> above (the ones without a ✓).'); return; }
          const w = wrong(); $$('input', b).forEach(e => { e.classList.remove('err'); e.classList.add('okk'); }); w.forEach(([, e]) => { e.classList.remove('okk'); e.classList.add('err'); });
          if (w.some(([, e]) => !e.value.trim())) { fb('info', 'Type an answer in every box.'); return; }
          if (w.length) bad(w.map(([f]) => f.hint || m.hint || `Check “${plain(f.l)}” again — use the tool.`).join(' '), w.map(([f, e]) => f.l + ':' + norm(e.value)).join('|'));
          else good(m.ok);
        };
        $('.sm-btn', b).addEventListener('click', go); $$('input', b).forEach(e => e.addEventListener('keydown', ev => { if (ev.key === 'Enter') go(); }));
      },
      choose(m, b) {
        b.innerHTML = `<div class="sm-q">${rich(m.q || '')}</div><div class="sm-opts">${m.opts.map((o, j) => `<button type="button" class="sm-opt" data-j="${j}">${rich(o)}</button>`).join('')}</div>`;
        const ans = [].concat(m.ans), got = new Set();
        spotFn = () => { const L = checklist(m).find(x => !x.ok); if (L) return target(L); return $(`.sm-opt[data-j="${ans.find(a => !got.has(a))}"]`, b); };
        $$('.sm-opt', b).forEach(o => o.addEventListener('click', () => {
          if (finished) return; if (!needMet(m)) { fb('info', '👆 First finish the <b>tool steps</b> above, then answer.'); return; }
          const j = +o.dataset.j;
          if (ans.includes(j)) { got.add(j); o.classList.add('good'); o.disabled = true; if (got.size >= ans.length) good(m.ok); else fb('info', '✔ Right — choose the other correct answer too.'); }
          else { o.disabled = true; bad((m.bad && (m.bad[j] || m.bad.all)) || m.hint || 'Not quite. Read the guide section again and look at the tool.', 'o' + j); }
        }));
      },
      order(m, b) {
        const pool = m.items.map((t, i) => ({ t, i })); let seed = m.items.join('').length + 7; for (let i = pool.length - 1; i > 0; i--) { seed = (seed * 9301 + 49297) % 233280; const j = Math.floor(seed / 233280 * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
        if (pool.every((p, i) => p.i === i)) pool.reverse(); let n = 0;
        b.innerHTML = `${m.q ? `<div class="sm-q">${rich(m.q)}</div>` : ''}<div class="sm-ord">${pool.map(p => `<button type="button" class="sm-opt" data-i="${p.i}">${rich(p.t)}</button>`).join('')}</div><ol class="sm-out"></ol>`;
        spotFn = () => $(`.sm-opt[data-i="${n}"]`, b);
        $$('.sm-opt', b).forEach(o => o.addEventListener('click', () => {
          if (finished) return; const i = +o.dataset.i;
          if (i === n) { o.style.display = 'none'; $('.sm-out', b).insertAdjacentHTML('beforeend', `<li>${rich(m.items[i])}</li>`); n++; api.award(2); if (n >= m.items.length) good(m.ok); else fb('info', `✔ Step ${n} of ${m.items.length} is right.`); }
          else bad(m.nope || 'That does not come next. What must happen <b>first</b>?', 'n' + n + 'i' + i);
        }));
      },
      sort(m, b) {
        const left = m.items.map((x, i) => i); let cur = 0;
        const paint = () => {
          if (!left.length) return; cur = left[0]; const it = m.items[cur];
          b.innerHTML = `${m.q ? `<div class="sm-q">${rich(m.q)}</div>` : ''}<div class="sm-prog"><i>${m.items.length - left.length} / ${m.items.length} sorted</i></div><div class="sm-card">${rich(it.txt)}</div><div class="sm-bk">${m.buckets.map((k2, j) => `<button type="button" data-b="${j}" style="--c:${k2.c || '#475569'}">${rich(k2.l)}</button>`).join('')}</div>`;
          spotFn = () => $(`[data-b="${it.b}"]`, b);
          $$('[data-b]', b).forEach(bt => bt.addEventListener('click', () => {
            if (finished) return; const j = +bt.dataset.b;
            if (j === it.b) { left.shift(); api.award(2); if (!left.length) good(m.ok); else { fb('info', '✔ ' + rich(it.why || 'Right.')); paint(); } }
            else bad(it.no || `Not that box. ${m.hint || 'Read the guide again.'}`, 'i' + cur + 'b' + j);
          }));
        };
        paint();
      }
    };

    function start(i) {
      clearTimeout(timer); finished = false; spotFn = null; if (CA.hotspot) CA.hotspot.clear(); if (!alive) return;
      if (i >= M0.length || api.isDone(i)) { const nx = M0.findIndex((_, j) => !api.isDone(j)); if (nx < 0) { k = M0.length; M = null; pane.innerHTML = `<div class="sm-p cr-pane"><div class="sm-end">🎉 All missions of this part are done.</div><div class="sm-fb"></div></div>`; $$('.cr-tc', wb).forEach(b => b.classList.remove('need')); return; } i = nx; }
      k = i; M = M0[i];
      if (M.set) Object.keys(M.set).forEach(p => { setP(S, p, M.set[p]); const t = p.split('.')[0]; if (T[t]) { if (T[t].onSet) T[t].onSet(S, p); T[t].calc(S, cfg); } });
      const L = checklist(M);
      pane.innerHTML = `<div class="sm-p cr-pane"><div class="sm-say">${rich(M.say)}</div>${L.length ? `<ul class="cr-list"></ul>${hasQ(M) ? '<div class="cr-wait">⬆ Tick every step, then answer below.</div>' : ''}` : ''}<div class="sm-body"></div><div class="sm-fb"></div></div>`;
      const b = $('.sm-body', pane);
      if (M.ask) UI.ask(M, b); else if (M.k === 'order') UI.order(M, b); else if (M.k === 'sort') UI.sort(M, b); else if (M.opts) UI.choose(M, b);
      else spotFn = () => { const x = checklist(M).find(y => !y.ok); return x ? target(x) : null; };
      if (M.set && S.tool && Object.keys(M.set).some(p => p.split('.')[0] === S.tool)) openTool(S.tool);
      else if (M.tool && !S.tool && !L.length) openTool(M.tool);
      paintList(); refresh();
    }
    const R = {
      guide(i) { const m = M0[i]; return m ? rich(m.say) : ''; },
      hotspot() { try { return spotFn ? spotFn() : null; } catch (_) { return null; } },
      cleanup() { alive = false; clearTimeout(timer); }
    };
    setTimeout(() => { if (!alive) return; start(0); try { window.__crypto = { S, ctx, start, openTool, state: () => ({ k, M, finished }) }; } catch (_) {} }, 0);
    return R;
  }
  CR.mount = mount;

  /* a scene with "kind":"crypto" is drawn by this file; every other scene stays a 3D room (cyber-sim.js) */
  const mount3d = SIM.mount;
  SIM.mount = function (scene, body, api) { return scene && scene.kind === 'crypto' ? mount(scene, body, api) : mount3d.apply(this, arguments); };
  const lint3d = SIM.lint;
  SIM.lint = function (name, S) {
    if (!S || S.kind !== 'crypto') return lint3d && lint3d.apply(this, arguments);
    const w = m => console.warn('[cyber-crypto] ' + name + ': ' + m);
    (S.tools || []).forEach(t => { if (!T[t]) w('unknown tool "' + t + '"'); });
    (S.missions || []).forEach((m, i) => { if (!m.t) w('mission ' + (i + 1) + ' has no rubric title (t)'); if (m.tool && !T[m.tool]) w('mission ' + (i + 1) + ' uses unknown tool ' + m.tool); if (m.tool && S.tools && S.tools.indexOf(m.tool) < 0) w('mission ' + (i + 1) + ': tool ' + m.tool + ' is not in the toolbox'); });
    const n = (S.missions || []).length; if (n < 8 || n > 10) w('has ' + n + ' missions (8-10 recommended)');
  };
})();
