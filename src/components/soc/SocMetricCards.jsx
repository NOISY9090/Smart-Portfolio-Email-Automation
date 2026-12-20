import { motion, useReducedMotion } from 'framer-motion'
import {
  Activity,
  Gauge,
  Radar,
  ShieldAlert,
  ShieldBan,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
} from 'lucide-react'
import { Area, AreaChart, ResponsiveContainer } from 'recharts'

const CARD_CONFIGS = [
  {
    key: 'totalRequests',
    label: 'Total Network Requests',
    icon: Activity,
    color: '#22d3ee',
    trend: '+2.4% sim',
    positive: true,
    format: (v) => v.toLocaleString(),
  },
  {
    key: 'threatEvents',
    label: 'Threat Events Detected',
    icon: ShieldAlert,
    color: '#fb7185',
    trend: 'Monitored',
    positive: false,
    format: (v) => v.toLocaleString(),
  },
  {
    key: 'blockedRequests',
    label: 'Blocked Requests',
    icon: ShieldBan,
    color: '#38bdf8',
    trend: 'Auto-Mitigated',
    positive: true,
    format: (v) => v.toLocaleString(),
  },
  {
    key: 'suspiciousIps',
    label: 'Suspicious IP Addresses',
    icon: Radar,
    color: '#f59e0b',
    trend: 'Doc-IP Pool',
    positive: false,
    format: (v) => v.toLocaleString(),
  },
  {
    key: 'networkTrafficMbps',
    label: 'Network Traffic',
    icon: Gauge,
    color: '#a78bfa',
    trend: 'Throughput',
    positive: true,
    format: (v) => `${v} Mbps`,
  },
  {
    key: 'securityScore',
    label: 'System Security Score',
    icon: ShieldCheck,
    color: '#34d399',
    trend: 'Healthy',
    positive: true,
    format: (v) => `${v} / 100`,
  },
]

export default function SocMetricCards({ metrics, sparklines }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      aria-label="Security metric cards"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {CARD_CONFIGS.map((card, index) => {
        const Icon = card.icon
        const value = metrics[card.key]
        const series = (sparklines[card.key] || []).map((val, idx) => ({
          idx,
          val,
        }))

        return (
          <motion.article
            key={card.key}
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: index * 0.04 }}
            className="group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#080d1a]/80 p-5 backdrop-blur-xl transition-colors duration-300 hover:border-cyan-400/35"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent opacity-40 transition-opacity duration-300 group-hover:opacity-100"
            />

            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                  {card.label}
                </p>
                <p className="mt-2 font-display text-2xl font-bold tracking-tight text-white tabular-nums sm:text-3xl">
                  {card.format(value)}
                </p>
              </div>

              <span
                style={{ borderColor: `${card.color}44`, color: card.color }}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-white/[0.03]"
              >
                <Icon className="h-5 w-5" />
              </span>
            </div>

            <div className="mt-4 flex items-end justify-between gap-3">
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                  card.positive
                    ? 'border-emerald-400/25 bg-emerald-500/10 text-emerald-300'
                    : 'border-amber-400/25 bg-amber-500/10 text-amber-200'
                }`}
              >
                {card.positive ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                <span>{card.trend}</span>
              </span>

              <div className="h-10 w-28 min-w-0">
                <ResponsiveContainer width="100%" height={40} minWidth={0}>
                  <AreaChart data={series}>
                    <defs>
                      <linearGradient
                        id={`spark-${card.key}`}
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor={card.color}
                          stopOpacity={0.35}
                        />
                        <stop
                          offset="100%"
                          stopColor={card.color}
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <Area
                      type="monotone"
                      dataKey="val"
                      stroke={card.color}
                      strokeWidth={1.8}
                      fill={`url(#spark-${card.key})`}
                      isAnimationActive={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.article>
        )
      })}
    </section>
  )
}
