import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Info, X } from 'lucide-react'
import ProjectActionButtons from './ProjectActionButtons'
import ProjectPreview from './ProjectPreview'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/[0.12] bg-[#080d1a]/95 shadow-[0_32px_90px_-18px_rgba(0,0,0,0.95)] backdrop-blur-2xl"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.14] bg-[#04060b]/80 text-slate-300 backdrop-blur-md transition-colors hover:border-cyan-400/50 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Preview Banner */}
            <div className="h-56 w-full border-b border-white/[0.08] sm:h-64">
              <ProjectPreview
                variant={project.previewVariant}
                code={project.code}
              />
            </div>

            {/* Modal Content */}
            <div className="space-y-6 p-6 sm:p-8">
              <div>
                <span className="inline-flex rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] tracking-[0.14em] text-cyan-200 uppercase">
                  {project.categoryLabel}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {project.summary}
                </p>
                {project.details && (
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {project.details}
                  </p>
                )}
              </div>

              {project.highlights?.length > 0 && (
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
                  <p className="font-mono text-[11px] tracking-[0.16em] text-cyan-300 uppercase">
                    Key Capabilities &amp; Scope
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <p className="font-mono text-[11px] tracking-[0.16em] text-slate-400 uppercase">
                  Technologies &amp; Focus Tags
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {project.stackNote && (
                  <p className="mt-3 flex items-center gap-2 text-xs text-slate-400">
                    <Info className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                    <span>{project.stackNote}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                <ProjectActionButtons
                  githubUrl={project.githubUrl}
                  liveUrl={project.liveUrl}
                />

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-white/[0.25] hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
