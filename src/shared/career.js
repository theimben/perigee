import { shipTeam } from './kit.js';
// Career mode, planet one. No drawing in here, so the balance can be tested without a screen.
// each event starts on its own street; the circuits themselves are in cerotis-map.js
const VENUES = { centre: 'Guildford Street', town: 'Eastworth Road', abbey: 'Alwyns Lane', weir: 'Weir Road', bridge: 'Chertsey Bridge Road', hill: 'Ruxbury Road', ford: 'Fordwater Road', north: 'Chilsey Green Road', witch: 'St Ann’s Hill Road', round: 'Guildford Road' };
export const CREW = {
  skid: { name: 'Skid', ship: '1.0.0.2.0.14.8d8a86.7a4a2a.17181c.ffb07a.5.6.5.4', pilot: '1.6.0.0.2.3.0.3.0.1.4.7a4a2a.8d8a86' },
  nix: { name: 'Nix', ship: '1.2.0.3.2.31.7b4bd6.17181c.b8f03a.b8f03a.6.6.6.4', pilot: '1.7.7.6.4.3.0.0.0.0.1.7b4bd6.b8f03a' },
  dregs: { name: 'Dregs', ship: '1.3.4.0.5.66.7a4a2a.8d8a86.17181c.ffb07a.4.4.5.10', pilot: '1.6.8.5.2.2.2.0.0.2.4.7a4a2a.17181c' },
  vex: { name: 'Auntie Vex', ship: '1.0.2.4.3.80.ff5f9e.17181c.f2efe8.ff5f9e.6.7.6.4', pilot: '1.7.6.5.4.2.0.1.0.2.3.ff5f9e.17181c' },
  grubb: { name: 'Grubb', ship: '1.3.4.1.6.40.1f8a4c.17181c.f7c81e.f7c81e.6.5.5.8', pilot: '1.6.3.2.2.1.2.0.1.1.0.1f8a4c.f7c81e' },
  mossop: { name: 'Brother Mossop', ship: '1.1.1.5.1.6.0f3d33.f2efe8.b8f03a.b8f03a.7.6.7.4', pilot: '1.6.0.5.3.0.2.0.0.0.5.0f3d33.f2efe8' },
  weir: { name: 'Mother Weir', ship: '1.2.1.4.4.70.1d2a6b.2ec4d6.f2efe8.2ec4d6.7.6.6.5', pilot: '1.7.6.5.2.4.0.1.0.1.2.1d2a6b.2ec4d6' },
  toll: { name: 'The Toller', ship: '1.3.3.3.3.1.c01f3c.17181c.f2efe8.ff4a1c.6.5.6.7', pilot: '1.7.0.0.1.2.1.0.2.2.1.c01f3c.17181c' },
  blanche: { name: 'Blanche', ship: '1.1.2.5.1.99.f2efe8.c01f3c.17181c.ff4a1c.8.7.6.3', pilot: '1.7.4.7.4.3.0.0.0.3.3.f2efe8.c01f3c' },
};
// kind: race = finish high enough, duel = beat one rival, time = lap under the target, wreck = take rivals out
export const EVENTS = [
  { id: 'dash', at: 'centre', name: 'Newcomer’s dash', kind: 'race', cls: 3, laps: 2, top: 3, field: ['skid', 'nix', 'dregs'], ai: 1.02, pay: 250, who: 'skid', say: 'New here? Nobody drives Guildford Street sober. Or slowly.' },
  { id: 'bins', at: 'town', name: 'Bin day', kind: 'wreck', cls: 0, laps: 2, goal: 2, field: ['dregs', 'skid', 'nix', 'vex', 'grubb'], ai: 0.95, pay: 350, who: 'dregs', say: 'Knock two of us into the scenery and I’ll pay you to stop.' },
  { id: 'monk', at: 'abbey', name: 'Matins', kind: 'time', cls: 3, laps: 3, goal: 39, field: [], pay: 400, who: 'mossop', say: 'The abbey has stood in ruins for ages. Let us see if you can stand three laps past it.', need: 1 },
  { id: 'grubb', at: 'weir', name: 'Grubb’s wager', kind: 'duel', cls: 0, laps: 2, field: ['grubb'], ai: 1.06, pay: 500, who: 'grubb', say: 'Your scrap against mine. I should warn you, mine used to be other people’s.', need: 2 },
  { id: 'toll', at: 'bridge', name: 'Toll dodgers', kind: 'race', cls: 0, laps: 2, top: 2, field: ['toll', 'vex', 'skid', 'dregs', 'nix'], ai: 1.07, pay: 700, who: 'toll', say: 'Go near my bridge and you pay. Get round my meadow first and I pay. Those are the rules.', need: 3 },
  { id: 'hill', at: 'hill', name: 'Up the hill', kind: 'time', cls: 0, laps: 2, goal: 44, field: [], pay: 700, who: 'nix', say: 'They say there’s a witch at the top. She has never set a lap time, though.', need: 4 },
  { id: 'weir', at: 'ford', name: 'Weir’s crossing', kind: 'duel', cls: 0, laps: 1, field: ['weir'], ai: 1.1, pay: 900, who: 'weir', say: 'I was racing round Fordwater when it still had water in it, dear.', need: 5 },
  { id: 'fete', at: 'north', name: 'Black Cherry riot', kind: 'wreck', cls: 1, laps: 2, goal: 3, field: ['grubb', 'vex', 'toll', 'dregs', 'skid', 'nix'], ai: 0.97, pay: 1100, who: 'vex', say: 'The town fair starts when somebody’s ship lands in the tombola.', need: 6 },
  { id: 'witch', at: 'witch', name: 'Witching hour', kind: 'race', cls: 1, laps: 2, top: 1, field: ['mossop', 'weir', 'toll', 'vex', 'nix', 'grubb'], ai: 1.05, pay: 1400, who: 'mossop', say: 'We have all decided to be quite unpleasant tonight.', need: 7 },
  { id: 'bell', at: 'round', name: 'The curfew bell', kind: 'duel', cls: 1, laps: 1, field: ['blanche'], ai: 1.05, pay: 3000, who: 'blanche', boss: 1, say: 'When my bell rings, this whole town goes dark. I have never once been late to ring it. Beat me there, and the streets are yours.', need: 9 },
];
export const PARTS = [['speed', 'Engine', 'Top speed'], ['accel', 'Thrusters', 'Getting up to speed'], ['handling', 'Fins', 'Grip and turning'], ['shield', 'Plating', 'Tougher against hits']], COST = [150, 300, 550, 900, 1400];
export const fresh = () => ({ v: 1, rev: 0, cash: 100, lv: { speed: 0, accel: 0, handling: 0, shield: 0 }, won: [], runs: 0, got: '0'.repeat(30), air: '0'.repeat(12), jobs: 0 });
const whole = (v, a, b) => Math.min(b, Math.max(a, Math.round(+v) || 0));
export function tidy(o) { if (typeof o === 'string') { try { o = JSON.parse(o); } catch (e) { return null; } } if (!o || typeof o !== 'object' || !o.lv) return null; const f = fresh(); f.rev = whole(o.rev, 0, 1e6); f.cash = whole(o.cash, 0, 1e6); f.runs = whole(o.runs, 0, 1e6); for (const k in f.lv) f.lv[k] = whole(o.lv[k], 0, 5); f.jobs = whole(o.jobs, 0, 1e6); for (const k of ['got', 'air']) if (typeof o[k] === 'string' && o[k].length === f[k].length && /^[01]+$/.test(o[k])) f[k] = o[k]; f.won = EVENTS.map(e => e.id).filter(id => Array.isArray(o.won) && o.won.includes(id)); return f; }
export const open = (st, e) => st.won.length >= (e.need || 0), venue = e => VENUES[e.at], ordinal = n => ['', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'][n];
export const goal = e => (e.kind === 'race' ? (e.top === 1 ? 'Finish first' : `Finish in the top ${e.top}`) : e.kind === 'duel' ? `Beat ${CREW[e.field[0]].name}` : e.kind === 'time' ? `Fly a lap in under ${e.goal} seconds` : `Wreck ${e.goal} rivals before the finish`);
// your ship is as good as your garage; the look is whatever you like to fly
export const outfit = (st, look) => { const o = Object.create(look); for (const k in st.lv) o[k] = 0.15 + 0.17 * st.lv[k]; o.name = look.name; return o; };
export function enter(race, e, st, look) {
  const me = race.me; me.team = outfit(st, look); me.power = 0.955 + 0.017 * st.lv.speed; me.push = 0.86 + 0.07 * st.lv.accel; race.ships.filter(s => s.bot).forEach((s, i) => { const c = CREW[e.field[i]]; s.name = c.name; s.team = shipTeam(c.ship, c.name); s.crew = e.field[i]; s.power = e.ai || 1; s.ai.skill = e.boss ? 1.02 : 1.006 - i * 0.008; }); race.career = e;  race.pack = e.kind === 'wreck'; me.kos = 0;
}
export function judge(e, race) { const me = race.me, best = me.laps.length ? Math.min(...me.laps) : 0, wins = { race: () => me.rank <= e.top, duel: () => me.rank === 1, time: () => best > 0 && best <= e.goal, wreck: () => me.kos >= e.goal }; return !!(me.finish && wins[e.kind]()); }
export function settle(st, e, race) {
  const me = race.me, won = judge(e, race), first = won && !st.won.includes(e.id), lines = []; const add = (t, n) => { if (n > 0) lines.push([t, Math.round(n)]); };
  if (won) add(first ? 'Prize' : 'Repeat prize', first ? e.pay : e.pay * 0.35); else if (me.finish) add(e.field.length > 1 && me.rank <= 3 ? ordinal(me.rank) + ' place' : 'For turning up', e.pay * (e.field.length > 1 && me.rank <= 3 ? 0.3 : 0.15)); add(me.kos === 1 ? '1 rival wrecked' : me.kos + ' rivals wrecked', Math.min(me.kos, 12) * 20);
  const sum = lines.reduce((a, l) => a + l[1], 0); st.cash += sum; st.runs++; st.rev++; if (first) st.won = [...st.won, e.id]; return { won, first, lines, sum, rank: me.rank, best: me.laps.length ? Math.min(...me.laps) : 0, tds: me.tds, kos: me.kos, n: race.ships.length, time: me.finish };
}
export function buy(st, k) { const l = st.lv[k], c = COST[l]; if (l > 4 || st.cash < c) return false; st.cash -= c; st.lv[k]++; st.rev++; return true; }
// the bits between races: hidden cherries, ramps and parcel money. Each returns what it paid
export const found = s => s.split('1').length - 1;
export function pick(st, i) { if (st.got[i] !== '0') return 0; st.got = st.got.slice(0, i) + '1' + st.got.slice(i + 1); const n = found(st.got), pay = n === st.got.length ? 1500 : n % 10 === 0 ? 250 : 40; st.cash += pay; st.rev++; return pay; }
export function jump(st, i) { if (st.air[i] !== '0') return 0; st.air = st.air.slice(0, i) + '1' + st.air.slice(i + 1); st.cash += 60; st.rev++; return 60; }
export function earn(st, n, done) { st.cash += n; if (done) st.jobs++; st.rev++; }
// two copies of a save: whatever was found on either stays found
export const join = (a, b) => { if (b) for (const k of ['got', 'air']) a[k] = [...a[k]].map((v, i) => (v === '1' || b[k][i] === '1' ? '1' : '0')).join(''); return a; };
