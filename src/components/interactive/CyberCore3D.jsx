import { useState } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import { Cpu, Terminal, Volume2, VolumeX } from 'lucide-react'
import { playUiTone } from '../../utils/sound'

export default function CyberCore3D({
  onOpenTerminal,
  soundEnabled,
  onToggleSound,
}) {
  const shouldReduceMotion = useReducedMotion()
  const [engaged, setEngaged] = useState(false)

  const rawRotateX = useMotionValue(12)
  const rawRotateY = useMotionValue(-18)

  const rotateX = useSpring(rawRotateX, { stiffness: 160, damping: 20 })
  const rotateY = useSpring(rawRotateY, { stiffness: 160, damping: 20 })

  const handlePointerMove = (event) => {
    if (shouldReduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    const nx = (event.clientX - rect.left) / rect.width - 0.5
    const ny = (event.clientY - rect.top) / rect.height - 0.5
    rawRotateX.set(-ny * 34)
    rawRotateY.set(nx * 40)
  }

  const handlePointerLeave = () => {
    setEngaged(false)
    rawRotateX.set(12)
    rawRotateY.set(-18)
  }

  return (
    <section
      aria-label="Interactive 3D showcase and portfolio controls"
      className="relative py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-white/[0.09] bg-[#080d1a]/75 p-6 backdrop-blur-2xl sm:p-8 lg:grid-cols-12 lg:p-10"
        >
          {/* Left Narrative & Interactive Controls */}
          <div className="space-y-5 lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-px w-7 bg-gradient-to-r from-cyan-400 to-violet-400" />
              <span className="font-mono text-[11px] tracking-[0.18em] text-cyan-300 uppercase">
                Interactive Experience
              </span>
            </div>

            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Explore via{' '}
              <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
                Terminal &amp; 3D Spatial Core
              </span>
            </h2>

            <p className="max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Move your pointer across the 3D orbital core to inspect its
              multi-axis geometry, launch the built-in portfolio command shell,
              or toggle subtle synthesized UI feedback.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  playUiTone(soundEnabled, 'click')
                  onOpenTerminal()
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-sky-500 to-violet-600 px-5 py-2.5 text-xs font-semibold text-white shadow-[0_10px_28px_-8px_rgba(59,130,246,0.65)] transition-transform duration-200 hover:-translate-y-0.5 sm:text-sm"
              >
                <Terminal className="h-4 w-4" />
                <span>Launch Terminal</span>
              </button>

              <button
                type="button"
                onClick={onToggleSound}
                aria-pressed={soundEnabled}
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/45 hover:bg-white/[0.08] hover:text-white sm:text-sm"
              >
                {soundEnabled ? (
                  <Volume2 className="h-4 w-4 text-cyan-300" />
                ) : (
                  <VolumeX className="h-4 w-4 text-slate-400" />
                )}
                <span>{soundEnabled ? 'UI Sound: On' : 'UI Sound: Muted'}</span>
              </button>
            </div>
          </div>

          {/* Right Lightweight 3D CSS-Perspective Core */}
          <div className="lg:col-span-5">
            <div
              onPointerMove={handlePointerMove}
              onPointerEnter={() => setEngaged(true)}
              onPointerLeave={handlePointerLeave}
              data-cursor="interactive"
              style={{ perspective: '950px' }}
              className="relative mx-auto flex h-64 w-full max-w-[340px] cursor-grab items-center justify-center rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#060c1a] via-[#091225] to-[#110c26] active:cursor-grabbing sm:h-72"
            >
              {/* Soft radial glow */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute h-44 w-44 rounded-full bg-gradient-to-tr from-cyan-500/25 via-blue-500/15 to-violet-500/25 blur-2xl transition-opacity duration-300 ${
                  engaged ? 'opacity-100' : 'opacity-70'
                }`}
              />

              {/* 3D Gyroscope Object */}
              <motion.div
                style={{
                  rotateX: shouldReduceMotion ? 10 : rotateX,
                  rotateY: shouldReduceMotion ? -15 : rotateY,
                  transformStyle: 'preserve-3d',
                }}
                className="relative flex h-40 w-40 items-center justify-center"
              >
                {/* Outer equatorial ring */}
                <div
                  style={{ transform: 'rotateX(68deg) translateZ(4px)' }}
                  className="absolute inset-0 rounded-full border border-cyan-400/45 shadow-[0_0_24px_rgba(34,211,238,0.25)]"
                />

                {/* Tilted orbital ring */}
                <div
                  style={{ transform: 'rotateY(66deg) rotateX(22deg)' }}
                  className="absolute inset-2 rounded-full border border-dashed border-violet-400/50"
                />

                {/* Vertical meridian ring */}
                <div
                  style={{ transform: 'rotateX(16deg) rotateY(-25deg)' }}
                  className="absolute inset-4 rounded-full border border-sky-400/35"
                />

                {/* Suspended central core cube */}
                <div
                  style={{ transform: 'translateZ(26px) rotate(45deg)' }}
                  className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-300/55 bg-gradient-to-br from-blue-500/30 via-cyan-400/20 to-violet-500/35 shadow-[0_0_40px_-6px_rgba(34,211,238,0.65)] backdrop-blur-md"
                >
                  <Cpu
                    style={{ transform: 'rotate(-45deg)' }}
                    className="h-7 w-7 text-cyan-200"
                  />
                </div>
              </motion.div>

              <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                Move pointer to rotate 3D core
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
