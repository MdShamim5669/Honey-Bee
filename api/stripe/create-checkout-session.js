// POST /api/stripe/create-checkout-session  { items:[{id,size,qty}], customer:{name,email,...} }
// -> { url } of a Stripe-hosted Checkout page (card data never touches our site).
import { readBody, sendJson, siteUrl, onlyMethod } from '../_lib/http.js'
import { priceOrder, cleanCustomer, newTranId } from '../_lib/pricing.js'
import { stripe } from '../_lib/stripe.js'
import { createOrder, safe } from '../_lib/orders.js'

export default async function handler(req, res) {
  if (!onlyMethod(req, res, 'POST')) return
  try {
    const body = await readBody(req)
    const order = priceOrder(body.items)
    const customer = cleanCustomer(body.customer)
    const site = siteUrl(req)
    const ref = newTranId()
    const line_items = order.lines.map((l) => ({
      quantity: l.qty,
      price_data: { currency: 'usd', unit_amount: l.unit * 100, product_data: { name: l.name } },
    }))
    if (order.shipping) line_items.push({ quantity: 1, price_data: { currency: 'usd', unit_amount: order.shipping * 100, product_data: { name: 'Shipping' } } })
    const session = await stripe('checkout/sessions', {
      method: 'POST',
      body: {
        mode: 'payment',
        line_items,
        customer_email: customer.email,
        client_reference_id: ref,
        metadata: { ref, name: customer.name, phone: customer.phone, address: `${customer.address}, ${customer.city}`.slice(0, 450) },
        success_url: `${site}/?payment=success&method=stripe&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${site}/?payment=cancel&method=stripe`,
      },
    })
    await safe(() => createOrder({ ref, method: 'stripe', order, customer, charge: { amount: order.total, currency: 'USD', stripe_session: session.id } }))
    sendJson(res, 200, { url: session.url, id: session.id, total: order.total })
  } catch (e) {
    sendJson(res, e.status || 400, { error: e.message })
  }
}
