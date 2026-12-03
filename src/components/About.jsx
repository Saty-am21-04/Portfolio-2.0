import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, Award, TrendingUp, Trophy, Calendar } from 'lucide-react';
import { profileModel } from '../models/profileModel';

const About = () => {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 85%', 'end 55%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="about" className="py-20 relative">
      <div className="flex items-center gap-4 mb-14">
        <span className="text-neon-lime font-mono text-xl">01.</span>
        <h2 className="text-3xl md:text-4xl font-bold text-white font-mono">
          About_Me
        </h2>
        <div className="h-[1px] bg-gray-800 flex-grow max-w-xs" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* LEFT: BIO & HIGHLIGHTS */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="text-gray-300 text-base sm:text-lg leading-relaxed space-y-5 font-sans">
            {profileModel.about.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            {profileModel.about.highlights.map((item) => (
              <div
                key={item.label}
                className="p-4 rounded-xl bg-cyber-dark/80 border border-white/10 hover:border-neon-cyan/40 transition-colors"
              >
                <p className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-1">
                  {item.label}
                </p>
                <p className="text-sm font-mono font-semibold text-white">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT: SCROLL-LINKED ACADEMIC PROGRESSION */}
        <div
          ref={timelineRef}
          className="lg:col-span-6 relative pl-6 sm:pl-8"
        >
          {/* Background track + scroll-driven progress line */}
          <div
            aria-hidden="true"
            className="absolute left-2 top-2 bottom-2 w-[2px] bg-white/10 rounded-full"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute left-2 top-2 bottom-2 w-[2px] origin-top bg-gradient-to-b from-neon-cyan via-neon-lime to-neon-pink rounded-full"
          />

          <div className="space-y-6">
            {/* B.Tech & SGPA Progression */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="relative p-6 rounded-2xl bg-cyber-dark/85 backdrop-blur-md border border-white/10 hover:border-neon-cyan/40 transition-colors"
            >
              <span className="absolute -left-[25px] sm:-left-[33px] top-7 w-3 h-3 rounded-full bg-neon-cyan ring-4 ring-cyber-black" />

              <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                <div>
                  <div className="flex items-center gap-2 text-neon-cyan font-mono text-xs uppercase tracking-wider mb-1">
                    <GraduationCap size={15} />
                    <span>{profileModel.academics.currentTerm}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white font-mono">
                    {profileModel.academics.degree}
                  </h3>
                  <p className="text-sm text-gray-400">
                    {profileModel.academics.institution}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10">
                <div className="flex items-center gap-2 text-xs font-mono text-gray-400 mb-3">
                  <TrendingUp size={14} className="text-neon-lime" />
                  <span>Semester SGPA Progression (out of 10.0)</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {profileModel.academics.sgpa.map((entry) => {
                    const widthPct = `${Math.min(100, (entry.score / 10) * 100)}%`;
                    return (
                      <div
                        key={entry.semester}
                        className="p-3 rounded-xl bg-black/50 border border-white/10"
                      >
                        <div className="flex items-baseline justify-between mb-2">
                          <span className="text-xs font-mono text-gray-400">
                            {entry.semester}
                          </span>
                          <span className="text-base font-mono font-bold text-neon-lime">
                            {entry.score.toFixed(2)}
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                          <div
                            style={{ width: widthPct }}
                            className="h-full rounded-full bg-gradient-to-r from-neon-cyan to-neon-lime"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* School Board Milestones */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {profileModel.academics.boards.map((board, index) => (
                <motion.div
                  key={board.exam}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                  className="relative p-5 rounded-2xl bg-cyber-dark/80 border border-white/10 hover:border-neon-pink/40 transition-colors"
                >
                  <div className="flex items-center gap-2 text-neon-pink font-mono text-xs mb-2">
                    <Award size={14} />
                    <span>Board Milestone</span>
                  </div>
                  <p className="text-2xl font-mono font-bold text-white mb-1">
                    {board.score}
                  </p>
                  <p className="text-xs text-gray-400 font-sans">{board.exam}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* HACKATHON ACHIEVEMENTS */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="mt-16 pt-12 border-t border-white/10"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-neon-lime/10 border border-neon-lime/30 text-neon-lime">
              <Trophy size={18} />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-mono font-bold text-white">
                Hackathon_Achievements
              </h3>
              <p className="text-xs sm:text-sm text-gray-400">
                Team hackathon recognitions &amp; track wins (including builds such as CivicForge &amp; Dristi)
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {profileModel.achievements.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              className="p-5 rounded-2xl bg-cyber-dark/85 border border-white/10 hover:border-neon-lime/40 transition-colors flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-gray-400">
                    <Calendar size={12} className="text-neon-cyan" />
                    {item.date}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 border border-white/10 text-gray-300">
                    {item.organizer}
                  </span>
                </div>
                <h4 className="text-base font-mono font-bold text-white leading-snug">
                  {item.title}
                </h4>
              </div>

              <p className="text-xs font-mono font-semibold text-neon-lime pt-2 border-t border-white/10">
                {item.award}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default About;
