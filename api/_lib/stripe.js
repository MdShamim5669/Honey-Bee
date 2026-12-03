// Minimal Stripe REST client (no SDK dependency). Docs: https://docs.stripe.com/api/checkout/sessions
import crypto from 'node:crypto'

const API = () => (process.env.STRIPE_API_BASE || 'https://api.stripe.com').replace(/\/$/, '')

// Accept only real Stripe secret/restricted key shapes, so a typo (or a publishable pk_ key)
// fails fast with a clear message instead of a confusing 401 from Stripe.
const KEY_RE = /^(sk|rk)_(test|live)_[A-Za-z0-9]{10,}$/

// -> { configured, valid, mode: 'test'|'live'|null, reason } — never returns the key itself.
export function stripeKeyInfo(key = process.env.STRIPE_SECRET_KEY) {
  const k = (key || '').trim()
  if (!k) return { configured: false, valid: false, mode: null, reason: 'STRIPE_SECRET_KEY is not set' }
  if (k.startsWith('pk_')) return { configured: true, valid: false, mode: null, reason: 'STRIPE_SECRET_KEY is a publishable key (pk_...); use the secret key (sk_...)' }
  const m = KEY_RE.exec(k)
  if (!m) return { configured: true, valid: false, mode: null, reason: 'STRIPE_SECRET_KEY has an unexpected format (expected sk_test_... or sk_live_...)' }
  return { configured: true, valid: true, mode: m[2], reason: '' }
}

// Flatten nested objects into Stripe's form encoding: line_items[0][price_data][currency]=usd
function form(obj, prefix = '', out = new URLSearchParams()) {
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue
    const key = prefix ? `${prefix}[${k}]` : k
    if (typeof v === 'object') form(v, key, out)
    else out.append(key, String(v))
  }
  return out
}

export async function stripe(path, { method = 'GET', body } = {}) {
  const info = stripeKeyInfo()
  if (!info.valid) { const e = new Error(`Card payments are unavailable: ${info.reason}`); e.status = 503; throw e }
  let r
  try {
    r = await fetch(`${API()}/v1/${path}`, {
      method,
      headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY.trim()}`, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body ? form(body).toString() : undefined,
      signal: AbortSignal.timeout(15000),
    })
  } catch {
    const e = new Error('Could not reach Stripe. Please try again in a moment.'); e.status = 502; throw e
  }
  const data = await r.json().catch(() => ({}))
  if (!r.ok) {
    const e = new Error(r.status === 401 ? 'Stripe rejected the API key (check STRIPE_SECRET_KEY)' : (data?.error?.message || `Stripe error ${r.status}`))
    e.status = r.status === 401 ? 503 : 502; throw e
  }
  return data
}

// Verify a Stripe-Signature header ("t=...,v1=...") against the RAW request body.
// Docs: https://docs.stripe.com/webhooks#verify-manually  — tolerance 5 minutes (replay guard).
export function verifyStripeSignature(rawBody, header, secret, toleranceSec = 300, now = Date.now()) {
  if (!secret) return { ok: false, reason: 'STRIPE_WEBHOOK_SECRET is not set' }
  const parts = String(header || '').split(',').map((p) => p.trim().split('='))
  const t = Number(parts.find(([k]) => k === 't')?.[1])
  const sigs = parts.filter(([k]) => k === 'v1').map(([, v]) => v || '')
  if (!t || !sigs.length) return { ok: false, reason: 'Malformed Stripe-Signature header' }
  if (Math.abs(now / 1000 - t) > toleranceSec) return { ok: false, reason: 'Signature timestamp outside tolerance' }
  const expected = crypto.createHmac('sha256', secret).update(`${t}.${rawBody}`).digest('hex')
  const exp = Buffer.from(expected)
  const ok = sigs.some((s) => s.length === expected.length && crypto.timingSafeEqual(Buffer.from(s), exp))
  return ok ? { ok: true } : { ok: false, reason: 'Signature mismatch' }
}
