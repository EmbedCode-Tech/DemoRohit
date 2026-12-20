import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import portrait from '../assets/character/rotation/hero-poster.webp'
import manifest from '../assets/character/rotation/manifest.json'

gsap.registerPlugin(ScrollTrigger)

// Frames are extracted from the supplied 360° video. Vite fingerprints the
// local WebP sheets and rewrites their URLs for the GitHub Pages base path.
const sheets = Object.entries(import.meta.glob('../assets/character/rotation/sheet-*.webp', {
  eager: true, query: '?url', import: 'default',
})).sort(([a], [b]) => a.localeCompare(b)).map(([, url]) => url)
const { width, height, cols, framesPerSheet, frameCount } = manifest
const lastFrame = frameCount - 1
const pinnedQuery = '(min-width: 851px) and (min-height: 451px)'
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

export default function CharacterTurntable({ ready, sectionRef, trackRef, motion }) {
  const root = useRef(null)
  const canvas = useRef(null)
  const renderRef = useRef(null)
  const [assetReady, setAssetReady] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!motion.enabled || !canvas.current || !root.current) {
      setAssetReady(false)
      return
    }

    setFailed(false)
    const ctx = canvas.current.getContext('2d', { alpha: true })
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
      ctx.clearRect(0, 0, width, height)
      ctx.drawImage(item.image, (n % cols) * width, Math.floor(n / cols) * height,
        width, height, 0, 0, width, height)
      lastDrawn = wanted
      if (root.current) root.current.dataset.frame = String(wanted)
      setAssetReady(true)
    }

    function render(value) {
      if (!alive) return
      wanted = Math.max(0, Math.min(lastFrame, Math.round(value)))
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
    }
  }, [motion.enabled])

  // Scroll is the only animation controller. On desktop the full hero
  // stays pinned; on narrow or very short screens the portrait alone
  // sticks while the visitor scrolls through its dedicated track.
  useEffect(() => {
    if (!ready || !motion.enabled || !sectionRef.current || !trackRef.current || !root.current) return
    const section = sectionRef.current
    const track = trackRef.current
    const element = root.current
    const pinTop = () => Number.parseFloat(getComputedStyle(element).top) || 0
    let previous = -1
    const follow = self => {
      if (Math.abs(self.progress - previous) < .0001) return
      previous = self.progress
      renderRef.current?.(self.progress * lastFrame)
    }
    const trigger = ScrollTrigger.create({
      trigger: motion.pinned ? section : track,
      start: motion.pinned ? 'top top' : () => `top top+=${pinTop()}`,
      end: motion.pinned
        ? () => '+=' + Math.max(1, section.offsetHeight - section.querySelector('.hero-stage').offsetHeight)
        : () => '+=' + Math.max(1, track.offsetHeight - element.offsetHeight),
      invalidateOnRefresh: true,
      onUpdate: follow,
      onRefresh: follow,
    })
    follow(trigger)
    return () => trigger.kill()
  }, [ready, motion.enabled, motion.pinned, sectionRef, trackRef])

  const animated = motion.enabled && assetReady && !failed
  return (
    <div className="turntable-character" ref={root} data-motion={animated ? 'animated' : 'static'} data-frame="0">
      <div className="turntable-visual">
        <div className="turntable-photo">
          <img className="turntable-still" src={portrait} style={{ opacity: animated ? 0 : 1 }} alt="Fictional AI-generated woman in a white shirt against a gray studio background" width={width} height={height} fetchPriority="high" />
          {motion.enabled && (
            <canvas className="turntable-canvas" ref={canvas} width={width} height={height}
              aria-hidden="true" style={{ visibility: animated ? 'visible' : 'hidden' }} />
          )}
        </div>
      </div>

    </div>
  )
}
