import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Footer from '../components/Footer'
import GlobalThreatMap from '../components/soc/GlobalThreatMap'
import LiveEventFeed from '../components/soc/LiveEventFeed'
import NetworkTrafficChart from '../components/soc/NetworkTrafficChart'
import SecurityAnalyticsView from '../components/soc/SecurityAnalyticsView'
import SocHeader from '../components/soc/SocHeader'
import SocMetricCards from '../components/soc/SocMetricCards'
import ThreatDetectionPanel from '../components/soc/ThreatDetectionPanel'
import { useSocSimulation } from '../hooks/useSocSimulation'

export default function CybersecurityDashboard({ onSelectSection }) {
  const {
    socState,
    monitoringActive,
    trafficPaused,
    feedPaused,
    toggleMonitoring,
    toggleTraffic,
    toggleFeed,
    clearFeed,
    resetDemo,
  } = useSocSimulation()

  const [viewMode, setViewMode] = useState('overview')
  const [isNativeFullscreen, setIsNativeFullscreen] = useState(false)
  const [isExpandedFallback, setIsExpandedFallback] = useState(false)
  const containerRef = useRef(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  useEffect(() => {
    const containerNode = containerRef.current

    const handleFullscreenChange = () => {
      const active = document.fullscreenElement === containerNode
      setIsNativeFullscreen(active)
      if (!active) {
        setIsExpandedFallback(false)
      }
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange)
      if (containerNode && document.fullscreenElement === containerNode) {
        document.exitFullscreen?.().catch(() => {})
      }
    }
  }, [])

  const handleToggleFullscreen = useCallback(async () => {
    const node = containerRef.current
    if (!node) return

    if (document.fullscreenElement === node) {
      await document.exitFullscreen?.().catch(() => {})
      setIsNativeFullscreen(false)
      setIsExpandedFallback(false)
      return
    }

    if (isExpandedFallback) {
      setIsExpandedFallback(false)
      return
    }

    if (typeof node.requestFullscreen === 'function') {
      try {
        await node.requestFullscreen()
        setIsNativeFullscreen(true)
        return
      } catch {
        // Fall back to viewport-filling overlay if native Fullscreen API is blocked
      }
    }

    setIsExpandedFallback(true)
  }, [isExpandedFallback])

  const isFullscreen = isNativeFullscreen || isExpandedFallback

  return (
    <div
      ref={containerRef}
      className={
        isExpandedFallback
          ? 'fixed inset-0 z-[65] overflow-y-auto bg-[#04060b] text-slate-100'
          : 'relative min-h-screen overflow-x-hidden bg-[#04060b] pt-24 pb-8 text-slate-100 sm:pt-28'
      }
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/4 h-[34rem] w-[34rem] rounded-full bg-cyan-500/8 blur-[120px]" />
        <div className="absolute top-1/3 right-[-6rem] h-[30rem] w-[30rem] rounded-full bg-violet-500/8 blur-[120px]" />
        <div className="soc-scanlines absolute inset-0 opacity-25" />
      </div>

      <main
        className={`relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 ${
          isExpandedFallback ? 'py-6 sm:py-8' : ''
        }`}
      >
        <SocHeader
          lastUpdated={socState.lastUpdated}
          monitoringActive={monitoringActive}
          viewMode={viewMode}
          isFullscreen={isFullscreen}
          onToggleMonitoring={toggleMonitoring}
          onChangeViewMode={setViewMode}
          onResetDemo={resetDemo}
          onToggleFullscreen={handleToggleFullscreen}
        />

        <motion.div
          key={viewMode}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 space-y-6"
        >
          <SocMetricCards
            metrics={socState.metrics}
            sparklines={socState.sparklines}
          />

          {viewMode === 'overview' ? (
            <>
              <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
                <div className="min-w-0 xl:col-span-7">
                  <GlobalThreatMap />
                </div>
                <div className="min-w-0 xl:col-span-5">
                  <NetworkTrafficChart
                    trafficHistory={socState.trafficHistory}
                    paused={trafficPaused}
                    onTogglePause={toggleTraffic}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
                <div className="min-w-0 xl:col-span-7">
                  <ThreatDetectionPanel events={socState.threatEvents} />
                </div>
                <div className="min-w-0 xl:col-span-5">
                  <LiveEventFeed
                    feedItems={socState.activityFeed}
                    paused={feedPaused}
                    onTogglePause={toggleFeed}
                    onClearFeed={clearFeed}
                  />
                </div>
              </div>
            </>
          ) : (
            <SecurityAnalyticsView socState={socState} />
          )}
        </motion.div>
      </main>

      {!isExpandedFallback && (
        <div className="relative z-10 mt-14">
          <Footer onSelectSection={onSelectSection} />
        </div>
      )}
    </div>
  )
}
