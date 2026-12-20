import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Compass, Sparkles } from 'lucide-react'
import {
  SKILLS_LIST,
  SKILLS_SECTION_HEADER,
  SKILL_CATEGORIES,
} from '../data/skills'
import SectionHeader from './SectionHeader'
import SkillCard from './skills/SkillCard'
import SkillCategoryFilter from './skills/SkillCategoryFilter'

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all')

  const countsByCategory = useMemo(() => {
    const counts = { all: SKILLS_LIST.length }
    for (const skill of SKILLS_LIST) {
      counts[skill.categoryId] = (counts[skill.categoryId] || 0) + 1
    }
    return counts
  }, [])

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'all') return SKILLS_LIST
    return SKILLS_LIST.filter((skill) => skill.categoryId === activeCategory)
  }, [activeCategory])

  const activeCategoryLabel =
    SKILL_CATEGORIES.find((cat) => cat.id === activeCategory)?.label ||
    'All Skills'

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-20 overflow-x-clip py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle section-scoped ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-0 -z-10 h-96 w-96 rounded-full bg-violet-600/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-0 -z-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-[130px]"
      />

      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:space-y-12 sm:px-6 lg:px-8">
        {/* Header + Context Callout */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={SKILLS_SECTION_HEADER.eyebrow}
            titleLead={SKILLS_SECTION_HEADER.titleLead}
            titleAccent={SKILLS_SECTION_HEADER.titleAccent}
            description={SKILLS_SECTION_HEADER.subtitle}
            headingId="skills-heading"
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#080d1a]/75 px-4 py-3.5 backdrop-blur-xl lg:max-w-xs"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
              <Compass className="h-4 w-4" />
            </span>
            <p className="text-xs leading-relaxed text-slate-300">
              Actively learned and applied across labs, personal builds, and
              hackathon prototypes.
            </p>
          </motion.div>
        </div>

        {/* Interactive Category Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-4"
        >
          <SkillCategoryFilter
            categories={SKILL_CATEGORIES}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            countsByCategory={countsByCategory}
          />

          <div className="flex items-center justify-between px-1">
            <p className="font-mono text-xs text-slate-400">
              Showing{' '}
              <span className="text-cyan-300">{filteredSkills.length}</span>{' '}
              items in{' '}
              <span className="text-slate-200">{activeCategoryLabel}</span>
            </p>
            {activeCategory !== 'all' && (
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className="font-mono text-xs text-cyan-300 transition-colors hover:text-cyan-200"
              >
                Reset filter
              </button>
            )}
          </div>
        </motion.div>

        {/* Responsive Skill Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => (
              <SkillCard key={skill.id} skill={skill} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Architectural Synthesis Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-gradient-to-r from-blue-500/[0.06] via-[#080d1a]/80 to-violet-500/[0.06] p-5 backdrop-blur-xl sm:flex-row sm:items-center sm:p-6"
        >
          <div className="flex items-start gap-3 sm:items-center">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-white sm:text-base">
                Cross-Disciplinary Workflow
              </p>
              <p className="mt-0.5 text-xs text-slate-400 sm:text-sm">
                Combining Python, Web Development, AI concepts, and Security
                fundamentals inside a Linux &amp; Git toolchain.
              </p>
            </div>
          </div>

          <span className="w-fit shrink-0 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] text-cyan-200">
            5 Core Domains
          </span>
        </motion.div>
      </div>
    </section>
  )
}
