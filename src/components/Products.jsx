// Products / Premium Honey: bee-on-lid intro, filter tabs (animated), 8 product cards with
// 3D tilt, size selector, wishlist, and add-to-cart with a jar that flies to the cart icon.
import { useEffect, useRef, useState } from 'react'
import { Heart, Star, ShoppingBag } from 'lucide-react'
import { FILTERS, PRODUCTS, SIZES } from '../data/content'
import { useCart } from '../context/CartContext'
import { gsap, reducedMotion, isTouch } from '../utils/anim'
import { Jar, Bee } from './Decor'

function ProductCard({ p, onAdd }) {
  const [size, setSize] = useState('250g')
  const [wish, setWish] = useState(false)
  const jarRef = useRef(null)
  const price = Math.round(p.price * SIZES[size])

  // 3D tilt that follows the mouse (max 8deg), desktop only.
  const onMove = (e) => {
    if (isTouch() || reducedMotion()) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    jarRef.current.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 16}deg) scale(1.06)`
  }
  const onLeave = () => { if (jarRef.current) jarRef.current.style.transform = '' }

  const add = (e) => onAdd(p, size, price, jarRef.current, e.currentTarget)

  return (
    <article className="pcard" data-cat={p.cat} data-cursor="Shop">
      {p.badge && <span className={`pcard__badge ${p.badge === 'New' ? 'is-new' : ''}`}>{p.badge}</span>}
      <button className={`icon-btn wish ${wish ? 'is-on' : ''}`} aria-pressed={wish}
        aria-label={`${wish ? 'Remove' : 'Add'} ${p.name} ${wish ? 'from' : 'to'} wishlist`} onClick={() => setWish((w) => !w)}>
        <Heart size={18} aria-hidden="true" />
      </button>
      <div className="pcard__media" onMouseMove={onMove} onMouseLeave={onLeave}>
        <div className="pcard__jar" ref={jarRef}>
          <Jar honey={p.honey} lid={p.lid} />
        </div>
      </div>
      <h3>{p.name}</h3>
      <div className="stars" aria-label={`Rated ${p.rating} out of 5`}>
        {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor" aria-hidden="true" />)}
        <span>{p.rating.toFixed(1)}</span>
      </div>
      <div className="sizes" role="group" aria-label="Choose size">
        {Object.keys(SIZES).map((s) => (
          <button key={s} aria-pressed={size === s} onClick={() => setSize(s)}>{s}</button>
        ))}
      </div>
      <div className="pcard__foot">
        <span className="price">${price}</span>
        <button className="btn btn--sm pcard__add-static" onClick={add} aria-label={`Add ${p.name} ${size} to cart`}>
          <ShoppingBag size={16} aria-hidden="true" /> Add
        </button>
      </div>
      <button className="btn btn--sm pcard__add" onClick={add} aria-label={`Add ${p.name} ${size} to cart`}>
        Add to Cart <ShoppingBag size={16} aria-hidden="true" />
      </button>
    </article>
  )
}

export default function Products() {
  const [filter, setFilter] = useState('All')
  const gridRef = useRef(null)
  const { add, setOpen } = useCart()

  // Navbar mega-dropdown can preselect a filter.
  useEffect(() => {
    const h = (e) => changeFilter(e.detail || 'All')
    window.addEventListener('honeylab:filter', h)
    return () => window.removeEventListener('honeylab:filter', h)
  })

  // Animated filtering: FLIP-like fade/scale of visible cards.
  const changeFilter = (f) => {
    if (f === filter) return
    const grid = gridRef.current
    if (!grid || reducedMotion()) return setFilter(f)
    gsap.to(grid.children, { opacity: 0, y: 20, scale: 0.96, duration: 0.25, stagger: 0.02, ease: 'power2.in',
      onComplete: () => setFilter(f) })
  }
  useEffect(() => {
    const grid = gridRef.current
    if (!grid || reducedMotion()) return
    gsap.fromTo(grid.children, { opacity: 0, y: 30, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.06, ease: 'expo.out', clearProps: 'transform,opacity' })
  }, [filter])

  // Add to cart: clone a small jar and fly it along an arc to the cart button.
  const onAdd = (p, size, price, jarEl) => {
    add(p, size, price)
    const cart = document.getElementById('cart-btn')
    if (!jarEl || !cart || reducedMotion()) return setOpen(true)
    const from = jarEl.getBoundingClientRect(); const to = cart.getBoundingClientRect()
    const fly = jarEl.cloneNode(true)
    fly.className = 'fly-jar'; fly.style.transform = ''
    fly.style.left = `${from.left + from.width / 2 - 23}px`; fly.style.top = `${from.top + from.height / 2 - 30}px`
    document.body.appendChild(fly)
    const dx = to.left + to.width / 2 - (from.left + from.width / 2)
    const dy = to.top + to.height / 2 - (from.top + from.height / 2)
    gsap.to(fly, { duration: 0.9, ease: 'power2.inOut', scale: 0.35, rotate: 25,
      motionPath: { path: [{ x: dx * 0.4, y: dy - 120 }, { x: dx, y: dy }], curviness: 1.4 },
      onComplete: () => { fly.remove(); setTimeout(() => setOpen(true), 150) } })
  }

  const list = PRODUCTS.filter((p) => filter === 'All' || p.cat === filter)

  return (
    <section id="products" className="section products">
      <div className="container">
        <div className="products__intro">
          <div>
            <span className="eyebrow" data-reveal="up">The collection</span>
            <h2 className="h2" data-reveal="text">Premium <em>Honey</em></h2>
            <p className="lead" data-reveal="up">
              Small-batch, single-origin and poured by hand. Choose your jar — every one is raw,
              lab tested and as golden as the morning it was harvested.
            </p>
          </div>
          <div className="lid-scene" aria-hidden="true" data-speed="1.2">
            <Jar className="jar" honey="#F5B301" />
            <Bee className="bee-land" />
            {[0, 1, 2].map((i) => (
              <span key={i} className="drop" style={{ left: `${44 + i * 6}%`, top: '42%', animationDelay: `${i * 0.85}s` }} />
            ))}
          </div>
        </div>

        <div className="tabs" role="tablist" aria-label="Filter products">
          {FILTERS.map((f) => (
            <button key={f} role="tab" aria-selected={filter === f} className={`tab ${filter === f ? 'is-active' : ''}`}
              onClick={() => changeFilter(f)}>{f}</button>
          ))}
        </div>

        <div className="pgrid" ref={gridRef}>
          {list.map((p) => <ProductCard key={p.id} p={p} onAdd={onAdd} />)}
        </div>
      </div>
    </section>
  )
}
