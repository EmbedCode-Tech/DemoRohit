import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { profile } from '../data'
import CharacterTurntable, { useCharacterMotion } from '../components/CharacterTurntable'

export default function Hero({ ready }) {
  const root = useRef(null)
  const track = useRef(null)
  const characterMotion = useCharacterMotion()

  useLayoutEffect(() => {
    if (!ready || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.hero-kicker, .hero-title, .hero-role, .hero-copy, .hero-actions, .hero-next-link', {
        y: 22, opacity: 0, duration: 0.75, stagger: 0.08, ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
      gsap.from('.turntable-character', {
        opacity: 0, y: 35, scale: 0.98, duration: 1,
        ease: 'power3.out', clearProps: 'transform,opacity',
      })
    }, root)
    return () => ctx.revert()
  }, [ready])

  return (
    <section ref={root} className={`section hero hero--turntable ${characterMotion.enabled ? "hero--animated" : ""} ${characterMotion.pinned ? "hero--desktop-pin" : ""}`} id="home">
      <div className="hero-stage">
        <div className="hero-orb orb-one" aria-hidden="true" />
        <div className="hero-orb orb-two" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow hero-kicker"><span className="status-dot" /> AVAILABLE FOR SELECT PROJECTS</p>
          <h1 className="hero-title">Hello, I’m<br /><em>{profile.name}</em></h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-copy">{profile.tagline}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
            <a className="text-link" href="#about">About me <ArrowUpRight size={15} /></a>
          </div>
          <a className="hero-next-link" href="#about"><ArrowDown size={16} /> Explore the portfolio</a>
        </div>
        <div className="turntable-track" ref={track}>
          <CharacterTurntable ready={ready} sectionRef={root} trackRef={track} motion={characterMotion} />
        </div>
      </div>
    </section>
  )
}
