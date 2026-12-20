import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Pause, Play } from 'lucide-react'
import portrait from '../assets/character/rotation/poster.webp'
import manifest from '../assets/character/rotation/manifest.json'

gsap.registerPlugin(ScrollTrigger)

// Frames are extracted from the supplied 360° video. Vite fingerprints the
// local WebP sheets and rewrites their URLs for the GitHub Pages base path.
const sheets = Object.entries(import.meta.glob('../assets/character/rotation/sheet-*.webp', {
  eager: true, query: '?url', import: 'default',
})).sort(([a], [b]) => a.localeCompare(b)).map(([, url]) => url)
const { width, height, cols, framesPerSheet, frameCount, fps } = manifest
const lastFrame = frameCount - 1
const pinnedQuery = '(min-width: 851px) and (min-height: 681px)'
const reduceQuery = '(prefers-reduced-motion: reduce)'

function motionSettings() {
  const enabled = !window.matchMedia(reduceQuery).matches &&
    (!navigator.hardwareConcurrency || navigator.hardwareConcurrency > 2) &&
    (!navigator.deviceMemory || navigator.deviceMemory > 2) &&
    !navigator.connection?.saveData
  return { enabled, pinned: enabled && window.matchMedia(pinnedQuery).matches }
}

export function useCharacterMotion() {
  const [settings, setSettings] = useState(motionSettings)
  useEffect(() => {
    const queries = [window.matchMedia(pinnedQuery), window.matchMedia(reduceQuery)]
    const update = () => setSettings(motionSettings())
    queries.forEach(q => q.addEventListener('change', update))
    navigator.connection?.addEventListener?.('change', update)
    return () => {
      queries.forEach(q => q.removeEventListener('change', update))
      navigator.connection?.removeEventListener?.('change', update)
    }
  }, [])
  return settings
}

export default function CharacterTurntable({ ready, sectionRef, motion }) {
  const root = useRef(null)
  const canvas = useRef(null)
  const slider = useRef(null)
  const frame = useRef(0)
  const renderRef = useRef(null)
  const playTween = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [assetReady, setAssetReady] = useState(false)
  const [failed, setFailed] = useState(false)

  const stop = () => {
    playTween.current?.kill()
    playTween.current = null
    setPlaying(false)
  }

  useEffect(() => {
    if (!motion.enabled || !canvas.current || !root.current) {
      setAssetReady(false)
      return
    }

    setFailed(false)
    const ctx = canvas.current.getContext('2d', { alpha: false })
    if (!ctx) { setFailed(true); return }
    let alive = true
    let wanted = 0
    let lastDrawn = -1
    const cache = new Map()

    // A small, bounded image cache avoids keeping the full video sequence
    // decoded in memory. The browser can cache compressed WebP files.
    function trim(keep) {
      for (const [index, item] of cache) {
        if (!keep.has(index) && item.loaded) {
          cache.delete(index)
        }
      }
    }

    function load(index) {
      if (index < 0 || index >= sheets.length || cache.has(index)) return
      const image = new Image()
      const item = { image, loaded: false }
      cache.set(index, item)
      image.decoding = 'async'
      image.onload = () => {
        if (!alive) return
        item.loaded = true
        if (Math.floor(wanted / framesPerSheet) === index) draw()
        else trim(neighbors(Math.floor(wanted / framesPerSheet)))
      }
      image.onerror = () => {
        if (!alive) return
        cache.delete(index)
        if (index === 0 && lastDrawn < 0) setFailed(true)
      }
      image.src = sheets[index]
    }

    function neighbors(index) {
      return new Set([index - 1, index, index + 1])
    }

    function draw() {
      const index = Math.floor(wanted / framesPerSheet)
      const item = cache.get(index)
      if (!item?.loaded || wanted === lastDrawn) return
      const n = wanted % framesPerSheet
      ctx.drawImage(item.image, (n % cols) * width, Math.floor(n / cols) * height,
        width, height, 0, 0, width, height)
      lastDrawn = wanted
      if (root.current) root.current.dataset.frame = String(wanted)
      setAssetReady(true)
    }

    function render(value) {
      if (!alive) return
      wanted = Math.max(0, Math.min(lastFrame, Math.round(value)))
      frame.current = wanted
      if (slider.current) slider.current.value = String(wanted)
      const index = Math.floor(wanted / framesPerSheet)
      load(index)
      draw()
      load(index + 1)
      load(index - 1)
      trim(neighbors(index))
    }
    renderRef.current = render
    render(0)
    return () => {
      alive = false
      cache.forEach(item => { item.image.onload = null; item.image.onerror = null })
      cache.clear()
      renderRef.current = null
      playTween.current?.kill()
      playTween.current = null
      setPlaying(false)
    }
  }, [motion.enabled])

  useEffect(() => {
    if (!ready || !motion.pinned || !sectionRef.current) return
    let previous = -1
    const follow = self => {
      if (Math.abs(self.progress - previous) < .0001) return
      previous = self.progress
      stop()
      renderRef.current?.(self.progress * lastFrame)
    }
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom bottom',
      invalidateOnRefresh: true,
      onUpdate: follow,
      onRefresh: follow,
    })
    follow(trigger)
    return () => trigger.kill()
  }, [ready, motion.pinned, sectionRef])

  useEffect(() => {
    const handleVisibility = () => { if (document.hidden) stop() }
    document.addEventListener('visibilitychange', handleVisibility)
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [])

  function togglePlay() {
    if (playing) { stop(); return }
    if (!renderRef.current) return
    const start = frame.current >= lastFrame - 1 ? 0 : frame.current
    const state = { value: start }
    renderRef.current(start)
    setPlaying(true)
    playTween.current = gsap.to(state, {
      value: lastFrame,
      duration: (lastFrame - start) / fps,
      ease: 'none',
      onUpdate: () => renderRef.current?.(state.value),
      onComplete: () => { playTween.current = null; setPlaying(false) },
    })
  }

  const animated = motion.enabled && assetReady && !failed
  return (
    <div className="turntable-character" ref={root} data-motion={animated ? 'animated' : 'static'} data-frame="0">
      <div className="turntable-visual">
        <div className="turntable-photo">
          <img className="turntable-still" src={portrait} alt="Fictional AI-generated woman in a white shirt against a gray studio background" width={width} height={height} fetchPriority="high" />
          {motion.enabled && (
            <canvas className="turntable-canvas" ref={canvas} width={width} height={height}
              aria-hidden="true" style={{ visibility: animated ? 'visible' : 'hidden' }} />
          )}
        </div>
      </div>
      {motion.enabled && !failed && (
        <div className="turntable-controls">
          <div className="turntable-control-row">
            <span className="turntable-scroll-hint">{motion.pinned ? 'Scroll to rotate' : 'Drag to rotate'}</span>
            <button type="button" className="turntable-motion-button" onClick={togglePlay} disabled={!animated}>
              {playing ? <Pause size={14} /> : <Play size={14} />}
              {playing ? 'Pause rotation' : 'Play rotation'}
            </button>
          </div>
          <input ref={slider} className="turntable-range" type="range" min={0} max={lastFrame} defaultValue={0}
            aria-label="Character rotation progress" disabled={!animated}
            onChange={event => { stop(); renderRef.current?.(Number(event.target.value)) }} />
        </div>
      )}
      {failed && <p className="turntable-scroll-hint">Rotation unavailable. Showing portrait.</p>}
    </div>
  )
}
