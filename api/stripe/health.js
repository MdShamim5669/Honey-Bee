// GET /api/stripe/health -> { available, mode, webhook, reason }
// Lets the checkout UI hide/disable the card option when Stripe isn't configured.
// Format check only (no network call, no secret returned), so it's cheap and safe to expose.
import { sendJson, onlyMethod } from '../_lib/http.js'
import { stripeKeyInfo } from '../_lib/stripe.js'

export default async function handler(req, res) {
  if (!onlyMethod(req, res, 'GET')) return
  const info = stripeKeyInfo()
  sendJson(res, 200, { available: info.valid, mode: info.mode, webhook: Boolean(process.env.STRIPE_WEBHOOK_SECRET), reason: info.valid ? '' : 'Card payments are not configured yet.' })
}
