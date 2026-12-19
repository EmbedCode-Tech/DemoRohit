import { useEffect } from 'react'
import { profile } from '../data'

export default function Loader({ onDone }) {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // The loader always unmounts even if an animation is interrupted.
    const timer = window.setTimeout(onDone, reduced ? 0 : 1300)
    return () => window.clearTimeout(timer)
  }, [onDone])

  return (
    <div className="loader-screen" role="status" aria-label="Loading portfolio">
      <div className="loader-word">{profile.name}<span>.</span></div>
      <div className="loader-track"><i /></div>
      <small>Loading portfolio</small>
    </div>
  )
}
