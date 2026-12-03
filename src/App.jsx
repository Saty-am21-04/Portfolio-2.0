import React, { useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll, useTransform } from 'framer-motion';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import ResumeModal from './components/ResumeModal';
import {
  HERO_BG_LOCAL_FALLBACK,
  HERO_BG_PUBLIC_ID,
  buildCloudinarySrcSet,
  buildCloudinaryUrl,
} from './services/cloudinary';

const App = () => {
  const [useBgFallback, setUseBgFallback] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && (window.location.pathname !== '/' || window.location.hash)) {
      window.history.replaceState(null, '', '/');
    }
  }, []);
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 1200], [0, -64]);
  const bgScale = useTransform(scrollY, [0, 1200], [1.04, 1.12]);

  const heroBgSrc = useBgFallback
    ? HERO_BG_LOCAL_FALLBACK
    : buildCloudinaryUrl(HERO_BG_PUBLIC_ID, { width: 1920 });
  const heroBgSrcSet = useBgFallback
    ? undefined
    : buildCloudinarySrcSet(HERO_BG_PUBLIC_ID, [768, 1440, 1920]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative bg-cyber-black min-h-screen text-white selection:bg-neon-cyan selection:text-black">
        <ScrollProgress />

        {/* LAYER 0: SCROLL-LINKED PARALLAX BACKGROUND */}
        <div className="fixed inset-0 w-full h-full z-0 pointer-events-none overflow-hidden bg-cyber-black print:hidden">
          <motion.div
            style={{ y: bgY, scale: bgScale }}
            className="w-full h-[112%] -top-[6%] relative"
          >
            <img
              src={heroBgSrc}
              srcSet={heroBgSrcSet}
              sizes="100vw"
              alt="Cosmic dark background"
              fetchPriority="high"
              decoding="async"
              onError={() => setUseBgFallback(true)}
              className="w-full h-full object-cover opacity-80"
            />
          </motion.div>

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#050505_88%)] opacity-95" />
        </div>

        {/* LAYER 1: FILM GRAIN NOISE */}
        <div className="bg-noise" aria-hidden="true" />

        <div className={resumeOpen ? 'print:hidden' : ''}>
          <Navbar onOpenResume={() => setResumeOpen(true)} />

          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-20 pb-24 relative z-10">
            <Hero onOpenResume={() => setResumeOpen(true)} />
            <About />
            <Skills />
            <Projects />
            <Contact />
          </main>
        </div>

        <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
};

export default App;
