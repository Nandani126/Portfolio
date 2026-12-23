import React from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { education } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-12 max-w-2xl"
        >
          <p className="section-eyebrow mb-3 text-electric-400">// Education</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Academic foundation in{' '}
            <span className="text-gradient">computer applications.</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {education.map((edu, index) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="glass-panel glass-card-hover relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-8"
            >
              {/* Subtle top gradient bar */}
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-[2px] ${
                  index === 0
                    ? 'bg-gradient-to-r from-electric-400 via-blue-500 to-violetglow-500'
                    : 'bg-gradient-to-r from-violetglow-400 via-indigo-400 to-electric-400'
                }`}
              />

              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-electric-400/25 bg-electric-500/15 text-electric-300">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium ${
                      edu.status === 'Pursuing'
                        ? 'border border-emerald-400/30 bg-emerald-500/10 text-emerald-300'
                        : 'border border-violetglow-400/30 bg-violetglow-500/10 text-violetglow-400'
                    }`}
                  >
                    {edu.status}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-white sm:text-2xl">
                  {edu.shortDegree}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-300">
                  {edu.degree}
                </p>

                <div className="mt-4 space-y-2 text-sm text-slate-400">
                  <p className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-electric-400" />
                    <span>{edu.institution}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 shrink-0 text-violetglow-400" />
                    <span>{edu.duration}</span>
                  </p>
                </div>
              </div>

              {/* Score highlight box */}
              <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-slate-700/50 bg-navy-950/65 px-4 py-3.5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    {edu.scoreLabel}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">{edu.scoreNote}</p>
                </div>
                <div className="flex items-center gap-2">
                  {edu.id === 'bca' && (
                    <Award className="h-4 w-4 text-amber-300" aria-hidden="true" />
                  )}
                  <span className="font-display text-2xl font-bold text-gradient">
                    {edu.scoreValue}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
