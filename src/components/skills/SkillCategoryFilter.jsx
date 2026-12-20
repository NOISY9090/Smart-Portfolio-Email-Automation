import { motion } from 'framer-motion'
import {
  BrainCircuit,
  Code2,
  Globe,
  Layers,
  Shield,
  Wrench,
} from 'lucide-react'

const FILTER_ICONS = {
  all: Layers,
  programming: Code2,
  cybersecurity: Shield,
  ai: BrainCircuit,
  web: Globe,
  tools: Wrench,
}

export default function SkillCategoryFilter({
  categories,
  activeCategory,
  onSelectCategory,
  countsByCategory,
}) {
  return (
    <div
      role="group"
      aria-label="Filter technical skills by category"
      className="flex flex-wrap items-center gap-2 rounded-2xl border border-white/[0.08] bg-[#080d1a]/65 p-2 backdrop-blur-xl"
    >
      {categories.map((category) => {
        const Icon = FILTER_ICONS[category.id] || Layers
        const isActive = activeCategory === category.id
        const count = countsByCategory[category.id] ?? 0

        return (
          <button
            key={category.id}
            type="button"
            onClick={() => onSelectCategory(category.id)}
            aria-pressed={isActive}
            className={`relative inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors duration-200 sm:px-4 sm:py-2.5 sm:text-sm ${
              isActive
                ? 'text-white'
                : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-100'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="skills-active-filter-pill"
                transition={{
                  type: 'spring',
                  stiffness: 380,
                  damping: 32,
                }}
                className="absolute inset-0 -z-10 rounded-xl border border-cyan-400/35 bg-gradient-to-r from-blue-500/20 via-cyan-400/15 to-violet-500/20 shadow-[0_0_24px_-6px_rgba(34,211,238,0.45)]"
              />
            )}
            <Icon className="h-4 w-4 shrink-0 text-cyan-300" />
            <span>{category.label}</span>
            <span
              className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                isActive
                  ? 'bg-cyan-400/20 text-cyan-200'
                  : 'bg-white/[0.05] text-slate-400'
              }`}
            >
              {count}
            </span>
          </button>
        )
      })}
    </div>
  )
}
