import { jumpHigh, jumpWait } from './upgrades.js';
// Tricks, the same rules in races and in the arena. They have buttons of their own, so steering is always steering, in the air too, and what
// you are doing with everything else decides which trick it is. All of it is for the air only. s.trick, minus for the left-handed kind:
//   1 roll         a roll button. Hold it and the ship stays on its edge until you let go, or until it has to come round to land
//   2 loop         the flip button, both roll buttons together, or jump again once the jump is spent
//   3 corkscrew    a roll while steering hard the same way: it goes round the outside of a barrel, and carries you sideways
//   4 flat spin    a flip while steering hard. For a moment you face backwards, and so do your guns
//   5 cobra        both brakes: the nose rears up, the speed goes, and whoever was behind you isn't any more
// Pressing again starts another as soon as the last is done. Every one that gets all the way round counts, whatever happens to the next.
// the jump button. Gives back how high to go when it fires, or 0. Pressed a moment early it still counts, and it fires once per press and once per flight.
// s.hopT: seconds until the next. s.hopW: how long that was to begin with
export function jumping(s, i, dt, ok) {
  s.hopT = Math.max(0, (s.hopT || 0) - dt); const on = !!i.jump; if (on && s.jh === 0) { if (s.human && s.fly && s.flyT > 0.12 && (s.hopped || s.hopT > 0)) want(s, turned(i) ? SPIN * turned(i) : LOOP); else s.jq = 0.16; } s.jh = on ? 1 : 0; s.jq = Math.max(0, (s.jq || 0) - dt); if (!s.fly) s.hopped = 0;
  if (!ok || !s.jq || s.hopT || s.hopped) return 0; const n = (s.up && s.up[6]) || 0; s.jq = 0; s.hopped = 1; s.hopT = s.hopW = jumpWait(n); return jumpHigh(n);
}
// flying over the top of somebody
export function leapfrog(s, o, gap, dx, up) { const m = s.past || (s.past = {}), was = m[o.id]; m[o.id] = s.fly && Math.abs(gap) < 40 ? gap : undefined; return s.fly && s.hopped && was > 0 && gap <= 0 && Math.abs(dx) < 4.6 && up > 2 && !o.wreckT; }
// coming down on top of somebody. up: how far above them, down: how fast the space between is closing
export const onTop = (s, o, gap, dx, up, down) => s.fly && s.flyT > 0.16 && down > 4 && up > 0.4 && up < 3 && Math.abs(gap) < 6 && Math.abs(dx) < 3.3 && !o.wreckT && !o.finish && !o.out && !o.lane && !(o.inv > 0);
// how fast to be going to come down on somebody gap metres ahead: catch them up, or ease off if already past the middle
export const drawn = (v, to, gap, dt) => { const w = to + gap * 2.8; return w > v || gap < 1.5 ? v + clip(w - v, 30) * Math.min(1, dt * 6) : v; }, clip = (v, m) => Math.max(-m, Math.min(m, v));
export const LOOP = 2, CORK = 3, SPIN = 4, COBRA = 5, EDGE = 6, NAMES = ['', 'Barrel roll', 'Loop', 'Corkscrew', 'Flat spin', 'Cobra', 'Knife edge'];
const LONG = [0, 0.62, 0.85, 0.82, 0.74, 0.95], STOP = [0, 0.326, 0, 0, 0, 0.5], WAYS = [LOOP, 1, -1, 1, -1, CORK, -CORK, SPIN, -SPIN, COBRA], turned = i => (Math.abs(i.steer) > 0.62 ? Math.sign(i.steer) : 0);
export const anyTrick = r => WAYS[Math.floor(r * WAYS.length)]; // for the computer's ships
const want = (s, k) => { s.q = k; s.qT = 0.26; };
// a controller or a keyboard has the roll buttons and the airbrakes on the same keys. In the air they only roll, and braking is the trigger's job
export const inAir = (s, i) => (s.fly && i.duo ? { ...i, abL: i.brk || 0, abR: i.brk || 0 } : i);
// what has just been pressed. A press a moment before leaving the road still counts, unless the button was busy being an airbrake
export function holding(s, i, dt) {
  s.flopT = Math.max(0, (s.flopT || 0) - dt); if (!s.human) return; s.qT = Math.max(0, (s.qT || 0) - dt); if (!s.qT) s.q = 0;
  const r = Math.abs(i.roll || 0) > 0.5 ? Math.sign(i.roll) : 0, f = i.loop ? 1 : 0, b = !r && !f && Math.min(i.abL, i.abR) > 0.6 ? 1 : 0, h = turned(i); let k = 0;
  if (f && !s.f0) k = h ? SPIN * h : LOOP; else if (r && r !== s.r0) k = h === r ? CORK * r : r; else if (b && !s.b0 && s.fly) k = COBRA; if (k && (s.fly || !i.duo)) want(s, k); s.r0 = r; s.f0 = f; s.b0 = b;
}
// left: about how long until it is down. Nothing starts in the last moment. Anything else is the pilot's risk
export function rolling(s, i, dt, { wait = 0.06, time = 0.62, left = 9, begin }) {
  const go = k => { s.trick = k; s.tk = 0; s.held = 0; s.q = s.next = 0; begin(); }, abs = Math.abs;
  if (s.human && !s.finish && s.flyT > wait && s.q) {
    if (!s.trick) { if (left > 0.3) go(s.q); }
    // two fingers never land together: a roll that has only just begun turns into the flip that was meant
    else if (i.loop === 1 && (s.q === LOOP || abs(s.q) === SPIN) && (abs(s.trick) === 1 || abs(s.trick) === CORK) && s.tk < 0.34) go(s.q);
    else { s.next = s.q; s.q = 0; }
  }
  if (!s.trick) return; const k = abs(s.trick), L = k === 1 || k === CORK ? LONG[k] * time / 0.62 : LONG[k], H = STOP[k]; let n = s.tk + dt / L;
  if (H && s.human && s.tk <= H && n >= H && (k === 1 ? s.r0 === s.trick : s.b0) && left > L * (1 - H) + 0.12 && s.held < 5) { n = H; s.held += dt; }
  s.tk = Math.min(1, n); if (s.tk < 1) return; done(s, k); s.trick = s.next && (!s.human || left > 0.3) ? s.next : 0; s.tk = s.held = s.next = 0; if (s.trick) begin();
}
const done = (s, k) => { s.rolls = (s.rolls || 0) + 1; (s.did || (s.did = [])).push(k); if (k === 1 && s.held > 0.25) { s.did.push(EDGE); s.edge = (s.edge || 0) + s.held; } };
export const onEdge = s => Math.abs(s.trick) === 1 && s.held > 0.05 && s.tk <= STOP[1];
// going round fast enough to knock things away
export const whirling = s => (Math.abs(s.trick) === 1 || Math.abs(s.trick) === CORK) && s.tk > 0.04 && s.tk < 0.92 && !onEdge(s);
export const backwards = s => Math.abs(s.trick) === SPIN && s.tk > 0.28 && s.tk < 0.72;
// how a ship is turned, a radians into trick k: up, round and over, and how far it is from where it would be
export function pose(k, a, o) {
  const d = Math.sign(k), S = Math.sin(a), C = 1 - Math.cos(a), h = Math.sin(a / 2); o.x = o.y = o.z = o.up = o.on = o.side = 0;
  switch (Math.abs(k)) {
    case 1: o.z = -d * a; break; case LOOP: o.x = a; o.up = 1.7 * C; o.on = 1.7 * S; break;
    case CORK: o.z = -d * a; o.up = 1.5 * C; o.side = -d * 1.5 * S; o.y = -d * 0.30 * h; o.x = 0.16 * S; break;
    case SPIN: o.y = -d * a; o.z = -d * 0.30 * h; o.x = 0.10 * h; o.up = 0.5 * h; break;
    case COBRA: o.x = 1.36 * h; o.up = 0.9 * h; o.z = 0; break;
  } return o;
}
export const turnOf = s => 6.28318 * (s.tk * s.tk * (3 - 2 * s.tk));
// back on the ground: how many to pay for, how many of them were loops, and which they were. bad: caught part way round, 1 when flat on its back
export function rolled(s, near = 0.9) { const k = Math.abs(s.trick), last = s.trick && s.tk > near; if (last) done(s, k); const did = s.did || [], bad = s.human && s.trick && !last && s.tk > 0.1 ? Math.max(0.15, Math.sin(Math.PI * s.tk) * (k > CORK ? 0.75 : 1)) : 0, what = s.trick, at = s.tk, n = s.rolls || 0, l = did.filter(q => q === LOOP).length, hold = s.edge || 0; s.trick = s.tk = 0; noRolls(s); return { n, l, bad, what, at, did, hold }; }
// what landing part way round costs: speed, a little shield and a moment out of control. It never finishes anybody off
export const FLOP = 0.7; // how long the ship takes to come the rest of the way round, scraping and slewing about
export function botch(s, { bad: k, what, at }) { s.boostT = 0; s.flopT = FLOP; s.flop = [what, 6.28318 * (1 - at * at * (3 - 2 * at)), k]; s.vs *= 0.88 - 0.24 * k; if (s.shieldT > 0) return; s.stun = Math.max(s.stun, 0.35 + 0.4 * k); s.energy = Math.min(s.energy, Math.max(8, s.energy - 6 - 8 * k)); }
// different tricks in one flight are worth more: twice, three times, or four times with four kinds
export const mixed = did => Math.max(1, Math.min(4, new Set(did.filter(k => k !== EDGE)).size));
export const noRolls = s => { s.rolls = s.next = s.held = s.edge = 0; s.did = null; };
// what another player's computer says a ship is doing, played back here
export function mirror(s, F, dt) { const k = (F >> 11) & 7, tr = F & 256 ? -k : k, still = F & 128 ? 1 : 0; if (tr && (!s.trick || (tr !== s.trick && s.tk > 0.5))) { s.trick = tr; s.tk = 0; } if (s.trick) { const j = Math.abs(s.trick); s.tk = Math.min(still && tr === s.trick ? STOP[j] || 1 : 1, s.tk + dt / (LONG[j] || 0.62)); s.held = still ? 0.3 : 0; if (s.tk >= 1 && !tr) s.trick = 0; } }
export const trickBits = s => (s.trick ? (Math.abs(s.trick) << 11) | (s.trick < 0 ? 256 : 0) | (s.held > 0 && s.tk <= STOP[Math.abs(s.trick)] ? 128 : 0) : 0);
