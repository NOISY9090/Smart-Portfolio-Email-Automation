import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Pause, Play, Radio, Trash2 } from 'lucide-react'

const FEED_BADGES = {
  Critical: 'border-rose-400/35 bg-rose-500/15 text-rose-200',
  High: 'border-amber-400/35 bg-amber-500/15 text-amber-200',
  Medium: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200',
  Low: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200',
}

export default function LiveEventFeed({
  feedItems,
  paused,
  onTogglePause,
  onClearFeed,
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      aria-label="Live simulated security event feed"
      className="flex flex-col rounded-3xl border border-white/[0.1] bg-[#080d1a]/80 p-5 backdrop-blur-2xl sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
            <Radio className="h-4 w-4" />
          </span>
          <div>
            <h2 className="font-display text-base font-bold text-white sm:text-lg">
              Live Security Event Feed
            </h2>
            <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
              Continuous simulated telemetry stream
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onTogglePause}
            aria-pressed={paused}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/45 hover:text-white"
          >
            {paused ? (
              <>
                <Play className="h-3.5 w-3.5 text-emerald-300" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-cyan-300" />
                <span>Pause</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClearFeed}
            aria-label="Clear event feed"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-rose-400/45 hover:text-rose-200"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      <div
        aria-live="polite"
        className="mt-4 max-h-[380px] space-y-2.5 overflow-y-auto pr-1"
      >
        <AnimatePresence initial={false}>
          {feedItems.length > 0 ? (
            feedItems.map((entry) => (
              <motion.div
                key={entry.id}
                layout={!shouldReduceMotion}
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl border border-white/[0.07] bg-[#050914]/90 p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase ${
                        FEED_BADGES[entry.severity] || FEED_BADGES.Low
                      }`}
                    >
                      {entry.severity}
                    </span>
                    <span className="font-mono text-[10px] text-cyan-300 uppercase">
                      {entry.category}
                    </span>
                  </div>

                  <span className="font-mono text-[10px] text-slate-400">
                    {entry.timestamp}
                  </span>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-slate-200 sm:text-sm">
                  {entry.message}
                </p>
              </motion.div>
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-white/[0.12] p-8 text-center">
              <p className="font-mono text-xs text-slate-400">
                Event feed cleared. Waiting for next simulated tick...
              </p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
