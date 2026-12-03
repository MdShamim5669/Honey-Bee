// GET /api/orders/list?limit=50  with header  x-admin-key: <ORDERS_ADMIN_KEY>
// Admin-only list of recent orders (full details). Disabled when ORDERS_ADMIN_KEY is not set.
import { sendJson, query, onlyMethod } from '../_lib/http.js'
import { listOrders, ordersBackend } from '../_lib/orders.js'

export default async function handler(req, res) {
  if (!onlyMethod(req, res, 'GET')) return
  const key = process.env.ORDERS_ADMIN_KEY
  if (!key) return sendJson(res, 503, { error: 'ORDERS_ADMIN_KEY is not set' })
  if (req.headers['x-admin-key'] !== key) return sendJson(res, 401, { error: 'Unauthorized' })
  try {
    const limit = Math.min(200, Math.max(1, Number(query(req).limit) || 50))
    sendJson(res, 200, { backend: ordersBackend(), orders: await listOrders(limit) })
  } catch (e) {
    sendJson(res, 500, { error: e.message })
  }
}
