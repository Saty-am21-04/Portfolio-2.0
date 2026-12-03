import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import { motion } from 'framer-motion';
import { Tilt } from 'react-tilt';
import { Github, Linkedin, Mail, Terminal, ExternalLink } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-32 pb-20 relative">
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
        
        {/* LEFT SIDE: TEXT */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Cyber Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-cyan/10 border border-neon-cyan/50 mb-6">
            <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse"></span>
            <span className="text-neon-cyan font-mono text-xs tracking-widest uppercase">
              System Online
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-blue-500 to-neon-pink animate-gradient">Satyam</span>
          </h1>

          <div className="text-2xl md:text-3xl text-gray-400 font-mono mb-8 h-10 flex items-center gap-2">
            <span>I build</span>
            <TypeAnimation
              sequence={[
                'Cyber Security Tools',
                2000,
                'React Applications',
                2000,
                'Full Stack Systems',
                2000,
              ]}
              wrapper="span"
              speed={50}
              className="text-neon-lime font-bold"
              repeat={Infinity}
            />
          </div>

          <p className="text-gray-400 max-w-lg mb-8 text-lg leading-relaxed border-l-2 border-gray-700 pl-4">
            Transforming complex problems into elegant, secure code. 
            Focused on creating intuitive experiences with a security-first mindset.
          </p>

          <div className="flex gap-6 mt-12">
            <a href="https://github.com/Saty-am21-04" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white hover:scale-110 transition-transform">
                <Github size={28} />
            </a>
            <a href="https://www.linkedin.com/in/satyam-mondal-b40316252/" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-400 hover:scale-110 transition-transform">
                <Linkedin size={28} />
            </a>
            <a href="mailto:satyammondal221@gmail.com" className="text-gray-400 hover:text-neon-pink hover:scale-110 transition-transform">
                <Mail size={28} />
            </a>
          </div>
        </motion.div>


        {/* RIGHT SIDE: THE "ALIVE" CARD */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center relative"
        >
            {/* Background Glow behind card */}
            <div className="absolute inset-0 bg-gradient-to-tr from-neon-cyan/20 to-neon-pink/20 rounded-full blur-[100px]"></div>

            <Tilt className="w-full max-w-md" options={{ max: 15, scale: 1.02, speed: 400 }}>
                {/* GLASS CARD CONTAINER */}
                <div className="relative bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                    
                    {/* TOP BAR (Mac/Browser style) */}
                    <div className="h-8 bg-white/5 border-b border-white/5 flex items-center px-4 gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                        <div className="ml-auto text-xs text-gray-500 font-mono">bash --v</div>
                    </div>

                    {/* MAIN CONTENT AREA */}
                    <div className="p-6 font-mono text-sm relative min-h-[300px] flex flex-col justify-between">
                        
                        {/* SCANLINE ANIMATION */}
                        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-neon-cyan/5 to-transparent h-[10px] w-full animate-scan"></div>

                        {/* CODE SNIPPET */}
                        <div className="space-y-2 z-10">
                            <div className="text-gray-500">// Initiating Portfolio...</div>
                            <div className="flex gap-2">
                                <span className="text-neon-pink">const</span>
                                <span className="text-white">user</span>
                                <span className="text-neon-pink">=</span>
                                <span className="text-yellow-400">{'{'}</span>
                            </div>
                            <div className="pl-4 text-white">
                                name: <span className="text-green-400">'Satyam Mondal'</span>,
                            </div>
                            <div className="pl-4 text-white">
                                role: <span className="text-green-400">'Developer'</span>,
                            </div>
                            <div className="pl-4 text-white">
                                location: <span className="text-green-400">'India'</span>,
                            </div>
                            <div className="pl-4 text-white">
                                skills: <span className="text-yellow-400">['React', 'Security', 'Design']</span>
                            </div>
                            <div className="text-yellow-400">{'}'};</div>
                        </div>

                        {/* BOTTOM STATUS */}
                        <div className="mt-8 pt-4 border-t border-white/10 flex justify-between items-center">
                             <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                <span className="text-xs text-gray-400">Server: Online</span>
                             </div>
                             <div className="text-xs text-neon-cyan">v2.0.1</div>
                        </div>
                    </div>
                </div>
            </Tilt>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;