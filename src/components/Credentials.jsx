import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Calendar,
  ExternalLink,
  Eye,
  FileCheck2,
  ShieldCheck,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { achievements, activities, certifications } from '../data/portfolioData';

export default function Credentials() {
  const [previewCert, setPreviewCert] = useState(null);

  useEffect(() => {
    if (!previewCert) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [previewCert]);

  return (
    <section id="credentials" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12 max-w-2xl"
        >
          <p className="section-eyebrow mb-3 text-electric-400">
            // Certifications, Achievements &amp; Activities
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Recognition &amp;{' '}
            <span className="text-gradient">continuous growth.</span>
          </h2>
        </motion.div>

        {/* Top row: Certification Preview + Achievement Spotlight */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Certification card */}
          {certifications.map((cert) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="glass-panel glass-card-hover flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-electric-400/25 bg-electric-500/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-electric-300">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Certification
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <Calendar className="h-3.5 w-3.5 text-violetglow-400" />
                    {cert.date}
                  </span>
                </div>

                {/* Tasteful certificate preview thumbnail */}
                <button
                  type="button"
                  onClick={() => setPreviewCert(cert)}
                  className="group relative mt-5 block w-full overflow-hidden rounded-2xl border border-slate-600/40 bg-gradient-to-br from-[#0A1328] via-[#0F1733] to-[#170F2E] p-5 text-left transition hover:border-electric-400/50 sm:p-6"
                  aria-label={`Preview ${cert.title} certificate`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-electric-500/20 blur-2xl"
                  />
                  <div className="relative flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-electric-300/90">
                        Certificate Record
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-white sm:text-2xl">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-violetglow-400">
                        {cert.issuer} · {cert.date}
                      </p>
                    </div>
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-electric-400/30 bg-navy-950/75 text-electric-300 transition-transform duration-300 group-hover:scale-105">
                      <FileCheck2 className="h-6 w-6" />
                    </span>
                  </div>
                </button>

                <p className="mt-5 text-sm leading-relaxed text-slate-300">
                  {cert.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-700/45 pt-5">
                <button
                  type="button"
                  onClick={() => setPreviewCert(cert)}
                  className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white sm:text-sm"
                >
                  <Eye className="h-4 w-4" />
                  Open Certificate
                </button>
                {cert.fileUrl && (
                  <a
                    href={cert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium text-slate-100 sm:text-sm"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-electric-400" />
                    View Original File
                  </a>
                )}
              </div>
            </motion.article>
          ))}

          {/* Achievement spotlight */}
          {achievements.map((item) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="glass-panel glass-card-hover relative flex flex-col justify-between overflow-hidden rounded-3xl border border-amber-300/20 p-6 sm:p-8 lg:col-span-5"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-amber-400/10 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-violetglow-500/15 blur-3xl"
              />

              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-400/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-amber-200">
                  <Trophy className="h-3.5 w-3.5" />
                  Academic Achievement
                </span>

                <div className="mt-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-300/30 bg-gradient-to-br from-amber-400/20 to-violetglow-500/20 text-amber-200 shadow-sm">
                  <Award className="h-7 w-7" />
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold leading-snug text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-electric-300">
                  {item.institution}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>

              <div className="relative mt-6 border-t border-slate-700/45 pt-4 font-mono text-xs text-slate-400">
                {item.period}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Extra-Curricular Activities */}
        <div className="mt-10">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-violetglow-400">
            Extra-Curricular Activities
          </p>
          <div className="grid gap-5 md:grid-cols-2">
            {activities.map((activity, idx) => (
              <motion.article
                key={activity.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-panel glass-card-hover flex items-start gap-4 rounded-2xl p-6"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violetglow-400/25 bg-violetglow-500/15 text-violetglow-400">
                  <Users className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-white">
                      {activity.title}
                    </h3>
                    <span className="rounded-full border border-slate-700/60 bg-navy-950/70 px-2.5 py-0.5 font-mono text-[11px] text-electric-300">
                      {activity.year}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-violetglow-400">
                    {activity.role}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {activity.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-950/85 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-600/40 bg-navy-900/95 shadow-glow"
            >
              <div className="flex items-center justify-between border-b border-slate-700/50 px-6 py-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-electric-400">
                    Certificate Preview
                  </p>
                  <h3
                    id="cert-modal-title"
                    className="font-display text-lg font-bold text-white"
                  >
                    {previewCert.title} — {previewCert.issuer}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700/60 bg-navy-950/80 text-slate-300 transition hover:border-electric-400/50 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                {previewCert.fileUrl ? (
                  previewCert.fileType === 'pdf' ? (
                    <iframe
                      src={previewCert.fileUrl}
                      title={`${previewCert.title} certificate`}
                      className="h-[420px] w-full rounded-2xl border border-slate-700/50 bg-navy-950"
                    />
                  ) : (
                    <img
                      src={previewCert.fileUrl}
                      alt={`${previewCert.title} certificate`}
                      className="max-h-[440px] w-full rounded-2xl border border-slate-700/50 object-contain"
                    />
                  )
                ) : (
                  <div className="relative overflow-hidden rounded-2xl border border-dashed border-electric-400/35 bg-gradient-to-br from-navy-950 via-navy-900 to-[#140E2A] p-8 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-electric-400/30 bg-electric-500/15 text-electric-300">
                      <FileCheck2 className="h-8 w-8" />
                    </div>
                    <h4 className="mt-5 font-display text-2xl font-bold text-white">
                      {previewCert.title}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-electric-300">
                      {previewCert.issuer} · {previewCert.date}
                    </p>
                    <p className="mx-auto mt-4 max-w-md text-xs leading-relaxed text-slate-400">
                      The verified credential details are listed above. To display
                      the scanned PDF or image directly inside this preview, place
                      the certificate file in{' '}
                      <code className="rounded bg-slate-800/80 px-1.5 py-0.5 text-slate-200">
                        public/certificates/
                      </code>{' '}
                      and update <code className="text-slate-200">fileUrl</code> in{' '}
                      <code className="text-slate-200">src/data/portfolioData.js</code>.
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-slate-700/50 bg-navy-950/70 px-6 py-4">
                {previewCert.fileUrl && (
                  <a
                    href={previewCert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open in New Tab
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  className="btn-secondary rounded-full px-5 py-2 text-xs font-medium text-slate-200"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
