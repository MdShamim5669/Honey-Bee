// Animation helpers: GSAP plugin registration, Lenis smooth scroll, reusable reveals.
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin)

export { gsap, ScrollTrigger }

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const isTouch = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches

let lenis = null
/** Start Lenis and drive it from GSAP's ticker so ScrollTrigger stays in sync. */
export function initLenis() {
  if (lenis || reducedMotion()) return lenis
  lenis = new Lenis({ lerp: 0.08, smoothWheel: true, syncTouch: false })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
  return lenis
}
export const getLenis = () => lenis

/** Smooth-scroll to a selector or element (falls back to native scroll). */
export function scrollToTarget(target, offset = 0) {
  const el = typeof target === 'string' ? document.querySelector(target) : target
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) })
  else el.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' })
}

/** Split a heading's text into masked words (keeps inner <em> etc. as plain text spans). */
function splitWords(el) {
  if (el.dataset.split) return el.querySelectorAll('.split-word')
  el.dataset.split = '1'
  const walk = (node) => {
    ;[...node.childNodes].forEach((child) => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment()
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return
          if (/^\s+$/.test(part)) return frag.appendChild(document.createTextNode(' '))
          const line = document.createElement('span'); line.className = 'split-line'
          const word = document.createElement('span'); word.className = 'split-word'; word.textContent = part
          line.appendChild(word); frag.appendChild(line)
        })
        child.replaceWith(frag)
      } else if (child.nodeType === 1 && !child.classList.contains('split-line')) walk(child)
    })
  }
  walk(el)
  return el.querySelectorAll('.split-word')
}

/**
 * Wire up generic scroll reveals inside a root element:
 *  [data-reveal="text"]  -> headings: words rise from a mask (0.08s stagger, power4.out)
 *  [data-reveal="up"]    -> fade up (y 40 -> 0)
 *  [data-reveal="img"]   -> clip-path wipe + scale 1.2 -> 1
 *  [data-count]          -> number counters from 0
 *  [data-speed]          -> parallax depth (0.8 bg, 1 mid, 1.2 fg)
 */
export function setupReveals(root = document) {
  const rm = reducedMotion()
  const ctx = gsap.context(() => {
    root.querySelectorAll('[data-reveal="text"]').forEach((el) => {
      const words = splitWords(el)
      if (rm) return
      gsap.from(words, { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: 0.08,
        scrollTrigger: { trigger: el, start: 'top 88%' } })
    })
    root.querySelectorAll('[data-reveal="up"]').forEach((el) => {
      gsap.from(el, { y: rm ? 0 : 40, opacity: 0, duration: 1, ease: 'power3.out',
        delay: Number(el.dataset.delay || 0), scrollTrigger: { trigger: el, start: 'top 90%' } })
    })
    root.querySelectorAll('[data-reveal="img"]').forEach((el) => {
      if (rm) return gsap.from(el, { opacity: 0, duration: .8, scrollTrigger: { trigger: el, start: 'top 85%' } })
      const img = el.querySelector('img')
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 82%' } })
      tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.out' })
      if (img) tl.fromTo(img, { scale: 1.2 }, { scale: 1, duration: 1.6, ease: 'expo.out' }, 0)
    })
    root.querySelectorAll('[data-count]').forEach((el) => {
      const end = Number(el.dataset.count); const suffix = el.dataset.suffix || ''
      const obj = { v: 0 }
      gsap.to(obj, { v: end, duration: rm ? 0.01 : 2.2, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%' },
        onUpdate: () => { el.textContent = Math.round(obj.v).toLocaleString('en-US') + suffix } })
    })
    if (!rm && !isTouch()) {
      root.querySelectorAll('[data-speed]').forEach((el) => {
        const speed = Number(el.dataset.speed)
        gsap.to(el, { yPercent: (1 - speed) * -60, ease: 'none',
          scrollTrigger: { trigger: el.closest('section') || el, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
    }
  }, root)
  return () => ctx.revert()
}
