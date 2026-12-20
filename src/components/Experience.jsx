import { useState } from 'react'
import { motion } from 'framer-motion'
import { Award } from 'lucide-react'
import {
  CERTIFICATIONS,
  EXPERIENCE_SECTION_HEADER,
} from '../data/experience'
import SectionHeader from './SectionHeader'
import ActivityHighlights from './experience/ActivityHighlights'
import ActivityTimeline from './experience/ActivityTimeline'
import CertificateCard from './experience/CertificateCard'
import CertificateModal from './experience/CertificateModal'

export default function Experience() {
  const [previewCertificate, setPreviewCertificate] = useState(null)

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative scroll-mt-20 overflow-x-clip py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle section-scoped ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-0 -z-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-20 -z-10 h-96 w-96 rounded-full bg-violet-600/10 blur-[145px]"
      />

      <div className="mx-auto max-w-7xl space-y-14 px-4 sm:space-y-16 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={EXPERIENCE_SECTION_HEADER.eyebrow}
            titleLead={EXPERIENCE_SECTION_HEADER.titleLead}
            titleAccent={EXPERIENCE_SECTION_HEADER.titleAccent}
            description={EXPERIENCE_SECTION_HEADER.subtitle}
            headingId="experience-heading"
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#080d1a]/75 px-4 py-3.5 backdrop-blur-xl lg:max-w-xs"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
              <Award className="h-4 w-4" />
            </span>
            <p className="text-xs leading-relaxed text-slate-300">
              Verified original certificate PDFs alongside campus and
              technical activities.
            </p>
          </motion.div>
        </div>

        {/* Section 1: Interactive Certificate Gallery */}
        <div
          id="certifications"
          className="scroll-mt-24 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {CERTIFICATIONS.map((certificate, index) => (
            <CertificateCard
              key={certificate.id}
              certificate={certificate}
              index={index}
              onPreview={setPreviewCertificate}
            />
          ))}
        </div>

        {/* Section 2: Activity Highlights & Animated Timeline */}
        <div className="space-y-10">
          <ActivityHighlights />
          <ActivityTimeline />
        </div>
      </div>

      <CertificateModal
        certificate={previewCertificate}
        onClose={() => setPreviewCertificate(null)}
      />
    </section>
  )
}
