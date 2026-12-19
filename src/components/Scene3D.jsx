import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function Scene3D() {
  const mount = useRef(null)

  useEffect(() => {
    const host = mount.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!host || reduced || window.innerWidth < 700 ||
        (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) ||
        (navigator.deviceMemory && navigator.deviceMemory <= 2)) return

    let renderer
    try {
      // WebGL is optional: unsupported devices continue without the 3D scene.
      const canvas = document.createElement('canvas')
      const context = canvas.getContext('webgl2', { alpha: true, antialias: false })
      if (!context) return
      renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: false })
    } catch {
      return
    }

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100)
    camera.position.z = 28
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    host.appendChild(renderer.domElement)

    const positions = new Float32Array(220 * 3)
    for (let i = 0; i < positions.length; i += 3) {
      positions[i] = (Math.random() - 0.5) * 42
      positions[i + 1] = (Math.random() - 0.5) * 26
      positions[i + 2] = (Math.random() - 0.5) * 16
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const material = new THREE.PointsMaterial({
      color: 0xb6a0ff, size: 0.055, transparent: true, opacity: 0.7,
    })
    const stars = new THREE.Points(geometry, material)
    scene.add(stars)

    const resize = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }
    resize()
    window.addEventListener('resize', resize)

    let frame
    const animate = () => {
      frame = requestAnimationFrame(animate)
      if (document.hidden || window.innerWidth < 700 || window.scrollY > window.innerHeight) return
      stars.rotation.y += 0.00035
      stars.rotation.x += 0.00012
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={mount} className="scene3d" aria-hidden="true" />
}
