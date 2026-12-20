import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { scrollToSection } from '../../utils/scroll'
import { playUiTone } from '../../utils/sound'

export default function BackToTopButton({ soundEnabled, onSelectSection }) {
  const shouldReduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 420)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleClick = () => {
    playUiTone(soundEnabled, 'click')
    onSelectSection?.('home')
    scrollToSection('home')
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={handleClick}
          aria-label="Back to top"
          title="Back to top"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.8, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.8, y: 12 }}
          whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.06 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
          transition={{ duration: 0.22 }}
          className="fixed right-4 bottom-[4.75rem] z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-cyan-400/40 bg-[#070d1b]/90 text-cyan-200 shadow-[0_0_24px_-4px_rgba(34,211,238,0.55),0_12px_30px_-8px_rgba(0,0,0,0.9)] backdrop-blur-xl transition-colors hover:border-cyan-300/75 hover:bg-cyan-400/15 hover:text-white sm:right-6 sm:bottom-[5.25rem]"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
