// POST /api/sslcommerz/cancel -> back to the site with ?payment=cancel
import { readBody, redirect, siteUrl } from '../_lib/http.js'

export default async function handler(req, res) {
  const body = await readBody(req).catch(() => ({}))
  redirect(res, `${siteUrl(req)}/?payment=cancel&method=sslcommerz&tran=${encodeURIComponent(body.tran_id || '')}`)
}
