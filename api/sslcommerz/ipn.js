// POST /api/sslcommerz/ipn  (server-to-server Instant Payment Notification from SSLCommerz)
// Validates the payment. TODO(agent): when an orders database exists, mark the order paid here.
import { readBody, sendJson } from '../_lib/http.js'
import { validatePayment } from '../_lib/sslcommerz.js'

export default async function handler(req, res) {
  try {
    const body = await readBody(req)
    const v = await validatePayment(body.val_id)
    console.log('[sslcommerz ipn]', body.tran_id, v.ok ? 'VALID' : v.reason)
    sendJson(res, 200, { received: true, valid: v.ok })
  } catch (e) {
    sendJson(res, 400, { error: e.message })
  }
}
