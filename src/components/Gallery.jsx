// Gallery: masonry grid with hover zoom/overlay/caption, keyboard-accessible lightbox
// (Esc / arrows, prev/next) and a slow infinite marquee strip.
import { useCallback, useEffect, useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { GALLERY } from '../data/content'
import { gsap, getLenis } from '../utils/anim'

export default function Gallery() {
  const [open, setOpen] = useState(-1)
  const n = GALLERY.length
  const go = useCallback((d) => setOpen((i) => (i + d + n) % n), [n])

  useEffect(() => {
    if (open < 0) return
    const lenis = getLenis(); lenis?.stop()
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(-1)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    document.querySelector('.lightbox .lb-close')?.focus()
    return () => { window.removeEventListener('keydown', onKey); lenis?.start() }
  }, [open, go])

  // Smooth zoom-in of the lightbox image whenever it changes.
  useEffect(() => {
    if (open >= 0) gsap.fromTo('.lightbox figure', { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'expo.out' })
  }, [open])

  const item = GALLERY[open]
  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <div className="center">
          <span className="eyebrow" data-reveal="up">Life at the farm</span>
          <h2 className="h2" data-reveal="text">From Our <em>Hives</em></h2>
        </div>
        <div className="masonry" style={{ marginTop: '3rem' }}>
          {GALLERY.map((g, i) => (
            <button key={g.src} type="button" className="gitem" data-cursor="View" onClick={() => setOpen(i)}
              aria-label={`Open image: ${g.cap}`} data-reveal="up">
              <figure style={{ margin: 0 }}>
                <img src={g.src} alt={g.cap} width={g.w} height={g.h} loading="lazy" />
                <figcaption>{g.cap}</figcaption>
              </figure>
            </button>
          ))}
        </div>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__row">
          {[...GALLERY, ...GALLERY].map((g, i) => <img key={i} src={g.src} alt="" width="200" height="140" loading="lazy" />)}
        </div>
      </div>

      {item && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" onClick={(e) => e.target === e.currentTarget && setOpen(-1)}>
          <button className="icon-btn lb-close" onClick={() => setOpen(-1)} aria-label="Close"><X /></button>
          <button className="icon-btn lb-prev" onClick={() => go(-1)} aria-label="Previous image"><ChevronLeft /></button>
          <figure style={{ margin: 0 }}>
            <img src={item.src} alt={item.cap} width={item.w} height={item.h} loading="lazy" decoding="async" />
            <figcaption>{item.cap} · {open + 1}/{n}</figcaption>
          </figure>
          <button className="icon-btn lb-next" onClick={() => go(1)} aria-label="Next image"><ChevronRight /></button>
        </div>
      )}
    </section>
  )
}
