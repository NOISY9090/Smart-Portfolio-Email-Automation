import { useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Info,
  Sparkles,
} from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Footer from '../components/Footer'
import ArchitectureDiagram from '../components/projects/ArchitectureDiagram'
import ProjectActionButtons from '../components/projects/ProjectActionButtons'
import ProjectPreview from '../components/projects/ProjectPreview'
import ScreenshotGallery from '../components/projects/ScreenshotGallery'
import { PROJECTS_LIST } from '../data/projects'

export default function ProjectCaseStudy({ onSelectSection }) {
  const { projectId } = useParams()
  const navigate = useNavigate()
  const shouldReduceMotion = useReducedMotion()

  const projectIndex = PROJECTS_LIST.findIndex((item) => item.id === projectId)
  const project = projectIndex >= 0 ? PROJECTS_LIST[projectIndex] : null

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [projectId])

  if (!project) {
    return (
      <main className="mx-auto flex min-h-[70svh] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center">
        <p className="font-mono text-xs tracking-[0.2em] text-cyan-300 uppercase">
          Case Study Not Found
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold text-white">
          Project could not be located
        </h1>
        <Link
          to="/#projects"
          className="mt-6 inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-5 py-2.5 text-sm font-semibold text-cyan-200 transition-colors hover:bg-cyan-400/20 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>
      </main>
    )
  }

  const prevProject =
    PROJECTS_LIST[
      (projectIndex - 1 + PROJECTS_LIST.length) % PROJECTS_LIST.length
    ]
  const nextProject = PROJECTS_LIST[(projectIndex + 1) % PROJECTS_LIST.length]

  return (
    <main id="main-content" className="relative">
      <motion.article
        key={project.id}
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-6xl space-y-12 px-4 pt-8 pb-20 sm:px-6 sm:pt-12 lg:px-8"
      >
        {/* Back to Projects Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              onSelectSection?.('projects')
              navigate('/#projects')
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/45 hover:bg-white/[0.08] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-cyan-300" />
            <span>Back to Projects</span>
          </button>

          <span className="font-mono text-xs tracking-[0.16em] text-cyan-300 uppercase">
            {project.code} // Case Study
          </span>
        </div>

        {/* Hero Summary Banner */}
        <header className="grid grid-cols-1 overflow-hidden rounded-3xl border border-white/[0.1] bg-[#080d1a]/82 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.9)] backdrop-blur-2xl lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-cyan-200 uppercase">
                  {project.categoryLabel}
                </span>
                {project.featured && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-violet-400/35 bg-violet-500/10 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-violet-200 uppercase">
                    <Sparkles className="h-3 w-3 text-cyan-300" />
                    Featured
                  </span>
                )}
              </div>

              <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {project.title}
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {project.caseStudy.overview}
              </p>

              {/* Technologies Used */}
              <div className="mt-6">
                <p className="font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase">
                  Technologies Used
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/[0.1] bg-white/[0.04] px-3 py-1 font-mono text-xs text-cyan-100"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {project.stackNote && (
                  <p className="mt-2.5 flex items-center gap-1.5 text-xs text-slate-400">
                    <Info className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                    <span>{project.stackNote}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="mt-7 border-t border-white/[0.08] pt-5">
              <ProjectActionButtons
                githubUrl={project.githubUrl}
                liveUrl={project.liveUrl}
              />
            </div>
          </div>

          <div className="min-h-[260px] border-t border-white/[0.08] lg:col-span-5 lg:border-t-0 lg:border-l">
            <ProjectPreview
              variant={project.previewVariant}
              code={project.code}
            />
          </div>
        </header>

        {/* Detailed Case Study Narrative Sections */}
        <section
          aria-label="Case study details"
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {project.caseStudy.sections.map((section, idx) => (
            <motion.div
              key={section.id}
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.2) }}
              className="rounded-3xl border border-white/[0.09] bg-[#080d1a]/75 p-6 backdrop-blur-xl sm:p-7"
            >
              <span className="font-mono text-[10px] tracking-[0.18em] text-cyan-300/90 uppercase">
                0{idx + 1} // Section
              </span>
              <h2 className="mt-2 font-display text-xl font-bold text-white">
                {section.title}
              </h2>

              {section.content && (
                <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                  {section.content}
                </p>
              )}

              {section.bullets?.length > 0 && (
                <ul className="mt-3 space-y-2.5">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </section>

        {/* Visual Architecture Diagram */}
        <ArchitectureDiagram
          nodes={project.caseStudy.architectureNodes}
          note={project.caseStudy.architectureNote}
        />

        {/* Screenshot Gallery & Lightbox */}
        <ScreenshotGallery project={project} />

        {/* Previous / Next Project Navigation */}
        <nav
          aria-label="Case study pagination"
          className="grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-2"
        >
          <Link
            to={`/projects/${prevProject.id}`}
            className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.09] bg-[#080d1a]/75 p-5 backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-cyan-400/45"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-cyan-300 transition-transform group-hover:-translate-x-0.5">
                <ArrowLeft className="h-4 w-4" />
              </span>
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase">
                  Previous Project
                </p>
                <p className="mt-0.5 font-display text-base font-semibold text-white group-hover:text-cyan-200">
                  {prevProject.title}
                </p>
              </div>
            </div>
          </Link>

          <Link
            to={`/projects/${nextProject.id}`}
            className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.09] bg-[#080d1a]/75 p-5 text-right backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-cyan-400/45 sm:justify-end"
          >
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase">
                Next Project
              </p>
              <p className="mt-0.5 font-display text-base font-semibold text-white group-hover:text-cyan-200">
                {nextProject.title}
              </p>
            </div>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-cyan-300 transition-transform group-hover:translate-x-0.5">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </nav>
      </motion.article>

      <Footer
        onSelectSection={(sectionId) => {
          onSelectSection?.(sectionId)
          navigate(`/#${sectionId}`)
        }}
      />
    </main>
  )
}
