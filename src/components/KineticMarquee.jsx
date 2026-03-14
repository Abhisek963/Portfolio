import React from 'react';
import { motion } from 'framer-motion';

const techArray1 = ["REACT", "JAVASCRIPT", "BOOTSTRAP", "TAILWIND", "NODE.JS", "PYTHON", "C++", "C", "FRAMER MOTION"];
// Duplicate to ensure infinite seamless loop
const row1 = [...techArray1, ...techArray1, ...techArray1, ...techArray1];

const techArray2 = ["MONGODB", "AWS", "DOCKER", "TENSORFLOW", "OPENCV", "EXPRESS", "VERCEL", "GIT"];
const row2 = [...techArray2, ...techArray2, ...techArray2, ...techArray2];

const techArray3 = ["WEBGL", "GSAP", "GRAPHQL","FIGMA", "LINUX"];
const row3 = [...techArray3, ...techArray3, ...techArray3, ...techArray3];

const MarqueeRow = ({ items, reverse = false, speed = 30 }) => {
  return (
    <div className="flex w-full overflow-hidden border-y border-white/5 py-4 md:py-8 my-[-1px]">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{
          x: reverse ? ["-50%", "0%"] : ["0%", "-50%"],
        }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: speed,
        }}
      >
        {items.map((tech, index) => (
          <span
            key={`${tech}-${index}`}
          className="text-4xl sm:text-6xl md:text-9xl font-syne font-extrabold uppercase px-4 sm:px-8 md:px-16 text-white/5 hover:text-neon-green transition-colors duration-300 cursor-default"
          >
            {tech}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

const KineticMarquee = () => {
  return (
    <section id="technologies" className="relative w-full bg-black overflow-hidden flex flex-col min-h-screen">
      
      {/* Section Header Sticky */}
      <div className="flex flex-col pointer-events-none z-20">
          <motion.div 
              initial={{ y: 24, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center px-6 md:px-12 py-8 pt-24 border-b border-white/5 gap-6 w-full"
          >
              <div className="text-neon-green font-jetbrains text-xl md:text-2xl">02</div>
              <div className="flex-1 h-[1px] bg-white/5"></div>
              <div className="flex items-baseline text-[clamp(28px,4vw,62px)]">
                  <span className="font-syne font-extrabold text-white/10 uppercase">CORE</span>
                  <span className="text-neon-green">.</span>
                  <span className="font-baskerville italic text-white" style={{ textShadow: "0 0 50px rgba(0, 255, 102, 0.3)" }}>tech</span>
              </div>
          </motion.div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center py-20 relative">
        {/* Background Glow / Atmospheric light */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-neon-green/5 blur-[120px] rounded-full pointer-events-none"></div>

      {/* Skewed Container */}
      <div className="relative w-full transform -rotate-2 scale-105 flex flex-col z-10">
        
        <MarqueeRow items={row1} speed={120} />
        
        <MarqueeRow items={row2} speed={140} reverse={true} />
        
        <MarqueeRow items={row3} speed={110} />

      </div>
      </div>
    </section>
  );
};

export default KineticMarquee;
