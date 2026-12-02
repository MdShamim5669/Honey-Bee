// Hero: title split into letters, 3D GLB bee, SVG jar + dipper, honeycomb corners, mouse parallax, drip edge.
import { useEffect, useRef } from 'react'
import { ArrowRight, Leaf, ShieldCheck, Ban } from 'lucide-react'
import { gsap, reducedMotion, isTouch, scrollToTarget } from '../utils/anim'
import { Comb, Hex, Jar, Dipper, Drip, Bee } from './Decor'
import BeeCanvas from './BeeCanvas'

const TITLE = 'HONEY LAB'

export default function Hero({ ready }) {
  const root = useRef(null)

  // Intro animation once the preloader has finished.
  useEffect(() => {
    if (!ready) return
    const ctx = gsap.context(() => {
      if (reducedMotion()) return
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.from('.hero__title .char', { yPercent: 120, duration: 1.2, stagger: 0.05 })
        .from('.hero [data-hero-up]', { y: 40, opacity: 0, duration: 1, stagger: 0.1, ease: 'power3.out' }, 0.3)
        .from('.hero__jar', { scale: 0.6, opacity: 0, duration: 1.3 }, 0.2)
        .from('.hero__dipper', { x: 80, opacity: 0, duration: 1.2 }, 0.4)
        .from('.hero__bee', { x: 320, y: -260, rotate: 25, opacity: 0, duration: 1.8, ease: 'power3.out' }, 0.3)
        .from('.hero .drip--bottom', { scaleY: 0, transformOrigin: '50% 100%', duration: 1.6 }, 0.6)
    }, root)
    return () => ctx.revert()
  }, [ready])

  // Mouse-move parallax at different depths.
  useEffect(() => {
    if (reducedMotion() || isTouch()) return
    const el = root.current
    const layers = [...el.querySelectorAll('[data-depth]')].map((n) => ({
      n, d: Number(n.dataset.depth),
      x: gsap.quickTo(n, 'x', { duration: 1.2, ease: 'power3.out' }),
      y: gsap.quickTo(n, 'y', { duration: 1.2, ease: 'power3.out' }),
    }))
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      layers.forEach((l) => { l.x(px * l.d * 60); l.y(py * l.d * 60) })
    }
    el.addEventListener('mousemove', onMove)
    return () => el.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <section id="home" ref={root} className="hero" aria-label="Honey Lab — pure golden honey">
      <Comb className="hex" style={{ left: '-40px', top: '90px', width: 220 }} data-depth="0.4" data-speed="0.8" />
      <Comb className="hex" style={{ right: '-50px', bottom: '70px', width: 260, rotate: '180deg' }} data-depth="0.5" data-speed="0.8" />
      <Hex className="hex" size={70} stroke="rgba(43,26,14,.35)" style={{ left: '46%', top: '18%' }} data-depth="0.9" />
      <Hex className="hex" size={44} fill="rgba(255,253,247,.5)" stroke="none" style={{ left: '8%', bottom: '18%' }} data-depth="1.2" />

      <div className="container hero__grid">
        <div>
          <p className="script" data-hero-up>Daily dose of sweetness</p>
          <h1 className="hero__title" aria-label={TITLE}>
            {TITLE.split(' ').map((word, wi) => (
              <span key={wi} className="mask" aria-hidden="true">
                {word.split('').map((c, i) => <span key={i} className="char">{c}</span>)}
                {wi === 0 && <span className="char">&nbsp;</span>}
              </span>
            ))}
          </h1>
          <p className="hero__desc" data-hero-up>
            Nature&rsquo;s purest gold, harvested with care from wildflower meadows and delivered
            straight from our hives to your table.
          </p>
          <div className="hero__ctas" data-hero-up>
            <a href="#products" className="btn" data-magnetic onClick={(e) => { e.preventDefault(); scrollToTarget('#products') }}>
              Shop Now <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#about" className="btn btn--ghost" data-magnetic onClick={(e) => { e.preventDefault(); scrollToTarget('#about') }}>
              Learn More
            </a>
          </div>
          <ul className="trust" data-hero-up aria-label="Quality promises">
            <li><Leaf size={16} aria-hidden="true" /> 100% Raw</li>
            <li><ShieldCheck size={16} aria-hidden="true" /> Organic Certified</li>
            <li><Ban size={16} aria-hidden="true" /> No Added Sugar</li>
          </ul>
        </div>

        <div className="hero__art" aria-hidden="true">
          <div className="hero__glow" data-depth="0.2" />
          <div className="hero__jar" data-depth="0.6"><Jar /></div>
          <div className="hero__dipper" data-depth="0.9"><Dipper /></div>
          <div className="hero__bee" data-depth="1.4"><BeeCanvas /></div>
        </div>
      </div>

      <a href="#about" className="scroll-ind" onClick={(e) => { e.preventDefault(); scrollToTarget('#about') }}>
        <Bee className="hover-bee" style={{ width: 34 }} />
        Scroll down
      </a>
      <Drip fill="#FFF8E7" className="drip--bottom" />
    </section>
  )
}
