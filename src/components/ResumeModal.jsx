import React, { useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Download, Printer } from 'lucide-react';
import rawResume from '../assets/resume.md?raw';
import { parseInlineSegments, parseResumeMarkdown } from '../services/resumeParser';
import { downloadResumeDocx } from '../services/resumeDocx';
import { useBodyScrollLock } from '../controllers/useBodyScrollLock';

const renderInlineSegments = (segments) =>
  segments.map((seg, idx) => {
    if (seg.href) {
      return (
        <a
          key={idx}
          href={seg.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-700 hover:underline font-medium"
        >
          {seg.text}
        </a>
      );
    }
    if (seg.bold) {
      return (
        <strong key={idx} className="font-semibold text-slate-900">
          {seg.text}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{seg.text}</React.Fragment>;
  });

const ResumeModal = ({ isOpen, onClose }) => {
  const resume = useMemo(() => parseResumeMarkdown(rawResume), []);
  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleDownloadDocx = () => {
    downloadResumeDocx(resume, 'Satyam_Mondal_Resume.docx');
  };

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
                  Loaded directly from src/assets/resume.md · Download as Word (.docx) or PDF
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadDocx}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-neon-cyan text-black font-mono text-xs font-semibold hover:bg-neon-cyan/90 transition-colors"
                >
                  <Download size={14} />
                  <span>Download .docx</span>
                </button>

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
                <header className="text-center border-b-2 border-slate-900 pb-4 mb-5">
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                    {resume.name}
                  </h1>
                  <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-600">
                    {resume.contactItems.map((item, idx) => {
                      const isEmail = item.raw.includes('@');
                      return (
                        <React.Fragment key={item.raw}>
                          {idx > 0 && <span className="text-slate-400">|</span>}
                          {isEmail ? (
                            <a
                              href={`mailto:${item.raw}`}
                              className="hover:underline text-slate-700"
                            >
                              {item.raw}
                            </a>
                          ) : (
                            <span>{renderInlineSegments(item.segments)}</span>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </header>

                <div className="space-y-4">
                  {resume.sections.map((section) => (
                    <section key={section.title}>
                      <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                        {section.title}
                      </h2>

                      <div className="space-y-1.5">
                        {section.blocks.map((block, bIdx) => {
                          if (block.type === 'subheading') {
                            const [left, ...rest] = block.text.split('|');
                            const rightSegments = rest.length
                              ? parseInlineSegments(rest.map((r) => r.trim()).join(' | '))
                              : [];
                            return (
                              <div
                                key={bIdx}
                                className="flex flex-wrap items-baseline justify-between gap-2 pt-1.5 text-xs sm:text-sm"
                              >
                                <p className="font-semibold text-slate-900">
                                  {left.trim()}
                                </p>
                                {rightSegments.length > 0 && (
                                  <span className="text-[11px] text-slate-600">
                                    {renderInlineSegments(rightSegments)}
                                  </span>
                                )}
                              </div>
                            );
                          }

                          if (block.type === 'bullet') {
                            return (
                              <p
                                key={bIdx}
                                className="text-xs text-slate-700 pl-4 relative leading-relaxed"
                              >
                                <span
                                  aria-hidden="true"
                                  className="absolute left-1 top-0 text-cyan-700 font-bold"
                                >
                                  •
                                </span>
                                {renderInlineSegments(block.segments)}
                              </p>
                            );
                          }

                          return (
                            <p
                              key={bIdx}
                              className="text-xs sm:text-sm text-slate-700 leading-relaxed"
                            >
                              {renderInlineSegments(block.segments)}
                            </p>
                          );
                        })}
                      </div>
                    </section>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;
