import React from 'react';
import { motion } from 'framer-motion';

const skillGroups = [
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'Vite', 'Tailwind', 'Framer Motion']
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express', 'MongoDB', 'JWT', 'WebSockets']
  },
  {
    title: 'Tools',
    skills: ['Git', 'Docker', 'AWS', 'Firebase', 'Postman']
  },
  {
    title: 'AI / ML',
    skills: ['OpenAI', 'Gemini', 'LangChain', 'Prompting']
  }
];

const Skills = () => {
  return (
    <div className="section-container relative">
      <div className="mb-16">
        <span className="mono text-brand mb-4 block">Abilities</span>
        <h2 className="text-[14vw] leading-none italic font-cabinet font-black uppercase">EXPERTISE</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 max-w-7xl">
        {skillGroups.map((group, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: idx * 0.1 }}
            className="flex flex-col gap-6"
          >
            <h3 className="text-2xl font-cabinet font-black text-white flex items-center gap-4 group">
               <div className="w-2 h-2 rounded-full bg-brand" />
               {group.title}
            </h3>
            
            <ul className="space-y-4">
              {group.skills.map((skill, sIdx) => (
                <li key={sIdx} className="mono text-zinc-500 hover:text-white transition-colors cursor-default flex items-center gap-4 group">
                  <div className="w-4 h-[1px] bg-zinc-800 group-hover:bg-brand transition-all" />
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <div className="absolute bottom-12 right-12 hidden lg:block pointer-events-none opacity-5">
        <h2 className="text-[12vw] font-cabinet font-black leading-none">SYSTEMS</h2>
      </div>
    </div>
  );
};

export default Skills;
