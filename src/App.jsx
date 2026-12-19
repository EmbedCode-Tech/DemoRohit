import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import Loader from './components/Loader'
import Hero from './sections/Hero'
import About from './sections/About'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Contact from './sections/Contact'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)
const Scene3D = lazy(() => import('./components/Scene3D'))

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [enable3D] = useState(() =>
    window.innerWidth >= 700 &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
    (!navigator.hardwareConcurrency || navigator.hardwareConcurrency > 2) &&
    (!navigator.deviceMemory || navigator.deviceMemory > 2)
  )
  const finishLoading = useCallback(() => setLoaded(true), [])

  useEffect(() => {
    if (!loaded) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    lenis.on('scroll', ScrollTrigger.update)

    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)

    // All internal links share the same smooth scrolling behavior.
    const handleLink = (event) => {
      if (event.defaultPrevented || event.button !== 0 ||
          event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      const link = event.target.closest?.('a[href^="#"]')
      if (!link) return
      const hash = link.getAttribute('href')
      const target = document.getElementById(hash.slice(1))
      if (!target) return
      event.preventDefault()
      lenis.scrollTo(target)
      window.history.replaceState(null, '', hash)
    }

    document.addEventListener('click', handleLink)
    const hashTarget = document.getElementById(window.location.hash.slice(1))
    if (hashTarget) lenis.scrollTo(hashTarget, { immediate: true })

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.reveal').forEach((element) => {
        gsap.fromTo(element, { y: 36, opacity: 0 }, {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 90%', once: true },
        })
      })
    })
    ScrollTrigger.refresh()

    return () => {
      document.removeEventListener('click', handleLink)
      gsap.ticker.remove(tick)
      ctx.revert()
      lenis.destroy()
    }
  }, [loaded])

  return (
    <>
      {!loaded && <Loader onDone={finishLoading} />}
      {loaded && enable3D && <Suspense fallback={null}><Scene3D /></Suspense>}
      <Navbar />
      <main>
        <Hero ready={loaded} />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
