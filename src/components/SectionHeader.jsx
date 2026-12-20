import { motion, useReducedMotion } from 'framer-motion'

export default function SectionHeader({
  eyebrow,
  titleLead,
  titleAccent,
  description,
  headingId,
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-3xl"
    >
      <div className="flex items-center gap-3">
        <motion.span
          initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block h-px w-8 origin-left bg-gradient-to-r from-cyan-400 to-violet-400"
        />
        <span className="font-mono text-xs font-medium tracking-[0.2em] text-cyan-300/90 uppercase">
          {eyebrow}
        </span>
      </div>

      <h2
        id={headingId}
        className="mt-4 font-display text-3xl leading-[1.08] font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.75rem]"
      >
        <span>{titleLead} </span>
        {titleAccent && (
          <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
            {titleAccent}
          </span>
        )}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-relaxed text-slate-300/90 sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  )
}
