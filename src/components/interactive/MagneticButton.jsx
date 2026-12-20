import { motion, useMotionValue, useSpring } from 'framer-motion'
import { usePointerCapabilities } from '../../hooks/usePointerCapabilities'

export default function MagneticButton({
  children,
  className = '',
  strength = 0.24,
}) {
  const { allowPointerEffects, isTablet } = usePointerCapabilities()
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const x = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.3 })
  const y = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.3 })

  const effectiveStrength = isTablet ? strength * 0.55 : strength

  const handleMouseMove = (event) => {
    if (!allowPointerEffects) return

    const rect = event.currentTarget.getBoundingClientRect()
    const offsetX = event.clientX - (rect.left + rect.width / 2)
    const offsetY = event.clientY - (rect.top + rect.height / 2)
    rawX.set(offsetX * effectiveStrength)
    rawY.set(offsetY * effectiveStrength)
  }

  const handleMouseLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={allowPointerEffects ? { scale: 1.02 } : undefined}
      transition={{ duration: 0.2 }}
      style={allowPointerEffects ? { x, y } : undefined}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  )
}
