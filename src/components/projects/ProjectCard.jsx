import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { usePointerCapabilities } from '../../hooks/usePointerCapabilities'
import ProjectActionButtons from './ProjectActionButtons'
import ProjectPreview from './ProjectPreview'

export default function ProjectCard({
  project,
  index,
  featured = false,
}) {
  const navigate = useNavigate()
  const { allowPointerEffects, isTablet } = usePointerCapabilities()

  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const pointerPctX = useMotionValue(50)
  const pointerPctY = useMotionValue(50)

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 })
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 })

  const previewShiftX = useTransform(rotateY, [-5, 5], [-6, 6])
  const previewShiftY = useTransform(rotateX, [-5, 5], [6, -6])

  const borderSpotlight = useMotionTemplate`radial-gradient(360px circle at ${pointerPctX}% ${pointerPctY}%, rgba(34, 211, 238, 0.16), rgba(139, 92, 246, 0.08) 42%, transparent 72%)`

  const tiltRange = isTablet ? 2.6 : 4.5

  const handleMouseMove = (event) => {
    if (!allowPointerEffects) return
    const rect = event.currentTarget.getBoundingClientRect()
    const nx = (event.clientX - rect.left) / rect.width
    const ny = (event.clientY - rect.top) / rect.height
    rawRotateX.set(-(ny - 0.5) * tiltRange * 2)
    rawRotateY.set((nx - 0.5) * tiltRange * 2)
    pointerPctX.set(nx * 100)
    pointerPctY.set(ny * 100)
  }

  const handleMouseLeave = () => {
    rawRotateX.set(0)
    rawRotateY.set(0)
    pointerPctX.set(50)
    pointerPctY.set(50)
  }

  const handleCardClick = (event) => {
    if (event.target.closest('a, button')) return
    navigate(`/projects/${project.id}`)
  }

  return (
    <motion.article
      layout
      data-cursor="card"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.08, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      onClick={handleCardClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        allowPointerEffects
          ? { transformPerspective: 1100, rotateX, rotateY }
          : undefined
      }
      className={`group relative cursor-pointer overflow-hidden rounded-3xl border border-white/[0.1] bg-[#080d1a]/82 shadow-[0_24px_75px_-24px_rgba(0,0,0,0.85)] backdrop-blur-2xl transition-colors duration-300 hover:border-cyan-400/45 hover:shadow-[0_28px_85px_-24px_rgba(34,211,238,0.22)] ${
        featured
          ? 'grid grid-cols-1 lg:grid-cols-12'
          : 'flex h-full flex-col justify-between'
      }`}
    >
      {/* Dynamic pointer-following radial glow overlay */}
      {allowPointerEffects && (
        <motion.div
          aria-hidden="true"
          style={{ background: borderSpotlight }}
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}

      {/* Top gradient glow border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Visual Preview Area with subtle depth movement */}
      <div
        className={
          featured
            ? 'relative min-h-[250px] overflow-hidden border-b border-white/[0.08] lg:col-span-6 lg:min-h-[360px] lg:border-r lg:border-b-0'
            : 'relative h-52 w-full shrink-0 overflow-hidden border-b border-white/[0.08]'
        }
      >
        <motion.div
          style={
            allowPointerEffects
              ? { x: previewShiftX, y: previewShiftY }
              : undefined
          }
          className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        >
          <ProjectPreview variant={project.previewVariant} code={project.code} />
        </motion.div>

        {featured && (
          <span className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-violet-400/35 bg-[#070b18]/85 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-violet-200 uppercase backdrop-blur-md">
            <Sparkles className="h-3 w-3 text-cyan-300" />
            Featured Build
          </span>
        )}
      </div>

      {/* Content Area */}
      <div
        className={`relative z-20 flex flex-1 flex-col justify-between p-6 sm:p-7 ${
          featured ? 'lg:col-span-6 lg:p-8' : ''
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-0.5 font-mono text-[10px] tracking-[0.14em] text-cyan-200 uppercase">
              {project.categoryLabel}
            </span>
          </div>

          <h3
            className={`mt-4 font-display font-bold tracking-tight text-white transition-colors group-hover:text-cyan-200 ${
              featured ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
            }`}
          >
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-slate-300/90 sm:text-[15px]">
            {project.summary}
          </p>

          {/* Key Feature Preview for Featured Project */}
          {featured && project.highlights?.length > 0 && (
            <ul className="mt-4 space-y-2 border-t border-white/[0.07] pt-4">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-400 sm:text-sm"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Technology Tags */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors group-hover:border-cyan-400/25 group-hover:text-cyan-100"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Actions Footer */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-5">
          <ProjectActionButtons
            githubUrl={project.githubUrl}
            liveUrl={project.liveUrl}
          />

          <Link
            to={`/projects/${project.id}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs font-semibold text-cyan-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-300/60 hover:bg-cyan-400/20 hover:text-white"
          >
            <span>View Case Study</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  )
}
