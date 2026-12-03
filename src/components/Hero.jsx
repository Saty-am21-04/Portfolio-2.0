import React, { useRef } from 'react';
import { TypeAnimation } from 'react-type-animation';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, ArrowRight, FileText } from 'lucide-react';
import { profileModel } from '../models/profileModel';
import { scrollToSection } from '../controllers/useScrollSection';

const socialIcons = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
};

const Hero = ({ onOpenResume }) => {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const cardY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 24]);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(tiltY, { stiffness: 220, damping: 24 });

  const handleCardPointerMove = (e) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    tiltX.set(-py * 14);
    tiltY.set(px * 14);
  };

  const handleCardPointerLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="min-h-screen flex items-center justify-center pt-32 pb-20 relative"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center w-full">
        {/* LEFT COLUMN */}
        <motion.div
          style={{ y: textY }}
          initial={{ opacity: 0, x: -36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neon-cyan/10 border border-neon-cyan/40 mb-6">
            <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
            <span className="text-neon-cyan font-mono text-xs tracking-wider uppercase">
              {profileModel.statusBadge}
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-5 leading-tight">
            Hi, I&apos;m{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-blue-400 to-neon-pink bg-[length:200%_200%] animate-gradient">
              {profileModel.shortName}
            </span>
          </h1>

          <div className="text-xl sm:text-2xl md:text-3xl text-gray-300 font-mono mb-6 min-h-[2.75rem] flex flex-wrap items-center gap-2">
            <span>I build</span>
            <TypeAnimation
              sequence={profileModel.typeAnimationSequence}
              wrapper="span"
              speed={50}
              className="text-neon-lime font-bold"
              repeat={Infinity}
            />
          </div>

          <p className="text-gray-300/90 max-w-xl mb-8 text-base sm:text-lg leading-relaxed border-l-2 border-neon-cyan/50 pl-4">
            {profileModel.heroSummary}
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-10">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('projects');
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-neon-cyan text-black font-mono font-semibold text-sm hover:bg-neon-cyan/90 transition-all hover:-translate-y-0.5 shadow-[0_0_24px_rgba(0,240,255,0.25)]"
            >
              <span>Explore Projects</span>
              <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/20 text-white font-mono text-sm hover:border-neon-pink/60 hover:bg-white/5 transition-all"
            >
              <span>Contact Me</span>
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-neon-lime/40 bg-neon-lime/10 text-neon-lime font-mono text-sm hover:bg-neon-lime/20 transition-all"
            >
              <FileText size={16} />
              <span>Resume</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-5">
              {profileModel.socials.map((social) => {
                const Icon = socialIcons[social.id];
                const isExternal = social.href.startsWith('http');
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={social.label}
                    className="text-gray-400 hover:text-neon-cyan hover:scale-110 transition-all"
                  >
                    <Icon size={24} />
                  </a>
                );
              })}
            </div>
            <span className="h-4 w-[1px] bg-white/15 hidden sm:inline-block" />
            <div className="flex items-center gap-1.5 text-xs font-mono text-gray-400">
              <MapPin size={14} className="text-neon-pink" />
              <span>{profileModel.location}</span>
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: INTERACTIVE CODE CARD */}
        <motion.div
          style={{ y: cardY }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex justify-center relative"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-neon-cyan/20 to-neon-pink/20 rounded-full blur-[100px] pointer-events-none" />

          <motion.div
            onPointerMove={handleCardPointerMove}
            onPointerLeave={handleCardPointerLeave}
            style={{
              rotateX,
              rotateY,
              transformPerspective: 900,
            }}
            whileHover={prefersReduced ? undefined : { scale: 1.02 }}
            className="w-full max-w-md will-change-transform"
          >
            <div className="relative bg-black/55 backdrop-blur-xl border border-white/15 rounded-2xl overflow-hidden shadow-2xl">
              <div className="h-9 bg-white/5 border-b border-white/10 flex items-center px-4 gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-auto text-xs text-gray-400 font-mono">
                  {profileModel.heroTerminal.filename}
                </span>
              </div>

              <div className="p-6 font-mono text-sm relative min-h-[300px] flex flex-col justify-between overflow-hidden">
                <div className="absolute inset-x-0 top-0 pointer-events-none bg-gradient-to-b from-transparent via-neon-cyan/10 to-transparent h-8 w-full animate-scan" />

                <div className="space-y-2 z-10">
                  <div className="text-gray-500">// {profileModel.brand.full} profile</div>
                  <div className="flex gap-2">
                    <span className="text-neon-pink">const</span>
                    <span className="text-white">engineer</span>
                    <span className="text-neon-pink">=</span>
                    <span className="text-yellow-400">{'{'}</span>
                  </div>
                  <div className="pl-4 text-white">
                    name: <span className="text-green-400">&apos;{profileModel.fullName}&apos;</span>,
                  </div>
                  <div className="pl-4 text-white">
                    role: <span className="text-green-400">&apos;{profileModel.heroTerminal.role}&apos;</span>,
                  </div>
                  <div className="pl-4 text-white">
                    education:{' '}
                    <span className="text-green-400">
                      &apos;{profileModel.heroTerminal.education}&apos;
                    </span>
                    ,
                  </div>
                  <div className="pl-4 text-white">
                    location:{' '}
                    <span className="text-green-400">
                      &apos;{profileModel.heroTerminal.location}&apos;
                    </span>
                    ,
                  </div>
                  <div className="pl-4 text-white">
                    exploring:{' '}
                    <span className="text-yellow-400">
                      [{profileModel.heroTerminal.learning.map((i) => `'${i}'`).join(', ')}]
                    </span>
                  </div>
                  <div className="text-yellow-400">{'};'}</div>
                </div>

                <div className="mt-8 pt-4 border-t border-white/10 flex justify-between items-center z-10">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs text-gray-400">Backend &amp; MERN Ready</span>
                  </div>
                  <span className="text-xs text-neon-cyan">
                    {profileModel.heroTerminal.version}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
