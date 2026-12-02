// About / Premium Services: brand story, 4 service cards, animated counters, split image reveal.
import { Flower2, FlaskConical, Leaf, Truck, CheckCircle2, ArrowRight } from 'lucide-react'
import { SERVICES, STATS } from '../data/content'
import { scrollToTarget } from '../utils/anim'

const ICONS = { Flower2, FlaskConical, Leaf, Truck }

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="center">
          <span className="eyebrow" data-reveal="up">Since 1998</span>
          <h2 className="h2" data-reveal="text">Premium <em>Services</em></h2>
          <p className="lead" data-reveal="up">
            Three generations of family beekeepers, 120 hives and one simple promise: honey exactly as
            the bees made it. Ethical beekeeping, sustainable hives, and nothing added — ever.
          </p>
        </div>

        <div className="cards4">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon]
            return (
              <article key={s.title} className="card" data-reveal="up" data-delay={i * 0.1}>
                <div className="hex-icon"><Icon size={26} aria-hidden="true" /></div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            )
          })}
        </div>

        <div className="stats" role="list">
          {STATS.map((s) => (
            <div key={s.label} className="stat" role="listitem">
              <b data-count={s.n} data-suffix={s.s}>0{s.s}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        <div className="split">
          <div className="reveal-img" data-reveal="img" data-cursor="View">
            <img src="/images/about.webp" alt="Beekeeper lifting a golden frame of capped honeycomb" width="1280" height="960" loading="lazy" />
          </div>
          <div>
            <span className="eyebrow" data-reveal="up">Our story</span>
            <h2 className="h2" data-reveal="text">Kept by hand, <em>shared with love</em></h2>
            <p className="lead" data-reveal="up">
              It began with two hives behind our grandfather&rsquo;s orchard. Today our colonies live on
              chemical-free meadows, and we still only take what the bees can spare.
            </p>
            <ul className="checks" data-reveal="up">
              <li><CheckCircle2 size={20} aria-hidden="true" /> Ethical, treatment-free beekeeping</li>
              <li><CheckCircle2 size={20} aria-hidden="true" /> Sustainable hives with wildflower corridors</li>
              <li><CheckCircle2 size={20} aria-hidden="true" /> Traceable batches from hive to jar</li>
            </ul>
            <a href="#process" className="btn" data-reveal="up" data-magnetic onClick={(e) => { e.preventDefault(); scrollToTarget('#process') }}>
              See our process <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
