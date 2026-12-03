import React from 'react';
import { motion } from 'framer-motion';
import { Code, Menu } from 'lucide-react';

const Navbar = () => {
  const navLinks = ['Home', 'About', 'Projects', 'Contact'];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4"
    >
      <div className="bg-black/60 backdrop-blur-md border border-white/10 rounded-full px-6 py-3 flex items-center justify-between gap-8 shadow-2xl">
        
        {/* LOGO */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <Code className="text-neon-cyan w-5 h-5 group-hover:rotate-12 transition-transform" />
          <span className="font-mono font-bold text-lg tracking-tight text-white">
            Satyam<span className="text-neon-pink">.Dev</span>
          </span>
        </div>

        {/* LINKS - New "Pill" Hover Style */}
        <ul className="hidden md:flex gap-2">
          {navLinks.map((item) => (
            <li key={item}>
              <a 
                href={`#${item.toLowerCase()}`} 
                className="px-4 py-2 rounded-full text-sm font-mono text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-300"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        <button className="md:hidden text-gray-300">
          <Menu size={24} />
        </button>

      </div>
    </motion.nav>
  );
};

export default Navbar;