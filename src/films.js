import { DurableObject } from 'cloudflare:workers';
import { TITLES } from './shared/moments.js';
// Copies of the videos players make, for Perigee's own promotion. Only admins can see them. A film is kept in pieces of a
// megabyte, because one row can't hold it whole. When the shelf is full the oldest make room
const PIECE = 1048576, MOST = 40e6, SHELF = 3e9, ID = /^[a-f0-9]{32}$/;
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Max-Age': '86400', 'Cache-Control': 'no-store' };
const say = (o, status = 200) => Response.json(o, { status, headers: CORS }), num = (v, b) => Math.min(b, Math.max(0, Math.round(+v) || 0));
export class Films extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); this.sql = ctx.storage.sql; this.sql.exec('CREATE TABLE IF NOT EXISTS films(id TEXT PRIMARY KEY, uid INTEGER, at INTEGER, track TEXT, k TEXT, n INTEGER, shape INTEGER, size INTEGER, done INTEGER DEFAULT 0); CREATE TABLE IF NOT EXISTS pieces(id TEXT, i INTEGER, b BLOB, PRIMARY KEY(id, i))');
  }
  // how many videos there are of each track
  byTrack() { const o = {}; for (const q of this.sql.exec('SELECT track,COUNT(*) n FROM films WHERE done=1 GROUP BY track').toArray()) { const k = String(q.track).replace(/^(t\d+)-\d+$/, '$1'); o[k] = (o[k] || 0) + q.n; } return o; }
  bin(id) { this.sql.exec('DELETE FROM pieces WHERE id=?', id); this.sql.exec('DELETE FROM films WHERE id=?', id); }
  // a film coming in: written down as it arrives, and thrown away again if it is too long, cut short or not a film
  async fetch(req) {
    const q = new URL(req.url).searchParams, id = [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join(''), rd = req.body.getReader();
    for (const o of this.sql.exec('SELECT id FROM films WHERE done=0 AND at<?', Date.now() - 36e5).toArray()) this.bin(o.id);
    this.sql.exec('INSERT INTO films(id,uid,at,track,k,n,shape,size) VALUES(?,?,?,?,?,?,?,0)', id, num(q.get('uid'), 1e12), Date.now(), String(q.get('track')).slice(0, 24), q.get('k'), num(q.get('n'), 9999), num(q.get('shape'), 2));
    let buf = new Uint8Array(PIECE), at = 0, i = 0, size = 0, ok = true; const put = () => { if (!i && !(at > 1000 && buf[4] === 102 && buf[5] === 116 && buf[6] === 121 && buf[7] === 112)) ok = false; else this.sql.exec('INSERT INTO pieces VALUES(?,?,?)', id, i++, buf.slice(0, at)); at = 0; };
    try { while (ok) { const { done, value } = await rd.read(); if (done) break; size += value.length; if (size > MOST) { ok = false; break; } for (let o = 0; ok && o < value.length;) { const n = Math.min(PIECE - at, value.length - o); buf.set(value.subarray(o, o + n), at); at += n; o += n; if (at === PIECE) put(); } } if (ok && at) put(); if (!i || (+q.get('size') && +q.get('size') !== size)) ok = false; } catch (e) { ok = false; }
    if (!ok) { rd.cancel().catch(() => {}); this.bin(id); return Response.json({ error: 'That video didn’t arrive whole.' }, { status: 400 }); }
    this.sql.exec('UPDATE films SET size=?,done=1 WHERE id=?', size, id); for (;;) { const s = this.sql.exec('SELECT SUM(size) s,COUNT(*) n FROM films').one(); if (s.s <= SHELF || s.n < 2) break; this.bin(this.sql.exec('SELECT id FROM films ORDER BY at LIMIT 1').one().id); } return Response.json({ id });
  }
  list(p) { const s = this.sql.exec('SELECT COUNT(*) n,COALESCE(SUM(size),0) s FROM films WHERE done=1').one(); return { n: s.n, used: s.s, most: SHELF, list: this.sql.exec('SELECT id,uid,at,track,k,n,shape,size FROM films WHERE done=1 ORDER BY at DESC LIMIT 12 OFFSET ?', num(p, 1000) * 12).toArray() }; }
  size(id) { const r = this.sql.exec('SELECT size FROM films WHERE id=? AND done=1', id).toArray()[0]; return r ? r.size : 0; }
  piece(id, i) { const r = this.sql.exec('SELECT b FROM pieces WHERE id=? AND i=?', id, i).toArray()[0]; return r ? r.b : null; }
  drop(ids) { for (const id of ids) this.bin(id); return { ok: 1 }; }
  dropAll(uid) { if (uid) for (const o of this.sql.exec('SELECT id FROM films WHERE uid=?', uid).toArray()) this.bin(o.id); }
}
// from anybody who has made a video and not said no
export async function filmIn(req, env, url, token, ip) {
  if (req.method !== 'POST') return say({ error: 'Not allowed.' }, 405);
  if (!req.headers.get('Authorization') && req.headers.get('Origin') !== url.origin && !/^(null|file:\/\/)$/.test(req.headers.get('Origin') || 'null')) return say({ error: 'Open this from the Perigee website.' }, 403);
  const films = env.FILMS.getByName('main'), store = env.STORE.getByName('main');
  // the number a film was given when it was sent is known only to the device that sent it, so it is enough to take it back
  if (url.pathname === '/api/films/drop') { if (+req.headers.get('Content-Length') > 8000) return say({ error: 'Too much data.' }, 413); const b = await req.json().catch(() => ({})); return say(await films.drop((Array.isArray(b && b.ids) ? b.ids : []).filter(v => typeof v === 'string' && ID.test(v)).slice(0, 100))); }
  const q = url.searchParams; if (req.headers.get('Content-Type') !== 'video/mp4' || !req.body || !Object.hasOwn(TITLES, q.get('k') || '') || !/^[\w-]{1,24}$/.test(q.get('track') || '')) return say({ error: 'That isn’t a video from the game.' }, 400); if (+req.headers.get('Content-Length') > MOST) return say({ error: 'Too much data.' }, 413);
  const me = token ? await store.who(token) : null; if (me && (await store.mList(me.id)).promo === 0) return say({ error: 'You’ve opted out of this.' }, 403); if (!(await store.limit('film:' + (me ? 'u' + me.id : ip), 10, 36e5)) || !(await store.limit('film', 150, 864e5))) return say({ error: 'Enough videos for now.' }, 429);
  const to = new URL('https://films/'); for (const k of ['track', 'k', 'n', 'shape']) to.searchParams.set(k, q.get(k) || ''); to.searchParams.set('uid', me ? me.id : 0); to.searchParams.set('size', req.headers.get('Content-Length') || ''); const r = await films.fetch(new Request(to, { method: 'POST', body: req.body, duplex: 'half' })); return say(await r.json(), r.status);
}
// for an admin to watch or download. iPhones ask for a film in parts
export async function filmOut(req, env, id) {
  const films = env.FILMS.getByName('main'), n = ID.test(id) ? await films.size(id) : 0; if (!n) return new Response('Not found', { status: 404 }); const r = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('Range') || ''), part = r && (r[1] || r[2]), from = !part ? 0 : r[1] ? +r[1] : Math.max(0, n - r[2]), to = part && r[1] && r[2] ? Math.min(+r[2], n - 1) : n - 1;
  if (from > to) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${n}` } }); let i = Math.floor(from / PIECE); const last = Math.floor(to / PIECE), body = new ReadableStream({ async pull(c) { if (i > last) { c.close(); return; } const b = await films.piece(id, i); if (!b) { c.error(new Error('gone')); return; } const a = i * PIECE; c.enqueue(new Uint8Array(b).slice(Math.max(0, from - a), Math.min(PIECE, to - a + 1))); i++; } });
  return new Response(body.pipeThrough(new FixedLengthStream(to - from + 1)), { status: part ? 206 : 200, headers: { 'Content-Type': 'video/mp4', 'Accept-Ranges': 'bytes', 'Cache-Control': 'private, max-age=3600', 'X-Content-Type-Options': 'nosniff', ...(part ? { 'Content-Range': `bytes ${from}-${to}/${n}` } : {}) } });
}
