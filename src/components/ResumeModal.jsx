import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Download, Printer, Mail, MapPin, Github, Linkedin } from 'lucide-react';
import { profileModel } from '../models/profileModel';
import { skillCategories } from '../models/skillsModel';
import { projectsModel } from '../models/projectsModel';

const ResumeModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 print:static print:bg-white print:p-0"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Satyam Mondal Resume Preview"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl overflow-hidden bg-cyber-dark border border-white/15 shadow-2xl print:max-h-none print:border-0 print:shadow-none print:rounded-none"
          >
            {/* Modal Toolbar (hidden when printing) */}
            <div className="px-5 py-3.5 bg-white/5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 print:hidden">
              <div>
                <p className="text-xs font-mono text-neon-cyan uppercase tracking-wider">
                  Resume Preview
                </p>
                <p className="text-xs text-gray-400">
                  ATS-friendly layout · Downloadable as Word (.docx) or printable PDF
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={profileModel.resumeUrl}
                  download="Satyam_Mondal_Resume.docx"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-neon-cyan text-black font-mono text-xs font-semibold hover:bg-neon-cyan/90 transition-colors"
                >
                  <Download size={14} />
                  <span>Download .docx</span>
                </a>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 border border-white/15 text-white font-mono text-xs hover:border-neon-pink transition-colors"
                >
                  <Printer size={14} />
                  <span>Print / PDF</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-white"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* A4 Light-Paper Resume Sheet */}
            <div className="overflow-y-auto p-4 sm:p-8 bg-neutral-900/90 print:overflow-visible print:p-0 print:bg-white">
              <div
                id="resume-print-sheet"
                className="bg-white text-slate-900 rounded-xl shadow-xl p-6 sm:p-10 max-w-[820px] mx-auto font-sans print:shadow-none print:rounded-none print:p-0"
              >
                {/* Resume Header */}
                <header className="text-center border-b-2 border-slate-900 pb-4 mb-5">
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                    {profileModel.fullName}
                  </h1>
                  <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={12} /> {profileModel.location}
                    </span>
                    <a
                      href={`mailto:${profileModel.email}`}
                      className="inline-flex items-center gap-1 hover:underline"
                    >
                      <Mail size={12} /> {profileModel.email}
                    </a>
                    <a
                      href="https://github.com/Saty-am21-04"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:underline"
                    >
                      <Github size={12} /> github.com/Saty-am21-04
                    </a>
                    <a
                      href="https://www.linkedin.com/in/satyam-mondal-b40316252/"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:underline"
                    >
                      <Linkedin size={12} /> LinkedIn
                    </a>
                  </div>
                </header>

                {/* Summary */}
                <section className="mb-5">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                    Summary
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {profileModel.heroSummary}
                  </p>
                </section>

                {/* Education */}
                <section className="mb-5">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                    Education
                  </h2>
                  <div className="flex flex-wrap justify-between gap-2 text-xs sm:text-sm">
                    <p className="font-semibold text-slate-900">
                      {profileModel.academics.institution} —{' '}
                      <span className="font-normal">{profileModel.academics.degree}</span>
                    </p>
                    <span className="text-slate-600 font-medium">
                      {profileModel.academics.currentTerm}
                    </span>
                  </div>
                  <ul className="mt-1.5 space-y-1 text-xs text-slate-700 list-disc pl-5">
                    <li>
                      SGPA Progression:{' '}
                      {profileModel.academics.sgpa
                        .map((s) => `${s.semester}: ${s.score.toFixed(2)}`)
                        .join(' | ')}
                    </li>
                    <li>
                      {profileModel.academics.boards
                        .map((b) => `${b.exam}: ${b.score}`)
                        .join('   |   ')}
                    </li>
                  </ul>
                </section>

                {/* Skills */}
                <section className="mb-5">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                    Technical Skills
                  </h2>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {skillCategories.map((cat) => (
                      <li key={cat.id}>
                        <span className="font-semibold text-slate-900">
                          {cat.title}:{' '}
                        </span>
                        {cat.items
                          .map((i) =>
                            i.tag !== 'Core' && i.tag !== 'Web' && i.tag !== 'Primary'
                              ? `${i.name} (${i.tag})`
                              : i.name
                          )
                          .join(', ')}
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Projects */}
                <section className="mb-5">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                    Projects
                  </h2>
                  <div className="space-y-3">
                    {projectsModel.map((proj) => (
                      <div key={proj.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs sm:text-sm">
                          <p className="font-semibold text-slate-900">
                            {proj.title}{' '}
                            <span className="font-normal text-slate-600">
                              — {proj.role}
                              {proj.status ? ` (${proj.status})` : ''}
                            </span>
                          </p>
                          <span className="text-[11px] text-slate-500">
                            {proj.links.github.replace('https://', '')}
                          </span>
                        </div>
                        <ul className="mt-1 space-y-0.5 text-xs text-slate-700 list-disc pl-5">
                          <li>{proj.description}</li>
                          <li>{proj.backendHighlights[0]}</li>
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Achievements */}
                <section>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                    Hackathon Achievements
                  </h2>
                  <ul className="space-y-1 text-xs text-slate-700 list-disc pl-5">
                    {profileModel.achievements.map((ach) => (
                      <li key={ach.title}>
                        <span className="font-semibold text-slate-900">
                          {ach.title}
                        </span>{' '}
                        ({ach.organizer}) — {ach.award} ({ach.date})
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;
