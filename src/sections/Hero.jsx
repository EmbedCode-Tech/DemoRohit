import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { profile } from '../data'
import Walker from '../components/Walker'

export default function Hero({ ready }) {
  const root = useRef(null)

  useLayoutEffect(() => {
    if (!ready || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const walker = root.current.querySelector('.walker')
      const width = root.current.clientWidth
      gsap.set(walker, { x: width * 0.94, opacity: 0 })
      gsap.set('.scroll-cue', { autoAlpha: 0, y: 12 })
      const tl = gsap.timeline()
      tl.fromTo('.hero-kicker, .hero-title, .hero-role, .hero-copy, .hero-actions',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out' }
      )
      tl.set(walker, { opacity: 1 })
      tl.add(() => walker.classList.add('walking'))
      tl.to(walker, { x: 0, duration: 4.5, ease: 'none' })
      tl.add(() => walker.classList.remove('walking'))
      tl.to('.scroll-cue', { autoAlpha: 1, y: 0, duration: 0.5 })
    }, root)
    return () => {
      root.current?.querySelector('.walker')?.classList.remove('walking')
      ctx.revert()
    }
  }, [ready])

  return (
    <section ref={root} className="section hero" id="home">
      <div className="hero-orb orb-one" />
      <div className="hero-orb orb-two" />
      <div className="hero-content">
        <p className="eyebrow hero-kicker"><span className="status-dot" /> AVAILABLE FOR SELECT PROJECTS</p>
        <h1 className="hero-title">Hello, I’m<br /><em>{profile.name}</em><span className="title-star">✳</span></h1>
        <p className="hero-role">{profile.role}</p>
        <p className="hero-copy">{profile.tagline}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
          <a className="text-link" href="#about">A little about me <span>↘</span></a>
        </div>
      </div>
      <Walker />
      <a className="scroll-cue" href="#about"><span>Scroll down</span><ArrowDown size={16} /></a>
    </section>
  )
}
