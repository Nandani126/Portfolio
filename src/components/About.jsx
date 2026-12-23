import React from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, GraduationCap, LineChart } from 'lucide-react';
import { about } from '../data/portfolioData';

const highlightIcons = [GraduationCap, Award, Briefcase, LineChart];

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-12 max-w-2xl"
        >
          <p className="section-eyebrow mb-3 text-electric-400">// About Me</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Curiosity backed by{' '}
            <span className="text-gradient">structured analytics.</span>
          </h2>
        </motion.div>

        {/* Main grid */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Narrative panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="glass-panel rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <p className="font-display text-lg font-medium leading-relaxed text-slate-100 sm:text-xl">
              {about.lead}
            </p>
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate-300 sm:text-base">
              {about.paragraphs.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>
          </motion.div>

          {/* Highlight stat cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {about.highlights.map((item, index) => {
              const Icon = highlightIcons[index];
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="glass-panel glass-card-hover group rounded-2xl p-5"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-electric-400/20 bg-gradient-to-br from-electric-500/15 to-violetglow-500/15 text-electric-300 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-white">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {item.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 3-Step analytical approach */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {about.workflowPillars.map((pillar, index) => (
            <motion.div
              key={pillar.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.08 }}
              className="glass-panel glass-card-hover rounded-2xl p-6"
            >
              <span className="font-mono text-xs font-medium text-violetglow-400">
                STEP {pillar.step}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-white">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
