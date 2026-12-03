// Server-side order pricing. NEVER trust prices sent by the browser: we only accept
// product id + size + qty and recompute everything from src/data/content.js.
import { PRODUCTS, SIZES } from '../../src/data/content.js'

export const FREE_SHIPPING_FROM = 40 // USD, same rule as the cart drawer
export const SHIPPING_FEE = 5 // USD below the free-shipping threshold
export const USD_TO_BDT = () => Number(process.env.USD_TO_BDT || 120)

export function priceOrder(rawItems) {
  if (!Array.isArray(rawItems) || !rawItems.length) throw new Error('Cart is empty')
  if (rawItems.length > 50) throw new Error('Too many items')
  const lines = rawItems.map((it) => {
    const p = PRODUCTS.find((x) => x.id === it?.id)
    const mult = SIZES[it?.size]
    const qty = Math.floor(Number(it?.qty))
    if (!p || !mult) throw new Error('Unknown product or size')
    if (!(qty >= 1 && qty <= 99)) throw new Error('Invalid quantity')
    const unit = Math.round(p.price * mult) // same formula as Products.jsx
    return { id: p.id, name: `${p.name} (${it.size})`, size: it.size, qty, unit, total: unit * qty }
  })
  const subtotal = lines.reduce((s, l) => s + l.total, 0)
  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE
  return { lines, subtotal, shipping, total: subtotal + shipping, currency: 'USD' }
}

export function cleanCustomer(c = {}) {
  const s = (v, n = 120) => String(v ?? '').trim().slice(0, n)
  const out = { name: s(c.name), email: s(c.email), phone: s(c.phone, 30), address: s(c.address, 200), city: s(c.city, 60) }
  if (!out.name) throw new Error('Name is required')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(out.email)) throw new Error('Valid email is required')
  return out
}

export function newTranId() {
  return `HL${Date.now()}${Math.random().toString(36).slice(2, 8).toUpperCase()}`
}
