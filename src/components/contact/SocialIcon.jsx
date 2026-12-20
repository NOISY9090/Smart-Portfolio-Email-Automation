import { Mail } from 'lucide-react'

function GithubSvg({ className }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

function LinkedinSvg({ className }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function InstagramSvg({ className }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function GmailSvg({ className }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        fill="#4285F4"
        d="M22.5 19.25V8.65l-3.75 2.8v8.8h2.5c.69 0 1.25-.56 1.25-1.25v.25Z"
      />
      <path
        fill="#34A853"
        d="M1.5 19.25V8.65l3.75 2.8v8.8h-2.5c-.69 0-1.25-.56-1.25-1.25v.25Z"
      />
      <path
        fill="#FBBC05"
        d="M18.75 11.45 22.5 8.65v-.9c0-1.56-1.78-2.45-3.03-1.52l-.72.54v4.68Z"
      />
      <path
        fill="#EA4335"
        d="M5.25 11.45V6.77L12 11.83l6.75-5.06v4.68L12 16.51l-6.75-5.06Z"
      />
      <path
        fill="#C5221F"
        d="M1.5 7.75v.9l3.75 2.8V6.77l-.72-.54C3.28 5.3 1.5 6.19 1.5 7.75Z"
      />
    </svg>
  )
}

export default function SocialIcon({ id, className = 'h-4 w-4' }) {
  if (id === 'github') return <GithubSvg className={className} />
  if (id === 'linkedin') return <LinkedinSvg className={className} />
  if (id === 'instagram') return <InstagramSvg className={className} />
  if (id === 'gmail') return <GmailSvg className={className} />
  return <Mail className={className} />
}
