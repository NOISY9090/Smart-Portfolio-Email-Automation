import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Search, Shield, Terminal, X } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { NAV_ITEMS, OWNER } from '../data/portfolio'
import { scrollToSection } from '../utils/scroll'

export default function Navbar({
  activeSection,
  onSelectSection,
  onOpenTerminal,
  onOpenCommandPalette,
}) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const shortcutLabel = useMemo(() => {
    if (typeof navigator === 'undefined') return 'Ctrl K'
    return /mac|iphone|ipad|ipod/i.test(navigator.userAgent)
      ? '⌘K'
      : 'Ctrl K'
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileOpen])

  const handleNavClick = (event, sectionId) => {
    event.preventDefault()
    setMobileOpen(false)
    onSelectSection?.(sectionId)

    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`)
      requestAnimationFrame(() => scrollToSection(sectionId))
      return
    }

    scrollToSection(sectionId)
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'border-b border-white/[0.09] bg-[#060a14]/80 shadow-[0_12px_40px_-14px_rgba(2,6,23,0.9)] backdrop-blur-2xl'
          : 'border-b border-white/[0.04] bg-[#04060b]/45 backdrop-blur-xl'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand mark & personal logo */}
        <a
          href="#home"
          onClick={(event) => handleNavClick(event, 'home')}
          className="group inline-flex items-center gap-2.5 rounded-lg py-1 pr-2 transition-opacity hover:opacity-95"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-gradient-to-br from-blue-500/20 via-cyan-400/10 to-violet-500/20 shadow-[0_0_20px_-6px_rgba(34,211,238,0.5)] transition-transform duration-300 group-hover:scale-105">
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
          <span className="font-display text-base font-bold tracking-[0.16em] text-white sm:text-lg">
            {OWNER.brand.slice(0, -1)}
            <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-400 bg-clip-text text-transparent">
              .
            </span>
          </span>
        </a>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.03] p-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(event) => handleNavClick(event, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 lg:px-4 ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full border border-cyan-400/30 bg-gradient-to-r from-blue-500/20 via-cyan-400/15 to-violet-500/20 shadow-[0_0_20px_-6px_rgba(34,211,238,0.45)]"
                    />
                  )}
                  <span>{item.label}</span>
                </a>
              </li>
            )
          })}
        </ul>

        {/* Right Actions: SOC Dashboard, Command Palette, Terminal trigger & mobile menu button */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <Link
            to="/cybersecurity-dashboard"
            aria-current={activeSection === 'soc' ? 'page' : undefined}
            aria-label="Open Cybersecurity Dashboard"
            className={`hidden h-10 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-medium transition-colors lg:inline-flex ${
              activeSection === 'soc'
                ? 'border-cyan-400/50 bg-cyan-400/15 text-cyan-200'
                : 'border-white/[0.1] bg-white/[0.03] text-slate-300 hover:border-cyan-400/45 hover:bg-white/[0.07] hover:text-white'
            }`}
          >
            <Shield className="h-3.5 w-3.5 text-cyan-300" />
            <span className="font-mono text-[11px]">SOC</span>
          </Link>

          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/45 hover:bg-white/[0.07] hover:text-white sm:px-3"
          >
            <Search className="h-4 w-4 text-cyan-300" />
            <kbd className="hidden rounded border border-white/[0.12] bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-slate-300 lg:inline">
              {shortcutLabel}
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenTerminal}
            aria-label="Open interactive terminal"
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-cyan-400/25 bg-white/[0.03] px-3 text-xs font-medium text-cyan-200 transition-colors hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-white"
          >
            <Terminal className="h-4 w-4 text-cyan-300" />
            <span className="hidden font-mono text-[11px] sm:inline">
              CLI
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-slate-200 transition-colors hover:border-cyan-400/40 hover:bg-white/[0.08] hover:text-white md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile animated drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#060a14]/95 backdrop-blur-2xl md:hidden"
          >
            <ul className="mx-auto flex max-w-7xl flex-col gap-1.5 px-4 py-4 sm:px-6">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id
                return (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ delay: idx * 0.035, duration: 0.2 }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={(event) => handleNavClick(event, item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-medium transition-all ${
                        isActive
                          ? 'border-cyan-400/35 bg-gradient-to-r from-blue-500/15 via-cyan-500/10 to-violet-500/15 text-white'
                          : 'border-white/[0.05] bg-white/[0.02] text-slate-300 hover:border-white/[0.12] hover:bg-white/[0.05] hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-xs text-cyan-400/80">
                          {item.index}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isActive
                            ? 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]'
                            : 'bg-slate-600'
                        }`}
                      />
                    </a>
                  </motion.li>
                )
              })}

              <li className="mt-1">
                <Link
                  to="/cybersecurity-dashboard"
                  onClick={() => setMobileOpen(false)}
                  aria-current={activeSection === 'soc' ? 'page' : undefined}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-medium transition-all ${
                    activeSection === 'soc'
                      ? 'border-cyan-400/45 bg-cyan-400/12 text-cyan-200'
                      : 'border-cyan-400/20 bg-cyan-500/[0.06] text-slate-200 hover:border-cyan-400/40 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Shield className="h-4 w-4 text-cyan-300" />
                    <span>Cybersecurity Dashboard</span>
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-cyan-300 uppercase">
                    SOC DEMO
                  </span>
                </Link>
              </li>

              <li className="mt-2 grid grid-cols-2 gap-2 border-t border-white/[0.08] pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenCommandPalette?.()
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-3 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/45 hover:text-white"
                >
                  <Search className="h-3.5 w-3.5 text-cyan-300" />
                  <span>Quick Search</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenTerminal?.()
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-3 py-2.5 text-xs font-medium text-cyan-200 transition-colors hover:border-cyan-300/60 hover:text-white"
                >
                  <Terminal className="h-3.5 w-3.5 text-cyan-300" />
                  <span>Open Terminal</span>
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
