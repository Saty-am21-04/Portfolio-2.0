import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Globe, Terminal, Coffee, FileCode, Braces } from 'lucide-react';

const About = () => {
  // Exact Skills from your HTML
  const skills = [
    { name: 'Java', icon: Coffee, color: 'text-orange-500', border: 'hover:border-orange-500' },
    { name: 'Python', icon: FileCode, color: 'text-yellow-400', border: 'hover:border-yellow-400' },
    { name: 'C++', icon: Braces, color: 'text-blue-500', border: 'hover:border-blue-500' },
    { name: 'Kali Linux', icon: Terminal, color: 'text-red-500', border: 'hover:border-red-500' },
    { name: 'Web Dev', icon: Globe, color: 'text-purple-400', border: 'hover:border-purple-400' },
    { name: 'JavaScript', icon: Code, color: 'text-yellow-300', border: 'hover:border-yellow-300' },
    { name: 'SQL', icon: Database, color: 'text-green-400', border: 'hover:border-green-400' },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="about" className="py-20 relative">
      
      {/* HEADER */}
      <div className="flex items-center gap-4 mb-16">
        <span className="text-neon-lime font-mono text-xl">01.</span>
        <h2 className="text-3xl md:text-4xl font-bold text-white font-mono">About_Me</h2>
        <div className="h-[1px] bg-gray-800 flex-grow max-w-xs"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* LEFT: BIO (Updated with your Text) */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-gray-400 text-lg leading-relaxed space-y-6 font-sans"
        >
          <p>
            Hello! I'm <span className="text-white font-bold">Satyam Mondal</span>, a Computer Science student with a passion for software development and cybersecurity.
          </p>
          <p>
            My journey began with <span className="text-orange-400 font-bold">Java</span> & <span className="text-blue-400 font-bold">C++</span>, building logic-heavy applications like flight booking systems. 
          </p>
          <p>
            Recently, I've expanded into <span className="text-red-500 font-bold">Ethical Hacking</span> using <span className="text-white">Kali Linux</span> and <span className="text-purple-400 font-bold">Web Development</span> to build modern, responsive interfaces.
          </p>
          <p>
            I love solving complex algorithmic problems (DSA) and am currently exploring how secure systems are architected.
          </p>
        </motion.div>

        {/* RIGHT: SKILLS (Updated with your Stack) */}
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 gap-4"
        >
          {skills.map((skill, index) => (
            <motion.div 
              key={index}
              variants={item}
              className={`p-4 bg-cyber-dark border border-gray-800 rounded-xl flex flex-col items-center justify-center gap-3 transition-all duration-300 group ${skill.border} hover:-translate-y-2 hover:shadow-lg`}
            >
              <skill.icon className={`${skill.color} w-8 h-8 group-hover:scale-110 transition-transform`} />
              <span className="font-mono text-sm text-gray-300 group-hover:text-white">{skill.name}</span>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default About;