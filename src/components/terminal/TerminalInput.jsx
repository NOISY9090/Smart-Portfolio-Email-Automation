import { CornerDownLeft } from 'lucide-react'

export default function TerminalInput({
  inputRef,
  value,
  suggestion,
  onChange,
  onKeyDown,
  onSubmit,
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-wrap items-center gap-2 border-t border-white/[0.08] bg-[#040710] px-4 py-3 sm:flex-nowrap sm:gap-2.5 sm:px-5"
    >
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <span className="shrink-0 font-mono text-xs font-semibold text-cyan-400 sm:text-[13px]">
          navaneeth@portfolio:~$
        </span>

        <div className="relative flex min-w-0 flex-1 items-center">
          <input
            ref={inputRef}
            type="text"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder='Type "help" (Tab to autocomplete)...'
            aria-label="Terminal command input"
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck="false"
            className="w-full min-w-0 bg-transparent font-mono text-xs text-white placeholder:text-slate-500 focus:outline-none sm:text-sm"
          />

          {/* Subtle blinking terminal cursor when input is empty */}
          {!value && (
            <span
              aria-hidden="true"
              className="pointer-events-none ml-0.5 inline-block h-4 w-2 animate-pulse rounded-[1px] bg-cyan-400/80"
            />
          )}
        </div>
      </div>

      {suggestion && suggestion !== value.trim().toLowerCase() && (
        <span className="hidden font-mono text-[11px] text-slate-500 sm:inline">
          Tab → <span className="text-cyan-300">{suggestion}</span>
        </span>
      )}

      <button
        type="submit"
        aria-label="Execute terminal command"
        className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-400/15 px-3 py-1.5 font-mono text-[11px] font-medium text-cyan-200 transition-colors hover:bg-cyan-400/25 hover:text-white"
      >
        <span className="hidden sm:inline">Run</span>
        <CornerDownLeft className="h-3.5 w-3.5" />
      </button>
    </form>
  )
}
