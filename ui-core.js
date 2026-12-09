'use strict';
// ===== UI core: settings, navigation, menu, codex, help =====
const $ = s => document.querySelector(s);
// keeps "$7" in reading order inside right-to-left sentences
const usd = n => '⁦$' + n + '⁩';
const DPR = Math.min(window.devicePixelRatio || 1, 2);
const DEF = { rounds: 10, level: 'normal', hint: false, sfx: true, music: true, names: ['اللاعب 1', 'اللاعب 2'], played: 0, winsBot: 0, lossBot: 0, wins2p: 0 };
const KEY = 'warriors-auction-v1';
let CFG = (function () {
  let o = null;
  try { o = JSON.parse(localStorage.getItem(KEY)); } catch (e) { o = null; }
  const c = Object.assign({}, DEF, o || {});
  c.names = Array.isArray(c.names) && c.names.length === 2 ? c.names : DEF.names.slice();
  return c;
})();
function saveCfg() { try { localStorage.setItem(KEY, JSON.stringify(CFG)); } catch (e) { /* storage may be blocked */ } }
SND.setSfx(CFG.sfx); SND.setMusic(CFG.music);
document.addEventListener('pointerdown', () => SND.init());

function show(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === id));
  if (id === 'codex') buildCodex();
  if (id === 'menu') refreshMenu();
  if (id === 'settings') syncSettings();
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-go]');
  if (b) { SND.click(); show(b.dataset.go); }
  const a = e.target.closest('[data-act]');
  if (a) { SND.click(); startMatch(a.dataset.act); }
});
let toastT = 0;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 1700); }

function thumb(ch, cssW, cssH) {
  const c = document.createElement('canvas');
  c.width = Math.round(cssW * DPR); c.height = Math.round(cssH * DPR);
  drawPortrait(c.getContext('2d'), ch, c.width, c.height, 0.6, false, 0.8);
  return c;
}

// ---------- menu ----------
function refreshMenu() {
  const pool = ROSTER.filter(c => tierOf(c.power) === 'legend' || tierOf(c.power) === 'epic').sort(() => Math.random() - 0.5);
  document.querySelectorAll('.hc').forEach((cv, i) => drawPortrait(cv.getContext('2d'), pool[i], cv.width, cv.height, 0.8 + i, false, 0.8));
  $('#stats').textContent = CFG.played
    ? 'لعبت ' + CFG.played + ' مباراة · فزت على الكمبيوتر ' + CFG.winsBot + ' مرة'
    : 'لم تلعب بعد. افتح الموسوعة لتتعرف على قوى المحاربين.';
}

// ---------- codex ----------
let codexTier = 'all', modalRAF = 0;
function buildCodex() {
  const f = $('#codexFilter'); f.innerHTML = '';
  [['all', 'الكل'], ['legend', 'أسطوري'], ['epic', 'ملحمي'], ['rare', 'نادر'], ['common', 'عادي']].forEach(([k, l]) => {
    const b = document.createElement('button'); b.className = 'chip' + (codexTier === k ? ' on' : ''); b.textContent = l;
    b.onclick = () => { SND.click(); codexTier = k; buildCodex(); }; f.appendChild(b);
  });
  const g = $('#codexGrid'); g.innerHTML = '';
  ROSTER.filter(c => codexTier === 'all' || tierOf(c.power) === codexTier).sort((a, b) => b.power - a.power).forEach(ch => {
    const t = TIERS[tierOf(ch.power)], d = document.createElement('div');
    d.className = 'cx'; d.style.setProperty('--tc', t.color);
    d.appendChild(thumb(ch, 96, 120));
    const i = document.createElement('div'); i.className = 'cxi';
    i.innerHTML = '<div class="cxn"></div><div class="cxp">' + ch.power + '</div>'; i.firstChild.textContent = ch.name;
    d.appendChild(i); d.onclick = () => openModal(ch); g.appendChild(d);
  });
}
function openModal(ch) {
  SND.click();
  const t = TIERS[tierOf(ch.power)], box = $('#mbox');
  box.style.setProperty('--tc', t.color); box.style.setProperty('--tcg', t.color + '66');
  box.innerHTML = '<canvas width="480" height="600"></canvas><h3></h3><p class="big">' + ch.power + '</p><p></p><p></p>';
  box.querySelector('h3').textContent = ch.name;
  const ps = box.querySelectorAll('p'); ps[1].textContent = t.ar + ' · ' + ch.title; ps[2].textContent = ch.lore;
  const cv = box.querySelector('canvas'), g = cv.getContext('2d');
  $('#modal').classList.add('on');
  cancelAnimationFrame(modalRAF);
  (function loop(now) { drawPortrait(g, ch, 480, 600, now / 1000, true, 2); modalRAF = requestAnimationFrame(loop); })(performance.now());
}
$('#modal').addEventListener('click', () => { $('#modal').classList.remove('on'); cancelAnimationFrame(modalRAF); });

// ---------- settings ----------
function chipRow(el, items, cur, pick) {
  el.innerHTML = '';
  items.forEach(([v, l]) => {
    const b = document.createElement('button'); b.className = 'chip' + (v === cur ? ' on' : ''); b.textContent = l;
    b.onclick = () => { SND.click(); pick(v); chipRow(el, items, v, pick); }; el.appendChild(b);
  });
}
function syncSettings() {
  chipRow($('#setRounds'), [8, 10, 12, 15].map(n => [n, String(n)]), CFG.rounds, v => { CFG.rounds = v; saveCfg(); });
  chipRow($('#setLevel'), [['easy', 'سهل'], ['normal', 'متوسط'], ['hard', 'صعب']], CFG.level, v => { CFG.level = v; saveCfg(); });
  $('#name0').value = CFG.names[0]; $('#name1').value = CFG.names[1];
  $('#setHint').checked = CFG.hint; $('#setSfx').checked = CFG.sfx; $('#setMusic').checked = CFG.music;
}
['name0', 'name1'].forEach((id, i) => $('#' + id).addEventListener('input', e => { CFG.names[i] = e.target.value.trim() || DEF.names[i]; saveCfg(); }));
$('#setHint').onchange = e => { CFG.hint = e.target.checked; saveCfg(); };
$('#setSfx').onchange = e => { CFG.sfx = e.target.checked; SND.setSfx(CFG.sfx); saveCfg(); };
$('#setMusic').onchange = e => { CFG.music = e.target.checked; SND.setMusic(CFG.music); saveCfg(); };

refreshMenu();
