import { useEffect } from 'react'
import gsap from 'gsap'
export default function Loader({ onDone }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      gsap.to('.loader-screen', { opacity: 0, duration: 0.65, onComplete: onDone })
    }, 850)
    return () => clearTimeout(timer)
  }, [onDone])
  return <div className="loader-screen"><div className="loader-word">HER<span>.</span></div><div className="loader-track"><i /></div><small>CREATIVE PORTFOLIO · 2026</small></div>
}