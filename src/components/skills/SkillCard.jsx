import { motion } from 'framer-motion'
import {
  Atom,
  Bot,
  BrainCircuit,
  Code2,
  Cpu,
  FileCode2,
  FlaskConical,
  FolderGit2,
  GitBranch,
  Globe,
  HardDrive,
  Laptop,
  Network,
  Palette,
  Radar,
  SearchCheck,
  Server,
  Shield,
  ShieldAlert,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react'

const SKILL_ICON_MAP = {
  python: Code2,
  javascript: FileCode2,
  'c-lang': Cpu,
  'cybersecurity-fundamentals': Shield,
  'ethical-hacking-concepts': ShieldAlert,
  'network-security': Network,
  'web-application-security': Globe,
  'vulnerability-assessment': Radar,
  'digital-forensics': SearchCheck,
  'ai-fundamentals': BrainCircuit,
  'generative-ai': Sparkles,
  'ai-powered-applications': Bot,
  'prompt-engineering': Terminal,
  html: FileCode2,
  css: Palette,
  'react-js': Atom,
  'node-js': Server,
  flask: FlaskConical,
  git: GitBranch,
  github: FolderGit2,
  linux: HardDrive,
  'vs-code': Laptop,
}

const CATEGORY_ACCENT = {
  programming: {
    badge: 'border-blue-400/25 bg-blue-500/10 text-blue-200',
    iconBox:
      'border-blue-400/30 bg-gradient-to-br from-blue-500/20 to-cyan-400/10 text-blue-300',
    glowLine: 'via-blue-400/65',
  },
  cybersecurity: {
    badge: 'border-cyan-400/25 bg-cyan-500/10 text-cyan-200',
    iconBox:
      'border-cyan-400/30 bg-gradient-to-br from-cyan-500/20 to-blue-500/10 text-cyan-300',
    glowLine: 'via-cyan-400/70',
  },
  ai: {
    badge: 'border-violet-400/25 bg-violet-500/10 text-violet-200',
    iconBox:
      'border-violet-400/30 bg-gradient-to-br from-violet-500/20 to-cyan-400/10 text-violet-300',
    glowLine: 'via-violet-400/70',
  },
  web: {
    badge: 'border-sky-400/25 bg-sky-500/10 text-sky-200',
    iconBox:
      'border-sky-400/30 bg-gradient-to-br from-sky-500/20 to-indigo-500/10 text-sky-300',
    glowLine: 'via-sky-400/65',
  },
  tools: {
    badge: 'border-indigo-400/25 bg-indigo-500/10 text-indigo-200',
    iconBox:
      'border-indigo-400/30 bg-gradient-to-br from-indigo-500/20 to-violet-500/10 text-indigo-300',
    glowLine: 'via-indigo-400/65',
  },
}

export default function SkillCard({ skill, index }) {
  const Icon = SKILL_ICON_MAP[skill.id] || Wrench
  const accent =
    CATEGORY_ACCENT[skill.categoryId] || CATEGORY_ACCENT.cybersecurity

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.97 }}
      transition={{
        duration: 0.36,
        delay: Math.min(index * 0.03, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4 }}
      tabIndex={0}
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080d1a]/75 p-5 backdrop-blur-xl transition-colors duration-300 hover:border-cyan-400/35 hover:bg-[#0b1326]/90 focus-visible:border-cyan-400/60 sm:p-6"
    >
      {/* Top hover beam */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${accent.glowLine} to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
      />

      <div>
        <div className="flex items-start justify-between gap-3">
          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${accent.iconBox}`}
          >
            <Icon className="h-5 w-5" strokeWidth={1.8} />
          </span>

          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-wider uppercase ${accent.badge}`}
          >
            {skill.categoryLabel}
          </span>
        </div>

        <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-white transition-colors group-hover:text-cyan-200">
          {skill.name}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          {skill.summary}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-3.5">
        <span className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">
          {skill.kind}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-300/90">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/80 shadow-[0_0_6px_rgba(34,211,238,0.8)]" />
          Working &amp; Exploring
        </span>
      </div>
    </motion.article>
  )
}
