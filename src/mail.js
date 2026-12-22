// Email goes out through Brevo. Two Cloudflare secrets switch it on: BREVO_KEY, and MAIL_FROM,
// the sender address confirmed in Brevo. Without them the site works, but sends nothing.
export const canMail = env => !!(env.BREVO_KEY && env.MAIL_FROM);
const h = v => String(v).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
export async function mail(env, to, subject, text, links, foot) {
  if (!canMail(env)) return false;
  const body = `<!DOCTYPE html><html lang="en"><body style="margin:0;background:#f5f1e8;color:#0b0b0d;font:17px/1.5 Arial,sans-serif"><div style="max-width:520px;margin:0 auto;padding:28px 22px"><p style="font-size:30px;font-weight:900;letter-spacing:-1px;margin:0 0 22px">Perigee</p>${text.split('\n\n').map(p => `<p>${h(p)}</p>`).join('')}${links.map(([l, u]) => `<p><a href="${h(u)}" style="display:inline-block;background:#ff3d12;color:#0b0b0d;font-weight:bold;padding:14px 20px;text-decoration:none">${h(l)}</a></p>`).join('')}<p style="font-size:14px;color:#5c564c">${h(foot).replace(/(https:\/\/\S+)/, '<a href="$1" style="color:#5c564c">$1</a>')}</p></div></body></html>`;
  const r = await fetch(env.MAIL_URL || 'https://api.brevo.com/v3/smtp/email', { method: 'POST', headers: { 'api-key': env.BREVO_KEY, 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ sender: { name: 'Perigee', email: env.MAIL_FROM }, to: [{ email: to }], subject, htmlContent: body, textContent: [text, ...links.map(([l, u]) => l + ': ' + u), foot].join('\n\n') }) });
  if (!r.ok) throw new Error('Brevo said ' + r.status + ' ' + (await r.text()).slice(0, 200)); return true;
}
