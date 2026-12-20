import { motion } from 'framer-motion'
import { Compass, Cpu, GraduationCap, Terminal } from 'lucide-react'
import { QUICK_FACTS } from '../../data/about'

const FACT_ICONS = {
  'degree-track': GraduationCap,
  institution: Compass,
  'domain-synergy': Cpu,
  'engineering-stack': Terminal,
}

const ACCENT_STYLES = {
  cyan: 'text-cyan-300 border-cyan-400/25 bg-cyan-400/10',
  blue: 'text-sky-300 border-sky-400/25 bg-sky-400/10',
  violet: 'text-violet-300 border-violet-400/25 bg-violet-400/10',
  emerald: 'text-emerald-300 border-emerald-400/25 bg-emerald-400/10',
}

export default function QuickFactsGrid() {
  return (
    <div
      aria-label="Quick facts"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
    >
      {QUICK_FACTS.map((fact, index) => {
        const Icon = FACT_ICONS[fact.id] || Compass
        const accentClass = ACCENT_STYLES[fact.accent] || ACCENT_STYLES.cyan

        return (
          <motion.div
            key={fact.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.48,
              delay: index * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -3 }}
            className="group rounded-2xl border border-white/[0.08] bg-[#080d1a]/70 p-5 backdrop-blur-xl transition-colors duration-300 hover:border-white/[0.16] hover:bg-[#0b1224]/85"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                {fact.label}
              </span>
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-lg border ${accentClass}`}
              >
                <Icon className="h-4 w-4" />
              </span>
            </div>

            <p className="mt-4 font-display text-lg font-bold tracking-tight text-white sm:text-xl">
              {fact.value}
            </p>
            <p className="mt-1 text-xs text-slate-400">{fact.detail}</p>
          </motion.div>
        )
      })}
    </div>
  )
}
