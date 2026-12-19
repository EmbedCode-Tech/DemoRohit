import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const poses = [
  { name: 'Front', degrees: '0°' },
  { name: 'Side', degrees: '90°' },
  { name: 'Back', degrees: '180°' },
]

// The three photographic views share one local WebP sprite. This is
// a simulated turntable, not a rigged 3D character model.
export default function CharacterTurntable({ ready, sectionRef }) {
  const root = useRef(null)
  const [angle, setAngle] = useState(0)

  useLayoutEffect(() => {
    if (!ready || !root.current || !sectionRef.current) return
    const media = gsap.matchMedia()

    media.add({
      wide: '(min-width: 851px) and (min-height: 681px)',
      compact: '(max-width: 850px), (max-height: 680px)',
      reduced: '(prefers-reduced-motion: reduce)',
    }, ({ conditions }) => {
      // The buttons remain available when scroll animation is disabled.
      if (conditions.reduced) return

      let lastPose = -1
      const trigger = ScrollTrigger.create({
        trigger: conditions.wide ? sectionRef.current : root.current,
        start: conditions.wide ? 'top top' : 'top 72%',
        end: conditions.wide ? 'bottom bottom' : 'bottom 28%',
        invalidateOnRefresh: true,
        onUpdate: ({ progress }) => {
          const next = Math.min(2, Math.floor(progress * 3))
          if (next !== lastPose) {
            lastPose = next
            setAngle(next)
          }
        },
      })

      return () => trigger.kill()
    })

    return () => media.revert()
  }, [ready, sectionRef])

  useLayoutEffect(() => {
    if (!root.current) return
    const layers = Array.from(root.current.querySelectorAll('.character-pose'))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const tween = gsap.to(layers, {
      opacity: (index) => index === angle ? 1 : 0,
      duration: reduce ? 0 : 0.48,
      ease: 'power2.inOut',
      overwrite: true,
    })
    return () => tween.kill()
  }, [angle])

  return (
    <div className="character-turntable" ref={root}>
      <div className="character-frame" role="img"
        aria-label={`Photorealistic fictional woman in a white shirt, ${poses[angle].name.toLowerCase()} view`}>
        {poses.map((pose, index) => (
          <div key={pose.name}
            className={`character-pose character-pose--${index}`}
            aria-hidden="true" />
        ))}
      </div>
      <div className="character-controls" role="group" aria-label="Choose character view">
        {poses.map((pose, index) => (
          <button key={pose.name} type="button"
            className={`character-view-button ${angle === index ? 'is-active' : ''}`}
            aria-pressed={angle === index}
            onClick={() => setAngle(index)}>
            <span>{pose.name}</span>
            <span className="character-angle">{pose.degrees}</span>
          </button>
        ))}
      </div>
      <p className="character-help">Scroll to turn, or select a view.</p>
    </div>
  )
}
