import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FastForward, Terminal as TerminalIcon, Trash2, X } from 'lucide-react'
import { scrollToSection } from '../../utils/scroll'
import { playUiTone } from '../../utils/sound'
import {
  ALL_AUTOCOMPLETE_COMMANDS,
  STANDARD_COMMANDS,
  resolvePortfolioCommand,
} from './MinecraftCommands'
import TerminalInput from './TerminalInput'
import TerminalOutput from './TerminalOutput'

const WELCOME_ENTRY = {
  id: 'welcome',
  command: null,
  type: 'system',
  lines: [
    'Welcome to Navaneeth OS v2.3',
    'Cybersecurity • AI • Development',
    "Type 'help' to explore.",
  ],
}

export default function Terminal({
  isOpen,
  onClose,
  soundEnabled,
  onNavigateSection,
}) {
  const [entries, setEntries] = useState([WELCOME_ENTRY])
  const [commandHistory, setCommandHistory] = useState([])
  const [historyCursor, setHistoryCursor] = useState(-1)
  const [inputValue, setInputValue] = useState('')
  const [activeAnimatedEntryId, setActiveAnimatedEntryId] = useState(null)
  const [skipActiveAnimation, setSkipActiveAnimation] = useState(false)

  const inputRef = useRef(null)
  const scrollContainerRef = useRef(null)

  const focusInput = useCallback(() => {
    window.requestAnimationFrame(() => {
      inputRef.current?.focus()
    })
  }, [])

  useEffect(() => {
    if (!isOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus()
    }, 80)

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  useEffect(() => {
    if (!scrollContainerRef.current) return
    scrollContainerRef.current.scrollTop =
      scrollContainerRef.current.scrollHeight
  }, [entries, skipActiveAnimation])

  const tabSuggestion = useMemo(() => {
    const prefix = inputValue.trim().toLowerCase()
    if (!prefix) return null
    return (
      ALL_AUTOCOMPLETE_COMMANDS.find((cmd) => cmd.startsWith(prefix)) || null
    )
  }, [inputValue])

  const executeCommand = useCallback(
    (rawCommand) => {
      const trimmed = rawCommand.trim()
      if (!trimmed) {
        focusInput()
        return
      }

      playUiTone(soundEnabled, 'terminal')
      const result = resolvePortfolioCommand(trimmed)

      setCommandHistory((prev) => [trimmed, ...prev.slice(0, 39)])
      setHistoryCursor(-1)
      setInputValue('')

      if (result.type === 'clear') {
        setEntries([WELCOME_ENTRY])
        setActiveAnimatedEntryId(null)
        setSkipActiveAnimation(false)
        focusInput()
        return
      }

      const entryId = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
      setSkipActiveAnimation(false)
      setActiveAnimatedEntryId(entryId)
      setEntries((prev) => [
        ...prev,
        {
          id: entryId,
          command: trimmed,
          type: result.type,
          lines: result.lines || [],
          meta: result.meta || null,
          entities: result.entities || null,
          links: result.links || null,
          action: result.action || null,
          replayCount: 0,
        },
      ])

      focusInput()
    },
    [soundEnabled, focusInput]
  )

  const handleReplayEntry = useCallback(
    (entryId) => {
      playUiTone(soundEnabled, 'click')
      setSkipActiveAnimation(false)
      setActiveAnimatedEntryId(entryId)
      setEntries((prev) =>
        prev.map((item) =>
          item.id === entryId
            ? { ...item, replayCount: (item.replayCount || 0) + 1 }
            : item
        )
      )
      focusInput()
    },
    [soundEnabled, focusInput]
  )

  const handleSkipAnimation = useCallback(() => {
    setSkipActiveAnimation(true)
    setActiveAnimatedEntryId(null)
    focusInput()
  }, [focusInput])

  const handleAnimationFinished = useCallback((finishedId) => {
    setActiveAnimatedEntryId((current) =>
      current === finishedId ? null : current
    )
  }, [])

  const handleSubmit = (event) => {
    event.preventDefault()
    executeCommand(inputValue)
  }

  const handleInputKeyDown = (event) => {
    if (event.key === 'Tab') {
      const prefix = inputValue.trim().toLowerCase()
      if (!prefix) return
      const matches = ALL_AUTOCOMPLETE_COMMANDS.filter((cmd) =>
        cmd.startsWith(prefix)
      )
      if (matches.length > 0) {
        event.preventDefault()
        setInputValue(matches[0])
      }
      return
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (commandHistory.length === 0) return
      const nextIndex = Math.min(historyCursor + 1, commandHistory.length - 1)
      setHistoryCursor(nextIndex)
      setInputValue(commandHistory[nextIndex])
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (historyCursor <= 0) {
        setHistoryCursor(-1)
        setInputValue('')
        return
      }
      const nextIndex = historyCursor - 1
      setHistoryCursor(nextIndex)
      setInputValue(commandHistory[nextIndex])
    }
  }

  const handleJumpSection = useCallback(
    (sectionId) => {
      playUiTone(soundEnabled, 'click')
      onClose()
      onNavigateSection?.(sectionId)
      window.setTimeout(() => scrollToSection(sectionId), 120)
    },
    [soundEnabled, onClose, onNavigateSection]
  )

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="NAVANEETH_TERMINAL.exe interactive terminal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="flex h-[85svh] max-h-[680px] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-cyan-400/35 bg-[#040711]/95 shadow-[0_0_60px_-14px_rgba(34,211,238,0.35),0_32px_90px_-16px_rgba(0,0,0,0.95)] backdrop-blur-2xl"
          >
            {/* Window Header Bar */}
            <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] bg-[#080f21]/95 px-4 py-3 sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close terminal window"
                    className="h-3 w-3 rounded-full bg-rose-400/85 transition-opacity hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="h-3 w-3 rounded-full bg-amber-400/85"
                  />
                  <span
                    aria-hidden="true"
                    className="h-3 w-3 rounded-full bg-emerald-400/85"
                  />
                </div>

                <div className="flex min-w-0 items-center gap-2 font-mono text-xs text-slate-200">
                  <TerminalIcon className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
                  <span className="truncate font-semibold tracking-wide text-cyan-200">
                    NAVANEETH_TERMINAL.exe
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {activeAnimatedEntryId && (
                  <button
                    type="button"
                    onClick={handleSkipAnimation}
                    aria-label="Skip active typing or ASCII animation"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-violet-400/35 bg-violet-500/15 px-2.5 py-1 font-mono text-[11px] text-violet-200 transition-colors hover:border-violet-300/60 hover:text-white"
                  >
                    <FastForward className="h-3 w-3" />
                    <span className="hidden sm:inline">Skip Animation</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => executeCommand('clear')}
                  aria-label="Clear terminal output"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-cyan-400/45 hover:text-white"
                >
                  <Trash2 className="h-3 w-3" />
                  <span className="hidden sm:inline">Clear</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close terminal"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.03] text-slate-300 transition-colors hover:border-cyan-400/45 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Standard Command Quick Bar (secrets intentionally excluded) */}
            <div className="flex flex-wrap items-center gap-1.5 border-b border-white/[0.06] bg-white/[0.015] px-4 py-2.5 sm:px-5">
              <span className="mr-1 font-mono text-[10px] tracking-wider text-slate-500 uppercase">
                Commands:
              </span>
              {STANDARD_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => executeCommand(cmd)}
                  className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-cyan-200 transition-colors hover:border-cyan-400/45 hover:bg-cyan-400/15 hover:text-white"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Scrollable Terminal Canvas */}
            <div
              ref={scrollContainerRef}
              onClick={() => focusInput()}
              className="flex-1 overflow-y-auto bg-[#03050a] p-4 sm:p-5"
            >
              <TerminalOutput
                entries={entries}
                activeAnimatedEntryId={activeAnimatedEntryId}
                skipActiveAnimation={skipActiveAnimation}
                onAnimationFinished={handleAnimationFinished}
                onRunCommand={executeCommand}
                onReplayEntry={handleReplayEntry}
                onJumpSection={handleJumpSection}
              />
            </div>

            {/* Command Prompt Input */}
            <TerminalInput
              inputRef={inputRef}
              value={inputValue}
              suggestion={tabSuggestion}
              onChange={setInputValue}
              onKeyDown={handleInputKeyDown}
              onSubmit={handleSubmit}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
