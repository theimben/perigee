// Race simulation. Everything lives in track space: dist along the lap, x across
// it, h above it. Curvature terms push ships wide in bends and lift them on crests.

import { rolling, rolled, noRolls, holding, inAir, anyTrick, whirling, backwards, onEdge, mirror, jumping, leapfrog, onTop, drawn, botch, mixed, LOOP, CORK, SPIN, COBRA } from './roll.js';
import { shipTeam } from './kit.js';
import { CRAFT, FLEET, STOCK, levelled, crew } from './garage.js';
import { powerOf, using, charge, SHOCK, GLIDE, KNOCK } from './power.js';
import { gateAt, BLOCK } from './track.js';
import { readUps, rivalUps, NONE, jumpHigh } from './upgrades.js';

export const CLASSES = [
  { id: 'cadet', name: 'Cadet', v: 100, a: 40, ai: 0.90, note: '360 km/h. Forgiving rivals.' },
  { id: 'pro', name: 'Pro', v: 126, a: 50, ai: 0.95, note: '450 km/h. Learn the airbrakes.' },
  { id: 'apex', name: 'Apex', v: 152, a: 62, ai: 0.985, note: '550 km/h. Bring a controller.' },
  { id: 'cruise', name: 'Cruise', v: 62, a: 28, ai: 0.84, note: '220 km/h. Relaxed, with time to think.' },
];

// slowest first, for menus. Cruise came later, so its number is out of order
export const CLASS_ORDER = [3, 0, 1, 2];
export const TEAMS = CRAFT.slice(0, STOCK);

export const ITEMS = {
  turbo: { name: 'Turbo', ico: 'M4 20 14 4v9h8L12 29v-9z' },
  lance: { name: 'Missile', ico: 'M15 2l5 8v11l5 6H5l5-6V10z' },
  mines: { name: 'Mines', ico: 'M15 7a8 8 0 1 0 .01 0zM15 1v5M15 24v5M1 15h5M24 15h5M5 5l4 4M21 21l4 4M25 5l-4 4M9 21l-4 4' },
  shield: { name: 'Shield', ico: 'M15 2l11 4v9c0 7-5 11-11 14C9 26 4 22 4 15V6z' },
  wave: { name: 'Gravity wave', ico: 'M2 21c5 0 5-12 10-12s4 12 9 12 4-6 7-6M2 28h26' },
};
const ITEM_KEYS = Object.keys(ITEMS);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const HOVER = 1.25;
const PITV = 0.42; // the pit lane's speed limit, as a share of what the class can do
const FP = {}, GT = {}, MV = {}, BT = {};
export const BOLT = 1.7; // seconds of warning before lightning lands
// Traffic, drifting cells and waterspouts: where one is at time t
// An alien's day: it creeps up to the edge and peeks over, leaps in, squats there, then leaps off the far side.
// Which side it comes from and where it lands change each time, the same on every screen. o.pose: 0 hidden, 1 peeking, 2 in the air, 3 sitting
function alien(q, t, o) {
  const T = t / q.P + q.p, n = Math.floor(T), f = T - n, h = v => { const s = Math.sin(v * 127.1 + q.id * 31.7) * 43758.5453; return s - Math.floor(s); }, side = h(n) < 0.5 ? -1 : 1, x = (h(n + 0.5) * 2 - 1) * q.w * 0.62, edge = q.w + 5; o.s = q.s; o.on = false; o.pose = 0; o.side = side; o.h = -12; o.x = side * edge; o.k = 0;
  if (f < 0.24) return o; if (f < 0.4) { const k = (f - 0.24) / 0.16; o.pose = 1; o.h = -6 + 6.4 * Math.min(1, k * 2.2); return o; }
  if (f < 0.5) { const k = (f - 0.4) / 0.1; o.pose = 2; o.k = k; o.x = side * edge + (x - side * edge) * k; o.h = 0.4 * (1 - k) + 26 * k * (1 - k); o.on = true; return o; }
  if (f < 0.86) { o.pose = 3; o.k = (f - 0.5) / 0.36; o.x = x; o.h = 0; o.on = true; return o; }
  const k = (f - 0.86) / 0.14; o.pose = 2; o.k = k; o.x = x + (-side * (q.w + 9) - x) * k; o.h = 30 * k * (1 - k) - 9 * k * k; o.on = o.h > -2; return o;
}
// a jet: quiet, then spitting for a moment as a warning, then roaring. o.k: how hard it is blowing, 0 to 1
function vent(q, t, o) { const f = (((t / q.P + q.p) % 1) + 1) % 1; o.s = q.s; o.x = q.x; o.h = 0; o.k = t < q.from ? 0 : f < 0.14 ? 0.16 * Math.sin(f / 0.14 * 3.14159) : f < 0.2 ? (f - 0.14) / 0.06 : f < 0.66 ? 1 : f < 0.76 ? 1 - (f - 0.66) / 0.1 : 0; o.on = o.k > 0.5; return o; }
export function moving(q, t, L, o = {}) { if (q.kind === 'alien') return alien(q, t, o); if (q.kind === 'vent') return vent(q, t, o); o.on = true; o.s = q.s + q.v * t; o.s = ((o.s % L) + L) % L; o.x = q.x + (q.a ? q.a * Math.sin(q.w * t + q.p) : 0); if (q.road) o.x = q.road.pitClear(o.s, o.x); o.h = q.h || 0; return o; }

const AIR = 26; // how hard steering pushes a ship sideways in the air, on top of turning it
const BIG = 7.5, FLAT = 2.4; // seconds of being another size, and of being flat
const FALLG = 30, HOPG = 44; // gravity in a jump off a ramp, and off the jump button, which is over sooner

// boulders on the racing surface: same places every lap and on every phone
function placeRocks(t, cuts, r) {
  const o = [], L = t.length, many = t.def.rocks === undefined ? 1 : t.def.rocks;
  for (const p of cuts) { const l = p.b - p.a; for (const f of l > 560 ? [0.42, 0.6] : [0.5]) { const s = p.a + l * f; o.push({ s, x: p.mid(s) + (r() < 0.5 ? -1 : 1) * 3.4, r: 1.7 + r() * 0.5 }); } }
  for (let s = 330; s < L - 300; s += (85 + r() * 105) / Math.max(0.25, many)) {
    if (!many) break;
    if (Math.abs(t.scalar(t.k, s)) > 0.003 || (t.def.mk && (t.scalar(t.loop, s) || t.scalar(t.cork, s) || t.scalar(t.tun, s) || t.gates.some(g => Math.abs(t.gap(g.s, s)) < 40))) || cuts.some(p => s > p.a - 60 && s < p.b + 60) || t.nearJump(s, 40, 130)) continue;
    const w = t.scalar(t.w, s), g = r() < 0.5 ? -1 : 1, q = 1.6 + r() * 1.6, x = g * (w - q - r() * w * 0.55); if (!t.pitBlocks(s, x + q * Math.sign(x))) o.push({ s, x, r: q });
  }
  // a row of boulders after each kicker: fly over them, find the way round, or smash through
  for (const h of t.hops) { const s = h.s + 34, w = t.scalar(t.w, s), side = r() < 0.5 ? -1 : 1; for (let x = -w + 2.4; x < w - 1; x += 5.2) if (x * side < w - 9) o.push({ s: s + (r() - 0.5) * 5, x, r: 1.9 + r() * 0.5 }); }
  for (const q of t.def.own || []) if (q.k === 'rock') o.push({ s: q.s, x: q.x || 0, r: 2.6 });
  return o.map((q, id) => ({ ...q, id }));
}
// how high the canyon wall stands d metres out from the edge of the track, near enough
const slope = d => (d < 7 ? d * d * 0.085 : 4.2 + 42 * ((d - 7) / 22) ** 0.85);
export const ROLL = 1.3, LAND = 2.8, DROP = 1.9; // seconds: off the wall, at rest, and how long a lava bomb takes
// where a loosened boulder is, some seconds after it broke away. Null once it has settled
export const gateWide = cls => 5.4 + Math.max(0, cls.v - 100) * 0.04; // a slalom gate, middle to pole
export function falling(q, age, w, o = {}) {
  if (q.bolt) { if (age >= BOLT) return null; o.x = q.x; o.h = 60; return o; }
  if (q.bomb) { if (age >= DROP) return null; const u = Math.max(0, age) / DROP; o.x = q.x + q.side * 34 * (1 - u); o.h = 95 * (1 - u ** 1.5) + q.r * 0.4; return o; }
  if (age >= LAND) return null; const a = Math.max(0, age);
  if (a < ROLL) { const u = a / ROLL, d = 16 * (1 - u * u); o.x = q.side * (w + d); o.h = slope(d) * (q.k || 1) + q.r * 0.5 + 1.6 * Math.abs(Math.sin(u * 9)) * (1 - u); return o; }
  const v = (a - ROLL) / (LAND - ROLL); o.x = q.side * w + (q.x - q.side * w) * (1 - (1 - v) ** 2); o.h = q.r * 0.4 + 3 * Math.abs(Math.sin(v * Math.PI * 2.5)) * (1 - v); return o;
}

// where along the lap something listed in a track's definition begins
export function segAt(t, c) { if (c.s !== undefined) return c.s; let at = 0, sum = 0; t.segs.forEach((g, i) => { if (i < c.seg) at += g.L; sum += g.L; }); return (at + c.at) * t.length / sum; }
// what moves along or across the track on each level
function placeMovers(t, r) {
  const o = [], L = t.length, T = t.def.traffic, add = q => o.push({ gone: 0, a: 0, p: 0, w: 0, v: 0, ...q, id: 500 + o.length, mv: 1 });
  if (T) for (let i = 0; i < T.n; i++) { const w = t.w[0] - 3.4, on = !T.one && i % 3 === 2, lane = on ? -w * (0.62 + 0.38 * (i % 2)) : w * [-0.12, 0.45, 1][i % 3 ? 1 + (i >> 1) % 2 : 0]; add({ kind: 'car', road: t.pits ? t : null, s: 180 + (L - 260) * (i + r() * 0.5) / T.n, x: lane, v: on ? -T.v * 0.8 : T.v * (0.85 + r() * 0.3), r: 1.9, a: on ? 0 : 1.2, w: 0.3 + r() * 0.3, p: r() * 6, look: Math.floor(r() * 4), big: i % 7 === 3 ? 1 : 0 }); }
  for (const c of t.def.cells || []) { const from = segAt(t, c); for (let i = 0; i < c.n; i++) { const s = t.wrap(from + i * c.gap * (c.s === undefined ? L / t.segs.reduce((a, g) => a + g.L, 0) : 1)), w = t.scalar(t.w, s); add({ kind: c.kind || 'cell', lift: c.kind === 'spout' ? 21 : 0, s, x: (r() * 2 - 1) * w * 0.4, a: w * (0.35 + r() * 0.2), w: (0.45 + r() * 0.5) * (c.fast || 1), p: r() * 6, r: c.r || 2.5 }); } }
  for (const c of t.vents || []) add({ kind: 'vent', s: c.s, x: c.x || 0, P: c.P || 4, p: c.p === undefined ? r() : c.p, from: (c.from || 0) * t.pace, r: 3.4, lift: 24 }); for (const c of t.caps || []) add({ kind: 'cap', s: c.s, x: c.x || 0, r: 3.6, lift: 20 });
  // toy bricks across the road, bumpers, marching doodles, and wisps that run away from you
  for (const c of t.walls || []) { const w = t.scalar(t.w, c.s), n = Math.floor((w * 2 - 1) / 3.5); for (let k = 0; k < (c.n || 1); k++) for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 3.5; if (c.hole !== undefined && Math.abs(x - c.hole) < 4.4) continue; add({ kind: 'brick', fix: 1, what: c.k, s: t.wrap(c.s + k * (c.gap || 60)), x, r: 1.65, look: (i + k * 2) % 5 }); } }
  for (const c of t.bumps || []) add({ kind: 'bump', fix: 1, s: c.s, x: c.x || 0, r: 2.5 });
  (t.bugs || []).forEach((c, row) => { const w = t.scalar(t.w, c.s), n = c.n || 5; for (let k = 0; k < (c.rows || 1); k++) for (let i = 0; i < n; i++) add({ kind: 'bug', fix: 1, row: row * 10 + k, s: t.wrap(c.s + k * 26), x: (i - (n - 1) / 2) * 4.6, a: Math.max(0.5, w - (n - 1) * 2.3 - 2.4), w: 6.28318 / (c.P || 6), p: k * 2.2 + row, r: 1.7, look: (row + k) % 4 }); });
  for (const c of t.wisps || []) { const w = t.scalar(t.w, c.s); add({ kind: 'wisp', s: c.s, x: 0, a: w * 0.62, w: 0.7 + r() * 0.5, p: r() * 6, v: L / t.pace * 0.80, r: 2.2 }); }
  for (const c of t.aliens || t.def.aliens || []) add({ kind: 'alien', s: segAt(t, c), x: 0, w: t.scalar(t.w, segAt(t, c)), P: c.P || 6, p: r(), r: 3.1 });
  return o;
}
// black holes: hit the middle and you come out further on; the rim tears at you instead
export const CORE = 3.7, RIM = 5.9;

export class Race {
  constructor(track, { cls = 0, team = 0, laps = 3, trial = false, assist = 0.45, rnd = Math.random, roster = null, pid = 0, sim = 0, ship = '', rivals = 7, couch = false, falls = true, ups = NONE, equal = false } = {}) {
    Object.assign(this, { track, cls: CLASSES[cls], clsIndex: cls, laps, trial, assist, rnd });
    this.time = 0; track.pace = track.length / (CLASSES[cls].v * 0.98); if (!track.sea) track.now = 0; if (track.sea) { track.sea.k = (100 / CLASSES[cls].v) ** 0.55; track.now = 0; } this.state = 'grid'; this.count = 3.6; this.events = [];
    this.missiles = []; this.mines = []; this.waves = []; this.finished = [];
    // online: ships marked own are simulated here, the rest follow the network
    this.online = !!roster && !couch; this.pid = pid; this.sim = sim; this.inbox = []; this.outbox = []; this.seq = 0;
    const n = roster ? roster.length : trial ? 1 : 1 + rivals;
    // what each ship has been upgraded with. Time trials, and races set to equal ships, use none
    this.equal = equal || trial; const human = this.equal ? [] : roster ? roster.filter(q => q.pid).map(q => q.up) : [ups], fit = (bot, u, i) => (this.equal ? readUps(NONE) : bot ? rivalUps(human, i) : readUps(u));
    this.ships = []; const own0 = roster ? null : shipTeam(ship) || TEAMS[team], from = own0 ? FLEET.findIndex(i => CRAFT[i].id === own0.id) + 1 : 0;
    for (let i = 0; i < n; i++) {
      const q = roster && roster[i], me = q ? q.pid === pid : i === n - 1, bot = q ? !q.pid : !me, own = bot ? crew(i, from) : shipTeam(q ? q.ship : ship), ti = bot ? Math.max(0, TEAMS.indexOf(own)) : q ? q.team : team;
      this.ships.push({
        id: i, me, team: own ? (this.equal ? levelled(own) : own) : TEAMS[ti] || TEAMS[0], gun: 0, hand: 0, teamIndex: ti, bot, pid: q ? q.pid : 0, own: q ? couch || me || (bot && sim === pid) : true, human: !bot && (me || couch), net: null, out: false,
        name: me && !couch ? 'You' : q && q.pid ? q.name : own.name + ' ' + (i < FLEET.length ? 'A' : 'B'),
        dist: -14 - i * 9, x: i % 2 ? 5.5 : -5.5, h: HOVER, vs: 0, vx: 0, vh: 0, psi: 0,
        steer: 0, abL: 0, abR: 0, thrust: 0, sz: 1, big: 0, bigT: 0, flatT: 0, boostT: 0, stun: 0, shieldT: 0, inv: 0, wreckT: 0, energy: 100, item: null, pow: 0.5, powT: 0,
        lap: 0, lapStart: 0, laps: [], rank: i + 1, finish: 0, tds: 0, slamT: 0, slamBy: null, slid: 0, shove: 0, roll: 0, pitch: 0, scrape: 0, air: 0, spin: 0,
        up: fit(bot, q ? q.up : ups, i), tidy: true,
        ai: { lane: (this.rnd() * 2 - 1) * 0.5, skill: 1.012 - i * 0.012, fire: 0, pow: 2 + this.rnd() * 6, wob: this.rnd() * 9 }, in: { thrust: 0, steer: 0, abL: 0, abR: 0 },
      });
    }
    this.me = this.ships.find(s => s.me);
    this.placePads(); this.broken = new Set(); this.falls = falls && !trial; this.fallT = 5; this.fallN = 0;
  }

  placePads() {
    const t = this.track, L = t.length;
    this.boosts = []; this.pads = [];
    let seed = 7 + (t.def.points ? t.def.points.length * 17 + Math.abs(t.def.points[0].x) : t.def.id.length * 13);
    const r = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const busy = s => t.crumbs.some(c => { const d = t.gap(c.s, s); return d > -34 && d < c.L + 8; }) || t.flows.some(f => { const d = t.gap(f.s, s); return d > -30 && d < f.L; }) || t.gates.some(g => BLOCK[g.type] && Math.abs(t.gap(g.s, s)) < 34), calm = s => !busy(s) && Math.abs(t.scalar(t.k, s)) < 0.0022 && Math.abs(t.scalar(t.k, s + 50)) < 0.005;
    const own = t.def.own || [], auto = t.def.auto !== 0; for (const q of own) if (t.pitBlocks(q.s, q.x || 0)) continue; else if (q.k === 'boost') this.boosts.push({ s: q.s, x: q.x || 0 }); else if (q.k === 'item' && !this.trial) this.pads.push({ s: q.s, x: q.x || 0, off: 0 });
    for (let s = 240, b = 0; s < L - 230 && auto; s += 20) {
      if (!calm(s) || t.pitQ(s) >= 0 || t.pitQ(s + 60) >= 0 || t.nearJump(s, 30, 100) || ((t.def.points || t.def.mk) && t.scalar(t.loop, s)) || own.some(q => q.k !== 'rock' && Math.abs(t.gap(q.s, s)) < 45)) continue;
      const w = t.scalar(t.w, s);
      if (b % 2 === 0) {
        const x = (r() * 2 - 1) * (w - 6);
        this.boosts.push({ s, x }); this.boosts.push({ s: s + 26, x: clamp(x + (r() - 0.5) * 5, -w + 5, w - 5) });
        s += 150;
      } else if (!this.trial) {
        for (const f of [-0.62, 0, 0.62]) this.pads.push({ s, x: f * (w - 2), off: 0 });
        s += 170 * (t.def.sparse || 1);
      } else s += 60;
      b++;
    }
    // a boost and a boulder or two in each shortcut
    const mid = (p, s) => { const w = t.scalar(t.w, s), E = t.ext[p.side]; return p.sg * (w + t.scalar(E.gap, s) + t.scalar(E.cw, s) / 2); };
    this.cuts = t.splits.map(p => ({ ...p, mid: s => mid(p, s) }));
    for (const p of this.cuts) this.boosts.push({ s: p.b - 175, x: mid(p, p.b - 175) });
    // speed for every jump, and a ring to fly through at the top of it
    this.rings = []; for (const j of t.jumps) { const w = t.scalar(t.w, j.s); for (const f of [-0.55, 0, 0.55]) this.boosts.push({ s: j.s - 30, x: f * w }); if (j.glide) { const x0 = (r() < 0.5 ? -1 : 1) * (w - 5); for (const f of [0.2, 0.5, 0.8]) this.rings.push({ s: j.s + f * (j.gap + 26), x: f === 0.5 ? -x0 : x0 * (f < 0.5 ? 0.1 : 0.55), h: j.h * (1 - f) + 4 * j.H * f * (1 - f) + HOVER }); continue; }
      // over a big one, a line of rings along the way a quick ship flies
      if (j.big) { const v = this.cls.v * 1.02, T = clamp(Math.max(j.T, (j.gap + 14) / v), 0, j.most), up = (FALLG / 2 * T * T - j.h) / T, x0 = (r() < 0.5 ? -1 : 1) * (w - 6); [0.24, 0.5, 0.74].forEach((f, i) => { const q = f * T; this.rings.push({ s: j.s + v * q, x: x0 * [0.1, -0.7, 0.7][i], h: j.h + up * q - FALLG / 2 * q * q + HOVER }); }); continue; }
      this.rings.push({ from: j.from, s: j.s + (j.drop ? 50 : 36), x: (r() * 2 - 1) * (w - 7), h: j.drop ? 17.6 : 11.6 }); }
    for (const h of t.hops) this.boosts.push({ s: h.s - 44, x: h.x });
    t.rocks = t.rocks || placeRocks(t, this.cuts, r); for (const q of t.rocks) q.hp = undefined; this.rocks = t.rocks.slice(); this.movers = placeMovers(t, r);
    this.tokens = this.trial ? [] : t.notes || []; this.jackpot = t.def.jackpot || 8;
    // lines of boosts that wind round a tube, for those who can follow them
    for (const n of t.def.nerves || []) { const from = segAt(t, n); for (let i = 0; i < n.n; i++) { const s = t.wrap(from + i * 34 * (n.s === undefined ? L / t.segs.reduce((a, g) => a + g.L, 0) : 1)), w = t.scalar(t.w, s); this.boosts.push({ s, x: (w - 7) * Math.sin(n.p + i * n.turn), nerve: 1 }); } }
  }

  get clock() { return this.state === 'grid' ? -this.count : this.time; }
  emit(type, ship, extra) { this.events.push({ type, ship, ...extra }); }

  // buttons that do something go through the inbox: what happened before a step is wiped as it starts
  update(dt) {
    this.events.length = 0;
    for (const f of this.inbox.splice(0)) f();
    const n = Math.max(1, Math.ceil(dt * (this.hz || 100)));
    for (let i = 0; i < n; i++) this.step(dt / n);
  }

  step(dt) {
    if (this.state === 'grid') {
      const c0 = Math.ceil(this.count); this.count -= dt;
      const c1 = Math.ceil(this.count);
      if (c1 !== c0 && c1 >= 1 && c1 <= 3) this.emit('count', this.me, { n: c1 });
      if (this.count <= 0) { this.state = 'race'; this.emit('go', this.me); }
    } else this.time += dt;
    this.track.now = this.clock; if (this.track.beat) this.track.beat(this.clock);
    const live = this.state !== 'grid';
    for (const s of this.ships) {
      if (!s.own) { this.follow(s, dt); continue; }
      if (!s.human || s.finish || s.out || s.asleep) this.think(s, dt);
      this.move(s, dt, live);
    }
    if (live && this.track.def.storm) this.bolts();
    if (live) for (const q of this.movers) if (q.kind === 'alien' && !(q.gone > this.time)) { const m = moving(q, this.time, this.track.length, MV); if (m.pose !== q.was) { if (m.pose === 3 || (m.pose === 1 && q.was === 0)) this.emit('alien', this.me || this.ships[0], { q: { id: q.id, s: q.s, x: m.x, side: m.side }, land: m.pose === 3 }); q.was = m.pose; } }
    if (live && (this.track.crumbs.length || this.track.jumps.length)) { const t = this.track, a = this.time - dt, b = this.time, hit = T => T * t.pace > a && T * t.pace <= b, say = (s, x, k) => this.emit('slab', this.me || this.ships[0], { q: { s, x }, k }); for (const c of t.crumbs) { if (hit(c.T)) say(c.s + c.L / 2, (Math.max(-c.w, c.x0) + Math.min(c.w, c.x1)) / 2, 1); else if (hit(c.T - 3 / t.pace)) say(c.s + c.L / 2, 0, 0); } for (const j of t.jumps) if (j.from !== undefined) { if (hit(j.from)) say(j.s + j.gap / 2, 0, 1); else if (hit(j.from - 3 / t.pace)) say(j.s + j.gap / 2, 0, 0); } }
    if (live && this.track.def.gusts) { const P = this.track.def.gusts.P, a = (this.time - dt) / P % 1, b = this.time / P % 1; if (this.time > 3 && a < 0.3 && b >= 0.3) this.emit('gust', this.me || this.ships[0], { d: Math.sign(this.track.gust(this.time + P * 0.2)) }); }
    if (live) for (const g of this.track.gates) if (BLOCK[g.type]) { if (g.type === 'swing' || g.type === 'swell') continue; let bits = 0; gateAt(g, this.time, this.track.scalar(this.track.w, g.s), BT); BT.slabs.forEach((q, i) => { if (q.k < 0.9) return; bits |= 1 << i; if (g.was !== undefined && !(g.was >> i & 1)) this.emit('beat', this.me || this.ships[0], { q: { s: g.s, x: q.c }, k: g.type }); }); g.was = bits; if (g.type === 'bite' || g.beast) { const q = BT.slabs[0], up = g.beast ? q.f > 0.12 && q.f < 0.74 : q.rear > 0.3 || q.lunge > 0; if (up && g.cry === false) this.emit('beat', this.me || this.ships[0], { q: { s: g.s, x: q.c }, k: g.beast ? 'bellow' : 'roar' }); g.cry = up; } }
    if (this.track.sizes.length) for (const s of this.ships) this.sized(s, dt);
    if (live) { this.collide(); this.weapons(dt); this.order(); if (this.falls && (!this.online || this.away || this.sim === this.pid)) this.nature(dt); }
  }

  // ---------------------------------------------------------------- online
  // a ship flown elsewhere: run its last report forward to now and ease onto it
  follow(s, dt) {
    const n = s.net; if (!n) return;
    const age = Math.max(0, this.time - n.n), a = Math.min(age, 0.7), e = 1 - Math.exp(-dt * 9), late = age > 1.2;
    s.lane = !!(n.fl & 1024); s.vs = late ? s.vs * Math.exp(-dt * 1.5) : n.vs; s.vx = n.vx; const t = this.track, r0 = t.rise(s.dist);
    const dist = n.dist + n.vs * a, x = clamp(n.x + n.vx * Math.min(a, 0.18), -80, 80);
    if (!late) { s.dist += s.vs * dt; const er = dist - s.dist; if (Math.abs(er) > 45) { const q = er > 90 && t.holes && t.holes.find(q => Math.abs(t.gap(q.s + q.far, dist)) < 90); if (q) this.emit('warp', s, { q }); s.dist = dist; s.x = x; } else s.dist += er * e; }
    const [lo, hi] = s.lane ? [-90, 90] : this.track.bounds(s.dist, x); s.x = clamp(s.x + (x - s.x) * e, lo + 1.8, hi - 1.8);
    { // in the air, heights are kept above the main line, so a chasm passing underneath changes nothing
      const r1 = t.rise(s.dist), y0 = s.h + r0; if (n.fl & 64) { const gj = t.gliding(n.dist), y = n.y + n.vh * a - (gj ? this.glideG(gj, n.vs) : n.fl & 512 ? HOPG : FALLG) / 2 * a * a; s.h = Math.max(0.45, y0 + (y - y0) * Math.min(1, e * 1.6) - r1); if (!s.fly) { s.fly = true; s.flyT = 0; this.emit('jump', s, n.fl & 512 ? { up: 'hop' } : {}); } s.flyT += dt; }
      else if (r1 < -1 || r1 < r0 - 1) s.h = y0 - r1; else { if (s.fly) { s.fly = null; this.emit('land', s, { air: s.flyT }); } const up = t.sea && n.h > 2.5; s.h += ((up ? Math.max(1.2, n.h + n.sw - t.swell(s.dist, s.x) + n.vh * a - 11 * a * a) : n.h) - s.h) * (up ? Math.min(1, e * 1.7) : e); }
      mirror(s, n.fl, dt);
    }
    if (s.lane) { const q = t.pitQ(s.dist), m = t.pitQ(n.dist); if (q >= 0 && m >= 0) { s.x = t.pitX(q) + clamp(n.x - t.pitX(m), -2.4, 2.4); s.h = t.pitH(q) + HOVER; } } // on the deck, wherever that is by now
    s.psi += (n.psi - s.psi) * e; s.steer += (n.steer - s.steer) * e; s.thrust = n.th; s.energy = n.en;
    s.roll += (clamp(s.steer * 0.62 + n.ab * 0.28, -0.95, 0.95) - s.roll) * e; s.pitch *= 1 - e;
    const f = n.fl; s.boostT = f & 1 ? 0.2 : 0; s.shieldT = f & 2 ? 2 : 0; s.wreckT = f & 4 ? 0.3 : 0; s.scrape = f & 8 ? 1 : 0; s.inv = f & 16 ? 0.2 : 0; s.stun = f & 32 ? 0.5 : 0; s.spin = f & 36 ? s.spin + dt * 9 : 0; s.big = f & 16384 ? 1 : f & 32768 ? -1 : 0; s.bigT = s.big ? 0.4 : 0; s.flatT = f & 65536 ? Math.max(0.4, s.flatT) : 0; s.powT = f & 131072 ? 0.3 : Math.max(0, s.powT - dt);
    s.lap = Math.max(s.lap, Math.min(this.laps, Math.floor(s.dist / this.track.length)));
  }
  // how hard a ship is pulled down on a glide: just enough to follow the arc at the speed it is doing
  glideG(j, v) { const T = (j.gap + 26) / Math.min(Math.max(30, v), this.cls.v * 0.92); return 8 * j.H / (T * T); }
  owner(s) { return s.bot ? this.sim : s.pid; }
  // message from player f; anything malformed or about a ship f does not fly is ignored
  receive(m) {
    const ok = v => typeof v === 'number' && isFinite(v), S = this.ships, mine = s => s && !s.own && this.owner(s) === m.f;
    if (!ok(m.n)) return;
    if (m.t === 's' && Array.isArray(m.s)) {
      for (const q of m.s) {
        if (!Array.isArray(q) || q.length < 13 || !q.every(ok)) continue; const s = S[q[0]]; if (!mine(s) || (s.net && s.net.n > m.n)) continue;
        s.net = { n: Math.min(m.n, this.time + 0.05), dist: q[1], x: q[2], y: clamp(q[3], -30, 90), h: clamp(q[3] - this.track.rise(q[1]), 0.45, 60), vh: clamp(q[12], -60, 60), vs: clamp(q[4], -50, 320), vx: q[5], psi: clamp(q[6], -1.2, 1.2), steer: clamp(q[7], -1, 1), ab: clamp(q[8], -1, 1), th: clamp(q[9], 0, 1), fl: q[10] | 0, en: clamp(q[11], 0, 100) }; if (this.track.sea) s.net.sw = this.track.swell(q[1], q[2]);
      }
      return;
    }
    if (m.t !== 'e') return;
    // boulders coming loose are up to whoever flies the computer ships; so is telling a returning player what has gone
    if (m.k === 'fall' || m.k === 'rocks') { if (m.f !== this.sim) return; const l = Array.isArray(m.v) ? m.v.slice(0, 24) : []; this.inbox.push(() => { if (Array.isArray(m.b)) for (const id of m.b.slice(0, 200)) this.remove(id); for (const v of l) this.loosen(v); }); return; }
    if (m.k === 'seat') { const s = S[m.i]; if (m.f === this.sim && s && s.me && this.hold) this.inbox.push(() => { if (this.hold) { this.sit(s, m.v); this.hold = 0; this.emit('seat', s); } }); return; }
    const s = S[m.i]; if (!mine(s)) return;
    this.inbox.push(() => {
      const by = S[m.by] || null, age = clamp(this.time - m.n, 0, 1);
      if (m.k === 'fire' && ITEMS[m.item] && ok(m.d) && ok(m.x) && ok(m.v)) this.launch(s, m.item, { d: m.d, x: m.x, v: clamp(m.v, 0, 400), id: String(m.id), to: S[m.to] || null, age });
      if (m.k === 'hit') { this.emit('hit', s, { by, kind: m.kind, real: !!m.real }); this.spend(m.kind, m.id, s); }
      if (m.k === 'wreck') { if (m.td && by) this.credit(by); s.spin = 0; this.emit('wreck', s, { by, td: m.td && by ? 1 : 0, how: m.sq ? 'squash' : '' }); }
      if (m.k === 'stomp') { const o = S[m.to]; if (o && o !== s && Math.abs(o.dist - s.dist) < 70) { this.emit('stomp', s, { o, soft: o.shieldT > 0 ? 1 : 0 }); if (o.own) this.squash(s, o); } }
      if (m.k === 'rock' && ok(m.q)) { const q = this.rocks.find(o => o.id === m.q) || this.movers.find(o => o.id === m.q); if (q) this.smash(q, s, true, !!m.g); }
      if (m.k === 'slap') { const o = S[m.to]; if (o && o !== s && o.own && Math.abs(o.dist - s.dist) < 30) this.slap(s, o, m.d < 0 ? -1 : 1); }
      if (m.k === 'pow') { s.powT = 0.3; this.emit('power', s, { k: powerOf(s.team).k }); if (powerOf(s.team).k === 'shock' && ok(m.d)) this.shock(s, m.d, String(m.id)); }
      if (m.k === 'fin' && ok(m.time) && (!s.finish || s.fake)) { s.fake = false; s.finish = m.time; s.item = null; s.laps = Array.isArray(m.laps) ? m.laps.filter(ok).slice(0, 9) : []; this.finished.push(s); this.emit('finish', s, { lap: 0 }); }
    });
  }
  spend(kind, id, s) { if (kind === 'wave') for (const w of this.waves) { if (w.id === id) w.hit.add(s); } else for (const l of [this.missiles, this.mines]) for (const o of l) if (o.id === id) o.t = 0; }
  // hand computer ships to whoever the room picked; a player who left becomes one
  assign(sim) { this.sim = sim; for (const s of this.ships) if (s.bot && s.own !== (sim === this.pid)) { s.own = sim === this.pid; s.net = null; } }
  gone(pid) { for (const s of this.ships) if (s.pid === pid && !s.bot && !s.me) { s.bot = true; s.own = this.sim === this.pid; s.net = null; s.wreckT = Math.min(s.wreckT, 0.3); } }
  // our connection dropped: the computer flies everyone else until we are back
  detach() { this.away = true; this.outbox.length = 0; for (const s of this.ships) if (!s.me && !s.own) { s.stand = !s.bot; s.bot = true; s.own = true; s.net = null; s.temp = true; } }
  attach(present, sim) {
    this.away = false; this.sim = sim; this.outbox.length = 0;
    for (const s of this.ships) if (!s.me) {
      if (s.stand && present.includes(s.pid)) s.bot = false; s.stand = false;
      const own = s.bot && sim === this.pid; if (!own || s.temp) { if (s.temp && s.finish && s.fake) { s.finish = 0; s.fake = false; } } s.temp = false; if (s.own !== own) { s.own = own; s.net = null; }
    }
    this.rocks = this.rocks.filter(q => !q.solo); this.replay();
  }
  // how a ship stands, for handing it back to its pilot
  snap(s) { const r = v => Math.round(v * 100) / 100; return { d: r(s.dist), x: r(s.x), h: r(Math.max(1, s.h)), v: r(s.vs), l: s.lap, ls: r(s.lapStart), t: s.laps.map(r), e: Math.round(s.energy), i: s.item || '' }; }
  sit(s, q) {
    const ok = v => typeof v === 'number' && isFinite(v); if (!q || ![q.d, q.x, q.v, q.l, q.ls, q.e].every(ok)) return; const L = this.track.length, end = this.laps * L;
    s.dist = Math.min(q.d, end - 40); s.lap = clamp(Math.min(q.l | 0, Math.floor(s.dist / L)), 0, this.laps - 1); s.lapStart = clamp(q.ls, 0, this.time); s.laps = Array.isArray(q.t) ? q.t.filter(ok).slice(0, s.lap) : s.laps; const [lo, hi] = this.track.bounds(s.dist, q.x); s.x = clamp(q.x, lo + 2.5, hi - 2.5); s.h = HOVER + 1; s.vs = clamp(q.v, 0, 200); s.energy = clamp(q.e, 25, 100); s.item = ITEMS[q.i] ? q.i : null;
    Object.assign(s, { vx: 0, vh: 0, psi: 0, fly: null, trick: 0, wreckT: 0, off: 0, stun: 0, spin: 0, inv: 2.5, finish: 0, fake: false });
  }
  // someone else is back in their own ship
  here(pid) { if (this.sim === this.pid) for (const s of this.ships) if (s.pid === pid && !s.me) this.tell({ k: 'seat', i: s.id, v: this.snap(s) }); for (const s of this.ships) if (s.pid === pid && !s.me) { s.bot = false; s.own = false; s.net = null; if (s.fake) { s.finish = 0; s.fake = false; } } this.replay(); if (this.sim === this.pid) this.tell({ k: 'rocks', i: this.me.id, b: [...this.broken], v: this.rocks.filter(q => q.fall).map(q => this.pack(q)) }); }
  // repeat finishes that may have been missed
  replay() { for (const s of this.ships) if (s.own && s.finish && !s.fake) this.outbox.push({ k: 'fin', i: s.id, time: s.finish, laps: s.laps }); }
  offline() { for (const s of this.ships) if (!s.me) { if (!s.own) s.net = null; s.bot = true; s.own = true; } this.online = false; this.outbox.length = 0; }
  tell(o) { if (this.online && !this.away) this.outbox.push(o); }

  think(s, dt) {
    const t = this.track, a = s.ai, i = s.in, v = Math.max(20, s.vs), w = t.scalar(t.w, s.dist);
    const cv = t.round ? t.scalar(t.cv, s.dist) : 0, ca = Math.cos(s.x * cv), sa = Math.sin(s.x * cv), kA = t.scalar(t.k, s.dist + v * 0.55) * (cv ? 0.5 : 1), kN = t.scalar(t.k, s.dist + v * 0.12) * ca + (cv ? t.scalar(t.kn, s.dist + v * 0.12) * sa : 0);
    let want = clamp(kA * 95, -0.62, 0.62) * w + a.lane * w * 0.55 + Math.sin(this.time * 0.35 + a.wob) * 1.5;
    if (!s.finish) {
      for (const o of this.ships) {
        if (o === s || o.wreckT) continue;
        const g = o.dist - s.dist;
        if (g > 0 && g < 26 && o.vs < s.vs + 3 && Math.abs(o.x - s.x) < 4.5) want = o.x + (s.x >= o.x ? 6 : -6);
      }
      for (const m of this.mines) { const g = t.gap(s.dist, m.dist); if (g > 0 && g < 70 && Math.abs(m.x - want) < 4 && s.id % 3) want = m.x + (s.x >= m.x ? 5 : -5); }
      if (!s.item) for (const p of this.pads) { const g = t.gap(s.dist, p.s); if (g > 10 && g < 110 && !p.off && Math.abs(p.x - s.x) < 7) want = p.x; }
      for (const p of t.sizes) { const g = t.gap(s.dist, p.s); if (g > 5 && g < 150 && (s.id + s.lap + (p.s | 0)) % 3 === (p.k > 0 ? 0 : 1)) want = p.x; } for (const o of this.ships) if (s.big <= 0 && o !== s && o.big > 0 && !o.wreckT) { const g = Math.abs(o.dist - s.dist); if (g < 24 && Math.abs(o.x - want) < 8) want = o.x + (s.x >= o.x ? 9 : -9); }
      for (const p of this.rings) { const g = t.gap(s.dist, p.s); if (g > 5 && g < 130 && s.id % 3 !== 1 && !(p.from * t.pace > this.time)) want = p.x + a.lane * 3; }
      for (const p of this.boosts) { const g = t.gap(s.dist, p.s); if (g > 5 && g < 120 && Math.abs(p.x - s.x) < 6 && s.id % 2 === 0) want = p.x; }
    }
    let hop = null; for (const p of t.hops) { const g = t.gap(s.dist, p.s); if (g > -4 && g < 130 && (s.id + p.s | 0) % 2 === 0 && Math.abs(p.x - s.x) < 13) { hop = p; want = p.x; } }
    if (!hop && !s.fly) want = this.dodge(s, want, -w + 3.4, w - 3.4);
    // on the oval, come in for a recharge when the shield is wearing thin
    // some rivals take the shortcut when they can
    let cut = null; const m = t.wrap(s.dist);
    for (const p of this.cuts) if (m > p.a - 80 && m < p.b - 90) { cut = p; if (a.at !== p) { a.at = p; a.cut = !s.finish && this.rnd() < 0.42; } }
    if (!cut) a.at = null; else if (a.cut && (m > cut.a - 30 || t.inLane(s.dist, s.x))) { const c = cut.mid(clamp(m + v * 0.7, cut.a + 60, cut.b - 40)); want = c; for (const q of this.rocks) { const g = t.gap(s.dist, q.s); if (g > 0 && g < 95 && Math.abs(q.x - c) < 7) want = q.x + (c >= q.x ? 1 : -1) * (q.r + 3.2); } }
    if (t.slalom.length) { const G = t.slalom.find(q => { const d = t.gap(s.dist, q.s); return d > -2 && d < v * 1.15; }); if (G) { if (a.sl !== G.id) { a.sl = G.id; a.off = this.rnd() < 0.16 ? 9 * Math.sign(-G.x) : (this.rnd() - 0.5) * 3; } want = this.dodge(s, G.x + a.off, -w + 3.4, w - 3.4); } }
    // black holes: some aim for the middle, the rest keep well clear
    if (t.holes && !s.finish) for (const q of t.holes) { const d = t.gap(s.dist, q.s); if (d < -4 || d > v * 2.1) continue; if (a.hole !== q) { a.hole = q; a.dare = this.rnd() < 0.4 && !this.trial; a.off = (this.rnd() - 0.5) * 5.4; } want = a.dare ? q.x + a.off : Math.abs(want - q.x) < 10 ? q.x - Math.sign(q.x || 1) * 11 : want; break; }
    // ride a belt or current going our way, and stay off one that isn't
    for (const f of t.flows) { const d = t.gap(f.s, s.dist + v * 0.5); if (d < -30 || d > f.L) continue; const c = t.flowX(f, Math.max(0, d), this.time + 0.5); if (f.kind === 'flare') { if (s.energy < 62 || s.id % 3) { if (Math.abs(want - c) < f.hw + 1.5) want = c + (want >= c ? 1 : -1) * (f.hw + 2.4); } else if (Math.abs(c - s.x) < 10) want = c; } else if (f.v > 0) { if (Math.abs(c - s.x) < 10 && s.id % 4) want = c; } else if (Math.abs(want - c) < f.hw + 1.5) want = c + (want >= c ? 1 : -1) * (f.hw + 2.4); }
    // round the holes in the road, as they will be when we get there
    for (const c of t.crumbs) { const d = t.gap(s.dist, c.s); if (d < -c.L || d > v * 1.7 || this.time + Math.max(0, d) / v + 0.4 < c.T * t.pace) continue; const l = c.c[0] > 0, h = c.c[1] < 6; if (a.crumb !== c.id) { a.crumb = c.id; a.slip = this.rnd() < 0.05 ? 3.5 : 0; } if (want > c.x0 - 3 && want < c.x1 + 3) want = l && (!h || Math.abs(s.x - c.x0) < Math.abs(s.x - c.x1)) ? Math.min(want, c.x0 - 3.2 + a.slip) : Math.max(want, c.x1 + 3.2 - a.slip); break; }
    if (t.def.gusts) want -= t.gust(this.time) * 0.09;
    // gates: aim for where the gap will be. Now and then one misjudges it
    for (const g of t.gates) { const d = t.gap(s.dist, g.s); if (d < 0 || d > v * 1.9) continue; if (a.gate !== g.id) { a.gate = g.id; a.miss = this.rnd() < 0.1 ? (this.rnd() - 0.5) * 16 : 0; } const w0 = t.scalar(t.w, g.s), o = gateAt(g, this.time + d / v, w0, GT); if (g.type === 'cross' && !(o.slabs[0].k && Math.abs(o.slabs[0].c) < w0 + 14)) break; if (o.slabs) { const l = g.type === 'worm' ? o.slabs.slice().sort((a, b) => a.c - b.c) : o.slabs, c = l.filter(q => q.k < 0.12 && (g.type !== 'press' || q.f > 0.55 && q.f < 0.95)).map(q => q.c); if (g.type !== 'press') { const e = [-w - 1, ...l.flatMap(q => [q.c - q.hw, q.c + q.hw]), w + 1]; for (let i = 0; i < e.length; i += 2) if (e[i + 1] - e[i] > 3.6) c.push((e[i] + e[i + 1]) / 2); } if (c.length) want = c.reduce((m, q) => (Math.abs(q - s.x) < Math.abs(m - s.x) ? q : m)) + a.miss * 0.5; } else if (o.beams) { let best = want, bc = -1; for (let q = -w + 3; q <= w - 3; q += 1.5) { const m = Math.min(5, ...o.beams.map(b => Math.abs(b - q))) - Math.abs(q - s.x) * 0.06; if (m > bc) { bc = m; best = q; } } want = best + a.miss * 0.4; } else want = clamp(want, o.c - Math.max(0, o.hw - 4), o.c + Math.max(0, o.hw - 4)) + a.miss; break; }
    // the pit lane: worth the time only when the shield is nearly gone, and not just before the flag. Everybody else keeps off its ramps
    const P = t.pits; let box = false; if (P) { const g = t.gap(P.a, s.dist); if (g > -200 && g < 20 && !s.lane) { if (a.box !== s.lap) { a.box = s.lap; a.go = s.energy < (t.def.wear ? 34 + s.id * 3 : 24 + 10 * this.rnd()) && !s.finish && !this.trial && (s.lap < this.laps - 1 || s.energy < 10); } box = a.go; if (box) want = t.pitX(4); } else if (s.lane) { box = true; want = t.pitX(clamp(g + v * 0.4, 0, P.L)); } if (!box) want = t.pitClear(s.dist + v * 0.35, t.pitClear(s.dist, want)); }
    let ram = false; a.ram = Math.max(0, (a.ram || 0) - dt);
    if (!s.finish && this.state === 'race') {
      if (!a.ram && this.clsIndex && this.rnd() < dt * [0, 0.25, 0.45][this.clsIndex]) for (const o of this.ships) { const g = o.dist - s.dist, dx = o.x - s.x; if (o !== s && !o.wreckT && !o.inv && Math.abs(g) < 7 && Math.abs(dx) > 3.6 && Math.abs(dx) < 10 && t.inLane(o.dist, o.x) === t.inLane(s.dist, s.x)) { const [l, h] = t.bounds(o.dist, o.x); if ((dx > 0 ? h - o.x : o.x - l) < 9) { a.ram = 0.7; a.prey = o; break; } } }
      if (box) a.ram = 0; if (a.ram && a.prey && !a.prey.wreckT && Math.abs(a.prey.dist - s.dist) < 9) { ram = true; want = a.prey.x + Math.sign(a.prey.x - s.x) * 3; }
    }
    const [lo, hi] = t.bounds(s.dist, s.x), [lo2, hi2] = t.bounds(s.dist + v * 0.5, a.cut && cut ? want : s.x); want = a.cut && cut ? clamp(want, lo2 + 3, hi2 - 3) : clamp(want, Math.max(lo, lo2) + 3, Math.min(hi, hi2) - 3);
    if (box) want = s.lane ? t.pitX(clamp(t.gap(P.a, s.dist) + v * 0.4, 0, P.L)) : t.pitX(4);
    else if (!(a.cut && cut)) { const m = cut ? 4.8 : t.scalar(t.open, s.dist + v * 0.3) > 0 || t.scalar(t.open, s.dist + v * 0.7) > 0 ? 5.6 : 3.4; want = clamp(want, -w + m, w - m); }
    const psiT = clamp((want - s.x) / (v * (ram ? 0.3 : cut ? 0.55 : 0.75)), -0.36, 0.36) + kN * v / 6.2;
    const need = kN * v, yM = this.yawMax(s);
    i.steer = clamp((psiT - s.psi) * 4 + need / yM, -1, 1);
    i.abR = need > yM * 0.85 ? 0.8 : 0; i.abL = need < -yM * 0.85 ? 0.8 : 0;
    i.thrust = s.finish ? 0.55 : 1;
    i.jump = 0; if (!s.finish && !s.out && this.state === 'race' && !s.hopT && !box) this.spring(s, i, v);
    if (s.finish || s.out || this.state !== 'race') return;
    if (s.pow >= 1 && !this.trial && (a.pow -= dt) <= 0 && this.wise(s, kA)) { a.pow = [5, 2.5, 1, 7][this.clsIndex] * (0.4 + this.rnd()); this.special(s); }
    if (s.item) {
      a.fire -= dt;
      if (a.fire <= 0) {
        const it = s.item, ahead = this.target(s, 170), behind = this.ships.some(o => o !== s && o.dist < s.dist - 12 && o.dist > s.dist - 90);
        const ok = it === 'lance' ? ahead && Math.abs(kA) < 0.006 : it === 'wave' ? ahead : it === 'mines' ? behind : it === 'turbo' ? Math.abs(kA) < 0.003 : s.energy < 75 || a.fire < -5;
        if (ok) this.use(s); else if (a.fire < -9) s.item = null;
      }
    }
  }

  // whether now is a good moment for a computer racer to use its special
  wise(s, kA) {
    const k = powerOf(s.team).k, t = this.track, near = (a, b, w) => this.ships.some(o => o !== s && !o.wreckT && !o.inv && !o.finish && o.dist - s.dist > a && o.dist - s.dist < b && Math.abs(o.x - s.x) < w), block = d => this.rocks.some(q => { const g = t.gap(s.dist, q.s); return g > 0 && g < d && Math.abs(q.x - s.x) < q.r + 3; }) || t.gates.some(g => { const d1 = t.gap(s.dist, g.s); return d1 > 10 && d1 < d; });
    if (s.fly || s.lane) return false; if (k === 'burn') return Math.abs(kA) < 0.003; if (k === 'shock') return near(-26, SHOCK * 0.7, 40); if (k === 'ram') return near(2, 40, 6) || block(70) || s.energy < 35;
    if (k === 'glide') return this.roof(s) > 50 && (near(2, 60, 20) || block(90)); return near(2, 45, 6) || block(70) || s.energy < 30;
  }
  // whether a computer racer goes for the jump button: over what it can't miss, or for a bigger leap off a ramp. One decision for each chance
  spring(s, i, v) {
    const t = this.track, a = s.ai; let k = '';
    if (s.fly) { if (!s.fly.own && !s.fly.glide && s.flyT > 0.05 && s.flyT < 0.4) k = 'r' + Math.round(s.dist / 90); }
    else {
      for (const m of this.mines) { const g = t.gap(s.dist, m.dist); if (g > 5 && g < v * 0.24 && Math.abs(m.x - s.x) < 3) k = 'm' + m.id; }
      if (!k) for (const m of this.missiles) if (m.to === s && s.dist - m.dist > 0 && s.dist - m.dist < 26) k = 'l' + m.id;
      if (!k) for (const q of this.rocks) { const g = t.gap(s.dist, q.s); if (g > 5 && g < v * 0.2 && !q.bolt && Math.abs(q.x - s.x) < q.r + 1.6) k = 'q' + q.id; }
      if (!k) for (const o of this.ships) { const g = o.dist - s.dist; if (o !== s && !o.fly && !o.wreckT && g > 7 && g < 17 && Math.abs(o.x - s.x) < 3 && s.vs - o.vs > 3) k = 's' + o.id + Math.floor(this.time / 3); }
    }
    if (!k || a.hk === k) return; a.hk = k; if (this.rnd() < [0.4, 0.55, 0.7, 0.3][this.clsIndex]) { i.jump = 1; s.prey = -1; const o = k[0] === 's' && this.ships[+k.slice(1, 2)]; // and now and then it means to come down on them
      if (o && !(o.human && this.clsIndex % 3 === 0) && Math.abs(o.dist - s.dist - (s.vs - o.vs) * 2 * Math.sqrt(2 * jumpHigh(s.up[6] || 0) / HOPG)) < 9 && this.rnd() < [0.3, 0.45, 0.6, 0.3][this.clsIndex]) s.prey = o.id; }
  }
  // the nearest clear way past any boulders just ahead
  dodge(s, want, lo, hi) {
    const l = []; for (const q of this.rocks) { if (q.bolt && (q.id + s.id) % 5 === 0) continue; const g = this.track.gap(s.dist, q.s); if (g > (q.bolt ? -8 : 0) && g < (q.bolt ? 280 : 100) && Math.abs(q.x) < hi + 4) l.push(q); } const v = Math.max(20, s.vs), L = this.track.length; for (const q of this.movers) { if (q.gone > this.time || q.lift || q.kind === 'brick' || q.kind === 'bump' || q.kind === 'wisp' || q.kind === 'shade') continue; const n = moving(q, this.time, L, MV), g = this.track.gap(s.dist, n.s), rel = Math.max(12, v - q.v); if (g > -2 && g < rel * 1.5) { const m = moving(q, this.time + g / rel, L, {}); if (!m.on || m.h > 5) continue; l.push({ x: m.x, r: q.r + (q.big ? 1.4 : 0.4) }); } } if (!l.length) return want;
    let best = want, bc = 1e9; for (const c of [want, ...l.flatMap(q => [q.x - q.r - 3.4, q.x + q.r + 3.4])]) { if (c !== want && (c < lo || c > hi)) continue; let cost = Math.abs(c - want) + Math.abs(c - s.x) * 0.3; for (const q of l) if (Math.abs(q.x - c) < q.r + 2.9) cost += 40; if (cost < bc) { bc = cost; best = c; } } return best;
  }

  yawMax(s) { return (s.big > 0 ? 0.86 : s.big < 0 ? 1.16 : 1) * (1.02 + 0.3 * s.team.handling) * (1 + 0.05 * s.up[1]) * (0.94 + 0.06 * this.cls.v / 100); }

  // The pit lane is a road above the road, so a ship on it is flown as if that were the ground, and told how high it really is afterwards
  move(s, dt, live) {
    const t = this.track, P = t.pits; if (!P) { this.drive(s, dt, live); return; } let q = s.lane ? t.pitQ(s.dist) : -1; if (s.lane && (q < 0 || s.wreckT)) { s.lane = false; q = -1; } const x0 = q < 0 ? 0 : t.pitX(q); if (q >= 0) s.h -= t.pitH(q);
    s.pit = false; this.drive(s, dt, live); const q1 = t.pitQ(s.dist); if (s.lane) {
      if (q1 < 0 || s.wreckT) { s.lane = false; if (q1 >= 0) s.h += t.pitH(q1); else if (!s.wreckT) this.emit('pitout', s); return; } // carried along with the lane as it swings out, held between its rails, and kept to its speed limit
      const x1 = t.pitX(q1), m = P.hw - 1.7; s.x += x1 - x0; if (Math.abs(s.x - x1) > m) { const out = s.x - x1, sg = Math.sign(out); s.x = x1 + sg * Math.max(m, Math.min(P.hw + 0.4, Math.abs(out)) - 9 * dt); s.vx *= s.vx * sg > 0 ? 0 : 1; if (s.scrape < 0.5) this.emit('scrape', s, { side: Math.sign(s.x - x1) }); s.scrape = 1; s.psi *= 1 - Math.min(1, dt * 6); } s.h += (HOVER - s.h) * Math.min(1, dt * 10) + t.pitH(q1); s.air = 0;
      s.boostT = 0; const lim = this.cls.v * PITV; if (s.vs > lim) s.vs = Math.max(lim, s.vs - ((s.vs - lim) * 3.4 + 12) * dt); if (Math.min(q1, P.L - q1) > P.R * 0.55) { s.pit = true; s.energy = Math.min(100, s.energy + 34 * dt); } return;
    }
    if (!live || s.wreckT || s.off) return; if (s.human && !this.trial && s.energy < 40 && !s.finish && s.pitSaid !== s.lap && t.gap(P.a, s.dist) > -330 && t.gap(P.a, s.dist) < -120) { s.pitSaid = s.lap; this.emit('pitnear', s, { sg: P.sg }); }
    { const g = t.gap(P.a, s.dist), d = t.pitX(0) - s.x; if (s.human && s.energy < 60 && g > -110 && g < 12 && Math.abs(d) < P.hw + 1 && s.steer * d > -0.15 * Math.abs(d)) s.x += clamp(d * 1.6, -4, 4) * dt; } // hurt and already over its arrows: it guides you in
    if (q1 < 0) return; const h = t.pitH(q1), x = t.pitX(q1), dx = s.x - x, e = t.pitEdge(s.dist), X = s.x * P.sg, aside = (to, v) => { s.x += clamp(to - s.x, -v * dt, v * dt); if ((to - s.x) * s.vx < 0) s.vx *= 1 - Math.min(1, dt * 14); s.scrape = Math.max(s.scrape, 0.8); };
    if (Math.abs(dx) < P.hw + 0.5) {
      // on at the foot of the ramp, or coming down on it from a jump. Anywhere else it is a wall, and then a roof
      if (s.h - h > (q1 < P.L / 2 ? -0.95 : 0.2) && Math.abs(dx) < P.hw - 0.6 && !s.finish && (!s.bot || s.ai.go || s.h - h > 1.5)) { if (s.h - h < (t.sea && q1 < P.kh ? 14 : 2.2)) { if (s.fly) { this.emit('land', s, { air: s.flyT }); s.fly = null; s.ring = null; this.bank(s, 1); } s.vh = 0; s.lane = true; s.off = 0; this.emit('pitin', s); } return; }
      if (h < 3.5) { aside(x - P.sg * (P.hw + 1.6) * (P.in && Math.abs(s.x) > Math.abs(x) ? -1 : 1), s.bot && h < 1 ? 26 : 46); return; } const top = h - 2; if (s.h > top) { s.h = Math.max(HOVER, top); s.vh = Math.min(s.vh, 0); }
    } else if (X > e - 1.7 && (!P.in || X < P.in)) aside((e - 1.7) * P.sg, 34);
  }
  drive(s, dt, live) {
    const t = this.track, st = s.team; let i = s.in;
    s.inv = Math.max(0, s.inv - dt); s.shieldT = Math.max(0, s.shieldT - dt); s.slamT = Math.max(0, s.slamT - dt); s.slid = Math.max(0, s.slid - dt); s.shove = Math.max(0, s.shove - dt); s.stun = Math.max(0, s.stun - dt);
    s.boostT = Math.max(0, s.boostT - dt); s.scrape = Math.max(0, s.scrape - dt * 4);
    if (s.wreckT > 0) {
      const r0 = t.rise(s.dist); s.fly = null; s.trick = 0; noRolls(s);
      s.wreckT -= dt; s.spin += dt * 13 * (0.3 + s.vs / this.cls.v);
      if (s.off) { s.dist += s.vs * dt; s.x += s.off * 17 * dt; s.vh -= 26 * dt; s.h += s.vh * dt; if (s.wreckT <= 0) s.off = 0; else return; }
      const k = t.scalar(t.k, s.dist), sd = s.vs / Math.max(0.4, 1 - k * t.flat(s.dist, s.x)); if (live) s.dist += sd * dt; s.vs *= Math.exp(-dt * 1.25); s.vx *= Math.exp(-dt * 1.5); s.x += s.vx * dt;
      const [lo, hi] = t.bounds(s.dist, s.x); if (s.x < lo + 2 || s.x > hi - 2) { s.x = clamp(s.x, lo + 2, hi - 2); s.vx *= -0.5; }
      s.h = Math.max(0.9, s.h + r0 - t.rise(s.dist)); s.vh -= 30 * dt; s.h += s.vh * dt; if (s.h < 0.9) { s.h = 0.9; if (s.vh < -2) this.emit('tumble', s, {}); s.vh = Math.abs(s.vh) * 0.55; }
      if (s.wreckT <= 0) { s.wreckT = 0; s.energy = 60 + 6 * s.up[2]; this.clear(s); { const [lo, hi] = t.bounds(s.dist, s.x); s.x = (lo + hi) / 2; } for (let q = 0; q < 6 && t.crumbs.length; q++) { const c = [0, 14, 28].map(d => t.hole(s.dist + d, s.x, this.time)).find(c => c); if (!c) break; const m = t.scalar(t.w, s.dist); s.x = c.c[0] > 0 ? (c.x0 - m) / 2 : c.c[1] < 6 ? (c.x1 + m) / 2 : s.x; } s.psi = 0; s.vx = s.vh = 0; s.rockT = 2; s.h = HOVER + 5; s.vs = this.cls.v * 0.4; s.inv = 2.5; this.emit('respawn', s); }
      return;
    }
    const lag = 1 - Math.exp(-dt * 9);
    i = inAir(s, i); holding(s, i, dt); if (s.human && s.trick === LOOP) i = { ...i, abL: 0, abR: 0, thrust: 1 };
    s.steer += (i.steer - s.steer) * lag; s.abL += (i.abL - s.abL) * lag; s.abR += (i.abR - s.abR) * lag;
    s.thrust += ((live ? i.thrust : 0) - s.thrust) * (1 - Math.exp(-dt * 6));
    // while there is nothing but a point or a line to see, nobody is left to find the wall in the dark
    if (t.span) { const n = t.gap(t.dimAt.none, s.dist); if (n > 110 && n < 400 && Math.abs(s.x) > 5) s.x += (Math.sign(s.x) * 5 - s.x) * (1 - Math.exp(-dt * 2.4)); }
    let k = t.scalar(t.k, s.dist), kn = t.scalar(t.kn, s.dist); const w = t.scalar(t.w, s.dist), kf = k, xf = t.flat(s.dist, s.x);
    if (t.round) { const a = s.x * t.scalar(t.cv, s.dist), ca = Math.cos(a), sa = Math.sin(a), k0 = k; k = k0 * ca + kn * sa; kn = kn * ca - k0 * sa; }

    // drive and grip, in the ship's own heading
    const c = Math.cos(s.psi), n = Math.sin(s.psi);
    let vf = s.vs * c + s.vx * n, vl = -s.vs * n + s.vx * c;
    let vt = this.cls.v * (0.965 + 0.07 * st.speed) * (1 + 0.016 * s.up[0]), A = this.cls.a * (0.75 + 0.5 * st.accel) * (1 + 0.05 * s.up[0]), th = s.thrust;
    if (s.bot) {
      const lead = this.online || !this.me || this.ships.some(o => o.human && !o.me) ? this.ships.reduce((a, o) => (!o.bot && !o.finish && (!a || o.dist > a.dist) ? o : a), null) : this.me;
      const g = lead ? lead.dist - s.dist : 0, rubber = !lead || lead.finish ? 0 : this.track.def.pack ? clamp((g + 6) / 420, -0.16, 0.13) : clamp(g / 2200, -0.075, 0.05);
      vt *= this.cls.ai * s.ai.skill * (1 + rubber);
    }
    if (t.def.plunge) { const ty = t.scalar(t.ty, s.dist); if (ty < -0.02) vf += -ty * 62 * dt; else if (ty > 0.3 && live) s.boostT = Math.max(s.boostT, 0.15); }
    if (t.def.wear) { vt *= 1 + 0.07 * clamp(-Math.sign(k) * s.x / w, -0.4, 1) * Math.min(1, Math.abs(k) * 170); if (live && vf > this.cls.v * 0.82 && s.energy > 18 && !s.finish) s.energy -= 0.95 * dt; }
    if (t.def.draft) vt *= 1 + 0.12 * this.draft(s, dt, w);
    // belts and currents carry you along, or hold you back
    if (t.flows.length && (t.def.deep || s.h < 3)) { const f = t.flow(s.dist, s.x, this.time); if (f) { const v = f.v * this.cls.v / 126; vt += v; vf += (v > 0 ? Math.max(0, vt - vf) : Math.min(0, vt - vf)) * 1.4 * dt; if (s.flowOn !== f.id) this.emit('flow', s, { f, v }); s.flowOn = f.id; if (f.kind === 'flare' && live && !s.finish) { if ((s.hotT = (s.hotT || 0) + dt) > 0.5) { s.hotT -= 0.5; this.emit('hot', s); } if (!s.shieldT && !s.inv) { this.how = 'heat'; this.hurt(s, 8.5 * dt, null); this.how = ''; if (s.wreckT) return; } } } else s.flowOn = -1; }
    if (s.big) vt *= s.big > 0 ? 0.985 : 1.045; if (s.flatT > 0) vt *= 0.62;
    const P = s.powT > 0 ? powerOf(s.team).k : ''; if (P === 'burn') s.boostT = Math.max(s.boostT, 0.12); else if (P === 'ram') { s.shieldT = Math.max(s.shieldT, 0.12); s.stun = 0; vt *= 1.12; A *= 1.6; } else if (P === 'glide') { vt *= 1.12; A *= 1.5; s.inv = Math.max(s.inv, 0.05); } else if (P === 'ghost') { s.inv = Math.max(s.inv, 0.12); s.stun = 0; vt *= 1.06; }
    if (s.boostT > 0) { vt *= 1.3; A *= 2.8; th = Math.max(th, 1); }
    if (s.stun > 0) { th *= 0.25; }
    const r = vf / vt;
    vf += A * (th - Math.sign(r) * r * r) * dt - vf * 0.05 * dt;
    vf -= vf * (0.16 * (s.abL + s.abR) + 1.1 * Math.min(s.abL, s.abR)) * (s.human && s.trick === COBRA ? 0.42 : 1) * dt;
    const air = s.h > 3.2;
    const keep = Math.exp(-(P !== 'glide' && (s.fly || t.sea) ? 3.2 : air || s.slid ? 1.6 : 5.6 + 1.8 * st.handling + 0.45 * s.up[1]) * dt);
    vf += Math.abs(vl) * (1 - keep) * 0.12; vl *= keep;
    vl += ((s.abR - s.abL) * 26 + (s.human && s.fly ? s.steer * AIR : 0)) * dt * clamp(vf / 60, 0, 1);
    s.vs = vf * c - vl * n; s.vx = vf * n + vl * c;
    if (live && t.def.gusts && !t.scalar(t.tun, s.dist)) s.vx += t.gust(this.time) * dt * (s.finish ? 0.4 : 1);

    // steering, plus the optional assist that leans into the bend
    const sd = s.vs / Math.max(0.4, 1 - kf * xf), turn = k * sd, grip = clamp(vf / 25, 0, 1);
    let yaw = (s.steer * this.yawMax(s) + (s.abR - s.abL) * 0.62) * grip * (s.stun > 0 ? 0.6 : s.slid ? 0.5 : 1);
    if (s.human && !s.finish) {
      const as = s.assist === undefined ? this.assist : s.assist;
      yaw += turn * as * 0.95;
      yaw += (turn / 6.5 * as - s.psi) * as * 2.2 * (1 - 0.7 * Math.abs(s.steer));
    }
    s.psi = clamp(s.psi + (yaw - turn) * dt, -1.1, 1.1);
    const vs0 = s.vs, g0 = t.lane(s.dist, s.x), d0 = s.dist;
    s.vs += turn * s.vx * dt; s.vx -= turn * vs0 * dt;
    if (live) s.dist += sd * dt;
    s.x += s.vx * dt;
    // waves: gravity helps down the face and holds you back up it. Come off a crest and land on the far side for a boost
    let sw = 0; if (t.sea) { const v = t.swell(s.dist, s.x), a = t.swell(s.dist + 3, s.x) - v; sw = s.sw === undefined ? 0 : (v - s.sw) / dt; s.sw = v; s.slope = a / 3; if (s.h < 3.4) s.vs -= clamp(s.slope, -0.4, 0.4) * (s.slope < 0 ? 46 : 26) * dt; if (Math.abs(s.x) > w) s.vs *= Math.exp(-dt * 0.9 * Math.min(1, (Math.abs(s.x) - w) / 4)); }
    const gv = clamp((t.lane(s.dist, s.x) - g0) / dt + sw, -40, 40); s.vh -= clamp(gv - (s.gv || 0), -6, 6); s.gv = gv;

    if (s.human && live) this.stunts(s, dt); if (!s.lane) { this.hop(s, i, dt, live); if (live && (s.fly || s.powT > 0 || t.jumps.length || t.hops.length) && this.leap(s, i, d0, sd, dt)) return; } else s.hopT = Math.max(0, (s.hopT || 0) - dt);

    // hover
    const near = s.h < HOVER * 1.7;
    if (!s.fly) { let ah = (t.sea ? -21 - Math.max(0, s.h - 2) * 1.6 : -34 - Math.max(0, s.h - 2) * 7) - (t.def.mag ? clamp(kn * sd * sd, -12, 40) : kn * sd * sd);
    if (near) ah += 34 * (HOVER * 1.7 - s.h) / (HOVER * 0.7) + Math.max(0, HOVER - s.h) * 420 - s.vh * 13;
    s.vh += ah * dt; s.h += s.vh * dt; }
    if (s.h < 0.45) { s.h = 0.45; if (s.vh < 0) s.vh *= -0.2; }
    if (s.h > 3) s.air += dt; else { if (s.air > 0.35) { this.emit('land', s, { air: s.air }); if (t.sea && s.air > 0.4) { if (s.slope < -0.05) { s.boostT = Math.max(s.boostT, 0.7); this.emit('surf', s); } else if (s.slope > 0.09) s.vs *= 0.93; } } s.air = 0; }

    // a slab that has dropped out of the road
    if (live && t.crumbs.length && !s.fly && s.h < 3.2 && !(s.sink > this.time)) { const c = t.hole(s.dist, s.x, this.time); if (c) { if (s.inv || s.shieldT || s.finish || s.out) { s.vh = Math.max(s.vh, 15); s.sink = this.time + 0.3 + c.L / Math.max(30, s.vs); } else { const by = s.slamT && s.slamBy; this.emit('off', s, { c }); this.how = 'hole'; this.wreck(s, by || null, by ? 1 : 0); s.off = 0.02; s.wreckT = 1.7; s.vh = -2; return; } } }
    // nothing to stop you here but your own steering
    if (live && !s.lane && !s.finish && !s.out && Math.abs(s.x) > w + 0.4 && t.scalar(t.open, s.dist) > 0.5) {
      const sg = Math.sign(s.x); if (s.inv || s.shieldT) { s.x = sg * (w - 1.5); s.vx = -sg * 7; } else { const by = s.slamT && s.slamBy; s.offs = (s.offs || 0) + 1; this.emit('off', s); this.how = 'edge'; this.wreck(s, by || null, by ? 1 : 0); s.off = sg; s.wreckT = 1.7; s.vh = 3; return; }
    }
    if (live && t.airs && !s.finish) for (const q of t.airs) if (q.loop && t.gap(d0, q.b) >= 0 && t.gap(q.b, s.dist) > 0) { s.boostT = Math.max(s.boostT, 0.6); this.emit('round', s); }
    if (live && t.slalom.length && !s.finish) for (const q of t.slalom) {
      if (!(t.gap(d0, q.s) >= 0 && t.gap(q.s, s.dist) > 0)) continue; if (Math.abs(s.x - q.x) < gateWide(this.cls)) { s.combo = (s.combo || 0) + 1; s.boostT = Math.max(s.boostT, Math.min(1, 0.24 + s.combo * 0.055)); s.energy = Math.min(100, s.energy + 3); this.emit('pole', s, { n: s.combo, q }); } else { if (s.combo) this.emit('miss', s, { n: s.combo }); s.combo = 0; s.vs *= 0.94; } break;
    }
    if (live && t.gates.length && !s.finish && P !== 'ghost' && P !== 'glide') for (const g of t.gates) { // doors, valves and lasers
      if (!(t.gap(d0, g.s) >= 0 && t.gap(g.s, s.dist) > 0) || (s.gateT && s.gateT > this.time)) continue; const o = gateAt(g, this.time, w, GT); if (o.slabs) { if (this.block(s, g, o)) return; continue; } const beam = o.beams && o.beams.find(b => Math.abs(b - s.x) < 2.3), hit = o.beams ? beam !== undefined : Math.abs(s.x - o.c) > o.hw - 1.2; if (!hit) continue; s.gateT = this.time + 0.6;
      if (s.shieldT) { this.emit('gate', s, { g, soft: 1 }); continue; } if (s.slamT > 0.6 && this.takedown(s, 'gate')) return; const to = o.beams ? (s.x > beam ? 1 : -1) : Math.sign(o.c - s.x) || 1; s.vs *= o.beams ? 0.7 : 0.45; s.boostT = 0; s.vx = to * 11; if (o.beams) s.stun = 0.5; this.emit('gate', s, { g }); this.hurt(s, 14, null); if (s.wreckT) return;
    }
    // walls
    const [lo, hi] = s.lane ? [-1e3, 1e3] : t.bounds(s.dist, s.x), soft = s.fly && t.gliding(s.dist); if (soft && (s.x < lo + 2 || s.x > hi - 2)) { s.x = clamp(s.x, lo + 2, hi - 2); s.vx = 0; } // nothing to hit out there
    if (s.x < lo + 2 || s.x > hi - 2) {
      const sg = s.x > hi - 2 ? 1 : -1, was = s.x; s.x = sg > 0 ? hi - 2 : lo + 2; if (hi - lo < 4) s.x = (hi + lo) / 2;
      const hit = Math.max(0, s.vx * sg) + clamp((Math.abs(was - s.x) - 0.35) * 14, 0, 26);
      if (hit > 0.2) {
        if (live && s.slamT && hit > (s.human ? 10 : s.bot ? 6 : 8.5) && this.takedown(s, 'wall')) return;
        s.vx = -sg * hit * 0.32;
        s.vs *= 1 - clamp(hit * 0.006, 0, 0.3) - 0.35 * dt;
        s.psi -= clamp(s.psi * sg, 0, 1) * sg * (hit > 6 ? 0.55 : 0.12);
        if (hit > 6 && live) { this.hurt(s, hit * 0.32, null); this.emit('wall', s, { hit, side: sg }); }
        else if (s.scrape < 0.5) this.emit('scrape', s, { side: sg });
        s.scrape = 1; s.side = sg;
      }
    }
    // boulders
    s.rockT = Math.max(0, (s.rockT || 0) - dt);
    if (live && !s.rockT && !s.lane && s.h < 6 && P !== 'ghost') for (const q of this.rocks) {
      if (q.bolt) continue; const g = t.gap(q.s, s.dist); if (Math.abs(g) > q.r + 3.4) continue; const p = q.fall ? falling(q, this.time - q.n, w, FP) : null, qx = p ? p.x : q.x, qh = p ? p.h : 0; const dx = s.x - qx; if (Math.abs(dx) > q.r + 1.5 || s.h - qh > q.r + 1.5 || qh - s.h > q.r + 1) continue;
      // it bursts, whoever hits it: that costs speed and shield, and clears the way for everyone behind
      const slam = s.slamT > 0.8 && !s.inv && !s.shieldT, full = Math.abs(dx) < q.r * 0.75, tough = s.shieldT > 0; this.smash(q, s); if (slam && this.takedown(s, 'rock')) return;
      s.rockT = 0.15; if (!tough) this.barge(s, s.boostT > 0 ? (full ? 0.8 : 0.92) : full ? 0.58 : 0.8, (dx >= 0 ? 1 : -1) * (full ? 4 : 7), 4, full ? 15 : 8); break;
    }

    if (live && this.movers.length && !s.finish && !s.lane && P !== 'ghost' && P !== 'glide') for (const q of this.movers) {
      if (q.gone > this.time || (q.fix && Math.abs(t.gap(q.s, s.dist)) > 12)) continue; const m = moving(q, this.time, t.length, MV), g = t.gap(m.s, s.dist); if (!m.on || (m.h && m.h - s.h > q.r + 0.6)) continue; const len = q.kind === 'car' ? (q.big ? 7.5 : 4.6) : q.r + 3; const dx = s.x - m.x, wide = q.r + (q.big ? 2.2 : 1.5);
      // brushing past traffic pays
      if (q.kind === 'car') { const was = s.near && s.near[q.id]; if (Math.abs(g) < 30) { (s.near = s.near || {})[q.id] = g; if (was < 0 && g >= 0 && s.h < 6 && Math.abs(dx) > wide && Math.abs(dx) < wide + 2.6) { s.energy = Math.min(100, s.energy + 6); s.boostT = Math.max(s.boostT, 0.4); this.emit('near', s); } } else if (was !== undefined) delete s.near[q.id]; }
      if (Math.abs(g) > len || Math.abs(dx) > wide || s.h > (q.kind === 'spout' ? 9 : q.lift ? 3.4 : 4.6) + (q.kind === 'alien' ? m.h : 0)) continue;
      if (q.lift) { if (!s.fly) { s.fly = { h: 0, gap: 0, hop: 1 }; s.flyG = FALLG; s.vh = q.kind === 'spout' ? clamp(s.vh + 12, 21, 26) : q.lift; if (q.kind === 'vent') s.boostT = Math.max(s.boostT, 0.8); s.trick = s.tk = 0; s.flyT = 0; if (s.bot && this.rnd() < 0.5) s.trick = 1; this.emit('jump', s, { spout: q.kind === 'spout' ? 1 : 0, up: q.kind, q }); if (q.kind === 'vent' && this.track.def.earth) this.emit('lift', s, { geyser: 1 }); } continue; }
      if (q.kind === 'bump') { if (q.hitT > this.time && q.hitBy === s.id) continue; q.hitT = this.time + 0.4; q.hitBy = s.id; const lit = s.lamps || (s.lamps = new Set()); lit.add(q.id); s.vx = (dx >= 0 ? 1 : -1) * 15; s.vh = Math.max(s.vh, 3); s.boostT = Math.max(s.boostT, 0.5); this.emit('bumper', s, { q, n: lit.size }); if (lit.size >= this.jackpot) { lit.clear(); s.boostT = Math.max(s.boostT, 1.8); s.energy = Math.min(100, s.energy + 30); this.emit('jackpot', s); } break; }
      if (q.kind === 'wisp') { this.smash(q, s); s.boostT = Math.max(s.boostT, 0.7); s.energy = Math.min(100, s.energy + 15); break; }
      // a ghost: go through at a boost and it scatters. Any slower and it takes the warmth out of you
      if (q.kind === 'shade') { if (s.chillT > this.time) continue; s.chillT = this.time + 1; if (s.boostT > 0 || s.shieldT) { this.smash(q, s); s.energy = Math.min(100, s.energy + 6); } else { s.vs *= 0.7; s.stun = Math.max(s.stun, 0.35); this.emit('chill', s, { q }); this.hurt(s, 6, null); if (s.wreckT) return; } break; }
      if (q.kind === 'brick' || q.kind === 'bug') { this.smash(q, s); if (!s.shieldT) this.barge(s, q.kind === 'brick' ? 0.968 : 0.955, 0, 0.6, 1.2); if (s.wreckT) return; continue; }
      const slam = s.slamT > 0.8 && !s.inv && !s.shieldT, full = Math.abs(dx) < q.r * 0.8, head = q.v < 0; this.smash(q, s); if (slam && this.takedown(s, q.kind)) return; if (!s.shieldT) { this.barge(s, s.boostT > 0 ? 0.85 : full ? (head ? 0.42 : 0.62) : 0.8, (dx >= 0 ? 1 : -1) * 6, 3, (full ? 14 : 8) + (head ? 8 : 0)); if (s.wreckT) return; } break;
    }

    // trails: every one you take without missing is worth a little more than the last
    if (live && s.human && this.tokens.length && !s.finish && !s.lane) for (const q of this.tokens) {
      if (!(t.gap(d0, q.s) >= 0 && t.gap(q.s, s.dist) > 0)) continue; const r1 = t.rise(s.dist), y = q.y ? q.y - r1 : 1.4;
      if (Math.abs(s.x - q.x) < 3.3 && Math.abs(s.h - y) < 3.9) { s.run = (s.run || 0) + 1; s.had = s.had || {}; s.had[q.id] = this.time; s.boostT = Math.max(s.boostT, 0.16); s.energy = Math.min(100, s.energy + 0.6); this.emit('token', s, { q, n: s.run }); } else { if (s.run > 3) this.emit('miss', s, { n: s.run }); s.run = 0; }
    }
    if (live && t.def.echo && s.human && !s.finish) this.echo(s, dt);

    if (live && t.holes && t.holes.length && !s.finish) for (const q of t.holes) {
      const g = t.gap(s.dist, q.s), dx = q.x - s.x; if (g > 70 || g < -12) continue;
      if (g > 0 && s.h < 9 && Math.abs(dx) < 13) { const k = 1 - g / 70; s.vx += Math.sign(dx) * Math.min(1, Math.abs(dx) / 2.5) * k * k * 34 * dt; } // it draws you in
      if (!(t.gap(d0, q.s) >= 0 && g < 0) || s.h > 10) continue;
      if (Math.abs(dx) < CORE) { this.warp(s, q); break; } if (Math.abs(dx) < RIM && !s.inv) { this.emit('rim', s, { q }); if (s.shieldT) continue; s.vs *= 0.62; s.boostT = 0; s.stun = 0.7; s.vx = -Math.sign(dx) * 9; this.hurt(s, 12, null); if (s.wreckT) return; }
    }

    // pads, recharge lane, laps
    if (live) {
      const L = t.length, m = t.wrap(s.dist), step = sd * dt + 0.01;
      if (s.h < 3 && !s.lane) {
        for (const p of this.boosts) if (Math.abs(p.x - s.x) < 4 && Math.abs(t.gap(p.s, m)) < 5 + step && s.boostT < 0.5) { s.boostT = 0.75; this.emit('boost', s); }
        for (const p of t.sizes) if (Math.abs(p.x - s.x) < 4 && Math.abs(t.gap(p.s, m)) < 4 + step && !(s.sizeT > this.time)) { s.sizeT = this.time + 1; s.big = p.k; s.bigT = BIG; s.flatT = 0; s.boostT = Math.max(s.boostT, 0.5); this.emit('size', s, { k: p.k }); }
        if (!s.item && !s.finish) for (const p of this.pads) if (!p.off && Math.abs(p.x - s.x) < 3.4 && Math.abs(t.gap(p.s, m)) < 3 + step) { p.off = 1.2; this.give(s); }
      }
      if (!this.trial && !s.out && charge(s, dt)) this.emit('spent', s, { k: powerOf(s.team).k });
      const lap = Math.floor(s.dist / L);
      if (lap > s.lap && s.dist > 0) {
        const lt = this.time - s.lapStart; if (s.part) s.part = 0; else s.laps.push(lt); s.lapStart = this.time; s.lap = lap; if (s.lamps) s.lamps.clear();
        if (lap >= this.laps && !s.finish && !s.out) { s.finish = this.time; s.fake = this.away ? !s.me : this.online && !!s.pid && !s.me; s.item = null; this.finished.push(s); this.tell({ k: 'fin', i: s.id, time: s.finish, laps: s.laps }); this.emit('finish', s, { lap: lt }); }
        else if (!s.finish) this.emit('lap', s, { lap: lt });
        if (this.ships.length === 1) { this.rocks = t.rocks.concat(this.rocks.filter(q => q.fall)); this.broken.clear(); } // alone on the track, every lap is the same
        if (this.trial && !s.finish) { s.item = 'turbo'; }
      }
    }

    // looks
    const e = 1 - Math.exp(-dt * 7);
    s.roll += (clamp(s.steer * 0.62 + (s.abR - s.abL) * 0.28, -0.95, 0.95) - s.roll) * e;
    s.pitch += (clamp(s.vh * (s.fly ? 0.014 : 0.02), -0.3, 0.3) - s.pitch) * e;
    s.spin = s.stun > 0 ? s.spin + dt * 9 : 0;
  }

  // the way you flew your last lap, flown again beside you. Sit in its wake for a tow, and beat it home for more
  echo(s, dt) {
    const L = this.track.length, T = this.time - s.lapStart, E = s.trace || (s.trace = { lap: s.lap, now: [], old: null, t: 0 }); if (s.lap !== E.lap) { if (E.old && s.laps.length > 1 && s.laps[s.laps.length - 1] < s.laps[s.laps.length - 2]) this.emit('pace', s); E.old = s.lap === E.lap + 1 ? E.now : null; E.now = []; E.lap = s.lap; }
    const k = Math.floor(T * 10); if (E.now.length <= k) E.now.push([s.dist - s.lap * L, s.x, Math.max(HOVER, s.h)]); const O = E.old, f = T * 10; E.at = null; if (!O || f + 1 >= O.length) return;
    const i = Math.floor(f), a = O[i], b = O[i + 1], m = f - i, q = E.at = { dist: s.lap * L + a[0] + (b[0] - a[0]) * m, x: a[1] + (b[1] - a[1]) * m, h: a[2] + (b[2] - a[2]) * m }, g = q.dist - s.dist; if (g > 3 && g < 46 && Math.abs(q.x - s.x) < 3) { s.boostT = Math.max(s.boostT, 0.1); if ((E.t += dt) > 0.8) { E.t = 0; this.emit('echo', s); } }
  }
  // a row of crushers, snapping plants or molten pours. True if the ship was lost
  block(s, g, o) {
    const T = g.type, press = T === 'press', bar = T === 'bar', low = s.h < 9, q = low ? o.slabs.find(q => Math.abs(s.x - q.c) < q.hw + (press || bar ? 0 : 0.7)) : null;
    // nerve pays here too: between the giant's feet, under the worm, right behind the pendulum or right in front of the train
    if (low && (T === 'stomp' || T === 'rex' || T === 'worm')) { const a = Math.min(o.slabs[0].c, o.slabs[1].c), b = Math.max(o.slabs[0].c, o.slabs[1].c); if (!q && s.x > a && s.x < b && (T !== 'worm' || o.slabs[0].k > 0.5 || o.slabs[1].k > 0.5)) { s.boostT = Math.max(s.boostT, 0.6); s.energy = Math.min(100, s.energy + 4); s.gateT = this.time + 0.6; this.emit('under', s, { g }); } }
    if (low && !q && T === 'swing') for (const p of o.slabs) { const d = s.x - p.c; if (Math.abs(d) < p.hw + 3.6 && d * p.v < 0) { s.boostT = Math.max(s.boostT, 0.5); s.gateT = this.time + 0.6; this.emit('tick', s, { g }); break; } }
    if (low && !q && T === 'cross') { const p = o.slabs[0], d = (s.x - p.c) * p.d - p.hw; if (p.k && d > 0 && d < 15) { s.boostT = Math.max(s.boostT, 0.7); s.gateT = this.time + 0.6; this.emit('near', s, { g }); } }
    if (low && !q && T === 'bite') { const p = o.slabs[0], d = Math.abs(s.x - p.c) - p.hw; if (p.k > 0.5 && d < 4.2) { s.boostT = Math.max(s.boostT, 0.6); s.energy = Math.min(100, s.energy + 4); s.gateT = this.time + 0.25; this.emit('near', s, { g }); } }
    if (low && !q && T === 'swell') for (const p of o.slabs) { const d = Math.abs(s.x - p.c) - p.hw; if (d < 2.6 && p.z > 0.25) { s.boostT = Math.max(s.boostT, 0.5); s.gateT = this.time + 0.6; this.emit('near', s, { g }); break; } }
    if (!q) return false; if (T === 'swing' && !(q.k > 0.5)) return false;
    // caught by a bar on its way up: it throws you
    if (bar && q.f < 0.11 && q.k > 0.02 && !s.fly) { s.gateT = this.time + 0.6; s.fly = { h: 0, gap: 0, hop: 1 }; s.flyG = FALLG; s.vh = 18; s.trick = s.tk = 0; s.flyT = 0; s.boostT = Math.max(s.boostT, 0.6); this.emit('jump', s, { up: 'bar' }); this.emit('lift', s, { g }); return false; }
    if (q.k <= 0.5) { // nerve pays: straight down an open throat, or under a hammer on its way down
      if (g.type === 'snap' && Math.abs(s.x - q.c) < q.hw - 0.4) { s.boostT = Math.max(s.boostT, 0.9); s.energy = Math.min(100, s.energy + 5); s.gateT = this.time + 0.6; this.emit('throat', s, { g }); } else if (press && q.k > 0.02) { s.boostT = Math.max(s.boostT, 0.5); s.gateT = this.time + 0.6; this.emit('near', s, { g }); } return false; }
    s.gateT = this.time + 0.6; if (s.shieldT) { this.emit('gate', s, { g, soft: 1 }); return false; } if (s.slamT > 0.6 && this.takedown(s, g.type)) return true;
    const [keep, d, st] = { swing: [0.42, 18, 0.5], stomp: [0.36, 24, 0.7], rex: [0.4, 22, 0.6], bite: [0.4, 26, 0.6], worm: [0.5, 15, 0.4], cross: [0.34, 26, 0.7], bar: [0.58, 10, 0.2], swell: [0.5, 14, 0.3] }[T] || (press ? [0.36, 26, 0.7] : g.type === 'snap' ? [0.42, 16, 0.5] : [0.72, 18, 0]); s.vs *= keep; s.boostT = 0; s.stun = Math.max(s.stun, st); s.vx = (s.x >= q.c ? 1 : -1) * 8; this.emit('gate', s, { g, c: q.c }); this.how = g.type; this.hurt(s, d, null); this.how = s.wreckT ? this.how : ''; return s.wreckT > 0;
  }
  // out of the far side, going faster, and nobody can hit you for a moment
  warp(s, q) { s.dist += q.far; s.x = q.x * 0.35; s.vx *= 0.2; s.psi *= 0.2; s.vh = 0; s.fly = null; this.bank(s); s.h = Math.max(HOVER, Math.min(s.h, 3)); s.vs = Math.max(s.vs, this.cls.v * 0.9); s.boostT = Math.max(s.boostT, 0.9); s.inv = Math.max(s.inv, 0.7); s.ai.hole = null; this.emit('warp', s, { q }); }
  // going through something solid. A ram saves most of the speed and shield, and at its best turns it into a boost
  barge(s, keep, vx, vh, d) {
    const r = s.up[3]; s.vs *= 1 - (1 - keep) * (1 - 0.18 * r); s.vx += vx * (1 - 0.14 * r); s.vh += vh * (1 - 0.12 * r); if (r > 4) s.boostT = Math.max(s.boostT, 0.6); this.hurt(s, d * (1 - 0.17 * r), null);
  }
  // slipstream: tuck in behind anything, then swing out for a slingshot. Gives 0 to 1
  draft(s, dt, w) {
    const t = this.track; let on = 0; if (!s.wreckT && s.vs > this.cls.v * 0.4) { for (const o of this.ships) { const g = o.dist - s.dist; if (o !== s && !o.wreckT && g > 5 && g < 46 && Math.abs(o.x - s.x) < 2.8) on = 1; } if (!on) for (const q of this.movers) if (q.kind === 'car' && q.v > 0 && !(q.gone > this.time)) { const m = moving(q, this.time, t.length, MV), g = t.gap(s.dist, m.s); if (g > 4 && g < 52 && Math.abs(m.x - s.x) < 3) on = 1; } } void w;
    const was = s.tow || 0; s.tow = on ? Math.min(1, was + dt / 0.9) : Math.max(0, was - dt * 1.6); if (!on && s.towOn && was > 0.85 && !(s.slung > this.time)) { s.slung = this.time + 3.5; s.boostT = Math.max(s.boostT, 1); this.emit('sling', s); } s.towOn = on; return s.tow;
  }
  // jumps: leaving an edge, flying, barrel rolls, and coming down. True if the ship was lost
  // the jump button: up off the road, or higher still if a ramp has just thrown you
  hop(s, i, dt, live) {
    const up = jumping(s, i, dt, live && !s.finish && !s.out && !(s.stun > 0) && !s.off && (s.fly || s.h < 3.4)); if (!up) return; const ramp = !!s.fly;
    if (ramp) s.vh = Math.max(s.vh, 0) + Math.sqrt(2 * (s.flyG || FALLG) * up) * (s.fly.glide ? 0.5 : 0.8);
    else { noRolls(s); s.fly = { h: 0, gap: 0, hop: 1, own: 1 }; s.flyG = HOPG; s.flyT = 0; s.trick = s.tk = 0; s.vh = Math.sqrt(2 * HOPG * up); if (s.bot && this.rnd() < 0.3) s.trick = anyTrick(this.rnd()); }
    this.emit('jump', s, { up: 'hop', ramp });
  }
  // how much room there is overhead
  roof(s) { const t = this.track, w = t.scalar(t.w, s.dist); if (t.round) { const c = t.scalar(t.cv, s.dist); if (c > 1e-5) return Math.min(11, 0.7 / c); } if (t.scalar(t.tun, s.dist) > 0.2) return t.inLane(s.dist, s.x) ? 4.6 : 4 + 4.5 * Math.max(0, 1 - (s.x / w) ** 2); if (t.splits.length && t.inLane(s.dist, s.x)) return 6; return 60; }
  leap(s, i, d0, sd, dt) {
    const t = this.track, r0 = t.rise(d0), r1 = t.rise(s.dist); let j = t.lip(d0, s.dist);
    // a kicker is only there if you drive onto it
    if (!j && (!s.fly || s.fly.own) && s.h < 5.2) for (const k of t.hops) {
      if (Math.abs(s.x - k.x) > k.hw) continue; const g = t.gap(k.s, s.dist); if (g < -k.L || g > sd * dt + 0.5) continue;
      const up = k.h * Math.max(0, Math.min(1, 1 + g / k.L)) ** 1.3; if (g > 0) { j = k; s.h = Math.max(s.h, HOVER + k.h); } else if (s.h < HOVER + up) { s.h = HOVER + up; s.vh = Math.max(s.vh, 0); }
    }
    if (j) {
      const own = s.fly && s.fly.own, low = j.glide || own || s.h < 4.6 || (s.fly && s.h < 6) || j.hop; if (!j.hop) s.h += r0 - r1;
      if (low) { // enough lift to clear the gap at this speed, and never less than a good long hang
        if (j.gap) s.vs = Math.max(s.vs, 32); if (j.glide) s.vs = Math.max(s.vs, this.cls.v * 0.5); const v = j.glide ? Math.max(sd, s.vs) : sd, T = j.glide ? (j.gap + 26) / Math.min(Math.max(30, v), this.cls.v * 0.92) : clamp(Math.max(j.T, ((j.gap || 0) + 14) / Math.max(30, sd)), 0, j.most || 2.2), G = s.flyG = j.glide ? this.glideG(j, v) : FALLG, up = (G / 2 * T * T - j.h) / T; s.vh = Math.max(s.vh, up) + (own && !j.glide ? Math.sqrt(2 * G * jumpHigh(s.up[6] || 0)) * 0.5 : 0); if (!s.fly) { s.trick = s.tk = 0; noRolls(s); s.flyT = 0; } this.emit('jump', s, { hop: j.hop });
        if (s.bot && !s.finish && !s.trick && this.rnd() < 0.35) s.trick = anyTrick(this.rnd());
      }
      s.fly = j; if (s.flyT === undefined) s.flyT = 0;
    } else if (s.fly) s.h += r0 - r1;
    else if (r0 < -3 && r1 < -3) { this.fallen(s); return s.wreckT > 0; }
    if (!s.fly && using(s, 'glide')) this.lift(s); if (!s.fly) { noRolls(s); return false; }
    const sail = using(s, 'glide'); s.flyT += dt; s.air = 0; if (sail) { const to = Math.min(GLIDE, this.roof(s) - 1); s.vh += (clamp((to - s.h - r1) * 2.6, -14, 20) - s.vh) * (1 - Math.exp(-dt * 6)); } else s.vh -= (s.flyG || FALLG) * dt; s.h += s.vh * dt; if (s.hopped && r1 > -1) { const top = this.roof(s); if (s.h > top) { s.h = Math.max(top, s.h - 30 * dt); s.vh = Math.min(s.vh, 0); } }
    if (s.own && !s.finish && !sail) { this.fallOn(s, dt); for (const o of this.ships) if (o !== s && (!s.bot || s.prey === o.id) && onTop(s, o, o.dist - s.dist, o.x - s.x, s.h + r1 - o.h - t.rise(o.dist), (o.vh || 0) - s.vh)) { this.stomp(s, o); break; } }
    if (s.own) for (const o of this.ships) if (o !== s && leapfrog(s, o, o.dist - s.dist, o.x - s.x, s.h - o.h)) { s.boostT = Math.max(s.boostT, 0.45); this.emit('over', s, { o }); }
    for (const q of this.rings) if (q.s !== s.ring && !(q.from * t.pace > this.time) && Math.abs(s.x - q.x) < 5.4 && Math.abs(s.h + r1 - q.h) < 5.6 && t.gap(d0, q.s) >= 0 && t.gap(q.s, s.dist) > 0) { s.ring = q.s; s.boostT = Math.max(s.boostT, 1); s.energy = Math.min(100, s.energy + 12); this.emit('ring', s, { q }); }
    // a trick, if a button has asked for one. Finish it before landing and it pays
    rolling(s, i, dt, { left: s.human ? (sail ? s.powT + 0.7 : this.downIn(s)) : 9, begin: () => { if (Math.abs(s.trick) === COBRA) this.tailing(s); this.emit('roll', s, { k: s.trick, loop: s.trick === LOOP }); } });
    if (s.h + r1 < -4 && r1 < 0) { this.fallen(s); return s.wreckT > 0; }
    if (s.vh < 0 && r1 > -1 && s.h < HOVER * 1.5 && !sail) {
      this.emit('land', s, { air: s.flyT, big: s.fly.big }); s.vh *= 0.3; s.fly = null; s.ring = null; this.bank(s, 1);
    }
    return false;
  }
  // who is on your tail as the nose comes up
  tailing(s) { s.tail = this.ships.filter(o => o !== s && !o.wreckT && !o.finish && !o.out && o.dist < s.dist && s.dist - o.dist < 60 && Math.abs(o.x - s.x) < 16); s.tailT = 2; }
  // what tricks do besides look good
  stunts(s, dt) {
    if (Math.abs(s.trick) === CORK && s.tk < 0.8) s.vx += Math.sign(s.trick) * 62 * dt * Math.sin(Math.PI * Math.min(1, s.tk * 1.25)); // round the outside of the barrel, so it takes you sideways
    if (s.tailT > 0) { s.tailT -= dt; const o = s.tail.find(o => o.dist > s.dist + 1 && !o.wreckT); if (o) { s.tailT = 0; s.boostT = Math.max(s.boostT, 1.2); s.energy = Math.min(100, s.energy + 8); this.emit('slip', s, { o }); } }
    // on its edge a ship is thin enough to go where there isn't room
    if (onEdge(s)) for (const o of this.ships) { if (o === s || o.wreckT) continue; const g = o.dist - s.dist, was = (s.by || (s.by = {}))[o.id]; s.by[o.id] = Math.abs(g) < 40 ? g : undefined; if (was > 0 && g <= 0 && Math.abs(o.x - s.x) < 6 && Math.abs(s.h - o.h) < 5) { s.boostT = Math.max(s.boostT, 0.6); this.emit('squeeze', s, { o }); } } else if (s.by) s.by = null;
    // going round, wingtips first: anybody alongside gets one
    if (s.fly && whirling(s)) for (const o of this.ships) { if (o === s || o.wreckT || o.finish || o.out || (s.slaps && s.slaps === o.id + 1) || Math.abs(o.dist - s.dist) > 6) continue; const dx = o.x - s.x; if (Math.abs(dx) > 5 || Math.abs(o.h - s.h + this.track.rise(o.dist) - this.track.rise(s.dist)) > 3.2) continue; s.slaps = o.id + 1; this.slap(s, o, Math.sign(dx) || 1); if (!o.own) this.tell({ k: 'slap', i: s.id, to: o.id, d: Math.sign(dx) || 1 }); this.emit('slap', s, { o }); } else s.slaps = 0;
  }
  slap(s, o, dir) { if (!o.own || o.shieldT || o.inv || o.wreckT || o.lane) return; o.vx += dir * clamp(19 * (1 + 0.07 * s.up[3] - 0.05 * o.up[3]), 8, 26); o.slid = 0.55; o.slamT = 1.7; o.slamBy = s; o.psi += dir * 0.08; this.emit('slam', o, { by: s, hit: 5 }); }
  // about how long until a flying ship is down
  downIn(s) { const t = this.track, G = s.flyG || FALLG, y = s.h + t.rise(s.dist), down = to => { const q = s.vh * s.vh + 2 * G * (y - to - HOVER * 1.5); return q > 0 ? (s.vh + Math.sqrt(q)) / G : 0; }; return down(t.rise(s.dist + s.vs * down(0))); }
  // on the way down with somebody just below, the ship is drawn towards them, unless the pilot is steering away
  fallOn(s, dt) {
    if (!s.human || s.vh > 0 || s.flyT < 0.16) return; const t = this.track, y = s.h + t.rise(s.dist); let to = null, bd = 13;
    for (const o of this.ships) { const g = o.dist - s.dist, up = y - o.h - t.rise(o.dist); if (o !== s && !o.wreckT && !o.finish && !o.out && !o.inv && g > -5 && g < bd && Math.abs(o.x - s.x) < 5 && up > 0.4 && up < 10) { bd = g; to = o; } }
    if (!to) return; const dx = to.x - s.x; if (s.steer * dx < 0 && Math.abs(s.steer) > 0.3) return; s.vx += clamp(dx, -3, 3) * 11 * dt; s.vs = drawn(s.vs, to.vs, bd, dt);
  }
  // landed on somebody: they are out, and you go back up with your jump ready again. A shield throws you off
  stomp(s, o) {
    const soft = o.shieldT > 0; s.vh = Math.sqrt(2 * (s.flyG || FALLG) * (soft ? 2 : 3.4)); s.prey = -1; if (!soft) { s.hopT = 0; s.hopped = 0; s.boostT = Math.max(s.boostT, 0.8); } this.emit('stomp', s, { o, soft: soft ? 1 : 0 });
    if (o.own) this.squash(s, o); else this.tell({ k: 'stomp', i: s.id, to: o.id });
  }
  squash(s, o) { if (o.inv || o.shieldT || o.wreckT || o.finish || o.out) return; this.how = 'squash'; this.wreck(o, s, 1); o.vh = -9; o.vs *= 0.85; }
  // ---- each ship's special (power.js). Ready when pow is full, on for as long as powT lasts
  special(s) {
    if (this.trial || this.state !== 'race' || !(s.pow >= 1) || s.powT > 0 || s.wreckT || s.finish || s.out || s.lane) return; const p = powerOf(s.team), id = s.id + '-' + this.pid + '-' + this.seq++; s.pow = 0; s.powT = p.T; this.emit('power', s, { k: p.k }); this.tell({ k: 'pow', i: s.id, d: s.dist, id });
    if (p.k === 'burn') s.boostT = Math.max(s.boostT, p.T); if (p.k === 'ram' || p.k === 'ghost') s.stun = 0; if (p.k === 'glide') this.lift(s); if (p.k === 'shock') this.shock(s, s.dist, id);
  }
  // up into a glide
  lift(s) { if (!s.fly) { noRolls(s); s.flyT = 0; s.trick = s.tk = 0; } s.fly = { h: 0, gap: 0, hop: 1, own: 1, sail: 1 }; s.flyG = FALLG * 0.5; s.vh = Math.max(s.vh, 9); }
  // everyone within reach stalls. Each phone settles it for the ships it flies
  shock(s, d, id) { for (const o of this.ships) if (o !== s && o.own && !o.wreckT && !o.finish && !o.out && Math.abs(o.dist - d) < SHOCK) { this.strike(o, 9, 0.6, s, 'shock', id); if (!o.inv && !o.shieldT) o.stun = Math.max(o.stun, 1.2); } }
  // somebody in the way of a battering ram: gone. A computer one only knocks a person aside, and hurts
  rammed(s, o) {
    if (o.inv || o.shieldT || o.wreckT || o.finish || o.out || (o.ramT && o.ramT > this.time)) return; o.ramT = this.time + 1; const sg = Math.sign(o.x - s.x) || (o.id % 2 ? 1 : -1); if (!o.own) return;
    o.vx += sg * 15; o.slid = 0.5; if (s.bot && o.human) { o.vs *= 0.8; o.stun = Math.max(o.stun, 0.4); this.emit('slam', o, { by: s, hit: 20 }); this.hurt(o, KNOCK, s); return; } this.how = 'ram'; this.wreck(o, s, 1); o.vx = sg * 20; o.vh = 12;
  }
  // pay for the rolls done in this flight. down: this is a landing, so one caught part way round costs
  bank(s, down) { const q = rolled(s), { n, l, bad, what, did, hold } = q; if (n) { const x = mixed(did); s.boostT = Math.max(s.boostT, 0.3 + 0.3 * n + 0.3 * x); s.tricks = (s.tricks || 0) + n; this.emit('trick', s, { n, l, x, w: did, hold }); } if (down && bad && !s.finish) { botch(s, q); s.vx += (what === LOOP || what === COBRA ? 0 : Math.sign(what)) * 6 * bad; this.emit('botch', s, { k: bad, l: what === LOOP ? 1 : 0, w: Math.abs(what) }); } }
  // down a chasm. Pushed in by a rival, it counts as their takedown
  fallen(s) { if (s.slamT && s.slamBy && this.takedown(s, 'edge')) return; if (s.inv || s.shieldT || s.finish || s.out) { this.clear(s); s.h = HOVER + 5; s.vh = 0; s.vs = Math.max(s.vs, this.cls.v * 0.4); return; } this.wreck(s, null, 0); }
  clear(s) { s.fly = null; s.trick = 0; noRolls(s); for (const j of this.track.jumps) { const g = this.track.gap(j.s, s.dist); if (j.gap && g > -12 && g < j.gap + 12) s.dist += j.gap + 14 - g; } }

  // ---------------------------------------------------------------- boulders
  smash(q, s, far, gun) {
    if (q.mv) { if (q.gone > this.time) return; const p = moving(q, this.time, this.track.length, {}); q.gone = this.time + (q.kind === 'car' ? 9 : 14); let n = 0; if (q.kind === 'brick' || q.kind === 'bug') { n = s.spree = this.time < (s.spreeT || 0) ? (s.spree || 0) + 1 : 1; s.spreeT = this.time + 2.6; } this.emit('smash', s, { n, q: { ...q, s: p.s }, x: p.x, h: q.r * 0.5 + (q.kind === 'alien' ? p.h : 0), gun }); if (q.row !== undefined && !far && this.movers.every(o => o.row !== q.row || o.gone > this.time)) this.emit('row', s); if (!far) this.tell({ k: 'rock', i: s.id, q: q.id, g: gun ? 1 : 0 }); return; }
    if (!this.rocks.includes(q)) return; const p = q.fall ? falling(q, this.time - q.n, this.track.scalar(this.track.w, q.s), {}) : null; this.remove(q.id); this.emit('smash', s, { q, x: p ? p.x : q.x, h: p ? p.h : q.r * 0.4, gun }); if (!far) this.tell({ k: 'rock', i: s.id, q: q.id, g: gun ? 1 : 0 }); }
  remove(id) { this.broken.add(id); this.rocks = this.rocks.filter(q => q.id !== id); }
  pack(q) { return [q.id, +q.s.toFixed(1), +q.x.toFixed(2), +q.r.toFixed(2), q.side, q.bolt ? 2 : q.bomb ? 1 : 0, +q.n.toFixed(2)]; }
  loosen(v) {
    if (!Array.isArray(v) || v.length < 7 || !v.every(n => typeof n === 'number' && isFinite(n)) || this.broken.has(v[0]) || this.rocks.some(q => q.id === v[0]) || this.rocks.length > 400) return;
    const q = { id: v[0], s: this.track.wrap(v[1]), x: clamp(v[2], -20, 20), r: clamp(v[3], 1, 4), side: v[4] < 0 ? -1 : 1, bomb: v[5] === 1, bolt: v[5] === 2, n: v[6], fall: 1, solo: this.away, k: this.track.def.bank || 1 }; this.rocks.push(q); this.emit('fall', this.me, { q });
  }
  // lightning picks a spot just ahead of someone, and marks it before it lands
  storm() {
    this.fallT = 1.6 + this.rnd() * 2.2; const t = this.track, l = this.ships.filter(s => !s.finish && !s.out && !s.wreckT).flatMap(s => (s.bot ? [s] : [s, s, s])); if (!l.length) return; const s = l[Math.floor(this.rnd() * l.length)], d = s.dist + Math.max(40, s.vs) * (BOLT + 0.25 + this.rnd() * 0.5), w = t.scalar(t.w, d);
    const v = this.pack({ id: 1000 + this.pid * 1000 + this.fallN++, s: t.wrap(d), x: clamp(s.x + (this.rnd() - 0.5) * 18, -w + 2, w - 2), r: 3.6, side: 1, bolt: 1, n: this.time }); this.loosen(v); this.tell({ k: 'fall', i: this.me ? this.me.id : 0, v: [v] });
  }
  bolts() {
    let gone = 0; for (const q of this.rocks) if (q.bolt && this.time - q.n > BOLT) { gone = 1; for (const s of this.ships) if (s.own && !s.wreckT && !s.finish && Math.abs(this.track.gap(q.s, s.dist)) < q.r + 5 && Math.abs(s.x - q.x) < q.r + 1.4) this.strike(s, 16, 0.55, null, 'bolt', String(q.id)); this.emit('bolt', this.me, { q }); } if (gone) this.rocks = this.rocks.filter(q => !q.bolt || this.time - q.n <= BOLT);
  }
  // every few seconds something comes loose a little way ahead of somebody
  nature(dt) {
    if ((this.fallT -= dt) > 0) return; const t = this.track, L = t.length, many = t.def.balls ? 1 : t.def.rocks === undefined ? 1 : t.def.rocks; if (t.def.storm) { this.storm(dt); return; } if (!many) { this.fallT = 60; return; } this.fallT = (2.6 + this.rnd() * 3.6) / Math.max(0.4, many);
    if (this.rocks.filter(q => q.fall).length > 13) return; const l = this.ships.filter(s => !s.finish && !s.out && !s.wreckT).flatMap(s => (s.bot ? [s] : [s, s, s, s])); if (!l.length) return;
    for (let k = 0; k < 8; k++) {
      const s = l[Math.floor(this.rnd() * l.length)], d = t.wrap(s.dist + Math.max(45, s.vs) * (2.7 + this.rnd() * 1.1)), w = t.scalar(t.w, d);
      if (d < 130 || d > L - 270 || Math.abs(t.scalar(t.k, d)) > 0.0055 || t.ext[0].cw[Math.floor(d / t.ds) % t.n] > 0.05 || t.ext[1].cw[Math.floor(d / t.ds) % t.n] > 0.05 || t.nearJump(d, 25, 120) || t.pitQ(d) >= 0 || t.scalar(t.loop, d) || t.scalar(t.cork, d)) continue;
      if ([-24, 0, 24].some(o => t.scalar(t.tun, d + o) > 0) || this.rocks.some(q => Math.abs(t.gap(q.s, d)) < 24)) continue;
      const v = this.pack({ id: 1000 + this.pid * 1000 + this.fallN++, s: d, x: (this.rnd() * 2 - 1) * (w - 4), r: 2 + this.rnd() * 1.3, side: this.rnd() < 0.5 ? -1 : 1, bomb: t.def.theme === 'comet' || t.def.theme === 'dino' || (t.def.theme === 'cinder' && this.rnd() < 0.6), n: this.time });
      const l2 = [v]; // on the mountain, every so often a whole run of snow lets go
      if (t.def.balls && this.fallN % 4 === 1) for (let i = 1; i < 5; i++) { const q = v.slice(); q[0] = 1000 + this.pid * 1000 + this.fallN++; q[1] = +(v[1] + i * 21).toFixed(1); q[2] = +((this.rnd() * 2 - 1) * (w - 4)).toFixed(2); q[6] = +(v[6] + i * 0.16).toFixed(2); if (!t.nearJump(q[1], 25, 120)) l2.push(q); }
      for (const q of l2) this.loosen(q); this.tell({ k: 'fall', i: this.me ? this.me.id : 0, v: l2 }); return;
    }
    this.fallT = 0.7;
  }

  give(s) {
    const lead = s.rank <= 2, r = this.rnd();
    const w = lead ? { turbo: 2, lance: 1.6, mines: 3, shield: 3, wave: 0.2 } : s.rank >= 6 ? { turbo: 3.5, lance: 3, mines: 0.6, shield: 1.2, wave: 1.8 } : { turbo: 2.6, lance: 3, mines: 1.6, shield: 1.8, wave: 0.8 };
    let tot = 0, a = 0; for (const k of ITEM_KEYS) tot += w[k];
    for (const k of ITEM_KEYS) { a += w[k] / tot; if (r <= a) { s.item = k; break; } }
    if (!s.item) s.item = 'turbo';
    s.ai.fire = 1 + this.rnd() * 3;
    this.emit('pickup', s);
  }

  target(s, range) {
    let best = null, bd = range;
    for (const o of this.ships) { const g = o.dist - s.dist; if (o !== s && !o.wreckT && !o.finish && !o.lane && g > 6 && g < bd) { bd = g; best = o; } }
    return best;
  }

  use(s) {
    const it = s.item;
    if (!it || s.wreckT || s.finish || s.lane || this.state !== 'race') return;
    s.item = null;
    if (it === 'turbo') s.boostT = 2;
    if (it === 'shield') s.shieldT = 6;
    const to = it === 'lance' ? this.target(s, 320) : null, id = s.id + '-' + this.pid + '-' + this.seq++;
    this.tell({ k: 'fire', i: s.id, item: it, d: s.dist, x: s.x, v: s.vs, id, to: to ? to.id : -1 });
    this.launch(s, it, { d: s.dist, x: s.x, v: s.vs, id, to, age: 0 });
  }
  launch(s, it, { d, x, v, id, to, age }) {
    if (it === 'lance') { const mv = Math.max(60, v) + 75; this.missiles.push({ id, dist: d + 5 + mv * age, x, h: 1.4, v: mv, own: s, to, t: 3.6 - age }); }
    if (it === 'mines') for (let q = 0; q < 3; q++) this.mines.push({ id: id + '.' + q, dist: d - 9 - q * 10, x: x + (q - 1) * 1.4, own: s, arm: 0.5 - age, t: 34 - age, ph: q });
    if (it === 'wave') { const wv = Math.max(90, v) + 95; this.waves.push({ id, dist: d + 14 + wv * age, own: s, v: wv, t: 2.6 - age, hit: new Set([s]) }); }
    this.emit('fire', s, { item: it });
  }

  hurt(s, d, by) {
    if (s.inv || s.shieldT || s.wreckT || s.finish) return false;
    s.energy -= d * (1.25 - 0.55 * s.team.shield) * (1 - 0.09 * s.up[2]) * (s.human ? 1 : 0.55);
    if (s.energy <= 0) this.wreck(s, by, 0);
    return true;
  }
  wreck(s, by, td) {
    s.energy = 0; s.wreckT = 2.4; s.item = null; s.boostT = 0; s.vs *= 0.7; s.vx *= 0.4; s.vh = 8; s.spin = 0; s.slamT = 0; s.big = s.bigT = s.flatT = 0;
    if (td && by) this.credit(by);
    if (by && by !== s) by.kos = (by.kos || 0) + 1; const sq = this.how === 'squash'; this.emit('wreck', s, { by, td, how: this.how || '' }); this.how = ''; this.tell({ k: 'wreck', i: s.id, by: by ? by.id : -1, td, ...(sq ? { sq: 1 } : {}) });
  }
  // shoved into rock by a rival
  takedown(s, how) { if (s.inv || s.shieldT || s.wreckT || s.finish || !s.slamBy) return false; this.how = how; this.wreck(s, s.slamBy, 1); return true; }
  credit(by) { by.tds++; if (by.own && !by.wreckT && !by.finish) { by.energy = Math.min(100, by.energy + 25); by.boostT = Math.max(by.boostT, 1.1); } }
  strike(s, d, slow, by, kind, id) {
    if (s.lane) return; // nobody gets hit in the pits
    // a ship going round fast enough bats a missile away
    if (kind === 'lance' && whirling(s) && !s.wreckT) { this.emit('hit', s, { by, kind, real: false }); this.emit('swat', s, { by }); this.tell({ k: 'hit', i: s.id, by: by ? by.id : -1, kind, id, real: 0 }); s.boostT = Math.max(s.boostT, 0.5); return; }
    const real = !(s.inv || s.shieldT || s.wreckT);
    if (real) { s.vs *= slow; s.stun = 0.75; s.boostT = 0; s.vh += 7; this.hurt(s, d, by); }
    this.emit('hit', s, { by, kind, real }); this.tell({ k: 'hit', i: s.id, by: by ? by.id : -1, kind, id, real: real ? 1 : 0 });
  }

  weapons(dt) {
    const t = this.track;
    for (const p of this.pads) if (p.off) p.off = Math.max(0, p.off - dt);
    for (const m of this.missiles) {
      m.t -= dt; const d0 = m.dist; m.dist += m.v * dt;
      const [lo, hi] = t.bounds(m.dist, m.x), tx = m.to && !m.to.wreckT && m.to.dist > m.dist - 4 ? m.to.x : m.x;
      m.x = clamp(m.x + clamp(tx - m.x, -20 * dt, 20 * dt), lo + 0.5, hi - 0.5);
      if (m.own.own && m.t > 0) for (const q of this.rocks) if (!q.fall || this.time - q.n > LAND) { const g = t.gap(d0, q.s); if (g > 0 && g < m.dist - d0 + 1 && Math.abs(q.x - m.x) < q.r + 0.6) this.smash(q, m.own, false, true); } // blows a way through
      for (const o of this.ships) if (o.own && o !== m.own && !o.wreckT && m.t > 0 && o.dist > d0 - 3 && o.dist < m.dist + 3 && Math.abs(o.x - m.x) < 2.8 && !(o.hopped && o.h > 4.5)) { this.strike(o, (m.own.up[5] > 3 ? 19 : 26) + m.own.up[5] * 1.5, 0.5, m.own, 'lance', m.id); m.t = 0; }
    }
    this.missiles = this.missiles.filter(m => m.t > 0);
    for (const m of this.mines) {
      m.t -= dt; m.arm -= dt;
      if (m.arm < 0) for (const o of this.ships) if (o.own && !o.wreckT && !o.finish && o.h < 4.5 && m.t > 0 && Math.abs(o.x - m.x) < 2.7 && Math.abs(t.gap(o.dist, m.dist)) < 3.2) { this.strike(o, 20, 0.6, m.own, 'mines', m.id); m.t = 0; }
    }
    this.mines = this.mines.filter(m => m.t > 0);
    for (const m of this.waves) {
      m.t -= dt; m.dist += m.v * dt;
      for (const o of this.ships) if (o.own && !m.hit.has(o) && !o.wreckT && !o.finish && o.dist > m.own.dist && o.dist < m.dist) { m.hit.add(o); if (o.fly && o.h > 3) continue; this.strike(o, 16, 0.62, m.own, 'wave', m.id); o.vh += 12; }
    }
    this.waves = this.waves.filter(m => m.t > 0);
  }

  collide() {
    const S = this.ships;
    for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) {
      const a = S[i], b = S[j]; if (a.wreckT || b.wreckT || (a.fly && a.hopped) || (b.fly && b.hopped) || using(a, 'glide') || using(b, 'glide')) continue; // a jump lifts you clear of a ship you are touching
      const z = (a.sz + b.sz) / 2, g = b.dist - a.dist; if (Math.abs(g) > 7 * z) continue;
      const dx = b.x - a.x; if (Math.abs(dx) > (onEdge(a) || onEdge(b) ? 2 : 3.4) * z || Math.abs(a.h - b.h + this.track.rise(a.dist) - this.track.rise(b.dist)) > 2.4 * z) continue;
      { const ga = using(a, 'ghost'), gb = using(b, 'ghost'); if (ga || gb) { for (const [q, o] of [[a, b], [b, a]]) if (using(q, 'ghost') && q.own && !(q.seenT && q.seenT[o.id] > this.time)) { (q.seenT = q.seenT || {})[o.id] = this.time + 3; this.emit('through', q, { o }); } continue; } } { const ra = using(a, 'ram'), rb = using(b, 'ram'); if (ra !== rb) { this.rammed(ra ? a : b, ra ? b : a); continue; } }
      if (a.big > 0 !== b.big > 0 && Math.max(a.sz, b.sz) > 1.3) { const [o, l] = a.big > 0 ? [a, b] : [b, a]; this.trample(o, l); continue; } // no contest
      const push = (3.4 - Math.abs(dx)) * 0.5, sg = dx >= 0 ? 1 : -1;
      const rel = (a.vx - b.vx) * sg, A = a.own, B = b.own;
      if (A) a.x -= push * sg * 0.6; if (B) b.x += push * sg * 0.6;
      if (rel > 0) { if (A) a.vx -= sg * rel * 0.8; if (B) b.vx += sg * rel * 0.8; }
      if (A) a.vx -= sg * 1.2; if (B) b.vx += sg * 1.2;
      // a proper shove: the harder-moving ship sends the other one sliding
      if (rel > 3 && !a.shove && !b.shove) {
        const va = a.vx * sg, vb = -b.vx * sg, [w, l, dir] = va >= vb ? [a, b, sg] : [b, a, -sg], brk = dir > 0 ? w.abR : w.abL; a.shove = b.shove = 0.4;
        if (l.own && !l.shieldT && !l.inv) { l.vx += dir * clamp((4 + rel * 0.75 + brk * 5) * (1 + 0.07 * w.up[3] - 0.04 * l.up[3]), 0, 22); l.slid = 0.5; l.slamT = 1.7; l.slamBy = w; l.psi += dir * 0.05; }
        if (w.own) w.vx -= dir * rel * 0.25;
        this.emit('slam', l, { by: w, hit: rel });
      }
      if (Math.abs(g) > 4) { const [f, r] = g > 0 ? [b, a] : [a, b]; if (r.vs > f.vs) { const d = (r.vs - f.vs) * 0.4; if (r.own) r.vs -= d; if (f.own) f.vs += d * 0.8; } }
      if ((a.human || b.human) && rel > 2.5) this.emit('bump', a.human ? a : b, { side: a.human ? sg : -sg, hit: rel, other: a.human ? b : a });
    }
  }

  // run over by somebody much bigger than you. Everyone's own phone decides for their own ship; the big one's only counts it
  trample(o, l) {
    if (l.flatT > 0 || l.flatAt > this.time) return; l.flatAt = this.time + 2.6; if (l.inv || l.shieldT || l.finish || l.out) return;
    if (l.own) { l.flatT = FLAT; l.vs *= 0.55; l.boostT = 0; l.stun = Math.max(l.stun, 0.5); if (l.big < 0) l.bigT = Math.min(l.bigT, 0.01); } this.emit('flat', l, { by: o, small: l.big < 0 ? 1 : 0 }); if (o.own) this.emit('crush', o, { o: l });
  }
  // growing, shrinking and being flat all wear off
  sized(s, dt) { if (s.own && s.bigT > 0 && (s.bigT -= dt) <= 0) { s.big = 0; this.emit('size', s, { k: 0 }); } if (s.own && s.flatT > 0) s.flatT = Math.max(0, s.flatT - dt); s.sz += ((s.wreckT > 0 ? 1 : s.big > 0 ? 1.85 : s.big < 0 ? 0.5 : 1) - s.sz) * (1 - Math.exp(-dt * 7)); }

  order() {
    const o = this.ships.slice().sort((a, b) => (a.finish && b.finish ? a.finish - b.finish : a.finish ? -1 : b.finish ? 1 : b.dist - a.dist));
    o.forEach((s, i) => { s.rank = i + 1; }); this.ranking = o;
  }

  // final table; ships still racing get an estimated time
  results() {
    this.order();
    const L = this.track.length * this.laps;
    return this.ranking.map(s => ({ ship: s, time: s.finish || this.time + (L - s.dist) / (this.cls.v * 0.9), est: !s.finish, best: s.laps.length ? Math.min(...s.laps) : 0 }));
  }
}
