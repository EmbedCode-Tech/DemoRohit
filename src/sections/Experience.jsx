import { experience } from '../data'
export default function Experience() {
  return <section className="section experience-section" id="experience">
    <div className="section-top reveal"><p className="eyebrow">02 — THE JOURNEY SO FAR</p><span className="section-number">EXPERIENCE</span></div>
    <div className="experience-intro reveal"><h2 className="section-heading">A few chapters<br/><em>along the way.</em></h2><p className="body-muted">Every role has added a new perspective, a new skill and a new reason to keep creating.</p></div>
    <div className="timeline">{experience.map((item, i) => <article className="timeline-item reveal" key={item.company}><div className="timeline-marker"><span>0{i+1}</span></div><div className="timeline-date">{item.dates}</div><div className="timeline-main"><h3>{item.role}</h3><p className="timeline-company">{item.company}</p><p className="body-muted">{item.description}</p></div><span className="timeline-arrow">↗</span></article>)}</div>
  </section>
}