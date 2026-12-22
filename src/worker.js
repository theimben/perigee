import { DurableObject } from 'cloudflare:workers';

// Perigee online. One Room object per six-digit code. Each phone simulates its own
// ship; the room keeps the player list, the shared clock and who runs the computer
// rivals ("sim"), and passes messages between players. Public rooms also list
// themselves in one Lobby object, which the game reads to show races to join.
const VERSION = '2', MAX = 8, SILENT = 30000, START_IN = 9000, AUTO = 40000;
const int = (v, a, b, d) => (Number.isInteger(+v) && +v >= a && +v <= b ? +v : d);
const cleanName = n => String(n || '').replace(/[^\p{L}\p{N} _.\-]/gu, '').trim().slice(0, 14) || 'Pilot';

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === '/races') return Response.json(await env.LOBBY.getByName('main').list(), { headers: { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' } });
    const m = url.pathname.match(/^\/ws\/(new|\d{6})$/);
    if (!m) return new Response('Not found', { status: 404 });
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('Expected a websocket', { status: 426 });
    if (m[1] !== 'new') return env.ROOMS.getByName(m[1]).fetch(req);
    for (let i = 0; i < 6; i++) {
      const code = String(100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000)), room = env.ROOMS.getByName(code);
      if (await room.claim(code, url.searchParams.get('public') === '1')) return room.fetch(req);
    }
    return new Response('Busy, try again', { status: 503 });
  },
};

export class Lobby extends DurableObject {
  constructor(ctx, env) { super(ctx, env); this.m = new Map(); } // rooms re-announce every few seconds, so memory is enough
  put(code, v) { if (v) this.m.set(code, { ...v, code, at: Date.now() }); else this.m.delete(code); }
  list() { const now = Date.now(), o = []; for (const [k, v] of this.m) { if (now - v.at > 30000) this.m.delete(k); else o.push({ code: k, host: v.host, n: v.n, max: MAX, phase: v.phase, circuit: v.circuit, cls: v.cls, auto: v.auto ? Math.max(0, v.auto - now) : 0 }); } return o.sort((a, b) => (a.phase === b.phase ? b.n - a.n : a.phase === 'lobby' ? -1 : 1)).slice(0, 40); }
}

export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.seen = new Map(); this.rate = new Map();
    ctx.blockConcurrencyWhile(async () => { this.s = (await ctx.storage.get('s')) || null; });
  }
  save() { return this.ctx.storage.put('s', this.s); }

  async claim(code, pub) {
    if (this.s) return false;
    this.s = { code, next: 1, host: 0, sim: 0, phase: 'lobby', circuit: 0, cls: 0, fill: 1, pub: !!pub, auto: 0 };
    await this.save(); await this.ctx.storage.setAlarm(Date.now() + 60000);
    return true;
  }
  // an empty room is forgotten a minute after the last player goes; a public one with company starts itself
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
    const h = ps.find(o => o.p.id === s.host), v = ps.length ? { host: h ? h.p.name : 'Pilot', n: ps.length, phase: s.phase, circuit: s.circuit, cls: s.cls, auto: s.auto } : null;
    this.ctx.waitUntil(Promise.resolve(this.env.LOBBY.getByName('main').put(s.code, v)).catch(() => {}));
  }

  people(not) { return this.ctx.getWebSockets().filter(w => w !== not && w.readyState === 1 && w.deserializeAttachment()).map(w => ({ w, p: w.deserializeAttachment() })).sort((a, b) => a.p.id - b.p.id); }
  send(w, o) { try { w.send(typeof o === 'string' ? o : JSON.stringify(o)); } catch { /* closing */ } }
  all(o, not) { const s = JSON.stringify(o); for (const { w } of this.people(not)) this.send(w, s); }
  lobby(not) { const { code, host, sim, phase, circuit, cls, fill, pub, auto } = this.s, ps = this.people(not); this.announce(ps, true); this.all({ t: 'lobby', code, host, sim, phase, circuit, cls, fill, pub, auto, players: ps.map(({ p }) => ({ id: p.id, name: p.name, team: p.team, racing: p.racing })) }, not); }

  async fetch(req) {
    const q = new URL(req.url).searchParams, [client, w] = Object.values(new WebSocketPair());
    const refuse = why => { w.accept(); w.send(JSON.stringify({ t: 'no', why })); w.close(4000, why); return new Response(null, { status: 101, webSocket: client }); };
    if (q.get('v') !== VERSION) return refuse('This room needs a different version of Perigee. Get the latest from the invite page.');
    if (!this.s) return refuse('No room with that code.');
    // someone who dropped mid-race coming back to their own ship
    const back = int(q.get('id'), 1, 1e9, 0);
    if (back) {
      if (!this.s.keys || !this.s.keys[back] || this.s.keys[back] !== q.get('key')) return refuse('The race moved on without you.');
      for (const o of this.people()) if (o.p.id === back) { o.w.serializeAttachment(null); try { o.w.close(4002, 'replaced'); } catch { /* closed */ } }
      const p = { id: back, name: cleanName(q.get('name')), team: int(q.get('team'), 0, 3, 0), racing: this.s.phase === 'race' && q.get('done') !== '1', open: true };
      if (!this.people().length) this.s.host = this.s.sim = back;
      this.ctx.acceptWebSocket(w); w.serializeAttachment(p); this.seen.set(back, Date.now()); await this.save();
      this.send(w, { t: 'you', id: back, key: this.s.keys[back] }); this.all({ t: 'here', id: back }, w); this.lobby();
      return new Response(null, { status: 101, webSocket: client });
    }
    if (this.people().length >= MAX) return refuse('That room is full.');
    const p = { id: this.s.next++, name: cleanName(q.get('name')), team: int(q.get('team'), 0, 3, 0), racing: false, open: false };
    const key = crypto.randomUUID(); this.s.keys = { ...(this.s.keys || {}), [p.id]: key }; for (const k of Object.keys(this.s.keys).slice(0, -40)) delete this.s.keys[k];
    if (!this.people().length) { this.s.host = this.s.sim = p.id; this.s.phase = 'lobby'; }
    this.ctx.acceptWebSocket(w); w.serializeAttachment(p); this.seen.set(p.id, Date.now());
    await this.timer(this.people()); await this.save();
    this.send(w, { t: 'you', id: p.id, key }); this.lobby();
    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(w, raw) {
    const p = w.deserializeAttachment(); if (!p || !this.s || typeof raw !== 'string' || raw.length > 4096) return;
    const now = Date.now(); this.seen.set(p.id, now);
    const r = this.rate.get(p.id) || { t: now, n: 0 }; if (now - r.t > 1000) { r.t = now; r.n = 0; } this.rate.set(p.id, r); if (++r.n > 80) return;
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (!m || typeof m !== 'object') return;
    const host = p.id === this.s.host, s = this.s;
    switch (m.t) {
      case 's': case 'e': if (p.open) { m.f = p.id; const out = JSON.stringify(m); for (const o of this.people(w)) if (o.p.open) this.send(o.w, out); } return;
      case 'ping':
        this.send(w, { t: 'pong', c: m.c, s: now }); this.announce(this.people());
        for (const o of this.people(w)) { const at = this.seen.get(o.p.id); if (at === undefined) this.seen.set(o.p.id, now); else if (now - at > SILENT) await this.drop(o.w); }
        return;
      case 'set': p.name = cleanName(m.name); p.team = int(m.team, 0, 3, p.team); w.serializeAttachment(p); this.lobby(); return;
      case 'room': if (!host || s.phase !== 'lobby') return; s.circuit = int(m.circuit, 0, 2, s.circuit); s.cls = int(m.cls, 0, 2, s.cls); s.fill = m.fill ? 1 : 0; await this.save(); this.lobby(); return;
      case 'go': if (host && s.phase === 'lobby') await this.go(); return;
      case 'done': p.racing = false; w.serializeAttachment(p); await this.settle(); return;      // crossed the line, still watching
      case 'back': { const quit = p.racing; p.racing = p.open = false; w.serializeAttachment(p); if (quit) this.all({ t: 'gone', id: p.id }, w); await this.settle(); return; }
    }
  }

  async go() {
    const s = this.s, ps = this.people(); if (!ps.length) return;
    const humans = ps.map(o => ({ pid: o.p.id, name: o.p.name, team: o.p.team }));
    for (let i = humans.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [humans[i], humans[j]] = [humans[j], humans[i]]; }
    const bots = s.fill ? [...Array(MAX - humans.length)].map((_, i) => ({ pid: 0, team: i % 4, name: '' })) : [];
    for (const o of ps) { o.p.racing = o.p.open = true; o.w.serializeAttachment(o.p); }
    s.phase = 'race'; s.sim = s.host; s.auto = 0; await this.save();
    this.lobby(); this.all({ t: 'start', at: Date.now() + START_IN, circuit: s.circuit, cls: s.cls, sim: s.sim, roster: [...bots, ...humans] });
  }

  // re-elect host and sim, and reopen the room once nobody is still racing
  async settle(not) {
    const ps = this.people(not), s = this.s; if (!s) return;
    if (!ps.length) { s.auto = 0; this.announce([], true); await this.ctx.storage.setAlarm(Date.now() + 60000); return; }
    if (!ps.some(o => o.p.id === s.host)) s.host = ps[0].p.id;
    const open = ps.filter(o => o.p.open); if (open.length && !open.some(o => o.p.id === s.sim)) s.sim = (open.find(o => o.p.racing) || open[0]).p.id;
    if (s.phase === 'race' && !ps.some(o => o.p.racing)) s.phase = 'lobby';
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
