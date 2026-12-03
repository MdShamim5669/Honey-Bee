// POST /api/stripe/webhook — Stripe calls this after payment (more reliable than the redirect,
// e.g. if the customer closes the tab). Signature is verified with STRIPE_WEBHOOK_SECRET.
// Stripe Dashboard → Developers → Webhooks → endpoint https://<site>/api/stripe/webhook,
// events: checkout.session.completed, checkout.session.async_payment_succeeded,
//         checkout.session.async_payment_failed, checkout.session.expired
import { sendJson, onlyMethod } from '../_lib/http.js'
import { verifyStripeSignature } from '../_lib/stripe.js'
import { setOrderStatus, safe } from '../_lib/orders.js'

// Vercel: keep the raw body (signature is computed over the exact bytes).
export const config = { api: { bodyParser: false } }

async function rawBody(req) {
  if (typeof req.body === 'string') return req.body
  if (Buffer.isBuffer(req.body)) return req.body.toString('utf8')
  const chunks = []
  for await (const c of req) chunks.push(c)
  return Buffer.concat(chunks).toString('utf8')
}

const STATUS = {
  'checkout.session.completed': (s) => (s.payment_status === 'paid' ? 'paid' : null),
  'checkout.session.async_payment_succeeded': () => 'paid',
  'checkout.session.async_payment_failed': () => 'failed',
  'checkout.session.expired': () => 'cancelled',
}

export default async function handler(req, res) {
  if (!onlyMethod(req, res, 'POST')) return
  const raw = await rawBody(req)
  const check = verifyStripeSignature(raw, req.headers['stripe-signature'], process.env.STRIPE_WEBHOOK_SECRET)
  if (!check.ok) return sendJson(res, check.reason.includes('not set') ? 503 : 400, { error: check.reason })
  let event
  try { event = JSON.parse(raw) } catch { return sendJson(res, 400, { error: 'Invalid JSON' }) }
  const s = event?.data?.object || {}
  const status = STATUS[event.type]?.(s)
  if (status && s.client_reference_id) {
    await safe(() => setOrderStatus(s.client_reference_id, status, { stripe_session: s.id, payment_intent: s.payment_intent, amount: (s.amount_total || 0) / 100, currency: s.currency, via: 'webhook' }))
  }
  sendJson(res, 200, { received: true, type: event.type, handled: Boolean(status) })
}
