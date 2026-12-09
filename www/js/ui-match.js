'use strict';
// ===== Match flow: rounds, animations, result screen =====
let M = null, MODE = 'bot', busy = false, matchId = 0, cardCh = null, quitArmed = false;
const SIDES = [null, null], BOT_SIDE = 1;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const isBot = p => MODE === 'bot' && p === BOT_SIDE;
const pname = p => (isBot(p) ? 'الكمبيوتر' : CFG.names[p]);
const pcolor = p => (p === 0 ? '#35d0c6' : '#ff6b8a');
const say = t => { $('#msg').textContent = t || ''; };

function buildSide(p) {
  const el = $('#side' + p);
  el.className = 'side p' + p + (p === 1 ? ' top' : ' bottom') + (p === 1 && MODE === '2p' ? ' flip' : '');
  el.innerHTML = '<div class="phead"><div class="pname"><i></i><span></span></div><div class="pmoney">$20</div></div><div class="pcoll"></div><div class="pcap"></div>' +
    '<div class="pctl"><button class="bidbtn" data-inc="1"></button><button class="bidbtn" data-inc="2"></button><button class="bidbtn" data-inc="5"></button><button class="altbtn"></button></div>';
  const q = s => el.querySelector(s);
  const S = { el, money: q('.pmoney'), coll: q('.pcoll'), cap: q('.pcap'), ctl: q('.pctl'), bids: [...el.querySelectorAll('.bidbtn')], alt: q('.altbtn'), shown: 0, shownMoney: START_MONEY };
  q('.pname span').textContent = pname(p);
  S.bids.forEach(b => b.addEventListener('click', () => humanAct(p, { type: 'bid', inc: +b.dataset.inc })));
  S.alt.addEventListener('click', () => humanAct(p, { type: M.cur.phase === 'open' ? 'skip' : 'fold' }));
  if (isBot(p)) S.ctl.classList.add('off');
  SIDES[p] = S;
}

function startMatch(mode) {
  MODE = mode; M = newMatch({ rounds: CFG.rounds }); busy = true; matchId++; cardCh = null; quitArmed = false;
  show('match'); buildSide(0); buildSide(1);
  $('#dots').innerHTML = '<i></i>'.repeat(M.rounds);
  $('#card').classList.add('hid'); say('');
  renderAll(); sleep(350).then(() => beginRound(matchId));
}

async function beginRound(id) {
  if (id !== matchId) return;
  busy = true;
  const ch = ROSTER_BY_ID[M.cur.id], card = $('#card');
  cardCh = ch;
  $('#cname').textContent = ch.name; $('#ctitle').textContent = ch.title;
  const tb = $('#tier'), t = TIERS[tierOf(ch.power)];
  tb.classList.toggle('on', CFG.hint); tb.textContent = t.ar; tb.style.background = t.color;
  say('جولة ' + (M.idx + 1) + ': من يريد ' + ch.name + '؟');
  renderAll();
  card.classList.remove('hid', 'burn', 'enter'); void card.offsetWidth; card.classList.add('enter');
  SND.draw();
  const c = FX.center(card); FX.ring(c.x, c.y, '#ffcc33', 140); FX.burst(c.x, c.y, '#ffd35e', 28, 220, 90);
  await sleep(850); if (id !== matchId) return;
  card.classList.remove('enter'); busy = false; nextTurn();
}

function nextTurn() {
  if (!M || !M.cur || M.cur.phase === 'done') return;
  const c = M.cur, p = c.turn, acts = legal(M), id = matchId;
  renderAll();
  if (acts.length === 1) {
    say(pname(p) + (c.phase === 'open' ? ' لا يملك رصيداً للمزايدة' : ' لا يستطيع مجاراة العرض'));
    setTimeout(() => { if (id === matchId && !busy) doAction(acts[0]); }, 1200);
    return;
  }
  if (isBot(p)) setTimeout(() => { if (id === matchId && !busy) doAction(botChoose(M, p, CFG.level)); }, 700 + Math.random() * 800);
  else SND.turn();
}

function humanAct(p, a) { if (!busy && M && M.cur && M.cur.phase !== 'done' && M.cur.turn === p && !isBot(p)) doAction(a); }

async function doAction(a) {
  if (busy) return;
  busy = true;
  const id = matchId, p = M.cur.turn, r = act(M, a);
  if (r.ev === 'error') { busy = false; SND.err(); return; }
  if (r.ev === 'bid') {
    SND.bid(r.bid);
    FX.coins(FX.center(SIDES[p].money), FX.center($('#price')), Math.min(7, 2 + r.inc));
    const pr = $('#price'); pr.classList.remove('bump'); void pr.offsetWidth; pr.classList.add('bump');
    if (r.inc >= 5) { const m = $('#match'); m.classList.remove('shake'); void m.offsetWidth; m.classList.add('shake'); }
    say(pname(p) + ' يرفع العرض إلى ' + usd(r.bid));
    renderAll(); await sleep(550); if (id !== matchId) return;
    busy = false; nextTurn(); return;
  }
  if (r.ev === 'skip') {
    SND.skip(); say(pname(p) + ' تخطّى'); renderAll(); await sleep(700); if (id !== matchId) return;
    busy = false; nextTurn(); return;
  }
  if (r.ev === 'win') await animWin(r, p); else await animBurn();
  if (id !== matchId) return;
  await sleep(450); if (id !== matchId) return;
  if (nextRound(M)) beginRound(id); else finishMatch(id);
}

function flyTo(card, to) {
  return new Promise(res => {
    const from = FX.center(card);
    const an = card.animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(' + (to.x - from.x) + 'px,' + (to.y - from.y) + 'px) scale(.16)', opacity: 0.15 }],
      { duration: 650, easing: 'cubic-bezier(.5,0,.8,.45)', fill: 'forwards' });
    let done = false; const fin = () => { if (!done) { done = true; res(); } };
    an.onfinish = fin; setTimeout(fin, 800);
  });
}
async function animWin(r, folder) {
  const w = r.winner, ch = ROSTER_BY_ID[r.id], card = $('#card'), S = SIDES[w], loser = 1 - w;
  SND.win();
  say(pname(loser) + ' انسحب. ' + pname(w) + ' يحصل على ' + ch.name + ' بـ ' + usd(r.price));
  const c = FX.center(card); FX.ring(c.x, c.y, pcolor(w), 170); FX.burst(c.x, c.y, '#ffd35e', 44, 280);
  FX.coins(FX.center(S.money), c, 6);
  renderMoneyOnly(w);
  await sleep(350);
  await flyTo(card, FX.center(S.coll));
  card.classList.add('hid'); card.getAnimations().forEach(x => x.cancel());
  renderAll();
  const e = FX.center(S.coll); FX.burst(e.x, e.y, pcolor(w), 18, 140);
}
async function animBurn() {
  const card = $('#card'); SND.burn(); say('لم يزايد أحد. احترقت الشخصية!');
  const c = FX.center(card); FX.embers(c.x, c.y, 60);
  card.classList.add('burn'); await sleep(1100);
  card.classList.add('hid'); card.classList.remove('burn');
}

// ---------- rendering ----------
function renderMoneyOnly(p) { setMoney(SIDES[p], M.money[p]); }
function setMoney(S, v) {
  if (S.shownMoney === v) return;
  const from = S.shownMoney; S.shownMoney = v;
  S.money.classList.remove('dn'); void S.money.offsetWidth; if (v < from) S.money.classList.add('dn');
  const t0 = performance.now();
  (function tick(now) { const k = Math.min(1, (now - t0) / 500); S.money.textContent = '$' + Math.round(from + (v - from) * k); if (k < 1) requestAnimationFrame(tick); })(t0);
}
function renderAll() {
  if (!M) return;
  const c = M.cur;
  $('#rnd').textContent = 'الجولة ' + Math.min(M.idx + 1, M.rounds) + ' / ' + M.rounds;
  [...$('#dots').children].forEach((d, i) => { d.className = i < M.idx ? 'done' : i === M.idx ? 'cur' : ''; });
  $('#pbid').textContent = '$' + (c ? c.bid : 0);
  const who = c && c.leader >= 0 ? c.leader : -1, pw = $('#pwho');
  pw.textContent = who >= 0 ? pname(who) : 'لا عروض'; pw.style.setProperty('--lc', who >= 0 ? pcolor(who) : 'var(--muted)');
  [0, 1].forEach(renderSide);
}
function renderSide(p) {
  const S = SIDES[p], c = M.cur; if (!S) return;
  setMoney(S, M.money[p]);
  while (S.shown < M.won[p].length) {
    const cv = thumb(ROSTER_BY_ID[M.won[p][S.shown]], 24, 30); cv.classList.add('pop');
    const none = S.coll.querySelector('.none'); if (none) none.remove();
    S.coll.appendChild(cv); S.shown++;
  }
  if (!S.shown && !S.coll.firstChild) S.coll.innerHTML = '<span class="none">لا شخصيات بعد</span>';
  const live = c && c.phase !== 'done', turn = live && c.turn === p, nm = cardCh ? cardCh.name + ' · ' : '';
  S.el.classList.toggle('turn', !!turn);
  if (!live) S.cap.textContent = '';
  else if (turn) {
    if (isBot(p)) S.cap.innerHTML = '<span class="think">يفكّر</span>';
    else S.cap.textContent = nm + (c.phase === 'open' ? 'دورك: افتح المزاد أو تخطَّ' : 'دورك: ارفع العرض أو انسحب');
  } else S.cap.textContent = nm + 'العرض الحالي ' + usd(c.bid);
  const acts = turn && !busy && !isBot(p) ? legal(M) : [], base = c ? c.bid : 0;
  S.bids.forEach(b => {
    const inc = +b.dataset.inc; b.disabled = !acts.some(a => a.type === 'bid' && a.inc === inc);
    b.innerHTML = '+' + inc + '<small>$' + (base + inc) + '</small>';
  });
  S.alt.textContent = c && c.phase === 'open' ? 'تخطي' : 'انسحاب';
  S.alt.disabled = !acts.some(a => a.type === 'skip' || a.type === 'fold');
}
(function cardLoop(now) {
  if (cardCh && $('#match').classList.contains('on')) { const cv = $('#cardArt'); drawPortrait(cv.getContext('2d'), cardCh, cv.width, cv.height, now / 1000, true, 2); }
  requestAnimationFrame(cardLoop);
})(performance.now());

$('#quit').addEventListener('click', () => {
  if (!quitArmed) { quitArmed = true; toast('اضغط مرة أخرى للخروج من المباراة'); setTimeout(() => { quitArmed = false; }, 2000); return; }
  matchId++; M = null; cardCh = null; show('menu');
});

// ---------- result ----------
function finishMatch(id) {
  if (id !== matchId) return;
  say(''); const sc = score(M);
  CFG.played++;
  if (MODE === 'bot') { if (sc.winner === 0) CFG.winsBot++; else if (sc.winner === 1) CFG.lossBot++; } else if (sc.winner >= 0) CFG.wins2p++;
  saveCfg();
  setTimeout(() => { if (id === matchId) { show('result'); runResult(id, sc); } }, 400);
}
async function runResult(id, sc) {
  $('#rtitle').textContent = 'لحظة الحقيقة'; $('#verdict').textContent = ''; $('#burned').textContent = '';
  $('#s0').textContent = '0'; $('#s1').textContent = '0'; $('#t0').style.width = '50%'; $('#t1').style.width = '50%';
  const rows = [[], []], tot = [0, 0];
  [0, 1].forEach(p => {
    const col = $('#col' + p); col.innerHTML = '<h4></h4>'; col.firstChild.textContent = pname(p) + ' · بقي ' + usd(M.money[p]);
    col.firstChild.style.color = pcolor(p);
    if (!M.won[p].length) { const n = document.createElement('div'); n.className = 'note'; n.textContent = 'لم يشترِ أي شخصية'; col.appendChild(n); }
    M.won[p].forEach(cid => {
      const ch = ROSTER_BY_ID[cid], row = document.createElement('div'); row.className = 'crow';
      row.appendChild(thumb(ch, 34, 42));
      row.insertAdjacentHTML('beforeend', '<div class="cn"></div><div class="cp">؟</div>'); row.querySelector('.cn').textContent = ch.name;
      col.appendChild(row); rows[p].push([row, ch]);
    });
  });
  const n = Math.max(rows[0].length, rows[1].length);
  for (let i = 0; i < n; i++) for (const p of [0, 1]) {
    if (!rows[p][i]) continue;
    await sleep(700); if (id !== matchId) return;
    const [row, ch] = rows[p][i]; row.classList.add('show'); row.querySelector('.cp').textContent = ch.power;
    tot[p] += ch.power; SND.reveal();
    const e = FX.center(row); FX.burst(e.x, e.y, TIERS[tierOf(ch.power)].color, 14, 150, 120);
    $('#s' + p).textContent = tot[p];
    const sum = tot[0] + tot[1] || 1; $('#t0').style.width = (tot[0] / sum * 100) + '%'; $('#t1').style.width = (tot[1] / sum * 100) + '%';
  }
  await sleep(800); if (id !== matchId) return;
  const v = $('#verdict'), w = sc.winner;
  if (w < 0) { v.textContent = 'تعادل!'; SND.skip(); }
  else {
    const human = MODE === 'bot' ? w === 0 : true;
    v.textContent = (MODE === 'bot' ? (w === 0 ? 'مبروك، فزت!' : 'فاز الكمبيوتر') : pname(w) + ' يفوز!') + (sc.tieBreak ? ' (بفارق المال)' : '');
    v.style.color = pcolor(w);
    if (human) { SND.victory(); FX.confetti(130); } else SND.defeat();
  }
  $('#rtitle').textContent = 'النتيجة النهائية';
  if (M.burned.length) $('#burned').textContent = 'احترق: ' + M.burned.map(c => ROSTER_BY_ID[c].name + ' (' + ROSTER_BY_ID[c].power + ')').join(' · ');
}
$('#again').addEventListener('click', () => { SND.click(); startMatch(MODE); });
$('#toMenu').addEventListener('click', () => { SND.click(); matchId++; show('menu'); });
