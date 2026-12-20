import { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import BackgroundCanvas from './components/BackgroundCanvas'
import Navbar from './components/Navbar'
import BackToTopButton from './components/interactive/BackToTopButton'
import CursorParticleTrail from './components/interactive/CursorParticleTrail'
import CustomCursor from './components/interactive/CustomCursor'
import FloatingControls from './components/interactive/FloatingControls'
import InitialLoader from './components/interactive/InitialLoader'
import MouseGlow from './components/interactive/MouseGlow'
import ScrollProgressBar from './components/interactive/ScrollProgressBar'
import { NAV_ITEMS } from './data/portfolio'
import Home from './pages/Home'
import { scrollToSection } from './utils/scroll'
import { playUiTone } from './utils/sound'

const InteractiveTerminal = lazy(
  () => import('./components/terminal/Terminal')
)
const CommandPalette = lazy(
  () => import('./components/interactive/CommandPalette')
)
const ProjectCaseStudy = lazy(() => import('./pages/ProjectCaseStudy'))
const CybersecurityDashboard = lazy(
  () => import('./pages/CybersecurityDashboard')
)

function PortfolioShell() {
  const location = useLocation()
  const [activeSection, setActiveSection] = useState('home')
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [terminalMounted, setTerminalMounted] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [paletteMounted, setPaletteMounted] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(false)

  useEffect(() => {
    if (location.pathname !== '/') return undefined

    const validTargets = new Set([
      ...NAV_ITEMS.map((item) => item.id),
      'certifications',
      'resume',
      'soc-dashboard',
    ])
    const hashTarget = location.hash.replace('#', '')
    if (hashTarget && validTargets.has(hashTarget)) {
      const timer = window.setTimeout(() => scrollToSection(hashTarget), 120)
      return () => window.clearTimeout(timer)
    }
    return undefined
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (location.pathname !== '/') return undefined

    const sectionIds = NAV_ITEMS.map((item) => item.id)
    let frameId = null

    const updateActiveSection = () => {
      frameId = null

      if (window.scrollY < 40) {
        setActiveSection('home')
        return
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24

      if (nearBottom) {
        setActiveSection(sectionIds[sectionIds.length - 1])
        return
      }

      let current = sectionIds[0]
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 140) {
          current = id
        }
      }
      setActiveSection(current)
    }

    const handleScroll = () => {
      if (frameId === null) {
        frameId = requestAnimationFrame(updateActiveSection)
      }
    }

    updateActiveSection()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })

    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [location.pathname])

  const handleOpenTerminal = useCallback(() => {
    setSoundEnabled((currentSound) => {
      playUiTone(currentSound, 'click')
      return currentSound
    })
    setTerminalMounted(true)
    setTerminalOpen(true)
  }, [])

  const handleCloseTerminal = useCallback(() => {
    setTerminalOpen(false)
  }, [])

  const handleOpenCommandPalette = useCallback(() => {
    setSoundEnabled((currentSound) => {
      playUiTone(currentSound, 'click')
      return currentSound
    })
    setPaletteMounted(true)
    setPaletteOpen(true)
  }, [])

  const handleCloseCommandPalette = useCallback(() => {
    setPaletteOpen(false)
  }, [])

  useEffect(() => {
    const handleGlobalShortcut = (event) => {
      if (
        !(event.metaKey || event.ctrlKey) ||
        event.key.toLowerCase() !== 'k'
      ) {
        return
      }

      const target = event.target
      const tag = target?.tagName?.toLowerCase()
      const isEditable =
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        Boolean(target?.isContentEditable)

      if (isEditable && target?.dataset?.commandPaletteInput !== 'true') return

      event.preventDefault()
      setPaletteMounted(true)
      setPaletteOpen((prev) => !prev)
    }

    window.addEventListener('keydown', handleGlobalShortcut)
    return () => window.removeEventListener('keydown', handleGlobalShortcut)
  }, [])

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev
      if (next) playUiTone(true, 'toggle')
      return next
    })
  }, [])

  const displayedActiveSection = location.pathname.startsWith('/projects/')
    ? 'projects'
    : location.pathname.startsWith('/cybersecurity-dashboard')
      ? 'soc'
      : activeSection

  return (
    <div className="relative min-h-svh text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-xl focus:border focus:border-cyan-400/60 focus:bg-[#060b16] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-cyan-200 focus:shadow-lg"
      >
        Skip to main content
      </a>
      <InitialLoader />
      <ScrollProgressBar />
      <MouseGlow />
      <CursorParticleTrail />
      <CustomCursor />
      <BackgroundCanvas />
      <Navbar
        activeSection={displayedActiveSection}
        onSelectSection={setActiveSection}
        onOpenTerminal={handleOpenTerminal}
        onOpenCommandPalette={handleOpenCommandPalette}
      />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              onSelectSection={setActiveSection}
              onOpenTerminal={handleOpenTerminal}
              soundEnabled={soundEnabled}
              onToggleSound={handleToggleSound}
            />
          }
        />
        <Route
          path="/projects/:projectId"
          element={
            <Suspense fallback={null}>
              <ProjectCaseStudy onSelectSection={setActiveSection} />
            </Suspense>
          }
        />
        <Route
          path="/cybersecurity-dashboard"
          element={
            <Suspense fallback={null}>
              <CybersecurityDashboard onSelectSection={setActiveSection} />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <BackToTopButton
        soundEnabled={soundEnabled}
        onSelectSection={setActiveSection}
      />

      <FloatingControls
        onOpenTerminal={handleOpenTerminal}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />

      {terminalMounted && (
        <Suspense fallback={null}>
          <InteractiveTerminal
            isOpen={terminalOpen}
            onClose={handleCloseTerminal}
            soundEnabled={soundEnabled}
            onNavigateSection={setActiveSection}
          />
        </Suspense>
      )}

      {paletteMounted && (
        <Suspense fallback={null}>
          <CommandPalette
            isOpen={paletteOpen}
            onClose={handleCloseCommandPalette}
            onOpenTerminal={handleOpenTerminal}
            onSelectSection={setActiveSection}
            soundEnabled={soundEnabled}
          />
        </Suspense>
      )}
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <PortfolioShell />
      </BrowserRouter>
    </MotionConfig>
  )
}
