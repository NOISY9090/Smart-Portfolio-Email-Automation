import {
  ArrowLeft,
  BarChart3,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Shield,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { SOC_DEMO_BANNER } from '../../services/socTelemetry'

export default function SocHeader({
  lastUpdated,
  monitoringActive,
  viewMode,
  isFullscreen,
  onToggleMonitoring,
  onChangeViewMode,
  onResetDemo,
  onToggleFullscreen,
}) {
  return (
    <header className="space-y-4 rounded-3xl border border-white/[0.1] bg-[#080d1a]/85 p-5 shadow-[0_20px_70px_-24px_rgba(0,0,0,0.9)] backdrop-blur-2xl sm:p-6">
      {/* Top Demo Banner + Back Link */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-amber-200 uppercase sm:text-[11px]">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
          <span>{SOC_DEMO_BANNER}</span>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/45 hover:bg-white/[0.08] hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-cyan-300" />
          <span>Back to Portfolio</span>
        </Link>
      </div>

      {/* Main Title & Controls */}
      <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
        <div className="flex items-start gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/35 bg-gradient-to-br from-blue-500/20 via-cyan-400/15 to-violet-500/20 text-cyan-300 shadow-[0_0_28px_-8px_rgba(34,211,238,0.55)]">
            <Shield className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              SECURITY OPERATIONS CENTER
            </h1>
            <p className="mt-1 text-xs text-slate-300 sm:text-sm">
              Real-Time Network &amp; Threat Intelligence
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1.5 text-slate-200">
                <span
                  className={`h-2 w-2 rounded-full ${
                    monitoringActive
                      ? 'animate-pulse bg-emerald-400 shadow-[0_0_8px_#34d399]'
                      : 'bg-amber-400'
                  }`}
                />
                <span>
                  Status:{' '}
                  <strong
                    className={
                      monitoringActive ? 'text-emerald-300' : 'text-amber-300'
                    }
                  >
                    {monitoringActive ? 'LIVE SIMULATION' : 'PAUSED'}
                  </strong>
                </span>
              </span>

              <span className="text-slate-400">
                Last updated: <span className="text-cyan-300">{lastUpdated}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Controls Bar */}
        <div className="flex flex-wrap items-center gap-2">
          {/* View Mode Switcher */}
          <div
            role="group"
            aria-label="Dashboard view mode"
            className="inline-flex rounded-xl border border-white/[0.1] bg-[#040711] p-1"
          >
            <button
              type="button"
              onClick={() => onChangeViewMode('overview')}
              aria-pressed={viewMode === 'overview'}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                viewMode === 'overview'
                  ? 'bg-cyan-400/15 text-cyan-200 border border-cyan-400/35'
                  : 'text-slate-400 hover:text-white border border-transparent'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Overview</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeViewMode('analytics')}
              aria-pressed={viewMode === 'analytics'}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                viewMode === 'analytics'
                  ? 'bg-violet-500/20 text-violet-200 border border-violet-400/35'
                  : 'text-slate-400 hover:text-white border border-transparent'
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5" />
              <span>Analytics</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleMonitoring}
            aria-pressed={monitoringActive}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
              monitoringActive
                ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25'
                : 'border-amber-400/35 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25'
            }`}
          >
            {monitoringActive ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span>Stop Monitoring</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                <span>Start Monitoring</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onResetDemo}
            aria-label="Reset simulated demo data"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/45 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5 text-cyan-300" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-violet-400/45 hover:text-white"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5 text-violet-300" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5 text-violet-300" />
            )}
            <span className="hidden sm:inline">
              {isFullscreen ? 'Exit' : 'Fullscreen'}
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
