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
const BULBY = m => IMG('char_bulby_' + m, 'sage bulby', 'Bulby');

// ---------------- state ----------------
const blank = () => ({ view: 'home', accent: 'US', pace: 'slow', ar: true, mode: 'solo', players: [{ n: 'You', p: 0 }], turn: 0, streak: 0, best: 0, heard: {},
  pts: { s1: 0, s2: 0, s3: 0, g: 0 }, round: 0, rounds: D.rounds.map(() => ({ task: 0, done: false, stars: 0, tasks: {}, heard: false, used: 0 })), review: null,
  s2: { picked: [], done: [] }, s3: { q: 0, done: {}, card: {}, sc: {} }, g: { lv: 0, top: 0 } });
let S;
try { S = Object.assign(blank(), JSON.parse(localStorage.getItem('sm18_state2') || 'null') || {}); } catch (e) { S = blank(); }
if (!S.rounds || S.rounds.length !== D.rounds.length || !S.s2 || !S.s3 || !S.g || !S.players) S = blank();
const save = () => { try { localStorage.setItem('sm18_state2', JSON.stringify(S)); } catch (e) {} };
const team = () => S.players.length > 1;
const cur = () => S.players[S.turn % S.players.length];
let qT, tmr, advT, CUR = {};

// ---------------- shell ----------------
document.body.insertAdjacentHTML('afterbegin', `
<header class="top">
  <div class="ttl"><b>Super Memory</b><span>LESSON 18 · LISTENING + SPEAKING · A2–B1</span></div>
  <div class="ctrls">
    <div class="grp" id="gAcc" title="Story voice: American or British"><button data-a="acc" data-v="US">US</button><button data-a="acc" data-v="UK">UK</button></div>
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
<footer class="credit">Main source: <b>Linguahouse.com</b>, “Super Memory” (General English, Pre-Intermediate A2–B1). Article adapted from <i>The Independent</i>, by Kashmira Gander, 25 April 2017.
  <span class="nm"><span class="a">MR. MOHAMMED YAHYA AL-MUDHAFAR</span> | <span class="b">MYALM EDUCATION</span></span></footer>
<aside class="drawer" id="drawer"><div class="dh">${ICON.list}<h3>My recordings</h3><button class="ib" data-a="recsClose" title="Close">${ICON.x}</button></div><ul id="takes"></ul></aside>`);
const voice = new Audio(), narr = new Audio(), mine = new Audio(), audio = new Audio(); narr.preload = audio.preload = 'auto';
try { audio.preservesPitch = audio.mozPreservesPitch = audio.webkitPreservesPitch = true; } catch (e) {}
// music goes quiet while any voice is playing
const PACE = { slow: .75, mid: .88, normal: 1 }, PNM = { slow: 'Slow', mid: 'Mid', normal: 'Normal' };
const anyVoice = () => [voice, narr, mine, audio].some(a => !a.paused && !a.ended);
[voice, narr, mine, audio].forEach(a => { a.addEventListener('play', () => SFX.duck(true)); ['pause', 'ended'].forEach(ev => a.addEventListener(ev, () => setTimeout(() => { if (!anyVoice() && !REC.active && !REC.sh) SFX.duck(false); }, 250))); });
$('#vol').value = SFX.vol;

// ---------------- sound boost (Web Audio gain up to 300%) ----------------
const BOOST = { lvl: +(localStorage.getItem('sm18_boost') || 1), ctx: null, gain: null };
function boostCtx() {
  if (BOOST.ctx) { if (BOOST.ctx.state === 'suspended') BOOST.ctx.resume(); return true; }
  try { const C = window.AudioContext || window.webkitAudioContext; BOOST.ctx = new C(); BOOST.gain = BOOST.ctx.createGain(); const comp = BOOST.ctx.createDynamicsCompressor(); comp.threshold.value = -6; comp.ratio.value = 6;
    BOOST.gain.connect(comp); comp.connect(BOOST.ctx.destination); BOOST.gain.gain.value = BOOST.lvl; return true; } catch (e) { return false; }
}
function route(el) { if (!el || el._bs || BOOST.lvl <= 1) return; if (!boostCtx()) return; try { el._bs = BOOST.ctx.createMediaElementSource(el); el._bs.connect(BOOST.gain); } catch (e) {} }
function routeAll() { [voice, narr, mine, audio].forEach(route); }
function setBoost(l) { BOOST.lvl = l; try { localStorage.setItem('sm18_boost', l); } catch (e) {} if (l > 1) { boostCtx(); routeAll(); } if (BOOST.gain) BOOST.gain.gain.value = l; $('#boostV').textContent = Math.round(l * 100) + '%'; $('#bBoost').classList.toggle('on', l > 1); const tb = $('#tBoost'); if (tb) tb.textContent = Math.round(l * 100) + '%'; }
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
function vo(...fs) { voQ = fs.filter(f => D.audio[f + '.mp3']); voNext(); }
function voNext() { const f = voQ.shift(); if (!f) return; try { narr.pause(); voice.pause(); voice.src = AU(f + '.mp3'); voice.currentTime = 0; voice.play().catch(() => {}); } catch (e) {} }
voice.addEventListener('ended', () => { if (voQ.length) setTimeout(voNext, 180); });
const hf = n => 'h_' + String(n).padStart(2, '0');
function hostOnce(...ns) { const q = ns.filter(n => !S.heard['h' + n]); if (!q.length) return; q.forEach(n => S.heard['h' + n] = 1); save(); setTimeout(() => { if (audio.paused && !REC.active) vo(...q.map(hf)); }, 350); }
let rk = 0;
function react(ok) { rk++; if (!audio.paused || !voice.paused) return; if (ok && rk % 3 === 0) vo('b_0' + (1 + Math.floor(Math.random() * 3))); else if (!ok && rk % 2 === 0) vo('b_0' + (4 + Math.floor(Math.random() * 2))); }
const ar = t => t ? `<span class="arl" dir="rtl">${esc(t)}</span>` : '';

// ---------------- teacher mode ----------------
let TEACH = sessionStorage.getItem('sm18_t') === '1';
function teacherBtn() {
  if (TEACH) { TEACH = false; sessionStorage.removeItem('sm18_t'); tbar(); toast('Teacher mode off'); if (S.view === 's1') tabsR(); return; }
  const pin = localStorage.getItem('sm18_pin');
  modal(`${ICS('teacher', '')}<h3>${pin ? 'Teacher PIN' : 'Set a teacher PIN'}</h3><p>${pin ? 'Enter your 4-digit PIN.' : 'Choose 4 digits. Only you can skip, repeat and change points.'}</p>
    <input class="pin" id="pin" inputmode="numeric" maxlength="4" autocomplete="off"><div class="mrow"><button class="cbtn g" data-a="mclose">Cancel</button><button class="cbtn" data-a="pinOk">OK</button></div>`);
  setTimeout(() => $('#pin') && $('#pin').focus(), 50);
}
function pinOk() {
  const v = ($('#pin').value || '').trim(), pin = localStorage.getItem('sm18_pin');
  if (!/^\d{4}$/.test(v)) { toast('Use 4 digits.'); return; }
  if (!pin) localStorage.setItem('sm18_pin', v); else if (v !== pin) { toast('Wrong PIN.'); SFX.play('bad'); $('#pin').value = ''; return; }
  TEACH = true; sessionStorage.setItem('sm18_t', '1'); $$('.modal').forEach(m => m.remove()); SFX.play('teacher'); toast('Teacher mode on: all rounds are open.'); tbar(); if (S.view === 's1') tabsR();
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

// ---------------- score / turns ----------------
const mult = () => S.streak >= 6 ? 3 : S.streak >= 3 ? 2 : 1;
function award(n, sec, why) {
  const p = cur(); let g = n;
  if (n > 0) { g = n * mult(); p.p += g; S.pts[sec] += g; }
  else if (n < 0) { const before = p.p; p.p = Math.max(0, p.p + n); S.pts[sec] = Math.max(0, S.pts[sec] - (before - p.p)); g = p.p - before; }
  save(); scoreBar(); floatPts(g, why); if (g > 0) SFX.play('coin');
  return g;
}
function hit(ok) {
  if (ok) { S.streak++; S.best = Math.max(S.best, S.streak); if (S.streak === 3 || S.streak === 6) { SFX.play('streak'); toast(`Streak! Points ×${mult()}`, 1500); if (audio.paused) vo('b_06'); } }
  else S.streak = 0;
  save(); scoreBar();
}
function nextTurn(say) { if (!team()) return; S.turn = (S.turn + 1) % S.players.length; save(); scoreBar(); const p = cur(); setTimeout(() => { if (S.view === 'end') return; toast(`${p.n} — your turn!`, 1600); SFX.play('whoosh'); if (say && audio.paused) vo(S.mode === 'groups' ? 'h_20' : 'h_19'); }, 650); }
function floatPts(g, why) {
  if (!g) return; const d = document.createElement('div'); d.className = 'pfloat ' + (g > 0 ? 'up' : 'dn');
  d.innerHTML = `${g > 0 ? '+' : ''}${g}${mult() > 1 && g > 0 ? ` <i>×${mult()}</i>` : ''}${why ? `<small>${esc(why)}</small>` : ''}`; document.body.appendChild(d); setTimeout(() => d.remove(), 1500);
}
function scoreBar() {
  const el = $('#score'); if (!el) return;
  el.className = 'scorebar' + (S.mode === 'solo' ? ' one' : '');
  el.innerHTML = `<div class="sb-in">${S.players.map((p, i) => `<span class="pl ${i === S.turn % S.players.length && team() ? 'on' : ''}">${team() ? `<b>${esc(p.n)}</b>` : `${ICON.star}`}<em>${p.p}</em>${i === S.turn % S.players.length && team() ? '<small>TURN</small>' : ''}</span>`).join('')}
    ${S.streak >= 2 ? `<span class="stk ${mult() > 1 ? 'hot' : ''}">${ICON.fire}${S.streak} in a row${mult() > 1 ? ` · ×${mult()}` : ''}</span>` : ''}
    <button class="modechip" data-a="setup">${S.mode === 'solo' ? ICON.user + 'Solo' : S.mode === 'pairs' ? ICON.users + 'Pairs' : ICON.group + 'Groups'}</button></div>`;
}
const s1Done = () => S.rounds.every(r => r.done), s2Done = () => S.s2.done.length >= 3, s3N = () => Object.keys(S.s3.done).length;
function steps() {
  const v = S.view;
  const st = (on, done, a, lab, ic) => `<button class="step ${on ? 'on' : ''} ${done ? 'done' : ''}" data-a="go" data-v="${a}"><i>${done ? ICS('check', '✓') : ic}</i>${lab}</button>`;
  $('#steps').innerHTML = st(v === 'home', false, 'home', 'Start', ICS('home', '·')) +
    `<span class="sec">1</span>` + st(v === 's1', s1Done(), 's1', 'Listen & Read', ICS('headphones', '1')) +
    `<span class="sec">2</span>` + st(v === 's2', s2Done(), 's2', 'Memory Boosters', ICS('booster', '2')) +
    `<span class="sec">3</span>` + st(v === 's3', s3N() >= 5, 's3', 'Talk Time', ICS('chat', '3')) +
    `<span class="sec">+</span>` + st(v === 'game', false, 'game', 'Memory Flash', ICS('brain', '4')) +
    st(v === 'end', false, 'end', 'Results', ICS('trophy', '5'));
  const on = $('#steps .step.on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
}
const VIEWS = () => ({ home, s1: () => roundView(S.round), s2: s2View, s3: s3View, game: gView, end: endView });
function go(v) { stopAll(); S.view = v; save(); document.body.dataset.v = v; steps(); scoreBar(); CUR = {}; VIEWS()[v](); routeAll(); scrollTo(0, 0); }
function stopAll() { stopAudio(); PL = null; hush(); narr.pause(); narr.onended = null; mine.pause(); clearInterval(tmr); clearTimeout(advT); if (REC.active) recStop(); SFX.duck(false); }

// ---------------- home ----------------
function home() {
  SFX.setAmb('lounge'); const nx = S.rounds.some(r => r.done || r.visited);
  $('#main').innerHTML = `<section class="home">
    <div class="hero h3d light" style="${BG('bg_home_3d', '')}">
      <div class="in"><span class="lvl">LESSON 18 · A2–B1</span><h1>Super Memory</h1><p>A woman who remembers every detail of her life. Listen, read, remember. Then talk about your own memory.</p>${ar('امرأة تتذكّر كل تفاصيل حياتها. استمع واقرأ وتذكّر، ثم تحدّث عن ذاكرتك.')}</div><div class="hbul">${BULBY('wave')}</div></div>
    <div class="cards four">
      ${[['s1', 'bg_s1_3d', 'Section 1', 'Listen & Read', 'Four rounds. Each one is a little harder.'], ['s2', 'bg_s2_3d', 'Section 2', 'Memory Boosters', 'Choose three tips and explain them.'], ['s3', 'bg_s3_3d', 'Section 3', 'Talk Time', '14 questions about you, with a speaking coach.'], ['game', '', 'Whole class', 'Memory Flash', 'Look, remember, and find the missing picture.']]
        .map(([v, bg, sec, t, d]) => `<button class="card pc" data-a="go" data-v="${v}"><span class="cimgw" style="${bg ? BG(bg) : ''}">${bg ? '' : IMG('obj_polaroid', 'pol')}</span><span class="ctx"><small>${sec}</small><b>${t}</b><em>${d}</em></span></button>`).join('')}
    </div>
    <div class="panel setup" id="setupBox">${setupHTML()}</div>
    <div class="src"><b>Main source:</b> Linguahouse.com, “Super Memory” — General English, General Issues, Pre-Intermediate (A2–B1). Photocopiable and licensed for use in MR. MOHAMMED YAHYA School’s lessons.<br><b>Reference:</b> article adapted from <i>The Independent</i>, by Kashmira Gander, 25 April 2017. Recorded, edited and modified by MR. MOHAMMED Y. AL-M.</div>
  </section>`;
  hostOnce(1);
}
function setupHTML() {
  const m = S.mode;
  return `<h2>How do you play today?</h2>
    <div class="modes">${[['solo', ICON.user, 'Solo', 'One student'], ['pairs', ICON.users, 'Pairs', 'Two players take turns'], ['groups', ICON.group, 'Groups', '2–4 teams take turns']].map(([k, ic, t, d]) => `<button class="mode ${m === k ? 'on' : ''}" data-a="mode" data-v="${k}">${ic}<b>${t}</b><span>${d}</span></button>`).join('')}</div>
    ${m !== 'solo' ? `<div class="names">${S.players.map((p, i) => `<label>${m === 'pairs' ? 'Player' : 'Team'} ${i + 1}<input data-pi="${i}" value="${esc(p.n)}" maxlength="16"></label>`).join('')}
      ${m === 'groups' ? `<div class="nbtn"><button class="smallbtn" data-a="teamMinus" ${S.players.length <= 2 ? 'disabled' : ''}>− team</button><button class="smallbtn" data-a="teamPlus" ${S.players.length >= 4 ? 'disabled' : ''}>+ team</button></div>` : ''}</div>
      <p class="tipline">Turns change after each answer.</p>` : ''}
    <button class="cbtn big" data-a="go" data-v="s1">${S.rounds.some(r => r.visited) ? 'Continue the lesson' : 'Start the lesson'} →</button>`;
}
function setMode(m) {
  S.mode = m;
  if (m === 'solo') S.players = [{ n: 'You', p: S.players.reduce((a, p) => a + p.p, 0) }];
  else if (m === 'pairs') S.players = [0, 1].map(i => S.players[i] && S.players.length > 1 ? S.players[i] : { n: 'Player ' + (i + 1), p: 0 });
  else S.players = [0, 1, 2].map(i => S.players[i] && S.players.length > 1 ? S.players[i] : { n: 'Team ' + 'ABCD'[i], p: 0 });
  S.turn = 0; save(); scoreBar(); tbar();
}

// ---------------- gloss ----------------
const GKEYS = Object.keys(D.gloss).map(k => [k, D.gloss[k][0]]);
function gl(text) {
  let forms = []; GKEYS.forEach(([k, fs]) => fs.forEach(f => forms.push([f, k]))); forms.sort((a, b) => b[0].length - a[0].length);
  const rx = new RegExp('\\b(' + forms.map(f => f[0].replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')).join('|') + ')\\b', 'gi');
  const map = {}; forms.forEach(([f, k]) => map[f.toLowerCase()] = k);
  return String(text).split(/(<[^>]+>)/).map(p => p.startsWith('<') ? p : p.replace(rx, m => `<button class="gw" data-g="${esc(map[m.toLowerCase()])}">${m}</button>`)).join('');
}
function gpop(btn) {
  const k = btn.dataset.g, g = D.gloss[k]; if (!g) return; closePop();
  const p = document.createElement('div'); p.id = 'gpop';
  p.innerHTML = `<button class="x" data-a="gclose">${ICON.x}</button><div class="gh"><b>${esc(k)}</b><i>${g[1]}</i></div><p>${g[2][0].toUpperCase() + g[2].slice(1)}.</p>${S.ar ? `<p class="arl" dir="rtl">${esc(g[3])}</p>` : ''}<button class="smallbtn" data-a="gsay" data-g="${esc(k)}">${ICON.speak} Listen</button>`;
  document.body.appendChild(p);
  if (innerWidth > 640) { const r = btn.getBoundingClientRect(); p.style.left = Math.max(8, Math.min(innerWidth - 318, r.left + r.width / 2 - 155)) + 'px'; const top = r.bottom + 8; p.style.top = (top + p.offsetHeight > innerHeight - 8 ? r.top - p.offsetHeight - 8 : top) + 'px'; }
  if (PL && PL.state === 'playing') { audio.pause(); PL.state = 'paused'; playIcon(); }
  say(k); SFX.play('tap');
}
const closePop = () => { const p = $('#gpop'); if (p) p.remove(); };
function say(k) { hush(); const f = 'g_' + k.replace(/[^a-z0-9]+/gi, '_').toLowerCase().replace(/^_|_$/g, '') + '_' + S.accent + '.mp3'; if (!D.audio[f]) { speakTTS(k); return; } try { voice.pause(); voice.src = AU(f); voice.currentTime = 0; voice.play().catch(() => {}); } catch (e) {} }
