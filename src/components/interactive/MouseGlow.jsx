import { useEffect, useState } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion'
import { usePointerCapabilities } from '../../hooks/usePointerCapabilities'

export default function MouseGlow() {
  const { allowPointerEffects, isTablet } = usePointerCapabilities()
  const [active, setActive] = useState(false)

  const rawX = useMotionValue(-400)
  const rawY = useMotionValue(-400)

  const smoothX = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.5 })
  const smoothY = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.5 })

  const radius = isTablet ? 340 : 520
  const primaryAlpha = isTablet ? 0.06 : 0.095
  const secondaryAlpha = isTablet ? 0.035 : 0.055

  const background = useMotionTemplate`radial-gradient(${radius}px circle at ${smoothX}px ${smoothY}px, rgba(34, 211, 238, ${primaryAlpha}), rgba(139, 92, 246, ${secondaryAlpha}) 42%, transparent 74%)`

  useEffect(() => {
    if (!allowPointerEffects) return undefined

    const handleMove = (event) => {
      rawX.set(event.clientX)
      rawY.set(event.clientY)
      setActive(true)
    }

    const handleLeave = () => {
      setActive(false)
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    document.addEventListener('mouseleave', handleLeave)

    return () => {
      window.removeEventListener('pointermove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [allowPointerEffects, rawX, rawY])

  if (!allowPointerEffects || !active) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{ background }}
      className="pointer-events-none fixed inset-0 -z-[5]"
    />
  )
}
