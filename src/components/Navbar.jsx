import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  ['Home', 'home'], ['About', 'about'], ['Project', 'projects'], ['Contact', 'contact']
]

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id) })
    }, { rootMargin: '-40% 0px -50% 0px' })
    links.forEach(([, id]) => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return <header className="nav-wrap">
    <nav className="navbar">
      <button className="brand" onClick={() => go('home')} aria-label="Go to home"><span className="brand-mark">H.</span><span>HER PORTFOLIO</span></button>
      <div className={`nav-links ${open ? 'is-open' : ''}`}>
        {links.map(([label, id]) => <button key={id} className={active === id ? 'active' : ''} onClick={() => go(id)}>{label}</button>)}
      </div>
      <a className="nav-cta" href="#contact" onClick={(e) => { e.preventDefault(); go('contact') }}>Let’s talk <span>↗</span></a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
    </nav>
  </header>
}