import React from 'react';
import { motion } from 'framer-motion';

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
});

const About = () => (
  <section
    id="about"
    aria-label="About Abhisek Singh"
    style={{ background: '#F8F5F1', borderTop: '1px solid #DDD6CE' }}
  >
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px' }} className="md:px-12">

      {/* ── Section header ── */}
      <div style={{ paddingTop: '96px', paddingBottom: '64px' }}>
        <motion.p {...inView(0)} className="section-label" style={{ marginBottom: '24px' }}>
          01 — About
        </motion.p>

        {/* Large pull quote */}
        <motion.blockquote {...inView(0.12)} style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontWeight: 500, fontSize: 'clamp(24px, 3.5vw, 46px)', lineHeight: 1.25, color: '#111111', maxWidth: '900px', borderLeft: '2px solid #B96A3C', paddingLeft: '28px' }}>
          "I'm a Computer Science student building practical software systems that are immersive, scalable, and alive."
        </motion.blockquote>
      </div>

      {/* ── Thin rule ── */}
      <div className="rule" />

      {/* ── Two-column body ── */}
      <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 py-16">

        {/* Left — prose */}
        <div className="flex-1">
          <motion.p {...inView(0.1)} style={{ fontFamily: "'Inter', sans-serif", fontSize: '17px', lineHeight: 1.85, color: '#444444', marginBottom: '24px', maxWidth: '540px' }}>
            I'm a third-year Computer Science student focused on building AI-powered applications and modern web systems. I create solutions using machine learning, full-stack development, and data-driven approaches to tackle real-world problems.
          </motion.p>
          <motion.p {...inView(0.2)} style={{ fontFamily: "'Inter', sans-serif", fontSize: '17px', lineHeight: 1.85, color: '#444444', maxWidth: '540px' }}>
            My approach centres on clean code, efficient architecture, and user experiences that feel effortless. I believe the best software is invisible — it just works.
          </motion.p>

          {/* Philosophy statements */}
          <div style={{ marginTop: '48px', borderTop: '1px solid #EAE5DF', paddingTop: '40px' }}>
            <motion.div {...inView(0.3)} style={{ marginBottom: '28px' }}>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B96A3C', marginBottom: '10px' }}>The Logic</p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', color: '#555555', lineHeight: 1.7 }}>Clean code, efficient algorithms, and practical system design over clever tricks.</p>
            </motion.div>
            <div style={{ width: '100%', height: '1px', background: '#EAE5DF', marginBottom: '28px' }} />
            <motion.div {...inView(0.4)}>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B96A3C', marginBottom: '10px' }}>The Vision</p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', color: '#555555', lineHeight: 1.7 }}>Building useful software and intelligent systems that solve real problems — not impressive demos.</p>
            </motion.div>
          </div>
        </div>

        {/* Right — editorial data column */}
        <div className="flex-shrink-0" style={{ width: '100%', maxWidth: '320px' }}>

          {/* CGPA card — editorial number display */}
          <motion.div {...inView(0.15)} style={{ borderTop: '1px solid #DDD6CE', paddingTop: '24px', marginBottom: '32px' }}>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#999', marginBottom: '8px' }}>Academic Excellence</p>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: '64px', color: '#111111', lineHeight: 1 }}>8.08</span>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '12px', color: '#B96A3C', letterSpacing: '0.1em', textTransform: 'uppercase' }}>CGPA</span>
            </div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#666', marginTop: '6px' }}>B.Tech Computer Science</p>
          </motion.div>

          <div style={{ height: '1px', background: '#DDD6CE', marginBottom: '32px' }} />

          {/* Status */}
          <motion.div {...inView(0.25)} style={{ marginBottom: '32px' }}>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#999', marginBottom: '12px' }}>Current Status</p>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', border: '1px solid #DDD6CE', padding: '8px 14px' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#B96A3C', animation: 'pulse 2s infinite' }} />
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#B96A3C' }}>Open to Internships</span>
            </div>
          </motion.div>

          <div style={{ height: '1px', background: '#DDD6CE', marginBottom: '32px' }} />

          {/* Location / focus */}
          <motion.div {...inView(0.35)}>
            {[
              { label: 'Location', value: 'India' },
              { label: 'Focus', value: 'Full Stack & AI' },
              { label: 'Year', value: '3rd Year B.Tech' },
            ].map(({ label, value }) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '16px', marginBottom: '16px', borderBottom: '1px solid #EAE5DF' }}>
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#999' }}>{label}</span>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#111111', fontWeight: 500 }}>{value}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>

    <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
  </section>
);

export default About;
