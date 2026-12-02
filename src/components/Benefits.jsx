// Benefits / Why Our Honey?: centre honeycomb image with a slow dashed orbit, 6 hexagon benefit
// cards that pop in with a stagger (scale + fade), and a comparison table.
import { useEffect, useRef } from 'react'
import { ShieldPlus, Zap, Sparkles, Droplet, Heart, Sprout, Check, X } from 'lucide-react'
import { BENEFITS, COMPARE } from '../data/content'
import { gsap, reducedMotion } from '../utils/anim'

const ICONS = { ShieldPlus, Zap, Sparkles, Droplet, Heart, Sprout }

function BCard({ b }) {
  const Icon = ICONS[b.icon]
  return (
    <article className="bcard">
      <div className="hex-icon"><Icon size={24} aria-hidden="true" /></div>
      <div><h3>{b.t}</h3><p>{b.d}</p></div>
    </article>
  )
}

export default function Benefits() {
  const ref = useRef(null)

  useEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.bcard', { scale: 0.7, opacity: 0, duration: 0.8, ease: 'back.out(1.6)', stagger: 0.12,
        scrollTrigger: { trigger: '.orbit', start: 'top 75%' } })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="benefits" className="section benefits" ref={ref}>
      <div className="container">
        <div className="center">
          <span className="eyebrow" data-reveal="up">Nature's medicine</span>
          <h2 className="h2" data-reveal="text">Why Our <em>Honey?</em></h2>
          <p className="lead" data-reveal="up">Raw honey keeps everything the bees put in it — enzymes, pollen and antioxidants that heat-treated honey loses.</p>
        </div>

        <div className="orbit">
          <div className="orbit__col">{BENEFITS.slice(0, 3).map((b) => <BCard key={b.t} b={b} />)}</div>
          <div className="orbit__center">
            <span className="orbit__ring" aria-hidden="true" />
            <img src="/images/comb.webp" alt="A golden capped honeycomb frame" width="960" height="720" loading="lazy" />
          </div>
          <div className="orbit__col">{BENEFITS.slice(3).map((b) => <BCard key={b.t} b={b} />)}</div>
        </div>

        <div className="compare" data-reveal="up">
          <table>
            <caption className="sr-only">Honey Lab vs regular supermarket honey</caption>
            <thead><tr><th scope="col">Feature</th><th scope="col">Honey Lab</th><th scope="col">Supermarket</th></tr></thead>
            <tbody>
              {COMPARE.map(([f, a, b]) => (
                <tr key={f}>
                  <td>{f}</td>
                  <td>{a ? <Check className="yes" aria-label="Yes" /> : <X className="no" aria-label="No" />}</td>
                  <td>{b ? <Check className="yes" aria-label="Yes" /> : <X className="no" aria-label="No" />}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
