import { experience } from '../data'

export default function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="section-top reveal"><p className="eyebrow">EXPERIENCE</p></div>
      <div className="experience-intro reveal">
        <h2 className="section-heading">A few chapters<br /><em>along the way.</em></h2>
        <p className="body-muted">Every role has added a new perspective and a new reason to keep creating.</p>
      </div>
      <div className="timeline">
        {experience.map((item, index) => (
          <article className="timeline-item reveal" key={`${item.company}-${item.role}`}>
            <div className="timeline-marker" aria-hidden="true"><span>{index + 1}</span></div>
            <div className="timeline-date">{item.dates}</div>
            <div className="timeline-main">
              <h3>{item.role}</h3>
              <p className="timeline-company">{item.company}</p>
              <p className="body-muted">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
