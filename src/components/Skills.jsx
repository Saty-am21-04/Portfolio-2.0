import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Globe,
  Layers,
  Database,
  Wrench,
} from 'lucide-react';
import { skillCategories } from '../models/skillsModel';

const categoryIcons = {
  'core-languages': Code2,
  'web-languages': Globe,
  frameworks: Layers,
  databases: Database,
  'tools-platforms': Wrench,
};

const accentStyles = {
  cyan: {
    border: 'hover:border-neon-cyan/50',
    icon: 'text-neon-cyan',
    badge: 'border-neon-cyan/30 text-neon-cyan bg-neon-cyan/10',
  },
  pink: {
    border: 'hover:border-neon-pink/50',
    icon: 'text-neon-pink',
    badge: 'border-neon-pink/30 text-neon-pink bg-neon-pink/10',
  },
  lime: {
    border: 'hover:border-neon-lime/50',
    icon: 'text-neon-lime',
    badge: 'border-neon-lime/30 text-neon-lime bg-neon-lime/10',
  },
};

const Skills = () => {
  return (
    <section id="skills" className="py-20 relative">
      <div className="flex items-center gap-4 mb-14">
        <span className="text-neon-pink font-mono text-xl">02.</span>
        <h2 className="text-3xl md:text-4xl font-bold text-white font-mono">
          Skills_Inventory
        </h2>
        <div className="h-[1px] bg-gray-800 flex-grow max-w-xs" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, idx) => {
          const Icon = categoryIcons[category.id] || Code2;
          const style = accentStyles[category.accent] || accentStyles.cyan;
          const isWide = idx === skillCategories.length - 1;

          return (
            <motion.article
              key={category.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className={`p-6 rounded-2xl bg-cyber-dark/85 backdrop-blur-md border border-white/10 ${style.border} transition-all duration-300 flex flex-col justify-between ${
                isWide ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                    <Icon className={`w-5 h-5 ${style.icon}`} />
                  </div>
                  <h3 className="text-lg font-mono font-bold text-white">
                    {category.title}
                  </h3>
                </div>
                <p className="text-sm text-gray-400 mb-5 font-sans">
                  {category.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {category.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/50 border border-white/10 text-sm font-mono text-gray-200 hover:border-white/30 transition-colors"
                  >
                    <span>{skill.name}</span>
                    {skill.tag !== 'Core' && skill.tag !== 'Web' && (
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded border uppercase tracking-wider ${style.badge}`}
                      >
                        {skill.tag}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
