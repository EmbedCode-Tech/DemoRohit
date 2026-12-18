import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function Scene3D() {
  const mount = useRef(null)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || window.innerWidth < 700 || !mount.current) return
    const host = mount.current
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100)
    camera.position.z = 28
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.setSize(window.innerWidth, window.innerHeight)
    host.appendChild(renderer.domElement)
    const count = 220
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - .5) * 42
      positions[i * 3 + 1] = (Math.random() - .5) * 26
      positions[i * 3 + 2] = (Math.random() - .5) * 16
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const material = new THREE.PointsMaterial({ color: 0xb6a0ff, size: .045, transparent: true, opacity: .7 })
    const stars = new THREE.Points(geometry, material)
    scene.add(stars)
    let raf
    const animate = () => {
      stars.rotation.y += .00035
      stars.rotation.x += .00012
      renderer.render(scene, camera)
      raf = requestAnimationFrame(animate)
    }
    animate()
    const resize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); geometry.dispose(); material.dispose(); renderer.dispose(); host.removeChild(renderer.domElement) }
  }, [])
  return <div className="scene3d" ref={mount} aria-hidden="true" />
}