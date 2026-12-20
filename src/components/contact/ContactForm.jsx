import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Info,
  Loader2,
  Mail,
  RotateCcw,
  Send,
  ShieldCheck,
} from 'lucide-react'
import { CONTACT_REASONS } from '../../data/contact'
import {
  buildMailtoUrl,
  deliverContactMessage,
  getConfiguredDeliveryChannel,
} from '../../services/contactDelivery'
import {
  CONTACT_LIMITS,
  checkClientAbuseGuards,
  recordSuccessfulSubmission,
  sanitizeContactPayload,
  validateContactField,
  validateContactForm,
} from '../../utils/contactValidation'

const INITIAL_VALUES = {
  name: '',
  email: '',
  subject: '',
  reason: '',
  message: '',
  hpToken: '',
}

function StatusPill({ statusType, deliveryChannel }) {
  if (statusType === 'loading') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-500/12 px-3 py-1 font-mono text-[10px] text-cyan-200">
        <Loader2 className="h-3 w-3 animate-spin text-cyan-300" />
        Dispatching Message...
      </span>
    )
  }

  if (statusType === 'success') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3 py-1 font-mono text-[10px] text-emerald-200">
        <CheckCircle2 className="h-3 w-3 text-emerald-300" />
        Delivered
      </span>
    )
  }

  if (statusType === 'error' || statusType === 'unconfigured') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/12 px-3 py-1 font-mono text-[10px] text-amber-200">
        <AlertCircle className="h-3 w-3 text-amber-300" />
        {statusType === 'unconfigured' ? 'Setup Needed' : 'Action Required'}
      </span>
    )
  }

  const channelLabel =
    deliveryChannel === 'emailjs'
      ? 'EmailJS Ready'
      : deliveryChannel === 'formspree'
        ? 'Form Endpoint Ready'
        : 'Secure API Dispatch'

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-slate-300">
      <ShieldCheck className="h-3 w-3 text-cyan-300" />
      {channelLabel}
    </span>
  )
}

export default function ContactForm() {
  const shouldReduceMotion = useReducedMotion()
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [focusedField, setFocusedField] = useState(null)
  const [status, setStatus] = useState({
    type: 'idle',
    title: '',
    message: '',
    mailtoHref: '',
  })

  const formStartedAtRef = useRef(0)
  const submitLockRef = useRef(false)
  const formRef = useRef(null)

  useEffect(() => {
    formStartedAtRef.current = Date.now()
  }, [])

  const isSubmitting = status.type === 'loading'
  const deliveryChannel = getConfiguredDeliveryChannel()
  const messageLength = values.message.trim().length

  const updateFieldValidation = (fieldName, fieldValue) => {
    const fieldError = validateContactField(fieldName, fieldValue)
    setErrors((prev) => {
      if (!fieldError) {
        if (!prev[fieldName]) return prev
        const next = { ...prev }
        delete next[fieldName]
        return next
      }
      return { ...prev, [fieldName]: fieldError }
    })
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))

    if (touched[name] || errors[name]) {
      updateFieldValidation(name, value)
    }

    if (status.type !== 'idle' && status.type !== 'loading') {
      setStatus({ type: 'idle', title: '', message: '', mailtoHref: '' })
    }
  }

  const handleBlur = (event) => {
    const { name, value } = event.target
    setFocusedField((prev) => (prev === name ? null : prev))
    if (name === 'hpToken') return

    setTouched((prev) => ({ ...prev, [name]: true }))
    updateFieldValidation(name, value)
  }

  const handleResetSuccess = () => {
    setValues(INITIAL_VALUES)
    setErrors({})
    setTouched({})
    setStatus({ type: 'idle', title: '', message: '', mailtoHref: '' })
    formStartedAtRef.current = Date.now()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (submitLockRef.current || isSubmitting) return

    const validationErrors = validateContactForm(values)
    if (Object.keys(validationErrors).length > 0) {
      setTouched({
        name: true,
        email: true,
        subject: true,
        reason: true,
        message: true,
      })
      setErrors(validationErrors)
      setStatus({
        type: 'error',
        title: 'Please check your form details',
        message: 'Fix the highlighted fields before sending your message.',
        mailtoHref: '',
      })
      return
    }

    const sanitizedPayload = sanitizeContactPayload(values)
    const abuseCheck = checkClientAbuseGuards(
      sanitizedPayload,
      formStartedAtRef.current
    )

    if (!abuseCheck.ok) {
      setStatus({
        type: 'error',
        title: 'Unable to send message',
        message: abuseCheck.message,
        mailtoHref: buildMailtoUrl(sanitizedPayload),
      })
      return
    }

    submitLockRef.current = true
    setStatus({
      type: 'loading',
      title: 'Sending message',
      message: 'Validating and dispatching your inquiry securely...',
      mailtoHref: '',
    })

    try {
      const result = await deliverContactMessage(sanitizedPayload, {
        startedAt: formStartedAtRef.current,
      })

      if (result.ok) {
        recordSuccessfulSubmission(sanitizedPayload)
        setValues(INITIAL_VALUES)
        setErrors({})
        setTouched({})
        formStartedAtRef.current = Date.now()
        setStatus({
          type: 'success',
          title: 'Message sent successfully!',
          message: result.message,
          mailtoHref: '',
        })
      } else {
        const mailtoHref = buildMailtoUrl(sanitizedPayload)
        setStatus({
          type: result.code === 'UNCONFIGURED' ? 'unconfigured' : 'error',
          title:
            result.code === 'UNCONFIGURED'
              ? 'Email delivery service not configured yet'
              : 'Delivery unsuccessful — your draft is preserved',
          message: result.message,
          mailtoHref,
        })
      }
    } catch {
      const mailtoHref = buildMailtoUrl(sanitizedPayload)
      setStatus({
        type: 'error',
        title: 'Delivery failed',
        message: 'Something went wrong. Please try again later.',
        mailtoHref,
      })
    } finally {
      submitLockRef.current = false
    }
  }

  const getFieldContainerClasses = (fieldName) => {
    const hasError = Boolean(errors[fieldName])
    const isFocused = focusedField === fieldName
    const isValid =
      touched[fieldName] && !hasError && values[fieldName].trim().length > 0

    if (hasError) {
      return 'border-rose-400/60 bg-rose-950/15 shadow-[0_0_0_1px_rgba(251,113,133,0.2)]'
    }
    if (isFocused) {
      return 'border-cyan-400/75 bg-[#070f21] shadow-[0_0_24px_-8px_rgba(34,211,238,0.45)]'
    }
    if (isValid) {
      return 'border-cyan-400/35 bg-[#060c1b]'
    }
    return 'border-white/[0.1] bg-[#050914]/90 hover:border-white/[0.2]'
  }

  return (
    <motion.form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-3xl border border-white/[0.1] bg-[#080d1a]/85 p-5 shadow-[0_24px_75px_-24px_rgba(0,0,0,0.85)] backdrop-blur-2xl sm:p-8"
    >
      {/* Top gradient hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-violet-400/60"
      />

      {/* Honeypot trap field: non-autofill synthetic identifier hidden from users */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor="contact-hp-token">Leave empty</label>
        <input
          id="contact-hp-token"
          name="hpToken"
          type="text"
          tabIndex={-1}
          autoComplete="new-password"
          data-lpignore="true"
          data-1p-ignore="true"
          data-bwignore="true"
          data-form-type="other"
          value={values.hpToken}
          onChange={handleChange}
        />
      </div>

      {/* Form Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
        <div>
          <p className="font-mono text-[11px] tracking-[0.18em] text-cyan-300 uppercase">
            Smart Inquiry Dispatch
          </p>
          <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
            Send a Message
          </h3>
        </div>
        <StatusPill
          statusType={status.type}
          deliveryChannel={deliveryChannel}
        />
      </div>

      <AnimatePresence mode="wait">
        {status.type === 'success' ? (
          <motion.div
            key="contact-success-panel"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            role="status"
            aria-live="polite"
            className="rounded-2xl border border-emerald-400/35 bg-gradient-to-br from-emerald-500/12 via-cyan-500/8 to-transparent p-6 sm:p-8"
          >
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/40 bg-emerald-400/15 text-emerald-300 shadow-[0_0_24px_-4px_rgba(52,211,153,0.45)]">
                <CheckCircle2 className="h-6 w-6" />
              </span>
              <div className="space-y-1.5">
                <p className="font-mono text-[11px] tracking-[0.16em] text-emerald-300 uppercase">
                  Confirmed Delivery
                </p>
                <h4 className="font-display text-xl font-bold text-white sm:text-2xl">
                  {status.title}
                </h4>
                <p className="text-sm leading-relaxed text-slate-300">
                  {status.message}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
              <span className="text-xs text-slate-400">
                Typical replies go to the email address you submitted.
              </span>
              <button
                type="button"
                onClick={handleResetSuccess}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-400/12 px-4 py-2 text-xs font-semibold text-cyan-100 transition-colors hover:border-cyan-300/60 hover:bg-cyan-400/20"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Send Another Message</span>
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="contact-form-fields"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* Full Name */}
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] tracking-[0.14em] text-slate-300 uppercase"
                  >
                    Full Name <span className="text-cyan-400">*</span>
                  </label>
                  {touched.name && !errors.name && values.name.trim() && (
                    <Check
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-cyan-300"
                    />
                  )}
                </div>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  maxLength={CONTACT_LIMITS.nameMax}
                  autoComplete="name"
                  disabled={isSubmitting}
                  value={values.name}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('name')}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  placeholder="Navaneeth Mohan / Recruiter Name"
                  className={`mt-2 min-h-[48px] w-full scroll-mb-24 rounded-xl border px-4 py-3 text-base text-white placeholder:text-slate-500 transition-all duration-200 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm ${getFieldContainerClasses(
                    'name'
                  )}`}
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    className="mt-1.5 text-xs text-rose-300"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email Address */}
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] tracking-[0.14em] text-slate-300 uppercase"
                  >
                    Email Address <span className="text-cyan-400">*</span>
                  </label>
                  {touched.email && !errors.email && values.email.trim() && (
                    <Check
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-cyan-300"
                    />
                  )}
                </div>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  inputMode="email"
                  maxLength={CONTACT_LIMITS.emailMax}
                  autoComplete="email"
                  disabled={isSubmitting}
                  value={values.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? 'contact-email-error' : undefined
                  }
                  placeholder="you@company.com"
                  className={`mt-2 min-h-[48px] w-full scroll-mb-24 rounded-xl border px-4 py-3 text-base text-white placeholder:text-slate-500 transition-all duration-200 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm ${getFieldContainerClasses(
                    'email'
                  )}`}
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    className="mt-1.5 text-xs text-rose-300"
                  >
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* Reason for Contact Dropdown */}
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="contact-reason"
                    className="block font-mono text-[11px] tracking-[0.14em] text-slate-300 uppercase"
                  >
                    Reason for Contact <span className="text-cyan-400">*</span>
                  </label>
                  {touched.reason && !errors.reason && values.reason && (
                    <Check
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-cyan-300"
                    />
                  )}
                </div>
                <div className="relative mt-2">
                  <select
                    id="contact-reason"
                    name="reason"
                    required
                    disabled={isSubmitting}
                    value={values.reason}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('reason')}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.reason)}
                    aria-describedby={
                      errors.reason ? 'contact-reason-error' : undefined
                    }
                    className={`min-h-[48px] w-full appearance-none scroll-mb-24 rounded-xl border py-3 pr-10 pl-4 text-base transition-all duration-200 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm ${
                      values.reason ? 'text-white' : 'text-slate-400'
                    } ${getFieldContainerClasses('reason')}`}
                  >
                    <option value="" className="bg-[#080d1a] text-slate-400">
                      Select a reason for contact
                    </option>
                    {CONTACT_REASONS.map((option) => (
                      <option
                        key={option}
                        value={option}
                        className="bg-[#080d1a] text-slate-100"
                      >
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                  />
                </div>
                {errors.reason && (
                  <p
                    id="contact-reason-error"
                    className="mt-1.5 text-xs text-rose-300"
                  >
                    {errors.reason}
                  </p>
                )}
              </div>

              {/* Subject */}
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[11px] tracking-[0.14em] text-slate-300 uppercase"
                  >
                    Subject <span className="text-cyan-400">*</span>
                  </label>
                  {touched.subject && !errors.subject && values.subject.trim() && (
                    <Check
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-cyan-300"
                    />
                  )}
                </div>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  maxLength={CONTACT_LIMITS.subjectMax}
                  disabled={isSubmitting}
                  value={values.subject}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('subject')}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? 'contact-subject-error' : undefined
                  }
                  placeholder="Summer cybersecurity internship or collaboration"
                  className={`mt-2 min-h-[48px] w-full scroll-mb-24 rounded-xl border px-4 py-3 text-base text-white placeholder:text-slate-500 transition-all duration-200 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm ${getFieldContainerClasses(
                    'subject'
                  )}`}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    className="mt-1.5 text-xs text-rose-300"
                  >
                    {errors.subject}
                  </p>
                )}
              </div>
            </div>

            {/* Message */}
            <div className="mt-5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] tracking-[0.14em] text-slate-300 uppercase"
                >
                  Message <span className="text-cyan-400">*</span>
                </label>
                <span
                  className={`font-mono text-[11px] ${
                    messageLength > CONTACT_LIMITS.messageMax
                      ? 'text-rose-300'
                      : messageLength >= CONTACT_LIMITS.messageMin
                        ? 'text-cyan-300'
                        : 'text-slate-400'
                  }`}
                >
                  {messageLength} / {CONTACT_LIMITS.messageMax} chars
                </span>
              </div>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                maxLength={CONTACT_LIMITS.messageMax}
                disabled={isSubmitting}
                value={values.message}
                onChange={handleChange}
                onFocus={() => setFocusedField('message')}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message
                    ? 'contact-message-error'
                    : 'contact-message-hint'
                }
                placeholder="Share details about the opportunity, project goals, timeline, or how we can work together..."
                className={`mt-2 w-full scroll-mb-28 resize-y rounded-xl border px-4 py-3 text-base text-white placeholder:text-slate-500 transition-all duration-200 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm ${getFieldContainerClasses(
                  'message'
                )}`}
              />
              {errors.message ? (
                <p
                  id="contact-message-error"
                  className="mt-1.5 text-xs text-rose-300"
                >
                  {errors.message}
                </p>
              ) : (
                <p
                  id="contact-message-hint"
                  className="mt-1.5 text-[11px] text-slate-500"
                >
                  Minimum {CONTACT_LIMITS.messageMin} characters. Plain text is
                  sanitized before delivery.
                </p>
              )}
            </div>

            {/* Error or Unconfigured Status Banner */}
            <AnimatePresence>
              {(status.type === 'error' || status.type === 'unconfigured') && (
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                  role="alert"
                  aria-live="assertive"
                  className={`mt-5 rounded-2xl border p-4 text-xs leading-relaxed sm:text-sm ${
                    status.type === 'unconfigured'
                      ? 'border-amber-400/35 bg-amber-500/10 text-amber-100'
                      : 'border-rose-400/35 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {status.type === 'unconfigured' ? (
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                    )}
                    <div className="space-y-2.5">
                      <div>
                        <p className="font-semibold text-white">
                          {status.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed opacity-95">
                          {status.message}
                        </p>
                      </div>

                      {status.mailtoHref && (
                        <div className="flex flex-wrap items-center gap-2.5">
                          <a
                            href={status.mailtoHref}
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-400/15 px-3 py-1.5 font-mono text-[11px] font-medium text-cyan-100 transition-colors hover:bg-cyan-400/25"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>Open Pre-filled Email Draft</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                          <button
                            type="submit"
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/[0.15] bg-white/[0.06] px-3 py-1.5 font-mono text-[11px] font-medium text-slate-200 transition-colors hover:bg-white/[0.12]"
                          >
                            <RotateCcw className="h-3 w-3" />
                            <span>Retry</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit Bar */}
            <div className="mt-6 flex flex-col gap-4 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-relaxed text-slate-400">
                Secured dispatch with input validation and delivery protection.
              </p>

              <button
                type="submit"
                disabled={isSubmitting}
                className="relative inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 px-6 py-3 text-sm font-semibold tracking-wider text-white uppercase shadow-[0_12px_30px_-8px_rgba(34,211,238,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-8px_rgba(34,211,238,0.68)] disabled:cursor-not-allowed disabled:opacity-65 disabled:hover:translate-y-0 sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.form>
  )
}
