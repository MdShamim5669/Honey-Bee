// Reviews: Swiper testimonial slider (autoplay, drag, keyboard, pagination), floating hexagons,
// overall rating badge and an infinite "As featured in" press marquee.
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Keyboard, A11y } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { Star } from 'lucide-react'
import { REVIEWS, PRESS } from '../data/content'
import { Hex } from './Decor'

const Stars = () => (
  <div style={{ display: 'flex', gap: 2, color: 'var(--amber)' }} aria-label="5 out of 5 stars">
    {Array.from({ length: 5 }, (_, i) => <Star key={i} size={18} fill="currentColor" aria-hidden="true" />)}
  </div>
)

export default function Reviews() {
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
          <Swiper modules={[Autoplay, Pagination, Keyboard, A11y]} grabCursor loop keyboard={{ enabled: true }}
            autoplay={{ delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }}
            pagination={{ clickable: true }} spaceBetween={24} slidesPerView={1}
            breakpoints={{ 768: { slidesPerView: 2 }, 1100: { slidesPerView: 3 } }}>
            {REVIEWS.map((r) => (
              <SwiperSlide key={r.name}>
                <article className="rcard">
                  <Stars />
                  <blockquote>“{r.text}”</blockquote>
                  <footer>
                    <span className="avatar" aria-hidden="true">{r.name.split(' ').map((w) => w[0]).join('')}</span>
                    <div><b>{r.name}</b><br /><small>{r.city}</small></div>
                  </footer>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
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
