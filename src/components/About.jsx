import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Globe, ArrowUpRight, Cpu } from 'lucide-react';

const easeOutExpo = [0.16, 1, 0.3, 1];

const fadeUpVariant = {
    hidden: { y: 24, opacity: 0 },
    visible: (delay = 0) => ({
        y: 0,
        opacity: 1,
        transition: { duration: 0.8, delay, ease: easeOutExpo }
    })
};

const slideInVariant = {
    hidden: { x: 28, opacity: 0 },
    visible: (delay = 0) => ({
        x: 0,
        opacity: 1,
        transition: { duration: 0.8, delay, ease: easeOutExpo }
    })
};

const About = () => {
    const [time, setTime] = useState(new Date().toLocaleTimeString('en-US', { hour12: false }));

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date().toLocaleTimeString('en-US', { hour12: false }));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section id="about" className="relative w-full min-h-screen bg-black text-white font-jetbrains overflow-hidden flex flex-col pt-24">

            <style>{`
                @keyframes pulse-black {
                    0% { box-shadow: 0 0 0 0 rgba(0, 0, 0, 0.3); }
                    70% { box-shadow: 0 0 0 6px rgba(0, 0, 0, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(0, 0, 0, 0); }
                }
                @keyframes scan {
                    0% { transform: translateX(-10px); }
                    100% { transform: translateX(40px); }
                }
            `}</style>

            {/* Section Header */}
            <motion.div
                initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }}
                variants={fadeUpVariant} custom={0.1}
                className="flex items-center px-6 md:px-12 py-8 border-b border-white/5 gap-6"
            >
                <div className="text-neon-green font-jetbrains text-xl md:text-2xl">01</div>
                <div className="flex-1 h-[1px] bg-white/5"></div>
                <div className="flex items-baseline text-[clamp(24px,4.5vw,62px)]">
                    <span className="font-syne font-extrabold text-white/10 uppercase">ABOUT</span>
                    <span className="text-neon-green">.</span>
                    <span className="font-baskerville italic text-white" style={{ textShadow: "0 0 50px rgba(0, 255, 102, 0.3)" }}>me</span>
                </div>
            </motion.div>

            {/* Main Grid */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-[7fr_5fr]">
                {/* Left Column */}
                <div className="flex flex-col justify-center gap-9 p-6 md:p-12 lg:border-r border-b lg:border-b-0 border-white/5">

                    {/* Hero Statement */}
                    <motion.div
                        initial="hidden" whileInView="visible" viewport={{ once: true }}
                        variants={fadeUpVariant} custom={0.35}
                        className="font-syne font-extrabold text-[clamp(34px,4vw,58px)] leading-[1.02] tracking-tight"
                    >
                        <div>
                            I'm a <span className="font-baskerville italic font-normal text-neon-green" style={{ textShadow: "0 0 40px rgba(0, 255, 102, 0.4)" }}>Computer Science Student</span>
                        </div>
                        <div>
                            <span className="text-white/20">building</span> practical
                        </div>
                        <div>
                            <span className="text-white/20">software systems</span> <span className="font-baskerville italic font-normal text-white/20"> that are immersive</span> &amp; alive.
                        </div>
                    </motion.div>

                    {/* Bio */}
                    <motion.div
                        initial="hidden" whileInView="visible" viewport={{ once: true }}
                        variants={fadeUpVariant} custom={0.48}
                        className="text-[12.5px] leading-[1.9] text-white/40 max-w-[480px] font-jetbrains"
                    >
                        I'm a third-year Computer Science student focused on building AI-powered applications and modern web systems.
                        I <span className="text-white/80 border-b border-neon-green/40">create solutions</span> using machine learning,
                        full-stack development, and data-driven approaches to tackle real-world problems.
                    </motion.div>

                    {/* Philosophy Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <motion.div
                            initial="hidden" whileInView="visible" viewport={{ once: true }}
                            variants={fadeUpVariant} custom={0.6}
                            className="group relative bg-white/5 border border-white/5 rounded-[32px] p-6 flex flex-col gap-4 overflow-hidden transition-colors hover:border-neon-green/20"
                            data-interactive="true"
                        >
                            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-neon-green to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            <div className="w-8 h-8 rounded-xl bg-neon-green/10 text-neon-green flex items-center justify-center">
                                <Terminal size={16} />
                            </div>
                            <div className="font-jetbrains">
                                <div className="text-[9px] uppercase tracking-widest text-white mb-2">The Logic</div>
                                <div className="text-[11px] leading-relaxed text-white/30">Clean code, efficient algorithms, and practical system design.</div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial="hidden" whileInView="visible" viewport={{ once: true }}
                            variants={fadeUpVariant} custom={0.72}
                            className="group relative bg-white/5 border border-white/5 rounded-[32px] p-6 flex flex-col gap-4 overflow-hidden transition-colors hover:border-neon-green/20"
                            data-interactive="true"
                        >
                            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-neon-green to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            <div className="w-8 h-8 rounded-xl bg-neon-green/10 text-neon-green flex items-center justify-center">
                                <Globe size={16} />
                            </div>
                            <div className="font-jetbrains">
                                <div className="text-[9px] uppercase tracking-widest text-white mb-2">The Vision</div>
                                <div className="text-[11px] leading-relaxed text-white/30">Building useful software and intelligent systems that solve real problems.</div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="flex flex-col justify-center gap-9 p-6 md:p-12">

                    {/* Status Card */}
                    <motion.a
                        href="#contact"
                        initial="hidden" whileInView="visible" viewport={{ once: true }}
                        variants={slideInVariant} custom={0.35}
                        data-interactive="true"
                        className="group relative bg-neon-green rounded-[36px] p-7 md:p-8 flex flex-col justify-between min-h-[180px] md:min-h-[240px] text-black overflow-hidden block"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none"></div>
                        <div className="relative z-10">
                            <div className="inline-flex items-center gap-2 bg-black/10 px-3 py-1.5 rounded-full text-[10px] uppercase font-bold font-jetbrains w-fit mb-4">
                                <div className="w-1.5 h-1.5 rounded-full bg-black animate-[pulse-black_2s_infinite]"></div>
                                Status
                            </div>
                        </div>
                        <div className="relative z-10 font-syne font-black text-[clamp(26px,3vw,40px)] uppercase leading-[0.92] mt-auto mb-6">
                            Available<br />for New<br />Ventures
                        </div>
                        <div className="relative z-10 flex justify-between items-end font-jetbrains">
                            <span className="text-[11px] font-bold">Based in India</span>
                            <div className="w-11 h-11 bg-black rounded-full flex items-center justify-center text-neon-green transition-transform group-hover:scale-105 group-hover:rotate-45">
                                <ArrowUpRight size={20} />
                            </div>
                        </div>
                    </motion.a>

                    {/* CGPA Card */}
                    <motion.div
                        initial="hidden" whileInView="visible" viewport={{ once: true }}
                        variants={slideInVariant} custom={0.5}
                        data-interactive="true"
                        className="group relative bg-white/5 border border-white/5 rounded-[36px] p-7 md:p-8 backdrop-blur-xl overflow-hidden flex flex-col gap-4"
                    >
                        <div className="absolute -bottom-4 -right-2 font-syne font-black text-[clamp(64px,8vw,100px)] text-white/5 leading-none pointer-events-none">
                            9.2
                        </div>
                        <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/5 text-neon-green flex items-center justify-center relative z-10">
                            <Cpu size={16} />
                        </div>
                        <div className="relative z-10">
                            <div className="font-jetbrains text-[9px] uppercase tracking-widest text-white mb-1">Academic Excellence</div>
                            <div className="font-syne font-extrabold text-3xl md:text-4xl flex items-baseline gap-2">
                                8.2 <span className="font-jetbrains text-xs font-normal text-neon-green">CGPA</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Bottom Bar */}
            <motion.div
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUpVariant} custom={0.9}
                className="flex justify-between items-center px-6 md:px-12 py-3 border-t border-white/5 mt-auto"
            >
                <div className="flex items-center gap-3 font-jetbrains text-[9px] text-white/40 uppercase">
                    Scroll
                    <div className="w-10 h-[1px] bg-white/20 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-2.5 h-full bg-neon-green animate-[scan_2s_linear_infinite]"></div>
                    </div>
                </div>
                <div className="font-jetbrains text-[10px] text-white/40">
                    PAGE <span className="text-neon-green">ABOUT.ME</span> | {time}
                </div>
            </motion.div>

        </section>
    );
};

export default About;
