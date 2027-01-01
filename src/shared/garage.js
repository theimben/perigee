// What the garage sells, and the short codes that say what somebody has fitted. Shared by the game, the phone controller,
// the website and the server. Places in these lists are saved in codes, so only ever add to the end.
import { costOf, readUps } from './upgrades.js';
import { COURSES, OLDKEYS } from './feats.js';

// ---- vehicles. The first four are free. c: main, second and trim colours. pat: the paint job they leave the yard in
export const CRAFT = [
  { id: 'kestrel', glow: '#ff7a3a', name: 'Kestrel', from: 'Lisbon Yard', speed: 0.55, accel: 0.6, handling: 0.7, shield: 0.55, c: ['#f2efe8', '#ff4a1c', '#17181c'] },
  { id: 'oortworks', glow: '#ffd23a', name: 'Oortworks', from: 'Tromso Yard', speed: 0.95, accel: 0.4, handling: 0.35, shield: 0.5, c: ['#1d2a6b', '#f7c81e', '#e9ecf5'] },
  { id: 'mamba', glow: '#a8ff4a', name: 'Mamba Nine', from: 'Nairobi Yard', speed: 0.45, accel: 0.95, handling: 0.9, shield: 0.25, c: ['#0f3d33', '#b8f03a', '#0b1413'] },
  { id: 'taiga', glow: '#ff5a78', name: 'Taiga Heavy', from: 'Harbin Yard', speed: 0.7, accel: 0.35, handling: 0.4, shield: 1, c: ['#c01f3c', '#ffe9dc', '#2a0d14'] },
  { id: 'hornet', price: 4000, tier: 1, glow: '#ffc21a', name: 'Hornet', from: 'Osaka Yard', what: 'Two booms, four wings and a sting', speed: 0.5, accel: 0.9, handling: 0.85, shield: 0.35, c: ['#f2b21c', '#17181c', '#f2efe8'], pat: 4, num: 4 },
  { id: 'manta', price: 8000, tier: 1, glow: '#3affe0', name: 'Manta', from: 'Darwin Yard', what: 'One long wing that breathes', speed: 0.75, accel: 0.55, handling: 0.85, shield: 0.5, c: ['#0c3a4a', '#38d8c8', '#e8f4f0'], pat: 10, num: 12 },
  { id: 'vulcan', price: 15000, tier: 2, glow: '#ff5a1a', name: 'Vulcan', from: 'Detroit Yard', what: 'An engine with a seat bolted to it', speed: 0.8, accel: 1, handling: 0.4, shield: 0.55, c: ['#1b1c20', '#ff4a1c', '#e0a040'], pat: 8, num: 8 },
  { id: 'reliquary', price: 24000, tier: 2, glow: '#ffb84a', name: 'Reliquary', from: 'Reims Yard', what: 'A flying cathedral, windows and all', speed: 0.6, accel: 0.6, handling: 0.65, shield: 1, c: ['#d8d2c4', '#7a1f2a', '#d8a040'], pat: 2, num: 33 },
  { id: 'ophidian', price: 36000, tier: 3, glow: '#9aff3a', name: 'Ophidian', from: 'Manaus Yard', what: 'A folding hood and two fangs', speed: 0.8, accel: 0.85, handling: 0.95, shield: 0.4, c: ['#12261a', '#8af03a', '#e8d8a0'], pat: 9, num: 66 },
  { id: 'wraith', price: 52000, tier: 3, glow: '#8a5aff', name: 'Wraith', from: 'Nobody admits to it', what: 'Floating plates round a caged star', speed: 0.9, accel: 0.8, handling: 0.9, shield: 0.45, c: ['#14121c', '#7a4aff', '#c8c0e8'], pat: 11, num: 13 },
  { id: 'seraph', price: 76000, tier: 4, glow: '#ffe08a', name: 'Seraph', from: 'Kyoto Yard', what: 'Six feathered wings and a halo', speed: 0.9, accel: 0.75, handling: 1, shield: 0.65, c: ['#f6f2ea', '#e0a838', '#3a6ad8'], pat: 2, num: 7 },
  { id: 'blacksun', price: 100000, tier: 4, glow: '#ff8a3a', name: 'Black Sun', from: 'Found, not built', what: 'Three gold rings round a dead star', speed: 1, accel: 0.9, handling: 0.8, shield: 0.85, c: ['#0c0c10', '#e08a2a', '#f4d890'], pat: 11, num: 1 },
];
export const STOCK = 4, TIERS = ['', 'Street', 'Pro', 'Elite', 'Legend'];
export const FINISHES = [{ name: 'Gloss' }, { name: 'Matt', price: 1000 }, { name: 'Metal flake', price: 2500 }, { name: 'Raw carbon', price: 4000 }, { name: 'Chrome', price: 7000 }, { name: 'Gold leaf', price: 10000 }, { name: 'Colour shift', price: 14000 }];
export const PATS = [{ name: 'Works colours' }, { name: 'Plain' }, { name: 'Dipped nose' }, { name: 'Racing stripes' }, { name: 'Chevrons', price: 600 }, { name: 'Split', price: 600 }, { name: 'Checker', price: 800 }, { name: 'Zebra', price: 800 }, { name: 'Flames', price: 2000 }, { name: 'Dragon scales', price: 3000 }, { name: 'Circuit', price: 3000 }, { name: 'Galaxy', price: 5000 }];
export const TRAILS = [{ name: 'Plain' }, { name: 'Wide', price: 800 }, { name: 'Morse', price: 1200 }, { name: 'Embers', price: 2500 }, { name: 'Stardust', price: 4000 }, { name: 'Lightning', price: 6000 }, { name: 'Rainbow', price: 9000 }];
// ---- weapons. Fights use all of them; in races the main gun and the sidearm still work, the rest start you off with an item
export const GUN_SHOP = [{ name: 'Pulse gun', col: '#ffd98a', r: [1, 1, 0, 0], what: 'Steady and reliable' }, { name: 'Twin lasers', col: '#ff5a5a', r: [0.62, 0.66, 18, 0], price: 3000, what: 'Fast, light and long' }, { name: 'Heavy cannon', col: '#ffb03a', r: [2.5, 2.8, 4, 0], price: 5500, what: 'Slow, but every shot hurts' }, { name: 'Plasma repeater', col: '#7affa8', r: [1.25, 1.35, -8, 1.3], price: 8500, what: 'Short reach, very forgiving aim' }, { name: 'Sunbeam', col: '#8ad8ff', r: [0.4, 0.46, 44, 0], price: 13000, what: 'A solid line of light, further than anything else' }];
export const SIDE_SHOP = [{ name: 'Nothing', what: 'Keep both hands on the wheel' }, { name: 'Flare pistol', col: '#ff8a5a', dmg: 1.4, gap: 0.55, reach: 62, price: 1500, what: 'Your pilot fires at whoever is behind' }, { name: 'Buzz gun', col: '#ffe08a', dmg: 0.62, gap: 0.12, reach: 74, price: 3500, what: 'A stream of small shots at anyone on your tail' }, { name: 'Sawn-off', col: '#ffb060', dmg: 5.2, gap: 1.15, reach: 46, price: 6000, what: 'Get too close behind and regret it' }, { name: 'Ray gun', col: '#8affe0', dmg: 2.7, gap: 0.42, reach: 96, price: 9500, what: 'Reaches a long way back' }];
export const LOAD_SHOP = [{ name: 'Nothing', what: 'Pick everything up as you go' }, { name: 'Mines', price: 2000, item: 'mine', race: 'mines', what: 'Start every life with mines ready' }, { name: 'Shield', price: 4000, item: 'shield', race: 'shield', what: 'Start every life with a shield ready' }, { name: 'Seekers', price: 6500, item: 'seek', race: 'lance', what: 'Start every life with seekers ready' }, { name: 'Swarm', price: 11000, item: 'swarm', race: 'lance', what: 'Start every life with a swarm ready' }];
// ---- the pilot. Numbers follow on from the free ones in kit.js
export const FREE = { helmet: 5, suit: 4, extra: 6 };
export const HEADS = [{ name: 'Cat ears', price: 1200 }, { name: 'Horns', price: 2000 }, { name: 'Crown', price: 4000 }, { name: 'Samurai helmet', price: 6000 }, { name: 'Skull helmet', price: 8000 }, { name: 'Robot head', price: 12000 }];
export const SUITS = [{ name: 'Fur collar', price: 1500 }, { name: 'Light piping', price: 3000 }, { name: 'Plate armour', price: 6000 }, { name: 'Royal sash', price: 7000 }];
export const EXTRAS = [{ name: 'Monocle', price: 900 }, { name: 'War paint', price: 900 }, { name: 'Cyber eye', price: 3500 }, { name: 'Breather mask', price: 4500 }];
export const HEADS0 = ['Bare head', 'Goggled cap', 'Open helmet', 'Closed helmet', 'Bubble'], SUITS0 = ['Plain', 'Lapels', 'Band', 'Split'], EXTRAS0 = ['Bare face', 'Glasses', 'Shades', 'Scar', 'Freckles', 'Headset'];

// everything with a price, by a short key: 's6' is the seventh vehicle, 'g2' the third gun, 'c1' the first locked track
const LISTS = { s: CRAFT, f: FINISHES, p: PATS, t: TRAILS, g: GUN_SHOP, d: SIDE_SHOP, l: LOAD_SHOP, h: HEADS, u: SUITS, e: EXTRAS, c: COURSES };
export const item = key => { const m = /^([a-z])(\d{1,2})$/.exec(String(key || '')); return (m && LISTS[m[1]] && LISTS[m[1]][+m[2]]) || null; };
// a track opened at some other price than the usual one says what was paid: 'c5x900'. j is a track that is usually free, k one built on the website
const PAID = /^([cjk](?:0|[1-9]\d{0,7}))x([1-9]\d{0,4})$/, root = k => k.split('x')[0]; export const isTrackKey = k => /^[cjk]\d/.test(k);
export const priceOf = key => { if (OLDKEYS.has(root(String(key || '')))) return 0; const m = PAID.exec(String(key || '')); if (m) return +m[2]; const i = item(key); return i ? i.price || 0 : 0; };
// what somebody owns is a list of keys: 's4,g1,h2'. Free things are never in it
export const readOwn = s => [...new Set(String(s || '').split(','))].filter(k => (PAID.test(k) && !OLDKEYS.has(root(k))) || (priceOf(k) > 0 && String(+k.slice(1)) === k.slice(1))).sort().filter((k, i, l) => !i || root(l[i - 1]) !== root(k) || !isTrackKey(k));
export const ownCode = l => readOwn(l.join(',')).join(',');
export const ownCost = s => readOwn(s).reduce((a, k) => a + priceOf(k), 0);
export const spent = (ups, own) => costOf(readUps(ups)) + ownCost(own);
export const has = (own, key) => isTrackKey(key) ? (Array.isArray(own) ? own : readOwn(own)).some(k => root(k) === root(key)) : !priceOf(key) || (Array.isArray(own) ? own : readOwn(own)).includes(key);

// ---- a painted vehicle: 2.model.finish.pattern.number.main.second.trim.glow.trail
const SHIP2 = /^2\.(\d{1,2})\.(\d)\.(\d{1,2})\.(\d{1,2})\.([0-9a-f]{6})\.([0-9a-f]{6})\.([0-9a-f]{6})\.([0-9a-f]{6})\.(\d)$/;
export function readCraft(code) {
  const m = SHIP2.exec(String(code || '')); if (!m) return null; const o = { model: +m[1], finish: +m[2], pattern: +m[3], num: +m[4], a: m[5], b: m[6], c: m[7], glow: m[8], trail: +m[9] };
  return CRAFT[o.model] && FINISHES[o.finish] && PATS[o.pattern] && TRAILS[o.trail] ? o : null;
}
export const writeCraft = o => ['2', o.model, o.finish, o.pattern, o.num, o.a, o.b, o.c, o.glow, o.trail].join('.');
export const stockPaint = i => { const q = CRAFT[i]; return { model: i, finish: 0, pattern: 0, num: q.num || 9, a: q.c[0].slice(1), b: q.c[1].slice(1), c: q.c[2].slice(1), glow: q.glow.slice(1), trail: 0 }; };
export const craftKeys = o => [['s', o.model], ['f', o.finish], ['p', o.pattern], ['t', o.trail]].map(([k, i]) => k + i).filter(k => priceOf(k));
export function craftTeam(code, name) { const o = readCraft(code), q = o && CRAFT[o.model]; return q ? { ...q, craft: o, code, by: name || '', c: ['#' + o.a, '#' + o.b, '#' + o.c], glow: '#' + o.glow } : null; }
// where everyone has agreed to fly level, a dearer ship is only better looking
export const levelled = t => { const k = ['speed', 'accel', 'handling', 'shield'], n = k.reduce((a, q) => a + t[q], 0); return !t.tier || n < 2.46 ? t : { ...t, ...Object.fromEntries(k.map(q => [q, t[q] * 2.45 / n])) }; };

// in a solo race two of the rivals turn up in something from the garage, flown level with the rest. No two the same, and never the player's own
export function guests(n, rnd, mine = '') { const l = CRAFT.map((q, i) => i).slice(STOCK).filter(i => CRAFT[i].id !== mine), out = []; for (let i = 0; i < n; i++) out.push(l.splice(Math.floor(rnd() * l.length), 1)[0]); return out.map(i => levelled(craftTeam(writeCraft(stockPaint(i))))); }

// ---- what's armed: gun.sidearm.starting weapon
export const NOARMS = '0.0.0';
export function readArms(code) { const m = /^(\d)\.(\d)\.(\d)$/.exec(String(code || '')); return m && GUN_SHOP[+m[1]] && SIDE_SHOP[+m[2]] && LOAD_SHOP[+m[3]] ? { gun: +m[1], side: +m[2], load: +m[3] } : { gun: 0, side: 0, load: 0 }; }
export const armCode = s => { const o = readArms(s); return [o.gun, o.side, o.load].join('.'); };

// ---- everything somebody has chosen, kept with their account: which ship, how each is painted, and what's armed
// ship is a place in CRAFT, or 'own' for the one built on the website
export function cleanGear(g, own = null) {
  let o = g; if (typeof g === 'string') try { o = JSON.parse(g); } catch (e) { o = null; } o = o && typeof o === 'object' ? o : {}; const mine = own === null ? null : readOwn(own), ok = k => mine === null || !priceOf(k) || mine.includes(k), paint = {};
  for (const [k, v] of Object.entries(o.paint && typeof o.paint === 'object' ? o.paint : {}).slice(0, CRAFT.length)) { const c = readCraft(v); if (c && String(c.model) === k && craftKeys(c).every(ok)) paint[k] = writeCraft(c); }
  const ship = o.ship === 'own' ? 'own' : CRAFT[o.ship] && ok('s' + o.ship) ? +o.ship : 0, a = readArms(o.arms); if (!ok('g' + a.gun)) a.gun = 0; if (!ok('d' + a.side)) a.side = 0; if (!ok('l' + a.load)) a.load = 0; return { ship, paint, arms: [a.gun, a.side, a.load].join('.') };
}
// the code everyone else needs to see ship i as you have painted it
export const codeFor = (gear, i) => gear.paint[i] || (i < STOCK ? '' : writeCraft(stockPaint(i)));
export const paintOf = (gear, i) => readCraft(gear.paint[i]) || stockPaint(i);
// the parts of a pilot that have to be bought
export const pilotKeys = p => (p ? [['h', p.helmet - FREE.helmet], ['u', p.suit - FREE.suit], ['e', p.extra - FREE.extra]].filter(([, i]) => i >= 0).map(([k, i]) => k + i) : []);
