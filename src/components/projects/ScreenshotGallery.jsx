import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, Image as ImageIcon, X } from 'lucide-react'
import ProjectPreview from './ProjectPreview'

export default function ScreenshotGallery({ project }) {
  const shouldReduceMotion = useReducedMotion()
  const screenshots = project.screenshots || []
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [previewLightboxOpen, setPreviewLightboxOpen] = useState(false)

  const hasLightboxOpen = lightboxIndex !== null || previewLightboxOpen

  useEffect(() => {
    if (!hasLightboxOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null)
        setPreviewLightboxOpen(false)
      } else if (lightboxIndex !== null && screenshots.length > 1) {
        if (event.key === 'ArrowRight') {
          setLightboxIndex((prev) => (prev + 1) % screenshots.length)
        } else if (event.key === 'ArrowLeft') {
          setLightboxIndex(
            (prev) => (prev - 1 + screenshots.length) % screenshots.length
          )
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [hasLightboxOpen, lightboxIndex, screenshots.length])

  const activeShot = lightboxIndex !== null ? screenshots[lightboxIndex] : null

  return (
    <div className="rounded-3xl border border-white/[0.1] bg-[#080d1a]/80 p-6 backdrop-blur-2xl sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
            <ImageIcon className="h-4 w-4" />
          </span>
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-violet-300 uppercase">
              Visuals
            </p>
            <h2 className="font-display text-lg font-bold text-white sm:text-xl">
              Screenshots &amp; Visual Preview
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPreviewLightboxOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 font-mono text-[11px] font-medium text-cyan-200 transition-colors hover:border-cyan-300/60 hover:bg-cyan-400/20 hover:text-white"
        >
          <Expand className="h-3.5 w-3.5" />
          <span>Expand Concept Preview</span>
        </button>
      </div>

      {screenshots.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {screenshots.map((shot, idx) => (
            <button
              key={shot.src}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#050914] text-left transition-all hover:-translate-y-0.5 hover:border-cyan-400/45"
            >
              <img
                src={shot.src}
                alt={shot.alt || `${project.title} screenshot ${idx + 1}`}
                loading="lazy"
                decoding="async"
                className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              {shot.caption && (
                <p className="border-t border-white/[0.08] px-3.5 py-2.5 text-xs text-slate-300">
                  {shot.caption}
                </p>
              )}
            </button>
          ))}
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <button
            type="button"
            onClick={() => setPreviewLightboxOpen(true)}
            aria-label={`Open ${project.title} visual preview in lightbox`}
            className="group relative h-56 overflow-hidden rounded-2xl border border-white/[0.1] text-left transition-colors hover:border-cyan-400/45 lg:col-span-6"
          >
            <ProjectPreview
              variant={project.previewVariant}
              code={project.code}
            />
            <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-white/[0.14] bg-[#04060b]/85 px-2.5 py-1 font-mono text-[10px] text-cyan-200 backdrop-blur-md">
              <Expand className="h-3 w-3" />
              Lightbox
            </span>
          </button>

          <div className="flex flex-col justify-center rounded-2xl border border-dashed border-white/[0.14] bg-[#050914]/75 p-6 lg:col-span-6">
            <p className="font-mono text-[11px] tracking-[0.16em] text-cyan-300 uppercase">
              Screenshot Gallery Ready
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              No real application screenshots are attached yet. Add actual
              images into{' '}
              <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-xs text-cyan-200">
                public/projects/
              </code>{' '}
              and list them in{' '}
              <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-xs text-slate-200">
                src/data/projects.js
              </code>{' '}
              to populate the interactive gallery.
            </p>
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {hasLightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} visual lightbox`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => {
              setLightboxIndex(null)
              setPreviewLightboxOpen(false)
            }}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/[0.14] bg-[#070c18] p-4 shadow-2xl sm:p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-4">
                <p className="font-mono text-xs text-cyan-300 uppercase">
                  {activeShot
                    ? `${project.title} — ${lightboxIndex + 1} / ${screenshots.length}`
                    : `${project.title} — Concept Visual`}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setLightboxIndex(null)
                    setPreviewLightboxOpen(false)
                  }}
                  aria-label="Close lightbox"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.14] bg-white/[0.04] text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {activeShot ? (
                <div className="relative flex items-center justify-center">
                  <img
                    src={activeShot.src}
                    alt={activeShot.alt || project.title}
                    className="max-h-[70svh] w-full rounded-2xl object-contain"
                  />

                  {screenshots.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex(
                            (prev) =>
                              (prev - 1 + screenshots.length) %
                              screenshots.length
                          )
                        }
                        aria-label="Previous screenshot"
                        className="absolute left-2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.15] bg-black/70 text-white hover:border-cyan-400/60"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex(
                            (prev) => (prev + 1) % screenshots.length
                          )
                        }
                        aria-label="Next screenshot"
                        className="absolute right-2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.15] bg-black/70 text-white hover:border-cyan-400/60"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}
                </div>
              ) : (
                <div className="h-[52svh] overflow-hidden rounded-2xl border border-white/[0.1]">
                  <ProjectPreview
                    variant={project.previewVariant}
                    code={project.code}
                  />
                </div>
              )}

              {activeShot?.caption && (
                <p className="mt-3 text-center text-xs text-slate-300 sm:text-sm">
                  {activeShot.caption}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
