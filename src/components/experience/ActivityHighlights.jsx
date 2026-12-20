import { motion } from 'framer-motion'
import { Bot, CalendarCheck2, Compass, Cpu } from 'lucide-react'
import { ACTIVITY_HIGHLIGHTS } from '../../data/experience'

const HIGHLIGHT_ICONS = {
  'community-participation': Compass,
  'event-organizing': CalendarCheck2,
  'hackathon-builds': Cpu,
  'ai-engineering': Bot,
}

export default function ActivityHighlights() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {ACTIVITY_HIGHLIGHTS.map((item, index) => {
        const Icon = HIGHLIGHT_ICONS[item.id] || Compass
        return (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.48,
              delay: index * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -3 }}
            className="group rounded-2xl border border-white/[0.08] bg-[#080d1a]/70 p-5 backdrop-blur-xl transition-colors duration-300 hover:border-cyan-400/35 hover:bg-[#0b1224]/85"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] tracking-[0.16em] text-cyan-300/90 uppercase">
                {item.label}
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.1] bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-cyan-300 transition-transform duration-300 group-hover:scale-105">
                <Icon className="h-4 w-4" />
              </span>
            </div>

            <h4 className="mt-4 font-display text-base font-bold text-white sm:text-lg">
              {item.title}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              {item.detail}
            </p>
          </motion.div>
        )
      })}
    </div>
  )
}
