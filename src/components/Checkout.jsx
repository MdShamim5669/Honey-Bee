// Checkout step inside the cart drawer: customer details + payment method (Stripe or SSLCommerz).
// Prices are recomputed on the server (/api/*); we only send product id, size and qty.
import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, CreditCard, Smartphone, Loader2, Lock } from 'lucide-react'
import { useCart } from '../context/CartContext'

const FREE_FROM = 40, SHIP = 5, BDT = 120 // display only; server is the source of truth

const ENDPOINT = { stripe: '/api/stripe/create-checkout-session', sslcommerz: '/api/sslcommerz/init' }

export default function Checkout({ onBack }) {
  const { items, subtotal } = useCart()
  const [method, setMethod] = useState('sslcommerz')
  const [f, setF] = useState(() => {
    try { return JSON.parse(localStorage.getItem('honeylab-customer')) || {} } catch { return {} }
  })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  // null = checking, true/false = Stripe configured on the server (GET /api/stripe/health)
  const [stripeOk, setStripeOk] = useState(null)
  useEffect(() => {
    let alive = true
    fetch('/api/stripe/health').then((r) => (r.ok ? r.json() : { available: false }))
      .then((d) => alive && setStripeOk(Boolean(d.available))).catch(() => alive && setStripeOk(false))
    return () => { alive = false }
  }, [])
  useEffect(() => { if (stripeOk === false && method === 'stripe') setMethod('sslcommerz') }, [stripeOk, method])
  const shipping = subtotal >= FREE_FROM ? 0 : SHIP
  const total = subtotal + shipping
  const change = (e) => setF((v) => ({ ...v, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (!f.name?.trim()) return setError('Please enter your name.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email || '')) return setError('Please enter a valid email.')
    if (method === 'sslcommerz' && !/^\+?[0-9\s-]{8,}$/.test(f.phone || '')) return setError('Please enter a valid phone number.')
    setBusy(true)
    try {
      localStorage.setItem('honeylab-customer', JSON.stringify(f))
      const r = await fetch(ENDPOINT[method], {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: items.map(({ id, size, qty }) => ({ id, size, qty })), customer: f }),
      })
      const data = await r.json().catch(() => ({}))
      if (!r.ok || !data.url) throw new Error(data.error || 'Payment could not be started. Please try again.')
      window.location.assign(data.url) // hosted payment page (Stripe Checkout / SSLCommerz gateway)
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  const input = (name, label, type = 'text', auto) => (
    <label className="co-field">
      <span>{label}</span>
      <input name={name} type={type} autoComplete={auto} value={f[name] || ''} onChange={change} disabled={busy} />
    </label>
  )

  return (
    <form className="checkout" onSubmit={submit} noValidate>
      <div className="checkout__body">
        <button type="button" className="checkout__back" onClick={onBack} disabled={busy}><ArrowLeft size={16} /> Back to cart</button>
        <fieldset>
          <legend>Your details</legend>
          {input('name', 'Full name', 'text', 'name')}
          {input('email', 'Email', 'email', 'email')}
          {input('phone', 'Phone', 'tel', 'tel')}
          {input('address', 'Delivery address', 'text', 'street-address')}
          {input('city', 'City', 'text', 'address-level2')}
        </fieldset>
        <fieldset>
          <legend>Payment method</legend>
          <label className={`co-method ${method === 'sslcommerz' ? 'is-active' : ''}`}>
            <input type="radio" name="method" value="sslcommerz" checked={method === 'sslcommerz'} onChange={() => setMethod('sslcommerz')} />
            <Smartphone size={20} aria-hidden="true" />
            <span><b>SSLCommerz</b><small>bKash, Nagad, Rocket, local cards · pay in BDT</small></span>
          </label>
          <label className={`co-method ${method === 'stripe' ? 'is-active' : ''} ${stripeOk === false ? 'is-disabled' : ''}`} aria-disabled={stripeOk === false}>
            <input type="radio" name="method" value="stripe" checked={method === 'stripe'} disabled={stripeOk === false} onChange={() => setMethod('stripe')} />
            <CreditCard size={20} aria-hidden="true" />
            <span><b>Card (Stripe)</b><small>{stripeOk === false ? 'Temporarily unavailable · please use SSLCommerz' : 'Visa, Mastercard, Amex · pay in USD'}</small></span>
          </label>
        </fieldset>
      </div>
      <footer>
        <div className="co-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
        <div className="co-row"><span>Shipping</span><span>{shipping ? `$${shipping.toFixed(2)}` : 'Free'}</span></div>
        <div className="co-row co-row--total"><span>Total</span><b>${total.toFixed(2)}{method === 'sslcommerz' && <small> ≈ BDT {(total * BDT).toLocaleString()}</small>}</b></div>
        {error && <p className="co-error" role="alert">{error}</p>}
        <button className="btn" style={{ width: '100%' }} disabled={busy}>
          {busy ? <><Loader2 size={18} className="spin" /> Redirecting…</> : <>Pay securely <ArrowRight size={18} /></>}
        </button>
        <p className="co-note"><Lock size={12} aria-hidden="true" /> You'll finish payment on the secure {method === 'stripe' ? 'Stripe' : 'SSLCommerz'} page.</p>
      </footer>
    </form>
  )
}
