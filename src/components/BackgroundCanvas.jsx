import { motion, useScroll, useTransform } from 'framer-motion'
import { usePointerCapabilities } from '../hooks/usePointerCapabilities'

const PARTICLES = [
  { id: 'p1', left: '10%', top: '18%', size: 3, duration: 8, delay: 0 },
  { id: 'p2', left: '22%', top: '64%', size: 2, duration: 10, delay: 1.2 },
  { id: 'p3', left: '34%', top: '28%', size: 2.5, duration: 9, delay: 0.6 },
  { id: 'p4', left: '48%', top: '78%', size: 3, duration: 11, delay: 1.8 },
  { id: 'p5', left: '58%', top: '16%', size: 2, duration: 8.5, delay: 0.4 },
  { id: 'p6', left: '68%', top: '52%', size: 3, duration: 10.5, delay: 1.5 },
  { id: 'p7', left: '78%', top: '24%', size: 2, duration: 9.5, delay: 0.9 },
  { id: 'p8', left: '88%', top: '72%', size: 2.5, duration: 11.5, delay: 2.1 },
  { id: 'p9', left: '15%', top: '86%', size: 2, duration: 9, delay: 0.3 },
  { id: 'p10', left: '92%', top: '38%', size: 2, duration: 10, delay: 1.1 },
]

export default function BackgroundCanvas() {
  const { shouldReduceMotion, isMobile, isTablet } = usePointerCapabilities()
  const { scrollYProgress } = useScroll()

  const orbParallaxRange = isMobile || shouldReduceMotion ? 0 : isTablet ? 35 : 70
  const orbTopY = useTransform(scrollYProgress, [0, 1], [0, -orbParallaxRange])
  const orbMidY = useTransform(scrollYProgress, [0, 1], [0, orbParallaxRange])

  const visibleParticles = isMobile ? PARTICLES.slice(0, 5) : PARTICLES

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#04060b]"
    >
      {/* Subtle architectural coordinate grid */}
      <div
        className="absolute inset-0 opacity-65"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148, 163, 184, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.045) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage:
            'radial-gradient(ellipse 85% 75% at 50% 25%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 25%, black 35%, transparent 100%)',
        }}
      />

      {/* Ambient electric blue gradient orb (top-left) */}
      <motion.div
        style={{ y: orbTopY }}
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 28, -12, 0],
                scale: [1, 1.06, 0.97, 1],
              }
        }
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="will-change-transform absolute -top-40 -left-32 h-[32rem] w-[32rem] rounded-full bg-blue-600/20 blur-[130px]"
      />

      {/* Ambient violet gradient orb (top-right) */}
      <motion.div
        style={{ y: orbMidY }}
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, -24, 16, 0],
                scale: [1, 0.96, 1.08, 1],
              }
        }
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="will-change-transform absolute -top-24 -right-28 h-[30rem] w-[30rem] rounded-full bg-violet-600/18 blur-[135px]"
      />

      {/* Ambient cyan accent glow (lower-center) */}
      <motion.div
        style={{ y: orbTopY }}
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 20, -20, 0],
              }
        }
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="will-change-transform absolute top-[45%] left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[140px]"
      />

      {/* Floating geometric accents (desktop/tablet, GPU transform-only) */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                y: [0, -14, 0],
                rotate: [12, 18, 12],
              }
        }
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="will-change-transform hidden sm:block absolute top-28 left-[7%] h-14 w-14 rounded-2xl border border-cyan-400/15 bg-cyan-400/[0.02] backdrop-blur-xs"
      />

      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                y: [0, 16, 0],
                rotate: [0, 45, 0],
              }
        }
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="will-change-transform hidden md:block absolute top-[22%] right-[8%] h-20 w-20 rounded-full border border-violet-400/15"
      >
        <div className="absolute inset-3 rounded-full border border-dashed border-sky-400/20" />
      </motion.div>

      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                y: [0, -10, 0],
                x: [0, 8, 0],
              }
        }
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="will-change-transform hidden lg:block absolute bottom-[18%] left-[12%] h-6 w-6 rotate-45 border border-blue-400/25 bg-blue-500/[0.04]"
      />

      {/* Lightweight floating particles */}
      {visibleParticles.map((particle) => (
        <motion.span
          key={particle.id}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: [0, -18, 0],
                  opacity: [0.18, 0.65, 0.18],
                }
          }
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
          }}
          className="will-change-transform absolute rounded-full bg-cyan-300/70 shadow-[0_0_8px_rgba(34,211,238,0.6)]"
        />
      ))}

      {/* Top horizon hairline */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent" />
    </div>
  )
}
