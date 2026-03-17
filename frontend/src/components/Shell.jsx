import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './Header';
import MenuOverlay from './MenuOverlay';
import SectionProgress from './SectionProgress';
import MeshBackground from './MeshBackground';
import PageLoader from './PageLoader';

const sections = ['home', 'experience', 'projects', 'skills', 'education', 'certifications', 'contact'];

const Shell = ({ children }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);

  const handleScroll = useCallback((delta) => {
    if (isScrolling || isMenuOpen) return;
    
    if (delta > 30 && activeIndex < sections.length - 1) {
      setIsScrolling(true);
      setActiveIndex(prev => prev + 1);
      setTimeout(() => setIsScrolling(false), 1200);
    } else if (delta < -30 && activeIndex > 0) {
      setIsScrolling(true);
      setActiveIndex(prev => prev - 1);
      setTimeout(() => setIsScrolling(false), 1200);
    }
  }, [activeIndex, isScrolling, isMenuOpen]);

  useEffect(() => {
    const onWheel = (e) => handleScroll(e.deltaY);
    window.addEventListener('wheel', onWheel);
    return () => window.removeEventListener('wheel', onWheel);
  }, [handleScroll]);

  return (
    <>
      <AnimatePresence>
        {!isLoaded && <PageLoader onComplete={() => setIsLoaded(true)} />}
      </AnimatePresence>

      <div className="bg-bg text-white min-h-screen overflow-hidden selection:bg-brand/30">
        <MeshBackground />
        
        <Header 
          isMenuOpen={isMenuOpen} 
          onMenuToggle={() => setIsMenuOpen(!isMenuOpen)} 
        />
        
        <MenuOverlay 
          isOpen={isMenuOpen} 
          onClose={() => setIsMenuOpen(false)} 
          onSelect={(id) => {
            const index = sections.indexOf(id);
            if (index !== -1) setActiveIndex(index);
          }}
        />

        <main className="relative z-10 w-full h-screen">
          {sections.map((sectionId, index) => (
            <AnimatePresence key={sectionId}>
              {index === activeIndex && (
                <motion.div
                  initial={{ opacity: 0, scale: 1.1, y: 100 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -100 }}
                  transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                  className="absolute inset-0 w-full h-full"
                >
                  {idToComponent(sectionId, children)}
                </motion.div>
              )}
            </AnimatePresence>
          ))}
        </main>

        <SectionProgress current={activeIndex} total={sections.length} />
      </div>
    </>
  );
};

const idToComponent = (id, children) => {
  const childArray = React.Children.toArray(children);
  return childArray.find(child => child.props.id === id) || childArray[sections.indexOf(id)];
};

export default Shell;
