// Minimal Stripe REST client (no SDK dependency). Docs: https://docs.stripe.com/api/checkout/sessions
const API = () => (process.env.STRIPE_API_BASE || 'https://api.stripe.com').replace(/\/$/, '')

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
  const key = process.env.STRIPE_SECRET_KEY
  if (!key) { const e = new Error('Stripe is not configured (STRIPE_SECRET_KEY missing)'); e.status = 503; throw e }
  const r = await fetch(`${API()}/v1/${path}`, {
    method,
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body ? form(body).toString() : undefined,
  })
  const data = await r.json().catch(() => ({}))
  if (!r.ok) { const e = new Error(data?.error?.message || `Stripe error ${r.status}`); e.status = 502; throw e }
  return data
}
