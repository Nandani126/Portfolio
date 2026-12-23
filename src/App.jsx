import React from 'react';
import AmbientBackground from './components/AmbientBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-electric-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <AmbientBackground />
      <Navbar />

      <main id="main-content">
        <Hero />
        <div className="glow-divider mx-auto max-w-5xl opacity-70" aria-hidden="true" />
        <About />
        <div className="glow-divider mx-auto max-w-5xl opacity-70" aria-hidden="true" />
        <Skills />
        <div className="glow-divider mx-auto max-w-5xl opacity-70" aria-hidden="true" />
        <Projects />
        <div className="glow-divider mx-auto max-w-5xl opacity-70" aria-hidden="true" />
        <Experience />
        <div className="glow-divider mx-auto max-w-5xl opacity-70" aria-hidden="true" />
        <Education />
        <div className="glow-divider mx-auto max-w-5xl opacity-70" aria-hidden="true" />
        <Credentials />
        <div className="glow-divider mx-auto max-w-5xl opacity-70" aria-hidden="true" />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
