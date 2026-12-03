// POST /api/sslcommerz/ipn  (server-to-server Instant Payment Notification from SSLCommerz)
// Validates the payment with SSLCommerz, then marks the order paid / failed in the orders store.
import { readBody, sendJson } from '../_lib/http.js'
import { validatePayment } from '../_lib/sslcommerz.js'
import { setOrderStatus, safe } from '../_lib/orders.js'

export default async function handler(req, res) {
  try {
    const body = await readBody(req)
    const tran = String(body.tran_id || '')
    const v = await validatePayment(body.val_id)
    // Only trust the tran_id that SSLCommerz's validation API returns.
    const ref = v.data?.tran_id || tran
    let order = null
    if (v.ok) order = await safe(() => setOrderStatus(ref, 'paid', { val_id: body.val_id, bank_tran_id: v.data.bank_tran_id, card_type: v.data.card_type, amount: v.data.currency_amount ?? v.data.amount, currency: 'BDT' }))
    else if (tran && ['FAILED', 'CANCELLED'].includes(String(body.status))) order = await safe(() => setOrderStatus(tran, String(body.status).toLowerCase() === 'failed' ? 'failed' : 'cancelled', { reason: body.error || body.status }))
    console.log('[sslcommerz ipn]', ref, v.ok ? 'VALID' : v.reason, order ? `order=${order.status}` : 'order not found')
    sendJson(res, 200, { received: true, valid: v.ok, order: order?.status || null })
  } catch (e) {
    sendJson(res, 400, { error: e.message })
  }
}
