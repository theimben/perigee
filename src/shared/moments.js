import { SHOW, WIDE } from './rig.js'; import { CRAFT } from './garage.js';
// Moments: the best few seconds of a race, kept as where everything was rather than as a film. A sample of every ship goes into
// a fixed block of memory fifteen times a second, which costs next to nothing; the pictures are made afterwards by the game itself.
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), HZ = 15, KEEP = 14, MAXLEN = 8, MOST = 6, SPARE = 2.6, FULL = 12.6; // SPARE: seconds kept either side of what is shown, so that a moment can be made longer as well as shorter
export const FORMAT = 1;
const LIMIT = { crush: 2, td: 3, ko: 3, leap: 2, rim: 2, roll: 2, loop: 2 }; // no race wants four of the same
// what is noted of a ship: name, how finely, and whether to glide between samples. The two kinds of race differ only in where a ship is
const SAME = [['h', 100, 1], ['roll', 500, 1], ['pitch', 500, 1], ['steer', 100, 1], ['thrust', 50, 1], ['vs', 10, 1], ['wreckT', 50, 0], ['spin', 100, 1], ['tk', 500, 0], ['energy', 1, 0], ['trick', 1, 0], ['off', 1, 0], ['fl', 1, 0]];
const COLS = { race: [['dist', 100, 1], ['x', 100, 1], ['psi', 1000, 1], ...SAME], duel: [['p0', 1e5, 1], ['p1', 1e5, 1], ['p2', 1e5, 1], ['f0', 3000, 1], ['f1', 3000, 1], ['f2', 3000, 1], ...SAME] };
const flags = s => (s.boostT > 0 ? 1 : 0) | (s.shieldT > 0 ? 2 : 0) | (s.stun > 0 ? 4 : 0) | (s.cloakT > 0 ? 8 : 0) | (s.scrape > 0.6 ? 16 : 0) | (s.fly ? 32 : 0) | (s.sky ? 64 : 0) | (s.stormT > 0 ? 128 : 0) | (s.finish ? 256 : 0) | (s.big > 0 ? 512 : s.big < 0 ? 1024 : 0) | (s.flatT > 0 ? 2048 : 0) | (s.powT > 0 ? 4096 : 0);
const NOTED = { pitnear: 1, pitin: 1, pitout: 1, count: 1, go: 1, lap: 1, finish: 1, late: 1, seat: 1, scrape: 1, token: 1, echo: 1, hot: 1, respawn: 1, miss: 1, back: 0 }; // events that mean nothing without the race round them
const num = v => Math.round(v * 1000) / 1000;

// ---- what makes a moment. k is the kind, n how many or how long, s how good
export const TITLES = {
  td: n => ['', 'Takedown', 'Double takedown', 'Triple takedown', 'Rampage'][clamp(n, 1, 4)], ko: n => ['', 'Shot down', 'Double', 'Triple', 'Rampage', 'Unstoppable'][clamp(n, 1, 5)], air: n => `${(n / 10).toFixed(1)} seconds in the air`, leap: () => 'Huge leap',
  roll: n => ['', 'Barrel roll', 'Double roll', 'Triple roll', 'Quad roll'][clamp(n, 1, 4)], loop: n => ['', 'Loop the loop', 'Double trick', 'Triple trick', 'Quad trick'][clamp(n, 1, 4)], round: () => 'All the way round', warp: () => 'Through the black hole', jaws: () => 'Through the jaws', feet: () => 'Between giant feet', worm: () => 'Under the worm',
  cross: () => 'Just in time', bite: () => 'Past the jaws', wreck: () => 'Wiped out', fall: () => 'Long way down', photo: () => 'Photo finish', win: () => 'First across the line', rim: () => 'Over the top', core: () => 'Spat back out', over: () => 'Leapfrog', combo: n => `Trick combo, times ${clamp(n, 2, 4)}`, cork: n => ['', 'Corkscrew', 'Double corkscrew'][clamp(n, 1, 2)], spin: n => ['', 'Flat spin', 'Double spin'][clamp(n, 1, 2)], cobra: () => 'Cobra', edge: () => 'On a knife edge', swat: () => 'Swatted a missile', slip: () => 'Slipped in behind', squeeze: () => 'Squeezed by', stomp: () => 'Stomped', jackpot: () => 'Jackpot', crush: () => 'Flattened a rival',
};
export const titleOf = m => (TITLES[m.k] ? TITLES[m.k](m.n | 0) : 'A good one');
function rate(e, me, st, now, duel) {
  const mine = e.ship === me, by = e.by === me; if (e.type === 'wreck') {
    if (by && !mine) { st.run = now - st.at < (duel ? 7 : 9) ? st.run + 1 : 1; st.at = now; if (e.how === 'squash' && st.run === 1) return { k: 'stomp', n: 1, s: 70, o: e.ship.id }; return { k: duel ? 'ko' : 'td', n: st.run, s: 46 + 16 * Math.min(4, st.run) + (e.how ? 6 : 0) - (duel ? 14 : 0), o: e.ship.id }; } if (mine) return Math.abs(e.ship.off || 0) === 1 ? { k: 'fall', n: 1, s: 34 } : { k: 'wreck', n: 1, s: 30 }; return null; }
  if (!mine) return null; switch (e.type) {
    case 'land': if (e.rim) return e.air > 1.5 ? { k: 'rim', n: Math.round(e.air * 10), s: 30 + e.air * 4, back: e.air * 0.62 } : null; if (e.big) return { k: 'leap', n: 1, s: 44, back: (e.air || 2) * 0.55 }; return e.air > 1.7 ? { k: 'air', n: Math.round(e.air * 10), s: (duel ? 6 : 14) + e.air * 9, back: e.air * 0.55 } : null;
    case 'trick': return e.ground ? null : e.x > 1 ? { k: 'combo', n: e.x, s: 40 + 8 * e.n + 6 * e.x, back: 0.8 } : { k: { 2: 'loop', 3: 'cork', 4: 'spin', 5: 'cobra' }[(e.w || [])[0]] || ((e.w || [])[1] === 6 ? 'edge' : 'roll'), n: e.n, s: ((e.w || [1])[0] > 1 ? 24 : 14) + 13 * e.n + Math.min(12, (e.hold || 0) * 8), back: 0.6 }; case 'swat': return { k: 'swat', n: 1, s: 46 }; case 'slip': return { k: 'slip', n: 1, s: 40, back: 0.9 }; case 'squeeze': return { k: 'squeeze', n: 1, s: 34 }; case 'crush': return { k: 'crush', n: 1, s: 46 }; case 'round': return { k: 'round', n: 1, s: 40, back: 0.9 }; case 'warp': return { k: 'warp', n: 1, s: 48 }; case 'throat': return { k: 'jaws', n: 1, s: 32 };
    case 'under': return { k: e.g && e.g.type === 'worm' ? 'worm' : 'feet', n: 1, s: 38 }; case 'near': if (e.g && e.g.type === 'bite') return { k: 'bite', n: 1, s: 38 }; return e.g && e.g.type === 'cross' ? { k: 'cross', n: 1, s: 38 } : null; case 'scald': return { k: 'core', n: 1, s: 36 }; case 'over': return { k: 'over', n: 1, s: 22 }; case 'jackpot': return { k: 'jackpot', n: 1, s: 42 };
    case 'finish': return !duel && e.ship.rank === 1 && st.many ? { k: 'win', n: 1, s: 40 } : null; default: return null;
  }
}

// ---- keeping them. One of these follows a race from start to finish
export class Recorder {
  constructor(race, track, id) {
    this.race = race; this.track = track; this.id = id; this.duel = !!race.duel; this.cols = COLS[this.duel ? 'duel' : 'race']; this.S = race.ships.length; this.F = this.cols.length; this.N = HZ * KEEP; this.buf = new Float32Array(this.N * this.S * this.F); this.at = new Float32Array(this.N); this.w = new Array(this.N).fill(null);
    this.n = 0; this.next = 0; this.ev = []; this.wait = null; this.best = []; this.st = { run: 0, at: -99, many: race.ships.length > 1 }; this.ms = 0;
  }
  // after every step of the race, with what has just happened in it
  see() {
    const R = this.race; if (R.state !== 'race' || R.ships.length !== this.S) return; const t = R.time, ev = R.events; for (let i = 0; i < ev.length; i++) { const e = ev[i]; if (!NOTED[e.type] && (e.type !== 'gun' || e.ship === R.me || e.to === R.me)) this.note(e, t); const m = rate(e, R.me, this.st, t, this.duel); if (m) this.mark(m, t); }
    if (t >= this.next) { this.next = t + 1 / HZ - 0.002; this.sample(t); } while (this.ev.length && (this.ev[0].t < t - KEEP + 0.5 || this.ev.length > 520)) this.ev.shift(); if (this.wait && t > this.wait.t1 + this.spare(this.wait)) this.cut();
  }
  spare(w) { return Math.max(0, Math.min(SPARE, (FULL - (w.t1 - w.t0)) / 2)); }
  sample(t) {
    if (this.n && t <= this.at[(this.n - 1) % this.N]) return;
    const i = this.n++ % this.N, R = this.race, F = this.F; this.at[i] = t; let o = i * this.S * F; for (const s of R.ships) { if (this.duel) { this.buf[o] = s.p[0]; this.buf[o + 1] = s.p[1]; this.buf[o + 2] = s.p[2]; this.buf[o + 3] = s.f[0]; this.buf[o + 4] = s.f[1]; this.buf[o + 5] = s.f[2]; } else { this.buf[o] = s.dist; this.buf[o + 1] = s.x; this.buf[o + 2] = s.psi; }
      let j = o + (this.duel ? 6 : 3); this.buf[j++] = this.duel ? s.h : s.h + this.track.rise(s.dist); this.buf[j++] = s.roll; this.buf[j++] = s.pitch; this.buf[j++] = s.steer; this.buf[j++] = s.thrust; this.buf[j++] = s.vs; this.buf[j++] = s.wreckT || 0; this.buf[j++] = (s.spin || 0) % 628; this.buf[j++] = s.tk || 0; this.buf[j++] = s.energy; this.buf[j++] = s.trick || 0; this.buf[j++] = s.off || 0; this.buf[j] = flags(s); o += F; }
    this.w[i] = this.loose();
  }
  // whatever is flying about that isn't a ship
  loose() {
    const R = this.race, r = (l, f, n) => l.slice(0, n).map(q => f(q).map(num)); if (!this.duel) return R.missiles.length || R.mines.length || R.waves.length ? { m: r(R.missiles, q => [this.track.wrap(q.dist), q.x, q.h, q.v || 0], 8), n: r(R.mines, q => [this.track.wrap(q.dist), q.x, q.ph || 0, Math.max(0, q.arm || 0)], 10), v: r(R.waves, q => [this.track.wrap(q.dist), q.t, q.v || 0], 3) } : null;
    const at = q => q.p.map(v => v), on = R.shots.length || R.laid.length || R.fires.length || R.wells.length || R.drops.length; return on ? { s: R.shots.slice(0, 16).map(q => [q.k, q.small ? 1 : q.big ? 2 : 0, ...[...q.p, ...(q.f || [0, 0, 0]), q.h || 1, q.v || 0].map(num)]), l: r(R.laid, q => [...at(q), Math.max(0, q.arm || 0)], 10), f: r(R.fires, q => [...at(q), q.t, q.T], 12), w: r(R.wells, q => [...at(q), q.t, q.T], 3), d: r(R.drops, q => [...at(q), q.t, q.T], 12) } : null;
  }
  note(e, t) {
    const S = this.race.ships, o = { t, y: e.type, i: S.indexOf(e.ship) }, val = (v, d) => { if (typeof v === 'number') return isFinite(v) ? num(v) : 0; if (typeof v === 'string') return v.slice(0, 24); if (typeof v === 'boolean' || v == null) return v ? 1 : 0; const i = S.indexOf(v); if (i >= 0) return { $: i }; if (Array.isArray(v)) return v.slice(0, 12).map(q => val(q, d + 1)); if (d > 1) return 0; const r = {}; for (const k in v) if (typeof v[k] !== 'function') { const q = v[k]; if (q && typeof q === 'object' && !Array.isArray(q) && S.indexOf(q) < 0) continue; r[k] = val(q, d + 1); } return r; };
    for (const k in e) if (k !== 'type' && k !== 'ship') o[k] = val(e[k], 0); this.ev.push(o);
  }
  // something good has happened. Good things close together are one moment, named after the best of them
  mark(m, t) {
    const hit = t - (m.back || 0), t1 = t + (m.k === 'win' ? 2.4 : 2.1); if (this.wait && t > this.wait.t1) this.cut(); const w = this.wait; if (!w) { this.wait = { ...m, hit, t0: hit - 2.4, t1, s: m.s }; return; }
    const more = m.k === w.k ? 0.55 : 0.4; if (m.s > w.s || (m.k === w.k && m.n > w.n)) Object.assign(w, { ...m, s: Math.max(m.s, w.s) + more * Math.min(m.s, w.s), hit, back: 0 }); else w.s += more * m.s; w.t1 = Math.min(w.t0 + MAXLEN, Math.max(w.t1, t1));
  }
  cut() {
    const w = this.wait, sp = w ? this.spare(w) : 0; this.wait = null; if (!w || this.n < 20 || (this.best.length >= MOST && w.s <= this.best[this.best.length - 1].s)) return;
    const n0 = Math.max(0, this.n - this.N), idx = []; for (let k = n0; k < this.n; k++) { const i = k % this.N; if (this.at[i] >= w.t0 - sp - 0.05 && this.at[i] <= w.t1 + sp + 0.1) idx.push(i); } if (idx.length < 15) return;
    const step = this.S * this.F, d = new Float32Array(idx.length * step); idx.forEach((i, k) => d.set(this.buf.subarray(i * step, (i + 1) * step), k * step)); const a = this.at[idx[0]], b = this.at[idx[idx.length - 1]], R = this.race;
    this.best.push({ k: w.k, n: w.n, s: Math.round(w.s), o: w.o === undefined ? -1 : w.o, hit: w.hit, cut: [w.t0, w.t1].map(num), t0: a, t1: b, at: idx.map(i => this.at[i]), w: idx.map(i => this.w[i]), d, ev: this.ev.filter(e => e.t >= a && e.t <= b), rocks: this.duel ? null : { b: [...R.broken].filter(id => !this.ev.some(e => e.y === 'smash' && e.q && e.q.id === id && e.t >= a)).slice(0, 200), g: R.movers.filter(q => q.gone > a && !this.ev.some(e => e.y === 'smash' && e.q && e.q.id === q.id && e.t >= a)).slice(0, 80).map(q => [q.id, num(q.gone)]), f: R.rocks.filter(q => q.fall).slice(0, 12).map(q => R.pack(q)) }, off: this.duel ? [R.pads, R.fix, R.high].map(l => l.map(q => [num(q.off || 0), q.kind || ''])) : null });
    this.best.sort((x, y) => y.s - x.s); const had = {}; this.best = this.best.filter(m => (had[m.k] = (had[m.k] || 0) + 1) <= (LIMIT[m.k] || 1)); if (this.best.length > MOST) this.best.length = MOST;
  }
  // the race is over: the best of what it left, fullest first, ready to be put away
  done() { if (this.wait) this.cut(); const l = this.best.filter(m => m.s >= 26); this.best = []; return l.slice(0, 4).map(m => pack(m, this)); }
}

// ---- the file: a heading, then every column of numbers as the changes from one sample to the next
const teamOf = s => { const t = s.team; return t.custom || t.craft ? t.code || '' : ''; };
function pack(m, rec) {
  const R = rec.race, head = { v: FORMAT, y: rec.duel ? 'duel' : 'race', tr: rec.id, len: Math.round(rec.track.length), cls: R.clsIndex, k: m.k, n: m.n, o: m.o, hit: num(m.hit), cut: m.cut, at: m.at.map(num), me: R.ships.indexOf(R.me), lm: R.limit || 0, ships: R.ships.map(s => ({ c: teamOf(s), t: s.teamIndex, u: (s.up || []).slice(0, 7).map(v => v | 0), g: s.gun || 0, h: s.hand || 0 })), ev: m.ev.map(e => ({ ...e, t: num(e.t) })), w: m.w, rk: m.rocks, off: m.off };
  const N = m.at.length, S = rec.S, F = rec.F, out = [], put = v => { let z = v < 0 ? -v * 2 - 1 : v * 2; while (z > 127) { out.push((z % 128) | 128); z = Math.floor(z / 128); } out.push(z); };
  for (let s = 0; s < S; s++) for (let f = 0; f < F; f++) { let was = 0; const k = rec.cols[f][1]; for (let i = 0; i < N; i++) { const v = Math.round((m.d[(i * S + s) * F + f] || 0) * k); put(v - was); was = v; } }
  const h = new TextEncoder().encode(JSON.stringify(head)), b = new Uint8Array(4 + h.length + out.length); new DataView(b.buffer).setUint32(0, h.length, true); b.set(h, 4); b.set(out, 4 + h.length); return { k: m.k, n: m.n, s: m.s, tr: rec.id, cls: R.clsIndex, raw: b };
}
const text = b => { let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(s); }, bytes = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
const bytes0 = l => { let n = 0; for (const c of l) n += c.length; const o = new Uint8Array(n); n = 0; for (const c of l) { o.set(c, n); n += c.length; } return o; };
// nothing honest unpacks to more than a few hundred kilobytes, so stop there
const through = async (b, S) => { const r = new Blob([b]).stream().pipeThrough(S).getReader(), l = []; let n = 0; for (;;) { const { done, value } = await r.read(); if (done) return bytes0(l); n += value.length; if (n > 2e6) { r.cancel().catch(() => {}); throw new Error('This moment is damaged.'); } l.push(value); } };
export async function squeeze(raw) { if (typeof CompressionStream === 'undefined') return 'r' + text(raw); return 'z' + text(await through(raw, new CompressionStream('deflate'))); }
export async function open(t) {
  if (typeof t !== 'string' || t.length > 160000) throw new Error('This moment is damaged.'); let b = bytes(t.slice(1)); if (t[0] === 'z') { if (typeof DecompressionStream === 'undefined') throw new Error('This browser is too old to play moments.'); b = await through(b, new DecompressionStream('deflate')); }
  return new Reel(b);
}

// the same file with a new beginning and end written into its heading
export async function retrim(t, cut) {
  const r = await open(t); if (!Array.isArray(cut) || cut.length !== 2 || !cut.every(v => typeof v === 'number' && isFinite(v))) throw new Error('This moment is damaged.'); r.trim(...cut); let b = bytes(t.slice(1)); if (t[0] === 'z') b = await through(b, new DecompressionStream('deflate'));
  const n = new DataView(b.buffer, b.byteOffset).getUint32(0, true), h = new TextEncoder().encode(JSON.stringify({ ...r.head, cut: [num(r.t0), num(r.t1)] })), o = new Uint8Array(4 + h.length + b.length - 4 - n); new DataView(o.buffer).setUint32(0, h.length, true); o.set(h, 4); o.set(b.subarray(4 + n), 4 + h.length); return squeeze(o);
}

// ---- playing one back
const ok = v => typeof v === 'number' && isFinite(v);
export class Reel {
  constructor(b) {
    const bad = () => { throw new Error('This moment is damaged.'); }, n = new DataView(b.buffer, b.byteOffset).getUint32(0, true); if (n > b.length - 4 || n < 20) bad(); const h = this.head = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + n))); if (h.v !== FORMAT) throw new Error('This moment needs a newer version of Perigee.');
    const N = h.at && h.at.length, S = h.ships && h.ships.length; if (!COLS[h.y] || !(N > 4 && N < 200) || !(S > 0 && S <= 8) || !h.at.every(ok) || h.at.some((v, i) => i && !(v > h.at[i - 1])) || !ok(h.hit) || !(h.me >= 0 && h.me < S) || typeof h.tr !== 'string' || !Array.isArray(h.ev) || !Array.isArray(h.w)) bad();
    this.duel = h.y === 'duel'; this.cols = COLS[h.y]; const F = this.F = this.cols.length; this.S = S; this.N = N; this.d = new Float32Array(N * S * F); let p = 4 + n; const get = () => { let v = 0, m = 1, c; do { if (p >= b.length) bad(); c = b[p++]; v += (c & 127) * m; m *= 128; } while (c & 128); return v % 2 ? -(v + 1) / 2 : v / 2; };
    for (let s = 0; s < S; s++) for (let f = 0; f < F; f++) { let was = 0; for (let i = 0; i < N; i++) { was += get(); const v = was / this.cols[f][1]; if (!isFinite(v) || Math.abs(v) > 1e6) bad(); this.d[(i * S + s) * F + f] = v; } }
    this.lo = this.t0 = h.at[0]; this.hi = this.t1 = h.at[N - 1]; this.hit = clamp(h.hit, this.t0, this.t1); if (Array.isArray(h.cut) && h.cut.length === 2 && h.cut.every(ok)) this.trim(...h.cut); this.ev = h.ev.filter(e => e && ok(e.t) && typeof e.y === 'string' && e.i >= 0 && e.i < S).sort((a, c) => a.t - c.t);
  }
  // show only this much of it. What it is about always stays in
  trim(a, b) { this.t0 = clamp(a, this.lo, Math.max(this.lo, this.hit - 0.3)); this.t1 = clamp(b, Math.min(this.hi, this.hit + 0.5), this.hi); return this; }
  // the race it came from, set up as it was, for the ships to be put into
  roster() { return this.head.ships.map((s, i) => ({ pid: i === this.head.me ? 1 : 0, name: i === this.head.me ? 'You' : '', team: clamp(s.t | 0, 0, 3), ship: String(s.c || ''), up: (s.u || []).map(v => clamp(v | 0, 0, 9)).join('') })); }
  fit(race, shipTeam) { this.head.ships.forEach((q, i) => { const s = race.ships[i], t = q.c && shipTeam(String(q.c)); s.team = t || CRAFT[clamp(q.t | 0, 0, 3)]; if (Array.isArray(q.u) && q.u.length >= 6) s.up = q.u.map(v => clamp(v | 0, 0, 9)); s.gun = clamp(q.g | 0, 0, 4); s.hand = clamp(q.h | 0, 0, 6); s.human = i === this.head.me; s.own = true; s.stun = s.inv = 0; }); race.state = 'race'; race.count = 0; if (this.duel) race.limit = this.head.lm || 180; this.rewind(race); }
  // back to how the world stood before it began
  rewind(race) {
    this.e = 0; this.k = 0; race.time = this.t0; race.events.length = 0; race.missiles = []; race.mines = []; race.waves = []; const h = this.head; if (this.duel) { race.shots = []; race.laid = []; race.fires = []; race.wells = []; race.drops = []; race.blasts = []; (h.off || []).slice(0, 3).forEach((l, i) => { const to = [race.pads, race.fix, race.high][i]; if (Array.isArray(l)) l.forEach((v, j) => { if (to[j] && Array.isArray(v)) { to[j].off = +v[0] || 0; to[j].pop = 1; if (v[1] && to[j].kind) to[j].kind = String(v[1]); } }); }); return; }
    const r = h.rk || {}, gone = new Set(Array.isArray(r.b) ? r.b : []); race.broken = new Set(gone); race.rocks = race.track.rocks.filter(q => !gone.has(q.id)); const g = new Map(Array.isArray(r.g) ? r.g : []); for (const q of race.movers) q.gone = g.get(q.id) || 0; this.falls = (Array.isArray(r.f) ? r.f : []).filter(v => Array.isArray(v) && v.length >= 7 && v.every(ok));
  }
  // put everything where it was at time t, and give back what happened since the last time asked
  apply(race, t) {
    const { at } = this.head, N = this.N, S = this.S, F = this.F, d = this.d; t = clamp(t, this.t0, this.t1); race.time = t; if (race.track) race.track.now = t; while (this.k < N - 2 && at[this.k + 1] <= t) this.k++; while (this.k > 0 && at[this.k] > t) this.k--; const i = this.k, a = clamp((t - at[i]) / (at[i + 1] - at[i]), 0, 1), i0 = Math.max(0, i - 1), i3 = Math.min(N - 1, i + 2);
    for (let s = 0; s < S; s++) {
      const q = race.ships[s], o = {}; let far = 0; if (this.duel) { const g = (m, n) => Math.hypot(d[(m * S + s) * F] - d[(n * S + s) * F], d[(m * S + s) * F + 1] - d[(n * S + s) * F + 1], d[(m * S + s) * F + 2] - d[(n * S + s) * F + 2]) > 0.22; far = g(i, i + 1) ? 2 : g(i0, i) || g(i + 1, i3) ? 1 : 0; } for (let f = 0; f < F; f++) { const [name, , glide] = this.cols[f], v1 = d[(i * S + s) * F + f], v2 = d[((i + 1) * S + s) * F + f]; let v = a < 0.5 ? v1 : v2; if (glide) { const v0 = d[(i0 * S + s) * F + f], v3 = d[(i3 * S + s) * F + f], j = name === 'dist' ? 45 : name === 'x' || name === 'h' ? 14 : 1e9; if (far > 1 || Math.abs(v2 - v1) > j) v = a < 0.5 ? v1 : v2; else if (far || Math.abs(v1 - v0) > j || Math.abs(v3 - v2) > j || (name === 'spin' && v2 < v1)) v = v1 + (v2 - v1) * a; else v = v1 + 0.5 * a * (v2 - v0 + a * (2 * v0 - 5 * v1 + 4 * v2 - v3 + a * (3 * (v1 - v2) + v3 - v0))); } else if (name === 'tk') v = v2 >= v1 ? v1 + (v2 - v1) * a : v1; o[name] = v; }
      const fl = o.fl | 0; q.roll = o.roll; q.pitch = o.pitch; q.steer = clamp(o.steer, -1, 1); q.thrust = clamp(o.thrust, 0, 1); q.vs = o.vs; q.wreckT = Math.max(0, o.wreckT); q.spin = o.spin; q.tk = clamp(o.tk, 0, 1); q.energy = o.energy; q.trick = o.trick | 0; q.off = o.off; q.boostT = fl & 1 ? 0.3 : 0; q.shieldT = fl & 2 ? 2 : 0; q.stun = fl & 4 ? 0.3 : 0; q.cloakT = fl & 8 ? 0.3 : 0; q.scrape = fl & 16 ? 1 : 0; q.fly = fl & 32 ? q.fly || {} : null; q.sky = fl & 64 ? q.sky || {} : null; q.stormT = fl & 128 ? 1 : 0; q.flatT = fl & 2048 ? 1 : 0; q.powT = fl & 4096 ? 0.3 : 0; if (race.track.sizes && race.track.sizes.length) { q.big = fl & 512 ? 1 : fl & 1024 ? -1 : 0; q.sz = (q.sz || 1) + ((q.wreckT > 0 ? 1 : q.big > 0 ? 1.85 : q.big < 0 ? 0.5 : 1) - (q.sz || 1)) * 0.12; } q.finish = 0; q.inv = 0; q.abL = q.trick === -1 ? 1 : 0; q.abR = q.trick === 1 ? 1 : 0;
      if (this.duel) { const l = Math.hypot(o.p0, o.p1, o.p2) || 1, p = [o.p0 / l, o.p1 / l, o.p2 / l], k = o.f0 * p[0] + o.f1 * p[1] + o.f2 * p[2], g = [o.f0 - p[0] * k, o.f1 - p[1] * k, o.f2 - p[2] * k], m = Math.hypot(...g) || 1; q.p = p; q.f = g.map(v => v / m); q.h = o.h; race.track.place(q); } else { q.dist = o.dist; q.x = o.x; q.psi = o.psi; q.y = o.h; q.h = Math.max(q.off ? -60 : 0.4, o.h - race.track.rise(o.dist)); }
    }
    this.loose(race, i, a); const out = []; while (this.e < this.ev.length && this.ev[this.e].t <= t) { const e = this.give(race, this.ev[this.e++]); if (e) out.push(e); } if (this.duel) for (const l of [race.pads, race.fix, race.high]) for (const q of l) if (q.off > 0) q.off = Math.max(0, q.off - Math.max(0, t - (this.last || t))); this.last = t; return out;
  }
  give(race, r) {
    const S = race.ships, val = v => (Array.isArray(v) ? v.map(val) : v && typeof v === 'object' ? ('$' in v ? S[v.$] || S[0] : Object.fromEntries(Object.entries(v).map(([k, q]) => [k, val(q)]))) : v), e = { type: r.y, ship: S[r.i] }; for (const k in r) if (!['t', 'y', 'i', 'type', 'ship'].includes(k)) e[k] = val(r[k]);
    if (r.y === 'smash' && e.q) { const id = e.q.id, m = race.movers.find(q => q.id === id && e.q.mv); if (m) m.gone = race.time + (m.kind === 'car' ? 9 : 14); else { race.broken.add(id); race.rocks = race.rocks.filter(q => q.id !== id); } } if (r.y === 'pickup' && this.duel && e.q && e.q.p) { const near = [...race.pads, ...race.high].find(q => Math.hypot(q.p[0] - e.q.p[0], q.p[1] - e.q.p[1], q.p[2] - e.q.p[2]) < 0.02); if (near) near.off = 9; } return e;
  }
  loose(race, i, a) {
    const A = this.head.w[i], B = this.head.w[i + 1], mix = (k, n) => { const x = (A && A[k]) || [], y = (B && B[k]) || []; return x.slice(0, n).map((q, j) => { const r = y[j]; return r && r.length === q.length ? q.map((v, z) => (ok(v) && ok(r[z]) && Math.abs(r[z] - v) < 60 ? v + (r[z] - v) * a : v)) : q; }); };
    if (!this.duel) { race.missiles = mix('m', 8).map(q => ({ dist: q[0], x: q[1], h: q[2], v: q[3] })); race.mines = mix('n', 10).map(q => ({ dist: q[0], x: q[1], ph: q[2], arm: q[3] })); race.waves = mix('v', 3).map(q => ({ dist: q[0], t: q[1], v: q[2] || 0 })); while (this.falls && this.falls.length && this.falls[0][6] <= race.time) { const v = this.falls.shift(); if (!race.broken.has(v[0]) && !race.rocks.some(q => q.id === v[0])) race.rocks.push({ id: v[0], s: v[1], x: clamp(v[2], -20, 20), r: clamp(v[3], 1, 4), side: v[4] < 0 ? -1 : 1, bomb: v[5] === 1, bolt: v[5] === 2, n: v[6], fall: 1, k: 1 }); } return; }
    const u = p => { const l = Math.hypot(p[0], p[1], p[2]) || 1; return [p[0] / l, p[1] / l, p[2] / l]; }; race.shots = mix('s', 16).map(q => ({ k: String(q[0]), small: q[1] === 1, big: q[1] === 2, p: u(q.slice(2, 5)), f: u(q.slice(5, 8)), h: q[8], v: q[9] })); race.laid = mix('l', 10).map(q => ({ p: u(q), arm: q[3] })); const go = k => mix(k, 12).map(q => ({ p: u(q), t: q[3], T: q[4] || 1 })); race.fires = go('f'); race.wells = go('w').slice(0, 3); race.drops = go('d');
  }
  // how fast to run the clock: quick, slow through the best of it, then quick again
  pace(t) { const d = t - this.hit, k = this.head.k, slow = ['td', 'stomp', 'ko', 'wreck', 'win', 'photo', 'cross', 'feet', 'jaws', 'bite'].includes(k) ? 0.3 : 0.5, a = -0.32, b = ['air', 'leap', 'rim', 'loop', 'roll', 'cork', 'spin', 'cobra', 'edge', 'combo', 'round'].includes(k) ? 0.75 : 0.55, S = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }; return 1 - (1 - slow) * S((d - a + 0.25) / 0.25) * (1 - S((d - b) / 0.4)); }
}

// ---- where to watch from. Each gives a place, somewhere to look and how wide, in the ship's own terms: along the road, across it and up
export const VIEWS = ['Director', 'Behind', 'In front', 'Alongside', 'By the track', 'Circling', 'From above'];
export function plan(reel) { // the director's cut: which view, and from when, counted from the moment itself
  const k = reel.head.k, a = reel.t0 - reel.hit, b = reel.t1 - reel.hit; const P = { stomp: [[a, 1], [-0.9, 4], [-0.15, 5], [0.9, 1]], td: [[a, 1], [-1.15, 2], [-0.2, 5], [1.0, 4]], ko: [[a, 1], [-0.35, 7], [0.95, 1]], wreck: [[a, 1], [-0.9, 2], [-0.15, 5]], fall: [[a, 1], [-0.7, 3], [0.1, 6]], leap: [[a, 1], [-0.75, 4], [0.45, 2]], air: [[a, 1], [-0.6, 3], [0.55, 1]], rim: [[a, 1], [-0.5, 5], [0.9, 1]], roll: [[a, 1], [-0.5, 2], [0.7, 1]], loop: [[a, 1], [-0.6, 3], [0.7, 1]], round: [[a, 1], [-0.5, 5], [0.8, 1]], warp: [[a, 1], [0.35, 2]], feet: [[a, 1], [-0.7, 2], [0.5, 1]], worm: [[a, 1], [-0.7, 4], [0.5, 1]], jaws: [[a, 1], [-0.6, 2], [0.5, 1]], cross: [[a, 1], [-0.7, 4], [0.7, 1]], win: [[a, 1], [-0.8, 4], [0.8, 5]], photo: [[a, 1], [-0.8, 4], [0.8, 5]], core: [[a, 1], [-0.1, 5], [1, 1]], over: [[a, 1], [-0.5, 3], [0.6, 1]], jackpot: [[a, 1], [-0.4, 5]] }[k] || [[a, 1], [-0.5, 3], [0.6, 1]];
  return P.filter(q => q[0] < b - 0.25);
}
export class Eye {
  constructor(track, duel) { this.T = track; this.duel = duel; this.was = -1; }
  reset() { this.was = -1; }
  // v: the view. s: whose. o: the other ship in it, if there is one. d: seconds since the moment. Fills out: at, to, up, fov
  look(v, s, o, d, dt, V3, out) {
    const T = this.T, fresh = v !== this.was; if (fresh) { this.was = v; this.t = 0; this.hold = null; this.side = this.duel ? 1 : (() => { const [lo, hi] = T.bounds(s.dist, s.x); return s.x - lo > hi - s.x ? -1 : 1; })(); } else this.t += dt; const t = this.t; let foc = v === 5 && o ? o : s; if (v === 7) foc = o || s;
    const F = this.duel ? T.way(foc) : T.frameX(foc.dist, foc.x), f = new V3(...F.t), u = new V3(...F.u), r = new V3(...F.r), Y = this.duel ? foc.h : foc.y === undefined ? foc.h : foc.y, here = this.duel ? T.at(foc.p, foc.h, new V3()) : foc.off || foc.sky ? T.point(foc.dist, foc.x, foc.h, new V3()) : T.high(foc.dist, foc.x, Y, new V3());
    // a place given along, across and up from the ship. On a track it follows the road round, and stays off the walls and the ground
    const by = (a, x, h, low = 1.2) => { if (this.duel) return here.clone().addScaledVector(f, a).addScaledVector(r, x).addScaledVector(u, Math.max(h, low - foc.h)); const at = foc.dist + a, [lo, hi] = T.bounds(at, foc.x), X = clamp(foc.x + x, lo + 1.1, hi - 1.1); let g = -99; for (const z of [0, 0.35, 0.7]) g = Math.max(g, T.rise(at - a * z)); return T.high(at, X, Math.max(Y + h, g + low, T.rise(at) + low), new V3()); };
    let p, q, fov = WIDE; const sd = this.side;
    if (v === 2) { p = by(13 - Math.min(5, t * 3), sd * (4.5 - t * 1.2), 0.5 + t * 0.5); q = by(-3, 0, 0.4); fov = SHOW; }
    else if (v === 3) { p = by(2.5 + t * 1.6, sd * -9.5, 1 + t * 0.4); q = by(0.8, 0, 0.3); fov = SHOW; }
    else if (v === 4) { if (!this.hold) { const lead = clamp(foc.vs * 0.42, 14, 46); this.hold = this.duel ? here.clone().addScaledVector(f, lead).addScaledVector(r, sd * 9).addScaledVector(u, 3 - foc.h * 0.5) : by(lead, sd * 12, Math.min(1.2, 3.2 - Y), 1.6); } p = this.hold.clone(); q = here.clone().addScaledVector(u, 0.4); fov = clamp(2 * Math.atan(9 / Math.max(6, p.distanceTo(q))) * 57.3, 26, 74); }
    else if (v === 5 || v === 7) { const w = 0.7 + t * 0.95, D = v === 7 ? 17 : 11.5 + t * 1.2; p = by(Math.cos(w) * D, sd * Math.sin(w) * D, 2.2 + t * 0.7); q = here.clone().addScaledVector(u, 0.3); fov = v === 7 ? WIDE : SHOW; }
    else if (v === 6) { p = by(-9, 0, 17 + t * 2); q = by(9, 0, 0); fov = WIDE; }
    else { const z = clamp(foc.vs / 100, 0, 1.4); p = by(-(8.8 + z * 2.2), 0, 3.1, 1.6); q = by(15, 0, 0.6, 0.4); fov = 60 + z * 13; if (!this.soft || fresh) this.soft = { p: p.clone(), y: 0 }; }
    out.at.copy(p); out.to.copy(q); out.up.copy(u); out.fov = fov; return out;
  }
}
