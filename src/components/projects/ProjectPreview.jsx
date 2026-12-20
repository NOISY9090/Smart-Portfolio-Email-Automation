import { motion } from 'framer-motion'
import { Bot, FileText, Leaf, Recycle, Sparkles, Wrench } from 'lucide-react'

function AgentPreview() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#071329] via-[#0a0f24] to-[#130b29] p-6">
      {/* Radial glow */}
      <div
        aria-hidden="true"
        className="absolute h-56 w-56 rounded-full bg-cyan-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -right-8 -bottom-8 h-44 w-44 rounded-full bg-violet-500/25 blur-3xl"
      />

      {/* Orbital rings */}
      <div
        aria-hidden="true"
        className="absolute h-52 w-52 rounded-full border border-cyan-400/15"
      />
      <div
        aria-hidden="true"
        className="absolute h-36 w-36 rounded-full border border-dashed border-violet-400/25"
      />

      {/* Node workflow illustration */}
      <div className="relative z-10 flex w-full max-w-[270px] flex-col items-center gap-4">
        <div className="flex w-full items-center justify-between rounded-xl border border-white/[0.1] bg-[#060b16]/85 px-3.5 py-2 backdrop-blur-md">
          <span className="font-mono text-[10px] text-cyan-300">TRIGGER // TASK</span>
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
        </div>

        <motion.div
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-400/40 bg-gradient-to-br from-blue-500/25 via-cyan-400/15 to-violet-500/25 shadow-[0_0_40px_-8px_rgba(34,211,238,0.6)]"
        >
          <Bot className="h-9 w-9 text-cyan-200" />
          <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-lg border border-violet-400/40 bg-[#0b1022] text-violet-300">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
        </motion.div>

        <div className="grid w-full grid-cols-3 gap-2">
          {['Plan', 'Execute', 'Assist'].map((step) => (
            <div
              key={step}
              className="rounded-lg border border-white/[0.08] bg-white/[0.04] py-1.5 text-center font-mono text-[10px] text-slate-300"
            >
              {step}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function SummarizerPreview() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#071426] via-[#0a1228] to-[#120e2b] p-5">
      <div
        aria-hidden="true"
        className="absolute -top-10 left-1/4 h-44 w-44 rounded-full bg-sky-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute right-0 bottom-0 h-40 w-40 rounded-full bg-violet-500/20 blur-3xl"
      />

      <div className="relative z-10 flex w-full max-w-[260px] items-center gap-3">
        {/* Source document panel */}
        <div className="flex-1 space-y-2 rounded-xl border border-white/[0.08] bg-[#060b16]/80 p-3 backdrop-blur-md">
          <div className="flex items-center gap-1.5">
            <FileText className="h-3.5 w-3.5 text-slate-400" />
            <span className="font-mono text-[9px] text-slate-400 uppercase">
              Source
            </span>
          </div>
          <div className="space-y-1.5">
            <div className="h-1.5 w-full rounded-full bg-slate-700/80" />
            <div className="h-1.5 w-5/6 rounded-full bg-slate-700/70" />
            <div className="h-1.5 w-full rounded-full bg-slate-700/60" />
            <div className="h-1.5 w-4/5 rounded-full bg-slate-700/60" />
            <div className="h-1.5 w-2/3 rounded-full bg-slate-700/50" />
          </div>
        </div>

        {/* AI Distillation node */}
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/40 bg-gradient-to-br from-sky-500/25 to-violet-500/25 text-cyan-200 shadow-[0_0_24px_-4px_rgba(56,189,248,0.55)]">
          <Sparkles className="h-4 w-4" />
        </div>

        {/* Summary output panel */}
        <div className="flex-1 space-y-2 rounded-xl border border-cyan-400/25 bg-cyan-400/[0.06] p-3 backdrop-blur-md">
          <span className="block font-mono text-[9px] text-cyan-300 uppercase">
            Digest
          </span>
          <div className="space-y-1.5">
            <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-cyan-400 to-sky-400" />
            <div className="h-1.5 w-4/5 rounded-full bg-gradient-to-r from-sky-400 to-violet-400" />
            <div className="h-1.5 w-3/4 rounded-full bg-violet-400/80" />
          </div>
        </div>
      </div>
    </div>
  )
}

function SahayaPreview() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#061821] via-[#091426] to-[#110e29] p-5">
      <div
        aria-hidden="true"
        className="absolute -top-8 -left-8 h-44 w-44 rounded-full bg-emerald-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute right-0 bottom-0 h-44 w-44 rounded-full bg-cyan-500/20 blur-3xl"
      />

      <div className="relative z-10 flex w-full max-w-[260px] flex-col items-center gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
            <Leaf className="h-5 w-5" />
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/40 bg-gradient-to-br from-emerald-500/20 via-cyan-400/15 to-violet-500/20 text-cyan-200 shadow-[0_0_28px_-6px_rgba(34,211,238,0.5)]">
            <Recycle className="h-6 w-6" />
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-400/10 text-violet-300">
            <Wrench className="h-5 w-5" />
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-1.5">
          {['Reuse', 'Repair', 'Recycle', 'Vendors'].map((pill) => (
            <span
              key={pill}
              className="rounded-full border border-white/[0.1] bg-[#060b16]/80 px-2.5 py-0.5 font-mono text-[10px] text-slate-200"
            >
              {pill}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function ProjectPreview({ variant, code }) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      {variant === 'agent' && <AgentPreview />}
      {variant === 'summarizer' && <SummarizerPreview />}
      {variant === 'sahaya' && <SahayaPreview />}

      {/* Subtle corner code watermark */}
      <span className="pointer-events-none absolute top-3 left-3 rounded-md border border-white/[0.1] bg-[#040711]/75 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-cyan-300 uppercase backdrop-blur-md">
        {code}
      </span>

      {/* Subtle architectural grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
    </div>
  )
}
