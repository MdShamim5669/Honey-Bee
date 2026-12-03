// POST /api/sslcommerz/cancel -> back to the site with ?payment=cancel
import { readBody, redirect, siteUrl } from '../_lib/http.js'
import { setOrderStatus, safe } from '../_lib/orders.js'

export default async function handler(req, res) {
  const body = await readBody(req).catch(() => ({}))
  if (body.tran_id) await safe(() => setOrderStatus(String(body.tran_id), 'cancelled', { reason: body.error || 'cancelled' }))
  redirect(res, `${siteUrl(req)}/?payment=cancel&method=sslcommerz&tran=${encodeURIComponent(body.tran_id || '')}`)
}
