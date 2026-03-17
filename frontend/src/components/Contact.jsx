import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, Github, Linkedin, Code, Instagram, Facebook } from 'lucide-react';

const Contact = () => {
  return (
    <div className="section-container relative flex flex-col justify-center items-center text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
        className="mb-12"
      >
        <h2 className="text-[14vw] font-cabinet font-black leading-none tracking-tighter uppercase">
          LET'S <span className="text-brand italic text-outline">BUILD</span>
        </h2>
      </motion.div>

      <div className="flex flex-col md:flex-row gap-12 items-center mb-16">
        <Link to="/contact-form" className="group flex flex-col items-center gap-4 relative z-20">
          <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-all duration-500">
            <Mail size={24} className="text-white" />
          </div>
          <span className="mono text-zinc-500 group-hover:text-white transition-colors underline decoration-brand decoration-2 underline-offset-8">
            virajkumar995512@gmail.com
          </span>
        </Link>

        <div className="flex gap-6">
          {[
            { icon: <Github size={20} />, href: "https://github.com/virajkumar3" },
            { icon: <Linkedin size={20} />, href: "https://linkedin.com/in/viraj83409955" },
            { icon: <Code size={20} />, href: "https://leetcode.com/u/virajkumar995512/" },
            { icon: <Instagram size={20} />, href: "https://www.instagram.com/_viraj_kumar_singh_/" },
            { icon: <Facebook size={20} />, href: "https://www.facebook.com/profile.php?id=100026018626882" }
          ].map((social, i) => (
            <a 
              key={i}
              href={social.href} 
              target="_blank" 
              rel="noreferrer"
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand hover:border-brand transition-all duration-500 interactive"
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      <div className="mono text-zinc-700 text-xs tracking-[0.4em] uppercase">
        Based in India — Available Worldwide
      </div>

      {/* Footer Label */}
      <footer className="absolute bottom-8 left-0 right-0 py-4 opacity-20 pointer-events-none">
        <p className="mono text-[10px]">
          © 2026 VIRAJ KUMAR. ALL RIGHTS RESERVED.
        </p>
      </footer>
    </div>
  );
};

export default Contact;
