// POST /api/sslcommerz/init  { items:[{id,size,qty}], customer:{name,email,phone,address,city} }
// -> { url } of the SSLCommerz gateway page (bKash, Nagad, Rocket, cards, net banking). Charged in BDT.
import { readBody, sendJson, siteUrl, onlyMethod } from '../_lib/http.js'
import { priceOrder, cleanCustomer, newTranId, USD_TO_BDT } from '../_lib/pricing.js'
import { sslConfig } from '../_lib/sslcommerz.js'
import { createOrder, safe } from '../_lib/orders.js'

export default async function handler(req, res) {
  if (!onlyMethod(req, res, 'POST')) return
  try {
    const body = await readBody(req)
    const order = priceOrder(body.items)
    const c = cleanCustomer(body.customer)
    if (!c.phone) throw new Error('Phone is required for SSLCommerz')
    const cfg = sslConfig()
    if (!cfg.storeId || !cfg.storePass) return sendJson(res, 503, { error: 'SSLCommerz is not configured' })
    const site = siteUrl(req)
    const tran = newTranId()
    const amountBdt = Math.round(order.total * USD_TO_BDT() * 100) / 100
    const params = new URLSearchParams({
      store_id: cfg.storeId, store_passwd: cfg.storePass,
      total_amount: amountBdt.toFixed(2), currency: 'BDT', tran_id: tran,
      success_url: `${site}/api/sslcommerz/success`,
      fail_url: `${site}/api/sslcommerz/fail`,
      cancel_url: `${site}/api/sslcommerz/cancel`,
      ipn_url: `${site}/api/sslcommerz/ipn`,
      shipping_method: 'Courier', num_of_item: String(order.lines.reduce((s, l) => s + l.qty, 0)),
      product_name: order.lines.map((l) => l.name).join(', ').slice(0, 250),
      product_category: 'Honey', product_profile: 'physical-goods',
      cus_name: c.name, cus_email: c.email, cus_phone: c.phone,
      cus_add1: c.address || 'N/A', cus_city: c.city || 'Dhaka', cus_postcode: '1000', cus_country: 'Bangladesh',
      ship_name: c.name, ship_add1: c.address || 'N/A', ship_city: c.city || 'Dhaka', ship_postcode: '1000', ship_country: 'Bangladesh',
      value_a: amountBdt.toFixed(2), // expected amount, checked again in validatePayment()
      value_b: order.total.toFixed(2), // USD total, for reference
    })
    const r = await fetch(cfg.initUrl, { method: 'POST', body: params })
    const data = await r.json().catch(() => ({}))
    if (data.status !== 'SUCCESS' || !data.GatewayPageURL) {
      return sendJson(res, 502, { error: data.failedreason || 'SSLCommerz session failed' })
    }
    await safe(() => createOrder({ ref: tran, method: 'sslcommerz', order, customer: c, charge: { amount: amountBdt, currency: 'BDT' } }))
    sendJson(res, 200, { url: data.GatewayPageURL, tran_id: tran, amount: amountBdt, currency: 'BDT' })
  } catch (e) {
    sendJson(res, e.status || 400, { error: e.message })
  }
}
