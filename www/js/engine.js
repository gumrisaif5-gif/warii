'use strict';
// ===== Warriors' Auction — pure rules engine (no DOM) =====
const START_MONEY = 20;
const INCS = [1, 2, 5];
const other = p => 1 - p;

function shuffle(a, rnd) {
  rnd = rnd || Math.random;
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function newMatch(opts) {
  opts = opts || {};
  const ids = shuffle(ROSTER.map(c => c.id), opts.rnd);
  const rounds = Math.min(opts.rounds || 10, ids.length);
  const m = {
    rounds, deck: ids.slice(0, rounds), idx: 0,
    money: [START_MONEY, START_MONEY],
    won: [[], []], paid: [[], []], burned: [],
    first: 0, over: false, cur: null
  };
  openRound(m);
  return m;
}

function openRound(m) {
  m.cur = { id: m.deck[m.idx], phase: 'open', bid: 0, leader: -1, turn: m.first, skips: 0, result: null };
}

// legal actions for the player whose turn it is
function legal(m) {
  const c = m.cur;
  if (m.over || !c || c.phase === 'done') return [];
  const out = [];
  for (const inc of INCS) if (c.bid + inc <= m.money[c.turn]) out.push({ type: 'bid', inc });
  out.push({ type: c.phase === 'open' ? 'skip' : 'fold' });
  return out;
}

function act(m, a) {
  const c = m.cur, p = c ? c.turn : -1;
  const ok = legal(m).some(x => x.type === a.type && (a.type !== 'bid' || x.inc === a.inc));
  if (!ok) return { ev: 'error' };
  if (a.type === 'bid') {
    c.bid += a.inc; c.leader = p; c.phase = 'bidding'; c.turn = other(p);
    return { ev: 'bid', p, inc: a.inc, bid: c.bid };
  }
  if (a.type === 'skip') {
    c.skips++;
    if (c.skips >= 2) return finish(m, 'burn');
    c.turn = other(p);
    return { ev: 'skip', p };
  }
  return finish(m, 'win');          // fold: leader takes the character
}

function finish(m, kind) {
  const c = m.cur;
  c.phase = 'done';
  if (kind === 'burn') {
    m.burned.push(c.id);
    c.result = { kind: 'burn' };
    return { ev: 'burn', id: c.id };
  }
  const w = c.leader;
  m.money[w] -= c.bid; m.won[w].push(c.id); m.paid[w].push(c.bid);
  c.result = { kind: 'win', winner: w, price: c.bid };
  return { ev: 'win', winner: w, price: c.bid, id: c.id };
}

// returns false when the match is over
function nextRound(m) {
  m.idx++; m.first = other(m.first);
  if (m.idx >= m.rounds || (m.money[0] < 1 && m.money[1] < 1)) { m.over = true; m.cur = null; return false; }
  openRound(m);
  return true;
}

const powerOf = id => ROSTER_BY_ID[id].power;

function score(m) {
  const tot = [0, 1].map(p => m.won[p].reduce((s, id) => s + powerOf(id), 0));
  let winner = tot[0] > tot[1] ? 0 : tot[1] > tot[0] ? 1 : -1, tieBreak = null;
  if (winner < 0 && m.money[0] !== m.money[1]) { winner = m.money[0] > m.money[1] ? 0 : 1; tieBreak = 'money'; }
  return { tot, winner, tieBreak };
}
