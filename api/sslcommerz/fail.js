// POST /api/sslcommerz/fail -> back to the site with ?payment=fail
import { readBody, redirect, siteUrl } from '../_lib/http.js'
import { setOrderStatus, safe } from '../_lib/orders.js'

export default async function handler(req, res) {
  const body = await readBody(req).catch(() => ({}))
  if (body.tran_id) await safe(() => setOrderStatus(String(body.tran_id), 'failed', { reason: body.error || 'failed' }))
  redirect(res, `${siteUrl(req)}/?payment=fail&method=sslcommerz&tran=${encodeURIComponent(body.tran_id || '')}`)
}
