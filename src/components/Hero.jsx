import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ParticleNetwork from './ParticleNetwork';
import GooeyCursor from './GooeyCursor';
import MagneticText from './MagneticText';

const easeOutExpo = [0.16, 1, 0.3, 1];

// Card Animation Variants
const cardVariants = {
  hidden: { x: 30, opacity: 0 },
  visible: (custom) => ({
    x: 0,
    opacity: 1,
    transition: { delay: custom, duration: 1.2, ease: easeOutExpo }
  })
};

const Hero = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString('en-US', { hour12: false }));

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString('en-US', { hour12: false }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen w-full bg-black text-white overflow-hidden font-jetbrains">
      <ParticleNetwork />
      <GooeyCursor />

      {/* Main Grid Layout */}
      <div className="relative z-10 w-full max-w-[1920px] mx-auto grid grid-cols-1 xl:grid-cols-[1fr_520px] gap-12 xl:gap-24 h-full min-h-screen px-6 md:px-12 pt-32 pb-24 xl:pb-0 content-center xl:content-stretch xl:items-center">
        
        {/* Left Column - Hero Content */}
        <div className="flex flex-col justify-center h-full w-full">
          
          {/* Eyebrow */}
          <motion.div 
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            animate={{ clipPath: "inset(0 0% 0 0)" }}
            transition={{ duration: 1, delay: 0.55, ease: easeOutExpo }}
            className="flex items-center gap-3 text-sm md:text-base text-gray-400 uppercase tracking-widest mb-6"
          >
            <div className="w-8 h-[1px] bg-neon-green"></div>
            <span>Hey, I am</span>
          </motion.div>

          {/* Name Typography */}
          <div className="flex items-center gap-2 md:gap-4 flex-wrap leading-none">
            {/* Abhi part */}
            <div className="overflow-hidden inline-block pb-4">
              <motion.div
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.2, delay: 0.7, ease: easeOutExpo }}
              >
                <MagneticText>
                  <span className="font-syne font-extrabold uppercase text-white" style={{ fontSize: "clamp(50px, 8vw, 110px)" }}>
                    Abhi
                  </span>
                </MagneticText>
              </motion.div>
            </div>
            {/* shek part */}
            <div className="overflow-hidden inline-block pb-4">
              <motion.div
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.2, delay: 0.85, ease: easeOutExpo }}
              >
                <MagneticText>
                  <span 
                    className="font-baskerville italic lowercase text-neon-green pr-4" 
                    style={{ 
                      fontSize: "clamp(50px, 8vw, 110px)",
                      textShadow: "0 0 30px rgba(0, 255, 102, 0.4)"
                    }}>
                    sek
                  </span>
                </MagneticText>
              </motion.div>
            </div>
          </div>

          {/* Metadata Row */}
          <motion.div 
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            animate={{ clipPath: "inset(0 0% 0 0)" }}
            transition={{ duration: 1.2, delay: 1.1, ease: easeOutExpo }}
            className="flex flex-wrap items-center gap-4 text-xs md:text-sm font-jetbrains text-gray-400 mt-6 lg:mt-12 mb-8"
          >
            <span className="bg-charcoal-900/50 border border-white/10 px-4 py-2 rounded-full backdrop-blur-sm">Education: B.Tech CSE</span>
            <div className="hidden md:block w-[1px] h-4 bg-white/20"></div>
            <span className="bg-charcoal-900/50 border border-white/10 px-4 py-2 rounded-full backdrop-blur-sm">Focus: Full Stack / AI</span>
            <div className="hidden md:block w-[1px] h-4 bg-white/20"></div>
            <span className="bg-charcoal-900/50 border border-white/10 px-4 py-2 rounded-full backdrop-blur-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
              Location: India IN
            </span>
          </motion.div>

          {/* Descriptors */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2, ease: easeOutExpo }}
            className="flex flex-col gap-3 font-syne text-lg md:text-xl text-gray-300 max-w-2xl mb-12"
          >
            <p className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-neon-green flex-shrink-0"></span>
              Architecting scalable AI and full-stack solutions.
            </p>
            <p className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-white flex-shrink-0"></span>
              Obsessed with performance, clean code, and dark glass aesthetics.
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.35, ease: easeOutExpo }}
            className="flex flex-wrap items-center gap-4"
          >
            <a 
              href="#projects"
              data-interactive="true"
              className="relative overflow-hidden group bg-neon-green text-black font-syne font-bold px-6 py-3 text-sm uppercase tracking-wider hover:bg-[#00cc52] transition-colors"
              style={{ clipPath: "polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)" }}
            >
              <span className="relative z-10">View Project</span>
              <div className="absolute inset-0 -translate-x-full group-hover:animate-[shine_1.5s_ease-out] bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 z-0"></div>
            </a>
            <a 
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              data-interactive="true"
              className="group bg-transparent text-white border border-white/20 font-syne font-bold px-6 py-3 text-sm uppercase tracking-wider hover:border-neon-green hover:text-neon-green transition-all"
              style={{ clipPath: "polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)" }}
            >
              View Resume
            </a>
          </motion.div>

        </div>

        {/* Right Column - Info Cards */}
        <div className="flex flex-col gap-2 xl:gap-3 justify-center w-full">
          
          {/* Card 1: System Snapshot */}
          <motion.div 
            custom={1.4}
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            className="relative group bg-[rgba(8,8,8,0.9)] border border-white/5 p-3 xl:p-4 backdrop-blur-[24px] hover:border-white/10 transition-colors"
          >
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-neon-green/0 via-neon-green/0 to-neon-green/0 group-hover:via-neon-green/50 transition-all duration-500"></div>
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-syne text-[10px] sm:text-xs text-gray-500 uppercase">System Snapshot</h3>
              <div className="flex items-center gap-2 text-xs text-neon-green border border-neon-green/20 bg-neon-green/5 px-2 py-1 rounded">
                <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse"></span>
                ONLINE
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:gap-4 text-sm font-jetbrains">
              <div>
                <div className="text-gray-500 text-[10px] sm:text-xs mb-1">LINES OF CODE</div>
                <div className="text-white text-base sm:text-lg">24.5k+</div>
              </div>
              <div>
                <div className="text-gray-500 text-[10px] sm:text-xs mb-1">UPTIME</div>
                <div className="text-white text-base sm:text-lg">99.9%</div>
              </div>
              <div>
                <div className="text-gray-500 text-[10px] sm:text-xs mb-1">VERSION</div>
                <div className="text-white text-base sm:text-lg">v2.4.0</div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Available */}
          <motion.div 
            custom={1.4}
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            className="relative group bg-[rgba(8,8,8,0.9)] border border-white/5 p-3 xl:p-4 backdrop-blur-[24px] hover:border-white/10 transition-colors"
          >
             <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-neon-green/0 via-neon-green/0 to-neon-green/0 group-hover:via-neon-green/50 transition-all duration-500"></div>
             <h3 className="font-syne text-[10px] sm:text-xs text-gray-500 uppercase mb-2">Status</h3>
             <div className="flex items-center gap-3 text-neon-green font-jetbrains text-xs xl:text-sm mb-3 bg-neon-green/5 border border-neon-green/10 p-2">
                <span className="w-2 h-2 flex items-center justify-center relative">
                  <span className="w-2 h-2 bg-neon-green rounded-full animate-ping absolute"></span>
                  <span className="w-2 h-2 bg-neon-green rounded-full relative"></span>
                </span>
                OPEN TO INTERNSHIPS
             </div>
             <div className="flex gap-4">
                {[
                  { icon: 'GH', url: 'https://github.com/Abhisek963' }, 
                  { icon: 'TW', url: 'https://twitter.com/abhisek' }, 
                  { icon: 'IN', url: 'https://linkedin.com/in/abhisek-singh-555b1b291' }, 
                  { icon: 'CV', url: '/resume.pdf' }
                ].map(social => (
                  <a key={social.icon} href={social.url} target="_blank" rel="noopener noreferrer" data-interactive="true" className="w-10 h-10 border border-white/10 flex items-center justify-center text-xs text-gray-400 hover:text-white hover:border-white/40 transition-colors font-jetbrains hover:bg-white/5">
                    {social.icon}
                  </a>
                ))}
             </div>
          </motion.div>

          {/* Card 3: Active Build */}
          <motion.div 
            custom={1.4}
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            className="relative group bg-[rgba(8,8,8,0.9)] border border-white/5 p-3 xl:p-4 backdrop-blur-[24px] hover:border-white/10 transition-colors"
          >
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-neon-green/0 via-neon-green/0 to-neon-green/0 group-hover:via-neon-green/50 transition-all duration-500"></div>
            <h3 className="font-syne text-[10px] sm:text-xs text-gray-500 uppercase mb-2">Active Build</h3>
            <div className="flex justify-between items-end mb-1">
              <div className="font-syne text-xl text-white block truncate pr-4">Crop Disease AI</div>
              <div className="text-neon-green text-xs font-jetbrains whitespace-nowrap">78% Complete</div>
            </div>
            <div className="w-full h-1 bg-charcoal-800 mb-4 overflow-hidden relative">
              <motion.div 
                initial={{ width: "0%" }}
                animate={{ width: "78%" }}
                transition={{ duration: 2, delay: 2, ease: "easeOut" }}
                className="h-full bg-neon-green"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <span className="text-[10px] text-gray-400 border border-white/10 px-2 py-1 bg-white/5">ML</span>
              <span className="text-[10px] text-gray-400 border border-white/10 px-2 py-1 bg-white/5">Image Proc</span>
              <span className="text-[10px] text-gray-400 border border-white/10 px-2 py-1 bg-white/5">Web App</span>
            </div>
          </motion.div>

          {/* Card 4: Skill Loadout */}
          <motion.div 
            custom={1.4}
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            className="relative group bg-[rgba(8,8,8,0.9)] border border-white/5 p-3 xl:p-4 backdrop-blur-[24px] hover:border-white/10 transition-colors"
          >
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-neon-green/0 via-neon-green/0 to-neon-green/0 group-hover:via-neon-green/50 transition-all duration-500"></div>
            <h3 className="font-syne text-[10px] sm:text-xs text-gray-500 uppercase mb-2">Skill Loadout</h3>
            <div className="grid grid-cols-4 gap-2 text-center text-xs font-jetbrains text-gray-300">
              {['React', 'Node', 'Python', 'C++', 'C', 'AWS', 'Tensor', 'Framer'].map((skill, i) => (
                <div key={skill} className="border border-white/5 bg-charcoal-900/40 p-2 hover:bg-white/5 hover:text-neon-green transition-colors cursor-default">
                  {skill}
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>

      {/* Bottom Bar */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8, ease: easeOutExpo }}
        className="absolute bottom-0 left-0 w-full px-6 md:px-12 py-6 flex justify-between items-end z-10 pointer-events-none"
      >
        <div className="flex flex-col items-center gap-2">
          <div className="text-[10px] font-jetbrains text-gray-500 uppercase tracking-widest rotate-180" style={{ writingMode: 'vertical-rl' }}>
            Scroll
          </div>
          <div className="w-[1px] h-12 bg-gradient-to-b from-gray-500 to-transparent"></div>
        </div>
        <div className="font-jetbrains text-xs text-neon-green tabular-nums">
          <span className="opacity-50 text-gray-500 mr-2">SYS.TIME</span>
          {time}
        </div>
      </motion.div>

    </section>
  );
};

export default Hero;
