import { projects } from '../data'
import { ArrowUpRight } from 'lucide-react'
export default function Projects() {
  return <section className="section projects-section" id="projects">
    <div className="section-top reveal"><p className="eyebrow">03 — SELECTED CREATIONS</p><span className="section-number">THE WORK</span></div>
    <div className="projects-heading reveal"><h2 className="section-heading">Ideas made<br/><em>tangible.</em></h2><p className="body-muted">A selection of experiments, collaborations and digital experiences. Hover to explore.</p></div>
    <div className="project-grid">{projects.map((p) => <article className="project-card reveal" key={p.number}>
      <a href={p.live} target="_blank" rel="noreferrer" className="project-image"><img src={p.image} alt={`${p.title} project preview`} /><span className="project-view">VIEW PROJECT <ArrowUpRight size={17}/></span><span className="project-number">{p.number}</span></a>
      <div className="project-meta"><div><p className="project-type">{p.type}</p><h3>{p.title}</h3></div><span className="project-arrow">↗</span></div>
      <div className="project-bottom"><span>{p.tech}</span><div><a href={p.live} target="_blank" rel="noreferrer">Live</a><a href={p.github} target="_blank" rel="noreferrer">GitHub</a></div></div>
    </article>)}</div>
  </section>
}