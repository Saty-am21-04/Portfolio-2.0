import { useEffect, useState } from 'react';

/**
 * Controls mobile menu visibility and navbar scrolled elevation state.
 */
export function useNavbarController() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return {
    mobileOpen,
    isScrolled,
    toggleMobile: () => setMobileOpen((prev) => !prev),
    closeMobile: () => setMobileOpen(false),
  };
}
