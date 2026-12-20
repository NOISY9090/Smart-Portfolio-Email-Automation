import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { usePointerCapabilities } from '../../hooks/usePointerCapabilities'

export default function CustomCursor() {
  const { allowCustomCursor } = usePointerCapabilities()
  const [visible, setVisible] = useState(false)
  const [hoverKind, setHoverKind] = useState('default') // 'default' | 'clickable' | 'card'
  const [pressed, setPressed] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const ringX = useSpring(cursorX, { stiffness: 320, damping: 26, mass: 0.45 })
  const ringY = useSpring(cursorY, { stiffness: 320, damping: 26, mass: 0.45 })

  useEffect(() => {
    if (!allowCustomCursor) return undefined

    const handleMove = (event) => {
      cursorX.set(event.clientX)
      cursorY.set(event.clientY)
      setVisible(true)
    }

    const handleOver = (event) => {
      const clickable = event.target.closest(
        'a, button, input, textarea, select, [role="button"], [data-cursor="interactive"]'
      )
      if (clickable) {
        setHoverKind('clickable')
        return
      }

      const card = event.target.closest('article, [data-cursor="card"]')
      if (card) {
        setHoverKind('card')
        return
      }

      setHoverKind('default')
    }

    const handleDown = () => setPressed(true)
    const handleUp = () => setPressed(false)
    const handleLeave = () => {
      setVisible(false)
      setPressed(false)
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    document.addEventListener('mouseover', handleOver, { passive: true })
    window.addEventListener('mousedown', handleDown, { passive: true })
    window.addEventListener('mouseup', handleUp, { passive: true })
    document.addEventListener('mouseleave', handleLeave)

    return () => {
      window.removeEventListener('pointermove', handleMove)
      document.removeEventListener('mouseover', handleOver)
      window.removeEventListener('mousedown', handleDown)
      window.removeEventListener('mouseup', handleUp)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [allowCustomCursor, cursorX, cursorY])

  if (!allowCustomCursor || !visible) return null

  const ringScale = pressed
    ? 0.85
    : hoverKind === 'clickable'
      ? 1.65
      : hoverKind === 'card'
        ? 1.25
        : 1

  const dotScale = pressed ? 1.4 : hoverKind === 'clickable' ? 0.55 : 1

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[75]">
      {/* Subtle glowing outer follower ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: ringScale,
          borderColor:
            hoverKind === 'clickable'
              ? 'rgba(34, 211, 238, 0.85)'
              : hoverKind === 'card'
                ? 'rgba(139, 92, 246, 0.65)'
                : 'rgba(34, 211, 238, 0.42)',
          backgroundColor:
            hoverKind === 'clickable'
              ? 'rgba(34, 211, 238, 0.1)'
              : 'rgba(34, 211, 238, 0)',
          boxShadow:
            hoverKind === 'clickable'
              ? '0 0 24px rgba(34, 211, 238, 0.35)'
              : '0 0 14px rgba(34, 211, 238, 0.15)',
        }}
        transition={{ duration: 0.18 }}
        className="fixed top-0 left-0 h-8 w-8 rounded-full border backdrop-blur-[1px]"
      />

      {/* Glowing cyan precision dot */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{ scale: dotScale }}
        transition={{ duration: 0.14 }}
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_#22d3ee,0_0_24px_rgba(34,211,238,0.65)]"
      />
    </div>
  )
}
