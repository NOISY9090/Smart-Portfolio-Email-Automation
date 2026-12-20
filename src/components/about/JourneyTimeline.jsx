import { motion } from 'framer-motion'
import { Code2, Cpu, Shield, Trophy } from 'lucide-react'
import { JOURNEY_STEPS } from '../../data/about'

const STAGE_ICONS = [Code2, Shield, Cpu, Trophy]

export default function JourneyTimeline() {
  return (
    <div className="relative">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="font-mono text-[11px] tracking-[0.18em] text-violet-300/90 uppercase">
            Progression
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
            My Journey
          </h3>
        </div>
        <span className="hidden rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-slate-400 sm:inline-flex">
          Continuous Learning Path
        </span>
      </div>

      <ol className="relative space-y-5 pl-6 sm:pl-8">
        {/* Vertical gradient spine */}
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-[11px] w-px bg-gradient-to-b from-cyan-400/60 via-blue-500/40 to-violet-500/20 sm:left-[15px]"
        />

        {JOURNEY_STEPS.map((step, index) => {
          const Icon = STAGE_ICONS[index % STAGE_ICONS.length]
          return (
            <motion.li
              key={step.phase}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute top-6 -left-6 flex h-6 w-6 items-center justify-center rounded-full border border-cyan-400/45 bg-[#070d1b] text-cyan-300 shadow-[0_0_16px_-4px_rgba(34,211,238,0.75)] transition-transform duration-300 group-hover:scale-110 sm:-left-8 sm:h-8 sm:w-8"
              >
                <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              </span>

              <div className="rounded-2xl border border-white/[0.08] bg-[#080d1a]/65 p-5 backdrop-blur-xl transition-all duration-300 group-hover:border-cyan-400/30 group-hover:bg-[#0b1224]/80 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium tracking-wider text-cyan-300 uppercase">
                    {step.phase}
                  </span>
                  <span className="rounded-md border border-violet-400/20 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[11px] text-violet-200">
                    {step.tag}
                  </span>
                </div>
                <h4 className="mt-2 font-display text-lg font-semibold text-white">
                  {step.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {step.description}
                </p>
              </div>
            </motion.li>
          )
        })}
      </ol>
    </div>
  )
}
