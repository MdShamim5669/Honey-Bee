// Flower Pollinating: pinned full-screen meadow; bg zooms 1.15 -> 1, bee flies along a curve and lands; pollen rises.
import { useEffect, useMemo, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { gsap, reducedMotion, scrollToTarget } from '../utils/anim'
import { Bee } from './Decor'

export default function Pollinating() {
  const root = useRef(null)
  const pollen = useMemo(() => Array.from({ length: 26 }, (_, i) => ({
    left: `${(i * 37) % 100}%`, size: 4 + ((i * 7) % 9), dur: 9 + ((i * 13) % 10), delay: -((i * 1.7) % 12), dx: `${((i % 5) - 2) * 25}px`,
  })), [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const bg = root.current.querySelector('.pollinate__bg img')
      if (reducedMotion()) { gsap.set(bg, { scale: 1 }); return }
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=120%', scrub: 1, pin: true, anticipatePin: 1 },
      })
      tl.fromTo(bg, { scale: 1.15 }, { scale: 1, ease: 'none', duration: 1 }, 0)
      // Curved flight (keyframes approximate a motion path) ending on the flower (right side).
      tl.fromTo('.pollinate__bee', { xPercent: -50, yPercent: -50, left: '-10%', top: '75%', rotate: 15 },
        { keyframes: [
          { left: '25%', top: '35%', rotate: -10 },
          { left: '50%', top: '60%', rotate: 12 },
          { left: '68%', top: '42%', rotate: -6 },
        ], ease: 'none', duration: 1 }, 0)
      tl.from('.pollinate__content > *', { y: 50, opacity: 0, stagger: 0.08, duration: 0.4, ease: 'power3.out' }, 0.05)
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="pollinate" aria-labelledby="pollinate-title">
      <div className="pollinate__bg">
        <img src="/images/meadow.webp" alt="Honey bee pollinating a pink wildflower in a sunlit meadow" width="1600" height="1067" loading="lazy" />
      </div>
      <div className="pollen" aria-hidden="true">
        {pollen.map((p, i) => (
          <i key={i} style={{ left: p.left, width: p.size, height: p.size, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s`, '--dx': p.dx }} />
        ))}
      </div>
      <Bee className="pollinate__bee is-fast" />
      <div className="container pollinate__content">
        <span className="eyebrow">Where honey begins</span>
        <h2 id="pollinate-title" className="h2">Flower <em>Pollinating</em></h2>
        <p>One bee visits up to 1,500 flowers to gather a single drop of nectar. Back in the hive it is
          fanned, ripened and sealed in wax — the slow alchemy that becomes our honey.</p>
        <div><a href="#process" className="btn btn--light" data-magnetic onClick={(e) => { e.preventDefault(); scrollToTarget('#process') }}>
          Learn More <ArrowRight size={18} aria-hidden="true" />
        </a></div>
      </div>
    </section>
  )
}
