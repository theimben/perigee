import { DurableObject } from 'cloudflare:workers';
import { CIRCUITS } from './shared/track.js';
import { ARENAS } from './shared/arenas.js';
import { CLASSES } from './shared/sim.js';

// How Perigee is used, as daily totals. Kept apart from the accounts so that counting can never get in their way.
// One row is one number: on this day, this many of that thing, by guests (0), signed-in players (1) or staff (2).
// There are no visitors in here, only counts. Addresses are held in memory to limit abuse and are never written down.
const DAY = 864e5, KEEP = 800, ROWS = 1500, WRITES = 30000, PLACES = ['app', 'web', 'tv', 'pad', 'site', 'build'];
const DOING = ['race', 'trial', 'duel', 'online', 'tv', 'pad', 'garage', 'menus', 'site', 'build'], KNOWN = new Set([...CIRCUITS, ...ARENAS].map(t => t.id)), upTo = m => v => /^\d{1,2}$/.test(v) && +v <= m, of = (...l) => v => l.includes(v), track = v => KNOWN.has(v) || /^t\d{1,4}-\d{1,3}$/.test(v);
// what may be counted, and the most that one message can add
const RULES = {
  visit: [of(...PLACES), 1], in: [of(...PLACES), 1], gap: [upTo(91), 1], age: [upTo(61), 1], sec: [of(...DOING), 90], len: [of('1', '5', '15', '30', '60'), 1],
  mode: [of('race', 'trial', 'duel', 'online', 'tv'), 5], modef: [of('race', 'trial', 'duel', 'online', 'tv'), 5], trk: [track, 5], trkf: [track, 5], cls: [of(...CLASSES.map(c => c.id)), 5], sofa: [of('1', '2', '3', '4'), 5],
  ctl: [of('tilt', 'touch', 'pad', 'keys'), 5], gfx: [of('0', '1', '2'), 5], ver: [v => /^\d{1,2}\.\d{1,2}$/.test(v), 1], kind: [of('Phone', 'Tablet', 'Computer', 'TV'), 1],
  os: [v => /^Android \d{1,2}$/.test(v) || ['iPhone or iPad', 'Windows', 'Mac', 'Linux', 'Chromebook', 'Samsung TV', 'LG TV', 'Other TV', 'Other'].includes(v), 1],
  from: [v => /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(v) && v.length <= 60, 1], page: [of('home', 'account', 'boards', 'pilot', 'admin', 'privacy', 'moments', 'terms', 'delete'), 3], get: [of('app'), 3], did: [of('daily', 'open', 'buy'), 20], step: [of('raced', 'back'), 1], went: [of('web'), 1],
  see: [of('setup', 'gallery', 'garage', 'awards', 'online', 'room', 'host', 'join', 'tvhelp', 'tvlobby', 'account', 'signup', 'settings', 'results'), 1],
};
export class Usage extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); this.sql = ctx.storage.sql; this.on = new Map(); this.buf = new Map(); this.ips = new Map(); this.day = 0; this.keys = new Set(); this.wrote = 0; this.timer = 0;
    ctx.blockConcurrencyWhile(async () => { this.sql.exec('CREATE TABLE IF NOT EXISTS u(day INTEGER, k TEXT, v TEXT, w INTEGER, n INTEGER, PRIMARY KEY(day,k,v,w)) WITHOUT ROWID'); });
  }
  // one message from one open page: what it has to add since the last one, and what it is doing now
  hit(ip, b, land) {
    const now = Date.now(); let r = this.ips.get(ip); if (!r || now > r.end) { r = { n: 0, end: now + 36e5 }; this.ips.set(ip, r); if (this.ips.size > 4000) for (const [k, v] of this.ips) if (now > v.end) this.ips.delete(k); } if (++r.n > 500) return false;
    const w = [0, 1, 2].includes(b.w) ? b.w : 0; if (!PLACES.includes(b.p)) return false;
    if (/^[a-z0-9]{4,12}$/.test(b.s || '')) { if (b.bye) this.on.delete(b.s); else { this.on.set(b.s, { at: now, p: b.p, w, d: DOING.includes(b.d) ? b.d : 'menus', t: track(String(b.t || '')) ? String(b.t) : '' }); if (this.on.size > 3000) this.tidy(); } }
    const day = Math.floor(now / DAY), add = (k, v, n) => { const id = `${day}|${k}|${v}|${w}`; this.buf.set(id, (this.buf.get(id) || 0) + n); };
    for (const q of Array.isArray(b.c) ? b.c.slice(0, 60) : []) {
      if (!Array.isArray(q)) continue; const k = String(q[0]), v = String(q[1]), rule = Object.hasOwn(RULES, k) && RULES[k], n = Math.floor(+q[2]); if (!rule || !rule[0](v) || !(n > 0)) continue;
      add(k, v, Math.min(n, rule[1])); if (k === 'visit') { add('hour', String(+new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: '2-digit', hourCycle: 'h23' }).format(now)), 1); if (/^[A-Z]{2}$/.test(land || '') && land !== 'XX') add('land', land, 1); }
    }
    if (this.buf.size && !this.timer) this.timer = setTimeout(() => { this.timer = 0; this.flush(); }, 4000); return true;
  }
  // written a few seconds at a time, so a crowd costs little more than one person
  flush() {
    const day = Math.floor(Date.now() / DAY); if (this.day !== day) { this.day = day; this.wrote = 0; this.keys = new Set(this.sql.exec('SELECT k,v,w FROM u WHERE day=?', day).toArray().map(r => `${day}|${r.k}|${r.v}|${r.w}`)); this.sql.exec('DELETE FROM u WHERE day<?', day - KEEP); }
    const buf = this.buf; this.buf = new Map(); for (const [id, n] of buf) { if (this.wrote >= WRITES) break; if (!this.keys.has(id)) { if (this.keys.size >= ROWS) continue; this.keys.add(id); } const [d, k, v, w] = id.split('|'); this.sql.exec('INSERT INTO u VALUES(?,?,?,?,?) ON CONFLICT(day,k,v,w) DO UPDATE SET n=n+excluded.n', +d, k, v, +w, n); this.wrote++; }
  }
  tidy() { const now = Date.now(); for (const [k, v] of this.on) if (now - v.at > 150000) this.on.delete(k); }
  // everything the usage page shows for the last so many days, and the headline numbers for the same stretch before that
  read(days) {
    this.flush(); this.tidy(); const to = Math.floor(Date.now() / DAY), from = to - days + 1, q = (s, ...a) => this.sql.exec(s, ...a).toArray(), SUM = "('visit','sec','mode','modef','get')";
    const g = {}; for (const r of this.on.values()) { const k = [r.w, r.p, r.d, r.t].join('|'); g[k] = (g[k] || 0) + 1; } const first = q('SELECT MIN(day) d FROM u')[0].d;
    return {
      from, to, first, on: Object.entries(g).map(([k, n]) => { const [w, p, d, t] = k.split('|'); return { w: +w, p, d, t, n }; }),
      sum: q('SELECT k,v,w,SUM(n) n FROM u WHERE day>=? GROUP BY k,v,w', from).map(r => [r.k, r.v, r.w, r.n]), was: q(`SELECT k,w,SUM(n) n FROM u WHERE day>=? AND day<? AND k IN ${SUM} GROUP BY k,w`, from - days, from).concat(q("SELECT 'site' k,w,SUM(n) n FROM u WHERE day>=? AND day<? AND k='in' AND v='site' GROUP BY w", from - days, from)).map(r => [r.k, r.w, r.n]),
      daily: q(`SELECT day,k,w,SUM(n) n FROM u WHERE day>=? AND k IN ('visit','sec','mode') GROUP BY day,k,w`, from).concat(q("SELECT day,'site' k,w,SUM(n) n FROM u WHERE day>=? AND k='in' AND v='site' GROUP BY day,w", from)).map(r => [r.day - from, r.k, r.w, r.n]), devices: q('SELECT day,v,w,n FROM u WHERE day>=? AND k=\'gap\'', from - days).map(r => [r.day - from, +r.v, r.w, r.n]),
      ages: q("SELECT day,v,w,n FROM u WHERE day>=? AND k='age' AND v IN ('1','7','30')", from).map(r => [r.day - from, +r.v, r.w, r.n]), news: q("SELECT day,w,n FROM u WHERE day>=? AND k='gap' AND v='0'", from - 30).map(r => [r.day - from, r.w, r.n]),
    };
  }
  // one track: races begun and finished, by who, and each of the last so many days. id is its own name, or t12 for every version of a built one
  track(id, days) {
    this.flush(); const from = Math.floor(Date.now() / DAY) - days + 1, w = /^t\d+$/.test(id) ? "v LIKE ?" : 'v=?', v = /^t\d+$/.test(id) ? id + '-%' : id, q = (s, ...a) => this.sql.exec(s, ...a).toArray(), out = { days: Array(days).fill(0), go: [0, 0, 0], end: [0, 0, 0], since: q('SELECT MIN(day) d FROM u')[0].d };
    for (const r of q(`SELECT k,w,SUM(n) n FROM u WHERE k IN ('trk','trkf') AND ${w} GROUP BY k,w`, v)) out[r.k === 'trk' ? 'go' : 'end'][r.w] = r.n; for (const r of q(`SELECT day,SUM(n) n FROM u WHERE k='trk' AND day>=? AND ${w} GROUP BY day`, from, v)) out.days[r.day - from] = r.n; return out;
  }
  // the same numbers, a line for each, to open in a spreadsheet
  lines(days) { this.flush(); return this.sql.exec('SELECT day,k,v,w,n FROM u WHERE day>? ORDER BY day,k,v,w LIMIT 60000', Math.floor(Date.now() / DAY) - days).toArray(); }
}
