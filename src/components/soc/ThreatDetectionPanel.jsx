import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Eye, ShieldAlert, X } from 'lucide-react'
import { SEVERITY_LEVELS } from '../../services/socTelemetry'

const SEVERITY_STYLES = {
  Critical: 'border-rose-400/35 bg-rose-500/15 text-rose-200',
  High: 'border-amber-400/35 bg-amber-500/15 text-amber-200',
  Medium: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200',
  Low: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200',
}

const STATUS_STYLES = {
  Detected: 'text-rose-300',
  Investigating: 'text-amber-300',
  Resolved: 'text-emerald-300',
}

export default function ThreatDetectionPanel({ events }) {
  const shouldReduceMotion = useReducedMotion()
  const [severityFilter, setSeverityFilter] = useState('All')
  const [selectedEvent, setSelectedEvent] = useState(null)

  const filteredEvents = useMemo(() => {
    if (severityFilter === 'All') return events
    return events.filter((event) => event.severity === severityFilter)
  }, [events, severityFilter])

  useEffect(() => {
    if (!selectedEvent) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedEvent(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedEvent])

  return (
    <section
      aria-label="Simulated threat detection panel"
      className="flex flex-col rounded-3xl border border-white/[0.1] bg-[#080d1a]/80 p-5 backdrop-blur-2xl sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-rose-400/25 bg-rose-500/10 text-rose-300">
            <ShieldAlert className="h-4 w-4" />
          </span>
          <div>
            <h2 className="font-display text-base font-bold text-white sm:text-lg">
              Threat Detection Panel
            </h2>
            <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
              Simulated alerts · Select an event to inspect details
            </p>
          </div>
        </div>

        {/* Severity Filter Pills */}
        <div
          role="group"
          aria-label="Filter threat events by severity"
          className="flex flex-wrap items-center gap-1.5"
        >
          {SEVERITY_LEVELS.map((level) => {
            const active = severityFilter === level
            return (
              <button
                key={level}
                type="button"
                onClick={() => setSeverityFilter(level)}
                aria-pressed={active}
                className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                  active
                    ? 'border-cyan-400/45 bg-cyan-400/15 text-cyan-200'
                    : 'border-white/[0.08] bg-white/[0.03] text-slate-400 hover:text-white'
                }`}
              >
                {level}
              </button>
            )
          })}
        </div>
      </div>

      {/* Events List */}
      <div className="mt-4 max-h-[380px] space-y-2.5 overflow-y-auto pr-1">
        {filteredEvents.length > 0 ? (
          filteredEvents.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedEvent(item)}
              className="group flex w-full flex-col gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5 text-left transition-all hover:border-cyan-400/35 hover:bg-white/[0.05] sm:p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-semibold text-cyan-300">
                    {item.id}
                  </span>
                  <span
                    className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase ${
                      SEVERITY_STYLES[item.severity] || SEVERITY_STYLES.Medium
                    }`}
                  >
                    {item.severity}
                  </span>
                  <span className="rounded-md bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] text-slate-300">
                    {item.category}
                  </span>
                </div>

                <span
                  className={`font-mono text-[11px] font-medium ${
                    STATUS_STYLES[item.status] || 'text-slate-300'
                  }`}
                >
                  {item.status}
                </span>
              </div>

              <p className="text-sm font-medium text-white transition-colors group-hover:text-cyan-200">
                {item.title}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-400">
                <span>
                  Source: <span className="text-slate-200">{item.sourceIp}</span>
                </span>
                <span className="inline-flex items-center gap-3">
                  <span>{item.timestamp}</span>
                  <span className="inline-flex items-center gap-1 text-cyan-300">
                    <Eye className="h-3 w-3" />
                    Inspect
                  </span>
                </span>
              </div>
            </button>
          ))
        ) : (
          <div className="rounded-2xl border border-dashed border-white/[0.12] p-8 text-center">
            <p className="font-mono text-xs text-slate-400">
              No simulated events match severity &ldquo;{severityFilter}&rdquo;.
            </p>
          </div>
        )}
      </div>

      {/* Event Details Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="threat-detail-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedEvent(null)}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 14, scale: 0.97 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 10, scale: 0.97 }
              }
              transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-xl rounded-3xl border border-cyan-400/30 bg-[#080d1a]/95 p-6 shadow-2xl backdrop-blur-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-cyan-300">
                      {selectedEvent.id}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase ${
                        SEVERITY_STYLES[selectedEvent.severity]
                      }`}
                    >
                      {selectedEvent.severity}
                    </span>
                    <span className="font-mono text-[10px] text-amber-200 uppercase">
                      Simulated Event
                    </span>
                  </div>
                  <h3
                    id="threat-detail-title"
                    className="mt-2 font-display text-lg font-bold text-white sm:text-xl"
                  >
                    {selectedEvent.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedEvent(null)}
                  aria-label="Close event details"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.04] text-slate-300 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-3 rounded-2xl border border-white/[0.08] bg-[#040711] p-4 font-mono text-xs">
                <div>
                  <dt className="text-[10px] text-slate-400 uppercase">Category</dt>
                  <dd className="mt-0.5 text-slate-200">{selectedEvent.category}</dd>
                </div>
                <div>
                  <dt className="text-[10px] text-slate-400 uppercase">Status</dt>
                  <dd className={`mt-0.5 ${STATUS_STYLES[selectedEvent.status]}`}>
                    {selectedEvent.status}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] text-slate-400 uppercase">
                    Simulated Source IP
                  </dt>
                  <dd className="mt-0.5 text-cyan-200">{selectedEvent.sourceIp}</dd>
                </div>
                <div>
                  <dt className="text-[10px] text-slate-400 uppercase">
                    Target / Protocol
                  </dt>
                  <dd className="mt-0.5 text-slate-200">
                    {selectedEvent.targetNode} ({selectedEvent.protocol})
                  </dd>
                </div>
              </dl>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
                <div>
                  <p className="font-mono text-[10px] tracking-wider text-cyan-300 uppercase">
                    Simulated Event Summary
                  </p>
                  <p className="mt-1">{selectedEvent.summary}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-wider text-violet-300 uppercase">
                    Analyst Playbook Action
                  </p>
                  <p className="mt-1 text-slate-300">
                    {selectedEvent.recommendedAction}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex justify-end border-t border-white/[0.08] pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedEvent(null)}
                  className="rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white hover:border-cyan-400/45"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
