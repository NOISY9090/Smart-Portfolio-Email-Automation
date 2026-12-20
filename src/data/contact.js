export const CONTACT_SECTION_HEADER = {
  eyebrow: '06 // CONTACT',
  titleLead: "LET'S BUILD",
  titleAccent: 'SOMETHING TOGETHER.',
  subtitle:
    'Have an opportunity, project idea, or just want to connect? Send me a message.',
}

export const CONTACT_REASONS = [
  'Internship Opportunity',
  'Job Opportunity',
  'Project Collaboration',
  'Freelance Enquiry',
  'Technical Discussion',
  'General Enquiry',
]

const env = import.meta.env || {}

const cleanEnv = (value) => {
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  return trimmed.length > 0 ? trimmed : null
}

/**
 * Contact & social configuration.
 * Values are read from Vite public environment variables (see `.env.example`).
 * Private email delivery secrets (e.g. RESEND_API_KEY) must ONLY be set in
 * server-side environment variables for `api/contact.js`, never with VITE_*.
 */
export const CONTACT_CONFIG = {
  apiEndpoint: cleanEnv(env.VITE_CONTACT_API_ENDPOINT) || '/api/contact',
  emailjsServiceId: cleanEnv(env.VITE_EMAILJS_SERVICE_ID),
  emailjsTemplateId: cleanEnv(env.VITE_EMAILJS_TEMPLATE_ID),
  emailjsAutoReplyTemplateId: cleanEnv(env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID),
  emailjsPublicKey: cleanEnv(env.VITE_EMAILJS_PUBLIC_KEY),
  formspreeEndpoint: cleanEnv(env.VITE_FORMSPREE_ENDPOINT),
  email:
    cleanEnv(env.VITE_CONTACT_EMAIL) ||
    'navaneethmohan2008@gmail.com',
  resumeUrl: cleanEnv(env.VITE_RESUME_URL) || '/resume.pdf',
}

export const SOCIAL_LINKS = [
  {
    id: 'gmail',
    label: 'Gmail',
    description: 'Direct email inquiry',
    handle: CONTACT_CONFIG.email,
    href: `mailto:${CONTACT_CONFIG.email}`,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    description: 'Professional network',
    handle: 'Connect & Opportunities',
    href:
      cleanEnv(env.VITE_LINKEDIN_URL) ||
      'https://www.linkedin.com/in/navaneeth-mohan-3046b6417/',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    description: 'Social updates',
    handle: 'Direct profile',
    href:
      cleanEnv(env.VITE_INSTAGRAM_URL) ||
      'https://www.instagram.com/urfavv.nav/',
  },
  {
    id: 'github',
    label: 'GitHub',
    description: 'Code & repositories',
    handle: 'Source & Projects',
    href: cleanEnv(env.VITE_GITHUB_URL),
  },
]
