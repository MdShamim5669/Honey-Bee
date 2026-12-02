// Custom cursor (desktop only): golden dot + delayed ring. Ring grows and shows a label
// for elements with data-cursor="View|Shop"; a tiny honey-drop trail follows the pointer.
import { useEffect, useRef } from 'react'
import { gsap, isTouch, reducedMotion } from '../utils/anim'

export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  useEffect(() => {
    if (isTouch()) return
    const d = dot.current, r = ring.current, label = r.querySelector('span')
    gsap.set([d, r], { x: -100, y: -100 })
    const dx = gsap.quickTo(d, 'x', { duration: 0.08 }), dy = gsap.quickTo(d, 'y', { duration: 0.08 })
    const rx = gsap.quickTo(r, 'x', { duration: 0.45, ease: 'power3' }), ry = gsap.quickTo(r, 'y', { duration: 0.45, ease: 'power3' })
    let last = 0
    const move = (e) => {
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY)
      const t = e.target.closest?.('[data-cursor], a, button, input, textarea, [role="tab"]')
      const text = t?.dataset?.cursor || ''
      label.textContent = text
      r.classList.toggle('is-label', !!text)
      r.classList.toggle('is-hover', !text && !!t)
      const now = performance.now()
      if (!reducedMotion() && now - last > 80) {
        last = now
        const drop = document.createElement('i')
        drop.className = 'cursor-drop'
        drop.style.left = e.clientX - 3 + 'px'; drop.style.top = e.clientY + 6 + 'px'
        document.body.appendChild(drop)
        gsap.to(drop, { y: 26, scale: 0.3, opacity: 0, duration: 0.9, ease: 'power2.in', onComplete: () => drop.remove() })
      }
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return (
    <>
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
      <div className="cursor-ring" ref={ring} aria-hidden="true"><span /></div>
    </>
  )
}
