import { useState } from 'react';

/**
 * Manages preview mode tabs ('preview' | 'live' | 'architecture'),
 * carousel slide index, iframe load/timeout state, and multi-tier image fallbacks.
 */
export function useProjectPreviewController(project) {
  const [mode, setMode] = useState('preview');
  const [slideIndex, setSlideIndex] = useState(0);
  const [iframeStatus, setIframeStatus] = useState('idle'); // 'idle' | 'loading' | 'loaded' | 'error'
  const [imgFallbackMap, setImgFallbackMap] = useState({});
  const [imgFailedMap, setImgFailedMap] = useState({});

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

  const handleImageError = () => {
    if (!imgFallbackMap[slideIndex] && activeScreen?.fallbackUrl) {
      setImgFallbackMap((prev) => ({ ...prev, [slideIndex]: true }));
    } else {
      setImgFailedMap((prev) => ({ ...prev, [slideIndex]: true }));
    }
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
    slideFailedCompletely: Boolean(imgFailedMap[slideIndex]),
    handleImageError,
  };
}
