import About from '../components/About'
import Contact from '../components/Contact'
import Experience from '../components/Experience'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import Projects from '../components/Projects'
import SectionTransitionDivider from '../components/SectionTransitionDivider'
import Skills from '../components/Skills'
import CyberCore3D from '../components/interactive/CyberCore3D'
import CybersecurityDashboardPreview from '../components/soc/CybersecurityDashboardPreview'

export default function Home({
  onSelectSection,
  onOpenTerminal,
  soundEnabled,
  onToggleSound,
}) {
  return (
    <main id="main-content" className="relative">
      <Hero onNavigateSection={onSelectSection} />

      <SectionTransitionDivider />
      <About />

      <SectionTransitionDivider />
      <Skills />

      <SectionTransitionDivider />
      <Projects onNavigateSection={onSelectSection} />

      <SectionTransitionDivider />
      <Experience />

      <SectionTransitionDivider />
      <CyberCore3D
        onOpenTerminal={onOpenTerminal}
        soundEnabled={soundEnabled}
        onToggleSound={onToggleSound}
      />

      <SectionTransitionDivider />
      <CybersecurityDashboardPreview />

      <SectionTransitionDivider />
      <Contact />

      <Footer onSelectSection={onSelectSection} />
    </main>
  )
}
