// Sticky navbar: progress bar, frosted-on-scroll, hide on scroll down, active-section indicator,
// Products mega-dropdown, search popover, cart badge and a full-screen mobile menu.
import { useEffect, useRef, useState } from 'react'
import { Search, ShoppingBag, Menu, X, ChevronDown } from 'lucide-react'
import { NAV, MEGA } from '../data/content'
import { Logo } from './Decor'
import { useCart } from '../context/CartContext'
import { scrollToTarget, getLenis } from '../utils/anim'

const idOf = (n) => '#' + n.toLowerCase()

export default function Navbar() {
  const { count, setOpen, bump } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [active, setActive] = useState('Home')
  const [menu, setMenu] = useState(false)
  const [search, setSearch] = useState(false)
  const [ind, setInd] = useState({ left: 0, width: 0, opacity: 0 })
  const bar = useRef(null)
  const links = useRef({})
  const badge = useRef(null)

  // Scroll state: progress bar, frosted bar after 80px, hide on down / show on up.
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`
      setScrolled(y > 80)
      setHidden(y > 300 && y > last + 2 ? true : y < last - 2 ? false : (h) => h)
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Active section via IntersectionObserver.
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const name = NAV.find((n) => n.toLowerCase() === e.target.id)
          if (name) setActive(name)
        }
      })
    }, { rootMargin: '-45% 0px -50% 0px' })
    const t = setTimeout(() => NAV.forEach((n) => { const s = document.querySelector(idOf(n)); if (s) io.observe(s) }), 200)
    return () => { clearTimeout(t); io.disconnect() }
  }, [])

  // Slide the golden indicator under the active link.
  useEffect(() => {
    const el = links.current[active]
    if (el) setInd({ left: el.offsetLeft + 10, width: el.offsetWidth - 20, opacity: 1 })
  }, [active, scrolled])

  // Badge bounce when an item is added.
  useEffect(() => {
    if (!bump || !badge.current) return
    badge.current.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.6)' }, { transform: 'scale(.9)' }, { transform: 'scale(1)' }],
      { duration: 600, easing: 'cubic-bezier(.22,1,.36,1)' })
  }, [bump])

  // Lock scroll while the mobile menu is open; Esc closes overlays.
  useEffect(() => {
    const l = getLenis()
    if (menu) l?.stop(); else l?.start()
    document.body.style.overflow = menu ? 'hidden' : ''
    const onKey = (e) => { if (e.key === 'Escape') { setMenu(false); setSearch(false) } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menu])

  const go = (e, target) => {
    e.preventDefault()
    setMenu(false)
    setTimeout(() => scrollToTarget(target), menu ? 350 : 0)
  }
  const goFilter = (e, filter) => {
    go(e, '#products')
    window.dispatchEvent(new CustomEvent('honeylab:filter', { detail: filter }))
  }

  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />
      <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${hidden && !menu ? 'is-hidden' : ''}`}>
        <div className="container nav__inner">
          <a href="#home" className="logo" onClick={(e) => go(e, '#home')} aria-label="Honey Lab home">
            <Logo /> <span>HONEY LAB</span>
          </a>
          <nav aria-label="Primary">
            <ul className="nav__links">
              {NAV.map((n) => (
                <li key={n} className={n === 'Products' ? 'has-mega' : undefined} style={{ position: n === 'Products' ? 'relative' : undefined }}>
                  <a href={idOf(n)} ref={(el) => (links.current[n] = el)} onClick={(e) => go(e, idOf(n))}
                    className={`nav__link ${active === n ? 'is-active' : ''}`} aria-current={active === n ? 'true' : undefined}>
                    {n}{n === 'Products' && <ChevronDown size={14} aria-hidden="true" />}
                  </a>
                  {n === 'Products' && (
                    <div className="mega" role="menu" aria-label="Product ranges">
                      {MEGA.map((m) => (
                        <a key={m.name} href="#products" role="menuitem" onClick={(e) => goFilter(e, m.filter)}>
                          <img src={m.img} alt="" width="110" height="110" loading="lazy" />
                          <b>{m.name}</b><small>{m.desc}</small>
                        </a>
                      ))}
                    </div>
                  )}
                </li>
              ))}
              <span className="nav__indicator" style={ind} aria-hidden="true" />
            </ul>
          </nav>
          <div className="nav__actions" style={{ position: 'relative' }}>
            <button className="icon-btn" aria-label="Search" aria-expanded={search} onClick={() => setSearch((s) => !s)}><Search size={20} /></button>
            {search && (
              <form className="search" role="search" onSubmit={(e) => { e.preventDefault(); setSearch(false); scrollToTarget('#products') }}>
                <label htmlFor="site-search" className="sr-only">Search honey</label>
                <input id="site-search" autoFocus placeholder="Search raw, manuka, honeycomb…" />
              </form>
            )}
            <button className="icon-btn" id="cart-btn" aria-label={`Open cart, ${count} items`} onClick={() => setOpen(true)}>
              <ShoppingBag size={20} />
              {count > 0 && <span className="badge" ref={badge}>{count}</span>}
            </button>
            <a href="#contact" className="btn btn--sm nav__signup" onClick={(e) => go(e, '#newsletter')}>Sign Up</a>
            <button className="icon-btn burger" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="mobile-menu"
              onClick={() => setMenu((m) => !m)}>{menu ? <X size={24} /> : <Menu size={24} />}</button>
          </div>
        </div>
      </header>
      <div id="mobile-menu" className={`mobile-menu honeycomb-bg ${menu ? 'is-open' : ''}`} aria-hidden={!menu} inert={!menu ? '' : undefined}>
        {NAV.map((n, i) => (
          <a key={n} href={idOf(n)} onClick={(e) => go(e, idOf(n))} style={{ transitionDelay: menu ? `${0.15 + i * 0.05}s` : '0s' }}>{n}</a>
        ))}
        <a href="#newsletter" className="btn" style={{ marginTop: '2rem', alignSelf: 'flex-start', fontSize: '1rem', fontFamily: 'inherit' }}
          onClick={(e) => go(e, '#newsletter')}>Sign Up</a>
      </div>
    </>
  )
}
