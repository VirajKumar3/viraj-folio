import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import CVModal from './CVModal';

const Hero = () => {
  const [isCVOpen, setIsCVOpen] = useState(false);

  return (
    <div className="section-container relative overflow-hidden">
      {/* Background Blobs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/4 w-[60vw] h-[60vw] bg-brand rounded-full blur-[120px] mix-blend-soft-light pointer-events-none"
      />

      <div className="relative z-10 flex flex-col justify-center pt-24 md:pt-32">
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

      {/* Full Right Button - Fixed Bottom Right of the Hero section */}
      <div className="absolute bottom-12 right-12 z-20">
        <motion.button 
          onClick={() => setIsCVOpen(true)}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          whileHover={{ 
            scale: 1.05,
            boxShadow: "0 0 25px rgba(var(--brand-rgb), 0.4)",
            borderColor: "rgba(var(--brand-rgb), 0.5)"
          }}
          whileTap={{ scale: 0.95 }}
          className="group flex items-center gap-3 bg-zinc-900/50 backdrop-blur-md border border-white/10 px-6 py-3 rounded-xl mono text-[10px] text-white transition-all duration-300"
        >
          <FileText size={14} className="group-hover:text-brand transition-colors" />
          <span className="group-hover:translate-x-0.5 transition-transform uppercase">View CV</span>
        </motion.button>
      </div>

      {/* Floating Watermark */}
      <div className="absolute right-[-5vw] top-1/2 -translate-y-1/2 rotate-90 hidden lg:block pointer-events-none opacity-5">
        <h2 className="text-[15vw] font-cabinet font-black leading-none">PORTFOLIO</h2>
      </div>

      {/* CV Modal */}
      <CVModal isOpen={isCVOpen} onClose={() => setIsCVOpen(false)} />
    </div>
  );
};

export default Hero;
