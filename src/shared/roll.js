// Barrel rolls and loops, the same rules in races and in the arena. Pressing a side starts a roll. Pressing again, either way, starts another:
// straight away if the last is done, or as soon as it is. Holding both sides at once is a loop, and that works from the ground too.
// Every one that gets all the way round counts, whatever happens to the next. s.trick: 1 or -1 a roll that way, 2 a loop.
export const LOOP = 2, LOOPT = 0.85;
// how long both sides have been held. A button of its own (in.loop 2) doesn't have to prove it wasn't just a change of hands
export function holding(s, i, dt) { if (!i.loop || !s.human) { s.both = 0; s.spent = 0; } else s.both = i.loop > 1 ? 1 : (s.both || 0) + dt; }
// time to leave the ground for a loop? Once for each press, so holding on afterwards is still the brake
export function pullUp(s, now) { if (!(s.both > 0.13) || s.spent || s.fly || s.finish || s.wreckT || s.stun > 0 || (s.loopAt || 0) > now) return false; s.loopAt = now + 2.6; s.spent = 1; return true; }
export function rolling(s, i, dt, { wait = 0.06, time = 0.62, steer = false, begin }) {
  if (s.human && !s.finish && s.flyT > wait) {
    const l = i.abL > 0.6, r = i.abR > 0.6, held = i.loop || Math.max(i.abL, i.abR, steer ? Math.abs(i.steer) : 0) >= 0.45; let want = i.loop ? (s.both > 0.05 ? LOOP : 0) : l !== r ? (r ? 1 : -1) : steer && Math.abs(i.steer) > 0.96 ? Math.sign(i.steer) : 0;
    if (s.side === LOOP && held && want) want = LOOP; // letting go of one side before the other isn't a roll
    // fingers never land together: a roll that has only just begun turns into the loop that was meant
    if (want === LOOP && s.side !== LOOP && Math.abs(s.trick) === 1 && s.tk < 0.34) { s.trick = LOOP; s.tk = 0; begin(); }
    else if (want && want !== s.side) { if (s.trick) s.next = want; else { s.trick = want; s.tk = 0; begin(); } }
    if (want === LOOP) s.spent = 1; if (want || !held) s.side = want;
  }
  if (!s.trick) return; s.tk = Math.min(1, s.tk + dt / (s.trick === LOOP ? LOOPT : time)); if (s.tk < 1) return;
  s.rolls = (s.rolls || 0) + 1; if (s.trick === LOOP) s.loops = (s.loops || 0) + 1; s.trick = s.next || 0; s.tk = s.next = 0; if (s.trick) begin();
}
// back on the ground: how many to pay for, and how many of them were loops
export function rolled(s, near = 0.94) { const last = s.trick && s.tk > near ? 1 : 0, n = (s.rolls || 0) + last, l = (s.loops || 0) + (last && s.trick === LOOP ? 1 : 0); s.trick = s.tk = 0; noRolls(s); return { n, l }; }
export const noRolls = s => { s.rolls = s.loops = s.side = s.next = 0; };
// what another player's computer says a ship is doing, played back here
export function mirror(s, F, dt) { const tr = (F & 384) === 384 ? LOOP : F & 128 ? 1 : F & 256 ? -1 : 0; if (tr && (!s.trick || (tr !== s.trick && s.tk > 0.5))) { s.trick = tr; s.tk = 0; } if (s.trick) { s.tk = Math.min(1, s.tk + dt / (s.trick === LOOP ? LOOPT : 0.62)); if (s.tk >= 1 && !tr) s.trick = 0; } }
export const trickBits = s => (s.trick === LOOP ? 384 : s.trick > 0 ? 128 : s.trick < 0 ? 256 : 0);
