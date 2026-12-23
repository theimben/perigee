import { Track } from './track.js';
import { Race, CLASSES } from './sim.js';
// Is a builder track safe to race? Shared by the website, which shows the problems on the
// map, and the server, which refuses to publish anything with an error.
const num = (v, a, b, d) => { v = +v; return Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : d; };
export const THEME_IDS = ['rust', 'cinder', 'glass'];
export function cleanTrack(d) {
  if (!d || !Array.isArray(d.points) || d.points.length < 6 || d.points.length > 60) return null;
  const o = { theme: THEME_IDS.includes(d.theme) ? d.theme : 'rust', laps: Math.round(num(d.laps, 1, 6, 3)), wall: num(d.wall, 0.5, 1.6, 1), rocks: num(d.rocks, 0, 2, 1), arches: d.arches === false ? false : true, pit: [-250, -104] };
  o.points = d.points.map(p => { const q = { x: Math.round(num(p.x, -4000, 4000, 0)), z: Math.round(num(p.z, -4000, 4000, 0)), y: Math.round(num(p.y, -200, 300, 0)), w: Math.round(num(p.w, 10, 18, 14)) }; if (p.tun) q.tun = 1; if (p.jump) { const k = Math.round(num(p.jump, 0, 3, 0)); if (k) q.jump = k; } if (p.cut) { q.cut = 1; if (p.ctun) q.ctun = 1; q.cel = Math.round(num(p.cel, -8, 10, 6)); } return q; });
  return o;
}
export function checkTrack(def) {
  const errors = [], warns = []; let t; try { t = new Track(def); } catch (e) { return { errors: [{ s: 0, msg: 'The track could not be built.' }], warns, track: null }; }
  const N = t.n, L = t.length, ds = t.ds, bad = (l, s, msg) => l.push({ s: t.wrap(s), msg });
  if (!(L > 2400)) bad(errors, 0, `Too short: ${Math.round(L)} m. Make it at least 2,400 m.`); if (L > 9000) bad(errors, 0, `Too long: ${Math.round(L)} m. Keep it under 9,000 m.`);
  // one message for each stretch that breaks a rule
  const runs = (list, test, msg) => { let from = -1, worst = 0, at = 0; for (let i = 0; i <= N; i++) { const v = i < N ? test(i) : 0; if (v) { if (from < 0) { from = i; worst = 0; } if (v > worst) { worst = v; at = i; } } else if (from >= 0) { if (!(i === N && test(0) && list.some(e => e.s < 1200 && e.msg.slice(0, 9) === msg(worst, at).slice(0, 9)))) bad(list, at * ds, msg(worst, at)); from = -1; } } };
  const K = i => Math.abs(t.k[i]);
  runs(errors, i => (K(i) > 1 / 95 ? K(i) : 0), v => `Bend too tight: ${Math.round(1 / v)} m radius. Needs 95 m or more, so spread the points out.`);
  runs(warns, i => (K(i) > 1 / 132 && K(i) <= 1 / 95 ? K(i) : 0), v => `Tight bend: ${Math.round(1 / v)} m radius. Players will need airbrakes.`);
  const sl = i => Math.abs(t.T[i * 3 + 1]); runs(errors, i => (sl(i) > 0.3 ? sl(i) : 0), v => `Too steep: ${Math.round(Math.asin(v) * 57.3)}°. Keep it under 17°.`);
  runs(errors, i => (Math.abs(t.kn[i]) > 1 / 110 ? Math.abs(t.kn[i]) : 0), () => 'The height changes too suddenly here. Smooth out the hill.');
  const S = i => t.wrap(i * ds), nearStart = s => s < 95 || s > L - 135; runs(errors, i => (nearStart(S(i)) && K(i) > 0.0034 ? K(i) : 0), () => 'The start line needs a straight: 135 m before it and 95 m after.');
  // canyon walls must not run into another part of the track
  const reach = i => t.w[i] + Math.max(t.ext[0].gap[i] + t.ext[0].cw[i], t.ext[1].gap[i] + t.ext[1].cw[i]), STEP = 6, near = new Float32Array(N); let close = 0;
  for (let i = 0; i < N; i += STEP) { let m = 1e9; for (let j = 0; j < N; j += STEP) { const g = Math.abs(i - j), arc = Math.min(g, N - g) * ds; if (arc < 340) continue; const d = Math.hypot(t.P[i * 3] - t.P[j * 3], t.P[i * 3 + 2] - t.P[j * 3 + 2]) - reach(i) - reach(j); if (d < m) m = d; } for (let q = 0; q < STEP && i + q < N; q++) near[i + q] = m; close = Math.max(close, -m); }
  runs(errors, i => (near[i] < 165 ? 1000 - near[i] : 0), v => `Too close to another part of the track. Move them about ${Math.max(5, Math.round(165 - (1000 - v)))} m further apart.`);
  // tunnels
  let a = -1; const tubes = []; for (let i = 0; i <= N; i++) { const on = i < N && t.tun[i] > 0.5; if (on && a < 0) a = i; if (!on && a >= 0) { tubes.push([a * ds, i * ds]); a = -1; } }
  if (tubes.length > 1 && tubes[0][0] < 1 && tubes[tubes.length - 1][1] > L - 1) bad(errors, 0, 'A tunnel can’t run through the start line.');
  tubes.forEach(([p, q]) => { if (q - p < 70) bad(errors, (p + q) / 2, 'This tunnel is too short. Mark the next point as tunnel too.'); if (q - p > 900) bad(warns, (p + q) / 2, 'This is a very long tunnel.'); if (p < 110 || q > L - 150) bad(errors, p < 110 ? p : q, 'Keep tunnels away from the start line.'); });
  // shortcuts
  t.splits.forEach((c, i) => {
    const at = (c.a + c.b) / 2; if (c.turn < 0.9) bad(errors, at, `A shortcut needs a bigger bend: this one turns ${Math.round(c.turn * 57.3)}°. Aim for 55° or more.`); if (c.peak > 1 / 135) bad(errors, at, `This bend is too tight for a shortcut: ${Math.round(1 / c.peak)} m radius. Needs 135 m or more.`);
    if (c.a < 100 || c.b > L - 255) bad(errors, at, 'This shortcut runs into the start straight. Use a bend further away.');
    if (t.splits.some((o, j) => j > i && o.a < c.b + 40 && o.b > c.a - 40)) bad(errors, at, 'Two shortcuts overlap.'); if (tubes.some(([p, q]) => p < c.gapB - 150 && q > c.gapA + 140)) bad(errors, at, 'A shortcut and a tunnel overlap. Tick “shortcut in a tunnel” instead.');
  });
  // jumps need a straight run-up and somewhere clear to come down
  const all = [...t.jumps, ...t.hops].sort((p, q) => p.s - q.s); all.forEach((j, i) => {
    const to = j.hop ? 62 : (j.gap || 0) + 125; let k = 0; for (let d = -j.L; d <= to; d += 5) k = Math.max(k, Math.abs(t.scalar(t.k, j.s + d))); if (k > 0.0042) bad(errors, j.s, 'This jump needs a straighter run. Move it to the start of a straight, or ease the bend.');
    if (j.s - j.L < 110 || j.s + to > L - 260) bad(errors, j.s, 'This jump is too close to the start line.'); if (tubes.some(([p, q]) => p < j.s + to && q > j.s - j.L - 10)) bad(errors, j.s, 'Keep jumps out of tunnels.'); if (t.splits.some(c => c.a < j.s + (j.gap || 0) + 40 && c.b > j.s - j.L)) bad(errors, j.s, 'This jump overlaps a shortcut.');
    const n = all[i + 1]; if (n && n.s - n.L < j.s + (j.gap || 0) + 55) bad(errors, n.s, 'These jumps are too close together.');
  });
  return { errors: errors.sort((x, y) => x.s - y.s).slice(0, 30), warns: warns.sort((x, y) => x.s - y.s).slice(0, 30), length: L, track: t, tubes };
}
// the computer drives it alone, to see that it flows and how long a lap takes
export function trialRun(track, cls = 1) {
  const r = new Race(track, { cls, laps: 2, trial: true, rnd: () => 0.5 }), m = r.me; m.item = null; r.state = 'race'; let T = 0, hits = [], wrecks = 0, top = 0;
  while (!m.finish && T < 420) { T += 1 / 60; r.think(m, 1 / 60); m.in.thrust = 1; r.update(1 / 60); top = Math.max(top, m.vs); for (const e of r.events) { if (e.type === 'wall') hits.push(track.wrap(m.dist)); if (e.type === 'wreck') wrecks++; } }
  return { ok: !!m.finish, lap: m.laps.length ? Math.min(...m.laps) : 0, hits, wrecks, top: top * 3.6, cls: CLASSES[cls].name };
}
// turn a built-in track into points, as a starting shape for a new one
export function toPoints(def, gap = 118) {
  const t = new Track(def), n = Math.max(8, Math.round(t.length / gap)), o = []; for (let i = 0; i < n; i++) { const s = i / n * t.length, f = t.frame(s); o.push({ x: f.p[0], z: f.p[2], y: f.p[1], w: t.scalar(t.w, s), tun: t.scalar(t.tun, s) > 0.5 ? 1 : 0 }); }
  for (const c of t.splits) { const i = Math.round((c.a + c.b + 65) / 2 / t.length * n) % n; o[i].cut = 1; o[i].ctun = c.tun ? 1 : 0; o[i].cel = 6; }
  const js = [...t.jumps, ...t.hops].map(j => ({ i: Math.round(j.s / t.length * n) % n, k: j.hop ? 3 : j.drop ? 2 : 1 }));
  // points sit a little outside the curve so it passes where the original did
  for (let k = 0; k < 2; k++) { const { raw, SUB } = spline2(o); o.forEach((p, i) => { const c = raw[i * SUB], s = i / n * t.length, f = t.frame(s); p.x += f.p[0] - c.x; p.z += f.p[2] - c.z; p.y += f.p[1] - c.y; }); }
  const c = cleanTrack({ theme: def.theme, laps: def.laps, points: o }), was = checkTrack(c).errors.length; for (const j of js) { const p = c.points[j.i]; if (p.jump || p.cut || p.tun) continue; p.jump = j.k; if (checkTrack(c).errors.length > was) delete p.jump; } return c;
}
import { spline as spline2 } from './track.js';
