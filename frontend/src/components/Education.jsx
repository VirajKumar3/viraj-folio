import React from 'react';
import { motion } from 'framer-motion';

export const certificationEvents = [
  {
    title: 'The Bits and Bytes of Computer Networking',
    institution: 'Google',
    date: '2024',
    details: 'Fundamental concepts of networking, protocols, and troubleshooting. Verified by Coursera.',
    image: '/certs/google-networking.png',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/QR9ACM7EEWMD'
  },
  {
    title: 'Master Generative AI & GenAI tools',
    institution: 'Udemy',
    date: '2025',
    details: 'Mastering ChatGPT, Midjourney, and LLM orchestration.',
    image: '/certs/genai-ude.png',
    verifyUrl: 'https://springboard.udemy.com/certificate/UC-5da9a0b7-6fd1-45f0-937a-9729e2b033e0/'
  },
  {
    title: 'Basics of Data Structures and Algorithms',
    institution: 'Simplilearn',
    date: '2025',
    details: 'Fundamental concepts of DS & Algorithms using Java/C++. Verified by Simplilearn.',
    image: '/certs/dsa-simplilearn.png',
    verifyUrl: 'https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIzMzczIiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvNzg4ODgyNV81NzU2MTIwMTczOTIxNTg3MzMwNi5wbmciLCJ1c2VybmFtZSI6IlZpcmFqIEt1bWFyIn0%3D&utm_source=shared-certificate&utm_medium=lms&utm_campaign=shared-certificate-promotion&referrer=https%3A%2F%2Flms.simplilearn.com%2Fdashboard%2Fcertificate&%24web_only=true&_branch_match_id=1416052697233292726&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXL87MLcjJ1EssKNDLyczL1k%2FVDy83zC3yMPEIDkyyrytKTUstKsrMS49PKsovL04tsvUBqkpN8cwDAOFRefNBAAAA'
  },
  {
    title: 'Excel Automation using ChatGPT',
    institution: 'Simplilearn',
    date: '2023',
    details: 'Leveraging AI for advanced spreadsheet automation and data analysis. Verified by Simplilearn.',
    image: '/certs/excel-simplilearn.png',
    verifyUrl: 'https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIzMjY5IiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvdGh1bWJfNDYwOTY0NV8xNjk4NTA4NTgwLnBuZyIsInVzZXJuYW1lIjoiVmlyYWogS3VtYXIifQ%3D%3D&utm_source=shared-certificate&utm_medium=lms&utm_campaign=shared-certificate-promotion&referrer=https%3A%2F%2Flms.simplilearn.com%2Fdashboard%2Fcertificate&%24web_only=true&_branch_match_id=1416052697233292726&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXL87MLcjJ1EssKNDLyczL1k%2FVTwrzSomM9PMIDkyyrytKTUstKsrMS49PKsovL04tsvUBqkpN8cwDAMQHhR1BAAAA'
  },
  {
    title: 'Legacy Responsive Web Design V8',
    institution: 'freeCodeCamp',
    date: '2023',
    details: 'Modern web design principles and responsive UI development (300 hours).',
    image: '/certs/fcc-webdesign.png',
    verifyUrl: 'https://www.freecodecamp.org/certification/fccd7b91b57-f87b-459a-a3f8-65c6d5a86299/responsive-web-design'
  },
  {
    title: 'Computer Communications Specialization',
    institution: 'University of Colorado',
    date: '2024',
    details: 'Comprehensive specialization covering all layers of computer networks (4-course sequence).',
    image: '/certs/cu-communications.png',
    verifyUrl: 'https://coursera.org/verify/specialization/1T8OFE8ICTM9'
  },
  {
    title: 'Digital Systems: From Logic Gates to Processors',
    institution: 'Universitat Autònoma de Barcelona',
    date: '2024',
    details: 'Architecture of digital systems from basic logic to CPU design. Verified by Coursera.',
    image: '/certs/digital-systems.png',
    verifyUrl: 'https://coursera.org/verify/1USS0GRRSYPV'
  },
  {
    title: 'Introduction to Hardware and Operating Systems',
    institution: 'IBM',
    date: '2024',
    details: 'Core principles of computer hardware and OS kernel functions. Earned with Honors. Verified by Coursera.',
    image: '/certs/hardware-os.png',
    verifyUrl: 'https://coursera.org/verify/1EGGR4BUQ1ZM'
  },
  {
    title: 'Fundamentals of Network Communication',
    institution: 'University of Colorado',
    date: '2024',
    details: 'Core concepts of network communication layers and protocols. Verified by Coursera.',
    image: '/certs/fundamentals-cu.png',
    verifyUrl: 'https://coursera.org/verify/RFNMU0RRDR2Q'
  },
  {
    title: 'TCP/IP and Advanced Topics',
    institution: 'University of Colorado',
    date: '2024',
    details: 'Advanced network protocols and routing algorithms. Verified by Coursera.',
    image: '/certs/tcpip-cu.png',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/8NRGJYZ3B6Y0'
  },
  {
    title: 'Packet Switching Networks and Algorithms',
    institution: 'University of Colorado',
    date: '2024',
    details: 'Deep dive into packet switching architectures and performance. Verified by Coursera.',
    image: '/certs/packet-switching.png',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/1AGE1XEZ9ZHW'
  },
  {
    title: 'Peer-to-Peer Protocols and Local Area Networks',
    institution: 'University of Colorado',
    date: '2024',
    details: 'Distributed systems and local area network technologies. Verified by Coursera.',
    image: '/certs/p2p-cu.png',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/0JCTRSJZV04X'
  }
];

const educationData = [
  {
    degree: 'B.Tech Computer Science',
    institution: 'Lovely Professional University',
    period: '2023 - 2027',
  },
  {
    degree: 'Intermediate ',
    institution: 'Baldwin Academy',
    period: '2020 - 2022',
  },
  {
    degree: 'Matriculation ',
    institution: 'St. Anne\'s High School',
    period: '2018 - 2020',
  }
];

const Education = () => {
  return (
    <div className="section-container relative pt-32 md:pt-40 pb-48">
      <div className="mb-16 pl-8">
        <span className="mono text-brand mb-4 block">Foundations</span>
        <h2 className="text-[14vw] leading-none italic font-cabinet font-black uppercase tracking-tighter">EDUCATION</h2>
      </div>

      <div className="flex flex-col gap-8 max-w-5xl">
        {educationData.map((edu, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: idx * 0.1 }}
            className="group relative border-l border-white/10 pl-8 pb-6 last:pb-0 interactive"
          >
            {}
            <div className="absolute left-[-5px] top-0 w-[9px] h-[9px] rounded-full bg-brand" />
            
            <div className="flex flex-col gap-2">
              <span className="mono text-zinc-600 group-hover:text-brand transition-colors text-xs">{edu.period}</span>
              <h3 className="text-2xl md:text-3xl font-cabinet font-black text-white">
                {edu.degree}
              </h3>
              <h4 className="text-lg md:text-xl text-zinc-500 italic">
                {edu.institution}
              </h4>
            </div>
          </motion.div>
        ))}
      </div>
      
      {}
      <div className="absolute bottom-24 right-0 opacity-[0.015] pointer-events-none hidden lg:block">
        <h2 className="text-[15vw] font-cabinet font-black leading-none uppercase">LEARN</h2>
      </div>
    </div>
  );
};

export default Education;
