import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div className="section-container relative overflow-hidden">
      {/* Mesh Blob for Depth */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/4 w-[60vw] h-[60vw] bg-brand rounded-full blur-[120px] mix-blend-soft-light pointer-events-none"
      />

      <div className="relative z-10 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="mb-8"
        >
          <span className="mono text-brand">Systems Architect</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
          className="text-[14vw] leading-[0.8] mb-12"
        >
          <div className="block">VIRAJ</div>
          <div className="block text-outline italic">KUMAR</div>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
          className="max-w-[28rem]"
        >
          <p className="text-xl md:text-2xl text-zinc-400 font-satoshi leading-relaxed">
            Building high-performance interfaces and scalable systems with a focus on cinematic user experiences. MERN Specialist & AI Enthusiast.
          </p>
          
          <div className="mt-12 flex items-center gap-8">
            <div className="w-12 h-[1px] bg-brand" />
            <span className="mono text-zinc-500">Scroll to Explore</span>
          </div>
        </motion.div>
      </div>

      {/* Side Label */}
      <div className="absolute right-[-5vw] top-1/2 -translate-y-1/2 rotate-90 hidden lg:block pointer-events-none opacity-5">
        <h2 className="text-[15vw] font-cabinet font-black leading-none">PORTFOLIO</h2>
      </div>
    </div>
  );
};

export default Hero;

