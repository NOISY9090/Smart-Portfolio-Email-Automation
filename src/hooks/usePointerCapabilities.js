import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

function readViewportTier() {
  if (typeof window === 'undefined') return 'desktop'
  if (window.innerWidth < 768) return 'mobile'
  if (window.innerWidth < 1024) return 'tablet'
  return 'desktop'
}

/**
 * Tracks pointer precision, viewport tier, and reduced-motion preference
 * so interactive effects adapt cleanly across desktop, tablet, and touch devices.
 */
export function usePointerCapabilities() {
  const shouldReduceMotion = Boolean(useReducedMotion())

  const [isFinePointer, setIsFinePointer] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches
  })

  const [viewportTier, setViewportTier] = useState(readViewportTier)

  useEffect(() => {
    if (typeof window === 'undefined') return undefined

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const handlePointerChange = (event) => setIsFinePointer(event.matches)
    const handleResize = () => setViewportTier(readViewportTier())

    pointerQuery.addEventListener('change', handlePointerChange)
    window.addEventListener('resize', handleResize, { passive: true })

    return () => {
      pointerQuery.removeEventListener('change', handlePointerChange)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const isDesktop = viewportTier === 'desktop'
  const isTablet = viewportTier === 'tablet'
  const isMobile = viewportTier === 'mobile'

  return {
    shouldReduceMotion,
    isFinePointer,
    viewportTier,
    isDesktop,
    isTablet,
    isMobile,
    allowCustomCursor: !shouldReduceMotion && isFinePointer && isDesktop,
    allowPointerEffects: !shouldReduceMotion && isFinePointer && !isMobile,
  }
}
