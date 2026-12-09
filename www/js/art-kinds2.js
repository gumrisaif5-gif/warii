'use strict';
// ===== Figures 2/2: beast, spirit, king, golem, shaman =====
FIG.beast = (g, ch, P) => {
  const fur = hsl(ch.hue, 45, 40), furD = hsl(ch.hue, 45, 19), furL = hsl(ch.hue, 42, 62), belly = hsl(ch.hue, 28, 84);
  shoulders(g, lin(g, 0, 210, 0, 300, [fur, furD]), 216, 214);
  g.beginPath(); g.moveTo(46, 240);
  for (let i = 0; i <= 10; i++) g.lineTo(50 + i * 14, i % 2 ? 196 : 220);
  g.lineTo(194, 240); g.closePath(); fillS(g, lin(g, 0, 196, 0, 240, [furL, fur]));
  if (ch.mark === 'gem') gem(g, 120, 268, 13, P);
  [-1, 1].forEach(s => {
    path(g, [[120 + s * 28, 86], [120 + s * 68, 22], [120 + s * 74, 98]]); fillS(g, fur);
    path(g, [[120 + s * 38, 86], [120 + s * 62, 44], [120 + s * 64, 90]]); fillS(g, hsl(ch.hue2, 60, 58), false);
  });
  g.beginPath(); g.moveTo(74, 112); g.bezierCurveTo(74, 70, 166, 70, 166, 112); g.bezierCurveTo(172, 152, 150, 188, 120, 192);
  g.bezierCurveTo(90, 188, 68, 152, 74, 112); g.closePath(); fillS(g, lin(g, 74, 0, 166, 0, [furD, furL, furD]));
  [-1, 1].forEach(s => { path(g, [[120 + s * 44, 140], [120 + s * 66, 150], [120 + s * 46, 162]]); fillS(g, furL, false); });
  ell(g, 120, 158, 30, 26, belly);
  path(g, [[110, 142], [130, 142], [120, 154]]); fillS(g, '#1a1216');
  g.strokeStyle = '#1a1216'; g.lineWidth = 2.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(120, 154); g.lineTo(120, 164);
  g.moveTo(102, 166); g.quadraticCurveTo(112, 174, 120, 164); g.quadraticCurveTo(128, 174, 138, 166); g.stroke();
  [-1, 1].forEach(s => { path(g, [[120 + s * 12, 168], [120 + s * 18, 167], [120 + s * 14, 179]]); fillS(g, '#fff', 'rgba(0,0,0,.5)', 1); });
  eyes(g, etype(ch), P, 114, 25, 8, P.glow);
  path(g, [[88, 100], [112, 108], [112, 102], [88, 92]]); fillS(g, furD, false);
  path(g, [[152, 100], [128, 108], [128, 102], [152, 92]]); fillS(g, furD, false);
  faceMark(g, ch, P, false);
};

FIG.spirit = (g, ch, P) => {
  g.save(); g.globalAlpha = 0.93;
  g.beginPath(); g.moveTo(68, 150); g.bezierCurveTo(40, 200, 52, 262, 30, 304); g.lineTo(210, 304); g.bezierCurveTo(188, 262, 200, 200, 172, 150); g.closePath();
  g.fillStyle = lin(g, 0, 140, 0, 304, [hsl(ch.hue, 70, 72, 0.95), hsl(ch.hue, 70, 52, 0.55), hsl(ch.hue, 70, 40, 0)]); g.fill();
  g.strokeStyle = hsl(ch.hue, 90, 85, 0.5); g.lineWidth = 3; g.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const x = 50 + i * 35; g.beginPath(); g.moveTo(x, 300); g.bezierCurveTo(x - 16, 270, x + 16, 240, x, 205); g.stroke();
  }
  g.beginPath(); g.moveTo(66, 172); g.bezierCurveTo(52, 90, 84, 38, 120, 36); g.bezierCurveTo(156, 38, 188, 90, 174, 172); g.bezierCurveTo(150, 152, 90, 152, 66, 172); g.closePath();
  fillS(g, lin(g, 0, 36, 0, 172, [hsl(ch.hue, 60, 86), hsl(ch.hue, 65, 60)]), hsl(ch.hue, 90, 88, 0.7), 2);
  ell(g, 120, 114, 38, 48, '#050d18', false);
  eyes(g, ch.eyes === 'round' ? 'round' : 'glow', P, 106, 17, 9, P.glow);
  ell(g, 120, 142, 7, 10, 'rgba(0,0,0,.7)', false);
  g.restore();
  if (ch.mark === 'rune' || ch.mark === 'gem') rune(g, 120, 214, 14, P.glow);
  for (let i = 0; i < 5; i++) {
    const a = i * 1.3 + 0.5, x = 120 + Math.cos(a) * 92, y = 150 + Math.sin(a) * 80;
    g.save(); g.shadowColor = P.glow; g.shadowBlur = 12; ell(g, x, y, 4 + (i % 3), 4 + (i % 3), hsl(ch.hue2, 100, 82, 0.9), false); g.restore();
  }
};

FIG.king = (g, ch, P) => {
  const sk = SKINS[(ch.name.length + 1) % SKINS.length], hair = ch.hue > 200 ? '#cfd3dc' : hsl(ch.hue, 40, 34);
  const gold = lin(g, 0, 50, 0, 90, ['#fff3b0', '#e8b43a', '#8a5a10']);
  shoulders(g, lin(g, 0, 206, 0, 300, [P.main, P.dark]), 220, 210);
  g.beginPath(); g.moveTo(44, 234); g.bezierCurveTo(54, 194, 186, 194, 196, 234); g.bezierCurveTo(160, 264, 80, 264, 44, 234); g.closePath(); fillS(g, '#f4f1ea');
  for (let i = 0; i < 8; i++) ell(g, 66 + i * 15, 236 + (i % 2) * 9, 2.2, 4.5, '#2a2a30', false);
  gem(g, 120, 280, 13, P);
  path(g, [[104, 170], [136, 170], [140, 206], [100, 206]]); fillS(g, hsl(30, 35, 38));
  g.beginPath(); g.moveTo(84, 128); g.bezierCurveTo(76, 192, 104, 232, 120, 240); g.bezierCurveTo(136, 232, 164, 192, 156, 128); g.closePath(); fillS(g, hair);
  g.beginPath(); g.moveTo(84, 100); g.bezierCurveTo(84, 62, 156, 62, 156, 100); g.lineTo(152, 138); g.bezierCurveTo(146, 170, 94, 170, 88, 138); g.closePath();
  fillS(g, sk); g.fillStyle = lin(g, 84, 0, 156, 0, ['rgba(0,0,0,.28)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.28)']); g.fill();
  g.fillStyle = hair; g.beginPath(); g.moveTo(88, 104); g.lineTo(80, 150); g.lineTo(98, 118); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(152, 104); g.lineTo(160, 150); g.lineTo(142, 118); g.closePath(); g.fill();
  eyes(g, etype(ch) === 'glow' ? 'glow' : 'round', P, 112, 19, 8, P.glow);
  g.strokeStyle = hair; g.lineWidth = 5; g.lineCap = 'round';
  g.beginPath(); g.moveTo(94, 100); g.lineTo(112, 104); g.moveTo(146, 100); g.lineTo(128, 104); g.stroke();
  g.fillStyle = hair; g.beginPath(); g.moveTo(98, 146); g.quadraticCurveTo(120, 134, 142, 146); g.quadraticCurveTo(120, 154, 98, 146); g.fill();
  path(g, [[116, 120], [124, 120], [126, 134], [114, 134]]); fillS(g, 'rgba(0,0,0,.18)', false);
  path(g, [[80, 86], [160, 86], [166, 62], [148, 76], [134, 48], [120, 72], [106, 48], [92, 76], [74, 62]]); fillS(g, gold, '#5a3a08', 2);
  [[74, 62], [106, 48], [134, 48], [166, 62]].forEach(p => ell(g, p[0], p[1], 3.5, 3.5, P.acc, '#5a3a08', 1));
  gem(g, 120, 78, ch.mark === 'gem' ? 9 : 6, P);
  if (ch.mark === 'scar') { g.strokeStyle = 'rgba(150,40,50,.9)'; g.lineWidth = 3; g.beginPath(); g.moveTo(96, 94); g.lineTo(112, 134); g.stroke(); }
};

FIG.golem = (g, ch, P) => {
  const rock = hsl(ch.hue, 14, 40), rockD = hsl(ch.hue, 18, 19), rockL = hsl(ch.hue, 12, 60), mossy = ch.hue >= 80 && ch.hue <= 140;
  [-1, 1].forEach(s => { path(g, [[120 + s * 56, 214], [120 + s * 96, 194], [120 + s * 118, 226], [120 + s * 108, 264], [120 + s * 64, 264]]); fillS(g, lin(g, 0, 194, 0, 264, [rockL, rockD])); });
  path(g, [[68, 222], [172, 222], [186, 302], [54, 302]]); fillS(g, lin(g, 0, 222, 0, 302, [rock, rockD]));
  g.save(); g.strokeStyle = P.glow; g.shadowColor = P.glow; g.shadowBlur = 14; g.lineWidth = 3;
  g.beginPath(); g.arc(120, 264, 18, 0, 6.2832); g.stroke(); g.restore(); rune(g, 120, 264, 10, P.glow);
  path(g, [[76, 94], [100, 64], [142, 62], [166, 92], [172, 152], [150, 186], [92, 188], [70, 154]]); fillS(g, lin(g, 70, 0, 172, 0, [rockD, rockL, rock, rockD]));
  path(g, [[80, 106], [160, 100], [162, 118], [82, 124]]); fillS(g, rockD, false);
  eyes(g, 'glow', P, 122, 22, 9, P.glow);
  g.save(); g.strokeStyle = P.glow; g.shadowColor = P.glow; g.shadowBlur = 8; g.lineWidth = 1.8; g.lineJoin = 'round';
  [[[100, 68], [108, 88], [100, 98]], [[146, 66], [138, 84], [150, 96]], [[96, 176], [104, 160], [96, 150]]].forEach(c => { path(g, c, false); g.stroke(); });
  g.restore();
  g.fillStyle = '#0b0c10'; g.fillRect(98, 156, 44, 14); g.fillStyle = rockL; for (let i = 0; i < 4; i++) g.fillRect(101 + i * 11, 156, 7, 6);
  if (mossy) { g.fillStyle = 'rgba(80,150,60,.85)'; [[100, 70, 20, 8], [150, 76, 14, 6], [72, 214, 22, 8], [168, 216, 18, 7]].forEach(m => { g.beginPath(); g.ellipse(m[0], m[1], m[2], m[3], 0, 0, 6.2832); g.fill(); }); }
  if (ch.mark === 'scar') { g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 3; g.beginPath(); g.moveTo(92, 78); g.lineTo(120, 150); g.stroke(); }
};

FIG.shaman = (g, ch, P) => {
  const sk = SKINS[(ch.name.length + 2) % SKINS.length];
  for (let i = 0; i < 9; i++) {
    const a = -1.35 + i * 0.3375, x = 120 + Math.sin(a) * 78, y = 112 - Math.cos(a) * 62;
    ell(g, x, y, 12, 40, i % 2 ? hsl(ch.hue, 70, 48) : hsl(ch.hue2, 80, 56), 'rgba(0,0,0,.55)', 1.6, a);
    g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x - Math.sin(a) * 6, y + Math.cos(a) * 6); g.lineTo(x + Math.sin(a) * 28, y - Math.cos(a) * 28); g.stroke();
  }
  shoulders(g, lin(g, 0, 208, 0, 300, ['#8c6a48', '#463120']), 214, 212);
  g.beginPath(); g.moveTo(48, 230); for (let i = 0; i <= 12; i++) g.lineTo(48 + i * 12, i % 2 ? 210 : 232); g.lineTo(192, 250); g.lineTo(48, 250); g.closePath(); fillS(g, lin(g, 0, 208, 0, 250, ['#c2a07a', '#7a5a3a']));
  for (let i = 0; i < 9; i++) { const a = 0.2 + i * 0.34, x = 120 + Math.cos(a * 3.14159 / 1.2 + 1.57) * 0 + (i - 4) * 12; ell(g, x, 246 + Math.abs(i - 4) * -3 + 12, 4, 7, '#efe7d2', 'rgba(0,0,0,.5)', 1, 0.3 * (i - 4)); }
  if (ch.mark === 'gem') gem(g, 120, 282, 11, P);
  path(g, [[104, 170], [136, 170], [140, 206], [100, 206]]); fillS(g, sk); g.fillStyle = 'rgba(0,0,0,.25)'; g.fill();
  g.beginPath(); g.moveTo(84, 100); g.bezierCurveTo(84, 62, 156, 62, 156, 100); g.lineTo(152, 140); g.bezierCurveTo(146, 172, 94, 172, 88, 140); g.closePath();
  fillS(g, sk); g.fillStyle = lin(g, 84, 0, 156, 0, ['rgba(0,0,0,.28)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.28)']); g.fill();
  g.strokeStyle = P.acc; g.lineWidth = 4; g.lineCap = 'round';
  [-1, 1].forEach(s => { for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(120 + s * (28 + i * 2), 126 + i * 10); g.lineTo(120 + s * (46 + i * 2), 122 + i * 10); g.stroke(); } });
  g.fillStyle = P.main; g.fillRect(80, 76, 80, 14); g.fillStyle = P.acc; g.fillRect(80, 82, 80, 3);
  eyes(g, etype(ch) === 'glow' ? 'glow' : 'round', P, 108, 19, 8, P.glow);
  g.strokeStyle = '#2a1410'; g.lineWidth = 3; g.beginPath(); g.moveTo(106, 150); g.quadraticCurveTo(120, 158, 134, 150); g.stroke();
  if (ch.mark === 'rune') rune(g, 120, 98, 7, P.glow);
  if (ch.mark === 'scar') { g.strokeStyle = 'rgba(150,40,50,.9)'; g.lineWidth = 3; g.beginPath(); g.moveTo(94, 96); g.lineTo(110, 136); g.stroke(); }
};
