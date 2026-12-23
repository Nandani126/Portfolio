import React from 'react';

export default function AmbientBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-navy-950"
      aria-hidden="true"
    >
      {/* Subtle animated gradient orbs */}
      <div className="absolute -left-32 -top-32 h-[540px] w-[540px] rounded-full bg-electric-600/20 blur-[130px] animate-pulse-soft" />
      <div
        className="absolute right-[-120px] top-[12%] h-[500px] w-[500px] rounded-full bg-violetglow-600/20 blur-[135px] animate-pulse-soft"
        style={{ animationDelay: '1.4s' }}
      />
      <div className="absolute bottom-[-180px] left-[28%] h-[480px] w-[480px] rounded-full bg-electric-500/10 blur-[140px]" />

      {/* Subtle architectural grid with radial fade */}
      <div
        className="absolute inset-0 bg-grid-subtle bg-[size:64px_64px] opacity-60"
        style={{
          maskImage:
            'radial-gradient(ellipse 80% 60% at 50% 18%, black 35%, transparent 90%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 60% at 50% 18%, black 35%, transparent 90%)',
        }}
      />

      {/* Fine dot matrix accent */}
      <div className="absolute inset-0 bg-noise opacity-25" />

      {/* Top vignette line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric-400/35 to-transparent" />
    </div>
  );
}
