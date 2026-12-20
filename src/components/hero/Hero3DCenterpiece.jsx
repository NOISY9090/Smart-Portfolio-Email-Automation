import { useEffect, useState } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import { Cpu, ShieldCheck, Sparkles, UserRound } from 'lucide-react'
import { OWNER } from '../../data/portfolio'

const CUBE_FACES = [
  'translateZ(22px)',
  'rotateY(180deg) translateZ(22px)',
  'rotateY(90deg) translateZ(22px)',
  'rotateY(-90deg) translateZ(22px)',
  'rotateX(90deg) translateZ(22px)',
  'rotateX(-90deg) translateZ(22px)',
]

function Floating3DCube({ reducedMotion }) {
  return (
    <div
      aria-hidden="true"
      style={{ perspective: '600px' }}
      className="pointer-events-none flex h-12 w-12 items-center justify-center sm:h-14 sm:w-14"
    >
      <motion.div
        animate={
          reducedMotion
            ? { rotateX: 24, rotateY: 32 }
            : {
                rotateX: [18, 378],
                rotateY: [28, 388],
              }
        }
        transition={
          reducedMotion
            ? { duration: 0 }
            : {
                duration: 18,
                repeat: Infinity,
                ease: 'linear',
              }
        }
        style={{ transformStyle: 'preserve-3d' }}
        className="relative h-11 w-11"
      >
        {CUBE_FACES.map((faceTransform) => (
          <div
            key={faceTransform}
            style={{ transform: faceTransform }}
            className="absolute inset-0 rounded-lg border border-cyan-300/45 bg-gradient-to-br from-cyan-400/15 via-blue-500/10 to-violet-500/20 shadow-[inset_0_0_12px_rgba(34,211,238,0.22)] backdrop-blur-[2px]"
          />
        ))}
        {/* Inner glowing AI/Security core */}
        <div className="absolute inset-2.5 rounded-full bg-gradient-to-tr from-cyan-400/75 to-violet-400/75 blur-[5px]" />
      </motion.div>
    </div>
  )
}

export default function Hero3DCenterpiece() {
  const shouldReduceMotion = useReducedMotion()
  const [finePointer, setFinePointer] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches
  })

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const onChange = (event) => setFinePointer(event.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const interactive3D = finePointer && !shouldReduceMotion

  const rawRotateX = useMotionValue(3)
  const rawRotateY = useMotionValue(-5)

  const rotateX = useSpring(rawRotateX, { stiffness: 150, damping: 20 })
  const rotateY = useSpring(rawRotateY, { stiffness: 150, damping: 20 })

  const handlePointerMove = (event) => {
    if (!interactive3D) return
    const rect = event.currentTarget.getBoundingClientRect()
    const nx = (event.clientX - rect.left) / rect.width - 0.5
    const ny = (event.clientY - rect.top) / rect.height - 0.5
    rawRotateX.set(-ny * 14)
    rawRotateY.set(nx * 16)
  }

  const handlePointerLeave = () => {
    rawRotateX.set(3)
    rawRotateY.set(-5)
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-cursor="interactive"
      style={{ perspective: '1200px' }}
      className="relative mx-auto w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[420px]"
    >
      {/* Animated multi-tone cyan & violet radial halo */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                scale: [1, 1.08, 1],
                opacity: [0.55, 0.85, 0.55],
              }
        }
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-blue-600/30 via-cyan-400/20 to-violet-600/30 blur-3xl"
      />

      {/* 3D Interactive Stage (flex column prevents any badge/card overlap) */}
      <motion.div
        style={{
          rotateX: interactive3D ? rotateX : 0,
          rotateY: interactive3D ? rotateY : 0,
          transformStyle: 'preserve-3d',
        }}
        className="relative flex flex-col gap-4"
      >
        {/* Background 3D Orbital Rings (desktop & tablet; behind card at z-0) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 hidden items-center justify-center sm:flex"
        >
          <motion.div
            animate={shouldReduceMotion ? undefined : { rotateZ: [0, 360] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            style={{ transform: 'rotateX(68deg) rotateY(-12deg)' }}
            className="absolute h-[420px] w-[420px] rounded-full border border-cyan-400/30 shadow-[0_0_28px_rgba(34,211,238,0.18)]"
          >
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_14px_#22d3ee]" />
            <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-violet-400 shadow-[0_0_12px_#a78bfa]" />
          </motion.div>

          <motion.div
            animate={shouldReduceMotion ? undefined : { rotateZ: [360, 0] }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            style={{ transform: 'rotateY(62deg) rotateX(22deg)' }}
            className="absolute h-[380px] w-[380px] rounded-full border border-dashed border-violet-400/35"
          >
            <span className="absolute top-1/2 -right-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-sky-400 shadow-[0_0_12px_#38bdf8]" />
          </motion.div>
        </div>

        {/* Upper Row: Top-Left DOMAIN Badge + Top-Right 3D Cube (outside card) */}
        <div className="relative z-20 flex items-center justify-between gap-3 sm:-ml-3">
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="will-change-transform inline-flex items-center gap-2.5 rounded-xl border border-cyan-400/25 bg-[#0a1020]/90 px-3.5 py-2 shadow-[0_12px_30px_-10px_rgba(34,211,238,0.35)] backdrop-blur-xl"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-400/15 text-cyan-300">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <div>
              <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                Domain
              </p>
              <p className="text-xs font-semibold text-white">Cybersecurity</p>
            </div>
          </motion.div>

          <div className="hidden sm:block sm:pr-1">
            <Floating3DCube reducedMotion={Boolean(shouldReduceMotion)} />
          </div>
        </div>

        {/* Middle: Main Glassmorphic Portrait & Identity Card (unchanged design) */}
        <div className="relative z-10 overflow-hidden rounded-[1.75rem] border border-white/[0.14] bg-[#080d1a]/82 p-4 shadow-[0_28px_90px_-20px_rgba(0,0,0,0.9)] backdrop-blur-2xl sm:p-5">
          {/* Top telemetry bar */}
          <div className="mb-3.5 flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
              <span className="font-mono text-[11px] tracking-[0.16em] text-slate-300 uppercase">
                Identity // 01
              </span>
            </div>
            <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-cyan-300/90">
              NM-PORTRAIT
            </span>
          </div>

          {/* Inner Profile Image Placeholder Viewport */}
          <div
            role="img"
            aria-label="Profile image placeholder for Navaneeth Mohan"
            className="group relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-cyan-400/25 bg-gradient-to-b from-[#0b1326]/92 via-[#060b17]/95 to-[#080c19] p-6 text-center transition-colors duration-500 hover:border-cyan-400/45"
          >
            {/* Corner HUD reticles */}
            <span
              aria-hidden="true"
              className="absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-cyan-400/60"
            />
            <span
              aria-hidden="true"
              className="absolute top-3 right-3 h-4 w-4 border-t-2 border-r-2 border-violet-400/60"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-violet-400/60"
            />
            <span
              aria-hidden="true"
              className="absolute right-3 bottom-3 h-4 w-4 border-r-2 border-b-2 border-cyan-400/60"
            />

            {/* Concentric orbital rings inside card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-60 w-60 rounded-full border border-white/[0.05] sm:h-64 sm:w-64"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-40 w-40 rounded-full border border-dashed border-cyan-400/15 sm:h-44 sm:w-44"
            />

            {/* Central avatar / placeholder emblem */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="relative flex h-22 w-22 items-center justify-center rounded-2xl border border-white/[0.14] bg-gradient-to-br from-blue-500/18 via-cyan-400/12 to-violet-500/22 shadow-[0_0_44px_-10px_rgba(34,211,238,0.45)] transition-transform duration-500 group-hover:scale-105 sm:h-24 sm:w-24">
                <UserRound
                  className="h-9 w-9 text-cyan-200/90 sm:h-10 sm:w-10"
                  strokeWidth={1.6}
                />
                <span className="absolute -right-2 -bottom-2 flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/35 bg-[#070d1b] text-cyan-300 shadow-lg">
                  <ShieldCheck className="h-4 w-4" />
                </span>
              </div>

              <p className="mt-5 font-display text-sm font-semibold tracking-[0.18em] text-white uppercase sm:mt-6">
                {OWNER.name}
              </p>
              <p className="mt-1.5 font-mono text-[11px] tracking-wider text-cyan-300/80 uppercase">
                Profile Image Placeholder
              </p>
              <p className="mt-2 max-w-[210px] text-xs leading-relaxed text-slate-400">
                Dedicated frame ready for portrait photo asset.
              </p>
            </div>

            {/* Subtle diagonal glass sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-10 top-0 h-32 -rotate-12 bg-gradient-to-b from-white/[0.05] to-transparent"
            />
          </div>

          {/* Card Footer */}
          <div className="mt-3.5 flex items-center justify-between px-1">
            <span className="font-mono text-[11px] text-slate-400">
              SEC // AI // DEV
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-300">
              <Sparkles className="h-3.5 w-3.5 text-violet-400" />
              KPRIET
            </span>
          </div>
        </div>

        {/* Lower Row: Bottom-Right KPRIET ENGINEERING Badge (outside card) */}
        <div className="relative z-20 flex justify-end sm:-mr-3">
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
            className="will-change-transform inline-flex items-center gap-2.5 rounded-xl border border-violet-400/25 bg-[#0a1020]/90 px-3.5 py-2 shadow-[0_12px_30px_-10px_rgba(139,92,246,0.35)] backdrop-blur-xl"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-400/15 text-violet-300">
              <Cpu className="h-4 w-4" />
            </span>
            <div>
              <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                KPRIET Engineering
              </p>
              <p className="text-xs font-semibold text-white">AI &amp; Systems</p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
