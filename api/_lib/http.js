// Tiny HTTP helpers shared by all /api functions. Plain Node req/res so the same handlers
// run on Vercel serverless AND inside the Vite dev middleware (vite.config.js).
export async function readBody(req) {
  if (req.body !== undefined && req.body !== null && req.body !== '') {
    if (typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return req.body
    return parse(String(req.body), req.headers['content-type'])
  }
  const chunks = []
  for await (const c of req) chunks.push(c)
  return parse(Buffer.concat(chunks).toString('utf8'), req.headers['content-type'])
}

function parse(raw, type = '') {
  if (!raw) return {}
  if (type.includes('application/json')) { try { return JSON.parse(raw) } catch { return {} } }
  return Object.fromEntries(new URLSearchParams(raw))
}

export function sendJson(res, status, data) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(data))
}

export function redirect(res, location) {
  res.statusCode = 303
  res.setHeader('Location', location)
  res.end()
}

// Public site origin, used to build success/cancel URLs for the payment gateways.
export function siteUrl(req) {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, '')
  const proto = (req.headers['x-forwarded-proto'] || 'http').split(',')[0]
  const host = req.headers['x-forwarded-host'] || req.headers.host
  return `${proto}://${host}`
}

export function query(req) {
  return Object.fromEntries(new URL(req.url, 'http://x').searchParams)
}

export function onlyMethod(req, res, method) {
  if (req.method === method) return true
  res.setHeader('Allow', method)
  sendJson(res, 405, { error: `Use ${method}` })
  return false
}
