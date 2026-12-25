(() => {
'use strict';
const D = window.DATA, KEY = 'lostdragon19';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
const REDUCE = matchMedia('(prefers-reduced-motion:reduce)').matches;
const I = (p, c = 'i') => `<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const IC = {
  play: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg>', stop: '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="3"/></svg>',
  say: I('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>'), mic: I('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
  gear: I('<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.4"/><circle cx="8" cy="17" r="2.4"/>'), again: I('<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/>'), x: I('<path d="M6 6l12 12M18 6L6 18"/>'), down: I('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'), bin: I('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>')
};
const FLAME = '<svg class="fl" viewBox="0 0 66 80" aria-hidden="true"><path d="M34 2c4 14 26 24 26 48 0 16-12 28-27 28S6 66 6 50c0-10 5-17 11-23 0 8 3 12 7 13C22 26 26 12 34 2z" fill="#e2592b"/><path d="M34 26c3 10 14 16 14 30 0 11-7 19-15 19s-15-7-15-17c0-7 4-11 7-15 1 5 3 7 5 7 0-9 0-16 4-24z" fill="#f6a531"/><path d="M33 50c2 5 7 8 7 15 0 6-3 10-7 10s-8-4-8-9c0-6 5-9 8-16z" fill="#ffe9a8"/></svg>';
// ---------- drawn faces and cue pictures ----------
const eye = (x, y, c = '#1d1a16') => `<circle cx="${x}" cy="${y}" r="5.4" fill="${c}"/><circle cx="${x + 1.8}" cy="${y - 1.8}" r="1.7" fill="#fff"/>`;
const PIC = {
  horse: `<path d="M30 30L26 6l16 14M70 30l4-24-16 14" fill="#8a5630"/><path d="M28 34c0-14 44-14 44 0 0 18-6 30-8 44-2 14-26 14-28 0-2-14-8-26-8-44z" fill="#a86a3c"/><path d="M50 4c10 6 10 26 2 42-10-12-12-30-2-42z" fill="#3f2616"/><ellipse cx="50" cy="80" rx="16" ry="12" fill="#e3bf98"/><circle cx="44" cy="80" r="2.6"/><circle cx="56" cy="80" r="2.6"/>${eye(36, 46)}${eye(64, 46)}`,
  monkey: `<circle cx="16" cy="48" r="13" fill="#6d4327"/><circle cx="84" cy="48" r="13" fill="#6d4327"/><circle cx="16" cy="48" r="7" fill="#e9c29b"/><circle cx="84" cy="48" r="7" fill="#e9c29b"/><circle cx="50" cy="48" r="34" fill="#6d4327"/><path d="M50 32c-6-9-24-6-24 10 0 8 4 12 6 16 0 16 36 16 36 0 2-4 6-8 6-16 0-16-18-19-24-10z" fill="#e9c29b"/>${eye(39, 44)}${eye(61, 44)}<path d="M38 64c6 8 18 8 24 0" fill="none" stroke="#5a2f1c" stroke-width="3" stroke-linecap="round"/>`,
  rabbit: `<path d="M36 44C20 34 22 2 32 2s14 24 12 40M64 44C80 34 78 2 68 2S54 26 56 42" fill="#dcd6cf"/><path d="M36 36c-6-10-6-26-3-28M64 36c6-10 6-26 3-28" stroke="#f3aeb0" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="50" cy="62" r="30" fill="#eee9e3"/>${eye(38, 58)}${eye(62, 58)}<path d="M45 68h10l-5 6z" fill="#e58387"/><path d="M46 80h8v8h-8z" fill="#fff" stroke="#a59c92"/>`,
  ox: `<path d="M22 34C4 32 2 14 8 6c4 12 12 16 22 18M78 34c18-2 20-20 14-28-4 12-12 16-22 18" fill="#f1e3c0"/><path d="M24 28c0-12 52-12 52 0 4 18-4 30-6 42-3 18-37 18-40 0-2-12-10-24-6-42z" fill="#5b4334"/><ellipse cx="50" cy="76" rx="21" ry="15" fill="#caa78a"/><ellipse cx="42" cy="75" rx="3.6" ry="4.6"/><ellipse cx="58" cy="75" rx="3.6" ry="4.6"/>${eye(36, 46)}${eye(64, 46)}`,
  tiger: `<circle cx="22" cy="22" r="12" fill="#e58a2b"/><circle cx="78" cy="22" r="12" fill="#e58a2b"/><circle cx="50" cy="52" r="37" fill="#f09a35"/><path d="M50 16v14M40 17l3 11M60 17l-3 11M14 46l13 4M14 60l13 0M86 46l-13 4M86 60l-13 0" stroke="#251a12" stroke-width="5" stroke-linecap="round"/><ellipse cx="50" cy="69" rx="19" ry="14" fill="#fff3df"/><path d="M43 60h14l-7 8z" fill="#c4544a"/><path d="M50 68v6M42 77c5 3 11 3 16 0" stroke="#251a12" stroke-width="3" fill="none" stroke-linecap="round"/>${eye(36, 46)}${eye(64, 46)}`,
  snake: `<path d="M20 88c26 8 62 4 60-10S32 72 32 56" stroke="#2f7d4e" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M24 34c0-18 52-18 52 0 0 16-10 28-26 28S24 50 24 34z" fill="#3c9a62"/>${eye(38, 34)}${eye(62, 34)}<path d="M50 60v14m0 0l-6 7m6-7l6 7" stroke="#c9302c" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M40 50c6 4 14 4 20 0" stroke="#174a2c" stroke-width="3" fill="none"/>`,
  dragon: `<path d="M30 30L16 4l24 16M70 30L84 4 60 20" fill="#c9971f"/><path d="M50 10l7 14H43z" fill="#c9971f"/><path d="M24 34c4-18 48-18 52 0 3 16-6 24-8 36-2 18-34 18-36 0-2-12-11-20-8-36z" fill="#e9b93a"/><path d="M34 66c0-10 32-10 32 0 2 20-34 20-32 0z" fill="#f7dc86"/><circle cx="42" cy="66" r="3"/><circle cx="58" cy="66" r="3"/>${eye(37, 44, '#5b2a10')}${eye(63, 44, '#5b2a10')}`,
  wolf: `<path d="M22 44L16 6l24 18M78 44l6-38-24 18" fill="#4a4f5c"/><path d="M50 14c30 0 38 20 38 38S70 96 50 96 12 70 12 52s8-38 38-38z" fill="#9c3a22"/><path d="M24 40c4-16 48-16 52 0 3 18-14 24-18 38-3 10-13 10-16 0-4-14-21-20-18-38z" fill="#596070"/><path d="M44 70h12l-6 8z" fill="#16181d"/>${eye(38, 46, '#c9302c')}${eye(62, 46, '#c9302c')}`,
  storm: `<path d="M24 52a16 16 0 0 1 2-32 22 22 0 0 1 42-2 17 17 0 0 1 8 34z" fill="#5f7f99"/><path d="M52 42L36 68h12l-6 24 24-32H53l8-18z" fill="#f2bb30"/><path d="M26 62l-5 12M76 62l-5 12" stroke="#3f7fae" stroke-width="5" stroke-linecap="round"/>`,
  cave: `<path d="M6 88C8 40 24 12 50 12s42 28 44 76z" fill="#5c5148"/><path d="M28 88c0-32 8-46 22-46s22 14 22 46z" fill="#17120f"/><circle cx="43" cy="66" r="3.6" fill="#e2392b"/><circle cx="57" cy="66" r="3.6" fill="#e2392b"/>`,
  pepper: `<path d="M56 24c26 4 30 34 8 52-14 11-34 14-44 10 22-6 22-20 20-36-2-18 4-26 16-26z" fill="#b3202a"/><path d="M56 26c-4-8 2-16 10-18" stroke="#2f7d4e" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M44 40c2 12 2 22-4 32" stroke="#ef7b72" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  fire: `<path d="M52 6c4 16 30 26 30 52 0 20-14 34-32 34S18 78 18 60c0-12 6-20 13-27 0 9 4 14 8 15C37 32 42 18 52 6z" fill="#e2592b"/><path d="M51 48c3 8 13 12 13 25 0 10-6 17-14 17s-14-7-14-15c0-10 11-14 15-27z" fill="#ffc64a"/>`,
  love: `<path d="M50 88C10 58 8 36 16 24c10-14 28-8 34 6 6-14 24-20 34-6 8 12 6 34-34 64z" fill="#b3432b"/><path d="M26 32c4-6 10-6 14-3" stroke="#f3b9a6" stroke-width="5" fill="none" stroke-linecap="round"/>`
};
const pic = k => D.img['c_' + k + '.webp'] ? `<img src="${url('img', 'c_' + k + '.webp')}" alt="" style="width:100%;height:clamp(46px,13vh,104px);object-fit:contain">` : `<svg viewBox="0 0 100 100" aria-hidden="true">${PIC[k]}</svg>`;

// ---------- files: a path on the web, base64 in the single file ----------
const U = {};
function bytes(d) { const b = atob(d.slice(d.indexOf(',') + 1)), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
function url(kind, n) { const s = D[kind][n]; if (!s) return ''; if (!s.startsWith('data:')) return s; return U[n] || (U[n] = URL.createObjectURL(new Blob([bytes(s)], { type: s.slice(5, s.indexOf(';')) }))); }

// ---------- state ----------
const blank = () => ({ acc: 'US', pace: 1, ar: true, fx: true, vol: 1, view: 'home', mode: 'solo', pl: [{ n: 'You', p: 0 }], turn: 0, streak: 0, heard: {},
  spark: {}, match: 0, forms: 0, storm: { lvl: 1, top: -1, ch: {}, c: 0 }, rf: { seen: [], right: 0, all: 0, fix: 0, best: 0, rounds: 0 }, span: { f: 0, b: 0 }, gap: {}, two: {}, order: 0, cut: {}, trick: {}, retell: [], conf: [0, 0], big: {}, pair: 0, notes: ['', '', '', '', ''], free: 0 });
let S; try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = blank(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const n = o => Object.keys(o).length;
const STEPS = [
  ['spark', 'Spark', () => n(S.spark) >= 1], ['forge', 'Words', () => S.match && S.forms], ['storm', 'Storm Ears', () => n(S.storm.ch) >= 6], ['rf', 'Real or Fake', () => S.rf.rounds >= 1],
  ['mem', 'Memory', () => S.span.f && n(S.gap) >= 5 && S.order], ['tell', 'Storyteller', () => n(S.cut) >= 6 && n(S.trick) >= 4], ['stage', 'Your Story', () => S.retell.length >= 1 && n(S.big) >= 1]];

// ---------- sound ----------
let ctx, master, fxG, bedG, voG; const BUF = {}, voice = new Audio(); voice.preload = 'auto'; voice.playsInline = true;
function initAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  ctx = new AC(); master = ctx.createGain(); const c = ctx.createDynamicsCompressor(); c.threshold.value = -5; c.ratio.value = 8; master.connect(c); c.connect(ctx.destination);
  fxG = ctx.createGain(); bedG = ctx.createGain(); voG = ctx.createGain(); [fxG, bedG, voG].forEach(g => g.connect(master)); bedG.gain.value = 0;
  try { ctx.createMediaElementSource(voice).connect(voG); voice._r = 1; } catch (e) {}
  vols(); ['ok', 'bad', 'tap', 'chain', 'rec', 'stop'].forEach(buf);
}
function vols() { if (ctx) { master.gain.value = S.vol; fxG.gain.value = S.fx ? .75 : 0; } if (!voice._r) voice.volume = Math.min(1, S.vol); }
function buf(k, bed) {
  const f = (bed ? 'bed_' : 'fx_') + k; if (BUF[f]) return BUF[f]; const s = D.audio[f + '.mp3']; if (!s || !ctx) return Promise.resolve(null);
  return BUF[f] = (s.startsWith('data:') ? Promise.resolve(bytes(s).buffer) : fetch(s).then(r => r.arrayBuffer())).then(b => new Promise((ok, no) => { const p = ctx.decodeAudioData(b, ok, no); if (p && p.then) p.then(ok, no); })).catch(() => { delete BUF[f]; return null; });
}
function fx(k, g = 1, pan = 0, to) { if (!ctx) return; buf(k).then(b => { if (!b) return; const s = ctx.createBufferSource(), v = ctx.createGain(); s.buffer = b; v.gain.value = g; s.connect(v); if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; v.connect(p); p.connect(to || fxG); } else v.connect(to || fxG); s.start(); }); }
let ep = 0; const alive = e => e === ep; let vDone = null, vTick = null, vStop = 0;
// one reusable audio element (iPhone safe). a..b = a part of the original sound track
function play(file, { a, b, rate, tick } = {}) {
  stopVoice(); const u = url('audio', file); if (!u) return Promise.resolve(false);
  return new Promise(res => {
    vDone = res; vTick = tick || null; vStop = b || 0; if (voice._u !== u) { voice.src = u; voice._u = u; }
    const go = () => { try { voice.currentTime = a || 0; } catch (e) {} voice.playbackRate = rate || S.pace; voice.preservesPitch = voice.webkitPreservesPitch = true; const p = voice.play(); if (p) p.catch(() => fin(false)); };
    if (!a || voice.readyState >= 1) go(); else voice.addEventListener('loadedmetadata', go, { once: true });
  });
}
function fin(ok) { const d = vDone; vDone = null; vTick = null; vStop = 0; if (d) d(ok); }
function stopVoice() { voice.pause(); fin(false); }
voice.addEventListener('ended', () => fin(true));
(function loop() { if (!voice.paused) { if (vTick) vTick(voice.currentTime); if (vStop && voice.currentTime >= vStop) { voice.pause(); fin(true); } } setTimeout(loop, 40); })();
const say = f => play(f + '_' + S.acc + '.mp3');
const orig = (r, o = {}) => play('story.mp3', { a: r[0], b: r[1], ...o });
const wait = ms => new Promise(r => setTimeout(r, ms));
async function host(k, force) { if (!force && S.heard[k]) return; S.heard[k] = 1; save(); await say(k); }
let rc = 0; const react = ok => { fx(ok ? 'ok' : 'bad', .7); rc++; if (rc % 4 === 0) say(ok ? 'r_good' + (1 + rc / 4 % 3 | 0) : 'r_bad' + (1 + rc / 4 % 2 | 0)); };

// ---------- the storm: sound beds, animals, everyday noise, rain and lightning ----------
const LV = ['Calm', 'Rain', 'Storm', 'Wild', 'Chaos'];
const NOISE = { near: ['wings', 'crow', 'growl', 'cow', 'frog', 'hiss', 'roar', 'horse', 'monkey', 'steps'], life: ['phone', 'ping', 'knock', 'horn', 'cough', 'alarm', 'glass', 'dog'] };
const WX = { lvl: 0, bed: '', srcs: [], t: [], look: 0 };
function weather(lvl, bed, loud = 1) {
  WX.lvl = lvl; WX.srcs.forEach(s => { try { s.v.gain.setTargetAtTime(0, ctx.currentTime, .3); s.stop(ctx.currentTime + 1.6); } catch (e) {} }); WX.srcs = []; WX.t.forEach(clearTimeout); WX.t = []; WX.look = lvl;
  if (!ctx) return; const id = WX.id = (WX.id || 0) + 1; bedG.gain.setTargetAtTime(lvl ? loud : 0, ctx.currentTime, .4); if (!lvl) return;
  const add = (k, g) => buf(k, 1).then(b => { if (!b || WX.id !== id) return; const s = ctx.createBufferSource(), v = ctx.createGain(); s.buffer = b; s.loop = true; v.gain.value = 0; v.gain.setTargetAtTime(g, ctx.currentTime, .6); s.connect(v); v.connect(bedG); s.v = v; s.start(0, Math.random() * 8); WX.srcs.push(s); });
  if (lvl === 1) add('rain', .9); else { add('storm', [0, 0, .8, 1, 1.15][lvl]); if (bed) add(bed, lvl > 2 ? 1.4 : .9); }
  const later = (f, lo, hi) => { const go = () => { const t = setTimeout(() => { if (WX.id !== id) return; f(); go(); }, (lo + Math.random() * (hi - lo)) * 1000); WX.t.push(t); }; go(); };
  const pk = a => a[Math.floor(Math.random() * a.length)], pn = () => Math.random() * 1.6 - .8;
  if (lvl >= 2) later(() => { flash(); fx(Math.random() < .5 ? 'thunder' : 'thunder_far', .55, pn(), bedG); }, 7, 14);
  if (lvl >= 3) later(() => fx(pk(NOISE.near), .5, pn(), bedG), 3.5, 7);
  if (lvl >= 4) later(() => fx(pk(NOISE.life), .42, pn(), bedG), 3, 6);
}
function flash() { if (REDUCE) return; const f = $('#flash'); f.style.transition = 'none'; f.style.opacity = .26; requestAnimationFrame(() => { f.style.transition = 'opacity .9s'; f.style.opacity = 0; }); }
const cv = document.createElement('canvas'); cv.id = 'sky';
(function sky() {
  const g = cv.getContext('2d'); let W, H, dr = [], em = []; const fit = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; dr = Array.from({ length: 190 }, () => ({ x: Math.random() * W * 1.2, y: Math.random() * H, l: 10 + Math.random() * 18, v: 11 + Math.random() * 9 })); em = Array.from({ length: 26 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2, v: .25 + Math.random() * .6, p: Math.random() * 7 })); }; fit(); addEventListener('resize', fit);
  let last = 0; const step = t => { requestAnimationFrame(step); if (document.hidden || t - last < 30) return; last = t; g.clearRect(0, 0, W, H); const L = WX.look, k = [0, 60, 120, 160, 190][L];
    g.strokeStyle = 'rgba(178,208,232,.33)'; g.lineWidth = 1.3; g.beginPath(); for (let i = 0; i < k; i++) { const d = dr[i]; g.moveTo(d.x, d.y); g.lineTo(d.x - d.l * .28 * (1 + L * .3), d.y + d.l); d.y += d.v * (1 + L * .16); d.x -= d.v * .3 * (1 + L * .25); if (d.y > H) { d.y = -20; d.x = Math.random() * W * 1.25; } } g.stroke();
    if (L < 3) for (const e of em) { e.y -= e.v; e.p += .03; if (e.y < -5) { e.y = H + 5; e.x = Math.random() * W; } g.fillStyle = `rgba(255,${150 + 60 * Math.sin(e.p) | 0},70,${.35 + .3 * Math.sin(e.p)})`; g.beginPath(); g.arc(e.x + Math.sin(e.p) * 8, e.y, e.r, 0, 7); g.fill(); } };
  if (!REDUCE) requestAnimationFrame(step);
})();

// ---------- frame ----------
document.body.insertAdjacentHTML('afterbegin', `<div id="bg" style="--cave:url('${url('img', 'cave.jpg')}')"></div><div id="flash"></div>
<header class="top"><div class="ttl"><b>The Lost Dragon</b><span>Lesson 19 · B2 · Listening, memory and storytelling</span></div>
<div class="seg" id="acc"><button data-a="acc" data-v="US">US</button><button data-a="acc" data-v="UK">UK</button></div>
<button class="ib" data-a="host" title="Hear the instruction" aria-label="Hear the instruction">${IC.say}</button><button class="ib" data-a="settings" title="Settings" aria-label="Settings">${IC.gear}</button>
<img src="${url('img', 'logo.png')}" alt="MYALM Education"></header><nav class="chain" id="chain"></nav><div class="tbar hide" id="tbar"></div><div class="score" id="score"></div><main id="main"></main>
<footer class="foot">MR. MOHAMMED YAHYA AL-MUDHAFAR | <b>MYALM EDUCATION</b> · Story and sound track: Adisebaba (YouTube)</footer>`); $('#bg').after(cv);
const main = $('#main'); let hostKey = 'h_home', CUR = {};
function frame() {
  $$('#acc button').forEach(b => b.classList.toggle('on', b.dataset.v === S.acc)); document.body.classList.toggle('noar', !S.ar);
  $('#chain').innerHTML = STEPS.map(([k, t, d], i) => `<button class="lk ${S.view === k ? 'on' : ''} ${d() ? 'done' : ''}" data-a="go" data-v="${k}" aria-label="${t}"><svg viewBox="0 0 100 30" preserveAspectRatio="xMidYMid meet">${d() ? '<path class="o" d="M44 6H31a9 9 0 0 0 0 18h9M60 24h9a9 9 0 0 0 0-18H56"/>' : '<rect class="o" x="22" y="6" width="56" height="18" rx="9"/>'}${i ? '<path d="M-14 15H18" stroke="#6f8496" stroke-width="6" stroke-linecap="round"/>' : ''}</svg><span>${t}</span></button>`).join('');
  score();
}
function score() {
  const t = S.pl.length > 1; $('#score').innerHTML = S.view === 'home' ? '' : S.pl.map((p, i) => `<span class="pl ${t && i === S.turn ? 'on' : ''}">${t ? esc(p.n) : 'Points'}<em>${p.p}</em></span>`).join('') + (S.streak > 2 ? `<span class="stk">${S.streak} in a row</span>` : '');
}
function pts(k, ok = true) { S.streak = ok ? S.streak + 1 : 0; if (ok) S.pl[S.turn].p += k + (S.streak >= 3 ? 1 : 0); if (S.streak === 3 || S.streak === 6) fx('streak', .6); save(); score(); }
function next() { if (S.pl.length < 2) return; S.turn = (S.turn + 1) % S.pl.length; save(); score(); toast(S.pl[S.turn].n + ', your turn'); }
function toast(t) { $$('.toast').forEach(e => e.remove()); const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 1900); }
function halt() { ep++; stopVoice(); weather(0); clearInterval(TB.t); if (REC.on) recStop(true); closePop(); }
function go(v) { halt(); S.view = v; save(); frame(); main.scrollTop = 0; ({ home, spark, forge, storm, rf, mem, tell, stage, end })[v](); }
function done(before) { save(); frame(); const now = STEPS.filter(s => s[2]()).length; if (now > before) { fx('chain', .9); toast(now === 7 ? 'The last link is broken!' : `Link broken. ${7 - now} to go.`); if (now === 7 && !S.free) { S.free = 1; save(); setTimeout(free, 1300); } } }
const links = () => STEPS.filter(s => s[2]()).length;
const tabs = (cur, list) => `<div class="tabs">${list.map(([k, t, ok]) => `<button data-a="tab" data-v="${k}" class="${cur === k ? 'on' : ''} ${ok ? 'ok' : ''}">${t}</button>`).join('')}</div>`;
let TAB = {};
function panel(h) { main.innerHTML = `<section class="pan">${h}</section>`; }

// ---------- home ----------
function home() {
  hostKey = 'h_home'; WX.look = 1; const k = links(), nx = STEPS.find(s => !s[2]());
  main.innerHTML = `<section class="home"><div><h1>The Lost Dragon</h1><p class="sub">Seven links hold the purple dragon. Break them all.<span class="ar" dir="rtl" style="display:block">سبع حلقات تقيّد التنين. اكسرها كلها.</span></p>
  <div class="modes">${[['solo', 'Solo'], ['pairs', 'Pairs'], ['groups', 'Groups']].map(([m, t]) => `<button data-a="mode" data-v="${m}" class="${S.mode === m ? 'on' : ''}">${t}</button>`).join('')}</div>
  ${S.mode === 'solo' ? '' : `<div class="names">${S.pl.map((p, i) => `<input data-pl="${i}" value="${esc(p.n)}" maxlength="14" aria-label="Name ${i + 1}">`).join('')}${S.mode === 'groups' && S.pl.length < 6 ? '<button class="bt sm" data-a="plus">+ team</button>' : ''}${S.mode === 'groups' && S.pl.length > 2 ? '<button class="bt sm" data-a="minus">− team</button>' : ''}</div>`}
  <div class="row"><button class="bt r" data-a="start" data-v="${nx ? nx[0] : 'end'}">${k ? 'Continue' : 'Start'}</button>${k ? '<button class="bt w" data-a="go" data-v="end">My results</button>' : ''}</div></div>
  <div class="art"><img src="${url('img', 'trio.webp')}" alt="Two dragons and Bow in a storm"></div></section>`;
}
function setMode(m) { S.mode = m; S.turn = 0; const w = m === 'pairs' ? 'Player ' : 'Team '; S.pl = m === 'solo' ? [{ n: 'You', p: 0 }] : [1, 2].concat(m === 'groups' ? [3] : []).map(i => ({ n: w + i, p: 0 })); save(); home(); }

// ---------- 1 · spark ----------
function spark() {
  hostKey = 'h_spark'; host(hostKey); let q = CUR.q || 0;
  panel(`<div class="hd"><h2>Spark</h2><span class="sp"></span>${tabs(String(q), D.warm.map((x, i) => [String(i), 'Question ' + (i + 1), S.spark[i]]))}</div><div id="tk"></div>`);
  TAB.f = v => { CUR.q = +v; halt(); spark(); };
  talk($('#tk'), { id: 'spark' + q, q: D.warm[q][0], ph: D.warm[q][1], sec: 60, label: 'Spark ' + (q + 1), ok: () => { const b = links(); S.spark[q] = 1; pts(2); done(b); } });
}

// ---------- 2 · words ----------
function forge() {
  const t = CUR.t || (S.match && !S.forms ? 'forms' : 'match'); CUR.t = t; TAB.f = v => { halt(); CUR = { t: v }; forge(); };
  const head = `<div class="hd"><h2>${t === 'match' ? 'Match' : 'Right Form'}</h2><span class="sp"></span>${tabs(t, [['match', 'Match', S.match], ['forms', 'Right form', S.forms]])}</div>`;
  if (t === 'match') {
    hostKey = 'h_match'; host(hostKey); const set = CUR.set || shuffle(D.match.map((m, i) => i)), part = CUR.part || 0; CUR.set = set; CUR.part = part;
    const ids = set.slice(part * 5, part * 5 + 5); let pick = null, left = 5;
    panel(head + `<div class="mt"><div>${ids.map(i => `<button class="opt" data-w="${i}">${esc(D.match[i][0])}</button>`).join('')}</div><div>${shuffle(ids).map(i => `<button class="opt" data-d="${i}">${esc(D.match[i][1])}</button>`).join('')}</div></div><p class="msg" id="msg">${part + 1} of 2</p>`);
    main.querySelector('.mt').onclick = e => { const b = e.target.closest('.opt'); if (!b || b.classList.contains('ok')) return;
      if (b.dataset.w) { $$('.opt.sel').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); pick = b; say('w_' + slug(D.match[+b.dataset.w][0])); return; }
      if (!pick) { toast('Tap a word first.'); return; }
      const ok = pick.dataset.w === b.dataset.d; react(ok); pts(1, ok);
      if (ok) { [pick, b].forEach(x => { x.classList.remove('sel'); x.classList.add('ok'); }); pick = null; if (!--left) setTimeout(() => { if (part) { const k = links(); S.match = 1; next(); CUR = { t: 'forms' }; done(k); forge(); } else { CUR.part = 1; forge(); } }, 900); }
      else { b.classList.add('no', 'shake'); setTimeout(() => b.classList.remove('no', 'shake'), 500); } };
    return;
  }
  hostKey = 'h_forms'; host(hostKey); const i = CUR.i || 0, [s, o] = D.forms[i];
  panel(head + `<div class="row" style="margin-bottom:10px"><div class="bar"><i style="width:${i / D.forms.length * 100}%"></i></div></div><p class="stt" style="margin:0 auto;text-align:center">${esc(s).replace('___', '<b>_____</b>')}</p><div class="opts" style="max-width:420px;margin:0 auto">${shuffle(o).map(x => `<button class="opt" data-o="${x}">${x}</button>`).join('')}</div><p class="msg" id="msg"></p>`);
  let lock = 0; const e0 = ep; $('.opts').onclick = async e => { const b = e.target.closest('.opt'); if (!b || lock) return; lock = 1; const ok = b.dataset.o === o[0]; fx(ok ? 'ok' : 'bad', .7); pts(1, ok); b.classList.add(ok ? 'ok' : 'no'); $(`[data-o="${o[0]}"]`).classList.add('ok');
    $('.stt').innerHTML = esc(s).replace('___', `<b class="good">${o[0]}</b>`); await say('fm_' + i); if (!alive(e0)) return; await wait(ok ? 300 : 900); if (!alive(e0)) return; next(); CUR.i = i + 1; if (i + 1 >= D.forms.length) { const k = links(); S.forms = 1; CUR = {}; done(k); go('storm'); } else forge(); };
}

// ---------- 3 · storm ears ----------
function dial(l) { return `<div class="dial" role="group" aria-label="Storm level">${LV.map((t, i) => `<button data-a="lvl" data-v="${i}" class="${i <= l ? 'f' : ''} ${i === l ? 'on' : ''}">${t}</button>`).join('')}</div>`; }
function storm() {
  hostKey = 'h_storm'; const c = S.storm.c, C = D.ch[c]; TAB.f = null; WX.look = S.storm.lvl;
  main.innerHTML = `<section class="storm"><div class="chs">${D.ch.map((x, i) => `<button data-a="ch" data-v="${i}" class="${i === c ? 'on' : ''} ${S.storm.ch[i] ? 'ok' : ''}" aria-label="${x.t}">${i + 1}<span class="lng">. ${x.t}</span></button>`).join('')}</div>${dial(S.storm.lvl)}
  <div class="arena" id="arena">${shuffle(Object.keys(C.occ)).map(w => `<button class="plate" data-w="${w}">${w}</button>`).join('')}<button class="flame" data-a="stormGo" aria-label="Start listening"><svg class="ring" viewBox="0 0 132 132"><circle cx="66" cy="66" r="61" fill="none" stroke="#2a4356" stroke-width="7"/><circle id="ring" cx="66" cy="66" r="61" fill="none" stroke="#e2592b" stroke-width="7" stroke-dasharray="383" stroke-dashoffset="383" stroke-linecap="round"/></svg>${FLAME}<b id="fb">Start</b></button></div>
  <p class="msg" id="msg" style="color:#fff">Tap a word when you hear it. One never comes.</p></section>`;
  if (!S.heard.h_storm) host('h_storm');
}
async function stormGo() {
  const C = D.ch[S.storm.c]; if (CUR.on) { if (CUR.pause) { CUR.pause = 0; voice.play(); weather(S.storm.lvl, C.bed); $('#fb').textContent = 'Pause'; } else { CUR.pause = 1; voice.pause(); weather(0); $('#fb').textContent = 'Go on'; } return; }
  halt(); const e = ep; CUR = { on: 1, hit: {}, bad: 0, now: 0 }; $('#fb').textContent = 'Pause'; $('#msg').innerHTML = 'Focus.'; weather(S.storm.lvl, C.bed);
  $('#arena').onclick = ev => { const b = ev.target.closest('.plate'); if (!b || !CUR.on || CUR.hit[b.dataset.w]) return; const t = voice.currentTime, w = b.dataset.w;
    if (C.occ[w].some(x => t > x - .25 && t < x + 2.6)) { CUR.hit[w] = 1; b.classList.add('hit'); fx('tick', .6); pts(1); } else { CUR.bad++; b.classList.add('bad', 'shake'); setTimeout(() => b.classList.remove('bad', 'shake'), 500); fx('bad', .35); pts(0, false); } };
  await wait(900); if (!alive(e)) return; const R = $('#ring');
  const ok = await orig([C.t0, C.t1], { tick: t => { R && R.setAttribute('stroke-dashoffset', 383 * (1 - (t - C.t0) / (C.t1 - C.t0))); } });
  if (!alive(e) || !ok) return; CUR.on = 0; weather(0); fx('stop', .4); const mis = C.words.filter(w => !CUR.hit[w]).length;
  $$('.plate').forEach(b => { const w = b.dataset.w; if (w === C.decoy) { b.classList.add('never'); b.innerHTML += '<small>never came</small>'; } else if (!CUR.hit[w]) { b.classList.add('miss'); b.innerHTML += '<small>missed</small>'; } });
  CUR.f = Math.max(0, 3 - mis - Math.min(2, CUR.bad * .5)); await wait(1900); if (alive(e)) stormQ(0);
}
function stormQ(i) {
  const C = D.ch[S.storm.c]; if (i >= 3) return stormEnd(); const [q, o] = C.qs[i]; CUR.right = CUR.right || 0; WX.look = 1;
  panel(`<div class="hd"><h2>${C.t}</h2><span class="sp"></span><b>${i + 1} / 3</b></div><p class="stt" style="min-height:0;margin:6px 0 14px">${esc(q)}</p><div class="opts">${shuffle(o).map(x => `<button class="opt">${esc(x)}</button>`).join('')}</div>`);
  let lock = 0; const e = ep; $('.opts').onclick = async ev => { const b = ev.target.closest('.opt'); if (!b || lock) return; lock = 1; const ok = b.textContent === o[0]; react(ok); pts(2, ok); if (ok) CUR.right++; b.classList.add(ok ? 'ok' : 'no'); $$('.opt').forEach(x => { if (x.textContent === o[0]) x.classList.add('ok'); }); await wait(ok ? 1000 : 2100); if (!alive(e)) return; next(); stormQ(i + 1); };
}
function stormEnd() {
  const c = S.storm.c, lvl = S.storm.lvl, sc = Math.round((CUR.f + CUR.right) / 6 * 100), pass = sc >= 67, k = links();
  S.storm.ch[c] = Math.max(S.storm.ch[c] || 0, sc); if (pass) S.storm.top = Math.max(S.storm.top, lvl); const nl = pass ? Math.min(4, lvl + 1) : Math.max(0, lvl - 1); S.storm.lvl = nl; if (pass) say('r_focus');
  panel(`<div class="hd"><h2>${pass ? 'You beat the storm' : 'The storm won this one'}</h2></div><div class="nums"><div><b>${sc}%</b>focus</div><div><b>${LV[lvl]}</b>storm</div><div><b>${LV[nl]}</b>next storm</div></div>
  <div class="row c" style="margin:14px 0 6px">${c < 5 ? '<button class="bt r" data-a="stormNext">Next chapter</button>' : '<button class="bt r" data-a="go" data-v="rf">Next: Real or Fake</button>'}<button class="bt w" data-a="stormAgain">${IC.again} Again</button><button class="bt w" data-a="read">Read it</button></div><div id="rd"></div>`); done(k);
}
function readIt() {
  const C = D.ch[S.storm.c], forms = []; Object.entries(D.gloss).forEach(([k, g]) => g[0].forEach(f => forms.push([f, k]))); forms.sort((a, b) => b[0].length - a[0].length);
  let i = 0; const sp = s => esc(s).replace(/[A-Za-z][A-Za-z'’\-]*/g, m => /^(quot|amp|lt|gt)$/.test(m) ? m : `<span class="w" data-t="${C.w[i++] || ''}">${m}</span>`);
  const rx = new RegExp('\\b(' + forms.map(f => f[0]).join('|') + ')\\b', 'g'); let out = '', p = 0; for (const m of C.text.matchAll(rx)) { out += sp(C.text.slice(p, m.index)) + `<span class="gw" data-g="${esc(forms.find(f => f[0] === m[0])[1])}">${sp(m[0])}</span>`; p = m.index + m[0].length; } out += sp(C.text.slice(p));
  $('#rd').innerHTML = `<div class="row" style="margin:6px 0"><button class="bt sm p" data-a="readPlay">${IC.play} Play</button><span class="small">Tap any word to play from there. Red words have a meaning.</span></div><div class="txt" id="txt">${out}</div>`;
  const ws = $$('#txt .w'), run = a => { orig([a, C.t1], { tick: t => { let k = -1; ws.forEach((w, j) => { if (w.dataset.t && +w.dataset.t <= t + .05) k = j; }); ws.forEach((w, j) => w.classList.toggle('now', j === k)); } }); }; CUR.run = () => voice.paused ? run(C.t0) : stopVoice();
  $('#txt').onclick = e => { const g = e.target.closest('.gw'); if (g) { stopVoice(); pop(g); return; } const w = e.target.closest('.w'); if (w && w.dataset.t) run(Math.max(C.t0, +w.dataset.t - .1)); };
}
function pop(el) { closePop(); const k = el.dataset.g, g = D.gloss[k]; if (!g) return; const p = document.createElement('div'); p.id = 'pop'; p.innerHTML = `<button class="ib" style="float:right" data-a="popx" aria-label="Close">${IC.x}</button><b>${esc(k)}</b><i>${g[1]}</i><p>${esc(g[2])}</p><p class="ar" dir="rtl">${g[3]}</p><button class="bt sm" data-a="popsay" data-v="${slug(k)}">${IC.say} Listen</button>`; document.body.append(p); const r = el.getBoundingClientRect(); p.style.left = Math.max(8, Math.min(innerWidth - 298, r.left - 60)) + 'px'; p.style.top = (r.bottom + p.offsetHeight + 12 > innerHeight ? Math.max(8, r.top - p.offsetHeight - 8) : r.bottom + 8) + 'px'; say('w_' + slug(k)); }
const closePop = () => { const p = $('#pop'); if (p) p.remove(); };

// ---------- 4 · real or fake : always balanced, always shuffled ----------
function deal() {   // 6 real + 6 fake, never more than two of the same in a row, unseen lines first
  const take = (pool, k, any) => { if (any) return shuffle(pool).slice(0, k); let fresh = pool.filter(r => !S.rf.seen.includes(r.id)); if (fresh.length < k) { S.rf.seen = S.rf.seen.filter(id => !pool.some(r => r.id === id)); fresh = fresh.concat(shuffle(pool.filter(r => !fresh.includes(r))).slice(0, k - fresh.length)); return shuffle(fresh); } return shuffle(fresh).slice(0, k); };
  const T = D.rf.filter(r => r.id[0] === 't'), P = D.rf.filter(r => r.id[0] === 'p'), F = D.rf.filter(r => r.id[0] === 'f'); let six, fakes, all, ok, g = 0, low = 99;
  const same = (a, b) => a.p[0] < b.p[1] && b.p[0] < a.p[1];   // two lines about the same moment would give the answer away
  for (let t = 0; t < 900 && low; t++) { const y = t > 200, a = take(T, 4, y).concat(take(P, 2, y)), b = take(F, 6, y), c = a.concat(b); let k = 0; c.forEach((x, i) => c.forEach((y, j) => { if (j > i && same(x, y)) k++; })); if (k < low) { low = k; six = a; fakes = b; } }
  do { all = shuffle(six.concat(fakes)); ok = all.every((r, i) => i < 2 || !(!!r.bad === !!all[i - 1].bad && !!r.bad === !!all[i - 2].bad)) && all.every((r, i) => !i || !same(r, all[i - 1])); } while (!ok && ++g < 4000);
  S.rf.seen = S.rf.seen.concat(all.map(r => r.id)); save(); return all;
}
function rf() { hostKey = 'h_rf'; CUR = { set: deal(), i: 0, right: 0, fix: 0, st: CUR.st || 0 }; const e = ep; if (!S.heard.h_rf) host('h_rf').then(() => alive(e) && rfCard()); else rfCard(); if (!$('.rf')) panel('<p class="stt" style="text-align:center;margin:30px auto">Real, or fake?</p>'); }
function rfCard() {
  const r = CUR.set[CUR.i]; hostKey = 'h_rf';
  panel(`<div class="hd"><h2>Real or Fake?</h2><span class="sp"></span><button class="bt sm ${CUR.st ? 'p' : 'w'}" data-a="rfStorm">Storm ${CUR.st ? 'on' : 'off'}</button><b>${CUR.i + 1} / 12</b></div><div class="rf" id="rf"><button class="wave" data-a="rfPlay" aria-label="Hear it again">${'<i></i>'.repeat(13)}</button><div class="stt" id="stt"><span class="small">Same meaning counts as real.</span></div>
  <div class="stamps"><button class="re" data-a="rfAns" data-v="1">Real</button><button class="fa" data-a="rfAns" data-v="0">Fake</button></div><p class="msg" id="msg"></p></div>`);
  if (CUR.st) weather(Math.max(1, S.storm.lvl), '', .7); CUR.lock = 0; rfPlay();
}
async function rfPlay() { const e = ep, r = CUR.set[CUR.i], w = $('#rf'); w.classList.add('playing'); await say('rf_' + r.id); if (alive(e) && w) w.classList.remove('playing'); }
async function rfAns(v) {
  if (CUR.lock) return; CUR.lock = 1; stopVoice(); const e = ep, r = CUR.set[CUR.i], real = !r.bad, ok = v === real; S.rf.all++; if (ok) { S.rf.right++; CUR.right++; }
  $$('.stamps button').forEach(b => { b.disabled = true; if ((b.dataset.v === '1') === v) b.classList.add('pick'); }); fx(ok ? 'ok' : 'bad', .7); pts(1, ok); const m = $('#msg'); m.className = 'msg ' + (ok ? 'ok' : 'no');
  const nextB = () => { m.innerHTML += ` <button class="bt sm r" data-a="rfNext">Next</button>`; };
  if (real) { $('#stt').textContent = r.s; m.textContent = ok ? (r.id[0] === 'p' ? 'Yes! New words, same meaning.' : 'Yes, real.') : 'It was real. Listen.'; await wait(500); if (!alive(e)) return; await orig(r.p); if (!alive(e)) return; if (ok) { await wait(350); if (alive(e)) rfNext(); } else nextB(); return; }
  const show = () => { $('#stt').className = 'stt'; $('#stt').innerHTML = esc(r.s).replace(esc(r.bad), `<span class="bad">${esc(r.bad)}</span> <span class="good">${esc(r.fix)}</span>`); };
  if (!ok) { show(); m.textContent = 'It was fake. Listen to the story.'; await wait(500); if (!alive(e)) return; await orig(r.p); if (alive(e)) nextB(); return; }
  // caught it: now find the wrong part
  const a = r.s.indexOf(r.bad), b = a + r.bad.length; let h = '', q = 0; for (const x of r.s.matchAll(/\S+/g)) { const inB = x.index < b && x.index + x[0].replace(/[.,!?]+$/, '').length > a; h += `<span class="tw" data-b="${inB ? 1 : 0}">${esc(x[0])}</span> `; }
  const box = $('#stt'); box.className = 'stt fix'; box.innerHTML = h; m.textContent = 'Fake! Tap the wrong part.'; host('h_wrong');
  box.onclick = async ev => { const t = ev.target.closest('.tw'); if (!t || CUR.lock === 2) return; CUR.lock = 2; const g = t.dataset.b === '1'; if (g) { CUR.fix++; S.rf.fix++; } fx(g ? 'ok' : 'bad', .7); pts(1, g); show(); m.className = 'msg ' + (g ? 'ok' : 'no'); m.textContent = g ? 'Got it. Here’s the real line.' : 'Not that part. Listen.'; await wait(500); if (!alive(e)) return; await orig(r.p); if (!alive(e)) return; if (g) { await wait(500); if (alive(e)) rfNext(); } else nextB(); };
}
function rfNext() { ep++; stopVoice(); next(); CUR.i++; if (CUR.i < 12) return rfCard(); weather(0); const k = links(); S.rf.rounds++; S.rf.best = Math.max(S.rf.best, CUR.right); fx('applause', .5);
  panel(`<div class="hd"><h2>${CUR.right >= 10 ? 'Nobody fools you' : 'Good ears'}</h2></div><div class="nums"><div><b>${CUR.right} / 12</b>caught</div><div><b>${CUR.fix} / 6</b>fakes fixed</div><div><b>${S.rf.best}</b>best</div></div><div class="row c" style="margin-top:14px"><button class="bt r" data-a="go" data-v="mem">Next: Memory</button><button class="bt w" data-a="go" data-v="rf">${IC.again} New lines</button></div>`); done(k); }

// ---------- 5 · memory ----------
function mem() {
  const t = CUR.t || (!S.span.f ? 'span' : n(S.gap) < 5 ? 'gap' : !S.order ? 'order' : 'span'); CUR = { ...CUR, t }; TAB.f = v => { halt(); CUR = { t: v }; mem(); };
  const head = ti => `<div class="hd"><h2>${ti}</h2><span class="sp"></span>${tabs(t, [['span', 'Chain', S.span.f], ['two', 'Two voices', n(S.two) >= 3], ['gap', 'Hold it', n(S.gap) >= 5], ['order', 'Order', S.order]])}</div>`;
  if (t === 'span') {
    hostKey = CUR.back ? 'h_back' : 'h_span';
    panel(head('Chain') + `<div class="row c" style="margin-bottom:10px"><button class="bt sm ${CUR.back ? 'w' : 'p'}" data-a="spMode" data-v="">Forward</button><button class="bt sm ${CUR.back ? 'p' : 'w'}" data-a="spMode" data-v="1">Backward</button><span class="small">Best: ${S.span.f} / ${S.span.b}</span><span id="sb"><button class="bt sm r" data-a="spGo">Start</button></span></div>
    <div class="grid8">${D.span.map(k => `<button class="an" data-k="${k}" disabled>${pic(k)}${k}</button>`).join('')}</div><div class="dots" id="dots" style="margin:10px 0"></div><p class="msg" id="msg"></p>`); return;
  }
  if (t === 'two') {
    hostKey = 'h_two'; const i = CUR.i ?? Math.max(0, D.two.findIndex((x, j) => !S.two[j])); CUR.i = i;
    panel(head('Two Voices') + `<div id="tw"><div class="cap"><div><p style="margin-bottom:12px">Follow <b>her</b>. Ignore <b>him</b>.</p><button class="bt r" data-a="twoGo">${IC.play} Listen once</button></div></div></div><p class="msg" id="msg">${i + 1} of 3</p>`); return;
  }
  if (t === 'gap') {
    hostKey = 'h_gap'; host(hostKey); const i = CUR.i ?? Math.max(0, D.gap.findIndex((x, j) => !S.gap[j])); CUR.i = i;
    panel(head('Hold the Line') + `<div class="row" style="margin-bottom:8px"><div class="bar"><i style="width:${n(S.gap) * 10}%"></i></div><b>${i + 1} / 10</b></div><div id="gp"><div class="row c" style="padding:26px 0"><button class="bt r" data-a="gapGo">${IC.play} Listen once</button></div></div><p class="msg" id="msg"></p>`); return;
  }
  hostKey = 'h_order'; host(hostKey); const pool = CUR.pool || shuffle(D.order.map((x, j) => j)); CUR.pool = pool; let k = 0, miss = 0;
  panel(head('Story Order') + `<div class="olist">${pool.map(j => `<button class="opt" data-j="${j}"><b></b>${esc(D.order[j])}</button>`).join('')}</div><p class="msg" id="msg">What happened first?</p>`);
  $('.olist').onclick = e => { const b = e.target.closest('.opt'); if (!b || b.classList.contains('ok')) return; if (+b.dataset.j === k) { b.classList.add('ok'); b.firstChild.textContent = ++k; fx('ok', .6); pts(1); $('#msg').textContent = k < 8 ? 'And then?' : miss ? `Done, with ${miss} slip${miss > 1 ? 's' : ''}.` : 'Perfect order!'; if (k === 8) { const q = links(); S.order = 1; done(q); $('#msg').innerHTML += ' <button class="bt sm r" data-a="go" data-v="tell">Next: Storyteller</button>'; } } else { miss++; fx('bad', .6); pts(0, false); b.classList.add('no', 'shake'); setTimeout(() => b.classList.remove('no', 'shake'), 500); } };
}
async function spGo() {
  const e = ep; await host(hostKey); if (!alive(e)) return; CUR.len = CUR.len || (CUR.back ? 2 : 3); CUR.life = CUR.life ?? 2; $('#sb').innerHTML = '';
  const seq = shuffle(D.span).slice(0, Math.min(8, CUR.len)); const dots = k => $('#dots').innerHTML = seq.map((x, i) => `<i class="${i < k ? 'f' : ''}"></i>`).join(''); dots(0); const m = $('#msg'); m.className = 'msg'; m.textContent = 'Listen…'; await wait(600);
  for (const w of seq) { if (!alive(e)) return; await say('sp_' + w); if (!alive(e)) return; if (S.storm.lvl > 1 && Math.random() < .5) fx(NOISE.near[Math.random() * 10 | 0], .22, Math.random() * 1.6 - .8); await wait(420); }
  if (!alive(e)) return; m.textContent = CUR.back ? 'Now backwards!' : 'Your turn!'; const want = CUR.back ? seq.slice().reverse() : seq; let i = 0; $$('.an').forEach(b => b.disabled = false);
  $('.grid8').onclick = async ev => { const b = ev.target.closest('.an'); if (!b || b.disabled) return; if (b.dataset.k === want[i]) { b.classList.add('lit'); setTimeout(() => b.classList.remove('lit'), 260); fx('tap'); dots(++i); if (i < want.length) return; $$('.an').forEach(x => x.disabled = true); fx('ok', .7); pts(want.length); const q = links(), key = CUR.back ? 'b' : 'f'; S.span[key] = Math.max(S.span[key], want.length); m.className = 'msg ok'; m.textContent = `${want.length} in a row!`; CUR.len++; done(q); await wait(1100); if (alive(e)) { if (CUR.len > 8) return spEnd(); spGo(); } }
    else { $$('.an').forEach(x => x.disabled = true); b.classList.add('no'); fx('bad', .7); pts(0, false); m.className = 'msg no'; m.textContent = 'It was: ' + want.join(', '); CUR.life--; await wait(2300); if (!alive(e)) return; b.classList.remove('no'); if (CUR.life < 0) return spEnd(); spGo(); } };
}
function spEnd() { const k = CUR.back ? S.span.b : S.span.f; $('#msg').className = 'msg'; $('#msg').textContent = `Best chain: ${k}`; $('#sb').innerHTML = `<button class="bt sm r" data-a="spMode" data-v="${CUR.back ? '' : 1}">${CUR.back ? 'Forward' : 'Backward'}</button> <button class="bt sm w" data-a="tab" data-v="two">Two voices</button>`; next(); }
async function twoGo() {
  const e = ep, i = CUR.i, W = D.two[i], box = $('#tw'); await host('h_two'); if (!alive(e)) return; box.innerHTML = `<div class="cap playing"><div class="wave">${'<i></i>'.repeat(13)}</div></div>`; $('#msg').textContent = 'Follow her.'; await say('two_' + i); if (!alive(e)) return; let k = 0, right = 0;
  const ask = () => { if (k >= 3) { const q = links(); S.two[i] = 1; done(q); box.innerHTML = `<div class="nums"><div><b>${right} / 3</b>right</div></div><div class="mod"><b>Her:</b> ${esc(W.t)}</div><div class="mod" style="background:var(--parch2)"><b>Him:</b> ${esc(W.o)}</div>`; $('#msg').innerHTML = `<button class="bt sm w" data-a="twoI" data-v="${i}">${IC.again} Again</button> <button class="bt sm r" data-a="${i < 2 ? 'twoI' : 'tab'}" data-v="${i < 2 ? i + 1 : 'gap'}">Next</button>`; return; }
    const [q, o] = W.qs[k]; $('#msg').textContent = ''; box.innerHTML = `<p class="stt" style="min-height:0;margin:4px 0 10px">${esc(q)}</p><div class="opts">${shuffle(o).map(x => `<button class="opt">${esc(x)}</button>`).join('')}</div>`; let lock = 0;
    $('#tw .opts').onclick = async ev => { const b = ev.target.closest('.opt'); if (!b || lock) return; lock = 1; const g = b.textContent === o[0]; fx(g ? 'ok' : 'bad', .7); pts(2, g); if (g) right++; b.classList.add(g ? 'ok' : 'no'); $$('#tw .opt').forEach(x => { if (x.textContent === o[0]) x.classList.add('ok'); }); await wait(g ? 800 : 1700); if (!alive(e)) return; next(); k++; ask(); }; }; ask();
}
async function gapGo() {
  const e = ep, i = CUR.i, g = D.gap[i], box = $('#gp'), sec = 3 + Math.floor(i * .8); box.innerHTML = `<div class="count">…</div>`; await orig(g.p); if (!alive(e)) return;
  weather(Math.min(4, 2 + (i > 4) + (i > 7)), ''); for (let s = sec; s > 0; s--) { box.innerHTML = `<div class="count">${s}</div><p class="msg">Hold it…</p>`; await wait(1000); if (!alive(e)) return; } weather(0);
  const all = shuffle(g.c.map((x, k) => ({ x, k })).concat(g.d.map(x => ({ x, k: -1 })))); let put = [], tries = 0;
  const draw = () => { $('.slots').innerHTML = put.map(p => `<button class="ch" data-u="${p}">${esc(all[p].x)}</button>`).join('') || '<span class="small">Build the line.</span>'; $$('.chunks .ch').forEach((b, j) => b.classList.toggle('used', put.includes(j))); };
  box.innerHTML = `<div class="slots"></div><div class="chunks">${all.map((a, j) => `<button class="ch" data-p="${j}">${esc(a.x)}</button>`).join('')}</div>`; draw();
  box.onclick = async ev => { const b = ev.target.closest('.ch'); if (!b || tries < 0) return; fx('tap', .7); if (b.dataset.p) put.push(+b.dataset.p); else put = put.filter(p => p !== +b.dataset.u); draw(); if (put.length < g.c.length) return;
    const ok = put.every((p, k) => all[p].k === k); fx(ok ? 'ok' : 'bad', .7); const m = $('#msg');
    if (!ok && tries++ < 1) { pts(0, false); $('.slots').classList.add('shake'); m.className = 'msg no'; m.textContent = 'Close. Fix it.'; const good = []; for (const [k, p] of put.entries()) { if (all[p].k === k) good.push(p); else break; } await wait(700); if (!alive(e)) return; put = good; $('.slots').classList.remove('shake'); draw(); return; }
    tries = -9; if (ok) pts(g.c.length > 4 ? 3 : 2); else { put = g.c.map((x, k) => all.findIndex(a => a.k === k)); draw(); } $$('.slots .ch').forEach(x => x.classList.add('ok')); const q = links(); S.gap[i] = 1; m.className = 'msg ' + (ok ? 'ok' : 'no'); m.textContent = ok ? 'Word for word!' : 'Here it is.'; $('.chunks').innerHTML = ''; done(q); await orig(g.p); if (!alive(e)) return;
    m.innerHTML = `<button class="bt sm p" data-a="gapSay">${IC.mic} Say it</button> <button class="bt sm r" data-a="gapNext">Next</button>`; };
}

// ---------- 6 · storyteller ----------
function tell() {
  const t = CUR.t || (n(S.cut) < 6 ? 'cut' : 'tricks'); CUR.t = t; TAB.f = v => { halt(); CUR = { t: v }; tell(); };
  const tb = tabs(t, [['cut', 'Listen', n(S.cut) >= 6], ['tricks', '8 tricks', n(S.trick) >= 8]]);
  if (t === 'cut') {
    hostKey = 'h_cut'; const i = CUR.i ?? Math.max(0, D.cut.findIndex((x, j) => !S.cut[j])), C = D.cut[i]; CUR.i = i;
    panel(`<div class="hd"><h2>${C.t}</h2><span class="sp"></span>${tb}</div><div class="chs" style="margin-bottom:8px">${D.cut.map((x, j) => `<button data-a="cutI" data-v="${j}" class="${j === i ? 'on' : ''} ${S.cut[j] ? 'ok' : ''}">${j + 1}</button>`).join('')}</div><div class="cap" id="cap"><button class="bt r" data-a="cutGo">${IC.play} Listen</button></div>
    <div class="row c"><button class="bt sm w" data-a="cutTx" id="ctx">Text ${CUR.tx ? 'on' : 'off'}</button></div><div id="cq"></div>`); return;
  }
  hostKey = 'h_trick'; host(hostKey); const i = CUR.k || 0, T = D.tricks[i];
  panel(`<div class="hd"><h2>${T.k}</h2><span class="sp"></span>${tb}<p>${T.why}</p></div><div class="trs">${D.tricks.map((x, j) => `<button data-a="trk" data-v="${j}" class="${j === i ? 'on' : ''} ${S.trick[j] ? 'ok' : ''}">${x.k}</button>`).join('')}</div>
  <div class="ff"><button class="fl0" data-a="ff" data-v="flat">${IC.say}<span>${esc(T.flat)}</span></button><button class="fl1" data-a="ff" data-v="fire">${IC.say}<span>${esc(T.fire)}</span></button></div><div id="tk"></div>`);
  talk($('#tk'), { id: 'trick' + i, q: `Set this on fire: “${T.turn}”`, ph: T.ph, pa: j => `tk${i}_p${j}`, rx: T.rx, sec: 30, label: 'Trick: ' + T.k, model: T.model, ma: `tk${i}_model`, small: 1, ok: a => { const b = links(); S.trick[i] = 1; pts(a && a.lamp ? 3 : 2); next(); done(b); } });
}
async function cutGo() {
  const e = ep, i = CUR.i, C = D.cut[i], T = D.cutT[i + '_' + S.acc], cap = $('#cap'); $('#cq').innerHTML = ''; WX.look = C.bed === 'storm' ? 3 : C.bed === 'rain' ? 2 : 0; let last = -2;
  const ok = await play(`cut_${i}_${S.acc}.mp3`, { tick: t => { let k = -1; T.lines.forEach((l, j) => { if (t >= l[0] - .1) k = j; }); if (k === last && !CUR.re) return; last = k; CUR.re = 0; cap.innerHTML = k < 0 ? FLAME : `<div><small>${C.lines[k][0]}</small>${CUR.tx ? esc(C.lines[k][1]) : FLAME}</div>`; } });
  if (!alive(e) || !ok) return; WX.look = 1; cap.innerHTML = `<div>${esc(C.trick[1])}<small style="margin-top:6px">Which trick is this?</small></div>`;
  $('#cq').innerHTML = `<div class="opts" style="grid-template-columns:repeat(3,1fr);margin-top:10px">${shuffle(C.trick[2]).map(x => `<button class="opt" style="text-align:center">${x}</button>`).join('')}</div><p class="msg" id="msg"></p>`; let lock = 0;
  $('#cq .opts').onclick = ev => { const b = ev.target.closest('.opt'); if (!b || lock) return; lock = 1; const g = b.textContent === C.trick[0]; react(g); pts(2, g); b.classList.add(g ? 'ok' : 'no'); $$('#cq .opt').forEach(x => { if (x.textContent === C.trick[0]) x.classList.add('ok'); }); const q = links(); S.cut[i] = 1; done(q); next(); $('#msg').innerHTML = `${esc(D.tricks.find(t => t.k === C.trick[0]).why)} <button class="bt sm r" data-a="${i < 5 ? 'cutI' : 'tab'}" data-v="${i < 5 ? i + 1 : 'tricks'}">${i < 5 ? 'Next scene' : 'Learn the tricks'}</button>`; };
}

// ---------- 7 · your story ----------
function stage() {
  const t = CUR.t || (!S.retell.length ? 'retell' : n(S.big) < 1 ? 'big' : 'pair'); CUR.t = t; TAB.f = v => { halt(); CUR = { t: v }; stage(); };
  const tb = tabs(t, [['retell', 'Retell', S.retell.length], ['pair', 'Story Time', S.pair], ['big', 'Big Talk', n(S.big)]]);
  if (t === 'retell') {
    hostKey = 'h_retell'; host(hostKey); const r = CUR.r ?? Math.min(2, S.retell.length), R = D.retell[r]; CUR.r = r;
    if (!S.conf[0]) { panel(`<div class="hd"><h2>Retell</h2><span class="sp"></span>${tb}</div><p class="stt" style="text-align:center;margin:8px auto;min-height:0">How confident are you, speaking English?</p><div class="conf">${[1, 2, 3, 4, 5].map(x => `<button data-a="conf0" data-v="${x}">${x}</button>`).join('')}</div>`); return; }
    panel(`<div class="hd"><h2>Retell</h2><span class="sp"></span>${tb}</div><div class="row c" style="margin-bottom:8px">${D.retell.map((x, j) => `<button class="bt sm ${j === r ? 'p' : 'w'}" data-a="rung" data-v="${j}"><span>${j + 1}<span class="lng">. ${x.t}</span></span></button>`).join('')}</div>${R.cues.length ? `<div class="cues">${R.cues.map(c => `<div class="cue" data-c="${c}">${pic(c)}${c}</div>`).join('')}</div>` : ''}<div id="tk"></div>`);
    talk($('#tk'), { id: 'retell', q: 'Tell the story of the lost dragon.', ph: ['So, picture this…', 'Out of nowhere,', 'Meanwhile,', 'And guess what?', 'In the end,'], sec: R.sec, label: `Retell ${r + 1}`, model: D.retellModel, ma: 'retell_model', storm: R.storm, cues: R.cues, story: 1,
      ok: a => { const b = links(), prev = S.retell[0]; S.retell.push({ r, w: a.words, p: a.pauses, s: Math.round(a.talk), d: Math.round(a.dur), t: a.tricks, c: a.story }); pts(4); done(b); return prev; }, after: el => { el.insertAdjacentHTML('beforeend', `<div class="row c"><b>How confident now?</b><div class="conf">${[1, 2, 3, 4, 5].map(x => `<button data-a="conf1" data-v="${x}" class="${S.conf[1] === x ? 'on' : ''}">${x}</button>`).join('')}</div>${r < 2 ? `<button class="bt r" data-a="rung" data-v="${r + 1}">Harder</button>` : ''}</div>`); } }); return;
  }
  if (t === 'pair') {
    hostKey = 'h_pair'; host(hostKey); const b = CUR.b ?? 0; CUR.b = b;
    panel(`<div class="hd"><h2>Story Time</h2><span class="sp"></span>${tb}</div><details><summary>The 8 rules</summary><ol>${D.rules.map(x => `<li>${esc(x)}</li>`).join('')}</ol></details>
    <div class="beats">${D.beats.map((x, j) => `<div class="beat" data-n="${j}"><b>${x[0]}</b>${x[1]}<em>${x[2].map(esc).join('<br>')}</em><textarea data-note="${j}" placeholder="Key words only" aria-label="Notes for ${x[0]}">${esc(S.notes[j])}</textarea></div>`).join('')}</div>
    <div class="row c"><button class="bt sm p" data-a="twist">Twist card</button><button class="bt sm w" data-a="audq">Audience question</button></div><p class="msg" id="msg"></p><div id="tk"></div>`);
    talk($('#tk'), { id: 'pair', q: 'Tell your story together. Swap speakers at every part.', ph: [], sec: 600, label: 'Our story', beats: 1, story: 0, ok: () => { S.pair = 1; pts(6); save(); frame(); } }); return;
  }
  hostKey = 'h_big'; host(hostKey); const i = CUR.k || 0, B = D.big[i];
  panel(`<div class="hd"><h2>Big Talk</h2><span class="sp"></span>${tb}</div><div class="row c">${D.big.map((x, j) => `<button class="bt sm ${j === i ? 'p' : 'w'}" data-a="bigQ" data-v="${j}">${j + 1}</button>`).join('')}</div><p class="stt" style="margin:10px 0;min-height:0">${esc(B.q)}</p><div class="sides"><button class="opt ${CUR.s === 'a' ? 'sel' : ''}" data-a="side" data-v="a">${esc(B.a)}</button><button class="opt ${CUR.s === 'b' ? 'sel' : ''}" data-a="side" data-v="b">${esc(B.b)}</button></div><div id="tk"></div>`);
  if (CUR.s) talk($('#tk'), { id: 'big' + i, q: '', ph: D.ladder.map(l => l[1][CUR.s === 'a' ? 0 : 1]), sec: 60, label: `Big Talk ${i + 1}`, model: B['m' + CUR.s], ma: `big${i}_${CUR.s}`, ladder: 1, ok: () => { const b = links(); S.big[i] = 1; pts(3); next(); done(b); } });
}

// ---------- talk box: record, live words, simple report ----------
const REC = { on: 0, items: [], db: null }; const TB = {};
function idb() { return new Promise(r => { try { const q = indexedDB.open('myalm-lost-dragon', 1); q.onupgradeneeded = () => q.result.createObjectStore('takes', { keyPath: 'id' }); q.onsuccess = () => r(q.result); q.onerror = () => r(null); } catch (e) { r(null); } }); }
idb().then(d => { REC.db = d; if (!d) return; const q = d.transaction('takes').objectStore('takes').getAll(); q.onsuccess = () => REC.items = q.result.reverse(); });
function talk(el, o) {
  TB.o = o; TB.el = el;
  el.innerHTML = `<div class="talk">${o.q ? `<p class="q">${esc(o.q)}</p>` : ''}${o.ph.length ? `<div class="phs" style="margin:8px 0">${o.ph.map((p, j) => `<button data-a="ph" data-v="${j}">${o.pa ? IC.say : ''}${esc(p)}</button>`).join('')}</div>` : ''}
  <div class="row"><button class="mic" data-a="mic" aria-label="Record">${IC.mic}</button><span class="tm" id="tm">${mmss(o.sec)}</span><div class="live" id="live">Tap and speak.</div>${o.model ? '<button class="bt sm w" data-a="model"><span>Model<span class="lng"> answer</span></span></button>' : ''}</div><div id="mod"></div><div id="rep"></div></div>`;
}
const LAMP = [...Array(8).keys()].map(i => new RegExp(D.tricks[i].rx, 'i'));
const LAD = [/if you ask me|i see it|personally|i('d| would) say|i think|i believe|in my opinion|i (don't |do not )?agree/i, /because|the thing is|here's why|here is why|the reason|since/i, /for example|for instance|imagine|i remember|look at|take .{2,30} (for example|as)/i, /that's why|that is why|at the end of the day|so yes|in the end|all in all/i];
async function mic() {
  if (REC.on) return recStop(); stopVoice(); initAudio(); const o = TB.o, live = $('#live'); let st; try { st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); } catch (e) { live.textContent = 'Please allow the microphone, then tap again.'; return; }
  const ty = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', 'audio/ogg'].find(t => window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)) || ''; let mr; try { mr = new MediaRecorder(st, ty ? { mimeType: ty } : undefined); } catch (e) { st.getTracks().forEach(t => t.stop()); live.textContent = 'This phone can’t record here. Try the lesson link in Chrome or Safari.'; return; }
  const e0 = ep, ch = []; Object.assign(REC, { on: 1, st, mr, text: '', t0: performance.now(), talk: 0, pauses: 0, quiet: 0, beat: -1, cancel: 0 }); mr.ondataavailable = e => e.data.size && ch.push(e.data);
  mr.onstop = () => { st.getTracks().forEach(t => t.stop()); weather(0); if (REC.cancel || !alive(e0)) return; const it = { id: Date.now(), label: o.label, blob: new Blob(ch, { type: mr.mimeType || ty || 'audio/webm' }), dur: (performance.now() - REC.t0) / 1000 }; REC.items.unshift(it); if (REC.db) try { REC.db.transaction('takes', 'readwrite').objectStore('takes').put(it); } catch (e) {} report(it); };
  fx('rec', .6); mr.start(1000); $('.mic').classList.add('on'); $('.mic').innerHTML = IC.stop; live.textContent = 'Listening…'; if (o.storm) weather(o.storm, '', .22);
  // talking time and long pauses, measured from the sound itself
  let an, da; try { const s = ctx.createMediaStreamSource(st); an = ctx.createAnalyser(); an.fftSize = 1024; s.connect(an); da = new Uint8Array(1024); } catch (e) {} let floor = 6, tk = performance.now();
  clearInterval(TB.t); TB.t = setInterval(() => { const now = performance.now(), dt = (now - tk) / 1000, d = (now - REC.t0) / 1000; tk = now; const left = o.sec - d; const tm = $('#tm'); if (tm) tm.textContent = mmss(Math.max(0, left)); if (an) { an.getByteTimeDomainData(da); let m = 0; for (const v of da) m = Math.max(m, Math.abs(v - 128)); floor = m < floor ? floor * .9 + m * .1 : Math.min(14, floor * 1.002); if (m > Math.max(7, floor * 2.2)) { REC.talk += dt; REC.quiet = 0; } else { const q = REC.quiet; REC.quiet += dt; if (REC.talk > 1 && q < 2 && REC.quiet >= 2) REC.pauses++; } }
    if (o.beats) { const b = Math.min(4, Math.floor(d / 120)); if (b !== REC.beat) { REC.beat = b; $$('.beat').forEach((x, j) => x.classList.toggle('on', j === b)); if (b) { fx('ping', .5); toast(`${D.beats[b][0]}. Swap!`); } } } if (left <= 0) recStop(); }, 100);
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (SR) try { const sr = REC.sr = new SR(); sr.lang = S.acc === 'UK' ? 'en-GB' : 'en-US'; sr.continuous = sr.interimResults = true; let finT = ''; sr.onresult = e => { let im = ''; for (let k = e.resultIndex; k < e.results.length; k++) { if (e.results[k].isFinal) finT += e.results[k][0].transcript + ' '; else im += e.results[k][0].transcript; } REC.text = (finT + im).trim(); const l = $('#live'); if (l) { l.textContent = REC.text; l.scrollTop = 9e3; } lamps(REC.text); }; sr.onerror = () => {}; sr.onend = () => { if (REC.on) try { sr.start(); } catch (e) {} }; sr.start(); } catch (e) {}
}
const key = p => p.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' ]/g, '').trim();
function lamps(t) { const s = t.toLowerCase().replace(/[’]/g, "'"); $$('.phs button').forEach((b, j) => { const k = key(TB.o.ph[j] || ''); if (k.length > 3 && k.split(' ').length > 1 && s.replace(/[^a-z' ]/g, '').includes(k) && !b.classList.contains('lit')) { b.classList.add('lit'); fx('tick', .4); } }); $$('.cue').forEach(c => { if (new RegExp(c.dataset.c + '|' + ({ storm: 'rain|wind|lightning', fire: 'flame|burn', love: 'heart', pepper: 'chilli' }[c.dataset.c] || 'zzz'), 'i').test(s)) c.classList.add('lit'); }); }
function recStop(cancel) { REC.on = 0; REC.cancel = !!cancel; clearInterval(TB.t); if (REC.sr) { try { REC.sr.onend = null; REC.sr.stop(); } catch (e) {} REC.sr = null; } if (REC.mr && REC.mr.state !== 'inactive') setTimeout(() => { try { REC.mr.stop(); } catch (e) {} }, cancel ? 0 : 350); fx('stop', .6); const m = $('.mic'); if (m) { m.classList.remove('on'); m.innerHTML = IC.mic; } }
/*GR*/
function report(it) {
  const o = TB.o, el = $('#rep'); if (!el) return; const raw = REC.text, w = (raw.match(/[A-Za-z’']+/g) || []).length, a = { dur: it.dur, talk: Math.min(it.dur, REC.talk), pauses: REC.pauses, words: w, wpm: w && it.dur > 5 ? Math.round(w / it.dur * 60) : 0 }; const T = raw.replace(/[’]/g, "'");
  if (a.talk < 1.5 && w < 2) { el.innerHTML = '<div class="nx" style="margin-top:10px">I didn’t hear you. Come closer and try again.</div>'; return; }
  a.tricks = T ? LAMP.filter(r => r.test(T)).length : 0; a.story = T ? Object.values(D.gloss).filter(g => g[0].some(f => T.toLowerCase().includes(f.toLowerCase()))).length : 0; a.lamp = o.rx ? new RegExp(o.rx, 'i').test(T) : 0;
  const fix = []; if (T) GR.forEach(([r, p, y]) => { const m = T.match(r); if (m) fix.push([m[0], m[0].replace(new RegExp(r.source, 'i'), p), y]); });
  const prev = o.ok(a) || null, ls = o.ladder && T ? D.ladder.filter((l, i) => !LAD[i].test(T)) : [];
  let nx = fix.length ? `Say “${fix[0][1]}”.` : o.rx && T && !a.lamp ? `Add the trick: “${o.ph[0]}”` : ls.length ? `Add this step: “${ls[0][1][0]}”` : a.pauses > 3 ? 'Fill long pauses with “And then…” or “So…”.' : a.dur < o.sec * .35 && !o.small ? 'Say more. Add one detail.' : o.story && T && a.tricks < 2 ? 'Add a trick: “Out of nowhere…”' : 'Great. Say it again with more emotion.';
  const up = (now, was, less) => prev && was != null ? ` <span class="${(less ? now < was : now > was) ? 'up' : ''}" style="font-size:14px">was ${was}</span>` : '';
  el.innerHTML = `<div class="rep"><div class="nums"><div><b>${Math.round(a.talk)}s</b>talking${prev ? up(Math.round(a.talk), prev.s) : ''}</div><div><b>${a.pauses}</b>long pauses${prev ? up(a.pauses, prev.p, 1) : ''}</div>${w ? `<div><b>${w}</b>words${prev ? up(w, prev.w) : ''}</div>` : ''}${o.story && T ? `<div><b>${a.tricks} / 8</b>tricks</div>` : ''}</div>
  <div class="nx"><b>Next:</b> ${esc(nx)}</div>${fix.slice(0, 3).map(f => `<p class="fx1"><s>${esc(f[0])}</s> → <b>${esc(f[1])}</b> <span class="small">${esc(f[2])}</span></p>`).join('')}
  <div class="row"><button class="bt sm p" data-a="mine">${IC.play} My voice</button><button class="bt sm w" data-a="retry">${IC.again} Again</button>${T ? '<span class="small">The app can mishear. Your teacher decides.</span>' : '<span class="small">Live words need Chrome or Edge and internet.</span>'}</div></div>`;
  TB.last = it; if (o.cues) $$('.cues, .talk .phs').forEach(x => x.classList.add('hide')); if (o.after) o.after(el.firstChild); el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
function playBlob(b) { stopVoice(); const u = URL.createObjectURL(b); voice._u = u; voice.src = u; voice.playbackRate = 1; voice.play().catch(() => {}); }
function sayCheck(target, out) {   // one line, checked word by word
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) { out('Say it aloud. (The check needs Chrome or Edge.)'); return; } stopVoice(); let got = 0, sr; try { sr = new SR(); } catch (e) { return; } sr.lang = S.acc === 'UK' ? 'en-GB' : 'en-US'; sr.maxAlternatives = 3; out('Say it now…'); fx('rec', .5); const nm = s => s.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' ]/g, '').split(/\s+/).filter(Boolean), W = nm(target);
  sr.onresult = e => { got = 1; let best = 0; for (const a of e.results[0]) { const H = nm(a.transcript); best = Math.max(best, W.filter(x => H.includes(x)).length / W.length); } const p = Math.round(best * 100); fx(p >= 75 ? 'ok' : 'bad', .6); if (p >= 75) pts(2); out(p >= 75 ? `${p}% clear!` : `${p}% clear. Try again, slower.`); }; sr.onend = () => { if (!got) out('I didn’t hear you. Try again.'); }; sr.onerror = () => {}; sr.start();
}

// ---------- results ----------
function end() {
  hostKey = 'r_free'; const s = S, R = s.retell, f = R[0], l = R[R.length - 1], acc = s.rf.all ? Math.round(s.rf.right / s.rf.all * 100) + '%' : '–';
  const row = [['Strongest storm', s.storm.top < 0 ? '–' : LV[s.storm.top]], ['Real or Fake', acc], ['Memory chain', `${s.span.f || '–'} / ${s.span.b || '–'}`, 'forward / backward'], ['Tricks tried', `${n(s.trick)} / 8`], ['Retell, talking time', f ? (R.length > 1 ? `${f.s}s → ${l.s}s` : f.s + 's') : '–'], ['Confidence', s.conf[0] ? `${s.conf[0]}${s.conf[1] ? ' → ' + s.conf[1] : ''}` : '–']]; CUR.row = row;
  panel(`<div class="hd"><h2>${links() === 7 ? 'The dragon is free' : `${links()} of 7 links broken`}</h2><span class="sp"></span>${S.pl.length > 1 ? `<b>Winner so far: ${esc(S.pl.slice().sort((a, b) => b.p - a.p)[0].n)}</b>` : ''}</div><div class="res">${row.map(r => `<div><b>${r[1]}</b>${r[0]}${r[2] ? `<br><span class="small">${r[2]}</span>` : ''}</div>`).join('')}</div><div class="row c"><button class="bt r" data-a="share">Copy my report</button><button class="bt w" data-a="recs">My recordings</button><button class="bt w" data-a="go" data-v="home">Home</button></div>`);
}
function free() { go('end'); overlay(`<img src="${url('img', 'fight.webp')}" alt="" style="width:100%"><h2 style="text-align:center;margin:8px 0">The dragon is free!</h2><div class="row c"><button class="bt r" data-a="close">See my results</button></div>`); fx('roar', .7); fx('win', .8); say('r_free'); }
function overlay(h) { $$('.ov').forEach(x => x.remove()); const d = document.createElement('div'); d.className = 'ov'; d.innerHTML = `<div class="pan" role="dialog" aria-modal="true">${h}</div>`; document.body.append(d); return d; }
const closeOv = () => $$('.ov').forEach(x => x.remove());
function settings() {
  overlay(`<div class="hd"><h2>Settings</h2><span class="sp"></span><button class="ib" data-a="close" aria-label="Close">${IC.x}</button></div><div class="set"><label>Volume<input type="range" id="sV" min="0" max="3" step=".1" value="${S.vol}"><span>${Math.round(S.vol * 100)}%</span></label><label>Speed<input type="range" id="sP" min=".6" max="1.2" step=".05" value="${S.pace}"><span>${S.pace.toFixed(2)}×</span></label></div>
  <div class="row"><button class="bt sm w" data-a="pace" data-v=".75">Slow</button><button class="bt sm w" data-a="pace" data-v=".88">Mid</button><button class="bt sm w" data-a="pace" data-v="1">Normal</button></div><hr style="border:0;border-top:2px solid var(--parch2);margin:14px 0">
  <div class="row"><button class="bt sm w" data-a="fx">Effects ${S.fx ? 'on' : 'off'}</button><button class="bt sm w" data-a="ar">Arabic ${S.ar ? 'on' : 'off'}</button><button class="bt sm w" data-a="recs">My recordings</button><button class="bt sm p" data-a="teacher">Teacher</button><button class="bt sm w" data-a="restart">Start over</button></div>`);
  $('#sV').oninput = e => { S.vol = +e.target.value; initAudio(); vols(); save(); e.target.nextSibling.textContent = Math.round(S.vol * 100) + '%'; }; $('#sP').oninput = e => setPace(+e.target.value);
}
function setPace(v) { S.pace = v; if (!voice.paused) voice.playbackRate = v; save(); const p = $('#sP'); if (p) { p.value = v; p.nextSibling.textContent = v.toFixed(2) + '×'; } }
function recs() { const x = b => b.type.includes('mp4') ? 'm4a' : b.type.includes('ogg') ? 'ogg' : 'webm'; overlay(`<div class="hd"><h2>My Recordings</h2><span class="sp"></span><button class="ib" data-a="close" aria-label="Close">${IC.x}</button></div>${REC.items.map(t => { const u = URL.createObjectURL(t.blob); return `<div class="rec1"><b>${esc(t.label)} · ${mmss(t.dur)}</b><a class="ib" href="${u}" download="Lost Dragon - ${esc(t.label.replace(/[^\w ]/g, ''))}.${x(t.blob)}" aria-label="Save">${IC.down}</a><button class="ib" data-a="rdel" data-v="${t.id}" aria-label="Delete">${IC.bin}</button><audio controls preload="metadata" src="${u}"></audio></div>`; }).join('') || '<p>No recordings yet.</p>'}`); }
// teacher bar
let TE = 0; function teacher() { if (TE) { TE = 0; tbar(); closeOv(); return; } let pin = ''; try { pin = localStorage.getItem(KEY + '_pin') || ''; } catch (e) {} overlay(`<div class="hd"><h2>${pin ? 'Teacher PIN' : 'Choose a teacher PIN'}</h2></div><input id="pin" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="4 digits" style="font:inherit;font-size:26px;width:100%;padding:10px;border-radius:12px;border:2px solid var(--gold2);text-align:center;letter-spacing:.4em"><div class="row c" style="margin-top:12px"><button class="bt r" data-a="pinOk">OK</button><button class="bt w" data-a="close">Cancel</button></div>`); $('#pin').focus(); }
function tbar() { const b = $('#tbar'); b.classList.toggle('hide', !TE); b.innerHTML = ['Repeat:tRep', 'Skip:tSkip', '+1:tUp', '−1:tDn', 'Turn:tTurn', 'Exit:teacher'].map(x => `<button data-a="${x.split(':')[1]}">${x.split(':')[0]}</button>`).join(''); }
function skip() { const v = S.view; if (v === 'rf' && CUR.set && CUR.i < 12) { ep++; return rfNext(); } if (v === 'storm' && CUR.on) { fin(true); voice.pause(); return; } if (v === 'forge' && CUR.t === 'forms') { ep++; CUR.i = Math.min(D.forms.length - 1, (CUR.i || 0) + 1); return forge(); } if (v === 'mem' && CUR.t === 'gap') { halt(); CUR.i = (CUR.i + 1) % 10; return mem(); } const k = STEPS.findIndex(s => s[0] === v); go(k >= 0 && k < 6 ? STEPS[k + 1][0] : 'end'); }

// ---------- actions ----------
const ACT = {
  go: b => { CUR = {}; go(b.dataset.v); }, start: b => { CUR = {}; go(b.dataset.v); }, mode: b => setMode(b.dataset.v),
  plus: () => { S.pl.push({ n: 'Team ' + (S.pl.length + 1), p: 0 }); save(); home(); }, minus: () => { S.pl.pop(); S.turn = 0; save(); home(); },
  acc: b => { S.acc = b.dataset.v; save(); frame(); if (!CUR.on) say('r_good2'); }, host: () => { if (!CUR.on) host(hostKey, 1); }, settings, close: closeOv, fx: () => { S.fx = !S.fx; vols(); save(); settings(); }, ar: () => { S.ar = !S.ar; save(); frame(); settings(); }, pace: b => setPace(+b.dataset.v), recs, teacher,
  restart: () => overlay('<div class="hd"><h2>Start over?</h2><p>Points and links go back to zero. Recordings stay.</p></div><div class="row c"><button class="bt r" data-a="restartY">Yes</button><button class="bt w" data-a="close">No</button></div>'), restartY: () => { const { acc, pace, ar, fx: f, vol } = S; S = Object.assign(blank(), { acc, pace, ar, fx: f, vol }); save(); closeOv(); CUR = {}; go('home'); },
  rdel: b => { const id = +b.dataset.v; REC.items = REC.items.filter(x => x.id !== id); if (REC.db) REC.db.transaction('takes', 'readwrite').objectStore('takes').delete(id); recs(); },
  tab: b => TAB.f && TAB.f(b.dataset.v), lvl: b => { if (CUR.on) return; S.storm.lvl = +b.dataset.v; save(); storm(); initAudio(); const e = ep; weather(S.storm.lvl, D.ch[S.storm.c].bed); setTimeout(() => { if (alive(e) && !CUR.on) { const l = WX.look; weather(0); WX.look = l; } }, 3000); }, ch: b => { halt(); CUR = {}; S.storm.c = +b.dataset.v; save(); storm(); }, stormGo, stormNext: () => { halt(); CUR = {}; S.storm.c++; save(); storm(); }, stormAgain: () => { halt(); CUR = {}; storm(); }, read: readIt, readPlay: () => CUR.run(), popx: closePop, popsay: b => say('w_' + b.dataset.v),
  rfPlay: () => { if (!CUR.lock) rfPlay(); }, rfAns: b => rfAns(b.dataset.v === '1'), rfNext, rfStorm: b => { CUR.st = !CUR.st; b.textContent = 'Storm ' + (CUR.st ? 'on' : 'off'); b.className = 'bt sm ' + (CUR.st ? 'p' : 'w'); weather(CUR.st ? Math.max(1, S.storm.lvl) : 0, '', .7); },
  spMode: b => { halt(); CUR = { t: 'span', back: b.dataset.v }; mem(); }, spGo, twoGo, twoI: b => { halt(); CUR = { t: 'two', i: +b.dataset.v }; mem(); }, gapGo, gapNext: () => { halt(); next(); const i = CUR.i; if (i >= 9) { CUR = { t: 'order' }; return mem(); } CUR = { t: 'gap', i: i + 1 }; mem(); }, gapSay: () => sayCheck(D.gap[CUR.i].c.join(' '), t => { const m = $('#msg'); if (m) m.innerHTML = `${esc(t)} <button class="bt sm p" data-a="gapSay">${IC.mic}</button> <button class="bt sm r" data-a="gapNext">Next</button>`; }),
  cutI: b => { halt(); CUR = { t: 'cut', i: +b.dataset.v, tx: CUR.tx }; tell(); }, cutGo: async () => { const e = ep; await host('h_cut'); if (alive(e)) cutGo(); }, cutTx: () => { CUR.tx = !CUR.tx; CUR.re = 1; $('#ctx').textContent = 'Text ' + (CUR.tx ? 'on' : 'off'); }, trk: b => { halt(); CUR = { t: 'tricks', k: +b.dataset.v }; tell(); },
  ff: async b => { $$('.ff button').forEach(x => x.classList.remove('on')); b.classList.add('on'); await say(`tk${CUR.k || 0}_${b.dataset.v}`); b.classList.remove('on'); }, ph: b => { if (TB.o.pa && !REC.on) say(TB.o.pa(+b.dataset.v)); },
  mic, retry: () => { $('#rep').innerHTML = ''; $$('.cues, .talk .phs').forEach(x => x.classList.remove('hide')); mic(); }, mine: () => playBlob(TB.last.blob), model: () => { const m = $('#mod'); if (REC.on) return; m.innerHTML = `<div class="mod">${esc(TB.o.model)}</div>`; say(TB.o.ma); },
  conf0: b => { S.conf[0] = +b.dataset.v; save(); stage(); }, conf1: b => { S.conf[1] = +b.dataset.v; save(); $$('.conf button').forEach(x => x.classList.toggle('on', x === b)); }, rung: b => { halt(); CUR = { t: 'retell', r: +b.dataset.v }; stage(); }, bigQ: b => { halt(); CUR = { t: 'big', k: +b.dataset.v }; stage(); }, side: b => { halt(); CUR.s = b.dataset.v; stage(); },
  twist: () => { fx('whoosh', .7); $('#msg').textContent = D.twists[Math.random() * D.twists.length | 0]; }, audq: () => { const i = Math.random() * D.audq.length | 0; $('#msg').textContent = D.audq[i]; if (!REC.on) say('aq' + i); },
  share: async () => { const t = `The Lost Dragon · Lesson 19\n${S.pl.map(p => `${p.n}: ${p.p} points`).join('\n')}\n${CUR.row.map(r => `${r[0]}: ${r[1]}`).join('\n')}\nMYALM Education`; try { await navigator.clipboard.writeText(t); toast('Copied. Paste it in WhatsApp.'); } catch (e) { overlay(`<textarea readonly style="width:100%;height:210px;font:inherit">${esc(t)}</textarea><button class="bt r" data-a="close">Close</button>`); } },
  pinOk: () => { const v = $('#pin').value; if (!/^\d{4}$/.test(v)) return toast('Use 4 digits.'); let p = ''; try { p = localStorage.getItem(KEY + '_pin'); if (!p) localStorage.setItem(KEY + '_pin', v); } catch (e) {} if (p && p !== v) return toast('Wrong PIN.'); TE = 1; closeOv(); tbar(); },
  tRep: () => { const v = S.view; if (v === 'rf' && CUR.set && CUR.i < 12) rfPlay(); else if (v === 'storm') { halt(); CUR = {}; storm(); } else host(hostKey, 1); }, tSkip: skip, tUp: () => { S.pl[S.turn].p++; save(); score(); }, tDn: () => { S.pl[S.turn].p = Math.max(0, S.pl[S.turn].p - 1); save(); score(); }, tTurn: next
};
document.addEventListener('click', e => { initAudio(); const b = e.target.closest('[data-a]'); if (!b) { if (!e.target.closest('#pop,.gw')) closePop(); return; } const f = ACT[b.dataset.a]; if (f) f(b); });
document.addEventListener('input', e => { const t = e.target; if (t.dataset.pl) { S.pl[+t.dataset.pl].n = t.value.trim() || 'Player'; save(); } if (t.dataset.note) { S.notes[+t.dataset.note] = t.value; save(); } });
document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden && !REC.on) { if (CUR.on && !CUR.pause) stormGo(); else voice.pause(); ctx.suspend(); } else ctx.resume(); });
window.__L = { S: () => S, D, deal, CUR: () => CUR, voice, ctx: () => ctx, go, report, REC, TB, fin };
frame(); go(({ end: 1, home: 1 })[S.view] || STEPS.some(s => s[0] === S.view) ? 'home' : 'home');
})();
