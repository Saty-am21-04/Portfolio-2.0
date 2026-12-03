import React, { useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Code, Menu, X, FileText } from 'lucide-react';
import { profileModel } from '../models/profileModel';
import { scrollToSection, useScrollSection } from '../controllers/useScrollSection';
import { useNavbarController } from '../controllers/useNavbarController';

const Navbar = ({ onOpenResume }) => {
  const sectionIds = useMemo(
    () => profileModel.navLinks.map((item) => item.id),
    []
  );
  const activeId = useScrollSection(sectionIds, 'home');
  const { mobileOpen, isScrolled, toggleMobile, closeMobile } =
    useNavbarController();

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-5 left-0 right-0 z-50 flex flex-col items-center px-4"
    >
      <nav
        aria-label="Primary navigation"
        className={`w-full max-w-3xl rounded-full px-5 py-3 flex items-center justify-between gap-6 border transition-all duration-300 ${
          isScrolled
            ? 'bg-black/80 backdrop-blur-xl border-white/15 shadow-[0_10px_40px_rgba(0,0,0,0.65)]'
            : 'bg-black/55 backdrop-blur-md border-white/10 shadow-2xl'
        }`}
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            closeMobile();
            scrollToSection('home');
          }}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <Code className="text-neon-cyan w-5 h-5 group-hover:rotate-12 transition-transform" />
          <span className="font-mono font-bold text-lg tracking-tight text-white">
            {profileModel.brand.prefix}
            <span className="text-neon-pink">{profileModel.brand.suffix}</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {profileModel.navLinks.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`relative px-4 py-1.5 rounded-full text-sm font-mono transition-colors duration-200 ${
                    isActive
                      ? 'text-white bg-white/10 border border-neon-cyan/40'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-mono text-neon-cyan border border-neon-cyan/40 bg-neon-cyan/10 hover:bg-neon-cyan/20 transition-colors"
            >
              <FileText size={14} />
              <span>Resume</span>
            </button>
          </li>
        </ul>

        <button
          type="button"
          onClick={toggleMobile}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden p-1.5 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-3 w-full max-w-3xl rounded-2xl bg-black/90 backdrop-blur-xl border border-white/15 p-4 shadow-2xl"
          >
            <ul className="flex flex-col gap-1">
              {profileModel.navLinks.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        closeMobile();
                        scrollToSection(item.id);
                      }}
                      className={`block px-4 py-2.5 rounded-xl font-mono text-sm transition-colors ${
                        isActive
                          ? 'bg-neon-cyan/15 text-neon-cyan border border-neon-cyan/30'
                          : 'text-gray-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    closeMobile();
                    onOpenResume();
                  }}
                  className="w-full text-left flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-sm text-neon-cyan bg-neon-cyan/10 border border-neon-cyan/30"
                >
                  <FileText size={15} />
                  <span>Resume Preview</span>
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
