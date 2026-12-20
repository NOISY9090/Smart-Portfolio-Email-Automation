import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react'
import { OWNER } from '../data/portfolio'
import { scrollToSection } from '../utils/scroll'
import Hero3DCenterpiece from './hero/Hero3DCenterpiece'
import HeroParticleNetwork from './hero/HeroParticleNetwork'
import MagneticButton from './interactive/MagneticButton'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.06,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

export default function Hero({ onNavigateSection }) {
  const heroRef = useRef(null)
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

  // Mouse-following ambient studio spotlight (desktop fine pointer only)
  const pointerX = useMotionValue(50)
  const pointerY = useMotionValue(40)
  const smoothX = useSpring(pointerX, { stiffness: 110, damping: 24 })
  const smoothY = useSpring(pointerY, { stiffness: 110, damping: 24 })
  const spotlightBg = useMotionTemplate`radial-gradient(600px circle at ${smoothX}% ${smoothY}%, rgba(34, 211, 238, 0.09), rgba(139, 92, 246, 0.05) 45%, transparent 75%)`

  // Scroll-based cinematic depth glide
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 48])
  const visualOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.45])

  const handleHeroPointerMove = (event) => {
    if (!finePointer || shouldReduceMotion || !heroRef.current) return
    const rect = heroRef.current.getBoundingClientRect()
    pointerX.set(((event.clientX - rect.left) / rect.width) * 100)
    pointerY.set(((event.clientY - rect.top) / rect.height) * 100)
  }

  const handleCtaClick = (event, sectionId) => {
    event.preventDefault()
    onNavigateSection?.(sectionId)
    scrollToSection(sectionId)
  }

  return (
    <section
      ref={heroRef}
      id="home"
      aria-label="Introduction"
      onPointerMove={handleHeroPointerMove}
      className="relative w-full overflow-x-clip"
    >
      {/* Subtle Hero particle network & mouse-responsive ambient lighting */}
      <HeroParticleNetwork />
      {finePointer && !shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg }}
          className="pointer-events-none absolute inset-0 -z-10"
        />
      )}

      <div className="mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-7xl flex-col justify-between px-4 pt-8 pb-8 sm:px-6 sm:pt-12 sm:pb-10 lg:px-8 lg:pt-14 lg:pb-10">
        <div className="my-auto grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
        {/* Left Content Column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 lg:col-span-7"
        >
          {/* Availability / Status Indicator */}
          <motion.div variants={itemVariants} className="mb-6">
            <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3.5 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              </span>
              <span className="font-mono text-[11px] leading-snug font-medium tracking-wide text-emerald-200/95 sm:text-xs">
                {OWNER.availability}
              </span>
            </div>
          </motion.div>

          {/* Prominent Name & Academic Context */}
          <motion.div
            variants={itemVariants}
            className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1.5"
          >
            <span className="inline-block h-px w-8 bg-gradient-to-r from-cyan-400 to-violet-400" />
            <p className="font-display text-sm font-bold tracking-[0.24em] text-cyan-300 uppercase sm:text-base">
              {OWNER.name}
            </p>
            <span className="hidden text-slate-600 sm:inline">/</span>
            <p className="font-mono text-xs text-slate-400">{OWNER.college}</p>
          </motion.div>

          {/* Main Display Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-[2.25rem] leading-[1.05] font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem] xl:text-[4.2rem]"
          >
            <span className="block">{OWNER.headlineLead}</span>
            <span className="mt-1 block bg-gradient-to-r from-sky-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
              {OWNER.headlineAccent}
            </span>
          </motion.h1>

          {/* Role Subtitle */}
          <motion.p
            variants={itemVariants}
            className="mt-5 font-display text-base font-medium tracking-wide text-slate-200/95 sm:text-lg"
          >
            {OWNER.subtitle}
          </motion.p>

          {/* Introduction */}
          <motion.p
            variants={itemVariants}
            className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base sm:leading-relaxed"
          >
            {OWNER.intro}
          </motion.p>

          {/* Primary & Secondary CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            <MagneticButton>
              <a
                href="#projects"
                onClick={(event) => handleCtaClick(event, 'projects')}
                className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 via-sky-500 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_-8px_rgba(59,130,246,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_38px_-8px_rgba(34,211,238,0.6)]"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/15 to-white/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="relative">Explore My Work</span>
                <ArrowUpRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href="#contact"
                onClick={(event) => handleCtaClick(event, 'contact')}
                className="group inline-flex items-center gap-2.5 rounded-xl border border-white/[0.14] bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/45 hover:bg-white/[0.08] hover:text-white"
              >
                <span>Let&apos;s Connect</span>
                <ArrowRight className="h-4 w-4 text-cyan-300 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </MagneticButton>
          </motion.div>

          {/* Subtle Metadata Strip */}
          <motion.div
            variants={itemVariants}
            className="mt-9 grid max-w-xl grid-cols-1 gap-3 border-t border-white/[0.08] pt-5 sm:grid-cols-3 sm:gap-4"
          >
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                Department
              </p>
              <p className="mt-1 text-xs font-medium text-slate-100 sm:text-sm">
                Cybersecurity
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                Institution
              </p>
              <p className="mt-1 text-xs font-medium text-slate-100 sm:text-sm">
                KPRIET
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                Focus Areas
              </p>
              <p className="mt-1 text-xs font-medium text-slate-100 sm:text-sm">
                Security · AI · Systems
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Visual Column — Cinematic 3D Digital Core & Identity Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          style={
            shouldReduceMotion
              ? undefined
              : { y: visualY, opacity: visualOpacity }
          }
          className="relative lg:col-span-5"
        >
          <Hero3DCenterpiece />
        </motion.div>
      </div>

      {/* Subtle Scroll-Down Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75, duration: 0.5 }}
        className="mt-10 flex justify-center lg:mt-8"
      >
        <a
          href="#about"
          onClick={(event) => handleCtaClick(event, 'about')}
          aria-label="Scroll down to About section"
          className="group inline-flex flex-col items-center gap-2 rounded-xl px-3 py-1.5 text-slate-400 transition-colors hover:text-cyan-300"
        >
          <span className="font-mono text-[10px] tracking-[0.22em] uppercase">
            Scroll to explore
          </span>
          <span className="flex h-7 w-4 items-start justify-center rounded-full border border-white/[0.18] p-1 transition-colors group-hover:border-cyan-400/50">
            <motion.span
              animate={{ y: [0, 8, 0], opacity: [1, 0.35, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="h-1.5 w-1 rounded-full bg-cyan-400"
            />
          </span>
          <ChevronDown className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-y-0.5" />
        </a>
      </motion.div>
      </div>
    </section>
  )
}
