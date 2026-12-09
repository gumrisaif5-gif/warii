'use strict';
// ===== Figures 1/2: knight, mage, ninja, demon, robot =====
function rr(g, x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
const etype = ch => (ch.eyes === 'visor' ? 'slit' : ch.eyes);

FIG.knight = (g, ch, P) => {
  shoulders(g, lin(g, 0, 210, 0, 300, [P.steel, P.steelD]), 204, 214);
  [-1, 1].forEach(s => { ell(g, 120 + s * 86, 226, 40, 27, lin(g, 0, 200, 0, 254, [P.hi, P.steel, P.steelD])); shine(g, 120 + s * 86, 226, 32, 18); });
  ell(g, 120, 208, 48, 18, lin(g, 0, 190, 0, 226, [P.steel, P.steelD]));
  if (ch.mark === 'gem') gem(g, 120, 266, 15, P); else if (ch.mark === 'rune') rune(g, 120, 266, 14, P.glow);
  else { ell(g, 120, 266, 16, 16, P.accD); ell(g, 120, 266, 8, 8, P.acc, false); }
  g.beginPath(); g.moveTo(120, 62); g.bezierCurveTo(150, 18, 202, 28, 208, 80); g.bezierCurveTo(176, 56, 150, 72, 126, 86); g.closePath();
  fillS(g, lin(g, 120, 30, 200, 80, [P.acc, P.accD]));
  g.beginPath(); g.moveTo(76, 176); g.lineTo(76, 104); g.bezierCurveTo(76, 56, 164, 56, 164, 104); g.lineTo(164, 176); g.quadraticCurveTo(120, 198, 76, 176); g.closePath();
  fillS(g, lin(g, 76, 0, 164, 0, [P.steelD, P.hi, P.steel, P.steelD]));
  path(g, [[116, 62], [124, 62], [126, 114], [114, 114]]); fillS(g, P.steelD);
  rr(g, 86, 114, 68, 18, 6); fillS(g, '#07080f', 'rgba(0,0,0,.8)', 1.5);
  eyes(g, etype(ch), P, 123, 18, 7, P.glow);
  path(g, [[115, 132], [125, 132], [126, 176], [114, 176]]); fillS(g, P.steelD);
  for (let i = 0; i < 3; i++) [-1, 1].forEach(s => ell(g, 120 + s * (22 + i * 5), 150 + i * 8, 2.2, 2.2, '#05060b', false));
  faceMark(g, ch, P, true);
};

FIG.mage = (g, ch, P) => {
  shoulders(g, lin(g, 0, 210, 0, 300, [P.mid, P.dark]), 212, 214);
  path(g, [[70, 214], [100, 196], [140, 196], [170, 214], [150, 252], [90, 252]]); fillS(g, lin(g, 0, 196, 0, 252, [P.main, P.dark]));
  if (ch.mark === 'gem') gem(g, 120, 264, 12, P); else rune(g, 120, 264, 12, P.glow);
  g.beginPath(); g.moveTo(62, 220); g.bezierCurveTo(50, 120, 80, 42, 120, 34); g.bezierCurveTo(160, 42, 190, 120, 178, 220);
  g.bezierCurveTo(160, 196, 80, 196, 62, 220); g.closePath(); fillS(g, lin(g, 62, 0, 178, 0, [P.dark, P.main, P.dark]));
  g.beginPath(); g.moveTo(88, 178); g.bezierCurveTo(78, 120, 92, 78, 120, 72); g.bezierCurveTo(148, 78, 162, 120, 152, 178);
  g.bezierCurveTo(140, 192, 100, 192, 88, 178); g.closePath(); fillS(g, rad(g, 120, 130, 6, 62, ['#000', '#07050d', '#150e26']), 'rgba(0,0,0,.8)', 2);
  eyes(g, ch.eyes === 'round' ? 'round' : 'glow', P, 128, 17, 8, P.glow);
  if (ch.mark === 'rune' || ch.mark === 'gem') rune(g, 120, 92, 8, P.glow);
  g.strokeStyle = P.acc; g.lineWidth = 2.5; g.beginPath(); g.moveTo(88, 178); g.bezierCurveTo(78, 120, 92, 78, 120, 72);
  g.bezierCurveTo(148, 78, 162, 120, 152, 178); g.stroke();
  for (let i = 0; i < 4; i++) { const a = i * 1.6 + 0.4; rune(g, 120 + Math.cos(a) * 98, 150 + Math.sin(a) * 74, 6, P.glow); }
};

FIG.ninja = (g, ch, P) => {
  g.beginPath(); g.moveTo(150, 190); g.bezierCurveTo(204, 188, 232, 232, 228, 292); g.lineTo(208, 298); g.bezierCurveTo(208, 252, 188, 228, 146, 216); g.closePath();
  fillS(g, lin(g, 150, 190, 228, 292, [P.acc, P.accD]));
  shoulders(g, lin(g, 0, 210, 0, 300, [P.mid, P.dark]), 192, 214);
  g.lineCap = 'butt'; g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 9;
  g.beginPath(); g.moveTo(72, 228); g.lineTo(170, 302); g.moveTo(168, 228); g.lineTo(70, 302); g.stroke();
  g.strokeStyle = P.steel; g.lineWidth = 1.5; g.stroke();
  ell(g, 120, 264, 14, 14, P.dark); g.strokeStyle = P.acc; g.lineWidth = 2.5;
  for (let i = 0; i < 4; i++) { const a = i * 1.5708 + 0.4; g.beginPath(); g.moveTo(120, 264); g.lineTo(120 + Math.cos(a) * 14, 264 + Math.sin(a) * 14); g.stroke(); }
  ell(g, 120, 200, 30, 16, P.dark);
  ell(g, 120, 120, 46, 56, lin(g, 74, 0, 166, 0, [P.dark, P.mid, P.dark]));
  const sk = SKINS[ch.name.length % SKINS.length];
  g.save(); g.beginPath(); g.ellipse(120, 120, 46, 56, 0, 0, 6.2832); g.clip();
  g.fillStyle = sk; g.fillRect(70, 104, 100, 24); g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(70, 104, 100, 6); g.restore();
  eyes(g, etype(ch), P, 117, 17, 7, ch.eyes === 'glow' ? P.glow : '#fff');
  path(g, [[72, 86], [168, 86], [170, 102], [70, 102]]); fillS(g, lin(g, 0, 86, 0, 102, [P.acc, P.accD]));
  path(g, [[100, 86], [140, 86], [140, 102], [100, 102]]); fillS(g, lin(g, 100, 0, 140, 0, [P.hi, P.steel]));
  g.beginPath(); g.moveTo(166, 92); g.bezierCurveTo(196, 84, 212, 100, 216, 124); g.lineTo(205, 122); g.bezierCurveTo(198, 106, 184, 100, 166, 102); g.closePath(); fillS(g, P.accD);
  faceMark(g, ch, P, true);
};

FIG.demon = (g, ch, P) => {
  const skin = hsl(ch.hue, 48, 38), skinD = hsl(ch.hue, 50, 19), bone = '#e9dcc3';
  [-1, 1].forEach(s => {
    g.beginPath(); g.moveTo(120 + s * 30, 74); g.bezierCurveTo(120 + s * 62, 62, 120 + s * 88, 32, 120 + s * 78, 4);
    g.bezierCurveTo(120 + s * 70, 36, 120 + s * 48, 54, 120 + s * 20, 86); g.closePath(); fillS(g, lin(g, 0, 0, 0, 86, [bone, '#8d7e65']));
  });
  shoulders(g, lin(g, 0, 210, 0, 300, [skin, skinD]), 212, 214);
  [-1, 1].forEach(s => {
    path(g, [[120 + s * 76, 216], [120 + s * 102, 168], [120 + s * 106, 226]]); fillS(g, lin(g, 0, 168, 0, 226, [bone, '#7d6f58']));
    path(g, [[120 + s * 60, 210], [120 + s * 74, 178], [120 + s * 86, 218]]); fillS(g, bone);
  });
  g.save(); g.strokeStyle = P.glow; g.lineWidth = 2.5; g.shadowColor = P.glow; g.shadowBlur = 10; g.lineCap = 'round';
  g.beginPath(); g.moveTo(86, 242); g.lineTo(120, 272); g.lineTo(154, 242); g.moveTo(120, 254); g.lineTo(120, 298); g.stroke(); g.restore();
  path(g, [[100, 176], [140, 176], [148, 218], [92, 218]]); fillS(g, skinD);
  [-1, 1].forEach(s => { path(g, [[120 + s * 40, 108], [120 + s * 78, 84], [120 + s * 44, 138]]); fillS(g, skin); });
  g.beginPath(); g.moveTo(80, 102); g.bezierCurveTo(80, 66, 160, 66, 160, 102); g.lineTo(156, 140); g.bezierCurveTo(150, 180, 90, 180, 84, 140); g.closePath();
  fillS(g, lin(g, 80, 0, 160, 0, [skinD, skin, skinD]));
  path(g, [[84, 108], [116, 122], [116, 110], [84, 92]]); fillS(g, skinD, false);
  path(g, [[156, 108], [124, 122], [124, 110], [156, 92]]); fillS(g, skinD, false);
  eyes(g, etype(ch), P, 124, 22, 8, P.glow);
  g.strokeStyle = '#1a0a10'; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(102, 156); g.quadraticCurveTo(120, 166, 138, 156); g.stroke();
  [-1, 1].forEach(s => { path(g, [[120 + s * 12, 158], [120 + s * 19, 157], [120 + s * 14, 171]]); fillS(g, '#fff', 'rgba(0,0,0,.5)', 1); });
  faceMark(g, ch, P, false);
};

FIG.robot = (g, ch, P) => {
  shoulders(g, lin(g, 0, 210, 0, 300, [P.steel, P.steelD]), 198, 216);
  [-1, 1].forEach(s => { ell(g, 120 + s * 88, 230, 26, 26, lin(g, 0, 204, 0, 256, [P.hi, P.steelD])); ell(g, 120 + s * 88, 230, 12, 12, P.steelD); ell(g, 120 + s * 88, 230, 5, 5, P.acc, false); });
  path(g, [[84, 248], [156, 248], [150, 298], [90, 298]]); fillS(g, P.steelD);
  g.save(); g.shadowColor = P.glow; g.shadowBlur = 16; ell(g, 120, 272, 13, 13, P.glow, 'rgba(0,0,0,.6)', 2); g.restore(); ell(g, 120, 272, 6, 6, '#fff', false);
  [-1, 1].forEach(s => { g.fillStyle = P.steelD; g.fillRect(120 + s * 18 - 6, 184, 12, 36); g.fillStyle = P.hi; g.fillRect(120 + s * 18 - 2, 184, 4, 36); });
  rr(g, 72, 62, 96, 128, 16); fillS(g, lin(g, 72, 0, 168, 0, [P.steelD, P.hi, P.steel, P.steelD]));
  [-1, 1].forEach(s => { g.fillStyle = P.steelD; g.fillRect(s < 0 ? 58 : 168, 100, 14, 42); ell(g, s < 0 ? 65 : 175, 121, 5, 5, P.acc, false); });
  rr(g, 84, 96, 72, 36, 10); fillS(g, '#05070d', 'rgba(0,0,0,.8)', 1.5);
  if (ch.eyes === 'visor') {
    g.save(); g.shadowColor = P.glow; g.shadowBlur = 12; g.fillStyle = lin(g, 90, 0, 150, 0, [P.acc, P.glow, P.acc]); g.fillRect(90, 108, 60, 10); g.restore();
  } else eyes(g, etype(ch), P, 114, 17, 8, P.glow);
  for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(100, 146 + i * 8, 40, 3); }
  ell(g, 120, 72, 12, 4, P.acc, false);
  if (ch.mark === 'gem') gem(g, 120, 160, 0.1, P);
  faceMark(g, ch, P, true);
};
