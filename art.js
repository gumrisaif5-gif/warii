'use strict';
// ===== Procedural portraits for ORIGINAL warriors (canvas, no image files) =====
const PW = 240, PH = 300;          // logical portrait size
const FIG = {};                    // kind -> function(g, ch, P, R)

function hsl(h, s, l, a) { return 'hsla(' + (((h % 360) + 360) % 360) + ',' + s + '%,' + l + '%,' + (a == null ? 1 : a) + ')'; }
function seedRand(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  return function () {
    h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}
function pal(ch) {
  return {
    main: hsl(ch.hue, 60, 46), dark: hsl(ch.hue, 55, 18), mid: hsl(ch.hue, 55, 30), light: hsl(ch.hue, 75, 66),
    acc: hsl(ch.hue2, 90, 62), accD: hsl(ch.hue2, 70, 32), glow: hsl(ch.hue2, 100, 72),
    steel: hsl(ch.hue, 16, 52), steelD: hsl(ch.hue, 22, 24), hi: hsl(ch.hue, 14, 78)
  };
}
const SKINS = ['#f1c6a0', '#dca878', '#b57e52', '#80553a', '#ecd2bf'];

// ---------- drawing helpers ----------
function path(g, pts, close) {
  g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
  if (close !== false) g.closePath();
}
function fillS(g, fill, stroke, lw) {
  g.fillStyle = fill; g.fill();
  if (stroke !== false) { g.strokeStyle = stroke || 'rgba(0,0,0,.55)'; g.lineWidth = lw || 2; g.lineJoin = 'round'; g.stroke(); }
}
function ell(g, x, y, rx, ry, fill, stroke, lw, rot) { g.beginPath(); g.ellipse(x, y, rx, ry, rot || 0, 0, 6.2832); fillS(g, fill, stroke, lw); }
function lin(g, x0, y0, x1, y1, stops) {
  const gr = g.createLinearGradient(x0, y0, x1, y1);
  stops.forEach((s, i) => gr.addColorStop(i / (stops.length - 1), s)); return gr;
}
function rad(g, x, y, r0, r1, stops) {
  const gr = g.createRadialGradient(x, y, r0, x, y, r1);
  stops.forEach((s, i) => gr.addColorStop(i / (stops.length - 1), s)); return gr;
}
function shine(g, x, y, rx, ry) {
  g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 2; g.beginPath();
  g.ellipse(x, y - 2, rx, ry, 0, Math.PI * 1.1, Math.PI * 1.85); g.stroke();
}
function shoulders(g, fill, w, y) {
  g.beginPath(); g.moveTo(120 - w / 2, 302);
  g.bezierCurveTo(120 - w / 2, y + 34, 120 - w / 2 + 12, y + 6, 120 - w * 0.27, y);
  g.lineTo(120 + w * 0.27, y);
  g.bezierCurveTo(120 + w / 2 - 12, y + 6, 120 + w / 2, y + 34, 120 + w / 2, 302);
  g.closePath(); fillS(g, fill);
}
function gem(g, x, y, s, P) {
  path(g, [[x, y - s], [x + s * 0.7, y], [x, y + s], [x - s * 0.7, y]]);
  fillS(g, lin(g, x - s, y - s, x + s, y + s, [P.hi, P.acc, P.accD]), 'rgba(0,0,0,.6)', 1.5);
}
function rune(g, x, y, s, col) {          // small glowing glyph
  g.save(); g.strokeStyle = col; g.lineWidth = 2.2; g.lineCap = 'round'; g.shadowColor = col; g.shadowBlur = 8;
  g.beginPath(); g.moveTo(x, y - s); g.lineTo(x, y + s); g.moveTo(x - s * 0.7, y - s * 0.3); g.lineTo(x, y + s * 0.2); g.lineTo(x + s * 0.7, y - s * 0.3);
  g.moveTo(x - s * 0.5, y + s * 0.6); g.lineTo(x + s * 0.5, y + s * 0.6); g.stroke(); g.restore();
}
// both eyes; type: slit | round | glow
function eyes(g, type, P, y, dx, s, glowCol) {
  [-1, 1].forEach(side => {
    const x = 120 + side * dx;
    if (type === 'round') {
      ell(g, x, y, s * 0.9, s * 0.75, '#fff', 'rgba(0,0,0,.7)', 1.5);
      ell(g, x + side * -s * 0.1, y + 1, s * 0.45, s * 0.5, '#15131f', false);
      ell(g, x - s * 0.15, y - s * 0.2, s * 0.14, s * 0.14, '#fff', false);
    } else if (type === 'glow') {
      g.save(); g.shadowColor = glowCol || P.glow; g.shadowBlur = 14;
      ell(g, x, y, s * 0.95, s * 0.5, glowCol || P.glow, false, 0, side * -0.25); g.restore();
      ell(g, x, y, s * 0.4, s * 0.2, '#fff', false, 0, side * -0.25);
    } else {
      path(g, [[x - side * s, y - s * 0.55], [x + side * s, y + s * 0.1], [x + side * s * 0.6, y + s * 0.45], [x - side * s, y]]);
      g.save(); g.shadowColor = glowCol || P.glow; g.shadowBlur = 8; fillS(g, glowCol || P.glow, 'rgba(0,0,0,.6)', 1.2); g.restore();
    }
  });
}
function faceMark(g, ch, P, covered) {
  if (ch.mark === 'scar') {
    g.strokeStyle = covered ? 'rgba(255,255,255,.55)' : 'rgba(120,20,30,.9)'; g.lineWidth = 3; g.lineCap = 'round';
    g.beginPath(); g.moveTo(94, 84); g.lineTo(112, 150); g.stroke();
    g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 1; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(90 + i * 6 + 8 * i / 3, 108 + i * 13); g.lineTo(100 + i * 6, 112 + i * 13); g.stroke(); }
  } else if (ch.mark === 'stripes') {
    g.strokeStyle = P.acc; g.lineWidth = 3; g.lineCap = 'round';
    [-1, 1].forEach(s => { for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(120 + s * (30 + i * 3), 128 + i * 9); g.lineTo(120 + s * (46 + i * 3), 124 + i * 9); g.stroke(); } });
  } else if (ch.mark === 'gem' && !covered) gem(g, 120, 90, 8, P);
  else if (ch.mark === 'rune' && !covered) rune(g, 120, 92, 9, P.glow);
}

// ---------- background + figure builders ----------
function makeBg(ch, S) {
  const c = document.createElement('canvas'); c.width = Math.round(PW * S); c.height = Math.round(PH * S);
  const g = c.getContext('2d'); g.scale(S, S);
  g.fillStyle = lin(g, 0, 0, 0, PH, [hsl(ch.hue, 55, 18), hsl(ch.hue2, 50, 10), '#04050d']); g.fillRect(0, 0, PW, PH);
  g.save(); g.translate(120, 160);
  for (let i = 0; i < 16; i++) {
    g.rotate(6.2832 / 16); g.beginPath(); g.moveTo(0, 0); g.lineTo(-14, -280); g.lineTo(14, -280); g.closePath();
    g.fillStyle = hsl(ch.hue2, 85, 62, i % 2 ? 0.07 : 0.025); g.fill();
  }
  g.restore();
  g.fillStyle = rad(g, 120, 160, 10, 150, [hsl(ch.hue2, 90, 55, 0.45), hsl(ch.hue, 80, 40, 0.15), 'rgba(0,0,0,0)']); g.fillRect(0, 0, PW, PH);
  g.strokeStyle = hsl(ch.hue2, 90, 70, 0.22); g.lineWidth = 1.5;
  [92, 112].forEach(r => { g.beginPath(); g.arc(120, 160, r, 0, 6.2832); g.stroke(); });
  const R = seedRand(ch.id);
  for (let i = 0; i < 38; i++) { g.fillStyle = 'rgba(255,255,255,' + (0.15 + R() * 0.5) + ')'; g.fillRect(R() * PW, R() * PH * 0.8, 1 + R() * 1.6, 1 + R() * 1.6); }
  g.fillStyle = lin(g, 0, 230, 0, PH, ['rgba(0,0,0,0)', 'rgba(0,0,0,.55)']); g.fillRect(0, 230, PW, 70);
  return c;
}
function makeFig(ch, S) {
  const c = document.createElement('canvas'); c.width = Math.round(PW * S); c.height = Math.round(PH * S);
  const g = c.getContext('2d'); g.scale(S, S);
  g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 10; g.shadowOffsetY = 4;
  (FIG[ch.kind] || FIG.knight)(g, ch, pal(ch), seedRand(ch.id + 'f'));
  g.restore();
  g.fillStyle = lin(g, 0, 0, PW, PH, ['rgba(255,255,255,.07)', 'rgba(255,255,255,0)']); // soft sheen
  return c;
}
const ARTC = new Map();
function artFor(ch, S) {
  const k = ch.id + '@' + S;
  if (!ARTC.has(k)) {
    if (S >= 1.5) {                      // keep memory in check for big versions
      const big = [...ARTC.keys()].filter(x => x.indexOf('@') > 0 && parseFloat(x.split('@')[1]) >= 1.5);
      if (big.length > 8) ARTC.delete(big[0]);
    }
    ARTC.set(k, { bg: makeBg(ch, S), fig: makeFig(ch, S) });
  }
  return ARTC.get(k);
}

// ---------- animated bits ----------
function drawAura(g, ch, t) {
  g.save(); g.globalCompositeOperation = 'lighter';
  const cx = 120, cy = 172;
  for (let L = 0; L < 3; L++) {
    const base = 74 + L * 13, amp = 22 - L * 4, sp = 9 + L * 2;
    g.beginPath();
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * 6.2832, up = Math.max(0, -Math.sin(a));
      const r = base + amp * Math.max(0, Math.sin(a * sp + t * (2.2 + L * 0.7) + L)) * (0.6 + 0.4 * Math.sin(t * 1.6 + a * 2)) + up * 26;
      const x = cx + Math.cos(a) * r * 0.92, y = cy + Math.sin(a) * r * 1.12;
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.closePath();
    g.fillStyle = rad(g, cx, cy, 24, base + amp + 30, [hsl(ch.hue2, 100, 60, 0), hsl(ch.hue2, 100, 62, 0.2 - L * 0.04), hsl(ch.hue, 100, 55, 0)]);
    g.fill();
  }
  g.restore();
}
function drawEmbers(g, ch, t) {
  g.save(); g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 16; i++) {
    const y = PH - ((t * (22 + (i % 5) * 7) + i * 41) % (PH + 20));
    const x = 20 + ((i * 53) % 200) + 9 * Math.sin(t * 1.3 + i);
    g.fillStyle = hsl(ch.hue2, 100, 70, Math.max(0, Math.min(1, y / 120)) * 0.8);
    g.beginPath(); g.arc(x, y, 1 + (i % 3) * 0.7, 0, 6.2832); g.fill();
  }
  g.restore();
}
// composite onto a context at (0,0) sized w x h
function drawPortrait(ctx, ch, w, h, t, anim, S) {
  const a = artFor(ch, S || 1);
  ctx.drawImage(a.bg, 0, 0, w, h);
  ctx.save(); ctx.scale(w / PW, h / PH); drawAura(ctx, ch, t || 0); ctx.restore();
  ctx.drawImage(a.fig, 0, 0, w, h);
  if (anim) { ctx.save(); ctx.scale(w / PW, h / PH); drawEmbers(ctx, ch, t || 0); ctx.restore(); }
}
