import { useEffect, useRef } from 'react'
import { usePointerCapabilities } from '../../hooks/usePointerCapabilities'

const MAX_PARTICLES = 18
const PARTICLE_COLORS = [
  '34, 211, 238',
  '56, 189, 248',
  '139, 92, 246',
]

export default function CursorParticleTrail() {
  const { allowCustomCursor } = usePointerCapabilities()
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!allowCustomCursor) return undefined

    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resizeCanvas = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resizeCanvas()

    const particles = []
    let frameId = null
    let lastSpawnTime = 0
    let lastX = -999
    let lastY = -999

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height)

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.life -= p.decay

        if (p.life <= 0) {
          particles.splice(i, 1)
          continue
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.rgb}, ${(p.life * 0.65).toFixed(3)})`
        ctx.shadowColor = `rgba(${p.rgb}, 0.8)`
        ctx.shadowBlur = 8
        ctx.fill()
      }

      if (particles.length > 0) {
        frameId = window.requestAnimationFrame(renderFrame)
      } else {
        frameId = null
      }
    }

    const handlePointerMove = (event) => {
      const now = performance.now()
      const dx = event.clientX - lastX
      const dy = event.clientY - lastY
      const distSq = dx * dx + dy * dy

      if (now - lastSpawnTime < 28 || distSq < 90) return

      lastSpawnTime = now
      lastX = event.clientX
      lastY = event.clientY

      if (particles.length >= MAX_PARTICLES) {
        particles.shift()
      }

      particles.push({
        x: event.clientX,
        y: event.clientY,
        vx: (Math.random() - 0.5) * 0.65,
        vy: (Math.random() - 0.5) * 0.65 - 0.15,
        size: 1.6 + Math.random() * 1.4,
        life: 1,
        decay: 0.036 + Math.random() * 0.016,
        rgb: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
      })

      if (frameId === null) {
        frameId = window.requestAnimationFrame(renderFrame)
      }
    }

    window.addEventListener('resize', resizeCanvas, { passive: true })
    window.addEventListener('pointermove', handlePointerMove, { passive: true })

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId)
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('pointermove', handlePointerMove)
    }
  }, [allowCustomCursor])

  if (!allowCustomCursor) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[74]"
    />
  )
}
