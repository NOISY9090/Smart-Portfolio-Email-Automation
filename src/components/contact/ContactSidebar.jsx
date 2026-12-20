import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Mail,
  Share2,
} from 'lucide-react'
import { CONTACT_CONFIG, SOCIAL_LINKS } from '../../data/contact'
import SocialIcon from './SocialIcon'

export default function ContactSidebar() {
  const shouldReduceMotion = useReducedMotion()
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = async () => {
    const email = CONTACT_CONFIG.email
    if (!email) return

    try {
      await navigator.clipboard.writeText(email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = email
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'absolute'
      textarea.style.left = '-9999px'
      document.body.appendChild(textarea)
      textarea.select()
      try {
        document.execCommand('copy')
        setCopiedEmail(true)
        window.setTimeout(() => setCopiedEmail(false), 2200)
      } finally {
        document.body.removeChild(textarea)
      }
    }
  }

  return (
    <div className="space-y-6">
      {/* Direct Contact & Social Connection Cards */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl border border-white/[0.1] bg-[#080d1a]/85 p-5 backdrop-blur-2xl sm:p-7"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-violet-400/50"
        />

        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] tracking-[0.18em] text-cyan-300 uppercase">
              Direct Channels
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-white">
              Connect Online
            </h3>
          </div>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
            <Share2 className="h-4 w-4" />
          </span>
        </div>

        {/* Direct Email + One-Click Copy Card */}
        <div className="mt-5 rounded-2xl border border-cyan-400/25 bg-gradient-to-r from-cyan-500/10 via-blue-500/8 to-violet-500/10 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-cyan-300 uppercase">
                <Mail className="h-3 w-3" />
                <span>Primary Inbox</span>
              </p>
              <a
                href={`mailto:${CONTACT_CONFIG.email}`}
                className="mt-1 block truncate text-sm font-medium text-white transition-colors hover:text-cyan-200"
              >
                {CONTACT_CONFIG.email}
              </a>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-[#060c1a]/85 px-3 py-1.5 font-mono text-[11px] font-medium text-cyan-100 transition-all hover:border-cyan-300/65 hover:bg-cyan-400/15"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-300" />
                  <span className="text-emerald-200">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-cyan-300" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Social Cards: Gmail, LinkedIn, Instagram, GitHub */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {SOCIAL_LINKS.map((social) => {
            const hasHref = Boolean(social.href)
            const isExternal = hasHref && social.href.startsWith('http')
            const isInstagram = social.id === 'instagram'
            const isLinkedIn = social.id === 'linkedin'
            const isGmail = social.id === 'gmail'
            const isGithub = social.id === 'github'

            const accentGlow = isLinkedIn
              ? 'hover:border-[#0A66C2]/65 hover:shadow-[0_12px_30px_-10px_rgba(10,102,194,0.5)]'
              : isInstagram
                ? 'hover:border-pink-400/45 hover:shadow-[0_12px_30px_-10px_rgba(221,42,123,0.4)]'
                : isGmail
                  ? 'hover:border-[#EA4335]/55 hover:shadow-[0_12px_30px_-10px_rgba(234,67,53,0.4)]'
                  : 'hover:border-cyan-400/45 hover:shadow-[0_12px_30px_-10px_rgba(34,211,238,0.3)]'

            const iconTheme = isLinkedIn
              ? 'text-[#3898ff] group-hover:border-[#0A66C2]/60 group-hover:from-[#0A66C2]/30 group-hover:to-sky-500/25 group-hover:text-white'
              : isInstagram
                ? 'text-pink-200 group-hover:border-pink-400/50 group-hover:from-[#f58529]/30 group-hover:via-[#dd2a7b]/30 group-hover:to-[#8134af]/30 group-hover:text-white'
                : isGmail
                  ? 'group-hover:border-[#EA4335]/50 group-hover:from-[#EA4335]/20 group-hover:via-[#FBBC05]/15 group-hover:to-[#4285F4]/20'
                  : 'text-cyan-300 group-hover:border-cyan-400/45 group-hover:text-white'

            const subtitle = hasHref
              ? social.description || social.handle
              : 'Link not configured yet'

            if (!hasHref) {
              return (
                <div
                  key={social.id}
                  className="flex min-h-[68px] w-full items-center justify-between rounded-2xl border border-dashed border-white/[0.12] bg-white/[0.02] px-4 py-3.5"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-slate-400">
                      <SocialIcon id={social.id} className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-semibold text-slate-200">
                        {social.label}
                      </p>
                      <p className="text-xs text-slate-500">{subtitle}</p>
                    </div>
                  </div>
                  <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-slate-400">
                    Unset
                  </span>
                </div>
              )
            }

            return (
              <a
                key={social.id}
                href={social.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                aria-label={social.label}
                className={`group relative flex min-h-[68px] w-full items-center justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 ${accentGlow}`}
              >
                {isLinkedIn && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A66C2]/20 via-sky-500/10 to-[#0A66C2]/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                )}

                {isInstagram && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#f58529]/15 via-[#dd2a7b]/15 to-[#8134af]/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                )}

                {isGmail && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#EA4335]/15 via-[#FBBC05]/10 to-[#4285F4]/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                )}

                {isGithub && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-cyan-500/12 via-slate-500/8 to-violet-500/12 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                )}

                <div className="relative flex min-w-0 items-center gap-3">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-gradient-to-br from-blue-500/15 to-violet-500/15 transition-all duration-300 ${iconTheme}`}
                  >
                    <SocialIcon id={social.id} className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold text-white">
                      {social.label}
                    </p>
                    <p className="truncate text-xs text-slate-400">
                      {isGmail ? 'Email directly via mail app' : subtitle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className={`relative h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    isLinkedIn
                      ? 'group-hover:text-sky-300'
                      : isInstagram
                        ? 'group-hover:text-pink-200'
                        : isGmail
                          ? 'group-hover:text-rose-200'
                          : 'group-hover:text-cyan-300'
                  }`}
                />
              </a>
            )
          })}
        </div>
      </motion.div>

      {/* Resume Preview & Download Card */}
      <motion.div
        id="resume"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="group relative scroll-mt-24 overflow-hidden rounded-3xl border border-white/[0.1] bg-gradient-to-br from-[#080d1a]/85 via-[#091224]/80 to-[#110b24]/80 p-5 backdrop-blur-2xl transition-colors duration-300 hover:border-cyan-400/35 sm:p-7"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/70 to-transparent opacity-50 transition-opacity duration-300 group-hover:opacity-100"
        />

        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] tracking-[0.18em] text-violet-300 uppercase">
              Curriculum Vitae
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-white">
              Resume
            </h3>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15 text-violet-300">
            <FileText className="h-5 w-5" />
          </span>
        </div>

        {/* Embedded Original PDF Preview */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-white/[0.1] bg-[#050914]">
          <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#070d1d] px-3.5 py-2">
            <span className="font-mono text-[10px] tracking-[0.14em] text-slate-300 uppercase">
              resume.pdf
            </span>
            <span className="rounded bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
              PDF Preview
            </span>
          </div>

          <div className="relative h-64 w-full bg-[#060b18] sm:h-72">
            <iframe
              src={`${CONTACT_CONFIG.resumeUrl}#toolbar=0&navpanes=0&view=FitH`}
              title="Navaneeth Mohan Resume PDF preview"
              loading="lazy"
              className="h-full w-full border-0"
            />
          </div>
        </div>

        {/* Download & Full View Actions */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <a
            href={CONTACT_CONFIG.resumeUrl}
            download="resume.pdf"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-sky-500 to-violet-600 px-4 py-3 text-xs font-semibold text-white shadow-[0_10px_28px_-8px_rgba(59,130,246,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-8px_rgba(34,211,238,0.6)] sm:text-sm"
          >
            <Download className="h-4 w-4 shrink-0" />
            <span>Download Resume</span>
          </a>

          <a
            href={CONTACT_CONFIG.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-3 text-xs font-semibold text-cyan-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-300/60 hover:bg-cyan-400/20 hover:text-white sm:text-sm"
          >
            <ExternalLink className="h-4 w-4 shrink-0" />
            <span>View Full Resume</span>
          </a>
        </div>
      </motion.div>
    </div>
  )
}
