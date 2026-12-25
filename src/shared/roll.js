// Barrel rolls, the same rules in races and dogfights. Pressing a side starts one. Pressing again, either way, starts another: straight
// away if the last is done, or as soon as it is. Every roll that gets all the way round counts, whatever happens to the next.
export function rolling(s, i, dt, { wait = 0.06, time = 0.62, steer = false, begin }) {
  if (s.human && !s.finish && s.flyT > wait) {
    const l = i.abL > 0.6, r = i.abR > 0.6, want = l !== r ? (r ? 1 : -1) : steer && Math.abs(i.steer) > 0.96 ? Math.sign(i.steer) : 0, held = Math.max(i.abL, i.abR, steer ? Math.abs(i.steer) : 0) >= 0.45;
    if (want && want !== s.side) { if (s.trick) s.next = want; else { s.trick = want; s.tk = 0; begin(); } }
    if (want || !held) s.side = want;
  }
  if (!s.trick) return; s.tk = Math.min(1, s.tk + dt / time); if (s.tk < 1) return;
  s.rolls = (s.rolls || 0) + 1; s.trick = s.next || 0; s.tk = s.next = 0; if (s.trick) begin();
}
// back on the ground: how many to pay for
export function rolled(s, near = 0.94) { const n = (s.rolls || 0) + (s.trick && s.tk > near ? 1 : 0); s.trick = s.tk = 0; noRolls(s); return n; }
export const noRolls = s => { s.rolls = s.side = s.next = 0; };
