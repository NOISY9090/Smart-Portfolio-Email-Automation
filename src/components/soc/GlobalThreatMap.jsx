import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Globe2, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react'
import {
  SIMULATED_MAP_FLOWS,
  SIMULATED_MAP_NODES,
} from '../../services/socTelemetry'

const SEVERITY_COLORS = {
  Critical: '#fb7185',
  High: '#f59e0b',
  Medium: '#22d3ee',
  Low: '#34d399',
}

const NODE_MAP = Object.fromEntries(
  SIMULATED_MAP_NODES.map((node) => [node.id, node])
)

// Simplified dark world continent silhouettes on a 1000x440 coordinate grid
const CONTINENT_PATHS = [
  // North America
  'M85,78 L255,58 L302,95 L268,148 L228,188 L190,218 L155,180 L118,142 Z',
  // Greenland
  'M330,42 L408,35 L420,76 L355,88 Z',
  // South America
  'M238,225 L318,240 L345,288 L308,368 L266,395 L242,320 Z',
  // Europe
  'M452,72 L575,62 L595,115 L540,145 L468,142 L442,112 Z',
  // Africa
  'M458,158 L578,158 L618,224 L575,332 L522,350 L488,266 L444,218 Z',
  // Asia
  'M582,66 L875,68 L905,136 L838,195 L746,216 L662,212 L605,160 Z',
  // Oceania
  'M778,278 L885,268 L902,334 L828,356 L776,326 Z',
]

export default function GlobalThreatMap() {
  const shouldReduceMotion = useReducedMotion()
  const [selectedNode, setSelectedNode] = useState(SIMULATED_MAP_NODES[2])
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const [dragOrigin, setDragOrigin] = useState({ x: 0, y: 0 })

  const handleZoomIn = () => setZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2))))
  const handleZoomOut = () => {
    setZoom((z) => {
      const next = Math.max(1, Number((z - 0.25).toFixed(2)))
      if (next === 1) setPan({ x: 0, y: 0 })
      return next
    })
  }
  const handleResetView = () => {
    setZoom(1)
    setPan({ x: 0, y: 0 })
  }

  const handlePointerDown = (event) => {
    if (zoom <= 1) return
    setDragging(true)
    setDragOrigin({ x: event.clientX - pan.x, y: event.clientY - pan.y })
  }

  const handlePointerMove = (event) => {
    if (!dragging) return
    const limit = 140 * (zoom - 1)
    const nextX = Math.max(-limit, Math.min(limit, event.clientX - dragOrigin.x))
    const nextY = Math.max(-limit, Math.min(limit, event.clientY - dragOrigin.y))
    setPan({ x: nextX, y: nextY })
  }

  const handlePointerUp = () => setDragging(false)

  return (
    <section
      aria-label="Simulated global activity map"
      className="flex flex-col justify-between rounded-3xl border border-white/[0.1] bg-[#080d1a]/80 p-5 backdrop-blur-2xl sm:p-6"
    >
      {/* Header & Map Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
            <Globe2 className="h-4 w-4" />
          </span>
          <div>
            <h2 className="font-display text-base font-bold text-white sm:text-lg">
              Simulated Global Telemetry Map
            </h2>
            <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
              Simulated regional flows only · Hover or tap nodes to inspect
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleZoomOut}
            aria-label="Zoom out map"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.03] text-slate-300 hover:border-cyan-400/45 hover:text-white"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleZoomIn}
            aria-label="Zoom in map"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.03] text-slate-300 hover:border-cyan-400/45 hover:text-white"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleResetView}
            aria-label="Reset map view"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.03] text-slate-300 hover:border-cyan-400/45 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive SVG Map Viewport */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className={`relative mt-4 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#040812] ${
          zoom > 1 ? 'cursor-grab active:cursor-grabbing' : ''
        }`}
      >
        <div
          style={{
            transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
            transformOrigin: 'center center',
            transition: dragging ? 'none' : 'transform 220ms ease-out',
          }}
          className="w-full"
        >
          <svg
            viewBox="0 0 1000 440"
            className="h-[240px] w-full sm:h-[310px] lg:h-[340px]"
            role="img"
            aria-label="Dark vector world map displaying simulated regional telemetry paths"
          >
            {/* Coordinate grid */}
            <defs>
              <pattern
                id="soc-map-grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="rgba(148,163,184,0.06)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="1000" height="440" fill="url(#soc-map-grid)" />

            {/* Stylized dark continents */}
            <g fill="rgba(15, 25, 48, 0.9)" stroke="rgba(34, 211, 238, 0.2)" strokeWidth="1.2">
              {CONTINENT_PATHS.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>

            {/* Simulated directional arc flows */}
            {SIMULATED_MAP_FLOWS.map((flow, idx) => {
              const from = NODE_MAP[flow.from]
              const to = NODE_MAP[flow.to]
              if (!from || !to) return null
              const midX = (from.x + to.x) / 2
              const midY = Math.min(from.y, to.y) - 48
              const pathD = `M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`

              return (
                <g key={flow.id}>
                  <path
                    d={pathD}
                    fill="none"
                    stroke={flow.color}
                    strokeOpacity="0.22"
                    strokeWidth="1.5"
                  />
                  {!shouldReduceMotion && (
                    <motion.path
                      d={pathD}
                      fill="none"
                      stroke={flow.color}
                      strokeWidth="2"
                      strokeDasharray="8 12"
                      animate={{ strokeDashoffset: [40, 0] }}
                      transition={{
                        duration: 2.4 + idx * 0.3,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                    />
                  )}
                </g>
              )
            })}

            {/* Interactive regional nodes */}
            {SIMULATED_MAP_NODES.map((node) => {
              const color = SEVERITY_COLORS[node.severity] || '#22d3ee'
              const isSelected = selectedNode?.id === node.id
              return (
                <g
                  key={node.id}
                  onMouseEnter={() => setSelectedNode(node)}
                  onClick={() => setSelectedNode(node)}
                  className="cursor-pointer"
                >
                  {!shouldReduceMotion && (
                    <motion.circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? 18 : 13}
                      fill={color}
                      fillOpacity="0.16"
                      animate={{ scale: [0.85, 1.25, 0.85], opacity: [0.4, 0.15, 0.4] }}
                      transition={{ duration: 2.6, repeat: Infinity }}
                    />
                  )}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isSelected ? 7.5 : 5.5}
                    fill={color}
                    stroke="#04060b"
                    strokeWidth="2"
                  />
                </g>
              )
            })}
          </svg>
        </div>

        {/* Selected Node Details Overlay */}
        {selectedNode && (
          <div className="border-t border-white/[0.08] bg-[#060b17]/95 px-4 py-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  style={{
                    backgroundColor:
                      SEVERITY_COLORS[selectedNode.severity] || '#22d3ee',
                  }}
                  className="h-2 w-2 rounded-full"
                />
                <span className="font-display font-semibold text-white">
                  {selectedNode.label}
                </span>
                <span className="rounded bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-cyan-200">
                  {selectedNode.category}
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                Doc IP: <span className="text-slate-200">{selectedNode.sampleIp}</span>
              </span>
            </div>
            <p className="mt-1 text-slate-300">{selectedNode.sampleEvent}</p>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          {Object.entries(SEVERITY_COLORS).map(([label, color]) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-300"
            >
              <span
                style={{ backgroundColor: color }}
                className="h-2.5 w-2.5 rounded-full"
              />
              {label}
            </span>
          ))}
        </div>
        <span className="font-mono text-[10px] text-slate-400">
          Zoom: {zoom}x
        </span>
      </div>
    </section>
  )
}
