import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Atom, Database, FileJson, Globe, Server, Smartphone, Terminal, Wifi } from 'lucide-react';
import { cn } from '../lib/utils';

const TechIcon = ({ icon: Icon, label, color, delay, radius, speed, reverse }) => {
    return (
        <motion.div
            className="absolute top-1/2 left-1/2"
            animate={{ rotate: reverse ? -360 : 360 }}
            transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
            style={{ width: radius * 2, height: radius * 2, marginLeft: -radius, marginTop: -radius }}
        >
            <motion.div
                className="absolute top-0 left-1/2 -ml-6 -mt-6 w-12 h-12 rounded-full bg-charcoal-800 border border-white/10 flex items-center justify-center cursor-grab active:cursor-grabbing hover:bg-white/10 transition-colors z-10"
                drag
                dragConstraints={{ left: -20, right: 20, top: -20, bottom: 20 }}
                whileHover={{ scale: 1.2 }}
                style={{
                    boxShadow: `0 0 20px ${color}40`,
                }}
            >
                {/* Counter rotate to keep icon upright */}
                <motion.div
                    animate={{ rotate: reverse ? 360 : -360 }}
                    transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
                >
                    <Icon size={20} color={color} />
                </motion.div>

                <motion.div
                    className="absolute -bottom-6 text-[10px] text-gray-400 font-mono opacity-0 hover:opacity-100 transition-opacity whitespace-nowrap"
                    animate={{ rotate: reverse ? 360 : -360 }}
                    transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
                >
                    {label}
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

const Orbit = ({ radius }) => (
    <div
        className="absolute top-1/2 left-1/2 rounded-full border border-white/5"
        style={{ width: radius * 2, height: radius * 2, marginLeft: -radius, marginTop: -radius }}
    />
);

const TechGalaxy = () => {
    const containerRef = useRef(null);

    const techs = [
        { icon: Atom, label: "React", color: "#61DAFB", radius: 140, speed: 20 },
        { icon: Terminal, label: "VHDL", color: "#F05032", radius: 180, speed: 25, reverse: true },
        { icon: FileJson, label: "JS/TS", color: "#F7DF1E", radius: 220, speed: 30 },
        { icon: Wifi, label: "IoT", color: "#4DB33D", radius: 260, speed: 35, reverse: true },
        { icon: Database, label: "SQL", color: "#336791", radius: 300, speed: 40 },
        { icon: Server, label: "Node", color: "#3C873A", radius: 340, speed: 45, reverse: true },
    ];

    return (
        <section id="technologies" className="min-h-screen py-20 relative overflow-hidden flex flex-col items-center justify-center">
            <div className="text-4xl md:text-6xl font-bold mb-12 tracking-tighter text-center relative z-20">
                <span className="text-gray-600">SYSTEM.</span>CORE
            </div>

            <div className="relative w-[800px] h-[800px] flex items-center justify-center">

                {/* Core */}
                <motion.div
                    className="w-24 h-24 rounded-full bg-white text-black flex items-center justify-center font-bold z-20 shadow-[0_0_100px_rgba(255,255,255,0.2)]"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                >
                    ME
                </motion.div>

                {/* Orbits */}
                {techs.map((tech, i) => (
                    <Orbit key={`orbit-${i}`} radius={tech.radius} />
                ))}

                {/* Planets */}
                {techs.map((tech, i) => (
                    <TechIcon key={tech.label} {...tech} />
                ))}

            </div>
        </section>
    );
};

export default TechGalaxy;
