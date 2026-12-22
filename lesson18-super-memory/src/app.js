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

// ================= SECTION 1 · LISTEN & READ =================
let PL = null, sceneKey = '', bgFront = 'bgA';
const R = () => D.rounds[S.round], RS = () => S.rounds[S.round];
const unlocked = i => TEACH || i === 0 || S.rounds[i - 1].done;
const RICO = ['highlight', 'blur', 'spotlight', 'hidden'];
const TICO = { catch: 'catch', match: 'match', mcq: 'ear', type: 'number', tf: 'magnifier', memphrase: 'brain', findword: 'magnifier', phrasal: 'phrasal', chain: 'chain', forms: 'forms' };
function tabsR() {
  const el = $('#rtabs'); if (!el) return;
  el.innerHTML = D.rounds.map((r, i) => { const s = S.rounds[i], op = unlocked(i); return `<button class="${i === S.round ? 'on' : ''} ${s.done ? 'done' : ''} ${op ? '' : 'lk'}" data-a="round" data-i="${i}" title="${esc(r.title)}">${op ? ICS(RICO[i], i + 1) : ICON.lock}<span><small>${r.name}</small>${r.title}</span>${s.done ? `<em>${ICS('star', '')}${s.stars}</em>` : ''}</button>`; }).join('');
}
function roundView(i) {
  if (!unlocked(i)) { toast('Finish the round before it first.'); SFX.play('warn'); return; }
  stopAll(); S.view = 's1'; document.body.dataset.v = 's1'; if (!S.rounds[i].visited) S.pace = D.rounds[i].pace; S.round = i; RS().visited = true; save(); steps(); scoreBar(); sceneKey = ''; bgFront = 'bgA'; SFX.setAmb('memory');
  const r = R(), sents = []; r.paras.forEach(pid => D.paras[pid].sents.forEach((s, si) => sents.push({ pid, si, id: pid + '.' + si })));
  PL = { sents, cur: 0, state: 'stopped', stopAt: null, onEnd: null, picking: null };
  $('#main').innerHTML = `<section class="rl" id="rl">
    <div class="rtabs" id="rtabs"></div>
    <div class="panel left">
      <div class="scene" id="scene"><div class="bgl" id="bgA"></div><div class="bgl" id="bgB" style="opacity:0"></div><img class="chr" id="chr" alt=""><div class="props" id="props"></div><span class="tag" id="stag"></span></div>
      <div class="dock">
        <button class="pbtn" data-a="play" id="bPlay" title="Play / Pause">${ICON.play}</button>
        <button class="sbtn" data-a="again" id="bAgain" title="Hear this sentence again">${ICON.replay}</button>
        <div class="bar"><div class="segs" id="segs">${sents.map((s, k) => `<i data-a="seg" data-k="${k}" title="Sentence ${k + 1}"><b></b></i>`).join('')}</div>
          <div class="binfo"><span id="sInfo"></span><span class="lis" id="lis"></span></div></div>
        <button class="paceb" data-a="pace" title="Speed"></button>
        <button class="sbtn rec" data-a="shadow" id="bShadow" title="Say this sentence after the speaker">${ICON.mic}</button>
      </div><div class="shadowbox hide" id="shadowBox"></div>
      <div class="textwrap" id="textwrap"></div>
    </div>
    <div class="panel right" id="task"></div>
  </section>`;
  syncCtl(); tabsR(); listens(); renderText(); setScene(0); fitLayout(); renderTask();
  CUR = { repeat: s1Repeat, skip: s1Skip };
  const q = i === 0 ? [2, 3] : [3 + i]; if (!RS().done) hostOnce(...q, D.taskvo[curTask().type]);
}
// the story text and the task always share one screen
function fitLayout() {
  const el = $('#rl'); if (!el) return; const top = Math.round(el.getBoundingClientRect().top + scrollY);
  el.style.setProperty('--chrome', top + 'px');
  const r = R(), t = RS().done ? null : curTask(), open = textOpen();
  el.classList.toggle('notext', !open); el.dataset.t = t ? t.type : 'end'; el.dataset.need = !t ? 'task' : t.type === 'catch' ? 'text' : ['mcq', 'type', 'tf'].includes(t.type) ? 'even' : 'task';
}
addEventListener('resize', () => fitLayout());
const free = () => TEACH || R().listens < 0;
const listensLeft = () => R().listens < 0 ? Infinity : Math.max(0, R().listens - RS().used);
function listens() {
  const r = R(), el = $('#lis'); if (!el) return;
  if (r.listens < 0) el.innerHTML = 'Listen freely';
  else el.innerHTML = `<span class="dk">Listens left </span><span class="dots" title="Listens left">${Array.from({ length: r.listens }, (_, k) => `<i class="${k < listensLeft() ? '' : 'u'}"></i>`).join('')}</span>`;
}
function useListen() {
  if (free()) return true;
  if (listensLeft() <= 0) { toast('No listens left. Ask your teacher for one more.'); SFX.play('warn'); return false; }
  RS().used++; save(); listens();
  if (listensLeft() === 1) setTimeout(() => toast('One listen left. Focus!'), 300);
  return true;
}
function textOpen() { const r = R(), rs = RS(); if (rs.done || r.mode === 'full' || r.mode === 'blur') return true; if (r.mode === 'focus') return !!rs.heard || (listensLeft() <= 0 && (!PL || PL.state === 'stopped')); return false; }
function renderText() {
  const r = R(), w = $('#textwrap'); if (!w) return;
  if (!textOpen()) {
    w.innerHTML = r.mode === 'focus' ? `<div class="focus" id="focus"><div class="line" id="fline"><span class="lockl">${ICS('spotlight', ICON.lock)}<span><b>Press play.</b> You see one sentence at a time. The full text opens after one complete listen.</span></span></div></div>`
      : `<div class="lockl big">${ICS('hidden', ICON.lock)}<span><b>The text is hidden.</b> Listen and see the story in your mind.</span></div>`;
    fitLayout(); return;
  }
  const facts = r.mode === 'blur' && !RS().done ? RS().tasks.facts || {} : null;
  w.innerHTML = `<div class="text" id="text">${r.paras.map(pid => `<p data-p="${pid}" class="${pid === 'p00' ? 'ttlp' : ''}">${pid === 'p00' ? '' : `<span class="pn">${+pid.slice(1)}</span>`}${D.paras[pid].sents.map((s, si) => `<span class="s" data-sid="${pid}.${si}">${s.html}</span>`).join(' ')}</p>`).join('')}</div>`;
  $$('#text .fact').forEach(f => { if (!facts) f.classList.add('plain'); else if (facts[f.dataset.f]) f.classList.add('open'); });
  markTargets(); fitLayout(); hilite();
}
function markTargets() {
  const t = curTask(); if (!t || t.type !== 'catch' || RS().done) return;
  const st = taskState(), forms = {}; t.words.forEach(w => (D.gloss[w] ? D.gloss[w][0] : [w]).forEach(f => forms[f.toLowerCase()] = w));
  $$('#text .w').forEach(el => { const k = forms[el.textContent.toLowerCase().replace(/[^a-z-]/g, '')]; if (k) { el.classList.add('tgt'); el.dataset.t = k; if (st.got && st.got[k]) el.classList.add('got'); } });
}
function setScene(k) {
  const s = PL.sents[k]; if (!s) return; const sc = D.paras[s.pid].scene, key = s.pid; if (key === sceneKey) return; sceneKey = key;
  const [bg, chr, props] = sc, back = bgFront === 'bgA' ? 'bgB' : 'bgA', b = $('#' + back), f = $('#' + bgFront); if (!b) return;
  b.style.backgroundImage = `url('${A(bg)}')`; b.style.opacity = 1; f.style.opacity = 0; bgFront = back;
  const c = $('#chr'); c.style.opacity = 0; setTimeout(() => { c.src = A(chr); c.style.opacity = 1; }, 200);
  $('#props').innerHTML = (R().mode === 'hidden' && !RS().done ? props.filter(p => p.startsWith('char_')) : props).map(p => `<img src="${A(p)}" class="${p.startsWith('char_') ? 'ch' : ''}" alt="">`).join('');
  $('#stag').textContent = s.pid === 'p00' ? 'Title' : 'Paragraph ' + (+s.pid.slice(1));
}
// ---- story player
const al = pid => D.paras[pid].al[S.accent];
const sentSpan = k => { const s = PL.sents[k]; return al(s.pid).sents[s.si]; };
function loadPara(pid) { const src = AU(pid + '_' + S.accent + '.mp3'); if (audio.dataset.src !== src) { audio.src = src; audio.dataset.src = src; } audio.playbackRate = PACE[S.pace]; }
let playTok = 0;
function startAt(k, one) {
  hush(); narr.pause(); PL.cur = k; const s = PL.sents[k], tok = ++playTok; loadPara(s.pid); if (BOOST.lvl > 1) route(audio);
  const t0 = Math.max(0, sentSpan(k)[0] - .05), seek = () => { if (tok === playTok) try { audio.currentTime = t0; } catch (e) {} };
  if (audio.readyState >= 1) seek(); else audio.addEventListener('loadedmetadata', seek, { once: true });
  PL.state = 'playing'; PL.stopAt = one ? k : null; setScene(k); hilite(); playIcon();
  audio.play().catch(e => { if (tok === playTok && PL && e.name !== 'AbortError') { PL.state = 'stopped'; playIcon(); } });
}
function playIcon() { const b = $('#bPlay'); if (b) b.innerHTML = PL && PL.state === 'playing' ? ICON.pause : ICON.play; if (b && !bulT) setBulby(PL && PL.state === 'playing' ? 'listen' : 'think'); }
function stopAudio() { playTok++; audio.pause(); if (PL) { PL.state = 'stopped'; PL.stopAt = null; PL.onEnd = null; } playIcon(); }
function togglePlay() {
  SFX.init(); if (!PL) return; if (REC.active) { toast('Stop the recording first.'); return; }
  if (PL.state === 'playing') { audio.pause(); PL.state = 'paused'; playIcon(); return; }
  if (PL.state === 'paused') { hush(); PL.state = 'playing'; playIcon(); audio.play().catch(() => {}); return; }
  if (!useListen()) return;
  if (PL.endedAll) PL.cur = 0; PL.endedAll = false; startAt(PL.cur, false);
}
function again() { SFX.init(); if (!PL || REC.active || !useListen()) return; startAt(PL.cur, true); }
function s1Repeat() { if (!PL) return; SFX.play('repeat'); if (REC.active) recStop(); startAt(PL.cur, true); }
audio.addEventListener('timeupdate', tick);
['loadedmetadata', 'play'].forEach(ev => audio.addEventListener(ev, () => { audio.playbackRate = PACE[S.pace]; }));
audio.addEventListener('ended', () => { if (PL && PL.state === 'playing') nextPara(); });
function nextPara() {
  if (PL.stopAt !== null) { done1(); return; }
  const s = PL.sents[PL.cur]; let k = PL.cur; while (k < PL.sents.length && PL.sents[k].pid === s.pid) k++;
  if (k < PL.sents.length) { catchTurn(); startAt(k, false); } else finishedAll();
}
function done1() { audio.pause(); PL.state = 'stopped'; PL.stopAt = null; playIcon(); if (R().mode === 'focus' && textOpen() && !$('#text')) renderText(); const f = PL.onEnd; PL.onEnd = null; f && f(); }
function finishedAll() {
  audio.pause(); PL.state = 'stopped'; PL.endedAll = true; playIcon(); $$('#segs i').forEach(i => i.classList.add('done'));
  if (!RS().heard) { RS().heard = true; save(); if (R().mode === 'focus') { renderText(); toast('The full text is open now.'); SFX.play('reveal'); const t = curTask(); if (t && t.type === 'tf') renderTask(); } }
  const b = $('#catchFin'); if (b) b.disabled = false;
}
// in Word Catch the turn changes with every sentence
function catchTurn() { const t = curTask(); if (team() && t && t.type === 'catch' && !RS().done && !taskState().complete) { S.turn = (S.turn + 1) % S.players.length; save(); scoreBar(); } }
function tick() {
  if (!PL || PL.state !== 'playing') return;
  const s = PL.sents[PL.cur], ct = audio.currentTime, X = al(s.pid); let k = PL.cur;
  while (k + 1 < PL.sents.length && PL.sents[k + 1].pid === s.pid && ct >= X.sents[PL.sents[k + 1].si][0] - .02) k++;
  if (PL.stopAt !== null && (k !== PL.stopAt || ct >= X.sents[s.si][1] + .25)) { done1(); return; }
  if (k !== PL.cur) { PL.cur = k; setScene(k); catchTurn(); }
  hilite(ct);
}
function hilite(ct) {
  if (!PL) return; const s = PL.sents[PL.cur]; if (!s) return;
  $$('#segs i').forEach((el, k) => { el.classList.toggle('done', k < PL.cur || !!PL.endedAll); const b = el.firstChild; if (k === PL.cur && ct !== undefined) { const sp = sentSpan(k); b.style.width = Math.min(100, Math.max(0, (ct - sp[0]) / (sp[1] - sp[0]) * 100)) + '%'; } else b.style.width = ''; });
  const info = $('#sInfo'); if (info) info.innerHTML = `<span class="dk">Sentence </span>${PL.cur + 1}<span class="dk"> of </span><span class="ph1">/</span>${PL.sents.length}`;
  const sid = s.pid + '.' + s.si, tx = $('#text');
  if (tx) {
    $$('.s.cur', tx).forEach(e => { if (e.dataset.sid !== sid) e.classList.remove('cur'); });
    const se = $(`.s[data-sid="${sid}"]`, tx);
    if (se && !se.classList.contains('cur')) { se.classList.add('cur'); if (PL.state === 'playing') { const a = se.getBoundingClientRect(), b = tx.getBoundingClientRect(); tx.scrollTo({ top: tx.scrollTop + a.top - b.top - 14, behavior: 'smooth' }); } }
    if (ct !== undefined) {
      const W = al(s.pid).words; let wi = -1; for (let i = 0; i < W.length; i++) if (ct >= W[i].t0 - .03 && ct < W[i].t1 + .08) { wi = i; break; }
      $$('.w.lit', tx).forEach(e => e.classList.remove('lit'));
      if (wi >= 0) { const we = $(`p[data-p="${s.pid}"] .w[data-w="${wi}"]`, tx); if (we) we.classList.add('lit'); }
    }
  }
  const f = $('#fline');
  if (f && !textOpen() && PL.state !== 'stopped' && f.dataset.k != PL.cur) { f.dataset.k = PL.cur; f.innerHTML = D.paras[s.pid].sents[s.si].html; $$('.fact', f).forEach(x => x.classList.add('plain')); f.style.animation = 'none'; void f.offsetWidth; f.style.animation = ''; }
}
function segJump(k) { SFX.init(); if (!PL || REC.active) return; if (PL.state !== 'playing' && !useListen()) return; PL.endedAll = false; startAt(+k, false); }
function playSentence(id, cb) { const k = PL.sents.findIndex(s => s.id === id); if (k < 0) return; startAt(k, true); PL.onEnd = cb || null; }
// ---- say it after the speaker
async function shadow() {
  SFX.init(); const box = $('#shadowBox'), b = $('#bShadow'); if (REC.active) { recStop(); return; }
  stopAudio(); hush(); box.classList.remove('hide'); box.innerHTML = `<b class="rl1">Recording…</b><span>Say the sentence. Tap the mic again to stop.</span>`; b.classList.add('on');
  const ok = await recStart(`${R().name} · sentence ${PL.cur + 1}`, null, null, it => { b.classList.remove('on'); box.innerHTML = `<b>You:</b><audio controls src="${URL.createObjectURL(it.blob)}"></audio><button class="smallbtn" data-a="shOrig">${ICON.replay} Speaker</button><button class="ib2" data-a="shX" title="Close">${ICON.x}</button>`; });
  if (!ok) { b.classList.remove('on'); box.innerHTML = `<span>Allow the microphone in your browser and try again.</span><button class="ib2" data-a="shX">${ICON.x}</button>`; }
}

// ---- tasks
const curTask = () => R().tasks[RS().task];
function taskState() { const rs = RS(), k = R().id + '_' + rs.task; return rs.tasks[k] = rs.tasks[k] || {}; }
let bulT = 0;
function setBulby(m) { const el = $('#sage'); if (!el) return; el.innerHTML = BULBY(m); if (m === 'cheer' || m === 'oops') { clearTimeout(bulT); bulT = setTimeout(() => { bulT = 0; setBulby(PL && PL.state === 'playing' ? 'listen' : 'think'); }, 1500); } }
function fb(ok, msg) { const f = $('#fb'); if (!f) return; f.className = 'fb ' + (ok ? 'ok' : 'bad'); f.textContent = msg; setBulby(ok ? 'cheer' : 'oops'); SFX.play(ok ? 'ok' : 'bad'); react(ok); }
// one answer: points + streak + next player
function mark(ok, pts, why, turn = true) { hit(ok); if (ok && pts) award(pts, 's1', why); if (turn) nextTurn(); }
const num = i => `<span class="qn">${i + 1}</span>`;
function renderTask() {
  const r = R(), rs = RS(), el = $('#task'); if (!el) return; if (rs.done) { roundEnd(); return; }
  const t = curTask(), st = taskState();
  el.innerHTML = `<div class="thead"><div class="sg" id="sage">${BULBY('think')}</div><div class="tt"><div class="tn">Task ${rs.task + 1} of ${r.tasks.length}</div><h3>${ICS(TICO[t.type], '')}${t.title}</h3><p class="ins">${t.ins}</p></div>
      <button class="ib2 hearb" data-a="insv" title="Hear the instruction">${ICON.speak}</button></div>
    <div class="tbody" id="tb"></div>
    <div class="tfoot"><span class="fb" id="fb"></span><span class="score" id="tscore"></span><button class="cbtn hide" id="bNext" data-a="nextTask">${rs.task + 1 < r.tasks.length ? 'Next task →' : 'Finish round →'}</button></div>`;
  TASK[t.type].render(t, st, $('#tb')); if (st.complete) { showNext(); $('#tscore').textContent = Math.round(st.score * 100) + '%'; } fitLayout();
}
function showNext() { const b = $('#bNext'); if (b) b.classList.remove('hide'); }
function complete(st, score) { if (st.complete) return; st.complete = true; st.score = score; save(); showNext(); $('#tscore').textContent = Math.round(score * 100) + '%'; SFX.play('brain'); }
function nextTask() {
  const r = R(), rs = RS(); stopAudio(); PL.picking = null;
  if (rs.task + 1 < r.tasks.length) { rs.task++; save(); SFX.play('flip'); renderTask(); renderText(); $('#tb').scrollTop = 0; hostOnce(D.taskvo[curTask().type]); return; }
  const sc = r.tasks.map((_, k) => (rs.tasks[r.id + '_' + k] || {}).score || 0), avg = sc.reduce((a, b) => a + b, 0) / sc.length;
  rs.done = true; rs.stars = avg >= .85 ? 3 : avg >= .6 ? 2 : 1; rs.avg = avg;
  if (r.id === 'r4') { const add = n => { const x = new Date(); x.setDate(x.getDate() + n); return x.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); }; S.review = [add(1), add(3), add(15)]; }
  save(); SFX.play('power'); setTimeout(() => SFX.play('medal'), 1200); steps(); tabsR(); renderText(); setScene(PL.cur); roundEnd();
}
const planHTML = () => S.review ? `<p class="small"><b>Spaced repetition:</b> listen to this story again on these days.</p><div class="plan">${S.review.map((d, i) => `<div><b>Day ${[1, 3, 15][i]}</b>${d}</div>`).join('')}</div>` : '';
const MED = n => ['bronze', 'silver', 'gold'][n - 1];
function roundEnd() {
  const r = R(), rs = RS(), nxt = S.round + 1 < D.rounds.length;
  $('#task').innerHTML = `<div class="tbody endc">${IMG('obj_medal_' + MED(rs.stars), 'medl')}<h3>${['Good start!', 'Well done!', 'Excellent memory!'][rs.stars - 1]}</h3><p>${r.title}: <b>${Math.round((rs.avg || 0) * 100)}%</b></p>
     ${r.id === 'r4' ? planHTML() : ''}${r.mode === 'hidden' ? '<p class="small">The text is open now. Read it and check your memory.</p>' : ''}
     <div class="actions">${nxt ? `<button class="cbtn t" data-a="round" data-i="${S.round + 1}">Next: ${D.rounds[S.round + 1].title} →</button>` : `<button class="cbtn t" data-a="go" data-v="s2">Memory Boosters →</button>`}<button class="cbtn g" data-a="redo">Play again</button></div></div>`;
  fitLayout();
}
function redo() { const i = S.round; S.rounds[i] = { task: 0, done: false, stars: 0, tasks: {}, heard: false, used: 0, visited: true }; save(); steps(); roundView(i); }
// teacher: next question, answered or not
function s1Skip() {
  SFX.play('skip'); const rs = RS();
  if (rs.done) { S.round + 1 < D.rounds.length ? roundView(S.round + 1) : go('s2'); return; }
  const t = curTask(), st = taskState(); if (st.complete) { nextTask(); return; }
  stopAudio(); TASK[t.type].skip(t, st); save(); if (st.complete) toast('Task finished. Press Skip again for the next task.', 2200);
}

const TASK = {};
const avgOf = (o, n) => Object.values(o).reduce((a, b) => a + b, 0) / n;
const seq = n => Array.from({ length: n }, (_, k) => k);
// --- Word Catch
TASK.catch = {
  render(t, st, el) { st.got = st.got || {};
    el.innerHTML = `<div class="chips cw" id="cw">${t.words.map(w => `<span class="chip ${st.got[w] ? 'got' : ''}" data-w="${w}">${w}</span>`).join('')}</div><div class="catchrow"><span class="small">${team() ? 'The turn changes with every sentence.' : 'Fast catch = more points.'}</span><button class="smallbtn" id="catchFin" data-a="catchFin" ${PL.endedAll || st.complete ? '' : 'disabled'}>I’m done</button></div>`; this.upd(st, t); },
  upd(st, t) { const n = Object.keys(st.got).length; $('#tscore').textContent = `${n} of ${t.words.length}`; if (n === t.words.length && !st.complete) { complete(st, 1); fb(true, 'You caught every word!'); } },
  tap(el) {
    const t = curTask(), st = taskState(), k = el.dataset.t; if (st.got[k]) return;
    if (PL.state !== 'playing') { toast('Press play first. Tap the word when you hear it.'); return; }
    const pid = el.closest('p').dataset.p, W = al(pid).words[+el.dataset.w], s = PL.sents[PL.cur], ct = audio.currentTime, here = s.pid === pid && W;
    if (here && ct >= W.t0 - .35 && ct <= W.t1 + 3) { st.got[k] = 1; const late = ct - W.t1; hit(true); award(late < 1 ? 2 : 1, 's1', late < 1 ? 'fast!' : 'caught'); save(); SFX.play('catch'); $$(`#text .tgt[data-t="${k}"]`).forEach(e => e.classList.add('got')); const c = $(`#cw [data-w="${k}"]`); if (c) c.classList.add('got'); setBulby('cheer'); this.upd(st, t); }
    else { el.classList.remove('miss'); void el.offsetWidth; el.classList.add('miss'); hit(false); SFX.play('wrongtap'); toast(here && ct < W.t0 ? 'Not yet. Wait until you hear it.' : 'Too late. Catch it next time.', 1300); }
  },
  fin() { const t = curTask(), st = taskState(); if (st.complete) return; const n = Object.keys(st.got).length; complete(st, n / t.words.length); fb(n > 0, n ? `You caught ${n} of ${t.words.length} words.` : 'Try to catch some words next time.'); },
  skip() { this.fin(); }
};
// --- Matching
function matchRender(t, st, el, img) {
  st.ok = st.ok || []; st.err = st.err || 0; st.order = st.order || shuffle(seq(t.pairs.length)); st.sel = null;
  el.innerHTML = `<div class="mgrid"><div class="mcol" id="mL">${t.pairs.map((p, i) => `<button class="mi ${st.ok.includes(i) ? 'ok' : ''}" data-a="mL" data-i="${i}">${img ? `<img src="${A(p[2])}" alt="">` : ''}<b>${p[0]}</b></button>`).join('')}</div>
    <div class="mcol" id="mR">${st.order.map(i => `<button class="mi ${st.ok.includes(i) ? 'ok' : ''}" data-a="mR" data-i="${i}">${t.pairs[i][1]}</button>`).join('')}</div></div>`;
}
function matchOk(i) { const t = curTask(), st = taskState(); st.ok.push(i); $$(`#tb .mi[data-i="${i}"]`).forEach(b => { b.classList.remove('sel'); b.classList.add('ok'); }); st.sel = null; save(); if (st.ok.length === t.pairs.length) complete(st, Math.max(0, 1 - st.err / (t.pairs.length * 2))); }
function matchClick(side, i) {
  const st = taskState(); i = +i; if (st.ok.includes(i)) return; const other = side === 'L' ? 'R' : 'L';
  if (!st.sel || st.sel[0] === side) { st.sel = [side, i]; $$('#tb .mi').forEach(b => b.classList.toggle('sel', b.dataset.a === 'm' + side && +b.dataset.i === i)); SFX.play('tap'); return; }
  if (st.sel[1] === i) { SFX.play('match'); fb(true, 'Correct!'); mark(true, 1, 'match'); matchOk(i); }
  else { st.err++; const b = $(`#m${side} [data-i="${i}"]`); b.classList.remove('bad'); void b.offsetWidth; b.classList.add('bad'); fb(false, 'Not this one. Try again.'); mark(false, 0, '', false); save(); }
}
const matchSkip = (t, st) => matchOk(seq(t.pairs.length).find(i => !st.ok.includes(i)));
TASK.match = { render: (t, st, el) => matchRender(t, st, el, true), skip: matchSkip };
TASK.phrasal = { render: (t, st, el) => matchRender(t, st, el, false), skip: matchSkip };
// --- Multiple choice (opens the blurred facts)
function openFact(f) { const st = RS(); st.tasks.facts = st.tasks.facts || {}; if (st.tasks.facts[f]) return; st.tasks.facts[f] = 1; save(); const L = $$(`#text .fact[data-f="${f}"]`); L.forEach(e => e.classList.add('open')); const tx = $('#text'); if (L[0] && tx && audio.paused) { const a = L[0].getBoundingClientRect(), b = tx.getBoundingClientRect(); tx.scrollTo({ top: tx.scrollTop + a.top - b.top - b.height / 3, behavior: 'smooth' }); } setTimeout(() => SFX.play('fact'), 350); }
TASK.mcq = {
  render(t, st, el) { st.a = st.a || {}; st.tries = st.tries || {}; st.x = st.x || {};
    el.innerHTML = t.items.map((q, i) => { const d = st.a[i] !== undefined; return `<div class="q ${d ? 'dn' : ''}">${num(i)}<div class="qm"><p class="qt">${gl(q[0])}</p><div class="mopts">${q[1].map((o, j) => `<button class="mo ${d && j === q[2] ? 'ok' : ''} ${(st.x[i] || []).includes(j) ? 'bad' : ''}" data-a="mcq" data-i="${i}" data-j="${j}" ${d || (st.x[i] || []).includes(j) ? 'disabled' : ''}>${o}</button>`).join('')}</div></div></div>`; }).join(''); },
  fin(i, v) { const t = curTask(), st = taskState(); st.a[i] = v; openFact(t.items[i][3]); this.render(t, st, $('#tb')); if (Object.keys(st.a).length === t.items.length) complete(st, avgOf(st.a, t.items.length)); save(); },
  pick(i, j) { const t = curTask(), st = taskState(), q = t.items[i = +i]; j = +j; if (st.a[i] !== undefined) return;
    if (j === q[2]) { const first = !st.tries[i]; fb(true, 'Correct! Look: the fact is open in the text.'); mark(true, first ? 2 : 1, 'fact found'); this.fin(i, first ? 1 : .5); }
    else { st.tries[i] = (st.tries[i] || 0) + 1; (st.x[i] = st.x[i] || []).push(j); if (st.tries[i] >= 2) { fb(false, `The answer is: ${q[1][q[2]]}.`); mark(false); this.fin(i, 0); } else { fb(false, 'Not this one. Listen again and try once more.'); mark(false, 0, '', false); this.render(t, st, $('#tb')); save(); } } },
  skip(t, st) { this.fin(seq(t.items.length).find(i => st.a[i] === undefined), 0); }
};
// --- Number Catcher
const disp = q => q[1][0].replace(/^[a-z]/, c => c.toUpperCase());
TASK.type = {
  render(t, st, el) { st.a = st.a || {}; st.tries = st.tries || {}; st.v = st.v || {};
    el.innerHTML = t.items.map((q, i) => { const [a, b] = q[0].split('___'), d = st.a[i] !== undefined; return `<div class="gapl">${num(i)}<span>${a}<input id="ty${i}" data-i="${i}" class="tyin ${d ? (st.a[i] ? 'ok' : 'shown') : st.tries[i] ? 'bad' : ''}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(d ? disp(q) : st.v[i] || '')}" ${d ? 'disabled' : ''}>${b}</span>${d ? '' : `<button class="smallbtn" data-a="typeCheck" data-i="${i}">Check</button>`}</div>`; }).join(''); },
  fin(i, v) { const t = curTask(), st = taskState(); st.a[i] = v; openFact(t.items[i][2]); this.keep(st); this.render(t, st, $('#tb')); if (Object.keys(st.a).length === t.items.length) complete(st, avgOf(st.a, t.items.length)); save(); },
  keep(st) { $$('.tyin').forEach(x => { if (!x.disabled) st.v[x.dataset.i] = x.value; }); },
  check(i) { const t = curTask(), st = taskState(), q = t.items[i = +i], v = norm($('#ty' + i).value); if (st.a[i] !== undefined) return; if (!v) { toast('Write your answer first.'); return; } SFX.play('number');
    if (q[1].includes(v)) { const first = !st.tries[i]; fb(true, 'Correct!'); mark(true, first ? 2 : 1, 'number'); this.fin(i, first ? 1 : .5); }
    else { st.tries[i] = (st.tries[i] || 0) + 1; if (st.tries[i] >= 2) { fb(false, `The answer is ${disp(q)}.`); mark(false); this.fin(i, 0); } else { fb(false, 'Not right. Listen again and try once more.'); mark(false, 0, '', false); this.keep(st); this.render(t, st, $('#tb')); save(); } } },
  skip(t, st) { this.fin(seq(t.items.length).find(i => st.a[i] === undefined), 0); }
};
// --- True / False, then prove it in the text
TASK.tf = {
  render(t, st, el) { st.a = st.a || {}; st.p = st.p || {}; st.tries = st.tries || {}; const need = seq(t.items.length).find(i => st.a[i] !== undefined && !st.p[i]);
    PL.picking = need !== undefined && textOpen() ? need : null; const tx = $('#text'); if (tx) tx.classList.toggle('pick', PL.picking !== null);
    el.innerHTML = t.items.map((q, i) => { const d = st.a[i] !== undefined; return `<div class="q ${st.p[i] ? 'dn' : ''}">${num(i)}<div class="qm"><p class="qt">${gl(q[0])}</p>
      ${st.p[i] ? `<p class="ansl">${q[1] ? 'True' : 'False'}. ${q[3]}</p>` : `<div class="tf"><button data-a="tf" data-i="${i}" data-v="1" class="${d && q[1] ? 'ok' : ''}" ${d ? 'disabled' : ''}>True</button><button data-a="tf" data-i="${i}" data-v="0" class="${d && !q[1] ? 'ok' : ''}" ${d ? 'disabled' : ''}>False</button></div>
      ${d ? (textOpen() ? `<p class="prove ${i === need ? 'now' : ''}">${i === need ? 'Now tap the sentence in the text that proves it.' : 'Then prove this one.'}</p>` : '<p class="prove">Listen to the whole story once. The text opens, then you prove it.</p>') : ''}`}</div></div>`; }).join(''); },
  pick(i, v) { const t = curTask(), st = taskState(), q = t.items[i = +i]; if (st.a[i] !== undefined) return; const ok = (v === '1') === q[1];
    if (ok) { st.a[i] = st.tries[i] ? .5 : 1; fb(true, 'Correct! Now find the proof.'); mark(true, st.tries[i] ? 1 : 2, 'true or false', false); }
    else { st.tries[i] = 1; st.a[i] = 0; fb(false, `It is ${q[1] ? 'True' : 'False'}. Find the proof in the text.`); mark(false, 0, '', false); }
    save(); this.render(t, st, $('#tb')); },
  prove(sid) { const t = curTask(), st = taskState(), i = PL.picking; if (i === null || i === undefined) return; const q = t.items[i], el = $(`#text .s[data-sid="${sid}"]`);
    if (sid === q[2]) { st.p[i] = 1; el.classList.add('proof'); setTimeout(() => el.classList.remove('proof'), 2500); SFX.play('highlight'); fb(true, 'Yes! That sentence proves it.'); mark(true, 2, 'proof'); st.miss = 0; save(); this.render(t, st, $('#tb')); this.chk(); }
    else { el.classList.remove('wrongpick'); void el.offsetWidth; el.classList.add('wrongpick'); setTimeout(() => el.classList.remove('wrongpick'), 900); st.pw = (st.pw || 0) + 1; st.miss = (st.miss || 0) + 1; save(); hit(false);
      if (st.miss >= 3) { const pe = $(`#text .s[data-sid="${q[2]}"]`), tx = $('#text'); pe.classList.add('proof'); tx.scrollTo({ top: tx.scrollTop + pe.getBoundingClientRect().top - tx.getBoundingClientRect().top - 20, behavior: 'smooth' }); setTimeout(() => pe.classList.remove('proof'), 2500); fb(false, 'Here it is. Tap the green sentence.'); } else fb(false, 'Not this sentence. Read again.'); } },
  chk() { const t = curTask(), st = taskState(), n = t.items.length; if (Object.keys(st.a).length === n && Object.keys(st.p).length === n) { complete(st, Math.max(0, avgOf(st.a, n) - Math.min(.2, (st.pw || 0) * .02))); PL.picking = null; const tx = $('#text'); tx && tx.classList.remove('pick'); } },
  skip(t, st) { const n = seq(t.items.length), i = n.find(k => !st.p[k]); if (st.a[i] === undefined) st.a[i] = 0; st.p[i] = 1; this.render(t, st, $('#tb')); this.chk(); }
};
// --- Memory phrases
TASK.memphrase = {
  render(t, st, el) { st.w = st.w || {}; st.m = st.m || {}; st.err = st.err || 0; const n = seq(t.items.length); st.act = n.find(i => !st.w[i] || !st.m[i]); const i = st.act;
    if (i === undefined) { el.innerHTML = `<ul class="mplist">${t.items.map(q => `<li><b>${q[0].replace('___', q[1])}</b> <small>${t.meanings[q[2]]}</small></li>`).join('')}</ul>`; return; }
    const q = t.items[i], [a, b] = q[0].split('___');
    el.innerHTML = `<div class="mpq"><small>Phrase ${i + 1} of ${t.items.length} · paragraph ${q[3].slice(1)}</small><p class="mpp">${a}<span class="slot ${st.w[i] ? 'ok' : ''}">${st.w[i] || '?'}</span>${b}</p></div>
      ${!st.w[i] ? `<p class="small"><b>1.</b> Choose the missing word.</p><div class="chips">${t.bank.filter(w => !Object.values(st.w).includes(w)).map(w => `<button class="chip" data-a="bank" data-w="${w}">${w}</button>`).join('')}</div>`
      : `<p class="small"><b>2.</b> What does “memory” mean here?</p><div class="mopts">${t.meanings.map((m, v) => `<button class="mo" data-a="mean" data-v="${v}">${m}</button>`).join('')}</div>`}`; },
  bank(w) { const t = curTask(), st = taskState(), i = st.act; if (st.w[i]) return; if (t.items[i][1] === w) { st.w[i] = w; fb(true, 'Correct! Now the meaning.'); mark(true, 1, 'phrase', false); } else { st.err++; fb(false, `“${w}” does not fit here.`); mark(false, 0, '', false); } save(); this.render(t, st, $('#tb')); },
  mean(v) { const t = curTask(), st = taskState(), i = st.act; if (st.m[i]) return; if (+v === t.items[i][2]) { st.m[i] = 1; fb(true, 'Correct meaning!'); mark(true, 1, 'meaning'); } else { st.err++; fb(false, 'Think again: a thing you remember, or the ability?'); mark(false, 0, '', false); } save(); this.render(t, st, $('#tb')); this.chk(); },
  chk() { const t = curTask(), st = taskState(), n = t.items.length; if (Object.keys(st.m).length === n) complete(st, Math.max(0, 1 - st.err / (n * 3))); },
  skip(t, st) { const i = st.act; if (i === undefined) return; st.w[i] = t.items[i][1]; st.m[i] = 1; st.err += 2; this.render(t, st, $('#tb')); this.chk(); }
};
// --- Find the words (letters turn green or red)
const bare = q => q[1][0].replace(/^a /, '');
function liveHTML(v, ans) { let best = ans[0].replace(/^a /, ''); ans.forEach(x => { if (v && norm(x).startsWith(norm(v)) && !/^a /.test(x)) best = x; }); let h = ''; for (let k = 0; k < best.length; k++) { const c = best[k]; h += k < v.length ? `<span class="${v[k].toLowerCase() === c.toLowerCase() ? 'g' : 'r'}">${esc(v[k])}</span>` : `<span class="e">${c === ' ' || c === '-' ? c : '_'}</span>`; } return h; }
TASK.findword = {
  render(t, st, el) { st.a = st.a || {}; st.h = st.h || {}; const i = seq(t.items.length).find(k => st.a[k] === undefined); st.act = i;
    const done = t.items.map((q, k) => st.a[k] === undefined ? '' : `<li class="${st.a[k] ? '' : 'sh'}"><b>${bare(q)}</b> <small>${q[0]}</small></li>`).join('');
    el.innerHTML = (i === undefined ? '' : `<div class="fwq"><small>Word ${i + 1} of ${t.items.length} · paragraph ${t.items[i][2].slice(1)}</small><p class="fwd">${t.items[i][0]}</p><div class="live" id="lv">${liveHTML('', t.items[i][1])}</div>
      <input id="fwin" class="fwin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type the word"><div class="fwb"><button class="smallbtn" data-a="fwHint">${ICON.hint} Hint</button><button class="smallbtn" data-a="fwShow">Show the word</button></div></div>`) + (done ? `<ul class="mplist">${done}</ul>` : ''); },
  fin(v) { const t = curTask(), st = taskState(); st.a[st.act] = v; save(); this.render(t, st, $('#tb')); const x = $('#fwin'); if (x && innerWidth > 900) x.focus(); if (Object.keys(st.a).length === t.items.length) complete(st, avgOf(st.a, t.items.length)); },
  input(x) { const t = curTask(), st = taskState(), q = t.items[st.act]; $('#lv').innerHTML = liveHTML(x.value, q[1]); if (q[1].map(norm).includes(norm(x.value))) { const h = st.h[st.act]; fb(true, `Correct: ${bare(q)}!`); mark(true, h ? 1 : 2, 'word found'); this.fin(h ? .5 : 1); } },
  hint() { const t = curTask(), st = taskState(), a = bare(t.items[st.act]), x = $('#fwin'); st.h[st.act] = 1; let k = 0; while (k < x.value.length && k < a.length && x.value[k].toLowerCase() === a[k].toLowerCase()) k++; x.value = a.slice(0, Math.min(a.length - 1, k + 1)); $('#lv').innerHTML = liveHTML(x.value, t.items[st.act][1]); x.focus(); SFX.play('tap'); save(); },
  show() { const t = curTask(), st = taskState(); fb(false, `The word is: ${bare(t.items[st.act])}.`); mark(false); this.fin(0); },
  skip(t, st) { if (st.act !== undefined) this.fin(0); }
};
// --- Sentence chain (one long sentence at a time)
TASK.chain = {
  render(t, st, el) { st.ok = st.ok || {}; st.b = st.b || {}; st.err = st.err || {}; st.ls = st.ls || {}; st.mix = st.mix || {}; const i = seq(t.items.length).find(k => st.ok[k] === undefined); st.act = i;
    if (i === undefined) { el.innerHTML = t.items.map(q => `<p class="chdone">${q[1].join(' ')}</p>`).join(''); return; }
    const q = t.items[i], b = st.b[i] = st.b[i] || [], left = 2 - (st.ls[i] || 0); st.mix[i] = st.mix[i] || shuffle(seq(q[1].length));
    el.innerHTML = `<div class="chtop"><b>Sentence ${i + 1} of ${t.items.length}</b><button class="cbtn g sm" data-a="chainL" ${left <= 0 && !TEACH ? 'disabled' : ''}>${ICON.speak} Listen (${Math.max(0, left)} left)</button></div>
      <div class="built">${b.length ? b.map(k => `<button class="piece in" data-a="chainOut" data-k="${k}">${q[1][k]}</button>`).join('') : '<span class="ph">Tap the parts in order.</span>'}</div>
      <div class="chips">${st.mix[i].filter(k => !b.includes(k)).map(k => `<button class="piece" data-a="chainIn" data-k="${k}">${q[1][k]}</button>`).join('')}</div>`; },
  listen() { const t = curTask(), st = taskState(); if (!TEACH && (st.ls[st.act] || 0) >= 2) return; st.ls[st.act] = (st.ls[st.act] || 0) + 1; save(); playSentence(t.items[st.act][0]); this.render(t, st, $('#tb')); },
  put(k, into) { const t = curTask(), st = taskState(), i = st.act, q = t.items[i]; k = +k; if (into) { if (st.b[i].includes(k)) return; st.b[i].push(k); } else st.b[i] = st.b[i].filter(x => x !== k); SFX.play('snap');
    if (st.b[i].length === q[1].length) {
      if (st.b[i].every((x, n) => x === n)) { SFX.play('chain'); fb(true, 'Perfect order!'); mark(true, st.err[i] ? 2 : 3, 'chain'); this.fin(st.err[i] ? Math.max(.3, 1 - st.err[i] * .3) : 1); return; }
      st.err[i] = (st.err[i] || 0) + 1; if (st.err[i] >= 3) { fb(false, 'Look at the correct order.'); mark(false); this.fin(0); return; }
      let n = 0; while (st.b[i][n] === n) n++; st.b[i] = seq(n); fb(false, n ? `The first ${n === 1 ? 'part is' : n + ' parts are'} right. Continue.` : 'Not right yet. Start again.'); mark(false, 0, '', false); }
    save(); this.render(t, st, $('#tb')); },
  fin(v) { const t = curTask(), st = taskState(); st.ok[st.act] = v; save(); this.render(t, st, $('#tb')); if (Object.keys(st.ok).length === t.items.length) complete(st, avgOf(st.ok, t.items.length)); },
  skip(t, st) { if (st.act !== undefined) this.fin(0); }
};
// --- Word forms
TASK.forms = {
  render(t, st, el) { st.a = st.a || {}; st.e = st.e || {}; st.x = st.x || {}; const i = seq(t.items.length).find(k => st.a[k] === undefined); st.act = i;
    const line = (q, k) => { const [a, b] = q[0].split('___'); return `${a}<u class="ok">${q[1][q[2]]}</u>${b}`; };
    const done = t.items.map((q, k) => st.a[k] === undefined ? '' : `<li class="${st.a[k] ? '' : 'sh'}">${line(q, k)}</li>`).join('');
    let h = ''; if (i !== undefined) { const q = t.items[i], [a, b] = q[0].split('___'); h = `<div class="fwq"><small>Sentence ${i + 1} of ${t.items.length}</small><p class="fwd">${a}<u>?</u>${b}</p><div class="opts3">${q[1].map((o, j) => `<button class="ob" data-a="form" data-j="${j}" ${(st.x[i] || []).includes(j) ? 'disabled' : ''}>${o}</button>`).join('')}</div></div>`; }
    el.innerHTML = h + (done ? `<ul class="mplist">${done}</ul>` : ''); },
  fin(v) { const t = curTask(), st = taskState(); st.a[st.act] = v; save(); this.render(t, st, $('#tb')); if (Object.keys(st.a).length === t.items.length) complete(st, avgOf(st.a, t.items.length)); },
  pick(j) { const t = curTask(), st = taskState(), i = st.act, q = t.items[i]; j = +j;
    if (j === q[2]) { const e = st.e[i]; fb(true, `Correct: ${q[1][j]}.`); mark(true, e ? 1 : 2, 'word form'); this.fin(e ? .5 : 1); }
    else { st.e[i] = (st.e[i] || 0) + 1; (st.x[i] = st.x[i] || []).push(j); if (st.e[i] >= 2) { fb(false, `The answer is: ${q[1][q[2]]}.`); mark(false); this.fin(0); } else { fb(false, 'Not this form. Try again.'); mark(false, 0, '', false); save(); this.render(t, st, $('#tb')); } } },
  skip(t, st) { if (st.act !== undefined) this.fin(0); }
};

// ================= SECTION 2 · MEMORY BOOSTERS =================
const banner = (bg, m, t, d, a) => `<div class="stagehead light" style="${BG(bg)}"><div class="in"><h2>${t}</h2><p>${d}</p>${ar(a)}</div><div class="shb">${BULBY(m)}</div></div>`;
const tv = i => 't_' + String(i + 1).padStart(2, '0');
let bPend = null;
function s2View() {
  soft(); SFX.setAmb('boost'); const s = S.s2, cur = s.picked.find(i => !s.done.includes(i)); let h = banner('bg_s2_3d', 'cheer', 'Memory Boosters', 'Choose three tips. Say how each one helps you.', 'اختر ثلاث نصائح وقل كيف تساعدك كل واحدة.');
  if (s.picked.length < 3) h += `<div class="bhead"><b>Choose 3 tips</b><span class="dots3">${[0, 1, 2].map(k => `<i class="${k < s.picked.length ? 'on' : ''}"></i>`).join('')}</span></div>
      <div class="bgrid">${D.tips.map((t, i) => `<div class="btip ${s.picked.includes(i) ? 'sel' : ''}"><button class="bt" data-a="tip" data-i="${i}">${s.picked.includes(i) ? `<span class="no">${s.picked.indexOf(i) + 1}</span>` : ''}<img src="${A(t[0])}" alt=""><b>${t[1]}</b></button><button class="ib2 bh" data-a="tipv" data-i="${i}" title="Hear the tip">${ICON.speak}</button></div>`).join('')}</div>`;
  else if (cur === undefined) h += `<div class="panel donebox big">${IMG('obj_trophy_brain', 'dimg')}<h3>Three boosters explained!</h3><p>Your recordings are in “My recordings”.</p><div class="actions"><button class="cbtn t" data-a="go" data-v="s3">Talk Time →</button><button class="cbtn g" data-a="tipsAgain">Choose new tips</button></div></div>`;
  else { const t = D.tips[cur]; h += `<div class="bspeak"><div class="panel bigtip"><img src="${A(t[0])}" alt=""><h3>${t[1]}</h3><p>${gl(t[2])}</p><button class="cbtn g sm" data-a="tipv" data-i="${cur}">${ICON.speak} Hear the tip</button>
      <div class="frames"><b>Start like this:</b>${D.frames.map(f => `<span>${f}</span>`).join('')}</div></div>
      <div class="panel recp" id="recp">${team() ? `<span class="who3">${esc(cur1())} speaks</span>` : ''}<div class="rh"><b>Tip ${s.picked.indexOf(cur) + 1} of 3. Say 2–4 sentences: how does it help you? Do you do it?</b></div>${recCore()}</div></div>`; }
  $('#main').innerHTML = `<section class="s3 s2b ${s.picked.length >= 3 ? 'slim' : ''}">${h}</section>`; bPend = null;
  hostOnce(17); CUR = { repeat: () => vo(cur === undefined ? 'h_17' : tv(cur)), skip: () => { SFX.play('skip'); if (s.picked.length < 3) { const l = shuffle(D.tips.map((_, i) => i)).filter(i => !s.picked.includes(i)); while (s.picked.length < 3) s.picked.push(l.pop()); } else if (cur !== undefined) s.done.push(cur); else { go('s3'); return; } save(); steps(); s2View(); } };
}
const cur1 = () => cur().n;
function soft() { hush(); narr.pause(); narr.onended = null; clearTimeout(advT); clearInterval(tmr); if (REC.active) recStop(); }
function recCore() {
  return `<div class="recrow"><button class="recbig" data-a="s3rec" id="s3rec" title="Record"><i></i></button><canvas class="wave" id="wave"></canvas><div class="ring" id="ring"><svg viewBox="0 0 64 64"><circle class="bg" cx="32" cy="32" r="27"/><circle class="fg" cx="32" cy="32" r="27" stroke-dasharray="169.6" stroke-dashoffset="169.6" id="ringfg"/></svg><b id="ringt">0:00</b></div></div>
    <div><div class="lab">LIVE TEXT</div><div class="transcript" id="trans"><span class="ph">Press the red button and speak.</span></div></div>
    <div><div class="lab">MEMORY WORDS YOU USED</div><div class="tw" id="tw">${D.targets.map(w => `<span data-w="${w}">${w}</span>`).join('')}</div></div>
    <div id="after"></div><button class="linkbtn" data-a="live">${team() ? 'We spoke without recording → score it' : 'I spoke without recording → score it'}</button>`;
}
function boostPanel(it) {
  const wu = it ? usedWords(it.text) : [], tp = it ? Math.min(4, Math.floor(it.dur / 8)) : 0; bPend = { tp, wp: Math.min(4, wu.length), rate: 0 };
  $('#after').innerHTML = `${it ? coachHTML(it) : ''}<div class="scorep">${it ? `<audio controls src="${URL.createObjectURL(it.blob)}"></audio><div class="srow"><span>Speaking time · ${Math.round(it.dur)} s</span><b>+${tp}</b></div><div class="srow"><span>Memory words · ${wu.join(', ') || '—'}</span><b>+${bPend.wp}</b></div>` : ''}
    <div class="srow"><span>${team() ? 'Class, rate the talk' : 'Rate your talk'}</span><div class="stars">${[1, 2, 3].map(n => `<button data-a="rate" data-n="${n}">${ICON.star}</button>`).join('')}</div></div><button class="cbtn big" data-a="s3save">Save points →</button></div>`;
}
function boostSave() {
  if (!bPend || !bPend.rate) { toast('Choose 1–3 stars first.'); SFX.play('warn'); return; } const s = S.s2, i = s.picked.find(k => !s.done.includes(k)); if (i === undefined) return;
  hit(true); award(bPend.tp + bPend.wp + bPend.rate * 2, 's2', 'Memory Boosters'); s.done.push(i); save(); steps(); nextTurn(true); if (s.done.length >= 3) SFX.play('power'); s2View(); scrollTo(0, 0);
}

// ================= SECTION 3 · TALK TIME =================
const NQ = D.questions.length, pad2 = n => String(n).padStart(2, '0');
function s3View() {
  soft(); SFX.setAmb('lounge'); const s = S.s3, i = s.q, Q = D.questions[i], card = s.card[i], done = s.done[i], host = Q[2];
  $('#main').innerHTML = `<section class="s3 slim tt">${banner('bg_s3_3d', 'wave', 'Talk Time', 'Think. Speak. Get feedback. Answer five questions or more.', 'فكّر، تحدّث، واحصل على ملاحظات. أجب عن خمسة أسئلة على الأقل.')}
    <div class="qlist">${D.questions.map((_, k) => `<button class="${k === i ? 'on' : ''} ${s.done[k] ? 'done' : ''}" data-a="q3" data-i="${k}" title="${D.questions[k][3]}">${k === 0 ? 'W' : k}</button>`).join('')}<span class="small">${s3N()} answered · goal 5</span></div>
    <div class="speak3">
      <div class="panel qbox"><div class="qcard3"><span class="qn">${i === 0 ? 'Warm-up' : `Question ${i} · ${Q[3]}`}</span>${team() ? `<span class="who3">${esc(cur().n)} speaks</span>` : ''}<h3>${gl(esc(Q[0]))}</h3></div>
        <div class="scene3">${IMG('scn_q' + pad2(i), '', 'Picture for the question')}</div>
        <div class="qrow"><div class="ccard ${card !== undefined ? 'flip' : ''}" ${card === undefined && !done ? 'data-a="draw"' : ''}><div class="cf front">${IMG('obj_cards', 'cimg') || ICON.star}<b>Challenge card</b><span>+3 points</span></div>
          <div class="cf back">${card !== undefined ? `<small>CHALLENGE</small><b>${esc(D.challenges[card][0])}</b>` : ''}</div></div>
          <div class="timer"><div class="ring"><svg viewBox="0 0 64 64"><circle class="bg" cx="32" cy="32" r="27"/><circle class="fg" cx="32" cy="32" r="27" stroke-dasharray="169.6" stroke-dashoffset="0" id="thfg" style="stroke:var(--sun)"/></svg><b id="tht">20</b></div>
          <button class="smallbtn" data-a="think">Think 20 s</button></div></div>
        <div class="follow"><b>${team() ? 'Listener, ask:' : 'Also answer:'}</b> ${esc(Q[1])}</div></div>
      <div class="panel recp" id="recp">${done ? doneHTML(i) : `<div class="rh"><b>Press and speak (up to 90 s).</b></div>${recCore()}`}</div>
      <div class="panel cbox"><div class="hostc">${IMG(host + '_talk', 'hostimg', host)}<span>${host === 'maya' ? 'Maya' : 'Leo'} shows you how.</span></div>${coachLeft(i)}</div>
    </div></section>`;
  hostOnce(18); CUR = { repeat: () => { if (S.s3.model && S.s3.model[S.s3.q]) mPlay(0, true); else vo('h_18'); }, skip: () => { SFX.play('skip'); S.s3.q = (S.s3.q + 1) % NQ; save(); s3View(); } };
}
const nextQ = () => { for (let k = 1; k <= NQ; k++) { const c = (S.s3.q + k) % NQ; if (!S.s3.done[c]) return c; } return (S.s3.q + 1) % NQ; };
function doneHTML(i) { const sc = S.s3.sc[i] || {}, n = s3N(); return `<div class="donebox"><b class="big">+${sc.got || 0}</b><p>points for this question${sc.who ? ' · ' + esc(sc.who) : ''}</p>${n < NQ ? `<button class="cbtn big" data-a="q3" data-i="${nextQ()}">Next question →</button>` : ''}${n >= 5 ? '<button class="cbtn t" data-a="go" data-v="game">Memory Flash game →</button>' : ''}<button class="cbtn g" data-a="redoQ">Answer again</button></div>`; }
function draw() { const s = S.s3; if (s.card[s.q] !== undefined) return; const used = Object.values(s.card); let pool = D.challenges.map((_, k) => k).filter(k => !used.includes(k)); if (!pool.length) pool = D.challenges.map((_, k) => k); s.card[s.q] = pool[Math.floor(Math.random() * pool.length)]; save(); SFX.play('reveal'); const c = $('.ccard'); $('.back', c).innerHTML = `<small>YOUR CHALLENGE</small><b>${esc(D.challenges[s.card[s.q]][0])}</b>`; c.classList.add('flip'); c.removeAttribute('data-a'); }
function think() { clearInterval(tmr); if (REC.active) return; let n = 20; SFX.init(); vo('b_11'); tmr = setInterval(() => { n--; const t = $('#tht'), f = $('#thfg'); if (!t) { clearInterval(tmr); return; } t.textContent = n; f.style.strokeDashoffset = 169.6 * (1 - n / 20); if (n <= 5 && n > 0) SFX.play('think'); if (n <= 0) { clearInterval(tmr); SFX.play('timeup'); vo('b_08'); } }, 1000); }
const hitWords = txt => { let h = esc(txt); const used = new Set(); D.targets.forEach(w => { const st = w.replace(/e$/, ''), rx = new RegExp('\\b(' + w + '(?:s|es|ed|d|ing|y|ization)?|' + st + 'ing)\\b', 'gi'); if (rx.test(txt)) used.add(w); rx.lastIndex = 0; h = h.replace(rx, '<span class="hit">$1</span>'); }); return [h, used]; };
const usedWords = t => [...hitWords(t || '')[1]];
async function s3rec() {
  SFX.init(); const b = $('#s3rec'); if (REC.active) { recStop(); return; } clearInterval(tmr); hush(); narr.pause(); const boost = S.view === 's2', max = boost ? 60 : 90;
  const label = boost ? `Memory Boosters · ${D.tips[S.s2.picked.find(k => !S.s2.done.includes(k))][1]}` : `Talk Time · ${S.s3.q === 0 ? 'Warm-up' : 'Q' + S.s3.q}`;
  const ok = await recStart(label + (team() ? ' · ' + cur().n : ''), $('#wave'), (txt, na) => { const tr = $('#trans'); if (!tr) return; if (na) { tr.innerHTML = '<span class="ph">Live text works in Chrome and Edge. Your voice is still recorded.</span>'; return; }
    const [h, used] = hitWords(txt); tr.innerHTML = h || '<span class="ph">Listening…</span>'; $$('#tw span').forEach(s => s.classList.toggle('got', used.has(s.dataset.w))); },
  it => { clearInterval(tmr); if (!b.isConnected) return; b.classList.remove('on'); S.view === 's2' ? boostPanel(it) : scorePanel(it); });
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
      <div class="srow"><span>Speaking time · ${Math.round(it.dur)} s</span><b>+${tp}</b></div><div class="srow"><span>Memory words · ${wu.join(', ') || '—'}</span><b>+${wp}</b></div><div class="srow"><span>Answer Ladder steps</span><b id="stpts">+${s.pending.st}</b></div>` : ''}
    ${card !== undefined ? `<div class="srow"><span>Challenge: ${esc(D.challenges[card][0])}</span><div class="yn"><button data-a="chYes" class="${ac === true ? 'on' : ''}">Done</button><button data-a="chNo" class="${ac === false ? 'on' : ''}">Not yet</button></div></div>` : ''}
    <div class="srow"><span>${team() ? 'Listeners, rate the answer' : 'Rate your answer'}</span><div class="stars">${[1, 2, 3].map(n => `<button data-a="rate" data-n="${n}">${ICON.star}</button>`).join('')}</div></div>
    <button class="cbtn big" data-a="s3save">Save points →</button></div>`;
  if (it && it.text) { const st = s.pending.st; setTimeout(() => vo(st >= 4 ? 'b_09' : 'b_10'), 700); }
  if (innerWidth <= 900) $('#after').scrollIntoView({ block: 'start', behavior: 'smooth' });
}
function s3save() {
  if (S.view === 's2') { boostSave(); return; }
  const s = S.s3, i = s.q, P = s.pending; if (!P || !P.rate) { toast('Choose 1–3 stars first.'); SFX.play('warn'); return; }
  const who = cur().n; hit(true); const got = award(P.tp + P.wp + (P.st || 0) + (P.ch ? 3 : 0) + P.rate * 2, 's3', 'Talk Time');
  s.done[i] = 1; s.sc[i] = { got, who: team() ? who : '' }; delete s.pending; save(); steps(); nextTurn(true); s3View(); scrollTo(0, 0); if (P.rate === 3) vo('b_12');
}
function setRate(n) { const P = S.view === 's2' ? bPend : S.s3.pending; if (P) P.rate = n; $$('.scorep .stars button').forEach((b, k) => b.classList.toggle('on', k < n)); SFX.play('snap'); }

// ================= MEMORY FLASH (class game) =================
let GM = null;
function gView() {
  soft(); SFX.setAmb('boost'); const g = S.g, n = Math.min(9, 4 + g.lv);
  $('#main').innerHTML = `<section class="s3 gmv"><div class="panel gmbox"><div class="gmh"><div class="sg">${BULBY('run')}</div><div><h2>Memory Flash</h2><p>Look at the pictures. They close. One is missing. Which one?</p>${ar('انظر إلى الصور. ستختفي، ثم تنقص واحدة. ما هي؟')}</div>
    <div class="gmlv"><small>Level</small><b>${g.lv + 1}</b></div></div><div id="gm"></div></div></section>`;
  CUR = { repeat: () => { if (GM && GM.st !== 'idle') gStart(); }, skip: () => { SFX.play('skip'); if (GM && GM.st === 'ask') gPick(-1); else gStart(); } };
  GM = { st: 'idle' }; $('#gm').innerHTML = `<div class="gmidle">${IMG('obj_polaroid', 'dimg')}<p>${team() ? `<b>${esc(cur().n)}</b>, you` : 'You'} will see <b>${n} pictures</b> for ${n + 1} seconds.</p><button class="cbtn big t" data-a="gStart">Start →</button></div>`;
}
const flashCard = (f, c = '') => `<div class="fcard ${c}">${IMG(f[0], '', f[1])}<b>${f[1]}</b></div>`;
function gStart() {
  if (!$('#gm')) return; clearInterval(tmr); hush(); SFX.init(); const n = Math.min(9, 4 + S.g.lv), set = shuffle(D.flash).slice(0, n), miss = set[Math.floor(Math.random() * n)];
  const rest = D.flash.filter(f => !set.includes(f)), opts = shuffle([miss, ...shuffle(set.filter(f => f !== miss)).slice(0, 0), ...shuffle(rest).slice(0, 2)]);
  GM = { st: 'look', set, miss, opts }; let k = n + 1; SFX.play('go');
  $('#gm').innerHTML = `<div class="gmbar"><b>Remember!</b><i><u id="gmfill"></u></i><span id="gmt">${k}</span></div><div class="fgrid" style="--n:${n};--m:${n <= 4 ? 2 : 3}">${set.map(f => flashCard(f)).join('')}</div>`; const T = k;
  requestAnimationFrame(() => { const u = $('#gmfill'); if (u) { u.style.transition = `width ${T}s linear`; u.style.width = '0%'; } });
  tmr = setInterval(() => { k--; const t = $('#gmt'); if (!t) { clearInterval(tmr); return; } t.textContent = k; if (k <= 3 && k > 0) SFX.play('tick'); if (k <= 0) { clearInterval(tmr); gHide(); } }, 1000);
}
function gHide() {
  SFX.play('flip'); $$('.fgrid .fcard').forEach(c => c.classList.add('shut'));
  advT = setTimeout(() => { const el = $('#gm'); if (!el || !GM.miss) return; GM.st = 'ask'; SFX.play('reveal');
    el.innerHTML = `<div class="fgrid" style="--n:${GM.set.length};--m:${GM.set.length <= 4 ? 2 : 3}">${shuffle(GM.set.filter(f => f !== GM.miss)).map(f => flashCard(f)).join('')}<div class="fcard q"><span>?</span></div></div><p class="gmq">What is missing? <b>Say it, then tap it.</b></p><div class="opts3 gmo">${GM.opts.map((f, i) => `<button class="ob" data-a="gPick" data-i="${i}">${f[1]}</button>`).join('')}</div>`; }, 900);
}
function gPick(i) {
  if (!GM || GM.st !== 'ask') return; GM.st = 'done'; const f = GM.miss, ok = i >= 0 && GM.opts[i] === f, g = S.g; $$('.gmo .ob').forEach((b, k) => { b.disabled = true; if (GM.opts[k] === f) b.classList.add('ok'); else if (k === i) b.classList.add('bad'); });
  const q = $('.fcard.q'); if (q) q.outerHTML = flashCard(f, 'found'); hit(ok); SFX.play(ok ? 'brain' : 'bad'); if (ok) { award(2 + g.lv, 'g', 'memory'); g.lv = Math.min(5, g.lv + 1); g.top = Math.max(g.top, g.lv); } else if (i >= 0) g.lv = Math.max(0, g.lv - 1); save();
  if (f[2]) setTimeout(() => { if (GM && GM.miss === f) say(f[2]); }, 700); else vo(ok ? 'b_02' : 'b_05');
  $('.gmq').innerHTML = `${ok ? 'Yes!' : 'Not this time.'} The missing one: <b>${f[1]}</b>.`; const d = document.createElement('div'); d.className = 'actions'; d.innerHTML = `<button class="cbtn t" data-a="gNext">Next round →</button><button class="cbtn g" data-a="gSent">I said a sentence with “${f[1]}” +1</button>`; $('#gm').appendChild(d); if (innerWidth <= 900) d.scrollIntoView({ block: 'end', behavior: 'smooth' });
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
  else next = 'Great answer! Next time, try to use two memory words.';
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

// ================= RESULTS =================
function endView() {
  SFX.setAmb('lounge'); const P = S.players.map((p, i) => ({ ...p, i })).sort((a, b) => b.p - a.p), tot = S.pts.s1 + S.pts.s2 + S.pts.s3 + S.pts.g, pct = tot / 200, m = pct >= .75 ? 'gold' : pct >= .4 ? 'silver' : 'bronze', tie = team() && P[0].p === P[1].p;
  $('#main').innerHTML = `<section class="s3 endv2"><div class="stagehead endh" style="${BG('bg_end_3d', '')}"><div class="in"><h2>${tot === 0 ? 'No points yet' : team() ? (tie ? 'It’s a tie!' : `${esc(P[0].n)} wins!`) : 'Lesson complete!'}</h2><p>${team() ? (tot ? 'Great teamwork.' : 'Answer some questions to win a medal.') : tot ? `${tot} points.` : 'Answer some questions to win a medal.'} ${S.best ? `Best streak: ${S.best}.` : ''}</p></div></div>
    <div class="endg"><div class="panel endl">${team() ? `<div class="podium">${P.map((p, r) => `<div class="pod r${r}">${r < 3 && p.p ? IMG('obj_medal_' + MED(3 - r), 'tro') : `<span class="rk">${r + 1}</span>`}<b>${esc(p.n)}</b><em>${p.p}</em></div>`).join('')}</div>` : `${tot ? IMG('obj_medal_' + m, 'medl') : `<div class="sg bigb">${BULBY('think')}</div>`}<h3>${tot ? { gold: 'Super memory!', silver: 'Strong memory!', bronze: 'Good start!' }[m] : 'Ready to start?'}</h3>`}
      <div class="actions"><button class="cbtn g" data-a="dlres">${ICON.down} Save results</button><button class="cbtn" data-a="restart">Play again</button></div></div>
    <div class="panel endr"><div class="secpts four">${[['headphones', 'Listen & Read', 's1'], ['booster', 'Boosters', 's2'], ['chat', 'Talk Time', 's3'], ['brain', 'Memory Flash', 'g']].map(([ic, t, k]) => `<div>${ICS(ic, '')}<span>${t}</span><b>${S.pts[k]}</b></div>`).join('')}</div>
      <div class="rst">${D.rounds.map((r, i) => `<div>${ICS(RICO[i], '')}<span>${r.title}</span><b>${S.rounds[i].done ? Math.round((S.rounds[i].avg || 0) * 100) + '%' : '—'}</b></div>`).join('')}</div>${planHTML()}</div></div></section>`;
  if (tot > 0) { SFX.play('drum'); advT = setTimeout(() => { SFX.play('applause'); vo('h_21'); }, 2300); }
  CUR = { repeat: () => vo('h_21'), skip: () => {} };
}
const REC = { active: false, mr: null, chunks: [], stream: null, an: null, ac: null, sr: null, text: '', db: null, items: [] };
function dbOpen() { return new Promise(res => { try { const q = indexedDB.open('myalm-sm18', 1); q.onupgradeneeded = () => q.result.createObjectStore('takes', { keyPath: 'id' }); q.onsuccess = () => res(q.result); q.onerror = () => res(null); } catch (e) { res(null); } }); }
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
    <a class="cib" href="${u}" download="Super Memory - ${esc(t.label.replace(/[^A-Za-z0-9 ]+/g, ' ').trim())}.${ext(t.blob)}" title="Download">${ICON.down}</a><button class="cib" data-a="recDel" data-id="${t.id}" title="Delete">${ICON.trash}</button></li>`; }).join('') : '<li class="em">No recordings yet.</li>';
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
    case 'acc': { const was = PL && PL.state === 'playing', one = was && PL.stopAt !== null; S.accent = t.dataset.v; save(); syncCtl(); if (PL && PL.state !== 'stopped') { stopAudio(); if (was) startAt(PL.cur, one); } break; }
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
    case 'restart': modal(`${BULBY('oops')}<h3>Start again?</h3><p>All points will be cleared. Your recordings stay.</p><div class="mrow"><button class="cbtn g" data-a="mclose">Cancel</button><button class="cbtn" data-a="doRestart">Start again</button></div>`); break;
    case 'doRestart': { const m = S.mode, names = S.players.map(p => p.n), acc = S.accent, arr = S.ar; S = blank(); S.mode = m; S.accent = acc; S.ar = arr; S.players = names.map(n => ({ n, p: 0 })); save(); $$('.modal').forEach(x => x.remove()); go('home'); break; }
    case 'mclose': $$('.modal').forEach(m => m.remove()); break;
    case 'menu': { $$('.sheetmenu').forEach(m => m.remove()); const m = document.createElement('div'); m.className = 'sheetmenu';
      m.innerHTML = `<div class="row">Story voice <div class="grp"><button data-a="acc" data-v="US">US</button><button data-a="acc" data-v="UK">UK</button></div></div>
        <div class="row">Speed <div class="grp"><button data-a="pace" data-v="slow">Slow</button><button data-a="pace" data-v="mid">Mid</button><button data-a="pace" data-v="normal">Normal</button></div></div>
        <div class="row">Volume <input type="range" id="vol2" min="0" max="1" step="0.05" value="${SFX.vol}"></div>
        <div class="row"><button class="smallbtn" data-a="boost">${ICS('boost', ICON.vol)} Boost ${Math.round(BOOST.lvl * 100)}%</button><button class="smallbtn" data-a="ar">ع Arabic ${S.ar ? 'on' : 'off'}</button></div>
        <div class="row"><button class="smallbtn" data-a="mus">${ICON.music} Music ${SFX.music ? 'on' : 'off'}</button><button class="smallbtn" data-a="fx">${ICON.fx} Effects ${SFX.on ? 'on' : 'off'}</button></div>
        <div class="row"><button class="smallbtn" data-a="teacher">${ICS('teacher', '')} Teacher mode ${TEACH ? 'on' : 'off'}</button><button class="smallbtn" data-a="restart">${ICON.restart} Start again</button></div>`;
      document.body.appendChild(m); syncCtl(); break; }
    case 'gclose': closePop(); break;
    case 'gsay': say(t.dataset.g); break;
    case 'pace': { if (t.dataset.v) S.pace = t.dataset.v; else { const L = ['slow', 'mid', 'normal']; S.pace = L[(L.indexOf(S.pace) + 1) % 3]; toast('Speed: ' + PNM[S.pace], 900); } save(); syncCtl(); SFX.play('tap'); break; }
    // section 1
    case 'round': roundView(+t.dataset.i); break;
    case 'play': togglePlay(); break;
    case 'again': again(); break;
    case 'seg': segJump(t.dataset.k); break;
    case 'shadow': shadow(); break;
    case 'shOrig': startAt(PL.cur, true); break;
    case 'shX': $('#shadowBox').classList.add('hide'); break;
    case 'insv': if (PL && PL.state === 'playing') { audio.pause(); PL.state = 'paused'; playIcon(); } vo(hf(D.taskvo[curTask().type])); break;
    case 'nextTask': nextTask(); break;
    case 'redo': redo(); break;
    case 'catchFin': TASK.catch.fin(); break;
    case 'mL': matchClick('L', t.dataset.i); break;
    case 'mR': matchClick('R', t.dataset.i); break;
    case 'mcq': TASK.mcq.pick(t.dataset.i, t.dataset.j); break;
    case 'typeCheck': TASK.type.check(t.dataset.i); break;
    case 'tf': TASK.tf.pick(t.dataset.i, t.dataset.v); break;
    case 'bank': TASK.memphrase.bank(t.dataset.w); break;
    case 'mean': TASK.memphrase.mean(t.dataset.v); break;
    case 'fwHint': TASK.findword.hint(); break;
    case 'fwShow': TASK.findword.show(); break;
    case 'chainL': TASK.chain.listen(); break;
    case 'chainIn': TASK.chain.put(t.dataset.k, true); break;
    case 'chainOut': TASK.chain.put(t.dataset.k, false); break;
    case 'form': TASK.forms.pick(t.dataset.j); break;
    // section 2
    case 'tip': { const s = S.s2, i = +t.dataset.i; if (s.picked.includes(i)) s.picked = s.picked.filter(x => x !== i); else s.picked.push(i); save(); SFX.play('snap'); const y = scrollY; s2View(); if (s.picked.length < 3) scrollTo(0, y); else scrollTo(0, 0); break; }
    case 'tipv': narr.pause(); vo(tv(+t.dataset.i)); break;
    case 'tipsAgain': S.s2.picked = []; S.s2.done = []; save(); steps(); s2View(); break;
    // section 3
    case 'q3': if (REC.active) recStop(); clearInterval(tmr); S.s3.q = +t.dataset.i; save(); SFX.play('flip'); s3View(); break;
    case 'draw': draw(); break;
    case 'think': think(); break;
    case 's3rec': s3rec(); break;
    case 'live': if (REC.active) break; S.view === 's2' ? boostPanel(null) : scorePanel(null); break;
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
    case 'gStart': gStart(); break;
    case 'gPick': gPick(+t.dataset.i); break;
    case 'gSent': award(1, 'g', 'sentence'); t.remove(); break;
    case 'gNext': nextTurn(); gView(); gStart(); break;
    case 'dlres': { const lines = [`Super Memory: results (${new Date().toLocaleDateString()})`, '', ...S.players.map(p => `${p.n}: ${p.p} points`), '', `Listen & Read: ${S.pts.s1}`, ...D.rounds.map((r, i) => `   ${r.title}: ${S.rounds[i].done ? Math.round((S.rounds[i].avg || 0) * 100) + '%' : 'not finished'}`), `Memory Boosters: ${S.pts.s2}`, `Talk Time: ${S.pts.s3} (${s3N()} questions)`, `Memory Flash: ${S.pts.g}`, `Best streak: ${S.best}`];
      const a2 = document.createElement('a'); a2.href = URL.createObjectURL(new Blob([lines.join('\n') + '\n'], { type: 'text/plain' })); a2.download = 'Super Memory - results.txt'; document.body.appendChild(a2); a2.click(); a2.remove(); break; }
  }
}, true);
// taps on the story text: catch a word, prove a sentence, or open a word meaning
document.addEventListener('click', e => {
  const g = e.target.closest('.gw'), tx = e.target.closest('#text');
  if (tx && S.view === 's1' && !RS().done) { const t = curTask();
    if (t.type === 'catch' && !taskState().complete) { const w = e.target.closest('.tgt'); if (w) { TASK.catch.tap(w); return; } }
    if (t.type === 'tf' && PL.picking !== null) { const s = e.target.closest('.s'); if (s) { TASK.tf.prove(s.dataset.sid); return; } } }
  if (g) gpop(g);
});
document.addEventListener('input', e => {
  if (e.target.id === 'fwin') { TASK.findword.input(e.target); return; }
  if (e.target.id === 'vol' || e.target.id === 'vol2') { SFX.setVol(+e.target.value); syncCtl(); $$('#vol,#vol2').forEach(i => i.value = e.target.value); }
  if (e.target.matches('[data-pi]')) { S.players[+e.target.dataset.pi].n = e.target.value.trim() || ('Team ' + (+e.target.dataset.pi + 1)); save(); scoreBar(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closePop(); $$('.modal,.sheetmenu').forEach(m => m.remove()); $('#drawer').classList.remove('open'); } if (e.key === 'Enter' && $('#pin')) pinOk(); if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('tyin')) TASK.type.check(e.target.dataset.i); if (e.key === ' ' && S.view === 's1' && !/INPUT|BUTTON/.test(e.target.tagName) && !$('.modal')) { e.preventDefault(); togglePlay(); } });
window.addEventListener('pagehide', () => { save(); });

// ---------------- boot ----------------
syncCtl(); recLoad(); steps(); scoreBar(); tbar();
document.body.dataset.v = S.view; const V0 = VIEWS(); (V0[S.view] || home)();
window.__L18 = { S: () => S, PL: () => PL, TASK, analyze, BOOST, setBoost, audio, GM: () => GM, startAt };
})();
