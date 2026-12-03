// Orders store used by the payment endpoints (create "pending" at checkout, mark "paid" after
// the gateway confirms). Backends, picked automatically from env vars:
//   1) Upstash Redis / Vercel KV REST API  (UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN,
//      or KV_REST_API_URL + KV_REST_API_TOKEN). Recommended for production on Vercel.
//   2) Local JSON file fallback (ORDERS_FILE, default .data/orders.json; /tmp on Vercel).
//      Fine for `npm run dev`; on Vercel /tmp is NOT persistent, so set up (1) for real orders.
import fs from 'node:fs'
import path from 'node:path'

const KEY = (ref) => `order:${ref}`
const INDEX = 'orders:index'

function redisCfg() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN
  return url && token ? { url: url.replace(/\/$/, ''), token } : null
}

async function redis(cmd) {
  const c = redisCfg()
  const r = await fetch(c.url, { method: 'POST', headers: { Authorization: `Bearer ${c.token}`, 'Content-Type': 'application/json' }, body: JSON.stringify(cmd) })
  const data = await r.json().catch(() => ({}))
  if (!r.ok || data.error) throw new Error(`Orders DB error: ${data.error || r.status}`)
  return data.result
}

function filePath() {
  if (process.env.ORDERS_FILE) return process.env.ORDERS_FILE
  return process.env.VERCEL ? '/tmp/honeylab-orders.json' : path.resolve('.data/orders.json')
}
function readFile() { try { return JSON.parse(fs.readFileSync(filePath(), 'utf8')) } catch { return {} } }
function writeFile(all) {
  const f = filePath()
  fs.mkdirSync(path.dirname(f), { recursive: true })
  fs.writeFileSync(`${f}.tmp`, JSON.stringify(all, null, 2))
  fs.renameSync(`${f}.tmp`, f)
}

export function ordersBackend() { return redisCfg() ? 'redis' : 'file' }

export async function getOrder(ref) {
  if (!ref) return null
  if (redisCfg()) { const v = await redis(['GET', KEY(ref)]); return v ? JSON.parse(v) : null }
  return readFile()[ref] || null
}

async function putOrder(o) {
  if (redisCfg()) {
    await redis(['SET', KEY(o.ref), JSON.stringify(o)])
    await redis(['ZADD', INDEX, String(Date.parse(o.createdAt)), o.ref])
    return o
  }
  const all = readFile(); all[o.ref] = o; writeFile(all); return o
}

// order = priceOrder() result, customer = cleanCustomer() result
export async function createOrder({ ref, method, order, customer, charge }) {
  const now = new Date().toISOString()
  return putOrder({ ref, method, status: 'pending', items: order.lines, subtotal: order.subtotal, shipping: order.shipping, total: order.total, currency: order.currency, charge, customer, createdAt: now, updatedAt: now })
}

// Idempotent: a paid order stays paid; extra gateway info is merged in.
export async function setOrderStatus(ref, status, info = {}) {
  const o = await getOrder(ref)
  if (!o) return null
  if (o.status === 'paid' && status !== 'paid') return o
  const now = new Date().toISOString()
  return putOrder({ ...o, status, payment: { ...(o.payment || {}), ...info }, updatedAt: now, ...(status === 'paid' && !o.paidAt ? { paidAt: now } : {}) })
}

export async function listOrders(limit = 50) {
  if (redisCfg()) {
    const refs = await redis(['ZRANGE', INDEX, '0', String(limit - 1), 'REV'])
    const out = []
    for (const r of refs || []) { const o = await getOrder(r); if (o) out.push(o) }
    return out
  }
  return Object.values(readFile()).sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, limit)
}

// Never let a broken DB block a customer's payment: log and continue.
export async function safe(fn) {
  try { return await fn() } catch (e) { console.error('[orders]', e.message); return null }
}
