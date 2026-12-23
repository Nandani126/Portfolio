import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Info,
  Layers,
  X,
} from 'lucide-react';
import ProjectVisual from './ProjectVisual';

export default function ProjectModal({ project, onClose }) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setActiveSlide(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (project.gallery?.length > 1) {
        if (e.key === 'ArrowRight') {
          setActiveSlide((prev) => (prev + 1) % project.gallery.length);
        }
        if (e.key === 'ArrowLeft') {
          setActiveSlide(
            (prev) => (prev - 1 + project.gallery.length) % project.gallery.length
          );
        }
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  const gallery = project?.gallery || [];
  const hasGallery = gallery.length > 0;
  const currentImage = hasGallery ? gallery[activeSlide] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-950/85 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-600/40 bg-navy-900/95 shadow-glow"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-700/50 px-6 py-5 sm:px-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-electric-400">
                  Project {project.number} · {project.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-xl font-bold text-white sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-700/60 bg-navy-950/80 text-slate-300 transition hover:border-electric-400/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-6 py-6 sm:px-8">
              {/* Preview or interactive gallery */}
              <div className="overflow-hidden rounded-2xl border border-slate-700/50 bg-navy-950">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  {hasGallery ? (
                    <>
                      <img
                        src={currentImage.src}
                        alt={`${project.title} — ${currentImage.label}`}
                        className={`h-full w-full object-contain ${
                          project.isRealScreenshot ? 'bg-slate-100/95' : 'bg-navy-950'
                        }`}
                      />
                      {gallery.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setActiveSlide(
                                (prev) => (prev - 1 + gallery.length) % gallery.length
                              )
                            }
                            aria-label="Previous dashboard screenshot"
                            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-slate-600/70 bg-navy-950/80 p-2 text-white backdrop-blur-md transition hover:border-electric-400 hover:bg-navy-900"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setActiveSlide((prev) => (prev + 1) % gallery.length)
                            }
                            aria-label="Next dashboard screenshot"
                            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-slate-600/70 bg-navy-950/80 p-2 text-white backdrop-blur-md transition hover:border-electric-400 hover:bg-navy-900"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </>
                  ) : (
                    <ProjectVisual
                      type={project.previewType}
                      screenshotUrl={project.screenshotUrl}
                      title={project.title}
                    />
                  )}
                </div>

                {/* Gallery selector pills OR layout disclaimer */}
                {hasGallery ? (
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-700/45 bg-navy-950/90 px-3.5 py-2.5">
                    <div className="flex flex-wrap gap-1.5">
                      {gallery.map((img, i) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => setActiveSlide(i)}
                          className={`rounded-full px-2.5 py-1 font-mono text-[10px] transition ${
                            activeSlide === i
                              ? 'border border-electric-400/50 bg-electric-500/20 text-electric-200'
                              : 'border border-slate-700/60 bg-navy-900/70 text-slate-400 hover:text-white'
                          }`}
                        >
                          {img.label}
                        </button>
                      ))}
                    </div>
                    <span className="font-mono text-[10px] text-slate-400">
                      {activeSlide + 1} / {gallery.length}
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 border-t border-slate-700/45 bg-navy-950/80 px-4 py-2 text-[11px] text-slate-400">
                    <Info className="h-3.5 w-3.5 shrink-0 text-electric-400" />
                    <span>
                      Dashboard layout preview built from verified sheet titles inside the GitHub repository file.
                    </span>
                  </div>
                )}
              </div>

              {/* Overview & Problem Statement */}
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-700/45 bg-navy-950/55 p-5">
                  <h4 className="font-display text-sm font-semibold uppercase tracking-wide text-electric-300">
                    Overview
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {project.overview}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-700/45 bg-navy-950/55 p-5">
                  <h4 className="font-display text-sm font-semibold uppercase tracking-wide text-violetglow-400">
                    Problem Statement
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {project.problemStatement}
                  </p>
                </div>
              </div>

              {/* Key Features */}
              <div className="mt-6">
                <h4 className="font-display text-sm font-semibold uppercase tracking-wide text-slate-200">
                  Key Features &amp; Work Done
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.keyFeatures.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric-400" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tools & Tech */}
              <div className="mt-6">
                <h4 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wide text-slate-200">
                  <Layers className="h-4 w-4 text-violetglow-400" />
                  Tools &amp; Technologies
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-electric-400/25 bg-electric-500/10 px-3 py-1 font-mono text-xs text-electric-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-700/50 bg-navy-950/75 px-6 py-4 sm:px-8">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white sm:text-sm"
                >
                  <Github className="h-4 w-4" />
                  {project.isRepoVerified ? 'View GitHub Repo' : 'View GitHub Profile'}
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-slate-100 sm:text-sm"
                  >
                    <ExternalLink className="h-4 w-4 text-electric-400" />
                    Live Demo
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-medium text-slate-400 transition hover:text-white sm:text-sm"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
