// Contact: info + socials, validated form with floating labels and loading -> success, map, FAQ accordion.
import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, Check, Plus } from 'lucide-react'
import { FAQ } from '../data/content'
import { SocialLinks } from './Social'

const INFO = [
  { icon: MapPin, label: 'Visit the farm', text: '14 Meadow Lane, Wildflower Valley, Kent TN27 0AB' },
  { icon: Phone, label: 'Call us', text: '+44 20 7946 0123' },
  { icon: Mail, label: 'Email', text: 'hello@honeylab.co' },
  { icon: Clock, label: 'Working hours', text: 'Mon–Fri 8:00–18:00 · Sat 9:00–14:00' },
]
const FIELDS = [
  { name: 'name', label: 'Your name', type: 'text', auto: 'name' },
  { name: 'email', label: 'Email address', type: 'email', auto: 'email' },
  { name: 'phone', label: 'Phone (optional)', type: 'tel', auto: 'tel' },
  { name: 'subject', label: 'Subject', type: 'text', auto: 'off' },
]
const EMPTY = { name: '', email: '', phone: '', subject: '', message: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please tell us your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = 'Please enter a valid email.'
  if (v.phone && !/^[+\d\s()-]{7,}$/.test(v.phone)) e.phone = 'Please enter a valid phone number.'
  if (v.subject.trim().length < 3) e.subject = 'Please add a short subject.'
  if (v.message.trim().length < 10) e.message = 'Your message should be at least 10 characters.'
  return e
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <div className="faq">
      <h3 className="h2 center" style={{ fontSize: 'clamp(1.8rem,3.5vw,2.6rem)' }} data-reveal="text">Frequently <em>Asked</em></h3>
      {FAQ.map((f, i) => (
        <div className="faq__item" key={f.q}>
          <button className="faq__q" id={`faq-q-${i}`} aria-expanded={open === i} aria-controls={`faq-a-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
            {f.q} <Plus size={22} aria-hidden="true" />
          </button>
          <div className={`faq__a${open === i ? ' is-open' : ''}`} id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
            <div><p>{f.a}</p></div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success

  const change = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }
  const submit = (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) return
    setStatus('loading')
    // Demo backend: simulate a network request.
    setTimeout(() => { setStatus('success'); setValues(EMPTY); setTimeout(() => setStatus('idle'), 4000) }, 1400)
  }
  const field = (f, area) => (
    <div key={f.name} className={`field${area ? ' field--full' : ''}${errors[f.name] ? ' has-error' : ''}`}>
      {area
        ? <textarea id={`c-${f.name}`} name={f.name} placeholder=" " value={values[f.name]} onChange={change} aria-invalid={!!errors[f.name]} aria-describedby={`c-${f.name}-err`} />
        : <input id={`c-${f.name}`} name={f.name} type={f.type} autoComplete={f.auto} placeholder=" " value={values[f.name]} onChange={change} aria-invalid={!!errors[f.name]} aria-describedby={`c-${f.name}-err`} />}
      <label htmlFor={`c-${f.name}`}>{f.label}</label>
      <span className="err" id={`c-${f.name}-err`}>{errors[f.name]}</span>
    </div>
  )

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="center">
          <span className="eyebrow" data-reveal="up">Say hello</span>
          <h2 className="h2" data-reveal="text">Get in <em>Touch</em></h2>
          <p className="lead" data-reveal="up">Questions about a jar, a gift or a farm visit? Our beekeepers reply within one working day.</p>
        </div>
        <div className="contact__grid">
          <div data-reveal="up">
            <ul className="info">
              {INFO.map(({ icon: Icon, label, text }) => (
                <li key={label}><span className="hex-icon"><Icon size={20} aria-hidden="true" /></span><div><b>{label}</b>{text}</div></li>
              ))}
            </ul>
            <SocialLinks />
            <div className="map">
              <iframe title="HONEY LAB farm location" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=Biddenden,Kent,UK&output=embed" />
            </div>
          </div>
          <form className="form" onSubmit={submit} noValidate data-reveal="up" aria-label="Contact form">
            {FIELDS.map((f) => field(f))}
            {field({ name: 'message', label: 'Your message' }, true)}
            <div className="field--full">
              <button className="btn" type="submit" disabled={status === 'loading'} aria-live="polite">
                {status === 'loading' && <><span className="spinner" aria-hidden="true" /> Sending…</>}
                {status === 'success' && <><Check size={18} aria-hidden="true" /> Message sent — thank you!</>}
                {status === 'idle' && <>Send Message <Send size={18} aria-hidden="true" /></>}
              </button>
            </div>
          </form>
        </div>
        <Faq />
      </div>
    </section>
  )
}
