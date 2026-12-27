import { DurableObject } from 'cloudflare:workers';
import { clean } from './text.js';
import { readAny, readPilot } from './shared/kit.js';
import { armCode } from './shared/garage.js'; import { OPENCODE } from './shared/feats.js';
import { upCode } from './shared/upgrades.js';
// A shared screen: one television (or laptop) shows the race, and up to four phones steer.
// This only passes messages between them. The race itself runs on the television.
const ABC = 'ABCDEFGHJKMNPQRTUVWXYZ2346789', MAX = 4;
const look = q => ({ name: clean(q.name, 14, 'Player'), team: Math.min(3, Math.max(0, Math.round(+q.team) || 0)), ship: readAny(q.ship) ? q.ship : '', pilot: readPilot(q.pilot) ? q.pilot : '', up: upCode(q.up), arms: armCode(q.arms), open: typeof q.open === 'string' && OPENCODE.test(q.open) ? q.open : '' });
export async function screenJoin(req, env, url) {
  if (req.headers.get('Upgrade') !== 'websocket') return new Response('Expected a websocket', { status: 426 });
  const code = url.pathname.slice(6).toUpperCase();
  if (code !== 'NEW') return /^[A-Z0-9]{5}$/.test(code) ? env.SCREEN.getByName(code).fetch(req) : new Response('Not found', { status: 404 });
  for (let i = 0; i < 6; i++) { const c = [...crypto.getRandomValues(new Uint8Array(5))].map(b => ABC[b % ABC.length]).join(''), s = env.SCREEN.getByName(c); if (await s.claim(c)) return s.fetch(req); }
  return new Response('Busy, try again', { status: 503 });
}
export class Screen extends DurableObject {
  constructor(ctx, env) { super(ctx, env); this.rate = new Map(); ctx.blockConcurrencyWhile(async () => { this.s = (await ctx.storage.get('s')) || null; }); }
  async claim(code) { if (this.s) return false; this.s = { code, key: crypto.randomUUID(), next: 1, keys: {} }; await this.ctx.storage.put('s', this.s); await this.ctx.storage.setAlarm(Date.now() + 120000); return true; }
  // forgotten two minutes after the television goes away
  async alarm() { if (!this.s) return; if (this.tv()) { await this.ctx.storage.setAlarm(Date.now() + 120000); return; } for (const w of this.ctx.getWebSockets()) try { w.close(4004, 'over'); } catch { /* closed */ } this.s = null; await this.ctx.storage.deleteAll(); }
  live() { return this.ctx.getWebSockets().filter(w => w.readyState === 1 && w.deserializeAttachment()); }
  tv() { return this.live().find(w => w.deserializeAttachment().tv); }
  pad(id) { return this.live().find(w => w.deserializeAttachment().id === id); }
  send(w, o) { try { if (w) w.send(typeof o === 'string' ? o : JSON.stringify(o)); } catch { /* closing */ } }
  async fetch(req) {
    const q = Object.fromEntries(new URL(req.url).searchParams), [client, w] = Object.values(new WebSocketPair()), done = () => new Response(null, { status: 101, webSocket: client });
    const refuse = why => { w.accept(); w.send(JSON.stringify({ t: 'no', why })); w.close(4000, 'no'); return done(); };
    if (!this.s) return refuse('No TV with that code. Check the code on the TV.');
    if (q.tv !== undefined) {
      if (q.tv ? q.tv !== this.s.key : this.tv() || this.s.next > 1) return refuse('Open a new screen.'); const old = this.tv(); if (old) { old.serializeAttachment(null); try { old.close(4002, 'replaced'); } catch { /* closed */ } }
      this.ctx.acceptWebSocket(w); w.serializeAttachment({ tv: 1 }); this.send(w, { t: 'tv', code: this.s.code, key: this.s.key, pads: this.live().filter(o => o !== w).map(o => o.deserializeAttachment()).filter(a => a.id).map(({ id, me }) => ({ id, ...me })) }); for (const o of this.live()) if (o !== w) this.send(o, { t: 'tvback' }); return done();
    }
    if (!this.tv()) return refuse('That TV isn’t connected right now.');
    let id = +q.id || 0; if (id && this.s.keys[id] && this.s.keys[id] === q.key) { const old = this.pad(id); if (old) { old.serializeAttachment(null); try { old.close(4002, 'replaced'); } catch { /* closed */ } } } else { if (this.live().length - 1 >= MAX) return refuse('That TV already has four players.'); id = this.s.next++; this.s.keys[id] = crypto.randomUUID(); await this.ctx.storage.put('s', this.s); }
    const me = look(q); this.ctx.acceptWebSocket(w); w.serializeAttachment({ id, me }); this.send(w, { t: 'you', id, key: this.s.keys[id], name: me.name }); this.send(this.tv(), { t: 'join', id, ...me }); return done();
  }
  webSocketMessage(w, raw) {
    const a = w.deserializeAttachment(); if (!a || !this.s || typeof raw !== 'string') return; const now = Date.now(), k = a.tv ? 0 : a.id, r = this.rate.get(k) || { t: now, n: 0 }; if (now - r.t > 1000) { r.t = now; r.n = 0; } this.rate.set(k, r); if (++r.n > (a.tv ? 200 : 70)) return;
    if (a.tv) { // the television talks to one phone, or to all of them
      if (raw.length > 9000) return; let m; try { m = JSON.parse(raw); } catch { return; } if (!m || typeof m !== 'object' || m.t === 'ping') return; if (m.t === 'kick') { const o = this.pad(+m.id); if (o) { this.send(o, { t: 'no', why: 'You were removed from this TV.' }); this.gone(o); } return; } if (m.to) this.send(this.pad(+m.to), raw); else for (const o of this.live()) if (o !== w) this.send(o, raw); return;
    }
    if (raw.length > 600) return; if (/^I[-\d.,]+$/.test(raw)) { this.send(this.tv(), a.id + raw); return; } // steering, sent many times a second
    let m; try { m = JSON.parse(raw); } catch { return; } if (!m || typeof m !== 'object') return; if (m.t === 'ping') { this.send(w, { t: 'pong', c: m.c }); return; }
    if (m.t === 'set') { a.me = look(m); w.serializeAttachment(a); this.send(w, { t: 'name', name: a.me.name }); this.send(this.tv(), { t: 'set', id: a.id, ...a.me }); return; } if (m.t === 'do') this.send(this.tv(), { t: 'do', id: a.id, k: String(m.k).slice(0, 12), v: +m.v || 0 });
  }
  gone(w) { const a = w.deserializeAttachment(); if (!a) return; w.serializeAttachment(null); try { w.close(4001, 'gone'); } catch { /* closed */ } if (a.tv) { for (const o of this.live()) this.send(o, { t: 'tvgone' }); } else { this.rate.delete(a.id); this.send(this.tv(), { t: 'left', id: a.id }); } }
  webSocketClose(w) { this.gone(w); }
  webSocketError(w) { this.gone(w); }
}
