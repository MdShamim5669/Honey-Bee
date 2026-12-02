// Process / From Hive to Jar: pinned horizontal scroll on desktop; a golden SVG line draws
// itself across the steps and a bee follows the line. Mobile/reduced motion: vertical cards.
import { useEffect, useRef } from 'react'
import { STEPS } from '../data/content'
import { gsap, ScrollTrigger, reducedMotion } from '../utils/anim'
import { Bee } from './Decor'

export default function Process() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const pathRef = useRef(null)
  const svgRef = useRef(null)
  const beeRef = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      const track = trackRef.current
      const svg = svgRef.current
      const path = pathRef.current
      // Build a wavy path that spans the whole track width.
      const build = () => {
        const w = track.scrollWidth
        svg.setAttribute('width', w); svg.setAttribute('viewBox', `0 0 ${w} 120`)
        let d = 'M0 60'
        const seg = 260
        for (let x = 0; x < w; x += seg) d += ` Q ${x + seg / 4} ${x / seg % 2 ? 110 : 10} ${x + seg / 2} 60 T ${x + seg} 60`
        path.setAttribute('d', d)
        const len = path.getTotalLength()
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
      }
      build()
      const dist = () => track.scrollWidth - window.innerWidth
      const tl = gsap.timeline({
        scrollTrigger: { trigger: sectionRef.current.querySelector('.process__pin'), pin: true, scrub: 1,
          start: 'top top', end: () => `+=${dist()}`, invalidateOnRefresh: true, onRefreshInit: build },
      })
      tl.to(track, { x: () => -dist(), ease: 'none' }, 0)
        .to(path, { strokeDashoffset: 0, ease: 'none' }, 0)
        .to(beeRef.current, { ease: 'none',
          motionPath: { path, align: path, alignOrigin: [0.5, 0.5], autoRotate: true } }, 0)
      return () => tl.kill()
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="process" className="section process" ref={sectionRef} style={{ paddingBottom: 0, paddingTop: 0 }}>
      <div className="process__pin">
        <div className="container" style={{ marginBottom: '2.5rem' }}>
          <span className="eyebrow" data-reveal="up">Our process</span>
          <h2 className="h2" data-reveal="text">From Hive <em>to Jar</em></h2>
        </div>
        <div className="process__track" ref={trackRef}>
          <svg className="process__line" ref={svgRef} height="120" aria-hidden="true">
            <path ref={pathRef} fill="none" stroke="#E09200" strokeWidth="4" strokeLinecap="round" />
          </svg>
          <div className="process__bee" ref={beeRef} aria-hidden="true"><Bee /></div>
          {STEPS.map((s, i) => (
            <article key={s.t} className="pstep">
              <span className="pstep__n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </article>
          ))}
        </div>
      </div>
      <div style={{ height: 'clamp(4rem, 8vw, 7rem)' }} />
    </section>
  )
}
