import { motion, useReducedMotion } from 'framer-motion'

const NODES = [
  { id: 'n1', cx: 14, cy: 20, r: 1.4, color: '#22d3ee', delay: 0 },
  { id: 'n2', cx: 28, cy: 14, r: 1.1, color: '#38bdf8', delay: 0.4 },
  { id: 'n3', cx: 42, cy: 24, r: 1.5, color: '#8b5cf6', delay: 0.8 },
  { id: 'n4', cx: 64, cy: 16, r: 1.2, color: '#22d3ee', delay: 0.3 },
  { id: 'n5', cx: 82, cy: 22, r: 1.6, color: '#a78bfa', delay: 1.1 },
  { id: 'n6', cx: 90, cy: 44, r: 1.2, color: '#38bdf8', delay: 0.5 },
  { id: 'n7', cx: 74, cy: 62, r: 1.5, color: '#22d3ee', delay: 0.9 },
  { id: 'n8', cx: 54, cy: 76, r: 1.2, color: '#8b5cf6', delay: 0.2 },
  { id: 'n9', cx: 24, cy: 72, r: 1.4, color: '#38bdf8', delay: 0.7 },
  { id: 'n10', cx: 10, cy: 52, r: 1.1, color: '#22d3ee', delay: 1.3 },
]

const CONNECTIONS = [
  ['n1', 'n2'],
  ['n2', 'n3'],
  ['n3', 'n4'],
  ['n4', 'n5'],
  ['n5', 'n6'],
  ['n6', 'n7'],
  ['n7', 'n8'],
  ['n8', 'n9'],
  ['n9', 'n10'],
  ['n10', 'n1'],
  ['n3', 'n7'],
  ['n4', 'n7'],
]

const NODE_MAP = Object.fromEntries(NODES.map((node) => [node.id, node]))

export default function HeroParticleNetwork() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="h-full w-full opacity-45 sm:opacity-60"
      >
        <defs>
          <linearGradient id="hero-net-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.32" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.32" />
          </linearGradient>
        </defs>

        {CONNECTIONS.map(([fromId, toId]) => {
          const from = NODE_MAP[fromId]
          const to = NODE_MAP[toId]
          return (
            <line
              key={`${fromId}-${toId}`}
              x1={from.cx}
              y1={from.cy}
              x2={to.cx}
              y2={to.cy}
              stroke="url(#hero-net-grad)"
              strokeWidth="0.16"
              strokeDasharray="0.9 0.9"
            />
          )
        })}

        {NODES.map((node) => (
          <motion.circle
            key={node.id}
            cx={node.cx}
            cy={node.cy}
            r={node.r * 0.42}
            fill={node.color}
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    opacity: [0.35, 0.95, 0.35],
                    scale: [1, 1.35, 1],
                  }
            }
            transition={{
              duration: 5 + node.delay * 2,
              delay: node.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </svg>
    </div>
  )
}
