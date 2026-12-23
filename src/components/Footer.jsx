import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { navLinks, profile } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-10 border-t border-slate-800/70 bg-navy-950/75 backdrop-blur-md">
      <div className="glow-divider absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              href="#hero"
              className="inline-flex items-center gap-3 text-white"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-electric-400/30 bg-navy-900 font-display text-sm font-bold text-gradient">
                {profile.initials}
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-white">
                  {profile.name}
                </p>
                <p className="text-xs text-slate-400">
                  {profile.roleTitle}
                </p>
              </div>
            </a>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-400 sm:text-sm"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition hover:text-electric-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700/60 bg-navy-900/70 text-slate-300 transition hover:border-electric-400/50 hover:text-electric-300"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700/60 bg-navy-900/70 text-slate-300 transition hover:border-violetglow-400/50 hover:text-violetglow-400"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700/60 bg-navy-900/70 text-slate-300 transition hover:border-electric-400/50 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-slate-800/70 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {year} {profile.name}. Crafted with React, Tailwind CSS &amp; Framer Motion.
          </p>
          <p>{profile.location}</p>
        </div>
      </div>
    </footer>
  );
}
