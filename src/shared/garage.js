// The ships, how they are painted, and the short codes that say what somebody is flying. Shared by the game, the phone controller,
// the website and the server. Places in these lists are saved in codes, so only ever add to the end.
import { levelCost, levelOf } from './upgrades.js';
import { COURSES, OLDKEYS } from './feats.js';

// ---- every ship there has been. c: main, second and trim colours. pat: the paint job it leaves the yard in. use: its special (power.js).
// gun: what it carries in a fight. Only the five in FLEET can be flown now, all of them free. The rest are kept so that
// old moments, and friends on an older version, still show the right ship
export const CRAFT = [
  { id: 'kestrel', glow: '#ff7a3a', use: 'burn', gun: 0, name: 'Kestrel', from: 'Lisbon Yard', speed: 0.55, accel: 0.6, handling: 0.7, shield: 0.55, c: ['#f2efe8', '#ff4a1c', '#17181c'] },
  { id: 'oortworks', glow: '#ffd23a', name: 'Oortworks', from: 'Tromso Yard', speed: 0.95, accel: 0.4, handling: 0.35, shield: 0.5, c: ['#1d2a6b', '#f7c81e', '#e9ecf5'] },
  { id: 'mamba', glow: '#a8ff4a', use: 'shock', gun: 1, name: 'Mamba Nine', from: 'Nairobi Yard', speed: 0.45, accel: 0.95, handling: 0.9, shield: 0.25, c: ['#0f3d33', '#b8f03a', '#0b1413'] },
  { id: 'taiga', glow: '#ff5a78', use: 'ram', gun: 2, name: 'Taiga Heavy', from: 'Harbin Yard', speed: 0.7, accel: 0.35, handling: 0.4, shield: 1, c: ['#c01f3c', '#ffe9dc', '#2a0d14'] },
  { id: 'hornet', tier: 1, glow: '#ffc21a', name: 'Hornet', from: 'Osaka Yard', what: 'Two booms, four wings and a sting', speed: 0.5, accel: 0.9, handling: 0.85, shield: 0.35, c: ['#f2b21c', '#17181c', '#f2efe8'], pat: 4, num: 4 },
  { id: 'manta', glow: '#3affe0', use: 'glide', gun: 3, name: 'Manta', from: 'Darwin Yard', what: 'One long wing that breathes', speed: 0.6, accel: 0.5, handling: 0.85, shield: 0.5, c: ['#0c3a4a', '#38d8c8', '#e8f4f0'], pat: 10, num: 12 },
  { id: 'vulcan', tier: 2, glow: '#ff5a1a', name: 'Vulcan', from: 'Detroit Yard', what: 'An engine with a seat bolted to it', speed: 0.8, accel: 1, handling: 0.4, shield: 0.55, c: ['#1b1c20', '#ff4a1c', '#e0a040'], pat: 8, num: 8 },
  { id: 'reliquary', tier: 2, glow: '#ffb84a', name: 'Reliquary', from: 'Reims Yard', what: 'A flying cathedral, windows and all', speed: 0.6, accel: 0.6, handling: 0.65, shield: 1, c: ['#d8d2c4', '#7a1f2a', '#d8a040'], pat: 2, num: 33 },
  { id: 'ophidian', tier: 3, glow: '#9aff3a', name: 'Ophidian', from: 'Manaus Yard', what: 'A folding hood and two fangs', speed: 0.8, accel: 0.85, handling: 0.95, shield: 0.4, c: ['#12261a', '#8af03a', '#e8d8a0'], pat: 9, num: 66 },
  { id: 'wraith', glow: '#8a5aff', use: 'ghost', gun: 4, name: 'Wraith', from: 'Nobody admits to it', what: 'Floating plates round a caged star', speed: 0.75, accel: 0.6, handling: 0.7, shield: 0.4, c: ['#14121c', '#7a4aff', '#c8c0e8'], pat: 11, num: 13 },
  { id: 'seraph', tier: 4, glow: '#ffe08a', name: 'Seraph', from: 'Kyoto Yard', what: 'Six feathered wings and a halo', speed: 0.9, accel: 0.75, handling: 1, shield: 0.65, c: ['#f6f2ea', '#e0a838', '#3a6ad8'], pat: 2, num: 7 },
  { id: 'blacksun', tier: 4, glow: '#ff8a3a', name: 'Black Sun', from: 'Found, not built', what: 'Three gold rings round a dead star', speed: 1, accel: 0.9, handling: 0.8, shield: 0.85, c: ['#0c0c10', '#e08a2a', '#f4d890'], pat: 11, num: 1 },
];
export const FLEET = [0, 2, 3, 5, 9], STOCK = 4; // the first four have a place of their own in a room; the others travel as a painted ship
// somebody flying one that has gone gets the nearest to it
const MOVED = { 1: 0, 4: 2, 6: 3, 7: 3, 8: 2, 10: 5, 11: 9 };
const FINISHES = 7, PATS = 12, TRAILS = 7; // how many of each a painted ship can ask for

// ---- what used to be for sale, and what it cost. Nothing here is charged for any more, so whoever bought it has the points back
const SOLD = { s: [0, 0, 0, 0, 4000, 8000, 15000, 24000, 36000, 52000, 76000, 100000], f: [0, 1000, 2500, 4000, 7000, 10000, 14000], p: [0, 0, 0, 0, 600, 600, 800, 800, 2000, 3000, 3000, 5000], t: [0, 800, 1200, 2500, 4000, 6000, 9000], g: [0, 3000, 5500, 8500, 13000], d: [0, 1500, 3500, 6000, 9500], l: [0, 2000, 4000, 6500, 11000], h: [1200, 2000, 4000, 6000, 8000, 12000], u: [1500, 3000, 6000, 7000], e: [900, 900, 3500, 4500] }, STEP = [400, 900, 1800, 3200, 5000];
export const refund = (ups, own) => (/^[0-5]{6,7}$/.test(ups || '') ? [...ups].reduce((a, n) => a + STEP.slice(0, +n).reduce((x, y) => x + y, 0), 0) : 0) + [...new Set(String(own || '').split(','))].reduce((a, k) => { const m = /^([sfptgdlhue])(\d{1,2})$/.exec(k); return a + ((m && SOLD[m[1]][+m[2]]) || 0); }, 0);
// pilots keep the faces they have. Numbers follow on from the free ones in kit.js
export const FREE = { helmet: 5, suit: 4, extra: 6 }, EXTRA = { helmet: 6, suit: 4, extra: 4 };

// ---- tracks are the one thing still bought, by a short key: 'c1' is the first locked one. One opened at some other price than the
// usual says what was paid: 'c5x900'. j is a track that is usually free, k one built on the website
const PAID = /^([cjk](?:0|[1-9]\d{0,7}))x([1-9]\d{0,4})$/, root = k => k.split('x')[0]; export const isTrackKey = k => /^[cjk]\d/.test(k);
export const priceOf = key => { const k = String(key || ''); if (OLDKEYS.has(root(k))) return 0; const m = PAID.exec(k); if (m) return +m[2]; const c = /^c(\d{1,2})$/.exec(k), i = c && COURSES[+c[1]]; return i ? i.price || 0 : 0; };
// what somebody owns is a list of keys: 'c1,c5x900'
export const readOwn = s => [...new Set(String(s || '').split(','))].filter(k => (PAID.test(k) && !OLDKEYS.has(root(k))) || (priceOf(k) > 0 && String(+k.slice(1)) === k.slice(1))).sort().filter((k, i, l) => !i || root(l[i - 1]) !== root(k));
export const ownCost = s => readOwn(s).reduce((a, k) => a + priceOf(k), 0);
export const spent = (ups, own) => levelCost(levelOf(ups)) + ownCost(own);
export const has = (own, key) => (Array.isArray(own) ? own : readOwn(own)).some(k => root(k) === root(key));

// ---- a painted ship: 2.model.finish.pattern.number.main.second.trim.glow.trail
const SHIP2 = /^2\.(\d{1,2})\.(\d)\.(\d{1,2})\.(\d{1,2})\.([0-9a-f]{6})\.([0-9a-f]{6})\.([0-9a-f]{6})\.([0-9a-f]{6})\.(\d)$/;
export function readCraft(code) {
  const m = SHIP2.exec(String(code || '')); if (!m) return null; const o = { model: +m[1], finish: +m[2], pattern: +m[3], num: +m[4], a: m[5], b: m[6], c: m[7], glow: m[8], trail: +m[9] };
  return CRAFT[o.model] && o.finish < FINISHES && o.pattern < PATS && o.trail < TRAILS ? o : null;
}
export const writeCraft = o => ['2', o.model, o.finish, o.pattern, o.num, o.a, o.b, o.c, o.glow, o.trail].join('.');
export const stockPaint = i => { const q = CRAFT[i]; return { model: i, finish: 0, pattern: 0, num: q.num || 9, a: q.c[0].slice(1), b: q.c[1].slice(1), c: q.c[2].slice(1), glow: q.glow.slice(1), trail: 0 }; };
export function craftTeam(code, name) { const o = readCraft(code), q = o && CRAFT[o.model]; return q ? { ...q, craft: o, code, by: name || '', c: ['#' + o.a, '#' + o.b, '#' + o.c], glow: '#' + o.glow } : null; }
// where everyone has agreed to fly level, one of the dearer old ships is only better looking
export const levelled = t => { const k = ['speed', 'accel', 'handling', 'shield'], n = k.reduce((a, q) => a + t[q], 0); return !t.tier || n < 2.46 ? t : { ...t, ...Object.fromEntries(k.map(q => [q, t[q] * 2.45 / n])) }; };

// ---- six coats of paint for each ship: its own, and five two-tones
const TWO = [['17181c', 'f7c81e', 'f2efe8', 'ffd23a'], ['1d2a6b', 'f2efe8', '17181c', '5aa8ff'], ['1f8a4c', 'f2efe8', '17181c', '7affa8'], ['b6b9bd', 'c01f3c', '17181c', 'ff5a5a'], ['7a4a2a', 'ffb07a', '17181c', 'ffb04a']];
export const coats = i => { const o = stockPaint(i); return [o, ...TWO.map(([a, b, c, glow]) => ({ ...o, a, b, c, glow }))]; };
export const coatCode = (i, k = 0) => (!k && i < STOCK ? '' : writeCraft(coats(i)[k] || stockPaint(i)));
// who turns up in place n of a race with nobody in that seat: one of every ship before there is a second of any, and those in other colours
export const crew = (n, from = 0) => { const i = FLEET[(n + from) % FLEET.length], k = Math.floor(n / FLEET.length), c = coatCode(i, k ? 1 + (n + from) % 5 : 0); return c ? craftTeam(c) : CRAFT[i]; };

// ---- what somebody has chosen, kept with their account: which ship, and the coat each one wears if it isn't the first
export function cleanGear(g) {
  let o = g; if (typeof g === 'string') try { o = JSON.parse(g); } catch (e) { o = null; } o = o && typeof o === 'object' ? o : {}; const coat = {}, i = MOVED[o.ship] !== undefined ? MOVED[o.ship] : o.ship;
  for (const k of FLEET) { const c = o.coat && o.coat[k]; if (Number.isInteger(c) && c > 0 && c < 6) coat[k] = c; } return { ship: FLEET.includes(i) ? i : 0, coat };
}
// the ship they fly, in full, for showing it on the website
export const flown = g => writeCraft(coats(g.ship)[g.coat[g.ship] || 0]);
// the code everyone else needs to see it
export const gearCode = (g, i = g.ship) => coatCode(i, g.coat[i] || 0);
