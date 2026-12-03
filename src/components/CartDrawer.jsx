// Slide-in cart drawer: items, qty +/-, remove, subtotal, checkout. Esc / mask click closes.
import { useEffect, useRef, useState } from 'react'
import { X, Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { Jar } from './Decor'
import { getLenis } from '../utils/anim'
import Checkout from './Checkout'

export default function CartDrawer() {
  const { items, subtotal, open, setOpen, setQty, remove } = useCart()
  const closeBtn = useRef(null)
  const [step, setStep] = useState('cart') // 'cart' | 'checkout'
  useEffect(() => { if (!open || !items.length) setStep('cart') }, [open, items.length])

  useEffect(() => {
    const l = getLenis()
    if (open) { l?.stop(); setTimeout(() => closeBtn.current?.focus(), 100) } else l?.start()
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, setOpen])

  return (
    <>
      <div className={`drawer-mask ${open ? 'is-open' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <aside className={`drawer ${open ? 'is-open' : ''}`} role="dialog" aria-modal="true" aria-label="Shopping cart" inert={!open} data-lenis-prevent>
        <header>
          <h2>{step === 'checkout' ? 'Checkout' : 'Your Cart'}</h2>
          <button ref={closeBtn} className="icon-btn" aria-label="Close cart" onClick={() => setOpen(false)}><X size={22} /></button>
        </header>
        {step === 'checkout' && items.length > 0 ? <Checkout onBack={() => setStep('cart')} /> : <>
        {items.length === 0 ? (
          <div className="drawer__empty">
            <ShoppingBag size={44} strokeWidth={1.3} aria-hidden="true" />
            <p>Your cart is waiting for something golden.</p>
            <button className="btn btn--sm" onClick={() => setOpen(false)}>Browse honey</button>
          </div>
        ) : (
          <ul className="drawer__list">
            {items.map((i) => (
              <li key={i.key} className="drawer__item">
                <div className="drawer__thumb"><Jar honey={i.honey} lid={i.lid} style={{ width: 40 }} /></div>
                <div>
                  <b>{i.name}</b>
                  <div style={{ fontSize: '.8rem', opacity: .65 }}>{i.size} · ${i.price.toFixed(2)}</div>
                  <div className="qty">
                    <button aria-label={`Decrease ${i.name}`} onClick={() => setQty(i.key, i.qty - 1)}><Minus size={14} /></button>
                    <span aria-live="polite" style={{ minWidth: 20, textAlign: 'center' }}>{i.qty}</span>
                    <button aria-label={`Increase ${i.name}`} onClick={() => setQty(i.key, i.qty + 1)}><Plus size={14} /></button>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <b>${(i.qty * i.price).toFixed(2)}</b><br />
                  <button className="icon-btn" aria-label={`Remove ${i.name}`} onClick={() => remove(i.key)}><Trash2 size={16} /></button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <footer>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '.4rem' }}>
            <span>Subtotal</span><b>${subtotal.toFixed(2)}</b>
          </div>
          <p style={{ fontSize: '.8rem', opacity: .65, margin: '0 0 1rem' }}>
            {subtotal >= 40 ? 'You qualify for free shipping.' : `Add $${(40 - subtotal).toFixed(2)} more for free shipping.`}
          </p>
          <button className="btn" style={{ width: '100%' }} disabled={!items.length}
            onClick={() => setStep('checkout')}>
            Checkout <ArrowRight size={18} />
          </button>
        </footer>
        </>}
      </aside>
    </>
  )
}
