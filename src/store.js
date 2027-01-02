import { DurableObject } from 'cloudflare:workers';
import { scryptSync, randomBytes, timingSafeEqual } from 'node:crypto';
import { clean, sha } from './text.js';
import { plainPilot, readShip, readPilot, xpFor } from './shared/kit.js';
import { readUps, upCode, CAP, levelOf, levelCost } from './shared/upgrades.js';
import { readOwn, spent, cleanGear, flown, priceOf, has, refund } from './shared/garage.js';
import { ARENAS } from './shared/arenas.js';
import * as F from './shared/feats.js';
import { cleanTrack, checkTrack, trialRun } from './shared/check.js';
import { CIRCUITS, RETIRED, Track } from './shared/track.js';
import { CLASSES } from './shared/sim.js';

// Accounts, results and tracks live in one database object. Password hashing is slow on
// purpose, so it runs in separate objects, one per username, and never holds up the rest.
const DAY = 864e5, ROLE = ['Player', 'Track builder', 'Admin', 'Owner'], no = (error, status = 400) => ({ error, status });
const int = (v, a, b, d = a) => (Number.isFinite(+v) ? Math.min(b, Math.max(a, Math.round(+v))) : d);
const rand = (n, abc = 'ABCDEFGHJKMNPQRSTVWXYZ23456789') => { let o = ''; while (o.length < n) for (const b of randomBytes(n * 2)) if (b < 256 - (256 % abc.length) && o.length < n) o += abc[b % abc.length]; return o; };
// counts attempts in memory only, so no addresses are ever written down
class Limits { constructor() { this.m = new Map(); } hit(k, max, ms, add = 1) { const now = Date.now(); let r = this.m.get(k); if (!r || now > r.end) { r = { n: 0, end: now + ms }; this.m.set(k, r); } r.n += add; if (this.m.size > 5000) for (const [q, v] of this.m) if (now > v.end) this.m.delete(q); return r.n <= max; } }

const N = 32768, OPT = { N, r: 8, p: 3, maxmem: 80 * 1024 * 1024 };
export class Hasher extends DurableObject {
  constructor(ctx, env) { super(ctx, env); this.lim = new Limits(); }
  make(pass) { const salt = randomBytes(16); return `s1$${salt.toString('base64')}$${scryptSync(pass.normalize('NFKC'), salt, 32, OPT).toString('base64')}`; }
  // wrong guesses are limited for each address, and for the account as a whole
  check(pass, stored, ip) {
    if (!this.lim.hit('ip:' + ip, 10, 15 * 60000, 0) || !this.lim.hit('all', 80, 15 * 60000, 0)) return 'wait';
    const [v, salt, want] = String(stored || 's1$AAAAAAAAAAAAAAAAAAAAAA==$').split('$'), got = scryptSync(pass.normalize('NFKC'), Buffer.from(salt, 'base64'), 32, OPT), w = Buffer.from(want || '', 'base64');
    if (v === 's1' && w.length === 32 && timingSafeEqual(got, w)) return 'ok';
    this.lim.hit('ip:' + ip, 10, 15 * 60000); this.lim.hit('all', 80, 15 * 60000); return 'no';
  }
}

const KEPT = 30, ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789', MC = 'm.id,m.key,m.at,m.track,m.cls,m.k,m.n,m.vis,m.promo,m.ok,length(m.pic) haspic',
  // which moments staff may watch: shared to the gallery, reported, or allowed for promotion. The rest stay private and are only ever counted
  SEE = '(u.status=0 AND (m.vis=2 OR m.reports>0 OR (m.promo=1 AND u.nopromo=0 AND m.ok<2)))', trackKey = t => t.replace(/^(t\d+)-\d+$/, '$1');
const U = 'id,uname,name,role,status,why,gear,pilot,created,seen,tmp,races,wins,podiums,tds,wrecks,dist,secs,online,xp';
export class Store extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); this.sql = ctx.storage.sql; this.lim = new Limits(); this.len = {};
    ctx.blockConcurrencyWhile(async () => {
      this.sql.exec(`
        CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY AUTOINCREMENT, uname TEXT, lname TEXT UNIQUE, hash TEXT, rec TEXT, name TEXT, role INTEGER DEFAULT 0, status INTEGER DEFAULT 0, why TEXT DEFAULT '', ship TEXT DEFAULT '', pilot TEXT DEFAULT '', created INTEGER, seen INTEGER, tmp INTEGER DEFAULT 0,
          races INTEGER DEFAULT 0, wins INTEGER DEFAULT 0, podiums INTEGER DEFAULT 0, tds INTEGER DEFAULT 0, wrecks INTEGER DEFAULT 0, dist INTEGER DEFAULT 0, secs INTEGER DEFAULT 0, online INTEGER DEFAULT 0, xp INTEGER DEFAULT 0);
        CREATE INDEX IF NOT EXISTS u_xp ON users(xp);
        CREATE TABLE IF NOT EXISTS sessions(h TEXT PRIMARY KEY, uid INTEGER, app INTEGER, created INTEGER, seen INTEGER, exp INTEGER); CREATE INDEX IF NOT EXISTS s_uid ON sessions(uid);
        CREATE TABLE IF NOT EXISTS links(h TEXT PRIMARY KEY, uid INTEGER, exp INTEGER);
        CREATE TABLE IF NOT EXISTS results(id TEXT PRIMARY KEY, uid INTEGER, at INTEGER, track TEXT, tname TEXT, cls INTEGER, mode TEXT, pos INTEGER, n INTEGER, ms INTEGER, best INTEGER, tds INTEGER, wrecks INTEGER, xp INTEGER);
        CREATE INDEX IF NOT EXISTS r_uid ON results(uid, at); CREATE INDEX IF NOT EXISTS r_at ON results(at); CREATE INDEX IF NOT EXISTS r_track ON results(track, at);
        CREATE TABLE IF NOT EXISTS bests(track TEXT, cls INTEGER, uid INTEGER, ms INTEGER, ship TEXT, at INTEGER, PRIMARY KEY(track, cls, uid)); CREATE INDEX IF NOT EXISTS b_ms ON bests(track, cls, ms); CREATE INDEX IF NOT EXISTS b_uid ON bests(uid);
        CREATE TABLE IF NOT EXISTS tracks(id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, uid INTEGER, def TEXT, live TEXT, lname TEXT, ver INTEGER DEFAULT 0, len INTEGER DEFAULT 0, updated INTEGER, published INTEGER, rev INTEGER DEFAULT 1);
        CREATE TABLE IF NOT EXISTS audit(id INTEGER PRIMARY KEY AUTOINCREMENT, at INTEGER, uid INTEGER, who TEXT, what TEXT);
        CREATE TABLE IF NOT EXISTS meta(k TEXT PRIMARY KEY, v TEXT);`);
      const cols = this.sql.exec('PRAGMA table_info(users)').toArray().map(c => c.name); if (!cols.includes('email')) { this.sql.exec("ALTER TABLE users ADD COLUMN email TEXT DEFAULT ''"); this.sql.exec('ALTER TABLE users ADD COLUMN emailok INTEGER DEFAULT 0'); }
      if (!cols.includes('pts')) { this.sql.exec('ALTER TABLE users ADD COLUMN pts INTEGER DEFAULT 0'); this.sql.exec("ALTER TABLE users ADD COLUMN ups TEXT DEFAULT ''"); this.sql.exec('ALTER TABLE users ADD COLUMN gift INTEGER DEFAULT 0'); this.sql.exec('UPDATE users SET pts=xp*4'); } // everyone starts with something for the races they have already flown
      if (!cols.includes('own')) { this.sql.exec("ALTER TABLE users ADD COLUMN own TEXT DEFAULT ''"); this.sql.exec("ALTER TABLE users ADD COLUMN gear TEXT DEFAULT ''"); }
      if (!cols.includes('feats')) this.sql.exec("ALTER TABLE users ADD COLUMN feats TEXT DEFAULT ''");
      // 11.6 took nearly everything out of the garage. What people had is written down in was, and back is what it cost them, until they have been told
      if (!cols.includes('was')) { this.sql.exec("ALTER TABLE users ADD COLUMN was TEXT DEFAULT ''"); this.sql.exec('ALTER TABLE users ADD COLUMN back INTEGER DEFAULT 0'); for (const u of this.sql.exec("SELECT id,ups,own,gear,pilot FROM users WHERE ups<>'' OR own<>'' OR gear<>'' OR pilot<>''").toArray()) this.sql.exec('UPDATE users SET was=?,back=?,ups=?,own=?,gear=?,pilot=? WHERE id=?', JSON.stringify([u.ups, u.own, u.gear, u.pilot]), refund(u.ups, u.own), upCode(u.ups), readOwn(u.own).join(','), u.gear ? JSON.stringify(cleanGear(u.gear)) : '', plainPilot(u.pilot), u.id); }
      if (!cols.includes('career')) this.sql.exec("ALTER TABLE users ADD COLUMN career TEXT DEFAULT ''");
      this.sql.exec("UPDATE users SET rec='' WHERE rec<>''"); this.sql.exec('CREATE INDEX IF NOT EXISTS u_mail ON users(email)');
      this.sql.exec('CREATE TABLE IF NOT EXISTS mails(h TEXT PRIMARY KEY, uid INTEGER, kind TEXT, email TEXT, exp INTEGER)');
      // moments people have kept. ok: 0 waiting to be looked at, 1 fit for the gallery, 2 not. promo: may be used in Perigee's own videos, unless its owner has said no to that altogether
      this.sql.exec('CREATE TABLE IF NOT EXISTS moments(id TEXT PRIMARY KEY, key TEXT, uid INTEGER, at INTEGER, track TEXT, cls INTEGER, k TEXT, n INTEGER, data TEXT, pic BLOB, vis INTEGER DEFAULT 0, promo INTEGER DEFAULT 1, ok INTEGER DEFAULT 0, reports INTEGER DEFAULT 0); CREATE TABLE IF NOT EXISTS seen(uid INTEGER, id TEXT, PRIMARY KEY(uid, id)) WITHOUT ROWID; CREATE INDEX IF NOT EXISTS m_uid ON moments(uid, at); CREATE INDEX IF NOT EXISTS m_vis ON moments(vis, ok, at)');
      if (!cols.includes('nopromo')) this.sql.exec('ALTER TABLE users ADD COLUMN nopromo INTEGER DEFAULT 0');
      // links that open one track for nothing: a track has one at a time
      this.sql.exec('CREATE TABLE IF NOT EXISTS passes(code TEXT PRIMARY KEY, track TEXT UNIQUE, uid INTEGER, at INTEGER, n INTEGER DEFAULT 0)');
      // what the track manager has changed, a line for each track that isn't as it comes
      this.sql.exec('CREATE TABLE IF NOT EXISTS tset(id TEXT PRIMARY KEY, o TEXT)'); F.useRules(this.rules());
      // laps set before Fourfold grew are kept, but under the name of the lap they were set on
      this.sql.exec("UPDATE OR REPLACE bests SET track='fold1' WHERE track='fourfold' AND at<?", Date.UTC(2026, 11, 30, 4, 1));
      if (!(await ctx.storage.getAlarm())) await ctx.storage.setAlarm(Date.now() + DAY);
    });
  }
  all(q, ...a) { return this.sql.exec(q, ...a).toArray(); }
  one(q, ...a) { return this.sql.exec(q, ...a).toArray()[0] || null; }
  log(me, what) { this.sql.exec('INSERT INTO audit(at,uid,who,what) VALUES(?,?,?,?)', Date.now(), me.id, me.uname, what); }
  async alarm() { const now = Date.now(); this.sql.exec('DELETE FROM sessions WHERE exp<?', now); this.sql.exec('DELETE FROM links WHERE exp<?', now); this.sql.exec('DELETE FROM mails WHERE exp<?', now); this.sql.exec('DELETE FROM audit WHERE at<?', now - 365 * DAY); await this.ctx.storage.setAlarm(now + DAY); }
  limit(k, max, ms) { return this.lim.hit(k, max, ms); }

  // ---- accounts
  taken(l) { return !!this.one('SELECT 1 x FROM users WHERE lname=?', l); }
  cred(l) { return this.one('SELECT id,hash,status,why,role FROM users WHERE lname=?', l); }
  credId(id) { return this.one('SELECT id,lname,hash,role FROM users WHERE id=?', id); }
  async create({ uname, hash, email, name, ship, pilot, app }) {
    const l = uname.toLowerCase(); if (this.taken(l)) return no('That username is taken.', 409);
    const now = Date.now(); if (this.one('SELECT COUNT(*) n FROM users WHERE email=?', email).n >= 5) return no('That email address can’t be used for another account.');
    const id = this.one('INSERT INTO users(uname,lname,hash,email,name,ship,pilot,created,seen) VALUES(?,?,?,?,?,?,?,?,?) RETURNING id', uname, l, hash, email, clean(name, 14, uname.slice(0, 14)), readShip(ship) ? ship : '', readPilot(pilot) ? pilot : '', now, now).id;
    return { id, token: await this.session(id, app), user: this.me(id) };
  }
  async session(id, app) {
    const token = randomBytes(32).toString('base64url'), h = await sha('ses:' + token), now = Date.now(); this.sql.exec('INSERT INTO sessions VALUES(?,?,?,?,?,?)', h, id, app ? 1 : 0, now, now, now + (app ? 365 : 60) * DAY);
    this.sql.exec('DELETE FROM sessions WHERE uid=? AND h NOT IN (SELECT h FROM sessions WHERE uid=? ORDER BY seen DESC LIMIT 20)', id, id); return token;
  }
  async who(token) {
    const h = await sha('ses:' + token), now = Date.now(), s = this.one('SELECT * FROM sessions WHERE h=? AND exp>?', h, now); if (!s) return null;
    const u = this.one(`SELECT ${U} FROM users WHERE id=? AND status=0`, s.uid); if (!u) return null;
    if (now - s.seen > DAY / 2) { this.sql.exec('UPDATE sessions SET seen=?,exp=? WHERE h=?', now, now + (s.app ? 365 : 60) * DAY, h); this.sql.exec('UPDATE users SET seen=? WHERE id=?', now, u.id); }
    return { ...u, h };
  }
  out(h) { this.sql.exec('DELETE FROM sessions WHERE h=?', h); }
  outAll(id, keep = '') { this.sql.exec('DELETE FROM sessions WHERE uid=? AND h<>?', id, keep); this.sql.exec('DELETE FROM links WHERE uid=?', id); }
  // ---- email: one-time links to confirm an address or choose a new password
  async mailToken(uid, kind, email) { const t = randomBytes(24).toString('base64url'); this.sql.exec('DELETE FROM mails WHERE uid=? AND kind=?', uid, kind); this.sql.exec('INSERT INTO mails VALUES(?,?,?,?,?)', await sha('mail:' + t), uid, kind, email, Date.now() + (kind === 'reset' ? 36e5 : 7 * DAY)); return t; }
  async mailRow(t, kind) { return this.one('SELECT h,uid,email FROM mails WHERE h=? AND kind=? AND exp>?', await sha('mail:' + t), kind, Date.now()); }
  address(id) { return this.one('SELECT uname,email,emailok FROM users WHERE id=?', id); }
  // a confirmed address stays in use until the new one is confirmed too
  async newEmail(id, email, canSend) { const u = this.address(id); if (email !== u.email && this.one('SELECT COUNT(*) n FROM users WHERE email=?', email).n >= 5) return no('That email address can’t be used for another account.'); if (!u.emailok || !canSend) this.sql.exec('UPDATE users SET email=?,emailok=0 WHERE id=?', email, id); return { t: await this.mailToken(id, 'confirm', email), uname: u.uname, old: u.emailok && u.email !== email ? u.email : '' }; }
  async confirm(t, wrong) { const m = await this.mailRow(t, 'confirm'); if (!m) return no('That link has run out or has been used. Get a new one from your account settings.', 404); this.sql.exec('DELETE FROM mails WHERE h=?', m.h); if (wrong) this.sql.exec("UPDATE users SET email='',emailok=0 WHERE id=? AND email=?", m.uid, m.email); else this.sql.exec('UPDATE users SET email=?,emailok=1 WHERE id=?', m.email, m.uid); return { ok: 1, id: m.uid }; }
  async forgot(email) { const o = []; for (const u of this.all('SELECT id,uname FROM users WHERE email=? AND status=0 LIMIT 5', email)) o.push({ uname: u.uname, t: await this.mailToken(u.id, 'reset', email) }); return o; }
  async resetLook(t) { const m = await this.mailRow(t, 'reset'), u = m && this.one('SELECT id,uname,lname,role FROM users WHERE id=? AND status=0 AND email=?', m.uid, m.email); return u || no('That link has run out or has been used. Ask for a new one.', 404); }
  async reset(t, hash, app) { const u = await this.resetLook(t); if (u.error) return u; this.sql.exec("DELETE FROM mails WHERE uid=? AND kind='reset'", u.id); this.sql.exec('UPDATE users SET hash=?,tmp=0,emailok=1 WHERE id=?', hash, u.id); this.outAll(u.id); return { token: await this.session(u.id, app), user: this.me(u.id) }; }
  setPass(id, hash, keep) { this.sql.exec('UPDATE users SET hash=?,tmp=0 WHERE id=?', hash, id); this.outAll(id, keep); }
  stats(u) { return { races: u.races, wins: u.wins, podiums: u.podiums, tds: u.tds, wrecks: u.wrecks, dist: u.dist, secs: u.secs, online: u.online, xp: u.xp, built: this.one('SELECT COUNT(*) n FROM tracks WHERE uid=? AND live IS NOT NULL', u.id).n, records: this.records(u.id) }; }
  records(id) { return this.one('SELECT COUNT(*) n FROM bests b WHERE uid=? AND NOT EXISTS(SELECT 1 FROM bests c JOIN users x ON x.id=c.uid WHERE c.track=b.track AND c.cls=b.cls AND c.ms<b.ms AND x.status=0)', id).n; }
  trackName(k) { const c = CIRCUITS.find(q => q.id === k) || ARENAS.find(q => q.id === k) || RETIRED[k]; if (c) return this.nameOf(c); const m = /^t(\d+)-/.exec(k), t = m && this.one('SELECT lname FROM tracks WHERE id=?', +m[1]); return (t && t.lname) || 'Retired track'; }
  // stars, opened tracks and achievements. Somebody from before there were any gets theirs worked out from what they have already done, once
  feats(id, look) {
    const u = this.one('SELECT feats,races,wins,podiums,tds,online FROM users WHERE id=?', id); if (!u) return { state: F.blank() }; if (u.feats) return { state: F.clean(u.feats) };
    const l = q => this.all(q, id).map(r => r.track), raced = l('SELECT DISTINCT track FROM results WHERE uid=?'), r = F.start({ open: [...raced, ...l('SELECT DISTINCT track FROM bests WHERE uid=?')], raced, podiums: l("SELECT DISTINCT track FROM results WHERE uid=? AND ms>0 AND pos<=3 AND n>=6 AND mode IN ('race','online')"), races: u.races, wins: u.wins, pods: u.podiums, Takedown: u.tds, online: u.online });
    if (look) return { state: r.state }; this.sql.exec('UPDATE users SET feats=?,pts=pts+? WHERE id=?', JSON.stringify(r.state), r.pay, id); return r.won.length ? { state: r.state, hello: { n: r.won.length, pay: r.pay } } : { state: r.state };
  }
  bests(id) { return this.all('SELECT track,cls,ms,at,(SELECT COUNT(*)+1 FROM bests c JOIN users x ON x.id=c.uid WHERE c.track=b.track AND c.cls=b.cls AND c.ms<b.ms AND x.status=0) rank FROM bests b WHERE uid=? ORDER BY track,cls LIMIT 120', id).map(b => ({ ...b, name: this.trackName(b.track) })); }
  recent(id, n = 12) { return this.all('SELECT at,tname,cls,mode,pos,n,ms,best,tds,xp FROM results WHERE uid=? ORDER BY at DESC LIMIT ?', id, n); }
  // medals for what is fitted and owned
  tuned(id, state) { const u = this.one('SELECT ups FROM users WHERE id=?', id), t = F.tuned(state, upCode(u && u.ups)); if (u && JSON.stringify(t.state) !== JSON.stringify(state)) this.sql.exec('UPDATE users SET feats=?,pts=pts+? WHERE id=?', JSON.stringify(t.state), t.pay, id); return t; }
  me(id) { const f = this.feats(id), k = f.state && this.one('SELECT id FROM users WHERE id=?', id) ? this.tuned(id, f.state) : null; if (k) { f.state = k.state; if (k.won.length) f.hello = { n: k.won.length + (f.hello ? f.hello.n : 0), pay: k.pay + (f.hello ? f.hello.pay : 0) }; } const u = this.one(`SELECT ${U},email,emailok,pts,ups,own,back FROM users WHERE id=?`, id); return u && { feats: f.state, ...(f.hello ? { hello: f.hello } : {}), pts: u.pts || 0, ups: upCode(u.ups), own: readOwn(u.own).join(','), gear: cleanGear(u.gear), ...(u.back ? { back: u.back } : {}), username: u.uname, name: u.name, role: u.role, pilot: u.pilot, created: u.created, tmp: u.tmp, email: u.email, emailok: u.emailok, stats: this.stats(u), bests: this.bests(id), recent: this.recent(id) }; }
  // points only ever go up; what is left to spend is worked out from what the upgrades cost, so taking them all back is free
  upgrades(id, o) {
    const f = this.feats(id), u = this.one('SELECT pts,ups,own,gear,gift FROM users WHERE id=?', id); if (!u) return no('Not found.', 404);
    const add = u.gift ? 0 : int(o.claim, 0, 200000, 0); if (add) { this.sql.exec('UPDATE users SET pts=pts+?,gift=1 WHERE id=?', add, id); u.pts += add; if (o.feats) { const j = F.join(f.state, JSON.stringify(o.feats).slice(0, 6000)); f.state = j.state; u.pts += j.pay; this.sql.exec('UPDATE users SET feats=?,pts=pts+? WHERE id=?', JSON.stringify(j.state), j.pay, id); } }
    if (o.ups !== undefined) { if (!/^L[0-5]$/.test(o.ups)) return no('That level isn’t valid. Update Perigee and try again.'); if (spent(o.ups, u.own) > u.pts) return no('Not enough points for that.'); this.sql.exec('UPDATE users SET ups=? WHERE id=?', o.ups, id); u.ups = o.ups; }
    if (o.seen) this.sql.exec('UPDATE users SET back=0 WHERE id=?', id);
    // tracks are kept for good: buying only ever adds to the list
    // a track costs whatever it costs today, whatever the phone thought, and what was paid is written down in case that changes
    if (o.own !== undefined) {
      const had = readOwn(u.own), stars = F.starCount(f.state), l = [...had]; for (const k of readOwn(String(o.own).slice(0, 1800))) {
        if (had.includes(k)) continue; const key = k.split('x')[0], q = F.rungs().find(g => g.key === key); if (has(had, key) || !q || !q.price) continue;
        if (stars < q.need) return no('You need more stars to open that track.'); l.push(priceOf(key) === q.price ? key : `${key}x${q.price}`);
      }
      const now = readOwn(l.join(',')).join(','); if (now !== had.join(',')) { if (spent(u.ups, now) > u.pts) return no('Not enough points for that.'); this.sql.exec('UPDATE users SET own=? WHERE id=?', now, id); u.own = now; }
    }
    if (o.gear !== undefined) { const g = JSON.stringify(cleanGear(o.gear)); if (g.length < 2000) { this.sql.exec('UPDATE users SET gear=? WHERE id=?', g, id); u.gear = g; } }
    const k = this.tuned(id, f.state); return { pts: u.pts + k.pay, ups: upCode(u.ups), own: readOwn(u.own).join(','), gear: cleanGear(u.gear), feats: k.state, won: k.won, claimed: add };
  }
  edit(id, o) {
    const u = this.one('SELECT uname,name,own FROM users WHERE id=?', id);
    if (o.name !== undefined) { const v = clean(o.name, 14, ''); if (!v) return no('Choose a different pilot name.'); this.sql.exec('UPDATE users SET name=? WHERE id=?', v, id); }
    if (o.ship !== undefined) { if (o.ship && !readShip(o.ship)) return no('That ship isn’t valid.'); this.sql.exec('UPDATE users SET ship=? WHERE id=?', o.ship || '', id); }
    if (o.pilot !== undefined) { if (o.pilot && !readPilot(o.pilot)) return no('That pilot isn’t valid.'); this.sql.exec('UPDATE users SET pilot=? WHERE id=?', plainPilot(o.pilot), id); } void u;
    // the game's own save, checked for shape and never shown to anyone else
    return { user: this.me(id) };
  }
  remove(id) {
    const u = this.one('SELECT uname FROM users WHERE id=?', id); if (!u) return; this.sql.exec('DELETE FROM seen WHERE uid=? OR id IN (SELECT id FROM moments WHERE uid=?)', id, id); for (const t of ['sessions', 'links', 'mails', 'results', 'bests', 'moments']) this.sql.exec(`DELETE FROM ${t} WHERE uid=?`, id);
    this.sql.exec('UPDATE tracks SET uid=0 WHERE uid=?', id); this.sql.exec("UPDATE audit SET who='Deleted account' WHERE uid=?", id); this.sql.exec("UPDATE audit SET what=replace(what,?,'a deleted account')", '“' + u.uname + '”'); this.sql.exec('DELETE FROM users WHERE id=?', id);
  }

  // ---- moments
  mLine(m) { return { id: m.id, at: m.at, track: m.track, tname: this.trackName(m.track), cls: m.cls, k: m.k, n: m.n, url: m.haspic ? `/mp/${m.id}-${m.key}` : '', vis: m.vis, promo: m.promo, ok: m.ok, ...(m.name === undefined ? {} : { by: m.name, username: m.uname }), ...(m.reports === undefined ? {} : { reports: m.reports }), ...(m.seen === undefined ? {} : { seen: m.seen, key: trackKey(m.track) }) }; }
  mList(uid) { return { max: KEPT, promo: this.one('SELECT nopromo n FROM users WHERE id=?', uid).n ? 0 : 1, list: this.all(`SELECT ${MC} FROM moments m WHERE uid=? ORDER BY at DESC`, uid).map(m => this.mLine(m)) }; }
  mSave(uid, o, pic) {
    if (this.one('SELECT COUNT(*) n FROM moments WHERE uid=?', uid).n >= KEPT) return no(`You can keep ${KEPT} moments. Delete one to make room.`); if (this.one('SELECT COUNT(*) n FROM moments').n >= 20000) return no('The gallery is full at the moment. It stays on this device.', 503); if (this.trackName(o.track) === 'Retired track') return no('That track isn’t in the game any more.');
    const id = rand(16, ABC), key = rand(12, ABC); this.sql.exec('INSERT INTO moments(id,key,uid,at,track,cls,k,n,data,pic,vis,promo) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)', id, key, uid, Date.now(), o.track, o.cls, o.k, o.n, o.data, pic, o.vis, o.promo); return this.mLine(this.one(`SELECT ${MC} FROM moments m WHERE id=?`, id));
  }
  // who may open one: its owner always, anybody with the link if it is shared, and an admin if it is waiting for them or may be used in videos
  mOne(id, me) {
    const m = this.one(`SELECT ${MC},data,uid,reports,u.name,u.uname,u.status,u.nopromo FROM moments m JOIN users u ON u.id=m.uid WHERE m.id=?`, id), own = m && me && m.uid === me.id, staff = m && me && me.role > 1 && (m.vis === 2 || m.reports > 0 || (m.promo && !m.nopromo)); if (!m || !(own || staff || (m.vis > 0 && m.ok < 2 && !m.status))) return no('This moment is private, or it has been deleted.', 404); if (me && me.role > 1) this.sql.exec('INSERT OR IGNORE INTO seen VALUES(?,?)', me.id, m.id);
    return { ...this.mLine({ ...m, reports: undefined }), data: m.data, mine: own ? 1 : 0, ...(own || staff ? {} : { promo: undefined, ok: undefined }) };
  }
  filmLines(l) { return l.map(({ uid, ...f }) => { const u = uid && this.one('SELECT name,uname FROM users WHERE id=?', uid); return { ...f, tname: this.trackName(f.track), by: u ? u.name : 'A guest', username: u ? u.uname : '' }; }); }
  mPic(id, key) { const m = this.one('SELECT pic FROM moments WHERE id=? AND key=?', id, key); return m && m.pic; }
  mEdit(uid, o) {
    const m = this.one('SELECT vis,ok FROM moments WHERE id=? AND uid=?', String(o.id), uid); if (!m) return no('That moment has already gone.', 404); const vis = int(o.vis, 0, 2, m.vis); this.sql.exec('UPDATE moments SET vis=?,promo=? WHERE id=?', vis, o.promo ? 1 : 0, o.id); if (!vis && m.vis) this.sql.exec('UPDATE moments SET key=? WHERE id=?', rand(12, ABC), o.id); return this.mLine(this.one(`SELECT ${MC} FROM moments m WHERE id=?`, o.id));
  }
  mData(uid, id) { const m = this.one('SELECT data FROM moments WHERE id=? AND uid=?', String(id), uid); return m || no('That moment has already gone.', 404); }
  mTrim(uid, id, data) { this.sql.exec('UPDATE moments SET data=? WHERE id=? AND uid=?', data, String(id), uid); return { ok: 1 }; }
  // how many moments are kept for each track, by the name it goes by in the track manager
  mByTrack() { const o = {}; for (const q of this.all('SELECT track,COUNT(*) n FROM moments GROUP BY track')) { const k = q.track.replace(/^(t\d+)-\d+$/, '$1'); o[k] = (o[k] || 0) + q.n; } return o; }
  mNew(me) { const o = {}; for (const q of this.all(`SELECT track,COUNT(*) n FROM moments m JOIN users u ON u.id=m.uid WHERE ${SEE} AND NOT EXISTS(SELECT 1 FROM seen s WHERE s.uid=? AND s.id=m.id) GROUP BY track`, me.id)) { const k = trackKey(q.track); o[k] = (o[k] || 0) + q.n; } return o; }
  // every moment staff may watch, from every track, newest first. What has been watched is kept for each of them separately
  mAll(me, kind, p) {
    const from = `FROM moments m JOIN users u ON u.id=m.uid LEFT JOIN seen s ON s.id=m.id AND s.uid=? WHERE ${SEE}`, W = kind === 'all' ? '' : ' AND s.id IS NULL', n = w => this.one(`SELECT COUNT(*) n ${from}${w}`, me.id).n, l = this.all(`SELECT ${MC},m.reports,u.name,u.uname,s.id IS NOT NULL seen ${from}${W} ORDER BY m.at DESC,m.id LIMIT 41 OFFSET ?`, me.id, int(p, 0, 1000, 0) * 40), all = n('');
    return { fresh: n(' AND s.id IS NULL'), all, hidden: this.one('SELECT COUNT(*) n FROM moments').n - all, more: l.length > 40 ? 1 : 0, list: l.slice(0, 40).map(m => this.mLine(m)) };
  }
  mSeen(me, id, on) {
    if (id === '*') this.sql.exec(`INSERT OR IGNORE INTO seen SELECT ?,m.id FROM moments m JOIN users u ON u.id=m.uid WHERE ${SEE}`, me.id); else if (!on) this.sql.exec('DELETE FROM seen WHERE uid=? AND id=?', me.id, String(id)); else if (this.one('SELECT id FROM moments WHERE id=?', String(id))) this.sql.exec('INSERT OR IGNORE INTO seen VALUES(?,?)', me.id, String(id)); return { ok: 1 };
  }
  mDel(uid, id) { this.sql.exec('DELETE FROM seen WHERE id IN (SELECT id FROM moments WHERE id=? AND uid=?)', String(id), uid); this.sql.exec('DELETE FROM moments WHERE id=? AND uid=?', String(id), uid); return { ok: 1 }; }
  mPromo(uid, on) { this.sql.exec('UPDATE users SET nopromo=? WHERE id=?', on ? 0 : 1, uid); return { promo: on ? 1 : 0 }; }
  mShared(p, n = 24, uid = 0) { const l = this.all(`SELECT ${MC},u.name,u.uname FROM moments m JOIN users u ON u.id=m.uid WHERE vis=2 AND ok=1 AND u.status=0 AND (?=0 OR uid=?) ORDER BY at DESC LIMIT ? OFFSET ?`, uid, uid, n + 1, int(p, 0, 1000, 0) * n); return { more: l.length > n ? 1 : 0, list: l.slice(0, n).map(m => this.mLine({ ...m, promo: undefined })) }; }
  // three people saying something is wrong takes it out of the gallery until it has been looked at again
  mReport(id) { this.sql.exec('UPDATE moments SET reports=reports+1 WHERE id=? AND vis>0', String(id)); this.sql.exec('UPDATE moments SET ok=0 WHERE id=? AND reports>=3 AND ok=1', String(id)); return { ok: 1 }; }
  mAdmin(kind, p) {
    const W = { waiting: 'vis=2 AND ok=0', reported: 'reports>0 AND ok<2', gallery: 'vis=2 AND ok=1', promo: 'promo=1 AND u.nopromo=0 AND u.status=0 AND ok<2' }, count = Object.fromEntries(Object.entries(W).map(([k, w]) => [k, this.one(`SELECT COUNT(*) n FROM moments m JOIN users u ON u.id=m.uid WHERE ${w}`).n]));
    return { count, list: this.all(`SELECT ${MC},reports,u.name,u.uname FROM moments m JOIN users u ON u.id=m.uid WHERE ${W[kind] || W.waiting} ORDER BY at DESC LIMIT 40 OFFSET ?`, int(p, 0, 1000, 0) * 40).map(m => this.mLine(m)) };
  }
  mJudge(me, id, act) { const m = this.one('SELECT m.id,u.uname FROM moments m JOIN users u ON u.id=m.uid WHERE m.id=?', String(id)); if (!m) return no('That moment has gone.', 404); if (act !== 'show' && act !== 'hide') return no('Unknown action.'); this.sql.exec('UPDATE moments SET ok=?,reports=0 WHERE id=?', act === 'show' ? 1 : 2, m.id); this.log(me, `${act === 'show' ? 'Put a moment by' : 'Hid a moment by'} “${m.uname}”${act === 'show' ? ' in the gallery' : ''}`); return { ok: 1 }; }

  // ---- signing in on a second device with a short code
  async link(id) { const c = rand(8); this.sql.exec('DELETE FROM links WHERE uid=?', id); this.sql.exec('INSERT INTO links VALUES(?,?,?)', await sha('lnk:' + c), id, Date.now() + 180000); return { code: c }; }
  async linkLook(c, use, app) { const h = await sha('lnk:' + c), l = this.one('SELECT uid FROM links WHERE h=? AND exp>?', h, Date.now()), u = l && this.one('SELECT id,uname,name,pilot FROM users WHERE id=? AND status=0', l.uid); if (!u) return no('That code has run out. Get a new one.', 404); if (!use) return { username: u.uname, name: u.name, pilot: u.pilot }; this.sql.exec('DELETE FROM links WHERE h=?', h); return { token: await this.session(u.id, app), user: this.me(u.id) }; }

  // ---- results
  trackInfo(key) {
    const a = ARENAS.find(q => q.id === key); if (a) return { name: a.name, laps: 1, len: 0, arena: 1 }; const c = CIRCUITS.find(q => q.id === key); if (c) return { name: this.nameOf(c), laps: Math.min(c.laps, this.rule(key).laps || 9), len: this.len[key] || (this.len[key] = Math.round(new Track(c).length)) };
    if (RETIRED[key]) return { name: RETIRED[key].name, laps: 3, len: RETIRED[key].len }; // from a phone that hasn’t updated yet
    const m = /^t(\d{1,8})-(\d{1,6})$/.exec(key), t = m && this.one('SELECT live,lname,ver,len FROM tracks WHERE id=?', +m[1]); return t && t.live && t.ver === +m[2] ? { name: t.lname, laps: JSON.parse(t.live).laps, len: t.len } : null;
  }
  results(id, list) {
    let fs = this.feats(id).state, won = [], extra = 0; const ship = flown(cleanGear((this.one('SELECT gear FROM users WHERE id=?', id) || {}).gear)); let took = 0; const beat = [];
    for (const r of list.slice(0, 40)) {
      if (!r || !/^[0-9a-f-]{16,40}$/.test(r.id) || !['race', 'trial', 'online', 'duel'].includes(r.mode) || this.one('SELECT 1 x FROM results WHERE id=?', r.id)) continue;
      const t = this.trackInfo(String(r.track)), cls = int(r.cls, 0, 3); if (!t || !!t.arena !== (r.mode === 'duel') || !this.lim.hit('res:' + id, 90, 36e5)) continue;
      const laps = r.mode === 'trial' ? 3 : t.laps, fast = t.len / (CLASSES[cls].v * 1.5) * 1000, o = { mode: r.mode, n: r.mode === 'trial' ? 1 : int(r.n, 1, 8), pos: 1, ms: int(r.ms, 0, 36e5, 0), best: int(r.best, 0, 36e5, 0), tds: r.mode === 'trial' ? 0 : int(r.tds, 0, t.arena ? 99 : 40), wrecks: int(r.wrecks, 0, t.arena ? 99 : 40) }; if (t.arena) { o.best = 0; o.ms = int(o.ms, 0, 301000, 0); }
      o.pos = int(r.pos, 1, o.n, o.n); if ((o.ms && o.ms < fast * laps) || (o.best && o.best < fast) || (o.ms && o.best * laps > o.ms + 50)) continue; // faster than any ship can go
      const xp = o.ms ? xpFor(o) : 15, race = o.mode === 'trial' ? 0 : 1, win = race && o.ms && o.pos === 1 && o.n > 1 ? 1 : 0, at = int(r.at, Date.now() - 30 * DAY, Date.now(), Date.now());
      this.sql.exec('INSERT INTO results VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)', r.id, id, at, r.track, t.name, cls, o.mode, o.pos, o.n, o.ms, o.best, o.tds, o.wrecks, xp);
      this.sql.exec('UPDATE users SET races=races+?,wins=wins+?,podiums=podiums+?,tds=tds+?,wrecks=wrecks+?,dist=dist+?,secs=secs+?,online=online+?,xp=xp+?,pts=pts+? WHERE id=?', race, win, race && o.ms && o.pos <= 3 && o.n > 3 ? 1 : 0, o.tds, o.wrecks, o.ms ? t.len * laps : 0, Math.round(o.ms / 1000), o.mode === 'online' ? 1 : 0, xp, int(r.pts, 0, CAP, 0), id);
      const w = F.apply(fs, { track: r.track, mode: o.mode, cls, pos: o.pos, n: o.n, ms: o.ms, pts: int(r.pts, 0, CAP, 0), tds: o.tds, wrecks: o.wrecks, got: F.cleanGot(r.got), at, tv: !!r.tv, photo: !!r.photo, back: !!r.back }); fs = w.state; won = won.concat(w.won); extra += w.pay;
      // records are for ships without upgrades, so everyone has the same chance at them
      if (o.best && !(+r.up > 0)) { const b = this.one('SELECT ms FROM bests WHERE track=? AND cls=? AND uid=?', r.track, cls, id); if (!b || o.best < b.ms) { this.sql.exec('INSERT OR REPLACE INTO bests VALUES(?,?,?,?,?,?)', r.track, cls, id, o.best, ship, at); beat.push({ track: t.name, cls, ms: o.best, rank: this.rank(r.track, cls, o.best) }); } } took++;
    }
    if (took) this.sql.exec('UPDATE users SET feats=?,pts=pts+? WHERE id=?', JSON.stringify(fs), extra, id);
    if (took) this.sql.exec('DELETE FROM results WHERE uid=? AND id NOT IN (SELECT id FROM results WHERE uid=? ORDER BY at DESC LIMIT 300)', id, id);
    const u = this.one('SELECT xp,pts,ups,own FROM users WHERE id=?', id); return { took, beat, feats: fs, won, xp: u ? u.xp : 0, pts: u ? u.pts : 0, ups: upCode(u && u.ups), own: readOwn(u && u.own).join(',') };
  }
  rank(track, cls, ms) { return this.one('SELECT COUNT(*)+1 n FROM bests b JOIN users x ON x.id=b.uid WHERE track=? AND cls=? AND ms<? AND x.status=0', track, cls, ms).n; }
  board(track, cls, id) {
    const rows = this.all('SELECT x.uname username,x.name,x.pilot,b.ms,b.at FROM bests b JOIN users x ON x.id=b.uid WHERE track=? AND cls=? AND x.status=0 ORDER BY ms,b.at LIMIT 50', track, cls), m = id && this.one('SELECT ms FROM bests WHERE track=? AND cls=? AND uid=?', track, cls, id);
    return { rows, mine: m ? { ms: m.ms, rank: this.rank(track, cls, m.ms) } : null };
  }
  // every track at once: the three quickest on each, and how you stand
  boards(cls, id) {
    const out = {}, at = t => (out[t] = out[t] || { rows: [], mine: null }); for (const { track, k, ...r } of this.all('SELECT * FROM (SELECT b.track,x.uname username,x.name,x.pilot,b.ms,ROW_NUMBER() OVER (PARTITION BY b.track ORDER BY b.ms,b.at) k FROM bests b JOIN users x ON x.id=b.uid WHERE b.cls=? AND x.status=0) WHERE k<=3 ORDER BY track,k', cls)) at(track).rows.push(r);
    if (id) for (const m of this.all('SELECT track,ms FROM bests WHERE cls=? AND uid=?', cls, id)) at(m.track).mine = { ms: m.ms, rank: this.rank(m.track, cls, m.ms) }; return { tracks: out };
  }
  top() { return { rows: this.all('SELECT uname username,name,pilot,xp,races,wins,tds FROM users WHERE status=0 AND xp>0 ORDER BY xp DESC LIMIT 50') }; }
  pilot(l) { const u = this.one(`SELECT ${U} FROM users WHERE lname=? AND status=0`, l); return u ? { username: u.uname, name: u.name, ship: flown(cleanGear(u.gear)), pilot: u.pilot, created: u.created, feats: this.feats(u.id).state, stats: this.stats(u), bests: this.bests(u.id), moments: this.mShared(0, 12, u.id).list } : no('No pilot with that name.', 404); }

  // ---- tracks
  // what has been changed about each: { hide, need, price, name, place, laps }. The ones that come with the game can't be deleted, only taken out
  // The ones we took out for good go out as hidden too, so that a phone which hasn't updated drops them as well
  rules() { return (this.rs = this.rs || Object.fromEntries([...this.all('SELECT id,o FROM tset').map(r => { const o = JSON.parse(r.o), c = CIRCUITS.find(q => q.id === r.id); return [r.id, c && o.laps ? { ...o, k: o.laps / c.laps } : o]; }), ...F.OLD.map(id => [id, { hide: 1 }])])); }
  rule(id) { return this.rules()[F.plainId(id)] || {}; }
  nameOf(c) { return this.rule(c.id).name || c.name; }
  laps(id) { const c = CIRCUITS.find(q => q.id === id); return c ? this.rule(id).laps || c.laps : 0; }
  first() { const id = F.ORDER.find(q => !F.GONE.has(q)), c = CIRCUITS.find(q => q.id === id); return c ? { id, name: this.nameOf(c) } : null; }
  setTrack(me, o) {
    const id = String(o.id || ''); if (F.OLD.includes(id)) return no('That track isn’t in the game any more.', 404); const c = F.HOMES.includes(id) && CIRCUITS.find(q => q.id === id), t = !c && /^t\d{1,8}$/.test(id) && this.one('SELECT id,name,lname FROM tracks WHERE id=?', +id.slice(1)); if (!c && !t) return no('That track doesn’t exist.', 404);
    const was = this.one('SELECT o FROM tset WHERE id=?', id), r = o.reset ? {} : was ? JSON.parse(was.o) : {}, b = F.baseRung(id), what = c ? this.nameOf(c) : t.lname || t.name, put = (k, v, usual) => { if (v === usual || v === '') delete r[k]; else r[k] = v; }, off = F.HOMES.filter(q => F.GONE.has(q)).length;
    if (o.reset && was && JSON.parse(was.o).hide) r.hide = 1; if (o.hide !== undefined) { if (!c) return no('Take a built track down instead.'); if (o.hide) r.hide = 1; else delete r.hide; }
    for (const [k, hi, say] of [['need', F.EVERY, 'stars'], ['price', 50000, 'points']]) if (o[k] !== undefined) { const v = Number(o[k]); if (!Number.isInteger(v) || v < 0 || v > hi) return no(`Use a whole number of ${say} from 0 to ${hi.toLocaleString('en-GB')}.`); put(k, v, b[k]); }
    if (c) { if (o.laps !== undefined) { const v = Number(o.laps); if (!Number.isInteger(v) || v < 1 || v > 9) return no('A race can have from 1 to 9 laps.'); put('laps', v, c.laps); } for (const [k, n] of [['name', 22], ['place', 80]]) if (o[k] !== undefined) { const v = clean(o[k], n, ''); if (!v) return no(k === 'name' ? 'Give the track a different name.' : 'Use different words to describe it.'); put(k, v, c[k]); } if (r.name && CIRCUITS.some(q => q.id !== id && this.nameOf(q).toLowerCase() === r.name.toLowerCase())) return no('Another track already has that name.'); }
    const next = { ...this.rules(), [id]: r }; F.useRules(next); const free = F.HOMES.filter(q => !F.GONE.has(q) && !F.rung(q)).length, most = F.MAXSTARS, now = F.rung(id); if (!free || (now && now.need > most)) { F.useRules(this.rules()); return no(free ? `There are only ${most} stars to win, so nobody could ever open that.` : 'At least one track has to be free from the start, or new players would have nothing to race on.'); }
    if (Object.keys(r).length) this.sql.exec('INSERT OR REPLACE INTO tset VALUES(?,?)', id, JSON.stringify(r)); else this.sql.exec('DELETE FROM tset WHERE id=?', id); this.rs = null; F.useRules(this.rules()); void off;
    const name = c ? this.nameOf(c) : what; this.log(me, o.hide !== undefined ? `${o.hide ? 'Took' : 'Put'} the track “${name}” ${o.hide ? 'out of' : 'back in'} the game` : o.reset ? `Put the settings of “${name}” back to normal` : `Changed the settings of “${name}”`); return { ok: 1 };
  }
  // a track's link for friends. act: get (made if there isn't one), new (the old one stops working) or off
  passFor(me, o) {
    const id = String(o.id || ''), g = this.given(id); if (!g) return no('Only a track that is in the game can have a link.', 404); const was = this.one('SELECT code,n FROM passes WHERE track=?', id);
    if (o.act === 'off') { if (was) { this.sql.exec('DELETE FROM passes WHERE track=?', id); this.log(me, `Switched off the free link to “${g.name}”`); } return { ok: 1 }; }
    if (was && o.act !== 'new') return { code: was.code, n: was.n }; const code = [...crypto.getRandomValues(new Uint8Array(12))].map(b => 'abcdefghjkmnpqrstuvwxyz23456789'[b % 31]).join(''); this.sql.exec('DELETE FROM passes WHERE track=?', id); this.sql.exec('INSERT INTO passes(code,track,uid,at) VALUES(?,?,?,?)', code, id, me.id, Date.now()); this.log(me, `Made a free link to “${g.name}”`); return { code, n: 0 };
  }
  given(id) { const c = F.HOMES.includes(id) && !F.GONE.has(id) && CIRCUITS.find(q => q.id === id); if (c) return { track: id, name: this.nameOf(c) }; const t = /^t\d{1,8}$/.test(id) && this.one('SELECT live,lname FROM tracks WHERE id=? AND live IS NOT NULL', +id.slice(1)); return t ? { track: id, name: t.lname, theme: JSON.parse(t.live).theme } : null; }
  pass(code) { const p = this.one('SELECT track FROM passes WHERE code=?', code); return (p && this.given(p.track)) || no('This link has been switched off, or the track has left the game.', 404); }
  usePass(code, me, again) {
    const g = this.pass(code); if (g.error) return g; if (!again) this.sql.exec('UPDATE passes SET n=n+1 WHERE code=?', code); if (!me) return { track: g.track, name: g.name };
    const f = F.present(this.feats(me.id).state, g.track); this.sql.exec('UPDATE users SET feats=? WHERE id=?', JSON.stringify(f), me.id); return { track: g.track, name: g.name, feats: f };
  }
  // the ones that came with the game, for the track manager
  aHome() { const n = Object.fromEntries(this.all('SELECT track,COUNT(*) n,COUNT(DISTINCT uid) p FROM results GROUP BY track').map(q => [q.track, q])); return F.ORDER.map(id => { const c = CIRCUITS.find(q => q.id === id), r = this.rule(id), b = F.baseRung(id), g = F.rung(id) || { need: 0, price: 0 }, q = n[id] || { n: 0, p: 0 }; return { id, name: this.nameOf(c), place: r.place || c.place, laps: r.laps || c.laps, need: g.need, price: g.price, hide: r.hide ? 1 : 0, plays: q.n, people: q.p, usual: { name: c.name, place: c.place, laps: c.laps, need: b.need, price: b.price } }; }); }
  pub(t) { const d = JSON.parse(t.live), by = t.by || 'Perigee'; return { ...d, id: `t${t.id}-${t.ver}`, tid: t.id, name: t.lname, by, len: t.len, custom: 1 }; }
  tracks() { return this.all('SELECT t.id,t.live,t.lname,t.ver,t.len,x.name by FROM tracks t LEFT JOIN users x ON x.id=t.uid WHERE t.live IS NOT NULL ORDER BY t.published DESC LIMIT 60').map(t => this.pub(t)); }
  track(key) { const m = /^t(\d{1,8})-(\d{1,6})$/.exec(key), t = m && this.one('SELECT t.id,t.live,t.lname,t.ver,t.len,x.name by FROM tracks t LEFT JOIN users x ON x.id=t.uid WHERE t.id=? AND t.live IS NOT NULL', +m[1]); return t && t.ver === +m[2] ? this.pub(t) : null; }
  // everything known about one track. Races here are signed-in players only; the guests are in the usage totals
  trackPage(id, p, me) {
    if (F.OLD.includes(id)) return no('That track isn’t in the game any more.', 404); const home = F.HOMES.includes(id), tid = !home && /^t(\d{1,8})$/.exec(id), t = home ? this.aHome().find(q => q.id === id) : tid && this.one('SELECT t.id,t.name,t.def,t.live,t.lname,t.ver,t.len,t.updated,t.published,x.uname who,x.id uid FROM tracks t LEFT JOIN users x ON x.id=t.uid WHERE t.id=?', +tid[1]); if (!t) return no('That track doesn’t exist.', 404);
    const W = home ? 'track=?' : 'track GLOB ?', v = home ? id : id + '-*', one = (s, ...a) => this.one(s, v, ...a), all = (s, ...a) => this.all(s, v, ...a), page = int(p, 0, 1000, 0), key = home ? (F.rung(id) || {}).key : 'k' + tid[1], g = F.rung(id) || { need: 0, price: 0 };
    const ml = this.all(`SELECT ${MC},reports,u.name,u.uname,EXISTS(SELECT 1 FROM seen s WHERE s.uid=${me.id | 0} AND s.id=m.id) seen FROM moments m JOIN users u ON u.id=m.uid WHERE ${W} AND ${SEE} ORDER BY at DESC LIMIT 13 OFFSET ?`, v, page * 12), moments = { more: ml.length > 12 ? 1 : 0, list: ml.slice(0, 12).map(m => this.mLine(m)), n: one(`SELECT COUNT(*) n FROM moments m JOIN users u ON u.id=m.uid WHERE ${W} AND ${SEE}`).n, all: one(`SELECT COUNT(*) n FROM moments WHERE ${W}`).n }; if (page) return { moments };
    const stars = home ? this.one(`SELECT COUNT(*) n,SUM(m&1) a,SUM(m>>1&1) b,SUM(m>>2&1) c,SUM(m=7) f FROM (SELECT json_extract(feats,'$.s.${id}') m FROM users WHERE json_valid(feats)) WHERE m>0`) : null, live = tid && t.live ? JSON.parse(t.live) : null;
    return {
      track: home ? { ...t, key: id, who: 'Perigee', on: !t.hide } : { key: id, id: t.id, built: 1, name: t.live ? t.lname : t.name, who: t.who || 'A deleted account', uid: t.uid, on: !!t.live, live: t.live ? 1 : 0, same: t.live === t.def, def: live || JSON.parse(t.def), laps: (live || JSON.parse(t.def)).laps, need: g.need, price: g.price, updated: t.updated, published: t.published, ver: t.ver },
      sum: one(`SELECT COUNT(*) n,COUNT(DISTINCT uid) p,SUM(ms>0) fin,SUM(tds) tds,SUM(wrecks) wrecks,MAX(at) last,MIN(at) first,SUM(ms)/1000 secs FROM results WHERE ${W}`), modes: all(`SELECT mode k,COUNT(*) n FROM results WHERE ${W} GROUP BY mode ORDER BY n DESC`),
      cls: all(`SELECT cls,COUNT(*) n,CAST(AVG(CASE WHEN best>0 THEN best END) AS INTEGER) avg,MIN(CASE WHEN best>0 THEN best END) best FROM results WHERE ${W} GROUP BY cls ORDER BY cls`), fans: all(`SELECT x.id,x.uname,x.name,x.pilot,COUNT(*) n FROM results r JOIN users x ON x.id=r.uid WHERE ${W} GROUP BY uid ORDER BY n DESC,MAX(r.at) DESC LIMIT 5`),
      laps: this.all('SELECT * FROM (SELECT b.cls,b.ms,b.at,x.id,x.name,x.pilot,ROW_NUMBER() OVER (PARTITION BY b.cls ORDER BY b.ms,b.at) k FROM bests b JOIN users x ON x.id=b.uid WHERE b.track=? AND x.status=0) WHERE k<=3 ORDER BY cls,k', home ? id : `${id}-${t.ver}`),
      stars, bought: key ? this.one("SELECT COUNT(*) n FROM users WHERE ','||own||',' LIKE ? OR ','||own||',' LIKE ?", `%,${key},%`, `%,${key}x%`).n : null, moments,
    };
  }
  aTracks(me) { return { ...(me.role > 1 ? { home: this.aHome() } : {}), tracks: this.all('SELECT t.id,t.name,t.def,t.ver,t.len,t.updated,t.published,t.live IS NOT NULL live,t.live=t.def same,t.uid=? mine,x.uname by,(SELECT COUNT(*) FROM results r WHERE r.track=\'t\'||t.id||\'-\'||t.ver) plays FROM tracks t LEFT JOIN users x ON x.id=t.uid ORDER BY t.updated DESC LIMIT 200', me.id).map(t => { const d = JSON.parse(t.def); const g = F.rung('t' + t.id) || { need: 0, price: 0 }; return { ...t, def: undefined, need: g.need, price: g.price, theme: d.theme, laps: d.laps, shape: d.points.map(p => [p.x, p.z]) }; }) }; }
  aTrack(id) { const t = this.one('SELECT id,name,def,ver,rev,uid,live IS NOT NULL live,live=def same FROM tracks WHERE id=?', id); return t ? { ...t, def: JSON.parse(t.def) } : no('That track doesn’t exist.', 404); }
  mayEdit(me, t) { return me.role >= 2 || t.uid === me.id; }
  saveTrack(me, o) {
    const def = cleanTrack(o.def), name = clean(o.name, 22, ''); if (!def) return no('This track needs between 6 and 80 points.'); if (!name) return no('Give the track a different name.'); const j = JSON.stringify(def), now = Date.now();
    if (o.id) {
      const t = this.one('SELECT id,uid,rev FROM tracks WHERE id=?', int(o.id, 0, 1e9)); if (!t) return no('That track doesn’t exist.', 404); if (!this.mayEdit(me, t)) return no('Only its builder or an admin can change this track.', 403);
      if (o.rev && o.rev !== t.rev) return no('Someone else has saved this track since you opened it. Save yours as a copy instead.', 409); this.sql.exec('UPDATE tracks SET name=?,def=?,updated=?,rev=rev+1 WHERE id=?', name, j, now, t.id); return { id: t.id, rev: t.rev + 1 };
    }
    if (this.one('SELECT COUNT(*) n FROM tracks').n >= 400) return no('There are too many tracks. Delete some old drafts first.'); const id = this.one('INSERT INTO tracks(name,uid,def,updated) VALUES(?,?,?,?) RETURNING id', name, me.id, j, now).id; this.log(me, `Started the track “${name}”`); return { id, rev: 1 };
  }
  actTrack(me, id, act) {
    const t = this.one('SELECT * FROM tracks WHERE id=?', id); if (!t) return no('That track doesn’t exist.', 404); if (!this.mayEdit(me, t)) return no('Only its builder or an admin can change this track.', 403);
    if (act !== 'delete' && me.role < 2) return no('An admin has to publish it.', 403); if (act === 'delete' && t.live && me.role < 2) return no('Ask an admin to take it down first.', 403);
    if (act === 'publish') {
      const def = cleanTrack(JSON.parse(t.def)), c = checkTrack(def); if (c.errors.length) return no('Fix the problems first: ' + c.errors[0].msg); const r = trialRun(c.track, 1); if (!r.ok) return no('The computer pilot could not finish a lap on this track.');
      const same = t.live === t.def; if (!same) this.sql.exec('DELETE FROM bests WHERE track=?', `t${id}-${t.ver}`);
      this.sql.exec('UPDATE tracks SET live=def,lname=name,ver=ver+?,len=?,published=? WHERE id=?', same ? 0 : 1, Math.round(c.length), Date.now(), id); this.log(me, `Published the track “${t.name}”`); return { ok: 1, lap: r.lap };
    }
    if (act === 'retire') { this.sql.exec('UPDATE tracks SET live=NULL WHERE id=?', id); this.log(me, `Took down the track “${t.lname}”`); return { ok: 1 }; }
    if (act === 'delete') { this.sql.exec("DELETE FROM bests WHERE track LIKE ? ESCAPE '\\'", `t${id}-%`); this.sql.exec('DELETE FROM tracks WHERE id=?', id); this.sql.exec('DELETE FROM tset WHERE id=?', 't' + id); this.rs = null; F.useRules(this.rules()); this.log(me, `Deleted the track “${t.name}”`); return { ok: 1 }; }
    return no('Unknown action.');
  }

  // ---- admin
  async claim(id, key, want) { const was = this.one("SELECT v FROM meta WHERE k='owner'"); if ((was && was.v === want) || (await sha('own:' + key)) !== want) return no('That key isn’t right, or it has already been used.', 403); this.sql.exec("INSERT OR REPLACE INTO meta VALUES('owner',?)", want); this.sql.exec('UPDATE users SET role=2 WHERE role=3'); this.sql.exec('UPDATE users SET role=3 WHERE id=?', id); this.log(this.one('SELECT id,uname FROM users WHERE id=?', id), 'Became the owner'); return { user: this.me(id) }; }
  overview() {
    const now = Date.now(), n = (q, ...a) => this.one('SELECT COUNT(*) n FROM ' + q, ...a).n, d0 = Math.floor(now / DAY) - 13, days = this.all('SELECT at/86400000 d,COUNT(*) n,COUNT(DISTINCT uid) p FROM results WHERE at>=? GROUP BY d', d0 * DAY), m = Object.fromEntries(days.map(q => [q.d, q]));
    return { users: n('users'), fresh: n('users WHERE created>?', now - 7 * DAY), active: n('users WHERE seen>?', now - 7 * DAY), races: n('results WHERE at>?', now - 7 * DAY), live: n('tracks WHERE live IS NOT NULL'), drafts: n('tracks WHERE live IS NULL'), days: [...Array(14)].map((_, i) => ({ d: (d0 + i) * DAY, n: m[d0 + i] ? m[d0 + i].n : 0, p: m[d0 + i] ? m[d0 + i].p : 0 })), tracks: this.all('SELECT tname name,COUNT(*) n FROM results WHERE at>? GROUP BY tname ORDER BY n DESC LIMIT 6', now - 30 * DAY) };
  }
  // for the usage page: new accounts, and how many signed-in people have raced
  joins(days) { const d0 = Math.floor(Date.now() / DAY) - days + 1, n = (q, ...a) => this.one('SELECT COUNT(*) n FROM users WHERE ' + q, ...a).n; return { accounts: n('1=1'), joined: n('created>=?', d0 * DAY), joinedWas: n('created>=? AND created<?', (d0 - days) * DAY, d0 * DAY), seen: n('seen>=?', d0 * DAY) }; }
  // one player's last thirty days, from the results and sign-ins already kept with their account
  habits(id) {
    const now = Date.now(), d0 = Math.floor(now / DAY) - 29, m = Object.fromEntries(this.all('SELECT at/86400000 d,COUNT(*) n FROM results WHERE uid=? AND at>=? GROUP BY d', id, d0 * DAY).map(q => [q.d, q.n])), since = now - 30 * DAY;
    return { days: [...Array(30)].map((_, i) => ({ d: (d0 + i) * DAY, n: m[d0 + i] || 0 })), tracks: this.all('SELECT tname name,COUNT(*) n FROM results WHERE uid=? AND at>=? GROUP BY tname ORDER BY n DESC LIMIT 5', id, since), modes: this.all('SELECT mode,COUNT(*) n FROM results WHERE uid=? AND at>=? GROUP BY mode ORDER BY n DESC', id, since), secs: this.one('SELECT SUM(ms)/1000 s FROM results WHERE uid=? AND at>=?', id, since).s || 0, on: this.all('SELECT app,COUNT(*) n,MAX(seen) seen FROM sessions WHERE uid=? AND exp>? GROUP BY app', id, now) };
  }
  users(q, p) { const s = '%' + String(q || '').toLowerCase().slice(0, 20).replace(/[\\%_]/g, '\\$&') + '%', w = "WHERE (lname LIKE ? ESCAPE '\\' OR lower(name) LIKE ? ESCAPE '\\')"; return { total: this.one('SELECT COUNT(*) n FROM users ' + w, s, s).n, users: this.all(`SELECT id,uname,name,role,status,pilot,created,seen,races FROM users ${w} ORDER BY role DESC,seen DESC LIMIT 30 OFFSET ?`, s, s, int(p, 0, 1e5) * 30) }; }
  user(id, full) { const u = this.one(`SELECT ${U},email,emailok FROM users WHERE id=?`, id); return u ? { id, has: this.holds(id), email: full ? u.email : '', mail: u.email ? (u.emailok ? 'confirmed' : 'not confirmed') : 'none', username: u.uname, name: u.name, role: u.role, status: u.status, why: u.why, ship: flown(cleanGear(u.gear)), pilot: u.pilot, created: u.created, seen: u.seen, stats: this.stats(u), bests: this.bests(id), recent: this.recent(id, 20), habits: this.habits(id) } : no('That user doesn’t exist.', 404); }
  // what a player has in the game: points left to spend, the ship's level, and every track that isn't free to all, with how they came by it
  holds(id) {
    const u = this.one('SELECT pts,ups,own FROM users WHERE id=?', id), f = this.feats(id, 1).state, own = readOwn(u.own), at = q => { const i = F.ORDER.indexOf(q.id); return i < 0 ? 999 : i; }, nm = k => { const c = CIRCUITS.find(q => q.id === k), t = c ? null : this.one('SELECT name,lname FROM tracks WHERE id=?', +k.slice(1)); return c ? this.nameOf(c) : t ? t.lname || t.name : ''; };
    return { left: (u.pts || 0) - spent(u.ups, u.own), level: levelOf(u.ups), stars: F.starCount(f), tracks: F.rungs().map(l => ({ id: l.id, name: nm(l.id), need: l.need, price: l.price, how: has(own, l.key) ? 'bought' : f.o.includes(l.id) ? 'given' : F.isOpen(l.id, own, f) ? 'earned' : 'locked' })).filter(t => t.name).sort((a, b) => at(a) - at(b)) };
  }
  // staff giving or taking any of that. Points only ever go up or down by an amount, so a race that lands in the middle still counts
  give(me, id, o) {
    const u = this.one('SELECT id,uname,role FROM users WHERE id=?', id); if (!u) return no('That user doesn’t exist.', 404); if (u.role >= me.role && !(me.role === 3 && id === me.id)) return no('You can’t change someone with the same or a higher role.', 403);
    const q = `“${u.uname}”`, f = this.feats(id).state, h = this.holds(id), keep = x => this.sql.exec('UPDATE users SET feats=? WHERE id=?', JSON.stringify(x), id), add = n => this.sql.exec('UPDATE users SET pts=pts+? WHERE id=?', n, id), say = n => n.toLocaleString('en-GB') + (n === 1 ? ' point' : ' points');
    if (o.act === 'points') {
      const n = o.n; if (!Number.isInteger(n) || !n || Math.abs(n) > 1e6) return no('Use a whole number of points, up to 1,000,000.'); if (n < 0 && -n > h.left) return no(`They only have ${say(h.left)} to spend.`); add(n); this.log(me, n > 0 ? `Gave ${say(n)} to ${q}` : `Took ${say(-n)} from ${q}`);
    } else if (o.act === 'level') {
      const n = o.level; if (!Number.isInteger(n) || n < 0 || n > 5) return no('A ship’s level is from 0 to 5.'); if (n !== h.level) { add(levelCost(n) - levelCost(h.level)); this.sql.exec('UPDATE users SET ups=? WHERE id=?', 'L' + n, id); this.tuned(id, f); this.log(me, `Set the ship of ${q} to level ${n}`); }
    } else if (o.track === '*' && o.on) { let x = f; for (const t of h.tracks) if (t.how === 'locked') x = F.present(x, t.id); keep(x); this.log(me, `Opened every track for ${q}`);
    } else {
      const t = h.tracks.find(k => k.id === o.track); if (!t) return no('That track is free to everyone, or isn’t in the game.'); if (t.how === 'earned' && !o.on) return no('They opened that one with their own stars or races, so it can’t be locked.');
      if (o.on && t.how === 'locked') { keep(F.present(f, t.id)); this.log(me, `Opened “${t.name}” for ${q}`); }
      if (!o.on && t.how !== 'locked') { const key = F.rung(t.id).key, c = F.clean(f); c.o = c.o.filter(k => k !== t.id); keep(c); this.sql.exec('UPDATE users SET own=? WHERE id=?', readOwn(this.one('SELECT own FROM users WHERE id=?', id).own).filter(k => !has([k], key)).join(','), id); this.log(me, `Locked “${t.name}” for ${q}`); }
    }
    return this.user(id, me.role === 3);
  }
  target(me, id) { const u = this.one('SELECT id,uname,lname,role,name FROM users WHERE id=?', id); if (!u) return no('That user doesn’t exist.', 404); if (u.role >= me.role) return no('You can’t change someone with the same or a higher role.', 403); return u; }
  actUser(me, id, o) {
    if (['points', 'level', 'track'].includes(o.act)) return this.give(me, id, o);
    const u = this.target(me, id); if (u.error) return u; const q = `“${u.uname}”`;
    switch (o.act) {
      case 'suspend': this.sql.exec('UPDATE users SET status=1,why=? WHERE id=?', String(o.why || '').slice(0, 200), id); this.outAll(id); this.log(me, `Suspended ${q}`); break;
      case 'restore': this.sql.exec("UPDATE users SET status=0,why='' WHERE id=?", id); this.log(me, `Restored ${q}`); break;
      case 'rename': this.sql.exec('UPDATE users SET name=? WHERE id=?', clean(o.name, 14, 'Pilot ' + id), id); this.log(me, `Changed the pilot name of ${q}`); break;
      case 'role': { const r = int(o.role, 0, 2); if (me.role < 3 && r >= 2) return no('Only the owner can make someone an admin.', 403); this.sql.exec('UPDATE users SET role=? WHERE id=?', r, id); this.log(me, `Made ${q} a ${ROLE[r].toLowerCase()}`); break; }
      case 'clear': this.sql.exec('DELETE FROM results WHERE uid=?', id); this.sql.exec('DELETE FROM bests WHERE uid=?', id); this.sql.exec('UPDATE users SET races=0,wins=0,podiums=0,tds=0,wrecks=0,dist=0,secs=0,online=0,xp=0,pts=0,ups=\'\',own=\'\',gear=\'\',feats=? WHERE id=?', JSON.stringify(F.blank()), id); this.log(me, `Cleared the stats of ${q}`); break;
      case 'lap': this.sql.exec('DELETE FROM bests WHERE uid=? AND track=? AND cls=?', id, String(o.track), int(o.cls, 0, 3)); this.log(me, `Removed a lap time from ${q}`); break;
      case 'delete': this.log(me, `Deleted the account ${q}`); this.remove(id); return { gone: 1 };
      default: return no('Unknown action.');
    }
    return this.user(id, me.role === 3);
  }
  tempPass(me, id, hash) { const u = this.target(me, id); if (u.error) return u; this.sql.exec('UPDATE users SET hash=?,tmp=1 WHERE id=?', hash, id); this.outAll(id); this.log(me, `Reset the password of “${u.uname}”`); return { ok: 1 }; }
  auditLog(p) { return { log: this.all('SELECT at,who,what FROM audit ORDER BY id DESC LIMIT 60 OFFSET ?', int(p, 0, 1e5) * 60) }; }
  note(me, what) { this.log(me, what); }
}
export const temp = () => rand(12, 'abcdefghjkmnpqrstuvwxyz23456789');
