// Recipes / Blog: 3 cards with zooming image, category tag, read time, underline title and arrow.
import { ArrowRight, Clock } from 'lucide-react'
import { RECIPES } from '../data/content'

export default function Recipes() {
  return (
    <section id="recipes" className="section recipes">
      <div className="container">
        <div className="center">
          <span className="eyebrow" data-reveal="up">From our kitchen</span>
          <h2 className="h2" data-reveal="text">Golden <em>Recipes</em></h2>
          <p className="lead" data-reveal="up">Simple, seasonal ideas to bring a little more sweetness to your table.</p>
        </div>
        <div className="rgrid">
          {RECIPES.map((r, i) => (
            <article key={r.title} className="recipe" data-reveal="up" data-delay={i * 0.12}>
              <div className="recipe__img">
                <img src={r.img} alt={r.title} width="800" height="600" loading="lazy" />
                <span className="tag">{r.tag}</span>
              </div>
              <div className="recipe__body">
                <small><Clock size={14} aria-hidden="true" style={{ verticalAlign: '-2px' }} /> {r.time}</small>
                <h3><span>{r.title}</span></h3>
                <p>{r.text}</p>
                <a href="#recipes" className="more" onClick={(e) => e.preventDefault()} aria-label={`Read more: ${r.title}`}>
                  Read More <ArrowRight size={18} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
