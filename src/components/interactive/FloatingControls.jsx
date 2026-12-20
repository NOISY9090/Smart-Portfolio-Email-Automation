import { motion } from 'framer-motion'
import { Terminal, Volume2, VolumeX } from 'lucide-react'
import { playUiTone } from '../../utils/sound'

export default function FloatingControls({
  onOpenTerminal,
  soundEnabled,
  onToggleSound,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9, duration: 0.4 }}
      aria-label="Quick interactive tools"
      className="fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-2xl border border-white/[0.12] bg-[#070c18]/85 p-1.5 shadow-[0_16px_45px_-10px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:right-6 sm:bottom-6"
    >
      <button
        type="button"
        onClick={onToggleSound}
        aria-pressed={soundEnabled}
        aria-label={
          soundEnabled ? 'Mute UI sound effects' : 'Enable UI sound effects'
        }
        title={soundEnabled ? 'UI Sound: On' : 'UI Sound: Muted'}
        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
          soundEnabled
            ? 'border-cyan-400/40 bg-cyan-400/15 text-cyan-200'
            : 'border-white/[0.06] bg-white/[0.03] text-slate-400 hover:border-white/[0.15] hover:text-slate-200'
        }`}
      >
        {soundEnabled ? (
          <Volume2 className="h-4 w-4" />
        ) : (
          <VolumeX className="h-4 w-4" />
        )}
      </button>

      <button
        type="button"
        onClick={() => {
          playUiTone(soundEnabled, 'click')
          onOpenTerminal()
        }}
        aria-label="Open interactive terminal"
        className="inline-flex h-10 items-center gap-2 rounded-xl border border-cyan-400/35 bg-gradient-to-r from-blue-600/30 via-cyan-500/20 to-violet-600/30 px-3.5 text-xs font-semibold text-white transition-all hover:border-cyan-300/60 hover:from-blue-600/45 hover:to-violet-600/45"
      >
        <Terminal className="h-4 w-4 text-cyan-300" />
        <span className="font-mono text-[11px]">Terminal</span>
      </button>
    </motion.div>
  )
}
