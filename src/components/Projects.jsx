import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, FolderGit2, Shield } from 'lucide-react'
import {
  PROJECTS_LIST,
  PROJECTS_SECTION_HEADER,
  PROJECT_FILTERS,
} from '../data/projects'
import { scrollToSection } from '../utils/scroll'
import SectionHeader from './SectionHeader'
import ComingSoonCard from './projects/ComingSoonCard'
import ProjectCard from './projects/ProjectCard'
import ProjectFilterBar from './projects/ProjectFilterBar'

export default function Projects({ onNavigateSection }) {
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS_LIST
    return PROJECTS_LIST.filter((project) =>
      project.filters.includes(activeFilter)
    )
  }, [activeFilter])

  const featuredProject = useMemo(
    () => filteredProjects.find((project) => project.featured) || null,
    [filteredProjects]
  )

  const gridProjects = useMemo(
    () => filteredProjects.filter((project) => project.id !== featuredProject?.id),
    [filteredProjects, featuredProject]
  )

  const handleFooterJump = (event, sectionId) => {
    event.preventDefault()
    onNavigateSection?.(sectionId)
    scrollToSection(sectionId)
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-20 overflow-x-clip py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle ambient accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 left-1/3 -z-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[145px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-16 -z-10 h-80 w-80 rounded-full bg-violet-600/10 blur-[140px]"
      />

      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:space-y-12 sm:px-6 lg:px-8">
        {/* Section Heading & Filter Controls */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={PROJECTS_SECTION_HEADER.eyebrow}
            titleLead={PROJECTS_SECTION_HEADER.titleLead}
            titleAccent={PROJECTS_SECTION_HEADER.titleAccent}
            description={PROJECTS_SECTION_HEADER.subtitle}
            headingId="projects-heading"
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#080d1a]/75 px-4 py-3.5 backdrop-blur-xl lg:max-w-xs"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
              <FolderGit2 className="h-4 w-4" />
            </span>
            <p className="text-xs leading-relaxed text-slate-300">
              Click any card or{' '}
              <span className="text-cyan-200">View Case Study</span> to explore
              architecture, workflows, and details.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        >
          <ProjectFilterBar
            filters={PROJECT_FILTERS}
            activeFilter={activeFilter}
            onSelectFilter={setActiveFilter}
          />
        </motion.div>

        {/* Featured Project Showcase */}
        <AnimatePresence mode="popLayout">
          {featuredProject && (
            <ProjectCard
              key={featuredProject.id}
              project={featuredProject}
              index={0}
              featured
            />
          )}
        </AnimatePresence>

        {/* Remaining Projects + Coming Soon Grid */}
        {filteredProjects.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            <AnimatePresence mode="popLayout">
              {gridProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={idx + 1}
                />
              ))}
              <ComingSoonCard key="coming-soon-slot" />
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-start justify-between rounded-3xl border border-white/[0.1] bg-[#080d1a]/75 p-7 backdrop-blur-xl sm:p-8"
            >
              <div>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                  <Shield className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-white">
                  Cybersecurity Builds In Progress
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Dedicated security tooling and defensive lab projects are
                  currently being prepared for this showcase.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                className="mt-6 inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-4 py-2 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-400/20 hover:text-white"
              >
                <span>View All Projects</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </motion.div>

            <ComingSoonCard />
          </div>
        )}

        {/* Section Footer CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-5 rounded-3xl border border-white/[0.09] bg-gradient-to-r from-blue-600/[0.08] via-[#080d1a]/85 to-violet-600/[0.08] p-6 backdrop-blur-xl sm:flex-row sm:items-center sm:p-8"
        >
          <div>
            <p className="font-mono text-[11px] tracking-[0.18em] text-cyan-300 uppercase">
              Continue Exploring
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold text-white sm:text-2xl">
              Interested in collaborating or discussing any of these builds?
            </h3>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-400">
              I am always excited to explore AI workflows, cybersecurity ideas,
              and hackathon collaborations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="#contact"
              onClick={(event) => handleFooterJump(event, 'contact')}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-sky-500 to-violet-600 px-5 py-3 text-xs font-semibold text-white shadow-[0_10px_28px_-8px_rgba(59,130,246,0.65)] transition-all duration-200 hover:-translate-y-0.5 sm:text-sm"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
