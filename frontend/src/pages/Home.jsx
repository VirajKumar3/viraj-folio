import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ExternalLink, Download, Code, Cpu, Globe, Database, Server, Smartphone, Layout, Send } from 'lucide-react';
import Odometer from 'react-odometerjs';
import 'odometer/themes/odometer-theme-minimal.css'; 

import Hero from '../components/Hero';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Education from '../components/Education';
import Certifications from '../components/Certifications';
import Contact from '../components/Contact';
import Shell from '../components/Shell';

function Home() {
  return (
    <Shell>
      <Hero id="home" />
      <Experience id="experience" />
      <Projects id="work" />
      <Skills id="skills" />
      <Education id="education" />
      <Certifications id="certifications" />
      <Contact id="contact" />
    </Shell>
  );
}

export default Home;
