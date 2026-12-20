import { motion } from 'framer-motion'
import {
  BrainCircuit,
  Code2,
  Globe,
  LockKeyhole,
  Network,
  ShieldAlert,
} from 'lucide-react'
import { INTERESTS } from '../../data/about'

const INTEREST_ICONS = {
  'ethical-hacking': ShieldAlert,
  'network-security': Network,
  'artificial-intelligence': BrainCircuit,
  'python-programming': Code2,
  'web-development': Globe,
  'secure-software-dev': LockKeyhole,
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: index * 0.06,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

export default function InterestCards() {
  return (
    <div>
      <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] tracking-[0.18em] text-cyan-300/90 uppercase">
            Domains of Curiosity
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
            Core Interests
          </h3>
        </div>
        <p className="text-sm text-slate-400">
          Areas where security engineering, AI, and software craft converge.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {INTERESTS.map((interest, index) => {
          const Icon = INTEREST_ICONS[interest.id] || Code2
          return (
            <motion.article
              key={interest.id}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ y: -4 }}
              tabIndex={0}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080d1a]/70 p-6 backdrop-blur-xl transition-colors duration-300 hover:border-cyan-400/35 hover:bg-[#0b1326]/85 focus-visible:border-cyan-400/60"
            >
              {/* Subtle top-edge highlight on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.1] bg-gradient-to-br from-blue-500/15 via-cyan-400/10 to-violet-500/20 text-cyan-300 transition-transform duration-300 group-hover:scale-105 group-hover:border-cyan-400/35">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase">
                    {interest.category}
                  </span>
                </div>

                <h4 className="mt-5 font-display text-lg font-semibold text-white transition-colors group-hover:text-cyan-200">
                  {interest.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {interest.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4">
                {interest.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors group-hover:border-cyan-400/25 group-hover:text-cyan-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          )
        })}
      </div>
    </div>
  )
}
