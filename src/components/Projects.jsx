import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/portfolioData';
import ProjectVisual from './ProjectVisual';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="section-eyebrow mb-3 text-electric-400">
              // Featured Projects
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Dashboards designed for{' '}
              <span className="text-gradient">clarity &amp; decisions.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-400">
            Hands-on analytics projects spanning Power BI, Tableau, SQL, Excel,
            Power Query, and DAX. Click any project to inspect the full case
            study.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="space-y-8">
          {projects.map((project, index) => {
            const reverseLayout = index % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="glass-panel glass-card-hover group overflow-hidden rounded-[2rem] border border-slate-700/50"
              >
                <div className="grid items-stretch lg:grid-cols-12">
                  {/* Visual preview panel */}
                  <div
                    className={`relative lg:col-span-6 ${
                      reverseLayout ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="block h-full w-full text-left focus:outline-none"
                      aria-label={`Open details for ${project.title}`}
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden lg:h-full lg:min-h-[340px]">
                        <ProjectVisual
                          type={project.previewType}
                          screenshotUrl={project.screenshotUrl}
                          title={project.title}
                        />
                      </div>
                    </button>

                    {/* Real screenshot count OR conceptual layout badge */}
                    {project.isRealScreenshot && project.gallery?.length > 0 ? (
                      <span className="pointer-events-none absolute bottom-3 left-3 rounded-full border border-emerald-400/40 bg-navy-950/85 px-2.5 py-1 font-mono text-[10px] text-emerald-300 backdrop-blur-md">
                        Actual Dashboard · {project.gallery.length} Views
                      </span>
                    ) : (
                      <span className="pointer-events-none absolute bottom-3 left-3 rounded-full border border-electric-400/35 bg-navy-950/85 px-2.5 py-1 font-mono text-[10px] text-electric-200 backdrop-blur-md">
                        Conceptual Layout · {project.gallery?.length || 1} {project.gallery?.length > 1 ? 'Pages' : 'View'}
                      </span>
                    )}
                  </div>

                  {/* Content panel */}
                  <div
                    className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-9 ${
                      reverseLayout ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-mono text-xs font-medium tracking-widest text-violetglow-400">
                          PROJECT {project.number}
                        </span>
                        <span className="rounded-full border border-slate-700/60 bg-navy-950/60 px-3 py-1 font-mono text-[11px] text-slate-300">
                          {project.category}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold text-white transition-colors group-hover:text-electric-300 sm:text-[1.65rem]">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                        {project.overview}
                      </p>

                      {/* Key highlights */}
                      <ul className="mt-5 space-y-2">
                        {project.keyFeatures.slice(0, 3).map((feature, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-[13px] leading-relaxed text-slate-400 sm:text-sm"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric-400/85" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech tags */}
                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-electric-400/20 bg-electric-500/10 px-2.5 py-1 font-mono text-[11px] text-electric-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-700/45 pt-5">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white sm:text-sm"
                      >
                        Case Study Details
                        <ArrowUpRight className="h-4 w-4" />
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium text-slate-100 sm:text-sm"
                      >
                        <Github className="h-4 w-4 text-slate-300" />
                        {project.isRepoVerified ? 'GitHub Repo' : 'GitHub Profile'}
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/60 px-4 py-2.5 text-xs font-medium text-slate-300 transition hover:border-electric-400/45 hover:text-white sm:text-sm"
                        >
                          <ExternalLink className="h-3.5 w-3.5 text-electric-400" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Interactive Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
