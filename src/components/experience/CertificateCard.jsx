import { motion } from 'framer-motion'
import {
  Award,
  Calendar,
  CheckCircle2,
  Download,
  Eye,
  FileText,
  Hash,
  ShieldCheck,
} from 'lucide-react'

export default function CertificateCard({ certificate, index, onPreview }) {
  const encodedPdfUrl = encodeURI(certificate.pdfPath)

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.52,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -5 }}
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.1] bg-[#080d1a]/80 shadow-[0_24px_75px_-24px_rgba(0,0,0,0.85)] backdrop-blur-2xl transition-colors duration-300 hover:border-cyan-400/45 hover:shadow-[0_26px_80px_-24px_rgba(34,211,238,0.28)]"
    >
      {/* Top gradient glow border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent opacity-40 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div>
        {/* Original PDF Thumbnail / Live Preview Frame */}
        <div
          onClick={() => onPreview(certificate)}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              onPreview(certificate)
            }
          }}
          aria-label={`Preview ${certificate.title} PDF`}
          className="relative h-56 w-full cursor-pointer overflow-hidden border-b border-white/[0.08] bg-gradient-to-br from-[#071329] via-[#0a1024] to-[#130b29]"
        >
          {/* Fallback / Mobile Original PDF Preview Tile */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-36 w-36 rounded-full bg-cyan-500/15 blur-3xl"
            />
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/35 bg-gradient-to-br from-blue-500/20 via-cyan-400/15 to-violet-500/20 text-cyan-200 shadow-[0_0_28px_-8px_rgba(34,211,238,0.55)]">
              <FileText className="h-6 w-6" />
            </div>
            <p className="relative mt-3 font-mono text-[11px] font-medium tracking-wider text-cyan-200">
              {certificate.fileName}
            </p>
            <p className="relative mt-1 font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase">
              Original Certificate PDF
            </p>
          </div>

          {/* Embedded Original PDF Page Preview (desktop/tablet) */}
          <iframe
            src={`${encodedPdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
            title={`${certificate.title} PDF preview`}
            loading="lazy"
            tabIndex={-1}
            className="pointer-events-none relative z-10 hidden h-full w-full border-0 bg-white/[0.02] sm:block"
          />

          {/* Subtle dark glass overlay & corner badges */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#080d1a] via-transparent to-[#080d1a]/50 opacity-80 transition-opacity duration-300 group-hover:opacity-60"
          />

          {/* Top status & PDF pill */}
          <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-[#050b16]/85 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-emerald-300 uppercase backdrop-blur-md">
              <CheckCircle2 className="h-3 w-3 text-emerald-400" />
              {certificate.status}
            </span>

            <span className="rounded-md border border-white/[0.12] bg-[#050b16]/85 px-2 py-0.5 font-mono text-[10px] tracking-wider text-cyan-200 uppercase backdrop-blur-md">
              PDF
            </span>
          </div>
        </div>

        {/* Certificate Details */}
        <div className="p-6">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
              <Award className="h-3.5 w-3.5" />
            </span>
            <p className="font-mono text-xs font-medium tracking-wider text-cyan-300 uppercase">
              {certificate.issuer}
            </p>
          </div>

          <h4 className="mt-3 font-display text-lg font-bold tracking-tight text-white transition-colors group-hover:text-cyan-200 sm:text-xl">
            {certificate.title}
          </h4>

          {/* Metadata List */}
          <dl className="mt-4 space-y-2.5 border-t border-white/[0.08] pt-4">
            <div className="flex items-start gap-2.5">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
              <div>
                <dt className="font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                  {certificate.dateLabel}
                </dt>
                <dd className="mt-0.5 text-xs font-medium text-slate-200 sm:text-sm">
                  {certificate.dateValue}
                </dd>
              </div>
            </div>

            {certificate.secondaryLabel && certificate.secondaryValue && (
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                <div>
                  <dt className="font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                    {certificate.secondaryLabel}
                  </dt>
                  <dd className="mt-0.5 text-xs font-medium text-slate-200 sm:text-sm">
                    {certificate.secondaryValue}
                  </dd>
                </div>
              </div>
            )}

            {certificate.certificateId && (
              <div className="flex items-start gap-2.5">
                <Hash className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" />
                <div className="min-w-0">
                  <dt className="font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                    Certificate ID
                  </dt>
                  <dd className="mt-0.5 break-all font-mono text-[11px] text-slate-300">
                    {certificate.certificateId}
                  </dd>
                </div>
              </div>
            )}
          </dl>
        </div>
      </div>

      {/* Card Actions */}
      <div className="flex items-center gap-2.5 border-t border-white/[0.08] px-6 py-4">
        <button
          type="button"
          onClick={() => onPreview(certificate)}
          className="relative inline-flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 via-sky-500 to-violet-600 px-4 py-2.5 font-display text-xs font-bold tracking-[0.1em] text-white uppercase shadow-[0_10px_28px_-6px_rgba(34,211,238,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-6px_rgba(34,211,238,0.75)]"
        >
          <Eye className="h-3.5 w-3.5 shrink-0" />
          <span>VIEW CERTIFICATE</span>
        </button>

        <a
          href={encodedPdfUrl}
          download={certificate.fileName}
          aria-label={`Download ${certificate.title} PDF`}
          title={`Download ${certificate.fileName}`}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.12] bg-white/[0.04] text-slate-200 transition-colors hover:border-cyan-400/50 hover:bg-cyan-400/15 hover:text-white"
        >
          <Download className="h-4 w-4" />
        </a>
      </div>
    </motion.article>
  )
}
