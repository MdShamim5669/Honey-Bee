// Reviews: Swiper testimonial slider (autoplay, drag, keyboard, pagination), floating hexagons,
// overall rating badge and an infinite "As featured in" press marquee.
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { PRESS } from '../data/content'
import { Hex } from './Decor'

const ReviewsSlider = lazy(() => import('./ReviewsSlider'))

export default function Reviews() {
  const hostRef = useRef(null)
  const [show, setShow] = useState(false)
  useEffect(() => {
    const el = hostRef.current
    if (!el || !('IntersectionObserver' in window)) { setShow(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShow(true); io.disconnect() } },
      { rootMargin: '800px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <section id="reviews" className="section reviews" style={{ position: 'relative' }}>
      <Hex className="float-hex" size={120} stroke="rgba(184,101,10,.35)" style={{ left: '4%', top: '12%' }} />
      <Hex className="float-hex" size={70} fill="rgba(245,179,1,.25)" stroke="none" style={{ right: '8%', top: '20%', animationDelay: '-6s' }} />
      <Hex className="float-hex" size={160} stroke="rgba(184,101,10,.2)" style={{ right: '20%', bottom: '6%', animationDelay: '-12s' }} />

      <div className="container" style={{ position: 'relative' }}>
        <div className="center">
          <div className="rating-badge" data-reveal="up"><b>4.9/5</b><span>from 2,000+ verified reviews</span></div>
          <h2 className="h2" data-reveal="text">Sweet Words from <em>Customers</em></h2>
        </div>

        <div data-reveal="up" style={{ marginTop: '2.5rem' }}>
          {/* perf(9.6): Swiper (~30 KB) loads only when the section nears the viewport. */}
          <div ref={hostRef} style={{ minHeight: 300 }}>
            {show && <Suspense fallback={null}><ReviewsSlider /></Suspense>}
          </div>
        </div>

        <div className="press">
          <p>As featured in</p>
          <div className="marquee" aria-label={`Featured in ${PRESS.join(', ')}`}>
            <div className="marquee__row">
              {[...PRESS, ...PRESS, ...PRESS, ...PRESS].map((p, i) => <span key={i} aria-hidden={i >= PRESS.length}>{p}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
