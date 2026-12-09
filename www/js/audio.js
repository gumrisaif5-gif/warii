'use strict';
// ===== Synthesized sound + tiny generative music (Web Audio, no files) =====
const SND = (() => {
  let ctx = null, master = null, sfxOn = true, musicOn = true, musicTimer = null, step = 0;
  function init() {
    if (!ctx) {
      try {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
      } catch (e) { ctx = null; return; }
    }
    if (ctx.state === 'suspended') ctx.resume();
    if (musicOn) startMusic();
  }
  function tone(f, d, type, v, slide, delay) {
    if (!ctx || !sfxOn) return;
    const t = ctx.currentTime + (delay || 0), o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f + slide), t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v || 0.08, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + d + 0.02);
  }
  function noise(d, v, hp, delay) {
    if (!ctx || !sfxOn) return;
    const n = Math.floor(ctx.sampleRate * d), buf = ctx.createBuffer(1, n, ctx.sampleRate), data = buf.getChannelData(0);
    for (let i = 0; i < n; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 1.5);
    const s = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    f.type = 'highpass'; f.frequency.value = hp || 600; g.gain.value = v || 0.1; s.buffer = buf;
    s.connect(f); f.connect(g); g.connect(master); s.start(ctx.currentTime + (delay || 0));
  }
  // ---- music: slow minor arpeggio over a soft pad ----
  const NOTES = [220, 261.6, 329.6, 392, 440, 392, 329.6, 261.6];
  const ROOTS = [110, 87.3, 98, 82.4];
  function musicStep() {
    if (!ctx || !musicOn) return;
    const t = ctx.currentTime, bar = Math.floor(step / 8) % 4;
    const shift = [1, 0.794, 0.89, 0.749][bar];
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'triangle'; o.frequency.value = NOTES[step % 8] * shift;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.028, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.55);
    if (step % 8 === 0) {
      [1, 1.5].forEach(m => {
        const p = ctx.createOscillator(), pg = ctx.createGain();
        p.type = 'sine'; p.frequency.value = ROOTS[bar] * m;
        pg.gain.setValueAtTime(0.0001, t); pg.gain.linearRampToValueAtTime(0.03, t + 0.6); pg.gain.linearRampToValueAtTime(0.0001, t + 3.6);
        p.connect(pg); pg.connect(master); p.start(t); p.stop(t + 3.7);
      });
    }
    step++;
  }
  function startMusic() { if (!musicTimer && ctx) musicTimer = setInterval(musicStep, 460); }
  function stopMusic() { if (musicTimer) { clearInterval(musicTimer); musicTimer = null; } }
  return {
    init,
    setSfx(v) { sfxOn = v; },
    setMusic(v) { musicOn = v; if (v) { if (ctx) startMusic(); } else stopMusic(); },
    click()   { tone(520, 0.06, 'triangle', 0.05, 80); },
    draw()    { noise(0.35, 0.05, 2500); tone(330, 0.35, 'sine', 0.06, 520); tone(660, 0.4, 'triangle', 0.04, 440, 0.08); },
    bid(price) { const f = 520 + Math.min(price, 20) * 28; tone(f, 0.12, 'square', 0.04, 0); tone(f * 1.5, 0.2, 'triangle', 0.05, 0, 0.07); },
    turn()    { tone(700, 0.08, 'sine', 0.035, 0); },
    skip()    { tone(260, 0.12, 'triangle', 0.05, -80); },
    fold()    { tone(300, 0.2, 'sawtooth', 0.04, -140); },
    win()     { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, 'triangle', 0.06, 0, i * 0.07)); noise(0.2, 0.04, 4000); },
    burn()    { noise(0.7, 0.12, 300); tone(140, 0.5, 'sawtooth', 0.05, -90); },
    err()     { tone(150, 0.14, 'square', 0.05, 0); },
    tick(i)   { tone(500 + i * 40, 0.08, 'square', 0.04, 0); },
    reveal()  { tone(420, 0.1, 'triangle', 0.06, 380); noise(0.1, 0.05, 3000); },
    victory() { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, 0.28, 'triangle', 0.07, 0, i * 0.12)); },
    defeat()  { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.3, 'sawtooth', 0.05, 0, i * 0.16)); }
  };
})();
