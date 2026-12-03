import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowUpRight } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 flex flex-col items-center justify-center text-center min-h-[60vh]">
      
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto"
      >
        {/* HEADER */}
        <p className="text-neon-pink font-mono mb-4 text-lg">03. What's Next?</p>
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-8">Get In Touch</h2>
        
        <p className="text-gray-400 text-lg mb-12 leading-relaxed">
          Although I’m currently looking for new opportunities, my inbox is always open. 
          Whether you have a question about my projects, want to collaborate on a cyber-security tool, 
          or just want to say hi, I’ll try my best to get back to you!
        </p>

        {/* THE HOLO BUTTON */}
        <a 
          href="mailto:satyam@example.com" // Replace with your real email later
          className="inline-flex items-center gap-3 px-10 py-5 border-2 border-neon-cyan text-neon-cyan font-bold rounded-md hover:bg-neon-cyan/10 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:-translate-y-1 transition-all duration-300 group"
        >
          <Mail className="group-hover:animate-bounce" />
          <span>Say Hello</span>
        </a>
      </motion.div>


      {/* FOOTER (Built into the bottom) */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="mt-32 text-gray-500 font-mono text-xs"
      >
        <p className="flex items-center gap-2 hover:text-neon-lime transition-colors cursor-pointer">
          Built with React & Framer Motion <ArrowUpRight size={14} />
        </p>
        <p className="mt-2 text-gray-600">© 2025 Satyam. All systems operational.</p>
      </motion.div>

    </section>
  );
};

export default Contact;