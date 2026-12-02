// Offer / Newsletter banner: golden gradient, honey drip on top, email form with validation and a
// confetti burst of little hexagons + bees on success.
import { useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Drip } from './Decor'
import { gsap, reducedMotion } from '../utils/anim'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function burst(el) {
  if (!el || reducedMotion()) return
  const colors = ['#2B1A0E', '#FFFDF7', '#B8650A', '#FFE38A', '#6B8E23']
  for (let i = 0; i < 36; i++) {
    const s = document.createElement('span')
    const bee = i % 6 === 0
    s.textContent = bee ? '🐝' : ''
    Object.assign(s.style, { position: 'absolute', left: 0, top: 0, width: bee ? 'auto' : '12px', height: bee ? 'auto' : '14px',
      background: bee ? 'none' : colors[i % colors.length], fontSize: '20px',
      clipPath: bee ? 'none' : 'polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%)' })
    el.appendChild(s)
    const a = Math.random() * Math.PI * 2, r = 120 + Math.random() * 260
    gsap.fromTo(s, { x: 0, y: 0, scale: 0, rotate: 0 }, { x: Math.cos(a) * r, y: Math.sin(a) * r - 80, scale: 1, rotate: Math.random() * 540,
      duration: 1.4 + Math.random() * 0.6, ease: 'expo.out', onComplete: () => gsap.to(s, { opacity: 0, y: '+=60', duration: 0.6, onComplete: () => s.remove() }) })
  }
}

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState({ type: '', msg: '' })
  const confetti = useRef(null)

  const submit = (e) => {
    e.preventDefault()
    if (!EMAIL.test(email)) return setState({ type: 'error', msg: 'Please enter a valid email address.' })
    setState({ type: 'ok', msg: 'Welcome to the hive! Your 15% code HONEY15 is on its way.' })
    setEmail('')
    burst(confetti.current)
  }

  return (
    <section className="newsletter" aria-labelledby="nl-title">
      <Drip className="drip" style={{ position: 'absolute', top: 0, left: 0, width: '100%' }} />
      <div className="container nl">
        <span className="script" data-reveal="up">A sweet welcome</span>
        <h2 id="nl-title" className="h2" data-reveal="text">Get 15% Off Your <em>First Jar</em></h2>
        <p className="lead" data-reveal="up">Join 50,000 honey lovers for seasonal harvests, recipes and early access to limited batches.</p>
        <form onSubmit={submit} noValidate data-reveal="up">
          <label htmlFor="nl-email" className="sr-only">Email address</label>
          <input id="nl-email" type="email" autoComplete="email" placeholder="Your email address" value={email}
            onChange={(e) => setEmail(e.target.value)} aria-invalid={state.type === 'error'} aria-describedby="nl-msg" />
          <button className="btn" type="submit">Subscribe <ArrowRight size={18} aria-hidden="true" /></button>
        </form>
        <p id="nl-msg" className="msg" role="status" style={{ color: state.type === 'error' ? '#7a2112' : 'var(--brown)' }}>{state.msg}</p>
      </div>
      <div className="confetti" ref={confetti} aria-hidden="true" />
    </section>
  )
}
