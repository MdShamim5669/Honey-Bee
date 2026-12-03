// Local test for Stripe helpers + health/webhook handlers (no network, no real keys).
import crypto from 'node:crypto'
import { Readable } from 'node:stream'
import { stripeKeyInfo, verifyStripeSignature } from '../../api/_lib/stripe.js'
const assert = (c, m) => { if (!c) { console.error('FAIL', m); process.exit(1) } console.log('ok', m) }
assert(!stripeKeyInfo('').valid, 'empty key invalid')
assert(stripeKeyInfo('pk_test_abcdefghijkl').reason.includes('publishable'), 'pk_ rejected')
assert(stripeKeyInfo('sk_test_abcdefghijkl').mode === 'test', 'sk_test ok')
assert(stripeKeyInfo('sk_live_abcdefghijkl').mode === 'live', 'sk_live ok')
assert(!stripeKeyInfo('hello').valid, 'garbage invalid')
const secret = 'whsec_local_test', body = JSON.stringify({ type: 'checkout.session.completed', data: { object: { id: 'cs_test_1', client_reference_id: 'HL-TEST', payment_status: 'paid', amount_total: 1200, currency: 'usd' } } })
const t = Math.floor(Date.now() / 1000), sig = crypto.createHmac('sha256', secret).update(`${t}.${body}`).digest('hex')
assert(verifyStripeSignature(body, `t=${t},v1=${sig}`, secret).ok, 'valid signature')
assert(!verifyStripeSignature(body + ' ', `t=${t},v1=${sig}`, secret).ok, 'tampered body rejected')
assert(!verifyStripeSignature(body, `t=${t - 1000},v1=${sig}`, secret).ok, 'old timestamp rejected')
function mock(method, headers, raw) { const r = Readable.from(raw ? [Buffer.from(raw)] : []); Object.assign(r, { method, headers, url: '/' }); return r }
function resp() { return { statusCode: 0, h: {}, setHeader(k, v) { this.h[k] = v }, end(b) { this.body = JSON.parse(b || '{}') } } }
process.env.STRIPE_SECRET_KEY = ''; let res = resp()
await (await import('../../api/stripe/health.js')).default(mock('GET', {}), res)
assert(res.body.available === false, 'health: unavailable without key')
process.env.STRIPE_SECRET_KEY = 'sk_test_abcdefghijkl'; res = resp()
await (await import('../../api/stripe/health.js')).default(mock('GET', {}), res)
assert(res.body.available === true && res.body.mode === 'test' && !JSON.stringify(res.body).includes('sk_'), 'health: available, no key leaked')
process.env.STRIPE_WEBHOOK_SECRET = secret
const wh = (await import('../../api/stripe/webhook.js')).default
res = resp(); await wh(mock('POST', { 'stripe-signature': `t=${t},v1=${sig}` }, body), res)
assert(res.statusCode === 200 && res.body.handled, 'webhook: signed event accepted')
res = resp(); await wh(mock('POST', { 'stripe-signature': `t=${t},v1=deadbeef` }, body), res)
assert(res.statusCode === 400, 'webhook: bad signature rejected')
console.log('ALL STRIPE CHECKS PASSED')
