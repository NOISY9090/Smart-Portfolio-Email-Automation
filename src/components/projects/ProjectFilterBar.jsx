import { motion } from 'framer-motion'
import { Bot, Cpu, Globe, Layers, Shield } from 'lucide-react'

const FILTER_ICONS = {
  all: Layers,
  ai: Bot,
  web: Globe,
  cybersecurity: Shield,
  automation: Cpu,
}

export default function ProjectFilterBar({
  filters,
  activeFilter,
  onSelectFilter,
}) {
  return (
    <div
      role="group"
      aria-label="Filter projects by category"
      className="flex flex-wrap items-center gap-2 rounded-2xl border border-white/[0.08] bg-[#080d1a]/65 p-2 backdrop-blur-xl"
    >
      {filters.map((filter) => {
        const Icon = FILTER_ICONS[filter.id] || Layers
        const isActive = activeFilter === filter.id

        return (
          <button
            key={filter.id}
            type="button"
            onClick={() => onSelectFilter(filter.id)}
            aria-pressed={isActive}
            className={`relative inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors duration-200 sm:px-4 sm:py-2.5 sm:text-sm ${
              isActive
                ? 'text-white'
                : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-100'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="projects-active-filter-pill"
                transition={{
                  type: 'spring',
                  stiffness: 380,
                  damping: 32,
                }}
                className="absolute inset-0 -z-10 rounded-xl border border-cyan-400/35 bg-gradient-to-r from-blue-500/20 via-cyan-400/15 to-violet-500/20 shadow-[0_0_24px_-6px_rgba(34,211,238,0.45)]"
              />
            )}
            <Icon className="h-4 w-4 shrink-0 text-cyan-300" />
            <span>{filter.label}</span>
          </button>
        )
      })}
    </div>
  )
}
