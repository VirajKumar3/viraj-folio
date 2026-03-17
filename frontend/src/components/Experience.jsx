import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    title: 'Software Developer Intern',
    company: 'DiArch Go',
    period: '2026',
    desc: 'Optimized MERN architecture for better scalability and performance. UI consistency achievement across multi-platform dashboards.'
  }
];

const Experience = () => {
  return (
    <div className="section-container relative">
      <div className="mb-16">
        <span className="mono text-brand mb-4 block">Timeline</span>
        <h2 className="text-[14vw] leading-none italic font-cabinet font-black uppercase">EXPERIENCE</h2>
      </div>

      <div className="flex flex-col gap-12 max-w-5xl">
        {experiences.map((exp, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: idx * 0.1 }}
            className="group relative flex flex-col md:flex-row gap-8 items-start border-b border-white/5 pb-12 hover:border-brand transition-colors duration-500 interactive"
          >
            <div className="w-24">
              <span className="mono text-zinc-600 group-hover:text-brand transition-colors">{exp.period}</span>
            </div>
            
            <div className="flex-1">
              <h3 className="text-4xl md:text-5xl font-cabinet font-black mb-2 flex items-baseline gap-4">
                {exp.title} 
                <span className="text-xl md:text-2xl text-zinc-700 italic font-medium">@ {exp.company}</span>
              </h3>
              <p className="text-lg md:text-xl text-zinc-400 font-satoshi leading-relaxed max-w-3xl">
                {exp.desc}
              </p>
            </div>

            {/* Hover Indicator */}
            <div className="absolute right-0 top-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
               <div className="w-8 h-8 rounded-full border border-brand flex items-center justify-center">
                 <div className="w-2 h-2 rounded-full bg-brand" />
               </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
