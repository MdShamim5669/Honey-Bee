// GET /api/stripe/verify?session_id=cs_...  -> { paid, amount, currency, email }
// Called by the site after Stripe redirects back, so "success" is confirmed server-side.
import { sendJson, query } from '../_lib/http.js'
import { stripe } from '../_lib/stripe.js'
import { setOrderStatus, safe } from '../_lib/orders.js'

export default async function handler(req, res) {
  try {
    const id = query(req).session_id || ''
    if (!/^cs_[A-Za-z0-9_]+$/.test(id)) return sendJson(res, 400, { error: 'Invalid session_id' })
    const s = await stripe(`checkout/sessions/${id}`)
    if (s.payment_status === 'paid' && s.client_reference_id) await safe(() => setOrderStatus(s.client_reference_id, 'paid', { stripe_session: s.id, payment_intent: s.payment_intent, amount: (s.amount_total || 0) / 100, currency: s.currency }))
    sendJson(res, 200, { paid: s.payment_status === 'paid', amount: (s.amount_total || 0) / 100, currency: s.currency, email: s.customer_details?.email || s.customer_email || '', ref: s.client_reference_id })
  } catch (e) {
    sendJson(res, e.status || 400, { error: e.message })
  }
}
