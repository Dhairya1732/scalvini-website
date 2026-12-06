interface D1Statement {
  bind(...values: unknown[]): { run(): Promise<unknown> }
}
interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> }
  DB?: { prepare(query: string): D1Statement }
  RESEND_API_KEY?: string
  TURNSTILE_SECRET?: string
  ALLOWED_ORIGINS: string
  ENQUIRY_TO: string
  ENQUIRY_FROM: string
}

type Enquiry = { name: string; phone: string; email: string; product: string; message: string }

const MAX_BODY_BYTES = 10_000

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    if (url.pathname === '/api/enquiry') return handleEnquiry(request, env)
    return env.ASSETS.fetch(request)
  },
}

async function handleEnquiry(request: Request, env: Env): Promise<Response> {
  const origin = request.headers.get('Origin') ?? ''
  const allowed = env.ALLOWED_ORIGINS.split(',').map((o) => o.trim())
  const cors: Record<string, string> = allowed.includes(origin)
    ? { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' }
    : {}

  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: allowed.includes(origin) ? 204 : 403,
      headers: { ...cors, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type' },
    })
  }
  if (request.method !== 'POST') return json({ ok: false, error: 'Method not allowed' }, 405, cors)
  if (origin && !allowed.includes(origin)) return json({ ok: false, error: 'Forbidden' }, 403, cors)

  const raw = await request.text()
  if (raw.length > MAX_BODY_BYTES) return json({ ok: false, error: 'Payload too large' }, 413, cors)

  let body: Record<string, unknown>
  try {
    body = JSON.parse(raw)
  } catch {
    return json({ ok: false, error: 'Invalid JSON' }, 400, cors)
  }

  // Honeypot: bots fill the hidden "company" field; pretend success so they move on.
  if (typeof body.company === 'string' && body.company.trim() !== '') return json({ ok: true }, 200, cors)

  const result = validate(body)
  if ('errors' in result) return json({ ok: false, errors: result.errors }, 422, cors)
  const enquiry = result.data

  // Turnstile: only enforced once TURNSTILE_SECRET is set, so the code can be deployed first.
  if (env.TURNSTILE_SECRET) {
    const token = typeof body.turnstileToken === 'string' ? body.turnstileToken : ''
    const ip = request.headers.get('CF-Connecting-IP') ?? ''
    if (!(await verifyTurnstile(token, env.TURNSTILE_SECRET, ip))) {
      return json({ ok: false, error: 'Verification failed' }, 403, cors)
    }
  }

  if (!env.DB && !env.RESEND_API_KEY) {
    return json({ ok: false, error: 'Enquiry storage is not configured' }, 503, cors)
  }

  try {
    if (env.DB) {
      const country = (request as Request & { cf?: { country?: string } }).cf?.country ?? null
      await env.DB.prepare(
        'INSERT INTO enquiries (name, phone, email, product, message, ip_country) VALUES (?, ?, ?, ?, ?, ?)',
      )
        .bind(enquiry.name, enquiry.phone, enquiry.email, enquiry.product, enquiry.message, country)
        .run()
    }
    if (env.RESEND_API_KEY) await sendEmail(enquiry, env)
  } catch {
    return json({ ok: false, error: 'Could not save enquiry' }, 500, cors)
  }

  return json({ ok: true }, 200, cors)
}

async function verifyTurnstile(token: string, secret: string, ip: string): Promise<boolean> {
  if (!token || token.length > 2048) return false
  const form = new FormData()
  form.append('secret', secret)
  form.append('response', token)
  if (ip) form.append('remoteip', ip)
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form })
    const data = (await res.json()) as { success?: boolean }
    return data.success === true
  } catch {
    return false // fail closed
  }
}

function validate(body: Record<string, unknown>): { data: Enquiry } | { errors: string[] } {
  const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
  const data: Enquiry = {
    name: str(body.name, 120),
    phone: str(body.phone, 30),
    email: str(body.email, 200),
    product: str(body.product, 160),
    message: str(body.message, 2000),
  }
  const errors: string[] = []
  if (data.name.length < 2) errors.push('name')
  const digits = data.phone.replace(/\D/g, '')
  if (!/^[+\d\s()-]+$/.test(data.phone) || digits.length < 8 || digits.length > 15) errors.push('phone')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) errors.push('email')
  if (!data.product) errors.push('product')
  if (data.message.length < 10) errors.push('message')
  return errors.length ? { errors } : { data }
}

async function sendEmail(e: Enquiry, env: Env) {
  const escape = (s: string) =>
    s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
  const rows = Object.entries(e)
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0"><b>${k}</b></td><td>${escape(v)}</td></tr>`)
    .join('')
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.ENQUIRY_FROM,
      to: [env.ENQUIRY_TO],
      reply_to: e.email,
      subject: `New enquiry: ${e.product} — ${e.name}`,
      html: `<table>${rows}</table>`,
    }),
  })
  if (!res.ok) throw new Error(`Email failed: ${res.status}`)
}

function json(data: unknown, status: number, headers: Record<string, string>) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...headers, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  })
}
