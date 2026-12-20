import { useCallback, useEffect, useState } from 'react'
import {
  createInitialSocState,
  stepSocSimulation,
} from '../services/socTelemetry'

/**
 * Manages simulated SOC monitoring state.
 * Intervals only run while `monitoringActive` is true and this hook is mounted.
 */
export function useSocSimulation() {
  const [socState, setSocState] = useState(createInitialSocState)
  const [monitoringActive, setMonitoringActive] = useState(true)
  const [trafficPaused, setTrafficPaused] = useState(false)
  const [feedPaused, setFeedPaused] = useState(false)

  useEffect(() => {
    if (!monitoringActive) return undefined

    const intervalId = window.setInterval(() => {
      setSocState((prev) =>
        stepSocSimulation(prev, {
          updateTraffic: !trafficPaused,
          updateFeed: !feedPaused,
        })
      )
    }, 2600)

    return () => window.clearInterval(intervalId)
  }, [monitoringActive, trafficPaused, feedPaused])

  const toggleMonitoring = useCallback(() => {
    setMonitoringActive((prev) => !prev)
  }, [])

  const toggleTraffic = useCallback(() => {
    setTrafficPaused((prev) => !prev)
  }, [])

  const toggleFeed = useCallback(() => {
    setFeedPaused((prev) => !prev)
  }, [])

  const clearFeed = useCallback(() => {
    setSocState((prev) => ({ ...prev, activityFeed: [] }))
  }, [])

  const resetDemo = useCallback(() => {
    setSocState(createInitialSocState())
    setTrafficPaused(false)
    setFeedPaused(false)
    setMonitoringActive(true)
  }, [])

  return {
    socState,
    monitoringActive,
    trafficPaused,
    feedPaused,
    toggleMonitoring,
    toggleTraffic,
    toggleFeed,
    clearFeed,
    resetDemo,
  }
}
