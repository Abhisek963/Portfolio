import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';

const Navbar = () => {
    const links = ['About', 'Technologies', 'Projects', 'Contact'];
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLinkClick = () => setMenuOpen(false);

    return (
        <>
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 backdrop-blur-md bg-charcoal-950/50 border-b border-white/5"
            >
                <div className="text-2xl font-bold tracking-tighter text-white font-osiris">
                    A.
                </div>

                {/* Desktop Nav Links */}
                <div className="hidden md:flex gap-8">
                    {links.map((link) => (
                        <a
                            key={link}
                            href={`#${link.toLowerCase()}`}
                            className="text-sm uppercase tracking-widest text-gray-400 hover:text-white transition-colors duration-300 relative group font-neofolio"
                        >
                            {link}
                            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
                        </a>
                    ))}
                </div>

                {/* Right side: status dot + hamburger */}
                <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 cursor-pointer transition-colors flex items-center justify-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    </div>

                    {/* Hamburger — mobile only */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 focus:outline-none"
                        aria-label="Toggle menu"
                        data-interactive="true"
                    >
                        <motion.span
                            animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                            className="block w-6 h-[1.5px] bg-white origin-center transition-all"
                        />
                        <motion.span
                            animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                            className="block w-6 h-[1.5px] bg-white origin-center transition-all"
                        />
                        <motion.span
                            animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                            className="block w-6 h-[1.5px] bg-white origin-center transition-all"
                        />
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="fixed top-[73px] left-0 right-0 z-40 md:hidden backdrop-blur-xl bg-black/90 border-b border-white/5 flex flex-col"
                    >
                        {links.map((link, i) => (
                            <motion.a
                                key={link}
                                href={`#${link.toLowerCase()}`}
                                onClick={handleLinkClick}
                                initial={{ opacity: 0, x: -12 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                                className="px-8 py-5 text-sm uppercase tracking-widest text-gray-400 hover:text-neon-green hover:bg-white/5 transition-colors border-b border-white/5 font-neofolio"
                            >
                                <span className="text-neon-green mr-3 font-jetbrains text-xs">0{i + 1}</span>
                                {link}
                            </motion.a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
