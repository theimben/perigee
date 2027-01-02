import { Track, PARTS } from './track.js';
import { Race, CLASSES } from './sim.js';
// Is a built track safe to race? Shared by the website, which shows the problems on the
// track, and the server, which refuses to publish anything with an error.
const num = (v, a, b, d) => { v = +v; return Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : d; };
export const THEME_IDS = ['rust', 'cinder', 'glass', 'hull', 'void', 'city', 'maw', 'sea', 'snow', 'bowl', 'wild', 'comet', 'deep', 'cloud', 'forge'];
export const WORLD_NAMES = { rust: 'Red desert', cinder: 'Volcano', glass: 'Ice moon', hull: 'Deep space', void: 'Black hole', city: 'Night city', maw: 'Space creature', sea: 'Storm ocean', snow: 'Snowy mountain', bowl: 'Stadium', wild: 'Glowing jungle', comet: 'Comet', deep: 'Deep sea', cloud: 'Storm clouds', forge: 'Factory' };
// what a piece can be told: [name, lowest, highest, usual]
const KINDS = { gap: [], drop: [], hop: [['x', -14, 14, 0]], tun: [], open: [], poles: [], cut: [['el', -8, 10, 6]], loop: [['r', 50, 110, 70]], roll: [['L', 240, 700, 380]], door: [['P', 2.5, 9, 4.6]], laser: [['P', 2.5, 9, 5], ['n', 1, 4, 2]], slide: [['P', 2.5, 9, 5]], valve: [['P', 3.5, 9, 6]], cell: [], spout: [], nerve: [], hole: [['x', -40, 40, 9], ['far', 150, 600, 280]], alien: [['P', 4, 10, 6]], snap: [['P', 2.4, 8, 3.4], ['n', 1, 3, 3]], press: [['P', 2.4, 8, 3.2], ['n', 2, 4, 3]], pour: [['P', 2.4, 8, 3], ['n', 1, 4, 3]], belt: [['x', -14, 14, 0], ['L', 80, 420, 170]], current: [['x', -14, 14, 0], ['L', 80, 420, 240]], cap: [['x', -14, 14, 0]], vent: [['x', -14, 14, 0], ['P', 2.5, 8, 4]], crumb: [['side', -1, 1, 1], ['T', 0.2, 6, 1]], bridge: [['T', 0.2, 6, 1]], glide: [['len', 110, 260, 170]], boost: [['x', -40, 40, 0]], item: [['x', -40, 40, 0]], rock: [['x', -40, 40, 0]] };
export const SPANS = ['tun', 'open', 'poles'];
export function cleanTrack(d) {
  if (!d || !Array.isArray(d.points) || d.points.length < 6 || d.points.length > 80) return null; const N = d.points.length, r2 = v => Math.round(v * 100) / 100, U = v => { v = num(v, -N, N * 2, 0); return r2(((v % N) + N) % N); };
  const o = { theme: THEME_IDS.includes(d.theme) ? d.theme : 'rust', laps: Math.round(num(d.laps, 1, 9, 3)), wall: num(d.wall, 0.5, 1.6, 1), rocks: num(d.rocks, 0, 2, 1), arches: d.arches === false ? false : true, pit: [-250, -104] };
  if (d.auto === 0) o.auto = 0; if (d.cars !== undefined) o.cars = num(d.cars, 0, 2, 1); if (d.storm === 0) o.storm = 0; if (d.balls === 0) o.balls = 0;
  const bits = Array.isArray(d.bits) ? d.bits.slice(0, 90) : [], run = [];
  o.points = d.points.map((p, i) => {
    p = p || {}; const q = { x: Math.round(num(p.x, -4000, 4000, 0)), z: Math.round(num(p.z, -4000, 4000, 0)), y: Math.round(num(p.y, -400, 600, 0)), w: Math.round(num(p.w, 10, 19, 14)) }; if (p.b !== undefined && p.b !== null) q.b = Math.round(num(p.b, -80, 80, 0));
    // tracks saved before pieces existed kept these on their points
    if (p.jump) { const k = ['gap', 'drop', 'hop'][Math.round(num(p.jump, 1, 3, 1)) - 1]; bits.push({ k, u: i, x: i % 2 ? 4 : -4 }); } if (p.cut) bits.push({ k: 'cut', u: i, tun: p.ctun, el: p.cel ?? 6 }); run.push(p.tun ? 1 : 0); return q;
  });
  if (run.includes(1) && run.includes(0)) { const z = run.indexOf(0); for (let i = 1; i <= N; i++) { const a = (z + i) % N; if (!run[a] || run[(a - 1 + N) % N]) continue; let n = 1; while (run[(a + n) % N]) n++; bits.push({ k: 'tun', u: a - 0.5, e: a + n - 0.5 }); } }
  o.bits = bits.filter(b => b && Object.prototype.hasOwnProperty.call(KINDS, b.k)).map(b => { const q = { k: b.k, u: U(b.u) }; for (const [k, lo, hi, def] of KINDS[b.k]) q[k] = r2(num(b[k], lo, hi, def)); if (SPANS.includes(b.k)) q.e = U(b.e ?? b.u + 1); if (b.d < 0) q.d = -1; if (b.k === 'roll') q.deg = b.deg === 180 ? 180 : 360; if (b.k === 'cut' && b.tun) q.tun = 1; return q; });
  return o;
}
// how tightly, steeply and closely packed each world lets you build. up: how far above another stretch the road can cross it
const CANYON = { R: 95, tight: 132, slope: 0.3, kn: 110, sep: 165 };
export const RULES = { rust: CANYON, cinder: CANYON, glass: CANYON, hull: { R: 80, tight: 112, slope: 0.78, kn: 100, sep: 12, up: 22 }, void: { R: 80, tight: 112, slope: 0.78, kn: 100, sep: 12, up: 22 }, city: { R: 80, tight: 112, slope: 0.5, kn: 100, sep: 12, up: 20 }, maw: { R: 75, tight: 90, slope: 0.7, kn: 75, sep: 8, tube: 1 }, sea: { R: 95, tight: 125, slope: 1, kn: 1, sep: 50 }, wild: { R: 80, tight: 112, slope: 0.4, kn: 105, sep: 22, up: 34 }, comet: { R: 95, tight: 125, slope: 0.4, kn: 105, sep: 60 }, deep: CANYON, cloud: { R: 80, tight: 112, slope: 0.5, kn: 100, sep: 30, up: 34 }, forge: { R: 80, tight: 112, slope: 0.4, kn: 100, sep: 16, up: 28 }, snow: { R: 95, tight: 125, slope: 0.95, kn: 105, sep: 110 }, bowl: { R: 90, tight: 120, slope: 0.35, kn: 110, sep: 45 } };
export const NAMES = { gap: 'ramp', drop: 'cliff drop', hop: 'kicker', loop: 'loop', roll: 'corkscrew', door: 'door', laser: 'laser gate', slide: 'sliding gate', valve: 'valve', tun: 'tunnel', cut: 'shortcut', open: 'open edge', poles: 'slalom', boost: 'boost', item: 'item', rock: 'boulder', cell: 'drifting cell', spout: 'waterspout', nerve: 'boost trail', hole: 'black hole', alien: 'alien', snap: 'snapping plant', press: 'crusher', pour: 'molten pour', belt: 'conveyor belt', current: 'current', cap: 'mushroom', vent: 'jet', crumb: 'falling slab', bridge: 'falling bridge', glide: 'glide' };
const nameOf = b => (b.k === 'roll' && b.deg === 180 ? 'half twist' : NAMES[b.k]);

export function checkTrack(def) {
  const errors = [], warns = []; let t; try { t = new Track(def); if (!(t.length > 0)) throw 0; } catch (e) { return { errors: [{ s: 0, kind: 'broken', msg: 'The track could not be built.' }], warns, track: null }; }
  const N = t.n, L = t.length, ds = t.ds, Z = RULES[def.theme] || CANYON, bad = (l, s, kind, msg, more) => l.push({ s: t.wrap(s), kind, msg, ...more });
  if (!(L > 1800)) bad(errors, 0, 'short', `Too short: ${Math.round(L)} m. Make it at least 1,800 m.`); if (L > 12000) bad(errors, 0, 'long', `Too long: ${Math.round(L)} m. Keep it under 12,000 m.`);
  // one message for each stretch that breaks a rule
  const runs = (list, kind, test, msg) => { let from = -1, worst = 0, at = 0; for (let i = 0; i <= N; i++) { const v = i < N ? test(i) : 0; if (v) { if (from < 0) { from = i; worst = 0; } if (v > worst) { worst = v; at = i; } } else if (from >= 0) { if (!(i === N && test(0) && list.some(e => e.s < 1200 && e.kind === kind))) bad(list, at * ds, kind, msg(worst, at), { a: from * ds, b: i * ds }); from = -1; } } };
  const K = i => (t.loop[i] ? 0 : t.cork[i] ? Math.abs(t.k[i]) * 0.7 : Math.abs(t.k[i])), deg = v => Math.round(Math.asin(Math.min(1, v)) * 57.3);
  runs(errors, 'bend', i => (K(i) > 1 / Z.R ? K(i) : 0), v => `Bend too tight: ${Math.round(1 / v)} m radius. Needs ${Z.R} m or more, so spread the points out.`);
  runs(warns, 'tight', i => (K(i) > 1 / Z.tight && K(i) <= 1 / Z.R ? K(i) : 0), v => `Tight bend: ${Math.round(1 / v)} m radius. Players will need airbrakes.`);
  const sl = i => (t.loop[i] ? 0 : Math.abs(t.T[i * 3 + 1])); runs(errors, 'steep', i => (sl(i) > Z.slope ? sl(i) : 0), v => `Too steep: ${deg(v)}°. Keep it under ${deg(Z.slope)}°.`);
  runs(errors, 'kink', i => { if (t.loop[i] || t.cork[i]) return 0; const v = Math.abs(t.kn[i]); return v > 1 / Z.kn ? v : 0; }, () => 'The height changes too suddenly here. Smooth out the hill.');
  const S = i => t.wrap(i * ds), nearStart = s => s < 95 || s > L - 135; runs(errors, 'start', i => (nearStart(S(i)) && K(i) > 0.0034 ? K(i) : 0), () => 'The start line needs a straight: 135 m before it and 95 m after.');
  if (nearStart && Math.abs(t.T[1]) > 0.2) bad(errors, 0, 'startflat', 'The start line needs to be flatter.');
  // two parts of the track must not run into each other. Loops don't count towards how far apart along the lap they are
  const reach = i => t.w[i] + Math.max(t.ext[0].gap[i] + t.ext[0].cw[i], t.ext[1].gap[i] + t.ext[1].cw[i]), STEP = 6, near = new Float32Array(N).fill(1e9), who = new Int32Array(N), run = new Float32Array(N + 1), R = Z.tube ? 1 / t.cv[0] : 0; for (let i = 0; i < N; i++) run[i + 1] = run[i] + (t.loop[i] ? 0 : ds); const all0 = run[N];
  for (let i = 0; i < N; i += STEP) { let m = 1e9, at = 0; for (let j = 0; j < N; j += STEP) { const g = Math.abs(run[i] - run[j]), arc = Math.min(g, all0 - g); if (arc < 340) continue; const dy = Math.abs(t.P[i * 3 + 1] - t.P[j * 3 + 1]), flat = Math.hypot(t.P[i * 3] - t.P[j * 3], t.P[i * 3 + 2] - t.P[j * 3 + 2]); let d; if (Z.tube) d = Math.hypot(flat, dy) - R * 2; else { if (Z.up && dy > Z.up + (t.w[i] * Math.abs(t.R[i * 3 + 1]) + t.w[j] * Math.abs(t.R[j * 3 + 1])) * 0.8) continue; d = flat - reach(i) - reach(j); } if (d < m) { m = d; at = j; } } for (let q = 0; q < STEP && i + q < N; q++) { near[i + q] = m; who[i + q] = at; } }
  runs(errors, 'close', i => (near[i] < Z.sep ? 1000 - near[i] : 0), (v, i) => { const m = Math.max(5, Math.round(Z.sep - (1000 - v))); void i; return `Too close to another part of the track. Move them about ${m} m further apart${Z.up ? `, or lift one ${Z.up + 4} m above the other` : ''}.`; });
  errors.forEach(e => { if (e.kind === 'close') e.o = who[Math.round(e.s / ds) % N] * ds; });
  if (Z.up) { let low = 1e9; for (let i = 1; i < N * 3; i += 3) low = Math.min(low, t.P[i]); void low; }
  // tunnels
  let a = -1; const tubes = []; for (let i = 0; i <= N; i++) { const on = i < N && t.tun[i] > 0.5; if (on && a < 0) a = i; if (!on && a >= 0) { tubes.push([a * ds, i * ds]); a = -1; } }
  if (tubes.length > 1 && tubes[0][0] < 1 && tubes[tubes.length - 1][1] > L - 1) bad(errors, 0, 'tunstart', 'A tunnel can’t run through the start line.');
  const bits = t.def.bits || [], tb = s => { const b = bits.find(q => q.k === 'tun' && Math.abs(t.gap(t.sOf(q.u), s)) < 30); return b ? { bit: b.i } : {}; };
  tubes.forEach(([p, q]) => { if (q - p < 70) bad(errors, (p + q) / 2, 'tunshort', 'This tunnel is too short. Drag its end further along.', tb(p)); if (q - p > 1100) bad(warns, (p + q) / 2, 'tunlong', 'This is a very long tunnel.', tb(p)); if (p < 110 || q > L - 150) bad(errors, p < 110 ? p : q, 'tunstart', 'Keep tunnels away from the start line.', tb(p)); });
  // shortcuts
  t.splits.forEach((c, i) => {
    const at = (c.a + c.b) / 2, me = { bit: c.bit && c.bit.i }; if (c.turn < 0.9) bad(errors, at, 'cut', `A shortcut needs a bigger bend: this one turns ${Math.round(c.turn * 57.3)}°. Aim for 55° or more.`, me); if (c.peak > 1 / 135) bad(errors, at, 'cut', `This bend is too tight for a shortcut: ${Math.round(1 / c.peak)} m radius. Needs 135 m or more.`, me);
    if (c.a < 100 || c.b > L - 255) bad(errors, at, 'cut', 'This shortcut runs into the start straight. Use a bend further away.', me);
    if (t.splits.some((o, j) => j > i && o.a < c.b + 40 && o.b > c.a - 40)) bad(errors, at, 'cut', 'Two shortcuts overlap.', me); if (tubes.some(([p, q]) => p < c.gapB - 150 && q > c.gapA + 140)) bad(errors, at, 'cut', 'A shortcut and a tunnel overlap. Put the shortcut itself in a tunnel instead.', me);
  });
  // jumps need a straight run-up and somewhere clear to come down
  const all = [...t.jumps, ...t.hops].sort((p, q) => p.s - q.s); all.forEach((j, i) => {
    const to = j.hop ? 62 : (j.gap || 0) + (j.back || 0) + 125, me = { bit: j.bit && j.bit.i }; let k = 0; for (let d = -Math.min(60, j.L); d <= to; d += 5) k = Math.max(k, Math.abs(t.scalar(t.k, j.s + d))); if (k > 0.0042) bad(errors, j.s, 'line', `This ${NAMES[j.hop ? 'hop' : j.drop ? 'drop' : j.glide ? 'glide' : j.from ? 'bridge' : 'gap']} needs a straighter run. Move it to the start of a straight, or ease the bend.`, me);
    if (j.s - j.L < 110 || j.s + to > L - 260) bad(errors, j.s, 'pstart', 'This jump is too close to the start line.', me); if (tubes.some(([p, q]) => p < j.s + to && q > j.s - j.L - 10)) bad(errors, j.s, 'line', 'Keep jumps out of tunnels.', me); if (t.splits.some(c => c.a < j.s + (j.gap || 0) + 40 && c.b > j.s - j.L)) bad(errors, j.s, 'line', 'This jump overlaps a shortcut.', me);
    const n = all[i + 1]; if (n && n.s - n.L < j.s + (j.gap || 0) + 55) bad(errors, n.s, 'line', 'These jumps are too close together.', { bit: n.bit && n.bit.i });
  });
  // loops, twists and gates
  const big = []; for (const j of all) big.push([j.s - Math.min(j.L, 60), j.s + (j.hop ? 40 : (j.gap || 0) + 60), j.bit || { k: 'gap' }, 1]);
  for (const q of t.loopAt || []) { const me = { bit: q.b.i }; big.push([q.a - 40, q.e + 40, q.b]); let k = 0; for (let d = 10; d < 70; d += 10) k = Math.max(k, Math.abs(t.scalar(t.k, q.a - d)), Math.abs(t.scalar(t.k, q.e + d))); if (k > 0.0085) bad(errors, q.a, 'line', 'This loop needs a straighter run in and out.', me); if (q.a < 150 || q.e > L - 330) bad(errors, q.a, 'pstart', 'This loop is too close to the start line.', me); if (tubes.some(([p, z]) => p < q.e + 10 && z > q.a - 10)) bad(errors, q.a, 'line', 'Keep loops out of tunnels.', me); }
  for (const b of bits) if (b.k === 'roll') { const s = t.sOf(b.u); big.push([s - b.L / 2 + 20, s + b.L / 2 - 20, b]); if (s - b.L / 2 < 110 || s + b.L / 2 > L - 260) bad(errors, s, 'pstart', `This ${nameOf(b)} is too close to the start line.`, { bit: b.i }); }
  for (const g of t.gates) { big.push([g.s - 30, g.s + 30, g.bit || { k: g.type }]); if (def.points && (g.s < 130 || g.s > L - 120)) bad(errors, g.s, 'pstart', `This ${NAMES[g.type]} is too close to the start line.`, { bit: g.bit && g.bit.i }); }
  for (const q of t.holes || []) { const me = { bit: q.bit.i }; big.push([q.s - 45, q.s + 25, q.bit]); if (q.s < 150 || q.s + q.far > L - 160) bad(errors, q.s, 'pstart', 'This black hole is too close to the finish line for how far it takes you.', me); else if (t.nearJump(q.s + q.far, 60, 40) || t.scalar(t.loop, q.s + q.far) || t.scalar(t.loop, q.s + q.far + 60) || t.gates.some(g => t.gap(q.s + q.far, g.s) > -20 && t.gap(q.s + q.far, g.s) < 90)) bad(errors, q.s, 'exit', 'This black hole drops you on top of something. Change how far it takes you, or move it.', me); }
  for (const b of bits) if (b.k === 'alien') { const s = t.sOf(b.u); big.push([s - 30, s + 25, b]); if (s < 170 || s > L - 130) bad(errors, s, 'pstart', 'This alien is too close to the start line.', { bit: b.i }); }
  for (const c of t.crumbs) { const me = { bit: c.bit && c.bit.i }; big.push([c.s - 12, c.s + c.L + 40, c.bit || { k: 'crumb' }]); if (def.points && (c.s < 100 || c.s > L - 170)) bad(errors, c.s, 'pstart', 'This falling slab is too close to the start line.', me); if (def.points && (t.scalar(t.loop, c.s) || t.scalar(t.loop, c.s + c.L))) bad(errors, c.s, 'line', 'Keep falling slabs off loops.', me); }
  for (const f of t.flows) if (f.bit && f.s + f.L > L - 20) bad(errors, f.s, 'line', `This ${NAMES[f.kind]} runs over the start line. Make it shorter, or move it back.`, { bit: f.bit.i });
  if (def.points) big.sort((x, y) => x[0] - y[0]).forEach((x, i) => { const y = big[i + 1]; if (y && y[0] < x[1] && !(x[3] && y[3])) bad(errors, y[0] + 30, 'line', `The ${nameOf(x[2])} and the ${nameOf(y[2])} are too close together.`, { bit: y[2].i }); });
  if (t.twist) { const l = bits.filter(b => b.k === 'roll' && b.deg === 180); bad(errors, l.length ? t.sOf(l[l.length - 1].u) : 0, 'twist', 'The lap ends upside down. Add another half twist to turn it back.', { bit: l.length ? l[l.length - 1].i : undefined }); }
  return { errors: errors.sort((x, y) => x.s - y.s).slice(0, 30), warns: warns.sort((x, y) => x.s - y.s).slice(0, 30), length: L, track: t, tubes };
}
// a line about what's on it, for the track screens
export function tipOf(def) {
  const c = {}; for (const b of def.bits || []) if ((PARTS[def.theme] || []).includes(b.k) && !['boost', 'item', 'rock', 'belt', 'current'].includes(b.k)) c[nameOf(b)] = (c[nameOf(b)] || 0) + 1; const l = Object.entries(c).sort((a, b) => ['black hole', 'alien', 'loop', 'corkscrew', 'half twist', 'laser gate', 'ramp', 'cliff drop'].includes(b[0]) - ['black hole', 'alien', 'loop', 'corkscrew', 'half twist', 'laser gate', 'ramp', 'cliff drop'].includes(a[0])).slice(0, 3).map(([k, n]) => (n > 1 ? `${n} ${k === 'slalom' ? 'slaloms' : k + 's'}` : `${/^[aeiou]/.test(k) ? 'an' : 'a'} ${k}`));
  if (!l.length) return ''; const s = l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1] : l[0]; return 'Watch for ' + s + '.';
}
// the computer drives it alone, to see that it flows and how long a lap takes
export function trialRun(track, cls = 1) {
  const r = new Race(track, { cls, laps: 2, trial: true, rnd: () => 0.5 }), m = r.me; m.item = null; r.state = 'race'; let T = 0, hits = [], wrecks = 0, top = 0;
  while (!m.finish && T < 480) { T += 1 / 60; r.think(m, 1 / 60); m.in.thrust = 1; r.update(1 / 60); top = Math.max(top, m.vs); for (const e of r.events) { if (e.type === 'wall') hits.push(track.wrap(m.dist)); if (e.type === 'wreck') wrecks++; } }
  return { ok: !!m.finish, lap: m.laps.length ? Math.min(...m.laps) : 0, hits, wrecks, top: top * 3.6, cls: CLASSES[cls].name };
}
// worlds the builder doesn't have yet, and the nearest one it does
const NEAR = { toy: 'city', pin: 'city', clock: 'forge', dino: 'wild', dune: 'rust', loud: 'city', sun: 'void', haunt: 'cloud', paper: 'hull', fair: 'city', mars: 'city', chip: 'city', time: 'void', tide: 'sea', beyond: 'void', ruin: 'city', station: 'hull', dim: 'void', scale: 'void', fleet: 'hull', spice: 'rust' };
export const nearWorld = t => (THEME_IDS.includes(t) ? t : NEAR[t] || 'rust');
// turn a home track into points, as a starting shape for a new one. Loops come out of the line and go back in as pieces
export function toPoints(def, theme = nearWorld(def.theme), { gap = 118, size = 1, side = 1 } = {}) {
  const t = new Track(def), L = t.length, line = [], over = [], rolls = []; let f = 0, last = null;
  // a road that turns over the end of something and comes back underneath is laid on its side, so that it comes back alongside
  let over90 = false; for (let s = 0; s < L; s += 8) if (Math.abs(t.scalar(t.ty, s)) > 0.9 && t.scalar(t.loop, s) < 0.01) over90 = true; const lay = p => (over90 ? [p[0] - p[1] * 1.35 * side, p[1] * 0.3, p[2]] : p).map(v => v * size);
  for (let s = 0, was = 0, tw = 0; s < L; s += 4) {
    const lo = t.scalar(t.loop, s) > 0.02 || t.scalar(t.loop, Math.min(L - 1, s + 6)) > 0.02 || t.scalar(t.loop, Math.max(0, s - 6)) > 0.02, co = t.scalar(t.cork, s) > 0.5;
    if (lo) { if (!was) over.push({ s0: s, f }); over[over.length - 1].s1 = s; was = 1; continue; } if (co) { if (!tw) rolls.push({ s0: s }); rolls[rolls.length - 1].s1 = s; } tw = co;
    const p = lay(t.frame(s).p); if (last) f += was ? Math.min(60, Math.hypot(p[0] - last[0], p[2] - last[2])) : over90 || size !== 1 ? Math.hypot(...p.map((v, k) => v - last[k])) : 4; was = 0; line.push({ s, f, p, w: t.scalar(t.w, s), tun: t.scalar(t.tun, s) > 0.5 ? 1 : 0 }); last = p;
  }
  const F = f + 4, n = Math.min(80, Math.max(8, Math.round(F / gap))), find = (k, v) => { let a = 0, z = line.length - 1; while (a < z) { const m = (a + z + 1) >> 1; if (line[m][k] <= v) a = m; else z = m - 1; } const A = line[a], B = line[(a + 1) % line.length], e = (a + 1 < line.length ? B[k] : k === 'f' ? F : L) - A[k]; return [A, B, e > 0 ? Math.min(1, (v - A[k]) / e) : 0]; };
  const want = [...Array(n)].map((_, i) => { const [A, B, q] = find('f', i / n * F); return { p: A.p.map((v, k) => v + (B.p[k] - v) * q), w: A.w, tun: A.tun }; }), o = want.map(q => ({ x: q.p[0], y: q.p[1], z: q.p[2], w: q.w, tun: q.tun }));
  // points sit a little outside the curve so it passes where the original did
  for (let k = 0; k < 2; k++) { const { raw, SUB } = spline2(o); o.forEach((p, i) => { const c = raw[i * SUB], g = want[i].p; p.x += g[0] - c.x; p.z += g[2] - c.z; p.y += g[1] - c.y; }); }
  const c = cleanTrack({ theme, laps: def.laps, points: o }), was = checkTrack(c).errors.length, uAt = s => { const [A, B, q] = find('s', s); return (A.f + ((B.f > A.f ? B.f : F) - A.f) * q) / F * n; }, has = PARTS[theme] || [];
  const list = [...over.map(q => ({ k: 'loop', u: q.f / F * n, r: (q.s1 - q.s0) / 6.28 })), ...rolls.map(q => ({ k: 'roll', u: uAt((q.s0 + q.s1) / 2), L: q.s1 - q.s0, deg: 360 })), ...t.splits.map(q => ({ k: 'cut', u: uAt((q.a + q.b + 65) / 2), tun: q.tun ? 1 : 0, el: 6 })), ...[...t.jumps, ...t.hops].map(j => ({ k: j.hop ? 'hop' : j.drop ? 'drop' : 'gap', u: uAt(j.s), x: j.x || 0 }))].filter(b => has.includes(b.k));
  for (const b of list) { const l = c.bits.length; c.bits = cleanTrack({ ...c, bits: [...c.bits, b] }).bits; if (!['loop', 'roll'].includes(b.k) && checkTrack(c).errors.length > was) c.bits.length = l; } return c;
}
import { spline as spline2 } from './track.js';
