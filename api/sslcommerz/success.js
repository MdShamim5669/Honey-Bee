// POST /api/sslcommerz/success  (SSLCommerz posts the customer's browser here after payment)
// Validates with the SSLCommerz validation API, then redirects back to the site with the result.
import { readBody, redirect, siteUrl } from '../_lib/http.js'
import { validatePayment } from '../_lib/sslcommerz.js'
import { setOrderStatus, safe } from '../_lib/orders.js'

export default async function handler(req, res) {
  const site = siteUrl(req)
  try {
    const body = await readBody(req)
    const v = await validatePayment(body.val_id)
    const q = new URLSearchParams({ method: 'sslcommerz', tran: String(body.tran_id || '') })
    if (v.ok) await safe(() => setOrderStatus(v.data.tran_id || String(body.tran_id || ''), 'paid', { val_id: body.val_id, bank_tran_id: v.data.bank_tran_id, card_type: v.data.card_type, amount: v.data.currency_amount ?? v.data.amount, currency: 'BDT' }))
    if (v.ok) { q.set('payment', 'success'); q.set('amount', String(v.data.currency_amount || v.data.amount)); q.set('currency', 'BDT') }
    else { q.set('payment', 'fail'); q.set('reason', v.reason || 'validation failed') }
    redirect(res, `${site}/?${q}`)
  } catch (e) {
    redirect(res, `${site}/?payment=fail&method=sslcommerz&reason=${encodeURIComponent(e.message)}`)
  }
}
