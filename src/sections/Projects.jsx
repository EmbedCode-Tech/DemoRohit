import { projects, handleImageError } from '../data'
import { ArrowUpRight } from 'lucide-react'

export default function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="section-top reveal"><p className="eyebrow">SELECTED PROJECTS</p></div>
      <div className="projects-heading reveal">
        <h2 className="section-heading">Ideas made<br /><em>tangible.</em></h2>
        <p className="body-muted">A selection of experiments, collaborations and digital experiences.</p>
      </div>
      <div className="project-grid">
        {projects.map(project => (
          <article className="project-card reveal" key={project.number}>
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-image"
              aria-label={`View ${project.title} (opens in a new tab)`}>
              <img src={project.image} alt={`${project.title} preview`}
                loading="lazy" decoding="async" onError={handleImageError} />
              <span className="project-view">VIEW PROJECT <ArrowUpRight size={17} /></span>
            </a>
            <div className="project-meta">
              <div><p className="project-type">{project.type}</p><h3>{project.title}</h3></div>
            </div>
            <div className="project-bottom">
              <span>{project.tech}</span>
              <div>
                <a href={project.live} target="_blank" rel="noopener noreferrer">Live</a>
                <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
