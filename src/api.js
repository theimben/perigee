import { temp } from './store.js';
import { rude } from './text.js';
import { filmIn, filmOut } from './films.js';
import { open, retrim, TITLES } from './shared/moments.js';
import { canMail, mail } from './mail.js';
// Everything the website and the game ask for. Browsers sign in with a cookie that page
// scripts can't read; the Android app keeps a token and sends it in a header.
// The owner's one-time setup key is checked against this fingerprint. The key itself is not here.
const OWNER = '33dda9dab0c2816439e9083c93ec4faefc698d1b9150bebb52fadf9457862a88';
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Max-Age': '86400' };
const COOKIE = '__Host-perigee', cookie = (v, age) => `${COOKIE}=${v}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${age}`;
const send = (o, status = 200, h = {}) => Response.json(o, { status, headers: { ...CORS, 'Cache-Control': 'no-store', ...h } });
const bad = (error, status = 400) => send({ error }, status);
const str = (v, n = 200) => (typeof v === 'string' ? v.slice(0, n) : '');
const mailOf = v => { const e = str(v, 260).trim().toLowerCase(); return e.length <= 254 && /^[^\s@<>",;:()\\]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(e) ? e : ''; };
const userOk = u => /^[a-zA-Z0-9_-]{3,16}$/.test(u);
const passOk = (p, u, role = 0) => (p.length < (role ? 12 : 8) ? `Use at least ${role ? 12 : 8} characters for your password.` : p.length > 100 ? 'That password is too long.' : p.toLowerCase().includes(u.toLowerCase()) || /^(.)\1+$/.test(p) || /^(password|12345678|qwerty|perigee|iloveyou|11111111|abc12345)/i.test(p) ? 'That password is too easy to guess.' : '');

const MID = /^[A-Za-z0-9]{16}$/;
export async function api(req, env, url, ctx) {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  if (req.method !== 'GET' && req.method !== 'POST') return bad('Not allowed.', 405);
  const store = env.STORE.getByName('main'), path = url.pathname.slice(5), post = req.method === 'POST', raw = req.headers.get('CF-Connecting-IP') || 'local', ip = raw.includes(':') ? raw.split(':').slice(0, 4).join(':') : raw;
  const bearer = (/^Bearer ([\w-]{20,80})$/.exec(req.headers.get('Authorization') || '') || [])[1], jar = (new RegExp('(?:^|; )' + COOKIE + '=([\\w-]{20,80})').exec(req.headers.get('Cookie') || '') || [])[1], token = bearer || jar;
  if (path === 'films' || path === 'films/drop') return filmIn(req, env, url, token, ip);
  let b = {};
  if (post) {
    // a cookie only counts when the request comes from our own pages
    if (!bearer && req.headers.get('Origin') !== url.origin && (jar || !/^(null|file:\/\/)$/.test(req.headers.get('Origin') || 'null'))) return bad('Open this from the Perigee website.', 403);
    if (!/^application\/json/.test(req.headers.get('Content-Type') || '')) return bad('Expected JSON.', 415);
    const most = path === 'moments/save' ? 200000 : 65536; if (+req.headers.get('Content-Length') > most) return bad('Too much data.', 413); const t = await req.text(); if (t.length > most) return bad('Too much data.', 413); try { b = JSON.parse(t); } catch { return bad('Expected JSON.'); } if (!b || typeof b !== 'object' || Array.isArray(b)) return bad('Expected JSON.');
  }
  // how the game is used, in totals. It carries no sign-in, and isn't tied to an account
  if (path === 'count') { if (post) ctx.waitUntil(env.USAGE.getByName('main').hit(ip, b, req.cf && req.cf.country)); return send({ ok: 1 }); }
  const app = !!b.app, give = r => (r.error ? bad(r.error, r.status) : send(app ? { ...r, id: undefined } : { ...r, id: undefined, token: undefined }, 200, app ? {} : { 'Set-Cookie': cookie(r.token, 60 * 86400) }));
  const hasher = l => env.HASH.getByName(l), slow = (k, n, ms) => store.limit(k + ip, n, ms), WAIT = 'Too many tries. Wait a few minutes and try again.';
  const out = r => (r && r.error ? bad(r.error, r.status) : send(r));

  const later = p => ctx.waitUntil(Promise.resolve(p).catch(e => console.error('mail', e && e.message)));
  const sendConfirm = (to, uname, t) => later(mail(env, to, 'Confirm your email for Perigee', `Hi ${uname},\n\nConfirm this is your email address, so you can reset your password if you ever forget it.`, [['Confirm my email', `${url.origin}/account#v=${t}`]], `Didn’t join Perigee? Someone typed your address by mistake. Remove it here: ${url.origin}/account#x=${t}`));

  // ---- open to everyone
  if (!post) {
    if (path === 'tracks') { const l = await store.tracks(); if (url.searchParams.get('v') === '3') return send({ tracks: l, set: await store.rules() }); return send({ tracks: url.searchParams.get('v') === '2' ? l.filter(t => !['wild', 'comet', 'deep', 'cloud', 'forge'].includes(t.theme)) : l.filter(t => ['rust', 'cinder', 'glass'].includes(t.theme) && !(t.bits || []).length) }); } // older apps can't draw the newer pieces
    if (path === 'mail') return send({ on: canMail(env) });
    if (path === 'top') return send(await store.top());
    if (path.startsWith('pilot/')) { const u = decodeURIComponent(path.slice(6)).toLowerCase(); return userOk(u) ? out(await store.pilot(u)) : bad('No pilot with that name.', 404); }
  } else {
    if (path === 'signup') {
      const u = str(b.username, 40).trim(), p = str(b.password, 200); if (!userOk(u)) return bad('Usernames are 3 to 16 letters, numbers, dashes or underscores.'); if (rude(u) || /^(admin|owner|perigee|moderator|support|staff|system)/i.test(u)) return bad('Choose a different username.');
      const em = mailOf(b.email); if (!em) return bad(b.email === undefined ? 'You now need an email address to join. Update the app, or join on the website.' : 'Enter a working email address.');
      const w = passOk(p, u); if (w) return bad(w); if (b.agree !== true) return bad('Agree to the terms and confirm you’re 13 or over.');
      if (await store.taken(u.toLowerCase())) return bad('That username is taken.', 409); if (!(await slow('new:', 8, 36e5)) || !(await store.limit('new', 400, 864e5))) return bad('Too many new accounts from here. Try again later.', 429);
      const made = await store.create({ uname: u, email: em, hash: await hasher(u.toLowerCase()).make(p), name: str(b.name, 40), ship: str(b.ship, 100), pilot: str(b.pilot, 100), app }); if (made.id && canMail(env)) sendConfirm(em, u, await store.mailToken(made.id, 'confirm', em)); return give(made.error || !canMail(env) ? made : { ...made, mailed: 1 });
    }
    if (path === 'login') {
      const u = str(b.username, 40).trim().toLowerCase(), p = str(b.password, 200); if (!userOk(u) || !p || p.length > 100) return bad('Wrong username or password.', 403); if (!(await slow('in:', 40, 15 * 60000))) return bad(WAIT, 429);
      const c = await store.cred(u), r = await hasher(u).check(p, c && c.hash, ip); if (r === 'wait') return bad(WAIT, 429); if (r !== 'ok') return bad('Wrong username or password.', 403);
      if (c.status) return bad('This account is suspended.' + (c.why ? ' Reason: ' + c.why : ''), 403); return give({ token: await store.session(c.id, app), user: await store.me(c.id) });
    }
    if (path === 'forgot') {
      const em = mailOf(b.email); if (!em) return bad('Enter a working email address.'); if (!canMail(env)) return bad('Password reset by email isn’t switched on yet. Ask an admin to reset it for you.', 503); if (!(await slow('for:', 6, 36e5))) return bad(WAIT, 429);
      // the answer is the same whether or not the address has an account
      later((async () => { if (!(await store.limit('for:' + em, 4, 36e5))) return; const l = await store.forgot(em); if (l.length) await mail(env, em, 'Choose a new Perigee password', l.length > 1 ? 'You have more than one account with this address. Pick the one to reset. Each link works once, for an hour.' : `Your username is ${l[0].uname}. This link works once, for an hour.`, l.map(q => [`New password for ${q.uname}`, `${url.origin}/account#r=${q.t}`]), 'Didn’t ask for this? Ignore this email and nothing changes.'); })()); return send({ ok: 1 });
    }
    if (path === 'reset/look' || path === 'reset') {
      const t = str(b.token, 60); if (!(await slow('rst:', 20, 36e5))) return bad(WAIT, 429); const u = await store.resetLook(t); if (u.error) return bad(u.error, u.status); if (path === 'reset/look') return send({ username: u.uname });
      const p = str(b.password, 200), w = passOk(p, u.lname, u.role); if (w) return bad(w); return give(await store.reset(t, await hasher(u.lname).make(p), app));
    }
    if (path === 'email/confirm') { if (!(await slow('cnf:', 20, 36e5))) return bad(WAIT, 429); return out(await store.confirm(str(b.token, 60), b.wrong === true)); }
    if (path === 'link/look' || path === 'link/use') { const c = str(b.code, 20).toUpperCase().replace(/[^A-Z0-9]/g, ''); if (!(await slow('lnk:', 20, 10 * 60000))) return bad(WAIT, 429); if (c.length !== 8) return bad('Sign-in codes have 8 letters and numbers.'); const r = await store.linkLook(c, path === 'link/use', app); return path === 'link/use' ? give(r) : out(r); }
  }

  const me = token ? await store.who(token) : null;
  // a link that opens one track for nothing. It works signed in or not
  if (post && path === 'pass') { const c = str(b.code, 12); if (!(await slow('gp:', 40, 6e5))) return bad(WAIT, 429); return /^[a-z0-9]{12}$/.test(c) ? out(await store.usePass(c, me, !!b.again)) : bad('That link isn’t complete. Open it again from the message.'); }
  if (!post && path === 'me') return send({ user: me ? await store.me(me.id) : null, set: await store.rules() }, 200, jar && !me && !bearer ? { 'Set-Cookie': cookie('', 0) } : {});
  if (!post && path === 'boards') { const cls = +url.searchParams.get('cls'); return send(await store.boards([1, 2, 3].includes(cls) ? cls : 0, me ? me.id : 0)); }
  if (!post && path === 'board') { const cls = +url.searchParams.get('cls'); return send(await store.board(str(url.searchParams.get('track'), 24), [1, 2, 3].includes(cls) ? cls : 0, me ? me.id : 0)); }
  if (!post && path === 'moments/shared') return send(await store.mShared(url.searchParams.get('p'), url.searchParams.get('n') === '4' ? 4 : 24));
  if (!post && path.startsWith('moments/one/')) return MID.test(path.slice(12)) ? out(await store.mOne(path.slice(12), me)) : bad('This moment is private, or it has been deleted.', 404);
  if (path === 'logout') { if (me) await store.out(me.h); return send({ ok: 1 }, 200, { 'Set-Cookie': cookie('', 0) }); }
  if (!me) return bad('Sign in first.', 401);

  // ---- signed in
  if (!post && path === 'moments') return send(await store.mList(me.id));
  if (post && path === 'moments/save') {
    if (!(await store.limit('mo:' + me.id, 40, 36e5))) return bad(WAIT, 429); if (typeof b.data !== 'string' || b.data.length > 110000 || !/^[zr][A-Za-z0-9+/=]+$/.test(b.data)) return bad('This moment is damaged.');
    let h; try { h = (await open(b.data)).head; } catch (e) { return bad('This moment is damaged.'); } if (!Object.hasOwn(TITLES, h.k)) return bad('This moment is damaged.');
    const m = /^data:image\/(webp|jpeg);base64,([A-Za-z0-9+/=]+)$/.exec(str(b.pic, 130000)), p = m && Uint8Array.from(atob(m[2]), c => c.charCodeAt(0)), good = p && p.length < 95000 && (m[1] === 'webp' ? p[0] === 82 && p[1] === 73 && p[8] === 87 && p[9] === 69 && p[10] === 66 : p[0] === 255 && p[1] === 216 && p[2] === 255);
    return out(await store.mSave(me.id, { track: String(h.tr).slice(0, 24), cls: Math.min(3, Math.max(0, h.cls | 0)), k: h.k, n: Math.min(9999, Math.max(0, h.n | 0)), data: b.data, vis: [1, 2].includes(b.vis) ? b.vis : 0, promo: b.promo === 0 || b.promo === false ? 0 : 1 }, good ? p : null));
  }
  if (post) {
    if (path === 'moments/edit') return out(await store.mEdit(me.id, b));
    if (path === 'moments/trim') { if (!(await store.limit('mt:' + me.id, 120, 36e5))) return bad(WAIT, 429); const m = await store.mData(me.id, b.id); if (m.error) return bad(m.error, m.status); let d; try { d = await retrim(m.data, b.cut); } catch (e) { return bad('This moment is damaged.'); } return send(await store.mTrim(me.id, b.id, d)); }
    if (path === 'moments/del') return out(await store.mDel(me.id, b.id));
    if (path === 'moments/promo') { if (!b.on) await env.FILMS.getByName('main').dropAll(me.id); return send(await store.mPromo(me.id, !!b.on)); }
    if (path === 'moments/report') return (await store.limit(`mr:${me.id}:${str(b.id, 20)}`, 1, 864e5)) && (await store.limit('mr:' + me.id, 30, 864e5)) ? send(await store.mReport(b.id)) : send({ ok: 1 });
    if (path === 'me') return out(await store.edit(me.id, b));
    if (path === 'upgrades') { if (!(await store.limit('up:' + me.id, 300, 36e5))) return bad(WAIT, 429); return out(await store.upgrades(me.id, b)); }
    if (path === 'logout-all') { await store.outAll(me.id, me.h); return send({ ok: 1 }); }
    if (path === 'link') { if (!(await store.limit('mk:' + me.id, 20, 36e5))) return bad(WAIT, 429); return send(await store.link(me.id)); }
    if (path === 'results') return Array.isArray(b.list) ? send(await store.results(me.id, b.list)) : bad('No results.');
    if (path === 'email/resend') { const a = await store.address(me.id); if (!a.email || a.emailok) return bad('There’s nothing to confirm.'); if (!canMail(env)) return bad('Email isn’t switched on yet.', 503); if (!(await store.limit('cf:' + me.id, 4, 36e5))) return bad(WAIT, 429); sendConfirm(a.email, a.uname, await store.mailToken(me.id, 'confirm', a.email)); return send({ ok: 1 }); }
    if (path === 'password' || path === 'delete' || path === 'email') {
      const c = await store.credId(me.id), r = await hasher(c.lname).check(str(b.password, 200), c.hash, ip); if (r === 'wait') return bad(WAIT, 429); if (r !== 'ok') return bad('That isn’t your current password.', 403);
      if (path === 'email') { const em = mailOf(b.email); if (!em) return bad('Enter a working email address.'); if (!(await store.limit('em:' + me.id, 6, 36e5))) return bad(WAIT, 429); const on = canMail(env), n = await store.newEmail(me.id, em, on); if (n.error) return bad(n.error, n.status); if (on) { sendConfirm(em, n.uname, n.t); if (n.old) later(mail(env, n.old, 'Your Perigee email is changing', `Someone signed in as ${n.uname} asked to use a different email address for this account.`, [], 'If that wasn’t you, change your password now.')); } return send({ user: await store.me(me.id), sent: on }); }
      if (path === 'password') { const p = str(b.next, 200), w = passOk(p, c.lname, c.role); if (w) return bad(w); await store.setPass(me.id, await hasher(c.lname).make(p), me.h); return send({ user: await store.me(me.id) }); }
      if (c.role === 3) return bad('The owner’s account runs the site, so it can’t be deleted here.', 403); await store.remove(me.id); await env.FILMS.getByName('main').dropAll(me.id); return send({ ok: 1 }, 200, { 'Set-Cookie': cookie('', 0) });
    }
    if (path === 'claim') { if (!(await slow('own:', 6, 36e5))) return bad(WAIT, 429); return out(await store.claim(me.id, str(b.key, 60).trim(), OWNER)); }
  }

  // ---- staff. Builders reach only the tracks; everything else needs an admin
  const seg = path.split('/'); if (seg[0] !== 'admin' || me.role < 1) return bad('Not found.', 404); if (me.tmp) return bad('Choose a new password on your account page first.', 403);
  const id = +seg[2] || 0;
  if (seg[1] === 'tracks' && !post) { const r = await store.aTracks(me); if (me.role > 1) r.saved = { moments: await store.mByTrack(), fresh: await store.mNew(me), videos: await env.FILMS.getByName('main').byTrack().catch(() => ({})) }; return send(r); }
  if (seg[1] === 'track') { if (!post) return out(await store.aTrack(id)); if (!id) return out(await store.saveTrack(me, b)); return out(await store.actTrack(me, id, str(b.act, 20))); }
  if (me.role < 2) return bad('Not found.', 404); const lobby = env.LOBBY.getByName('main');
  if (!post) switch (seg[1]) {
    case 'overview': { const [o, rooms, r] = await Promise.all([store.overview(), lobby.list(), lobby.reports()]); return send({ ...o, mail: canMail(env), rooms: rooms.length, racers: rooms.reduce((a, q) => a + q.n, 0), reports: r.reports.length }); }
    case 'info': { const key = String(seg[2] || ''), r = await store.trackPage(key, url.searchParams.get('p'), me); return r.error ? bad(r.error, r.status) : send({ ...r, videos: ((await env.FILMS.getByName('main').byTrack().catch(() => null)) || {})[key] || 0, use: await env.USAGE.getByName('main').track(key, 30).catch(() => null) }); }
    case 'usage': { const days = [7, 30, 90].includes(+url.searchParams.get('days')) ? +url.searchParams.get('days') : 30, u = env.USAGE.getByName('main'); if (url.searchParams.get('lines')) return send({ lines: await u.lines(days) }); const [a, s] = await Promise.all([u.read(days), store.joins(days)]); return send({ days, ...a, ...s }); }
    case 'films': { const r = await env.FILMS.getByName('main').list(url.searchParams.get('p')); return send({ ...r, list: await store.filmLines(r.list) }); }
    case 'film': return filmOut(req, env, String(seg[2]));
    case 'clips': return send(await store.mAll(me, url.searchParams.get('kind'), url.searchParams.get('p')));
    case 'moments': return send(await store.mAdmin(url.searchParams.get('kind'), url.searchParams.get('p')));
    case 'users': return send(await store.users(url.searchParams.get('q'), url.searchParams.get('p')));
    case 'user': return out(await store.user(id, me.role === 3));
    case 'reports': return send(await lobby.reports());
    case 'rooms': return send({ rooms: await lobby.list() });
    case 'log': return send(await store.auditLog(url.searchParams.get('p')));
  }
  else switch (seg[1]) {
    case 'set': return out(await store.setTrack(me, b));
    case 'pass': { const r = await store.passFor(me, b); return out(r.code ? { ...r, url: `${url.origin}/g/${r.code}` } : r); }
    case 'film': if (!/^[a-f0-9]{32}$/.test(String(b.id))) return bad('That video has gone.'); await store.note(me, 'Deleted a player’s video'); return send(await env.FILMS.getByName('main').drop([b.id]));
    case 'seen': return send(await store.mSeen(me, b.id === '*' ? '*' : str(b.id, 20), !!b.on));
    case 'moment': return out(await store.mJudge(me, b.id, b.act));
    case 'user': {
      if (b.act !== 'reset') { const r = await store.actUser(me, id, b); if (r.gone) await env.FILMS.getByName('main').dropAll(id); return out(r); } const u = await store.credId(id); if (!u) return bad('That user doesn’t exist.', 404); if (u.role >= me.role) return bad('You can’t change someone with the same or a higher role.', 403);
      const p = temp(), r = await store.tempPass(me, id, await hasher(u.lname).make(p)); return r.error ? bad(r.error, r.status) : send({ password: p });
    }
    case 'ban': { const u = str(b.u, 16); if (!/^[0-9a-f]{16}$/.test(u)) return bad('Unknown player.'); await lobby.ban(u, !!b.on); await store.note(me, `${b.on ? 'Banned' : 'Unbanned'} “${str(b.name, 14)}” from online races`); return send({ ok: 1 }); }
    case 'mailtest': { const a = await store.address(me.id); if (me.role < 3) return bad('Not found.', 404); if (!a.email) return bad('Add your own email address on your account page first.'); try { if (!(await mail(env, a.email, 'Perigee email is working', 'This is a test from your admin page. People can now confirm their address and reset their password.', [], 'Sent because you pressed the test button.'))) return bad('Email isn’t switched on yet.', 503); } catch (e) { return bad('The email was refused. ' + e.message, 502); } return send({ ok: 1 }); }
    case 'dismiss': await lobby.dismiss(str(b.k, 60)); return send({ ok: 1 });
    case 'close': { const c = str(b.code, 6); if (!/^\d{6}$/.test(c)) return bad('Unknown room.'); await env.ROOMS.getByName(c).shut(); await store.note(me, `Closed the room “${str(b.title, 24)}”`); return send({ ok: 1 }); }
  }
  return bad('Not found.', 404);
}
