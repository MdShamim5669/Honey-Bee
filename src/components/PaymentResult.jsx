// Reads ?payment=success|fail|cancel after the gateway redirects back, confirms Stripe
// payments server-side, clears the cart on success, and shows a dismissible banner.
import { useEffect, useState } from 'react'
import { CheckCircle2, XCircle, X } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function PaymentResult() {
  const { clear } = useCart()
  const [state, setState] = useState(null) // { kind: 'success'|'fail'|'cancel'|'checking', text }

  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const payment = q.get('payment')
    if (!payment) return
    const method = q.get('method') === 'stripe' ? 'Stripe' : 'SSLCommerz'
    const cleanUrl = () => window.history.replaceState(null, '', window.location.pathname + window.location.hash)
    const ok = (text) => { clear(); setState({ kind: 'success', text }) }

    if (payment === 'success' && method === 'Stripe') {
      setState({ kind: 'checking', text: 'Confirming your payment…' })
      fetch(`/api/stripe/verify?session_id=${encodeURIComponent(q.get('session_id') || '')}`)
        .then((r) => r.json())
        .then((d) => (d.paid ? ok(`Payment of $${Number(d.amount).toFixed(2)} received. A receipt is on its way to ${d.email}.`)
          : setState({ kind: 'fail', text: d.error || 'We could not confirm this payment.' })))
        .catch(() => setState({ kind: 'fail', text: 'We could not confirm this payment.' }))
        .finally(cleanUrl)
      return
    }
    if (payment === 'success') ok(`Payment of BDT ${q.get('amount') || ''} received via SSLCommerz. Order ref ${q.get('tran') || ''}.`)
    else if (payment === 'cancel') setState({ kind: 'cancel', text: `${method} payment was cancelled. Your cart is still saved.` })
    else setState({ kind: 'fail', text: `${method} payment failed${q.get('reason') ? ` (${q.get('reason')})` : ''}. Your cart is still saved.` })
    cleanUrl()
  }, [clear])

  if (!state) return null
  const good = state.kind === 'success' || state.kind === 'checking'
  return (
    <div className={`pay-banner pay-banner--${state.kind}`} role="status" aria-live="polite">
      {good ? <CheckCircle2 size={22} aria-hidden="true" /> : <XCircle size={22} aria-hidden="true" />}
      <div><b>{state.kind === 'success' ? 'Thank you for your order!' : state.kind === 'checking' ? 'One moment' : state.kind === 'cancel' ? 'Payment cancelled' : 'Payment failed'}</b><p>{state.text}</p></div>
      <button className="icon-btn" aria-label="Dismiss" onClick={() => setState(null)}><X size={18} /></button>
    </div>
  )
}
