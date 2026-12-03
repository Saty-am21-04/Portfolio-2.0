import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Github, ExternalLink, BookOpen, Server } from 'lucide-react';
import ProjectPreview from './ProjectPreview';

const ProjectCard = ({ project, index, onOpenCaseStudy }) => {
  const rowRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const isEven = index % 2 === 0;

  return (
    <motion.article
      ref={rowRef}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6 }}
      className={`flex flex-col ${
        isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
      } gap-10 items-center`}
    >
      {/* Interactive Preview Column */}
      <motion.div
        style={{ y: mediaY }}
        className="w-full lg:w-[58%] group relative"
      >
        <div
          aria-hidden="true"
          className={`absolute -inset-2 rounded-3xl bg-gradient-to-r ${project.accent} opacity-15 blur-2xl group-hover:opacity-25 transition-opacity pointer-events-none`}
        />
        <div className="relative">
          <ProjectPreview project={project} />
        </div>
      </motion.div>

      {/* Project Info Column */}
      <div className="w-full lg:w-[42%] flex flex-col items-start text-left">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="px-2.5 py-1 rounded-full bg-neon-cyan/10 border border-neon-cyan/40 text-neon-cyan font-mono text-xs">
            {project.badge}
          </span>
          {project.status && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-400/40 text-amber-300 font-mono text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              {project.status}
            </span>
          )}
        </div>

        <h3 className="text-3xl font-bold text-white font-mono mb-1">
          {project.title}
        </h3>
        <p className="text-sm font-mono text-gray-400 mb-5">{project.tagline}</p>

        <div className="bg-cyber-dark/90 backdrop-blur-md p-5 rounded-xl border border-white/10 shadow-xl mb-5 w-full space-y-3">
          <p className="text-gray-300 text-sm sm:text-base font-sans leading-relaxed">
            {project.description}
          </p>

          <div className="pt-3 border-t border-white/10">
            <p className="flex items-center gap-1.5 text-xs font-mono text-neon-lime mb-2">
              <Server size={13} />
              <span>{project.role} Contributions</span>
            </p>
            <ul className="space-y-1.5">
              {project.backendHighlights.slice(0, 2).map((point) => (
                <li
                  key={point}
                  className="text-xs sm:text-sm text-gray-400 flex items-start gap-2"
                >
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-neon-cyan shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="flex flex-wrap gap-2 mb-6 text-xs font-mono text-gray-300">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-4 text-white">
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/5 border border-white/15 hover:border-neon-cyan text-xs font-mono transition-colors"
          >
            <Github size={15} />
            <span>GitHub</span>
          </a>

          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/5 border border-white/15 hover:border-neon-pink text-xs font-mono transition-colors"
            >
              <ExternalLink size={15} />
              <span>{project.links.liveLabel || 'Live Demo'}</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-neon-cyan/10 border border-neon-cyan/40 text-neon-cyan hover:bg-neon-cyan/20 text-xs font-mono transition-colors"
          >
            <BookOpen size={15} />
            <span>Case Study</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
