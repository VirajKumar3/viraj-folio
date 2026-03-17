import React from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Header = ({ onMenuToggle, isMenuOpen }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-[60] py-6 px-8 md:px-12 flex justify-between items-center bg-transparent backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="font-cabinet font-black text-2xl md:text-3xl tracking-tighter cursor-pointer interactive"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        AV<span className="text-brand">.</span>
      </motion.div>

      <div className="flex items-center gap-6 group cursor-pointer" onClick={onMenuToggle}>
        <div className="hidden md:block overflow-hidden h-4">
          <motion.span 
            animate={{ y: isMenuOpen ? -20 : 0 }}
            className="mono text-[10px] text-zinc-500 group-hover:text-brand transition-colors duration-300 block"
          >
            MENU
          </motion.span>
          <motion.span 
            animate={{ y: isMenuOpen ? -20 : 0 }}
            className="mono text-[10px] text-brand block"
          >
            CLOSE
          </motion.span>
        </div>
        
        <button className="w-12 h-12 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-2xl flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-all duration-500 interactive overflow-hidden relative">
          <motion.div
            animate={{ rotate: isMenuOpen ? 90 : 0 }}
            className="relative w-5 h-5 flex items-center justify-center"
          >
            <motion.div 
              animate={{ opacity: isMenuOpen ? 0 : 1 }}
              className="absolute"
            >
              <Menu size={20} className="text-white" />
            </motion.div>
            <motion.div 
              animate={{ opacity: isMenuOpen ? 1 : 0 }}
              className="absolute"
            >
              <X size={20} className="text-white" />
            </motion.div>
          </motion.div>
        </button>
      </div>
    </header>
  );
};

export default Header;
