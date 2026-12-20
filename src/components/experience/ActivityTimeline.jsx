import { motion } from 'framer-motion'
import { Bot, CalendarCheck2, Compass, Cpu, Sparkles } from 'lucide-react'
import { EXPERIENCE_TIMELINE } from '../../data/experience'

const TIMELINE_ICONS = {
  'kpriet-riders-club': Compass,
  'auto-show-organizing': CalendarCheck2,
  'hackathon-participation': Cpu,
  'personal-ai-agent-dev': Bot,
  'ai-powered-project-dev': Sparkles,
}

export default function ActivityTimeline() {
  return (
    <div className="relative">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] tracking-[0.18em] text-violet-300/90 uppercase">
            Timeline
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
            Experience &amp; Activities
          </h3>
        </div>
        <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-slate-400">
          Campus &amp; Technical Involvement
        </span>
      </div>

      <ol className="relative space-y-5 pl-6 sm:pl-9">
        {/* Animated glowing vertical spine */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="origin-top absolute top-3 bottom-3 left-[11px] w-px bg-gradient-to-b from-cyan-400/70 via-blue-500/45 to-violet-500/20 sm:left-[15px]"
        />

        {EXPERIENCE_TIMELINE.map((entry, index) => {
          const Icon = TIMELINE_ICONS[entry.id] || Compass

          return (
            <motion.li
              key={entry.id}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: index * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute top-6 -left-6 flex h-6 w-6 items-center justify-center rounded-full border border-cyan-400/45 bg-[#070d1b] text-cyan-300 shadow-[0_0_16px_-4px_rgba(34,211,238,0.75)] transition-transform duration-300 group-hover:scale-110 sm:-left-9 sm:h-8 sm:w-8"
              >
                <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              </span>

              <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080d1a]/70 p-5 backdrop-blur-xl transition-all duration-300 group-hover:border-cyan-400/35 group-hover:bg-[#0b1326]/85 sm:p-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium tracking-wider text-cyan-300 uppercase">
                    Activity {entry.step}
                  </span>
                  <span className="rounded-md border border-violet-400/20 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[11px] text-violet-200">
                    {entry.category}
                  </span>
                </div>

                <h4 className="mt-2 font-display text-lg font-semibold text-white transition-colors group-hover:text-cyan-200 sm:text-xl">
                  {entry.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {entry.description}
                </p>
              </div>
            </motion.li>
          )
        })}
      </ol>
    </div>
  )
}
