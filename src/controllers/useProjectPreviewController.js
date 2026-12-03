import { useState } from 'react';

/**
 * Manages preview mode tabs ('preview' | 'live' | 'architecture'),
 * carousel slide index, and iframe load fallback for a project card.
 */
export function useProjectPreviewController(project) {
  const [mode, setMode] = useState('preview');
  const [slideIndex, setSlideIndex] = useState(0);
  const [iframeStatus, setIframeStatus] = useState('idle'); // 'idle' | 'loaded' | 'error'
  const [imgFallbackMap, setImgFallbackMap] = useState({});

  const screens = project.screens || [];
  const totalSlides = screens.length;
  const activeScreen = screens[slideIndex] || null;

  const nextSlide = () => {
    if (totalSlides <= 1) return;
    setSlideIndex((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    if (totalSlides <= 1) return;
    setSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const selectMode = (nextMode) => {
    setMode(nextMode);
    if (nextMode === 'live' && iframeStatus === 'idle') {
      setIframeStatus('loading');
    }
  };

  const markCloudinaryFallback = (idx) => {
    setImgFallbackMap((prev) => ({ ...prev, [idx]: true }));
  };

  return {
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
    useFallbackForSlide: Boolean(imgFallbackMap[slideIndex]),
    markCloudinaryFallback,
  };
}
