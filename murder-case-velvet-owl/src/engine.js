(() => {
const C = window.CASES[window.CASE_ID], SUS = window.SUS, R = window.R, KILLER = window.KILLER, G = window.GLOSS;
const A = n => (window.ASSETS && window.ASSETS[n]) || ('assets/' + n);
const AU = n => (window.AUDIO && window.AUDIO[n]) || ('audio/' + n);
const $ = s => document.querySelector(s);
const esc0 = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const NR = R.length, ACC = 2 + NR, VER = 3 + NR;
let st = 0, un = 0, out = [], voted = {}, acc = null, esc = null, notes = '', opened = false, seen = {}, slam = null, busy = false;
let accent = 'US';
try { notes = sessionStorage.getItem('mc_notes_' + C.theme) || ''; accent = localStorage.getItem('mc_accent') || 'US'; } catch (e) {}
const act = () => SUS.filter(s => !out.includes(s.id));
const sus = id => SUS.find(x => x.id == id);
const img = id => C.sus[id].img;
document.body.className = 'th-' + C.theme;

// ---------- glossary marking ----------
const FORMS = []; Object.entries(G).forEach(([k, v]) => v[0].forEach(f => FORMS.push([f, k])));
FORMS.sort((a, b) => b[0].length - a[0].length);
const FMAP = {}; FORMS.forEach(([f, k]) => FMAP[f.toLowerCase()] = k);
const GRX = new RegExp('\\b(' + FORMS.map(f => f[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\\b', 'gi');
function gl(html) { return String(html).split(/(<[^>]+>)/).map(p => p.startsWith('<') ? p : p.replace(GRX, m => { const k = FMAP[m.toLowerCase()]; return k ? `<button class="gw" data-act="gw" data-k="${esc0(k)}">${m}</button>` : m; })).join(''); }

// ---------- icons ----------
const ICON = {
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-6-6.2-6-11a6 6 0 0 1 12 0c0 4.8-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/></svg>',
  vial: '<svg viewBox="0 0 24 24"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/></svg>',
  people: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.2c3 .2 5.5 2.6 5.5 5.8"/></svg>',
  warn: '<svg viewBox="0 0 24 24"><path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/></svg>',
  mic: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/></svg>',
  amb: '<svg viewBox="0 0 24 24"><path d="M3 15c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/><path d="M3 9c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/></svg>',
  sfx: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
  voice: '<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/></svg>',
  lens: '<svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6"/><path d="M14.5 14.5L21 21"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>',
  stop: '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="1"/></svg>',
  down: '<svg viewBox="0 0 24 24"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  speak: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>'
};

// ---------- shell ----------
document.body.insertAdjacentHTML('afterbegin', `
<div id="scene"><div class="bg" id="bgA"></div><div class="bg" id="bgB"></div><div class="grade"></div><canvas id="rain"></canvas><div class="flash"></div></div>
<header class="top">
  <div class="brand"><span class="cnum">${C.num}</span><span class="ctitle">${C.title}</span></div>
  <div class="ctrls">
    <button class="ctl" data-act="rec" title="Recorder">${ICON.mic}<span>Record</span></button>
    <button class="ctl" data-act="amb" title="Atmosphere sound">${ICON.amb}<span>Atmosphere</span></button>
    <button class="ctl" data-act="sfx" title="Sound effects">${ICON.sfx}<span>Effects</span></button>
    <button class="ctl" data-act="accent" title="Voice for word definitions">${ICON.voice}<span id="accL">${accent}</span></button>
  </div>
  <div class="logo"><img src="${A('logo.png')}" alt="MYALM Education"></div>
</header>
<nav id="trail"></nav>
<main id="v"></main>
<div id="layer"></div>
<div id="gpop" hidden></div>
<aside id="rec" hidden></aside>`);
const voice = new Audio(); voice.preload = 'none';
syncCtl();

function syncCtl() {
  document.querySelector('[data-act=amb]').classList.toggle('off', !SND.on.amb);
  document.querySelector('[data-act=sfx]').classList.toggle('off', !SND.on.sfx);
  $('#accL').textContent = accent;
}

// ---------- scene background ----------
let bgFront = 'bgA', curBg = '';
function setBg(name) {
  if (name === curBg) return; curBg = name;
  const back = bgFront === 'bgA' ? 'bgB' : 'bgA', el = document.getElementById(back);
  const im = new Image(); im.onload = () => { el.style.backgroundImage = `url("${A(name)}")`; el.classList.remove('kb'); void el.offsetWidth; el.classList.add('kb', 'show'); document.getElementById(bgFront).classList.remove('show'); bgFront = back; };
  im.src = A(name);
}
window.addEventListener('lightning', e => { const f = $('#scene .flash'); f.style.setProperty('--fl', e.detail); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); });
window.addEventListener('neonflicker', () => { const t = document.querySelector('.hero-title'); if (t) { t.classList.remove('flick'); void t.offsetWidth; t.classList.add('flick'); } });

// rain (raven + owl): fine streaks behind the content
(function rain() {
  if (C.theme === 'palm') return;
  const cv = $('#rain'), x = cv.getContext('2d'); let W, H, drops = [];
  const fit = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; drops = Array.from({ length: Math.round(W * H / 9000) }, () => ({ x: Math.random() * W, y: Math.random() * H, l: 8 + Math.random() * 18, s: 9 + Math.random() * 9 })); };
  fit(); addEventListener('resize', fit);
  const slant = C.theme === 'raven' ? 2.2 : .6;
  (function loop() {
    if (!document.hidden) {
      x.clearRect(0, 0, W, H); x.strokeStyle = C.theme === 'raven' ? 'rgba(220,215,200,.16)' : 'rgba(180,200,220,.13)'; x.lineWidth = 1; x.beginPath();
      drops.forEach(d => { x.moveTo(d.x, d.y); x.lineTo(d.x - slant * d.l / 10, d.y + d.l); d.y += d.s; d.x -= slant * d.s / 10; if (d.y > H) { d.y = -20; d.x = Math.random() * (W + 100); } });
      x.stroke();
    }
    requestAnimationFrame(loop);
  })();
})();

// ---------- navigation trail ----------
function trail() {
  $('#trail').innerHTML = `<div class="string">${C.nav.map((n, i) => `<button class="knot ${i == st ? 'on' : ''} ${i < st || i <= un ? 'seen' : ''}" ${i > un || esc ? 'disabled' : ''} data-act="go" data-i="${i}"><i></i><span>${n}</span></button>`).join('')}</div>`;
  const on = $('#trail .on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
}

function sceneFor(i) {
  if (esc) return ['escape', C.bg.escape, 0];
  if (i == 0) return ['title', C.bg.title, 0];
  if (i == 1) return ['suspects', C.bg.suspects, .2];
  if (i < ACC) return ['r' + (i - 1), C.rounds[i - 2].bg, .25 + (i - 2) / NR * .75];
  if (i == ACC) return ['accuse', C.bg.accuse, 1];
  return ['verdict', C.bg.verdict, .1];
}

function go(i) {
  if (busy) return;
  st = i; un = Math.max(un, i); SND.play('page');
  draw();
}

// ---------- pieces ----------
function portrait(id, cls = '') { const s = sus(id); return `<div class="photo ${cls}"><img src="${A(img(id))}" alt="${esc0(s.n)}" loading="lazy"></div>`; }
function stampImg(kind, extra = '') { return `<img class="stamp ${kind} ${extra}" src="${A(C.stamps[kind])}" alt="">`; }
function dossier(s, btn, i) {
  const isOut = out.includes(s.id), m = C.sus[s.id];
  return `<article class="dossier ${isOut ? 'out' : ''}" style="--r:${[-1.2, .8, -.5, 1.1, -.9, .6][i % 6]}deg">
    <span class="tack"></span>
    ${portrait(s.id)}
    <div class="dmeta"><h3>${s.n}</h3><span class="tag">${s.r}</span>
      <p><b>Motive:</b> ${gl(s.m)}</p><p><b>Alibi:</b> ${gl(s.a)}</p>
      <figure class="loc"><img src="${A(m.loc[0])}" alt="" loading="lazy"><figcaption>${m.loc[1]}</figcaption></figure>
      ${btn || ''}</div>
    ${isOut ? stampImg('out', slam === s.id ? 'slam' : '') : ''}
  </article>`;
}
function notesBox() { return `<section class="notebook"><h3>Detective Notes</h3><textarea data-notes placeholder="${C.placeholder}">${esc0(notes)}</textarea>
  <button class="rec-inline" data-act="rec">${ICON.mic}<span>Record your theory</span></button></section>`; }
const btn = (label, a, i, cls = '') => `<button class="mbtn ${cls}" data-act="${a}" ${i !== undefined ? `data-i="${i}"` : ''}>${label}</button>`;
const ex = n => String.fromCharCode(65 + n);

// ---------- screens ----------
function draw() {
  trail();
  const [sc, bg, ten] = sceneFor(st); setBg(bg);
  if (SND.ready) SND.setScene(sc, ten);
  document.body.dataset.screen = sc;
  let h = '';
  if (esc) {
    h = `<section class="sheet verdict-sheet escape"><h2 class="bad">The killer escaped!</h2>
      <div class="v-portrait">${portrait(esc.id, 'big')}</div>
      <p>${C.escapeMsg(esc.n)}</p>${btn('Start Over', 'restart')}</section>`;
  } else if (st == 0) {
    h = `<section class="hero ${opened ? 'opened' : ''}">
      <h1 class="hero-title">${C.title}</h1><p class="sub">${C.sub}</p>
      ${opened ? '' : `<div class="folder-wrap">${C.folder ? `<img class="folder" src="${A(C.folder)}" alt="">` : `<div class="folder deco"><span>Confidential</span><b>${C.num}</b></div>`}
        <button class="mbtn big" data-act="open">Open the case file</button></div>`}
    </section>
    ${opened ? `<section class="sheet casefile reveal">
      <span class="tag">Case File</span><h2>${C.place}</h2>
      <figure class="victim"><span class="clip"></span><img src="${A(C.victim.img)}" alt=""><figcaption>${C.victim.n}</figcaption></figure>
      <p>${gl(C.intro)}</p>
      <ul class="facts">${C.facts.map(f => `<li>${ICON[f[0]]}<span>${f[1]}</span></li>`).join('')}</ul>
    </section>
    <section class="sheet howto reveal d2"><h3>How to play</h3>
      <ol>${C.howto.map(x => `<li>${gl(x)}</li>`).join('')}</ol>
      <p class="warn">${ICON.warn}<span>${gl(C.warn)}</span></p></section>
    <div class="actions reveal d3">${btn('Meet the Suspects →', 'go', 1)}</div>
    <footer class="credit"><span class="c1">MR. MOHAMMED YAHYA AL-MUDHAFAR</span><span class="sep">|</span><span class="c2">CIS COLLEGE</span><span class="sep">|</span><span class="c3">MYALM EDUCATION</span></footer>` : ''}`;
  } else if (st == 1) {
    h = `<section class="board" style="--board:url('${A(C.board)}')"><div class="grid dossiers">${SUS.map((s, i) => dossier(s, '', i)).join('')}</div></section>
      ${notesBox()}<div class="actions">${btn('← Back', 'go', 0, 'g')}${btn('Begin Round 1 →', 'go', 2)}</div>`;
  } else if (st < ACC) {
    const k = st - 2, r = R[k], m = C.rounds[k], [rl, rt] = r.t.split(' · ');
    const base = R.slice(0, k).reduce((a, x) => a + x.c.length, 0);
    h = `<section class="roundhead"><span class="tag">${rl}</span><h2>${rt}</h2><p class="where">${ICON.pin}<span>${m.where}</span></p></section>
      <div class="exhibits">${r.c.map((c, j) => { const mm = m.clues[j]; return `<article class="exhibit ${mm.witness ? 'witness' : ''}" style="--d:${j * .18}s;--r:${[-.8, .6, -.4][j]}deg">
        <button class="ex-img" data-act="exam" data-i="${j}" aria-label="Examine">${mm.pair ? `<img src="${A(mm.img)}" alt=""><img src="${A(mm.pair)}" alt="">` : `<img src="${A(mm.img)}" alt="">`}<span class="lensbtn">${ICON.lens}</span></button>
        <div class="ex-body"><span class="exno">Exhibit ${ex(base + j)}</span><h3>${c[0].replace(/^\S+\s/, '')}</h3><p>${gl(c[1])}</p></div></article>`; }).join('')}</div>
      <p class="discuss"><span>Discuss:</span> ${gl(r.q)}</p>${notesBox()}`;
    let tail = '';
    if (C.voteRounds.includes(k)) {
      if (voted[st]) { const s = sus(voted[st]); tail = `<section class="sheet result"><div class="mini">${portrait(s.id)}${stampImg('out', slam === s.id ? 'slam' : '')}</div><p class="ok">${C.innocentMsg(s.n)}</p></section><div class="actions">${btn('Next Round →', 'go', st + 1)}`; }
      else tail = `<section class="sheet vote"><h3>Vote: eliminate one suspect</h3><div class="ballot">${act().map(s => `<button class="cand" data-act="vote" data-id="${s.id}">${portrait(s.id)}<span>${s.n}</span></button>`).join('')}</div></section><div class="actions">`;
    } else tail = `<div class="actions">${btn(C.lastBtn(k) + ' →', 'go', st + 1)}`;
    h += tail + btn('← Back', 'go', st - 1, 'g') + '</div>';
  } else if (st == ACC) {
    h = `<section class="roundhead"><span class="tag">Accusation</span><h2>Final Accusation</h2><p class="lead">${C.accuseQ}</p></section>
      <section class="board" style="--board:url('${A(C.board)}')"><div class="grid dossiers">${act().map((s, i) => dossier(s, btn(C.accuseLabel(s), 'accuse', undefined, 'accuse" data-id="' + s.id), i)).join('')}</div></section>`;
  } else {
    const k = sus(KILLER), w = acc == KILLER, a = sus(acc);
    h = `<section class="sheet verdict-sheet ${w ? 'win' : 'lose'}">
      <div class="v-portrait">${portrait(a.id, 'big')}${stampImg(w ? 'solved' : 'wrong', 'slam')}</div>
      <h2 class="${w ? 'ok' : 'bad'}">${w ? 'Case Solved!' : 'Wrong accusation!'}</h2>
      <p>${w ? C.rightMsg : 'The real killer was <b>' + k.n + '</b>.'}</p></section>
    <section class="sheet truth reveal d2"><span class="tag">The Truth</span>
      <div class="truth-row">${portrait(k.id)}<div><h3>${k.n}</h3><p>${gl(window.TRUTH)}</p></div></div>
      <div class="strip">${C.truthItems.map(x => `<img src="${A(x)}" alt="" loading="lazy">`).join('')}</div></section>
    <section class="sheet twist reveal d3"><span class="tag">The Plottwyst</span><p>${gl(window.TWIST)}</p>
      <div class="strip herrings">${C.herrings.map(x => `<figure><img src="${A(x)}" alt="" loading="lazy"><figcaption>red herring</figcaption></figure>`).join('')}</div></section>
    <div class="actions">${btn('Play Again', 'restart')}</div>`;
  }
  $('#v').innerHTML = h; window.scrollTo(0, 0);
  if (slam) { setTimeout(() => SND.play('stamp'), 120); slam = null; }
  if (st >= 2 && st < ACC && !esc && !seen[st]) { seen[st] = 1; roundIntro(st - 2); }
  else if (!esc && st >= 2 && st < ACC) dealSound(R[st - 2].c.length);
}
function dealSound(n) { for (let i = 0; i < n; i++) setTimeout(() => SND.play('paper'), 150 + i * 180); }

function roundIntro(k) {
  const r = R[k], m = C.rounds[k], [rl, rt] = r.t.split(' · ');
  const L = $('#layer');
  L.innerHTML = `<div class="cine" data-act="cine"><div class="cine-bg" style="background-image:url('${A(m.bg)}')"></div><div class="bars"></div>
    <div class="cine-txt"><span>${rl}</span><h2>${rt}</h2><p>${m.where}</p></div></div>`;
  L.className = 'show';
  if (m.bang) { setTimeout(() => { SND.play('bang'); window.dispatchEvent(new CustomEvent('lightning', { detail: 1 })); }, 700); }
  else SND.play('sting');
  clearTimeout(roundIntro.t); roundIntro.t = setTimeout(closeCine, m.bang ? 3400 : 2600);
}
function closeCine() { const L = $('#layer'); if (L.querySelector('.cine')) { L.querySelector('.cine').classList.add('out'); setTimeout(() => { L.className = ''; L.innerHTML = ''; }, 500); dealSound(3); } }

// ---------- examine ----------
function examine(j) {
  const k = st - 2, c = R[k].c[j], m = C.rounds[k].clues[j];
  const imgs = [m.img].concat(m.pair ? [m.pair] : []).concat(m.extra || []);
  const L = $('#layer');
  L.innerHTML = `<div class="exam" role="dialog">
    <div class="exam-bg" style="background-image:url('${A(C.rounds[k].bg)}')"></div>
    <button class="x" data-act="close" aria-label="Close">${ICON.x}</button>
    <div class="exam-stage"><div class="exam-obj"><img id="exImg" src="${A(imgs[0])}" alt=""><div class="lens" id="lens"></div></div>
      ${imgs.length > 1 ? `<div class="exam-thumbs">${imgs.map((x, i) => `<button data-act="swap" data-src="${A(x)}" class="${i ? '' : 'on'}"><img src="${A(x)}" alt=""></button>`).join('')}</div>` : ''}</div>
    <div class="exam-card"><span class="exno">Exhibit ${ex(R.slice(0, k).reduce((a, x) => a + x.c.length, 0) + j)}</span><h3>${c[0].replace(/^\S+\s/, '')}</h3><p>${gl(c[1])}</p><p class="hint">${ICON.lens}<span>Move the magnifying glass over the picture.</span></p></div></div>`;
  L.className = 'show';
  SND.play(m.sfx);
  const obj = L.querySelector('.exam-obj'), lens = $('#lens'), im = $('#exImg'), Z = 2.4;
  const move = e => {
    const p = e.touches ? e.touches[0] : e, r = im.getBoundingClientRect();
    const x = p.clientX - r.left, y = p.clientY - r.top;
    if (x < 0 || y < 0 || x > r.width || y > r.height) { lens.style.opacity = 0; return; }
    lens.style.opacity = 1; const s = lens.offsetWidth / 2;
    lens.style.left = (x + im.offsetLeft - s) + 'px'; lens.style.top = (y + im.offsetTop - s) + 'px';
    lens.style.backgroundImage = `url("${im.src}")`; lens.style.backgroundSize = `${r.width * Z}px ${r.height * Z}px`;
    lens.style.backgroundPosition = `${-(x * Z - s)}px ${-(y * Z - s)}px`;
    if (e.touches) e.preventDefault();
  };
  obj.addEventListener('mousemove', move); obj.addEventListener('touchmove', move, { passive: false }); obj.addEventListener('touchstart', move, { passive: false });
  obj.addEventListener('mouseleave', () => lens.style.opacity = 0);
}
function closeLayer() { const L = $('#layer'); L.className = ''; L.innerHTML = ''; }

// ---------- vote ----------
function voteModal(id) {
  const s = sus(id), L = $('#layer');
  L.innerHTML = `<div class="modal"><div class="sheet confirm">${portrait(id, 'big')}<h3>Eliminate ${s.n}?</h3><p>If this person is the killer, they escape!</p>
    <div class="actions center">${btn('Eliminate', 'doVote" data-id="' + id)}${btn('Cancel', 'close', undefined, 'g')}</div></div></div>`;
  L.className = 'show'; SND.play('heartbeat'); setTimeout(() => SND.play('heartbeat'), 900);
}
function doVote(id) {
  const s = sus(id); busy = true;
  const L = $('#layer'); L.querySelector('.confirm').classList.add('pending');
  SND.drumroll(1.8); SND.duck(.25);
  setTimeout(() => {
    busy = false; closeLayer(); SND.duck(1);
    if (id == KILLER) { esc = s; SND.play('escape'); draw(); return; }
    out.push(id); voted[st] = id; slam = id; draw(); setTimeout(() => SND.play('innocent'), 700);
  }, 1900);
}
function accuse(id) {
  const s = sus(id), L = $('#layer'); busy = true;
  L.innerHTML = `<div class="modal dark"><div class="accused">${portrait(id, 'big')}<h3>${s.n}</h3></div></div>`; L.className = 'show';
  SND.drumroll(2.6); SND.duck(.2);
  setTimeout(() => { busy = false; closeLayer(); SND.duck(1); acc = id; st = VER; un = Math.max(un, VER); draw(); setTimeout(() => SND.play(id == KILLER ? 'solved' : 'wrong'), 250); }, 2700);
}

// ---------- glossary popover ----------
function gword(el) {
  const k = el.dataset.k, g = G[k], P = $('#gpop');
  P.innerHTML = `<div class="gcard"><button class="x" data-act="gclose" aria-label="Close">${ICON.x}</button>
    <div class="ghead"><b>${k}</b><i>${g[1]}</i></div><p>${g[2][0].toUpperCase() + g[2].slice(1)}.</p>
    <button class="gplay" data-act="gsay" data-k="${esc0(k)}">${ICON.speak}<span>Listen again</span></button></div>`;
  P.hidden = false;
  const r = el.getBoundingClientRect(), card = P.firstElementChild;
  if (innerWidth > 640) { const w = 320; card.style.left = Math.max(10, Math.min(innerWidth - w - 10, r.left + r.width / 2 - w / 2)) + 'px'; const below = r.bottom + 10; card.style.top = (below + 180 > innerHeight ? r.top - 10 - card.offsetHeight : below) + 'px'; }
  say(k); SND.play('pin');
}
function say(k) { try { voice.pause(); voice.src = AU(k.replace(/ /g, '_').toLowerCase() + '_' + accent + '.mp3'); voice.currentTime = 0; voice.play().catch(() => {}); } catch (e) {} }

// ---------- recorder ----------
const REC = { mr: null, chunks: [], t0: 0, raf: 0, stream: null, an: null, db: null, items: [] };
function dbOpen() { return new Promise(res => { try { const q = indexedDB.open('myalm-mystery', 1); q.onupgradeneeded = () => q.result.createObjectStore('takes', { keyPath: 'id' }); q.onsuccess = () => res(q.result); q.onerror = () => res(null); } catch (e) { res(null); } }); }
async function recLoad() { if (!REC.db) REC.db = await dbOpen(); if (!REC.db) return; const tx = REC.db.transaction('takes'); const q = tx.objectStore('takes').getAll(); q.onsuccess = () => { REC.items = q.result.filter(x => x.c === C.theme).sort((a, b) => b.id - a.id); recList(); }; }
function recSave(item) { REC.items.unshift(item); recList(); if (REC.db) try { REC.db.transaction('takes', 'readwrite').objectStore('takes').put(item); } catch (e) {} }
function recDel(id) { REC.items = REC.items.filter(x => x.id != id); recList(); if (REC.db) try { REC.db.transaction('takes', 'readwrite').objectStore('takes').delete(+id); } catch (e) {} }
const DEVICE = {
  phonograph: '<svg viewBox="0 0 120 90" class="dev"><path d="M60 52 L18 8 Q8 30 24 44 Q40 56 60 52Z" fill="#8a6a3a" stroke="#3a2a14" stroke-width="2"/><path d="M60 52 L18 8" stroke="#3a2a14"/><rect x="40" y="60" width="62" height="22" rx="3" fill="#5a3a1c" stroke="#2a1a0a" stroke-width="2"/><ellipse cx="71" cy="60" rx="22" ry="4" fill="#2a1a0a"/><path d="M60 52 Q66 56 70 60" stroke="#c9a45c" stroke-width="3" fill="none"/><circle cx="104" cy="70" r="3" fill="#c9a45c"/><path d="M104 70 l10 -6" stroke="#c9a45c" stroke-width="2"/></svg>',
  cassette: '<svg viewBox="0 0 120 90" class="dev"><rect x="10" y="16" width="100" height="62" rx="8" fill="#FF8A3D" stroke="#1E2A5A" stroke-width="3"/><rect x="22" y="26" width="76" height="26" rx="4" fill="#F6E3B4"/><circle cx="42" cy="39" r="8" fill="#1E2A5A"/><circle cx="78" cy="39" r="8" fill="#1E2A5A"/><rect x="50" y="35" width="20" height="8" fill="#0FB5A6"/><path d="M30 78 l8 -14 h44 l8 14" fill="#1E2A5A"/></svg>',
  ribbon: '<svg viewBox="0 0 120 90" class="dev"><rect x="40" y="6" width="40" height="52" rx="18" fill="#1a1416" stroke="#D4AF37" stroke-width="3"/><path d="M48 16h24M48 24h24M48 32h24M48 40h24M48 48h24" stroke="#D4AF37" stroke-width="1.5"/><path d="M60 58v18M40 84h40" stroke="#D4AF37" stroke-width="4"/><path d="M34 30 h-8 M86 30 h8" stroke="#D4AF37" stroke-width="3"/></svg>'
};
function screenLabel() { if (esc) return 'Escape'; if (st >= 2 && st < ACC) return R[st - 2].t; return C.nav[st]; }
function recOpen() {
  const D = $('#rec');
  D.innerHTML = `<div class="rec-panel"><button class="x" data-act="recclose" aria-label="Close">${ICON.x}</button>
    <div class="rec-top">${DEVICE[C.recorder]}<div><h3>Detective's Recorder</h3><p class="rec-now" id="recNow">${screenLabel()}</p></div></div>
    <canvas id="meter" width="600" height="90"></canvas>
    <div class="rec-ctl"><button class="recbtn" id="recBtn" data-act="recgo"><i></i></button><span class="rec-time" id="recTime">0:00</span></div>
    <p class="rec-msg" id="recMsg"></p>
    <ul class="takes" id="takes"></ul></div>`;
  D.hidden = false; requestAnimationFrame(() => D.classList.add('open'));
  idleMeter(); recLoad(); SND.play('pin');
}
function recClose() { if (REC.mr && REC.mr.state === 'recording') recStop(); const D = $('#rec'); D.classList.remove('open'); setTimeout(() => D.hidden = true, 350); }
function idleMeter() { const cv = $('#meter'); if (!cv) return; const x = cv.getContext('2d'); x.clearRect(0, 0, cv.width, cv.height); x.strokeStyle = getComputedStyle(document.body).getPropertyValue('--accent'); x.globalAlpha = .4; x.beginPath(); x.moveTo(0, 45); x.lineTo(600, 45); x.stroke(); }
async function recGo() {
  if (REC.mr && REC.mr.state === 'recording') return recStop();
  const msg = $('#recMsg');
  try {
    REC.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
  } catch (e) { msg.textContent = 'The microphone is not available. Please allow microphone access in your browser and try again.'; return; }
  const types = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', 'audio/ogg'];
  const type = types.find(t => window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)) || '';
  try { REC.mr = new MediaRecorder(REC.stream, type ? { mimeType: type } : undefined); } catch (e) { msg.textContent = 'Recording is not supported in this browser.'; return; }
  REC.chunks = []; REC.mr.ondataavailable = e => e.data.size && REC.chunks.push(e.data);
  REC.mr.onstop = () => {
    const blob = new Blob(REC.chunks, { type: REC.mr.mimeType || type || 'audio/webm' }), dur = (performance.now() - REC.t0) / 1000;
    REC.stream.getTracks().forEach(t => t.stop()); cancelAnimationFrame(REC.raf); idleMeter();
    const n = REC.items.filter(x => x.label === screenLabel()).length + 1;
    recSave({ id: Date.now(), c: C.theme, label: screenLabel(), n, dur, blob, ts: new Date().toLocaleString() });
    SND.duck(1);
  };
  SND.duck(.0001); SND.play('pin');
  REC.mr.start(); REC.t0 = performance.now(); $('#recBtn').classList.add('on'); msg.textContent = '';
  // live meter
  try {
    const AC = window.AudioContext || window.webkitAudioContext; REC.ac = REC.ac || new AC(); const src = REC.ac.createMediaStreamSource(REC.stream);
    REC.an = REC.ac.createAnalyser(); REC.an.fftSize = 1024; src.connect(REC.an);
  } catch (e) { REC.an = null; }
  const cv = $('#meter'), x = cv.getContext('2d'), buf = new Uint8Array(1024), col = getComputedStyle(document.body).getPropertyValue('--accent');
  const loop = () => {
    const s = (performance.now() - REC.t0) / 1000; $('#recTime').textContent = Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
    x.clearRect(0, 0, 600, 90); x.globalAlpha = 1; x.strokeStyle = col; x.lineWidth = 2; x.beginPath();
    if (REC.an) { REC.an.getByteTimeDomainData(buf); for (let i = 0; i < 600; i++) { const v = (buf[Math.floor(i * 1024 / 600)] - 128) / 128; x.lineTo(i, 45 + v * 80); } }
    x.stroke(); REC.raf = requestAnimationFrame(loop);
  };
  loop();
}
function recStop() { if (REC.mr && REC.mr.state === 'recording') REC.mr.stop(); const b = $('#recBtn'); if (b) b.classList.remove('on'); SND.play('pin'); }
function recList() {
  const L = $('#takes'); if (!L) return;
  L.innerHTML = REC.items.length ? REC.items.map(t => { const url = URL.createObjectURL(t.blob), ext = (t.blob.type.includes('mp4') ? 'm4a' : t.blob.type.includes('ogg') ? 'ogg' : 'webm');
    return `<li><div class="tk"><b>${esc0(t.label)}</b><span>Take ${t.n} · ${Math.floor(t.dur / 60)}:${String(Math.round(t.dur % 60)).padStart(2, '0')}</span></div>
      <audio controls preload="metadata" src="${url}"></audio>
      <a class="ib" href="${url}" download="${esc0(C.title.replace(/[^A-Za-z0-9 ]/g, ''))} - ${esc0(t.label.replace(/[^A-Za-z0-9 ]/g, ''))} - Take ${t.n}.${ext}" title="Download">${ICON.down}</a>
      <button class="ib" data-act="recdel" data-id="${t.id}" title="Delete">${ICON.trash}</button></li>`; }).join('') : '<li class="empty">No recordings yet. Press the red button and say your theory.</li>';
}

// ---------- events ----------
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]');
  if (!t) { if (!e.target.closest('#gpop')) $('#gpop').hidden = true; return; }
  const a = t.dataset.act;
  if (!['gw', 'gsay'].includes(a)) $('#gpop').hidden = true;
  if (a !== 'gw' && a !== 'exam' && a !== 'go' && a !== 'gsay') SND.play('tap');
  switch (a) {
    case 'open': SND.init(C.theme); opened = true; SND.play('flap'); draw(); break;
    case 'go': SND.init(C.theme); go(+t.dataset.i); break;
    case 'exam': examine(+t.dataset.i); break;
    case 'swap': $('#exImg').src = t.dataset.src; t.parentNode.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === t)); SND.play('paper'); break;
    case 'close': closeLayer(); break;
    case 'cine': clearTimeout(roundIntro.t); closeCine(); break;
    case 'vote': voteModal(t.dataset.id); break;
    case 'doVote': doVote(t.dataset.id); break;
    case 'accuse': accuse(t.dataset.id); break;
    case 'restart': try { sessionStorage.removeItem('mc_notes_' + C.theme); } catch (e) {} SND.stopAll(); location.reload(); break;
    case 'gw': gword(t); break;
    case 'gsay': say(t.dataset.k); break;
    case 'gclose': $('#gpop').hidden = true; voice.pause(); break;
    case 'amb': SND.init(C.theme); SND.setOn('amb', !SND.on.amb); syncCtl(); if (SND.on.amb) draw(); break;
    case 'sfx': SND.init(C.theme); SND.setOn('sfx', !SND.on.sfx); syncCtl(); break;
    case 'accent': accent = accent === 'US' ? 'UK' : 'US'; try { localStorage.setItem('mc_accent', accent); } catch (e) {} syncCtl(); break;
    case 'rec': SND.init(C.theme); recOpen(); break;
    case 'recclose': recClose(); break;
    case 'recgo': recGo(); break;
    case 'recdel': recDel(t.dataset.id); break;
  }
});
document.addEventListener('input', e => { if (e.target.matches('[data-notes]')) { notes = e.target.value; try { sessionStorage.setItem('mc_notes_' + C.theme, notes); } catch (er) {} } });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeLayer(); $('#gpop').hidden = true; if (!$('#rec').hidden) recClose(); } });
draw();
})();
