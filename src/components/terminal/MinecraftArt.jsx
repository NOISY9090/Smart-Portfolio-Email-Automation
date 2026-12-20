import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { MINECRAFT_ART } from './asciiArt'

const PALETTE_CLASSES = {
  H: 'text-[#8c5230]',
  S: 'text-[#e5b88b]',
  B: 'text-[#6e3d21]',
  W: 'text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.95)]',
  E: 'text-sky-400',
  C: 'text-cyan-400',
  P: 'text-blue-500',
  D: 'text-slate-600',
  G: 'text-emerald-400',
  L: 'text-lime-400',
  K: 'text-emerald-950 bg-emerald-950/80',
  V: 'text-fuchsia-400 drop-shadow-[0_0_8px_rgba(232,121,249,0.95)]',
  N: 'text-slate-400',
  A: 'text-violet-400',
}

const ENDERMAN_PARTICLES = [
  { id: 'ep1', top: '12%', left: '8%', delay: 0 },
  { id: 'ep2', top: '26%', right: '10%', delay: 0.4 },
  { id: 'ep3', top: '55%', left: '5%', delay: 0.9 },
  { id: 'ep4', top: '70%', right: '7%', delay: 0.6 },
  { id: 'ep5', top: '38%', right: '14%', delay: 1.2 },
  { id: 'ep6', top: '82%', left: '14%', delay: 0.2 },
]

function renderColoredLine(artLine, paletteLine) {
  const segments = []
  let currentColor = null
  let buffer = ''

  for (let i = 0; i < artLine.length; i += 1) {
    const ch = artLine[i]
    const code = paletteLine?.[i] || '.'
    const cls = PALETTE_CLASSES[code] || 'text-slate-300'

    if (cls !== currentColor) {
      if (buffer) {
        segments.push({ cls: currentColor, text: buffer })
      }
      currentColor = cls
      buffer = ch
    } else {
      buffer += ch
    }
  }

  if (buffer) {
    segments.push({ cls: currentColor, text: buffer })
  }

  return segments.map((seg, idx) => (
    <span key={`${idx}-${seg.cls}`} className={seg.cls}>
      {seg.text}
    </span>
  ))
}

export default function MinecraftArt({
  meta,
  animate,
  replayKey,
  onAnimationDone,
}) {
  const shouldReduceMotion = useReducedMotion()
  const art = MINECRAFT_ART[meta.entity]
  const totalLines = art?.artLines.length || 0
  const shouldAnimate = animate && !shouldReduceMotion

  const [visibleLineCount, setVisibleLineCount] = useState(
    shouldAnimate ? 0 : totalLines
  )
  const [showBoomLine, setShowBoomLine] = useState(!shouldAnimate)
  const [flashActive, setFlashActive] = useState(false)
  const [glitchActive, setGlitchActive] = useState(shouldAnimate && meta.theme === 'glitch')

  useEffect(() => {
    if (!shouldAnimate) {
      onAnimationDone?.()
      return undefined
    }

    const lineDelay = meta.entity === 'enderdragon' ? 65 : 50
    let current = 0
    const lineTimer = window.setInterval(() => {
      current += 1
      setVisibleLineCount(current)
      if (current >= totalLines) {
        window.clearInterval(lineTimer)
        onAnimationDone?.()
      }
    }, lineDelay)

    let boomTimer = null
    let flashOffTimer = null
    if (meta.delayedLine) {
      boomTimer = window.setTimeout(() => {
        setFlashActive(true)
        setShowBoomLine(true)
        flashOffTimer = window.setTimeout(() => setFlashActive(false), 550)
      }, totalLines * lineDelay + 320)
    }

    let glitchTimer = null
    if (meta.theme === 'glitch') {
      glitchTimer = window.setTimeout(() => setGlitchActive(false), 1100)
    }

    return () => {
      window.clearInterval(lineTimer)
      if (boomTimer) window.clearTimeout(boomTimer)
      if (flashOffTimer) window.clearTimeout(flashOffTimer)
      if (glitchTimer) window.clearTimeout(glitchTimer)
    }
  }, [
    shouldAnimate,
    totalLines,
    meta.entity,
    meta.delayedLine,
    meta.theme,
    replayKey,
    onAnimationDone,
  ])

  const effectiveCount = shouldAnimate ? visibleLineCount : totalLines
  const effectiveShowBoom = shouldAnimate ? showBoomLine : true

  const frameClass = {
    cyan: 'border-cyan-400/35 bg-cyan-950/20 shadow-[0_0_32px_-12px_rgba(34,211,238,0.45)]',
    green: flashActive
      ? 'border-emerald-300/70 bg-emerald-500/20 shadow-[0_0_36px_-8px_rgba(52,211,153,0.65)]'
      : 'border-emerald-400/30 bg-emerald-950/20 shadow-[0_0_28px_-12px_rgba(52,211,153,0.35)]',
    glitch:
      'border-slate-300/30 bg-slate-950/60 shadow-[0_0_30px_-12px_rgba(255,255,255,0.28)]',
    'purple-particles':
      'border-fuchsia-400/35 bg-fuchsia-950/15 shadow-[0_0_32px_-12px_rgba(217,70,239,0.45)]',
    'violet-boss':
      'border-violet-400/40 bg-violet-950/20 shadow-[0_0_38px_-10px_rgba(139,92,246,0.5)]',
  }[meta.theme]

  return (
    <motion.div
      initial={shouldReduceMotion ? undefined : { opacity: 0, y: 6 }}
      animate={
        glitchActive
          ? { opacity: [1, 0.72, 1, 0.85, 1], x: [0, -3, 3, -1, 0], y: 0 }
          : { opacity: 1, x: 0, y: 0 }
      }
      transition={
        glitchActive
          ? { duration: 0.45, repeat: 1 }
          : { duration: 0.25 }
      }
      className={`relative overflow-hidden rounded-2xl border p-4 transition-colors duration-300 ${frameClass}`}
    >
      {/* Subtle purple floating particles for Enderman */}
      {meta.theme === 'purple-particles' &&
        !shouldReduceMotion &&
        ENDERMAN_PARTICLES.map((particle) => (
          <motion.span
            key={particle.id}
            aria-hidden="true"
            animate={{
              y: [0, -10, 0],
              opacity: [0.25, 0.9, 0.25],
            }}
            transition={{
              duration: 2.8,
              delay: particle.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              top: particle.top,
              left: particle.left,
              right: particle.right,
            }}
            className="pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-fuchsia-400 shadow-[0_0_8px_#e879f9]"
          />
        ))}

      {/* Fixed-width ASCII Art Canvas with horizontal scroll support */}
      <div className="overflow-x-auto pb-2">
        <pre
          aria-label={`${meta.entity} ASCII art`}
          style={{
            fontVariantLigatures: 'none',
            fontFeatureSettings: '"liga" 0, "calt" 0',
          }}
          className="font-mono text-[11px] leading-[1.18] whitespace-pre sm:text-xs"
        >
          {art.artLines.slice(0, effectiveCount).map((line, idx) => (
            <div key={`${idx}-${line.length}`}>
              {renderColoredLine(line, art.paletteLines[idx])}
            </div>
          ))}
        </pre>
      </div>

      {/* Entity Status & Achievement Messages */}
      <div className="mt-3 space-y-1 border-t border-white/[0.08] pt-3 font-mono text-xs">
        {meta.lines.map((msg, idx) => (
          <p
            key={msg}
            className={
              idx === 0
                ? meta.theme === 'green'
                  ? 'font-semibold text-emerald-300'
                  : meta.theme === 'glitch'
                    ? 'font-semibold text-white'
                    : meta.theme === 'purple-particles' ||
                        meta.theme === 'violet-boss'
                      ? 'font-semibold text-fuchsia-300'
                      : 'font-semibold text-cyan-300'
                : 'text-slate-300'
            }
          >
            {msg}
          </p>
        ))}

        {meta.delayedLine && effectiveShowBoom && (
          <motion.p
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="pt-1 font-semibold text-lime-300"
          >
            {meta.delayedLine}
          </motion.p>
        )}
      </div>
    </motion.div>
  )
}
