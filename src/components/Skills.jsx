import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  Code2,
  Layers,
  PieChart,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

const iconMap = {
  BarChart3,
  Layers,
  PieChart,
  Code2,
  Sparkles,
};

const accentStyles = {
  electric: {
    iconWrap:
      'border-electric-400/25 bg-electric-500/15 text-electric-300',
    badge: 'group-hover:border-electric-400/45',
  },
  violet: {
    iconWrap:
      'border-violetglow-400/25 bg-violetglow-500/15 text-violetglow-400',
    badge: 'group-hover:border-violetglow-400/45',
  },
  cyan: {
    iconWrap: 'border-sky-400/25 bg-sky-500/15 text-sky-300',
    badge: 'group-hover:border-sky-400/45',
  },
  indigo: {
    iconWrap: 'border-indigo-400/25 bg-indigo-500/15 text-indigo-300',
    badge: 'group-hover:border-indigo-400/45',
  },
  mixed: {
    iconWrap:
      'border-violetglow-400/25 bg-gradient-to-br from-electric-500/15 to-violetglow-500/15 text-electric-200',
    badge: 'group-hover:border-electric-400/40',
  },
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  const filterOptions = [
    { id: 'all', label: 'All Skills' },
    ...skillCategories.map((cat) => ({ id: cat.id, label: cat.title })),
  ];

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="section-eyebrow mb-3 text-electric-400">
              // Technical Skills
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Tools &amp; capabilities built for{' '}
              <span className="text-gradient">data-driven work.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-400">
            Interactive overview of analytical platforms, modeling tools,
            visualization capabilities, and collaborative strengths.
          </p>
        </motion.div>

        {/* Interactive category filter pills */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          {filterOptions.map((option) => {
            const active = selectedCategory === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(option.id)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-[13px] ${
                  active
                    ? 'text-white'
                    : 'border border-slate-700/55 bg-navy-900/55 text-slate-300 hover:border-electric-400/40 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skillFilterActive"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-electric-400/45 bg-gradient-to-r from-electric-500/25 to-violetglow-500/25 shadow-sm"
                  />
                )}
                {option.label}
              </button>
            );
          })}
        </div>

        {/* Category cards grid */}
        <motion.div
          layout
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const Icon = iconMap[category.icon] || BarChart3;
              const style = accentStyles[category.accent] || accentStyles.electric;
              const isWide =
                selectedCategory === 'all' &&
                (category.id === 'analytics' || category.id === 'soft');

              return (
                <motion.article
                  layout
                  key={category.id}
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className={`glass-panel glass-card-hover group flex flex-col rounded-3xl p-6 sm:p-7 ${
                    selectedCategory !== 'all'
                      ? 'md:col-span-2 lg:col-span-3'
                      : isWide
                      ? 'lg:col-span-2'
                      : 'lg:col-span-1'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-[13px]">
                        {category.subtitle}
                      </p>
                    </div>
                    <span
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${style.iconWrap}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className={`inline-flex items-center gap-2 rounded-xl border border-slate-700/60 bg-navy-950/65 px-3.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-850/90 ${style.badge}`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-electric-400/80" />
                        <span className="text-sm font-medium text-slate-100">
                          {skill.name}
                        </span>
                        <span className="hidden rounded-md bg-slate-800/80 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 sm:inline">
                          {skill.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
