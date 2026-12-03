// SSLCommerz v4 helpers. Docs: https://developer.sslcommerz.com/doc/v4/
// Without env vars it falls back to the PUBLIC sandbox store (testbox / qwerty) so the flow can be tested.
export function sslConfig() {
  const live = String(process.env.SSLCZ_IS_LIVE || 'false') === 'true'
  const base = live ? 'https://securepay.sslcommerz.com' : 'https://sandbox.sslcommerz.com'
  return {
    live,
    storeId: process.env.SSLCZ_STORE_ID || (live ? '' : 'testbox'),
    storePass: process.env.SSLCZ_STORE_PASSWORD || (live ? '' : 'qwerty'),
    initUrl: `${base}/gwprocess/v4/api.php`,
    validateUrl: `${base}/validator/api/validationserverAPI.php`,
  }
}

// Validate a payment with SSLCommerz's server (never trust the browser POST alone).
export async function validatePayment(valId) {
  const c = sslConfig()
  if (!valId) return { ok: false, reason: 'missing val_id' }
  const u = new URL(c.validateUrl)
  u.search = new URLSearchParams({ val_id: valId, store_id: c.storeId, store_passwd: c.storePass, format: 'json' })
  const r = await fetch(u)
  const v = await r.json().catch(() => ({}))
  const statusOk = v.status === 'VALID' || v.status === 'VALIDATED'
  // value_a was set by OUR server at init time to the expected BDT total.
  const expected = Number(v.value_a)
  const amountOk = Number.isFinite(expected) && Number(v.currency_amount ?? v.amount) + 0.01 >= expected
  const currencyOk = (v.currency_type || v.currency) === 'BDT'
  return { ok: statusOk && amountOk && currencyOk, data: v, reason: !statusOk ? `status ${v.status}` : !amountOk ? 'amount mismatch' : !currencyOk ? 'currency mismatch' : '' }
}
