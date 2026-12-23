// Race simulation. Everything lives in track space: dist along the lap, x across
// it, h above it. Curvature terms push ships wide in bends and lift them on crests.

import { shipTeam } from './kit.js';

export const CLASSES = [
  { id: 'cadet', name: 'Cadet', v: 100, a: 40, ai: 0.90, note: '360 km/h. Forgiving rivals.' },
  { id: 'pro', name: 'Pro', v: 126, a: 50, ai: 0.95, note: '450 km/h. Learn the airbrakes.' },
  { id: 'apex', name: 'Apex', v: 152, a: 62, ai: 0.985, note: '550 km/h. Bring a controller.' },
  { id: 'cruise', name: 'Cruise', v: 62, a: 28, ai: 0.84, note: '220 km/h. Relaxed, with time to think.' },
];

// slowest first, for menus. Cruise came later, so its number is out of order
export const CLASS_ORDER = [3, 0, 1, 2];
export const TEAMS = [
  { id: 'kestrel', glow: '#ff7a3a', name: 'Kestrel', from: 'Lisbon Yard', speed: 0.55, accel: 0.6, handling: 0.7, shield: 0.55, c: ['#f2efe8', '#ff4a1c', '#17181c'] },
  { id: 'oortworks', glow: '#ffd23a', name: 'Oortworks', from: 'Tromso Yard', speed: 0.95, accel: 0.4, handling: 0.35, shield: 0.5, c: ['#1d2a6b', '#f7c81e', '#e9ecf5'] },
  { id: 'mamba', glow: '#a8ff4a', name: 'Mamba Nine', from: 'Nairobi Yard', speed: 0.45, accel: 0.95, handling: 0.9, shield: 0.25, c: ['#0f3d33', '#b8f03a', '#0b1413'] },
  { id: 'taiga', glow: '#ff5a78', name: 'Taiga Heavy', from: 'Harbin Yard', speed: 0.7, accel: 0.35, handling: 0.4, shield: 1, c: ['#c01f3c', '#ffe9dc', '#2a0d14'] },
];

export const ITEMS = {
  turbo: { name: 'Turbo', ico: 'M4 20 14 4v9h8L12 29v-9z' },
  lance: { name: 'Lance', ico: 'M15 2l5 8v11l5 6H5l5-6V10z' },
  mines: { name: 'Mines', ico: 'M15 7a8 8 0 1 0 .01 0zM15 1v5M15 24v5M1 15h5M24 15h5M5 5l4 4M21 21l4 4M25 5l-4 4M9 21l-4 4' },
  shield: { name: 'Shield', ico: 'M15 2l11 4v9c0 7-5 11-11 14C9 26 4 22 4 15V6z' },
  wave: { name: 'Gravity wave', ico: 'M2 21c5 0 5-12 10-12s4 12 9 12 4-6 7-6M2 28h26' },
};
const ITEM_KEYS = Object.keys(ITEMS);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const HOVER = 1.25;
const FP = {};

const FALLG = 30; // gravity in a jump

// boulders on the racing surface: same places every lap and on every phone
function placeRocks(t, cuts, r) {
  const o = [], L = t.length, many = t.def.rocks === undefined ? 1 : t.def.rocks;
  for (const p of cuts) { const l = p.b - p.a; for (const f of l > 560 ? [0.42, 0.6] : [0.5]) { const s = p.a + l * f; o.push({ s, x: p.mid(s) + (r() < 0.5 ? -1 : 1) * 3.4, r: 1.7 + r() * 0.5 }); } }
  for (let s = 330; s < L - 300; s += (85 + r() * 105) / Math.max(0.25, many)) {
    if (!many) break;
    if (Math.abs(t.scalar(t.k, s)) > 0.003 || cuts.some(p => s > p.a - 60 && s < p.b + 60) || t.nearJump(s, 40, 130)) continue;
    const w = t.scalar(t.w, s), g = r() < 0.5 ? -1 : 1, q = 1.6 + r() * 1.6; o.push({ s, x: g * (w - q - r() * w * 0.55), r: q });
  }
  // a row of boulders after each kicker: fly over them, find the way round, or smash through
  for (const h of t.hops) { const s = h.s + 34, w = t.scalar(t.w, s), side = r() < 0.5 ? -1 : 1; for (let x = -w + 2.4; x < w - 1; x += 5.2) if (x * side < w - 9) o.push({ s: s + (r() - 0.5) * 5, x, r: 1.9 + r() * 0.5 }); }
  return o.map((q, id) => ({ ...q, id }));
}
// how high the canyon wall stands d metres out from the edge of the track, near enough
const slope = d => (d < 7 ? d * d * 0.085 : 4.2 + 42 * ((d - 7) / 22) ** 0.85);
export const ROLL = 1.3, LAND = 2.8, DROP = 1.9; // seconds: off the wall, at rest, and how long a lava bomb takes
// where a loosened boulder is, some seconds after it broke away. Null once it has settled
export function falling(q, age, w, o = {}) {
  if (q.bomb) { if (age >= DROP) return null; const u = Math.max(0, age) / DROP; o.x = q.x + q.side * 34 * (1 - u); o.h = 95 * (1 - u ** 1.5) + q.r * 0.4; return o; }
  if (age >= LAND) return null; const a = Math.max(0, age);
  if (a < ROLL) { const u = a / ROLL, d = 16 * (1 - u * u); o.x = q.side * (w + d); o.h = slope(d) + q.r * 0.5 + 1.6 * Math.abs(Math.sin(u * 9)) * (1 - u); return o; }
  const v = (a - ROLL) / (LAND - ROLL); o.x = q.side * w + (q.x - q.side * w) * (1 - (1 - v) ** 2); o.h = q.r * 0.4 + 3 * Math.abs(Math.sin(v * Math.PI * 2.5)) * (1 - v); return o;
}

export class Race {
  constructor(track, { cls = 0, team = 0, laps = 3, trial = false, assist = 0.45, rnd = Math.random, roster = null, pid = 0, sim = 0, ship = '', rivals = 7, couch = false, falls = true } = {}) {
    Object.assign(this, { track, cls: CLASSES[cls], clsIndex: cls, laps, trial, assist, rnd });
    this.time = 0; this.state = 'grid'; this.count = 3.6; this.events = [];
    this.missiles = []; this.mines = []; this.waves = []; this.finished = [];
    // online: ships marked own are simulated here, the rest follow the network
    this.online = !!roster && !couch; this.pid = pid; this.sim = sim; this.inbox = []; this.outbox = []; this.seq = 0;
    const n = roster ? roster.length : trial ? 1 : 1 + rivals;
    this.ships = [];
    for (let i = 0; i < n; i++) {
      const q = roster && roster[i], me = q ? q.pid === pid : i === n - 1, ti = q ? q.team : me ? team : (i + (i >= 4 ? 1 : 0) + team + 1) % 4, bot = q ? !q.pid : !me, own = bot ? null : shipTeam(q ? q.ship : ship);
      this.ships.push({
        id: i, me, team: own || TEAMS[ti], teamIndex: ti, bot, pid: q ? q.pid : 0, own: q ? couch || me || (bot && sim === pid) : true, human: !bot && (me || couch), net: null, out: false,
        name: me && !couch ? 'You' : q && q.pid ? q.name : TEAMS[ti].name + ' ' + (i < 4 ? 'A' : 'B'),
        dist: -14 - i * 9, x: i % 2 ? 5.5 : -5.5, h: HOVER, vs: 0, vx: 0, vh: 0, psi: 0,
        steer: 0, abL: 0, abR: 0, thrust: 0, boostT: 0, stun: 0, shieldT: 0, inv: 0, wreckT: 0, energy: 100, item: null,
        lap: 0, lapStart: 0, laps: [], rank: i + 1, finish: 0, tds: 0, slamT: 0, slamBy: null, slid: 0, shove: 0, roll: 0, pitch: 0, scrape: 0, air: 0, spin: 0,
        ai: { lane: (this.rnd() * 2 - 1) * 0.5, skill: 1.012 - i * 0.012, fire: 0, wob: this.rnd() * 9 }, in: { thrust: 0, steer: 0, abL: 0, abR: 0 },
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
    const calm = s => Math.abs(t.scalar(t.k, s)) < 0.0022 && Math.abs(t.scalar(t.k, s + 50)) < 0.005;
    for (let s = 240, b = 0; s < L - 230; s += 20) {
      if (!calm(s) || t.nearJump(s, 30, 100)) continue;
      const w = t.scalar(t.w, s);
      if (b % 2 === 0) {
        const x = (r() * 2 - 1) * (w - 6);
        this.boosts.push({ s, x }); this.boosts.push({ s: s + 26, x: clamp(x + (r() - 0.5) * 5, -w + 5, w - 5) });
        s += 150;
      } else if (!this.trial) {
        for (const f of [-0.62, 0, 0.62]) this.pads.push({ s, x: f * (w - 2), off: 0 });
        s += 170;
      } else s += 60;
      b++;
    }
    this.pit = t.def.pit.map(v => t.wrap(v));
    // a boost and a boulder or two in each shortcut
    const mid = (p, s) => { const w = t.scalar(t.w, s), E = t.ext[p.side]; return p.sg * (w + t.scalar(E.gap, s) + t.scalar(E.cw, s) / 2); };
    this.cuts = t.splits.map(p => ({ ...p, mid: s => mid(p, s) }));
    for (const p of this.cuts) this.boosts.push({ s: p.b - 175, x: mid(p, p.b - 175) });
    // speed for every jump, and a ring to fly through at the top of it
    this.rings = []; for (const j of t.jumps) { const w = t.scalar(t.w, j.s); for (const f of [-0.55, 0, 0.55]) this.boosts.push({ s: j.s - 30, x: f * w }); this.rings.push({ s: j.s + (j.drop ? 50 : 36), x: (r() * 2 - 1) * (w - 7), h: j.drop ? 17.6 : 11.6 }); }
    for (const h of t.hops) this.boosts.push({ s: h.s - 44, x: h.x });
    t.rocks = t.rocks || placeRocks(t, this.cuts, r); this.rocks = t.rocks.slice();
  }

  emit(type, ship, extra) { this.events.push({ type, ship, ...extra }); }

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
    const live = this.state !== 'grid';
    for (const s of this.ships) {
      if (!s.own) { this.follow(s, dt); continue; }
      if (!s.human || s.finish || s.out || s.asleep) this.think(s, dt);
      this.move(s, dt, live);
    }
    if (live) { this.collide(); this.weapons(dt); this.order(); if (this.falls && (!this.online || this.away || this.sim === this.pid)) this.nature(dt); }
  }

  // ---------------------------------------------------------------- online
  // a ship flown elsewhere: run its last report forward to now and ease onto it
  follow(s, dt) {
    const n = s.net; if (!n) return;
    const age = Math.max(0, this.time - n.n), a = Math.min(age, 0.7), e = 1 - Math.exp(-dt * 9), late = age > 1.2;
    s.vs = late ? s.vs * Math.exp(-dt * 1.5) : n.vs; s.vx = n.vx; const t = this.track, r0 = t.rise(s.dist);
    const dist = n.dist + n.vs * a, x = clamp(n.x + n.vx * Math.min(a, 0.18), -80, 80);
    if (!late) { s.dist += s.vs * dt; const er = dist - s.dist; if (Math.abs(er) > 45) { s.dist = dist; s.x = x; } else s.dist += er * e; }
    const [lo, hi] = this.track.bounds(s.dist, x); s.x = clamp(s.x + (x - s.x) * e, lo + 1.8, hi - 1.8);
    { // in the air, heights are kept above the main line, so a chasm passing underneath changes nothing
      const r1 = t.rise(s.dist), y0 = s.h + r0; if (n.fl & 64) { const y = n.y + n.vh * a - FALLG / 2 * a * a; s.h = Math.max(0.45, y0 + (y - y0) * Math.min(1, e * 1.6) - r1); if (!s.fly) { s.fly = true; s.flyT = 0; this.emit('jump', s, {}); } s.flyT += dt; }
      else if (r1 < -1 || r1 < r0 - 1) s.h = y0 - r1; else { if (s.fly) { s.fly = null; this.emit('land', s, { air: s.flyT }); } s.h += (n.h - s.h) * e; }
      const tr = n.fl & 128 ? 1 : n.fl & 256 ? -1 : 0; if (tr && !s.trick) { s.trick = tr; s.tk = 0; } if (s.trick) { s.tk += dt / 0.62; if (s.tk >= 1 && !tr) s.trick = 0; }
    }
    s.psi += (n.psi - s.psi) * e; s.steer += (n.steer - s.steer) * e; s.thrust = n.th; s.energy = n.en;
    s.roll += (clamp(s.steer * 0.62 + n.ab * 0.28, -0.95, 0.95) - s.roll) * e; s.pitch *= 1 - e;
    const f = n.fl; s.boostT = f & 1 ? 0.2 : 0; s.shieldT = f & 2 ? 2 : 0; s.wreckT = f & 4 ? 0.3 : 0; s.scrape = f & 8 ? 1 : 0; s.inv = f & 16 ? 0.2 : 0; s.stun = f & 32 ? 0.5 : 0; s.spin = f & 36 ? s.spin + dt * 9 : 0;
    s.lap = Math.max(s.lap, Math.min(this.laps, Math.floor(s.dist / this.track.length)));
  }
  owner(s) { return s.bot ? this.sim : s.pid; }
  // message from player f; anything malformed or about a ship f does not fly is ignored
  receive(m) {
    const ok = v => typeof v === 'number' && isFinite(v), S = this.ships, mine = s => s && !s.own && this.owner(s) === m.f;
    if (!ok(m.n)) return;
    if (m.t === 's' && Array.isArray(m.s)) {
      for (const q of m.s) {
        if (!Array.isArray(q) || q.length < 13 || !q.every(ok)) continue; const s = S[q[0]]; if (!mine(s) || (s.net && s.net.n > m.n)) continue;
        s.net = { n: Math.min(m.n, this.time + 0.05), dist: q[1], x: q[2], y: clamp(q[3], -30, 90), h: clamp(q[3] - this.track.rise(q[1]), 0.45, 60), vh: clamp(q[12], -60, 60), vs: clamp(q[4], -50, 320), vx: q[5], psi: clamp(q[6], -1.2, 1.2), steer: clamp(q[7], -1, 1), ab: clamp(q[8], -1, 1), th: clamp(q[9], 0, 1), fl: q[10] | 0, en: clamp(q[11], 0, 100) };
      }
      return;
    }
    if (m.t !== 'e') return;
    // boulders coming loose are up to whoever flies the computer ships; so is telling a returning player what has gone
    if (m.k === 'fall' || m.k === 'rocks') { if (m.f !== this.sim) return; const l = Array.isArray(m.v) ? m.v.slice(0, 24) : []; this.inbox.push(() => { if (Array.isArray(m.b)) for (const id of m.b.slice(0, 200)) this.remove(id); for (const v of l) this.loosen(v); }); return; }
    const s = S[m.i]; if (!mine(s)) return;
    this.inbox.push(() => {
      const by = S[m.by] || null, age = clamp(this.time - m.n, 0, 1);
      if (m.k === 'fire' && ITEMS[m.item] && ok(m.d) && ok(m.x) && ok(m.v)) this.launch(s, m.item, { d: m.d, x: m.x, v: clamp(m.v, 0, 400), id: String(m.id), to: S[m.to] || null, age });
      if (m.k === 'hit') { this.emit('hit', s, { by, kind: m.kind, real: !!m.real }); this.spend(m.kind, m.id, s); }
      if (m.k === 'wreck') { if (m.td && by) this.credit(by); s.spin = 0; this.emit('wreck', s, { by, td: m.td && by ? 1 : 0 }); }
      if (m.k === 'rock' && ok(m.q)) { const q = this.rocks.find(o => o.id === m.q); if (q) this.smash(q, s, true); }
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
  // someone else is back in their own ship
  here(pid) { for (const s of this.ships) if (s.pid === pid && !s.me) { s.bot = false; s.own = false; s.net = null; if (s.fake) { s.finish = 0; s.fake = false; } } this.replay(); if (this.sim === this.pid) this.tell({ k: 'rocks', i: this.me.id, b: [...this.broken], v: this.rocks.filter(q => q.fall).map(q => this.pack(q)) }); }
  // repeat finishes that may have been missed
  replay() { for (const s of this.ships) if (s.own && s.finish && !s.fake) this.outbox.push({ k: 'fin', i: s.id, time: s.finish, laps: s.laps }); }
  offline() { for (const s of this.ships) if (!s.me) { if (!s.own) s.net = null; s.bot = true; s.own = true; } this.online = false; this.outbox.length = 0; }
  tell(o) { if (this.online && !this.away) this.outbox.push(o); }

  think(s, dt) {
    const t = this.track, a = s.ai, i = s.in, v = Math.max(20, s.vs), w = t.scalar(t.w, s.dist);
    const kA = t.scalar(t.k, s.dist + v * 0.55), kN = t.scalar(t.k, s.dist + v * 0.12);
    let want = clamp(kA * 95, -0.62, 0.62) * w + a.lane * w * 0.55 + Math.sin(this.time * 0.35 + a.wob) * 1.5;
    if (!s.finish) {
      for (const o of this.ships) {
        if (o === s || o.wreckT) continue;
        const g = o.dist - s.dist;
        if (g > 0 && g < 26 && o.vs < s.vs + 3 && Math.abs(o.x - s.x) < 4.5) want = o.x + (s.x >= o.x ? 6 : -6);
      }
      for (const m of this.mines) { const g = t.gap(s.dist, m.dist); if (g > 0 && g < 70 && Math.abs(m.x - want) < 4 && s.id % 3) want = m.x + (s.x >= m.x ? 5 : -5); }
      if (!s.item) for (const p of this.pads) { const g = t.gap(s.dist, p.s); if (g > 10 && g < 110 && !p.off && Math.abs(p.x - s.x) < 7) want = p.x; }
      for (const p of this.rings) { const g = t.gap(s.dist, p.s); if (g > 5 && g < 130 && s.id % 3 !== 1) want = p.x + a.lane * 3; }
      for (const p of this.boosts) { const g = t.gap(s.dist, p.s); if (g > 5 && g < 120 && Math.abs(p.x - s.x) < 6 && s.id % 2 === 0) want = p.x; }
    }
    let hop = null; for (const p of t.hops) { const g = t.gap(s.dist, p.s); if (g > -4 && g < 130 && (s.id + p.s | 0) % 2 === 0 && Math.abs(p.x - s.x) < 13) { hop = p; want = p.x; } }
    if (!hop && !s.fly) want = this.dodge(s, want, -w + 3.4, w - 3.4);
    // some rivals take the shortcut when they can
    let cut = null; const m = t.wrap(s.dist);
    for (const p of this.cuts) if (m > p.a - 80 && m < p.b - 90) { cut = p; if (a.at !== p) { a.at = p; a.cut = !s.finish && this.rnd() < 0.42; } }
    if (!cut) a.at = null; else if (a.cut && (m > cut.a - 30 || t.inLane(s.dist, s.x))) { const c = cut.mid(clamp(m + v * 0.7, cut.a + 60, cut.b - 40)); want = c; for (const q of this.rocks) { const g = t.gap(s.dist, q.s); if (g > 0 && g < 95 && Math.abs(q.x - c) < 7) want = q.x + (c >= q.x ? 1 : -1) * (q.r + 3.2); } }
    let ram = false; a.ram = Math.max(0, (a.ram || 0) - dt);
    if (!s.finish && this.state === 'race') {
      if (!a.ram && this.clsIndex && this.rnd() < dt * [0, 0.25, 0.45][this.clsIndex]) for (const o of this.ships) { const g = o.dist - s.dist, dx = o.x - s.x; if (o !== s && !o.wreckT && !o.inv && Math.abs(g) < 7 && Math.abs(dx) > 3.6 && Math.abs(dx) < 10 && t.inLane(o.dist, o.x) === t.inLane(s.dist, s.x)) { const [l, h] = t.bounds(o.dist, o.x); if ((dx > 0 ? h - o.x : o.x - l) < 9) { a.ram = 0.7; a.prey = o; break; } } }
      if (a.ram && a.prey && !a.prey.wreckT && Math.abs(a.prey.dist - s.dist) < 9) { ram = true; want = a.prey.x + Math.sign(a.prey.x - s.x) * 3; }
    }
    const [lo, hi] = t.bounds(s.dist, s.x), [lo2, hi2] = t.bounds(s.dist + v * 0.5, a.cut && cut ? want : s.x); want = a.cut && cut ? clamp(want, lo2 + 3, hi2 - 3) : clamp(want, Math.max(lo, lo2) + 3, Math.min(hi, hi2) - 3);
    if (!(a.cut && cut)) want = clamp(want, -w + (cut ? 4.8 : 3.4), w - (cut ? 4.8 : 3.4));
    const psiT = clamp((want - s.x) / (v * (ram ? 0.3 : cut ? 0.55 : 0.75)), -0.36, 0.36) + kN * v / 6.2;
    const need = kN * v, yM = this.yawMax(s);
    i.steer = clamp((psiT - s.psi) * 4 + need / yM, -1, 1);
    i.abR = need > yM * 0.85 ? 0.8 : 0; i.abL = need < -yM * 0.85 ? 0.8 : 0;
    i.thrust = s.finish ? 0.55 : 1;
    if (s.finish || s.out || this.state !== 'race') return;
    if (s.item) {
      a.fire -= dt;
      if (a.fire <= 0) {
        const it = s.item, ahead = this.target(s, 170), behind = this.ships.some(o => o !== s && o.dist < s.dist - 12 && o.dist > s.dist - 90);
        const ok = it === 'lance' ? ahead && Math.abs(kA) < 0.006 : it === 'wave' ? ahead : it === 'mines' ? behind : it === 'turbo' ? Math.abs(kA) < 0.003 : s.energy < 75 || a.fire < -5;
        if (ok) this.use(s); else if (a.fire < -9) s.item = null;
      }
    }
  }

  // the nearest clear way past any boulders just ahead
  dodge(s, want, lo, hi) {
    const l = []; for (const q of this.rocks) { const g = this.track.gap(s.dist, q.s); if (g > 0 && g < 100 && Math.abs(q.x) < hi + 4) l.push(q); } if (!l.length) return want;
    let best = want, bc = 1e9; for (const c of [want, ...l.flatMap(q => [q.x - q.r - 3.4, q.x + q.r + 3.4])]) { if (c !== want && (c < lo || c > hi)) continue; let cost = Math.abs(c - want) + Math.abs(c - s.x) * 0.3; for (const q of l) if (Math.abs(q.x - c) < q.r + 2.9) cost += 40; if (cost < bc) { bc = cost; best = c; } } return best;
  }

  yawMax(s) { return (1.02 + 0.3 * s.team.handling) * (0.94 + 0.06 * this.cls.v / 100); }

  move(s, dt, live) {
    const t = this.track, st = s.team, i = s.in;
    s.inv = Math.max(0, s.inv - dt); s.shieldT = Math.max(0, s.shieldT - dt); s.slamT = Math.max(0, s.slamT - dt); s.slid = Math.max(0, s.slid - dt); s.shove = Math.max(0, s.shove - dt); s.stun = Math.max(0, s.stun - dt);
    s.boostT = Math.max(0, s.boostT - dt); s.scrape = Math.max(0, s.scrape - dt * 4);
    if (s.wreckT > 0) {
      const r0 = t.rise(s.dist); s.fly = null; s.trick = 0;
      s.wreckT -= dt; s.spin += dt * 13 * (0.3 + s.vs / this.cls.v);
      const k = t.scalar(t.k, s.dist), sd = s.vs / Math.max(0.4, 1 - k * s.x); if (live) s.dist += sd * dt; s.vs *= Math.exp(-dt * 1.25); s.vx *= Math.exp(-dt * 1.5); s.x += s.vx * dt;
      const [lo, hi] = t.bounds(s.dist, s.x); if (s.x < lo + 2 || s.x > hi - 2) { s.x = clamp(s.x, lo + 2, hi - 2); s.vx *= -0.5; }
      s.h = Math.max(0.9, s.h + r0 - t.rise(s.dist)); s.vh -= 30 * dt; s.h += s.vh * dt; if (s.h < 0.9) { s.h = 0.9; if (s.vh < -2) this.emit('tumble', s, {}); s.vh = Math.abs(s.vh) * 0.55; }
      if (s.wreckT <= 0) { s.wreckT = 0; s.energy = 60; this.clear(s); { const [lo, hi] = t.bounds(s.dist, s.x); s.x = (lo + hi) / 2; } s.psi = 0; s.vx = s.vh = 0; s.rockT = 2; s.h = HOVER + 5; s.vs = this.cls.v * 0.4; s.inv = 2.5; this.emit('respawn', s); }
      return;
    }
    const lag = 1 - Math.exp(-dt * 9);
    s.steer += (i.steer - s.steer) * lag; s.abL += (i.abL - s.abL) * lag; s.abR += (i.abR - s.abR) * lag;
    s.thrust += ((live ? i.thrust : 0) - s.thrust) * (1 - Math.exp(-dt * 6));
    const k = t.scalar(t.k, s.dist), kn = t.scalar(t.kn, s.dist), w = t.scalar(t.w, s.dist);

    // drive and grip, in the ship's own heading
    const c = Math.cos(s.psi), n = Math.sin(s.psi);
    let vf = s.vs * c + s.vx * n, vl = -s.vs * n + s.vx * c;
    let vt = this.cls.v * (0.965 + 0.07 * st.speed) * (s.power || 1), A = this.cls.a * (0.75 + 0.5 * st.accel) * (s.push || 1), th = s.thrust;
    if (s.bot) {
      const lead = this.online || !this.me || this.ships.some(o => o.human && !o.me) ? this.ships.reduce((a, o) => (!o.bot && !o.finish && (!a || o.dist > a.dist) ? o : a), null) : this.me;
      const g = lead ? lead.dist - s.dist : 0, rubber = !lead || lead.finish ? 0 : this.pack ? clamp((g + 6) / 420, -0.16, 0.13) : clamp(g / 2200, -0.075, 0.05);
      vt *= this.cls.ai * s.ai.skill * (1 + rubber);
    }
    if (s.boostT > 0) { vt *= 1.3; A *= 2.8; th = Math.max(th, 1); }
    if (s.stun > 0) { th *= 0.25; }
    const r = vf / vt;
    vf += A * (th - Math.sign(r) * r * r) * dt - vf * 0.05 * dt;
    vf -= vf * (0.16 * (s.abL + s.abR) + 1.1 * Math.min(s.abL, s.abR)) * dt;
    const air = s.h > 3.2;
    const keep = Math.exp(-(s.fly ? 3.2 : air || s.slid ? 1.6 : 5.6 + 1.8 * st.handling) * dt);
    vf += Math.abs(vl) * (1 - keep) * 0.12; vl *= keep;
    vl += (s.abR - s.abL) * 26 * dt * clamp(vf / 60, 0, 1);
    s.vs = vf * c - vl * n; s.vx = vf * n + vl * c;

    // steering, plus the optional assist that leans into the bend
    const sd = s.vs / Math.max(0.4, 1 - k * s.x), turn = k * sd, grip = clamp(vf / 25, 0, 1);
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
    const gv = clamp((t.lane(s.dist, s.x) - g0) / dt, -40, 40); s.vh -= clamp(gv - (s.gv || 0), -6, 6); s.gv = gv;

    if (live && (t.jumps.length || t.hops.length) && this.leap(s, i, d0, sd, dt)) return;

    // hover
    const near = s.h < HOVER * 1.7;
    if (!s.fly) { let ah = -34 - Math.max(0, s.h - 2) * 7 - kn * sd * sd;
    if (near) ah += 34 * (HOVER * 1.7 - s.h) / (HOVER * 0.7) + Math.max(0, HOVER - s.h) * 420 - s.vh * 13;
    s.vh += ah * dt; s.h += s.vh * dt; }
    if (s.h < 0.45) { s.h = 0.45; if (s.vh < 0) s.vh *= -0.2; }
    if (s.h > 3) s.air += dt; else { if (s.air > 0.35) this.emit('land', s, { air: s.air }); s.air = 0; }

    // walls
    const [lo, hi] = t.bounds(s.dist, s.x);
    if (s.x < lo + 2 || s.x > hi - 2) {
      const sg = s.x > hi - 2 ? 1 : -1, was = s.x; s.x = sg > 0 ? hi - 2 : lo + 2; if (hi - lo < 4) s.x = (hi + lo) / 2;
      const hit = Math.max(0, s.vx * sg) + clamp((Math.abs(was - s.x) - 0.35) * 14, 0, 26);
      if (hit > 0.2) {
        if (live && s.slamT && hit > (s.human ? 10 : s.bot ? 6 : 8.5) && this.takedown(s)) return;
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
    if (live && !s.rockT && s.h < 6) for (const q of this.rocks) {
      const g = t.gap(q.s, s.dist); if (Math.abs(g) > q.r + 3.4) continue; const p = q.fall ? falling(q, this.time - q.n, w, FP) : null, qx = p ? p.x : q.x, qh = p ? p.h : 0; const dx = s.x - qx; if (Math.abs(dx) > q.r + 1.5 || s.h - qh > q.r + 1.5 || qh - s.h > q.r + 1) continue;
      // it bursts, whoever hits it: that costs speed and shield, and clears the way for everyone behind
      const slam = s.slamT > 0.8 && !s.inv && !s.shieldT, full = Math.abs(dx) < q.r * 0.75, tough = s.shieldT > 0; this.smash(q, s); if (slam && this.takedown(s)) return;
      s.rockT = 0.15; if (!tough) { s.vs *= s.boostT > 0 ? (full ? 0.8 : 0.92) : full ? 0.58 : 0.8; s.vx += (dx >= 0 ? 1 : -1) * (full ? 4 : 7); s.vh += 4; this.hurt(s, full ? 15 : 8, null); } break;
    }

    // pads, recharge lane, laps
    if (live) {
      const L = t.length, m = t.wrap(s.dist), step = sd * dt + 0.01;
      if (s.h < 3) {
        for (const p of this.boosts) if (Math.abs(p.x - s.x) < 4 && Math.abs(t.gap(p.s, m)) < 5 + step && s.boostT < 0.5) { s.boostT = 0.75; this.emit('boost', s); }
        if (!s.item && !s.finish) for (const p of this.pads) if (!p.off && Math.abs(p.x - s.x) < 3.4 && Math.abs(t.gap(p.s, m)) < 3 + step) { p.off = 1.2; this.give(s); }
        const [a, b] = this.pit;
        s.pit = m > a && m < b && s.x > w * 0.25;
        if (s.pit) s.energy = Math.min(100, s.energy + 34 * dt);
      }
      const lap = Math.floor(s.dist / L);
      if (lap > s.lap && s.dist > 0) {
        const lt = this.time - s.lapStart; s.laps.push(lt); s.lapStart = this.time; s.lap = lap;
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

  // jumps: leaving an edge, flying, barrel rolls, and coming down. True if the ship was lost
  leap(s, i, d0, sd, dt) {
    const t = this.track, r0 = t.rise(d0), r1 = t.rise(s.dist); let j = t.lip(d0, s.dist);
    // a kicker is only there if you drive onto it
    if (!j && !s.fly && s.h < 5.2) for (const k of t.hops) {
      if (Math.abs(s.x - k.x) > k.hw) continue; const g = t.gap(k.s, s.dist); if (g < -k.L || g > sd * dt + 0.5) continue;
      const up = k.h * Math.max(0, Math.min(1, 1 + g / k.L)) ** 1.3; if (g > 0) { j = k; s.h = Math.max(s.h, HOVER + k.h); } else if (s.h < HOVER + up) { s.h = HOVER + up; s.vh = Math.max(s.vh, 0); }
    }
    if (j) {
      const low = s.h < 4.6 || (s.fly && s.h < 6) || j.hop; if (!j.hop) s.h += r0 - r1;
      if (low) { // enough lift to clear the gap at this speed, and never less than a good long hang
        if (j.gap) s.vs = Math.max(s.vs, 32); const T = clamp(Math.max(j.T, ((j.gap || 0) + 14) / Math.max(30, sd)), 0, 2.2), up = (FALLG / 2 * T * T - j.h) / T; s.vh = Math.max(s.vh, up); s.trick = s.tk = 0; s.flyT = 0; this.emit('jump', s, { hop: j.hop });
        if (s.bot && !s.finish && this.rnd() < 0.35) s.trick = this.rnd() < 0.5 ? -1 : 1;
      }
      s.fly = j; if (s.flyT === undefined) s.flyT = 0;
    } else if (s.fly) s.h += r0 - r1;
    else if (r0 < -3 && r1 < -3) { this.fallen(s); return s.wreckT > 0; }
    if (!s.fly) return false;
    s.flyT += dt; s.air = 0; s.vh -= FALLG * dt; s.h += s.vh * dt;
    for (const q of this.rings) if (q.s !== s.ring && Math.abs(s.x - q.x) < 5.4 && Math.abs(s.h + r1 - q.h) < 5.6 && t.gap(d0, q.s) >= 0 && t.gap(q.s, s.dist) > 0) { s.ring = q.s; s.boostT = Math.max(s.boostT, 1); s.energy = Math.min(100, s.energy + 12); this.emit('ring', s, { q }); }
    // flick an airbrake, or steer hard over, for a barrel roll. Finish it before landing and it pays
    if (!s.trick && s.human && !s.finish && s.flyT > 0.06) { const l = i.abL > 0.6, r = i.abR > 0.6; s.trick = l !== r ? (r ? 1 : -1) : Math.abs(i.steer) > 0.96 ? Math.sign(i.steer) : 0; if (s.trick) { s.tk = 0; this.emit('roll', s); } }
    if (s.trick) s.tk = Math.min(1, s.tk + dt / 0.62);
    if (s.h + r1 < -4 && r1 < 0) { this.fallen(s); return s.wreckT > 0; }
    if (s.vh < 0 && r1 > -1 && s.h < HOVER * 1.5) {
      this.emit('land', s, { air: s.flyT }); s.vh *= 0.3; s.fly = null; s.ring = null; if (s.trick && s.tk > 0.94) { s.boostT = Math.max(s.boostT, 0.9); s.tricks = (s.tricks || 0) + 1; this.emit('trick', s); } s.trick = 0;
    }
    return false;
  }
  // down a chasm. Pushed in by a rival, it counts as their takedown
  fallen(s) { if (s.slamT && s.slamBy && this.takedown(s)) return; if (s.inv || s.shieldT || s.finish || s.out) { this.clear(s); s.h = HOVER + 5; s.vh = 0; s.vs = Math.max(s.vs, this.cls.v * 0.4); return; } this.wreck(s, null, 0); }
  clear(s) { s.fly = null; s.trick = 0; for (const j of this.track.jumps) { const g = this.track.gap(j.s, s.dist); if (j.gap && g > -12 && g < j.gap + 12) s.dist += j.gap + 14 - g; } }

  // ---------------------------------------------------------------- boulders
  smash(q, s, far) { if (!this.rocks.includes(q)) return; const p = q.fall ? falling(q, this.time - q.n, this.track.scalar(this.track.w, q.s), {}) : null; this.remove(q.id); this.emit('smash', s, { q, x: p ? p.x : q.x, h: p ? p.h : q.r * 0.4 }); if (!far) this.tell({ k: 'rock', i: s.id, q: q.id }); }
  remove(id) { this.broken.add(id); this.rocks = this.rocks.filter(q => q.id !== id); }
  pack(q) { return [q.id, +q.s.toFixed(1), +q.x.toFixed(2), +q.r.toFixed(2), q.side, q.bomb ? 1 : 0, +q.n.toFixed(2)]; }
  loosen(v) {
    if (!Array.isArray(v) || v.length < 7 || !v.every(n => typeof n === 'number' && isFinite(n)) || this.broken.has(v[0]) || this.rocks.some(q => q.id === v[0]) || this.rocks.length > 400) return;
    const q = { id: v[0], s: this.track.wrap(v[1]), x: clamp(v[2], -20, 20), r: clamp(v[3], 1, 4), side: v[4] < 0 ? -1 : 1, bomb: !!v[5], n: v[6], fall: 1, solo: this.away }; this.rocks.push(q); this.emit('fall', this.me, { q });
  }
  // every few seconds something comes loose a little way ahead of somebody
  nature(dt) {
    if ((this.fallT -= dt) > 0) return; const t = this.track, L = t.length, many = t.def.rocks === undefined ? 1 : t.def.rocks; if (!many) { this.fallT = 60; return; } this.fallT = (2.6 + this.rnd() * 3.6) / Math.max(0.4, many);
    if (this.rocks.filter(q => q.fall).length > 13) return; const l = this.ships.filter(s => !s.finish && !s.out && !s.wreckT).flatMap(s => (s.bot ? [s] : [s, s, s, s])); if (!l.length) return;
    for (let k = 0; k < 8; k++) {
      const s = l[Math.floor(this.rnd() * l.length)], d = t.wrap(s.dist + Math.max(45, s.vs) * (2.7 + this.rnd() * 1.1)), w = t.scalar(t.w, d);
      if (d < 130 || d > L - 270 || Math.abs(t.scalar(t.k, d)) > 0.0055 || t.ext[0].cw[Math.floor(d / t.ds) % t.n] > 0.05 || t.ext[1].cw[Math.floor(d / t.ds) % t.n] > 0.05 || t.nearJump(d, 25, 120)) continue;
      if ([-24, 0, 24].some(o => t.scalar(t.tun, d + o) > 0) || this.rocks.some(q => Math.abs(t.gap(q.s, d)) < 24)) continue;
      const v = this.pack({ id: 1000 + this.pid * 1000 + this.fallN++, s: d, x: (this.rnd() * 2 - 1) * (w - 4), r: 2 + this.rnd() * 1.3, side: this.rnd() < 0.5 ? -1 : 1, bomb: t.def.theme === 'cinder' && this.rnd() < 0.6, n: this.time });
      this.loosen(v); this.tell({ k: 'fall', i: this.me ? this.me.id : 0, v: [v] }); return;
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
    for (const o of this.ships) { const g = o.dist - s.dist; if (o !== s && !o.wreckT && !o.finish && g > 6 && g < bd) { bd = g; best = o; } }
    return best;
  }

  use(s) {
    const it = s.item;
    if (!it || s.wreckT || s.finish || this.state !== 'race') return;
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
  absorb(s) {
    if (!s.item || s.wreckT || s.finish) return;
    s.item = null; s.energy = Math.min(100, s.energy + 18); this.emit('absorb', s);
  }

  hurt(s, d, by) {
    if (s.inv || s.shieldT || s.wreckT || s.finish) return false;
    s.energy -= d * (1.25 - 0.55 * s.team.shield) * (s.human ? 1 : 0.55);
    if (s.energy <= 0) this.wreck(s, by, 0);
    return true;
  }
  wreck(s, by, td) {
    s.energy = 0; s.wreckT = 2.4; s.item = null; s.boostT = 0; s.vs *= 0.7; s.vx *= 0.4; s.vh = 8; s.spin = 0; s.slamT = 0;
    if (td && by) this.credit(by);
    if (by && by !== s) by.kos = (by.kos || 0) + 1; this.emit('wreck', s, { by, td }); this.tell({ k: 'wreck', i: s.id, by: by ? by.id : -1, td });
  }
  // shoved into rock by a rival
  takedown(s) { if (s.inv || s.shieldT || s.wreckT || s.finish || !s.slamBy) return false; this.wreck(s, s.slamBy, 1); return true; }
  credit(by) { by.tds++; if (by.own && !by.wreckT && !by.finish) { by.energy = Math.min(100, by.energy + 25); by.boostT = Math.max(by.boostT, 1.1); } }
  strike(s, d, slow, by, kind, id) {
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
      if (m.own.own && m.t > 0) for (const q of this.rocks) if (!q.fall || this.time - q.n > LAND) { const g = t.gap(d0, q.s); if (g > 0 && g < m.dist - d0 + 1 && Math.abs(q.x - m.x) < q.r + 0.6) this.smash(q, m.own); } // blows a way through
      for (const o of this.ships) if (o.own && o !== m.own && !o.wreckT && m.t > 0 && o.dist > d0 - 3 && o.dist < m.dist + 3 && Math.abs(o.x - m.x) < 2.8) { this.strike(o, 26, 0.5, m.own, 'lance', m.id); m.t = 0; }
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
      const a = S[i], b = S[j]; if (a.wreckT || b.wreckT) continue;
      const g = b.dist - a.dist; if (Math.abs(g) > 7) continue;
      const dx = b.x - a.x; if (Math.abs(dx) > 3.4 || Math.abs(a.h - b.h + this.track.rise(a.dist) - this.track.rise(b.dist)) > 2.4) continue;
      const push = (3.4 - Math.abs(dx)) * 0.5, sg = dx >= 0 ? 1 : -1;
      const rel = (a.vx - b.vx) * sg, A = a.own, B = b.own;
      if (A) a.x -= push * sg * 0.6; if (B) b.x += push * sg * 0.6;
      if (rel > 0) { if (A) a.vx -= sg * rel * 0.8; if (B) b.vx += sg * rel * 0.8; }
      if (A) a.vx -= sg * 1.2; if (B) b.vx += sg * 1.2;
      // a proper shove: the harder-moving ship sends the other one sliding
      if (rel > 3 && !a.shove && !b.shove) {
        const va = a.vx * sg, vb = -b.vx * sg, [w, l, dir] = va >= vb ? [a, b, sg] : [b, a, -sg], brk = dir > 0 ? w.abR : w.abL; a.shove = b.shove = 0.4;
        if (l.own && !l.shieldT && !l.inv) { l.vx += dir * clamp(4 + rel * 0.75 + brk * 5, 0, 19); l.slid = 0.5; l.slamT = 1.7; l.slamBy = w; l.psi += dir * 0.05; }
        if (w.own) w.vx -= dir * rel * 0.25;
        this.emit('slam', l, { by: w, hit: rel });
      }
      if (Math.abs(g) > 4) { const [f, r] = g > 0 ? [b, a] : [a, b]; if (r.vs > f.vs) { const d = (r.vs - f.vs) * 0.4; if (r.own) r.vs -= d; if (f.own) f.vs += d * 0.8; } }
      if ((a.human || b.human) && rel > 2.5) this.emit('bump', a.human ? a : b, { side: a.human ? sg : -sg, hit: rel, other: a.human ? b : a });
    }
  }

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
