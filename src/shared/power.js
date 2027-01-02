// Each ship's special: one thing it can do that the others can't, on a button of its own, in every race and every fight. It fills up as
// you fly. What each one does to the flying is in sim.js and duel.js; this says what they are, how long they last, and when to use one.
export const POWERS = {
  burn: { k: 'burn', name: 'Afterburner', what: 'A long burst of speed.', T: 4, col: '#ff8a3a', ico: 'M15 2c1 6 8 8 8 16a8 8 0 0 1-16 0c0-4 2-6 4-8 0 3 1 4 2 4 2 0 2-6 2-12z' },
  shock: { k: 'shock', name: 'Shockwave', what: 'Stalls every ship close to you.', T: 0.7, col: '#a8ff4a', ico: 'M15 11a4 4 0 1 0 .01 0zM15 5a10 10 0 1 0 .01 0zm0 2a8 8 0 1 1-.01 0zM15 0a15 15 0 1 0 .01 0zm0 2a13 13 0 1 1-.01 0z' },
  ram: { k: 'ram', name: 'Battering ram', what: 'Nothing stops you. Smash through obstacles and rivals.', T: 5, col: '#ff5a78', ico: 'M3 11h11V5l13 10-13 10v-6H3zM3 5h7v3H3zM3 22h7v3H3z' },
  glide: { k: 'glide', name: 'Glide', what: 'Take off and sail over everyone.', T: 5, col: '#3affe0', ico: 'M15 5l13 13-9-2-4 7-4-7-9 2zM7 25h16v2H7z' },
  ghost: { k: 'ghost', name: 'Ghost', what: 'Pass straight through ships and obstacles.', T: 5, col: '#a98aff', ico: 'M15 2a10 10 0 0 1 10 10v16l-4-3-3 3-3-3-3 3-3-3-4 3V12A10 10 0 0 1 15 2zm-4 8a2.4 2.4 0 1 0 .01 0zm8 0a2.4 2.4 0 1 0 .01 0z' },
};
// ships that have gone, and ones people built, get the plainest
export const powerOf = t => POWERS[t && t.use] || POWERS.burn;
// seconds from empty to full
export const powerWait = n => 25 - n;
// is it on, and is it this one
export const using = (s, k) => s.powT > 0 && powerOf(s.team).k === k;
// fill it up, or count down the one in use. True at the moment one ends
export function charge(s, dt) { if (s.powT > 0) { s.powT = Math.max(0, s.powT - dt); return !s.powT; } if (!s.wreckT && !s.finish) s.pow = Math.min(1, s.pow + dt / powerWait((s.up && s.up[0]) || 0)); return false; }
// how far a shockwave reaches, how high a glide goes, and how hard a computer ship's ram hits somebody playing
export const SHOCK = 48, GLIDE = 10.5, KNOCK = 34;
