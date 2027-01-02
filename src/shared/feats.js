// Stars, tracks to open, achievements and the daily challenge. The same rules on the phone, the TV, the website and the
// server: give them what is known about a pilot and one more race, and they say what it earned.

// ---- opening tracks. Six are open to begin with. The rest open one at a time, for stars and points, in any order you can afford.
// Places in the ladder are saved in accounts (c1 is the first), so only ever add to the end
export const STARTERS = ['canyon', 'gorge', 'heights', 'bowl'];
const NEED = [2, 3, 5, 6, 8, 10, 12, 14, 16, 18, 20, 23, 26, 29, 32, 35, 38, 41, 44, 47, 50];
export const LADDER = ['toybox', 'rift', 'tempest', 'dunes', 'piste', 'silverball', 'wilds', 'dread', 'extinction', 'maw', 'dipper', 'breakup', 'haunt', 'horizon', 'loud', 'trench', 'sketch', 'stormhead', 'clockwork', 'foundry', 'corona'].map((id, i) => ({ id, need: NEED[i], price: 250 + i * 100, key: 'c' + (i + 1) }));
// ten real places on Earth, mixed in with the early ones. Two of them are free
const FREE = ['gp', 'alps']; [['mesa', 2, 250], ['redwood', 3, 300], ['riviera', 4, 350], ['savanna', 5, 400], ['iceland', 7, 500], ['sakura', 9, 600], ['harbour', 11, 700], ['glen', 13, 800]].forEach(([id, need, price]) => LADDER.push({ id, need, price, key: 'c' + (LADDER.length + 1) }));
// six of the first tracks, remade as version II. They cost far more than anything else
export const SEQUELS = ['canyon2', 'gp2', 'gorge2', 'alps2', 'heights2', 'bowl2']; [[22, 3000], [27, 3500], [33, 4000], [39, 4500], [45, 5200], [52, 6000]].forEach(([need, price], i) => LADDER.push({ id: SEQUELS[i], need, price, key: 'c' + (LADDER.length + 1) }));
// nine with the cinema in mind
export const FILMS = ['heatray', 'mainframe', 'timeslip', 'slowwater', 'beyond', 'zerohour', 'waltz', 'broadside', 'ambersands']; [[4, 600], [10, 1000], [17, 1500], [25, 2200], [36, 3200], [7, 800], [15, 1400], [30, 2700], [21, 1900]].forEach(([need, price], i) => LADDER.push({ id: FILMS[i], need, price, key: 'c' + (LADDER.length + 1) }));
// one more, on its own: two dimensions, then three, then four
LADDER.push({ id: 'fourfold', need: 19, price: 1700, key: 'c' + (LADDER.length + 1) });
// and one that will not stay the same size
LADDER.push({ id: 'magnitude', need: 12, price: 1200, key: 'c' + (LADDER.length + 1) });
export const EARTHLY = [...FREE, ...LADDER.slice(21, 29).map(l => l.id)];
export const COURSES = [{ name: 'Free' }, ...LADDER.map(l => ({ name: l.id, price: l.price, need: l.need, id: l.id }))], HOMES = [...STARTERS, ...LADDER.slice(0, 21).map(l => l.id), ...EARTHLY, ...SEQUELS, ...FILMS, 'fourfold', 'magnitude'];
// taken out of the game for good: everything on Earth. They keep their places in HOMES and the ladder, because accounts are saved by those,
// and saved moments on them still play. Whoever bought one has the points back (garage.js)
export const OLD = [...EARTHLY, 'gp2', 'alps2'];
// HOMES is the order they are saved in, and never changes. This is the order they are shown in
const SEQ_AT = { dipper: 'canyon2', loud: 'gorge2', clockwork: 'heights2', corona: 'bowl2' };
const FILM_AT = { dread: 'waltz', dipper: 'ambersands', haunt: 'slowwater', horizon: 'broadside', stormhead: 'beyond' };
export const ORDER = ['canyon', 'gorge', 'heights', 'bowl', 'toybox', 'rift', 'heatray', 'tempest', 'dunes', 'zerohour', 'piste', 'mainframe', 'magnitude', 'silverball', 'fourfold', 'wilds', 'timeslip', ...LADDER.slice(7, 21).flatMap(l => [l.id, ...(SEQ_AT[l.id] ? [SEQ_AT[l.id]] : []), ...(FILM_AT[l.id] ? [FILM_AT[l.id]] : [])])];
// BASE is how the game comes. RUNG is how it stands now, once whoever runs the website has had their say (useRules, below).
// A track built on the website goes by t and its number, whatever version it is on: t12
const BASE = Object.fromEntries(LADDER.map(l => [l.id, l])), RUNG = { ...BASE }; export const GONE = new Set(OLD); // GONE: taken out of the game, by us (OLD) or on the website
export const plainId = id => { const m = /^t(\d{1,8})(?:-\d{1,6})?$/.exec(id || ''); return m ? 't' + m[1] : id; };
const keyOf = id => (BASE[id] ? BASE[id].key : HOMES.includes(id) ? 'j' + HOMES.indexOf(id) : 'k' + id.slice(1));
export const OLDKEYS = new Set(OLD.map(keyOf)); // what buying one of those was written down as
export const rung = id => RUNG[plainId(id)] || null, rungs = () => Object.values(RUNG).filter(l => !GONE.has(l.id)), baseRung = id => BASE[id] || { need: 0, price: 0 };
const keys = own => (Array.isArray(own) ? own : String(own || '').split(','));
// open if nobody locked it, or it has been bought, or was open before there were locks. One with no price opens by itself at so many
// stars. One that used to be free stays open for people who have already raced on it
export const isOpen = (id, own, f) => { const l = rung(id); return !l || keys(own).some(k => k === l.key || k.startsWith(l.key + 'x')) || !!(f && f.o && f.o.includes(plainId(id))) || (!l.price && starCount(f) >= l.need) || !!(!BASE[id] && f && f.t && f.t.includes(id)); };
// which tracks a phone can bring to a TV, as one short code: a letter for every five of them
export const openCode = (own, f) => { let s = ''; for (let i = 0; i < HOMES.length; i += 5) { let n = 0; for (let j = 0; j < 5; j++) if (HOMES[i + j] && isOpen(HOMES[i + j], own, f)) n |= 1 << j; s += n.toString(32); } const more = Object.keys(RUNG).filter(id => !HOMES.includes(id) && isOpen(id, own, f)).slice(0, 30); return s + more.map(id => '.' + id.slice(1)).join(''); };
export const allOpen = () => 'v'.repeat(Math.ceil(HOMES.length / 5)) + Object.keys(RUNG).filter(id => !HOMES.includes(id)).slice(0, 30).map(id => '.' + id.slice(1)).join('');
export const OPENCODE = /^[0-9a-v]{1,14}(\.\d{1,8}){0,30}$/, readOpen = code => { const [s, ...more] = OPENCODE.test(code || '') ? code.split('.') : ['']; return [...HOMES.filter((id, i) => !RUNG[id] || (parseInt(s[Math.floor(i / 5)] || '0', 32) >> (i % 5)) & 1), ...more.map(n => 't' + n)]; };

// ---- three stars a track: finish in the top three, score enough, and do the thing this track is about
const G = (pts, k, n, what) => ({ pts, k, n, what });
export const GOALS = {
  canyon: G(1200, 'Ring', 6, 'Fly through 6 rings'), gorge: G(1200, 'Barrel roll', 6, 'Do 6 barrel rolls'), heights: G(1700, 'Traffic', 12, 'Smash or skim past 12 cars'), bowl: G(900, 'Slingshot', 8, 'Slingshot past 8 times'),
  gp: G(1200, 'Apex', 40, 'Clip 40 apex markers'), alps: G(1300, 'Supply pod', 25, 'Smash 25 supply pods'), mesa: G(1500, 'Traffic', 14, 'Smash or skim past 14 cars'), redwood: G(1250, 'Behind the swing', 4, 'Pass right behind 4 swinging logs'), riviera: G(1350, 'Market stall', 20, 'Smash 20 market stalls'),
  savanna: G(900, 'Ahead of the herd', 3, 'Get across ahead of 3 stampedes'), iceland: G(1300, 'Geyser', 8, 'Ride 8 geysers'), sakura: G(1100, 'Lantern', 60, 'Collect 60 lanterns'), harbour: G(1100, 'Crate', 25, 'Smash 25 crates'), glen: G(1050, 'Clean lap', 1, 'Fly a clean lap'),
  canyon2: G(1900, 'Huge leap', 5, 'Land 5 huge leaps'), gp2: G(1800, 'Apex', 70, 'Clip 70 apex markers'), gorge2: G(1900, 'Behind the swing', 3, 'Pass right behind 3 swinging icicles'), alps2: G(1900, 'Supply pod', 25, 'Smash 25 supply pods'), heights2: G(1900, 'Loop road', 4, 'Get round 4 loops of road'), bowl2: G(1700, 'Slingshot', 9, 'Slingshot past 9 times'),
  toybox: G(1400, 'Brick', 25, 'Smash 25 bricks'), rift: G(1400, 'Air time', 10, 'Make 10 big jumps'), tempest: G(1400, 'Surf', 8, 'Surf 8 waves'), dunes: G(1600, 'Under the worm', 8, 'Go under the worm 8 times'), piste: G(1500, 'Gate', 50, 'Clear 50 gates'),
  silverball: G(1500, 'Jackpot', 1, 'Hit the jackpot'), wilds: G(1800, 'Through the jaws', 10, 'Go through 10 sets of jaws'), dread: G(1000, 'nowreck', 1, 'Finish without wrecking'), extinction: G(1700, 'Between the feet', 6, 'Go between the feet 6 times'), maw: G(800, 'Clean lap', 2, 'Fly 2 clean laps'),
  dipper: G(1400, 'Balloon', 50, 'Pop 50 balloons'), breakup: G(1200, 'Barrel roll', 8, 'Do 8 barrel rolls'), haunt: G(1300, 'Wisp', 3, 'Catch 3 wisps'), horizon: G(1200, 'Black hole', 5, 'Take 5 black holes'), loud: G(1400, 'Note', 60, 'Collect 60 notes'),
  trench: G(1200, 'Current', 20, 'Ride 20 currents'), sketch: G(1400, 'Row cleared', 1, 'Clear a whole row of doodles'), stormhead: G(1500, 'Ring', 14, 'Fly through 14 rings'), clockwork: G(1100, 'Beat your echo', 2, 'Beat your echo twice'), foundry: G(1100, 'Belt', 14, 'Ride 14 belts'), corona: G(1400, 'Hot running', 60, 'Bank 60 bursts in the hot lanes'),
  heatray: G(1300, 'Between the feet', 10, 'Go between the tripods’ legs 10 times'), mainframe: G(1500, 'Bit', 64, 'Collect 64 bits'), timeslip: G(1300, 'Beat the train', 2, 'Beat the train across twice'), slowwater: G(1000, 'Surf', 4, 'Surf 4 waves'), beyond: G(1700, 'Star', 80, 'Collect 80 stars'),
  fourfold: G(1700, 'Dot', 100, 'Collect 100 dots'), magnitude: G(1600, 'Zero', 90, 'Collect 90 zeros'),
  zerohour: G(1400, 'Traffic', 10, 'Smash or skim past 10 patrol machines'), waltz: G(1500, 'Note', 80, 'Collect 80 notes'), broadside: G(1500, 'Takedown', 3, 'Take down 3 rivals'), ambersands: G(1500, 'Amber', 80, 'Collect 80 pieces of amber'),
};
const num = n => Number(n || 0).toLocaleString('en-GB');
export const goalsOf = id => { const g = GOALS[id]; return g ? ['Finish in the top three', `Score ${num(g.pts)} points`, g.what] : []; };
const got = (r, k) => (r.got && +r.got[k]) || 0, done = r => r.ms > 0, podium = r => done(r) && (r.n >= 6 ? r.pos <= 3 : r.n > 1 && r.pos === 1), raced = r => r.mode === 'race' || r.mode === 'online';
const met = (r, g) => (g.k === 'nowreck' ? done(r) && !r.wrecks : g.k === 'win' ? done(r) && r.pos === 1 && r.n > 1 : g.k === 'podium' ? podium(r) : g.k === 'pts' ? r.pts >= g.n : got(r, g.k) >= g.n);
export const starsFor = r => { const g = GOALS[r.track]; return !g || !raced(r) ? 0 : (podium(r) ? 1 : 0) | (r.pts >= g.pts ? 2 : 0) | (met(r, g) ? 4 : 0); };
const bits = m => (m & 1) + ((m >> 1) & 1) + ((m >> 2) & 1);
export const starCount = f => (f && f.s ? HOMES.reduce((a, id) => a + bits(f.s[id] || 0), 0) : 0), goneStars = f => (f && f.s ? [...GONE].reduce((a, id) => a + bits(f.s[id] || 0), 0) : 0), starsOn = (f, id) => bits((f && f.s && f.s[id]) || 0), EVERY = HOMES.length * 3; export let MAXSTARS = EVERY;

// ---- one challenge a day, the same for everyone, on any track at all. It can be one you haven't opened yet
export const DAY = 864e5, dayOf = at => Math.floor(at / DAY);
// from 1 February 2027 only the tracks still in the game are shuffled. Until then it skips over the ones that have gone, the way 11.3 and
// older do, so that a phone which hasn't updated yet and the server agree on the day's track
const FORTY = 20850;
export function daily(day) {
  let h = (day * 2654435761) >>> 0; const rnd = n => { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h % n; }; rnd(9); rnd(9);
  // goes round every track before it comes back to one: each block of days is its own shuffle
  const l = day < FORTY ? [...HOMES] : HOMES.filter(id => !OLD.includes(id)), N = l.length, block = Math.floor(day / N); let q = (block * 48271 + 11) >>> 0; for (let i = N - 1; i > 0; i--) { q = (q * 16807 + 7) % 2147483647; const j = q % (i + 1); [l[i], l[j]] = [l[j], l[i]]; }
  let track = l[day % N]; for (let i = 1; i < N && GONE.has(track); i++) track = l[(day + i) % N]; const g = GOALS[track], more = Math.ceil(g.n * 1.15), pool = [{ k: 'win', n: 1, what: 'Win the race' }, { k: 'pts', n: Math.round(g.pts * 1.1 / 50) * 50, what: '' }, { k: 'Takedown', n: 3, what: 'Take down 3 rivals' }, { k: 'nowreck', n: 1, what: 'Finish without wrecking' }], own = { k: g.k, n: g.n > 4 ? more : g.n, what: g.n > 4 ? g.what.replace(String(g.n), String(more)) : g.what };
  const goal = rnd(5) < 2 ? pool[rnd(track === 'dread' ? 3 : 4)] : own; if (goal.k === 'pts') goal.what = `Score ${num(goal.n)} points`; return { day, track, goal, reward: 400 };
}
export const streakPay = n => Math.min(n, 10) * 50; // on top of the reward, for days in a row
export const streakNow = (f, day) => (f && f.d && f.d.day >= day - 1 ? f.d.n : 0), doneToday = (f, day) => !!(f && f.d && f.d.day === day);

// old: could only be done on a track that has gone, so only shown to those who have a medal for it
// ---- achievements. n: what bronze, silver and gold take. c: what is counted. Places in this list don't matter, ids do
export const PAY = [150, 500, 1500], MEDALS = ['Bronze', 'Silver', 'Gold'];
const A = (id, name, what, n, c, more = {}) => ({ id, name, what, n, c, ...more });
export const FEATS = [
  A('miles', 'Regular', 'Finish # races', [5, 30, 120], 'races'), A('wins', 'Top step', 'Win # races', [1, 10, 50], 'wins'), A('pod', 'In the money', 'Finish in the top three # times', [3, 20, 80], 'pods'), A('map', 'Explorer', 'Race on # tracks', [5, 15, 35], 'places'),
  A('stars', 'Star collector', 'Earn # stars', [6, 25, 60], 'stars'), A('three', 'Completist', 'Get all three stars on # tracks', [1, 8, 20], 'threes'), A('all', 'Every last one', 'Earn all # stars', [EVERY], 'allstars', { pay: [6000] }),
  A('td', 'Wrecking crew', 'Take down # rivals', [5, 40, 200], 'Takedown'), A('safe', 'Not a scratch', 'Win # races without wrecking', [1, 10, 40], 'safe'), A('tidy', 'Clean sheet', 'Fly # clean laps', [5, 40, 200], 'Clean lap'), A('photo', 'Photo finish', 'Win by less than half a second # times', [1, 5, 25], 'photo'), A('back', 'Comeback', 'Win from fifth or lower on the last lap # times', [1, 5, 25], 'back'),
  A('apex', 'Flat out', 'Win # races in Apex class', [1, 10, 30], 'apex'), A('haul', 'Big haul', 'Score # points in one race', [1500, 2500, 4000], 'haul'), A('ring', 'Hoop dreams', 'Fly through # rings', [10, 75, 300], 'Ring'), A('roll', 'Dizzy', 'Do # barrel rolls', [10, 100, 500], 'Barrel roll'), A('loops', 'Loop the loop', 'Do # loops', [5, 75, 300], 'Loop'), A('stomp', 'Look out below', 'Land on # rivals', [1, 20, 80], 'Stomp'), A('frog', 'Leapfrog', 'Jump over # rivals', [5, 60, 250], 'Leapfrog'), A('combo', 'Mix it up', 'Land # combos of different tricks', [1, 15, 60], 'Combo'), A('multi', 'Very dizzy', 'Land # multi-rolls', [1, 15, 75], 'Multi-roll'), A('cork', 'Wine expert', 'Do # corkscrews', [3, 40, 200], 'Corkscrew'), A('spin', 'Which way was I going?', 'Do # flat spins', [3, 40, 200], 'Flat spin'), A('edge', 'Living on the edge', 'Fly on a knife edge # times', [3, 40, 200], 'Knife edge'), A('cobra', 'After you', 'Brake in the air and slip in behind # rivals', [1, 10, 50], 'Slipped behind'), A('swat', 'Not today', 'Swat away # missiles with a roll', [1, 10, 40], 'Swat'), A('air', 'Frequent flyer', 'Make # big jumps', [10, 80, 300], 'Air time'),
  A('near', 'Close shave', 'Have # close ones', [15, 120, 500], 'Close one'), A('sling', 'Slipstreamer', 'Slingshot past # times', [10, 60, 250], 'Slingshot'), A('surf', 'Surf’s up', 'Surf # waves', [10, 60, 250], 'Surf'), A('gate', 'Slalom king', 'Clear # gates', [50, 300, 1200], 'Gate'), A('hole', 'Spaghettified', 'Take # black holes', [3, 25, 100], 'Black hole'), A('jaws', 'Plant food', 'Go through # sets of jaws', [5, 40, 150], 'Through the jaws'), A('flow', 'Go with the flow', 'Ride # currents and belts', [20, 150, 600], 'ride'),
  A('brick', 'Brick by brick', 'Smash # bricks', [30, 250, 1000], 'Brick'), A('jack', 'Pinball wizard', 'Hit # jackpots', [1, 10, 40], 'Jackpot'), A('swing', 'Perfect timing', 'Pass right behind # swings', [3, 25, 100], 'Behind the swing'), A('feet', 'Small target', 'Go between the feet # times', [10, 80, 300], 'Between the feet'), A('worm', 'Worm’s-eye view', 'Go under # worms', [10, 60, 250], 'Under the worm'),
  A('note', 'Perfect pitch', 'Collect # notes', [50, 500, 2000], 'Note'), A('pop', 'Pop star', 'Pop # balloons', [50, 500, 2000], 'Balloon'), A('hot', 'Too hot to handle', 'Bank # bursts in the hot lanes', [50, 400, 1500], 'Hot running'), A('boo', 'Ghost hunter', 'Catch or scatter # spirits', [10, 80, 300], 'spirit'), A('row', 'Teacher’s pet', 'Clear # rows of doodles', [1, 15, 60], 'Row cleared'), A('globe', 'Globetrotter', 'Race in # real places on Earth', [3, 6, 10], 'earth', { old: 1 }), A('kerb', 'On the racing line', 'Clip # apex markers', [40, 400, 1500], 'Apex', { old: 1 }), A('junk', 'Demolition derby', 'Smash # pods, stalls and crates', [25, 250, 1000], 'junk', { old: 1 }), A('spa', 'Hot spring', 'Ride # geysers', [10, 60, 250], 'Geyser', { old: 1 }), A('herd', 'Right of way', 'Get across ahead of # stampedes', [3, 25, 100], 'Ahead of the herd', { old: 1 }), A('lamp', 'Lamplighter', 'Collect # lanterns', [50, 500, 2000], 'Lantern', { old: 1 }), A('road', 'Rush hour', 'Smash or skim past # cars', [20, 150, 600], 'Traffic'),
  A('dots', 'Higher mathematics', 'Collect # dots', [50, 500, 2000], 'Dot'), A('zeros', 'Add a nought', 'Collect # zeros', [50, 500, 2000], 'Zero'), A('crush', 'Pancakes', 'Flatten # rivals while you are huge', [1, 15, 75], 'Flattened'), A('train', 'Mind the gap', 'Beat the train # times', [1, 15, 60], 'Beat the train'), A('echo', 'Your own worst enemy', 'Beat your echo # times', [1, 15, 60], 'Beat your echo'),
  A('two', 'The sequel is better', 'Race on # version II tracks', [1, 3, 6], 'sequel', { pay: [300, 1000, 3000] }), A('film', 'Film buff', 'Race on # levels from the cinema', [1, 5, 9], 'film', { pay: [300, 900, 2500] }), A('leap', 'Mind the drop', 'Land # huge leaps', [3, 40, 150], 'Huge leap'), A('round', 'Full circle', 'Get round # loops of road', [2, 40, 150], 'Loop road'),
  A('net', 'Out in the world', 'Race online # times', [1, 15, 75], 'online'), A('netwin', 'World beater', 'Win # online races', [1, 10, 40], 'netwins'), A('tv', 'Sofa squad', 'Race on a TV # times', [1, 10, 50], 'tv'), A('ko', 'Top gun', 'Shoot down # rivals in the arena', [10, 100, 400], 'Knockout'), A('ace', 'Ace', 'Win # arena fights', [1, 10, 40], 'aces'), A('solo', 'Against the clock', 'Finish # time trials', [1, 10, 50], 'trials'),
  A('day', 'Something every day', 'Finish # daily challenges', [1, 10, 50], 'days'), A('run', 'On a roll', 'Finish the daily challenge # days in a row', [3, 7, 30], 'streak'),
  // the garage. The level is looked at, not counted in races. The old ones were for upgrades and things that are no longer sold
  A('pow', 'Party piece', 'Use your ship’s special # times', [5, 50, 250], 'Special'), A('tune', 'Grease monkey', 'Upgrade to level #', [1, 3, 5], 'lvl'),
  A('full', 'Fully loaded', 'Take # parts to level 5', [1, 3, 6], 'umax', { old: 1 }),
  A('eng', 'Need for speed', 'Upgrade your engine to level #', [1, 3, 5], 'u0', { old: 1 }), A('trn', 'On rails', 'Upgrade your steering to level #', [1, 3, 5], 'u1', { old: 1 }), A('arm', 'Tough nut', 'Upgrade your armour to level #', [1, 3, 5], 'u2', { old: 1 }),
  A('ram', 'Battering ram', 'Upgrade your ram to level #', [1, 3, 5], 'u3', { old: 1 }), A('gun', 'Trigger happy', 'Upgrade your guns to level #', [1, 3, 5], 'u4', { old: 1 }), A('mis', 'Rocket science', 'Upgrade your missiles to level #', [1, 3, 5], 'u5', { old: 1 }), A('jmp', 'Spring loaded', 'Upgrade your jump to level #', [1, 3, 5], 'u6', { old: 1 }),
  A('own', 'Ship collector', 'Buy # new ships', [1, 3, 8], 'ships', { old: 1, pay: [500, 2000, 6000] }), A('kit', 'Armed to the teeth', 'Buy # weapons', [1, 4, 8], 'kit', { old: 1 }), A('look', 'Showroom shine', 'Buy # finishes, patterns or trails', [1, 5, 12], 'look', { old: 1 }),
];
const EXTRA = ['Belt', 'Current', 'Wisp', 'Ghost', 'Supply pod', 'Market stall', 'Crate', 'Bit', 'Star', 'Amber']; // counted in a race, but not an achievement by that name
const KIT = ['lvl', 'umax', 'u0', 'u1', 'u2', 'u3', 'u4', 'u5', 'u6', 'ships', 'kit', 'look'];
const FEAT = Object.fromEntries(FEATS.map(f => [f.id, f])); export const feat = id => FEAT[id] || null;
export const TOTALMEDALS = FEATS.reduce((a, f) => a + (f.old ? 0 : f.n.length), 0), payOf = (f, i) => (f.pay || PAY)[i], wordsOf = (f, i) => f.what.replace('#', num(f.n[Math.min(i, f.n.length - 1)])).replace(/\b1 (races|rivals|tracks|rings|jackpots|swings|rows|sets|arena fights|time trials|daily challenges|online races|multi-rolls|parts|new ships|weapons)\b/, (_, w) => '1 ' + w.replace(/s$/, '')).replace('Buy 1 finishes, patterns or trails', 'Buy a finish, pattern or trail').replace(/\b1 times\b/, 'once');
// how far along one is: the count, and how many medals so far
export const count = (f, a) => (a.c === 'stars' ? starCount(f) : a.c === 'allstars' ? starCount(f) - goneStars(f) : a.c === 'threes' ? HOMES.filter(id => starsOn(f, id) === 3).length : a.c === 'places' ? (f.t || []).length : a.c === 'sequel' ? SEQUELS.filter(id => (f.t || []).includes(id)).length : a.c === 'film' ? FILMS.filter(id => (f.t || []).includes(id)).length : a.c === 'earth' ? EARTHLY.filter(id => (f.t || []).includes(id)).length : (f.c && f.c[a.c]) || 0);
export const medals = (f, a) => Math.min(a.n.length, (f && f.a && f.a[a.id]) || 0), medalCount = f => FEATS.reduce((n, a) => n + medals(f, a), 0);

// ---- what is known about a pilot. c: counts, s: stars, o: tracks open from before there were locks, t: tracks raced, a: medals paid, d: the last daily done
// a friend's link can open a built track too, and those go by number
const opened = l => [...homes(l), ...(Array.isArray(l) ? [...new Set(l.filter(id => /^t\d{1,8}$/.test(id)))].slice(-60) : [])];
export const blank = () => ({ v: 1, c: {}, s: {}, o: [], t: [], a: {}, d: { day: 0, n: 0 } });
const COUNTS = new Set(FEATS.map(f => f.c).filter(c => !['stars', 'allstars', 'threes', 'places', 'earth', 'sequel', 'film'].includes(c))), MOST = new Set(['haul', 'streak', ...KIT]), whole = (v, hi = 1e7) => Math.max(0, Math.min(hi, Math.floor(+v) || 0)), homes = l => (Array.isArray(l) ? HOMES.filter(id => l.includes(id)) : []);
export function clean(o) {
  if (typeof o === 'string') try { o = JSON.parse(o); } catch (e) { o = null; } const f = blank(); if (!o || typeof o !== 'object') return f; for (const [k, v] of Object.entries(o.c || {})) if (COUNTS.has(k) && whole(v)) f.c[k] = whole(v); for (const id of HOMES) { const m = whole(o.s && o.s[id], 7); if (m) f.s[id] = m; }
  f.o = opened(o.o); f.t = homes(o.t); for (const a of FEATS) { const n = whole(o.a && o.a[a.id], a.n.length); if (n) f.a[a.id] = n; } if (o.d) f.d = { day: whole(o.d.day), n: whole(o.d.n, 9999) }; return f;
}
// two histories of the same person, one from before they signed in: keep the best of both
export function merge(a, b) {
  const x = clean(a), y = clean(b); for (const [k, v] of Object.entries(y.c)) x.c[k] = MOST.has(k) ? Math.max(x.c[k] || 0, v) : (x.c[k] || 0) + v; for (const id of HOMES) { const m = (x.s[id] || 0) | (y.s[id] || 0); if (m) x.s[id] = m; } x.o = opened([...x.o, ...y.o]); x.t = homes([...x.t, ...y.t]); for (const [k, v] of Object.entries(y.a)) x.a[k] = Math.max(x.a[k] || 0, v); if (y.d.day > x.d.day) x.d = y.d; return x;
}
// hand out whatever medals the counts now deserve
function settle(f) { const l = []; for (const a of FEATS) { const n = count(f, a); for (let i = medals(f, a); i < a.n.length && n >= a.n[i]; i++) { f.a[a.id] = i + 1; l.push({ id: a.id, i, pay: payOf(a, i) }); } } return l; }
// somebody who was playing before any of this: their tracks stay open, and what they have already done counts
// opened as a present: it stays open, and costs nothing
export const present = (f, id) => { const x = clean(f); x.o = opened([...x.o, id]); return x; };
export function start(o = {}) { const f = blank(); f.o = homes(o.open).filter(id => !STARTERS.includes(id)); f.t = homes(o.raced || o.open); for (const id of homes(o.podiums)) f.s[id] = 1; for (const k of ['races', 'wins', 'pods', 'Takedown', 'online']) if (whole(o[k])) f.c[k] = whole(o[k]); const won = settle(f); return { state: f, won, pay: won.reduce((a, w) => a + w.pay, 0) }; }
export function join(a, b) { const f = merge(a, b), won = settle(f); return { state: f, won, pay: won.reduce((n, w) => n + w.pay, 0) }; }
// after a visit to the garage: ups is the level, 'L3'. Each medal pays once
export function tuned(state, ups) {
  const f = clean(state), m = /^L([0-5])$/.exec(ups || ''), n = m ? +m[1] : 0; if (n > (f.c.lvl || 0)) f.c.lvl = n; const won = settle(f); return { state: f, won, pay: won.reduce((a, w) => a + w.pay, 0) };
}
// one more race. r: { track, mode, cls, pos, n, ms, pts, tds, wrecks, got, at, tv, photo, back }
export function apply(state, r) {
  const f = clean(state), add = (k, n = 1) => { if (n > 0) f.c[k] = (f.c[k] || 0) + n; }, most = (k, n) => { f.c[k] = Math.max(f.c[k] || 0, n); }, win = done(r) && r.pos === 1 && r.n > 1, out = { stars: 0, won: [], day: null, pay: 0 };
  if (r.mode === 'trial') { if (done(r)) add('trials'); } else if (r.mode === 'duel') { if (r.pos === 1 && r.n > 1) add('aces'); } else { if (done(r)) add('races'); if (win) { add('wins'); if (!r.wrecks) add('safe'); if (r.cls === 2) add('apex'); if (r.mode === 'online') add('netwins'); if (r.photo) add('photo'); if (r.back) add('back'); } if (podium(r)) add('pods'); most('haul', whole(r.pts, 6000)); }
  if (r.mode === 'online') add('online'); if (r.tv) add('tv'); for (const [k, v] of Object.entries(r.got || {})) { const n = whole(v, 999); if (k === 'Belt' || k === 'Current') add('ride', n); else if (k === 'Wisp' || k === 'Ghost') add('spirit', n); else if (k === 'Supply pod' || k === 'Market stall' || k === 'Crate') add('junk', n); else if (COUNTS.has(k)) add(k, n); }
  if (HOMES.includes(r.track)) { if (!f.t.includes(r.track)) f.t = homes([...f.t, r.track]); const was = f.s[r.track] || 0, now = was | starsFor(r); out.stars = now & ~was; if (now) f.s[r.track] = now; }
  const day = dayOf(r.at || Date.now()), q = daily(day); if (raced(r) && r.track === q.track && f.d.day < day && met(r, q.goal)) { const n = f.d.day === day - 1 ? f.d.n + 1 : 1; f.d = { day, n }; add('days'); most('streak', n); out.day = { n, pay: q.reward + streakPay(n) }; out.pay += out.day.pay; }
  out.won = settle(f); out.pay += out.won.reduce((a, w) => a + w.pay, 0); out.state = f; return out;
}
// two things only seen as they happen: winning by a whisker, and winning from the back. o keeps them for one ship
export function watch(o, e, s, race) {
  if (e.ship !== s) return; if (e.type === 'lap' && s.lap === race.laps - 1) o.late = s.rank; if (e.type !== 'finish' || s.rank !== 1 || race.ships.length < 2) return;
  const l = race.ships.filter(q => q !== s && !q.finish && !q.wreckT).map(q => (s.dist - q.dist) / Math.max(20, q.vs)); o.back = o.late >= 5 ? 1 : 0; o.photo = l.length && Math.min(...l) < 0.5 ? 1 : 0;
}
// the parts of a race's score worth sending: how many of each thing
export const gotOf = tally => Object.fromEntries(Object.entries((tally && tally.got) || {}).filter(([k]) => COUNTS.has(k) || EXTRA.includes(k)).map(([k, v]) => [k, v[0]]));
export const cleanGot = o => { const g = {}; if (o && typeof o === 'object') for (const [k, v] of Object.entries(o).slice(0, 60)) if ((COUNTS.has(k) || EXTRA.includes(k)) && !['races', 'wins', 'pods', 'safe', 'apex', 'photo', 'back', 'online', 'netwins', 'tv', 'aces', 'trials', 'days', 'streak', 'haul', 'ride', 'spirit', 'junk', ...KIT].includes(k)) { const n = whole(v, 300); if (n) g[k] = n; } return g; };
// what to go for next: the cheapest locked track, and what it still needs
export function nextUp(own, f) { const l = rungs().filter(q => HOMES.includes(q.id) && !isOpen(q.id, own, f)).sort((a, b) => a.need - b.need || a.price - b.price)[0]; return l ? { ...l, stars: starCount(f), short: Math.max(0, l.need - starCount(f)) } : null; }
// ---- settings from the website's track manager, one lot for everybody: { canyon: { hide, need, price, name, place, laps, k }, t12: { need, price } }
// k: how many laps there are now, for each there was. Fewer laps ask for less. The phone, the site and the server all come through here
const GOALS0 = { ...GOALS }, TIERS = FEATS.map(a => [...a.n]); export let RULES = {};
export function useRules(o) {
  RULES = o && typeof o === 'object' && !Array.isArray(o) ? o : {}; GONE.clear(); OLD.forEach(id => GONE.add(id)); for (const k of Object.keys(RUNG)) delete RUNG[k]; Object.assign(RUNG, BASE); Object.assign(GOALS, GOALS0);
  for (const [id, r] of Object.entries(RULES)) {
    const home = HOMES.includes(id); if (OLD.includes(id)) continue; if (!r || typeof r !== 'object' || (!home && !/^t\d{1,8}$/.test(id))) continue; if (home && r.hide) GONE.add(id);
    if (r.need !== undefined || r.price !== undefined) { const b = baseRung(id), need = whole(r.need ?? b.need, 999), price = whole(r.price ?? b.price, 99999); if (need || price) RUNG[id] = { id, need, price, key: keyOf(id) }; else delete RUNG[id]; }
    if (home && r.k > 0 && r.k < 1) { const g = GOALS0[id], n = g.n > 1 ? Math.max(1, Math.round(g.n * r.k)) : g.n; GOALS[id] = { ...g, pts: Math.max(100, Math.round(g.pts * r.k / 50) * 50), n, what: g.what.replace(String(g.n), String(n)) }; }
  }
  const left = l => Math.max(1, l.filter(id => !GONE.has(id)).length); MAXSTARS = left(HOMES) * 3; const most = { all: MAXSTARS, stars: MAXSTARS, map: left(HOMES), three: left(HOMES), two: left(SEQUELS), film: left(FILMS) }; FEATS.forEach((a, i) => { if (most[a.id]) a.n.splice(0, a.n.length, ...TIERS[i].map(v => Math.min(v, most[a.id]))); });
}
useRules({}); // the totals, without the ones that have gone
// what to call it when somebody comes to grief on a track with its own hazards
const HOWT = { 'dino*': { cross: 'Trampled' }, dino: { cross: 'In front of a charging giant', cell: 'Into a raptor' }, 'scale*': { swing: 'Knocked aside', stomp: 'Stepped on', cross: 'Run over', bar: 'Lifted by a tower', swell: 'Squeezed out' }, scale: { swing: 'Into something passing', stomp: 'Under a boot', cross: 'Under something big', bar: 'Into a tower', swell: 'Into something swelling' }, 'dim*': { swing: 'Run over by a circle', bar: 'Lifted by a column', press: 'Hit by a block from nowhere' }, 'ruin*': { pour: 'Shot by a gunship', cross: 'Run over by a crawler' }, 'station*': { swing: 'Docked, badly', gate: 'Shut in the airlock' }, 'fleet*': { pour: 'Hit by a broadside' }, 'spice*': { worm: 'Swallowed', cross: 'Run over by a harvester' }, dim: { swing: 'Into a circle', bar: 'Into a column', press: 'Into a block from nowhere' }, ruin: { pour: 'Into gunship fire', cross: 'Under a crawler' }, station: { swing: 'Into a docking arm', gate: 'Into the airlock' }, fleet: { pour: 'Into a broadside' }, spice: { worm: 'Into a worm', cross: 'Under a harvester' }, 'mars*': { pour: 'Caught in the heat-ray', stomp: 'Stepped on' }, 'chip*': { cross: 'Hit by a data packet', gate: 'Stopped by the firewall', hole: 'The road was deleted' }, 'beyond*': { swing: 'Hit a black crystal' }, mars: { pour: 'Into the heat-ray', stomp: 'Under a war machine' }, chip: { cross: 'Into the data bus', gate: 'Into the firewall', hole: 'Into deleted road' }, beyond: { swing: 'Into a black crystal' }, tide: { cell: 'Into a waterspout', rock: 'Into a container' }, sea: { rock: 'Into a container', cell: 'Into a waterspout' } };
export const howOn = (theme, how, all) => (HOWT[theme] || {})[how] || all[how] || '';
