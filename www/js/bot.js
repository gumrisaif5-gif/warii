'use strict';
// ===== Bot opponent: values the hidden power with some noise, spends budget evenly =====
const BOT = {
  easy:   { noise: 0.40, aggr: 0.80, w: [0.75, 0.20, 0.05] },
  normal: { noise: 0.20, aggr: 1.00, w: [0.60, 0.30, 0.10] },
  hard:   { noise: 0.07, aggr: 1.12, w: [0.40, 0.35, 0.25] }
};
const BOT_AVG = ROSTER.reduce((s, c) => s + c.power, 0) / ROSTER.length;
const BOT_GAMMA = 1.6;
const BOT_K = ROSTER.reduce((s, c) => s + Math.pow(c.power / BOT_AVG, BOT_GAMMA), 0) / ROSTER.length;

function pickWeighted(list, weights, rnd) {
  let tot = 0;
  for (let i = 0; i < list.length; i++) tot += weights[i];
  let r = rnd() * tot;
  for (let i = 0; i < list.length; i++) { r -= weights[i]; if (r <= 0) return list[i]; }
  return list[list.length - 1];
}

// the most this bot is willing to pay for the current character
function botCap(m, p, level, rnd) {
  const cfg = BOT[level] || BOT.normal;
  const truth = ROSTER_BY_ID[m.cur.id].power;
  const est = Math.max(1, truth * (1 + (rnd() * 2 - 1) * cfg.noise));
  const left = Math.max(1, m.rounds - m.idx);
  const unit = m.money[p] / (left * BOT_K);
  const val = unit * Math.pow(est / BOT_AVG, BOT_GAMMA) * cfg.aggr;
  // paying more than the rival can ever answer is pointless
  const rival = m.money[1 - p];
  if (rival < 1) return Math.min(m.money[p], 1);   // rival is broke: take it for $1
  return Math.max(0, Math.min(Math.round(val), m.money[p], rival));
}

function botChoose(m, p, level, rnd) {
  rnd = rnd || Math.random;
  const cfg = BOT[level] || BOT.normal, c = m.cur, acts = legal(m);
  const cap = botCap(m, p, level, rnd);
  const bids = acts.filter(a => a.type === 'bid' && c.bid + a.inc <= Math.max(cap, 0));
  if (bids.length) {
    const incs = bids.map(a => a.inc);
    const weights = incs.map(i => cfg.w[INCS.indexOf(i)]);
    return { type: 'bid', inc: pickWeighted(incs, weights, rnd) };
  }
  return acts.find(a => a.type === 'skip' || a.type === 'fold');
}
