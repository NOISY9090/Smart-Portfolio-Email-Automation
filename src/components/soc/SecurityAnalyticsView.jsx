import { useMemo } from 'react'
import { BarChart3, PieChart as PieIcon, ShieldCheck, TrendingUp } from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { computeSocAnalytics } from '../../services/socTelemetry'

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null

  return (
    <div className="rounded-xl border border-cyan-400/30 bg-[#060b16]/95 p-3 font-mono text-xs shadow-xl backdrop-blur-xl">
      {label && <p className="mb-1.5 text-cyan-300">{label}</p>}
      <div className="space-y-1">
        {payload.map((entry) => (
          <div key={entry.name} className="flex items-center justify-between gap-4">
            <span style={{ color: entry.color || entry.payload?.fill || '#e2e8f0' }}>
              {entry.name}
            </span>
            <span className="font-semibold text-white">{entry.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function SecurityAnalyticsView({ socState }) {
  const analytics = useMemo(() => computeSocAnalytics(socState), [socState])

  return (
    <section
      aria-label="Simulated security analytics charts"
      className="grid grid-cols-1 gap-6 lg:grid-cols-2"
    >
      {/* 1. Threat Distribution by Severity */}
      <div className="rounded-3xl border border-white/[0.1] bg-[#080d1a]/80 p-5 backdrop-blur-2xl sm:p-6">
        <div className="mb-4 flex items-center gap-2.5 border-b border-white/[0.08] pb-3.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
            <PieIcon className="h-4 w-4" />
          </span>
          <div>
            <h3 className="font-display text-base font-bold text-white">
              Threat Distribution by Severity
            </h3>
            <p className="font-mono text-[10px] text-slate-400 uppercase">
              Simulated alerts breakdown
            </p>
          </div>
        </div>

        <div className="h-[250px] w-full min-w-0">
          <ResponsiveContainer width="100%" height={250} minWidth={0}>
            <PieChart>
              <Pie
                data={analytics.severityData}
                dataKey="count"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={84}
                paddingAngle={4}
                isAnimationActive={false}
              >
                {analytics.severityData.map((entry) => (
                  <Cell key={entry.name} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip content={<ChartTooltip />} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 2. Event Category Breakdown */}
      <div className="rounded-3xl border border-white/[0.1] bg-[#080d1a]/80 p-5 backdrop-blur-2xl sm:p-6">
        <div className="mb-4 flex items-center gap-2.5 border-b border-white/[0.08] pb-3.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
            <BarChart3 className="h-4 w-4" />
          </span>
          <div>
            <h3 className="font-display text-base font-bold text-white">
              Event Category Breakdown
            </h3>
            <p className="font-mono text-[10px] text-slate-400 uppercase">
              Simulated pattern categories
            </p>
          </div>
        </div>

        <div className="h-[250px] w-full min-w-0">
          <ResponsiveContainer width="100%" height={250} minWidth={0}>
            <BarChart
              data={analytics.categoryData}
              margin={{ top: 8, right: 10, left: -16, bottom: 20 }}
            >
              <CartesianGrid stroke="rgba(148,163,184,0.08)" strokeDasharray="3 3" />
              <XAxis
                dataKey="name"
                stroke="#94a3b8"
                fontSize={10}
                tickLine={false}
                interval={0}
                angle={-15}
                textAnchor="end"
              />
              <YAxis stroke="#94a3b8" fontSize={10} allowDecimals={false} />
              <Tooltip content={<ChartTooltip />} />
              <Bar
                dataKey="count"
                name="Events"
                fill="#8b5cf6"
                radius={[6, 6, 0, 0]}
                isAnimationActive={false}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 3. Simulated Blocked vs Allowed Requests */}
      <div className="rounded-3xl border border-white/[0.1] bg-[#080d1a]/80 p-5 backdrop-blur-2xl sm:p-6">
        <div className="mb-4 flex items-center gap-2.5 border-b border-white/[0.08] pb-3.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-300">
            <ShieldCheck className="h-4 w-4" />
          </span>
          <div>
            <h3 className="font-display text-base font-bold text-white">
              Simulated Blocked vs Allowed Requests
            </h3>
            <p className="font-mono text-[10px] text-slate-400 uppercase">
              Recent simulation intervals
            </p>
          </div>
        </div>

        <div className="h-[250px] w-full min-w-0">
          <ResponsiveContainer width="100%" height={250} minWidth={0}>
            <BarChart
              data={analytics.blockedVsAllowed}
              margin={{ top: 8, right: 10, left: -10, bottom: 0 }}
            >
              <CartesianGrid stroke="rgba(148,163,184,0.08)" strokeDasharray="3 3" />
              <XAxis dataKey="time" stroke="#94a3b8" fontSize={10} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Bar
                dataKey="allowed"
                name="Allowed"
                fill="#22d3ee"
                radius={[4, 4, 0, 0]}
                isAnimationActive={false}
              />
              <Bar
                dataKey="blocked"
                name="Blocked"
                fill="#fb7185"
                radius={[4, 4, 0, 0]}
                isAnimationActive={false}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 4. Security Activity Over Time */}
      <div className="rounded-3xl border border-white/[0.1] bg-[#080d1a]/80 p-5 backdrop-blur-2xl sm:p-6">
        <div className="mb-4 flex items-center gap-2.5 border-b border-white/[0.08] pb-3.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-300">
            <TrendingUp className="h-4 w-4" />
          </span>
          <div>
            <h3 className="font-display text-base font-bold text-white">
              Security Activity Over Time
            </h3>
            <p className="font-mono text-[10px] text-slate-400 uppercase">
              Normal vs suspicious stream (Mbps)
            </p>
          </div>
        </div>

        <div className="h-[250px] w-full min-w-0">
          <ResponsiveContainer width="100%" height={250} minWidth={0}>
            <LineChart
              data={analytics.activityOverTime}
              margin={{ top: 8, right: 10, left: -12, bottom: 0 }}
            >
              <CartesianGrid stroke="rgba(148,163,184,0.08)" strokeDasharray="3 3" />
              <XAxis dataKey="time" stroke="#94a3b8" fontSize={10} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Line
                type="monotone"
                dataKey="normal"
                name="Normal"
                stroke="#34d399"
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />
              <Line
                type="monotone"
                dataKey="suspicious"
                name="Suspicious"
                stroke="#fb7185"
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  )
}
