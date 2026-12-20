import { Resend } from 'resend'

const ALLOWED_REASONS = new Set([
  'Internship Opportunity',
  'Job Opportunity',
  'Project Collaboration',
  'Freelance Enquiry',
  'Technical Discussion',
  'General Enquiry',
])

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

const SPAM_REJECTION_MESSAGE =
  "We couldn't accept this submission. Please review your message and try again."
const SERVER_ERROR_MESSAGE = 'Something went wrong. Please try again later.'

const RATE_WINDOW_MS = 15 * 60 * 1000
const RATE_MAX_REQUESTS = 8
const MIN_FILL_MS = 600

const ipRequestLog = new Map()

function stripControlChars(value, { preserveNewlines = false } = {}) {
  if (typeof value !== 'string') return ''
  let output = ''
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i)
    const isLineBreak = code === 10 || code === 13
    const isTab = code === 9
    const isControl =
      (code >= 0 && code < 32 && !isLineBreak && !isTab) || code === 127
    if (!isControl) {
      output += value[i]
    }
  }
  if (preserveNewlines) {
    return output.replace(/\r\n?/g, '\n').replace(/\n{3,}/g, '\n\n').trim()
  }
  return output.replace(/\s+/g, ' ').trim()
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function getClientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for']
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim()
  }
  const realIp = req.headers?.['x-real-ip']
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim()
  }
  return req.socket?.remoteAddress || 'unknown'
}

function checkServerRateLimit(ip) {
  const now = Date.now()

  if (ipRequestLog.size > 500) {
    for (const [key, timestamps] of ipRequestLog.entries()) {
      const fresh = timestamps.filter((ts) => now - ts < RATE_WINDOW_MS)
      if (fresh.length === 0) {
        ipRequestLog.delete(key)
      } else {
        ipRequestLog.set(key, fresh)
      }
    }
  }

  const existing = (ipRequestLog.get(ip) || []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  )

  if (existing.length >= RATE_MAX_REQUESTS) {
    const oldest = existing[0]
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000)
    )
    ipRequestLog.set(ip, existing)
    return { allowed: false, retryAfterSeconds }
  }

  existing.push(now)
  ipRequestLog.set(ip, existing)
  return { allowed: true, retryAfterSeconds: 0 }
}

/**
 * Multi-signal spam evaluation designed to block bots & link floods
 * without penalizing cybersecurity vocabulary, code terms, or normal URLs.
 */
function evaluateServerSpamScore(rawBody, cleanedFields) {
  let score = 0

  const hpToken =
    typeof rawBody?.hpToken === 'string' ? rawBody.hpToken.trim() : ''
  if (hpToken.length > 0) {
    score += 10
  }

  if (typeof rawBody?.startedAt === 'number' && rawBody.startedAt > 0) {
    const elapsed = Date.now() - rawBody.startedAt
    if (elapsed >= 0 && elapsed < MIN_FILL_MS) {
      score += 5
    } else if (elapsed >= 0 && elapsed < 1000) {
      score += 2
    }
  }

  const combinedText = `${cleanedFields.subject} ${cleanedFields.message}`
  const urls = combinedText.match(URL_PATTERN) || []

  if (urls.length >= 6) {
    score += 4
  }
  if (urls.length >= 10) {
    score += 3
  }

  if (/([a-zA-Z0-9])\1{14,}/.test(combinedText)) {
    score += 3
  }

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

  return score >= 5
}

function validateServerPayload(rawBody) {
  const name = stripControlChars(rawBody?.name)
  const email = stripControlChars(rawBody?.email).toLowerCase()
  const subject = stripControlChars(rawBody?.subject)
  const reason = stripControlChars(rawBody?.reason)
  const message = stripControlChars(rawBody?.message, { preserveNewlines: true })

  if (name.length < 2 || name.length > 100) {
    return {
      errorCode: 'VALIDATION_ERROR',
      error: 'Full Name must be between 2 and 100 characters.',
    }
  }
  if (!email || email.length > 160 || !EMAIL_PATTERN.test(email)) {
    return {
      errorCode: 'VALIDATION_ERROR',
      error: 'Please provide a valid email address.',
    }
  }
  if (subject.length < 3 || subject.length > 140) {
    return {
      errorCode: 'VALIDATION_ERROR',
      error: 'Subject must be between 3 and 140 characters.',
    }
  }
  if (!ALLOWED_REASONS.has(reason)) {
    return {
      errorCode: 'VALIDATION_ERROR',
      error: 'Please select a valid Reason for Contact.',
    }
  }
  if (message.length < 15 || message.length > 2000) {
    return {
      errorCode: 'VALIDATION_ERROR',
      error: 'Message must be between 15 and 2000 characters.',
    }
  }

  if (evaluateServerSpamScore(rawBody, { name, email, subject, reason, message })) {
    return {
      errorCode: 'SUBMISSION_REJECTED',
      error: SPAM_REJECTION_MESSAGE,
    }
  }

  return {
    data: { name, email, subject, reason, message },
  }
}

function isUnconfiguredKey(value) {
  return !value || value === 'your_resend_api_key_here'
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({
      ok: false,
      code: 'METHOD_NOT_ALLOWED',
      error: 'Only POST requests are accepted on /api/contact.',
    })
  }

  let parsedBody = req.body
  if (typeof parsedBody === 'string') {
    try {
      parsedBody = JSON.parse(parsedBody)
    } catch {
      return res.status(400).json({
        ok: false,
        code: 'INVALID_JSON',
        error: 'Invalid JSON request payload.',
      })
    }
  }

  if (!parsedBody || typeof parsedBody !== 'object') {
    return res.status(400).json({
      ok: false,
      code: 'INVALID_BODY',
      error: 'Request payload is required.',
    })
  }

  const clientIp = getClientIp(req)
  const rateCheck = checkServerRateLimit(clientIp)
  if (!rateCheck.allowed) {
    res.setHeader('Retry-After', String(rateCheck.retryAfterSeconds))
    return res.status(429).json({
      ok: false,
      code: 'RATE_LIMITED',
      error:
        'Too many contact submissions from this address. Please wait a few minutes before retrying.',
    })
  }

  const validation = validateServerPayload(parsedBody)
  if (validation.error) {
    return res.status(400).json({
      ok: false,
      code: validation.errorCode,
      error: validation.error,
    })
  }

  const apiKey = process.env.RESEND_API_KEY?.trim()
  if (isUnconfiguredKey(apiKey)) {
    return res.status(503).json({
      ok: false,
      code: 'EMAIL_SERVICE_UNCONFIGURED',
      error:
        'Email delivery service is not configured yet. Add RESEND_API_KEY to your server environment variables and restart/redeploy.',
    })
  }

  const configuredFrom = process.env.CONTACT_FROM_EMAIL?.trim()
  if (configuredFrom && configuredFrom.includes('yourdomain.com')) {
    return res.status(503).json({
      ok: false,
      code: 'EMAIL_SERVICE_UNCONFIGURED',
      error:
        'Update CONTACT_FROM_EMAIL to a verified sender domain configured in Resend.',
    })
  }

  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || 'navaneethmohan2008@gmail.com'
  const fromEmail = configuredFrom || 'Portfolio Contact <onboarding@resend.dev>'
  const sendAutoReply =
    (process.env.CONTACT_AUTO_REPLY || 'true').toLowerCase() !== 'false'

  const resend = new Resend(apiKey)
  const { name, email, subject, reason, message } = validation.data
  const safeHtmlMessage = escapeHtml(message).replace(/\n/g, '<br />')

  let primarySend
  try {
    primarySend = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio • ${reason}] ${subject}`,
      text: [
        `New portfolio message from ${name}`,
        `Visitor Email (Reply-To): ${email}`,
        `Reason for Contact: ${reason}`,
        `Subject: ${subject}`,
        '',
        message,
      ].join('\n'),
      html: `
        <div style="font-family:Arial,sans-serif;background:#04060b;color:#e2e8f0;padding:24px;border-radius:12px;">
          <h2 style="margin:0 0 14px;color:#22d3ee;">New Portfolio Contact Inquiry</h2>
          <p style="margin:4px 0;"><strong>Full Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin:4px 0;"><strong>Email (Reply-To):</strong> ${escapeHtml(email)}</p>
          <p style="margin:4px 0;"><strong>Reason for Contact:</strong> ${escapeHtml(reason)}</p>
          <p style="margin:4px 0 16px;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <div style="padding:16px;background:#090e1a;border:1px solid #1e293b;border-radius:8px;line-height:1.6;">
            ${safeHtmlMessage}
          </div>
        </div>
      `,
    })
  } catch {
    return res.status(502).json({
      ok: false,
      code: 'DELIVERY_FAILED',
      error: SERVER_ERROR_MESSAGE,
    })
  }

  if (primarySend?.error || !primarySend?.data?.id) {
    const providerErrorName = primarySend?.error?.name || ''
    const isAuthOrDomainIssue =
      providerErrorName === 'validation_error' ||
      providerErrorName === 'invalid_api_key' ||
      providerErrorName === 'missing_api_key' ||
      providerErrorName === 'restricted_api_key'

    return res.status(502).json({
      ok: false,
      code: 'DELIVERY_FAILED',
      error: isAuthOrDomainIssue
        ? 'Resend rejected the sender configuration. Verify RESEND_API_KEY and your verified sender domain in CONTACT_FROM_EMAIL.'
        : SERVER_ERROR_MESSAGE,
    })
  }

  let autoReplySent = false
  if (sendAutoReply) {
    try {
      const replyResult = await resend.emails.send({
        from: fromEmail,
        to: [email],
        replyTo: toEmail,
        subject: `Message received: ${subject}`,
        text: [
          `Hi ${name},`,
          '',
          `Thanks for reaching out regarding "${reason}". Your message has been received and I will review it shortly.`,
          '',
          `Summary of your message:`,
          `Subject: ${subject}`,
          message,
          '',
          'Best regards,',
          'Navaneeth Mohan',
        ].join('\n'),
        html: `
          <div style="font-family:Arial,sans-serif;background:#04060b;color:#e2e8f0;padding:24px;border-radius:12px;">
            <h2 style="margin:0 0 12px;color:#22d3ee;">Thanks for getting in touch, ${escapeHtml(name)}</h2>
            <p style="line-height:1.6;">Your message regarding <strong>${escapeHtml(reason)}</strong> has been delivered to Navaneeth Mohan.</p>
            <p style="margin:16px 0 6px;color:#94a3b8;font-size:13px;"><strong>Submitted Subject:</strong> ${escapeHtml(subject)}</p>
            <div style="padding:14px;background:#090e1a;border:1px solid #1e293b;border-radius:8px;line-height:1.6;color:#cbd5e1;">
              ${safeHtmlMessage}
            </div>
            <p style="margin-top:18px;font-size:13px;color:#94a3b8;">Direct reply address: ${escapeHtml(toEmail)}</p>
          </div>
        `,
      })
      autoReplySent = Boolean(!replyResult?.error && replyResult?.data?.id)
    } catch {
      autoReplySent = false
    }
  }

  return res.status(200).json({
    ok: true,
    id: primarySend.data.id,
    autoReplySent,
    message: 'Message sent successfully!',
  })
}
