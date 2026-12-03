// Root: providers, global UI (preloader, cursor, nav, cart) and all page sections in order.
import { useEffect, useState } from 'react'
import { CartProvider } from './context/CartContext'
import { initLenis, setupReveals, gsap, ScrollTrigger, reducedMotion } from './utils/anim'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import CartDrawer from './components/CartDrawer'
import PaymentResult from './components/PaymentResult'
import BeeGuide from './components/BeeGuide'
import Hero from './components/Hero'
import About from './components/About'
import Pollinating from './components/Pollinating'
import Products from './components/Products'
import Process from './components/Process'
import Benefits from './components/Benefits'
import Gallery from './components/Gallery'
import Reviews from './components/Reviews'
import Recipes from './components/Recipes'
import Newsletter from './components/Newsletter'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => { initLenis() }, [])

  // Generic reveals + drip dividers once the preloader is gone and layout is stable.
  useEffect(() => {
    if (!ready) return
    const main = document.querySelector('main')
    const cleanup = setupReveals(main)
    const ctx = gsap.context(() => {
      if (reducedMotion()) return
      gsap.utils.toArray('main .drip, footer .drip').forEach((d) =>
        gsap.from(d, { scaleY: 0, transformOrigin: '50% 0%', duration: 1.4, ease: 'expo.out',
          scrollTrigger: { trigger: d, start: 'top 92%' } }))
    })
    ScrollTrigger.sort()
    const t = setTimeout(() => ScrollTrigger.refresh(), 300)
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true })
    return () => { cleanup(); ctx.revert(); clearTimeout(t) }
  }, [ready])

  return (
    <CartProvider>
      <a href="#main" className="sr-only">Skip to content</a>
      {!ready && <Preloader onDone={() => setReady(true)} />}
      <Cursor />
      <Navbar />
      <CartDrawer />
      <PaymentResult />
      <BeeGuide />
      <main id="main">
        <Hero ready={ready} />
        <About />
        <Pollinating />
        <Products />
        <Process />
        <Benefits />
        <Gallery />
        <Reviews />
        <Recipes />
        <Newsletter />
        <Contact />
      </main>
      <Footer />
      <div className="grain" aria-hidden="true" />
    </CartProvider>
  )
}
