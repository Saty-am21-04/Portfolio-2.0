import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Copy, Check, MapPin, ArrowUpRight } from 'lucide-react';
import { profileModel } from '../models/profileModel';

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profileModel.email);
      } else {
        throw new Error('Clipboard API unavailable');
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = profileModel.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (ok) {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }
      } catch {
        setCopied(false);
      }
    }
  };

  return (
    <section
      id="contact"
      className="py-20 flex flex-col items-center justify-center text-center min-h-[60vh]"
    >
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl mx-auto"
      >
        <p className="text-neon-pink font-mono mb-3 text-base">
          04. What&apos;s Next?
        </p>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
          Get In Touch
        </h2>

        <p className="text-gray-300/90 text-base sm:text-lg mb-10 leading-relaxed">
          I&apos;m currently open to backend &amp; full-stack internships, team
          collaborations, and security-minded engineering projects. Drop an email
          anytime and I&apos;ll get back to you promptly.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${profileModel.email}`}
            className="inline-flex items-center gap-3 px-8 py-4 border-2 border-neon-cyan text-neon-cyan font-mono font-bold rounded-lg hover:bg-neon-cyan/10 hover:shadow-[0_0_30px_rgba(0,240,255,0.25)] hover:-translate-y-0.5 transition-all duration-300 group"
          >
            <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span>Say Hello</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 px-5 py-4 rounded-lg border border-white/15 bg-white/5 text-gray-200 hover:border-neon-pink/60 font-mono text-sm transition-colors"
          >
            {copied ? (
              <>
                <Check size={16} className="text-neon-lime" />
                <span className="text-neon-lime">Copied!</span>
              </>
            ) : (
              <>
                <Copy size={16} />
                <span>{profileModel.email}</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-8 inline-flex items-center gap-2 text-xs font-mono text-gray-400">
          <MapPin size={14} className="text-neon-pink" />
          <span>{profileModel.location}</span>
        </div>
      </motion.div>

      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.25, duration: 0.7 }}
        className="mt-28 text-gray-500 font-mono text-xs flex flex-col items-center gap-2"
      >
        <a
          href="https://github.com/Saty-am21-04"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 hover:text-neon-lime transition-colors"
        >
          <span>Built with React, Tailwind CSS &amp; Framer Motion</span>
          <ArrowUpRight size={14} />
        </a>
        <p className="text-gray-600">
          © {new Date().getFullYear()} {profileModel.fullName} ·{' '}
          {profileModel.brand.full}
        </p>
      </motion.footer>
    </section>
  );
};

export default Contact;
