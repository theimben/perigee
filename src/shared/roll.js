import { jumpHigh, jumpWait } from './upgrades.js';
// Barrel rolls and loops, the same rules in races and in the arena. Pressing a side starts a roll. Pressing again, either way, starts another:
// straight away if the last is done, or as soon as it is. Holding both sides at once is a loop. All of it is for the air only: on the ground both sides are the brake.
// Every one that gets all the way round counts, whatever happens to the next. s.trick: 1 or -1 a roll that way, 2 a loop.
// the jump button. Gives back how high to go when it fires, or 0. Pressed a moment early it still counts, and it fires once per press and once per flight.
// s.hopT: seconds until the next. s.hopW: how long that was to begin with
export function jumping(s, i, dt, ok) {
  s.hopT = Math.max(0, (s.hopT || 0) - dt); const on = !!i.jump; if (on && s.jh === 0) s.jq = 0.16; s.jh = on ? 1 : 0; s.jq = Math.max(0, (s.jq || 0) - dt); if (!s.fly) s.hopped = 0;
  if (!ok || !s.jq || s.hopT || s.hopped) return 0; const n = (s.up && s.up[6]) || 0; s.jq = 0; s.hopped = 1; s.hopT = s.hopW = jumpWait(n); return jumpHigh(n);
}
// flying over the top of somebody
export function leapfrog(s, o, gap, dx, up) { const m = s.past || (s.past = {}), was = m[o.id]; m[o.id] = s.fly && Math.abs(gap) < 40 ? gap : undefined; return s.fly && s.hopped && was > 0 && gap <= 0 && Math.abs(dx) < 4.6 && up > 2 && !o.wreckT; }
// coming down on top of somebody. up: how far above them, down: how fast the space between is closing
export const onTop = (s, o, gap, dx, up, down) => s.fly && s.flyT > 0.16 && down > 4 && up > 0.4 && up < 3 && Math.abs(gap) < 6 && Math.abs(dx) < 3.3 && !o.wreckT && !o.finish && !o.out && !o.lane && !(o.inv > 0);
// how fast to be going to come down on somebody gap metres ahead: catch them up, or ease off if already past the middle
export const drawn = (v, to, gap, dt) => { const w = to + gap * 2.8; return w > v || gap < 1.5 ? v + clip(w - v, 30) * Math.min(1, dt * 6) : v; }, clip = (v, m) => Math.max(-m, Math.min(m, v));
export const LOOP = 2, LOOPT = 0.85;
// how long both sides have been held. A button of its own (in.loop 2) doesn't have to prove it wasn't just a change of hands
export function holding(s, i, dt) { s.flopT = Math.max(0, (s.flopT || 0) - dt); if (!i.loop || !s.human) s.both = 0; else s.both = i.loop > 1 ? 1 : (s.both || 0) + dt; }
// left: about how long until it is down. One that nobody asked for, from a hard turn or a brake already held at the edge, only starts if there is
// time to finish it, and nothing starts in the last moment, when a finger going down means the corner after the landing. Anything else is the pilot's risk
export function rolling(s, i, dt, { wait = 0.06, time = 0.62, steer = false, left = 9, begin }) {
  const room = (k, soft) => left > (soft ? (k === LOOP ? LOOPT : time) + 0.03 : 0.3); if (Math.max(i.abL, i.abR) < 0.45 && !i.loop) s.fresh = 1;
  if (s.human && !s.finish && s.flyT > wait) {
    const l = i.abL > 0.6, r = i.abR > 0.6, held = i.loop || Math.max(i.abL, i.abR, steer ? Math.abs(i.steer) : 0) >= 0.45; let want = i.loop ? (s.both > 0.05 ? LOOP : 0) : l !== r ? (r ? 1 : -1) : steer && Math.abs(i.steer) > 0.96 ? Math.sign(i.steer) : 0;
    if (s.side === LOOP && held && want) want = LOOP; // letting go of one side before the other isn't a roll
    // fingers never land together: a roll that has only just begun turns into the loop that was meant
    if (want === LOOP && s.side !== LOOP && Math.abs(s.trick) === 1 && s.tk < 0.34 && room(LOOP, !s.fresh)) { s.trick = LOOP; s.tk = 0; begin(); }
    else if (want && want !== s.side) { const soft = !s.fresh || (!i.loop && !l && !r); if (s.trick) { s.next = want; s.soft = soft; } else if (room(want, soft)) { s.trick = want; s.tk = 0; begin(); } }
    if (want || !held) s.side = want;
  }
  if (!s.trick) return; s.tk = Math.min(1, s.tk + dt / (s.trick === LOOP ? LOOPT : time)); if (s.tk < 1) return;
  s.rolls = (s.rolls || 0) + 1; if (s.trick === LOOP) s.loops = (s.loops || 0) + 1; s.trick = s.next && (!s.human || room(s.next, s.soft)) ? s.next : 0; s.tk = s.next = 0; if (s.trick) begin();
}
// back on the ground: how many to pay for, and how many of them were loops. bad: caught part way round, 1 when flat on its back
export function rolled(s, near = 0.9) { const last = s.trick && s.tk > near ? 1 : 0, bad = s.human && s.trick && !last && s.tk > 0.1 ? Math.max(0.15, Math.sin(Math.PI * s.tk)) : 0, what = s.trick, at = s.tk, n = (s.rolls || 0) + last, l = (s.loops || 0) + (last && s.trick === LOOP ? 1 : 0); s.trick = s.tk = 0; noRolls(s); return { n, l, bad, what, at }; }
// what landing part way round costs: speed, a little shield and a moment out of control. It never finishes anybody off
export const FLOP = 0.7; // how long the ship takes to come the rest of the way round, scraping and slewing about
export function botch(s, { bad: k, what, at }) { s.boostT = 0; s.flopT = FLOP; s.flop = [what, 6.28318 * (1 - at * at * (3 - 2 * at)), k]; s.vs *= 0.88 - 0.24 * k; if (s.shieldT > 0) return; s.stun = Math.max(s.stun, 0.35 + 0.4 * k); s.energy = Math.min(s.energy, Math.max(8, s.energy - 6 - 8 * k)); }
// rolls and loops put together in one flight are worth more: twice as much, or three times with two of each
export const mixed = (n, l) => { const r = n - l; return r > 1 && l > 1 ? 3 : r > 0 && l > 0 ? 2 : 1; };
export const noRolls = s => { s.rolls = s.loops = s.side = s.next = s.fresh = s.soft = 0; };
// what another player's computer says a ship is doing, played back here
export function mirror(s, F, dt) { const tr = (F & 384) === 384 ? LOOP : F & 128 ? 1 : F & 256 ? -1 : 0; if (tr && (!s.trick || (tr !== s.trick && s.tk > 0.5))) { s.trick = tr; s.tk = 0; } if (s.trick) { s.tk = Math.min(1, s.tk + dt / (s.trick === LOOP ? LOOPT : 0.62)); if (s.tk >= 1 && !tr) s.trick = 0; } }
export const trickBits = s => (s.trick === LOOP ? 384 : s.trick > 0 ? 128 : s.trick < 0 ? 256 : 0);
