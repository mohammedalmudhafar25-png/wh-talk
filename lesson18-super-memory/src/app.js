(() => {
'use strict';
const D = window.DATA, A = n => D.assets[n] || ('assets/' + n), AU = n => D.audio[n] || ('audio/' + n);
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => String(s).toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[\u2013\u2014]/g, '-').replace(/[^a-z0-9' -]/g, '').replace(/\s+/g, ' ').trim();
const ICON = {
  play: '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z"/></svg>', pause: '<svg viewBox="0 0 24 24"><rect x="6" y="4.5" width="4.2" height="15" rx="1.2"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.2"/></svg>',
  replay: '<svg class="i" viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/></svg>',
  mic: '<svg class="i" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  vol: '<svg class="i" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>',
  fx: '<svg class="i" viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
  list: '<svg class="i" viewBox="0 0 24 24"><rect x="8" y="3" width="8" height="12" rx="4"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/></svg>',
  save: '<svg class="i" viewBox="0 0 24 24"><path d="M5 3h11l3 3v15H5z"/><path d="M8 3v6h8V3M8 21v-7h8v7"/></svg>',
  restart: '<svg class="i" viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v4.5h-4.5"/></svg>',
  more: '<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="19" r="1.6"/></svg>',
  x: '<svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  speak: '<svg class="i" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
  lock: '<svg class="i" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  ear: '<svg class="i" viewBox="0 0 24 24"><path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-5 2"/><path d="M10 9a2 2 0 0 1 4 0"/></svg>',
  down: '<svg class="i" viewBox="0 0 24 24"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
  trash: '<svg class="i" viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
  hand: '<svg class="i" viewBox="0 0 24 24"><path d="M9 11V5a1.5 1.5 0 0 1 3 0v5M12 10V4a1.5 1.5 0 0 1 3 0v6M15 10V6a1.5 1.5 0 0 1 3 0v8a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-3l-2.5-4a1.5 1.5 0 0 1 2.4-1.8L9 14"/></svg>',
  hint: '<svg class="i" viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>'
};
const PACE = { slow: .75, mid: .88, normal: 1 };

// ---------------- state ----------------
const blank = () => ({ view: 'home', round: 0, accent: 'US', pace: 'slow', rounds: D.rounds.map(() => ({ task: 0, done: false, stars: 0, tasks: {}, heard: false, used: 0 })), s2: { stage: 1, picked: [], tipDone: [], qDone: [], q: 0 }, review: null });
let S;
try { S = Object.assign(blank(), JSON.parse(localStorage.getItem('sm18_state') || 'null') || {}); } catch (e) { S = blank(); }
if (!S.rounds || S.rounds.length !== D.rounds.length) S = blank();
const save = () => { try { localStorage.setItem('sm18_state', JSON.stringify(S)); } catch (e) {} };
const R = () => D.rounds[S.round], RS = () => S.rounds[S.round];
const unlocked = i => i === 0 || S.rounds[i - 1].done;

// ---------------- shell ----------------
document.body.insertAdjacentHTML('afterbegin', `
<header class="top">
  <div class="ttl"><b>Super Memory</b><span>LESSON 18 · PRE-INTERMEDIATE (A2–B1)</span></div>
  <div class="ctrls">
    <div class="grp" id="gAcc"><button data-a="acc" data-v="US">US</button><button data-a="acc" data-v="UK">UK</button></div>
    <div class="grp" id="gPace"><button data-a="pace" data-v="slow">Slow</button><button data-a="pace" data-v="mid">Mid</button><button data-a="pace" data-v="normal">Normal</button></div>
    <label class="vol" title="Volume">${ICON.vol}<input type="range" id="vol" min="0" max="1" step="0.05"></label>
    <button class="ib hopt" data-a="fx" id="bFx" title="Sound effects">${ICON.fx}</button>
    <button class="ib" data-a="recs" title="My recordings">${ICON.list}<span class="cnt hide" id="recCnt"></span></button>
    <button class="ib hopt" data-a="save" title="Save progress">${ICON.save}</button>
    <button class="ib hopt" data-a="restart" title="Restart">${ICON.restart}</button>
    <button class="ib more" data-a="menu" title="Settings">${ICON.more}</button>
  </div>
  <div class="logo"><img src="${A('logo.png')}" alt="MYALM Education"></div>
</header>
<nav class="steps" id="steps"></nav>
<main id="main"></main>
<footer class="credit">Main source: <b>Linguahouse.com</b>, “Super Memory” (General English, Pre-Intermediate A2–B1). Article adapted from <i>The Independent</i>, by Kashmira Gander, 25 April 2017.
  <span class="nm"><span class="a">MR. MOHAMMED YAHYA AL-MUDHAFAR</span> | <span class="b">MYALM EDUCATION</span></span></footer>
<aside class="drawer" id="drawer"><div class="dh">${ICON.list}<h3>My recordings</h3><button class="ib" data-a="recsClose" title="Close">${ICON.x}</button></div><ul id="takes"></ul></aside>`);
const audio = new Audio(); audio.preload = 'auto'; try { audio.preservesPitch = true; audio.mozPreservesPitch = true; audio.webkitPreservesPitch = true; } catch (e) {}
const voice = new Audio();
$('#vol').value = SFX.vol;
function syncCtl() {
  $$('#gAcc button, .sheetmenu [data-a=acc]').forEach(b => b.classList.toggle('on', b.dataset.v === S.accent));
  $$('#gPace button, .sheetmenu [data-a=pace]').forEach(b => b.classList.toggle('on', b.dataset.v === S.pace));
  $('#bFx').classList.toggle('off', !SFX.on);
  audio.volume = voice.volume = Math.min(1, SFX.vol);
  audio.playbackRate = PACE[S.pace];
}
function toast(t, ms = 1800) { $$('.toast').forEach(e => e.remove()); const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), ms); }
function modal(html) { const m = document.createElement('div'); m.className = 'modal'; m.innerHTML = `<div class="box">${html}</div>`; document.body.appendChild(m); return m; }

// ---------------- stepper ----------------
function steps() {
  const st = n => '★'.repeat(n) + '☆'.repeat(3 - n);
  $('#steps').innerHTML = `<button class="step ${S.view === 'home' ? 'on' : ''}" data-a="home"><i>⌂</i>Start</button>
   <span class="sec">Section 1 · Listen &amp; Read</span>
   ${D.rounds.map((r, i) => `<button class="step ${S.view === 's1' && S.round === i ? 'on' : ''} ${S.rounds[i].done ? 'done' : ''}" data-a="round" data-i="${i}" ${unlocked(i) ? '' : 'disabled'}><i>${S.rounds[i].done ? '✓' : unlocked(i) ? i + 1 : '🔒'}</i>${r.title}${S.rounds[i].done ? ` <span class="st">${st(S.rounds[i].stars)}</span>` : ''}</button>`).join('')}
   <span class="sec">Section 2 · Speaking</span>
   <button class="step ${S.view === 's2' && S.s2.stage === 1 ? 'on' : ''} ${S.s2.tipDone.length >= 3 ? 'done' : ''}" data-a="stage" data-i="1"><i>${S.s2.tipDone.length >= 3 ? '✓' : 'A'}</i>Memory Boosters</button>
   <button class="step ${S.view === 's2' && S.s2.stage === 2 ? 'on' : ''} ${S.s2.qDone.length >= 5 ? 'done' : ''}" data-a="stage" data-i="2"><i>${S.s2.qDone.length >= 5 ? '✓' : 'B'}</i>Talk Time</button>`;
  const on = $('#steps .on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
}

// ---------------- home ----------------
function home() {
  stopAudio(); SFX.setAmb('room');
  $('#main').innerHTML = `<section class="home">
    <div class="hero" style="background-image:url('${A('bg_title_memory.jpg')}')"><img class="bul" src="${A('char_bulby_wave.webp')}" alt="">
      <div class="in"><span class="lvl">LESSON 18 · A2–B1</span><h1>Super Memory</h1><p>A woman who remembers every detail of her life. Listen, read, remember — then talk about your own memory.</p></div></div>
    <div class="cards">
      <div class="card"><h2>Section 1 · Listen &amp; Read</h2><p>Four rounds. Each round is a little harder.</p>
        <ol>${D.rounds.map(r => `<li><b>${r.title}</b> — ${r.goal}</li>`).join('')}</ol>
        <button class="cbtn" data-a="round" data-i="${firstOpen()}">${S.rounds.some(r => r.done) ? 'Continue' : 'Start Section 1'} →</button></div>
      <div class="card"><h2>Section 2 · Speaking</h2><p>Two stages.</p>
        <ol><li><b>Memory Boosters</b> — choose three tips and explain them.</li><li><b>Talk Time</b> — answer questions about memory.</li></ol>
        <button class="cbtn t" data-a="stage" data-i="1">Go to Section 2 →</button>
        <div class="warm"><b>Warm-up:</b> ${gl(D.warmup)}</div></div>
    </div>
    <div class="src"><b>Main source:</b> Linguahouse.com, “Super Memory” — General English, General Issues, Pre-Intermediate (A2–B1). Photocopiable and licensed for use in MR. MOHAMMED YAHYA School’s lessons.<br><b>Reference:</b> article adapted from <i>The Independent</i>, by Kashmira Gander, 25 April 2017. Recorded, edited and modified by MR. MOHAMMED Y. AL-M.</div>
  </section>`;
}
const firstOpen = () => { const i = S.rounds.findIndex(r => !r.done); return i < 0 ? 3 : i; };

// ---------------- glossary (text helper) ----------------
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
  p.innerHTML = `<button class="x" data-a="gclose">${ICON.x}</button><div class="gh"><b>${esc(k)}</b><i>${g[1]}</i></div><p>${g[2][0].toUpperCase() + g[2].slice(1)}.</p><button class="smallbtn" data-a="gsay" data-g="${esc(k)}">${ICON.speak} Listen</button>`;
  document.body.appendChild(p);
  if (innerWidth > 640) { const r = btn.getBoundingClientRect(); p.style.left = Math.max(8, Math.min(innerWidth - 318, r.left + r.width / 2 - 155)) + 'px'; const top = r.bottom + 8; p.style.top = (top + p.offsetHeight > innerHeight - 8 ? r.top - p.offsetHeight - 8 : top) + 'px'; }
  if (audio.paused) say(k); SFX.play('tap');
}
const closePop = () => { const p = $('#gpop'); if (p) p.remove(); };
function say(k) { try { voice.pause(); voice.src = AU('g_' + k.replace(/[^a-z0-9]+/gi, '_').toLowerCase() + '_' + S.accent + '.mp3'); voice.currentTime = 0; voice.play().catch(() => {}); } catch (e) {} }

// ---------------- Section 1 workspace ----------------
let PL = null; // player state
function roundView(i) {
  if (!unlocked(i)) { toast('Finish the round before it first.'); return; }
  stopAudio(); S.view = 's1'; if (!S.rounds[i].visited) S.pace = D.rounds[i].pace; S.round = i; RS().visited = true; save(); syncCtl(); steps(); sceneKey = ''; bgFront = 'bgA';
  const r = R(), rs = RS();
  const sents = []; r.paras.forEach(pid => D.paras[pid].sents.forEach((s, si) => sents.push({ pid, si, id: pid + '.' + si })));
  PL = { sents, cur: 0, state: 'stopped', stopAt: null, onEnd: null, picking: null };
  $('#main').innerHTML = `<div class="mtabs"><button data-a="tab" data-v="read" class="on">${ICON.ear} Listen &amp; Read</button><button data-a="tab" data-v="task">${ICON.hand} Task <span class="bd" id="tabBd">${rs.task + 1}/${r.tasks.length}</span></button></div>
  <section class="ws" data-tab="read">
    <div class="panel left">
      <div class="scene" id="scene"><div class="bgl" id="bgA"></div><div class="bgl" id="bgB" style="opacity:0"></div><img class="chr" id="chr" alt=""><div class="props" id="props"></div><span class="tag" id="stag"></span></div>
      <div class="rhead"><h2>${r.name} · ${r.title}</h2><span class="goal">${r.goal}</span></div>
      <div class="dockwrap"><div class="dock">
        <button class="pbtn" data-a="play" id="bPlay" title="Play / Pause">${ICON.play}</button>
        <button class="sbtn" data-a="again" id="bAgain" title="Replay this sentence">${ICON.replay}</button>
        <div class="bar"><div class="segs" id="segs">${sents.map((s, k) => `<i data-a="seg" data-k="${k}" title="Sentence ${k + 1}"><b></b></i>`).join('')}</div>
          <div class="binfo"><span id="sInfo">Sentence 1 of ${sents.length}</span><span class="lis" id="lis"></span></div></div>
        <button class="sbtn rec" data-a="shadow" id="bShadow" title="Shadow: record yourself saying this sentence">${ICON.mic}</button>
      </div><div class="shadowbox hide" id="shadowBox"></div></div>
      <div class="textwrap" id="textwrap"></div>
    </div>
    <div class="panel right" id="task"></div>
  </section>`;
  listens(); renderText(); setScene(0); renderTask();
}
function listensLeft() { const r = R(); return r.listens < 0 ? Infinity : Math.max(0, r.listens - RS().used); }
function listens() {
  const r = R(), el = $('#lis'); if (!el) return;
  if (r.listens < 0) { el.innerHTML = 'Listens: unlimited'; return; }
  el.innerHTML = `Listens left <span class="dots">${Array.from({ length: r.listens }, (_, k) => `<i class="${k < listensLeft() ? '' : 'u'}"></i>`).join('')}</span>`;
  const b = $('#bAgain'); if (b) b.disabled = listensLeft() <= 0;
}
function useListen() {
  if (R().listens < 0) return true;
  if (listensLeft() <= 0) { toast('No listens left in this round.'); SFX.play('warn'); return false; }
  RS().used++; save(); listens(); SFX.play('tick');
  if (listensLeft() === 1) setTimeout(() => toast('Last listen. Listen carefully!'), 300);
  return true;
}
function textOpen() { const r = R(), rs = RS(); if (r.mode === 'full' || r.mode === 'blur') return true; if (r.mode === 'focus') return rs.heard || (listensLeft() <= 0 && (!PL || PL.state === 'stopped')); return rs.done; }
function renderText() {
  const r = R(), w = $('#textwrap'); if (!w) return;
  if (!textOpen()) {
    if (r.mode === 'focus') w.innerHTML = `<div class="focus" id="focus"><div class="ghost">${PL.sents.map((s, k) => `<i style="width:${30 + (D.paras[s.pid].sents[s.si].len % 70)}px" class="${k < PL.cur ? 'd' : ''}"></i>`).join('')}</div><div class="line" id="fline"><span class="lock" style="padding:0">${ICON.lock}<br><b>Press play.</b> You see one sentence at a time. The full text opens after you listen to the whole passage once.</span></div></div>`;
    else w.innerHTML = `<div class="lock">${ICON.lock}<br><b>The text is hidden in this round.</b><br>Listen and picture the story in your mind. The text opens when you finish all the tasks.</div>`;
    return;
  }
  const facts = r.mode === 'blur' ? RS().tasks.facts || {} : null;
  let html = '', last = '';
  r.paras.forEach(pid => {
    const P = D.paras[pid];
    html += `<p data-p="${pid}">${pid === 'p00' ? '' : `<span class="pn">${+pid.slice(1)}</span>`}${P.sents.map((s, si) => `<span class="s" data-sid="${pid}.${si}">${s.html}</span>`).join(' ')}</p>`;
  });
  w.innerHTML = `<div class="text" id="text">${html.replace('<p data-p="p00">', '<p data-p="p00" style="font-family:var(--hf);font-weight:600;font-size:1.15em">')}</div>`;
  if (facts) $$('#text .fact').forEach(f => { if (facts[f.dataset.f]) f.classList.add('open'); });
  if (r.mode !== 'blur') $$('#text .fact').forEach(f => f.classList.add('plain'));
  markTargets(); hilite();
}
function markTargets() {
  const t = curTask(); if (!t || t.type !== 'catch') return;
  const st = taskState(), forms = {}; t.words.forEach(w => (D.gloss[w] ? D.gloss[w][0] : [w]).forEach(f => forms[f.toLowerCase()] = w));
  $$('#text .w').forEach(el => { const k = forms[el.textContent.toLowerCase().replace(/[^a-z-]/g, '')]; if (k) { el.classList.add('tgt'); el.dataset.t = k; if (st.got && st.got[k]) el.classList.add('got'); } });
}
// scene
let sceneKey = '', bgFront = 'bgA';
function setScene(k) {
  const s = PL.sents[k]; if (!s) return; const sc = D.paras[s.pid].scene, key = s.pid;
  if (key === sceneKey) return; sceneKey = key;
  const [bg, chr, props] = sc, back = bgFront === 'bgA' ? 'bgB' : 'bgA';
  const b = $('#' + back), f = $('#' + bgFront); if (!b) return;
  b.style.backgroundImage = `url('${A(bg)}')`; b.style.opacity = 1; f.style.opacity = 0; bgFront = back;
  const c = $('#chr'); c.style.opacity = 0; setTimeout(() => { c.src = A(chr); c.style.opacity = 1; }, 250);
  $('#props').innerHTML = (R().mode === 'hidden' && !RS().done ? props.filter(p => p.startsWith('char_')) : props).map(p => `<img src="${A(p)}" class="${p.startsWith('char_') ? 'ch' : ''}" alt="">`).join('');
  $('#stag').textContent = s.pid === 'p00' ? 'Title' : 'Paragraph ' + (+s.pid.slice(1));
  SFX.setAmb(D.amb[bg] || 'room');
}
// player
function al(pid) { return D.paras[pid].al[S.accent]; }
function sentSpan(k) { const s = PL.sents[k]; return al(s.pid).sents[s.si]; }
function loadPara(pid) { const src = AU(pid + '_' + S.accent + '.mp3'); if (audio.dataset.src !== src) { audio.src = src; audio.dataset.src = src; } audio.playbackRate = PACE[S.pace]; }
function startAt(k, stopAtEnd) {
  PL.cur = k; const s = PL.sents[k]; loadPara(s.pid);
  const t0 = Math.max(0, sentSpan(k)[0] - .05);
  if (audio.readyState >= 1) { try { audio.currentTime = t0; } catch (e) {} } else audio.addEventListener('loadedmetadata', () => { try { audio.currentTime = t0; } catch (e) {} }, { once: true });
  PL.state = 'playing'; audio.play().then(() => { SFX.duck(true); playIcon(); }).catch(() => { PL.state = 'stopped'; playIcon(); });
  PL.stopAt = stopAtEnd ? k : null; setScene(k); hilite();
}
function playIcon() { const b = $('#bPlay'); if (b) b.innerHTML = PL && PL.state === 'playing' ? ICON.pause : ICON.play; setBulby(PL && PL.state === 'playing' ? 'listen' : 'think'); }
function stopAudio() { audio.pause(); if (PL) { PL.state = 'stopped'; PL.stopAt = null; } SFX.duck(false); playIcon(); }
function togglePlay() {
  SFX.init();
  if (!PL) return;
  if (PL.state === 'playing') { audio.pause(); PL.state = 'paused'; SFX.duck(false); playIcon(); return; }
  if (PL.state === 'paused') { audio.play().then(() => { PL.state = 'playing'; SFX.duck(true); playIcon(); }).catch(() => {}); return; }
  if (!useListen()) return;
  if (PL.cur >= PL.sents.length - 1 && PL.endedAll) PL.cur = 0;
  PL.endedAll = false; startAt(PL.cur, false);
}
function again() { SFX.init(); if (!PL || !useListen()) return; startAt(PL.cur, true); }
audio.addEventListener('timeupdate', tick);
['loadedmetadata', 'play'].forEach(ev => audio.addEventListener(ev, () => { audio.playbackRate = PACE[S.pace]; }));
audio.addEventListener('ended', () => { if (!PL) return; nextPara(); });
function nextPara() {
  const s = PL.sents[PL.cur]; let k = PL.cur; while (k < PL.sents.length && PL.sents[k].pid === s.pid) k++;
  if (PL.stopAt !== null) { done1(); return; }
  if (k < PL.sents.length) startAt(k, false); else { finishedAll(); }
}
function done1() { audio.pause(); PL.state = 'stopped'; PL.stopAt = null; SFX.duck(false); playIcon(); if (R().mode === 'focus' && textOpen() && !$('#text')) renderText(); if (PL.onEnd) { const f = PL.onEnd; PL.onEnd = null; f(); } }
function finishedAll() {
  audio.pause(); PL.state = 'stopped'; PL.endedAll = true; SFX.duck(false); playIcon();
  $$('#segs i').forEach(i => i.classList.add('done'));
  if (!RS().heard) { RS().heard = true; save(); if (R().mode === 'focus') { renderText(); toast('The full text is open now.'); SFX.play('reveal'); } }
  const t = curTask(); if (t && t.type === 'catch') { const fb = $('#catchFin'); if (fb) fb.disabled = false; }
}
function tick() {
  if (!PL || PL.state !== 'playing') return;
  const s = PL.sents[PL.cur], ct = audio.currentTime, A_ = al(s.pid);
  // move to the sentence that contains ct within this paragraph
  let k = PL.cur;
  while (k + 1 < PL.sents.length && PL.sents[k + 1].pid === s.pid && ct >= al(s.pid).sents[PL.sents[k + 1].si][0] - .02) k++;
  if (PL.stopAt !== null && k !== PL.stopAt) { done1(); return; }
  if (PL.stopAt !== null && ct >= A_.sents[s.si][1] + .25) { done1(); return; }
  if (k !== PL.cur) { PL.cur = k; setScene(k); }
  hilite(ct);
}
function hilite(ct) {
  if (!PL) return; const s = PL.sents[PL.cur];
  $$('#segs i').forEach((el, k) => { el.classList.toggle('done', k < PL.cur || (PL.endedAll)); const b = el.firstChild; if (k === PL.cur && ct !== undefined) { const sp = sentSpan(k); b.style.width = Math.min(100, Math.max(0, (ct - sp[0]) / (sp[1] - sp[0]) * 100)) + '%'; } else b.style.width = ''; });
  const info = $('#sInfo'); if (info) info.textContent = `Sentence ${PL.cur + 1} of ${PL.sents.length}`;
  const sid = s.pid + '.' + s.si;
  $$('#text .s.cur').forEach(e => { if (e.dataset.sid !== sid) e.classList.remove('cur'); });
  const se = $(`#text .s[data-sid="${sid}"]`);
  if (se && !se.classList.contains('cur')) { se.classList.add('cur'); if (PL.state === 'playing') { const tx = $('#text'); if (tx && innerWidth > 900) { const top = se.offsetTop - tx.offsetTop - 40; tx.scrollTo({ top, behavior: 'smooth' }); } else if (tx && $('.ws').dataset.tab === 'read') se.scrollIntoView({ block: 'center', behavior: 'smooth' }); } }
  if (ct !== undefined) {
    const W = al(s.pid).words; let wi = -1; for (let i = 0; i < W.length; i++) if (ct >= W[i].t0 - .03 && ct < W[i].t1 + .08) { wi = i; break; }
    $$('#text .w.lit').forEach(e => e.classList.remove('lit'));
    if (wi >= 0) { const we = $(`#text p[data-p="${s.pid}"] .w[data-w="${wi}"]`); if (we) we.classList.add('lit'); }
  }
  const f = $('#fline');
  if (f && R().mode === 'focus' && !textOpen() && PL.state !== 'stopped' && f.dataset.k != PL.cur) { f.dataset.k = PL.cur; f.innerHTML = D.paras[s.pid].sents[s.si].html; $$('.fact', f).forEach(x => x.classList.add('plain')); f.style.animation = 'none'; void f.offsetWidth; f.style.animation = ''; $$('#focus .ghost i').forEach((g, k) => g.classList.toggle('d', k < PL.cur)); }
}
function segJump(k) { SFX.init(); if (PL.state === 'playing') { startAt(+k, false); return; } if (!useListen()) return; startAt(+k, false); }
// sentence player for chain task
function playSentence(id, cb) {
  const k = PL.sents.findIndex(s => s.id === id);
  if (k < 0) { // sentence outside passage (not expected)
    return; }
  PL.onEnd = cb || null; startAt(k, true);
}

// ---------------- shadowing ----------------
async function shadow() {
  SFX.init(); const box = $('#shadowBox'), b = $('#bShadow');
  if (REC.active) { recStop(); return; }
  stopAudio();
  const s = PL.sents[PL.cur], label = `${R().name} · Shadow · sentence ${PL.cur + 1}`;
  box.classList.remove('hide'); box.innerHTML = `<b style="color:var(--coral)">Recording…</b> Say the sentence. Tap the mic again to stop.`;
  b.classList.add('on');
  const ok = await recStart(label, null, null, take => {
    b.classList.remove('on');
    box.innerHTML = `<span><b>Your voice:</b></span><audio controls src="${URL.createObjectURL(take.blob)}"></audio><button class="smallbtn" data-a="again">${ICON.replay} Original</button>`;
  });
  if (!ok) { b.classList.remove('on'); box.innerHTML = 'The microphone is not available. Allow the microphone in your browser and try again.'; }
}

// ---------------- tasks ----------------
const curTask = () => R().tasks[RS().task];
function taskState() { const rs = RS(), k = R().id + '_' + rs.task; return rs.tasks[k] = rs.tasks[k] || {}; }
let bulT;
function setBulby(m) { const im = $('#bulby'); if (!im) return; im.src = A('char_bulby_' + m + '.webp'); if (m === 'cheer' || m === 'oops') { im.classList.remove('bounce'); void im.offsetWidth; im.classList.add('bounce'); clearTimeout(bulT); bulT = setTimeout(() => setBulby(PL && PL.state === 'playing' ? 'listen' : 'think'), 1600); } }
function fb(ok, msg) { const f = $('#fb'); if (!f) return; f.className = 'fb ' + (ok ? 'ok' : 'bad'); f.textContent = msg; setBulby(ok ? 'cheer' : 'oops'); SFX.play(ok ? 'ok' : 'bad'); }
function renderTask() {
  const r = R(), rs = RS(), el = $('#task'); if (!el) return;
  const bd = $('#tabBd'); if (bd) bd.textContent = rs.done ? '✓' : `${rs.task + 1}/${r.tasks.length}`;
  if (rs.done) { roundEnd(); return; }
  const t = curTask(), st = taskState();
  el.innerHTML = `<div class="thead"><img id="bulby" src="${A('char_bulby_think.webp')}" alt=""><div><div class="tn">Task ${rs.task + 1} of ${r.tasks.length}</div><h3>${t.title}</h3><p class="ins">${t.ins}</p></div>
    <div class="tdots">${r.tasks.map((_, k) => `<i class="${k < rs.task ? 'ok' : k === rs.task ? 'on' : ''}"></i>`).join('')}</div></div>
    <div class="tbody" id="tb"></div>
    <div class="tfoot"><span class="fb" id="fb"></span><span class="score" id="tscore"></span><button class="cbtn n hide" id="bNext" data-a="nextTask">${rs.task + 1 < r.tasks.length ? 'Next task →' : 'Finish round →'}</button></div>`;
  TASK[t.type].render(t, st, $('#tb'));
  if (st.complete) showNext();
  markTargets();
}
function showNext() { const b = $('#bNext'); if (b) b.classList.remove('hide'); }
function complete(st, score) { st.complete = true; st.score = score; save(); showNext(); $('#tscore').textContent = `Score: ${Math.round(score * 100)}%`; }
function nextTask() {
  const r = R(), rs = RS();
  if (rs.task + 1 < r.tasks.length) { rs.task++; save(); SFX.play('flip'); renderTask(); renderText(); tabTo('task'); return; }
  // finish round
  const sc = r.tasks.map((_, k) => (rs.tasks[r.id + '_' + k] || {}).score || 0), avg = sc.reduce((a, b) => a + b, 0) / sc.length;
  rs.done = true; rs.stars = avg >= .85 ? 3 : avg >= .6 ? 2 : 1; rs.avg = avg;
  if (r.id === 'r4') { const d = new Date(), add = n => { const x = new Date(d); x.setDate(x.getDate() + n); return x.toDateString(); }; S.review = [add(1), add(3), add(15)]; }
  save(); SFX.play('power'); setTimeout(() => SFX.play('medal'), 1300); steps(); renderText(); setScene(PL.cur); roundEnd();
}
function roundEnd() {
  const r = R(), rs = RS(), med = ['bronze', 'silver', 'gold'][rs.stars - 1];
  const nxt = S.round + 1 < D.rounds.length;
  $('#task').innerHTML = `<div class="thead"><img id="bulby" src="${A('char_bulby_cheer.webp')}" alt=""><div><div class="tn">${r.name} complete</div><h3>${r.title}</h3></div></div>
   <div class="tbody endc"><img class="medal" src="${A('ui_badge_' + med + '.webp')}" alt=""><div class="stars">${'★'.repeat(rs.stars)}${'☆'.repeat(3 - rs.stars)}</div><h3>${['Good start!', 'Well done!', 'Excellent memory!'][rs.stars - 1]}</h3>
   <p>Your score: <b>${Math.round((rs.avg || 0) * 100)}%</b></p>
   ${r.id === 'r4' && S.review ? `<p><b>Spaced repetition:</b> read and listen to this article again on these days.</p><div class="plan">${S.review.map((d, i) => `<div><b>Day ${[1, 3, 15][i]}</b>${d}</div>`).join('')}</div>` : ''}
   ${r.mode === 'hidden' ? '<p>The text is open now. Read it and check your memory.</p>' : ''}
   <div class="actions" style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:10px">
     <button class="cbtn g" data-a="redo">${ICON.restart} Play this round again</button>
     ${nxt ? `<button class="cbtn" data-a="round" data-i="${S.round + 1}">Next: ${D.rounds[S.round + 1].title} →</button>` : `<button class="cbtn t" data-a="stage" data-i="1">Go to Section 2 →</button>`}</div></div>`;
}
function redo() { const i = S.round; S.rounds[i] = { task: 0, done: false, stars: 0, tasks: {}, heard: false, used: 0, visited: true }; save(); steps(); roundView(i); }
function tabTo(v) { const ws = $('.ws'); if (!ws || innerWidth > 900) return; ws.dataset.tab = v; $$('.mtabs button').forEach(b => b.classList.toggle('on', b.dataset.v === v)); window.scrollTo({ top: 0 }); }

const TASK = {};
// --- Word Catch
TASK.catch = {
  render(t, st, el) {
    st.got = st.got || {};
    el.innerHTML = `<div class="chips" id="cw">${t.words.map(w => `<span class="chip ${st.got[w] ? 'got' : ''}" data-w="${w}">${w}</span>`).join('')}</div>
     <div class="catchinfo">${ICON.ear} The words are <b style="color:var(--violet)">underlined in purple</b> in the text. Tap a word at the moment you hear it.</div>
     <p style="margin-top:14px"><button class="cbtn g" id="catchFin" data-a="catchFin" ${PL.endedAll || st.complete ? '' : 'disabled'}>I’m done listening</button></p>`;
    this.upd(st, t);
  },
  upd(st, t) { const n = Object.keys(st.got).length; $('#tscore') && ($('#tscore').textContent = `Caught ${n} of ${t.words.length}`); if (n === t.words.length && !st.complete) { complete(st, 1); fb(true, 'You caught every word!'); } },
  tap(el) {
    const t = curTask(), st = taskState(), k = el.dataset.t; if (st.complete && st.got[k]) return;
    if (PL.state !== 'playing') { toast('Press play first. Tap the word when you hear it.'); return; }
    const pid = el.closest('p').dataset.p, wi = +el.dataset.w, W = al(pid).words[wi], s = PL.sents[PL.cur];
    const ct = audio.currentTime;
    if (s.pid === pid && W && ct >= W.t0 - .6 && ct <= W.t1 + 3) {
      if (!st.got[k]) { st.got[k] = 1; save(); SFX.play('catch'); $$(`#text .tgt[data-t="${k}"]`).forEach(e => e.classList.add('got')); const c = $(`#cw [data-w="${k}"]`); if (c) c.classList.add('got'); setBulby('cheer'); this.upd(st, t); }
    } else { el.classList.remove('miss'); void el.offsetWidth; el.classList.add('miss'); SFX.play('wrongtap'); toast(s.pid === pid && W && ct < W.t0 ? 'Not yet — wait until you hear it.' : 'Too late — catch it next time.', 1400); }
  },
  fin() { const t = curTask(), st = taskState(); if (st.complete) return; const n = Object.keys(st.got).length; complete(st, n / t.words.length); fb(n > 0, n ? `You caught ${n} of ${t.words.length} words.` : 'Try to catch some words next time.'); }
};
// --- Matching (key vocabulary, phrasal verbs)
function matchRender(t, st, el, withImg) {
  st.ok = st.ok || []; st.err = st.err || 0; st.order = st.order || shuffle(t.pairs.map((_, i) => i));
  el.innerHTML = `<div class="mgrid"><div class="mcol" id="mL">${t.pairs.map((p, i) => `<button class="mi ${st.ok.includes(i) ? 'ok' : ''}" data-a="mL" data-i="${i}">${withImg ? `<img src="${A(p[2])}" alt="">` : ''}<b>${p[0]}</b></button>`).join('')}</div>
    <div class="mcol" id="mR">${st.order.map(i => `<button class="mi ${st.ok.includes(i) ? 'ok' : ''}" data-a="mR" data-i="${i}"><span class="k">${st.ok.includes(i) ? '✓' : ''}</span>${t.pairs[i][1]}</button>`).join('')}</div></div>`;
  st.sel = null;
}
function matchClick(side, i) {
  const t = curTask(), st = taskState(); i = +i; if (st.ok.includes(i)) return;
  if (side === 'L') { st.sel = i; $$('#mL .mi').forEach(b => b.classList.toggle('sel', +b.dataset.i === i)); SFX.play('tap'); return; }
  if (st.sel === null || st.sel === undefined) { toast('First choose a word on the left.'); return; }
  if (st.sel === i) { st.ok.push(i); $$(`.mi[data-i="${i}"]`).forEach(b => { b.classList.remove('sel'); b.classList.add('ok'); }); $(`#mR [data-i="${i}"] .k`).textContent = '✓'; fb(true, 'Correct!'); st.sel = null; save(); }
  else { st.err++; const b = $(`#mR [data-i="${i}"]`); b.classList.remove('bad'); void b.offsetWidth; b.classList.add('bad'); fb(false, 'Not this one. Try again.'); }
  if (st.ok.length === t.pairs.length) complete(st, Math.max(0, 1 - st.err / (t.pairs.length * 2)));
}
TASK.match = { render: (t, st, el) => matchRender(t, st, el, true) };
TASK.phrasal = { render: (t, st, el) => matchRender(t, st, el, false) };
// --- Multiple choice (reveals blurred facts)
function openFact(f) { const st = RS(); st.tasks.facts = st.tasks.facts || {}; if (!st.tasks.facts[f]) { st.tasks.facts[f] = 1; save(); $$(`#text .fact[data-f="${f}"]`).forEach(e => e.classList.add('open')); setTimeout(() => SFX.play('reveal'), 350); } }
TASK.mcq = {
  render(t, st, el) {
    st.a = st.a || {}; st.tries = st.tries || {};
    el.innerHTML = t.items.map((q, i) => `<div class="q" data-q="${i}"><div class="qt"><span class="qn">${i + 1}</span><span>${gl(q[0])}</span></div><div class="opts">${q[1].map((o, j) => `<button class="opt ${st.a[i] !== undefined && j === q[2] ? 'ok' : ''}" data-a="mcq" data-i="${i}" data-j="${j}" ${st.a[i] !== undefined ? 'disabled' : ''}><span class="l">${'abc'[j]}</span>${o}</button>`).join('')}</div><div class="ans" id="an${i}"></div></div>`).join('');
  },
  pick(i, j) {
    const t = curTask(), st = taskState(), q = t.items[i]; i = +i; j = +j; if (st.a[i] !== undefined) return;
    const b = $(`.opt[data-i="${i}"][data-j="${j}"]`);
    if (j === q[2]) { st.a[i] = (st.tries[i] || 0) === 0 ? 1 : .5; b.classList.add('ok'); $$(`.opt[data-i="${i}"]`).forEach(x => x.disabled = true); fb(true, 'Correct! The fact is open in the text.'); openFact(q[3]); }
    else { st.tries[i] = (st.tries[i] || 0) + 1; b.classList.add('bad'); b.disabled = true;
      if (st.tries[i] >= 2) { st.a[i] = 0; $$(`.opt[data-i="${i}"]`).forEach(x => x.disabled = true); $(`.opt[data-i="${i}"][data-j="${q[2]}"]`).classList.add('ok'); $('#an' + i).textContent = 'The answer is ' + 'abc'[q[2]] + '. ' + q[1][q[2]] + '.'; fb(false, 'Look at the answer and listen again.'); openFact(q[3]); }
      else fb(false, 'Not quite. Listen again and try once more.'); }
    save(); if (Object.keys(st.a).length === t.items.length) complete(st, Object.values(st.a).reduce((a, b) => a + b, 0) / t.items.length);
  }
};
// --- Type the missing number/word
const disp = q => q[1][0].replace(/^[a-z]/, c => c.toUpperCase());
TASK.type = {
  render(t, st, el) {
    st.a = st.a || {}; st.tries = st.tries || {};
    el.innerHTML = t.items.map((q, i) => { const [a, b] = q[0].split('___'); return `<div class="gap"><span class="qn" style="width:26px;height:26px;border-radius:50%;background:var(--navy);color:#fff;display:grid;place-items:center;font-size:.8rem">${i + 1}</span>${a}<input id="ty${i}" data-i="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" ${st.a[i] !== undefined ? `value="${esc(disp(q))}" disabled class="ok"` : ''}>${b}</div>`; }).join('') +
      `<button class="cbtn t" data-a="typeCheck">Check</button>`;
  },
  check() {
    const t = curTask(), st = taskState(); let any = false;
    t.items.forEach((q, i) => { if (st.a[i] !== undefined) return; const inp = $('#ty' + i), v = norm(inp.value); if (!v) return; any = true;
      if (q[1].includes(v)) { st.a[i] = (st.tries[i] || 0) ? .5 : 1; inp.className = 'ok'; inp.disabled = true; openFact(q[2]); }
      else { st.tries[i] = (st.tries[i] || 0) + 1; inp.className = 'bad'; if (st.tries[i] >= 2) { st.a[i] = 0; inp.value = disp(q); inp.className = 'ok'; inp.disabled = true; openFact(q[2]); } } });
    if (!any) { toast('Write your answers first.'); return; }
    const all = Object.keys(st.a).length === t.items.length, wrong = t.items.some((q, i) => $('#ty' + i).classList.contains('bad'));
    fb(!wrong, wrong ? 'Some answers are not right. Listen again and try.' : all ? 'All correct!' : 'Correct so far!'); save();
    if (all) complete(st, Object.values(st.a).reduce((a, b) => a + b, 0) / t.items.length);
  }
};
// --- True / False + prove it
TASK.tf = {
  render(t, st, el) {
    st.a = st.a || {}; st.p = st.p || {}; st.tries = st.tries || {};
    el.innerHTML = t.items.map((q, i) => `<div class="q"><div class="qt"><span class="qn">${i + 1}</span><span>${gl(q[0])}</span></div>
      <div class="tf"><button data-a="tf" data-i="${i}" data-v="1" class="${st.a[i] !== undefined && q[1] ? 'ok' : ''}">True</button><button data-a="tf" data-i="${i}" data-v="0" class="${st.a[i] !== undefined && !q[1] ? 'ok' : ''}">False</button></div>
      <div id="pv${i}">${this.pv(q, i, st)}</div></div>`).join('');
  },
  pv(q, i, st) {
    if (st.a[i] === undefined) return '';
    if (st.p[i]) return `<div class="ans">${ICON.hint} ${q[3]}</div>`;
    return textOpen() ? `<div class="prove">${ICON.hand} Now tap the sentence in the text that proves it. <button class="smallbtn" data-a="prove" data-i="${i}">Choose sentence</button></div>` : `<div class="prove">${ICON.lock} Listen to the whole passage to open the text, then prove your answer.</div>`;
  },
  pick(i, v) {
    const t = curTask(), st = taskState(), q = t.items[+i]; i = +i; if (st.a[i] !== undefined) return;
    const ok = (v === '1') === q[1], b = $(`[data-a=tf][data-i="${i}"][data-v="${v}"]`);
    if (ok) { st.a[i] = (st.tries[i] || 0) ? .5 : 1; b.classList.add('ok'); fb(true, 'Correct! Now find the proof.'); }
    else { st.tries[i] = (st.tries[i] || 0) + 1; b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 700);
      if (st.tries[i] >= 2) { st.a[i] = 0; $(`[data-a=tf][data-i="${i}"][data-v="${q[1] ? 1 : 0}"]`).classList.add('ok'); fb(false, `It is ${q[1] ? 'True' : 'False'}. Find the proof.`); } else fb(false, 'Not quite. Think again.'); }
    $('#pv' + i).innerHTML = this.pv(q, i, st); save(); this.chk();
  },
  prove(i) { if (!textOpen()) return; PL.picking = +i; const tx = $('#text'); if (tx) tx.classList.add('pick'); tabTo('read'); toast('Tap the sentence that proves your answer.', 2200); SFX.play('highlight'); },
  chooseSentence(sid) {
    const t = curTask(), st = taskState(), i = PL.picking, q = t.items[i]; const el = $(`#text .s[data-sid="${sid}"]`);
    if (sid === q[2]) { st.p[i] = 1; el.classList.add('proof'); setTimeout(() => el.classList.remove('proof'), 2500); fb(true, 'Yes! That sentence proves it.'); SFX.play('highlight'); PL.picking = null; $('#text').classList.remove('pick'); tabTo('task'); $('#pv' + i).innerHTML = this.pv(q, i, st); save(); this.chk(); }
    else { el.classList.remove('wrongpick'); void el.offsetWidth; el.classList.add('wrongpick'); st.pw = (st.pw || 0) + 1; save();
      if (st.pw >= 6) { /* help after many misses */ const pe = $(`#text .s[data-sid="${q[2]}"]`); pe && pe.classList.add('proof'); } fb(false, 'Not this sentence. Read again.'); }
  },
  chk() { const t = curTask(), st = taskState(); const n = t.items.length; if (Object.keys(st.a).length === n && Object.keys(st.p).length === n) complete(st, Math.max(0, Object.values(st.a).reduce((a, b) => a + b, 0) / n - Math.min(.2, (st.pw || 0) * .02))); }
};
// --- Memory phrases (Exercise 5)
TASK.memphrase = {
  render(t, st, el) {
    st.w = st.w || {}; st.m = st.m || {}; st.err = st.err || 0; if (st.act === undefined) st.act = 0;
    el.innerHTML = `<p style="margin-top:0"><b>Meanings:</b> 1. ${t.meanings[0]} &nbsp;·&nbsp; 2. ${t.meanings[1]}</p><div class="chips" id="bank" style="margin-bottom:14px">${t.bank.map(w => `<button class="chip ${Object.values(st.w).includes(w) ? 'used' : ''}" data-a="bank" data-w="${w}">${w}</button>`).join('')}</div>` +
      t.items.map((q, i) => { const [a, b] = q[0].split('___'); return `<div class="mp" data-i="${i}"><span class="qn" style="width:26px;height:26px;border-radius:50%;background:${i === st.act && !st.w[i] ? 'var(--violet)' : 'var(--navy)'};color:#fff;display:grid;place-items:center;font-size:.8rem">${i + 1}</span>
        <span>${a}<span class="slot ${st.w[i] ? 'ok' : ''}" data-a="slot" data-i="${i}">${st.w[i] || '&nbsp;'}</span>${b} <small style="color:var(--mut);font-weight:800">(${q[3]})</small></span>
        <div class="mean">Meaning: <button data-a="mean" data-i="${i}" data-v="0" class="${st.m[i] && q[2] === 0 ? 'ok' : ''}">1</button><button data-a="mean" data-i="${i}" data-v="1" class="${st.m[i] && q[2] === 1 ? 'ok' : ''}">2</button></div></div>`; }).join('');
  },
  bank(w) {
    const t = curTask(), st = taskState(); let i = st.act; if (st.w[i]) i = t.items.findIndex((_, k) => !st.w[k]); if (i < 0) return;
    if (t.items[i][1] === w) { st.w[i] = w; SFX.play('snap'); fb(true, 'Correct!'); st.act = t.items.findIndex((_, k) => !st.w[k]); }
    else { st.err++; fb(false, `“${w}” does not fit here.`); }
    save(); this.render(t, st, $('#tb')); this.chk();
  },
  slot(i) { const st = taskState(); if (st.w[+i]) return; st.act = +i; save(); this.render(curTask(), st, $('#tb')); },
  mean(i, v) { const t = curTask(), st = taskState(); i = +i; if (st.m[i]) return; if (+v === t.items[i][2]) { st.m[i] = 1; fb(true, 'Correct meaning!'); } else { st.err++; fb(false, 'Think again: a thing you remember, or the ability?'); } save(); this.render(t, st, $('#tb')); this.chk(); },
  chk() { const t = curTask(), st = taskState(), n = t.items.length; if (Object.keys(st.w).length === n && Object.keys(st.m).length === n && !st.complete) complete(st, Math.max(0, 1 - st.err / (n * 3))); }
};
// --- Find the words (live letters)
function liveHTML(v, ans) { const a = ans[0]; let best = a; ans.forEach(x => { if (norm(x).startsWith(norm(v))) best = x; }); best = best.replace(/^a /, ''); const t = v.toLowerCase(); let h = ''; for (let k = 0; k < best.length; k++) { const c = best[k]; h += k < t.length ? `<span class="${t[k] === c.toLowerCase() ? 'g' : 'r'}">${esc(t[k])}</span>` : `<span class="e">${c === ' ' || c === '-' ? c : '_'}</span>`; } return h; }
TASK.findword = {
  render(t, st, el) {
    st.a = st.a || {}; st.h = st.h || {};
    el.innerHTML = t.items.map((q, i) => `<div class="fw"><div class="d"><span class="qn" style="display:inline-grid;width:24px;height:24px;border-radius:50%;background:var(--navy);color:#fff;place-items:center;font-size:.78rem;margin-right:6px">${i + 1}</span>${q[0]} <span class="p">${q[2]}</span></div>
      <div class="lettr">${st.a[i] !== undefined ? `<b style="color:${st.a[i] ? 'var(--ok)' : 'var(--bad)'}">${q[1][0].replace(/^a /, '')}</b> ${st.a[i] ? '✓' : '(answer shown)'}` : `<input data-i="${i}" id="fw${i}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="type here"><span class="live" id="lv${i}">${liveHTML('', q[1])}</span>
        <button class="smallbtn" data-a="fwHint" data-i="${i}">${ICON.hint} Hint</button><button class="smallbtn" data-a="fwShow" data-i="${i}">Show</button>`}</div></div>`).join('');
  },
  input(inp) {
    const t = curTask(), st = taskState(), i = +inp.dataset.i, q = t.items[i];
    $('#lv' + i).innerHTML = liveHTML(inp.value, q[1]);
    if (q[1].map(norm).includes(norm(inp.value))) { st.a[i] = st.h[i] ? .5 : 1; save(); fb(true, 'Correct!'); this.render(t, st, $('#tb')); this.chk(); const nx = $('.fw input'); if (nx) nx.focus(); }
  },
  hint(i) { const t = curTask(), st = taskState(), q = t.items[+i], inp = $('#fw' + i), a = q[1][0].replace(/^a /, ''); st.h[i] = 1; inp.value = a.slice(0, Math.min(a.length - 1, (norm(inp.value) === norm(a.slice(0, inp.value.length)) ? inp.value.length : 0) + 1)); this.input(inp); inp.focus(); SFX.play('tap'); save(); },
  show(i) { const t = curTask(), st = taskState(); st.a[+i] = 0; save(); fb(false, 'Remember this word for next time.'); this.render(t, st, $('#tb')); this.chk(); },
  chk() { const t = curTask(), st = taskState(); if (Object.keys(st.a).length === t.items.length && !st.complete) complete(st, Object.values(st.a).reduce((a, b) => a + b, 0) / t.items.length); }
};
// --- Sentence chain
TASK.chain = {
  render(t, st, el) {
    st.ok = st.ok || {}; st.b = st.b || {}; st.err = st.err || {}; st.ls = st.ls || {}; st.mix = st.mix || {};
    el.innerHTML = t.items.map((q, i) => { st.mix[i] = st.mix[i] || shuffle(q[1].map((_, k) => k)); st.b[i] = st.b[i] || []; const done = st.ok[i] !== undefined;
      return `<div class="chainq"><div class="top2"><span class="qn" style="display:inline-grid;width:26px;height:26px;border-radius:50%;background:var(--navy);color:#fff;place-items:center;font-size:.8rem">${i + 1}</span>
        <button class="smallbtn" data-a="chainL" data-i="${i}" ${done || (st.ls[i] || 0) >= 2 ? 'disabled' : ''}>${ICON.ear} Listen (${2 - (st.ls[i] || 0)} left)</button></div>
        <div class="built ${done ? 'ok' : ''}" id="cb${i}">${done ? q[1].map(p => `<span class="piece in">${p}</span>`).join('') : st.b[i].map(k => `<button class="piece in" data-a="chainOut" data-i="${i}" data-k="${k}">${q[1][k]}</button>`).join('')}</div>
        ${done ? '' : `<div class="chips">${st.mix[i].filter(k => !st.b[i].includes(k)).map(k => `<button class="piece" data-a="chainIn" data-i="${i}" data-k="${k}">${q[1][k]}</button>`).join('')}</div>`}</div>`; }).join('');
  },
  listen(i) { const t = curTask(), st = taskState(); st.ls[i] = (st.ls[i] || 0) + 1; save(); SFX.init(); playSentence(t.items[+i][0], () => this.render(t, st, $('#tb'))); this.render(t, st, $('#tb')); },
  put(i, k, into) {
    const t = curTask(), st = taskState(), q = t.items[+i]; i = +i; k = +k;
    if (into) st.b[i].push(k); else st.b[i] = st.b[i].filter(x => x !== k); SFX.play('snap');
    if (st.b[i].length === q[1].length) {
      if (st.b[i].every((x, n) => x === n)) { st.ok[i] = st.err[i] ? Math.max(.3, 1 - st.err[i] * .3) : 1; SFX.play('chain'); fb(true, 'Perfect order!'); }
      else { st.err[i] = (st.err[i] || 0) + 1; fb(false, st.err[i] >= 3 ? 'Here is the correct order.' : 'The order is not right. Try again.'); if (st.err[i] >= 3) st.ok[i] = 0; else st.b[i] = []; }
    }
    save(); this.render(t, st, $('#tb')); if (Object.keys(st.ok).length === t.items.length && !st.complete) complete(st, Object.values(st.ok).reduce((a, b) => a + b, 0) / t.items.length);
  }
};
// --- Word forms
TASK.forms = {
  render(t, st, el) {
    st.a = st.a || {}; st.e = st.e || {};
    el.innerHTML = t.items.map((q, i) => { const [a, b] = q[0].split('___'); return `<div class="form"><div class="fs"><span class="qn" style="display:inline-grid;width:24px;height:24px;border-radius:50%;background:var(--navy);color:#fff;place-items:center;font-size:.78rem;margin-right:6px">${i + 1}</span>${a}<u class="${st.a[i] !== undefined ? 'ok' : ''}">${st.a[i] !== undefined ? q[1][q[2]] : '?'}</u>${b}</div>
      ${st.a[i] !== undefined ? '' : `<div class="chips">${q[1].map((o, j) => `<button class="chip" data-a="form" data-i="${i}" data-j="${j}">${o}</button>`).join('')}</div>`}</div>`; }).join('');
  },
  pick(i, j, btn) { const t = curTask(), st = taskState(), q = t.items[+i]; i = +i;
    if (+j === q[2]) { st.a[i] = st.e[i] ? .5 : 1; fb(true, 'Correct!'); save(); this.render(t, st, $('#tb')); }
    else { st.e[i] = (st.e[i] || 0) + 1; btn.classList.add('used'); btn.disabled = true; fb(false, 'Not this form. Try again.'); if (st.e[i] >= 2) { st.a[i] = 0; save(); this.render(t, st, $('#tb')); } }
    if (Object.keys(st.a).length === t.items.length && !st.complete) complete(st, Object.values(st.a).reduce((a, b) => a + b, 0) / t.items.length); }
};

// ---------------- recorder (in-page) ----------------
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
  REC.chunks = []; REC.text = ''; REC.t0 = performance.now(); REC.active = true; REC.label = label;
  REC.mr.ondataavailable = e => e.data && e.data.size && REC.chunks.push(e.data);
  REC.mr.onstop = () => {
    REC.active = false; const blob = new Blob(REC.chunks, { type: REC.mr.mimeType || type || 'audio/webm' });
    REC.stream.getTracks().forEach(t => t.stop()); cancelAnimationFrame(REC.raf); SFX.duck(false);
    const it = { id: Date.now(), label, blob, dur: (performance.now() - REC.t0) / 1000, text: REC.text, ts: new Date().toLocaleString() };
    recSave(it); onDone && onDone(it);
  };
  SFX.play('rec'); SFX.duck(true); REC.mr.start();
  // live meter
  if (canvas) try { REC.ac = REC.ac || new (window.AudioContext || window.webkitAudioContext)(); const src = REC.ac.createMediaStreamSource(REC.stream); REC.an = REC.ac.createAnalyser(); REC.an.fftSize = 512; src.connect(REC.an);
    const x = canvas.getContext('2d'), buf = new Uint8Array(256); const draw = () => { const w = canvas.width = canvas.clientWidth, h = canvas.height = canvas.clientHeight; REC.an.getByteFrequencyData(buf); x.clearRect(0, 0, w, h); const n = 48, bw = w / n; for (let k = 0; k < n; k++) { const v = buf[k * 2] / 255, bh = Math.max(3, v * h * .9); x.fillStyle = `hsl(${170 + v * 160},70%,48%)`; x.fillRect(k * bw + 1, (h - bh) / 2, bw - 2, bh); } REC.raf = requestAnimationFrame(draw); }; draw(); } catch (e) {}
  // live transcript
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SR && onText) try { const sr = new SR(); REC.sr = sr; sr.lang = S.accent === 'UK' ? 'en-GB' : 'en-US'; sr.continuous = true; sr.interimResults = true;
    let fin = ''; sr.onresult = e => { let im = ''; for (let k = e.resultIndex; k < e.results.length; k++) { if (e.results[k].isFinal) fin += e.results[k][0].transcript + ' '; else im += e.results[k][0].transcript; } REC.text = (fin + im).trim(); onText(REC.text, false); };
    sr.onerror = () => {}; sr.onend = () => { if (REC.active) try { sr.start(); } catch (e) {} }; sr.start(); } catch (e) {}
  else if (onText) onText('', true);
  return true;
}
function recStop() { if (REC.sr) { try { REC.sr.onend = null; REC.sr.stop(); } catch (e) {} REC.sr = null; } if (REC.mr && REC.mr.state === 'recording') REC.mr.stop(); SFX.play('stop'); }
function drawer() {
  const d = $('#drawer'); const ext = b => b.type.includes('mp4') ? 'm4a' : b.type.includes('ogg') ? 'ogg' : 'webm';
  $('#takes').innerHTML = REC.items.length ? REC.items.map(t => { const u = URL.createObjectURL(t.blob); return `<li><div class="tk">${esc(t.label)}<span>${Math.floor(t.dur / 60)}:${String(Math.round(t.dur % 60)).padStart(2, '0')}</span></div><audio controls preload="metadata" src="${u}"></audio>
    <a class="cib" href="${u}" download="Super Memory - ${esc(t.label.replace(/[^A-Za-z0-9 ]+/g, ' ').trim())}.${ext(t.blob)}" title="Download">${ICON.down}</a><button class="cib" data-a="recDel" data-id="${t.id}" title="Delete">${ICON.trash}</button></li>`; }).join('') : '<li class="em">No recordings yet.</li>';
}

// ---------------- Section 2 ----------------
let tmr = null;
function stage(n) {
  stopAudio(); clearInterval(tmr); if (REC.active) recStop(); PL = null; S.view = 's2'; S.s2.stage = n; save(); steps();
  SFX.setAmb(n === 1 ? 'gym' : 'cafe');
  n === 1 ? stage1() : stage2();
}
function stageHead(bg, title, sub, bul) { return `<div class="stagehead" style="background-image:url('${A(bg)}')"><img src="${A(bul)}" alt=""><div class="in"><h2>${title}</h2><p>${sub}</p></div></div>`; }
function stage1() {
  const s = S.s2, cur = s.picked.find(i => !s.tipDone.includes(i));
  let h = stageHead('bg_memory_gym.jpg', 'Stage 1 · Memory Boosters', 'Choose three tips. Say how each one helps your memory.', 'char_bulby_cheer.webp');
  if (s.picked.length < 3) {
    h += `<p style="margin:16px 4px 0;font-weight:700">Choose 3 tips (${s.picked.length}/3).</p><div class="tips">${D.tips.map((t, i) => `<button class="tip ${s.picked.includes(i) ? 'sel' : ''} ${s.tipDone.includes(i) ? 'done' : ''}" data-a="tip" data-i="${i}">${s.picked.includes(i) ? `<span class="no">${s.picked.indexOf(i) + 1}</span>` : ''}<img src="${A(t[0])}" alt=""><b>${t[1]}</b></button>`).join('')}</div>`;
  } else if (cur === undefined) {
    h += `<div class="panel endc" style="margin-top:16px;padding:20px"><img class="medal" src="${A('ui_badge_gold.webp')}" alt=""><h3>Great talk!</h3><p>You explained three memory boosters. Your recordings are in <b>My recordings</b>.</p>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><button class="cbtn g" data-a="tipsAgain">Choose new tips</button><button class="cbtn t" data-a="stage" data-i="2">Next: Talk Time →</button></div></div>`;
  } else {
    const t = D.tips[cur];
    h += `<div class="speak"><div class="panel bigtip"><img src="${A(t[0])}" alt=""><h3>${s.picked.indexOf(cur) + 1}/3 · ${t[1]}</h3><p>${gl(t[2])}</p>
      <div class="frames"><b>Helpful sentences:</b>${D.frames.map(f => `<div>• ${f}</div>`).join('')}</div></div>
      ${recPanel(`Memory Boosters · ${t[1]}`, `Say 2–4 sentences about <b>${t[1]}</b>. How does it help your memory? Do you do it?`)}</div>`;
  }
  $('#main').innerHTML = `<section class="s2">${h}</section>`;
}
function recPanel(label, prompt) {
  return `<div class="panel recp" data-label="${esc(label)}"><div style="font-weight:700">${prompt}</div>
    <div class="recrow"><button class="recbig" data-a="s2rec" id="s2rec"><i></i></button><canvas class="wave" id="wave"></canvas><div class="ring" id="ring"><svg viewBox="0 0 64 64"><circle class="bg" cx="32" cy="32" r="27"/><circle class="fg" cx="32" cy="32" r="27" stroke-dasharray="169.6" stroke-dashoffset="169.6" id="ringfg"/></svg><b id="ringt">0:00</b></div></div>
    <div><div style="font-size:.85rem;font-weight:800;color:var(--mut);margin-bottom:4px">LIVE TEXT</div><div class="transcript" id="trans"><span class="ph">Press the red button and speak.</span></div></div>
    <div><div style="font-size:.85rem;font-weight:800;color:var(--mut);margin-bottom:4px">MEMORY WORDS YOU USED</div><div class="tw" id="tw">${D.targets.map(w => `<span data-w="${w}">${w}</span>`).join('')}</div></div>
    <div id="after"></div></div>`;
}
async function s2rec() {
  SFX.init(); const b = $('#s2rec'), panel = b.closest('.recp');
  if (REC.active) { recStop(); return; }
  clearInterval(tmr);
  const ok = await recStart(panel.dataset.label, $('#wave'), (txt, na) => {
    const tr = $('#trans'); if (!tr) return;
    if (na) { tr.innerHTML = '<span class="ph">Live text works in Chrome and Edge. Your voice is still recorded.</span>'; return; }
    let h = esc(txt); const used = new Set();
    D.targets.forEach(w => { const rx = new RegExp('\\b(' + w + '(s|es|ed|ing|ize|ization)?)\\b', 'gi'); if (rx.test(txt)) used.add(w); h = h.replace(rx, '<span class="hit">$1</span>'); });
    tr.innerHTML = h || '<span class="ph">Listening…</span>'; $$('#tw span').forEach(s => s.classList.toggle('got', used.has(s.dataset.w)));
  }, take => {
    b.classList.remove('on'); clearInterval(tmr);
    const words = (take.text || '').split(/\s+/).filter(Boolean).length;
    $('#after').innerHTML = `<div style="display:flex;flex-direction:column;gap:10px"><div><b>Listen to yourself:</b></div><audio controls src="${URL.createObjectURL(take.blob)}" style="width:100%"></audio>
      ${take.text ? `<div class="score">${words} words · ${Math.round(take.dur)} seconds</div>` : ''}
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="cbtn g" data-a="s2redo">${ICON.restart} Try again</button><button class="cbtn t" data-a="s2done">Save and continue →</button></div></div>`;
    SFX.play('ok');
  });
  if (!ok) { $('#trans').innerHTML = '<span class="ph">The microphone is not available. Allow the microphone in your browser settings and try again.</span>'; return; }
  b.classList.add('on'); $('#after').innerHTML = '';
  const t0 = Date.now(), max = S.s2.stage === 1 ? 60 : 90;
  tmr = setInterval(() => { const s = (Date.now() - t0) / 1000; $('#ringt').textContent = Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0'); $('#ringfg').style.strokeDashoffset = 169.6 * (1 - Math.min(1, s / max)); if (s >= max) { clearInterval(tmr); SFX.play('timeup'); recStop(); } }, 250);
}
function stage2() {
  const s = S.s2, qs = [D.warmup].concat(D.talk), lv = i => i === 0 ? ['Warm-up', ''] : i <= 4 ? ['Easy', ''] : i <= 9 ? ['Medium', 'm'] : ['Deep', 'd'];
  const i = s.q;
  $('#main').innerHTML = `<section class="s2">${stageHead('bg_talk_cafe.jpg', 'Stage 2 · Talk Time', 'Answer at least five questions. Think first, then speak.', 'char_bulby_wave.webp')}
    <div class="qlist">${qs.map((_, k) => `<button class="${k === i ? 'on' : ''} ${s.qDone.includes(k) ? 'done' : ''}" data-a="qpick" data-i="${k}" title="${lv(k)[0]}">${k === 0 ? 'W' : k}</button>`).join('')}<button class="smallbtn" data-a="qrand">Random question</button></div>
    <div class="speak"><div class="panel recp"><div class="qcard"><span class="lv ${lv(i)[1]}">${lv(i)[0]}</span><div>${gl(qs[i])}</div></div>
      <div class="timer"><div class="ring"><svg viewBox="0 0 64 64"><circle class="bg" cx="32" cy="32" r="27"/><circle class="fg" cx="32" cy="32" r="27" stroke-dasharray="169.6" stroke-dashoffset="0" id="thfg" style="stroke:var(--sun)"/></svg><b id="tht">20</b></div>
        <div><b>Think time: 20 seconds.</b><br><span style="color:var(--mut)">Plan two or three ideas. Then press record.</span><br><button class="smallbtn" data-a="think" style="margin-top:6px">Start thinking</button></div></div>
      <div style="color:var(--mut);font-size:.92rem">Answered: <b>${s.qDone.length}</b> · Goal: 5 ${s.qDone.length >= 5 ? '✓' : ''}</div></div>
      ${recPanel(`Talk Time · Question ${i === 0 ? 'W' : i}`, 'Speak for up to 90 seconds. Give reasons and examples.')}</div></section>`;
}
function think() {
  clearInterval(tmr); let n = 20; SFX.init();
  tmr = setInterval(() => { n--; const t = $('#tht'), f = $('#thfg'); if (!t) { clearInterval(tmr); return; } t.textContent = n; f.style.strokeDashoffset = 169.6 * (1 - n / 20); if (n <= 5 && n > 0) SFX.play('think'); if (n <= 0) { clearInterval(tmr); SFX.play('timeup'); toast('Time to speak! Press the red button.'); } }, 1000);
}
function s2done() {
  const s = S.s2;
  if (s.stage === 1) { const cur = s.picked.find(i => !s.tipDone.includes(i)); if (cur !== undefined) s.tipDone.push(cur); save(); SFX.play('medal'); steps(); stage1(); }
  else { if (!s.qDone.includes(s.q)) s.qDone.push(s.q); const all = 14; let n = s.q; for (let k = 1; k <= all; k++) { const c = (s.q + k) % all; if (!s.qDone.includes(c)) { n = c; break; } } s.q = n; save(); SFX.play(s.qDone.length === 5 ? 'power' : 'flip'); steps(); stage2(); if (s.qDone.length === 5) toast('Goal reached: five answers! Keep going if you like.', 2600); }
}

// ---------------- events ----------------
document.addEventListener('click', e => {
  const t = e.target.closest('[data-a], .tgt, #text.pick .s');
  if (!e.target.closest('#gpop') && !e.target.closest('.gw')) closePop();
  if (!e.target.closest('.sheetmenu') && !e.target.closest('[data-a=menu]')) $$('.sheetmenu').forEach(m => m.remove());
  if (!t) return;
  if (t.matches('#text.pick .s') && !t.dataset.a) { TASK.tf.chooseSentence(t.dataset.sid); return; }
  if (t.classList.contains('tgt') && curTask() && curTask().type === 'catch' && !RS().done) { e.preventDefault(); e.stopPropagation(); TASK.catch.tap(t); return; }
  const a = t.dataset.a; SFX.init();
  switch (a) {
    case 'home': stopAudio(); S.view = 'home'; save(); steps(); home(); break;
    case 'round': roundView(+t.dataset.i); break;
    case 'stage': stage(+t.dataset.i); break;
    case 'acc': S.accent = t.dataset.v; save(); syncCtl(); if (PL) { const was = PL.state; stopAudio(); audio.dataset.src = ''; if (was === 'playing') toast('Accent changed. Press play.'); } break;
    case 'pace': S.pace = t.dataset.v; save(); syncCtl(); break;
    case 'fx': SFX.setOn(!SFX.on); syncCtl(); break;
    case 'save': save(); toast('Progress saved.'); SFX.play('ok'); break;
    case 'restart': { const m = modal(`<img src="${A('char_bulby_oops.webp')}" alt=""><h3>Start again?</h3><p>Your scores will be cleared. Your recordings stay.</p><div style="display:flex;gap:10px;justify-content:center"><button class="cbtn g" data-a="mclose">Cancel</button><button class="cbtn" data-a="doRestart">Restart</button></div>`); break; }
    case 'doRestart': S = blank(); save(); $$('.modal').forEach(m => m.remove()); steps(); home(); break;
    case 'mclose': $$('.modal').forEach(m => m.remove()); break;
    case 'menu': { $$('.sheetmenu').forEach(m => m.remove()); const m = document.createElement('div'); m.className = 'sheetmenu';
      m.innerHTML = `<div class="row">Accent <div class="grp"><button data-a="acc" data-v="US">US</button><button data-a="acc" data-v="UK">UK</button></div></div>
        <div class="row">Pace <div class="grp"><button data-a="pace" data-v="slow">Slow</button><button data-a="pace" data-v="mid">Mid</button><button data-a="pace" data-v="normal">Normal</button></div></div>
        <div class="row">Volume <input type="range" min="0" max="1" step="0.05" value="${SFX.vol}" id="vol2"></div>
        <div class="row">Sound effects <div class="grp"><button data-a="fxOn" class="${SFX.on ? 'on' : ''}">On</button><button data-a="fxOff" class="${SFX.on ? '' : 'on'}">Off</button></div></div>
        <div class="act"><button data-a="save">${ICON.save} Save</button><button data-a="restart">${ICON.restart} Restart</button></div>`;
      document.body.appendChild(m); syncCtl(); break; }
    case 'fxOn': SFX.setOn(true); syncCtl(); $$('.sheetmenu [data-a^=fx]').forEach(b => b.classList.toggle('on', b.dataset.a === 'fxOn')); break;
    case 'fxOff': SFX.setOn(false); syncCtl(); $$('.sheetmenu [data-a^=fx]').forEach(b => b.classList.toggle('on', b.dataset.a === 'fxOff')); break;
    case 'recs': drawer(); $('#drawer').classList.add('open'); break;
    case 'recsClose': $('#drawer').classList.remove('open'); break;
    case 'recDel': recDel(t.dataset.id); break;
    case 'tab': tabTo(t.dataset.v); break;
    case 'play': togglePlay(); break;
    case 'again': again(); break;
    case 'seg': segJump(t.dataset.k); break;
    case 'shadow': shadow(); break;
    case 'gclose': closePop(); voice.pause(); break;
    case 'gsay': say(t.dataset.g); break;
    case 'nextTask': nextTask(); break;
    case 'redo': redo(); break;
    case 'catchFin': TASK.catch.fin(); break;
    case 'mL': matchClick('L', t.dataset.i); break;
    case 'mR': matchClick('R', t.dataset.i); break;
    case 'mcq': TASK.mcq.pick(t.dataset.i, t.dataset.j); break;
    case 'typeCheck': TASK.type.check(); break;
    case 'tf': TASK.tf.pick(t.dataset.i, t.dataset.v); break;
    case 'prove': TASK.tf.prove(t.dataset.i); break;
    case 'bank': TASK.memphrase.bank(t.dataset.w); break;
    case 'slot': TASK.memphrase.slot(t.dataset.i); break;
    case 'mean': TASK.memphrase.mean(t.dataset.i, t.dataset.v); break;
    case 'fwHint': TASK.findword.hint(t.dataset.i); break;
    case 'fwShow': TASK.findword.show(t.dataset.i); break;
    case 'chainL': TASK.chain.listen(t.dataset.i); break;
    case 'chainIn': TASK.chain.put(t.dataset.i, t.dataset.k, true); break;
    case 'chainOut': TASK.chain.put(t.dataset.i, t.dataset.k, false); break;
    case 'form': TASK.forms.pick(t.dataset.i, t.dataset.j, t); break;
    case 'tip': { const s = S.s2, i = +t.dataset.i; if (s.picked.includes(i)) s.picked = s.picked.filter(x => x !== i); else if (s.picked.length < 3) s.picked.push(i); SFX.play(s.picked.includes(i) ? 'snap' : 'tap'); save(); stage1(); break; }
    case 'tipsAgain': S.s2.picked = []; S.s2.tipDone = []; save(); stage1(); break;
    case 's2rec': s2rec(); break;
    case 's2redo': $('#after').innerHTML = ''; $('#trans').innerHTML = '<span class="ph">Press the red button and speak.</span>'; $$('#tw span').forEach(s => s.classList.remove('got')); $('#ringt').textContent = '0:00'; $('#ringfg').style.strokeDashoffset = 169.6; break;
    case 's2done': s2done(); break;
    case 'qpick': if (REC.active) recStop(); clearInterval(tmr); S.s2.q = +t.dataset.i; save(); SFX.play('flip'); stage2(); break;
    case 'qrand': { if (REC.active) recStop(); clearInterval(tmr); const left = Array.from({ length: 14 }, (_, k) => k).filter(k => !S.s2.qDone.includes(k) && k !== S.s2.q); S.s2.q = left.length ? left[Math.floor(Math.random() * left.length)] : Math.floor(Math.random() * 14); save(); SFX.play('flip'); stage2(); break; }
    case 'think': think(); break;
  }
}, true);
document.addEventListener('click', e => { const g = e.target.closest('.gw'); if (g && !g.dataset.a && !(g.closest('#text') && g.querySelector('.tgt'))) { if (g.closest('#text.pick')) return; gpop(g); } });
document.addEventListener('input', e => {
  if (e.target.id === 'vol' || e.target.id === 'vol2') { SFX.setVol(+e.target.value); syncCtl(); $$('#vol,#vol2').forEach(i => i.value = e.target.value); }
  if (e.target.matches('.fw input')) TASK.findword.input(e.target);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.matches('.gap input')) TASK.type.check();
  if (e.key === 'Escape') { closePop(); $$('.modal,.sheetmenu').forEach(m => m.remove()); $('#drawer').classList.remove('open'); }
});
window.addEventListener('pagehide', () => { audio.pause(); save(); });

// ---------------- boot ----------------
syncCtl(); recLoad(); steps();
if (S.view === 's1') roundView(S.round); else if (S.view === 's2') stage(S.s2.stage); else home();
window.__SM = { S: () => S, PL: () => PL, TASK, R: () => R() };
})();
