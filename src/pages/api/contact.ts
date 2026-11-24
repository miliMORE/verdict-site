import type { APIRoute } from 'astro';
import { Resend } from 'resend';
import { SITE } from '../../config';

export const prerender = false;

const FALLBACK = SITE.email;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>(); // in-memory per-IP limiter (single instance)

const json = (status: number, body: object) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
const fail = (status: number, error: string) => json(status, { ok: false, error, mailto: FALLBACK });
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

function rateLimited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return list.length > MAX_PER_WINDOW;
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const ip = request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for')?.split(',')[0].trim() || clientAddress || 'unknown';
  if (rateLimited(ip)) return fail(429, 'Too many requests. Please try again later.');

  const { RESEND_API_KEY, CONTACT_TO, TURNSTILE_SECRET, TURNSTILE_SITE_KEY, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !TURNSTILE_SECRET || !TURNSTILE_SITE_KEY) {
    console.error('[contact] missing env vars; form disabled');
    return fail(503, 'Our contact form is temporarily unavailable.');
  }

  let form: FormData;
  try { form = await request.formData(); } catch { return fail(400, 'Invalid request.'); }
  const get = (k: string, max = 200) => String(form.get(k) ?? '').trim().slice(0, max);

  // Honeypot: pretend success so bots learn nothing.
  if (get('website')) return json(200, { ok: true });

  const d = { name: get('name', 120), email: get('email'), organisation: get('organisation'), role: get('role', 40), country: get('country', 100), size: get('size', 60), message: get('message', 5000), topic: get('topic', 40) };
  if (!d.name || !d.organisation || !d.role || !d.country || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return fail(400, 'Please fill in all required fields.');
  if (form.get('consent') !== 'yes') return fail(400, 'Please accept the privacy notice.');

  const token = get('cf-turnstile-response', 4096);
  try {
    const v = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: new URLSearchParams({ secret: TURNSTILE_SECRET, response: token, remoteip: ip }) });
    const r = await v.json();
    if (!r.success) return fail(400, 'Spam check failed. Please try again.');
  } catch { return fail(502, 'Spam check unavailable.'); }

  const from = CONTACT_FROM || 'VERDICT <onboarding@resend.dev>'; // TODO: set CONTACT_FROM to a verified verdictethics.com sender
  const rows = Object.entries(d).map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0"><b>${k}</b></td><td>${esc(v || '-').replace(/\n/g, '<br>')}</td></tr>`).join('');
  try {
    const resend = new Resend(RESEND_API_KEY);
    const { error } = await resend.emails.send({ from, to: CONTACT_TO.split(',').map((s) => s.trim()), replyTo: d.email, subject: `VERDICT ${d.topic || 'demo'} request: ${d.organisation}`, html: `<table>${rows}</table>` });
    if (error) throw new Error(error.message);
    // Auto-reply (best effort)
    await resend.emails.send({ from, to: d.email, subject: 'We received your VERDICT request', html: `<p>Hi ${esc(d.name)},</p><p>Thanks for getting in touch about VERDICT. We'll reply shortly to arrange a time.</p><p>The VERDICT team</p>` }).catch(() => {});
  } catch (e) {
    console.error('[contact] send failed', e);
    return fail(502, 'We could not send your request.');
  }
  return json(200, { ok: true });
};

export const ALL: APIRoute = () => fail(405, 'Method not allowed.');
