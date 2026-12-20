import { motion, useReducedMotion } from 'framer-motion'
import { Activity, ArrowUpRight, Globe2, ShieldAlert, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SOC_DEMO_BANNER } from '../../services/socTelemetry'
import SectionHeader from '../SectionHeader'

const PREVIEW_HIGHLIGHTS = [
  {
    icon: Activity,
    label: 'Live Telemetry Stream',
    detail: 'Interactive Recharts network traffic & metric sparklines',
  },
  {
    icon: Globe2,
    label: 'Global Activity Map',
    detail: 'Zoomable dark vector map with simulated regional flows',
  },
  {
    icon: ShieldAlert,
    label: 'Threat Analytics',
    detail: 'Severity filters, event inspector modal, and live feed',
  },
]

export default function CybersecurityDashboardPreview() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="soc-dashboard"
      aria-labelledby="soc-preview-heading"
      className="relative scroll-mt-20 overflow-x-clip py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/4 -z-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[145px]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-cyan-400/25 bg-gradient-to-br from-[#080f1f]/90 via-[#070c19]/90 to-[#110a24]/85 p-6 shadow-[0_28px_85px_-24px_rgba(34,211,238,0.22)] backdrop-blur-2xl sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <SectionHeader
                eyebrow="V3.1 // CYBERSECURITY DASHBOARD"
                titleLead="SECURITY OPERATIONS"
                titleAccent="CENTER."
                description="Interactive SOC monitoring simulation demonstrating real-time network telemetry, threat pattern filtering, and security analytics."
                headingId="soc-preview-heading"
              />

              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-amber-200 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                <span>{SOC_DEMO_BANNER}</span>
              </div>

              <div className="pt-2">
                <Link
                  to="/cybersecurity-dashboard"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-sky-500 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_-8px_rgba(34,211,238,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_38px_-8px_rgba(34,211,238,0.75)]"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>Open Cybersecurity Dashboard</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              {PREVIEW_HIGHLIGHTS.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-[#050914]/80 p-4 backdrop-blur-md"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
