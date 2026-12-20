import { motion, useReducedMotion } from 'framer-motion'

export default function SectionTransitionDivider() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex max-w-7xl items-center justify-center px-4 sm:px-6 lg:px-8"
    >
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { scaleX: 0, opacity: 0.2 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="h-px w-full origin-center bg-gradient-to-r from-transparent via-cyan-400/35 to-transparent"
      />
      <span className="absolute h-2 w-2 rotate-45 border border-cyan-400/60 bg-[#04060b] shadow-[0_0_12px_rgba(34,211,238,0.65)]" />
    </div>
  )
}
