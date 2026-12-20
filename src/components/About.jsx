import { motion } from 'framer-motion'
import { Terminal } from 'lucide-react'
import { ABOUT_INTRO } from '../data/about'
import SectionHeader from './SectionHeader'
import EducationCard from './about/EducationCard'
import InterestCards from './about/InterestCards'
import JourneyTimeline from './about/JourneyTimeline'
import QuickFactsGrid from './about/QuickFactsGrid'

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl space-y-14 px-4 sm:space-y-16 sm:px-6 lg:px-8">
        {/* 1. Editorial Introduction */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow={ABOUT_INTRO.eyebrow}
              titleLead={ABOUT_INTRO.headlineLead}
              titleAccent={ABOUT_INTRO.headlineAccent}
              description={ABOUT_INTRO.leadStatement}
              headingId="about-heading"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-3xl border border-white/[0.09] bg-[#080d1a]/70 p-6 backdrop-blur-xl sm:p-7 lg:col-span-5"
          >
            <div className="mb-4 flex items-center gap-2.5 border-b border-white/[0.07] pb-3.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                <Terminal className="h-3.5 w-3.5" />
              </span>
              <span className="font-mono text-[11px] tracking-[0.18em] text-slate-300 uppercase">
                Perspective // Builder &amp; Defender
              </span>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-slate-300/90 sm:text-[15px]">
              {ABOUT_INTRO.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
        </div>

        {/* 2. Factual Quick Facts */}
        <QuickFactsGrid />

        {/* 3. Education & Journey Timeline */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <EducationCard />
          </div>

          <div className="lg:col-span-7">
            <JourneyTimeline />
          </div>
        </div>

        {/* 4. Interactive Core Interests */}
        <InterestCards />
      </div>
    </section>
  )
}
