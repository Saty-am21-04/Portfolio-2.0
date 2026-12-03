import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';

const App = () => {
  return (
    <div className="relative bg-cyber-black min-h-screen text-white overflow-x-hidden selection:bg-neon-cyan selection:text-black">
      
      {/* LAYER 0: THE INFINITE BACKGROUND */}
      <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
        {/* The Image - Fixed to the screen */}
        <img 
          src="/images/hero-bg.jpg" 
          alt="Space Background" 
          className="w-full h-full object-cover"
        />
        
        {/* THE INSET GRADIENT (Vignette) */}
        {/* This creates the 'Pop': Transparent in middle, Dark at edges */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#050505_90%)] opacity-90"></div>
      </div>

      {/* LAYER 1: FILM GRAIN NOISE */}
      <div className="bg-noise fixed inset-0 z-50 pointer-events-none opacity-[0.03]"></div>

      {/* REMOVED: Grid Layer */}

      <Navbar />
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-32 pb-32 relative z-10">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
    </div>
  );
};

export default App;