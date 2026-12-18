import { useEffect } from 'react'
import gsap from 'gsap'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { profile } from '../data'
import Walker from '../components/Walker'

export default function Hero({ ready }) {
  useEffect(() => {
    if (!ready) return
    const tl = gsap.timeline()
    tl.fromTo('.hero-kicker, .hero-title, .hero-copy, .hero-actions', { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: .8, stagger: .12, ease: 'power3.out' })
    tl.fromTo('.walker', { x: '48vw', opacity: 0 }, { x: '-10vw', opacity: 1, duration: 4.8, ease: 'power1.inOut' }, '-=.2')
    tl.to('.scroll-cue', { opacity: 1, y: 0, duration: .6 }, '-=.2')
  }, [ready])

  return <section className="section hero" id="home">
    <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
    <div className="hero-content">
      <p className="eyebrow hero-kicker"><span className="status-dot" /> AVAILABLE FOR SELECT PROJECTS</p>
      <h1 className="hero-title">Hello, I’m<br /><em>{profile.name}</em><span className="title-star">✳</span></h1>
      <p className="hero-role">{profile.role}</p>
      <p className="hero-copy">{profile.tagline}</p>
      <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a><a className="text-link" href="#about">A little about me <span>↘</span></a></div>
    </div>
    <div className="hero-index"><span>01 / 05</span><span>SCROLL TO EXPLORE</span></div>
    <Walker />
    <a className="scroll-cue" href="#about"><span>Scroll down</span><ArrowDown size={16} /></a>
    <div className="hero-side-note">DESIGN MINDED · DETAIL OBSESSED</div>
  </section>
}