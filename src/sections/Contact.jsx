import { useState } from 'react'
import { profile } from '../data'
import { ArrowUpRight, Instagram, Linkedin, Github, Send } from 'lucide-react'

const emptyForm = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState(null)

  const update = (event) => {
    const { name, value } = event.target
    setForm(previous => ({ ...previous, [name]: value }))
    setStatus(null)
  }

  const submit = (event) => {
    event.preventDefault()
    const name = form.name.trim()
    const email = form.email.trim()
    const message = form.message.trim()
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
      setStatus({ error: true, text: 'Please enter your name, a valid email and a message.' })
      return
    }
    // Demo only: connect a real form endpoint here before accepting messages.
    setStatus({ error: false, text: 'Validation successful! This demo does not send email.' })
    setForm(emptyForm)
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="section-top reveal"><p className="eyebrow">CONTACT</p></div>
      <div className="contact-layout">
        <div className="contact-intro reveal">
          <h2 className="contact-heading">Let’s make<br /><em>it happen.</em></h2>
          <p className="body-muted">Have a project, an idea, or just want to say hi?</p>
          <a className="email-link" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={18} /></a>
          <div className="social-links">
            <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin /></a>
            <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github /></a>
            <a href={profile.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram /></a>
          </div>
        </div>
        <form className="contact-form reveal" onSubmit={submit} noValidate>
          <label>Your name<input name="name" autoComplete="name" required value={form.name} onChange={update} placeholder="What should I call you?" /></label>
          <label>Your email<input name="email" type="email" autoComplete="email" required value={form.email} onChange={update} placeholder="you@example.com" /></label>
          <label>Your message<textarea name="message" rows={4} required value={form.message} onChange={update} placeholder="Tell me a little about it..." /></label>
          <button className="button button-primary" type="submit">Send message <Send size={16} /></button>
          {status && <p className={`form-status ${status.error ? 'form-error' : ''}`} role={status.error ? 'alert' : 'status'}>{status.text}</p>}
          <p className="form-note">Demo form — messages are not sent.</p>
        </form>
      </div>
    </section>
  )
}
