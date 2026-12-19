import { profile, skills } from '../data'
import { ArrowUpRight } from 'lucide-react'
import portrait from '../assets/character/laptop-portrait.webp'

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-top reveal"><p className="eyebrow">ABOUT ME</p></div>
      <div className="about-grid">
        <div className="about-image-wrap reveal">
          <img className="about-character-portrait" src={portrait} alt={`Portrait of ${profile.name}, the fictional demo character`} loading="lazy" width="1000" height="1250" />
        </div>
        <div className="about-copy reveal">
          <h2 className="section-heading">Curious by nature.<br /><em>Creative by choice.</em></h2>
          <p className="body-large">{profile.bio}</p>
          <p className="body-muted">My approach blends clean code, thoughtful design and meaningful interactions.</p>
          <div className="skills-wrap">
            <p className="eyebrow">MY CREATIVE TOOLKIT</p>
            <div className="skill-list">{skills.map(skill => <span key={skill}>{skill}</span>)}</div>
          </div>
          <a className="text-link" href="#contact">Let’s create something <ArrowUpRight size={15} /></a>
        </div>
      </div>
    </section>
  )
}
