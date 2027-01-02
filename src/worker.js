import { DurableObject } from 'cloudflare:workers';
import { clean } from './text.js';
import { api } from './api.js';
import { readAny, readPilot } from './shared/kit.js';
import { ARENAS } from './shared/arenas.js';
import { upCode } from './shared/upgrades.js';
import { titleOf } from './shared/moments.js';
import { CIRCUITS, RETIRED } from './shared/track.js'; import { OLD } from './shared/feats.js';
export { Store, Hasher } from './store.js';
export { Screen } from './screen.js';
export { Usage } from './usage.js';
export { Films } from './films.js';
import { screenJoin } from './screen.js';
import { APP } from './app.js';

// Perigee online. One Room object per six-digit code. Each phone simulates its own
// ship; the room keeps the player list, the shared clock and who runs the computer
// rivals ("sim"), and passes messages between players. Public rooms also list
// themselves in one Lobby object, which the game reads to show races to join.
const VERSION = '24', MAX = 8, SILENT = 30000, START_IN = 9000, AUTO = 40000, KEEP = 600000; // KEEP: how long a place is held for someone who has put the app away
const int = (v, a, b, d) => (Number.isInteger(+v) && +v >= a && +v <= b ? +v : d);
const cleanName = n => clean(n, 14, 'Pilot');
const tag = async v => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('perigee:' + v)))].slice(0, 8).map(b => b.toString(16).padStart(2, '0')).join('');
const code = (v, read) => (read(v) ? String(v) : '');

// the film on the front page. iPhones only play one that can be asked for in pieces
async function film(req, env) {
  const all = await env.ASSETS.fetch(new Request(req.url, { method: req.method === 'HEAD' ? 'HEAD' : 'GET' })), h = new Headers(all.headers); h.set('Accept-Ranges', 'bytes'); h.set('Cache-Control', 'public, max-age=86400');
  const r = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('Range') || ''); if (all.status !== 200 || req.method !== 'GET' || !r || (!r[1] && !r[2])) return new Response(all.body, { status: all.status, headers: h });
  const b = await all.arrayBuffer(), n = b.byteLength, from = r[1] ? +r[1] : Math.max(0, n - r[2]), to = r[1] && r[2] ? Math.min(+r[2], n - 1) : n - 1;
  if (from >= n || from > to) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${n}` } });
  h.set('Content-Range', `bytes ${from}-${to}/${n}`); h.set('Content-Length', String(to - from + 1)); return new Response(b.slice(from, to + 1), { status: 206, headers: h });
}

// the Android app. It lives in the project on GitHub, because it is too big to be one of the website's own files. It is passed
// along as it arrives, in pieces if that is how it was asked for. If that can't be done, go and get it there
const APK = 'https://raw.githubusercontent.com/theimben/perigee/main/app/' + APP;
async function app(req) {
  if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('Not allowed', { status: 405 });
  const ask = { 'Accept-Encoding': 'identity', 'User-Agent': 'perigee' }; for (const k of ['Range', 'If-Range']) { const v = req.headers.get(k); if (v) ask[k] = v; }
  let r = null; try { r = await fetch(APK, { method: req.method, headers: ask }); } catch (e) { console.error(e); } if (!r || ![200, 206, 416].includes(r.status)) return Response.redirect(APK, 302);
  const out = new Headers({ 'Content-Type': 'application/vnd.android.package-archive', 'Content-Disposition': 'attachment; filename="Perigee.apk"', 'Cache-Control': 'no-cache', 'Accept-Ranges': 'bytes', 'X-Content-Type-Options': 'nosniff' }); for (const k of ['Content-Length', 'Content-Range', 'ETag']) { const v = r.headers.get(k); if (v) out.set(k, v); }
  return new Response(r.body, { status: r.status, headers: out });
}

// a moment somebody has shared: a small page with its picture, which chat apps can show too, and a way into the game to watch it
const h = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), SAFE = { 'Content-Security-Policy': "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'", 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'same-origin' };
async function shown(env, url, id) {
  const m = await env.STORE.getByName('main').mOne(id, null), gone = !!m.error, t = gone ? 'This moment isn’t here' : titleOf(m), sub = gone ? m.error : `${m.tname}, flown by ${m.by}`, pic = !gone && m.url ? url.origin + m.url : '';
  return new Response(`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${h(t)}, Perigee</title><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex"><meta property="og:title" content="${h(t)}"><meta property="og:description" content="${h(sub)}">${pic ? `<meta property="og:image" content="${h(pic)}"><meta name="twitter:card" content="summary_large_image">` : ''}<link rel="icon" href="/s/icon.png"><link rel="stylesheet" href="/s/site.css"></head><body><header><a class="logo" href="/">Perigee</a><nav aria-label="Main"><a href="/play">Play</a><a href="/moments">Moments</a></nav></header><main class="onem">${pic ? `<a href="/play?m=${id}"><img src="${h(m.url)}" alt="${h(t)}"></a>` : ''}<div><h1>${h(t)}</h1><p>${h(sub)}</p></div><p class="acts">${gone ? '<a class="btn go" href="/moments">See the gallery</a>' : `<a class="btn go" href="/play?m=${id}">Watch it</a><a class="btn alt" href="/">Get the game</a>`}</p></main></body></html>`, { status: gone ? 404 : 200, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', ...SAFE } });
}

// a track somebody has been sent: a small page with its picture, and the way in
async function gift(env, url, code) {
  const g = await env.STORE.getByName('main').pass(code), gone = !!g.error, pic = gone ? '' : `/shots/${g.theme ? (CIRCUITS.find(c => c.theme === g.theme && !OLD.includes(c.id)) || CIRCUITS[0]).id : g.track}-1`, t = gone ? 'This link has stopped working' : `${g.name} is yours to race`, sub = gone ? 'Ask whoever sent it for a new one.' : 'You have been sent a track. It opens for free, with no stars or points needed.';
  return new Response(`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${h(t)}, Perigee</title><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex"><meta property="og:title" content="${h(t)}"><meta property="og:description" content="${h(sub)}">${pic ? `<meta property="og:image" content="${url.origin}${pic}.jpg"><meta name="twitter:card" content="summary_large_image">` : ''}<link rel="icon" href="/s/icon.png"><link rel="stylesheet" href="/s/site.css"></head><body><header><a class="logo" href="/">Perigee</a><nav aria-label="Main"><a href="/play">Play</a><a href="/moments">Moments</a></nav></header><main class="onem">${pic ? `<a href="/play?g=${code}"><img src="${pic}m.webp" alt="${h(g.name)}"></a>` : ''}<div><h1>${h(t)}</h1><p>${h(sub)}</p></div><p class="acts">${gone ? '<a class="btn go" href="/">Go to Perigee</a>' : `<a class="btn go" href="/play?g=${code}">Race it here</a><a class="btn alt" href="perigee://join?g=${code}">Open in the Android app</a>`}</p>${gone ? '' : '<p class="hint">The Android button needs the app, version 11.6 or newer.</p>'}</main></body></html>`, { status: gone ? 404 : 200, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', ...SAFE } });
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (url.pathname === '/races') return Response.json(await env.LOBBY.getByName('main').list(), { headers: { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' } });
    if (url.pathname.startsWith('/api/')) { try { return await api(req, env, url, ctx); } catch (e) { console.error(e); return Response.json({ error: 'Something went wrong. Try again.' }, { status: 500, headers: { 'Access-Control-Allow-Origin': '*' } }); } }
    if (url.pathname.startsWith('/v/')) return film(req, env);
    if (url.pathname === '/Perigee.apk') return app(req);
    const gi = /^\/g\/([a-z0-9]{12})$/.exec(url.pathname); if (gi) return gift(env, url, gi[1]);
    const mo = /^\/(m|mp)\/([A-Za-z0-9]{16})(?:-([A-Za-z0-9]{12}))?$/.exec(url.pathname); if (mo && mo[1] === 'm') return shown(env, url, mo[2]);
    if (mo && mo[3]) { const p = await env.STORE.getByName('main').mPic(mo[2], mo[3]), b = p && new Uint8Array(p); return b ? new Response(b, { headers: { 'Content-Type': b[0] === 82 ? 'image/webp' : 'image/jpeg', 'Cache-Control': 'private, max-age=3600', 'Access-Control-Allow-Origin': '*', 'Cross-Origin-Resource-Policy': 'cross-origin', ...SAFE } }) : new Response('Not found', { status: 404 }); }
    if (url.pathname.startsWith('/tvws/')) return screenJoin(req, env, url);
    const t = /^\/t\/([a-z0-9]{5})$/i.exec(url.pathname); if (t) return Response.redirect(`${url.origin}/pad?c=${t[1].toUpperCase()}`, 302); // the short address in the TV's square
    const m = url.pathname.match(/^\/ws\/(new|\d{6})$/);
    if (!m) return new Response('Not found', { status: 404 });
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('Expected a websocket', { status: 426 });
    if (m[1] !== 'new') return env.ROOMS.getByName(m[1]).fetch(req);
    for (let i = 0; i < 6; i++) {
      const code = String(100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000)), room = env.ROOMS.getByName(code);
      if (await room.claim(code, url.searchParams.get('public') === '1', url.searchParams.get('title'))) return room.fetch(req);
    }
    return new Response('Busy, try again', { status: 503 });
  },
};

export class Lobby extends DurableObject {
  constructor(ctx, env) { super(ctx, env); this.m = new Map(); } // rooms re-announce every few seconds, so memory is enough
  async report(o) { await this.ctx.storage.put('r:' + Date.now() + ':' + crypto.randomUUID().slice(0, 4), { ...o, at: Date.now() }); const all = [...(await this.ctx.storage.list({ prefix: 'r:' })).keys()], old = all.filter((k, i) => i < all.length - 300 || Date.now() - +k.split(':')[1] > 90 * 864e5); if (old.length) await this.ctx.storage.delete(old.slice(0, 100)); }
  async dismiss(k) { if (k.startsWith('r:')) await this.ctx.storage.delete(k); }
  async reports() { return { reports: [...(await this.ctx.storage.list({ prefix: 'r:' }))].map(([k, v]) => ({ ...v, k })).reverse().slice(0, 100), bans: [...(await this.ctx.storage.list({ prefix: 'b:' })).keys()].map(k => k.slice(2)) }; }
  async ban(u, on) { if (/^[0-9a-f]{16}$/.test(u)) { if (on) await this.ctx.storage.put('b:' + u, 1); else await this.ctx.storage.delete('b:' + u); } }
  async banned(u) { return !!(await this.ctx.storage.get('b:' + u)); }
  put(code, v) { if (v) this.m.set(code, { ...v, code, at: Date.now() }); else this.m.delete(code); }
  list() { const now = Date.now(), o = []; for (const [k, v] of this.m) { if (now - v.at > 30000) this.m.delete(k); else o.push({ code: k, title: v.title, u: v.u, host: v.host, n: v.n, max: MAX, phase: v.phase, track: v.track, tname: v.tname, cls: v.cls, auto: v.auto ? Math.max(0, v.auto - now) : 0 }); } return o.sort((a, b) => (a.phase === b.phase ? b.n - a.n : a.phase === 'lobby' ? -1 : 1)).slice(0, 40); }
}

export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.seen = new Map(); this.rate = new Map();
    ctx.blockConcurrencyWhile(async () => { this.s = (await ctx.storage.get('s')) || null; if (this.s && (!this.s.track || RETIRED[this.s.track] || OLD.includes(this.s.track))) Object.assign(this.s, { track: CIRCUITS[0].id, tname: CIRCUITS[0].name, def: null }); });
  }
  save() { return this.ctx.storage.put('s', this.s); }

  async claim(code, pub, title) {
    if (this.s) return false; const one = await this.env.STORE.getByName('main').first().catch(() => null) || CIRCUITS[0]; if (this.s) return false;
    this.s = { code, next: 1, host: 0, sim: 0, phase: 'lobby', track: one.id, tname: one.name, def: null, cls: 0, fill: 1, equal: 0, mins: 3, pub: !!pub, auto: 0, title: clean(title, 24, '') };
    await this.save(); await this.ctx.storage.setAlarm(Date.now() + 60000);
    return true;
  }
  // an empty room is forgotten ten minutes after the last player goes, so somebody who put the app away can come back; a public one with company starts itself
  async alarm() {
    if (!this.s) return;
    if (!this.people().length) { this.s = null; await this.ctx.storage.deleteAll(); return; }
    if (this.s.auto && this.s.phase === 'lobby') { if (Date.now() >= this.s.auto - 500) await this.go(); else await this.ctx.storage.setAlarm(this.s.auto); }
  }
  async timer(ps) {
    const s = this.s, on = s.pub && s.phase === 'lobby' && ps.length > 1; if (on && !s.auto) { s.auto = Date.now() + AUTO; await this.ctx.storage.setAlarm(s.auto); } else if (!on) s.auto = 0;
  }
  // keep the public list current; failures only make the list a little stale
  announce(ps, force) {
    const s = this.s, now = Date.now(); if (!s || !s.pub || (!force && now - (this.said || 0) < 10000)) return; this.said = now;
    const h = ps.find(o => o.p.id === s.host), v = ps.length ? { title: this.title(), u: h ? h.p.u : '', host: h ? h.p.name : 'Pilot', n: ps.length, phase: s.phase, track: s.track, tname: s.tname, cls: s.cls, auto: s.auto } : null;
    this.ctx.waitUntil(Promise.resolve(this.env.LOBBY.getByName('main').put(s.code, v)).catch(() => {}));
  }

  people(not) { return this.ctx.getWebSockets().filter(w => w !== not && w.readyState === 1 && w.deserializeAttachment()).map(w => ({ w, p: w.deserializeAttachment() })).sort((a, b) => a.p.id - b.p.id); }
  title() { const h = this.people().find(o => o.p.id === this.s.host); return this.s.title || (h ? h.p.name : 'Pilot') + '’s race'; }
  send(w, o) { try { w.send(typeof o === 'string' ? o : JSON.stringify(o)); } catch { /* closing */ } }
  all(o, not) { const s = JSON.stringify(o); for (const { w } of this.people(not)) this.send(w, s); }
  lobby(not) { const { code, host, sim, phase, track, tname, cls, fill, equal, mins = 3, pub, auto } = this.s, ps = this.people(not); this.announce(ps, true); this.all({ t: 'lobby', code, host, sim, phase, track, tname, cls, fill, equal, mins, pub, auto, title: this.title(), players: ps.map(({ p }) => ({ id: p.id, u: p.u, voice: p.voice, name: p.name, team: p.team, ship: p.ship, pilot: p.pilot, up: p.up, racing: p.racing && !p.nap, nap: p.nap ? 1 : 0 })) }, not); }

  // an admin closed the room
  async shut() { for (const o of this.people()) { this.send(o.w, { t: 'no', why: 'An admin closed this room.' }); o.w.serializeAttachment(null); try { o.w.close(4003, 'closed'); } catch { /* closed */ } } if (this.s) { this.s.auto = 0; this.announce([], true); } this.s = null; await this.ctx.storage.deleteAll(); }
  looks(q, p = {}) { return { name: cleanName(q.name), team: int(q.team, 0, 3, p.team || 0), ship: code(q.ship, readAny), pilot: code(q.pilot, readPilot), up: q.up === undefined ? p.up || upCode('') : upCode(q.up) }; }
  track(w) { if (this.s.def) { const o = { t: 'track', def: this.s.def }; if (w) this.send(w, o); else this.all(o); } }

  async fetch(req) {
    const q = new URL(req.url).searchParams, [client, w] = Object.values(new WebSocketPair());
    const refuse = why => { w.accept(); w.send(JSON.stringify({ t: 'no', why })); w.close(4000, why); return new Response(null, { status: 101, webSocket: client }); };
    if (q.get('v') !== VERSION) return refuse('This room needs a different version of Perigee. Get the latest from the invite page.');
    if (!this.s) return refuse('No room with that code.');
    const u = await tag(q.get('u') || q.get('key') || crypto.randomUUID());
    if (await this.env.LOBBY.getByName('main').banned(u).catch(() => false)) return refuse('You can’t join online races.');
    if (!this.s) return refuse('No room with that code.');
    // someone who dropped mid-race coming back to their own ship
    const back = int(q.get('id'), 1, 1e9, 0);
    if (back) {
      if (!this.s.keys || !this.s.keys[back] || this.s.keys[back] !== q.get('key')) return refuse('The race moved on without you.');
      for (const o of this.people()) if (o.p.id === back) { o.w.serializeAttachment(null); try { o.w.close(4002, 'replaced'); } catch { /* closed */ } }
      const p = { u, id: back, ...this.looks(Object.fromEntries(q)), racing: this.s.phase === 'race' && q.get('done') !== '1' && +q.get('no') === (this.s.no || 0), open: true };
      if (this.people().length >= MAX) return refuse('That room is full now.');
      if (!this.people().length) this.s.host = this.s.sim = back;
      this.ctx.acceptWebSocket(w); w.serializeAttachment(p); this.seen.set(back, Date.now()); await this.save();
      this.send(w, { t: 'you', id: back, key: this.s.keys[back] }); this.track(w); await this.settle();
      return new Response(null, { status: 101, webSocket: client });
    }
    if (this.people().length >= MAX) return refuse('That room is full.');
    const p = { u, id: this.s.next++, ...this.looks(Object.fromEntries(q)), racing: false, open: false };
    const key = crypto.randomUUID(); this.s.keys = { ...(this.s.keys || {}), [p.id]: key }; for (const k of Object.keys(this.s.keys).slice(0, -40)) delete this.s.keys[k];
    if (!this.people().length) { this.s.host = this.s.sim = p.id; this.s.phase = 'lobby'; }
    this.ctx.acceptWebSocket(w); w.serializeAttachment(p); this.seen.set(p.id, Date.now());
    await this.timer(this.people()); await this.save();
    this.send(w, { t: 'you', id: p.id, key }); this.track(w); this.lobby();
    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(w, raw) {
    const p = w.deserializeAttachment(); if (!p || !this.s || typeof raw !== 'string' || raw.length > 12000) return;
    const now = Date.now(); this.seen.set(p.id, now);
    const r = this.rate.get(p.id) || { t: now, n: 0 }; if (now - r.t > 1000) { r.t = now; r.n = 0; } this.rate.set(p.id, r); if (++r.n > 80) return;
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (!m || typeof m !== 'object') return;
    const host = p.id === this.s.host, s = this.s;
    switch (m.t) {
      case 's': case 'e': if (p.open && raw.length < 4096) { m.f = p.id; const out = JSON.stringify(m); for (const o of this.people(w)) if (o.p.open && !o.p.nap) this.send(o.w, out); } return;
      case 'ping':
        this.send(w, { t: 'pong', c: m.c, s: now }); this.announce(this.people());
        for (const o of this.people(w)) { const at = this.seen.get(o.p.id); if (at === undefined) this.seen.set(o.p.id, now); else if (now - at > (o.p.nap ? KEEP : SILENT)) await this.drop(o.w); }
        return;
      // the app has gone into the background, and come back. The computer flies the ship in between
      case 'nap': if (p.nap) return; p.nap = now; w.serializeAttachment(p); if (p.racing) this.all({ t: 'gone', id: p.id, nap: 1 }, w); await this.settle(); return;
      case 'wake': if (!p.nap) return; p.nap = 0; w.serializeAttachment(p); await this.settle(); return;
      // ready to take the ship back, if that race is still on
      case 'seat': { const ok = p.racing && s.phase === 'race' && +m.no === (s.no || 0); if (ok) this.all({ t: 'here', id: p.id }, w); this.send(w, { t: 'seated', ok: ok ? 1 : 0, sim: s.sim }); return; }
      // voice is phone to phone; the room only passes the handshake along, and only in private rooms
      case 'rtc': { if (s.pub || !p.voice) return; const o = this.people().find(q => q.p.id === +m.to); if (o && o.p.voice) this.send(o.w, { t: 'rtc', f: p.id, d: m.d }); return; }
      case 'voice': p.voice = !!m.on && !s.pub; w.serializeAttachment(p); if (p.voice) this.send(w, { t: 'ice', servers: await this.ice() }); this.lobby(); return;
      case 'report': {
        p.reps = (p.reps || 0) + 1; w.serializeAttachment(p); if (p.reps > 6) return; const o = this.people().find(q => q.p.id === +m.id); if (!o) return;
        const why = { name: 'Offensive name', voice: 'Abusive voice chat', room: 'Offensive room name', cheat: 'Cheating' }[m.why] || 'Other';
        await this.env.LOBBY.getByName('main').report({ u: o.p.u, name: o.p.name, why, room: this.title(), by: p.u }); this.send(w, { t: 'thanks' }); return;
      }
      case 'set': Object.assign(p, this.looks(m, p)); w.serializeAttachment(p); this.lobby(); return;
      case 'room': if (!host || s.phase !== 'lobby') return; if (typeof m.track === 'string' && m.track !== s.track) {
          const c = CIRCUITS.find(o => o.id === m.track) || ARENAS.find(o => o.id === m.track), d = c ? null : await this.env.STORE.getByName('main').track(m.track.slice(0, 24)).catch(() => null), q = c ? await this.env.STORE.getByName('main').rule(m.track).catch(() => null) : null; if (!this.s || s.phase !== 'lobby') return;
          if (d || (c && !(q && q.hide))) { s.track = m.track; s.tname = (q && q.name) || (c || d).name; s.def = d; this.track(); }
        } s.cls = int(m.cls, 0, 2, s.cls); s.fill = m.fill ? 1 : 0; if (m.mins !== undefined) s.mins = [2, 3, 5].includes(+m.mins) ? +m.mins : 3; if (m.equal !== undefined) s.equal = m.equal ? 1 : 0; if (typeof m.title === 'string') s.title = clean(m.title, 24, ''); await this.save(); this.lobby(); return;
      case 'go': if (host && s.phase === 'lobby') await this.go(); return;
      case 'done': p.racing = false; w.serializeAttachment(p); await this.settle(); return;      // crossed the line, still watching
      case 'back': { const quit = p.racing; p.racing = p.open = false; w.serializeAttachment(p); if (quit) this.all({ t: 'gone', id: p.id }, w); await this.settle(); return; }
    }
  }

  async go() {
    const s = this.s, all = this.people(), awake = all.filter(o => !o.p.nap), ps = awake.length ? awake : all; if (!ps.length) return; s.no = (s.no || 0) + 1;
    const humans = ps.map(o => ({ pid: o.p.id, name: o.p.name, team: o.p.team, ship: o.p.ship, up: o.p.up }));
    for (let i = humans.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [humans[i], humans[j]] = [humans[j], humans[i]]; }
    const bots = s.fill ? [...Array(MAX - humans.length)].map((_, i) => ({ pid: 0, team: i % 4, name: '' })) : [];
    for (const o of ps) { o.p.racing = o.p.open = true; o.w.serializeAttachment(o.p); }
    s.phase = 'race'; s.sim = s.host; s.auto = 0; await this.save();
    this.lobby(); const laps = s.def ? s.def.laps : await this.env.STORE.getByName('main').laps(s.track).catch(() => 0), go = JSON.stringify({ t: 'start', no: s.no, at: Date.now() + START_IN, laps: laps || undefined, track: s.track, tname: s.tname, cls: s.cls, equal: s.equal ? 1 : 0, mins: s.mins || 3, sim: s.sim, roster: [...bots, ...humans] }); for (const o of ps) this.send(o.w, go);
  }

  // STUN is free and only tells a phone its own address. If TURN_KEY_ID and TURN_KEY_TOKEN are
  // set, Cloudflare's relay covers phones whose networks refuse direct connections.
  async ice() {
    const stun = [{ urls: ['stun:stun.cloudflare.com:3478'] }], { TURN_KEY_ID: id, TURN_KEY_TOKEN: tk } = this.env; if (!id || !tk) return stun;
    try { const r = await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${id}/credentials/generate-ice-servers`, { method: 'POST', headers: { Authorization: 'Bearer ' + tk, 'Content-Type': 'application/json' }, body: JSON.stringify({ ttl: 7200 }) }); const j = await r.json(); return j.iceServers ? [].concat(j.iceServers) : stun; } catch { return stun; }
  }

  // re-elect host and sim, and reopen the room once nobody is still racing
  async settle(not) {
    const ps = this.people(not), s = this.s; if (!s) return;
    if (!ps.length) { s.auto = 0; this.announce([], true); await this.ctx.storage.setAlarm(Date.now() + KEEP); return; }
    const up = ps.filter(o => !o.p.nap), host = ps.find(o => o.p.id === s.host); if (!host || (host.p.nap && up.length)) s.host = (up[0] || ps[0]).p.id;
    const open = (up.length ? up : ps).filter(o => o.p.open); if (open.length && !open.some(o => o.p.id === s.sim)) s.sim = (open.find(o => o.p.racing) || open[0]).p.id;
    if (s.phase === 'race' && up.length && !up.some(o => o.p.racing)) { s.phase = 'lobby'; for (const o of ps) if (o.p.racing) { o.p.racing = false; o.w.serializeAttachment(o.p); } }
    await this.timer(ps); await this.save(); this.lobby(not);
  }
  async drop(w) {
    const p = w.deserializeAttachment(); if (!p) return;
    w.serializeAttachment(null); this.seen.delete(p.id); this.rate.delete(p.id);
    try { w.close(4001, 'gone'); } catch { /* already closed */ }
    this.all({ t: 'gone', id: p.id, drop: 1 }, w); await this.settle(w);
  }
  async webSocketClose(w) { await this.drop(w); }
  async webSocketError(w) { await this.drop(w); }
}
