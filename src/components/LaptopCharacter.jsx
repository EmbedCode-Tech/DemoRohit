import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Pause, Play } from 'lucide-react'
import portrait from '../assets/character/laptop-portrait.webp'
import poses from '../assets/character/laptop-poses.webp'

gsap.registerPlugin(ScrollTrigger)

const motionQuery = '(min-width: 851px) and (min-height: 681px) and (prefers-reduced-motion: no-preference)'
const spritePositions = ['0% 0%', '100% 0%', '0% 100%', '100% 100%']

function supportsMotion() {
  return window.matchMedia(motionQuery).matches &&
    (!navigator.hardwareConcurrency || navigator.hardwareConcurrency > 2) &&
    (!navigator.deviceMemory || navigator.deviceMemory > 2) &&
    !navigator.connection?.saveData
}

// The higher-resolution still remains visible on small or low-power devices.
export function useCharacterMotion() {
  const [enabled, setEnabled] = useState(supportsMotion)
  useEffect(() => {
    const query = window.matchMedia(motionQuery)
    const update = () => setEnabled(supportsMotion())
    query.addEventListener('change', update)
    navigator.connection?.addEventListener?.('change', update)
    return () => {
      query.removeEventListener('change', update)
      navigator.connection?.removeEventListener?.('change', update)
    }
  }, [])
  return enabled
}

// A small, local four-pose photographic sprite — not an actual human rig
// or video. GSAP scrubs and blends adjacent poses and adds subtle depth.
export default function LaptopCharacter({ ready, sectionRef, enabled }) {
  const root = useRef(null)
  const visual = useRef(null)
  const position = useRef(2)
  const [assetReady, setAssetReady] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (!enabled) {
      setAssetReady(false)
      return
    }
    let cancelled = false
    const image = new Image()
    image.onload = () => { if (!cancelled) setAssetReady(true) }
    image.onerror = () => { if (!cancelled) setAssetReady(false) }
    image.src = poses
    return () => { cancelled = true; image.onload = null; image.onerror = null }
  }, [enabled])

  useLayoutEffect(() => {
    if (!enabled || !assetReady || !root.current) return
    const element = root.current
    const visualElement = visual.current
    const layers = [...element.querySelectorAll('.laptop-pose')]
    if (layers.length !== 4) return

    // Keep the lower frame opaque and blend the next frame over it.
    // A short blend minimizes ghosting in the face and fingers.
    const state = { frame: position.current }
    const render = () => {
      const frame = gsap.utils.clamp(0, 3, state.frame)
      const lower = Math.floor(frame)
      const blend = gsap.utils.clamp(0, 1, (frame - lower - 0.2) / 0.6)
      const easedBlend = blend * blend * (3 - 2 * blend)
      layers.forEach((layer, i) => {
        layer.style.opacity = i === lower ? '1' : i === lower + 1 ? String(easedBlend) : '0'
      })
      position.current = frame
      element.dataset.frame = frame.toFixed(3)
    }
    render()
    if (!ready || paused || !sectionRef.current) return

    const idle = gsap.timeline({ repeat: -1, paused: true, defaults: { ease: 'sine.inOut', onUpdate: render } })
    idle.to(state, { frame: 1, duration: 0.95 }, '+=1.8')
      .to(state, { frame: 0, duration: 0.95 })
      .to(state, { frame: 1, duration: 0.95 }, '+=1.5')
      .to(state, { frame: 2, duration: 0.95 }, '+=0.35')
      .to(state, { frame: 3, duration: 0.8 }, '+=1.6')
      .to(state, { frame: 2, duration: 0.8 }, '+=0.6')

    let scrollTween = null
    let top = false
    const follow = (progress, active) => {
      if (document.hidden) {
        idle.pause()
        scrollTween?.kill()
        return
      }
      // Idle only while the pinned hero is at the beginning.
      if (progress <= 0.002) {
        if (!top) {
          top = true
          scrollTween?.kill()
          idle.invalidate().restart()
        }
        return
      }
      if (top) idle.pause()
      top = false
      idle.pause()
      const frame = progress < 0.45
        ? 2 * (1 - progress / 0.45)
        : 3 * ((progress - 0.45) / 0.55)
      scrollTween?.kill()
      if (active) {
        scrollTween = gsap.to(state, { frame, duration: 0.35, ease: 'power2.out', onUpdate: render })
      } else {
        state.frame = frame
        render()
      }
    }
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom bottom',
      invalidateOnRefresh: true,
      onUpdate: self => follow(self.progress, self.isActive),
      onRefresh: self => follow(self.progress, self.isActive),
      onLeave: self => follow(self.progress, false),
      onLeaveBack: self => follow(self.progress, false),
    })
    follow(trigger.progress, trigger.isActive)

    const tiltX = gsap.quickTo(visualElement, 'rotationX', { duration: 0.65, ease: 'power3.out' })
    const tiltY = gsap.quickTo(visualElement, 'rotationY', { duration: 0.65, ease: 'power3.out' })
    const onPointer = event => {
      if (event.pointerType !== 'mouse') return
      const bounds = element.getBoundingClientRect()
      tiltX((0.5 - (event.clientY - bounds.top) / bounds.height) * 3)
      tiltY(((event.clientX - bounds.left) / bounds.width - 0.5) * 3)
    }
    const resetTilt = () => { tiltX(0); tiltY(0) }
    const visibility = () => {
      if (document.hidden) {
        idle.pause()
        scrollTween?.kill()
      } else {
        top = false
        follow(trigger.progress, trigger.isActive)
      }
    }
    element.addEventListener('pointermove', onPointer)
    element.addEventListener('pointerleave', resetTilt)
    document.addEventListener('visibilitychange', visibility)

    return () => {
      trigger.kill()
      idle.kill()
      scrollTween?.kill()
      element.removeEventListener('pointermove', onPointer)
      element.removeEventListener('pointerleave', resetTilt)
      document.removeEventListener('visibilitychange', visibility)
      gsap.killTweensOf(visualElement)
      gsap.set(visualElement, { clearProps: 'transform' })
    }
  }, [ready, sectionRef, enabled, assetReady, paused])

  return (
    <div ref={root} className="laptop-character" data-motion={enabled && assetReady ? (paused ? 'paused' : 'animated') : 'static'}>
      <div className="laptop-visual" ref={visual}>
        <div className="laptop-photo">
          <img className="laptop-still" src={portrait} alt="Fictional female developer in a white shirt at her laptop" width="1000" height="1250" fetchPriority="high" />
          {enabled && assetReady && (
            <div className="laptop-poses" aria-hidden="true">
              {spritePositions.map((backgroundPosition, index) => (
                <div key={index} className="laptop-pose"
                  style={{ backgroundImage: `url("${poses}")`, backgroundPosition, opacity: index === 2 ? 1 : 0 }} />
              ))}
            </div>
          )}
        </div>
      </div>
      {enabled && assetReady && (
        <div className="laptop-controls">
          <span className="laptop-scroll-hint">Scroll to animate</span>
          <button type="button" className="laptop-motion-button" aria-label={paused ? 'Resume character animation' : 'Pause character animation'}
            onClick={() => setPaused(value => !value)}>
            {paused ? <Play size={14} /> : <Pause size={14} />}
            {paused ? 'Resume' : 'Pause'}
          </button>
        </div>
      )}
    </div>
  )
}
