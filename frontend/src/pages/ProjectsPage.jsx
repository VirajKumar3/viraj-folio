import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { Link } from 'react-router-dom';

const allProjects = [
  {
    title: 'Clara Med System',
    description: 'A comprehensive medical administration system. Integrated Razorpay API for seamless payments and implemented secure JWT-based authentication for user roles.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/VirajKumar3/ClaraMed',
    live: '#',
    year: '2024'
  },
  {
    title: 'Enterprise CRM',
    description: 'Contributed to an Enterprise CRM with superadmin role capabilities, organization switching natively built, and advanced data visualization charts.',
    tech: ['React', 'Node.js', 'Tailwind', 'Chart.js'],
    github: 'https://github.com/Shrey327/CRM',
    live: '#',
    year: '2024'
  },
  {
    title: 'Help Desk System',
    description: 'A clean, responsive ticketing interface built with Vanilla JavaScript and Utility-first CSS, focusing on optimal user experience and fast loading times.',
    tech: ['Vanilla JS', 'CSS', 'HTML5', 'REST API'],
    github: 'https://github.com/VirajKumar3/Helpdesk',
    live: '#',
    year: '2023'
  },
  {
    title: 'Gesture Control & Mouse API',
    description: 'A Python-based AI application that uses computer vision to track hand movements and control the system mouse without physical contact.',
    tech: ['Python', 'OpenCV', 'MediaPipe', 'PyAutoGUI'],
    github: 'https://github.com/VirajKumar3/Gesture_control_python',
    live: '#',
    year: '2023'
  },
  {
    title: 'Job Portal Platform',
    description: 'A full-stack job portal allowing recruiters to post jobs and candidates to apply. Features user authentication and role management.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    github: 'https://github.com/VirajKumar3/Jobportal',
    live: '#',
    year: '2023'
  },
  {
    title: 'Spotify Web Clone',
    description: 'A frontend replica of the Spotify web player featuring a responsive music player UI, playlist layouts, and modern CSS grid architectures.',
    tech: ['React', 'CSS Modules', 'Framer Motion'],
    github: 'https://github.com/VirajKumar3/SpotifyClone',
    live: '#',
    year: '2023'
  },
  {
    title: 'Registration Form with RBAC',
    description: 'A secure authentication system implementing Role-Based Access Control (RBAC), preventing unauthorized access to protected routes.',
    tech: ['Node.js', 'Express', 'JWT', 'MongoDB'],
    github: 'https://github.com/LPU-9P153/RegistrationFormRBAC',
    live: '#',
    year: '2023'
  },
  {
    title: 'PadhBhiLiyaKar',
    description: 'A productivity and study-focus application designed to help students manage their study sessions and track progress.',
    tech: ['React', 'Node.js', 'Tailwind'],
    github: 'https://github.com/VirajKumar3/PadhBhiLiyaKar',
    live: '#',
    year: '2023'
  },
  {
    title: 'Boyer-Moore Voting Algorithm',
    description: 'An educational implementation of the Boyer-Moore majority vote algorithm for finding the majority element in an array with O(1) space complexity.',
    tech: ['C++', 'Data Structures', 'Algorithms'],
    github: 'https://github.com/VirajKumar3/Boyer-Moore-Voting-Algorithm',
    live: '#',
    year: '2022'
  },
  {
    title: 'Operating System Simulation',
    description: 'A collaborative project simulating core Operating System concepts like process scheduling algorithms, deadlock handling, and memory management.',
    tech: ['C', 'OS Concepts', 'Multithreading'],
    github: 'https://github.com/sureshsau/os_project',
    live: '#',
    year: '2022'
  }
];

const ProjectsPage = () => {
  return (
    <div className="relative w-full min-h-screen pt-24 pb-20 bg-transparent">
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-[-1] bg-slate-50 dark:bg-slate-900 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(59,130,246,0.15),rgba(255,255,255,0))] transition-colors duration-500"></div>
      
      {/* Navbar Minimal */}
      <nav className="fixed top-4 left-4 right-4 z-50 glass rounded-full max-w-7xl mx-auto">
        <div className="px-6 sm:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-slate-900 dark:hover:text-white transition-colors group font-medium">
              <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-blue-600">
              Viraj Kumar Singh
            </span>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 mt-8"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white mb-4">All Projects & Code</h1>
          <div className="h-1 w-20 bg-blue-500 rounded-full"></div>
          <p className="mt-6 text-slate-600 dark:text-slate-400 max-w-2xl text-lg">
            A comprehensive list of my software engineering projects, open-source contributions, and personal experiments over the years.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allProjects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-8 rounded-[32px] hover:bg-slate-200/50 dark:hover:bg-white/10 transition-all duration-300 flex flex-col h-full group border border-slate-300 dark:border-white/5 shadow-2xl saturate-150"
            >
              <div className="flex justify-between items-start mb-6">
                <span className="px-3 py-1 bg-blue-100 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 text-xs font-bold rounded-full border border-blue-200 dark:border-blue-500/20 shadow-sm">
                  {project.year}
                </span>
                <div className="flex gap-3">
                  <a href={project.github} className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                    <Github size={20} />
                  </a>
                  <a href={project.live} className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed flex-grow mb-6">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((tech, i) => (
                  <span key={i} className="text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-200/50 dark:bg-white/5 px-2.5 py-1 rounded-md border border-slate-300 dark:border-white/10">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
