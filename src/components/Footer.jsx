// Footer: dark brown with honeycomb pattern and drip edge, link columns, mini newsletter,
// bottom bar with payment badges, and a hexagon "back to top" button with a bee that flies up.
import { useEffect, useRef, useState } from 'react'
import { NAV, MEGA } from '../data/content'
import { Drip, Logo, Bee } from './Decor'
import { SocialLinks } from './Social'
import { scrollToTarget, gsap, reducedMotion } from '../utils/anim'

const CARE = ['Shipping & Delivery', 'Returns', 'Track Order', 'Wholesale', 'FAQ']
const PATTERN = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='98' viewBox='0 0 56 98'%3E%3Cpath d='M28 66L0 50V16L28 0l28 16v34L28 66zm0 32L0 82V66l28 16 28-16v16L28 98z' fill='none' stroke='%23F5B301' stroke-opacity='.06' stroke-width='2'/%3E%3C/svg%3E\")"

export default function Footer() {
  const [top, setTop] = useState(false)
  const [sent, setSent] = useState(false)
  const bee = useRef(null)

  useEffect(() => {
    const on = () => setTop(window.scrollY > 800)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const go = (e, id) => { e.preventDefault(); scrollToTarget(`#${id}`) }
  const backToTop = () => {
    if (bee.current && !reducedMotion()) gsap.fromTo(bee.current, { y: 0 }, { y: -90, opacity: 0, duration: 0.7, ease: 'power3.in', onComplete: () => gsap.set(bee.current, { y: 0, opacity: 1 }) })
    scrollToTarget('#home')
  }

  return (
    <footer className="footer" style={{ backgroundImage: PATTERN }}>
      <Drip className="drip" style={{ position: 'absolute', top: 0, left: 0, width: '100%', transform: 'scaleY(-1)' }} />
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <a href="#home" onClick={(e) => go(e, 'home')} style={{ display: 'inline-flex', alignItems: 'center', gap: '.6rem', fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '1.3rem', color: 'var(--wax)' }}>
              <Logo /> HONEY LAB
            </a>
            <p>Pure. Golden. Straight from the Hive. Raw honey from family-run hives, harvested by hand since 1998.</p>
            <SocialLinks />
          </div>
          <nav aria-label="Footer quick links"><h4>Quick Links</h4>
            <ul>{NAV.map((n) => <li key={n}><a href={`#${n.toLowerCase()}`} onClick={(e) => go(e, n.toLowerCase())}>{n}</a></li>)}</ul>
          </nav>
          <div><h4>Products</h4>
            <ul>{MEGA.map((m) => <li key={m.name}><a href="#products" onClick={(e) => go(e, 'products')}>{m.name}</a></li>)}</ul>
          </div>
          <div><h4>Customer Care</h4>
            <ul>{CARE.map((c) => <li key={c}><a href="#contact" onClick={(e) => go(e, 'contact')}>{c}</a></li>)}</ul>
          </div>
          <div className="footer__news"><h4>Newsletter</h4>
            <p>Seasonal harvests and recipes, once a month.</p>
            <form className="mini-form" onSubmit={(e) => { e.preventDefault(); if (e.currentTarget.checkValidity()) { setSent(true); e.currentTarget.reset() } }}>
              <label htmlFor="ft-email" className="sr-only">Email address</label>
              <input id="ft-email" type="email" required placeholder="Email address" autoComplete="email" />
              <button type="submit">Join</button>
            </form>
            <p role="status" style={{ fontSize: '.85rem', color: 'var(--light)', minHeight: '1.4em' }}>{sent ? 'Thank you — welcome to the hive!' : ''}</p>
          </div>
        </div>
        <div className="footer__bar">
          <span>© 2026 HONEY LAB. All rights reserved.</span>
          <span style={{ display: 'flex', gap: '1.2rem' }}><a href="#home" onClick={(e) => e.preventDefault()}>Privacy</a><a href="#home" onClick={(e) => e.preventDefault()}>Terms</a></span>
          <div className="pay" aria-label="Accepted payments">{['VISA', 'MC', 'AMEX', 'PAYPAL', 'APPLE PAY'].map((p) => <span key={p}>{p}</span>)}</div>
        </div>
      </div>
      <button className={`to-top${top ? '' : ' is-hidden'}`} onClick={backToTop} aria-label="Back to top">
        <span ref={bee} style={{ display: 'grid', width: 30 }}><Bee /></span>
      </button>
    </footer>
  )
}
