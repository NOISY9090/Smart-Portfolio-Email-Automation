import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  Hash,
  ShieldCheck,
  X,
} from 'lucide-react'

export default function CertificateModal({ certificate, onClose }) {
  useEffect(() => {
    if (!certificate) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [certificate, onClose])

  const encodedPdfUrl = certificate ? encodeURI(certificate.pdfPath) : ''

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[92svh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/[0.12] bg-[#080d1a]/95 shadow-[0_32px_90px_-16px_rgba(0,0,0,0.95)] backdrop-blur-2xl"
          >
            {/* Top Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] p-5 sm:p-6">
              <div className="min-w-0 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-emerald-300 uppercase">
                    <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                    {certificate.status}
                  </span>
                  <span className="font-mono text-xs font-medium tracking-wider text-cyan-300 uppercase">
                    {certificate.issuer}
                  </span>
                </div>

                <h3
                  id="certificate-modal-title"
                  className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl"
                >
                  {certificate.title}
                </h3>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-cyan-300" />
                    <span>
                      {certificate.dateLabel}: {certificate.dateValue}
                    </span>
                  </span>

                  {certificate.secondaryLabel && certificate.secondaryValue && (
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
                      <span>
                        {certificate.secondaryLabel}: {certificate.secondaryValue}
                      </span>
                    </span>
                  )}

                  {certificate.certificateId && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-300">
                      <Hash className="h-3.5 w-3.5 text-violet-300" />
                      <span className="break-all">
                        ID: {certificate.certificateId}
                      </span>
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate viewer"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.14] bg-[#04060b]/80 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Embedded Original PDF Viewer */}
            <div className="flex-1 overflow-y-auto bg-[#040711]/90 p-3 sm:p-5">
              <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#090f20]">
                <iframe
                  src={`${encodedPdfUrl}#view=FitH`}
                  title={`${certificate.title} original PDF viewer`}
                  className="h-[52svh] w-full border-0 sm:h-[60svh]"
                />
              </div>

              <p className="mt-3 text-center text-xs text-slate-400">
                Viewing original certificate PDF. On mobile browsers that open
                PDFs externally, use{' '}
                <a
                  href={encodedPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-300 underline underline-offset-2 hover:text-cyan-200"
                >
                  Open PDF
                </a>{' '}
                or{' '}
                <a
                  href={encodedPdfUrl}
                  download={certificate.fileName}
                  className="text-cyan-300 underline underline-offset-2 hover:text-cyan-200"
                >
                  Download Original PDF
                </a>
                .
              </p>
            </div>

            {/* Footer Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#070b17] px-5 py-4 sm:px-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={encodedPdfUrl}
                  download={certificate.fileName}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-sky-500 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_8px_24px_-6px_rgba(34,211,238,0.5)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Original PDF</span>
                </a>

                <a
                  href={encodedPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2.5 text-xs font-semibold text-cyan-200 transition-colors hover:border-cyan-300/60 hover:bg-cyan-400/20 hover:text-white"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Open in New Tab</span>
                </a>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-white/[0.25] hover:text-white"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
