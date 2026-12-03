import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  MonitorPlay,
  Images,
  Loader2,
  Maximize2,
  X,
} from 'lucide-react';
import {
  buildCloudinarySrcSet,
  buildCloudinaryUrl,
} from '../services/cloudinary';
import { useProjectPreviewController } from '../controllers/useProjectPreviewController';
import { useBodyScrollLock } from '../controllers/useBodyScrollLock';

const ProjectPreview = ({ project }) => {
  const [expandedLive, setExpandedLive] = useState(false);
  const [iframeSlow, setIframeSlow] = useState(false);
  useBodyScrollLock(expandedLive);

  const {
    mode,
    selectMode,
    slideIndex,
    setSlideIndex,
    activeScreen,
    totalSlides,
    nextSlide,
    prevSlide,
    iframeStatus,
    setIframeStatus,
    useFallbackForSlide,
    slideFailedCompletely,
    handleImageError,
  } = useProjectPreviewController(project);

  useEffect(() => {
    if (!expandedLive) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setExpandedLive(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expandedLive]);

  // Show a helpful open-in-new-tab notice if an embedded Render deployment takes >8s
  useEffect(() => {
    if (mode !== 'live' || iframeStatus !== 'loading') {
      return undefined;
    }
    const timer = setTimeout(() => setIframeSlow(true), 8000);
    return () => clearTimeout(timer);
  }, [mode, iframeStatus]);

  // Warm browser cache for adjacent slides so switching is instantaneous and smooth
  useEffect(() => {
    const screens = project.screens || [];
    if (screens.length <= 1) return;
    const nextIdx = (slideIndex + 1) % screens.length;
    const nextScreen = screens[nextIdx];
    const preloadSrc = nextScreen?.cloudinaryId
      ? buildCloudinaryUrl(nextScreen.cloudinaryId, { width: 1200 })
      : nextScreen?.fallbackUrl;
    if (preloadSrc) {
      const img = new Image();
      img.src = preloadSrc;
    }
  }, [project.screens, slideIndex]);

  const cloudSrc = activeScreen?.cloudinaryId
    ? buildCloudinaryUrl(activeScreen.cloudinaryId, { width: 1200 })
    : null;
  const cloudSrcSet =
    activeScreen?.cloudinaryId && !useFallbackForSlide
      ? buildCloudinarySrcSet(activeScreen.cloudinaryId, [480, 768, 1200])
      : undefined;

  const activeImgSrc =
    useFallbackForSlide || !cloudSrc ? activeScreen?.fallbackUrl : cloudSrc;

  return (
    <>
      <div className="rounded-2xl overflow-hidden border border-white/15 bg-cyber-dark/90 shadow-2xl">
        {/* Interactive Browser / Preview Header */}
        <div className="px-4 py-2.5 bg-white/5 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/75" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/75" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/75" />
            <span className="ml-2 text-xs font-mono text-gray-400 hidden sm:inline">
              {project.title.toLowerCase()}://preview
            </span>
          </div>

          <div className="flex items-center gap-1 bg-black/50 p-1 rounded-lg border border-white/10">
            <button
              type="button"
              onClick={() => selectMode('preview')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono transition-colors ${
                mode === 'preview'
                  ? 'bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/40'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Images size={13} />
              <span>Screens</span>
            </button>

            {project.embeddable && project.links?.live && (
              <button
                type="button"
                onClick={() => {
                  setIframeSlow(false);
                  selectMode('live');
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono transition-colors ${
                  mode === 'live'
                    ? 'bg-neon-pink/20 text-neon-pink border border-neon-pink/40'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <MonitorPlay size={13} />
                <span>Live Embed</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => selectMode('architecture')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono transition-colors ${
                mode === 'architecture'
                  ? 'bg-neon-lime/20 text-neon-lime border border-neon-lime/40'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Layers size={13} />
              <span>Architecture</span>
            </button>
          </div>
        </div>

        {/* Preview Stage */}
        <div className="relative aspect-video bg-black/80 overflow-hidden">
          {mode === 'preview' && activeScreen && (
            <>
              {slideFailedCompletely ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-cyber-black via-cyber-surface to-cyber-black">
                  <Layers className="w-10 h-10 text-neon-cyan/70 mb-3" />
                  <p className="font-mono font-bold text-white text-base">
                    {project.title} — {activeScreen.label}
                  </p>
                  <p className="text-xs text-gray-400 mt-1 max-w-md">
                    Preview unavailable offline. Switch to the Architecture tab or open the repository to inspect.
                  </p>
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${project.id}-${slideIndex}-${activeImgSrc}`}
                    src={activeImgSrc}
                    srcSet={cloudSrcSet}
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    alt={`${project.title} — ${activeScreen.label}`}
                    loading="lazy"
                    decoding="async"
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.985 }}
                    transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                    onError={handleImageError}
                    className={`w-full h-full ${
                      activeScreen.fit === 'contain'
                        ? 'object-contain bg-cyber-black'
                        : 'object-cover object-top'
                    }`}
                  />
                </AnimatePresence>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 flex items-end justify-between gap-4 z-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${project.id}-caption-${slideIndex}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="text-xs font-mono text-neon-cyan mb-0.5">
                      {activeScreen.label}
                    </p>
                    <p className="text-xs text-gray-300 line-clamp-2">
                      {activeScreen.caption}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {totalSlides > 1 && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={prevSlide}
                      aria-label="Previous preview screen"
                      className="p-1.5 rounded-lg bg-black/70 border border-white/15 text-white hover:border-neon-cyan transition-colors"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Next preview screen"
                      className="p-1.5 rounded-lg bg-black/70 border border-white/15 text-white hover:border-neon-cyan transition-colors"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                )}
              </div>

              {totalSlides > 1 && (
                <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-black/70 px-2.5 py-1 rounded-full border border-white/10 z-10">
                  {project.screens.map((screen, idx) => (
                    <button
                      key={screen.label}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`View ${screen.label}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === slideIndex
                          ? 'w-5 bg-neon-cyan'
                          : 'w-1.5 bg-white/40 hover:bg-white/70'
                      }`}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {mode === 'live' && project.embeddable && project.links?.live && (
            <div className="w-full h-full relative bg-cyber-black">
              {iframeStatus === 'loading' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-gray-400 font-mono text-xs z-10 pointer-events-none px-4 text-center">
                  <Loader2 className="w-6 h-6 text-neon-cyan animate-spin" />
                  <span>
                    {iframeSlow
                      ? 'Still waking up deployment (free-tier instances can take ~30s)...'
                      : 'Connecting to live deployment...'}
                  </span>
                </div>
              )}

              {iframeStatus === 'error' ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center gap-3">
                  <p className="text-sm font-mono text-gray-300">
                    Live preview could not be embedded inline.
                  </p>
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-neon-cyan text-black font-mono text-xs font-semibold"
                  >
                    <span>Open {project.title} Live</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              ) : (
                <>
                  <iframe
                    title={`${project.title} live preview`}
                    src={project.links.live}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                    onLoad={() => {
                      setIframeStatus('loaded');
                      setIframeSlow(false);
                    }}
                    onError={() => setIframeStatus('error')}
                    className="w-full h-full border-0 bg-white"
                  />

                  <div className="absolute bottom-3 right-3 flex items-center gap-2 z-20">
                    <button
                      type="button"
                      onClick={() => setExpandedLive(true)}
                      aria-label={`Maximize ${project.title} live preview`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/85 border border-neon-pink/50 text-xs font-mono text-neon-pink hover:bg-neon-pink/15 transition-colors shadow-lg"
                    >
                      <Maximize2 size={12} />
                      <span>Maximize</span>
                    </button>

                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/85 border border-white/20 text-xs font-mono text-white hover:border-neon-cyan transition-colors shadow-lg"
                    >
                      <span>Open Tab</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </>
              )}
            </div>
          )}

          {mode === 'architecture' && (
            <div className="w-full h-full p-4 sm:p-6 overflow-y-auto flex flex-col justify-center gap-3 bg-gradient-to-br from-cyber-black via-cyber-surface to-cyber-black">
              {project.architecture.map((step) => (
                <div
                  key={step.layer}
                  className="p-3.5 rounded-xl bg-black/60 border border-white/10 hover:border-neon-lime/40 transition-colors"
                >
                  <p className="text-xs font-mono font-bold text-neon-lime mb-1">
                    {step.layer}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-300 font-sans leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Live Demo Modal (aligned with ResumeModal sizing) */}
      <AnimatePresence>
        {expandedLive && project.links?.live && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExpandedLive(false)}
            className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${project.title} live demo preview`}
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl h-[88vh] max-h-[90vh] flex flex-col rounded-2xl overflow-hidden bg-cyber-dark border border-white/15 shadow-2xl"
            >
              <div className="px-5 py-3.5 bg-white/5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-mono text-neon-pink uppercase tracking-wider">
                    Live Demo Preview
                  </p>
                  <p className="text-xs text-gray-400">
                    {project.title} — {project.tagline}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-neon-cyan text-black font-mono text-xs font-semibold hover:bg-neon-cyan/90 transition-colors"
                  >
                    <span>Open Full Tab</span>
                    <ExternalLink size={14} />
                  </a>
                  <button
                    type="button"
                    onClick={() => setExpandedLive(false)}
                    aria-label="Close live demo modal"
                    className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-white"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-white relative">
                <iframe
                  title={`${project.title} expanded live preview`}
                  src={project.links.live}
                  referrerPolicy="no-referrer"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  className="w-full h-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ProjectPreview;
