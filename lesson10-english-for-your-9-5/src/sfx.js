// Recorded sound effects and looping music. Music goes quiet while a voice plays or a student records.
const SFX = (() => {
  let ctx, out, fx, on = true, vol = 1, ducked = false;
  try { const s = JSON.parse(localStorage.getItem('en10_snd') || '{}'); if (s.on === false) on = false; if (typeof s.vol === 'number') vol = s.vol; } catch (e) {}
  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); if (mEl && mEl.paused) musLevel(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = new AC(); out = ctx.createGain(); out.gain.value = vol;
    const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -10; lim.ratio.value = 12; lim.attack.value = .003;
    out.connect(lim); lim.connect(ctx.destination);
    fx = ctx.createGain(); fx.gain.value = on ? .6 : 0; fx.connect(out);
    document.addEventListener('visibilitychange', () => { ctx && (document.hidden ? ctx.suspend() : ctx.resume()); musLevel(); });
    loadFiles(); musLevel();
  }
  const T = () => ctx.currentTime;
  // recorded sound files (sfx_*.mp3) replace the synth sounds when they are in the lesson
  const FILES = { stapler: 'sfx_stapler', paper: 'sfx_paper', keys: 'sfx_keys', drawer: 'sfx_drawer', stamp: 'sfx_stamp', phone: 'sfx_phone', tea: 'sfx_tea', clock: 'sfx_clock', tap: 'sfx_tap', ok: 'sfx_correct', bad: 'sfx_wrong', warn: 'sfx_popup', wrongtap: 'sfx_wrong', coin: 'sfx_points', catch: 'sfx_catch', streak: 'sfx_streak', match: 'sfx_match', number: 'sfx_number', fact: 'sfx_fact', brain: 'sfx_brain',
    flip: 'sfx_flip', snap: 'sfx_place', chain: 'sfx_chain', unlock: 'sfx_unlock', whoosh: 'sfx_turn', think: 'sfx_tick', tick: 'sfx_tick', go: 'sfx_go', timeup: 'sfx_timeup', rec: 'sfx_rec_start', stop: 'sfx_rec_stop', reveal: 'sfx_reveal', highlight: 'sfx_highlight',
    power: 'sfx_complete', applause: 'sfx_applause', medal: 'sfx_medal', page: 'sfx_page', popup: 'sfx_popup', skip: 'sfx_skip', repeat: 'sfx_repeat', teacher: 'sfx_teacher', drum: 'sfx_drumroll' };
  const AUD = () => (window.DATA && window.DATA.audio) || {}, BUF = {};
  function loadFiles() { const A = AUD(); new Set(Object.values(FILES)).forEach(f => { const u = A[f + '.mp3']; if (!u || BUF[f]) return; BUF[f] = 'loading';
    fetch(u).then(r => r.arrayBuffer()).then(b => new Promise((ok, no) => ctx.decodeAudioData(b, ok, no))).then(d => BUF[f] = d).catch(() => delete BUF[f]); }); }
  function playFile(n) { const f = FILES[n], b = f && BUF[f]; if (!b || b === 'loading') return !!(f && AUD()[f + '.mp3']); const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; g.gain.value = .9; s.connect(g); g.connect(fx); s.start(); return true; }
  // background music: looping files music_<name>.mp3; no synth drones
  let mus = true, mEl = null, mName = '';
  try { const s = JSON.parse(localStorage.getItem('en10_mus') || '{}'); if (s.on === false) mus = false; } catch (e) {}
  const MUSIC = {}, MFB = { boost: 'sitcom' };
  function musLevel() { if (!mEl) return; const want = mus && !ducked && !document.hidden ? .22 * vol : 0; clearInterval(mEl._f);
    if (want > 0 && mEl.paused) { mEl.volume = 0; mEl.play().catch(() => {}); }
    mEl._f = setInterval(() => { const d = want - mEl.volume; if (Math.abs(d) < .02) { mEl.volume = want; clearInterval(mEl._f); if (!want) mEl.pause(); } else mEl.volume = Math.max(0, Math.min(1, mEl.volume + Math.sign(d) * .02)); }, 40); }
  function setAmb(name) {
    let f = 'music_' + (MUSIC[name] || name) + '.mp3', u = AUD()[f]; if (!u && MFB[name]) { f = 'music_' + MFB[name] + '.mp3'; u = AUD()[f]; } if (!u) { f = 'music_lounge.mp3'; u = AUD()[f]; }
    if (f === mName) { musLevel(); return; } mName = f;
    if (mEl) { const old = mEl; clearInterval(old._f); const t = setInterval(() => { old.volume = Math.max(0, old.volume - .02); if (old.volume <= 0) { clearInterval(t); old.pause(); } }, 40); mEl = null; }
    if (!u) return; mEl = new Audio(u); mEl.loop = true; mEl.volume = 0; musLevel();
  }
  function level() { musLevel(); }
  function duck(d) { ducked = d; level(); }
  function save() { try { localStorage.setItem('en10_snd', JSON.stringify({ on, vol })); } catch (e) {} }
  return {
    init, setAmb, duck,
    play(n) { if (!ctx || !on) return; try { playFile(n); } catch (e) {} },
    get music() { return mus; }, setMusic(v) { mus = v; try { localStorage.setItem('en10_mus', JSON.stringify({ on: v })); } catch (e) {} musLevel(); },
    get on() { return on; }, get vol() { return vol; },
    setOn(v) { on = v; save(); if (ctx) { fx.gain.setTargetAtTime(v ? .6 : 0, T(), .05); level(); } },
    setVol(v) { vol = v; save(); if (ctx) out.gain.setTargetAtTime(v, T(), .05); musLevel(); }
  };
})();
