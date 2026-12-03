import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Code2, Plane, Terminal, Layout } from 'lucide-react';
import { Tilt } from 'react-tilt';

const Projects = () => {
  const projects = [
    {
      title: 'CineVerse',
      description: 'A cinematic search engine built with React and Tailwind. Features include real-time debounced search, deep API integration with OMDb, and a custom-built modal system for movie details.',
      tags: ['React', 'Tailwind', 'OMDb API', 'Framer Motion'],
      links: { github: 'https://github.com/Saty-am21-04', demo: 'https://gleeful-otter-43e92e.netlify.app' },
      color: 'from-neon-cyan to-blue-600',
      icon: Code2,
      // 🟢 Real Screenshot
      image: '/images/cineverse.png' 
    },
    {
      title: 'AirNexa',
      description: 'A comprehensive flight booking system built with Java Swing and AWT. Features include ticket booking logic, flight search algorithms, and a secure Admin Panel backed by a MySQL database.',
      tags: ['Java', 'Swing', 'MySQL', 'AWT'],
      links: { github: 'https://github.com/Saty-am21-04', demo: '#' },
      color: 'from-blue-400 to-blue-600',
      icon: Plane,
      // 🟡 Placeholder Gradient (until you have a screenshot)
      image: '/images/airnexa.png' 
    },
    {
      title: 'Cyber Tools Toolkit',
      description: 'A collection of custom python scripts designed for CTF competitions and ethical hacking. Includes tools for Steganography, Caesar Cipher encryption/decryption, and network scanning.',
      tags: ['Python', 'Kali Linux', 'Cryptography', 'Networking'],
      links: { github: 'https://github.com/Saty-am21-04', demo: '#' },
      color: 'from-green-400 to-emerald-600',
      icon: Terminal,
      image: '/images/kali_img1.jpg'
    }    
  ];

  return (
    <section id="projects" className="py-20">
      
      {/* HEADER */}
      <div className="flex items-center gap-4 mb-20">
        <span className="text-neon-cyan font-mono text-xl">02.</span>
        <h2 className="text-3xl md:text-4xl font-bold text-white font-mono">My_Projects</h2>
        <div className="h-[1px] bg-gray-800 flex-grow max-w-xs"></div>
      </div>

      <div className="flex flex-col gap-32">
        {projects.map((project, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-10 items-center`}
          >
            
            {/* 1. PROJECT IMAGE (Interactive 3D Tilt) */}
            <div className="w-full lg:w-3/5 relative group">
              <Tilt options={{ max: 15, scale: 1.02 }}>
                <div className={`relative rounded-xl overflow-hidden aspect-video border border-white/10 ${!project.image.startsWith('/') ? project.image : ''} group-hover:border-white/30 transition-all`}>
                  
                  {/* 🟢 CONDITIONAL RENDERING: Real Image vs Placeholder */}
                  {project.image.startsWith('/') ? (
                    // Show the Screenshot
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover object-top opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                    />
                  ) : (
                    // Show the Placeholder Gradient + Icon
                    <div className="w-full h-full flex items-center justify-center">
                       <project.icon className="w-20 h-20 text-white/50 group-hover:text-white group-hover:scale-110 transition-all duration-500" />
                    </div>
                  )}

                  {/* Colored Glow behind image */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 mix-blend-overlay`}></div>
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-cyber-black/20 group-hover:bg-transparent transition-all duration-300"></div>
                </div>
              </Tilt>
            </div>

            {/* 2. PROJECT INFO */}
            <div className={`w-full lg:w-2/5 flex flex-col ${index % 2 === 0 ? 'items-end text-right' : 'items-start text-left'}`}>
              
              <p className="text-neon-cyan font-mono text-sm mb-2">Featured Project</p>
              <h3 className="text-3xl font-bold text-white mb-6 group-hover:text-neon-cyan transition-colors font-mono">{project.title}</h3>

              <div className="bg-cyber-dark/90 backdrop-blur-md p-6 rounded-lg border border-white/10 shadow-xl mb-6 z-10 hover:border-neon-cyan/50 transition-colors">
                <p className="text-gray-400 text-sm md:text-base font-sans">
                  {project.description}
                </p>
              </div>

              <ul className={`flex flex-wrap gap-4 mb-8 text-sm font-mono text-gray-400 ${index % 2 === 0 ? 'justify-end' : 'justify-start'}`}>
                {project.tags.map(tag => (
                  <li key={tag} className="hover:text-neon-cyan transition-colors">{tag}</li>
                ))}
              </ul>

              <div className="flex gap-6 text-white">
                <a href={project.links.github} target="_blank" rel="noreferrer" className="hover:text-neon-cyan hover:-translate-y-1 transition-all"><Github size={22} /></a>
                {project.links.demo !== '#' && (
                    <a href={project.links.demo} target="_blank" rel="noreferrer" className="hover:text-neon-pink hover:-translate-y-1 transition-all"><ExternalLink size={22} /></a>
                )}
              </div>

            </div>

          </motion.div>
        ))}
      </div>

    </section>
  );
};

export default Projects;