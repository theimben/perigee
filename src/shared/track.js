// Circuits are authored as a list of segments, then a small solver nudges the
// straights so the end of the lap meets the start exactly.
// splits: on a bend, a second lane peels off to the inside, so it really is shorter.
// L length (m), y yaw (deg, + = right), p pitch target (deg), b bank target (deg),
// w half width, tun = tunnel.

const D = Math.PI / 180;

// jumps: at = metres into the segment. See buildJumps for the three kinds
export const CIRCUITS = [
  { id: 'canyon', theme: 'rust', name: 'Rust Canyon', place: 'Red desert world, late afternoon', laps: 3, lift: 2, pit: [-250, -104], splits: [{ seg: 1, elev: 5 }, { seg: 5, elev: 9, tun: 1 }],
    jumps: [{ seg: 2, at: 345, type: 'drop' }, { seg: 6, at: 235, type: 'gap' }, { seg: 8, at: 120, type: 'hop' }, { seg: 10, at: 130, type: 'gap' }],
    segs: [
      {L:528.2,w:15},
      {L:461,y:100,b:10,p:2,w:14},
      {L:562.4,p:9.68,b:0},
      {L:213,y:-53,b:-14,p:0},
      {L:270.2,b:0,tun:1,w:12},
      {L:697,y:175,b:12,p:-4,w:14},
      {L:607.5,p:-6,b:0,w:16},
      {L:312,y:-48,b:-15,p:3,w:11.5},
      {L:245,b:0},
      {L:520,y:94,b:15,p:0,w:16},
      {L:408.7,p:-3,b:0},
      {L:516,y:92,b:16,p:0,w:13},
      {L:346.2,b:0,w:15},
    ] },
  { id: 'rift', theme: 'cinder', name: 'Cinder Rift', place: 'Volcanic moon, lava below', laps: 3, lift: 2, pit: [-250, -104], splits: [{ seg: 1, elev: 6 }, { seg: 5, elev: -6, tun: 1 }],
    jumps: [{ seg: 2, at: 230, type: 'gap' }, { seg: 0, at: 280, type: 'hop' }, { seg: 8, at: 110, type: 'gap' }, { seg: 10, at: 110, type: 'gap' }, { seg: 10, at: 380, type: 'gap' }],
    segs: [
      {L:672.8,w:14},
      {L:435,y:-109,b:-10},
      {L:421.5,p:-12.53,b:0},
      {L:338,y:66,b:14,p:0,w:11.5},
      {L:217.3,b:0,w:14},
      {L:664,y:-168,b:-12,p:4},
      {L:381.9,b:0,tun:1,w:12},
      {L:273,y:43,b:14,p:7,w:14},
      {L:341.1,p:-6,b:0},
      {L:657,y:-98,b:-16,p:0,w:16},
      {L:627.1,b:0,p:4},
      {L:464,y:-94,b:-15,p:0,w:13},
      {L:371.8,b:0,w:14},
    ] },
  { id: 'gorge', theme: 'glass', name: 'Glass Gorge', place: 'Frozen moon of a ringed giant', laps: 3, lift: 2, pit: [-250, -104], splits: [{ seg: 1, elev: 7, tun: 1 }, { seg: 7, elev: 6 }],
    jumps: [{ seg: 2, at: 230, type: 'gap' }, { seg: 4, at: 230, type: 'drop' }, { seg: 8, at: 220, type: 'hop' }, { seg: 10, at: 110, type: 'gap' }, { seg: 10, at: 390, type: 'hop' }],
    segs: [
      {L:481.2,w:15},
      {L:562,y:140,b:12,p:3,w:14},
      {L:423,b:0,p:-5.01},
      {L:321,y:-75,b:-14,p:-6,w:12},
      {L:384.8,b:0,p:0,w:15},
      {L:401,y:100,b:14},
      {L:456.3,b:0,tun:1,w:12},
      {L:602,y:150,b:10,p:-5,w:14},
      {L:390.6,b:0,p:0},
      {L:332,y:-84,b:-15,p:5,w:11.5},
      {L:561.5,b:0,w:16},
      {L:538,y:129,b:16,p:0,w:14},
      {L:277.2,b:0,w:15},
    ] },
];
// the first layouts, before 3.7. Laps set on them are kept, and their names still work in links and settings
export const RETIRED = { rust: { now: 'canyon', name: 'Rust Canyon (first layout)', len: 4420 }, cinder: { now: 'rift', name: 'Cinder Rift (first layout)', len: 4577 }, glass: { now: 'gorge', name: 'Glass Gorge (first layout)', len: 5244 } };

export const JUMPS = ['gap', 'drop', 'hop'];

const ease = (t, r = 0.3) => {
  const c = 1 / (1 - r);
  if (t < r) return (c * t * t) / (2 * r);
  if (t > 1 - r) return 1 - (c * (1 - t) * (1 - t)) / (2 * r);
  return c * (t - r / 2);
};
const ss = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); };

const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const rot = (v, k, a) => {
  const c = Math.cos(a), s = Math.sin(a), x = cross(k, v), d = dot(k, v) * (1 - c);
  return [0, 1, 2].map(i => v[i] * c + x[i] * s + k[i] * d);
};

function integrate(segs) {
  const out = [];
  let pos = [0, 0, 0], yaw = 0, pitch = 0, bank = 0, off = 0, w = segs[0].w || 13, len = 0;
  for (const g of segs) {
    const n = Math.max(4, Math.round(g.L / 2)), h = g.L / n;
    const y1 = yaw + (g.y || 0) * D, p1 = g.p === undefined ? pitch : g.p * D;
    const b1 = g.cork ? bank : g.b === undefined ? bank : g.b * D, w1 = g.w || w;
    const frame = t => {
      const e = ease(t), Y = yaw + (y1 - yaw) * e, P = pitch + (p1 - pitch) * ss(0, 1, t);
      let T = [Math.sin(Y) * Math.cos(P), Math.sin(P), -Math.cos(Y) * Math.cos(P)];
      let B = [Math.cos(Y), 0, Math.sin(Y)];
      let N = cross(B, T);
      if (g.loop) {
        const a = g.loop * D, k = norm([0, 1, 2].map(i => B[i] * Math.cos(a) + T[i] * Math.sin(a)));
        const an = Math.PI * 2 * ease(t, 0.35);
        T = rot(T, k, an); N = rot(N, k, an);
      }
      const bk = off + (g.cork ? bank + g.cork * D * ss(0, 1, t) : bank + (b1 - bank) * ss(0, 0.5, t));
      return { T, N: rot(N, T, bk) };
    };
    for (let i = 0; i < n; i++) {
      const f = frame(i / n), m = frame((i + 0.5) / n);
      out.push({ p: pos, T: f.T, N: f.N, s: len, w: w + (w1 - w) * ss(0, 1, i / n), tun: g.tun ? 1 : 0, loop: g.loop ? 1 : 0, cork: g.cork ? 1 : 0 });
      pos = [pos[0] + m.T[0] * h, pos[1] + m.T[1] * h, pos[2] + m.T[2] * h];
      len += h;
    }
    yaw = y1; pitch = p1; bank = b1; w = w1;
    if (g.cork) off += g.cork * D;
  }
  return { out, end: pos, len };
}

function solve3(A, b) {
  const det = m => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
  const d = det(A);
  return [0, 1, 2].map(c => det(A.map((r, i) => r.map((v, j) => (j === c ? b[i] : v)))) / d);
}

// Tracks from the website's builder are a closed ring of points. A cubic B-spline
// through them keeps the bends smooth: the curve eases past each point, never kinks.
// Point: x, z on the map, y height, w half width, tun = tunnel here,
// cut = shortcut on this bend (ctun = in a tunnel, cel = its height).
export function spline(points) {
  const n = points.length, SUB = 48, raw = [], q = i => points[((i % n) + n) % n], keys = ['x', 'y', 'z', 'w'];
  for (let i = 0; i < n; i++) for (let j = 0; j < SUB; j++) {
    const t = j / SUB, a = (1 - t) ** 3 / 6, b = (3 * t ** 3 - 6 * t * t + 4) / 6, c = (-3 * t ** 3 + 3 * t * t + 3 * t + 1) / 6, d = t ** 3 / 6;
    const a1 = -((1 - t) ** 2) / 2, b1 = (3 * t * t - 4 * t) / 2, c1 = (-3 * t * t + 2 * t + 1) / 2, d1 = t * t / 2, a2 = 1 - t, b2 = 3 * t - 2, c2 = 1 - 3 * t, d2 = t;
    const o = { u: i + t }; for (const k of keys) { const [e, f, g, h] = [q(i - 1)[k] || 0, q(i)[k] || 0, q(i + 1)[k] || 0, q(i + 2)[k] || 0]; o[k] = a * e + b * f + c * g + d * h; o[k + '1'] = a1 * e + b1 * f + c1 * g + d1 * h; o[k + '2'] = a2 * e + b2 * f + c2 * g + d2 * h; }
    const hl = Math.hypot(o.x1, o.z1) || 1e-6; o.k = (o.x1 * o.z2 - o.z1 * o.x2) / hl ** 3; o.tun = q(Math.round(o.u)).tun ? 1 : 0; raw.push(o);
  }
  let len = 0; raw.forEach((o, i) => { o.s = len; const m = raw[(i + 1) % raw.length]; len += Math.hypot(m.x - o.x, m.y - o.y, m.z - o.z); });
  return { raw, len, SUB };
}
function fromPoints(def) {
  const { raw, len } = spline(def.points), M = raw.length, step = len / M, win = Math.max(1, Math.round(26 / step));
  const bank = raw.map(o => Math.max(-16, Math.min(16, o.k * 2300)) * D);
  const out = raw.map((o, i) => {
    let b = 0; for (let j = -win; j <= win; j++) b += bank[(i + j + M) % M]; b /= win * 2 + 1;
    const T = norm([o.x1, o.y1, o.z1]), h = Math.hypot(T[0], T[2]) || 1, B = [-T[2] / h, 0, T[0] / h];
    return { p: [o.x, o.y, o.z], T, N: rot(cross(B, T), T, b), s: o.s, w: Math.max(9, Math.min(19, o.w || 14)), tun: o.tun, loop: 0, cork: 0 };
  });
  return { out, end: [0, 0, 0], len, raw };
}

export class Track {
  constructor(def) {
    this.def = def;
    if (def.points) { const f = fromPoints(def); this.raw = f.raw; this.sample(f.out, f.end, f.len, f.out[0].p); this.buildSplits(def); this.buildJumps(def); return; }
    const segs = def.segs.map(s => ({ ...s }));
    // minimum-change solve: nudge every straight a little until the lap closes
    const free = segs.map((g, i) => [i, 'L']).filter(([i]) => !segs[i].y && !segs[i].loop && !segs[i].cork);
    free.push([def.lift, 'p']);
    for (let it = 0; it < 20; it++) {
      const e0 = integrate(segs).end;
      if (Math.hypot(...e0) < 0.02) break;
      const J = free.map(([i, k]) => {
        const d = k === 'L' ? 1 : 0.1;
        segs[i][k] += d;
        const e1 = integrate(segs).end;
        segs[i][k] -= d;
        return e1.map((v, r) => (v - e0[r]) / d * (k === 'L' ? 1 : 0.06));
      });
      const A = [0, 1, 2].map(r => [0, 1, 2].map(c => J.reduce((t, j) => t + j[r] * j[c], r === c ? 1e-4 : 0)));
      const y = solve3(A, e0.map(v => -v));
      free.forEach(([i, k], c) => { segs[i][k] += (J[c][0] * y[0] + J[c][1] * y[1] + J[c][2] * y[2]) * (k === 'L' ? 1 : 0.06); });
    }
    this.segs = segs;
    const { out, end, len } = integrate(segs);
    this.sample(out, end, len, end);
    this.buildSplits(def); this.buildJumps(def);
  }
  sample(out, end, len, last) {
    this.residual = Math.hypot(...end);
    const N = this.n = Math.round(len / 2);
    this.length = len; this.ds = len / N;
    const F = () => new Float32Array(N * 3), G = () => new Float32Array(N);
    Object.assign(this, { P: F(), T: F(), U: F(), R: F(), k: G(), kn: G(), w: G(), tun: G(), loop: G(), cork: G() });
    let j = 0;
    for (let i = 0; i < N; i++) {
      const s = i * this.ds;
      while (j < out.length - 1 && out[j + 1].s <= s) j++;
      const a = out[j], b = out[(j + 1) % out.length], sb = j + 1 < out.length ? out[j + 1].s : len, f = (s - a.s) / (sb - a.s);
      const mix = (u, v) => [0, 1, 2].map(q => u[q] + (v[q] - u[q]) * f);
      const bp = j + 1 < out.length ? b.p : last;
      const p = mix(a.p, bp).map((v, q) => v - end[q] * (s / len));
      const T = norm(mix(a.T, b.T)); let U = mix(a.N, b.N);
      const R = norm(cross(T, U)); U = cross(R, T);
      this.P.set(p, i * 3); this.T.set(T, i * 3); this.U.set(U, i * 3); this.R.set(R, i * 3);
      this.w[i] = a.w + ((j + 1 < out.length ? b.w : out[0].w) - a.w) * f;
      this.tun[i] = a.tun; this.loop[i] = a.loop; this.cork[i] = a.cork;
    }
    const k = G(), kn = G(), at = (A, i) => { i = ((i % N) + N) % N * 3; return [A[i], A[i + 1], A[i + 2]]; };
    for (let i = 0; i < N; i++) {
      const a = at(this.T, i - 1), b = at(this.T, i + 1), d = [0, 1, 2].map(q => (b[q] - a[q]) / (2 * this.ds));
      k[i] = dot(d, at(this.R, i)); kn[i] = dot(d, at(this.U, i));
    }
    for (let i = 0; i < N; i++) {
      let a = 0, b = 0;
      for (let q = -4; q <= 4; q++) { const m = (i + q + N) % N; a += k[m]; b += kn[m]; }
      this.k[i] = a / 9; this.kn[i] = b / 9;
    }
    this._f = { p: [0, 0, 0], t: [0, 0, 0], u: [0, 0, 0], r: [0, 0, 0] };
  }
  buildSplits(def) {
    const N = this.n, G = () => new Float32Array(N);
    // side extensions, indexed [left, right]: gap = rock island width, cw = lane width, el = lane height
    this.ext = [0, 1].map(() => ({ gap: G(), cw: G(), el: G() })); this.splits = [];
    let list;
    if (this.segs) { let at = 0; const st = this.segs.map(g => { const s = at; at += g.L; return s; }), k = this.length / at; list = (def.splits || []).map(d => { const g = this.segs[d.seg]; return { ...d, from: st[d.seg] * k, to: (st[d.seg] + g.L) * k, right: g.y > 0 }; }); }
    else list = def.points.map((q, i) => (q.cut ? this.bend(i, q) : null)).filter(Boolean);
    for (const d of list) {
      const a = d.from - 215, b = d.to + 150, len = b - a, side = d.right ? 1 : 0, E = this.ext[side], lw = d.w || 13;
      this.splits.push({ turn: d.turn, peak: d.peak, point: d.point, a, b, side, sg: side ? 1 : -1, tun: d.tun ? [a + 270, b - 230] : null, gapA: a + 95, gapB: b - 60 });
      for (let i = 0; i < N; i++) {
        const q = this.wrap(i * this.ds - a); if (q > len) continue; const o = len - q;
        E.cw[i] = lw * Math.min(ss(0, 80, q), ss(0, 70, o)); E.gap[i] = 21 * Math.min(ss(80, 250, q), ss(50, 200, o)); E.el[i] = (d.elev || 0) * Math.min(ss(170, 270, q), ss(120, 220, o));
      }
    }
  }
  // jumps. Two kinds reshape the ground right across the canyon: a ramp over a chasm, and a long
  // climb to a cliff edge. The third, a kicker, is a small ramp standing on the track that you can miss.
  buildJumps(def) {
    let list; if (this.segs) { let at = 0; const st = this.segs.map(g => { const s = at; at += g.L; return s; }), k = this.length / at; list = (def.jumps || []).map(j => ({ ...j, s: (st[j.seg] + j.at) * k })); }
    else list = def.points.map((q, i) => (q.jump ? { type: JUMPS[q.jump - 1] || 'gap', s: this.raw[i * (this.raw.length / def.points.length)].s, x: i % 2 ? 4 : -4, point: i } : null)).filter(Boolean);
    this.jumps = []; this.hops = []; const snap = s => Math.round(s / this.ds / 6) * 6 * this.ds;
    for (const j of list.sort((a, b) => a.s - b.s)) {
      if (j.type === 'hop') { this.hops.push({ s: this.wrap(j.s), x: j.x || 0, hw: 4.4, L: 22, h: 3.4, T: 1.1, point: j.point, hop: 1 }); continue; }
      const drop = j.type === 'drop'; this.jumps.push({ s: snap(this.wrap(j.s)), L: drop ? 150 : 50, h: drop ? 14 : 6.5, gap: drop ? 0 : 24 * this.ds, depth: 20, T: drop ? 1.55 : 1.45, drop, point: j.point });
    }
  }
  // how far a jump lifts or drops the ground at s
  rise(s) {
    for (const j of this.jumps) {
      const d = this.gap(j.s, s); if (d < -j.L || d >= j.gap && d > 1e-3) continue;
      if (d <= 1e-3) { const u = 1 + Math.min(0, d) / j.L; return j.h * (j.drop ? ss(0, 0.86, u) : u ** 1.5); }
      return -j.depth * Math.min(1, d / 3, (j.gap - d) / 3);
    }
    return 0;
  }
  // the edge crossed between two distances, if any
  lip(a, b) { for (const j of this.jumps) if (this.gap(a, j.s) >= 0 && this.gap(j.s, b) > 1e-3 && b - a < 60) return j; return null; }
  // is s on a jump's ramp, over its chasm, or where ships come down?
  nearJump(s, before = 20, after = 150) { for (const j of this.jumps) { const d = this.gap(j.s, s); if (d > -j.L - before && d < j.gap + after) return true; } for (const j of this.hops) { const d = this.gap(j.s, s); if (d > -j.L - before && d < Math.min(70, after)) return true; } return false; }
  // the whole bend around point i, for its shortcut
  bend(i, q) {
    const N = this.n, s0 = this.raw[i * (this.raw.length / this.def.points.length)].s, c = Math.round(s0 / this.ds), at = j => this.k[((j % N) + N) % N]; let m = c;
    for (let j = c - 55; j <= c + 55; j++) if (Math.abs(at(j)) > Math.abs(at(m))) m = j;
    const g = Math.sign(at(m)) || 1; let a = m, b = m, turn = 0; while (at(a - 1) * g > 0.0011 && m - a < N / 3) a--; while (at(b + 1) * g > 0.0011 && b - m < N / 3) b++; for (let j = a; j <= b; j++) turn += Math.abs(at(j)) * this.ds;
    return { from: a * this.ds, to: b * this.ds, right: g > 0, turn, peak: Math.abs(at(m)), elev: q.cel || 0, tun: q.ctun ? 1 : 0, point: i };
  }
  // the lane that x is in at s: [low edge, high edge]
  bounds(s, x) {
    const w = this.scalar(this.w, s); let lo = -w, hi = w;
    for (const side of [0, 1]) {
      const E = this.ext[side], cw = this.scalar(E.cw, s); if (cw < 0.05) continue;
      const gap = this.scalar(E.gap, s), q = side ? x : -x; let a, b;
      if (gap < 2) { a = -w; b = w + gap + cw; } else if (q > w + gap / 2) { a = w + gap; b = w + gap + cw; } else { a = -w; b = w; }
      if (side) { hi = b; if (a > 0) lo = a; } else { lo = -b; if (a > 0) hi = -a; }
    }
    return [lo, hi];
  }
  inLane(s, x) { const w = this.scalar(this.w, s); for (const side of [0, 1]) { const g = this.scalar(this.ext[side].gap, s); if (g > 2 && (side ? x : -x) > w + g / 2) return side ? 1 : -1; } return 0; }
  // floor height above the main line
  floor(s, x) { return this.lane(s, x) + (this.jumps.length ? this.rise(s) : 0); }
  // a point h above the track, taking a chasm as if it were bridged
  over(s, x, h, out) { return this.point(s, x, h - Math.min(0, this.rise(s)), out); }
  // a point y above the main line, whatever ramps and chasms do underneath
  high(s, x, y, out) { return this.point(s, x, y - this.rise(s), out); }
  lane(s, x) {
    const E = this.ext[x > 0 ? 1 : 0], el = this.scalar(E.el, s); if (!el) return 0;
    const w = this.scalar(this.w, s), g = this.scalar(E.gap, s); return el * ss(w, w + Math.max(1, g), Math.abs(x));
  }
  wrap(s) { const L = this.length; return ((s % L) + L) % L; }
  // signed shortest distance from a to b along the lap
  gap(a, b) { const L = this.length; let d = this.wrap(b - a); return d > L / 2 ? d - L : d; }
  scalar(A, s) {
    const q = this.wrap(s) / this.ds, i = Math.floor(q) % this.n, f = q - Math.floor(q), j = (i + 1) % this.n;
    return A[i] + (A[j] - A[i]) * f;
  }
  // fills o.{p,t,u,r} (plain arrays) with the interpolated frame at s
  frame(s, o = this._f) {
    const q = this.wrap(s) / this.ds, i = Math.floor(q) % this.n, f = q - Math.floor(q), a = i * 3, b = ((i + 1) % this.n) * 3;
    for (let c = 0; c < 3; c++) {
      o.p[c] = this.P[a + c] + (this.P[b + c] - this.P[a + c]) * f;
      o.t[c] = this.T[a + c] + (this.T[b + c] - this.T[a + c]) * f;
      o.u[c] = this.U[a + c] + (this.U[b + c] - this.U[a + c]) * f;
      o.r[c] = this.R[a + c] + (this.R[b + c] - this.R[a + c]) * f;
    }
    return o;
  }
  point(s, x, h, out) {
    const f = this.frame(s); h += this.floor(s, x);
    out.set(f.p[0] + f.r[0] * x + f.u[0] * h, f.p[1] + f.r[1] * x + f.u[1] * h, f.p[2] + f.r[2] * x + f.u[2] * h);
    return out;
  }
}
