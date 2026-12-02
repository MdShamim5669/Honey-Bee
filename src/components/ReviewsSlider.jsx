// ReviewsSlider: lazy-loaded Swiper testimonial slider (split out of Reviews.jsx in perf pass 9.6).
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Keyboard, A11y } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { Star } from 'lucide-react'
import { REVIEWS } from '../data/content'

const Stars = () => (
  <div style={{ display: 'flex', gap: 2, color: 'var(--amber)' }} aria-label="5 out of 5 stars">
    {Array.from({ length: 5 }, (_, i) => <Star key={i} size={18} fill="currentColor" aria-hidden="true" />)}
  </div>
)

export default function ReviewsSlider() {
  return (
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
  )
}
