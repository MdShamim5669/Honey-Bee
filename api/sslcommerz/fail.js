// POST /api/sslcommerz/fail -> back to the site with ?payment=fail
import { readBody, redirect, siteUrl } from '../_lib/http.js'

export default async function handler(req, res) {
  const body = await readBody(req).catch(() => ({}))
  redirect(res, `${siteUrl(req)}/?payment=fail&method=sslcommerz&tran=${encodeURIComponent(body.tran_id || '')}`)
}
