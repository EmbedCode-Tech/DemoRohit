import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile } from '../data'

const links = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Project', 'projects'],
  ['Contact', 'contact'],
]

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const sections = ['home', 'about', 'experience', 'projects', 'contact']
    const update = () => {
      const position = window.innerHeight * 0.4
      let current = 'home'
      for (const id of sections) {
        if (document.getElementById(id)?.getBoundingClientRect().top <= position) {
          current = id
        }
      }
      setActive(current === 'experience' ? 'about' : current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <header className="nav-wrap">
      <nav className="navbar" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <span className="brand-mark">{profile.name.charAt(0)}.</span>
          <span>{profile.name.toUpperCase()}</span>
        </a>
        <div id="nav-links" className={`nav-links ${open ? 'is-open' : ''}`}>
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </div>
        <a href="#contact" className="nav-cta" onClick={() => setOpen(false)}>
          Let’s talk <span>↗</span>
        </a>
        <button type="button" className="menu-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open} aria-controls="nav-links"
          onClick={() => setOpen(value => !value)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
    </header>
  )
}
