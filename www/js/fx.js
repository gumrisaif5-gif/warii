'use strict';
// ===== Visual effects: living background + overlay particles (sparks, coins, embers, confetti) =====
const FX = (() => {
  const bg = document.getElementById('bg'), ov = document.getElementById('fx');
  const bctx = bg.getContext('2d'), octx = ov.getContext('2d');
  let W = 0, H = 0, dpr = 1, parts = [], last = performance.now(), clock = 0;
  const stars = [];
  for (let i = 0; i < 70; i++) stars.push({ x: Math.random(), y: Math.random(), z: 0.3 + Math.random() * 0.7, h: [45, 190, 300][i % 3], p: Math.random() * 6 });
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2); W = window.innerWidth; H = window.innerHeight;
    [bg, ov].forEach(c => { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); });
    bctx.setTransform(dpr, 0, 0, dpr, 0, 0); octx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resize); resize();

  function drawBg(t) {
    const g = bctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0d1236'); g.addColorStop(1, '#060814');
    bctx.fillStyle = g; bctx.fillRect(0, 0, W, H);
    const blobs = [[0.2, 0.25, 'rgba(130,70,220,.20)', 0.9], [0.85, 0.6, 'rgba(40,170,200,.14)', 1.2], [0.5, 0.95, 'rgba(255,170,50,.10)', 0.7]];
    blobs.forEach((b, i) => {
      const x = W * (b[0] + 0.07 * Math.sin(t * 0.12 * b[3] + i)), y = H * (b[1] + 0.05 * Math.cos(t * 0.1 * b[3] + i * 2)), r = Math.max(W, H) * 0.55;
      const rg = bctx.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, b[2]); rg.addColorStop(1, 'rgba(0,0,0,0)');
      bctx.fillStyle = rg; bctx.fillRect(0, 0, W, H);
    });
    stars.forEach(s => {
      const y = ((s.y - t * 0.006 * s.z) % 1 + 1) % 1;
      bctx.fillStyle = 'hsla(' + s.h + ',90%,80%,' + (0.25 + 0.45 * Math.abs(Math.sin(t * s.z + s.p))) + ')';
      bctx.fillRect(s.x * W, y * H, 1 + s.z * 1.6, 1 + s.z * 1.6);
    });
  }

  function add(p) { if (parts.length < 500) parts.push(p); }
  function burst(x, y, color, n, speed, grav) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.2832, v = (speed || 160) * (0.3 + Math.random() * 0.7);
      add({ k: 's', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: grav == null ? 260 : grav, life: 0.5 + Math.random() * 0.5, max: 1, size: 2 + Math.random() * 3, color });
    }
  }
  function embers(x, y, n) {
    for (let i = 0; i < n; i++) add({ k: 's', x: x + (Math.random() - 0.5) * 120, y: y + (Math.random() - 0.5) * 140, vx: (Math.random() - 0.5) * 60, vy: -60 - Math.random() * 140, g: -30, life: 0.8 + Math.random() * 0.9, max: 1.5, size: 2 + Math.random() * 3.5, color: ['#ff8a1f', '#ffcc33', '#ff4d2e'][i % 3] });
  }
  function ring(x, y, color, r) { add({ k: 'r', x, y, life: 0.55, max: 0.55, r: r || 90, color }); }
  function confetti(n) {
    const cols = ['#ffcc33', '#35d0c6', '#ff6b8a', '#a78bfa', '#ffffff'];
    for (let i = 0; i < n; i++) add({ k: 'c', x: Math.random() * W, y: -20 - Math.random() * H * 0.4, vx: (Math.random() - 0.5) * 90, vy: 120 + Math.random() * 180, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 12, life: 3.2, max: 3.2, size: 6 + Math.random() * 6, color: cols[i % 5] });
  }
  // gold coins flying along a curved path from one screen point to another
  function coins(a, b, n, cb) {
    for (let i = 0; i < n; i++) add({ k: 'k', sx: a.x, sy: a.y, tx: b.x, ty: b.y, t: -i * 0.07, dur: 0.7, life: 9, max: 9, arc: 60 + Math.random() * 40, done: i === n - 1 ? cb : null });
  }
  function step(dt) {
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      if (p.k === 'k') {
        p.t += dt; if (p.t < 0) continue;
        if (p.t >= p.dur) { if (p.done) p.done(); parts.splice(i, 1); continue; }
        continue;
      }
      p.life -= dt; if (p.life <= 0) { parts.splice(i, 1); continue; }
      if (p.k === 's') { p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.985; }
      else if (p.k === 'c') { p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt; p.vx += Math.sin(p.rot * 2) * 2; }
    }
  }
  function draw() {
    octx.clearRect(0, 0, W, H);
    octx.globalCompositeOperation = 'source-over';
    for (const p of parts) {
      if (p.k === 's') {
        octx.globalCompositeOperation = 'lighter'; octx.globalAlpha = Math.max(0, Math.min(1, p.life / p.max));
        octx.fillStyle = p.color; octx.beginPath(); octx.arc(p.x, p.y, p.size, 0, 6.2832); octx.fill();
      } else if (p.k === 'r') {
        const k = 1 - p.life / p.max; octx.globalCompositeOperation = 'lighter'; octx.globalAlpha = 1 - k;
        octx.strokeStyle = p.color; octx.lineWidth = 3; octx.beginPath(); octx.arc(p.x, p.y, p.r * (0.2 + 0.8 * k), 0, 6.2832); octx.stroke();
      } else if (p.k === 'c') {
        octx.globalCompositeOperation = 'source-over'; octx.globalAlpha = Math.min(1, p.life * 2);
        octx.save(); octx.translate(p.x, p.y); octx.rotate(p.rot); octx.fillStyle = p.color; octx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2); octx.restore();
      } else if (p.k === 'k' && p.t >= 0) {
        const k = p.t / p.dur, e = k * k * (3 - 2 * k);
        const x = p.sx + (p.tx - p.sx) * e, y = p.sy + (p.ty - p.sy) * e - Math.sin(e * 3.1416) * p.arc;
        octx.globalCompositeOperation = 'source-over'; octx.globalAlpha = 1;
        const sx = Math.abs(Math.cos(p.t * 14));
        octx.fillStyle = '#b07a10'; octx.beginPath(); octx.ellipse(x, y, 8 * sx + 1, 8, 0, 0, 6.2832); octx.fill();
        octx.fillStyle = '#ffd24a'; octx.beginPath(); octx.ellipse(x, y, 6 * sx + 1, 6, 0, 0, 6.2832); octx.fill();
      }
    }
    octx.globalAlpha = 1; octx.globalCompositeOperation = 'source-over';
  }
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; clock += dt;
    if (!document.hidden) { drawBg(clock); step(dt); draw(); }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  const center = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
  return { burst, embers, ring, confetti, coins, center };
})();
