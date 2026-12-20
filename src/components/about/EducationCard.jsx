import { motion } from 'framer-motion'
import { Award, Building2, GraduationCap, MapPin } from 'lucide-react'
import { EDUCATION_INFO } from '../../data/about'

export default function EducationCard() {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Education details"
      className="group relative overflow-hidden rounded-3xl border border-white/[0.1] bg-[#080d1a]/75 p-6 shadow-[0_24px_70px_-24px_rgba(0,0,0,0.85)] backdrop-blur-2xl transition-colors duration-300 hover:border-cyan-400/30 sm:p-8"
    >
      {/* Subtle corner accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 h-52 w-52 rounded-full bg-gradient-to-br from-cyan-500/15 via-blue-500/10 to-violet-500/15 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-blue-500/20 via-cyan-400/10 to-violet-500/20 text-cyan-300 shadow-[0_0_24px_-8px_rgba(34,211,238,0.5)]">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <p className="font-mono text-[11px] tracking-[0.18em] text-cyan-300/90 uppercase">
              Education
            </p>
            <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
              {EDUCATION_INFO.degree}
            </h3>
            <p className="mt-1 text-sm font-medium text-sky-300/95">
              {EDUCATION_INFO.department}
            </p>
          </div>
        </div>

        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.07] px-3 py-1 font-mono text-[11px] text-emerald-200">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          {EDUCATION_INFO.status}
        </span>
      </div>

      <div className="relative mt-6 grid grid-cols-1 gap-3 border-t border-white/[0.08] pt-5 sm:grid-cols-2">
        <div className="flex items-start gap-2.5">
          <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" />
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-slate-500 uppercase">
              Institution
            </p>
            <p className="mt-0.5 text-sm font-medium text-slate-200">
              {EDUCATION_INFO.institution}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-slate-500 uppercase">
              Location
            </p>
            <p className="mt-0.5 text-sm font-medium text-slate-200">
              {EDUCATION_INFO.location}
            </p>
          </div>
        </div>
      </div>

      <ul className="relative mt-5 flex flex-wrap gap-2">
        {EDUCATION_INFO.highlights.map((item) => (
          <li
            key={item}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300"
          >
            <Award className="h-3.5 w-3.5 shrink-0 text-cyan-400/80" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </motion.article>
  )
}
