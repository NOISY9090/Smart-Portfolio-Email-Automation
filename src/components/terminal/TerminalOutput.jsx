import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Download, ExternalLink, RotateCcw, Sparkles } from 'lucide-react'
import MinecraftArt from './MinecraftArt'

function TypedTextBlock({ lines, animate, onAnimationDone }) {
  const shouldReduceMotion = useReducedMotion()
  const fullText = lines.join('\n')
  const shouldAnimate = animate && !shouldReduceMotion
  const [charCount, setCharCount] = useState(0)

  useEffect(() => {
    if (!shouldAnimate) {
      onAnimationDone?.()
      return undefined
    }

    const step = Math.max(3, Math.ceil(fullText.length / 36))
    const timer = window.setInterval(() => {
      setCharCount((prev) => {
        if (prev + step >= fullText.length) {
          window.clearInterval(timer)
          onAnimationDone?.()
          return fullText.length
        }
        return prev + step
      })
    }, 14)

    return () => window.clearInterval(timer)
  }, [fullText, shouldAnimate, onAnimationDone])

  const effectiveCount = shouldAnimate ? charCount : fullText.length
  const visibleText = fullText.slice(0, effectiveCount)
  const isTyping = shouldAnimate && effectiveCount < fullText.length

  return (
    <pre
      style={{
        fontVariantLigatures: 'none',
        fontFeatureSettings: '"liga" 0, "calt" 0',
      }}
      className="font-mono text-xs leading-relaxed whitespace-pre-wrap break-words text-emerald-300/95 sm:text-[13px]"
    >
      {visibleText}
      {isTyping && (
        <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-cyan-400 align-middle" />
      )}
    </pre>
  )
}

export default function TerminalOutput({
  entries,
  activeAnimatedEntryId,
  skipActiveAnimation,
  onAnimationFinished,
  onRunCommand,
  onReplayEntry,
  onJumpSection,
}) {
  return (
    <div aria-live="polite" className="space-y-5">
      {entries.map((entry) => {
        const isCurrentlyAnimating =
          entry.id === activeAnimatedEntryId && !skipActiveAnimation

        return (
          <div key={entry.id} className="space-y-2">
            {entry.command && (
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2 font-mono text-xs sm:text-[13px]">
                  <span className="shrink-0 text-cyan-400">
                    navaneeth@portfolio:~$
                  </span>
                  <span className="truncate font-semibold text-white">
                    {entry.command}
                  </span>
                </div>

                {entry.type === 'minecraft-art' && (
                  <button
                    type="button"
                    onClick={() => onReplayEntry(entry.id)}
                    aria-label={`Replay ${entry.command} animation`}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/[0.1] bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-slate-300 transition-colors hover:border-cyan-400/45 hover:text-cyan-200"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Replay</span>
                  </button>
                )}
              </div>
            )}

            {entry.type === 'minecraft-art' && entry.meta && (
              <MinecraftArt
                key={`${entry.id}-${entry.replayCount || 0}`}
                meta={entry.meta}
                animate={isCurrentlyAnimating}
                replayKey={entry.replayCount || 0}
                onAnimationDone={() => onAnimationFinished(entry.id)}
              />
            )}

            {entry.type === 'minecraft-menu' && (
              <div className="space-y-3 rounded-2xl border border-violet-400/30 bg-violet-950/20 p-4">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-violet-300">
                  <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
                  <span>{entry.lines[0]}</span>
                </div>

                <p className="font-mono text-xs text-slate-300">
                  {entry.lines[1]}
                </p>

                <div className="flex flex-wrap gap-2">
                  {entry.entities.map((entity) => (
                    <button
                      key={entity}
                      type="button"
                      onClick={() => onRunCommand(entity)}
                      className="rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-3 py-1.5 font-mono text-xs font-medium text-cyan-200 transition-all hover:-translate-y-0.5 hover:border-cyan-300/65 hover:bg-cyan-400/20 hover:text-white"
                    >
                      {entity}
                    </button>
                  ))}
                </div>

                <p className="border-t border-white/[0.08] pt-2.5 font-mono text-xs font-semibold text-emerald-300">
                  {entry.lines[2]}
                </p>
              </div>
            )}

            {(entry.type === 'system' ||
              entry.type === 'output' ||
              entry.type === 'error') && (
              <div
                className={
                  entry.type === 'error'
                    ? 'rounded-xl border border-rose-400/25 bg-rose-500/[0.06] p-3'
                    : entry.type === 'system'
                      ? 'rounded-xl border border-cyan-400/25 bg-gradient-to-r from-cyan-500/[0.07] via-blue-500/[0.05] to-violet-500/[0.07] p-3.5'
                      : 'border-l border-cyan-400/25 pl-3.5'
                }
              >
                <TypedTextBlock
                  lines={entry.lines}
                  animate={isCurrentlyAnimating}
                  onAnimationDone={() => onAnimationFinished(entry.id)}
                />

                {entry.links?.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {entry.links.map((link) => (
                      <a
                        key={`${link.label}-${link.href}`}
                        href={link.href}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noopener noreferrer' : undefined}
                        download={link.download || undefined}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-3 py-1.5 font-mono text-[11px] font-medium text-cyan-200 transition-colors hover:border-cyan-300/60 hover:bg-cyan-400/20 hover:text-white"
                      >
                        {link.download ? (
                          <Download className="h-3 w-3" />
                        ) : (
                          <ExternalLink className="h-3 w-3" />
                        )}
                        <span>{link.label}</span>
                      </a>
                    ))}
                  </div>
                )}

                {entry.action && (
                  <button
                    type="button"
                    onClick={() => onJumpSection(entry.action.sectionId)}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-violet-400/35 bg-violet-500/15 px-3 py-1.5 font-mono text-[11px] font-medium text-violet-200 transition-colors hover:border-violet-300/60 hover:bg-violet-500/25 hover:text-white"
                  >
                    <span>{entry.action.label}</span>
                  </button>
                )}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
