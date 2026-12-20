import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, Layers } from 'lucide-react'

export default function ArchitectureDiagram({ nodes, note }) {
  const shouldReduceMotion = useReducedMotion()

  if (!nodes || nodes.length === 0) return null

  return (
    <div className="rounded-3xl border border-white/[0.1] bg-[#080d1a]/80 p-6 backdrop-blur-2xl sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
            <Layers className="h-4 w-4" />
          </span>
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-cyan-300 uppercase">
              System Flow
            </p>
            <h2 className="font-display text-lg font-bold text-white sm:text-xl">
              Technical Architecture
            </h2>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
        {nodes.map((node, index) => (
          <div
            key={node.id}
            className="flex flex-1 flex-col items-center gap-3 lg:flex-row"
          >
            <motion.div
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="w-full flex-1 rounded-2xl border border-white/[0.1] bg-gradient-to-br from-[#0b1326]/90 to-[#060b17]/95 p-5 transition-colors hover:border-cyan-400/40"
            >
              <span className="inline-flex rounded-full border border-violet-400/25 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-violet-200 uppercase">
                {node.layer}
              </span>
              <h3 className="mt-3 font-display text-base font-semibold text-white">
                {node.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                {node.detail}
              </p>
            </motion.div>

            {index < nodes.length - 1 && (
              <div
                aria-hidden="true"
                className="flex shrink-0 items-center justify-center text-cyan-400/80"
              >
                <ArrowDown className="h-5 w-5 lg:hidden" />
                <ArrowRight className="hidden h-5 w-5 lg:block" />
              </div>
            )}
          </div>
        ))}
      </div>

      {note && (
        <p className="mt-5 border-t border-white/[0.06] pt-4 text-xs text-slate-400">
          {note}
        </p>
      )}
    </div>
  )
}
