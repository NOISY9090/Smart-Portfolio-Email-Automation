/**
 * Smoothly scrolls to a target section ID on the active page,
 * accounting for the sticky header height.
 * Falls back to top-of-page when targeting "home".
 */
export function scrollToSection(sectionId) {
  if (typeof window === 'undefined') return

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  const behavior = prefersReducedMotion ? 'auto' : 'smooth'

  if (!sectionId || sectionId === 'home') {
    window.scrollTo({ top: 0, behavior })
    window.history.replaceState(null, '', '#home')
    return
  }

  const target = document.getElementById(sectionId)
  if (target) {
    const header = document.querySelector('header')
    const headerOffset = header ? header.getBoundingClientRect().height + 8 : 80
    const targetTop =
      target.getBoundingClientRect().top + window.scrollY - headerOffset

    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior,
    })
    window.history.replaceState(null, '', `#${sectionId}`)
  }
}
