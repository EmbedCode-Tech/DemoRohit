import { profile, skills, handleImageError } from '../data'
import { ArrowUpRight } from 'lucide-react'

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-top reveal"><p className="eyebrow">ABOUT ME</p></div>
      <div className="about-grid">
        <div className="about-image-wrap reveal">
          {/* Replace the profile portrait in src/data.js. */}
          <img src={profile.portrait} alt={`Demo portrait for ${profile.name}`}
            loading="lazy" decoding="async" onError={handleImageError} />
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
