import { motion } from 'framer-motion'
import { Compass, Sparkles } from 'lucide-react'

export default function ComingSoonCard() {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex h-full min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-3xl border border-dashed border-cyan-400/25 bg-[#070c18]/65 p-8 text-center backdrop-blur-xl transition-colors duration-300 hover:border-cyan-400/45 hover:bg-[#091022]/80"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-12 rounded-full bg-gradient-to-tr from-blue-500/10 via-cyan-400/5 to-violet-500/10 blur-3xl opacity-70 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative z-10 flex max-w-xs flex-col items-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-blue-500/15 via-cyan-400/10 to-violet-500/20 text-cyan-300 shadow-[0_0_28px_-8px_rgba(34,211,238,0.5)] transition-transform duration-300 group-hover:scale-105">
          <Compass className="h-6 w-6" />
        </div>

        <span className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-violet-400/25 bg-violet-500/10 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-violet-200 uppercase">
          <Sparkles className="h-3 w-3" />
          In Development
        </span>

        <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-white">
          More Projects Coming Soon
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
          New experiments across cybersecurity tooling, AI systems, and secure
          web applications are actively being built and documented.
        </p>
      </div>
    </motion.article>
  )
}
