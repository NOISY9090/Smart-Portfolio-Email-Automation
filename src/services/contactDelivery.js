import { CONTACT_CONFIG } from '../data/contact.js'

const REQUEST_TIMEOUT_MS = 12000

export function getConfiguredDeliveryChannel() {
  if (
    CONTACT_CONFIG.emailjsServiceId &&
    CONTACT_CONFIG.emailjsTemplateId &&
    CONTACT_CONFIG.emailjsPublicKey
  ) {
    return 'emailjs'
  }
  if (CONTACT_CONFIG.formspreeEndpoint) {
    return 'formspree'
  }
  if (CONTACT_CONFIG.apiEndpoint) {
    return 'api'
  }
  return 'unconfigured'
}

export function buildMailtoUrl(values) {
  const recipient = CONTACT_CONFIG.email || 'navaneethmohan2008@gmail.com'
  const reasonPrefix = values.reason ? `[${values.reason}] ` : ''
  const subject = encodeURIComponent(`${reasonPrefix}${values.subject.trim()}`)
  const body = encodeURIComponent(
    [
      `Full Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `Reason for Contact: ${values.reason.trim()}`,
      '',
      values.message.trim(),
    ].join('\n')
  )
  return `mailto:${recipient}?subject=${subject}&body=${body}`
}

async function fetchWithTimeout(url, options) {
  const controller = new AbortController()
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    return await fetch(url, {
      ...options,
      signal: controller.signal,
    })
  } finally {
    window.clearTimeout(timeoutId)
  }
}

async function sendViaBackendApi(payload, meta) {
  const endpoint = CONTACT_CONFIG.apiEndpoint
  if (!endpoint) return { handled: false }

  const response = await fetchWithTimeout(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: payload.name,
      email: payload.email,
      subject: payload.subject,
      reason: payload.reason,
      message: payload.message,
      hpToken: payload.hpToken,
      startedAt: meta.startedAt,
    }),
  })

  const contentType = response.headers.get('content-type') || ''
  const isJson = contentType.includes('application/json')

  // Static dev/preview servers without serverless routing return 404 or index.html
  if (!isJson && (response.status === 404 || response.status === 405)) {
    return { handled: false }
  }

  const data = isJson ? await response.json().catch(() => ({})) : {}

  if (response.status === 503 && data?.code === 'EMAIL_SERVICE_UNCONFIGURED') {
    return {
      handled: true,
      ok: false,
      code: 'UNCONFIGURED',
      message:
        data.error ||
        'Server email credentials are not configured yet. No message was delivered.',
    }
  }

  if (!response.ok) {
    const isServerFailure = response.status >= 500
    return {
      handled: true,
      ok: false,
      code: data?.code || `HTTP_${response.status}`,
      message: isServerFailure
        ? 'Something went wrong. Please try again later.'
        : data?.error ||
          "We couldn't accept this submission. Please review your message and try again.",
    }
  }

  return {
    handled: true,
    ok: true,
    provider: 'api',
    autoReplySent: Boolean(data?.autoReplySent),
    message: data?.autoReplySent
      ? 'Message sent successfully! Thank you for reaching out — a confirmation copy has also been sent to your email.'
      : 'Message sent successfully! Thank you for reaching out — Navaneeth will get back to you soon.',
  }
}

async function sendViaEmailJs(payload) {
  const {
    emailjsServiceId,
    emailjsTemplateId,
    emailjsAutoReplyTemplateId,
    emailjsPublicKey,
  } = CONTACT_CONFIG

  if (!emailjsServiceId || !emailjsTemplateId || !emailjsPublicKey) {
    return { handled: false }
  }

  const templateParams = {
    from_name: payload.name,
    from_email: payload.email,
    reply_to: payload.email,
    to_email: CONTACT_CONFIG.email,
    subject: payload.subject,
    reason: payload.reason,
    message: payload.message,
  }

  const response = await fetchWithTimeout(
    'https://api.emailjs.com/api/v1.0/email/send',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        service_id: emailjsServiceId,
        template_id: emailjsTemplateId,
        user_id: emailjsPublicKey,
        template_params: templateParams,
      }),
    }
  )

  if (!response.ok) {
    const errorText = await response.text().catch(() => '')
    return {
      handled: true,
      ok: false,
      code: 'EMAILJS_ERROR',
      message:
        response.status >= 500
          ? 'Something went wrong. Please try again later.'
          : errorText ||
            "We couldn't accept this submission. Please review your message and try again.",
    }
  }

  let autoReplySent = false
  if (emailjsAutoReplyTemplateId) {
    try {
      const autoReplyResponse = await fetchWithTimeout(
        'https://api.emailjs.com/api/v1.0/email/send',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: emailjsServiceId,
            template_id: emailjsAutoReplyTemplateId,
            user_id: emailjsPublicKey,
            template_params: {
              to_name: payload.name,
              to_email: payload.email,
              reply_to: CONTACT_CONFIG.email,
              subject: payload.subject,
              reason: payload.reason,
              message: payload.message,
            },
          }),
        }
      )
      autoReplySent = autoReplyResponse.ok
    } catch {
      autoReplySent = false
    }
  }

  return {
    handled: true,
    ok: true,
    provider: 'emailjs',
    autoReplySent,
    message: autoReplySent
      ? 'Message sent successfully! Thank you for reaching out — a confirmation email has been sent to your inbox.'
      : 'Message sent successfully! Thank you for reaching out — Navaneeth will respond soon.',
  }
}

async function sendViaFormspree(payload) {
  const endpoint = CONTACT_CONFIG.formspreeEndpoint
  if (!endpoint) return { handled: false }

  const response = await fetchWithTimeout(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: payload.name,
      email: payload.email,
      subject: `[${payload.reason}] ${payload.subject}`,
      reason: payload.reason,
      message: payload.message,
      _replyto: payload.email,
      _gotcha: payload.hpToken,
    }),
  })

  if (!response.ok) {
    const isServerFailure = response.status >= 500
    return {
      handled: true,
      ok: false,
      code: 'FORMSPREE_ERROR',
      message: isServerFailure
        ? 'Something went wrong. Please try again later.'
        : "We couldn't accept this submission. Please review your message and try again.",
    }
  }

  return {
    handled: true,
    ok: true,
    provider: 'formspree',
    autoReplySent: false,
    message:
      'Message sent successfully! Thank you for reaching out — Navaneeth will get back to you soon.',
  }
}

/**
 * Attempts real email delivery via:
 * 1) Secure serverless backend (`api/contact.js`)
 * 2) Configured EmailJS service
 * 3) Configured Formspree endpoint
 * Never simulates delivery when credentials are absent.
 */
export async function deliverContactMessage(payload, meta = {}) {
  try {
    const apiResult = await sendViaBackendApi(payload, meta)
    if (apiResult.handled) {
      const hasClientFallback =
        Boolean(
          CONTACT_CONFIG.emailjsServiceId &&
            CONTACT_CONFIG.emailjsTemplateId &&
            CONTACT_CONFIG.emailjsPublicKey
        ) || Boolean(CONTACT_CONFIG.formspreeEndpoint)

      if (!(apiResult.code === 'UNCONFIGURED' && hasClientFallback)) {
        return apiResult
      }
    }
  } catch (error) {
    // Only continue to client fallbacks if backend endpoint wasn't reached on localhost;
    // still report network failures accurately if no secondary provider exists.
    if (error?.name === 'AbortError') {
      return {
        ok: false,
        code: 'TIMEOUT',
        message: 'The request timed out before confirmation. Your form details are preserved—please retry.',
      }
    }
  }

  try {
    const emailJsResult = await sendViaEmailJs(payload)
    if (emailJsResult.handled) {
      return emailJsResult
    }
  } catch (error) {
    return {
      ok: false,
      code: error?.name === 'AbortError' ? 'TIMEOUT' : 'NETWORK_ERROR',
      message: 'Something went wrong. Please try again later.',
    }
  }

  try {
    const formspreeResult = await sendViaFormspree(payload)
    if (formspreeResult.handled) {
      return formspreeResult
    }
  } catch (error) {
    return {
      ok: false,
      code: error?.name === 'AbortError' ? 'TIMEOUT' : 'NETWORK_ERROR',
      message: 'Something went wrong. Please try again later.',
    }
  }

  return {
    ok: false,
    code: 'UNCONFIGURED',
    message:
      'Email delivery service is not configured yet. No message was sent—you can still open a pre-filled draft in your email app below.',
  }
}
