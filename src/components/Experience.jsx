import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { experience } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-12 max-w-2xl"
        >
          <p className="section-eyebrow mb-3 text-electric-400">
            // Work Experience
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Hands-on engineering &amp;{' '}
            <span className="text-gradient">database foundations.</span>
          </h2>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10">
          {/* Glowing vertical rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-3 left-2 top-3 w-px bg-gradient-to-b from-electric-400/70 via-violetglow-500/50 to-transparent sm:left-3.5"
          />

          <div className="space-y-8">
            {experience.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Timeline dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-7 flex h-4 w-4 items-center justify-center rounded-full border border-electric-300/70 bg-navy-950 shadow-glow sm:-left-[33px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-electric-400" />
                </span>

                <article className="glass-panel glass-card-hover rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-electric-400/25 bg-gradient-to-br from-electric-500/20 to-violetglow-500/15 text-electric-300">
                        <Briefcase className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-mono text-xs uppercase tracking-wider text-violetglow-400">
                          {item.type}
                        </p>
                        <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                          {item.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-electric-300 sm:text-base">
                          {item.company}
                        </p>
                      </div>
                    </div>

                    <div className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-700/60 bg-navy-950/70 px-4 py-1.5 text-xs font-medium text-slate-200">
                      <Calendar className="h-3.5 w-3.5 text-electric-400" />
                      <span>{item.duration}</span>
                      <span className="text-slate-500">·</span>
                      <span className="text-electric-300">{item.length}</span>
                    </div>
                  </div>

                  <ul className="mt-6 grid gap-3 border-t border-slate-700/45 pt-6 sm:grid-cols-1">
                    {item.responsibilities.map((resp, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric-400" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-violetglow-400/20 bg-violetglow-500/10 px-3 py-1 font-mono text-[11px] text-violetglow-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
