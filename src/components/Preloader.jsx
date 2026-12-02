// Preloader: honey fills a hexagon 0 -> 100%, then the screen splits open to reveal the hero (~1.2s, shortened in perf pass 9.3).
import { useEffect, useRef } from 'react'
import { gsap, reducedMotion } from '../utils/anim'

export default function Preloader({ onDone }) {
  const root = useRef(null)
  useEffect(() => {
    const r = root.current
    document.body.classList.add('is-loading')
    const fill = r.querySelector('.pl-fill')
    const pct = r.querySelector('.preloader__pct')
    const o = { p: 0 }
    const tl = gsap.timeline({ onComplete: () => { document.body.classList.remove('is-loading'); onDone() } })
    tl.to(o, { p: 100, duration: reducedMotion() ? 0.2 : 0.6, ease: 'power2.inOut',
      onUpdate: () => { fill.setAttribute('y', String(115.5 - o.p * 1.155)); pct.textContent = Math.round(o.p) + '%' } })
      .to(r.querySelector('.preloader__hex'), { scale: 1.2, opacity: 0, duration: 0.2, ease: 'power2.in' })
      .to(pct, { opacity: 0, duration: 0.2 }, '<')
      .to(r.querySelector('.preloader__half--top'), { yPercent: -100, duration: 0.45, ease: 'expo.inOut' }, '-=0.05')
      .to(r.querySelector('.preloader__half--bot'), { yPercent: 100, duration: 0.45, ease: 'expo.inOut' }, '<')
    return () => { tl.kill(); document.body.classList.remove('is-loading') }
  }, [onDone])

  return (
    <div className="preloader" ref={root} role="status" aria-label="Loading HONEY LAB">
      <div className="preloader__half preloader__half--top" />
      <div className="preloader__half preloader__half--bot" />
      <svg className="preloader__hex" viewBox="0 0 100 115.5" aria-hidden="true">
        <defs>
          <clipPath id="plHex"><path d="M50 2 96 28.9v57.7L50 113.5 4 86.6V28.9z" /></clipPath>
          <linearGradient id="plG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE38A" /><stop offset="1" stopColor="#B8650A" /></linearGradient>
        </defs>
        <path d="M50 2 96 28.9v57.7L50 113.5 4 86.6V28.9z" fill="#FFF8E7" />
        <rect className="pl-fill" x="0" y="115.5" width="100" height="116" fill="url(#plG)" clipPath="url(#plHex)" />
        <path d="M50 2 96 28.9v57.7L50 113.5 4 86.6V28.9z" fill="none" stroke="#2B1A0E" strokeWidth="4" />
      </svg>
      <span className="preloader__pct">0%</span>
    </div>
  )
}
