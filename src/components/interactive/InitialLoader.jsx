import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { OWNER } from '../../data/portfolio'

const LOADER_PARTICLES = [
  { id: 'lp1', top: '22%', left: '18%', delay: 0 },
  { id: 'lp2', top: '34%', right: '20%', delay: 0.2 },
  { id: 'lp3', bottom: '28%', left: '24%', delay: 0.35 },
  { id: 'lp4', bottom: '24%', right: '22%', delay: 0.15 },
  { id: 'lp5', top: '18%', left: '52%', delay: 0.45 },
  { id: 'lp6', bottom: '18%', left: '48%', delay: 0.25 },
]

export default function InitialLoader({ onComplete }) {
  const shouldReduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(true)
  const [progress, setProgress] = useState(shouldReduceMotion ? 100 : 0)

  useEffect(() => {
    const duration = shouldReduceMotion ? 220 : 980

    let progressTimer = null
    if (!shouldReduceMotion) {
      const startTime = performance.now()
      progressTimer = window.setInterval(() => {
        const elapsed = performance.now() - startTime
        const pct = Math.min(100, Math.round((elapsed / 860) * 100))
        setProgress(pct)
        if (pct >= 100) {
          window.clearInterval(progressTimer)
        }
      }, 30)
    }

    // Hard timeout guarantees the preloader never gets stuck
    const exitTimer = window.setTimeout(() => {
      setProgress(100)
      setVisible(false)
      onComplete?.()
    }, duration)

    return () => {
      if (progressTimer) window.clearInterval(progressTimer)
      window.clearTimeout(exitTimer)
    }
  }, [shouldReduceMotion, onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: shouldReduceMotion ? 0.15 : 0.4, ease: 'easeOut' },
          }}
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center overflow-hidden bg-[#04060b] px-6"
        >
          {/* Ambient cyan & violet glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-80 w-80 rounded-full bg-gradient-to-tr from-blue-600/25 via-cyan-400/18 to-violet-600/25 blur-3xl"
          />

          {/* Subtle loader particles */}
          {!shouldReduceMotion &&
            LOADER_PARTICLES.map((p) => (
              <motion.span
                key={p.id}
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: [0.15, 0.75, 0.15], y: [0, -10, 0] }}
                transition={{
                  duration: 2.2,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{
                  top: p.top,
                  bottom: p.bottom,
                  left: p.left,
                  right: p.right,
                }}
                className="pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-cyan-300/75 shadow-[0_0_8px_#22d3ee]"
              />
            ))}

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex w-full max-w-sm flex-col items-center text-center"
          >
            {/* Geometric monogram */}
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/35 bg-gradient-to-br from-blue-500/20 via-cyan-400/10 to-violet-500/20 shadow-[0_0_32px_-8px_rgba(34,211,238,0.55)]">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5 text-cyan-300"
                fill="none"
              >
                <path
                  d="M6 18V6l12 12V6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <p className="mt-5 font-display text-xl font-bold tracking-[0.26em] text-white uppercase sm:text-2xl">
              {OWNER.name}
            </p>

            <div className="mt-2 flex w-full items-center justify-between font-mono text-[11px] tracking-[0.18em] text-cyan-300/85 uppercase">
              <span>Portfolio OS</span>
              <span>{progress}%</span>
            </div>

            {/* Animated cyan-to-violet line */}
            <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-white/[0.08]">
              <motion.div
                initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: shouldReduceMotion ? 0.1 : 0.85,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500 shadow-[0_0_12px_rgba(34,211,238,0.7)]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
