import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const projects = [
  {
    title: 'Clara Med',
    role: 'Full-Stack Developer',
    category: 'Full-Stack / Healthcare',
    desc: 'Improved System Responsiveness using WebSockets for real-time updates. Reduction in Admin Effort via REST API optimization.',
    image: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=800&h=450',
  },
  {
    title: 'Gesture Control',
    role: 'AI Researcher',
    category: 'Python / Computer Vision',
    desc: 'Human-computer interaction using hand gestures, powered by OpenCV and MediaPipe.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800&h=450',
  },
  {
    title: 'Spotify Clone',
    role: 'Frontend Developer',
    category: 'React / UI Design',
    desc: 'Pixel-perfect music streaming interface with real-time playback synchronization.',
    image: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=800&h=450',
  }
];

const Projects = () => {
  return (
    <div className="section-container relative">
      <div className="mb-12">
        <span className="mono text-brand mb-4 block">Selected Works</span>
        <h2 className="text-[14vw] leading-none italic font-cabinet font-black uppercase">PROJECTS</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl">
        {projects.map((project, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: idx * 0.1 }}
            className="group relative aspect-video rounded-[1.5rem] border border-white/10 overflow-hidden bg-zinc-900 interactive"
          >
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            
            <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-center p-8 text-center">
              <span className="mono text-brand mb-2">{project.category}</span>
              <h3 className="text-2xl md:text-3xl font-cabinet font-black text-white mb-4">{project.title}</h3>
              <p className="text-zinc-400 font-satoshi text-xs md:text-sm leading-relaxed max-w-sm mx-auto">
                {project.desc}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] mono text-zinc-300">
                  {project.role}
                </span>
              </div>
            </div>
            
            {/* Border Glow */}
            <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 transition-all duration-500 rounded-[1.5rem]" />
          </motion.div>
        ))}
      </div>

      <div className="mt-12 flex justify-end">
         <Link 
           to="/archive" 
           className="mono text-zinc-500 hover:text-brand transition-colors flex items-center gap-4 group interactive"
         >
           View All Archive
           <div className="w-8 h-[1px] bg-zinc-800 group-hover:bg-brand group-hover:w-16 transition-all duration-500" />
         </Link>
      </div>
    </div>
  );
};

export default Projects;
