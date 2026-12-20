let audioCtx = null

function getAudioContext() {
  if (typeof window === 'undefined') return null
  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext
  if (!AudioContextClass) return null
  if (!audioCtx) {
    audioCtx = new AudioContextClass()
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

/**
 * Plays a subtle synthesized UI micro-tone when user has explicitly enabled sound.
 */
export function playUiTone(enabled, variant = 'click') {
  if (!enabled) return
  const ctx = getAudioContext()
  if (!ctx) return

  try {
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    const config = {
      click: { freq: 520, endFreq: 680, duration: 0.055, peak: 0.035 },
      terminal: { freq: 440, endFreq: 760, duration: 0.07, peak: 0.04 },
      toggle: { freq: 620, endFreq: 840, duration: 0.065, peak: 0.04 },
    }[variant] || { freq: 520, endFreq: 660, duration: 0.055, peak: 0.03 }

    osc.type = 'sine'
    osc.frequency.setValueAtTime(config.freq, now)
    osc.frequency.exponentialRampToValueAtTime(
      config.endFreq,
      now + config.duration
    )

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(config.peak, now + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + config.duration)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now)
    osc.stop(now + config.duration + 0.01)
  } catch {
    // Ignore audio playback errors if blocked by browser policy
  }
}
