import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, Server, Layers } from 'lucide-react';
import { useBodyScrollLock } from '../controllers/useBodyScrollLock';

const ProjectCaseStudyModal = ({ project, onClose }) => {
  useBodyScrollLock(Boolean(project));
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl bg-cyber-dark border border-white/15 shadow-2xl p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <p className="text-xs font-mono text-neon-cyan uppercase tracking-wider">
                    {project.badge}
                  </p>
                  {project.status && (
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-400/40 text-amber-300 font-mono text-[11px]">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                      {project.status}
                    </span>
                  )}
                </div>
                <h3
                  id="case-study-title"
                  className="text-2xl sm:text-3xl font-bold font-mono text-white"
                >
                  {project.title}
                </h3>
                <p className="text-sm text-gray-400 mt-1">{project.tagline}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:border-white/30"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-6 pt-6">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-2">
                  Overview
                </h4>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neon-cyan mb-3">
                  <Server size={14} />
                  <span>My Engineering Contributions ({project.role})</span>
                </h4>
                <ul className="space-y-2.5">
                  {project.backendHighlights.map((point) => (
                    <li
                      key={point}
                      className="text-sm text-gray-300 flex items-start gap-2.5"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-neon-cyan shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neon-lime mb-3">
                  <Layers size={14} />
                  <span>System Architecture</span>
                </h4>
                <div className="grid grid-cols-1 gap-3">
                  {project.architecture.map((layer) => (
                    <div
                      key={layer.layer}
                      className="p-4 rounded-xl bg-black/50 border border-white/10"
                    >
                      <p className="text-xs font-mono font-bold text-neon-lime mb-1">
                        {layer.layer}
                      </p>
                      <p className="text-sm text-gray-300">{layer.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-2.5">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-gray-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap gap-4">
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-sm font-mono text-white transition-colors"
                >
                  <Github size={16} />
                  <span>View Repository</span>
                </a>
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-neon-cyan text-black font-mono text-sm font-semibold hover:bg-neon-cyan/90 transition-colors"
                  >
                    <ExternalLink size={16} />
                    <span>{project.links.liveLabel || 'Live Deployment'}</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectCaseStudyModal;
