// A small flying bee "guide" that wanders along a sine path as the page scrolls (desktop only).
import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../utils/anim'
import { Bee } from './Decor'

export default function BeeGuide() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)', () => {
      gsap.set(el, { opacity: 0 })
      const xTo = gsap.quickTo(el, 'x', { duration: 1.2, ease: 'power3' })
      const yTo = gsap.quickTo(el, 'y', { duration: 1.2, ease: 'power3' })
      let lastX = 0
      const st = ScrollTrigger.create({
        start: 0, end: 'max',
        onUpdate: (self) => {
          const p = self.progress, w = window.innerWidth, h = window.innerHeight
          const x = (0.5 + 0.44 * Math.sin(p * Math.PI * 9)) * (w - 390)
          const y = (0.12 + 0.5 * Math.abs(Math.sin(p * Math.PI * 6))) * Math.max(h - 380, 200)
          xTo(x); yTo(y)
          gsap.to(el, { scaleX: x < lastX ? -1 : 1, duration: 0.3, overwrite: 'auto' })
          lastX = x
          gsap.to(el, { opacity: p > 0.06 && p < 0.97 ? 1 : 0, duration: 0.4, overwrite: false })
        },
      })
      return () => st.kill()
    })
    return () => mm.revert()
  }, [])
  return <div className="bee-guide" ref={ref} aria-hidden="true"><Bee className="hover-bee" /></div>
}
