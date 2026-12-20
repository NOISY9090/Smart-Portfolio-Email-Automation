import { CONTACT_REASONS } from '../data/contact.js'

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 160,
  subjectMin: 3,
  subjectMax: 140,
  messageMin: 15,
  messageMax: 2000,
  minFillMs: 650,
  cooldownMs: 20000,
  windowMs: 15 * 60 * 1000,
  maxWindowSubmissions: 5,
}

export const SPAM_REJECTION_MESSAGE =
  "We couldn't accept this submission. Please review your message and try again."

const EMAIL_PATTERN =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/

const URL_PATTERN = /\b(?:https?:\/\/|www\.)[^\s<>()]+/gi

const COMMERCIAL_SPAM_PHRASES = [
  'guaranteed seo ranking',
  'buy followers',
  'crypto giveaway',
  'claim your prize',
  'casino bonus',
  'cheap backlinks',
  'adult dating',
  'wire transfer urgent',
]

const STORAGE_KEY = 'nm_contact_rate_guard_v1'

/**
 * Normalizes text by stripping disallowed ASCII control characters
 * while preserving readable line breaks inside message bodies.
 */
export function sanitizePlainText(value, { preserveNewlines = false } = {}) {
  if (typeof value !== 'string') return ''
  let cleaned = ''
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i)
    const isLineBreak = code === 10 || code === 13
    const isTab = code === 9
    const isControl =
      (code >= 0 && code < 32 && !isLineBreak && !isTab) || code === 127
    if (!isControl) {
      cleaned += value[i]
    }
  }
  if (preserveNewlines) {
    return cleaned.replace(/\r\n?/g, '\n').replace(/\n{3,}/g, '\n\n').trim()
  }
  return cleaned.replace(/\s+/g, ' ').trim()
}

export function sanitizeContactPayload(values) {
  return {
    name: sanitizePlainText(values.name),
    email: sanitizePlainText(values.email).toLowerCase(),
    subject: sanitizePlainText(values.subject),
    reason: sanitizePlainText(values.reason),
    message: sanitizePlainText(values.message, { preserveNewlines: true }),
    hpToken: typeof values.hpToken === 'string' ? values.hpToken.trim() : '',
  }
}

export function validateContactField(field, rawValue) {
  const value =
    field === 'message'
      ? sanitizePlainText(rawValue, { preserveNewlines: true })
      : sanitizePlainText(rawValue)

  if (field === 'name') {
    if (!value) return 'Full name is required.'
    if (value.length < CONTACT_LIMITS.nameMin) {
      return `Please enter at least ${CONTACT_LIMITS.nameMin} characters.`
    }
    if (value.length > CONTACT_LIMITS.nameMax) {
      return `Full name must be under ${CONTACT_LIMITS.nameMax} characters.`
    }
    return ''
  }

  if (field === 'email') {
    if (!value) return 'Email address is required.'
    if (value.length > CONTACT_LIMITS.emailMax) {
      return 'Email address is too long.'
    }
    if (!EMAIL_PATTERN.test(value)) {
      return 'Please enter a valid email address (e.g. name@domain.com).'
    }
    return ''
  }

  if (field === 'subject') {
    if (!value) return 'Subject is required.'
    if (value.length < CONTACT_LIMITS.subjectMin) {
      return `Subject must be at least ${CONTACT_LIMITS.subjectMin} characters.`
    }
    if (value.length > CONTACT_LIMITS.subjectMax) {
      return `Subject must be under ${CONTACT_LIMITS.subjectMax} characters.`
    }
    return ''
  }

  if (field === 'reason') {
    if (!value) return 'Please select a reason for contact.'
    if (!CONTACT_REASONS.includes(value)) {
      return 'Please choose one of the listed contact reasons.'
    }
    return ''
  }

  if (field === 'message') {
    if (!value) return 'Message is required.'
    if (value.length < CONTACT_LIMITS.messageMin) {
      return `Please write at least ${CONTACT_LIMITS.messageMin} characters so I can understand your inquiry.`
    }
    if (value.length > CONTACT_LIMITS.messageMax) {
      return `Message cannot exceed ${CONTACT_LIMITS.messageMax} characters.`
    }
    return ''
  }

  return ''
}

export function validateContactForm(values) {
  const fields = ['name', 'email', 'subject', 'reason', 'message']
  const errors = {}
  for (const field of fields) {
    const message = validateContactField(field, values[field])
    if (message) {
      errors[field] = message
    }
  }
  return errors
}

/**
 * Computes a risk score using high-precision spam signals.
 * Never penalizes cybersecurity/code terminology, normal pasted text,
 * or 1-4 portfolio/repository/job URLs.
 */
export function evaluateSpamScore(payload, formStartedAt) {
  let score = 0

  if (payload.hpToken && payload.hpToken.length > 0) {
    score += 10
  }

  if (typeof formStartedAt === 'number' && formStartedAt > 0) {
    const elapsed = Date.now() - formStartedAt
    if (elapsed >= 0 && elapsed < CONTACT_LIMITS.minFillMs) {
      score += 5
    } else if (elapsed >= 0 && elapsed < 1000) {
      score += 2
    }
  }

  const combinedText = `${payload.subject} ${payload.message}`
  const urls = combinedText.match(URL_PATTERN) || []

  // Allow up to 4 URLs freely (e.g. GitHub, LinkedIn, job posting, live demo)
  if (urls.length >= 6) {
    score += 4
  }
  if (urls.length >= 10) {
    score += 3
  }

  // Repeated character flooding (15+ identical chars in a row, excluding code punctuation)
  if (/([a-zA-Z0-9])\1{14,}/.test(combinedText)) {
    score += 3
  }

  // Heavy commercial spam phrase clusters combined with links
  const lower = combinedText.toLowerCase()
  let spamPhraseHits = 0
  for (const phrase of COMMERCIAL_SPAM_PHRASES) {
    if (lower.includes(phrase)) {
      spamPhraseHits += 1
    }
  }
  if (spamPhraseHits >= 2) {
    score += 5
  } else if (spamPhraseHits === 1 && urls.length >= 2) {
    score += 3
  }

  return {
    score,
    flagged: score >= 5,
  }
}

export function createPayloadDigest(payload) {
  return [
    payload.email,
    payload.reason,
    payload.subject.toLowerCase(),
    payload.message.toLowerCase(),
  ].join('::')
}

function readRateState() {
  if (typeof window === 'undefined') {
    return { timestamps: [], lastDigest: '', lastSentAt: 0 }
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return { timestamps: [], lastDigest: '', lastSentAt: 0 }
    const parsed = JSON.parse(raw)
    const now = Date.now()
    const timestamps = Array.isArray(parsed.timestamps)
      ? parsed.timestamps.filter(
          (ts) => typeof ts === 'number' && now - ts < CONTACT_LIMITS.windowMs
        )
      : []
    return {
      timestamps,
      lastDigest: typeof parsed.lastDigest === 'string' ? parsed.lastDigest : '',
      lastSentAt: typeof parsed.lastSentAt === 'number' ? parsed.lastSentAt : 0,
    }
  } catch {
    return { timestamps: [], lastDigest: '', lastSentAt: 0 }
  }
}

export function checkClientAbuseGuards(payload, formStartedAt) {
  const spamCheck = evaluateSpamScore(payload, formStartedAt)
  if (spamCheck.flagged) {
    return {
      ok: false,
      code: 'SUBMISSION_REJECTED',
      message: SPAM_REJECTION_MESSAGE,
    }
  }

  const now = Date.now()
  const state = readRateState()
  const digest = createPayloadDigest(payload)

  if (state.lastSentAt && now - state.lastSentAt < CONTACT_LIMITS.cooldownMs) {
    const remaining = Math.ceil(
      (CONTACT_LIMITS.cooldownMs - (now - state.lastSentAt)) / 1000
    )
    return {
      ok: false,
      code: 'COOLDOWN',
      message: `Please wait ${remaining}s before sending another message.`,
    }
  }

  if (state.lastDigest === digest && now - state.lastSentAt < CONTACT_LIMITS.windowMs) {
    return {
      ok: false,
      code: 'DUPLICATE_SUBMISSION',
      message:
        'This exact message was already sent recently. Edit your message if you need to follow up.',
    }
  }

  if (state.timestamps.length >= CONTACT_LIMITS.maxWindowSubmissions) {
    return {
      ok: false,
      code: 'RATE_LIMITED',
      message:
        'Too many messages sent from this browser in a short window. Please wait a few minutes or email directly.',
    }
  }

  return { ok: true }
}

export function recordSuccessfulSubmission(payload) {
  if (typeof window === 'undefined') return
  try {
    const state = readRateState()
    const now = Date.now()
    const nextState = {
      timestamps: [...state.timestamps, now],
      lastDigest: createPayloadDigest(payload),
      lastSentAt: now,
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState))
  } catch {
    // Ignore storage quota or private browsing errors
  }
}
