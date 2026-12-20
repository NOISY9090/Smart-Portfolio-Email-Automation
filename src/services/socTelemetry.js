/**
 * Centralized Simulated SOC Telemetry Service
 * -------------------------------------------
 * DEMO ENVIRONMENT ONLY: Uses deterministic seeds and RFC 5737 / RFC 3849
 * documentation-only IP addresses (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24)
 * and private lab ranges (10.10.0.0/16). Never targets real systems or public IPs.
 *
 * Structured so a future legitimate telemetry API adapter can replace
 * `createInitialSocState` and `stepSocSimulation`.
 */

export const SOC_DEMO_BANNER =
  'DEMO ENVIRONMENT — SIMULATED SECURITY TELEMETRY'

export const SEVERITY_LEVELS = ['All', 'Critical', 'High', 'Medium', 'Low']

export const SIMULATED_MAP_NODES = [
  {
    id: 'na-west',
    label: 'Sim Node · North America',
    x: 195,
    y: 135,
    category: 'Traffic Spike',
    severity: 'Medium',
    sampleIp: '192.0.2.44',
    sampleEvent: 'Simulated edge ingress burst observed (Demo)',
  },
  {
    id: 'sa-east',
    label: 'Sim Node · South America',
    x: 295,
    y: 280,
    category: 'Phishing Alert',
    severity: 'High',
    sampleIp: '198.51.100.28',
    sampleEvent: 'Simulated suspicious link heuristic flagged (Demo)',
  },
  {
    id: 'eu-central',
    label: 'Sim Node · Europe',
    x: 495,
    y: 118,
    category: 'Brute-Force Pattern',
    severity: 'Critical',
    sampleIp: '203.0.113.71',
    sampleEvent: 'Simulated repeated SSH auth pattern blocked (Demo)',
  },
  {
    id: 'in-south',
    label: 'SOC Lab · South Asia',
    x: 685,
    y: 186,
    category: 'Monitoring Core',
    severity: 'Low',
    sampleIp: '10.10.4.12',
    sampleEvent: 'Primary simulated telemetry collector operational (Demo)',
  },
  {
    id: 'ea-east',
    label: 'Sim Node · East Asia',
    x: 785,
    y: 145,
    category: 'Port Scan',
    severity: 'High',
    sampleIp: '192.0.2.119',
    sampleEvent: 'Simulated multi-port probe sequence detected (Demo)',
  },
  {
    id: 'au-east',
    label: 'Sim Node · Oceania',
    x: 840,
    y: 305,
    category: 'Malware Alert',
    severity: 'Medium',
    sampleIp: '198.51.100.93',
    sampleEvent: 'Simulated sandbox signature match quarantined (Demo)',
  },
]

export const SIMULATED_MAP_FLOWS = [
  {
    id: 'flow-1',
    from: 'eu-central',
    to: 'in-south',
    category: 'Brute-Force Pattern',
    color: '#fb7185',
  },
  {
    id: 'flow-2',
    from: 'na-west',
    to: 'in-south',
    category: 'Traffic Spike',
    color: '#22d3ee',
  },
  {
    id: 'flow-3',
    from: 'ea-east',
    to: 'in-south',
    category: 'Port Scan',
    color: '#f59e0b',
  },
  {
    id: 'flow-4',
    from: 'sa-east',
    to: 'eu-central',
    category: 'Phishing Alert',
    color: '#a78bfa',
  },
  {
    id: 'flow-5',
    from: 'au-east',
    to: 'in-south',
    category: 'Malware Alert',
    color: '#38bdf8',
  },
]

const SEED_THREAT_TEMPLATES = [
  {
    category: 'Brute-Force Pattern',
    title: 'Brute-force pattern simulation on SSH gateway',
    severity: 'Critical',
    sourceIp: '203.0.113.71',
    targetNode: 'lab-auth-gw-01',
    protocol: 'SSH / TCP 22',
    status: 'Detected',
    summary:
      'Simulated repeated authentication attempts exceeding threshold within 30 seconds in demo environment.',
    recommendedAction:
      'Simulated rate-limit rule applied; review credential lockout policy.',
  },
  {
    category: 'Suspicious Login',
    title: 'Suspicious login activity from unfamiliar demo subnet',
    severity: 'High',
    sourceIp: '198.51.100.28',
    targetNode: 'sim-sso-portal',
    protocol: 'HTTPS / TLS 1.3',
    status: 'Investigating',
    summary:
      'Simulated session anomaly triggered by unexpected sign-in timing and user-agent mismatch.',
    recommendedAction:
      'Verify MFA challenge logs and revoke temporary demo session token.',
  },
  {
    category: 'Port Scanning',
    title: 'Port scanning pattern simulation across perimeter range',
    severity: 'High',
    sourceIp: '192.0.2.119',
    targetNode: 'sim-edge-fw',
    protocol: 'TCP SYN',
    status: 'Detected',
    summary:
      'Simulated sequential probe across ports 21–443 flagged by perimeter intrusion heuristic.',
    recommendedAction:
      'Temporary demo block rule staged for documentation address 192.0.2.119.',
  },
  {
    category: 'Traffic Spike',
    title: 'Unusual traffic spike on API ingress cluster',
    severity: 'Medium',
    sourceIp: '192.0.2.44',
    targetNode: 'sim-api-proxy',
    protocol: 'HTTPS / HTTP2',
    status: 'Investigating',
    summary:
      'Simulated request volume surged 2.4x above rolling baseline in demo stream.',
    recommendedAction:
      'Monitor adaptive throttling and inspect request signature distribution.',
  },
  {
    category: 'Malware Alert',
    title: 'Malware alert example: quarantined test payload hash',
    severity: 'Critical',
    sourceIp: '198.51.100.93',
    targetNode: 'sim-sandbox-02',
    protocol: 'SMB / Sandbox',
    status: 'Resolved',
    summary:
      'Simulated EICAR-style test artifact matched sandbox detection rule and was isolated.',
    recommendedAction:
      'Artifact contained in isolated demo sandbox; no host impact.',
  },
  {
    category: 'Phishing Alert',
    title: 'Phishing-related alert example: spoofed domain header',
    severity: 'Medium',
    sourceIp: '203.0.113.15',
    targetNode: 'sim-mail-relay',
    protocol: 'SMTP / DMARC',
    status: 'Resolved',
    summary:
      'Simulated inbound message failed SPF/DMARC alignment checks in demo mail filter.',
    recommendedAction:
      'Quarantined simulated message and updated sender policy rule.',
  },
]

const FEED_TEMPLATES = [
  {
    message: 'Unusual login pattern detected (simulated)',
    category: 'Suspicious Login',
    severity: 'High',
  },
  {
    message: 'Network traffic spike observed on ingress node',
    category: 'Traffic Spike',
    severity: 'Medium',
  },
  {
    message: 'Suspicious request pattern identified in WAF log',
    category: 'Port Scanning',
    severity: 'High',
  },
  {
    message: 'Simulated brute-force activity flagged & throttled',
    category: 'Brute-Force Pattern',
    severity: 'Critical',
  },
  {
    message: 'Security monitoring system operational · heartbeat OK',
    category: 'System Health',
    severity: 'Low',
  },
  {
    message: 'Simulated phishing heuristic isolated demo email',
    category: 'Phishing Alert',
    severity: 'Medium',
  },
]

export function formatTimeLabel(date) {
  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
}

function buildInitialTrafficHistory(baseTime) {
  const baseline = [
    { incoming: 210, outgoing: 138, normal: 320, suspicious: 28, blocked: 42, allowed: 1180 },
    { incoming: 235, outgoing: 146, normal: 348, suspicious: 33, blocked: 49, allowed: 1240 },
    { incoming: 222, outgoing: 141, normal: 338, suspicious: 25, blocked: 38, allowed: 1215 },
    { incoming: 268, outgoing: 162, normal: 382, suspicious: 48, blocked: 64, allowed: 1290 },
    { incoming: 254, outgoing: 158, normal: 374, suspicious: 38, blocked: 52, allowed: 1265 },
    { incoming: 295, outgoing: 179, normal: 410, suspicious: 64, blocked: 81, allowed: 1340 },
    { incoming: 278, outgoing: 170, normal: 398, suspicious: 50, blocked: 67, allowed: 1312 },
    { incoming: 312, outgoing: 186, normal: 432, suspicious: 66, blocked: 88, allowed: 1390 },
    { incoming: 290, outgoing: 175, normal: 418, suspicious: 47, blocked: 61, allowed: 1355 },
    { incoming: 326, outgoing: 192, normal: 446, suspicious: 72, blocked: 94, allowed: 1420 },
  ]

  return baseline.map((item, idx) => {
    const pointDate = new Date(baseTime.getTime() - (baseline.length - 1 - idx) * 3000)
    return {
      time: formatTimeLabel(pointDate),
      ...item,
    }
  })
}

export function createInitialSocState() {
  const now = new Date()
  const trafficHistory = buildInitialTrafficHistory(now)

  const threatEvents = SEED_THREAT_TEMPLATES.map((tpl, idx) => {
    const eventTime = new Date(now.getTime() - (SEED_THREAT_TEMPLATES.length - idx) * 28000)
    return {
      id: `SIM-${1041 + idx}`,
      timestamp: formatTimeLabel(eventTime),
      ...tpl,
    }
  }).reverse()

  const activityFeed = FEED_TEMPLATES.map((tpl, idx) => {
    const feedTime = new Date(now.getTime() - (FEED_TEMPLATES.length - idx) * 14000)
    return {
      id: `FEED-${201 + idx}`,
      timestamp: formatTimeLabel(feedTime),
      ...tpl,
    }
  }).reverse()

  return {
    tick: 0,
    lastUpdated: formatTimeLabel(now),
    metrics: {
      totalRequests: 148920,
      threatEvents: 42,
      blockedRequests: 1284,
      suspiciousIps: 19,
      networkTrafficMbps: 412,
      securityScore: 96,
    },
    sparklines: {
      totalRequests: [142, 144, 145, 146, 147, 148, 149],
      threatEvents: [34, 36, 35, 39, 40, 41, 42],
      blockedRequests: [1180, 1205, 1220, 1244, 1258, 1271, 1284],
      suspiciousIps: [15, 16, 16, 18, 17, 18, 19],
      networkTrafficMbps: [350, 372, 365, 395, 402, 418, 412],
      securityScore: [97, 97, 96, 95, 96, 96, 96],
    },
    trafficHistory,
    threatEvents,
    activityFeed,
  }
}

export function stepSocSimulation(prev, options = {}) {
  const { updateTraffic = true, updateFeed = true } = options
  const now = new Date()
  const nextTick = prev.tick + 1
  const timestamp = formatTimeLabel(now)

  const wave = Math.sin(nextTick * 0.7)
  const deltaRequests = 420 + Math.round((wave + 1) * 180)
  const isAnomalyTick = nextTick % 3 === 0
  const deltaBlocked = isAnomalyTick ? 18 + (nextTick % 7) : 6 + (nextTick % 4)
  const deltaThreats = isAnomalyTick ? 1 : 0

  const incoming = Math.max(180, Math.round(285 + Math.sin(nextTick * 0.65) * 58))
  const outgoing = Math.max(120, Math.round(172 + Math.cos(nextTick * 0.55) * 32))
  const suspicious = isAnomalyTick
    ? 68 + ((nextTick * 7) % 24)
    : 28 + ((nextTick * 5) % 18)
  const normal = Math.max(240, incoming + outgoing - suspicious)
  const totalThroughput = incoming + outgoing

  const nextSecurityScore = Math.max(
    91,
    Math.min(99, isAnomalyTick ? 94 + (nextTick % 3) : 96 + (nextTick % 3))
  )

  const nextSuspiciousIps = 17 + ((nextTick + (isAnomalyTick ? 2 : 0)) % 6)

  const nextTotalRequests = prev.metrics.totalRequests + deltaRequests
  const nextThreatCount = prev.metrics.threatEvents + deltaThreats
  const nextBlockedCount = prev.metrics.blockedRequests + deltaBlocked

  const pushSpark = (arr, val) => [...arr.slice(1), val]

  const nextTrafficHistory = updateTraffic
    ? [
        ...prev.trafficHistory.slice(1),
        {
          time: timestamp,
          incoming,
          outgoing,
          normal,
          suspicious,
          blocked: deltaBlocked * 4,
          allowed: deltaRequests * 2,
        },
      ]
    : prev.trafficHistory

  let nextThreatEvents = prev.threatEvents
  if (isAnomalyTick) {
    const tpl = SEED_THREAT_TEMPLATES[nextTick % SEED_THREAT_TEMPLATES.length]
    const statuses = ['Detected', 'Investigating', 'Resolved']
    const newThreat = {
      ...tpl,
      id: `SIM-${1050 + nextTick}`,
      timestamp,
      status: statuses[nextTick % statuses.length],
    }
    nextThreatEvents = [newThreat, ...prev.threatEvents.slice(0, 11)]
  }

  let nextFeed = prev.activityFeed
  if (updateFeed) {
    const feedTpl = FEED_TEMPLATES[nextTick % FEED_TEMPLATES.length]
    const newFeedItem = {
      ...feedTpl,
      id: `FEED-${300 + nextTick}`,
      timestamp,
    }
    nextFeed = [newFeedItem, ...prev.activityFeed.slice(0, 14)]
  }

  return {
    tick: nextTick,
    lastUpdated: timestamp,
    metrics: {
      totalRequests: nextTotalRequests,
      threatEvents: nextThreatCount,
      blockedRequests: nextBlockedCount,
      suspiciousIps: nextSuspiciousIps,
      networkTrafficMbps: totalThroughput,
      securityScore: nextSecurityScore,
    },
    sparklines: {
      totalRequests: pushSpark(
        prev.sparklines.totalRequests,
        Math.round(nextTotalRequests / 1000)
      ),
      threatEvents: pushSpark(prev.sparklines.threatEvents, nextThreatCount),
      blockedRequests: pushSpark(prev.sparklines.blockedRequests, nextBlockedCount),
      suspiciousIps: pushSpark(prev.sparklines.suspiciousIps, nextSuspiciousIps),
      networkTrafficMbps: pushSpark(
        prev.sparklines.networkTrafficMbps,
        totalThroughput
      ),
      securityScore: pushSpark(prev.sparklines.securityScore, nextSecurityScore),
    },
    trafficHistory: nextTrafficHistory,
    threatEvents: nextThreatEvents,
    activityFeed: nextFeed,
  }
}

export function computeSocAnalytics(socState) {
  const severityCounts = { Critical: 0, High: 0, Medium: 0, Low: 0 }
  const categoryCounts = {}

  for (const event of socState.threatEvents) {
    severityCounts[event.severity] = (severityCounts[event.severity] || 0) + 1
    categoryCounts[event.category] = (categoryCounts[event.category] || 0) + 1
  }

  const severityData = [
    { name: 'Critical', count: severityCounts.Critical, fill: '#fb7185' },
    { name: 'High', count: severityCounts.High, fill: '#f59e0b' },
    { name: 'Medium', count: severityCounts.Medium, fill: '#22d3ee' },
    { name: 'Low', count: severityCounts.Low, fill: '#34d399' },
  ]

  const categoryData = Object.entries(categoryCounts).map(([name, count]) => ({
    name,
    count,
  }))

  const blockedVsAllowed = socState.trafficHistory.slice(-6).map((point) => ({
    time: point.time,
    allowed: point.allowed,
    blocked: point.blocked,
  }))

  const activityOverTime = socState.trafficHistory.map((point) => ({
    time: point.time,
    normal: point.normal,
    suspicious: point.suspicious,
  }))

  return {
    severityData,
    categoryData,
    blockedVsAllowed,
    activityOverTime,
  }
}
