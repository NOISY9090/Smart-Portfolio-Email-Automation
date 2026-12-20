import { ArrowUp } from 'lucide-react'
import { SOCIAL_LINKS } from '../data/contact'
import { NAV_ITEMS, OWNER } from '../data/portfolio'
import { scrollToSection } from '../utils/scroll'
import SocialIcon from './contact/SocialIcon'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer({ onSelectSection }) {
  const configuredSocials = SOCIAL_LINKS.filter((item) => Boolean(item.href))

  const handleJump = (event, sectionId) => {
    event.preventDefault()
    onSelectSection?.(sectionId)
    scrollToSection(sectionId)
  }

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#04060b]/85 backdrop-blur-xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/35 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Branding & Tagline */}
          <div className="space-y-4 md:col-span-5">
            <a
              href="#home"
              onClick={(event) => handleJump(event, 'home')}
              className="group inline-flex items-center gap-2.5"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/30 bg-gradient-to-br from-blue-500/20 via-cyan-400/10 to-violet-500/20 shadow-[0_0_20px_-6px_rgba(34,211,238,0.45)] transition-transform duration-300 group-hover:scale-105">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4 text-cyan-300"
                  fill="none"
                >
                  <path
                    d="M6 18V6l12 12V6"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="font-display text-lg font-bold tracking-[0.16em] text-white">
                {OWNER.name}
              </span>
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Building intelligent systems with a security-first mindset—exploring
              cybersecurity, artificial intelligence, and modern software craft.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.18em] text-slate-400 uppercase">
              Quick Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => handleJump(event, item.id)}
                    className="inline-flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-cyan-300"
                  >
                    <span className="font-mono text-[10px] text-cyan-400/75">
                      {item.index}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links & Back to Top */}
          <div className="flex flex-col items-start justify-between gap-6 md:col-span-3 md:items-end">
            {configuredSocials.length > 0 && (
              <div className="md:text-right">
                <p className="font-mono text-[11px] tracking-[0.18em] text-slate-400 uppercase">
                  Connect
                </p>
                <div className="mt-3 flex flex-wrap gap-2 md:justify-end">
                  {configuredSocials.map((social) => {
                    const isExternal = social.href.startsWith('http')
                    const isInstagram = social.id === 'instagram'
                    const isLinkedIn = social.id === 'linkedin'
                    const isGmail = social.id === 'gmail'

                    return (
                      <a
                        key={social.id}
                        href={social.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        aria-label={social.label}
                        title={social.label}
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-slate-300 transition-all duration-300 hover:-translate-y-0.5 ${
                          isLinkedIn
                            ? 'hover:border-[#0A66C2]/65 hover:bg-[#0A66C2]/20 hover:text-white hover:shadow-[0_8px_22px_-6px_rgba(10,102,194,0.5)]'
                            : isInstagram
                              ? 'hover:border-pink-400/50 hover:bg-gradient-to-br hover:from-[#f58529]/25 hover:via-[#dd2a7b]/25 hover:to-[#8134af]/25 hover:text-pink-100 hover:shadow-[0_8px_22px_-6px_rgba(221,42,123,0.45)]'
                              : isGmail
                                ? 'hover:border-[#EA4335]/55 hover:bg-gradient-to-br hover:from-[#EA4335]/20 hover:via-[#FBBC05]/15 hover:to-[#4285F4]/20 hover:shadow-[0_8px_22px_-6px_rgba(234,67,53,0.4)]'
                                : 'hover:border-cyan-400/45 hover:bg-cyan-400/10 hover:text-cyan-200'
                        }`}
                      >
                        <SocialIcon id={social.id} className="h-4 w-4" />
                      </a>
                    )
                  })}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={(event) => handleJump(event, 'home')}
              aria-label="Back to top"
              className="group inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2.5 text-xs font-semibold text-cyan-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-300/60 hover:bg-cyan-400/20 hover:text-white"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/[0.06] pt-6 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <p>
            © {CURRENT_YEAR} {OWNER.name}. {OWNER.college}.
          </p>
          <p className="font-mono text-[11px] text-slate-400">
            Designed &amp; Engineered with React, Vite &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
