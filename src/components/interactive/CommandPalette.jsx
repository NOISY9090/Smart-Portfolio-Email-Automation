import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUp,
  Award,
  Compass,
  CornerDownLeft,
  Cpu,
  Download,
  FileText,
  FolderGit2,
  Home,
  Mail,
  Search,
  Shield,
  Sparkles,
  Terminal,
  UserRound,
  X,
} from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  COMMAND_PALETTE_GROUPS,
  COMMAND_PALETTE_ITEMS,
} from '../../data/commandPalette'
import { scrollToSection } from '../../utils/scroll'
import { playUiTone } from '../../utils/sound'
import SocialIcon from '../contact/SocialIcon'

function CommandIcon({ icon }) {
  if (icon.startsWith('social-')) {
    return <SocialIcon id={icon.replace('social-', '')} className="h-4 w-4" />
  }

  const ICON_MAP = {
    home: Home,
    user: UserRound,
    cpu: Cpu,
    folder: FolderGit2,
    compass: Compass,
    award: Award,
    mail: Mail,
    shield: Shield,
    sparkles: Sparkles,
    file: FileText,
    download: Download,
    terminal: Terminal,
    'arrow-up': ArrowUp,
  }

  const Icon = ICON_MAP[icon] || Search
  return <Icon className="h-4 w-4" />
}

function HighlightedText({ text, query }) {
  const trimmed = query.trim()
  if (!trimmed) return text

  const lowerText = text.toLowerCase()
  const lowerQuery = trimmed.toLowerCase()
  const matchIndex = lowerText.indexOf(lowerQuery)

  if (matchIndex === -1) return text

  const before = text.slice(0, matchIndex)
  const match = text.slice(matchIndex, matchIndex + trimmed.length)
  const after = text.slice(matchIndex + trimmed.length)

  return (
    <>
      {before}
      <span className="rounded bg-cyan-400/20 px-0.5 text-cyan-200">
        {match}
      </span>
      {after}
    </>
  )
}

export default function CommandPalette({
  isOpen,
  onClose,
  onOpenTerminal,
  onSelectSection,
  soundEnabled,
}) {
  const shouldReduceMotion = useReducedMotion()
  const location = useLocation()
  const navigate = useNavigate()

  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)

  const inputRef = useRef(null)
  const listRef = useRef(null)
  const lastFocusedRef = useRef(null)

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return COMMAND_PALETTE_ITEMS

    return COMMAND_PALETTE_ITEMS.filter((item) => {
      const haystack = `${item.label} ${item.subtitle || ''} ${item.group} ${item.keywords || ''}`.toLowerCase()
      return haystack.includes(q)
    })
  }, [query])

  const groupedSections = useMemo(() => {
    const groups = []
    let runningIndex = 0

    for (const groupName of COMMAND_PALETTE_GROUPS) {
      const items = filteredItems.filter((item) => item.group === groupName)
      if (items.length > 0) {
        groups.push({
          name: groupName,
          items: items.map((item) => {
            const index = runningIndex
            runningIndex += 1
            return { ...item, flatIndex: index }
          }),
        })
      }
    }

    return groups
  }, [filteredItems])

  const activeIndex =
    filteredItems.length === 0
      ? -1
      : Math.min(selectedIndex, filteredItems.length - 1)

  useEffect(() => {
    if (!isOpen) return undefined

    lastFocusedRef.current = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus()
    }, 40)

    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = previousOverflow
      if (
        lastFocusedRef.current &&
        typeof lastFocusedRef.current.focus === 'function'
      ) {
        lastFocusedRef.current.focus()
      }
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen || activeIndex < 0 || !listRef.current) return
    const activeEl = listRef.current.querySelector(
      `[data-command-index="${activeIndex}"]`
    )
    activeEl?.scrollIntoView({ block: 'nearest' })
  }, [isOpen, activeIndex])

  const executeCommand = (item) => {
    if (!item) return
    playUiTone(soundEnabled, 'click')
    setQuery('')
    setSelectedIndex(0)
    onClose()

    if (item.kind === 'section') {
      onSelectSection?.(item.target)
      if (location.pathname !== '/') {
        navigate(`/#${item.target}`)
        return
      }
      window.setTimeout(() => scrollToSection(item.target), 80)
      return
    }

    if (item.kind === 'route') {
      navigate(item.target)
      return
    }

    if (item.kind === 'terminal') {
      window.setTimeout(() => onOpenTerminal?.(), 100)
      return
    }

    if (item.kind === 'external') {
      window.open(item.target, '_blank', 'noopener,noreferrer')
      return
    }

    if (item.kind === 'download') {
      const link = document.createElement('a')
      link.href = item.target
      link.download = item.downloadName || 'resume.pdf'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      return
    }

    if (item.kind === 'mailto') {
      window.location.assign(item.target)
    }
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      setQuery('')
      setSelectedIndex(0)
      onClose()
      return
    }

    if (filteredItems.length === 0) return

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setSelectedIndex((prev) => (prev + 1) % filteredItems.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setSelectedIndex(
        (prev) => (prev - 1 + filteredItems.length) % filteredItems.length
      )
    } else if (event.key === 'Enter' && activeIndex >= 0) {
      event.preventDefault()
      executeCommand(filteredItems[activeIndex])
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Universal Command Palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={() => {
            setQuery('')
            setSelectedIndex(0)
            onClose()
          }}
          className="fixed inset-0 z-[72] flex items-start justify-center bg-black/75 px-3 pt-6 pb-6 backdrop-blur-md sm:px-6 sm:pt-20"
        >
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.96, y: -10 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: -8 }
            }
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-cyan-400/30 bg-[#060b16]/95 shadow-[0_0_55px_-14px_rgba(34,211,238,0.35),0_28px_80px_-16px_rgba(0,0,0,0.95)] backdrop-blur-2xl"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5 sm:px-5">
              <Search className="h-4 w-4 shrink-0 text-cyan-300" />
              <input
                ref={inputRef}
                type="text"
                data-command-palette-input="true"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value)
                  setSelectedIndex(0)
                }}
                placeholder="Search commands, projects, sections..."
                aria-label="Search commands, projects, sections"
                autoComplete="off"
                spellCheck="false"
                className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
              />

              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    setSelectedIndex(0)
                    inputRef.current?.focus()
                  }}
                  aria-label="Clear search query"
                  className="rounded-lg border border-white/[0.1] bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300 hover:text-white"
                >
                  Clear
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setSelectedIndex(0)
                  onClose()
                }}
                aria-label="Close command palette"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.04] text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Searchable Results */}
            <div
              ref={listRef}
              role="listbox"
              aria-label="Command palette results"
              className="max-h-[58svh] overflow-y-auto p-2.5 sm:p-3"
            >
              {groupedSections.length > 0 ? (
                <div className="space-y-3">
                  {groupedSections.map((group) => (
                    <div key={group.name}>
                      <p className="px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.18em] text-slate-500 uppercase">
                        {group.name}
                      </p>

                      <div className="mt-1 space-y-1">
                        {group.items.map((item) => {
                          const isSelected = item.flatIndex === activeIndex
                          return (
                            <button
                              key={item.id}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              data-command-index={item.flatIndex}
                              onMouseEnter={() =>
                                setSelectedIndex(item.flatIndex)
                              }
                              onClick={() => executeCommand(item)}
                              className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-3.5 py-2.5 text-left transition-all duration-150 ${
                                isSelected
                                  ? 'border-cyan-400/40 bg-gradient-to-r from-blue-500/18 via-cyan-400/12 to-violet-500/18 text-white shadow-[0_0_24px_-8px_rgba(34,211,238,0.4)]'
                                  : 'border-transparent bg-transparent text-slate-300 hover:bg-white/[0.04] hover:text-white'
                              }`}
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <span
                                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                                    isSelected
                                      ? 'border-cyan-400/40 bg-cyan-400/15 text-cyan-200'
                                      : 'border-white/[0.08] bg-white/[0.03] text-slate-400'
                                  }`}
                                >
                                  <CommandIcon icon={item.icon} />
                                </span>

                                <div className="min-w-0">
                                  <p className="truncate text-sm font-medium">
                                    <HighlightedText
                                      text={item.label}
                                      query={query}
                                    />
                                  </p>
                                  {item.subtitle && (
                                    <p className="truncate text-xs text-slate-400">
                                      <HighlightedText
                                        text={item.subtitle}
                                        query={query}
                                      />
                                    </p>
                                  )}
                                </div>
                              </div>

                              {isSelected && (
                                <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
                              )}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
                  <Search className="h-7 w-7 text-slate-500" />
                  <p className="mt-3 font-display text-sm font-semibold text-white">
                    No matching commands
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Try searching for &ldquo;projects&rdquo;, &ldquo;resume&rdquo;,
                    &ldquo;certificates&rdquo;, or &ldquo;terminal&rdquo;.
                  </p>
                </div>
              )}
            </div>

            {/* Footer Keyboard Hints */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-[#040710]/90 px-4 py-2.5 font-mono text-[10px] text-slate-400 sm:px-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-white/[0.14] bg-white/[0.05] px-1.5 py-0.5 text-slate-200">
                    ↑
                  </kbd>
                  <kbd className="rounded border border-white/[0.14] bg-white/[0.05] px-1.5 py-0.5 text-slate-200">
                    ↓
                  </kbd>
                  <span>Navigate</span>
                </span>

                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-white/[0.14] bg-white/[0.05] px-1.5 py-0.5 text-slate-200">
                    ↵
                  </kbd>
                  <span>Run</span>
                </span>
              </div>

              <span className="inline-flex items-center gap-1">
                <kbd className="rounded border border-white/[0.14] bg-white/[0.05] px-1.5 py-0.5 text-slate-200">
                  ESC
                </kbd>
                <span>Close</span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
