(() => {
'use strict';
const D = window.DATA, A = n => D.assets[n] || ('assets/' + n), AU = n => D.audio[n] || ('audio/' + n);
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => String(s).toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[\u2013\u2014]/g, '-').replace(/[^a-z0-9' -]/g, '').replace(/\s+/g, ' ').trim();
const fmt = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const IMN = b => ['.webp', '.png', '.jpg'].map(x => b + x).find(n => D.assets[n]);
const IMG = (b, cls = '', alt = '') => { const n = IMN(b); return n ? `<img class="${cls}" src="${A(n)}" alt="${esc(alt)}">` : ''; };
const BG = (b, fb) => { const n = IMN(b); return n ? `background-image:url('${A(n)}')` : (fb || ''); };
const ICON = {
  play: '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z"/></svg>', pause: '<svg viewBox="0 0 24 24"><rect x="6" y="4.5" width="4.2" height="15" rx="1.2"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.2"/></svg>',
  replay: '<svg class="i" viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/></svg>',
  mic: '<svg class="i" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  vol: '<svg class="i" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>',
  fx: '<svg class="i" viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
  list: '<svg class="i" viewBox="0 0 24 24"><rect x="8" y="3" width="8" height="12" rx="4"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/></svg>',
  restart: '<svg class="i" viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v4.5h-4.5"/></svg>',
  more: '<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="19" r="1.6"/></svg>',
  x: '<svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  speak: '<svg class="i" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
  lock: '<svg class="i" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  down: '<svg class="i" viewBox="0 0 24 24"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
  trash: '<svg class="i" viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
  hint: '<svg class="i" viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>',
  user: '<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  users: '<svg class="i" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.8"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M15 14.5a5 5 0 0 1 6.5 4.8"/></svg>',
  group: '<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="7" r="3"/><circle cx="5" cy="10" r="2.4"/><circle cx="19" cy="10" r="2.4"/><path d="M6.5 20a5.5 5.5 0 0 1 11 0M1 19a4 4 0 0 1 5-3.8M23 19a4 4 0 0 0-5-3.8"/></svg>',
  cc: '<svg class="i" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10.5 10.2a2.2 2.2 0 1 0 0 3.6M17 10.2a2.2 2.2 0 1 0 0 3.6"/></svg>',
  book: '<svg class="i" viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/></svg>',
  film: '<svg class="i" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/></svg>',
  chat: '<svg class="i" viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/></svg>',
  hand: '<svg class="i" viewBox="0 0 24 24"><path d="M9 11V5a1.5 1.5 0 0 1 3 0v5M12 10V4a1.5 1.5 0 0 1 3 0v6M15 10V6a1.5 1.5 0 0 1 3 0v8a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-3l-2.5-4a1.5 1.5 0 0 1 2.4-1.8L9 14"/></svg>',
};
ICON.music = '<svg class="i" viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>';
ICON.fx = '<svg class="i" viewBox="0 0 24 24"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/></svg>';
ICON.fire = '<svg class="i" viewBox="0 0 24 24"><path d="M12 22a7 7 0 0 0 7-7c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-3 3-5 5-5 8a7 7 0 0 0 7 7z"/></svg>';
// 3D icon set: when ic_*.png/webp files are in the lesson they replace the line icons
ICON.skip = '<svg class="i" viewBox="0 0 24 24"><path d="M5 5l10 7-10 7zM18 5v14"/></svg>';
const ICMAP = { play: 'play', pause: 'pause', replay: 'replay', mic: 'mic', music: 'sound_on', list: 'recordings', restart: 'restart', more: 'settings', lock: 'lock', down: 'download', trash: 'trash',
  hint: 'bulb', user: 'solo', users: 'pairs', group: 'groups', cc: 'subtitles', book: 'book', film: 'film', chat: 'chat', star: 'star', fire: 'fire', x: 'cross', skip: 'skip' };
Object.entries(ICMAP).forEach(([k, f]) => { const n = IMN('ic_' + f); if (n) ICON[k] = `<img class="i ic" src="${A(n)}" alt="">`; });
const ICS = (f, fb) => { const n = IMN('ic_' + f); return n ? `<img class="ic" src="${A(n)}" alt="">` : fb; };
const BULBY = () => '';
const CHR = (n, p, cls = '', flip = false) => IMG('c_' + n + '_' + p, 'chr ' + cls + (flip ? ' fl' : ''), D.names[n][0]);
const W = Object.fromEntries(D.words.map(w => [w.k, w]));
const WI = (k, c = '') => IMG('w_' + k, c, W[k] ? W[k].w : k);

// ---------------- state ----------------
const blank = () => ({ view: 'home', accent: 'US', pace: 'normal', ar: true, mode: 'solo', players: [{ n: 'You', p: 0 }], turn: 0, streak: 0, best: 0, heard: {},
  pts: { s1: 0, s2: 0, s3: 0, g: 0 }, lv: 0, s1: { tab: 'learn', set: 0, seen: {}, stars: [0, 0, 0, 0], van: 0, vtop: 0, draw: {}, di: 0, watch: { n: 0, got: [[], [], []] }, bi: 0, built: {} },
  s2: { i: 0, step: 0, done: {}, q: null, neww: [] }, s3: { q: 0, done: {}, card: {}, sc: {} }, g: { n: 0 } });
let S;
try { S = Object.assign(blank(), JSON.parse(localStorage.getItem('en10_state') || 'null') || {}); } catch (e) { S = blank(); }
if (!S.s1 || !S.s1.watch || !S.s2 || !S.s2.done || !S.s3 || !S.g || !S.players) S = blank();
const save = () => { try { localStorage.setItem('en10_state', JSON.stringify(S)); } catch (e) {} };
const team = () => S.players.length > 1;
const cur = () => S.players[S.turn % S.players.length];
let qT, tmr, advT, CUR = {};

// ---------------- shell ----------------
document.body.insertAdjacentHTML('afterbegin', `
<header class="top">
  <div class="ttl"><b><span class="dk1">English For </span>Your 9-5</b><span>LESSON 10 · OFFICE ENGLISH · A1–A2</span></div>
  <div class="ctrls">
    <div class="grp" id="gAcc" title="Word clues: American or British voice"><button data-a="acc" data-v="US">US</button><button data-a="acc" data-v="UK">UK</button></div>
    <label class="vol" title="Volume">${ICON.vol}<input type="range" id="vol" min="0" max="1" step="0.05"></label>
    <button class="boost" data-a="boost" id="bBoost" title="Boost the sound">${ICS('boost', ICON.vol)}<b id="boostV">100%</b></button>
    <button class="ib hopt" data-a="ar" id="bAr" title="Arabic help">ع</button>
    <button class="ib hopt" data-a="mus" id="bMus" title="Music">${ICON.music}</button>
    <button class="ib hopt" data-a="fx" id="bFx" title="Sound effects">${ICON.fx}</button>
    <button class="ib" data-a="recs" title="My recordings">${ICON.list}<span class="cnt hide" id="recCnt"></span></button>
    <button class="ib" data-a="teacher" id="bTeach" title="Teacher mode">${ICS('teacher', ICON.user)}</button>
    <button class="ib hopt" data-a="restart" title="Start again">${ICON.restart}</button>
    <button class="ib more" data-a="menu" title="Settings">${ICON.more}</button>
  </div>
  <div class="logo"><img src="${A('logo.png')}" alt="MYALM Education"></div>
</header>
<nav class="steps" id="steps"></nav>
<div class="scorebar" id="score"></div>
<main id="main"></main>
<div class="tbar hide" id="tbar"></div>
<footer class="credit"><span class="nm"><span class="a">MR. MOHAMMED YAHYA AL-MUDHAFAR</span> | <span class="b">MYALM EDUCATION</span></span><br>Videos: BBC Learning English, “10 Easy English Words”; 7ESL, “List of Office Supplies”; Learn English with Jessica, workplace dialogues.</footer>
<aside class="drawer" id="drawer"><div class="dh">${ICON.list}<h3>My recordings</h3><button class="ib" data-a="recsClose" title="Close">${ICON.x}</button></div><ul id="takes"></ul></aside>`);
const voice = new Audio(), narr = new Audio(), mine = new Audio(), audio = new Audio(); narr.preload = audio.preload = 'auto';
try { audio.preservesPitch = audio.mozPreservesPitch = audio.webkitPreservesPitch = true; } catch (e) {}
// music goes quiet while any voice is playing
const PACE = { slow: .75, mid: .88, normal: 1 }, PNM = { slow: 'Slow', mid: 'Mid', normal: 'Normal' };
const anyVoice = () => [voice, narr, mine, audio].some(a => !a.paused && !a.ended);
[voice, narr, mine, audio].forEach(a => { a.addEventListener('play', () => SFX.duck(true)); ['pause', 'ended'].forEach(ev => a.addEventListener(ev, () => setTimeout(() => { if (!anyVoice() && !REC.active && !REC.sh) SFX.duck(false); }, 250))); });
$('#vol').value = SFX.vol;

// ---------------- sound boost (Web Audio gain up to 300%) ----------------
const BOOST = { lvl: +(localStorage.getItem('en10_boost') || 1), ctx: null, gain: null };
function boostCtx() {
  if (BOOST.ctx) { if (BOOST.ctx.state === 'suspended') BOOST.ctx.resume(); return true; }
  try { const C = window.AudioContext || window.webkitAudioContext; BOOST.ctx = new C(); BOOST.gain = BOOST.ctx.createGain(); const comp = BOOST.ctx.createDynamicsCompressor(); comp.threshold.value = -6; comp.ratio.value = 6;
    BOOST.gain.connect(comp); comp.connect(BOOST.ctx.destination); BOOST.gain.gain.value = BOOST.lvl; return true; } catch (e) { return false; }
}
function route(el) { if (!el || el._bs || BOOST.lvl <= 1) return; if (!boostCtx()) return; try { el._bs = BOOST.ctx.createMediaElementSource(el); el._bs.connect(BOOST.gain); } catch (e) {} }
function routeAll() { [voice, narr, mine, audio].forEach(route); }
function setBoost(l) { BOOST.lvl = l; try { localStorage.setItem('en10_boost', l); } catch (e) {} if (l > 1) { boostCtx(); routeAll(); } if (BOOST.gain) BOOST.gain.gain.value = l; $('#boostV').textContent = Math.round(l * 100) + '%'; $('#bBoost').classList.toggle('on', l > 1); const tb = $('#tBoost'); if (tb) tb.textContent = Math.round(l * 100) + '%'; }
function syncCtl() {
  $$('#gAcc button, .sheetmenu [data-a=acc]').forEach(b => b.classList.toggle('on', b.dataset.v === S.accent));
  $('#bFx').classList.toggle('off', !SFX.on); $('#bMus').classList.toggle('off', !SFX.music); $('#bAr').classList.toggle('off', !S.ar); document.body.classList.toggle('noar', !S.ar);
  voice.volume = narr.volume = mine.volume = audio.volume = Math.min(1, SFX.vol); audio.playbackRate = PACE[S.pace]; $$('.paceb').forEach(b => b.innerHTML = `<b>${PNM[S.pace]}</b>`); $$('[data-a=pace]').forEach(b => b.dataset.v && b.classList.toggle('on', b.dataset.v === S.pace));
  $('#boostV').textContent = Math.round(BOOST.lvl * 100) + '%'; $('#bBoost').classList.toggle('on', BOOST.lvl > 1);
}
function toast(t, ms = 1800) { $$('.toast').forEach(e => e.remove()); const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), ms); }
function modal(html) { $$('.modal').forEach(m => m.remove()); hush(); const m = document.createElement('div'); m.className = 'modal'; m.innerHTML = `<div class="box">${html}</div>`; document.body.appendChild(m); return m; }
// host and mascot voices; a queue that stops as soon as the story, a recording or another voice starts
let voQ = [];
function hush() { voQ = []; try { voice.pause(); } catch (e) {} }
function vo(...fs) { if (SQ && !narr.paused) return; voQ = fs.filter(f => D.audio[f + '.mp3']); voNext(); }
function voNext() { const f = voQ.shift(); if (!f) return; try { narr.pause(); voice.pause(); voice.src = AU(f + '.mp3'); voice.currentTime = 0; voice.play().catch(() => {}); } catch (e) {} }
voice.addEventListener('ended', () => { if (voQ.length) setTimeout(voNext, 180); });
const hf = n => 'h_' + String(n).padStart(2, '0');
function hostOnce(...ns) { const q = ns.filter(n => !S.heard['h' + n]); if (!q.length) return; q.forEach(n => S.heard['h' + n] = 1); save(); setTimeout(() => { if (audio.paused && !REC.active) vo(...q.map(hf)); }, 350); }
let rk = 0;
function react(ok) { rk++; if (!voice.paused || !narr.paused || REC.active) return; if (ok && rk % 4 === 0) vo('b_03'); else if (!ok && rk % 3 === 0) vo('b_05'); }
const ar = t => t ? `<span class="arl" dir="rtl">${esc(t)}</span>` : '';

// ---------------- teacher mode ----------------
let TEACH = sessionStorage.getItem('en10_t') === '1';
function teacherBtn() {
  if (TEACH) { TEACH = false; sessionStorage.removeItem('en10_t'); tbar(); toast('Teacher mode off');  return; }
  const pin = localStorage.getItem('en10_pin');
  modal(`${ICS('teacher', '')}<h3>${pin ? 'Teacher PIN' : 'Set a teacher PIN'}</h3><p>${pin ? 'Enter your 4-digit PIN.' : 'Choose 4 digits. Only you can skip, repeat and change points.'}</p>
    <input class="pin" id="pin" inputmode="numeric" maxlength="4" autocomplete="off"><div class="mrow"><button class="cbtn g" data-a="mclose">Cancel</button><button class="cbtn" data-a="pinOk">OK</button></div>`);
  setTimeout(() => $('#pin') && $('#pin').focus(), 50);
}
function pinOk() {
  const v = ($('#pin').value || '').trim(), pin = localStorage.getItem('en10_pin');
  if (!/^\d{4}$/.test(v)) { toast('Use 4 digits.'); return; }
  if (!pin) localStorage.setItem('en10_pin', v); else if (v !== pin) { toast('Wrong PIN.'); SFX.play('bad'); $('#pin').value = ''; return; }
  TEACH = true; sessionStorage.setItem('en10_t', '1'); $$('.modal').forEach(m => m.remove()); SFX.play('teacher'); toast('Teacher mode on.'); tbar(); 
}
function tbar() {
  const b = $('#tbar'); $('#bTeach').classList.toggle('on', TEACH); b.classList.toggle('hide', !TEACH); document.body.classList.toggle('teach', TEACH); if (!TEACH) return;
  b.innerHTML = `<span class="tl">${ICS('teacher', '')}Teacher</span>
    <button data-a="tRep" title="Hear it again, without using a listen">${ICS('repeat', ICON.replay)}<span>Repeat</span></button>
    <button data-a="tSkip" title="Next question, even if not answered">${ICS('skip', ICON.skip)}<span>Skip</span></button>
    <button data-a="tPlus" title="+1 point">${ICS('plus', '+')}<span>+1</span></button>
    <button data-a="tMinus" title="−1 point">${ICS('minus', '−')}<span>−1</span></button>
    ${team() ? `<button data-a="tTurn" title="Next player">${ICON.users}<span>Turn</span></button>` : ''}
    <button data-a="boost" title="Boost the sound">${ICS('boost', ICON.vol)}<span id="tBoost">${Math.round(BOOST.lvl * 100)}%</span></button>
    <button data-a="teacher" class="tx" title="Exit teacher mode">${ICON.x}</button>`;
}

// ---------------- job title: points move you up the ladder ----------------
const total = () => S.pts.s1 + S.pts.s2 + S.pts.s3 + S.pts.g, jobAt = p => { let k = 0; D.titles.forEach((t, i) => { if (p >= t[0]) k = i; }); return k; };
function promo() { const k = jobAt(total()); if (k > S.lv) { S.lv = k; save(); setTimeout(() => { SFX.play('power'); toast(`Promotion! ${team() ? 'Your class is' : 'You are'} now: ${D.titles[k][1]}`, 2600); scoreBar(); }, 900); } }
// ---------------- score / turns ----------------
const mult = () => S.streak >= 6 ? 3 : S.streak >= 3 ? 2 : 1;
function award(n, sec, why) {
  const p = cur(); let g = n;
  if (n > 0) { g = n * mult(); p.p += g; S.pts[sec] += g; }
  else if (n < 0) { const before = p.p; p.p = Math.max(0, p.p + n); S.pts[sec] = Math.max(0, S.pts[sec] - (before - p.p)); g = p.p - before; }
  save(); scoreBar(); floatPts(g, why); if (g > 0) { SFX.play('coin'); promo(); }
  return g;
}
function hit(ok) {
  if (ok) { S.streak++; S.best = Math.max(S.best, S.streak); if (S.streak === 3 || S.streak === 6) { SFX.play('streak'); toast(`Streak! Points ×${mult()}`, 1500);  } }
  else S.streak = 0;
  save(); scoreBar();
}
function nextTurn(say) { if (!team()) return; S.turn = (S.turn + 1) % S.players.length; save(); scoreBar(); const p = cur(); setTimeout(() => { if (S.view === 'end') return; toast(`${p.n} — your turn!`, 1600); SFX.play('whoosh'); if (say && audio.paused) vo(S.mode === 'groups' ? 'h_14' : 'h_13'); }, 650); }
function floatPts(g, why) {
  if (!g) return; const d = document.createElement('div'); d.className = 'pfloat ' + (g > 0 ? 'up' : 'dn');
  d.innerHTML = `${g > 0 ? '+' : ''}${g}${mult() > 1 && g > 0 ? ` <i>×${mult()}</i>` : ''}${why ? `<small>${esc(why)}</small>` : ''}`; document.body.appendChild(d); setTimeout(() => d.remove(), 1500);
}
function scoreBar() {
  const el = $('#score'); if (!el) return;
  el.className = 'scorebar' + (S.mode === 'solo' ? ' one' : '');
  el.innerHTML = `<div class="sb-in">${S.players.map((p, i) => `<span class="pl ${i === S.turn % S.players.length && team() ? 'on' : ''}">${team() ? `<b>${esc(p.n)}</b>` : `${ICON.star}`}<em>${p.p}</em>${i === S.turn % S.players.length && team() ? '<small>TURN</small>' : ''}</span>`).join('')}
    ${S.streak >= 2 ? `<span class="stk ${mult() > 1 ? 'hot' : ''}">${ICON.fire}${S.streak} in a row${mult() > 1 ? ` · ×${mult()}` : ''}</span>` : ''}
    <span class="job" title="Your job title">${IMG('w_id_card')}<b>${D.titles[jobAt(total())][1]}</b></span><button class="modechip" data-a="setup">${S.mode === 'solo' ? ICON.user + 'Solo' : S.mode === 'pairs' ? ICON.users + 'Pairs' : ICON.group + 'Groups'}</button></div>`;
}
const s1Done = () => S.s1.stars.filter(Boolean).length >= 4, s2N = () => Object.keys(S.s2.done).length, s2Done = () => s2N() >= 16, s3N = () => Object.keys(S.s3.done).length;
function steps() {
  const v = S.view;
  const st = (on, done, a, lab, ic) => `<button class="step ${on ? 'on' : ''} ${done ? 'done' : ''}" data-a="go" data-v="${a}"><i>${done ? ICS('check', '✓') : ic}</i>${lab}</button>`;
  $('#steps').innerHTML = st(v === 'home', false, 'home', 'Start', ICS('home', '·')) +
    `<span class="sec">1</span>` + st(v === 's1', s1Done(), 's1', 'Your Desk', ICS('desk', '1')) +
    `<span class="sec">2</span>` + st(v === 's2', s2Done(), 's2', 'Office Day', ICS('office', '2')) +
    `<span class="sec">3</span>` + st(v === 's3', s3N() >= 5, 's3', 'Talk Time', ICS('chat', '3')) +
    `<span class="sec">+</span>` + st(v === 'game', false, 'game', 'Office Shuffle', ICS('cards', '4')) +
    st(v === 'end', false, 'end', 'Results', ICS('trophy', '5'));
  const on = $('#steps .step.on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
}
const VIEWS = () => ({ home, s1: s1View, s2: s2View, s3: s3View, game: gView, end: endView });
function go(v) { stopAll(); S.view = v; save(); document.body.dataset.v = v; steps(); scoreBar(); CUR = {}; VIEWS()[v](); routeAll(); scrollTo(0, 0); }
function stopAll() { VP.stop(); noLater(); hush(); narr.pause(); narr.onended = null; mine.pause(); clearInterval(tmr); clearTimeout(advT); if (REC.active) recStop(); SFX.duck(false); }

// ---------------- home ----------------
function home() {
  SFX.setAmb('office');
  $('#main').innerHTML = `<section class="home">
    <div class="hero h3d light h10" style="${BG('bg_home_3d', '')}">
      <div class="in"><span class="lvl">LESSON 10 · A1–A2</span><h1>English For Your 9-5</h1><p>Learn your desk. Live one day at the office. Then talk about work.</p>${ar('تعلّم أدوات مكتبك، وعِش يوم عمل كاملًا، ثم تحدّث عن العمل.')}</div>
      <div class="hcast">${CHR('rana', 'stand')}${CHR('yousif', 'happy')}${CHR('hassan', 'stand')}${CHR('noor', 'happy')}</div></div>
    <div class="cards four">
      ${[['s1', 'bg_desk_3d', 'Section 1', 'Your Desk', '39 office words: tap, remember, draw, write.', ['stapler', 'notebook', 'pencil']], ['s2', 'bg_openoffice', 'Section 2', 'Office Day', '16 short talks, from 9 to 5. Take a role.', []], ['s3', 'bg_talk_3d', 'Section 3', 'Talk Time', '19 questions, with a speaking coach.', []], ['game', 'bg_tea', 'Whole class', 'Office Shuffle', 'Three cards. No script. Just talk!', []]]
        .map(([v, bg, sec, t, d, o]) => `<button class="card pc" data-a="go" data-v="${v}"><span class="cimgw" style="${BG(bg)}">${o.map(k => WI(k)).join('')}</span><span class="ctx"><small>${sec}</small><b>${t}</b><em>${d}</em></span></button>`).join('')}
    </div>
    <div class="panel setup" id="setupBox">${setupHTML()}</div>
  </section>`;
  CUR = { repeat: () => vo('h_01'), skip: () => go('s1') }; hostOnce(1);
}
function setupHTML() {
  const m = S.mode;
  return `<h2>How do you play today?</h2>
    <div class="modes">${[['solo', ICON.user, 'Solo', 'One student'], ['pairs', ICON.users, 'Pairs', 'Two players take turns'], ['groups', ICON.group, 'Groups', '2–4 teams take turns']].map(([k, ic, t, d]) => `<button class="mode ${m === k ? 'on' : ''}" data-a="mode" data-v="${k}">${ic}<b>${t}</b><span>${d}</span></button>`).join('')}</div>
    ${m !== 'solo' ? `<div class="names">${S.players.map((p, i) => `<label>${m === 'pairs' ? 'Player' : 'Team'} ${i + 1}<input data-pi="${i}" value="${esc(p.n)}" maxlength="16"></label>`).join('')}
      ${m === 'groups' ? `<div class="nbtn"><button class="smallbtn" data-a="teamMinus" ${S.players.length <= 2 ? 'disabled' : ''}>− team</button><button class="smallbtn" data-a="teamPlus" ${S.players.length >= 4 ? 'disabled' : ''}>+ team</button></div>` : ''}</div>
      <p class="tipline">Turns change after each answer.</p>` : ''}
    <button class="cbtn big" data-a="go" data-v="s1">${total() ? 'Continue' : 'Start work'} →</button>`;
}
function setMode(m) {
  S.mode = m;
  if (m === 'solo') S.players = [{ n: 'You', p: S.players.reduce((a, p) => a + p.p, 0) }];
  else if (m === 'pairs') S.players = [0, 1].map(i => S.players[i] && S.players.length > 1 ? S.players[i] : { n: 'Player ' + (i + 1), p: 0 });
  else S.players = [0, 1, 2].map(i => S.players[i] && S.players.length > 1 ? S.players[i] : { n: 'Team ' + 'ABCD'[i], p: 0 });
  S.turn = 0; save(); scoreBar(); tbar();
}

const gl = t => t, closePop = () => { const p = $('#gpop'); if (p) p.remove(); };

// ================= sound helpers =================
const LS = new Set(), later = (f, ms) => { const t = setTimeout(() => { LS.delete(t); f(); }, ms); LS.add(t); }, noLater = () => { LS.forEach(clearTimeout); LS.clear(); }; let SQ = null;
// play files one after another on the dialogue channel; pace follows the speed button
function seq(list, onEach, onEnd) {
  hush(); noLater(); const tok = SQ = {}; let k = 0;
  const next = () => { if (SQ !== tok) return; if (k >= list.length) { SQ = null; onEnd && onEnd(); return; } const f = list[k]; onEach && onEach(k); k++;
    narr.onended = narr.onerror = () => { later(next, 260); };
    if (!D.audio[f + '.mp3']) { next(); return; } narr.src = AU(f + '.mp3'); narr.defaultPlaybackRate = narr.playbackRate = PACE[S.pace]; narr.play().catch(() => {}); };
  next();
}
const quiet = () => { SQ = null; noLater(); hush(); narr.onended = narr.onerror = null; narr.pause(); mine.pause(); };
const SRC = () => window.SpeechRecognition || window.webkitSpeechRecognition;
function soft() { quiet(); VP.stop(); clearTimeout(advT); clearInterval(tmr); if (REC.active) recStop(); }
const starRow = n => `<span class="strow">${[1, 2, 3].map(k => `<i class="${k <= n ? 'on' : ''}">${ICON.star}</i>`).join('')}</span>`;

// ================= VIDEO PLAYER: a clip inside the file, or YouTube on the web copy =================
let ytP = null;
function ytApi() { return ytP || (ytP = new Promise((ok, no) => { if (window.YT && YT.Player) return ok(YT); window.onYouTubeIframeAPIReady = () => ok(YT); const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = no; document.head.appendChild(s); setTimeout(() => no('late'), 9000); }).catch(e => { ytP = null; throw e; })); }
const VURL = {};
const VP = { t: null, api: null, rate: 1, key: '',
  stop() { clearInterval(VP.t); VP.t = null; const a = VP.api; VP.api = null; if (a) try { a.kill(); } catch (e) {} SFX.duck(false); },
  mount(el, key, onEnd) {
    VP.stop(); VP.key = key; VP.ended = false; const v = D.video[key], tok = VP.tok = {};
    el.innerHTML = `<div class="vp"><div class="vpf" id="vpf"></div><div class="vpc"><button class="ib2 big" data-a="vPlay" id="vPlay" title="Play">${ICON.play}</button><button class="ib2" data-a="vBack" title="Back 5 seconds">−5</button><button class="ib2" data-a="vAgain" title="From the start">${ICON.replay}</button>
      <div class="vpb" id="vpb"><i></i></div><span id="vpt">0:00</span><button class="paceb" data-a="vRate" id="vRate">1×</button><button class="ib2" data-a="vFull" title="Full screen"><svg class="i" viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button></div></div>`;
    const f = $('#vpf'), L = (v.b || 0) - (v.a || 0);
    const tick = () => { const a = VP.api; if (!a) return; const c = Math.max(0, a.cur()), d = a.dur() || 1, u = $('#vpb i'); if (!u) { VP.stop(); return; } u.style.width = Math.min(100, c / d * 100) + '%'; $('#vpt').textContent = fmt(c); const on = a.on(); $('#vPlay').innerHTML = on ? ICON.pause : ICON.play; if (on !== VP.was) { VP.was = on; if (on) { quiet(); } SFX.duck(on); } if (c >= d - .15 && !VP.ended) { VP.ended = true; a.pause(); onEnd && onEnd(); } if (c < d - 1) VP.ended = false; };
    if (v.src) {
      const e = document.createElement('video'); e.playsInline = true; e.setAttribute('webkit-playsinline', ''); e.preload = 'auto'; f.appendChild(e);
      if (!VURL[key]) { try { const [h, b] = v.src.split(','), bin = atob(b), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); VURL[key] = URL.createObjectURL(new Blob([u8], { type: 'video/mp4' })); } catch (er) { VURL[key] = v.src; } }
      e.src = VURL[key]; e.volume = Math.min(1, SFX.vol); route(e);
      VP.api = { el: e, cur: () => e.currentTime, dur: () => e.duration || L, on: () => !e.paused && !e.ended, play: () => e.play().catch(() => {}), pause: () => e.pause(), seek: s => e.currentTime = s, rate: r => e.playbackRate = r, vol: x => e.volume = x, kill: () => { e.pause(); e.removeAttribute('src'); } };
      e.addEventListener('click', () => VP.toggle()); VP.t = setInterval(tick, 150);
      const cov = document.createElement('button'); cov.className = 'vcov'; cov.dataset.a = 'vPlay'; cov.innerHTML = `<span>${ICON.play}</span>`; f.appendChild(cov); e.addEventListener('play', () => cov.remove(), { once: true });
    } else {
      f.innerHTML = '<div id="ytbox"></div><div class="vwait">Loading the video…</div>';
      const fail = () => { if (VP.tok !== tok || !$('#vpf')) return; $('#vpf').innerHTML = `<div class="vwait"><b>The video needs the internet.</b><a class="cbtn t" target="_blank" rel="noopener" href="https://youtu.be/${v.yt}?t=${Math.floor(v.a)}">Open it on YouTube (${fmt(v.a)})</a></div>`; };
      ytApi().then(YT => { if (VP.tok !== tok || !$('#ytbox')) return; let ready = false; const P = new YT.Player('ytbox', { videoId: v.yt, width: '100%', height: '100%', playerVars: { start: Math.floor(v.a), rel: 0, playsinline: 1, controls: 0, modestbranding: 1, iv_load_policy: 3 },
        events: { onError: fail, onReady: () => { if (VP.tok !== tok) return; ready = true; const w = $('.vwait'); if (w) w.remove(); P.setVolume(SFX.vol * 100);
          VP.api = { cur: () => (P.getCurrentTime() || v.a) - v.a, dur: () => L, on: () => P.getPlayerState() === 1, play: () => P.playVideo(), pause: () => P.pauseVideo(), seek: s => P.seekTo(v.a + s, true), rate: r => P.setPlaybackRate(r), vol: x => P.setVolume(x * 100), kill: () => P.destroy() }; VP.t = setInterval(tick, 150); } } });
        setTimeout(() => { if (!ready) fail(); }, 12000); }).catch(fail);
    }
  },
  toggle() { const a = VP.api; if (!a) return; if (a.on()) a.pause(); else { if (a.cur() >= a.dur() - .3) a.seek(0); a.rate(VP.rate); a.play(); } },
  again() { const a = VP.api; if (!a) return; a.seek(0); a.rate(VP.rate); a.play(); },
  back() { const a = VP.api; if (a) a.seek(Math.max(0, a.cur() - 5)); },
  speed() { VP.rate = { 1: .75, .75: .5, .5: 1 }[VP.rate]; if (VP.api) VP.api.rate(VP.rate); $('#vRate').textContent = VP.rate + '×'; },
  full() { const e = $('.vpf'); if (!e) return; const v = $('video', e); if (document.fullscreenElement) document.exitFullscreen(); else if (e.requestFullscreen) e.requestFullscreen().catch(() => {}); else if (v && v.webkitEnterFullscreen) v.webkitEnterFullscreen(); }
};

// one screen for everything: panel A (what you see) and panel B (what you do)
function frame(cls, tabs, a, b) { $('#main').innerHTML = `<section class="wk ${cls}" id="wk">${tabs}<div class="panel ka" id="ka">${a}</div><div class="panel kpb" id="kb">${b}</div></section>`; fitLayout();
  // new feedback always comes into view, so nobody has to look for it
  const kb = $('#kb'); if (window.MutationObserver) new MutationObserver(ms => { const t = ms.map(m => m.target).find(e => e.nodeType === 1 && /^(fb2|vfb|dfb|sfb)$/.test(e.id) && e.childElementCount); if (t && kb.scrollHeight > kb.clientHeight + 4) { const r = t.getBoundingClientRect(), k = kb.getBoundingClientRect(); kb.scrollTo({ top: kb.scrollTop + Math.min(r.top - k.top - 6, r.bottom - k.bottom + 12), behavior: 'smooth' }); } }).observe(kb, { childList: true, subtree: true }); }
function fitLayout() { const el = $('#wk'); if (el) el.style.setProperty('--chrome', Math.round(el.getBoundingClientRect().top + scrollY) + 'px'); }
addEventListener('resize', () => fitLayout());
const head = (ic, t, d, a, who) => `<div class="kh">${ICS(ic, '')}<div><h2>${t}</h2><p>${d}</p>${ar(a)}</div>${who && team() ? `<span class="who3">${esc(cur().n)}</span>` : ''}</div>`;

// ================= SECTION 1 · YOUR DESK =================
const TABS1 = [['learn', 'desk', 'Learn'], ['vanish', 'vanish', 'What disappeared?'], ['draw', 'draw', 'Draw 10'], ['watch', 'replay', 'Watch 3 times'], ['build', 'sentence', 'Long sentence']];
const setWords = i => D.words.filter(w => w.g === D.sets[i][0]);
let X = {};
const tabs1 = () => `<div class="wtabs" style="--n:5">${TABS1.map(([k, ic, t]) => `<button class="${S.s1.tab === k ? 'on' : ''}" data-a="tab1" data-v="${k}">${ICS(ic, '')}<span>${t}</span></button>`).join('')}</div>`;
function s1View() { soft(); SFX.setAmb('office'); X = {}; ({ learn: learnV, vanish: vanV, draw: drawV, watch: watchV, build: buildV })[S.s1.tab](); }
const board = (list, o = {}) => `<div class="board ${o.cls || ''}" style="${BG(o.bg || 'bg_desk_3d')};--c:${o.c || (list.length > 9 ? 5 : list.length > 6 ? 4 : 3)};--cm:${o.cm || (list.length > 9 ? 4 : 3)}">${list.map(w => `<button class="obj ${o.on === w.k ? 'on' : ''} ${o.seen && S.s1.seen[w.k] ? 'seen' : ''}" data-a="${o.a || 'obj'}" data-k="${w.k}">${WI(w.k)}${o.lab ? `<b>${w.w}</b>` : ''}</button>`).join('')}</div>`;

// --- learn and test
function learnV() {
  const i = S.s1.set, L = setWords(i); X = { m: 'learn', k: null };
  frame('learn', tabs1(), `<div class="sets">${D.sets.map((s, n) => `<button class="${n === i ? 'on' : ''}" data-a="set" data-i="${n}"><b>${s[1]}</b>${S.s1.stars[n] ? starRow(S.s1.stars[n]) : `<small>${setWords(n).length} words</small>`}</button>`).join('')}</div><div class="bwrap" id="bw">${board(L, { bg: D.sets[i][3], lab: 1, seen: 1 })}</div>`, '');
  wordCard(L.find(w => !S.s1.seen[w.k]) || L[0], true); hostOnce(2); CUR = { repeat: () => X.m === 'test' ? testSay() : X.k && wsay(X.k), skip: () => { SFX.play('skip'); if (X.m === 'test') testNext(true); else testStart(); } };
}
const wsay = (k, clue) => seq(clue ? ['w_' + k, 'c_' + k + '_' + S.accent] : ['w_' + k]);
function wordCard(w, silent) {
  X.k = w.k; const L = setWords(S.s1.set), n = L.filter(x => S.s1.seen[x.k]).length; $$('#bw .obj').forEach(b => { b.classList.toggle('on', b.dataset.k === w.k); b.classList.toggle('seen', !!S.s1.seen[b.dataset.k]); });
  $('#kb').innerHTML = `<div class="wcard"><div class="wpic">${WI(w.k)}</div><div class="winfo"><h2>${w.w}</h2>${ar(w.ar)}${w.note ? `<span class="note">${w.note}</span>` : ''}<p>${esc(w.c)}</p>${w.e ? `<button class="exl" data-a="wex" data-k="${w.k}">${ICON.speak}<span>${esc(w.e)}</span></button>` : ''}
      <div class="wbt"><button class="cbtn sm" data-a="wsay" data-k="${w.k}">${ICON.speak} Listen</button><button class="cbtn g sm" data-a="wmic" data-k="${w.k}">${ICON.mic} Say it</button></div><div class="wres" id="wres"></div></div></div>
    <div class="kfoot"><div class="prog"><i style="width:${n / L.length * 100}%"></i></div><small>${n}/${L.length}</small><button class="cbtn t" data-a="testGo">${n >= L.length ? 'Test me →' : 'Skip to the test'}</button></div>`;
  if (!silent) { S.s1.seen[w.k] = 1; save(); wsay(w.k, true); const n2 = L.filter(x => S.s1.seen[x.k]).length; $('.prog i').style.width = n2 / L.length * 100 + '%'; $('.kfoot small').textContent = n2 + '/' + L.length; if (n2 >= L.length) $('.kfoot .cbtn').textContent = 'Test me →'; const b = $(`#bw [data-k="${w.k}"]`); if (b) b.classList.add('seen'); }
}
const flat = s => toks(s).join('').replace(/s\b/g, '').replace(/[^a-z0-9]/g, '');
function wordMic(k, btn) {
  const SR = SRC(), res = $('#wres'); if (!SR) { toast('The speaking check works in Chrome, Edge or Safari.', 2600); return; } if (btn.classList.contains('on')) return; quiet(); let sr, got = false; try { sr = new SR(); } catch (e) { return; }
  sr.lang = S.accent === 'UK' ? 'en-GB' : 'en-US'; sr.maxAlternatives = 5; btn.classList.add('on'); REC.sh = true; SFX.duck(true); SFX.play('rec'); res.innerHTML = '<span class="small">Listening…</span>';
  sr.onresult = e => { got = true; const al = [...e.results[0]].map(a => a.transcript), t = flat(W[k].w), ok = al.some(h => flat(h).includes(t)); SFX.play(ok ? 'stamp' : 'bad'); res.innerHTML = ok ? '<b class="okline">✓ Clear!</b>' : `<span class="small">I heard “${esc(al[0])}”. Listen and try again.</span>`; if (ok && !(S.s1.said || {})[k]) { (S.s1.said = S.s1.said || {})[k] = 1; award(1, 's1', 'clear!'); } };
  sr.onerror = ev => { got = true; res.innerHTML = `<span class="small">${ev.error === 'not-allowed' ? 'Allow the microphone and try again.' : 'I didn’t hear you. Try again.'}</span>`; };
  sr.onend = () => { btn.classList.remove('on'); REC.sh = false; SFX.duck(false); if (!got) res.innerHTML = '<span class="small">I didn’t hear you. Try again.</span>'; }; try { sr.start(); setTimeout(() => { try { sr.stop(); } catch (e) {} }, 6000); } catch (e) { btn.classList.remove('on'); }
}
function testStart() { quiet(); const L = setWords(S.s1.set); X = { m: 'test', q: shuffle(L).slice(0, 8), i: 0, tries: 0, score: 0, res: [], lock: false }; const b = $('#bw'); b.innerHTML = board(shuffle(L), { bg: D.sets[S.s1.set][3], cls: 'nolab' }); SFX.play('go'); testDraw(); const h = !S.heard.h3; hostOnce(3); later(testSay, h ? 3600 : 700); }
function testDraw() {
  const cl = X.i >= 5; $('#kb').innerHTML = `${head('headphones', 'Listen and tap', cl ? 'Now you hear a clue, not the word.' : 'Tap the thing you hear.', cl ? 'الآن تسمع وصفًا، لا الكلمة نفسها.' : 'اضغط على الشيء الذي تسمعه.', 1)}
    <div class="tmid"><button class="bigear" data-a="testSay">${ICS('speaker', ICON.speak)}</button><p class="tfb0" id="tfb">${cl ? 'Clue' : 'Word'} ${X.i + 1} of 8</p></div><div class="dots8">${X.q.map((_, n) => `<i class="${X.res[n] === undefined ? (n === X.i ? 'now' : '') : X.res[n] ? 'ok' : 'no'}"></i>`).join('')}</div>`;
}
function testSay() { if (X.m !== 'test' || !X.q[X.i]) return; const w = X.q[X.i]; seq([X.i >= 5 ? 'c_' + w.k + '_' + S.accent : 'w_' + w.k]); }
function testTap(k) {
  if (X.lock) return; noLater(); const w = X.q[X.i], b = $(`#bw [data-k="${k}"]`);
  if (k === w.k) { X.lock = true; const first = X.tries === 0; X.res[X.i] = first; if (first) X.score++; b.classList.add('ok'); SFX.play('ok'); hit(first); award(first ? 2 : 1, 's1', w.w); $('#tfb').innerHTML = `<b class="okline">Yes! ${w.w}</b>`; react(true); nextTurn(); advT = setTimeout(testNext, 1500); }
  else { X.tries++; hit(false); SFX.play('bad'); b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 600); react(false); if (X.tries >= 2) { X.lock = true; X.res[X.i] = false; $(`#bw [data-k="${w.k}"]`).classList.add('show'); $('#tfb').innerHTML = `It’s this one: <b>${w.w}</b>`; seq(['w_' + w.k]); nextTurn(); advT = setTimeout(testNext, 2600); } else { $('#tfb').innerHTML = `That is “${W[k].w}”. Try again.`; } }
}
function testNext(sk) { if (X.m !== 'test') return; if (sk && X.res[X.i] === undefined) X.res[X.i] = false; clearTimeout(advT); $$('#bw .obj').forEach(b => b.classList.remove('ok', 'no', 'show')); X.i++; X.tries = 0; X.lock = false; if (X.i < X.q.length) { testDraw(); testSay(); return; }
  const st = X.score >= 7 ? 3 : X.score >= 5 ? 2 : 1, i = S.s1.set; S.s1.stars[i] = Math.max(S.s1.stars[i], st); save(); steps(); SFX.play('medal'); X.m = 'end'; const nx = [1, 2, 3, 0].map(d => (i + d + (d ? 0 : 0)) % 4).find(n => !S.s1.stars[n]);
  $('#kb').innerHTML = `<div class="endk">${starRow(st)}<h2>${X.score} of 8 on the first try</h2><p>${st === 3 ? 'You know this set very well.' : 'Try again to get three stars.'}</p><div class="actions">${nx !== undefined ? `<button class="cbtn t" data-a="set" data-i="${nx}">Next: ${D.sets[nx][1]} →</button>` : '<button class="cbtn t" data-a="tab1" data-v="vanish">What disappeared? →</button>'}<button class="cbtn g" data-a="testGo">Again</button></div></div>`;
}

// --- what disappeared?
function vanV() {
  const n = Math.min(10, 4 + S.s1.van), two = S.s1.van >= 4; X = { m: 'van' };
  frame('van', tabs1(), `<div class="bwrap" id="bw">${board([], { c: 4 })}</div>`, `${head('vanish', 'What disappeared?', 'Look. Remember. Then find what is missing.', 'انظر وتذكّر، ثم اعرف ما الذي اختفى.', 1)}<div class="tmid"><span class="lvb">Level <b>${S.s1.van + 1}</b></span><p>${n} things, ${n + 1} seconds.${two ? ' <b>Two</b> will disappear!' : ''}</p><button class="cbtn big t" data-a="vanGo">Start →</button></div>`);
  hostOnce(4); CUR = { repeat: () => vanGo(), skip: () => { SFX.play('skip'); X.m === 'vask' ? vanCheck(true) : vanGo(); } };
}
function vanGo() {
  quiet(); clearInterval(tmr); clearTimeout(advT); const n = Math.min(10, 4 + S.s1.van), m = S.s1.van >= 4 ? 2 : 1, set = shuffle(D.words).slice(0, n), miss = shuffle(set).slice(0, m), rest = shuffle(D.words.filter(w => !set.includes(w))); X = { m: 'vlook', set, miss, opts: shuffle([...miss, ...rest.slice(0, m > 1 ? 4 : 3)]), sel: [] };
  $('#bw').innerHTML = board(set, { lab: 1, a: 'none', c: n > 8 ? 5 : n > 4 ? 4 : 2, cm: n > 6 ? 4 : n > 4 ? 3 : 2 }); $('#kb').innerHTML = `${head('eye', 'Remember!', 'Say each word in your head.', '', 1)}<div class="tmid"><div class="bigt" id="vt">${n + 1}</div></div>`; SFX.play('go'); let k = n + 1;
  tmr = setInterval(() => { k--; const t = $('#vt'); if (!t) { clearInterval(tmr); return; } t.textContent = k; if (k <= 3 && k) SFX.play('tick'); if (k <= 0) { clearInterval(tmr); $$('#bw .obj').forEach(o => o.classList.add('hid')); SFX.play('flip'); advT = setTimeout(vanAsk, 900); } }, 1000);
}
function vanAsk() {
  if (!$('#bw')) return; X.m = 'vask'; const left = shuffle(X.set.filter(w => !X.miss.includes(w))), n = X.set.length; $('#bw').innerHTML = board(left, { lab: 1, a: 'none', c: n > 8 ? 5 : n > 4 ? 4 : 2, cm: n > 6 ? 4 : n > 4 ? 3 : 2 }); SFX.play('reveal');
  $('#kb').innerHTML = `${head('vanish', X.miss.length > 1 ? 'Which two disappeared?' : 'What disappeared?', 'Say it out loud, then tap it.', '', 1)}<div class="vopts">${X.opts.map(w => `<button class="ob" data-a="vanP" data-k="${w.k}">${w.w}</button>`).join('')}</div><div id="vfb"></div>`;
}
function vanPick(k, b) { if (X.m !== 'vask') return; if (X.sel.includes(k)) { X.sel = X.sel.filter(x => x !== k); b.classList.remove('sel'); return; } X.sel.push(k); b.classList.add('sel'); SFX.play('snap'); if (X.sel.length === X.miss.length) vanCheck(); }
function vanCheck(sk) {
  X.m = 'vdone'; const M = X.miss.map(w => w.k), ok = !sk && X.sel.every(k => M.includes(k)); $$('.vopts .ob').forEach(b => { b.disabled = true; b.classList.remove('sel'); if (M.includes(b.dataset.k)) b.classList.add('ok'); else if (X.sel.includes(b.dataset.k)) b.classList.add('bad'); });
  if (!sk) { hit(ok); SFX.play(ok ? 'ok' : 'bad'); react(ok); } if (ok) { award(2 + S.s1.van, 's1', 'memory'); S.s1.van = Math.min(6, S.s1.van + 1); S.s1.vtop = Math.max(S.s1.vtop, S.s1.van); } else if (!sk) S.s1.van = Math.max(0, S.s1.van - 1); save(); later(() => seq(M.map(k => 'w_' + k)), 700);
  $('#vfb').innerHTML = `<div class="found">${X.miss.map(w => `<span>${WI(w.k)}<b>${w.w}</b></span>`).join('')}</div><div class="actions"><button class="cbtn t" data-a="vanNext">Next round →</button><button class="cbtn g" data-a="vanS">I said a sentence with it +1</button></div>`;
}

// --- draw ten things (video A)
const COLS = ['#1B2447', '#E8505B', '#0C9C8F', '#E0A51E', '#6A4DF0'];
function drawV() {
  const s = S.s1; if (s.di >= 10) { drawEnd(); return; }
  if (!s.dw) { frame('draw vid', tabs1(), '<div class="vhost" id="vh"></div>', `${head('draw', 'Watch, then draw', 'Ten office words. Draw each one and write its name.', 'شاهد عشر كلمات، ثم ارسم كل واحدة واكتب اسمها.')}<div class="tmid"><button class="cbtn big t" data-a="drawGo">I’m ready to draw →</button></div>`); VP.mount($('#vh'), 'A'); hostOnce(5); CUR = { repeat: () => VP.again(), skip: () => { s.dw = 1; save(); drawV(); } }; return; }
  const k = D.vidA[s.di], T = team(); X = { m: 'draw', k, st: [], col: COLS[0], tries: 0, done: false };
  frame('draw', tabs1(), `<canvas id="cv"></canvas><div class="ctools">${COLS.map((c, i) => `<button class="cdot ${i ? '' : 'on'}" data-a="col" data-c="${c}" style="--c:${c}" title="Color"></button>`).join('')}<button class="smallbtn" data-a="cUndo">${ICON.replay} Undo</button><button class="smallbtn" data-a="cClear">${ICON.trash} Clear</button><button class="smallbtn" data-a="reVid">${ICON.film} Video</button></div>`,
    `${head('draw', `Drawing ${s.di + 1} of 10`, T ? `${esc(cur().n)} draws. The others guess and write.` : 'Listen. Draw it. Write the word.', T ? 'واحد يرسم والباقون يخمّنون ويكتبون.' : 'استمع، ارسم، ثم اكتب الكلمة.')}
    <div class="dtask">${T ? `<button class="cbtn g" id="peek" data-peek="1">${ICON.lock} Artist: hold to see the word</button>` : `<button class="cbtn sm" data-a="wsay" data-k="${k}">${ICON.speak} Hear the word</button>`}
      <input class="dw" id="dw" placeholder="Write the word" autocomplete="off" autocapitalize="none" spellcheck="false"><div class="dbt"><button class="cbtn t" data-a="dCheck">Check</button><button class="smallbtn" data-a="dHint">${ICON.hint} Hint</button><button class="smallbtn" data-a="dShow">Show</button></div><div id="dfb"></div></div>`);
  cvInit(); if (!T) later(() => wsay(k), 500); CUR = { repeat: () => wsay(k), skip: () => { SFX.play('skip'); s.di++; save(); drawV(); } };
}
function cvInit() { const c = $('#cv'); if (!c) return; const r = c.getBoundingClientRect(), dp = Math.min(2, devicePixelRatio || 1); c.width = r.width * dp; c.height = r.height * dp; cvPaint();
  c.onpointerdown = e => { if (X.done) return; e.preventDefault(); try { c.setPointerCapture(e.pointerId); } catch (er) {} X.st.push({ c: X.col, p: [cvP(e, c)] }); X.dn = true; cvPaint(); }; c.onpointermove = e => { if (!X.dn) return; X.st[X.st.length - 1].p.push(cvP(e, c)); cvPaint(); }; c.onpointerup = c.onpointercancel = () => { X.dn = false; }; }
const cvP = (e, c) => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
function cvPaint() { const c = $('#cv'); if (!c) return; const x = c.getContext('2d'), w = c.width, h = c.height; x.fillStyle = '#FFFEFB'; x.fillRect(0, 0, w, h); x.lineCap = x.lineJoin = 'round'; x.lineWidth = Math.max(4, w / 130); X.st.forEach(s => { x.strokeStyle = s.c; x.beginPath(); s.p.forEach((p, i) => i ? x.lineTo(p[0] * w, p[1] * h) : x.moveTo(p[0] * w, p[1] * h)); if (s.p.length === 1) x.lineTo(s.p[0][0] * w + .1, s.p[0][1] * h); x.stroke(); }); }
const same = (a, k) => flat(a) === flat(W[k].w) || (ALT[k] || []).some(t => flat(t) === flat(a));
function drawCheck(show) {
  const s = S.s1, k = X.k, i = $('#dw'); if (X.done) return; if (!show && !X.st.length) { toast('Draw it first.'); SFX.play('warn'); return; }
  if (!show && !same(i.value, k)) { X.tries++; SFX.play('bad'); hit(false); i.classList.add('bad'); setTimeout(() => i.classList.remove('bad'), 700); $('#dfb').innerHTML = `<p class="small">Not yet. ${X.tries > 1 ? `It has ${W[k].w.replace(/ /g, '').length} letters${W[k].w.includes(' ') ? ' in two words' : ''}.` : 'Check the spelling.'}</p>`; return; }
  X.done = true; const c = $('#cv'), t = document.createElement('canvas'); t.width = 260; t.height = Math.round(260 * c.height / c.width); t.getContext('2d').drawImage(c, 0, 0, t.width, t.height); s.draw[k] = X.st.length ? t.toDataURL('image/jpeg', .7) : ''; i.value = W[k].w; i.classList.add('ok'); i.disabled = true;
  if (!show) { SFX.play('stamp'); hit(X.tries === 0); award(X.tries ? 2 : 3, 's1', W[k].w); react(true); } save(); later(() => seq(['w_' + k, 'e_' + k]), 600);
  $('.dbt').remove(); $('#dfb').innerHTML = `<div class="cmp"><span>${WI(k)}<small>The real one</small></span><p>${esc(W[k].e)}</p></div><button class="cbtn t" data-a="dNext">${s.di < 9 ? 'Next drawing →' : 'See my drawings →'}</button>`;
}
function drawEnd() { frame('draw one', tabs1(), `<div class="gal">${D.vidA.map(k => `<figure>${S.s1.draw[k] ? `<img src="${S.s1.draw[k]}" alt="">` : WI(k)}<figcaption>${W[k].w}</figcaption></figure>`).join('')}</div>`, `${head('draw', 'Your drawings', 'Point at each drawing and say a sentence.', 'أشر إلى كل رسمة وقل جملة.')}<div class="actions"><button class="cbtn t" data-a="tab1" data-v="build">Write a long sentence →</button><button class="cbtn g" data-a="galSave">${ICON.down} Save picture</button><button class="cbtn g" data-a="drawAgain">Draw again</button></div>`); CUR = { repeat: () => {}, skip: () => { S.s1.tab = 'watch'; s1View(); } }; }
function galSave() { const c = document.createElement('canvas'); c.width = 1500; c.height = 640; const x = c.getContext('2d'); x.fillStyle = '#F7F3EA'; x.fillRect(0, 0, 1500, 640); x.fillStyle = '#1B2447'; x.textAlign = 'center'; x.font = '600 34px Lora, serif'; x.fillText('My office words · English For Your 9-5 · MYALM Education', 750, 46); let n = 0;
  D.vidA.forEach((k, i) => { const im = new Image(); im.onload = im.onerror = () => { const X0 = 20 + i % 5 * 295, Y0 = 70 + (i / 5 | 0) * 280; x.fillStyle = '#fff'; x.fillRect(X0, Y0, 280, 262); if (im.naturalWidth) { const r = Math.min(264 / im.naturalWidth, 206 / im.naturalHeight), w = im.naturalWidth * r, h = im.naturalHeight * r; x.drawImage(im, X0 + 140 - w / 2, Y0 + 8 + (206 - h) / 2, w, h); } x.fillStyle = '#1B2447'; x.font = '700 24px DM Sans, sans-serif'; x.fillText(W[k].w, X0 + 140, Y0 + 246); if (++n === 10) { const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = 'My office words.png'; document.body.appendChild(a); a.click(); a.remove(); } }; im.src = S.s1.draw[k] || A('w_' + k + '.webp'); }); }

// --- watch three times, write what you remember (video B)
const ALT = { eraser: ['rubber'], drawing_pins: ['thumbtacks', 'thumb tacks', 'drawing pin'], bulldog_clip: ['binder clip'], wastebasket: ['bin', 'trash can', 'waste basket', 'waste paper basket'], telephone: ['phone'], ballpoint_pen: ['ballpoint', 'ball point', 'pen'], pushpins: ['push pins'], fax_machine: ['fax'], papers: ['paper'], photocopier: ['copier', 'photo copier'], filing_cabinet: ['file cabinet'], swivel_chair: ['chair', 'office chair'], sticky_notes: ['post its', 'sticky note'], pencil_sharpener: ['sharpener'], tape_dispenser: ['tape'], notepad: ['note pad'], whiteboard: ['white board'], glue_stick: ['glue'], rubber_stamp: ['stamp'], hole_punch: ['hole puncher'] };
function ed(a, b) { const m = a.length, n = b.length; if (Math.abs(m - n) > 2) return 9; let p = Array.from({ length: n + 1 }, (_, i) => i); for (let i = 1; i <= m; i++) { const q = [i]; for (let j = 1; j <= n; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; } return p[n]; }
function findW(t) { const f = flat(t); if (f.length < 2) return null; const ex = D.vidB.find(k => same(t, k)); if (ex) return [ex, true]; const nr = D.vidB.map(k => [k, ed(f, flat(W[k].w))]).sort((a, b) => a[1] - b[1])[0]; const L = flat(W[nr[0]].w).length; return nr[1] <= (L > 8 ? 2 : L > 4 ? 1 : 0) ? [nr[0], false] : null; }
const gotAll = () => S.s1.watch.got.flat();
function watchV() {
  const w = S.s1.watch; if (w.n >= 3) { watchEnd(); return; }
  frame('watch vid', tabs1(), '<div class="vhost" id="vh"></div>', `${head('replay', `Watch ${w.n + 1} of 3`, w.n ? 'Watch again. Add the words you missed.' : 'Watch. Then write only what you remember.', w.n ? 'شاهد مرة أخرى وأضف ما نسيته.' : 'شاهد، ثم اكتب فقط ما تتذكّره.', 1)}
    <div class="bars">${[0, 1, 2].map(i => `<div class="${i === w.n ? 'now' : ''}"><i style="height:${w.got.slice(0, i + 1).flat().length / 33 * 100 * (i <= w.n ? 1 : 0)}%"></i><b>${i <= w.n ? w.got.slice(0, i + 1).flat().length : '–'}</b><small>${['1st', '2nd', '3rd'][i]}</small></div>`).join('')}</div>
    <div class="wrow"><input class="dw" id="mw" placeholder="Write a word, press Enter" autocomplete="off" autocapitalize="none" spellcheck="false"><button class="ib2 mic big" data-a="memMic" id="memMic" title="Say the words">${ICON.mic}</button></div><p class="small" id="mfb">&nbsp;</p><div class="mchips" id="mchips"></div>
    <div class="kfoot"><small><b>${gotAll().length}</b> of 33 words</small><button class="cbtn t" data-a="memNext">${w.n < 2 ? 'Watch again →' : 'Finish →'}</button></div>`);
  VP.mount($('#vh'), 'B', () => { toast('Now write what you remember.'); const i = $('#mw'); if (i && innerWidth > 900) i.focus(); }); memChips(); hostOnce(7); CUR = { repeat: () => VP.again(), skip: () => { SFX.play('skip'); w.n++; save(); watchV(); } };
}
function memChips() { const w = S.s1.watch, el = $('#mchips'); if (el) el.innerHTML = [...w.got[w.n].map(k => [k, 1]).reverse(), ...w.got.slice(0, w.n).flat().map(k => [k, 0])].map(([k, n]) => `<span class="${n ? 'new' : ''}">${WI(k)}${W[k].w}</span>`).join(''); const b = $('.kfoot b'); if (b) b.textContent = gotAll().length; const d = $('.bars .now'); if (d) { $('i', d).style.height = gotAll().length / 33 * 100 + '%'; $('b', d).textContent = gotAll().length; } }
function memAdd(t, quietly) { const w = S.s1.watch, r = findW(t); if (!r) { if (!quietly) { SFX.play('warn'); $('#mfb').textContent = `“${t}” is not in this video. Check the spelling.`; } return false; } const [k, ex] = r; if (gotAll().includes(k)) { if (!quietly) $('#mfb').textContent = `You have “${W[k].w}” already.`; return true; } w.got[w.n].push(k); save(); SFX.play('stapler'); award(1, 's1', ''); memChips(); $('#mfb').innerHTML = ex ? '&nbsp;' : `Almost! We write it: <b>${W[k].w}</b>`; return true; }
function memMic(b) { const SR = SRC(); if (!SR) { toast('Speaking the words works in Chrome, Edge or Safari.', 2600); return; } if (X.sr) { X.sr.stop(); return; } let sr; try { sr = new SR(); } catch (e) { return; } VP.api && VP.api.pause(); X.sr = sr; sr.lang = 'en-US'; sr.continuous = true; sr.interimResults = false; b.classList.add('on'); REC.sh = true; SFX.duck(true); $('#mfb').textContent = 'Say the words. Tap again to stop.';
  sr.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) { let t = ' ' + toks(e.results[i][0].transcript).join(' ') + ' '; const F = []; D.vidB.forEach(k => [W[k].w, ...(ALT[k] || []).filter(a => !['pen', 'chair', 'tape', 'stamp', 'glue'].includes(a))].forEach(a => { F.push([k, a.toLowerCase()]); if (k !== 'papers' && /s$/.test(a)) F.push([k, a.replace(/s$/, '')]); })); F.sort((x, y) => y[1].length - x[1].length); F.forEach(([k, a]) => { if (t.includes(' ' + a + ' ')) { t = t.split(' ' + a + ' ').join(' | '); if (!gotAll().includes(k)) memAdd(W[k].w, true); } }); } };
  sr.onend = sr.onerror = () => { X.sr = null; REC.sh = false; SFX.duck(false); b.classList.remove('on'); const f = $('#mfb'); if (f) f.innerHTML = '&nbsp;'; }; try { sr.start(); } catch (e) { sr.onend(); } }
function watchEnd() { const g = gotAll(), c = [0, 1, 2].map(i => S.s1.watch.got.slice(0, i + 1).flat().length); frame('watch one', tabs1(), `<div class="allw">${D.vidB.map(k => `<button class="${g.includes(k) ? 'y' : 'n'}" data-a="wsay" data-k="${k}">${WI(k)}<b>${W[k].w}</b></button>`).join('')}</div>`, `${head('medal', `You remember ${g.length} of 33`, `First watch: ${c[0]}. Second: ${c[1]}. Third: ${c[2]}.`, 'كل مشاهدة تقوّي ذاكرتك.')}<div class="tmid"><p>${c[2] > c[0] ? `You added <b>${c[2] - c[0]}</b> words. Repeating helps your memory.` : 'Watch it again tomorrow and compare.'}</p><p class="small">Tap a pale picture to hear the word you missed.</p></div><div class="actions"><button class="cbtn t" data-a="tab1" data-v="build">Long sentence →</button><button class="cbtn g" data-a="memAgain">Start again</button></div>`); CUR = { repeat: () => {}, skip: () => { S.s1.tab = 'build'; s1View(); } }; }

// --- one long sentence
const hasW = (t, k) => { const f = ' ' + toks(t).join(' ') + ' '; return [W[k].w, ...(ALT[k] || [])].some(a => { const b = a.toLowerCase().replace(/s$/, ''); return f.includes(' ' + b + ' ') || f.includes(' ' + b + 's '); }); };
function buildV() {
  const i = S.s1.bi % D.build.length, [ws, cn] = D.build[i], two = cn.length > 1; X = { m: 'build', i };
  frame('build', tabs1(), `<div class="bwrap"><div class="pair" style="${BG('bg_desk_3d')}">${ws.map(k => `<button data-a="wsay" data-k="${k}">${WI(k)}<b>${W[k].w}</b></button>`).join('<em>+</em>')}</div></div>
      <div class="conn"><div><small>Join two ideas</small>${D.conn.join.map(c => `<button class="pchip" data-a="cins" data-c="${c}">${c}</button>`).join('')}</div><div><small>Add a reason, a time or an “if”</small>${D.conn.sub.map(c => `<button class="pchip" data-a="cins" data-c="${c}">${c}</button>`).join('')}</div></div>`,
    `${head('sentence', `Sentence ${i + 1} of ${D.build.length}`, two ? 'Challenge: two words and <b>two</b> connectors, one from each line.' : 'Two words. One connector. One long sentence.', two ? 'تحدٍّ: كلمتان ورابطان، واحد من كل سطر.' : 'كلمتان ورابط واحد في جملة طويلة.', 1)}
    <div class="sbox"><textarea id="sent" rows="3" placeholder="Write or say your sentence…" spellcheck="false"></textarea><button class="ib2 mic big" data-a="sMic" id="sMic" title="Say it">${ICON.mic}</button></div><div class="cks" id="cks"></div><div class="actions" id="sact"><button class="cbtn t" data-a="sCheck">Check</button><button class="cbtn g" data-a="sModel">See an example</button></div><div id="sfb"></div>`);
  ckDraw(''); hostOnce(6); CUR = { repeat: () => seq(['bm_' + pad2(i)]), skip: () => { SFX.play('skip'); S.s1.bi = (i + 1) % D.build.length; save(); buildV(); } };
}
function sentChecks(t) { const [ws, cn] = D.build[X.i], tk = toks(t), J = D.conn.join.some(c => tk.includes(c)), U = D.conn.sub.some(c => tk.includes(c)); return [...ws.map(k => [W[k].w, hasW(t, k)]), ...(cn.length > 1 ? [['and / but / so / or', J], ['because / when / if…', U]] : [['a connector', J || U]]), ['8 words or more', tk.length >= 8], ['Capital letter and a period', /^[A-Z“"]/.test(t.trim()) && /[.!?]$/.test(t.trim())]]; }
function ckDraw(t) { const el = $('#cks'); if (el) el.innerHTML = sentChecks(t).map(([l, ok]) => `<span class="${ok ? 'y' : ''}">${ok ? '✓ ' : ''}${esc(l)}</span>`).join(''); }
function sentCheck() {
  const t = $('#sent').value.trim(), C = sentChecks(t), miss = C.filter(c => !c[1]); if (!t) { toast('Write or say a sentence first.'); return; }
  const core = C.slice(0, -1).filter(c => !c[1]), a = analyze({ text: t, dur: 0, segs: [] }), iss = a ? a.issues : [];
  if (core.length) { SFX.play('bad'); hit(false); $('#sfb').innerHTML = `<div class="nextstep"><b>Add this</b><span>${core.map(c => esc(c[0])).join(' · ')}</span></div>`; return; }
  const [, cn, md] = D.build[X.i]; const first = !S.s1.built[X.i]; S.s1.built[X.i] = t; save(); SFX.play('stamp'); hit(true); if (first) award(cn.length > 1 ? 5 : 3, 's1', 'long sentence'); nextTurn();
  $('#sact').innerHTML = `<button class="cbtn t" data-a="sNext">Next sentence →</button>`;
  $('#sfb').innerHTML = `${iss.length || miss.length ? `<div class="nextstep"><b>One small fix</b><span>${iss.length ? `${esc(iss[0].w)} → ${esc(iss[0].r)}. ${esc(iss[0].why)}` : 'Start with a capital letter and end with a period.'}</span></div>` : '<p class="okline">✓ A strong long sentence!</p>'}<div class="mdl"><button class="ib2" data-a="sHear">${ICON.speak}</button><p><small>Another way</small>${esc(md)}</p></div>`;
}
async function sentMic(b) { if (REC.active) { recStop(); return; } soft(); const base = $('#sent').value.trim(); const ok = await recStart('Long sentence ' + (X.i + 1), null, (t, na) => { if (na) { toast('Live text works in Chrome and Edge. Your voice is recorded.', 2600); return; } const e = $('#sent'); if (e && t) { e.value = (base ? base + ' ' : '') + t[0].toUpperCase() + t.slice(1); ckDraw(e.value); } }, () => { b.classList.remove('on'); const e = $('#sent'); if (e && e.value && !/[.!?]$/.test(e.value)) { e.value += '.'; ckDraw(e.value); } }); if (!ok) { toast('Allow the microphone and try again.'); return; } b.classList.add('on'); }

// ================= SECTION 2 · OFFICE DAY (16 talks, 9:00 to 5:00) =================
const pad2 = n => String(n).padStart(2, '0'), tAt = i => { const m = 540 + i * 30, h = Math.floor(m / 60); return `${h > 12 ? h - 12 : h}:${pad2(m % 60)}`; };
const clock = i => { const m = 540 + i * 30; return `<svg class="clk" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46"/>${[...Array(12)].map((_, k) => `<path d="M50 9v${k % 3 ? 5 : 9}" transform="rotate(${k * 30} 50 50)"/>`).join('')}<path class="hh" d="M50 50V29" transform="rotate(${m / 720 * 360} 50 50)"/><path class="mh" d="M50 50V17" transform="rotate(${m % 60 * 6} 50 50)"/><circle class="pin" cx="50" cy="50" r="3.5"/></svg>`; };
const STEP2 = ['Listen', 'Your turn', 'Say more', 'Video'], NM = k => D.names[k][0];
let O = {};
function s2View() {
  soft(); const s = S.s2; if (s.i >= 16) { outView(); return; } const T = D.talks[s.i]; SFX.setAmb('office'); if (S.view === 's2' && s.i === 13 && O.i !== 13) SFX.play('tea');
  O = { i: s.i, role: O.role && O.i === s.i ? O.role : team() ? 'AB' : 'B', st: s.step };
  frame('od st' + s.step, `<div class="day"><div class="dclk">${clock(s.i)}<b>${tAt(s.i)}</b></div><div class="dline" id="dline">${D.talks.map((t, k) => `<button class="${k === s.i ? 'on' : ''} ${s.done[k] ? 'dn' : ''}" data-a="talk" data-i="${k}" title="${esc(t.t)}"><small>${tAt(k)}</small><b>${t.t}</b></button>`).join('')}<button class="out" data-a="talk" data-i="16"><small>5:00</small><b>Clock out</b></button></div></div>`,
    s.step === 3 ? '<div class="vhost" id="vh"></div>' : sceneHTML(T, s.step === 0 ? 'A' : 'AB'),
    `<div class="pills">${STEP2.map((x, k) => `<button class="${k === s.step ? 'on' : ''} ${k < s.step ? 'dn' : ''}" data-a="st2" data-i="${k}">${x}</button>`).join('')}</div><div class="kbody" id="kbody"></div>`);
  const on = $('#dline .on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' }); [lisV, turnV, moreV, vidV][s.step](T);
}
const FACE = { noor: { stand: 1, talk: 1, listen: 1 }, rana: { stand: 1, talk: 1, listen: 1 } }; // 1 = the drawing looks to the right
function sceneHTML(T, show) { const [a, b] = [T.a, T.b]; const fa = !(FACE[a[0]] || {})[a[1]], fb = !!(FACE[b[0]] || {})[b[1]]; const third = S.s2.i === 9 ? `<span class="sp mid">${CHR('hassan', 'stand')}</span>` : '';
  return `<div class="scn" style="${BG(T.bg)}"><span class="wt"><b>${T.t}</b>${ar(T.ar)}</span><button class="bub l ${show.includes('A') ? '' : 'wait'}" data-a="lnA"><small>${NM(a[0])}</small><span>${esc(a[2])}</span></button><button class="bub r ${show.includes('B') ? '' : 'wait'}" data-a="lnB" id="bubB"><small>${NM(b[0])}</small><span>${show.includes('B') ? esc(b[2]) : '. . .'}</span></button><span class="sp l" id="spA">${CHR(a[0], a[1], '', fa)}</span>${third}<span class="sp r" id="spB">${CHR(b[0], b[1], '', fb)}</span><i class="stampm" id="stampm">APPROVED</i></div>`; }
const talkF = x => `s${pad2(S.s2.i + 1)}${x}`;
function speakL(list, end) { quiet(); VP.api && VP.api.pause(); seq(list.map(talkF), k => { $$('.sp').forEach(e => e.classList.remove('talk')); const e = $('#sp' + list[k]); if (e) e.classList.add('talk'); }, () => { $$('.sp').forEach(e => e.classList.remove('talk')); end && end(); }); }
const approve = () => { const s = $('#stampm'); if (s) { s.classList.remove('go'); void s.offsetWidth; s.classList.add('go'); } SFX.play('stamp'); };
function step2(k) { S.s2.step = k; save(); s2View(); }
const nx2 = (l, g) => `<button class="cbtn ${g ? 'g' : 't'}" data-a="st2" data-i="${S.s2.step + 1}">${l} →</button>`;
// step 1: listen and choose the reply
function lisV(T) {
  O.opts = O.opts || shuffle([T.b[2], ...T.w]); $('#kbody').innerHTML = `${head('ear', `What does ${NM(T.b[0])} say?`, `Listen to ${NM(T.a[0])}. Choose the best answer.`, 'استمع واختر الرد المناسب.', 1)}<div class="col">${O.opts.map((o, i) => `<button class="ob lf" data-a="rep" data-i="${i}">${esc(o)}</button>`).join('')}</div><div id="fb2"></div>`;
  const h = !S.heard.h8; hostOnce(8); later(() => speakL(['A']), h ? 5600 : 500); CUR = { repeat: () => speakL(O.ok ? ['A', 'B'] : ['A']), skip: () => { SFX.play('skip'); step2(1); } };
}
function reply(i, b) { const T = D.talks[S.s2.i]; if (O.ok) return; if (O.opts[i] !== T.b[2]) { O.miss = 1; b.classList.add('bad'); b.disabled = true; SFX.play('bad'); hit(false); react(false); return; }
  O.ok = 1; b.classList.add('ok'); $$('.lf').forEach(x => x.disabled = true); hit(!O.miss); award(O.miss ? 1 : 2, 's2', 'reply'); const e = $('#bubB'); e.classList.remove('wait'); $('span', e).textContent = T.b[2]; approve(); later(() => speakL(['A', 'B']), 700); $('#fb2').innerHTML = `<div class="actions">${nx2('Your turn')}</div>`; nextTurn(); }
// step 2: take a role
const tgt = T => O.role === 'A' ? [T.a[2]] : O.role === 'B' ? [T.b[2]] : [T.a[2], T.b[2]];
function turnV(T) {
  const [a, b] = [NM(T.a[0]), NM(T.b[0])], r = O.role; $('#kbody').innerHTML = `${head('mic', r === 'AB' ? 'Act it together' : `You are ${r === 'A' ? a : b}`, r === 'AB' ? 'One is ' + a + '. One is ' + b + '. Record both.' : r === 'B' ? `${a} speaks first. Then answer.` : `You speak first. ${b} answers.`, r === 'AB' ? 'مثّلا الحوار معًا.' : 'خذ الدور وأجب بصوتك.', 1)}
    <div class="roles">${[['A', a], ['B', b], ['AB', 'Both']].map(([k, n]) => `<button class="${k === r ? 'on' : ''}" data-a="role" data-v="${k}">${n}</button>`).join('')}</div>
    <div class="tmid"><button class="recbig" data-a="act" id="act" title="Record"><i></i></button><p class="small" id="actl">Press and speak.</p></div><div id="fb2"></div>
    <div class="natl"><small>More natural</small>${T.na ? `<button data-a="nat" data-v="na">${ICON.speak}<span>${esc(T.na)}</span></button>` : ''}<button data-a="nat" data-v="n">${ICON.speak}<span>${esc(T.n)}</span></button></div>`;
  hostOnce(9); CUR = { repeat: () => speakL(['A', 'B']), skip: () => { SFX.play('skip'); step2(2); } };
}
async function act(b) {
  if (REC.active) { recStop(); return; } if (b.dataset.w) return; const T = D.talks[S.s2.i], more = S.s2.step === 2, role = more ? 'B' : O.role;
  const go = async () => { if (!b.isConnected) return; b.dataset.w = ''; const ok = await recStart(`${T.t} · ${more ? 'say more' : role === 'AB' ? 'both roles' : NM(T[role.toLowerCase()][0])}${team() ? ' · ' + cur().n : ''}`, null, t => { const l = $('#actl'); if (l && t) l.textContent = t; }, it => { clearTimeout(O.to); if (!b.isConnected) return; b.classList.remove('on'); if (!more && role === 'A') { mineThen(it, () => speakL(['B'])); } more ? moreFb(it, T) : turnFb(it, T); });
    if (!ok) { $('#actl').textContent = 'Allow the microphone, or say it to your partner.'; selfOk(); return; } b.classList.add('on'); $('#actl').textContent = 'Speak now. Tap to stop.'; O.to = setTimeout(() => REC.active && recStop(), more ? 25000 : role === 'AB' ? 20000 : 10000); };
  quiet(); if (role === 'B') { b.dataset.w = 1; $('#actl').textContent = `Listen to ${NM(T.a[0])}…`; speakL(['A'], go); } else go();
}
const mineThen = (it, f) => { later(f, 500); };
const selfOk = () => { $('#fb2').innerHTML = `<div class="actions"><button class="cbtn g" data-a="selfOk">We said it +1</button></div>`; };
function cmpH(targets, text) { let best = null; const T = targets.join(' '); const tk = toks(T), h = lcsMatch(tk, toks(text)); let ti = 0; const miss = []; const html = T.split(/\s+/).map(w => { const p = toks(w); let ok = true; p.forEach(() => { if (!h[ti]) ok = false; ti++; }); if (!ok && p.length) miss.push(w.replace(/[.,!?;:“”]/g, '')); return `<span class="${ok ? 'okw' : 'misw'}">${esc(w)}</span>`; }).join(' '); best = { pct: Math.round(h.filter(Boolean).length / Math.max(1, tk.length) * 100), html, miss: [...new Set(miss)] }; return best; }
function turnFb(it, T) {
  const u = URL.createObjectURL(it.blob), au = `<audio controls src="${u}"></audio>`, el = $('#fb2'); $('#actl').textContent = 'Press to try again.';
  if (!it.text) { el.innerHTML = `<div class="fbx">${au}<p class="small">Compare your voice with the model.</p><div class="actions"><button class="cbtn g" data-a="selfOk">I said it well +1</button>${nx2('Say more')}</div></div>`; return; }
  const nat = O.role === 'B' ? T.n : O.role === 'A' ? T.na : '', c1 = cmpH(tgt(T), it.text), c2 = nat ? cmpH([nat], it.text) : null, c = c2 && c2.pct > c1.pct ? c2 : c1, good = c.pct >= 80; if (good) approve(); else SFX.play(c.pct >= 55 ? 'ok' : 'bad');
  if (!O.tp || c.pct > O.tp) { if (!O.tp) award(good ? 3 : c.pct >= 55 ? 2 : 1, 's2', 'your turn'); O.tp = c.pct; }
  el.innerHTML = `<div class="fbx"><div class="pcr ${good ? 'good' : c.pct >= 55 ? 'mid' : 'low'}"><b>${c.pct}%</b><p>${c.html}</p></div>${au}${c.miss.length ? `<ul class="tips">${c.miss.slice(0, 2).map(w => `<li><button class="ib2" data-a="pw" data-w="${esc(w.toLowerCase())}">${ICON.speak}</button><b>${esc(w)}</b> ${esc(ptip(w))}</li>`).join('')}</ul>` : ''}<div class="actions">${nx2('Say more')}</div></div>`; nextTurn();
}
// step 3: make the answer longer
function moreV(T) {
  $('#kbody').innerHTML = `${head('chat', 'Say more', `Answer as ${NM(T.b[0])}. Then add one sentence.`, 'أجب ثم أضف جملة واحدة.', 1)}<div class="mtask"><p><b>${esc(T.b[2])}</b> <u>+ ?</u></p><span>${esc(T.x[0])}</span></div>
    <div class="tmid"><button class="recbig" data-a="act" id="act" title="Record"><i></i></button><p class="small" id="actl">Press and speak.</p></div><div id="fb2"></div><details class="ideas"><summary>${ICON.hint} Need an idea?</summary>${T.x[1].map((t, j) => `<button data-a="idea" data-i="${j}">${ICON.speak}<span>${esc(t)}</span></button>`).join('')}</details>`;
  hostOnce(10); CUR = { repeat: () => speakL(['A']), skip: () => { SFX.play('skip'); step2(3); } };
}
function moreFb(it, T) {
  const el = $('#fb2'), au = `<audio controls src="${URL.createObjectURL(it.blob)}"></audio>`; $('#actl').textContent = 'Press to try again.';
  if (!it.text) { el.innerHTML = `<div class="fbx">${au}<div class="actions"><button class="cbtn g" data-a="selfOk">I added a sentence +1</button>${nx2('Watch the video')}</div></div>`; return; }
  const base = new Set([...toks(T.b[2]), ...toks(T.n)]), ex = toks(it.text).filter(w => !base.has(w)), a = analyze(it), iss = a ? a.issues : [], ok = ex.length >= 2; if (ok) approve(); else SFX.play('bad');
  if (ok && !O.mp) { O.mp = 1; award(iss.length ? 3 : 4, 's2', 'said more'); hit(true); }
  el.innerHTML = `<div class="fbx"><p class="said">“${a ? a.marked : esc(it.text)}”</p>${iss.length ? `<ul class="fixes">${iss.slice(0, 2).map(x => `<li><s>${esc(x.w)}</s> → <b>${esc(x.r)}</b><span>${esc(x.why)}</span></li>`).join('')}</ul>` : ok ? '<p class="okline">✓ Good! You added your own idea.</p>' : `<p><b>Add one more sentence.</b> Try: “${esc(T.x[1][0])}”</p>`}${au}<div class="actions">${nx2('Watch the video')}</div></div>`; if (ok) nextTurn();
}
// step 4: the same situation in the video
function vidV(T) {
  const i = S.s2.i, ans = (S.s2.va || {})[i]; VP.mount($('#vh'), 'v' + pad2(i + 1)); O.vo = O.vo || shuffle(T.o.map((_, k) => k));
  $('#kbody').innerHTML = `${head('eye', 'In the video', 'Watch, then answer.', 'شاهد ثم أجب.', 1)}<h3 class="vq">${esc(T.q)}</h3><div class="col">${O.vo.map(k => `<button class="ob lv ${ans !== undefined && k === T.k ? 'ok' : ''}" ${ans !== undefined ? 'disabled' : ''} data-a="vans" data-i="${k}">${esc(T.o[k])}</button>`).join('')}</div><div id="fb2">${ans !== undefined ? nextT() : ''}</div>`;
  CUR = { repeat: () => VP.again(), skip: () => { SFX.play('skip'); fin2(); } };
}
const nextT = () => `<div class="actions"><button class="cbtn t" data-a="fin2">${S.s2.i < 15 ? `${tAt(S.s2.i + 1)} · ${D.talks[S.s2.i + 1].t} →` : '5:00 · Clock out →'}</button></div>`;
function vAns(k, b) { const i = S.s2.i, T = D.talks[i]; if ((S.s2.va || {})[i] !== undefined) return; if (k !== T.k) { O.vm = 1; b.classList.add('bad'); b.disabled = true; SFX.play('bad'); hit(false); react(false); return; } (S.s2.va = S.s2.va || {})[i] = 1; S.s2.done[i] = 1; save(); steps(); b.classList.add('ok'); $$('.lv').forEach(x => x.disabled = true); SFX.play('stamp'); hit(!O.vm); award(O.vm ? 1 : 2, 's2', 'video'); react(true); nextTurn(); $('#fb2').innerHTML = nextT(); }
function fin2() { S.s2.done[S.s2.i] = 1; S.s2.i++; S.s2.step = 0; O = {}; save(); steps(); SFX.play('clock'); s2View(); }
// 5:00 — clock out
function outView() {
  const s = S.s2; O = { i: 16 }; frame('od out', `<div class="day"><div class="dclk">${clock(16)}<b>5:00</b></div><div class="dline" id="dline">${D.talks.map((t, k) => `<button class="${s.done[k] ? 'dn' : ''}" data-a="talk" data-i="${k}"><small>${tAt(k)}</small><b>${t.t}</b></button>`).join('')}<button class="out on" data-a="talk" data-i="16"><small>5:00</small><b>Clock out</b></button></div></div>`,
    `<div class="scn" style="${BG('bg_reception')}"><span class="sp l">${CHR('rana', 'stand')}</span><span class="sp ml">${CHR('karim', 'happy')}</span><span class="sp mr">${CHR('yousif', 'happy')}</span><span class="sp r">${CHR('noor', 'happy')}</span></div>`,
    `<div class="kbody">${head('book', 'Before you go home', 'Two questions about the full video.', 'سؤالان عن الفيديو الكامل.')}<a class="cbtn g sm yt" target="_blank" rel="noopener" href="https://youtu.be/${D.full}">${ICON.film} Watch the full video (29 min)</a>
      <h3 class="vq">1. How many office talks are there in the video?</h3><div class="row3">${['10', '15', '30'].map(x => `<button class="ob lq ${s.q === '15' && x === '15' ? 'ok' : ''}" ${s.q === '15' ? 'disabled' : ''} data-a="cnt" data-v="${x}">${x}</button>`).join('')}</div><p class="small" id="cfb">${s.q === '15' ? 'The title says 30, but there are 15 different situations.' : ''}</p>
      <h3 class="vq">2. Which words were new to you?</h3><div class="wrow"><input class="dw" id="nw" placeholder="Write a new word, press Enter" autocomplete="off" autocapitalize="none"></div><div class="mchips" id="nwc"></div><div class="kfoot"><small>New words: <b id="nwn">${s.neww.length}</b></small><button class="cbtn t" data-a="go" data-v="s3">Talk Time →</button></div></div>`);
  nwDraw(); hostOnce(11); const on = $('#dline .on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'end' }); CUR = { repeat: () => vo('h_11'), skip: () => go('s3') };
}
function nwDraw() { const s = S.s2; $('#nwc').innerHTML = s.neww.map((w, i) => `<button data-a="nwx" data-i="${i}" title="Remove">${esc(w)} ×</button>`).join(''); $('#nwn').textContent = s.neww.length; }
function recCore() {
  return `<div class="recrow"><button class="recbig" data-a="s3rec" id="s3rec" title="Record"><i></i></button><canvas class="wave" id="wave"></canvas><div class="ring" id="ring"><svg viewBox="0 0 64 64"><circle class="bg" cx="32" cy="32" r="27"/><circle class="fg" cx="32" cy="32" r="27" stroke-dasharray="169.6" stroke-dashoffset="169.6" id="ringfg"/></svg><b id="ringt">0:00</b></div></div>
    <div><div class="lab">LIVE TEXT</div><div class="transcript" id="trans"><span class="ph">Press the red button and speak.</span></div></div>
    <div class="${S.view === 'game' ? 'hide' : ''}"><div class="lab">OFFICE WORDS YOU USED</div><div class="tw" id="tw">${D.targets.map(w => `<span data-w="${w}">${w}</span>`).join('')}</div></div>
    <div id="after"></div><button class="linkbtn" data-a="live">${team() ? 'We spoke without recording → score it' : 'I spoke without recording → score it'}</button>`;
}
// ================= SECTION 3 · TALK TIME =================
const NQ = D.questions.length;
const banner = (bg, t, d, a) => `<div class="stagehead light" style="${BG(bg)}"><div class="in"><h2>${t}</h2><p>${d}</p>${ar(a)}</div></div>`;
const qScene = q => { const [bg, ch, ob] = q[4], n = ch.length; return `<div class="qs n${n}" style="${BG(bg)}">${ch.map(([c, p], k) => `<span>${CHR(c, p, '', n > 1 && k === 0 ? !(FACE[c] || {})[p] : n > 1 ? !!(FACE[c] || {})[p] : false)}</span>`).join('')}${ob.length ? `<div class="qo2">${ob.map(k => WI(k)).join('')}</div>` : ''}</div>`; };
function s3View() {
  soft(); SFX.setAmb('lounge'); const s = S.s3, i = s.q, Q = D.questions[i], card = s.card[i], done = s.done[i], host = Q[2];
  $('#main').innerHTML = `<section class="s3 slim tt">${banner('bg_talk_3d', 'Talk Time', 'Think. Speak. Get feedback. Answer five questions or more.', 'فكّر، تحدّث، واحصل على ملاحظات. أجب عن خمسة أسئلة على الأقل.')}
    <div class="qlist">${D.questions.map((_, k) => `<button class="${k === i ? 'on' : ''} ${s.done[k] ? 'done' : ''}" data-a="q3" data-i="${k}" title="${D.questions[k][3]}">${k + 1}</button>`).join('')}<span class="small">${s3N()} answered · goal 5</span></div>
    <div class="speak3">
      <div class="panel qbox"><div class="qcard3"><span class="qn">Question ${i + 1} · ${Q[3]}</span>${team() ? `<span class="who3">${esc(cur().n)} speaks</span>` : ''}<h3>${esc(Q[0])} <button class="ib2 qh" data-a="qSay" title="Hear the question">${ICON.speak}</button></h3></div>
        <div class="scene3">${qScene(Q)}</div>
        <div class="qrow"><div class="ccard ${card !== undefined ? 'flip' : ''}" ${card === undefined && !done ? 'data-a="draw"' : ''}><div class="cf front">${IMG('obj_cards', 'cimg') || ICON.star}<b>Challenge card</b><span>+3 points</span></div>
          <div class="cf back">${card !== undefined ? `<small>CHALLENGE</small><b>${esc(D.challenges[card][0])}</b>` : ''}</div></div>
          <div class="timer"><div class="ring"><svg viewBox="0 0 64 64"><circle class="bg" cx="32" cy="32" r="27"/><circle class="fg" cx="32" cy="32" r="27" stroke-dasharray="169.6" stroke-dashoffset="0" id="thfg" style="stroke:var(--sun)"/></svg><b id="tht">20</b></div>
          <button class="smallbtn" data-a="think">Think 20 s</button></div></div>
        <div class="follow"><b>${team() ? 'Listener, ask:' : 'Also answer:'}</b> ${esc(Q[1])}</div></div>
      <div class="panel recp" id="recp">${done ? doneHTML(i) : `<div class="rh"><b>Press and speak (up to 90 s).</b></div>${recCore()}`}</div>
      <div class="panel cbox"><div class="hostc">${CHR(host, 'talk', 'hostimg')}<span>${D.names[host][0]} shows you how.</span></div>${coachLeft(i)}</div>
    </div></section>`;
  if (!S.heard.h12) hostOnce(12); else if (!done && S.s3.heardQ !== i) qSay(); S.s3.heardQ = i; CUR = { repeat: () => { if (S.s3.model && S.s3.model[S.s3.q]) mPlay(0, true); else qSay(); }, skip: () => { SFX.play('skip'); S.s3.q = (S.s3.q + 1) % NQ; save(); s3View(); } };
}
const qSay = () => seq(['q_' + pad2(S.s3.q + 2)]);
const nextQ = () => { for (let k = 1; k <= NQ; k++) { const c = (S.s3.q + k) % NQ; if (!S.s3.done[c]) return c; } return (S.s3.q + 1) % NQ; };
function doneHTML(i) { const sc = S.s3.sc[i] || {}, n = s3N(); return `<div class="donebox"><b class="big">+${sc.got || 0}</b><p>points for this question${sc.who ? ' · ' + esc(sc.who) : ''}</p>${n < NQ ? `<button class="cbtn big" data-a="q3" data-i="${nextQ()}">Next question →</button>` : ''}${n >= 5 ? '<button class="cbtn t" data-a="go" data-v="game">Office Shuffle →</button>' : ''}<button class="cbtn g" data-a="redoQ">Answer again</button></div>`; }
function draw() { const s = S.s3; if (s.card[s.q] !== undefined) return; const used = Object.values(s.card); let pool = D.challenges.map((_, k) => k).filter(k => !used.includes(k)); if (!pool.length) pool = D.challenges.map((_, k) => k); s.card[s.q] = pool[Math.floor(Math.random() * pool.length)]; save(); SFX.play('reveal'); const c = $('.ccard'); $('.back', c).innerHTML = `<small>YOUR CHALLENGE</small><b>${esc(D.challenges[s.card[s.q]][0])}</b>`; c.classList.add('flip'); c.removeAttribute('data-a'); }
function think() { clearInterval(tmr); if (REC.active) return; let n = 20; SFX.init(); vo('b_11'); tmr = setInterval(() => { n--; const t = $('#tht'), f = $('#thfg'); if (!t) { clearInterval(tmr); return; } t.textContent = n; f.style.strokeDashoffset = 169.6 * (1 - n / 20); if (n <= 5 && n > 0) SFX.play('think'); if (n <= 0) { clearInterval(tmr); SFX.play('timeup'); vo('b_08'); } }, 1000); }
const hitWords = txt => { let h = esc(txt); const used = new Set(); D.targets.forEach(w => { const st = w.replace(/e$/, ''), rx = new RegExp('\\b(' + w + '(?:s|es|ed|d|ing|y|ization)?|' + st + 'ing)\\b', 'gi'); if (rx.test(txt)) used.add(w); rx.lastIndex = 0; h = h.replace(rx, '<span class="hit">$1</span>'); }); return [h, used]; };
const usedWords = t => [...hitWords(t || '')[1]];
async function s3rec() {
  SFX.init(); const b = $('#s3rec'); if (REC.active) { recStop(); return; } clearInterval(tmr); quiet(); const boost = S.view === 'game', max = boost ? 60 : 90;
  const label = boost ? ('Office Shuffle' + (GC && GC.who ? ' · ' + GC.who.join(' + ') : '')) : `Talk Time · Q${S.s3.q + 1}`;
  const ok = await recStart(label + (team() ? ' · ' + cur().n : ''), $('#wave'), (txt, na) => { const tr = $('#trans'); if (!tr) return; if (na) { tr.innerHTML = '<span class="ph">Live text works in Chrome and Edge. Your voice is still recorded.</span>'; return; }
    const [h, used] = hitWords(txt); tr.innerHTML = h || '<span class="ph">Listening…</span>'; $$('#tw span').forEach(s => s.classList.toggle('got', used.has(s.dataset.w))); },
  it => { clearInterval(tmr); if (!b.isConnected) return; b.classList.remove('on'); S.view === 'game' ? shufPanel(it) : scorePanel(it); });
  if (!ok) { $('#trans').innerHTML = '<span class="ph">The microphone is not available. Allow it in your browser, or use “spoke without recording”.</span>'; return; }
  b.classList.add('on'); $('#after').innerHTML = ''; const t0 = Date.now();
  tmr = setInterval(() => { const s = (Date.now() - t0) / 1000, r = $('#ringt'); if (!r) { clearInterval(tmr); return; } r.textContent = fmt(s); $('#ringfg').style.strokeDashoffset = 169.6 * (1 - Math.min(1, s / max)); if (s >= max) { clearInterval(tmr); SFX.play('timeup'); recStop(); } }, 250);
}
function autoCheck(card, it) {
  if (!it || card === undefined) return null; const c = D.challenges[card][1], t = (it.text || '').toLowerCase();
  if (typeof c === 'number') return c === 45 ? it.dur >= 45 : t ? usedWords(t).length >= c : null;
  if (typeof c === 'string' && t) return new RegExp('\\b(' + c + ')').test(t); return null;
}
function scorePanel(it) {
  const s = S.s3, i = s.q, card = s.card[i], tp = it ? Math.min(6, Math.floor(it.dur / 10)) : 0, wu = it ? usedWords(it.text) : [], wp = Math.min(5, wu.length), ac = autoCheck(card, it);
  s.pending = { tp, wp, ch: ac === true ? 1 : 0, rate: 0, st: 0 }; const fbk = it ? coachHTML(it) : '';
  $('#after').innerHTML = `${fbk}<div class="scorep">${it ? `<audio controls src="${URL.createObjectURL(it.blob)}"></audio>
      <div class="srow"><span>Speaking time · ${Math.round(it.dur)} s</span><b>+${tp}</b></div><div class="srow"><span>Office words · ${wu.join(', ') || '—'}</span><b>+${wp}</b></div><div class="srow"><span>Answer Ladder steps</span><b id="stpts">+${s.pending.st}</b></div>` : ''}
    ${card !== undefined ? `<div class="srow"><span>Challenge: ${esc(D.challenges[card][0])}</span><div class="yn"><button data-a="chYes" class="${ac === true ? 'on' : ''}">Done</button><button data-a="chNo" class="${ac === false ? 'on' : ''}">Not yet</button></div></div>` : ''}
    <div class="srow"><span>${team() ? 'Listeners, rate the answer' : 'Rate your answer'}</span><div class="stars">${[1, 2, 3].map(n => `<button data-a="rate" data-n="${n}">${ICON.star}</button>`).join('')}</div></div>
    <button class="cbtn big" data-a="s3save">Save points →</button></div>`;
  if (it && it.text) { const st = s.pending.st; setTimeout(() => vo(st >= 4 ? 'b_09' : 'b_10'), 700); }
  if (innerWidth <= 900) $('#after').scrollIntoView({ block: 'start', behavior: 'smooth' });
}
function s3save() {
  if (S.view === 'game') { shufSave(); return; }
  const s = S.s3, i = s.q, P = s.pending; if (!P || !P.rate) { toast('Choose 1–3 stars first.'); SFX.play('warn'); return; }
  const who = cur().n; hit(true); const got = award(P.tp + P.wp + (P.st || 0) + (P.ch ? 3 : 0) + P.rate * 2, 's3', 'Talk Time');
  s.done[i] = 1; s.sc[i] = { got, who: team() ? who : '' }; delete s.pending; save(); steps(); nextTurn(true); s3View(); scrollTo(0, 0); if (P.rate === 3) vo('b_12');
}
function setRate(n) { const P = S.view === 'game' ? GP : S.s3.pending; if (P) P.rate = n; $$('.scorep .stars button').forEach((b, k) => b.classList.toggle('on', k < n)); SFX.play('snap'); }


// ================= OFFICE SHUFFLE: three cards, no script =================
let GP = null, GC = null;
const rnd = a => a[Math.floor(Math.random() * a.length)];
function gView() {
  soft(); SFX.setAmb('boost'); const c = S.g.c; GC = c || null; GP = null;
  $('#main').innerHTML = `<section class="s3 slim shuf">${banner('bg_openoffice', 'Office Shuffle', 'Get three cards. Act the scene for 45 seconds. No script!', 'خذ ثلاث بطاقات ومثّل المشهد 45 ثانية بلا نص.')}
    <div class="gcards" id="gcards">${c ? gCards(c) : [ICS('groups', ''), IMG('w_id_card'), ICS('cards', '')].map((x, k) => `<div class="gc back">${x}<b>${['Who and where', 'Use this', 'The problem'][k]}</b></div>`).join('')}</div>
    ${gNames(!c)}
    <div class="actions gact"><button class="cbtn big t" data-a="shuf">${c ? 'New cards' : 'Shuffle →'}</button>${c ? `<button class="cbtn g" data-a="gThink">Think 20 s <b id="gth"></b></button>` : ''}</div>
    ${c ? `<div class="panel recp" id="recp">${team() ? `<span class="who3">${esc(cur().n)}</span>` : ''}<div class="rh"><b>${c.who ? `${bd(c.who[0])} and ${c.who[1] ? bd(c.who[1]) : 'a friend'}, act the scene!` : team() ? 'Act the scene together.' : 'Play both people, or call a friend.'}</b></div>${recCore()}</div>` : ''}</section>`;
  CUR = { repeat: () => { if (GC) seq(['tw_' + pad2(GC.t)]); }, skip: () => { SFX.play('skip'); shuf(); } };
}
function gCards(c) { const [bg, wh] = D.places[c.p], T = D.twists[c.t]; const q = [bg, [[c.a, 'stand'], [c.b, 'happy']], []]; return `<div class="gc"><small>Who and where</small>${qScene([0, 0, 0, 0, q])}${c.who ? `<div class="gwho">${[c.a, c.b].map((x, k) => `<span><b class="gpn">${c.who[k] ? bd(c.who[k]) : 'A friend'}</b><small>is ${D.names[x][0]}</small></span>`).join('')}</div><em>${wh[0].toUpperCase() + wh.slice(1)}</em>` : `<b>${D.names[c.a][0]} and ${D.names[c.b][0]}, ${wh}</b>`}</div><div class="gc"><small>Use this word</small><div class="gob">${WI(c.o)}</div><b>${W[c.o].w}</b><button class="ib2" data-a="wsay" data-k="${c.o}">${ICON.speak}</button></div><div class="gc prb"><small>The problem</small><h3>${esc(T[0])}</h3><button class="exl" data-a="gLine">${ICON.speak}<span>${esc(T[1])}</span></button><em>Say this line in your scene.</em></div>`; }
// class names: everyone gets a turn before anyone plays again. Names stay on this device.
const bd = n => `<bdi>${esc(n)}</bdi>`, gN = () => S.g.names || (S.g.names = []);
function gDraw(n, not = []) { const out = []; while (out.length < n) { let bag = (S.g.bag || []).filter(x => gN().includes(x) && !out.includes(x) && !not.includes(x)); if (!bag.length) { bag = shuffle(gN().filter(x => !out.includes(x) && !not.includes(x))); if (!bag.length) break; S.g.bag = [...bag, ...gN().filter(x => !bag.includes(x))]; } out.push(bag[0]); S.g.bag = S.g.bag.filter(x => x !== bag[0]); } return out; }
function gNames(open) { const L = gN(), B = S.g.bag || []; return `<details class="panel gnm" id="gnm" ${open ? 'open' : ''}><summary>${ICS('groups', '')}<b>Student names</b><span id="gnc">${L.length || ''}</span></summary><div class="wrow"><input class="dw" id="gn" maxlength="600" placeholder="Write a name, press Enter" autocomplete="off" spellcheck="false"><button class="cbtn t" data-a="gnAdd">Add</button></div><div class="mchips" id="gnl">${L.map((n, i) => `<button data-a="gnx" data-i="${i}" class="${B.length && !B.includes(n) ? 'pl' : ''}" title="Remove">${bd(n)} ×</button>`).join('')}</div></details>`; }
function gnRedraw() { const d = $('#gnm'); if (d) d.outerHTML = gNames(true); }
function gnAdd() { const e = $('#gn'), L = gN(); if (!e) return; e.value.split(/[,،;؛\n]+/).map(x => x.trim().replace(/\s+/g, ' ').slice(0, 28)).filter(Boolean).forEach(n => { if (L.length < 80 && !L.some(x => x.toLowerCase() === n.toLowerCase())) { L.push(n); if (S.g.bag && S.g.bag.length) S.g.bag.splice(Math.floor(Math.random() * (S.g.bag.length + 1)), 0, n); } }); save(); SFX.play('snap'); gnRedraw(); $('#gn').focus(); }
function gnDel(i) { const n = gN().splice(i, 1)[0], c = S.g.c; S.g.bag = (S.g.bag || []).filter(x => x !== n); SFX.play('tap');
  if (c && c.who && c.who.includes(n) && !REC.active && !GP) { const k = c.who.indexOf(n), r = gDraw(1, c.who); if (r.length) c.who[k] = r[0]; else c.who.splice(k, 1); if (!c.who.length) delete c.who; save(); gView(); const d = $('#gnm'); if (d) d.open = true; return; } save(); gnRedraw(); }
// the names roll for a moment, then stop on the two players
function gRoll() { const L = gN(), els = $$('.gpn'), end = els.map(e => e.innerHTML); if (L.length < 3 || matchMedia('(prefers-reduced-motion:reduce)').matches) return; let k = 0; const iv = setInterval(() => { if (!els[0].isConnected) { clearInterval(iv); return; } if (++k > 9) { clearInterval(iv); els.forEach((e, i) => { e.innerHTML = end[i]; e.classList.add('hit'); }); SFX.play('reveal'); return; } els.forEach(e => e.innerHTML = bd(rnd(L))); if (k % 2) SFX.play('tick'); }, 90); }
function shuf() { soft(); const P = shuffle(Object.keys(D.names)); S.g.c = { a: P[0], b: P[1], p: Math.floor(Math.random() * D.places.length), o: rnd(D.words).k, t: Math.floor(Math.random() * D.twists.length) }; const who = gDraw(2); if (who.length) S.g.c.who = who; save(); SFX.play('paper'); $$('.gc').forEach((g, k) => setTimeout(() => g.classList.add('turn'), k * 90)); advT = setTimeout(() => { gView(); SFX.play('reveal'); if (S.g.c.who) gRoll(); if (S.g.c.t === 4) SFX.play('phone'); }, 480); }
function gThink() { clearInterval(tmr); if (REC.active) return; let n = 20; vo('b_11'); tmr = setInterval(() => { n--; const e = $('#gth'); if (!e) { clearInterval(tmr); return; } e.textContent = n; if (n <= 3 && n) SFX.play('tick'); if (n <= 0) { clearInterval(tmr); e.textContent = ''; SFX.play('timeup'); vo('b_08'); } }, 1000); }
function shufPanel(it) {
  const T = D.twists[GC.t][1], tx = it && it.text || '', w = tx ? hasW(tx, GC.o) : false, h = tx ? lcsMatch(toks(T), toks(tx)).filter(Boolean).length / toks(T).length >= .7 : false, tp = it ? Math.min(4, Math.floor(it.dur / 10)) : 0; GP = { w, h, tp, rate: 0, tx: !!tx };
  $('#after').innerHTML = `${it && tx ? coachHTML(it) : ''}<div class="scorep">${it ? `<audio controls src="${URL.createObjectURL(it.blob)}"></audio><div class="srow"><span>Speaking time · ${Math.round(it.dur)} s</span><b>+${tp}</b></div>` : ''}
    <div class="srow"><span>You used “${W[GC.o].w}”</span><div class="yn"><button data-a="gyn" data-k="w" class="${w ? 'on' : ''}">${w ? '✓ Yes' : 'Yes'}</button></div></div><div class="srow"><span>You said “${esc(T)}”</span><div class="yn"><button data-a="gyn" data-k="h" class="${h ? 'on' : ''}">${h ? '✓ Yes' : 'Yes'}</button></div></div>
    <div class="srow"><span>${team() ? 'Class, rate the scene' : 'Rate your scene'}</span><div class="stars">${[1, 2, 3].map(n => `<button data-a="rate" data-n="${n}">${ICON.star}</button>`).join('')}</div></div><button class="cbtn big" data-a="s3save">Save points →</button></div>`;
  if (innerWidth <= 900) $('#after').scrollIntoView({ block: 'start', behavior: 'smooth' });
}
function shufSave() { if (!GP || !GP.rate) { toast('Choose 1–3 stars first.'); SFX.play('warn'); return; } hit(true); award(GP.tp + (GP.w ? 2 : 0) + (GP.h ? 3 : 0) + GP.rate * 2, 'g', 'Office Shuffle'); S.g.n++; S.g.c = null; save(); SFX.play('applause'); nextTurn(true); gView(); scrollTo(0, 0); }

// ================= RESULTS =================
function endView() {
  SFX.setAmb('lounge'); const P = S.players.map((p, i) => ({ ...p, i })).sort((a, b) => b.p - a.p), tot = total(), k = jobAt(tot), nx = D.titles[k + 1], tie = team() && P[0].p === P[1].p, g = gotAll();
  $('#main').innerHTML = `<section class="s3 endv2"><div class="stagehead endh" style="${BG('bg_end_3d', '')}"><div class="in"><h2>${tot === 0 ? 'No points yet' : team() ? (tie ? 'It’s a tie!' : `${esc(P[0].n)} wins!`) : 'The workday is over!'}</h2><p>${tot ? `${tot} points.` : 'Answer some questions first.'} ${S.best > 1 ? `Best streak: ${S.best}.` : ''}</p></div></div>
    <div class="endg"><div class="panel endl">${team() && tot ? `<div class="podium">${P.map((p, r) => `<div class="pod r${r}">${r < 3 && p.p ? IMG('obj_medal_' + ['gold', 'silver', 'bronze'][r], 'tro') : `<span class="rk">${r + 1}</span>`}<b>${esc(p.n)}</b><em>${p.p}</em></div>`).join('')}</div>` : ''}
      <div class="idc"><div class="idh">MYALM Office</div><div class="idb">${CHR(['noor', 'yousif', 'yousif', 'karim', 'rana', 'hassan'][k], 'happy')}<div><small>${team() ? 'Our class' : 'Job title'}</small><b>${D.titles[k][1]}</b><span>${nx ? `${nx[0] - tot} points to ${nx[1]}` : 'You reached the top!'}</span><i class="prog"><u style="width:${nx ? (tot - D.titles[k][0]) / (nx[0] - D.titles[k][0]) * 100 : 100}%"></u></i></div></div></div>
      <div class="actions"><button class="cbtn g" data-a="dlres">${ICON.down} Save results</button><button class="cbtn" data-a="restart">Play again</button></div></div>
    <div class="panel endr"><div class="secpts four">${[['desk', 'Your Desk', 's1'], ['office', 'Office Day', 's2'], ['chat', 'Talk Time', 's3'], ['cards', 'Shuffle', 'g']].map(([ic, t, k2]) => `<div>${ICS(ic, '')}<span>${t}</span><b>${S.pts[k2]}</b></div>`).join('')}</div>
      <div class="rst">${[['desk', 'Word sets passed', S.s1.stars.filter(Boolean).length + ' of 4'], ['replay', 'Words remembered', g.length + ' of 33'], ['draw', 'Drawings', Object.keys(S.s1.draw).length + ' of 10'], ['sentence', 'Long sentences', Object.keys(S.s1.built).length + ' of 10'], ['office', 'Office talks', s2N() + ' of 16'], ['chat', 'Questions answered', s3N() + ' of 19']].map(([ic, t, v]) => `<div>${ICS(ic, '')}<span>${t}</span><b>${v}</b></div>`).join('')}</div>
      <div class="todo"><b>For homework</b><p>Look at five things on your real desk. Say one long sentence about each. Record yourself!</p></div></div></div></section>`;
  if (tot > 0) { SFX.play('drum'); advT = setTimeout(() => { SFX.play('applause'); vo('h_15'); }, 2300); }
  CUR = { repeat: () => vo('h_15'), skip: () => {} };
}

// ================= ANSWER COACH =================
const LCOL = { A: 'a', R: 'r', E: 'e', W: 'w' };
const CONTR = { dont: 'do not', doesnt: 'does not', didnt: 'did not', im: 'i am', ive: 'i have', thats: 'that is', cant: 'can not', wont: 'will not', isnt: 'is not', shouldnt: 'should not', youre: 'you are', theyre: 'they are', "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "it's": 'it is', "i'm": 'i am', "i've": 'i have', "i'd": 'i would', "she's": 'she is', "he's": 'he is', "that's": 'that is', "shouldn't": 'should not', "can't": 'can not', 'cannot': 'can not', "won't": 'will not', "let's": 'let us', "what's": 'what is', "i'll": 'i will', "you're": 'you are', "they're": 'they are', "we're": 'we are', "isn't": 'is not', "wasn't": 'was not', "aren't": 'are not', "i’ve": 'i have' };
const toks = s => String(s).toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[“”".,!?;:]/g, ' ').split(/\s+/).filter(Boolean).flatMap(w => (CONTR[w] || w).split(' '));
function lcsMatch(a, b) { const n = a.length, m = b.length, L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const hitA = new Array(n).fill(false); let i = 0, j = 0; while (i < n && j < m) { if (a[i] === b[j]) { hitA[i] = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; } return hitA; }
function ptip(w) { w = w.toLowerCase().replace(/[^a-z']/g, ''); if (D.ptips[w]) return D.ptips[w];
  if (/th/.test(w)) return 'TH: put your tongue between your teeth.'; if (/v/.test(w)) return 'V: top teeth on your bottom lip — not F or W.'; if (/p/.test(w)) return 'P, not B: feel a puff of air.';
  if (/ed$/.test(w)) return 'Say the -ed ending clearly.'; if (w.length > 6) return 'Say it slowly, part by part, and stress one part.'; return 'Say it a little slower and clearer.'; }
function coachLeft(i) {
  const s = S.s3, k = s.rung || 'A', show = s.model && s.model[i];
  return `<div class="coach"><div class="ch3">${ICON.hint}<b>How to answer</b></div>
    <div class="ladder">${D.ladder.map(([key, t, d], n) => `<button class="rung ${LCOL[key]} ${key === k ? 'on' : ''}" data-a="rung" data-k="${key}"><i>${n + 1}</i><b>${t}</b><small>${d}</small></button>`).join('')}</div>
    <div class="phr ${LCOL[k]}"><span>Say it like a native:</span>${D.phrases[k].map((p, n) => `<button class="pchip" data-a="phr" data-k="${k}" data-n="${n}">${ICON.speak}${esc(p)}</button>`).join('')}</div>
    <div class="phr t"><span>Need time to think? Say:</span>${D.phrases.T.map((p, n) => `<button class="pchip" data-a="phr" data-k="T" data-n="${n}">${ICON.speak}${esc(p)}</button>`).join('')}</div>
    ${show ? modelHTML(i) : `<button class="cbtn t" data-a="model">${ICON.speak} See and hear a model answer</button>`}</div>`;
}
function modelHTML(i) {
  return `<div class="model3"><div class="mh"><b>Model answer</b><button class="smallbtn" data-a="mAll">${ICON.play.replace('<svg', '<svg class="i"')} Play all</button></div>
    ${D.models[i].map(([tag, t], n) => `<div class="msent" id="ms${n}"><span class="mtag ${LCOL[tag]}">${D.ladder.find(x => x[0] === tag)[1]}</span><p>${esc(t)}</p>
      <div class="mbtns"><button class="ib2" data-a="mPlay" data-n="${n}" title="Listen">${ICON.speak}</button><button class="ib2 mic" data-a="mSay" data-n="${n}" title="Say it — check my pronunciation">${ICON.mic}</button></div><div class="mres" id="mr${n}"></div></div>`).join('')}
    <p class="small">${ICON.speak.replace(/class="i( ic)?"/, 'class="i ic sm"')} listen · ${ICON.mic.replace(/class="i( ic)?"/, 'class="i ic sm"')} say it</p></div>`;
}
let mQ = [];
function mPlay(n, all) { const qi = S.s3.q; try { voice.pause(); narr.src = AU(`m${qi + 1}_${n}.mp3`); narr.play().catch(() => {}); $$('.msent').forEach(e => e.classList.remove('on')); const el = $('#ms' + n); el && el.classList.add('on');
  narr.onended = () => { el && el.classList.remove('on'); if (all && n + 1 < D.models[qi].length) setTimeout(() => mPlay(n + 1, true), 300); else narr.onended = null; }; } catch (e) {} }
function shadowSay(n, btn) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) { toast('The speaking check works in Chrome, Edge or Safari.', 2600); return; }
  if (btn.classList.contains('on')) return; narr.pause(); const target = D.models[S.s3.q][n][1], res = $('#mr' + n);
  let sr; try { sr = new SR(); } catch (e) { return; } sr.lang = S.accent === 'UK' ? 'en-GB' : 'en-US'; sr.interimResults = false; sr.maxAlternatives = 4; sr.continuous = false;
  btn.classList.add('on'); res.innerHTML = '<span class="small">Listening… say the sentence now.</span>'; REC.sh = true; SFX.duck(true); let got = false;
  sr.onresult = e => { got = true; const alts = [...e.results[0]].map(a => a.transcript); const T = toks(target);
    let best = null; alts.forEach(h => { const hit = lcsMatch(T, toks(h)); const sc = hit.filter(Boolean).length / T.length; if (!best || sc > best.sc) best = { h, hit, sc }; });
    showShadow(n, target, best); };
  sr.onerror = ev => { if (!got) res.innerHTML = `<span class="small">${ev.error === 'not-allowed' ? 'Allow the microphone and try again.' : 'I didn’t hear you. Tap the microphone and try again.'}</span>`; };
  sr.onend = () => { btn.classList.remove('on'); REC.sh = false; SFX.duck(false); if (!got && res.textContent.startsWith('Listening')) res.innerHTML = '<span class="small">I didn’t hear you. Try again, a little louder.</span>'; };
  try { sr.start(); SFX.play('rec'); setTimeout(() => { try { sr.stop(); } catch (e) {} }, 12000); } catch (e) { btn.classList.remove('on'); }
}
function showShadow(n, target, best) {
  const words = target.split(/\s+/), T = toks(target); let ti = 0; const miss = [];
  const html = words.map(w => { const parts = toks(w); let ok = true; parts.forEach(() => { if (!best.hit[ti]) ok = false; ti++; }); if (!ok && parts.length) miss.push(w.replace(/[“”".,!?;:]/g, '')); return `<span class="${ok ? 'okw' : 'misw'}">${esc(w)}</span>`; }).join(' ');
  const pct = Math.round(best.sc * 100), key = S.s3.q + '_' + n; S.s3.sh = S.s3.sh || {};
  if (pct >= 90 && !S.s3.sh[key]) { S.s3.sh[key] = 1; award(2, 's3', 'clear!'); save(); }
  $('#mr' + n).innerHTML = `<div class="shres ${pct >= 90 ? 'good' : pct >= 60 ? 'mid' : 'low'}"><div class="pc"><b>${pct}%</b><span>${pct >= 90 ? 'Very clear!' : pct >= 60 ? 'Good — fix the red words.' : 'Try again, slowly.'}</span></div>
    <p class="tw2">${html}</p><p class="heard">I heard: “${esc(best.h)}”</p>
    ${miss.length ? `<ul class="tips">${[...new Set(miss)].slice(0, 3).map(w => `<li><button class="ib2" data-a="pw" data-w="${esc(w.toLowerCase())}">${ICON.speak}</button><b>${esc(w)}</b> — ${esc(ptip(w))}</li>`).join('')}</ul>` : ''}</div>`;
  SFX.play(pct >= 90 ? 'medal' : pct >= 60 ? 'ok' : 'bad');
}
function pw(w) { const f = 'pw_' + w.replace(/[^a-z]/g, '') + '.mp3'; if (D.audio[f]) { try { voice.pause(); narr.src = AU(f); narr.play().catch(() => speakTTS(w)); } catch (e) { speakTTS(w); } } else speakTTS(w); }
function speakTTS(t) { try { const u = new SpeechSynthesisUtterance(t); u.lang = S.accent === 'UK' ? 'en-GB' : 'en-US'; u.rate = .9; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} }

// --- feedback on the student's own answer
const PAST = { went: 'go', saw: 'see', did: 'do', took: 'take', told: 'tell', gave: 'give', had: 'have', came: 'come', made: 'make', said: 'say', felt: 'feel', knew: 'know', thought: 'think', trusted: 'trust', shared: 'share' };
const GR = [
  [/\bI am work\b/gi, 'I work', 'Say “I work” (every day) or “I’m working” (now).'],
  [/\bI working\b/gi, 'I am working', 'Add “am”: I am working.'],
  [/\b(they|we|you) working\b/gi, '$1 are working', 'Add “are”: they are working.'],
  [/\b(he|she) working\b/gi, '$1 is working', 'Add “is”: she is working.'],
  [/\bmake (a|the) meeting\b/gi, 'have $1 meeting', 'We HAVE a meeting.'],
  [/\b(a lot of|many|much) works\b/gi, 'a lot of work', '“Work” has no plural: a lot of work.'],
  [/\bin (sunday|monday|tuesday|wednesday|thursday|friday|saturday)\b/gi, 'on $1', 'Use ON with days: on Friday.'],
  [/\b(at|on) the (morning|afternoon|evening)\b/gi, 'in the $2', 'Say “in the morning / afternoon / evening”.'],
  [/\bI (start|finish|wake up|work) in (\d+|seven|eight|nine|ten|five|six)\b/gi, 'I $1 at $2', 'Use AT with clock times: at eight.'],
  [/\bwork like (a|an) (\w+)\b/gi, 'work as $1 $2', 'For a job, say “work AS a teacher”.'],
  [/\bresponsible of\b/gi, 'responsible for', 'Responsible FOR something.'],
  [/\binterested (about|for)\b/gi, 'interested in', 'Interested IN something.'],
  [/\bgood in\b/gi, 'good at', 'Good AT something.'],
  [/\bprefer (\w+ing) than\b/gi, 'prefer $1 to', 'Prefer something TO something else.'],
  [/\bwork from the home\b/gi, 'work from home', 'Say “work from home”, without “the”.'],
  [/\bhelp to me\b/gi, 'help me', 'Say “help me”, without “to”.'],
  [/\bI am agree\b/gi, 'I agree', '“Agree” is a verb. Don’t use “am” before it.'],
  [/\bI am (not )?disagree\b/gi, 'I disagree', '“Disagree” is a verb. Say “I disagree” or “I don’t agree”.'],
  [/\b(he|she|it) don't\b/gi, '$1 doesn’t', 'With he / she / it, use “doesn’t”.'],
  [/\b(he|she|it|my (?:grand)?(?:mother|father|friend|brother|sister|boss|teacher|son|daughter|uncle|aunt|cousin|memory|brain)) have\b/gi, '$1 has', 'With he / she / it, use “has”.'],
  [/\b(he|she|my (?:grand)?(?:friend|mother|father|brother|sister|boss|teacher|colleague|manager|son|daughter|uncle|aunt|cousin)) (remember|forget|learn|study|repeat|read|sleep|play|write|speak|feel|give|go|want|like|need|say|tell|think|know|work|live|trust|help|take|make|do)\b/gi, m => { const p = m.split(/\s+/), v = p.pop(); const s3 = { go: 'goes', do: 'does', say: 'says' }[v.toLowerCase()] || v + 's'; return p.join(' ') + ' ' + s3; }, 'He / she / my friend + verb-s (gives). For the past, use the past form (gave).'],
  [/\b(has|have) very (good|bad|strong|weak) memory\b/gi, '$1 a very $2 memory', '“Memory” (the ability) needs “a”: a very good memory.'],
  [/\b(has|have) (strong|weak|bad|good|great|photographic) memory\b/gi, '$1 a $2 memory', '“Memory” (the ability) needs “a”: a good memory.'],
  [/\bpeople is\b/gi, 'people are', '“People” is plural: people are.'],
  [/\b(everyone|everybody|nobody|somebody|someone) are\b/gi, '$1 is', '“Everyone / nobody” takes “is”.'],
  [/\badvices\b/gi, 'advice', '“Advice” has no plural. Say “advice” or “some advice”.'],
  [/\bremembers? me (of|to|about)\b/gi, 'reminds me of', 'Something REMINDS you OF another thing. You REMEMBER something.'],
  [/\bremember(s|ed)? about\b/gi, 'remember$1', 'Say “remember something” — no “about”.'],
  [/\b(remembers|reminds) me to when\b/gi, 'take me back to when', 'Say “It takes me back to when…”.'],
  [/\ba good remember\b/gi, 'a good memory', '“Memory” is the noun; “remember” is the verb.'],
  [/\binformations\b/gi, 'information', '“Information” has no plural.'],
  [/\bwhen I was (\w+) years\b(?! old)/gi, 'when I was $1 years old', 'Say “years old”.'],
  [/\bI have (\w+) years\b/gi, 'I am $1 years old', 'For age, use “be”: I am ten years old.'],
  [/\ban advice\b/gi, 'a piece of advice', 'Say “a piece of advice” or “some advice”, not “an advice”.'],
  [/\btrust (on|to) /gi, 'trust ', 'Say “trust someone” — no “on” or “to”.'],
  [/\bmore (better|worse|easier|bigger|happier)\b/gi, '$1', 'Don’t use “more” with -er words.'],
  [/\bmore easy\b/gi, 'easier', 'Short words take -er: easy → easier.'],
  [/\bmore happy\b/gi, 'happier', 'happy → happier.'],
  [/\bthe most best\b/gi, 'the best', 'Say “the best” — no “most”.'],
  [/\bsaid me\b/gi, 'told me', 'Say “told me” or “said to me”.'],
  [/\bexplain(ed)? me\b/gi, 'explain$1 to me', 'Explain something TO someone.'],
  [/\bdiscuss about\b/gi, 'discuss', 'Say “discuss something” — no “about”.'],
  [/\b(listen|listens|listened|listening) (music|him|her|me|them|my|people|his|you)\b/gi, '$1 to $2', 'Listen TO something / someone.'],
  [/\bdepend(s|ed)? of\b/gi, 'depend$1 on', 'Depend ON.'],
  [/\bsince (two|three|four|five|six|ten|many|a few|\d+) (years|months|weeks|days)\b/gi, 'for $1 $2', 'Use “for” with a length of time (for three years).'],
  [/\b(can|must|should|will|could) to\b/gi, '$1', 'No “to” after can / must / should / will.'],
  [/\bdidn't (went|saw|did|took|told|gave|had|came|made|said|felt|knew|thought|trusted|shared)\b/gi, m => 'didn’t ' + PAST[m.split(/\s+/)[1].toLowerCase()], 'After “didn’t”, use the base verb (didn’t go).'],
  [/\ba friend of me\b/gi, 'a friend of mine', 'Say “a friend of mine”.'],
  [/\bmarried with\b/gi, 'married to', 'Married TO someone.'],
  [/\bvery much people\b/gi, 'a lot of people', 'Say “a lot of people” or “many people”.'],
  [/\bvery (like|love|enjoy)\b/gi, 'really $1', 'Say “I really like…”, not “very like”.'],
  [/\bdo (a|the) mistake\b/gi, 'make $1 mistake', 'We MAKE mistakes.'],
  [/\bmake (my )?homework\b/gi, 'do $1homework', 'We DO homework.'],
  [/\breturn back\b/gi, 'return', '“Return” already means “go back”.'],
  [/\b(a|one) people\b/gi, 'a person', 'One person, two people.'],
  [/\bin the life\b/gi, 'in life', 'Say “in life” — no “the”.'],
  [/\bbecause of (I|he|she|they|we|you|it) /gi, 'because $1 ', '“Because of” + a noun. Before a sentence, say “because”.'],
  [/\bI am (boring)\b/gi, 'I am bored', 'If you mean your feeling, say “bored”. “Boring” describes things.'],
];
const WORDTIPS = [
  [/\bvery good\b/gi, 'very good', 'great / excellent / really helpful'], [/\bvery bad\b/gi, 'very bad', 'terrible / awful'], [/\bnice\b/gi, 'nice', 'kind / friendly / pleasant'],
  [/\bgood\b/gi, 'good', 'great / helpful / useful / kind', 3], [/\bbad\b/gi, 'bad', 'disappointing / unfair / harmful', 2], [/\bthings?\b/gi, 'thing', 'be specific: idea / problem / situation', 2],
  [/\bi think\b/gi, 'I think', 'In my opinion / I believe / I’d say / Personally,', 3], [/\bmaybe\b/gi, 'maybe', 'perhaps / probably', 3], [/\ba lot\b/gi, 'a lot', 'many / much / often', 3], [/\bso\b/gi, 'so', 'That’s why / As a result', 4],
];
const LAD = { A: /\b(i think|i believe|in my opinion|i (don't |do not )?(really |totally |completely )?agree|i disagree|personally|i'd say|i would say|i feel|for me|honestly|to be honest|yes|no|the person i|my answer)\b/i,
  R: /\b(because|since|the reason|that's why|that is why|so that)\b/i,
  E: /\b(for example|for instance|once|one time|last (year|week|month|summer)|when i was|i remember|like when|a friend of mine|my (friend|brother|sister|father|mother|dad|mom|colleague|teacher|grandfather|grandmother|uncle|aunt))\b/i,
  W: /\b(that's why|that is why|so i think|so in the end|in the end|to sum up|all in all|overall|so yes|in short|so for me|that's my|finally)\b/i };
function analyze(it) {
  const text = (it && it.text || '').trim()
    // “does he like”, “helps him…”: a base verb is right here, so hide it from the verb-s rule
    .replace(/\b(does|did|can|could|will|would|should|must|may|might|let|lets|make|makes|made|help|helps|helped) (he|she|it|my \w+) /gi, '$1 $2\u00a0'); if (!text) return null;
  const unclear = (it.segs || []).filter(s => s.c > 0 && s.c < .65).map(s => s.t.trim()).filter(Boolean);
  const issues = []; let marked = markUnclear(esc(text), unclear), corrected = text;
  GR.forEach(([rx, rep, why]) => { const m = text.match(rx); if (!m) return; m.forEach(w => issues.push({ w, r: w.replace(new RegExp(rx.source, 'i'), rep), why })); corrected = corrected.replace(rx, rep); marked = marked.replace(rx, x => `<mark class="err">${x}</mark>`); });
  const words = (text.match(/[A-Za-z’']+/g) || []), n = words.length, wpm = it.dur > 4 ? Math.round(n / it.dur * 60) : 0;
  const better = []; WORDTIPS.forEach(([rx, w, alt, min]) => { const c = (text.match(rx) || []).length; if (c >= (min || 1) && !better.find(b => b.w === w)) better.push({ w, alt, c }); });
  const rep = {}; words.map(w => w.toLowerCase()).filter(w => w.length > 4).forEach(w => rep[w] = (rep[w] || 0) + 1); Object.entries(rep).filter(([w, c]) => c >= 4).forEach(([w, c]) => better.push({ w, alt: 'try a different word sometimes', c }));
  const lad = {}; Object.keys(LAD).forEach(k => lad[k] = LAD[k].test(text));
  const hard = [...new Set(words.map(w => w.toLowerCase()).filter(w => D.ptips[w]))].slice(0, 3);
  return { text, issues, marked, corrected, n, wpm, better: better.slice(0, 4), lad, unclear, hard };
}
function coachHTML(it) {
  const a = analyze(it);
  if (!a) return `<div class="coachfb"><h4>${ICON.hint} Coach</h4><p class="small">Automatic feedback needs live text (Chrome or Edge, or Chrome on Android). Listen to your recording and check your answer:</p>
    <div class="ladchk">${D.ladder.map(([k, t]) => `<button class="lc ${LCOL[k]}" data-a="selfLad" data-k="${k}">☐ ${t}</button>`).join('')}</div></div>`;
  S.s3.pending && (S.s3.pending.st = Object.values(a.lad).filter(Boolean).length);
  const miss = D.ladder.filter(([k]) => !a.lad[k]);
  let next;
  if (a.issues.length) next = `Fix this: say “${a.issues[0].r}”, not “${a.issues[0].w}”.`;
  else if (miss.length) next = `Add ${miss[0][1] === 'Example' ? 'an' : 'a'} ${miss[0][1].toLowerCase()}. Try: “${D.phrases[miss[0][0]][0]}”`;
  else if (a.n < 25) next = 'Say more: add one more example or detail.';
  else if (a.unclear.length) next = 'Speak a little slower in the orange parts.';
  else next = 'Great answer! Next time, try to use two office words.';
  return `<div class="coachfb"><h4>${ICON.hint} Coach feedback</h4>
    <div class="nextstep"><b>Your next step</b><span>${esc(next)}</span></div>
    <div class="fbsec"><div class="fbh">What you said <small>${a.n} words${a.wpm ? ` · ${a.wpm} words/min` : ''}</small></div><p class="said">${a.marked}</p>
      ${a.unclear.length ? `<p class="small"><span class="unc">orange</span> = the app was not sure what you said. Say it slower and clearer.</p>` : ''}
      ${a.wpm && a.wpm < 60 ? '<p class="small">Tip: keep going! Use “Well…” or “Let me think…” instead of long pauses.</p>' : a.wpm > 160 ? '<p class="small">Tip: slow down a little so people can follow you.</p>' : ''}</div>
    <div class="fbsec"><div class="fbh">Grammar and word choice</div>${a.issues.length ? `<ul class="fixes">${a.issues.slice(0, 5).map(x => `<li><s>${esc(x.w)}</s> → <b>${esc(x.r)}</b><span>${esc(x.why)}</span></li>`).join('')}</ul>
      <div class="better1"><b>Say it better:</b> ${esc(a.corrected)} <button class="ib2" data-a="tts" data-t="${esc(a.corrected)}" title="Listen">${ICON.speak}</button></div>` : '<p class="okline">✓ No common grammar mistakes found.</p>'}
      ${a.better.length ? `<div class="bw"><b>Try other words:</b>${a.better.map(b => `<span><i>${esc(b.w)}</i>${b.c > 1 ? ` ×${b.c}` : ''} → ${esc(b.alt)}</span>`).join('')}</div>` : ''}</div>
    <div class="fbsec"><div class="fbh">Answer Ladder</div><div class="ladchk">${D.ladder.map(([k, t]) => `<span class="lc ${LCOL[k]} ${a.lad[k] ? 'y' : 'n'}">${a.lad[k] ? '✓' : '✗'} ${t}</span>`).join('')}</div>
      ${miss.length ? `<p class="small">Missing: ${miss.map(([k, t]) => `<b>${t}</b> — “${esc(D.phrases[k][0])}”`).join(' · ')}</p>` : ''}</div>
    <div class="fbsec"><div class="fbh">Pronunciation</div>${a.hard.length ? `<p class="small">Words in your answer that are often hard. Listen and say them again:</p><ul class="tips">${a.hard.map(w => `<li><button class="ib2" data-a="pw" data-w="${w}">${ICON.speak}</button><b>${w}</b> — ${esc(D.ptips[w])}</li>`).join('')}</ul>` : ''}
      <p class="small">Check your sounds: open the <b>model answer</b> and press ${ICON.mic.replace('class="i"', 'class="i sm"')} on each sentence.</p></div>
    <p class="small note">Your teacher has the final word.</p></div>`;
}
function markUnclear(html, unc) { unc.forEach(u => { const e = esc(u); if (e && html.includes(e)) html = html.replace(e, `<span class="unc">${e}</span>`); }); return html; }
const REC = { active: false, mr: null, chunks: [], stream: null, an: null, ac: null, sr: null, text: '', db: null, items: [] };
function dbOpen() { return new Promise(res => { try { const q = indexedDB.open('myalm-en10', 1); q.onupgradeneeded = () => q.result.createObjectStore('takes', { keyPath: 'id' }); q.onsuccess = () => res(q.result); q.onerror = () => res(null); } catch (e) { res(null); } }); }
async function recLoad() { if (!REC.db) REC.db = await dbOpen(); if (!REC.db) return; const q = REC.db.transaction('takes').objectStore('takes').getAll(); q.onsuccess = () => { REC.items = q.result.sort((a, b) => b.id - a.id); recCount(); }; }
function recCount() { const c = $('#recCnt'); c.textContent = REC.items.length; c.classList.toggle('hide', !REC.items.length); }
function recSave(it) { REC.items.unshift(it); recCount(); if (REC.db) try { REC.db.transaction('takes', 'readwrite').objectStore('takes').put(it); } catch (e) {} }
function recDel(id) { REC.items = REC.items.filter(x => x.id != id); recCount(); drawer(); if (REC.db) try { REC.db.transaction('takes', 'readwrite').objectStore('takes').delete(+id); } catch (e) {} }
async function recStart(label, canvas, onText, onDone) {
  try { REC.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); } catch (e) { return false; }
  const types = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', 'audio/ogg'];
  const type = types.find(t => window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)) || '';
  try { REC.mr = new MediaRecorder(REC.stream, type ? { mimeType: type } : undefined); } catch (e) { REC.stream.getTracks().forEach(t => t.stop()); return false; }
  REC.chunks = []; REC.text = ''; REC.segs = []; REC.t0 = performance.now(); REC.active = true;
  REC.mr.ondataavailable = e => e.data && e.data.size && REC.chunks.push(e.data);
  REC.mr.onstop = () => {
    REC.active = false; const blob = new Blob(REC.chunks, { type: REC.mr.mimeType || type || 'audio/webm' });
    REC.stream.getTracks().forEach(t => t.stop()); cancelAnimationFrame(REC.raf); SFX.duck(false);
    const it = { id: Date.now(), label, blob, dur: (performance.now() - REC.t0) / 1000, text: REC.text, segs: REC.segs || [], ts: new Date().toLocaleString() };
    recSave(it); onDone && onDone(it);
  };
  SFX.play('rec'); SFX.duck(true); REC.mr.start();
  if (canvas) try { REC.ac = REC.ac || new (window.AudioContext || window.webkitAudioContext)(); const src = REC.ac.createMediaStreamSource(REC.stream); REC.an = REC.ac.createAnalyser(); REC.an.fftSize = 512; src.connect(REC.an);
    const x = canvas.getContext('2d'), buf = new Uint8Array(256); const drawW = () => { const w = canvas.width = canvas.clientWidth, h = canvas.height = canvas.clientHeight; REC.an.getByteFrequencyData(buf); x.clearRect(0, 0, w, h); const n = 48, bw = w / n; for (let k = 0; k < n; k++) { const v = buf[k * 2] / 255, bh = Math.max(3, v * h * .9); x.fillStyle = `hsl(${30 + v * 30},90%,${50 + v * 10}%)`; x.fillRect(k * bw + 1, (h - bh) / 2, bw - 2, bh); } REC.raf = requestAnimationFrame(drawW); }; drawW(); } catch (e) {}
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SR && onText) try { const sr = new SR(); REC.sr = sr; sr.lang = S.accent === 'UK' ? 'en-GB' : 'en-US'; sr.continuous = true; sr.interimResults = true;
    let fin = ''; REC.segs = []; sr.onresult = e => { let im = ''; for (let k = e.resultIndex; k < e.results.length; k++) { if (e.results[k].isFinal) { fin += e.results[k][0].transcript + ' '; REC.segs.push({ t: e.results[k][0].transcript, c: e.results[k][0].confidence || 0 }); } else im += e.results[k][0].transcript; } REC.text = (fin + im).trim(); onText(REC.text, false); };
    sr.onerror = () => {}; sr.onend = () => { if (REC.active) try { sr.start(); } catch (e) {} }; sr.start(); } catch (e) {}
  else if (onText) onText('', true);
  return true;
}
function recStop() { if (REC.sr) { try { REC.sr.onend = null; REC.sr.stop(); } catch (e) {} REC.sr = null; } if (REC.mr && REC.mr.state === 'recording') REC.mr.stop(); SFX.play('stop'); }
function drawer() {
  const ext = b => b.type.includes('mp4') ? 'm4a' : b.type.includes('ogg') ? 'ogg' : 'webm';
  $('#takes').innerHTML = REC.items.length ? REC.items.map(t => { const u = URL.createObjectURL(t.blob); return `<li><div class="tk">${esc(t.label)}<span>${Math.floor(t.dur / 60)}:${String(Math.round(t.dur % 60)).padStart(2, '0')}</span></div><audio controls preload="metadata" src="${u}"></audio>
    <a class="cib" href="${u}" download="English For Your 9-5 - ${esc(t.label.replace(/[^A-Za-z0-9 ]+/g, ' ').trim())}.${ext(t.blob)}" title="Download">${ICON.down}</a><button class="cib" data-a="recDel" data-id="${t.id}" title="Delete">${ICON.trash}</button></li>`; }).join('') : '<li class="em">No recordings yet.</li>';
}

// ================= events =================
const SEC = () => ({ s1: 's1', s2: 's2', s3: 's3' })[S.view] || 'g';
document.addEventListener('click', e => {
  const t = e.target.closest('[data-a]');
  if (!e.target.closest('#gpop') && !e.target.closest('.gw')) closePop();
  if (!e.target.closest('.sheetmenu') && !e.target.closest('[data-a=menu]')) $$('.sheetmenu').forEach(m => m.remove());
  if (!t) return;
  const a = t.dataset.a; SFX.init(); if (BOOST.ctx && BOOST.ctx.state === 'suspended') BOOST.ctx.resume();
  switch (a) {
    case 'go': go(t.dataset.v); break;
    case 'home': go('home'); break;
    case 'setup': if (S.view !== 'home') go('home'); setTimeout(() => $('#setupBox') && $('#setupBox').scrollIntoView({ behavior: 'smooth', block: 'center' }), 100); break;
    case 'mode': setMode(t.dataset.v); $('#setupBox').innerHTML = setupHTML(); SFX.play('snap'); break;
    case 'teamPlus': if (S.players.length < 4) { S.players.push({ n: 'Team ' + 'ABCD'[S.players.length], p: 0 }); save(); scoreBar(); $('#setupBox').innerHTML = setupHTML(); } break;
    case 'teamMinus': if (S.players.length > 2) { S.players.pop(); S.turn = 0; save(); scoreBar(); $('#setupBox').innerHTML = setupHTML(); } break;
    case 'acc': S.accent = t.dataset.v; save(); syncCtl(); toast(S.accent === 'UK' ? 'British clues' : 'American clues', 1100); break;
    case 'ar': S.ar = !S.ar; save(); syncCtl(); toast(S.ar ? 'Arabic help on' : 'Arabic help off'); break;
    case 'fx': SFX.setOn(!SFX.on); syncCtl(); toast(SFX.on ? 'Sound effects on' : 'Sound effects off'); break;
    case 'mus': SFX.setMusic(!SFX.music); syncCtl(); toast(SFX.music ? 'Music on' : 'Music off'); break;
    case 'boost': { const L = [1, 1.5, 2, 3], n = L[(L.indexOf(BOOST.lvl) + 1) % L.length]; setBoost(n); toast(n > 1 ? `Sound boost ${Math.round(n * 100)}%` : 'Sound boost off'); SFX.play('tap'); break; }
    case 'teacher': teacherBtn(); break;
    case 'pinOk': pinOk(); break;
    case 'tRep': CUR.repeat && CUR.repeat(); break;
    case 'tSkip': clearTimeout(advT); if (REC.active) recStop(); CUR.skip && CUR.skip(); break;
    case 'tPlus': award(1, SEC(), 'teacher'); break;
    case 'tMinus': award(-1, SEC(), 'teacher'); SFX.play('bad'); break;
    case 'tTurn': nextTurn(); break;
    case 'recs': drawer(); $('#drawer').classList.add('open'); break;
    case 'recsClose': $('#drawer').classList.remove('open'); break;
    case 'recDel': recDel(t.dataset.id); break;
    case 'restart': modal(`${CHR('yousif', 'worried', 'mchr')}<h3>Start again?</h3><p>All points will be cleared. Your recordings stay.</p><div class="mrow"><button class="cbtn g" data-a="mclose">Cancel</button><button class="cbtn" data-a="doRestart">Start again</button></div>`); break;
    case 'doRestart': { const m = S.mode, names = S.players.map(p => p.n), acc = S.accent, arr = S.ar, gn = S.g.names || []; S = blank(); S.g.names = gn; S.mode = m; S.accent = acc; S.ar = arr; S.players = names.map(n => ({ n, p: 0 })); save(); $$('.modal').forEach(x => x.remove()); go('home'); break; }
    case 'mclose': $$('.modal').forEach(m => m.remove()); break;
    case 'menu': { $$('.sheetmenu').forEach(m => m.remove()); const m = document.createElement('div'); m.className = 'sheetmenu';
      m.innerHTML = `<div class="row">Clue voice <div class="grp"><button data-a="acc" data-v="US">US</button><button data-a="acc" data-v="UK">UK</button></div></div>
        <div class="row">Speed <div class="grp"><button data-a="pace" data-v="slow">Slow</button><button data-a="pace" data-v="mid">Mid</button><button data-a="pace" data-v="normal">Normal</button></div></div>
        <div class="row">Volume <input type="range" id="vol2" min="0" max="1" step="0.05" value="${SFX.vol}"></div>
        <div class="row"><button class="smallbtn" data-a="boost">${ICS('boost', ICON.vol)} Boost ${Math.round(BOOST.lvl * 100)}%</button><button class="smallbtn" data-a="ar">ع Arabic ${S.ar ? 'on' : 'off'}</button></div>
        <div class="row"><button class="smallbtn" data-a="mus">${ICON.music} Music ${SFX.music ? 'on' : 'off'}</button><button class="smallbtn" data-a="fx">${ICON.fx} Effects ${SFX.on ? 'on' : 'off'}</button></div>
        <div class="row"><button class="smallbtn" data-a="teacher">${ICS('teacher', '')} Teacher mode ${TEACH ? 'on' : 'off'}</button><button class="smallbtn" data-a="restart">${ICON.restart} Start again</button></div>`;
      document.body.appendChild(m); syncCtl(); break; }
    case 'gclose': closePop(); break;
    case 'pace': { if (t.dataset.v) S.pace = t.dataset.v; else { const L = ['slow', 'mid', 'normal']; S.pace = L[(L.indexOf(S.pace) + 1) % 3]; toast('Speed: ' + PNM[S.pace], 900); } narr.defaultPlaybackRate = PACE[S.pace]; save(); syncCtl(); SFX.play('tap'); break; }
    // video
    case 'vPlay': VP.toggle(); break;
    case 'vAgain': VP.again(); break;
    case 'vBack': VP.back(); break;
    case 'vRate': VP.speed(); break;
    case 'vFull': VP.full(); break;
    // section 1
    case 'tab1': S.s1.tab = t.dataset.v; save(); if (S.view !== 's1') go('s1'); else s1View(); SFX.play('flip'); break;
    case 'set': S.s1.set = +t.dataset.i; save(); SFX.play('drawer'); s1View(); break;
    case 'obj': if (X.m === 'test') testTap(t.dataset.k); else if (X.m === 'learn') { SFX.play('tap'); wordCard(W[t.dataset.k]); } else wsay(t.dataset.k); break;
    case 'wsay': wsay(t.dataset.k); break;
    case 'wex': seq(['e_' + t.dataset.k]); break;
    case 'wmic': wordMic(t.dataset.k, t); break;
    case 'testGo': testStart(); break;
    case 'testSay': testSay(); break;
    case 'vanGo': vanGo(); break;
    case 'vanP': vanPick(t.dataset.k, t); break;
    case 'vanNext': nextTurn(); vanGo(); break;
    case 'vanS': award(1, 's1', 'sentence'); t.remove(); break;
    case 'drawGo': S.s1.dw = 1; save(); soft(); drawV(); break;
    case 'reVid': S.s1.dw = 0; soft(); drawV(); break;
    case 'col': X.col = t.dataset.c; $$('.cdot').forEach(b => b.classList.toggle('on', b === t)); break;
    case 'cUndo': if (!X.done) { X.st.pop(); cvPaint(); } break;
    case 'cClear': if (!X.done) { X.st = []; cvPaint(); SFX.play('paper'); } break;
    case 'dCheck': drawCheck(); break;
    case 'dHint': { const w = W[X.k].w; X.h = Math.min(w.length, (X.h || 0) + 1); $('#dfb').innerHTML = `<p class="hintw">${[...w].map((c, n) => c === ' ' ? '&nbsp;&nbsp;' : n < X.h ? c : '_').join(' ')}</p>`; SFX.play('tap'); break; }
    case 'dShow': drawCheck(true); break;
    case 'dNext': S.s1.di++; save(); nextTurn(); soft(); drawV(); break;
    case 'drawAgain': S.s1.di = 0; S.s1.draw = {}; S.s1.dw = 1; save(); drawV(); break;
    case 'galSave': galSave(); break;
    case 'memNext': if (X.sr) X.sr.stop(); if (S.s1.watch.n === S.s1.watch.n && !S.s1.watch.got[S.s1.watch.n].length && gotAll().length < 33 && !X.sure) { X.sure = 1; toast('Write one word first, or tap again to go on.', 2200); break; } S.s1.watch.n++; save(); nextTurn(); soft(); watchV(); break;
    case 'memMic': memMic(t); break;
    case 'memAgain': S.s1.watch = { n: 0, got: [[], [], []] }; save(); watchV(); break;
    case 'cins': { const s = $('#sent'), v = s.value, c = t.dataset.c; let p = s.selectionStart === undefined ? v.length : s.selectionStart; const cap = !v.trim(); const ins = (p && !/\s$/.test(v.slice(0, p)) ? ' ' : '') + (cap ? c[0].toUpperCase() + c.slice(1) : c) + ' '; s.value = v.slice(0, p) + ins + v.slice(p); s.focus(); s.selectionStart = s.selectionEnd = p + ins.length; ckDraw(s.value); SFX.play('snap'); break; }
    case 'sMic': sentMic(t); break;
    case 'sCheck': sentCheck(); break;
    case 'sModel': $('#sfb').innerHTML = `<div class="mdl"><button class="ib2" data-a="sHear">${ICON.speak}</button><p><small>Example. Now write your own.</small>${esc(D.build[X.i][2])}</p></div>`; seq(['bm_' + pad2(X.i)]); break;
    case 'sHear': seq(['bm_' + pad2(X.i)]); break;
    case 'sNext': S.s1.bi = (S.s1.bi + 1) % D.build.length; save(); soft(); buildV(); break;
    // section 2
    case 'talk': S.s2.i = +t.dataset.i; S.s2.step = 0; O = {}; save(); SFX.play('clock'); s2View(); break;
    case 'st2': step2(Math.min(3, +t.dataset.i)); SFX.play('flip'); break;
    case 'lnA': speakL(['A']); break;
    case 'lnB': if (!$('#bubB').classList.contains('wait')) speakL(['B']); break;
    case 'rep': reply(+t.dataset.i, t); break;
    case 'role': O.role = t.dataset.v; O.tp = 0; s2View(); SFX.play('snap'); break;
    case 'act': act(t); break;
    case 'selfOk': award(1, 's2', 'speaking'); approve(); $('#fb2').innerHTML = `<div class="actions">${nx2(S.s2.step === 1 ? 'Say more' : 'Watch the video')}</div>`; nextTurn(); break;
    case 'nat': seq([t.dataset.v + pad2(S.s2.i + 1)]); break;
    case 'idea': seq(['x' + pad2(S.s2.i + 1) + '_' + t.dataset.i]); break;
    case 'vans': vAns(+t.dataset.i, t); break;
    case 'fin2': fin2(); break;
    case 'cnt': { const ok = t.dataset.v === '15'; if (ok) { S.s2.q = '15'; save(); SFX.play('stamp'); hit(true); award(2, 's2', ''); t.classList.add('ok'); $$('.lq').forEach(b => b.disabled = true); } else { t.classList.add('bad'); t.disabled = true; SFX.play('bad'); hit(false); } $('#cfb').textContent = ok ? 'The title says 30, but there are 15 different situations.' : 'Look at the title cards in the video and count again.'; break; }
    case 'nwx': S.s2.neww.splice(+t.dataset.i, 1); save(); nwDraw(); break;
    // section 3
    case 'q3': if (REC.active) recStop(); clearInterval(tmr); S.s3.q = +t.dataset.i; save(); SFX.play('flip'); s3View(); break;
    case 'draw': draw(); break;
    case 'think': think(); break;
    case 's3rec': s3rec(); break;
    case 'live': if (REC.active) break; S.view === 'game' ? shufPanel(null) : scorePanel(null); break;
    case 'chYes': if (S.s3.pending) S.s3.pending.ch = 1; $$('.yn button').forEach(b => b.classList.toggle('on', b === t)); SFX.play('tap'); break;
    case 'chNo': if (S.s3.pending) S.s3.pending.ch = 0; $$('.yn button').forEach(b => b.classList.toggle('on', b === t)); SFX.play('tap'); break;
    case 'rate': setRate(+t.dataset.n); break;
    case 's3save': s3save(); break;
    case 'rung': S.s3.rung = t.dataset.k; save(); SFX.play('tap'); { const c = $('.coach'); if (c) c.outerHTML = coachLeft(S.s3.q); } break;
    case 'phr': { try { voice.pause(); narr.src = AU(`ph_${t.dataset.k}${t.dataset.n}.mp3`); narr.play().catch(() => {}); } catch (e) {} break; }
    case 'model': S.s3.model = S.s3.model || {}; S.s3.model[S.s3.q] = 1; save(); { const c = $('.coach'); if (c) c.outerHTML = coachLeft(S.s3.q); } SFX.play('reveal'); mPlay(0, true); break;
    case 'mAll': mPlay(0, true); break;
    case 'mPlay': mPlay(+t.dataset.n, false); break;
    case 'mSay': shadowSay(+t.dataset.n, t); break;
    case 'pw': pw(t.dataset.w); break;
    case 'tts': speakTTS(t.dataset.t); break;
    case 'selfLad': { t.classList.toggle('y'); t.textContent = (t.classList.contains('y') ? '✓ ' : '☐ ') + t.textContent.slice(2); if (S.s3.pending) { S.s3.pending.st = $$('.ladchk .lc.y').length; const sp = $('#stpts'); if (sp) sp.textContent = '+' + S.s3.pending.st; } break; }
    case 'redoQ': delete S.s3.done[S.s3.q]; save(); s3View(); break;
    // game
    case 'qSay': qSay(); break;
    case 'shuf': shuf(); break;
    case 'gThink': gThink(); break;
    case 'gnAdd': gnAdd(); break;
    case 'gnx': gnDel(+t.dataset.i); break;
    case 'gLine': seq(['tw_' + pad2(GC.t)]); break;
    case 'gyn': { const b = GP[t.dataset.k] = !GP[t.dataset.k]; t.classList.toggle('on', b); t.textContent = b ? '✓ Yes' : 'Yes'; SFX.play('tap'); break; }
    case 'dlres': { const lines = [`English For Your 9-5: results (${new Date().toLocaleDateString()})`, '', ...S.players.map(p => `${p.n}: ${p.p} points`), `Job title: ${D.titles[jobAt(total())][1]}`, '', `Your Desk: ${S.pts.s1}`, `   Word sets passed: ${S.s1.stars.filter(Boolean).length} of 4`, `   Words remembered from the video: ${gotAll().length} of 33`, `Office Day: ${S.pts.s2} (${s2N()} of 16 talks)`, `Talk Time: ${S.pts.s3} (${s3N()} of 19 questions)`, `Office Shuffle: ${S.pts.g}`, `Best streak: ${S.best}`, '', 'My new words: ' + (S.s2.neww.join(', ') || '-'), '', 'My long sentences:', ...Object.values(S.s1.built).map(x => ' - ' + x)];
      const a2 = document.createElement('a'); a2.href = URL.createObjectURL(new Blob([lines.join('\n') + '\n'], { type: 'text/plain' })); a2.download = 'English For Your 9-5 - results.txt'; document.body.appendChild(a2); a2.click(); a2.remove(); break; }
  }
}, true);
// the artist holds the button to see the secret word
const peek = on => { const b = $('#peek'); if (b) b.innerHTML = on ? `<b>${W[X.k].w}</b>` : `${ICON.lock} Artist: hold to see the word`; };
document.addEventListener('pointerdown', e => { if (e.target.closest('#peek')) { e.preventDefault(); peek(true); } });
['pointerup', 'pointercancel'].forEach(v => document.addEventListener(v, () => peek(false)));
// a list pasted from Word, Excel or WhatsApp: one name on each line
document.addEventListener('paste', e => { if (e.target.id !== 'gn') return; const x = (e.clipboardData || {}).getData && e.clipboardData.getData('text'); if (x && /[\n\t]/.test(x)) { e.preventDefault(); e.target.value = (e.target.value ? e.target.value + ', ' : '') + x.split(/[\r\n\t]+/).filter(y => y.trim()).join(', '); gnAdd(); } });
document.addEventListener('contextmenu', e => { if (e.target.closest('#peek,#cv')) e.preventDefault(); });
document.addEventListener('input', e => {
  if (e.target.id === 'sent') { ckDraw(e.target.value); return; }
  if (e.target.id === 'dw') { const w = W[X.k].w, v = e.target.value.toLowerCase(); e.target.classList.toggle('ok', !!v && w.startsWith(v)); if (v === w && X.st.length) drawCheck(); return; }
  if (e.target.id === 'vol' || e.target.id === 'vol2') { SFX.setVol(+e.target.value); if (VP.api) VP.api.vol(+e.target.value); syncCtl(); $$('#vol,#vol2').forEach(i => i.value = e.target.value); }
  if (e.target.matches('[data-pi]')) { S.players[+e.target.dataset.pi].n = e.target.value.trim() || ('Team ' + (+e.target.dataset.pi + 1)); save(); scoreBar(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closePop(); $$('.modal,.sheetmenu').forEach(m => m.remove()); $('#drawer').classList.remove('open'); } if (e.key === 'Enter' && $('#pin')) pinOk(); if (e.key === 'Enter') { const v = e.target.value && e.target.value.trim(); if (e.target.id === 'gn') { if (v) gnAdd(); } else if (e.target.id === 'dw') drawCheck(); else if (e.target.id === 'mw' && v) { v.split(/[,;]+/).forEach(x => x.trim() && memAdd(x.trim())); e.target.value = ''; } else if (e.target.id === 'nw' && v) { S.s2.neww.push(v); save(); e.target.value = ''; nwDraw(); SFX.play('snap'); } } });
window.addEventListener('pagehide', () => { save(); });

// ---------------- boot ----------------
syncCtl(); recLoad(); steps(); scoreBar(); tbar();
document.body.dataset.v = S.view; const V0 = VIEWS(); (V0[S.view] || home)();
window.__L10 = { S: () => S, X: () => X, O: () => O, analyze, VP, narr, REC, turnFb, moreFb, D };
})();
