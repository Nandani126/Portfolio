import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Database,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  TrendingUp,
} from 'lucide-react';
import { profile } from '../data/portfolioData';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-32"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Editorial copy & CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-xs font-medium tracking-wide text-emerald-300">
                {profile.availabilityLabel}
              </span>
              <span className="hidden h-3 w-px bg-emerald-400/30 sm:inline-block" />
              <span className="hidden items-center gap-1 text-xs text-slate-300 sm:inline-flex">
                <MapPin className="h-3 w-3 text-slate-400" />
                Jaipur, India
              </span>
            </motion.div>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.08}
              className="mb-3 font-mono text-sm font-medium tracking-wide text-electric-300 sm:text-[15px]"
            >
              {profile.heroGreeting}
            </motion.p>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.14}
              className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]"
            >
              Turning Data Into{' '}
              <span className="text-gradient">Meaningful Insights.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.22}
              className="mt-5 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 font-display text-sm font-medium text-slate-200 sm:text-base"
            >
              <span>Data Analyst</span>
              <span className="text-electric-400">|</span>
              <span>Power BI</span>
              <span className="text-violetglow-400">|</span>
              <span>SQL</span>
              <span className="text-electric-400">|</span>
              <span>Python</span>
              <span className="text-violetglow-400">|</span>
              <span>Tableau</span>
            </motion.p>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.28}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-[17px]"
            >
              {profile.heroDescription}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.34}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
              >
                View Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                className="btn-secondary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-slate-100"
              >
                <Download className="h-4 w-4 text-electric-400" />
                Download Resume
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700/60 px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-violetglow-400/50 hover:bg-violetglow-500/10 hover:text-white"
              >
                <Mail className="h-4 w-4 text-violetglow-400" />
                Contact Me
              </a>
            </motion.div>

            {/* Quick social links */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.42}
              className="mt-8 flex items-center gap-5 text-sm text-slate-400"
            >
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-electric-300"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <span className="h-3.5 w-px bg-slate-700" aria-hidden="true" />
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-violetglow-400"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <span className="h-3.5 w-px bg-slate-700" aria-hidden="true" />
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 transition hover:text-slate-100"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
            </motion.div>
          </div>

          {/* Right column: Portrait frame + subtle floating data visualization accents */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto flex w-full max-w-[400px] items-center justify-center lg:col-span-5 lg:max-w-none"
          >
            {/* Outer ambient ring */}
            <div
              className="absolute h-[320px] w-[320px] rounded-full bg-gradient-to-tr from-electric-500/20 via-transparent to-violetglow-500/25 blur-2xl sm:h-[380px] sm:w-[380px]"
              aria-hidden="true"
            />

            {/* Main glass portrait card */}
            <div className="relative z-10 w-full max-w-[330px] sm:max-w-[355px]">
              <div className="glass-panel relative overflow-hidden rounded-[2rem] border border-slate-600/35 p-4 shadow-glow">
                {/* Inner soft border line */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric-400/70 to-transparent" />

                <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[1.5rem] bg-gradient-to-b from-navy-850 via-navy-900 to-navy-950">
                  {profile.photoUrl ? (
                    <>
                      <img
                        src={profile.photoUrl}
                        alt={`${profile.name} — Data Analyst`}
                        className="h-full w-full object-cover object-top"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy-950/65 via-navy-950/15 to-transparent"
                      />
                    </>
                  ) : (
                    /* Refined editorial monogram portrait frame until real headshot is dropped in public/images/profile.jpg */
                    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-6 text-center">
                      {/* Soft grid overlay */}
                      <div className="absolute inset-0 bg-grid-subtle bg-[size:32px_32px] opacity-55" />
                      {/* Orbital rings */}
                      <div className="absolute h-56 w-56 rounded-full border border-electric-400/15" />
                      <div className="absolute h-44 w-44 rounded-full border border-violetglow-400/20" />
                      <div className="absolute h-32 w-32 rounded-full bg-gradient-to-br from-electric-500/25 to-violetglow-500/25 blur-xl" />

                      <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-slate-400/30 bg-gradient-to-br from-navy-800/90 via-navy-900/95 to-navy-950 shadow-glow-violet">
                        <span className="font-display text-4xl font-bold tracking-tight text-gradient">
                          {profile.initials}
                        </span>
                      </div>

                      <div className="relative mt-6">
                        <p className="font-display text-lg font-semibold text-white">
                          {profile.name}
                        </p>
                        <p className="mt-1 text-xs font-medium text-electric-300/90">
                          Data Analyst · BI Enthusiast
                        </p>
                      </div>

                      <div className="relative mt-6 flex flex-wrap justify-center gap-1.5">
                        {['Power BI', 'Tableau', 'SQL', 'Python'].map((tool) => (
                          <span
                            key={tool}
                            className="rounded-full border border-slate-600/45 bg-navy-900/80 px-2.5 py-0.5 font-mono text-[10px] text-slate-300"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom info strip inside card */}
                <div className="mt-3.5 flex items-center justify-between px-1.5 pb-1">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                      Based in
                    </p>
                    <p className="text-xs font-semibold text-slate-100">
                      Jaipur, Rajasthan
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                      Focus
                    </p>
                    <p className="text-xs font-semibold text-electric-300">
                      Data &amp; BI
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating data visualization micro-card 1 (top left) */}
              <div
                aria-hidden="true"
                className="glass-panel absolute -left-8 top-8 hidden w-44 rounded-2xl border border-electric-400/25 p-3 shadow-card animate-float-slow sm:block lg:-left-12"
              >
                <div className="flex items-center gap-2 text-[11px] font-medium text-slate-300">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-electric-500/15 text-electric-400">
                    <BarChart3 className="h-3.5 w-3.5" />
                  </span>
                  <span>BI Stack</span>
                </div>
                {/* Minimal geometric bar graphic */}
                <div className="mt-2.5 flex h-8 items-end gap-1.5 px-1">
                  <span className="h-3 w-full rounded-sm bg-electric-500/35" />
                  <span className="h-5 w-full rounded-sm bg-electric-400/55" />
                  <span className="h-4 w-full rounded-sm bg-violetglow-500/50" />
                  <span className="h-7 w-full rounded-sm bg-gradient-to-t from-electric-500 to-violetglow-400" />
                  <span className="h-6 w-full rounded-sm bg-violetglow-400/75" />
                </div>
              </div>

              {/* Floating data visualization micro-card 2 (bottom right) */}
              <div
                aria-hidden="true"
                className="glass-panel absolute -bottom-5 -right-5 hidden rounded-2xl border border-violetglow-400/25 p-3 shadow-card animate-float-delayed sm:block lg:-right-9"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violetglow-500/20 text-violetglow-400">
                    <Database className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Workflow
                    </p>
                    <p className="text-xs font-semibold text-white">
                      SQL · DAX · Query
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating micro-pill (top right) */}
              <div
                aria-hidden="true"
                className="glass-panel absolute -right-4 top-20 hidden items-center gap-1.5 rounded-full border border-sky-400/25 px-3 py-1.5 animate-float-slow sm:flex lg:-right-8"
                style={{ animationDelay: '0.8s' }}
              >
                <TrendingUp className="h-3.5 w-3.5 text-electric-300" />
                <span className="font-mono text-[10px] font-medium text-slate-200">
                  KPI Insights
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
