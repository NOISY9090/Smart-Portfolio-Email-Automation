import { Activity, Pause, Play } from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

function TrafficTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null

  return (
    <div className="rounded-xl border border-cyan-400/30 bg-[#060b16]/95 p-3 font-mono text-xs shadow-xl backdrop-blur-xl">
      <p className="mb-1.5 text-cyan-300">{label}</p>
      <div className="space-y-1">
        {payload.map((entry) => (
          <div key={entry.dataKey} className="flex items-center justify-between gap-4">
            <span style={{ color: entry.color }}>{entry.name}</span>
            <span className="font-semibold text-white">{entry.value} Mbps</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function NetworkTrafficChart({
  trafficHistory,
  paused,
  onTogglePause,
}) {
  return (
    <section
      aria-label="Live network traffic monitor"
      className="flex flex-col justify-between rounded-3xl border border-white/[0.1] bg-[#080d1a]/80 p-5 backdrop-blur-2xl sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
            <Activity className="h-4 w-4" />
          </span>
          <div>
            <h2 className="font-display text-base font-bold text-white sm:text-lg">
              Network Traffic Monitor
            </h2>
            <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
              Throughput (Mbps) · Incoming, Outgoing, Normal &amp; Suspicious
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onTogglePause}
          aria-pressed={paused}
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/45 hover:text-white"
        >
          {paused ? (
            <>
              <Play className="h-3.5 w-3.5 text-emerald-300" />
              <span>Resume</span>
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5 text-cyan-300" />
              <span>Pause</span>
            </>
          )}
        </button>
      </div>

      <div className="mt-4 h-[290px] w-full min-w-0 sm:h-[340px]">
        <ResponsiveContainer width="100%" height={300} minWidth={0}>
          <AreaChart
            data={trafficHistory}
            margin={{ top: 10, right: 10, left: -12, bottom: 0 }}
          >
            <defs>
              <linearGradient id="soc-in" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.32} />
                <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="soc-out" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.28} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="soc-susp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#fb7185" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#fb7185" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid stroke="rgba(148,163,184,0.08)" strokeDasharray="3 3" />
            <XAxis
              dataKey="time"
              stroke="#94a3b8"
              fontSize={10}
              tickLine={false}
            />
            <YAxis
              stroke="#94a3b8"
              fontSize={10}
              tickLine={false}
              unit=" Mb"
            />
            <Tooltip content={<TrafficTooltip />} />
            <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />

            <Area
              type="monotone"
              dataKey="normal"
              name="Normal"
              stroke="#34d399"
              strokeWidth={1.8}
              fillOpacity={0}
              isAnimationActive={false}
            />
            <Area
              type="monotone"
              dataKey="incoming"
              name="Incoming"
              stroke="#22d3ee"
              strokeWidth={2}
              fill="url(#soc-in)"
              isAnimationActive={false}
            />
            <Area
              type="monotone"
              dataKey="outgoing"
              name="Outgoing"
              stroke="#3b82f6"
              strokeWidth={2}
              fill="url(#soc-out)"
              isAnimationActive={false}
            />
            <Area
              type="monotone"
              dataKey="suspicious"
              name="Suspicious"
              stroke="#fb7185"
              strokeWidth={2}
              fill="url(#soc-susp)"
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}
