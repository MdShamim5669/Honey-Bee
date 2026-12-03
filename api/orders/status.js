// GET /api/orders/status?ref=HL...  -> { ref, status, total, currency, createdAt, paidAt }
// Public, minimal info only (no customer details). Refs are long random ids.
import { sendJson, query, onlyMethod } from '../_lib/http.js'
import { getOrder } from '../_lib/orders.js'

export default async function handler(req, res) {
  if (!onlyMethod(req, res, 'GET')) return
  try {
    const ref = String(query(req).ref || '')
    if (!/^HL[0-9A-Z]{10,40}$/.test(ref)) return sendJson(res, 400, { error: 'Invalid ref' })
    const o = await getOrder(ref)
    if (!o) return sendJson(res, 404, { error: 'Order not found' })
    sendJson(res, 200, { ref: o.ref, method: o.method, status: o.status, total: o.total, currency: o.currency, createdAt: o.createdAt, paidAt: o.paidAt || null })
  } catch (e) {
    sendJson(res, 500, { error: e.message })
  }
}
