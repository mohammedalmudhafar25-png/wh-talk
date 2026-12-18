// Live sound design (Web Audio). Ambience pauses while the story is speaking or a student records.
const SFX = (() => {
  let ctx, out, fx, amb, on = true, vol = 1, ambName = '', ambNodes = [], ambTimers = [], ducked = false, noiseB;
  try { const s = JSON.parse(localStorage.getItem('sm18_snd') || '{}'); if (s.on === false) on = false; if (typeof s.vol === 'number') vol = s.vol; } catch (e) {}
  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = new AC(); out = ctx.createGain(); out.gain.value = vol;
    const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -10; lim.ratio.value = 12; lim.attack.value = .003;
    out.connect(lim); lim.connect(ctx.destination);
    fx = ctx.createGain(); fx.gain.value = on ? 1 : 0; fx.connect(out);
    amb = ctx.createGain(); amb.gain.value = 0; amb.connect(out);
    const n = ctx.sampleRate * 2; noiseB = ctx.createBuffer(1, n, ctx.sampleRate); const d = noiseB.getChannelData(0); let l = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; l = (l + .02 * w) / 1.02; d[i] = i % 2 ? w * .6 : l * 3; }
    document.addEventListener('visibilitychange', () => ctx && (document.hidden ? ctx.suspend() : ctx.resume()));
  }
  const T = () => ctx.currentTime, R = (a, b) => a + Math.random() * (b - a);
  function tone(f, t, d, v, type = 'sine', dest = fx, f2) {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g); g.connect(dest); o.start(t); o.stop(t + d + .05);
  }
  function bell(f, t, d = 1.2, v = .12, dest = fx) {
    const c = ctx.createOscillator(), m = ctx.createOscillator(), mg = ctx.createGain(), g = ctx.createGain();
    c.frequency.value = f; m.frequency.value = f * 2.76; mg.gain.setValueAtTime(f * 1.6, t); mg.gain.exponentialRampToValueAtTime(1, t + d);
    m.connect(mg); mg.connect(c.frequency); c.connect(g); g.connect(dest);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .005); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    c.start(t); m.start(t); c.stop(t + d + .05); m.stop(t + d + .05);
  }
  function noise(t, d, v, f, q = 1, type = 'bandpass', dest = fx, f2) {
    const s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noiseB; s.loop = true;
    fl.type = type; fl.frequency.setValueAtTime(f, t); fl.Q.value = q; if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    s.connect(fl); fl.connect(g); g.connect(dest); s.start(t, Math.random()); s.stop(t + d + .05);
  }
  let combo = 0, comboT = 0;
  const S = {
    tap() { tone(880, T(), .06, .05, 'triangle'); },
    page() { const t = T(); noise(t, .2, .12, 2400, .6, 'bandpass', fx, 5200); noise(t + .06, .12, .06, 900); },
    catch() { const t = T(); if (t - comboT > 6) combo = 0; comboT = t; const f = 523.25 * Math.pow(2, Math.min(combo++, 10) / 12 * 2); tone(f, t, .16, .14, 'triangle'); tone(f * 2, t + .05, .2, .06); bell(f * 2, t + .02, .6, .05); },
    wrongtap() { const t = T(); tone(220, t, .12, .08, 'square', fx, 160); },
    ok() { const t = T(); [659.25, 830.61, 987.77].forEach((f, i) => bell(f, t + i * .07, 1.1, .1)); },
    bad() { const t = T(); for (let i = 0; i < 4; i++) noise(t + i * .05, .04, .12, 3000, 4); tone(180, t + .05, .25, .08, 'sawtooth', fx, 120); },
    reveal() { const t = T(); noise(t, .5, .1, 800, .5, 'bandpass', fx, 4000); tone(1800, t + .45, .03, .12, 'square'); noise(t + .45, .08, .15, 4000, 2); },
    highlight() { const t = T(); noise(t, .28, .12, 1500, 1.5, 'bandpass', fx, 3500); },
    snap() { const t = T(); tone(1300, t, .04, .12, 'square'); noise(t, .05, .12, 2500, 3); },
    chain() { const t = T(); [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, t + i * .08, .5, .09, 'triangle')); },
    tick() { tone(1600, T(), .03, .05, 'square'); },
    warn() { const t = T(); bell(587.33, t, .7, .09); bell(440, t + .18, .9, .09); },
    rec() { const t = T(); noise(t, .05, .18, 1200, 2); tone(880, t + .05, .12, .08); },
    stop() { const t = T(); tone(660, t, .1, .08); noise(t + .08, .05, .15, 1000, 2); },
    flip() { const t = T(); for (let i = 0; i < 3; i++) noise(t + i * .09, .1, .1, 3000, .8, 'bandpass', fx, 1500); },
    timeup() { const t = T(); bell(880, t, 1.8, .14); bell(1318.5, t + .01, 1.4, .06); },
    think() { tone(1200, T(), .025, .035, 'sine'); },
    power() { const t = T(); const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(880, t + .7); const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(5000, t + .7); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.09, t + .1); g.gain.exponentialRampToValueAtTime(.0001, t + .9); o.connect(f); f.connect(g); g.connect(fx); o.start(t); o.stop(t + 1); [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((fr, i) => bell(fr, t + .7 + i * .09, 1.6, .1)); },
    medal() { const t = T(); for (let i = 0; i < 12; i++) bell(R(1800, 3200), t + i * .05, .5, .05); [783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, t + .5 + i * .12, .6, .1, 'triangle')); },
    open() { const t = T(); [392, 493.88, 587.33, 783.99].forEach((f, i) => bell(f, t + i * .1, 1.4, .09)); },
  };
  // ambience beds
  function stopAmb() { ambTimers.forEach(clearInterval); ambTimers = []; ambNodes.forEach(n => { try { n.stop(); } catch (e) {} }); ambNodes = []; }
  function bed(v, f, q, type = 'bandpass', lfoHz = .08) {
    const s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noiseB; s.loop = true; fl.type = type; fl.frequency.value = f; fl.Q.value = q; g.gain.value = v;
    const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = lfoHz; lg.gain.value = f * .3; l.connect(lg); lg.connect(fl.frequency);
    s.connect(fl); fl.connect(g); g.connect(amb); s.start(0, Math.random()); l.start(); ambNodes.push(s, l);
  }
  function pad(freqs, v) { freqs.forEach(fr => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = fr; g.gain.value = v; o.connect(g); g.connect(amb); o.start(); ambNodes.push(o); }); }
  function every(ms, fn) { ambTimers.push(setInterval(() => { if (on && !ducked && !document.hidden) try { fn(); } catch (e) {} }, ms)); }
  const AMB = {
    room() { pad([130.81, 196, 329.63], .012); every(1000, () => tone(2200, T(), .02, .012, 'square', amb)); },
    river() { bed(.06, 700, .4, 'lowpass', .12); every(2600, () => Math.random() < .5 && [0, .12].forEach(d => tone(R(2400, 3200), T() + d, .12, .02, 'sine', amb, R(1800, 2600)))); },
    rain() { bed(.05, 3000, .4); bed(.04, 600, .6, 'lowpass'); every(180, () => noise(T(), .02, R(.01, .04), R(2000, 6000), 4, 'bandpass', amb)); },
    car() { const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = 38; f.type = 'lowpass'; f.frequency.value = 160; g.gain.value = .05; o.connect(f); f.connect(g); g.connect(amb); o.start(); ambNodes.push(o); bed(.02, 400, .5, 'lowpass'); },
    nursery() { bed(.04, 420, .9, 'bandpass', 3); const mb = [783.99, 659.25, 587.33, 523.25, 587.33, 659.25, 783.99, 880]; let i = 0; every(900, () => bell(mb[i++ % mb.length], T(), 1.4, .03, amb)); },
    lab() { pad([220], .006); every(2200, () => { const t = T(); tone(1760, t, .08, .02, 'sine', amb); Math.random() < .5 && tone(2093, t + .14, .08, .015, 'sine', amb); }); },
    studio() { bed(.015, 120, .7, 'lowpass'); pad([60], .01); },
    night() { bed(.015, 500, .6, 'lowpass'); every(1400, () => { const t = T(); for (let k = 0; k < 3; k++) tone(4400, t + k * .05, .03, .012, 'sine', amb); }); },
    time() { pad([146.83, 220, 293.66, 440], .01); every(1800, () => bell(R(900, 1800), T(), 2, .015, amb)); },
    gym() { const n = [392, 440, 523.25, 587.33, 659.25]; every(700, () => Math.random() < .6 && tone(n[Math.floor(Math.random() * 5)], T(), .3, .03, 'triangle', amb)); },
    cafe() { bed(.03, 700, .5); every(3200, () => Math.random() < .5 && bell(R(2600, 3400), T(), .4, .02, amb)); },
  };
  function setAmb(name) {
    if (!ctx || name === ambName) return; ambName = name; stopAmb();
    if (name && AMB[name]) AMB[name]();
    level();
  }
  function level() { if (!ctx) return; amb.gain.cancelScheduledValues(T()); amb.gain.setTargetAtTime(on && !ducked ? 1 : 0, T(), .35); }
  function duck(d) { ducked = d; level(); }
  function save() { try { localStorage.setItem('sm18_snd', JSON.stringify({ on, vol })); } catch (e) {} }
  return {
    init, setAmb, duck,
    play(n) { if (!ctx || !on || !S[n]) return; try { S[n](); } catch (e) {} },
    get on() { return on; }, get vol() { return vol; },
    setOn(v) { on = v; save(); if (ctx) { fx.gain.setTargetAtTime(v ? 1 : 0, T(), .05); level(); } },
    setVol(v) { vol = v; save(); if (ctx) out.gain.setTargetAtTime(v, T(), .05); }
  };
})();
