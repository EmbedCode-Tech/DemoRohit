import { useState } from 'react'
import { profile } from '../data'
import { ArrowUpRight, Instagram, Linkedin, Github, Send } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || !form.message.trim()) {
      setStatus('Please complete all fields with a valid email address.')
      return
    }
    setStatus('Thanks! Your message is ready. Connect this form to an email service to receive submissions.')
    setForm({ name: '', email: '', message: '' })
  }
  return <section className="section contact-section" id="contact">
    <div className="section-top reveal"><p className="eyebrow">04 — YOUR TURN</p><span className="section-number">SAY HELLO</span></div>
    <div className="contact-layout">
      <div className="contact-intro reveal"><p className="eyebrow">HAVE A GOOD ONE IN MIND?</p><h2 className="contact-heading">Let’s make<br/><em>it happen.</em></h2><p className="body-muted">Have a project, an idea, or just want to say hi? My inbox is always open.</p><a className="email-link" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={18}/></a>
        <div className="social-links"><a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href={profile.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram/></a></div>
      </div>
      <form className="contact-form reveal" onSubmit={submit} noValidate>
        <label>Your name<input name="name" value={form.name} onChange={update} placeholder="What should I call you?" /></label>
        <label>Your email<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" /></label>
        <label>Your message<textarea name="message" rows="4" value={form.message} onChange={update} placeholder="Tell me a little about it..." /></label>
        <button className="button button-primary" type="submit">Send message <Send size={16}/></button>
        {status && <p className="form-status" role="status">{status}</p>}
        <p className="form-note">DEMO FORM · CONNECT A FORM SERVICE TO RECEIVE MESSAGES</p>
      </form>
    </div>
  </section>
}