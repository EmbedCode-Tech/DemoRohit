import { profile, skills } from '../data'
import { ArrowUpRight } from 'lucide-react'

export default function About() {
  return <section className="section about-section" id="about">
    <div className="section-top reveal"><p className="eyebrow">01 — THE PERSON BEHIND THE PIXELS</p><span className="section-number">A LITTLE INTRO</span></div>
    <div className="about-grid">
      <div className="about-image-wrap reveal"><img src={profile.portrait} alt="Portrait placeholder for Her Name" /><div className="image-label">A FACE TO THE NAME <span>↗</span></div><div className="image-stamp">CREATIVE<br/>MIND<br/><b>✳</b></div></div>
      <div className="about-copy reveal"><h2 className="section-heading">Curious by nature.<br/><em>Creative by choice.</em></h2><p className="body-large">{profile.bio}</p><p className="body-muted">My approach blends clean code, thoughtful design and meaningful interactions. I’m always learning, experimenting and looking for the next interesting challenge.</p>
        <div className="skills-wrap"><p className="eyebrow">MY CREATIVE TOOLKIT</p><div className="skill-list">{skills.map(s => <span key={s}>{s}</span>)}</div></div>
        <a className="text-link" href="#contact">Let’s create something <ArrowUpRight size={15}/></a>
      </div>
    </div>
  </section>
}