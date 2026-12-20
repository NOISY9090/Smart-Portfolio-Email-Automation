import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

export default function ScrollProgressBar() {
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500 shadow-[0_0_12px_rgba(34,211,238,0.65)]"
    />
  )
}
