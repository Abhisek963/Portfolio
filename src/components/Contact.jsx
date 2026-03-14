import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Twitter, Linkedin, X } from 'lucide-react';

const easeOutExpo = [0.16, 1, 0.3, 1];

const fadeUpVariant = {
  hidden: { y: 24, opacity: 0 },
  visible: (delay = 0) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, delay, ease: easeOutExpo }
  })
};

const slideUpVariant = {
  hidden: { y: 32, opacity: 0 },
  visible: (delay = 0) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, delay, ease: easeOutExpo }
  })
};

const scaleInVariant = {
  hidden: { scale: 0.92, opacity: 0 },
  visible: (delay = 0) => ({
    scale: 1,
    opacity: 1,
    transition: { duration: 0.8, delay, ease: easeOutExpo }
  })
};

const Contact = () => {
    const [time, setTime] = useState(new Date().toLocaleTimeString('en-US', { hour12: false }));
    const [activeTrigger, setActiveTrigger] = useState(null);
    const [isSent, setIsSent] = useState(false);
    const [formData, setFormData] = useState({ name: '', message: '' });

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date().toLocaleTimeString('en-US', { hour12: false }));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const handleSend = () => {
        if (!formData.name || !formData.message) return;
        setIsSent(true);
        setTimeout(() => {
            setIsSent(false);
            setActiveTrigger(null);
            setFormData({ name: '', message: '' });
        }, 2500);
    };

    return (
        <section id="contact" className="relative w-full min-h-screen bg-black text-white font-jetbrains overflow-hidden flex flex-col pt-24 pb-12">
            
            <style>{`
                @keyframes badgePulse {
                    0% { box-shadow: 0 0 0 0 rgba(0, 255, 102, 0.6); }
                    100% { box-shadow: 0 0 0 16px rgba(0, 255, 102, 0); }
                }
                @keyframes scan {
                    0% { transform: translateX(-10px); }
                    100% { transform: translateX(40px); }
                }
            `}</style>

            {/* Section Header */}
            <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }}
                variants={fadeUpVariant} custom={0.2}
                className="flex items-center px-6 md:px-12 py-8 border-b border-white/5 gap-6"
            >
                <div className="text-neon-green font-jetbrains text-xl md:text-2xl">04</div>
                <div className="flex-1 h-[1px] bg-white/5"></div>
                <div className="flex items-baseline text-[clamp(28px,4vw,58px)]">
                    <span className="font-syne font-extrabold text-white/10 uppercase">CONTACT</span>
                    <span className="text-neon-green">.</span>
                    <span className="font-baskerville italic text-white" style={{ textShadow: "0 0 50px rgba(0, 255, 102, 0.3)" }}>me</span>
                </div>
            </motion.div>

            {/* Headline Block */}
            <div className="flex justify-center items-center p-12 md:p-20 border-b border-white/5 group">
                <motion.div 
                    initial="hidden" whileInView="visible" viewport={{ once: true }}
                    variants={scaleInVariant} custom={0.4}
                    className="relative text-center"
                >
                    <div className="text-[clamp(72px,15vw,220px)] leading-[0.88] transition-all duration-500">
                        <span className="font-syne font-black uppercase text-white block group-hover:text-white/60 transition-colors">Let's</span>
                        <span className="font-baskerville italic text-neon-green block group-hover:drop-shadow-[0_0_100px_rgba(0,255,102,0.5)] transition-all" style={{ textShadow: "0 0 80px rgba(0,255,102,0.35), 0 0 160px rgba(0,255,102,0.15)" }}>talk.</span>
                    </div>
                    
                    <div className="absolute -top-4 -right-3 sm:-top-6 sm:-right-5 w-[80px] h-[80px] sm:w-[110px] sm:h-[110px] rounded-full bg-neon-green text-black flex items-center justify-center text-center rotate-12 font-jetbrains text-[8px] sm:text-[9px] font-bold uppercase leading-[1.2] animate-[badgePulse_2s_infinite_cubic-bezier(0.16,1,0.3,1)]">
                        Open<br/>for<br/>Hire
                    </div>
                </motion.div>
            </div>

            {/* Contact Grid */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-5 p-6 md:px-12 md:py-9">
                
                {/* Email Card */}
                <motion.div 
                    initial="hidden" whileInView="visible" viewport={{ once: true }}
                    variants={slideUpVariant} custom={0.6}
                    data-interactive="true"
                    className="group relative bg-white/5 border border-white/5 rounded-[40px] p-10 flex flex-col transition-colors hover:border-neon-green/20"
                >
                    <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-neon-green to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="flex items-center gap-2 text-[10px] uppercase text-white/40 mb-8 font-jetbrains">
                        <div className="w-5 h-[1px] bg-white/40"></div> Email Me
                    </div>
                    <a href="mailto:noname20040224@gmail.com" className="font-syne font-extrabold text-[clamp(16px,2vw,22px)] text-white hover:text-neon-green transition-all duration-300 leading-[1.2] break-words hover:drop-shadow-[0_0_30px_rgba(0,255,102,0.4)] mt-auto">
                        noname20040224<br/>@gmail.com
                    </a>
                </motion.div>

                {/* Socials Card */}
                <motion.div 
                    initial="hidden" whileInView="visible" viewport={{ once: true }}
                    variants={slideUpVariant} custom={0.72}
                    className="group relative bg-white/5 border border-white/5 rounded-[40px] p-10 flex flex-col transition-colors hover:border-neon-green/20"
                >
                    <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-neon-green to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="flex items-center gap-2 text-[10px] uppercase text-white/40 mb-8 font-jetbrains">
                        <div className="w-5 h-[1px] bg-white/40"></div> Follow Me
                    </div>
                    <div className="flex gap-3 mt-auto">
                        {[
                            { icon: Github, href: "#" },
                            { icon: Twitter, href: "#" },
                            { icon: Linkedin, href: "#" }
                        ].map((social, i) => (
                            <a 
                                key={i} href={social.href} data-interactive="true"
                                className="w-12 h-12 border border-white/5 rounded-2xl flex items-center justify-center text-white transition-all duration-300 hover:text-neon-green hover:border-neon-green/30 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,255,102,0.2)]"
                            >
                                <social.icon size={20} />
                            </a>
                        ))}
                    </div>
                </motion.div>

                {/* Form Card */}
                <motion.div 
                    initial="hidden" whileInView="visible" viewport={{ once: true }}
                    variants={slideUpVariant} custom={0.84}
                    className="group relative bg-white/5 border border-white/5 rounded-[40px] p-10 flex flex-col transition-colors hover:border-neon-green/20"
                >
                    <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-neon-green to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="flex items-center gap-2 text-[10px] uppercase text-white/40 mb-6 font-jetbrains break-words">
                        <div className="w-5 h-[1px] bg-white/40"></div> Get In Touch
                    </div>
                    
                    <div className="flex gap-2 mb-6 w-full flex-wrap xl:flex-nowrap">
                        {[
                            { emoji: '🤝', label: 'Collab' },
                            { emoji: '💼', label: 'Hire Me' },
                            { emoji: '💬', label: 'Enquiry' }
                        ].map(trigger => (
                            <button
                                key={trigger.label}
                                data-interactive="true"
                                onClick={() => setActiveTrigger(activeTrigger === trigger.label ? null : trigger.label)}
                                className={`flex-1 min-w-[30%] py-4 px-2 rounded-2xl bg-white/5 border flex items-center justify-center gap-1.5 font-jetbrains text-[9px] uppercase transition-all
                                    ${activeTrigger === trigger.label ? 'border-neon-green/35 bg-neon-green/10 text-neon-green' : 'border-white/10 text-white hover:border-neon-green/35 hover:bg-neon-green/10 hover:text-neon-green'}
                                `}
                            >
                                <span className="text-xl">{trigger.emoji}</span> {trigger.label}
                            </button>
                        ))}
                    </div>

                    <AnimatePresence>
                        {activeTrigger && (
                            <motion.div 
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="overflow-hidden"
                            >
                                <div className="flex justify-between items-center mb-4 mt-2">
                                    <span className="text-[10px] text-neon-green font-jetbrains">{activeTrigger}</span>
                                    <button 
                                        onClick={() => setActiveTrigger(null)}
                                        data-interactive="true"
                                        className="w-6 h-6 rounded-full border border-white/5 flex items-center justify-center text-white/40 hover:text-white hover:border-white/20 hover:bg-white/5 transition-all"
                                    >
                                        <X size={12} />
                                    </button>
                                </div>
                                
                                <input 
                                    type="text" 
                                    placeholder="Your Name" 
                                    data-interactive="true"
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 font-jetbrains text-[11px] text-white mb-3 outline-none focus:border-neon-green/40 focus:ring-2 focus:ring-neon-green/10 transition-all placeholder:text-white/40"
                                />
                                <textarea 
                                    rows={3} 
                                    placeholder="Message..." 
                                    data-interactive="true"
                                    value={formData.message}
                                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 font-jetbrains text-[11px] text-white mb-4 outline-none focus:border-neon-green/40 focus:ring-2 focus:ring-neon-green/10 transition-all placeholder:text-white/40 resize-none"
                                />
                                <button 
                                    onClick={handleSend}
                                    data-interactive="true"
                                    className={`w-full py-3.5 font-jetbrains font-bold text-[11px] uppercase transition-all relative overflow-hidden flex items-center justify-center
                                        ${isSent 
                                            ? 'bg-black text-neon-green border border-neon-green rounded-lg' 
                                            : 'bg-neon-green text-black group hover:bg-[#00e65c]'
                                        }
                                    `}
                                    style={!isSent ? { clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))" } : {}}
                                >
                                    <span className="relative z-10">{isSent ? '✓ Sent!' : 'Send Message'}</span>
                                    {!isSent && (
                                        <div className="absolute inset-0 -translate-x-[200%] transition-[left] duration-500 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-20deg] group-hover:left-[150%]"></div>
                                    )}
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* Bottom Bar */}
            <motion.div 
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUpVariant} custom={1}
                className="flex justify-between items-center px-6 md:px-12 py-3 border-t border-white/5 mt-auto"
            >
                <div className="flex items-center gap-3 font-jetbrains text-[9px] text-white/40 uppercase">
                    Scroll 
                    <div className="w-10 h-[1px] bg-white/20 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-2.5 h-full bg-neon-green animate-[scan_2s_linear_infinite]"></div>
                    </div>
                </div>
                <div className="font-jetbrains text-[10px] text-white/40">
                    PAGE <span className="text-neon-green">CONTACT.ME</span> | {time}
                </div>
            </motion.div>

        </section>
    );
};

export default Contact;
