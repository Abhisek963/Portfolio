import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import resumeBuilderImg from '../assets/ResumeBuilder.png';
import plantDiseaseImg from '../assets/verdant.png';

const projects = [
    {
    title: "AI Powered Resume Builder",
    category: "Web Application / AI",
    description: "An AI-driven resume builder that generates professional resumes based on user input, with smart content suggestions and customizable templates.",
    tech: ["React", "Node.js", "AI API", "TailwindCSS"],
    gradient: "from-charcoal-800 to-black",
    url: "https://resumebuilder-pearl.vercel.app/",
    image: resumeBuilderImg
},
{
    title: "Plant Disease Detector",
    category: "Machine Learning",
    description: "A machine learning application that detects plant diseases from leaf images using a trained classification model and provides treatment suggestions.",
    tech: ["Python", "TensorFlow", "OpenCV", "Flask"],
    gradient: "from-charcoal-800 to-black",
    url: "https://verdant-nu6o.onrender.com/",
    image: plantDiseaseImg
}
];

const easeOutExpo = [0.16, 1, 0.3, 1];

const fadeUpVariant = {
  hidden: { y: 24, opacity: 0 },
  visible: (delay = 0) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, delay, ease: easeOutExpo }
  })
};

const ProjectCard = ({ project, index, range, targetScale, progress }) => {
    const scale = useTransform(progress, range, [1, targetScale]);

    return (
        <div className="min-h-screen flex items-center justify-center sticky top-0 px-4 md:px-0">
            <motion.div
                style={{ scale, top: `calc(${index * 30}px)` }}
                className={`relative w-full max-w-[1000px] h-auto rounded-[40px] border border-white/5 backdrop-blur-xl overflow-hidden flex flex-col md:flex-row shadow-2xl origin-top bg-black/60 group font-jetbrains`}
            >
                {/* Glow Line Top */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-neon-green to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"></div>

                <div className={`w-full md:w-1/2 p-6 md:p-14 flex flex-col justify-between h-full z-10 bg-gradient-to-br ${project.gradient} bg-opacity-20`}>
                    <div>
                        <div className="flex items-center gap-3 mb-6">
                            <span className="w-1.5 h-1.5 rounded-full bg-neon-green/50 animate-pulse"></span>
                            <span className="font-jetbrains text-[9px] tracking-widest uppercase text-white/40">{project.category}</span>
                        </div>
                        <h2 className="text-2xl md:text-5xl font-syne font-extrabold mb-4 md:mb-6 leading-[1.1] max-w-sm text-white">
                            {project.title}
                        </h2>
                        <p className="text-[12.5px] text-white/40 leading-[1.9] mb-10 max-w-[360px]">
                            {project.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-8">
                            {project.tech.map(t => (
                                <span key={t} className="px-3 py-1.5 rounded-lg border border-white/5 bg-white/5 text-[9px] uppercase tracking-wider text-white/60">{t}</span>
                            ))}
                        </div>
                    </div>

                    <a href={project.url} target="_blank" rel="noopener noreferrer" data-interactive="true" className="inline-flex items-center gap-2 text-white hover:text-neon-green transition-colors mt-auto w-fit font-jetbrains text-[10px] uppercase font-bold tracking-widest">
                        View Project 
                        <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-neon-green/30 group-hover:bg-neon-green/10 transition-all">
                            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </div>
                    </a>
                </div>

                <div className="w-full md:w-1/2 h-56 md:h-full min-h-0 md:min-h-[400px] bg-white/5 relative overflow-hidden border-t md:border-t-0 md:border-l border-white/5 flex flex-col items-center justify-center">
                    {project.image ? (
                        <a href={project.url} target="_blank" rel="noopener noreferrer" className="absolute inset-0 w-full h-full block group/image cursor-pointer">
                            <div className="absolute inset-0 bg-gradient-to-br from-charcoal-900 to-black opacity-50 mix-blend-overlay z-0"></div>
                            <img src={project.image} alt={project.title} className="absolute inset-0 w-full h-full object-cover object-top opacity-80 group-hover/image:opacity-100 group-hover/image:scale-105 transition-all duration-700 z-10" />
                            <div className="absolute inset-0 bg-neon-green/0 group-hover/image:bg-neon-green/10 mix-blend-overlay transition-colors duration-500 pointer-events-none z-20"></div>
                        </a>
                    ) : (
                        <>
                            {/* Placeholder content for project image */}
                            <div className="absolute inset-0 bg-gradient-to-br from-charcoal-900 to-black opacity-50 mix-blend-overlay"></div>
                            
                            <div className="relative z-10 flex flex-col items-center justify-center">
                                 <div className="font-syne font-black text-[clamp(80px,12vw,140px)] text-white/5 leading-none select-none">
                                    0{index + 1}
                                 </div>
                                 <div className="absolute font-baskerville italic text-neon-green/40 text-2xl -rotate-12 select-none" style={{ textShadow: "0 0 40px rgba(0, 255, 102, 0.2)"}}>
                                    preview
                                 </div>
                            </div>
                            
                            <div className="absolute inset-0 bg-white/0 group-hover:bg-neon-green/5 transition-colors duration-500 pointer-events-none"></div>
                        </>
                    )}
                </div>
            </motion.div>
        </div>
    )
}

const Projects = () => {
    const container = useRef(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start start', 'end end']
    })

    return (
        <section id="projects" ref={container} className="relative min-h-[300vh] bg-black">
            
            {/* Section Header Sticky */}
            <div className="sticky top-0 h-screen flex flex-col pointer-events-none z-0 overflow-hidden">
                <motion.div 
                    initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }}
                    variants={fadeUpVariant} custom={0.1}
                    className="flex items-center px-6 md:px-12 py-8 pt-24 border-b border-white/5 gap-6 w-full"
                >
                    <div className="text-neon-green font-jetbrains text-xl md:text-2xl">03</div>
                    <div className="flex-1 h-[1px] bg-white/5"></div>
                    <div className="flex items-baseline text-[clamp(28px,4vw,62px)]">
                        <span className="font-syne font-extrabold text-white/10 uppercase">SELECTED</span>
                        <span className="text-neon-green">.</span>
                        <span className="font-baskerville italic text-white" style={{ textShadow: "0 0 50px rgba(0, 255, 102, 0.3)" }}>works</span>
                    </div>
                </motion.div>
            </div>

            {/* Content Container spanning the scroll length */}
            <div className="absolute top-0 left-0 w-full h-full pb-[20vh]">
                <div className="max-w-[1200px] mx-auto px-6 h-full pt-[20vh]">
                    {projects.map((project, i) => {
                        const targetScale = 1 - ((projects.length - i) * 0.05);
                        return <ProjectCard
                            key={i}
                            index={i}
                            project={project}
                            range={[i * .25, 1]}
                            targetScale={targetScale}
                            progress={scrollYProgress}
                        />
                    })}
                </div>
            </div>
        </section>
    );
};

export default Projects;
