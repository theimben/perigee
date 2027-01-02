// Points and what they buy. Shared by the game, the phone controller, the website and the server.
// A ship has one level, from 0 to 5, written 'L3'. Before 11.6 there were seven upgrades, written as digits: those now count for nothing,
// and what they cost has been given back (garage.js, refund)
export const MAX = 5, COST = [400, 900, 1800, 3200, 5000];
// the jump: how high in metres, and how many seconds before the next. Everyone has one, and each level makes it bigger and quicker
export const jumpHigh = n => 4.6 + 1.5 * n, jumpWait = n => 7 - 0.8 * n;
export const levelOf = s => { const m = /^L([0-5])$/.exec(String(s || '')); return m ? +m[1] : 0; }, levelCode = n => 'L' + Math.max(0, Math.min(MAX, n | 0)), levelCost = n => COST.slice(0, n).reduce((a, c) => a + c, 0);
// is anything fitted at all
export const total = u => u.reduce((a, n) => a + n, 0);
export const NONE = 'L0', upCode = s => levelCode(levelOf(s));
// what a level does to a ship: engine, steering, armour, ramming, guns, missiles and jump. Guns are for fights only (duel.js), and nobody gets free missiles
export const lifted = n => [n, n, n, n, 0, 0, n], readUps = s => lifted(levelOf(s));
// what computer ships carry, so the race stays a race however far you have got. The same on every phone
export function rivalUps(humans, id) { const a = humans.reduce((t, h) => t + levelOf(h), 0) / (humans.length || 1); return lifted(Math.max(0, Math.min(4, Math.floor(a * 0.8 + ((id * 7) % 5) / 5 * 0.9)))); }

// ---- points
export const PLACE = [0, 300, 220, 160, 120, 90, 70, 50, 40], CLS_K = [1, 1.25, 1.5, 0.8];
// what an event in the race is worth to ship s: [points, label], or null
export function worth(e, s) {
  const mine = e.ship === s, by = e.by === s;
  switch (e.type) {
    case 'wreck': return by && !mine ? e.how === 'squash' ? [e.duel ? 230 : 200, 'Stomp'] : (e.duel ? [180, 'Knockout'] : e.td ? [150, 'Takedown'] : [100, 'Wrecked a rival']) : null;
    case 'hit': return by && !mine && e.real ? [e.kind === 'swarm' || e.kind === 'storm' ? 8 : 30, 'Hit'] : null;
    case 'slam': return by && !mine && e.hit > 6 ? [10, 'Shove'] : null;
    case 'warp': return mine ? [60, 'Black hole'] : null;
    case 'smash': if (mine && e.q.kind === 'alien') return [20, 'Splat']; if (e.q.kind === 'wisp') return mine ? [50, 'Wisp'] : null; if (e.q.kind === 'shade') return mine ? [30, 'Ghost'] : null; if (mine && e.q.kind === 'brick') return e.q.what ? [14, STUFF[e.q.what]] : [Math.min(30, 4 + (e.n || 1) * 2), 'Brick']; if (mine && e.q.kind === 'bug') return [12, 'Doodle']; return mine && !e.gun ? [10, 'Smash'] : mine ? [5, 'Shot through'] : null;
    // what each trick is worth, more for doing them back to back, all of it multiplied by how many different kinds there were
    case 'trick': { if (!mine) return null; const w = e.w || [1], n = Math.min(6, e.n || 1); return [(w.slice(0, 9).reduce((a, k) => a + (TRICK[k] || 0), 0) + 10 * n * (n - 1) + Math.min(60, (e.hold || 0) * 25)) * (e.x || 1), e.x > 1 ? 'Combo' : e.n > 1 ? 'Multi-roll' : TRICKS[w[0]] || 'Barrel roll']; }
    case 'through': return mine ? [20, 'Passed through'] : null;
    case 'swat': return mine ? [50, 'Swat'] : null;
    case 'slap': return mine ? [15, 'Wing slap'] : null;
    case 'slip': return mine ? [60, 'Slipped behind'] : null;
    case 'squeeze': return mine ? [40, 'Squeezed by'] : null;
    case 'parting': return mine ? [30, 'Parting shot'] : null;
    case 'over': return mine ? [25, 'Leapfrog'] : null;
    case 'row': return mine ? [80, 'Row cleared'] : null;
    case 'bumper': return mine ? [15, 'Bumper'] : null;
    case 'jackpot': return mine ? [200, 'Jackpot'] : null;
    case 'tick': return mine ? [30, 'Behind the swing'] : null;
    case 'echo': return mine ? [15, 'Echo'] : null;
    case 'pace': return mine ? [100, 'Beat your echo'] : null;
    case 'under': return mine ? (e.g.type === 'worm' ? [45, 'Under the worm'] : [40, 'Between the feet']) : null;
    case 'token': return mine ? [Math.min(24, 4 + e.n), TOKENS[e.q.line.k] || 'Note'] : null;
    case 'lift': return mine ? (e.geyser ? [35, 'Geyser'] : [20, 'Lift off']) : null;
    case 'hot': return mine ? [10, 'Hot running'] : null;
    case 'pickup': return mine && e.sky ? [40, 'Sky weapon'] : null;
    case 'ring': return mine ? [25, 'Ring'] : null;
    case 'throat': return mine ? [25, 'Through the jaws'] : null;
    case 'flow': return mine && e.v > 0 ? [8, e.f.kind === 'belt' ? 'Belt' : e.f.kind === 'flare' ? 'Hot running' : 'Current'] : null;
    case 'near': return mine ? (e.g && e.g.type === 'bite' ? [50, 'Past the jaws'] : e.g && e.g.type === 'cross' ? (e.g.beast ? [60, 'Ahead of the charge'] : e.g.herd ? [60, 'Ahead of the herd'] : [40, e.g.sc ? 'Got across first' : 'Beat the train']) : [20, 'Close one']) : null;
    case 'crush': return mine ? [60, 'Flattened'] : null;
    case 'sling': return mine ? [20, 'Slingshot'] : null;
    case 'surf': return mine ? [20, 'Surf'] : null;
    case 'pole': return mine ? [Math.min(30, 4 + e.n * 2), 'Gate'] : null;
    case 'round': return mine ? [40, 'Loop road'] : null;
    case 'land': return mine && e.big ? [70, 'Huge leap'] : mine && e.air > 1.2 ? [Math.min(40, Math.round(e.air * 10)), 'Air time'] : null;
    case 'lap': case 'finish': return mine && !e.duel && s.tidy !== false ? [60, 'Clean lap'] : null;
    default: return null;
  }
}
export const TRICKS = ['', 'Barrel roll', 'Loop', 'Corkscrew', 'Flat spin', 'Cobra', 'Knife edge'], TRICK = [0, 30, 45, 45, 45, 45, 15];
const STUFF = { bale: 'Supply pod', stall: 'Market stall', crate: 'Crate' }, TOKENS = { balloon: 'Balloon', apex: 'Apex', lantern: 'Lantern', bit: 'Bit', star: 'Star', amber: 'Amber', dot: 'Dot', zero: 'Zero' };
const MANY = { 'Passed through': 'rivals passed through', Flattened: 'rivals flattened', Zero: 'zeros', Combo: 'trick combos', Corkscrew: 'corkscrews', 'Flat spin': 'flat spins', Cobra: 'cobras', 'Knife edge': 'knife edges', Swat: 'missiles swatted', 'Wing slap': 'wing slaps', 'Slipped behind': 'rivals slipped behind', 'Squeezed by': 'rivals squeezed past', 'Parting shot': 'parting shots', Stomp: 'rivals stomped', Leapfrog: 'rivals jumped', Loop: 'loops', Apex: 'apexes clipped', Lantern: 'lanterns', Bit: 'bits collected', Star: 'stars collected', Amber: 'pieces of amber', 'Supply pod': 'supply pods', 'Market stall': 'market stalls', Crate: 'crates', Geyser: 'geysers ridden', 'Huge leap': 'huge leaps', 'Loop road': 'loops of road', 'Ahead of the herd': 'stampedes beaten', Hit: 'hits', Knockout: 'knockouts', Takedown: 'takedowns', 'Wrecked a rival': 'rivals wrecked', Shove: 'shoves', Smash: 'smashes', Splat: 'aliens splatted', 'Black hole': 'black holes', 'Shot through': 'shot through', 'Barrel roll': 'barrel rolls', Ring: 'rings', 'Sky weapon': 'sky weapons', 'Close one': 'close ones', 'Through the jaws': 'times through the jaws', Belt: 'belts ridden', Current: 'currents ridden', Slingshot: 'slingshots', Surf: 'waves surfed', Gate: 'gates', 'Air time': 'big jumps', 'Clean lap': 'clean laps', Wisp: 'wisps caught', Ghost: 'ghosts scattered', Brick: 'bricks', Doodle: 'doodles', 'Multi-roll': 'multi-rolls', 'Row cleared': 'rows cleared', Bumper: 'bumpers', Jackpot: 'jackpots', 'Behind the swing': 'swings timed', Echo: 'moments in your echo’s wake', 'Beat your echo': 'laps faster than your echo', 'Under the worm': 'times under the worm', 'Between the feet': 'times between the feet', Balloon: 'balloons', Note: 'notes', 'Lift off': 'lift-offs', 'Hot running': 'moments in the heat', 'Beat the train': 'trains beaten' };
// keeps one ship's score through a race
export class Tally {
  constructor(cls, online) { this.k = (CLS_K[cls] || 1) * (online ? 1.5 : 1); this.n = 0; this.got = {}; this.over = false; }
  count(l) { (this.got[l] || (this.got[l] = [0, 0]))[0]++; }
  add(p, label) { p = Math.max(1, Math.round(p * this.k)); this.n += p; const g = this.got[label] || (this.got[label] = [0, 0]); g[0]++; g[1] += p; return p; }
  see(e, s) {
    if (this.over) return null; const mine = e.ship === s; if (mine && e.type === 'power') this.count('Special');
    if (mine && (e.type === 'wreck' || (e.type === 'wall' && e.hit > 10) || (e.type === 'smash' && !e.gun && !['brick', 'bug', 'wisp', 'shade'].includes(e.q.kind)) || e.type === 'gate')) s.tidy = false;
    if ((mine && e.type === 'near' && !e.g) || (e.type === 'smash' && mine && e.q.kind === 'car')) (this.got.Traffic || (this.got.Traffic = [0, 0]))[0]++;
    const w = worth(e, s); if (w && w[1] === 'Stomp') { const k = e.duel ? 'Knockout' : 'Takedown'; (this.got[k] || (this.got[k] = [0, 0]))[0]++; } if (mine && e.type === 'botch') s.tidy = false; if (mine && (e.type === 'lap' || e.type === 'finish')) s.tidy = true; if (w && w[1] === 'Combo') this.count('Multi-roll'); if (mine && e.type === 'trick') for (const k of e.w || []) { const l = TRICKS[k]; if (l && l !== w[1]) this.count(l); if (k === 3) this.count('Barrel roll'); } /* a corkscrew is a barrel roll too */ return w ? [this.add(w[0], w[1]), w[1]] : null;
  }
  end(pos, n, laps, done) { if (this.over) return this.n; if (done && n > 1) this.add((PLACE[pos] || 40) * Math.min(1, laps / 3 + 0.34) * Math.min(1, 0.55 + n * 0.057), ['', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'][pos] + ' place'); this.over = true; return this.n; }
  lines(max = 5) { return Object.entries(this.got).filter(q => q[1][1] > 0).sort((a, b) => b[1][1] - a[1][1]).slice(0, max).map(([l, [c, p]]) => [c > 1 && MANY[l] ? `${c} ${MANY[l]}` : l, p]); }
}
export const CAP = 6000; // the most one race can pay
